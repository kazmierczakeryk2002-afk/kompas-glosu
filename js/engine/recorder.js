// Lokalny rejestrator głosu utwardzony pod iOS Safari PWA + analiza pauz na żywo (Web Audio API)
// 100% prywatności: audio nigdy nie opuszcza urządzenia. Zapis próbek w IndexedDB.

const DB_NAME = 'kompas_glosu_audio_db';
const STORE_NAME = 'samples';

let activeStream = null;
let activeRecorder = null;
let activeAudioCtx = null;
let activeRaf = null;
let recordedChunks = [];

function pickSupportedMimeType() {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/mp4',
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus'
  ];
  for (const type of candidates) {
    try {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    } catch {
      // ignore unsupported query
    }
  }
  return '';
}

export function isMicSupported() {
  return Boolean(
    typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function' &&
      typeof MediaRecorder !== 'undefined'
  );
}

export function stopActiveRecording() {
  if (activeRaf) {
    cancelAnimationFrame(activeRaf);
    activeRaf = null;
  }
  if (activeRecorder && activeRecorder.state !== 'inactive') {
    try {
      activeRecorder.stop();
    } catch {
      // ignore
    }
  }
  if (activeStream) {
    activeStream.getTracks().forEach((track) => {
      try {
        track.stop();
      } catch {
        // ignore
      }
    });
    activeStream = null;
  }
  if (activeAudioCtx) {
    try {
      activeAudioCtx.close();
    } catch {
      // ignore
    }
    activeAudioCtx = null;
  }
}

export async function startVoiceRecording({ onLevel, onComplete, onError } = {}) {
  stopActiveRecording();

  if (!isMicSupported()) {
    const err = new Error('Twoja przeglądarka nie obsługuje nagrywania mikrofonem. Możesz ćwiczyć z samym timerem.');
    if (onError) onError(err);
    return null;
  }

  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      }
    });
  } catch (err) {
    const friendly = new Error(
      err && err.name === 'NotAllowedError'
        ? 'Brak zgody na mikrofon. Możesz włączyć mikrofon w ustawieniach Safari albo ćwiczyć z samym timerem.'
        : 'Nie udało się uruchomić mikrofonu. Możesz nadal użyć timera i check-listy.'
    );
    if (onError) onError(friendly);
    return null;
  }

  activeStream = stream;
  recordedChunks = [];

  // Analiza głośności i pauz w czasie rzeczywistym (Web Audio API)
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let analyser = null;
  let dataArray = null;

  if (AudioCtx) {
    try {
      activeAudioCtx = new AudioCtx();
      if (activeAudioCtx.state === 'suspended') {
        await activeAudioCtx.resume().catch(() => {});
      }
      const source = activeAudioCtx.createMediaStreamSource(stream);
      analyser = activeAudioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      dataArray = new Uint8Array(analyser.fftSize);
    } catch {
      analyser = null;
    }
  }

  const startedAt = performance.now();
  let lastTick = startedAt;
  let speechMs = 0;
  let silenceMs = 0;
  let hasSpoken = false;
  let currentSilenceMs = 0;
  let pauseCount = 0;
  let countedThisPause = false;

  const SPEECH_THRESHOLD = 0.028;
  const MIN_PAUSE_MS = 450;

  function sampleAudio() {
    if (!activeStream) return;
    const now = performance.now();
    const dt = Math.min(120, Math.max(0, now - lastTick));
    lastTick = now;

    let rms = 0;
    if (analyser && dataArray) {
      analyser.getByteTimeDomainData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i += 1) {
        const v = (dataArray[i] - 128) / 128;
        sum += v * v;
      }
      rms = Math.sqrt(sum / dataArray.length);

      if (rms >= SPEECH_THRESHOLD) {
        hasSpoken = true;
        speechMs += dt;
        currentSilenceMs = 0;
        countedThisPause = false;
      } else if (hasSpoken) {
        silenceMs += dt;
        currentSilenceMs += dt;
        if (currentSilenceMs >= MIN_PAUSE_MS && !countedThisPause) {
          pauseCount += 1;
          countedThisPause = true;
        }
      }
    }

    const totalActive = speechMs + silenceMs;
    const pausePct = totalActive > 400 ? Math.round((silenceMs / totalActive) * 100) : 0;

    if (onLevel) {
      onLevel({
        rms,
        levelNorm: Math.min(1, rms * 5.2),
        elapsedSec: Math.floor((now - startedAt) / 1000),
        pauseCount,
        pausePct,
        isSpeakingNow: rms >= SPEECH_THRESHOLD
      });
    }

    activeRaf = requestAnimationFrame(sampleAudio);
  }

  const mimeType = pickSupportedMimeType();
  try {
    activeRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
  } catch {
    activeRecorder = new MediaRecorder(stream);
  }

  activeRecorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) {
      recordedChunks.push(ev.data);
    }
  };

  activeRecorder.onstop = () => {
    const durationSec = Math.max(1, Math.round((performance.now() - startedAt) / 1000));
    const totalActive = speechMs + silenceMs;
    const pausePct = totalActive > 400 ? Math.round((silenceMs / totalActive) * 100) : 0;
    const blobType = (activeRecorder && activeRecorder.mimeType) || mimeType || 'audio/mp4';
    const blob = new Blob(recordedChunks, { type: blobType });

    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
    if (activeStream) {
      activeStream.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      activeStream = null;
    }
    if (activeAudioCtx) {
      try {
        activeAudioCtx.close();
      } catch {
        // ignore
      }
      activeAudioCtx = null;
    }
    activeRecorder = null;

    if (onComplete) {
      onComplete({
        blob,
        mimeType: blobType,
        durationSec,
        pauseCount,
        pausePct
      });
    }
  };

  activeRecorder.start(250);
  activeRaf = requestAnimationFrame(sampleAudio);

  return {
    stop() {
      if (activeRecorder && activeRecorder.state !== 'inactive') {
        activeRecorder.stop();
      } else {
        stopActiveRecording();
      }
    }
  };
}

// ==========================================================================
// Lokalny magazyn próbek głosu w IndexedDB (porównanie Dzień 1 vs Dziś)
// ==========================================================================
function openAudioDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB niedostępne'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Błąd bazy audio'));
  });
}

export async function saveAudioBlob(id, blob) {
  try {
    const db = await openAudioDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({ id, blob, savedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    return true;
  } catch {
    return false;
  }
}

export async function loadAudioBlob(id) {
  try {
    const db = await openAudioDb();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return record ? record.blob : null;
  } catch {
    return null;
  }
}

export async function deleteAudioBlob(id) {
  try {
    const db = await openAudioDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // ignore
  }
}

import {
  MODULES,
  PHASES,
  MODULE_STEPS,
  DEFAULT_INTROS,
  getModuleById,
  getExerciseById
} from '../data/curriculum.js';

export const STORAGE_KEY = 'kompas_glosu_v1';

const listeners = new Set();

function getStorage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {
    // Safari private mode / Node fallback
  }
  return null;
}

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState() {
  return {
    version: 1,
    theme: 'light',
    mode: 'quiet', // 'quiet' (Cicho) | 'voice' (Głos) | 'field' (Teren)
    activeModuleId: 1,
    moduleProgress: {},
    mistakes: {},
    resumableSession: null,
    dailyActivity: {},
    intros: DEFAULT_INTROS.map((i) => ({ ...i })),
    stories: [],
    wins: [],
    voiceSamples: [],
    ladderDone: {},
    warmupsCompleted: 0,
    sosUsedCount: 0,
    recentWins: []
  };
}

let memoryFallbackState = null;

function sanitizeState(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  const merged = {
    ...base,
    version: 1,
    theme: raw.theme === 'dark' ? 'dark' : 'light',
    mode: ['quiet', 'voice', 'field'].includes(raw.mode) ? raw.mode : 'quiet',
    activeModuleId: Math.min(MODULES.length, Math.max(1, Number(raw.activeModuleId) || 1)),
    moduleProgress: raw.moduleProgress && typeof raw.moduleProgress === 'object' ? { ...raw.moduleProgress } : {},
    mistakes: raw.mistakes && typeof raw.mistakes === 'object' ? { ...raw.mistakes } : {},
    resumableSession: raw.resumableSession && typeof raw.resumableSession === 'object' ? raw.resumableSession : null,
    dailyActivity: raw.dailyActivity && typeof raw.dailyActivity === 'object' ? { ...raw.dailyActivity } : {},
    intros:
      Array.isArray(raw.intros) && raw.intros.length > 0
        ? raw.intros.map((item, idx) => ({
            id: item.id || `intro_${idx}`,
            label: String(item.label || 'Moje intro'),
            text: String(item.text || '')
          }))
        : base.intros,
    stories: Array.isArray(raw.stories) ? raw.stories.slice(0, 200) : [],
    wins: Array.isArray(raw.wins) ? raw.wins.slice(0, 250) : [],
    voiceSamples: Array.isArray(raw.voiceSamples) ? raw.voiceSamples.slice(0, 40) : [],
    ladderDone: raw.ladderDone && typeof raw.ladderDone === 'object' ? { ...raw.ladderDone } : {},
    warmupsCompleted: Math.max(0, Number(raw.warmupsCompleted) || 0),
    sosUsedCount: Math.max(0, Number(raw.sosUsedCount) || 0),
    recentWins: Array.isArray(raw.recentWins) ? raw.recentWins.slice(0, 30) : []
  };

  return merged;
}

export function getState() {
  const storage = getStorage();
  if (storage) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (raw) return sanitizeState(JSON.parse(raw));
    } catch {
      // Corrupted JSON falls back cleanly
    }
  }
  if (!memoryFallbackState) {
    memoryFallbackState = createDefaultState();
  }
  return memoryFallbackState;
}

function persistState(nextState) {
  const clean = sanitizeState(nextState);
  memoryFallbackState = clean;
  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Quota exceeded fallback in memory
    }
  }
  listeners.forEach((fn) => {
    try {
      fn(clean);
    } catch {
      // Listener error should not break state writes
    }
  });
  return clean;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function updateState(patchOrFn) {
  const current = getState();
  const next = typeof patchOrFn === 'function' ? patchOrFn(structuredClone(current)) : { ...current, ...patchOrFn };
  return persistState(next);
}

export function resetState() {
  const fresh = createDefaultState();
  return persistState(fresh);
}

function logActivityInDraft(draft, { actions = 1, minutes = 2, type = 'general', winText = null } = {}) {
  const key = todayKey();
  const prev = draft.dailyActivity[key] || { actions: 0, minutes: 0, warmups: 0, voiceDrills: 0, fieldReps: 0 };
  const nextDay = {
    ...prev,
    actions: prev.actions + actions,
    minutes: prev.minutes + minutes,
    warmups: prev.warmups + (type === 'warmup' ? 1 : 0),
    voiceDrills: prev.voiceDrills + (type === 'voice' ? 1 : 0),
    fieldReps: prev.fieldReps + (type === 'field' ? 1 : 0)
  };
  draft.dailyActivity[key] = nextDay;

  if (winText) {
    draft.recentWins.unshift({
      id: `w_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      dateKey: key,
      text: winText,
      createdAt: new Date().toISOString()
    });
    draft.recentWins = draft.recentWins.slice(0, 20);
  }
}

export function logQuickActivity(payload) {
  return updateState((draft) => {
    if (payload?.type === 'warmup') draft.warmupsCompleted += 1;
    if (payload?.type === 'sos') draft.sosUsedCount += 1;
    logActivityInDraft(draft, payload);
    return draft;
  });
}

// ==========================================================================
// 40% (Cicho) / 35% (Głos) / 25% (Teren) = 100% Progress Engine
// ==========================================================================
export function getModuleCompletion(moduleId, state = getState()) {
  const progress = state.moduleProgress[String(moduleId)] || {};
  let percent = 0;
  let quietPercent = 0;

  for (const step of MODULE_STEPS) {
    if (progress[step.key]) {
      percent += step.weight;
      if (step.mode === 'quiet') quietPercent += step.weight;
    }
  }

  const quietDone = Boolean(progress.cheatSheet && progress.mix);
  const voiceDone = Boolean(progress.voice);
  const fieldDone = Boolean(progress.field);
  const isFullyDone = percent === 100;

  let statusLabel = 'Do rozpoczęcia';
  let statusTone = 'muted';

  if (isFullyDone) {
    statusLabel = 'Ukończono 100%';
    statusTone = 'green';
  } else if (quietDone && !voiceDone && !fieldDone) {
    statusLabel = `${percent}% · Czeka na głos i teren`;
    statusTone = 'orange';
  } else if (quietDone && !voiceDone && fieldDone) {
    statusLabel = `${percent}% · Czeka na głos`;
    statusTone = 'orange';
  } else if (quietDone && voiceDone && !fieldDone) {
    statusLabel = `${percent}% · Czeka na teren`;
    statusTone = 'orange';
  } else if (percent > 0) {
    statusLabel = `W trakcie · ${percent}%`;
    statusTone = 'blue';
  }

  return {
    percent,
    quietPercent,
    quietDone,
    voiceDone,
    fieldDone,
    isFullyDone,
    statusLabel,
    statusTone,
    steps: progress
  };
}

export function markModuleStep(moduleId, stepKey, winNote = null) {
  const mod = getModuleById(moduleId);
  const stepMeta = MODULE_STEPS.find((s) => s.key === stepKey);
  if (!stepMeta) return getState();

  return updateState((draft) => {
    const k = String(mod.id);
    const prev = draft.moduleProgress[k] || {};
    draft.moduleProgress[k] = {
      ...prev,
      [stepKey]: true,
      updatedAt: new Date().toISOString()
    };

    const actType = stepMeta.mode === 'voice' ? 'voice' : stepMeta.mode === 'field' ? 'field' : 'quiet';
    const mins = stepKey === 'cheatSheet' ? 2 : stepKey === 'mix' ? 4 : stepKey === 'voice' ? 4 : 3;
    logActivityInDraft(draft, {
      actions: 1,
      minutes: mins,
      type: actType,
      winText: winNote || `${mod.code}: ${stepMeta.shortLabel} zaliczony`
    });

    // Bez twardej blokady: po ukończeniu cichych kroków (40%), tryb Cicho płynnie przesuwa aktywny moduł dalej
    const cur = draft.moduleProgress[k];
    if (cur.cheatSheet && cur.mix && draft.activeModuleId === mod.id) {
      const nextUnfinishedQuiet = MODULES.find((m) => {
        const p = draft.moduleProgress[String(m.id)] || {};
        return !(p.cheatSheet && p.mix);
      });
      if (nextUnfinishedQuiet) {
        draft.activeModuleId = nextUnfinishedQuiet.id;
      }
    }

    return draft;
  });
}

export function getPendingVoiceModules(state = getState()) {
  return MODULES.filter((m) => {
    const c = getModuleCompletion(m.id, state);
    return c.quietDone && !c.voiceDone;
  });
}

export function getPendingFieldModules(state = getState()) {
  return MODULES.filter((m) => {
    const c = getModuleCompletion(m.id, state);
    return c.quietDone && !c.fieldDone;
  });
}

export function getBacklogModules(state = getState()) {
  return MODULES.filter((m) => {
    const c = getModuleCompletion(m.id, state);
    return c.quietDone && (!c.voiceDone || !c.fieldDone);
  });
}

export function getNextRecommendedAction(mode = getState().mode, state = getState()) {
  if (mode === 'voice') {
    const pendingVoice = getPendingVoiceModules(state);
    if (pendingVoice.length > 0) {
      const m = pendingVoice[0];
      return {
        module: m,
        step: MODULE_STEPS.find((s) => s.key === 'voice'),
        reason: 'Domknij głos z modułu przerobionego na cicho'
      };
    }
    const anyVoice = MODULES.find((m) => !getModuleCompletion(m.id, state).voiceDone);
    if (anyVoice) {
      return {
        module: anyVoice,
        step: MODULE_STEPS.find((s) => s.key === 'voice'),
        reason: 'Kolejne ćwiczenie w Studiu Głosu'
      };
    }
  }

  if (mode === 'field') {
    const pendingField = getPendingFieldModules(state);
    if (pendingField.length > 0) {
      const m = pendingField[0];
      return {
        module: m,
        step: MODULE_STEPS.find((s) => s.key === 'field'),
        reason: 'Przetestuj w realnej rozmowie moduł, który już znasz'
      };
    }
    const anyField = MODULES.find((m) => !getModuleCompletion(m.id, state).fieldDone);
    if (anyField) {
      return {
        module: anyField,
        step: MODULE_STEPS.find((s) => s.key === 'field'),
        reason: 'Kolejna mikro-misja w terenie'
      };
    }
  }

  // Tryb Cicho (lub gdy wszystko domknięte)
  const active = getModuleById(state.activeModuleId);
  const comp = getModuleCompletion(active.id, state);
  if (!comp.steps.cheatSheet) {
    return { module: active, step: MODULE_STEPS[0], reason: '2-minutowa esencja modułu' };
  }
  if (!comp.steps.mix) {
    return { module: active, step: MODULE_STEPS[1], reason: 'Przećwicz sytuacje w Symulatorze Miks' };
  }
  const nextQuiet = MODULES.find((m) => {
    const c = getModuleCompletion(m.id, state);
    return !c.quietDone;
  });
  if (nextQuiet) {
    const c = getModuleCompletion(nextQuiet.id, state);
    return {
      module: nextQuiet,
      step: c.steps.cheatSheet ? MODULE_STEPS[1] : MODULE_STEPS[0],
      reason: 'Kolejny moduł w trybie cichym'
    };
  }
  return {
    module: active,
    step: MODULE_STEPS[2],
    reason: 'Wszystkie ciche lekcje gotowe — czas utrwalić głos i teren!'
  };
}

// ==========================================================================
// 4 Filary Progresu, Gotowość Ogólna, Rytm 7 dni i Trend Stresu
// ==========================================================================
export function getPillarScores(state = getState()) {
  return PHASES.map((phase) => {
    const sum = phase.moduleIds.reduce((acc, id) => acc + getModuleCompletion(id, state).percent, 0);
    const percent = Math.round(sum / phase.moduleIds.length);
    const doneCount = phase.moduleIds.filter((id) => getModuleCompletion(id, state).isFullyDone).length;
    return {
      ...phase,
      percent,
      doneCount,
      totalCount: phase.moduleIds.length
    };
  });
}

export function getOverallReadiness(state = getState()) {
  const totalModPct = MODULES.reduce((acc, m) => acc + getModuleCompletion(m.id, state).percent, 0) / MODULES.length;
  // Praktyka życiowa: rozgrzewki + wygrane w terenie + bank historii + nagrania głosu (cel 25 pkt = 100%)
  const practicePoints = Math.min(
    25,
    state.warmupsCompleted * 1.5 +
      state.wins.length * 2.5 +
      state.stories.length * 1.5 +
      state.voiceSamples.length * 2.5
  );
  const practicePct = (practicePoints / 25) * 100;
  return Math.min(100, Math.round(totalModPct * 0.75 + practicePct * 0.25));
}

export function getLast7Days(state = getState()) {
  const days = [];
  const labels = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'];
  const now = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = todayKey(d);
    const entry = state.dailyActivity[key] || { actions: 0, minutes: 0 };
    days.push({
      key,
      label: labels[d.getDay()],
      actions: entry.actions || 0,
      minutes: entry.minutes || 0,
      isToday: i === 0
    });
  }
  return days;
}

export function getStressTrend(state = getState()) {
  const withStress = state.wins
    .filter((w) => Number(w.stress) >= 1 && Number(w.stress) <= 5)
    .slice()
    .reverse(); // chronologicznie od najstarszych

  const totalTags = state.wins.reduce((acc, w) => acc + (Array.isArray(w.tags) ? w.tags.length : 0), 0);

  if (withStress.length === 0) {
    return { count: 0, avgAll: null, avgEarly: null, avgRecent: null, delta: null, totalTags };
  }

  const avg = (arr) => Number((arr.reduce((s, x) => s + Number(x.stress), 0) / arr.length).toFixed(1));
  const avgAll = avg(withStress);

  if (withStress.length < 4) {
    return { count: withStress.length, avgAll, avgEarly: avgAll, avgRecent: avgAll, delta: 0, totalTags };
  }

  const chunk = Math.max(2, Math.floor(withStress.length / 2));
  const avgEarly = avg(withStress.slice(0, chunk));
  const avgRecent = avg(withStress.slice(-chunk));
  const delta = Number((avgRecent - avgEarly).toFixed(1));
  return { count: withStress.length, avgAll, avgEarly, avgRecent, delta, totalTags };
}

// ==========================================================================
// Lokalny Silnik Słabych Punktów (Gradacja dokładnie po 2× w osobnych sesjach)
// ==========================================================================
export function recordMistake(itemId, moduleId) {
  if (!itemId) return getState();
  return updateState((draft) => {
    const prev = draft.mistakes[itemId] || {
      itemId,
      moduleId: Number(moduleId) || 1,
      wrongCount: 0,
      fixStreak: 0,
      lastSessionToken: null
    };
    draft.mistakes[itemId] = {
      ...prev,
      wrongCount: prev.wrongCount + 1,
      fixStreak: 0,
      lastSessionToken: null,
      updatedAt: new Date().toISOString()
    };
    return draft;
  });
}

export function recordMistakeFix(itemId, sessionToken) {
  if (!itemId || !sessionToken) return { graduated: false, fixStreak: 0 };
  let result = { graduated: false, fixStreak: 0 };

  updateState((draft) => {
    const entry = draft.mistakes[itemId];
    if (!entry) return draft;
    // Zabezpieczenie: powtórka w tej samej sesji nie podwaja serii
    if (entry.lastSessionToken === sessionToken) {
      result = { graduated: false, fixStreak: entry.fixStreak };
      return draft;
    }

    const nextStreak = (entry.fixStreak || 0) + 1;
    if (nextStreak >= 2) {
      delete draft.mistakes[itemId];
      result = { graduated: true, fixStreak: 2 };
    } else {
      draft.mistakes[itemId] = {
        ...entry,
        fixStreak: nextStreak,
        lastSessionToken: sessionToken,
        updatedAt: new Date().toISOString()
      };
      result = { graduated: false, fixStreak: nextStreak };
    }
    return draft;
  });

  return result;
}

export function getActiveMistakes(limit = 50, state = getState()) {
  return Object.values(state.mistakes)
    .filter((m) => getExerciseById(m.itemId))
    .sort((a, b) => (b.wrongCount - a.wrongCount) || (a.fixStreak - b.fixStreak))
    .slice(0, limit);
}

export function getWeakModulesSummary(state = getState()) {
  const counts = {};
  for (const m of getActiveMistakes(100, state)) {
    counts[m.moduleId] = (counts[m.moduleId] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([moduleId, count]) => ({ module: getModuleById(moduleId), count }))
    .sort((a, b) => b.count - a.count);
}

// ==========================================================================
// Przerywalna sesja (Resumable Session), Intro, Bank Historii, Wygrane i Nagrania
// ==========================================================================
export function saveResumableSession(sessionObj) {
  return updateState({ resumableSession: sessionObj });
}

export function clearResumableSession() {
  return updateState({ resumableSession: null });
}

export function saveIntroCard(id, label, text) {
  return updateState((draft) => {
    const idx = draft.intros.findIndex((i) => i.id === id);
    if (idx >= 0) {
      draft.intros[idx] = { id, label: label.trim() || draft.intros[idx].label, text: text.trim() };
    } else {
      draft.intros.push({ id: id || `intro_${Date.now()}`, label: label.trim() || 'Moje intro', text: text.trim() });
    }
    return draft;
  });
}

export function addStoryEntry({ title, text, tag = 'Codzienne' }) {
  return updateState((draft) => {
    draft.stories.unshift({
      id: `st_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      dateKey: todayKey(),
      title: String(title || '').trim() || 'Moment z dziś',
      text: String(text || '').trim(),
      tag: String(tag || 'Codzienne'),
      createdAt: new Date().toISOString()
    });
    logActivityInDraft(draft, {
      actions: 1,
      minutes: 1,
      type: 'quiet',
      winText: `Bank Historii: dodano „${String(title || 'Moment z dziś').slice(0, 36)}”`
    });
    return draft;
  });
}

export function deleteStoryEntry(storyId) {
  return updateState((draft) => {
    draft.stories = draft.stories.filter((s) => s.id !== storyId);
    return draft;
  });
}

export function addFieldWin({ title, moduleId = null, ladderId = null, stress = 3, tags = [], note = '' }) {
  return updateState((draft) => {
    const win = {
      id: `win_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      dateKey: todayKey(),
      title: String(title || 'Rozmowa w terenie').trim(),
      moduleId: moduleId ? Number(moduleId) : null,
      ladderId: ladderId || null,
      stress: Math.min(5, Math.max(1, Number(stress) || 3)),
      tags: Array.isArray(tags) ? tags : [],
      note: String(note || '').trim(),
      createdAt: new Date().toISOString()
    };
    draft.wins.unshift(win);

    if (ladderId) {
      draft.ladderDone[ladderId] = (draft.ladderDone[ladderId] || 0) + 1;
    }

    if (moduleId) {
      const k = String(moduleId);
      const prev = draft.moduleProgress[k] || {};
      draft.moduleProgress[k] = {
        ...prev,
        field: true,
        updatedAt: new Date().toISOString()
      };
    }

    logActivityInDraft(draft, {
      actions: 1,
      minutes: 3,
      type: 'field',
      winText: `Teren (stres ${win.stress}/5): ${win.title}`
    });
    return draft;
  });
}

export function deleteFieldWin(winId) {
  return updateState((draft) => {
    draft.wins = draft.wins.filter((w) => w.id !== winId);
    return draft;
  });
}

export function addVoiceSampleMeta({ id, label, title, durationSec, pausePct, pauseCount }) {
  return updateState((draft) => {
    draft.voiceSamples.unshift({
      id,
      dateKey: todayKey(),
      label: String(label || 'Próbka kontrolna'),
      title: String(title || 'Ćwiczenie głosu'),
      durationSec: Math.max(1, Math.round(Number(durationSec) || 1)),
      pausePct: Math.min(100, Math.max(0, Math.round(Number(pausePct) || 0))),
      pauseCount: Math.max(0, Math.round(Number(pauseCount) || 0)),
      createdAt: new Date().toISOString()
    });
    draft.voiceSamples = draft.voiceSamples.slice(0, 30);
    return draft;
  });
}

export function deleteVoiceSampleMeta(sampleId) {
  return updateState((draft) => {
    draft.voiceSamples = draft.voiceSamples.filter((s) => s.id !== sampleId);
    return draft;
  });
}

// ==========================================================================
// Eksport / Import JSON (transfer Safari ↔ Ikona na ekranie głównym iPhone'a)
// ==========================================================================
export function exportStateJson() {
  return JSON.stringify(getState(), null, 2);
}

export function importStateJson(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Wklejony tekst jest pusty.');
  }
  let parsed;
  try {
    parsed = JSON.parse(rawText.trim());
  } catch {
    throw new Error('To nie jest poprawny kod kopii zapasowej (JSON). Sprawdź, czy skopiowałeś całość.');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Nieprawidłowy format kopii zapasowej.');
  }
  // Sprawdzenie, czy obiekt pochodzi z Kompasu Głosu
  const hasKnownShape =
    'moduleProgress' in parsed || 'intros' in parsed || 'stories' in parsed || 'wins' in parsed || 'activeModuleId' in parsed;
  if (!hasKnownShape) {
    throw new Error('Ten kod JSON nie zawiera danych aplikacji Kompas Głosu.');
  }
  return persistState(parsed);
}

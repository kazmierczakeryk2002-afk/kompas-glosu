import {
  getModuleById,
  WARMUP_ROUTINES,
  EXPOSURE_LADDER,
  IMPROMPTU_PROMPTS,
  FEEDBACK_TAGS
} from '../data/curriculum.js';
import {
  getState,
  markModuleStep,
  logQuickActivity,
  addFieldWin,
  addVoiceSampleMeta,
  getActiveMistakes,
  getPendingVoiceModules,
  getPendingFieldModules
} from '../engine/state.js';
import {
  isMicSupported,
  startVoiceRecording,
  stopActiveRecording,
  saveAudioBlob
} from '../engine/recorder.js';
import { renderMixRunner } from './runner-mix.js';
import { icon, esc, plPlural, formatScriptHtml, formatRichText } from './icons.js';
import {
  renderIllustration,
  MODULE_DIAGRAM_MAP,
  WARMUP_STEP_DIAGRAMS
} from './illustrations.js';

let activeTimers = [];
let activeObjectUrls = [];

function registerInterval(fn, ms) {
  const id = setInterval(fn, ms);
  activeTimers.push(id);
  return id;
}

export function cleanupStudio() {
  activeTimers.forEach((id) => clearInterval(id));
  activeTimers = [];
  stopActiveRecording();
  activeObjectUrls.forEach((url) => {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // ignore
    }
  });
  activeObjectUrls = [];
}

function fmtClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

// ==========================================================================
// HUB ZAKŁADKI „STUDIO”
// ==========================================================================
export function renderStudioHub(container, nav) {
  cleanupStudio();
  const state = getState();
  const weakCount = getActiveMistakes(50, state).length;
  const pendingVoice = getPendingVoiceModules(state);
  const pendingField = getPendingFieldModules(state);
  const nextVoiceMod = pendingVoice[0] || getModuleById(state.activeModuleId);
  const nextFieldMod = pendingField[0] || getModuleById(state.activeModuleId);

  container.innerHTML = `
    <div class="view-enter">
      <h1 class="large-title">Studio</h1>

      <button id="studio-sos-btn" class="sos-banner" type="button">
        <span class="ios-glyph red">${icon('shield', 18)}</span>
        <div class="row-main">
          <div class="row-title is-strong">SOS · 60 sekund przed rozmową</div>
          <div class="row-sub">Fizjologiczne westchnienie → reset żuchwy → Twoja karta startowa</div>
        </div>
        <span class="chevron">${icon('chevronRight', 18)}</span>
      </button>

      <div class="section-header">
        <span class="section-label">Ciało, bruksizm i głos</span>
      </div>
      <div class="group">
        <button id="studio-warmup-express" class="list-row indent-divider" type="button">
          <span class="ios-glyph teal">${icon('wind', 17)}</span>
          <div class="row-main">
            <div class="row-title">Szybki reset żuchwy (2 min)</div>
            <div class="row-sub">Masaż żwaczy, opad żuchwy, ciche mruczenie SOVT</div>
          </div>
          <span class="row-trailing">2 min <span class="chevron">${icon('chevronRight', 16)}</span></span>
        </button>
        <button id="studio-warmup-full" class="list-row indent-divider" type="button">
          <span class="ios-glyph blue">${icon('activity', 17)}</span>
          <div class="row-main">
            <div class="row-title">Pełna rozgrzewka SOVT + artykulacja</div>
            <div class="row-sub">5 min w domu: oddech, lip trills, miękki start i dykcja</div>
          </div>
          <span class="row-trailing">5 min <span class="chevron">${icon('chevronRight', 16)}</span></span>
        </button>
        <button id="studio-voice-module" class="list-row indent-divider" type="button">
          <span class="ios-glyph green">${icon('mic', 17)}</span>
          <div class="row-main">
            <div class="row-title">Studio Głosu · ${esc(nextVoiceMod.code)}</div>
            <div class="row-sub">${esc(nextVoiceMod.voiceDrill.title)}</div>
          </div>
          <span class="row-trailing">${
            pendingVoice.length > 0 ? `<span class="meta-dot is-orange">${pendingVoice.length}</span>` : ''
          }<span class="chevron">${icon('chevronRight', 16)}</span></span>
        </button>
        <button id="studio-impromptu" class="list-row indent-divider" type="button">
          <span class="ios-glyph orange">${icon('sparkles', 17)}</span>
          <div class="row-main">
            <div class="row-title">Losowe wyzwanie 45 s (Nagrywarka)</div>
            <div class="row-sub">Przedstawienie, PREP, mała historia — z miernikiem pauz na żywo</div>
          </div>
          <span class="chevron">${icon('chevronRight', 16)}</span>
        </button>
      </div>

      <div class="section-header">
        <span class="section-label">Tryb cichy · Symulator rozmowy</span>
      </div>
      <div class="group">
        <button id="studio-weak-btn" class="list-row indent-divider" type="button">
          <span class="ios-glyph ${weakCount > 0 ? 'red' : 'green'}">${icon('target', 17)}</span>
          <div class="row-main">
            <div class="row-title">Napraw słabe punkty (2×)</div>
            <div class="row-sub">${
              weakCount > 0
                ? `${plPlural(weakCount, 'sytuacja czeka', 'sytuacje czekają', 'sytuacji czeka')} na utrwalenie w osobnych sesjach`
                : 'Wszystkie sytuacje opanowane!'
            }</div>
          </div>
          <span class="row-trailing">${weakCount > 0 ? weakCount : 'OK'} <span class="chevron">${icon('chevronRight', 16)}</span></span>
        </button>
        <button id="studio-sprint-btn" class="list-row indent-divider" type="button">
          <span class="ios-glyph blue">${icon('layers', 17)}</span>
          <div class="row-main">
            <div class="row-title">Szybki Sprint Miks (6 zadań)</div>
            <div class="row-sub">Mieszanka small talku, PREP, historii i reakcji w 3 minuty</div>
          </div>
          <span class="chevron">${icon('chevronRight', 16)}</span>
        </button>
      </div>

      <div class="section-header">
        <span class="section-label">Teren · Drabina Ekspozycji</span>
      </div>
      <div class="group">
        <button id="studio-field-module" class="list-row indent-divider" type="button">
          <span class="ios-glyph orange">${icon('users', 17)}</span>
          <div class="row-main">
            <div class="row-title">Misja z modułu ${esc(nextFieldMod.code)}</div>
            <div class="row-sub">${esc(nextFieldMod.fieldMission.title)}</div>
          </div>
          <span class="chevron">${icon('chevronRight', 16)}</span>
        </button>
        <button id="studio-ladder-btn" class="list-row indent-divider" type="button">
          <span class="ios-glyph green">${icon('award', 17)}</span>
          <div class="row-main">
            <div class="row-title">Drabina Mikro-Misji (Poziomy 1–4)</div>
            <div class="row-sub">16 konkretnych kroków: od zamówienia kawy po głos w grupie</div>
          </div>
          <span class="chevron">${icon('chevronRight', 16)}</span>
        </button>
      </div>
    </div>
  `;

  container.querySelector('#studio-sos-btn')?.addEventListener('click', () => nav.startSession('sos'));
  container.querySelector('#studio-warmup-express')?.addEventListener('click', () => nav.startSession('warmup', { routineId: 'express' }));
  container.querySelector('#studio-warmup-full')?.addEventListener('click', () => nav.startSession('warmup', { routineId: 'full' }));
  container.querySelector('#studio-voice-module')?.addEventListener('click', () => nav.startSession('voice', { moduleId: nextVoiceMod.id }));
  container.querySelector('#studio-impromptu')?.addEventListener('click', () => nav.startSession('voice', { impromptu: true }));
  container.querySelector('#studio-weak-btn')?.addEventListener('click', () => nav.startSession('mix', { variant: 'weak' }));
  container.querySelector('#studio-sprint-btn')?.addEventListener('click', () => nav.startSession('mix', { variant: 'sprint' }));
  container.querySelector('#studio-field-module')?.addEventListener('click', () => nav.startSession('field', { moduleId: nextFieldMod.id }));
  container.querySelector('#studio-ladder-btn')?.addEventListener('click', () => nav.startSession('ladder'));
}

// ==========================================================================
// ROUTER SESJI
// ==========================================================================
export function renderStudioSession(container, nav, type, params = {}) {
  cleanupStudio();
  if (type === 'mix') return renderMixRunner(container, nav, params);
  if (type === 'sos') return renderSosRunner(container, nav);
  if (type === 'warmup') return renderWarmupRunner(container, nav, params.routineId || 'express');
  if (type === 'cheatSheet') return renderCheatSheetRunner(container, nav, params.moduleId || 1);
  if (type === 'voice') return renderVoiceStudioRunner(container, nav, params);
  if (type === 'field') return renderFieldMissionRunner(container, nav, params);
  if (type === 'ladder') return renderExposureLadderView(container, nav);
  return renderStudioHub(container, nav);
}

// ==========================================================================
// 1. PROTOKÓŁ SOS · 60 SEKUND PRZED ROZMOWĄ / PRZEDSTAWIENIEM SIĘ
// ==========================================================================
function renderSosRunner(container, nav) {
  const state = getState();
  let step = 0; // 0: oddech, 1: żuchwa, 2: karta startowa + kotwica
  let selectedIntroId = state.intros[0]?.id || 'intro_group';
  let breathSec = 0;
  let breathTimer = null;

  // Fizjologiczne westchnienie (cykl 8 s): 2 s wdech #1 -> 1 s krótki dobór powietrza -> 5 s długi wydech
  function getBreathPhase(secInCycle) {
    if (secInCycle < 2) {
      return { cls: 'phase-inhale1', title: 'Wdech nosem', sub: 'Napełnij płuca w ~80%' };
    }
    if (secInCycle < 3) {
      return { cls: 'phase-inhale2', title: 'Krótki dobór', sub: 'Jeszcze mały łyk nosem' };
    }
    return { cls: 'phase-exhale', title: 'Długi wydech', sub: 'Powoli ustami — barki w dół' };
  }

  function renderStep() {
    if (breathTimer) {
      clearInterval(breathTimer);
      breathTimer = null;
    }

    const intro = state.intros.find((i) => i.id === selectedIntroId) || state.intros[0];

    container.innerHTML = `
      <div class="view-enter session-shell">
        <div class="back-bar">
          <button id="sos-back" class="back-btn" type="button">${icon('chevronLeft', 20)} Zamknij SOS</button>
          <span class="session-counter">Krok ${step + 1} / 3</span>
        </div>

        <div class="segmented" role="tablist" aria-label="Etapy protokołu SOS">
          <button class="seg-btn ${step === 0 ? 'active' : ''}" data-sos-step="0" type="button">1. Oddech</button>
          <button class="seg-btn ${step === 1 ? 'active' : ''}" data-sos-step="1" type="button">2. Żuchwa</button>
          <button class="seg-btn ${step === 2 ? 'active' : ''}" data-sos-step="2" type="button">3. Start</button>
        </div>

        ${
          step === 0
            ? `
            <div class="group group-pad stack-sm">
              <div class="section-label">0:00 – 0:25 · Fizjologiczne westchnienie</div>
              <p class="row-sub" style="color: var(--ink-secondary);">
                2 krótkie wdechy nosem + 1 długi wydech ustami to najszybszy biologiczny hamulec tętna i stresu przed mówieniem.
              </p>
              <div class="breath-stage">
                <div id="sos-breath-ring" class="breath-ring phase-inhale1">
                  <div id="sos-breath-title" class="breath-phase-title">Wdech nosem</div>
                  <div id="sos-breath-sub" class="breath-phase-sub">Napełnij płuca w ~80%</div>
                </div>
                <div id="sos-breath-count" class="row-sub tabular">Cykl 1 z 3</div>
              </div>
              <button id="sos-next-1" class="btn btn-primary btn-full" type="button">Dalej: Reset żuchwy →</button>
            </div>
          `
            : step === 1
              ? `
            <div class="group group-pad stack-md">
              <div class="section-label">0:25 – 0:40 · Szybki reset bruksizmu i postawy</div>
              ${renderIllustration('jaw_rest', { compact: true })}
              <div class="stack-sm">
                <div class="explain-block">
                  <div class="explain-kicker">1. Zęby luźno (2–3 mm przestrzeni)</div>
                  <div class="explain-why">Rozdziel zęby górne i dolne. Poczuj, że broda delikatnie opada pod własnym ciężarem.</div>
                </div>
                <div class="explain-block">
                  <div class="explain-kicker">2. Język i barki w dół</div>
                  <div class="explain-why">Odklej język, jeśli wciskał się w podniebienie. Opuść barki o 2 cm w dół i oprzyj ciężar na obu stopach.</div>
                </div>
                <div class="explain-block">
                  <div class="explain-kicker">3. Miękki start na pierwszym słowie</div>
                  <div class="explain-why">Pamiętaj: najpierw cichy, lekki wydech, dopiero ułamek sekundy później głos. Bez twardego uderzenia.</div>
                </div>
              </div>
              <button id="sos-next-2" class="btn btn-primary btn-full" type="button">Dalej: Moja karta startowa →</button>
            </div>
          `
              : `
            <div class="group group-pad stack-sm">
              <div class="section-label">0:40 – 1:00 · Gotowe pierwsze zdanie (bez mgły myśli)</div>
              <div class="row-wrap">
                ${state.intros
                  .map(
                    (it) => `
                    <button class="tag-toggle ${it.id === intro.id ? 'active' : ''}" data-pick-intro="${esc(it.id)}" type="button">
                      ${esc(it.label)}
                    </button>
                  `
                  )
                  .join('')}
              </div>
              <div class="script-card">${formatScriptHtml(intro?.text || '')}</div>
              <div class="hint-box">
                <strong>Kotwica mentalna:</strong> Wolno = pewnie. Pauza 1 s = wysoki status. Nawet drobne zacięcie nie kończy rozmowy — po prostu zrób wydech i mów dalej.
              </div>
              <div class="row-gap" style="margin-top: 4px;">
                <button id="sos-edit-intro" class="btn btn-secondary btn-sm" type="button">Edytuj intro</button>
                <button id="sos-finish" class="btn btn-green" style="flex:1;" type="button">Gotowy — wchodzę na luzie!</button>
              </div>
            </div>
          `
        }
      </div>
    `;

    container.querySelector('#sos-back')?.addEventListener('click', () => nav.goBack());
    container.querySelectorAll('[data-sos-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        step = Number(btn.dataset.sosStep);
        renderStep();
      });
    });

    if (step === 0) {
      breathSec = 0;
      const updateBreathUi = () => {
        const ring = container.querySelector('#sos-breath-ring');
        const titleEl = container.querySelector('#sos-breath-title');
        const subEl = container.querySelector('#sos-breath-sub');
        const cntEl = container.querySelector('#sos-breath-count');
        if (!ring) return;
        const cycleIdx = Math.min(3, Math.floor(breathSec / 8) + 1);
        const phase = getBreathPhase(breathSec % 8);
        ring.className = `breath-ring ${phase.cls}`;
        if (titleEl) titleEl.textContent = phase.title;
        if (subEl) subEl.textContent = phase.sub;
        if (cntEl) cntEl.textContent = breathSec >= 24 ? '3 cykle gotowe — super!' : `Cykl ${cycleIdx} z 3`;
      };
      updateBreathUi();
      breathTimer = registerInterval(() => {
        breathSec += 1;
        updateBreathUi();
      }, 1000);

      container.querySelector('#sos-next-1')?.addEventListener('click', () => {
        step = 1;
        renderStep();
      });
    } else if (step === 1) {
      container.querySelector('#sos-next-2')?.addEventListener('click', () => {
        step = 2;
        renderStep();
      });
    } else {
      container.querySelectorAll('[data-pick-intro]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedIntroId = btn.dataset.pickIntro;
          renderStep();
        });
      });
      container.querySelector('#sos-edit-intro')?.addEventListener('click', () => {
        nav.goTab('bank', { subTab: 'intros' });
      });
      container.querySelector('#sos-finish')?.addEventListener('click', () => {
        logQuickActivity({ actions: 1, minutes: 1, type: 'sos', winText: 'Użyto protokołu SOS 60 s przed rozmową' });
        nav.toast('Jesteś ustawiony. Wolno, z pauzą i na luzie!');
        nav.goBack();
      });
    }
  }

  renderStep();
}

// ==========================================================================
// 2. ROZGRZEWKA ŻUCHWY (BRUKSIZM) I GŁOSU (SOVT)
// ==========================================================================
function renderWarmupRunner(container, nav, routineId = 'express') {
  const routine = WARMUP_ROUTINES[routineId] || WARMUP_ROUTINES.express;
  let stepIdx = 0;
  let remaining = routine.steps[0].seconds;
  let running = false;
  let tickTimer = null;

  function stopTick() {
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
    running = false;
  }

  function renderDone() {
    stopTick();
    logQuickActivity({
      actions: 1,
      minutes: routineId === 'full' ? 5 : 2,
      type: 'warmup',
      winText: `Rozgrzewka: ${routine.title}`
    });
    container.innerHTML = `
      <div class="view-enter stack-md">
        <div class="complete-box">
          <div class="complete-circle">${icon('check', 26)}</div>
          <h2 style="font-size: 1.2rem; font-weight: 700;">Żuchwa i głos rozgrzane!</h2>
          <p class="row-sub" style="max-width: 320px;">
            Zauważ, jak luźniej leży teraz język i żuchwa. To najlepszy moment na 1 krótkie ćwiczenie głosu albo wyjście do ludzi.
          </p>
        </div>
        <div class="stack-sm">
          <button id="wu-go-voice" class="btn btn-primary btn-full" type="button">Przejdź do Studia Głosu</button>
          <button id="wu-go-today" class="btn btn-secondary btn-full" type="button">Wróć do Dziś</button>
        </div>
      </div>
    `;
    container.querySelector('#wu-go-voice')?.addEventListener('click', () => nav.startSession('voice', { impromptu: true }));
    container.querySelector('#wu-go-today')?.addEventListener('click', () => nav.goTab('today'));
  }

  function renderStep() {
    if (stepIdx >= routine.steps.length) {
      renderDone();
      return;
    }
    const cur = routine.steps[stepIdx];
    const pct = Math.round((stepIdx / routine.steps.length) * 100);
    const stepDiagramKey = (WARMUP_STEP_DIAGRAMS[routine.id] || [])[stepIdx] || 'jaw_rest';

    container.innerHTML = `
      <div class="view-enter session-shell">
        <div class="back-bar">
          <button id="wu-back" class="back-btn" type="button">${icon('chevronLeft', 20)} Wróć</button>
          <span class="session-counter">Krok ${stepIdx + 1} / ${routine.steps.length}</span>
        </div>
        <div class="progress-track"><div class="progress-fill is-teal" style="width:${pct}%"></div></div>

        <div class="group group-pad stack-sm">
          <div>
            <div class="section-label">${esc(routine.title)}</div>
            <h2 style="font-family: var(--font-display); font-size: 1.24rem; font-weight: 600; margin-top: 4px;">${esc(cur.title)}</h2>
          </div>

          ${renderIllustration(stepDiagramKey, { compact: true })}

          <div id="wu-clock" class="timer-readout">${fmtClock(remaining)}</div>

          <div class="explain-block">
            <div class="explain-kicker">Instrukcja</div>
            <div class="explain-why" style="font-size: 0.91rem; color: var(--ink-primary);">${esc(cur.cue)}</div>
          </div>

          <div class="row-gap">
            <button id="wu-toggle" class="btn btn-primary" style="flex:1;" type="button">
              ${running ? `${icon('pause', 16)} Pauza` : `${icon('play', 16)} ${remaining < cur.seconds ? 'Wznów' : 'Start kroku'}`}
            </button>
            <button id="wu-next" class="btn btn-secondary" type="button">
              ${stepIdx + 1 >= routine.steps.length ? 'Zakończ' : 'Dalej'}
            </button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#wu-back')?.addEventListener('click', () => {
      stopTick();
      nav.goBack();
    });

    container.querySelector('#wu-toggle')?.addEventListener('click', () => {
      if (running) {
        stopTick();
        renderStep();
        return;
      }
      running = true;
      renderStep();
      tickTimer = registerInterval(() => {
        remaining -= 1;
        const clockEl = container.querySelector('#wu-clock');
        if (clockEl) clockEl.textContent = fmtClock(remaining);
        if (remaining <= 0) {
          stopTick();
          stepIdx += 1;
          if (stepIdx < routine.steps.length) {
            remaining = routine.steps[stepIdx].seconds;
          }
          renderStep();
        }
      }, 1000);
    });

    container.querySelector('#wu-next')?.addEventListener('click', () => {
      stopTick();
      stepIdx += 1;
      if (stepIdx < routine.steps.length) {
        remaining = routine.steps[stepIdx].seconds;
      }
      renderStep();
    });
  }

  renderStep();
}

// ==========================================================================
// 3. ŚCIĄGAWKA W 2 MINUTY (15% MODUŁU)
// ==========================================================================
function renderCheatSheetRunner(container, nav, moduleId) {
  const mod = getModuleById(moduleId);
  const cs = mod.cheatSheet;
  const diag = MODULE_DIAGRAM_MAP[mod.id] || {};

  container.innerHTML = `
    <div class="view-enter session-shell">
      <div class="back-bar">
        <button id="cs-back" class="back-btn" type="button">${icon('chevronLeft', 20)} ${esc(mod.code)}</button>
        <span class="session-counter">Ściągawka · 15%</span>
      </div>

      <h2 style="font-family: var(--font-display); font-size: 1.42rem; font-weight: 600; letter-spacing: -0.02em;">${esc(mod.title)}</h2>

      <div class="group group-pad">
        <div class="section-label" style="margin-bottom: 6px;">Esencja techniki</div>
        <p style="font-size: 0.94rem; color: var(--ink-primary); line-height: 1.52;">${formatRichText(cs.coreIdea)}</p>
      </div>

      ${diag.cheatSheet ? renderIllustration(diag.cheatSheet, { kicker: 'Schemat wizualny' }) : ''}
      ${diag.secondary ? renderIllustration(diag.secondary, { kicker: 'Dokładna technika', compact: true }) : ''}

      <div class="section-header" style="margin-top: 10px;">
        <span class="section-label">3 konkretne wzory</span>
      </div>
      <div class="group">
        ${cs.formulas
          .map(
            (f) => `
            <div class="list-row">
              <div class="row-main">
                <div class="row-title is-strong">${esc(f.label)}</div>
                <div class="formula-pattern">${esc(f.pattern)}</div>
                <div class="row-sub" style="margin-top: 5px; color: var(--ink-secondary);">${formatRichText(f.example)}</div>
              </div>
            </div>
          `
          )
          .join('')}
      </div>

      <div class="section-header" style="margin-top: 10px;">
        <span class="section-label">3 częste pułapki → co zamiast tego</span>
      </div>
      <div class="group">
        ${cs.traps
          .map(
            (t) => `
            <div class="list-row">
              <div class="row-main">
                <div class="trap-wrong">${esc(t.wrong)}</div>
                <div class="trap-right">${esc(t.right)}</div>
                <div class="trap-why">${esc(t.why)}</div>
              </div>
            </div>
          `
          )
          .join('')}
      </div>

      <div class="section-header" style="margin-top: 10px;">
        <span class="section-label">Gotowe zdania z pauzami</span>
      </div>
      <div class="group group-pad stack-sm">
        ${cs.quickScripts
          .map(
            (q) => `
            <div class="stack-xs">
              <div class="explain-kicker">${esc(q.cue)}</div>
              <div class="script-card" style="font-size: 0.96rem;">${formatScriptHtml(q.line)}</div>
              <div class="row-sub">${esc(q.note)}</div>
            </div>
          `
          )
          .join('<div class="divider-line"></div>')}
      </div>

      <div class="stack-sm" style="margin-top: 6px;">
        <button id="cs-complete-next" class="btn btn-primary btn-full" type="button">Zaliczone → Przejdź do Symulatora Miks</button>
        <button id="cs-complete-back" class="btn btn-secondary btn-full" type="button">Zalicz samą ściągawkę i wróć</button>
      </div>
    </div>
  `;

  container.querySelector('#cs-back')?.addEventListener('click', () => nav.goBack());
  container.querySelector('#cs-complete-next')?.addEventListener('click', () => {
    markModuleStep(mod.id, 'cheatSheet', `${mod.code}: Ściągawka opanowana`);
    nav.toast('Ściągawka zaliczona (+15%)');
    nav.startSession('mix', { variant: 'module', moduleId: mod.id });
  });
  container.querySelector('#cs-complete-back')?.addEventListener('click', () => {
    markModuleStep(mod.id, 'cheatSheet', `${mod.code}: Ściągawka opanowana`);
    nav.toast('Ściągawka zaliczona (+15%)');
    nav.goBack();
  });
}

// ==========================================================================
// 4. STUDIO GŁOSU (Lokalna nagrywarka + miernik pauz + odsłuch + zapis próbek)
// ==========================================================================
function renderVoiceStudioRunner(container, nav, { moduleId = null, impromptu = false, customStory = null } = {}) {
  const isModuleDrill = Boolean(moduleId && !impromptu && !customStory);
  const mod = isModuleDrill ? getModuleById(moduleId) : null;

  let promptIdx = Math.floor(Math.random() * IMPROMPTU_PROMPTS.length);
  let recording = false;
  let timerOnlyRunning = false;
  let recorderHandle = null;
  let elapsedSec = 0;
  let lastResult = null; // { blob, url, durationSec, pauseCount, pausePct }
  let savedSampleId = null;
  let micErrorMsg = '';

  const IMPROMPTU_DIAGRAM_BY_CAT = {
    Przedstawienie: 'intro_frames',
    PREP: 'prep_framework',
    Story: 'story_arc',
    'Small talk': 'opener_context',
    'Praca / Studia': 'prep_framework',
    Charyzma: 'group_gaze'
  };

  function getActiveDrill() {
    if (customStory) {
      return {
        badge: 'Bank Historii · Praktyka na głos',
        title: customStory.title,
        durationSec: 45,
        diagramKey: customStory.title?.startsWith('Moje Intro') ? 'intro_frames' : 'story_arc',
        focus: 'Haczyk/Scena → Kontrast → Pauza przed zwrotem → Czysta puenta',
        prompt: 'Opowiedz tę zapisaną sytuację w 30–45 sekund jak znajomemu przy kawie — z luźną szczęką i wyraźną pauzą przed puentą.',
        script: customStory.text,
        pacingTip: 'Nie czytaj słowo w słowo — zerknij na notatkę i opowiedz swoimi słowami o 15% wolniej.',
        checklist: [
          'Zacząłem od luźnej szczęki i spokojnego wydechu',
          'Wszedłem od razu w scenę (bez zbędnych dat i chaosu)',
          'Zrobiłem przynajmniej 2 wyraźne pauzy zamiast „yyy”',
          'Zakończyłem czystą kropką w dół ↘'
        ]
      };
    }
    if (isModuleDrill && mod) {
      return {
        badge: `${mod.code} · Studio Głosu (35%)`,
        diagramKey: (MODULE_DIAGRAM_MAP[mod.id] || {}).voice || null,
        ...mod.voiceDrill
      };
    }
    const p = IMPROMPTU_PROMPTS[promptIdx];
    return {
      badge: `Losowe wyzwanie · ${p.category}`,
      title: p.title,
      durationSec: p.durationSec,
      diagramKey: IMPROMPTU_DIAGRAM_BY_CAT[p.category] || 'intonation_pause',
      focus: p.cue,
      prompt: p.prompt,
      script: '',
      pacingTip: p.cue,
      checklist: [
        'Rozluźniłem szczękę przed pierwszym słowem (miękki start)',
        'Mówiłem spokojnym tempem z wyraźnymi przerwami na oddech',
        'Utrzymałem prostą strukturę bez plątania wątków',
        'Zakończyłem wypowiedź kropką w dół ↘'
      ]
    };
  }

  function pauseFeedbackText(pauseCount, pausePct) {
    if (pausePct >= 18 && pausePct <= 42 && pauseCount >= 2) {
      return `Świetny rytm: ${plPlural(pauseCount, 'pauza', 'pauzy', 'pauz')} (${pausePct}% ciszy) — brzmi spokojnie i pewnie.`;
    }
    if (pauseCount < 2 || pausePct < 15) {
      return `Mało przerw (${pauseCount} pauz, ${pausePct}% ciszy) — spróbuj w kolejnej próbie wstawić 2 wyraźne pauzy po 1 s.`;
    }
    return `Dużo przerw (${pauseCount} pauz, ${pausePct}% ciszy) — dobre na rozluźnienie; pilnuj miękkiego startu po pauzie.`;
  }

  function renderView() {
    const drill = getActiveDrill();
    const micOk = isMicSupported();

    container.innerHTML = `
      <div class="view-enter session-shell">
        <div class="back-bar">
          <button id="vs-back" class="back-btn" type="button">${icon('chevronLeft', 20)} Wróć</button>
          <span class="session-counter">${esc(drill.badge)}</span>
        </div>

        <div class="group group-pad stack-sm">
          <div class="row-between">
            <h2 style="font-family: var(--font-display); font-size: 1.24rem; font-weight: 600;">${esc(drill.title)}</h2>
            ${
              impromptu
                ? `<button id="vs-reroll" class="btn btn-sm btn-tinted" type="button">${icon('rotate', 14)} Inny</button>`
                : ''
            }
          </div>
          <p class="row-sub" style="color: var(--ink-secondary); font-size: 0.88rem;">${esc(drill.prompt)}</p>
          ${drill.diagramKey ? renderIllustration(drill.diagramKey, { compact: true }) : ''}
          <div class="hint-box"><strong>Cel mechaniczny:</strong> ${esc(drill.focus)}</div>
          ${drill.script ? `<div class="script-card" style="font-size: 0.96rem;">${formatScriptHtml(drill.script)}</div>` : ''}
          <p class="row-sub">${esc(drill.pacingTip)}</p>
        </div>

        <div class="meter-card">
          <div class="row-between">
            <div class="row-gap">
              <span id="vs-rec-dot" class="rec-dot ${recording ? 'is-pulsing' : ''}" style="${
                recording ? '' : 'opacity:0.25;'
              }"></span>
              <span id="vs-status-label" style="font-size:0.84rem; font-weight:600;">
                ${
                  recording
                    ? 'Nagrywam lokalnie na iPhonie...'
                    : timerOnlyRunning
                      ? 'Timer bez mikrofonu działa...'
                      : lastResult
                        ? 'Nagranie gotowe do odsłuchu'
                        : 'Gotowy do nagrania (100% offline)'
                }
              </span>
            </div>
            <span id="vs-clock" class="tabular" style="font-size:0.94rem; font-weight:700; white-space:nowrap; flex-shrink:0;">${fmtClock(elapsedSec)} / ${fmtClock(drill.durationSec)}</span>
          </div>

          <div id="vs-bars" class="level-bars" aria-hidden="true">
            ${Array.from({ length: 14 })
              .map(() => `<span class="level-bar"></span>`)
              .join('')}
          </div>

          <div class="row-between" style="font-size:0.8rem; color:var(--ink-tertiary);">
            <span>Wykryte pauzy: <strong id="vs-pause-count" class="tabular" style="color:var(--ink-primary);">${
              lastResult ? lastResult.pauseCount : 0
            }</strong></span>
            <span>Udział ciszy: <strong id="vs-pause-pct" class="tabular" style="color:var(--ink-primary);">${
              lastResult ? lastResult.pausePct : 0
            }%</strong></span>
          </div>

          ${micErrorMsg ? `<div class="feedback-strip bad">${esc(micErrorMsg)}</div>` : ''}

          <div class="row-gap">
            ${
              micOk
                ? `<button id="vs-rec-btn" class="btn ${recording ? 'btn-red' : 'btn-primary'}" style="flex:1;" type="button">
                    ${recording ? `${icon('stop', 16)} Zatrzymaj nagranie` : `${icon('mic', 16)} ${lastResult ? 'Nagraj ponownie' : 'Nagraj z mikrofonem'}`}
                  </button>`
                : ''
            }
            <button id="vs-timer-btn" class="btn btn-secondary ${micOk ? '' : 'btn-full'}" type="button" ${recording ? 'disabled' : ''}>
              ${timerOnlyRunning ? 'Stop timera' : micOk ? 'Sam timer' : 'Uruchom timer ćwiczenia'}
            </button>
          </div>

          ${
            lastResult && lastResult.url
              ? `
              <div class="divider-line"></div>
              <div class="stack-sm">
                <div class="section-label">Odsłuch i ocena tempa</div>
                <audio class="audio-native" controls src="${lastResult.url}"></audio>
                <div class="explain-block">
                  <div class="explain-kicker">Analiza pauz</div>
                  <div class="explain-why">${esc(pauseFeedbackText(lastResult.pauseCount, lastResult.pausePct))}</div>
                </div>
                <button id="vs-save-sample" class="btn btn-tinted btn-sm" type="button" ${savedSampleId ? 'disabled' : ''}>
                  ${savedSampleId ? '✓ Zapisano w Banku → Wygrane do porównań' : 'Zapisz próbkę kontrolną (do porównania za 2 tyg.)'}
                </button>
              </div>
            `
              : ''
          }
        </div>

        <div class="section-header" style="margin-top: 6px;">
          <span class="section-label">Szybki self-audit (zaznacz po próbie)</span>
        </div>
        <div class="group">
          ${drill.checklist
            .map(
              (item, i) => `
              <label class="check-row">
                <input type="checkbox" data-vs-check="${i}" />
                <span>${esc(item)}</span>
              </label>
            `
            )
            .join('')}
        </div>

        <button id="vs-complete" class="btn btn-green btn-full" type="button">
          ${isModuleDrill ? `Zalicz ćwiczenie głosu (${mod.code} · +35%)` : 'Zapisz ukończony trening głosu'}
        </button>
      </div>
    `;

    container.querySelector('#vs-back')?.addEventListener('click', () => {
      cleanupStudio();
      nav.goBack();
    });

    container.querySelector('#vs-reroll')?.addEventListener('click', () => {
      cleanupStudio();
      recording = false;
      timerOnlyRunning = false;
      elapsedSec = 0;
      lastResult = null;
      savedSampleId = null;
      micErrorMsg = '';
      promptIdx = (promptIdx + 1) % IMPROMPTU_PROMPTS.length;
      renderView();
    });

    container.querySelector('#vs-rec-btn')?.addEventListener('click', async () => {
      if (recording) {
        recording = false;
        if (recorderHandle) recorderHandle.stop();
        return;
      }
      cleanupStudio();
      timerOnlyRunning = false;
      micErrorMsg = '';
      savedSampleId = null;
      elapsedSec = 0;

      const bars = Array.from(container.querySelectorAll('#vs-bars .level-bar'));
      const clockEl = container.querySelector('#vs-clock');
      const pauseCountEl = container.querySelector('#vs-pause-count');
      const pausePctEl = container.querySelector('#vs-pause-pct');

      recording = true;
      renderView();

      const freshBars = Array.from(container.querySelectorAll('#vs-bars .level-bar'));
      const freshClock = container.querySelector('#vs-clock');
      const freshPauseCnt = container.querySelector('#vs-pause-count');
      const freshPausePct = container.querySelector('#vs-pause-pct');
      const history = new Array(freshBars.length).fill(0.08);

      recorderHandle = await startVoiceRecording({
        onLevel(info) {
          elapsedSec = info.elapsedSec;
          if (freshClock) freshClock.textContent = `${fmtClock(elapsedSec)} / ${fmtClock(drill.durationSec)}`;
          if (freshPauseCnt) freshPauseCnt.textContent = String(info.pauseCount);
          if (freshPausePct) freshPausePct.textContent = `${info.pausePct}%`;

          history.shift();
          history.push(Math.max(0.08, info.levelNorm));
          freshBars.forEach((bar, i) => {
            const val = history[i];
            bar.style.height = `${Math.round(val * 100)}%`;
            bar.classList.toggle('is-live', val > 0.14 && val <= 0.65);
            bar.classList.toggle('is-hot', val > 0.65);
          });
        },
        onComplete(res) {
          recording = false;
          recorderHandle = null;
          elapsedSec = res.durationSec;
          const url = res.blob && res.blob.size > 0 ? URL.createObjectURL(res.blob) : '';
          if (url) activeObjectUrls.push(url);
          lastResult = { ...res, url };
          renderView();
        },
        onError(err) {
          recording = false;
          recorderHandle = null;
          micErrorMsg = err.message || 'Nie udało się uruchomić mikrofonu.';
          renderView();
        }
      });

      if (!recorderHandle && recording) {
        recording = false;
        renderView();
      }
    });

    container.querySelector('#vs-timer-btn')?.addEventListener('click', () => {
      if (timerOnlyRunning) {
        cleanupStudio();
        timerOnlyRunning = false;
        renderView();
        return;
      }
      cleanupStudio();
      timerOnlyRunning = true;
      elapsedSec = 0;
      renderView();
      registerInterval(() => {
        elapsedSec += 1;
        const cEl = container.querySelector('#vs-clock');
        if (cEl) cEl.textContent = `${fmtClock(elapsedSec)} / ${fmtClock(drill.durationSec)}`;
      }, 1000);
    });

    container.querySelector('#vs-save-sample')?.addEventListener('click', async () => {
      if (!lastResult || !lastResult.blob || savedSampleId) return;
      const sampleId = `smp_${Date.now()}`;
      const existingCount = getState().voiceSamples.length;
      const label = existingCount === 0 ? 'Próbka startowa (Dzień 1)' : `Próbka kontrolna #${existingCount + 1}`;
      const ok = await saveAudioBlob(sampleId, lastResult.blob);
      addVoiceSampleMeta({
        id: sampleId,
        label,
        title: drill.title,
        durationSec: lastResult.durationSec,
        pausePct: lastResult.pausePct,
        pauseCount: lastResult.pauseCount
      });
      savedSampleId = sampleId;
      nav.toast(ok ? 'Zapisano lokalną próbkę w Bank → Wygrane!' : 'Zapisano statystyki próbki (audio bez IndexedDB).');
      renderView();
    });

    container.querySelector('#vs-complete')?.addEventListener('click', () => {
      cleanupStudio();
      if (isModuleDrill && mod) {
        markModuleStep(mod.id, 'voice', `${mod.code}: Studio Głosu ukończone`);
        nav.toast(`${mod.code}: Głos zaliczony (+35%)!`);
      } else {
        logQuickActivity({
          actions: 1,
          minutes: 3,
          type: 'voice',
          winText: `Studio Głosu: ${drill.title}`
        });
        nav.toast('Trening głosu zapisany!');
      }
      nav.goBack();
    });
  }

  renderView();
}

// ==========================================================================
// 5. MIKRO-MISJA W TERENIE (25% MODUŁU LUB Z DRABINY EKSPOZYCJI)
// ==========================================================================
function renderFieldMissionRunner(container, nav, { moduleId = null, ladderId = null } = {}) {
  const mod = moduleId ? getModuleById(moduleId) : null;
  const ladderItem = ladderId ? EXPOSURE_LADDER.find((x) => x.id === ladderId) : null;

  const mission = mod
    ? {
        badge: `${mod.code} · Misja w terenie (25%)`,
        title: mod.fieldMission.title,
        level: mod.fieldMission.level,
        instruction: mod.fieldMission.instruction,
        preTip: mod.fieldMission.preTip,
        example: mod.fieldMission.example,
        suggestedTags: mod.fieldMission.suggestedTags || []
      }
    : ladderItem
      ? {
          badge: `Drabina · Poziom ${ladderItem.level}/4`,
          title: ladderItem.title,
          level: ladderItem.level,
          instruction: ladderItem.instruction,
          preTip: 'Zrób przed rozmową 1 cichy wydech i rozluźnij zęby. Liczy się podjęta próba, nie idealna perfekcja.',
          example: ladderItem.example,
          suggestedTags: ['spokojne_tempo', 'rozmowca_sie_usmiechnal', 'brak_paniki']
        }
      : {
          badge: 'Własna rozmowa w terenie',
          title: 'Zapisz rozmowę z dzisiaj',
          level: 1,
          instruction: 'Zapisz dowolną dzisiejszą rozmowę lub małe zagadanie, żeby budować bazę pozytywnych dowodów.',
          preTip: 'Każda mała próba z żywym człowiekiem przeprogramowuje dawne skojarzenia ze szkoły.',
          example: '',
          suggestedTags: ['spokojne_tempo', 'rozmowca_sie_usmiechnal']
        };

  let stress = 3;
  const selectedTags = new Set();
  const stressLabels = ['Luz', 'Lekki', 'Średni', 'Spory', 'Duży'];

  container.innerHTML = `
    <div class="view-enter session-shell">
      <div class="back-bar">
        <button id="fm-back" class="back-btn" type="button">${icon('chevronLeft', 20)} Wróć</button>
        <span class="session-counter">${esc(mission.badge)}</span>
      </div>

      <div class="group group-pad stack-sm">
        <div class="row-between">
          <h2 style="font-size: 1.2rem; font-weight: 700;">${esc(mission.title)}</h2>
          <span class="meta-dot is-orange">Poz. ${mission.level}/4</span>
        </div>
        <p style="font-size: 0.92rem; color: var(--ink-primary); line-height: 1.48;">${esc(mission.instruction)}</p>
        ${
          mission.example
            ? `<div class="script-card" style="font-size: 0.92rem;">${formatScriptHtml(mission.example)}</div>`
            : ''
        }
        <div class="hint-box"><strong>Wskazówka przed startem:</strong> ${esc(mission.preTip)}</div>
        <button id="fm-sos" class="btn btn-tinted btn-sm" type="button">Potrzebujesz spokoju przed wejściem? Odpal SOS (60 s)</button>
      </div>

      <div class="section-header" style="margin-top: 8px;">
        <span class="section-label">Po wykonaniu misji · Zapisz dowód</span>
      </div>

      <div class="group group-pad stack-md">
        <div class="stack-xs">
          <div class="row-title is-strong" style="font-size: 0.9rem;">Jaki był poziom stresu (1 = pełen luz, 5 = duży stres)?</div>
          <div class="stress-scale" id="fm-stress-scale">
            ${[1, 2, 3, 4, 5]
              .map(
                (val) => `
                <button class="stress-btn ${val === stress ? 'active' : ''}" type="button" data-stress="${val}">
                  <strong>${val}</strong>
                  <span>${stressLabels[val - 1]}</span>
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="stack-xs">
          <div class="row-title is-strong" style="font-size: 0.9rem;">Co zadziałało / jaki dostałeś feedback?</div>
          <div class="row-wrap" id="fm-tags">
            ${FEEDBACK_TAGS.map(
              (t) => `
                <button class="tag-toggle" type="button" data-tag-id="${esc(t.id)}">${esc(t.label)}</button>
              `
            ).join('')}
          </div>
        </div>

        <div class="stack-xs">
          <label for="fm-note" class="row-title is-strong" style="font-size: 0.9rem;">Krótka notatka (opcjonalnie)</label>
          <textarea id="fm-note" class="writing-area" style="min-height: 82px;" placeholder="Np. Rozmówca sam pociągnął temat o kawie, zaciąłem się raz ale na luzie poszedłem dalej..."></textarea>
        </div>

        <button id="fm-save" class="btn btn-green btn-full" type="button">
          ${mod ? `Zalicz misję w terenie (${mod.code} · +25%)` : 'Zapisz w Dzienniku Wygranych'}
        </button>
      </div>
    </div>
  `;

  container.querySelector('#fm-back')?.addEventListener('click', () => nav.goBack());
  container.querySelector('#fm-sos')?.addEventListener('click', () => nav.startSession('sos'));

  const stressBtns = Array.from(container.querySelectorAll('[data-stress]'));
  stressBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stress = Number(btn.dataset.stress);
      stressBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.stress) === stress));
    });
  });

  container.querySelectorAll('[data-tag-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.tagId;
      if (selectedTags.has(id)) {
        selectedTags.delete(id);
        btn.classList.remove('active');
      } else {
        selectedTags.add(id);
        btn.classList.add('active');
      }
    });
  });

  container.querySelector('#fm-save')?.addEventListener('click', () => {
    const note = container.querySelector('#fm-note')?.value || '';
    addFieldWin({
      title: mission.title,
      moduleId: mod ? mod.id : null,
      ladderId: ladderItem ? ladderItem.id : null,
      stress,
      tags: Array.from(selectedTags),
      note
    });
    nav.toast(mod ? `${mod.code}: Misja w terenie zaliczona (+25%)!` : 'Zapisano wygraną w Dzienniku!');
    nav.goBack();
  });
}

// ==========================================================================
// 6. DRABINA EKSPOZYCJI (POZIOMY 1–4)
// ==========================================================================
function renderExposureLadderView(container, nav) {
  const state = getState();
  const levelNames = {
    1: 'Poziom 1 · Rozgrzewka (niski próg)',
    2: 'Poziom 2 · Krótkie rozmowy i pauza',
    3: 'Poziom 3 · Struktura, przedstawienie i historie',
    4: 'Poziom 4 · Grupa, humor i pełny luz'
  };

  container.innerHTML = `
    <div class="view-enter">
      <div class="back-bar">
        <button id="lad-back" class="back-btn" type="button">${icon('chevronLeft', 20)} Studio</button>
        <span class="session-counter">${Object.keys(state.ladderDone).length} / ${EXPOSURE_LADDER.length}</span>
      </div>
      <h1 class="large-title" style="font-size: 1.6rem;">Drabina Mikro-Misji</h1>
      <p class="row-sub" style="margin-bottom: 12px;">
        Pewność siebie rośnie w terenie, krok po kroku. Wybierz 1 małe wyzwanie na dziś, wykonaj je i zapisz poziom stresu.
      </p>

      ${[1, 2, 3, 4]
        .map((lvl) => {
          const items = EXPOSURE_LADDER.filter((x) => x.level === lvl);
          return `
            <div class="section-header">
              <span class="section-label">${esc(levelNames[lvl])}</span>
            </div>
            <div class="group">
              ${items
                .map((item) => {
                  const times = state.ladderDone[item.id] || 0;
                  return `
                    <button class="list-row" type="button" data-ladder-id="${esc(item.id)}">
                      <span class="ios-check ${times > 0 ? 'is-done' : ''}">${icon('check', 13)}</span>
                      <div class="row-main">
                        <div class="row-title">${esc(item.title)}</div>
                        <div class="row-sub">${esc(item.instruction)}</div>
                      </div>
                      <span class="row-trailing">${times > 0 ? `${times}×` : ''} <span class="chevron">${icon('chevronRight', 16)}</span></span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  container.querySelector('#lad-back')?.addEventListener('click', () => nav.goBack());
  container.querySelectorAll('[data-ladder-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      nav.startSession('field', { ladderId: btn.dataset.ladderId });
    });
  });
}

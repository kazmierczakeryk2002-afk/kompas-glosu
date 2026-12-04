import {
  getState,
  getModuleCompletion,
  getNextRecommendedAction,
  getPendingVoiceModules,
  getPendingFieldModules,
  getBacklogModules,
  getActiveMistakes,
  getWeakModulesSummary,
  getPillarScores,
  getOverallReadiness,
  getLast7Days,
  getStressTrend,
  addStoryEntry,
  clearResumableSession
} from '../engine/state.js';
import { MODULE_STEPS } from '../data/curriculum.js';
import { icon, esc, plPlural, formatDatePl } from './icons.js';

function openQuickStoryModal(nav, onSaved) {
  nav.openModal(
    `
    <div class="modal-sheet stack-md" role="dialog" aria-modal="true" aria-labelledby="qs-title">
      <div class="row-between" style="padding: 0 4px;">
        <h2 id="qs-title" style="font-size: 1.08rem; font-weight: 600;">Homework for Life · 1 moment z dziś</h2>
        <button id="qs-close" class="btn-plain" type="button">Anuluj</button>
      </div>
      <p class="row-sub" style="padding: 0 4px;">
        Zapisz w 20 sekund 1 drobną rzecz, która była dziś zabawna, dziwna albo warta opowiedzenia znajomym lub w pracy.
      </p>
      <div class="stack-sm">
        <input id="qs-headline" class="ios-input" type="text" maxlength="90" placeholder="Krótki tytuł (np. Akcja z kurierem i karmą dla kota)" />
        <textarea id="qs-body" class="writing-area" style="min-height: 96px;" placeholder="Co się stało? (1–2 zdania: scena + kontrast/puenta)"></textarea>
        <div class="row-wrap" id="qs-tag-row">
          ${['Codzienne', 'Praca / Studia', 'Zabawne', 'Ludzie']
            .map(
              (tag, idx) => `
              <button class="tag-toggle ${idx === 0 ? 'active' : ''}" type="button" data-story-tag="${esc(tag)}">${esc(tag)}</button>
            `
            )
            .join('')}
        </div>
      </div>
      <button id="qs-save" class="btn btn-primary btn-full" type="button">Zapisz w Banku Historii</button>
    </div>
  `,
    (el, close) => {
      let chosenTag = 'Codzienne';
      el.querySelector('#qs-close')?.addEventListener('click', close);
      const tagBtns = Array.from(el.querySelectorAll('[data-story-tag]'));
      tagBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          chosenTag = btn.dataset.storyTag;
          tagBtns.forEach((b) => b.classList.toggle('active', b.dataset.storyTag === chosenTag));
        });
      });
      el.querySelector('#qs-save')?.addEventListener('click', () => {
        const title = (el.querySelector('#qs-headline')?.value || '').trim();
        const text = (el.querySelector('#qs-body')?.value || '').trim();
        if (!title && !text) {
          nav.toast('Wpisz chociaż 1 krótkie zdanie.');
          return;
        }
        addStoryEntry({ title: title || text.slice(0, 50), text: text || title, tag: chosenTag });
        close();
        nav.toast('Dodano do Banku Historii!');
        if (onSaved) onSaved();
      });
    }
  );
}

export function renderTodayView(container, nav) {
  const state = getState();
  const mode = state.mode;
  const rec = getNextRecommendedAction(mode, state);
  const mod = rec.module;
  const modComp = getModuleCompletion(mod.id, state);
  const pendingVoice = getPendingVoiceModules(state);
  const pendingField = getPendingFieldModules(state);
  const backlog = getBacklogModules(state);
  const weakList = getActiveMistakes(50, state);
  const weakSummary = getWeakModulesSummary(state).slice(0, 3);
  const pillars = getPillarScores(state);
  const readiness = getOverallReadiness(state);
  const stressTrend = getStressTrend(state);
  const last7 = getLast7Days(state);
  const maxAct = Math.max(3, ...last7.map((d) => d.actions));

  const modeDescriptions = {
    quiet: 'Tryb cichy (40%): 3–5 min kciukiem w przerwie — ściągawka, symulator rozmów i Bank Historii.',
    voice: 'Tryb głosu (35%): 5 min w domu lub aucie — rozgrzewka żuchwy i nagrywarka z miernikiem pauz.',
    field: 'Tryb terenu (25%): 1 mała misja z żywym człowiekiem + zapis pozytywnego feedbacku.'
  };

  const pendingQueue = mode === 'voice' ? pendingVoice : mode === 'field' ? pendingField : [];

  container.innerHTML = `
    <div class="view-enter">
      <h1 class="large-title">Dziś</h1>

      <!-- Szybki przycisk SOS 60s -->
      <button id="today-sos-btn" class="sos-banner" type="button">
        <span class="ios-glyph red">${icon('shield', 18)}</span>
        <div class="row-main">
          <div class="row-title is-strong">SOS · 60 s przed rozmową lub przedstawieniem</div>
          <div class="row-sub">Oddech → reset żuchwy → Twoja gotowa karta startowa</div>
        </div>
        <span class="chevron">${icon('chevronRight', 18)}</span>
      </button>

      <!-- Przełącznik 3 trybów dnia -->
      <div style="margin-top: 12px;">
        <div class="segmented" role="tablist" aria-label="Tryb treningu">
          <button class="seg-btn ${mode === 'quiet' ? 'active' : ''}" data-pick-mode="quiet" type="button">Cicho (40%)</button>
          <button class="seg-btn ${mode === 'voice' ? 'active' : ''}" data-pick-mode="voice" type="button">Głos (35%)</button>
          <button class="seg-btn ${mode === 'field' ? 'active' : ''}" data-pick-mode="field" type="button">Teren (25%)</button>
        </div>
        <p class="section-footer">${esc(modeDescriptions[mode])}</p>
      </div>

      <!-- Baner przerwanej sesji -->
      ${
        state.resumableSession
          ? `
          <div class="group group-pad stack-sm" style="margin-top: 14px;">
            <div class="row-between">
              <span class="meta-dot is-blue">Niedokończony Symulator</span>
              <button id="today-discard-resume" class="btn-plain" style="min-height:24px; font-size:0.78rem; color:var(--ink-tertiary);" type="button">Odrzuć</button>
            </div>
            <div class="row-title is-strong">${esc(state.resumableSession.title || 'Symulator rozmowy')}</div>
            <div class="row-sub">Zatrzymano na zadaniu ${Number(state.resumableSession.index || 0) + 1} z ${
              state.resumableSession.itemIds?.length || 6
            }.</div>
            <button id="today-resume-btn" class="btn btn-primary btn-full" type="button">Wznów od miejsca przerwania</button>
          </div>
        `
          : ''
      }

      <!-- Miękki bufor 3 modułów czekających na Głos / Teren -->
      ${
        backlog.length >= 3
          ? `
          <div class="guardrail-box" style="margin-top: 14px;">
            <div class="guardrail-title">${icon('alert', 16)} ${plPlural(backlog.length, 'moduł czeka', 'moduły czekają', 'modułów czeka')} na głos lub teren</div>
            <div class="guardrail-body">
              Masz już solidną teorię z ${backlog.map((m) => m.code).slice(0, 4).join(', ')}. Domknij choć 1 ćwiczenie głosem albo mikro-misję z ludźmi, żeby mięśnie i pewność siebie nadążyły za głową.
            </div>
            <div class="row-gap">
              <button id="guardrail-voice" class="btn btn-sm btn-primary" type="button">Domknij głos (${backlog[0].code})</button>
              <button id="guardrail-field" class="btn btn-sm btn-secondary" type="button">Misja w terenie</button>
            </div>
          </div>
        `
          : ''
      }

      <!-- Kolejka zaległych kroków w trybie Głos lub Teren -->
      ${
        pendingQueue.length > 0
          ? `
          <div class="section-header">
            <span class="section-label">${
              mode === 'voice' ? 'Czeka na Studio Głosu' : 'Czeka na test w terenie'
            }</span>
            <span class="section-label tabular">${pendingQueue.length}</span>
          </div>
          <div class="group">
            ${pendingQueue
              .slice(0, 3)
              .map(
                (pm) => `
                <button class="list-row" type="button" data-queue-mod="${pm.id}" data-queue-step="${mode}">
                  <span class="ios-check is-warn">${icon('mic', 12)}</span>
                  <div class="row-main">
                    <div class="row-title is-strong">${esc(pm.code)} · ${esc(
                      mode === 'voice' ? pm.voiceDrill.title : pm.fieldMission.title
                    )}</div>
                    <div class="row-sub">${esc(pm.title)}</div>
                  </div>
                  <span class="chevron">${icon('chevronRight', 16)}</span>
                </button>
              `
              )
              .join('')}
          </div>
        `
          : ''
      }

      <!-- Główna karta rekomendowanego kroku -->
      <div class="section-header">
        <span class="section-label">Teraz na tapecie · ${esc(mod.code)}</span>
        <button id="today-open-mod" class="section-action" type="button">Szczegóły modułu</button>
      </div>
      <div class="group group-pad stack-sm">
        <div class="row-between">
          <span class="meta-dot ${
            modComp.statusTone === 'green' ? 'is-green' : modComp.statusTone === 'orange' ? 'is-orange' : 'is-blue'
          }">${esc(modComp.statusLabel)}</span>
          <span class="row-sub tabular">${modComp.percent}%</span>
        </div>
        <div>
          <div class="row-title is-strong" style="font-size: 1.06rem;">${esc(mod.title)}</div>
          <div class="row-sub" style="margin-top: 3px;">${esc(rec.reason)}</div>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${modComp.isFullyDone ? 'is-done' : modComp.quietDone ? 'is-warn' : ''}" style="width:${modComp.percent}%"></div>
        </div>

        <button id="today-start-rec" class="btn btn-primary btn-full" type="button" style="margin-top: 2px;">
          ${esc(rec.step.label)}${rec.step.label.includes(rec.step.duration) ? '' : ` · ${esc(rec.step.duration)}`}
        </button>

        <div class="row-between" style="padding-top: 2px;">
          ${MODULE_STEPS.map((st) => {
            const done = Boolean(modComp.steps[st.key]);
            return `
              <button class="btn-plain" style="font-size:0.76rem; color:${done ? 'var(--green-ink)' : 'var(--ink-tertiary)'};" data-quick-step="${st.key}" type="button">
                ${done ? '✓ ' : ''}${esc(st.shortLabel)}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Szybkie codzienne nawyki (Bruksizm + Bank Historii) -->
      <div class="section-header">
        <span class="section-label">Codzienne mikro-nawyki (2 min)</span>
      </div>
      <div class="group">
        <button id="today-warmup-btn" class="list-row indent-divider" type="button">
          <span class="ios-glyph teal">${icon('wind', 17)}</span>
          <div class="row-main">
            <div class="row-title">Reset żuchwy i głosu (bruksizm)</div>
            <div class="row-sub">2 min: rozluźnienie żwaczy + ciche mruczenie SOVT</div>
          </div>
          <span class="row-trailing">${state.warmupsCompleted}× <span class="chevron">${icon('chevronRight', 16)}</span></span>
        </button>
        <button id="today-story-btn" class="list-row indent-divider" type="button">
          <span class="ios-glyph orange">${icon('plus', 17)}</span>
          <div class="row-main">
            <div class="row-title">Zapisz 1 moment z dziś (Homework for Life)</div>
            <div class="row-sub">Zawsze będziesz mieć o czym opowiedzieć w pracy i ze znajomymi</div>
          </div>
          <span class="row-trailing">${state.stories.length} <span class="chevron">${icon('chevronRight', 16)}</span></span>
        </button>
      </div>

      <!-- Słabe punkty (jeśli istnieją) -->
      ${
        weakList.length > 0
          ? `
          <div class="section-header">
            <span class="section-label">Do utrwalenia (2×)</span>
          </div>
          <div class="group">
            <button id="today-weak-btn" class="list-row indent-divider" type="button">
              <span class="ios-glyph red">${icon('target', 17)}</span>
              <div class="row-main">
                <div class="row-title is-strong">Napraw słabe punkty (${weakList.length})</div>
                <div class="row-sub">Najwięcej: ${weakSummary
                  .map((x) => `${x.module.code} (${x.count})`)
                  .join(', ')}</div>
              </div>
              <span class="chevron">${icon('chevronRight', 16)}</span>
            </button>
          </div>
        `
          : ''
      }

      <!-- DASHBOARD PROGRESU -->
      <div class="section-header">
        <span class="section-label">Twój progres</span>
        <button id="today-open-wins" class="section-action" type="button">Dziennik wygranych</button>
      </div>

      <div class="stat-split">
        <button id="stat-readiness" class="stat-cell" type="button">
          <div class="stat-kicker">Gotowość ogólna</div>
          <div class="stat-num">${readiness}%</div>
          <div class="stat-note">Moduły + realna praktyka</div>
        </button>
        <button id="stat-stress" class="stat-cell" type="button">
          <div class="stat-kicker">Teren i feedback</div>
          <div class="stat-num">${
            stressTrend.count > 0 ? `${stressTrend.avgRecent}/5` : `${state.wins.length}`
          }</div>
          <div class="stat-note">${
            stressTrend.count >= 4 && stressTrend.delta < 0
              ? `Stres spadł o ${Math.abs(stressTrend.delta)} pkt!`
              : stressTrend.count > 0
                ? `${plPlural(stressTrend.totalTags, 'dobry sygnał', 'dobre sygnały', 'dobrych sygnałów')} z rozmów`
                : 'Zapisz 1. rozmowę w terenie'
          }</div>
        </button>
      </div>

      <!-- 4 Filary kompetencji -->
      <div class="group group-pad" style="margin-top: 10px;">
        <div class="row-between" style="margin-bottom: 12px;">
          <span class="section-label">4 filary mówcy</span>
          <span class="row-sub tabular">${pillars.reduce((s, p) => s + p.doneCount, 0)}/12 na 100%</span>
        </div>
        <div class="pillar-list">
          ${pillars
            .map(
              (p) => `
              <div class="pillar-item">
                <div class="pillar-head">
                  <span class="pillar-name">${esc(p.code)} · ${esc(p.shortTitle)}</span>
                  <span class="pillar-val">${p.percent}%</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill ${
                    p.percent === 100 ? 'is-done' : p.id === 2 ? 'is-teal' : p.id === 3 ? 'is-warn' : ''
                  }" style="width:${p.percent}%"></div>
                </div>
              </div>
            `
            )
            .join('')}
        </div>
      </div>

      <!-- Spokojny rytm 7 dni (bez toksycznego zerowania streaka) -->
      <div class="group group-pad" style="margin-top: 10px;">
        <div class="row-between">
          <span class="section-label">Rytm ostatnich 7 dni</span>
          <span class="row-sub tabular">${plPlural(
            last7.filter((d) => d.actions > 0).length,
            'aktywny dzień',
            'aktywne dni',
            'aktywnych dni'
          )}</span>
        </div>
        <div class="rhythm-days">
          ${last7
            .map((d) => {
              const h = d.actions > 0 ? Math.max(18, Math.round((d.actions / maxAct) * 100)) : 0;
              return `
                <div class="rhythm-day ${d.isToday ? 'is-today' : ''}">
                  <div class="rhythm-bar-wrap" title="${esc(d.key)}: ${d.actions}">
                    <div class="rhythm-bar" style="height:${h}%"></div>
                  </div>
                  <span class="rhythm-label">${esc(d.label)}</span>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <!-- Ostatnie mikro-zwycięstwa -->
      ${
        state.recentWins.length > 0
          ? `
          <div class="section-header">
            <span class="section-label">Ostatnie mikro-zwycięstwa</span>
          </div>
          <div class="group">
            ${state.recentWins
              .slice(0, 4)
              .map(
                (w) => `
                <div class="list-row">
                  <span class="ios-check is-done">${icon('check', 12)}</span>
                  <div class="row-main">
                    <div class="row-title" style="font-size:0.88rem;">${esc(w.text)}</div>
                  </div>
                  <span class="row-trailing" style="font-size:0.74rem;">${esc(formatDatePl(w.dateKey))}</span>
                </div>
              `
              )
              .join('')}
          </div>
        `
          : ''
      }
    </div>
  `;

  container.querySelector('#today-sos-btn')?.addEventListener('click', () => nav.startSession('sos'));
  container.querySelectorAll('[data-pick-mode]').forEach((btn) => {
    btn.addEventListener('click', () => nav.setMode(btn.dataset.pickMode));
  });

  container.querySelector('#today-resume-btn')?.addEventListener('click', () => {
    nav.startSession('mix', { resume: true });
  });
  container.querySelector('#today-discard-resume')?.addEventListener('click', () => {
    clearResumableSession();
    renderTodayView(container, nav);
  });

  container.querySelector('#guardrail-voice')?.addEventListener('click', () => {
    if (backlog[0]) nav.startSession('voice', { moduleId: backlog[0].id });
  });
  container.querySelector('#guardrail-field')?.addEventListener('click', () => {
    if (backlog[0]) nav.startSession('field', { moduleId: backlog[0].id });
  });

  container.querySelectorAll('[data-queue-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      nav.startSession(btn.dataset.queueStep, { moduleId: Number(btn.dataset.queueMod) });
    });
  });

  container.querySelector('#today-open-mod')?.addEventListener('click', () => nav.openModule(mod.id));
  container.querySelector('#today-start-rec')?.addEventListener('click', () => {
    const key = rec.step.key;
    if (key === 'mix') nav.startSession('mix', { variant: 'module', moduleId: mod.id });
    else nav.startSession(key, { moduleId: mod.id });
  });

  container.querySelectorAll('[data-quick-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.quickStep;
      if (key === 'mix') nav.startSession('mix', { variant: 'module', moduleId: mod.id });
      else nav.startSession(key, { moduleId: mod.id });
    });
  });

  container.querySelector('#today-warmup-btn')?.addEventListener('click', () => {
    nav.startSession('warmup', { routineId: 'express' });
  });
  container.querySelector('#today-story-btn')?.addEventListener('click', () => {
    openQuickStoryModal(nav, () => renderTodayView(container, nav));
  });
  container.querySelector('#today-weak-btn')?.addEventListener('click', () => {
    nav.startSession('mix', { variant: 'weak' });
  });
  container.querySelector('#today-open-wins')?.addEventListener('click', () => {
    nav.goTab('bank', { subTab: 'wins' });
  });
  container.querySelector('#stat-readiness')?.addEventListener('click', () => nav.goTab('roadmap'));
  container.querySelector('#stat-stress')?.addEventListener('click', () => {
    nav.goTab('bank', { subTab: 'wins' });
  });
}

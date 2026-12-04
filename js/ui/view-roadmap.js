import { PHASES, MODULES, MODULE_STEPS, getModuleById, getPhaseById } from '../data/curriculum.js';
import {
  getState,
  updateState,
  getModuleCompletion,
  getActiveMistakes
} from '../engine/state.js';
import { icon, esc, plPlural } from './icons.js';

export function renderRoadmapView(container, nav, selectedModuleId = null) {
  if (selectedModuleId) {
    renderModuleDetail(container, nav, selectedModuleId);
    return;
  }

  const state = getState();
  const mistakesByMod = {};
  for (const m of getActiveMistakes(100, state)) {
    mistakesByMod[m.moduleId] = (mistakesByMod[m.moduleId] || 0) + 1;
  }
  const doneModules = MODULES.filter((m) => getModuleCompletion(m.id, state).isFullyDone).length;

  container.innerHTML = `
    <div class="view-enter">
      <div class="row-between">
        <h1 class="large-title" style="margin-bottom: 4px;">Ścieżka</h1>
        <span class="row-sub tabular" style="font-weight: 600;">${doneModules} / ${MODULES.length} na 100%</span>
      </div>
      <p class="row-sub" style="margin-bottom: 14px;">
        4 etapy od rozluźnienia żuchwy i spokoju przed blokiem po swobodny small talk, storytelling i luz w grupie.
      </p>

      ${PHASES.map((phase) => {
        const mods = phase.moduleIds.map((id) => getModuleById(id));
        const phaseAvg = Math.round(
          mods.reduce((acc, m) => acc + getModuleCompletion(m.id, state).percent, 0) / mods.length
        );

        return `
          <div class="section-header">
            <span class="section-label">${esc(phase.code)} · ${esc(phase.shortTitle)}</span>
            <span class="section-label tabular">${phaseAvg}%</span>
          </div>
          <div class="group">
            ${mods
              .map((mod) => {
                const c = getModuleCompletion(mod.id, state);
                const isActive = state.activeModuleId === mod.id;
                const errCount = mistakesByMod[mod.id] || 0;
                const checkClass = c.isFullyDone
                  ? 'is-done'
                  : c.quietDone
                    ? 'is-warn'
                    : isActive
                      ? 'is-next'
                      : '';
                return `
                  <button class="list-row" type="button" data-open-mod="${mod.id}">
                    <span class="ios-check ${checkClass}">${icon('check', 13)}</span>
                    <div class="row-main">
                      <div class="row-title ${isActive ? 'is-strong' : ''}">
                        ${esc(mod.code)} · ${esc(mod.title)}
                      </div>
                      <div class="row-sub">
                        ${esc(c.statusLabel)}${errCount > 0 ? ` · ${plPlural(errCount, 'błąd', 'błędy', 'błędów')}` : ''}
                      </div>
                      <div class="progress-track" style="margin-top: 6px; height: 3px;">
                        <div class="progress-fill ${
                          c.isFullyDone ? 'is-done' : c.quietDone ? 'is-warn' : ''
                        }" style="width:${c.percent}%"></div>
                      </div>
                    </div>
                    <span class="row-trailing">${c.percent}% <span class="chevron">${icon('chevronRight', 16)}</span></span>
                  </button>
                `;
              })
              .join('')}
          </div>
          <p class="section-footer">${esc(phase.subtitle)}</p>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('[data-open-mod]').forEach((btn) => {
    btn.addEventListener('click', () => nav.openModule(Number(btn.dataset.openMod)));
  });
}

function renderModuleDetail(container, nav, moduleId) {
  const state = getState();
  const mod = getModuleById(moduleId);
  const phase = getPhaseById(mod.phaseId);
  const comp = getModuleCompletion(mod.id, state);
  const isActive = state.activeModuleId === mod.id;
  const modWeak = getActiveMistakes(100, state).filter((m) => m.moduleId === mod.id);

  container.innerHTML = `
    <div class="view-enter">
      <div class="back-bar">
        <button id="mod-back" class="back-btn" type="button">${icon('chevronLeft', 20)} Ścieżka</button>
        <span class="session-counter">${esc(phase.code)} · ${esc(mod.code)}</span>
      </div>

      <div class="group group-pad stack-sm">
        <div class="row-between">
          <span class="meta-dot ${
            comp.statusTone === 'green' ? 'is-green' : comp.statusTone === 'orange' ? 'is-orange' : 'is-blue'
          }">${esc(comp.statusLabel)}</span>
          <span class="row-sub tabular" style="font-weight:700;">${comp.percent}%</span>
        </div>
        <h2 style="font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em;">${esc(mod.title)}</h2>
        <p class="row-sub" style="color: var(--ink-secondary); font-size: 0.88rem;">${esc(mod.subtitle)}</p>
        <div class="progress-track">
          <div class="progress-fill ${
            comp.isFullyDone ? 'is-done' : comp.quietDone ? 'is-warn' : ''
          }" style="width:${comp.percent}%"></div>
        </div>
        <div class="row-between" style="padding-top: 2px;">
          <span class="row-sub">Cicho 40% · Głos 35% · Teren 25%</span>
          ${
            !isActive
              ? `<button id="mod-set-active" class="btn-plain" style="font-size:0.82rem; min-height:28px;" type="button">Ustaw jako aktywny</button>`
              : `<span class="meta-dot is-blue">Aktywny</span>`
          }
        </div>
      </div>

      <div class="section-header">
        <span class="section-label">4 kroki modułu (suma = 100%)</span>
      </div>
      <div class="group">
        ${MODULE_STEPS.map((step) => {
          const done = Boolean(comp.steps[step.key]);
          const modeLabel = step.mode === 'quiet' ? 'Cicho' : step.mode === 'voice' ? 'Głos' : 'Teren';
          return `
            <button class="list-row" type="button" data-run-step="${step.key}">
              <span class="ios-check ${done ? 'is-done' : ''}">${icon('check', 13)}</span>
              <div class="row-main">
                <div class="row-title is-strong">${esc(step.label)}</div>
                <div class="row-sub">${esc(modeLabel)} · waga ${step.weight}% · ${esc(step.duration)}</div>
              </div>
              <span class="chevron">${icon('chevronRight', 16)}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${
        modWeak.length > 0
          ? `
          <div class="section-header">
            <span class="section-label">Słabe punkty w tym module</span>
          </div>
          <div class="group">
            <button id="mod-fix-weak" class="list-row indent-divider" type="button">
              <span class="ios-glyph red">${icon('target', 17)}</span>
              <div class="row-main">
                <div class="row-title">Utrwal ${plPlural(modWeak.length, 'potknięcie', 'potknięcia', 'potknięć')}</div>
                <div class="row-sub">Znikną z listy po 2 poprawnych odpowiedziach w osobnych sesjach</div>
              </div>
              <span class="chevron">${icon('chevronRight', 16)}</span>
            </button>
          </div>
        `
          : ''
      }

      ${
        mod.externalResource
          ? `
          <div class="section-header">
            <span class="section-label">Sprawdzone źródło do pogłębienia</span>
          </div>
          <div class="group">
            <a class="list-row" href="${esc(mod.externalResource.url)}" target="_blank" rel="noopener noreferrer">
              <div class="row-main">
                <div class="row-title">${esc(mod.externalResource.title)}</div>
                <div class="row-sub">${esc(mod.externalResource.note)}</div>
              </div>
              <span class="row-trailing">${icon('external', 16)}</span>
            </a>
          </div>
        `
          : ''
      }
    </div>
  `;

  container.querySelector('#mod-back')?.addEventListener('click', () => nav.goTab('roadmap'));
  container.querySelector('#mod-set-active')?.addEventListener('click', () => {
    updateState({ activeModuleId: mod.id });
    nav.toast(`Ustawiono ${mod.code} jako aktywny moduł.`);
    renderModuleDetail(container, nav, mod.id);
  });

  container.querySelectorAll('[data-run-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.runStep;
      if (key === 'mix') nav.startSession('mix', { variant: 'module', moduleId: mod.id });
      else nav.startSession(key, { moduleId: mod.id });
    });
  });

  container.querySelector('#mod-fix-weak')?.addEventListener('click', () => {
    nav.startSession('mix', { variant: 'weak' });
  });
}

import {
  getModuleById,
  getExerciseById,
  getAllExercises
} from '../data/curriculum.js';
import {
  getState,
  markModuleStep,
  recordMistake,
  recordMistakeFix,
  getActiveMistakes,
  saveResumableSession,
  clearResumableSession,
  logQuickActivity
} from '../engine/state.js';
import { icon, esc, plPlural } from './icons.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const TYPE_LABELS = {
  chat: 'Symulacja rozmowy',
  builder: 'Układanka struktury',
  errorSpot: 'Pułapka do naprawy',
  scenario: 'Sytuacja z życia'
};

export function renderMixRunner(container, nav, { variant = 'module', moduleId = 1, resume = false } = {}) {
  const state = getState();
  const sessionToken = `mix_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  let itemIds = [];
  let index = 0;
  let score = 0;
  let newMistakes = 0;
  let graduatedCount = 0;
  let sessionTitle = '';
  let targetModuleId = Number(moduleId) || 1;

  if (resume && state.resumableSession && Array.isArray(state.resumableSession.itemIds)) {
    const rs = state.resumableSession;
    itemIds = rs.itemIds.filter((id) => getExerciseById(id));
    index = Math.min(itemIds.length, Math.max(0, Number(rs.index) || 0));
    score = Number(rs.score) || 0;
    newMistakes = Number(rs.newMistakes) || 0;
    graduatedCount = Number(rs.graduatedCount) || 0;
    variant = rs.variant || variant;
    targetModuleId = Number(rs.moduleId) || targetModuleId;
    sessionTitle = rs.title || 'Wznowiony Symulator';
  } else if (variant === 'weak') {
    const weak = getActiveMistakes(10, state);
    itemIds = weak.map((m) => m.itemId);
    sessionTitle = 'Naprawa słabych punktów';
  } else if (variant === 'sprint') {
    const all = shuffle(getAllExercises()).slice(0, 6);
    itemIds = all.map((e) => e.id);
    sessionTitle = 'Szybki Sprint Miks (6 zadań)';
  } else {
    const mod = getModuleById(targetModuleId);
    itemIds = mod.mix.map((e) => e.id);
    sessionTitle = `${mod.code} · Symulator rozmowy`;
  }

  if (itemIds.length === 0) {
    container.innerHTML = `
      <div class="view-enter stack-md">
        <div class="back-bar">
          <button id="mix-empty-back" class="back-btn" type="button">${icon('chevronLeft', 20)} Wróć</button>
        </div>
        <div class="complete-box">
          <div class="complete-circle">${icon('check', 26)}</div>
          <h2 style="font-size: 1.15rem; font-weight: 700;">Czysta lista słabych punktów</h2>
          <p class="row-sub" style="max-width: 300px;">Wszystkie trudniejsze sytuacje zostały już utrwalone po 2 razy w osobnych sesjach.</p>
          <button id="mix-empty-go" class="btn btn-primary btn-full" type="button" style="margin-top: 8px;">Wróć do ekranu Dziś</button>
        </div>
      </div>
    `;
    container.querySelector('#mix-empty-back')?.addEventListener('click', () => nav.goBack());
    container.querySelector('#mix-empty-go')?.addEventListener('click', () => nav.goTab('today'));
    return;
  }

  function persistProgress() {
    if (index >= itemIds.length) {
      clearResumableSession();
      return;
    }
    saveResumableSession({
      variant,
      moduleId: targetModuleId,
      title: sessionTitle,
      itemIds,
      index,
      score,
      newMistakes,
      graduatedCount,
      updatedAt: new Date().toISOString()
    });
  }

  function renderComplete() {
    clearResumableSession();
    const total = itemIds.length;
    const pct = Math.round((score / total) * 100);

    if (variant === 'module') {
      const mod = getModuleById(targetModuleId);
      markModuleStep(targetModuleId, 'mix', `${mod.code}: Symulator rozmowy (${score}/${total})`);
    } else {
      logQuickActivity({
        actions: 1,
        minutes: 3,
        type: 'quiet',
        winText: `${sessionTitle}: wynik ${score}/${total}`
      });
    }

    const stillWeak = getActiveMistakes(50).length;

    container.innerHTML = `
      <div class="view-enter stack-md">
        <div class="complete-box">
          <div class="complete-circle">${icon('check', 26)}</div>
          <h2 style="font-size: 1.25rem; font-weight: 700;">Sesja ukończona</h2>
          <p class="row-sub" style="font-size: 0.9rem; color: var(--ink-secondary);">
            Wynik: <strong class="tabular">${score}/${total} (${pct}%)</strong>
          </p>
          ${
            graduatedCount > 0
              ? `<p class="meta-dot is-green">Opanowano z listy błędów: ${plPlural(graduatedCount, 'punkt', 'punkty', 'punktów')}</p>`
              : ''
          }
          ${
            newMistakes > 0
              ? `<p class="meta-dot is-orange">Dodano do powtórek: ${plPlural(newMistakes, 'sytuację', 'sytuacje', 'sytuacji')} (znikną po 2× poprawnym utrwaleniu)</p>`
              : `<p class="meta-dot is-green">Zero nowych potknięć — świetne wyczucie!</p>`
          }
        </div>

        <div class="stack-sm">
          ${
            variant === 'module'
              ? `<button id="mix-next-voice" class="btn btn-primary btn-full" type="button">Przejdź do Studia Głosu (${getModuleById(targetModuleId).code})</button>`
              : ''
          }
          ${
            variant === 'weak' && stillWeak > 0
              ? `<button id="mix-weak-again" class="btn btn-primary btn-full" type="button">Kolejna runda słabych punktów (${stillWeak})</button>`
              : ''
          }
          <button id="mix-done-today" class="btn ${variant === 'module' ? 'btn-secondary' : 'btn-primary'} btn-full" type="button">Wróć do Dziś</button>
        </div>
      </div>
    `;

    container.querySelector('#mix-next-voice')?.addEventListener('click', () => {
      nav.startSession('voice', { moduleId: targetModuleId });
    });
    container.querySelector('#mix-weak-again')?.addEventListener('click', () => {
      nav.startSession('mix', { variant: 'weak' });
    });
    container.querySelector('#mix-done-today')?.addEventListener('click', () => nav.goTab('today'));
  }

  function renderQuestion() {
    if (index >= itemIds.length) {
      renderComplete();
      return;
    }

    const item = getExerciseById(itemIds[index]);
    if (!item) {
      index += 1;
      renderQuestion();
      return;
    }

    const total = itemIds.length;
    const progressPct = Math.round((index / total) * 100);
    const typeLabel = TYPE_LABELS[item.type] || 'Ćwiczenie';
    const isQuiet = getState().mode === 'quiet';

    let answered = false;

    const headerHtml = `
      <div class="back-bar">
        <button id="mix-save-exit" class="back-btn" type="button">${icon('chevronLeft', 20)} Zapisz i wyjdź</button>
        <span class="session-counter">${index + 1} / ${total}</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>
      <div class="row-between" style="padding: 2px 2px 0;">
        <span class="section-label">${esc(sessionTitle)} · ${esc(typeLabel)}</span>
        <span class="quiet-note ${isQuiet ? '' : 'hidden'}" data-quiet-note>Tryb cichy</span>
      </div>
    `;

    if (item.type === 'builder') {
      const shuffledBlocks = shuffle(item.blocks.map((text, origIdx) => ({ text, origIdx })));
      let picked = [];

      function renderBuilderBody() {
        const usedSet = new Set(picked.map((p) => p.origIdx));
        container.innerHTML = `
          <div class="view-enter session-shell">
            ${headerHtml}
            <div class="group group-pad stack-sm">
              <div class="row-title is-strong">${esc(item.prompt)}</div>
              <div id="builder-zone" class="builder-zone">
                ${
                  picked.length === 0
                    ? `<span class="row-sub" style="padding: 8px 4px;">Klikaj elementy poniżej we właściwej kolejności (1 → ${item.blocks.length}).</span>`
                    : picked
                        .map(
                          (b, pos) => `
                          <button class="block-tile in-answer" type="button" data-remove-pos="${pos}" ${answered ? 'disabled' : ''}>
                            <span class="block-num">${pos + 1}</span>
                            <span>${esc(b.text)}</span>
                          </button>
                        `
                        )
                        .join('')
                }
              </div>

              <div class="tile-bank">
                ${shuffledBlocks
                  .map(
                    (b, idx) => `
                    <button class="block-tile ${usedSet.has(b.origIdx) ? 'is-used' : ''}" type="button" data-pick-idx="${idx}" ${answered ? 'disabled' : ''}>
                      <span>${esc(b.text)}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>

              <div id="builder-hint-slot"></div>
              <div id="builder-feedback-slot"></div>

              <div class="row-between" id="builder-actions" style="margin-top: 4px;">
                <button id="builder-hint-btn" class="btn btn-sm btn-secondary" type="button" ${answered ? 'disabled' : ''}>Podpowiedź</button>
                <button id="builder-check-btn" class="btn btn-sm btn-primary" type="button" ${
                  picked.length !== item.blocks.length || answered ? 'disabled' : ''
                }>Sprawdź kolejność</button>
              </div>
              <div id="builder-next-slot"></div>
            </div>
          </div>
        `;

        container.querySelector('#mix-save-exit')?.addEventListener('click', () => {
          persistProgress();
          nav.toast('Zapisano postęp sesji — wrócisz w każdej chwili.');
          nav.goBack();
        });

        container.querySelectorAll('[data-pick-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (answered) return;
            const b = shuffledBlocks[Number(btn.dataset.pickIdx)];
            if (!picked.some((p) => p.origIdx === b.origIdx)) {
              picked.push(b);
              renderBuilderBody();
            }
          });
        });

        container.querySelectorAll('[data-remove-pos]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (answered) return;
            const pos = Number(btn.dataset.removePos);
            picked.splice(pos, 1);
            renderBuilderBody();
          });
        });

        container.querySelector('#builder-hint-btn')?.addEventListener('click', () => {
          const slot = container.querySelector('#builder-hint-slot');
          if (slot) {
            slot.innerHTML = `<div class="hint-box"><strong>Wskazówka:</strong> ${esc(item.hint)}</div>`;
          }
        });

        container.querySelector('#builder-check-btn')?.addEventListener('click', () => {
          if (answered || picked.length !== item.blocks.length) return;
          answered = true;
          const isCorrect = picked.every((b, idx) => b.origIdx === idx);
          const zone = container.querySelector('#builder-zone');
          const fb = container.querySelector('#builder-feedback-slot');
          const nextSlot = container.querySelector('#builder-next-slot');

          if (isCorrect) {
            score += 1;
            const fixRes = recordMistakeFix(item.id, sessionToken);
            if (fixRes.graduated) graduatedCount += 1;
            zone?.classList.add('is-correct');
            if (fb) {
              fb.innerHTML = `
                <div class="feedback-strip ok">
                  <strong>Świetna kolejność!</strong>
                  <div style="margin-top:4px;">${esc(item.why)}</div>
                </div>
              `;
            }
          } else {
            newMistakes += 1;
            recordMistake(item.id, item.moduleId);
            zone?.classList.add('is-wrong');
            if (fb) {
              fb.innerHTML = `
                <div class="feedback-strip bad">
                  <strong>Naturalniejszy przepływ wygląda tak:</strong>
                  <ol style="margin:6px 0 6px 18px; padding:0;">
                    ${item.blocks.map((line) => `<li style="margin-bottom:3px;">${esc(line)}</li>`).join('')}
                  </ol>
                  <div>${esc(item.why)}</div>
                </div>
              `;
            }
          }

          container.querySelector('#builder-actions')?.classList.add('hidden');
          if (nextSlot) {
            nextSlot.innerHTML = `<button id="mix-next-btn" class="btn btn-primary btn-full" type="button">${
              index + 1 >= total ? 'Zakończ sesję' : 'Następne zadanie'
            }</button>`;
            nextSlot.querySelector('#mix-next-btn')?.addEventListener('click', () => {
              index += 1;
              persistProgress();
              renderQuestion();
            });
          }
          persistProgress();
        });
      }

      renderBuilderBody();
      return;
    }

    // Chat / ErrorSpot / Scenario (Single-Choice)
    let promptCardHtml = '';
    if (item.type === 'chat') {
      promptCardHtml = `
        <div class="group group-pad">
          <div class="chat-sender">${esc(item.sender)}</div>
          <div class="chat-bubble">${esc(item.bubble)}</div>
          <p class="chat-task-hint">${esc(item.prompt)}</p>
        </div>
      `;
    } else if (item.type === 'errorSpot') {
      promptCardHtml = `
        <div class="group group-pad stack-sm">
          <div class="section-label">Typowa pułapka</div>
          <div class="error-quote">${esc(item.quote)}</div>
          <p class="row-sub" style="color: var(--ink-secondary); font-size: 0.88rem;">${esc(item.prompt)}</p>
        </div>
      `;
    } else {
      promptCardHtml = `
        <div class="group group-pad stack-xs">
          <div class="section-label">Sytuacja</div>
          <p class="row-title is-strong" style="line-height: 1.42;">${esc(item.prompt)}</p>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="view-enter session-shell">
        ${headerHtml}
        ${promptCardHtml}
        <div class="group" id="mix-options">
          ${item.options
            .map(
              (opt, idx) => `
              <button class="quiz-opt" type="button" data-opt-idx="${idx}">
                <span>${esc(opt)}</span>
              </button>
            `
            )
            .join('')}
        </div>
        <div id="mix-feedback"></div>
        <div id="mix-next-wrap"></div>
      </div>
    `;

    container.querySelector('#mix-save-exit')?.addEventListener('click', () => {
      persistProgress();
      nav.toast('Zapisano postęp sesji — wrócisz w każdej chwili.');
      nav.goBack();
    });

    const optBtns = Array.from(container.querySelectorAll('[data-opt-idx]'));
    optBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.optIdx);
        const isCorrect = chosen === item.answer;

        optBtns.forEach((b, i) => {
          b.disabled = true;
          if (i === item.answer) b.classList.add('is-correct');
          else if (i === chosen && !isCorrect) b.classList.add('is-wrong');
        });

        let extraNote = '';
        if (isCorrect) {
          score += 1;
          const fixRes = recordMistakeFix(item.id, sessionToken);
          if (fixRes.graduated) {
            graduatedCount += 1;
            extraNote = ' · Opanowane (2/2) i usunięte ze słabych punktów!';
          } else if (fixRes.fixStreak === 1) {
            extraNote = ' · Pierwsze utrwalenie (1/2) — jeszcze 1 sesja i błąd zniknie.';
          }
        } else {
          newMistakes += 1;
          recordMistake(item.id, item.moduleId);
        }

        const fb = container.querySelector('#mix-feedback');
        if (fb) {
          fb.innerHTML = `
            <div class="feedback-strip ${isCorrect ? 'ok' : 'bad'}">
              <strong>${isCorrect ? 'Dokładnie tak!' : 'Warto to zapamiętać:'}${esc(extraNote)}</strong>
              ${
                item.schema
                  ? `<div style="margin-top:5px; font-weight:600; font-size:0.82rem;">SCHEMAT: ${esc(item.schema)}</div>`
                  : ''
              }
              <div style="margin-top:4px;">${esc(item.explanation)}</div>
            </div>
          `;
        }

        const nextWrap = container.querySelector('#mix-next-wrap');
        if (nextWrap) {
          nextWrap.innerHTML = `<button id="mix-next-btn" class="btn btn-primary btn-full" type="button">${
            index + 1 >= total ? 'Zakończ sesję' : 'Następne zadanie'
          }</button>`;
          nextWrap.querySelector('#mix-next-btn')?.addEventListener('click', () => {
            index += 1;
            persistProgress();
            renderQuestion();
          });
        }

        persistProgress();
      });
    });
  }

  persistProgress();
  renderQuestion();
}

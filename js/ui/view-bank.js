import { MODULES, FEEDBACK_TAGS, CURATED_SOURCES } from '../data/curriculum.js';
import {
  getState,
  updateState,
  saveIntroCard,
  addStoryEntry,
  deleteStoryEntry,
  deleteFieldWin,
  deleteVoiceSampleMeta,
  exportStateJson,
  importStateJson,
  resetState
} from '../engine/state.js';
import { loadAudioBlob, deleteAudioBlob } from '../engine/recorder.js';
import { icon, esc, plPlural, formatDatePl, formatScriptHtml, formatRichText } from './icons.js';
import { renderIllustration } from './illustrations.js';

let bankSubTab = 'intros'; // 'intros' | 'stories' | 'wins' | 'settings'
const tagLabelMap = new Map(FEEDBACK_TAGS.map((t) => [t.id, t.label]));
const activePlaybackUrls = [];

function clearPlaybackUrls() {
  while (activePlaybackUrls.length) {
    try {
      URL.revokeObjectURL(activePlaybackUrls.pop());
    } catch {
      // ignore
    }
  }
}

export function renderBankView(container, nav, initialSubTab = null) {
  if (initialSubTab) bankSubTab = initialSubTab;
  clearPlaybackUrls();

  container.innerHTML = `
    <div class="view-enter">
      <h1 class="large-title">Bank</h1>

      <div class="segmented" role="tablist" aria-label="Sekcje Banku">
        <button class="seg-btn ${bankSubTab === 'intros' ? 'active' : ''}" data-bank-tab="intros" type="button">Moje Intro</button>
        <button class="seg-btn ${bankSubTab === 'stories' ? 'active' : ''}" data-bank-tab="stories" type="button">Historie</button>
        <button class="seg-btn ${bankSubTab === 'wins' ? 'active' : ''}" data-bank-tab="wins" type="button">Wygrane</button>
        <button class="seg-btn ${bankSubTab === 'settings' ? 'active' : ''}" data-bank-tab="settings" type="button">Baza i Opcje</button>
      </div>

      <div id="bank-body" style="margin-top: 14px;"></div>
    </div>
  `;

  const bodyEl = container.querySelector('#bank-body');
  const segBtns = Array.from(container.querySelectorAll('[data-bank-tab]'));

  function mountSubTab() {
    clearPlaybackUrls();
    segBtns.forEach((b) => b.classList.toggle('active', b.dataset.bankTab === bankSubTab));
    if (bankSubTab === 'intros') renderIntrosTab(bodyEl, nav);
    else if (bankSubTab === 'stories') renderStoriesTab(bodyEl, nav);
    else if (bankSubTab === 'wins') renderWinsTab(bodyEl, nav);
    else renderSettingsTab(bodyEl, nav);
  }

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      bankSubTab = btn.dataset.bankTab;
      mountSubTab();
    });
  });

  mountSubTab();
}

// ==========================================================================
// 1. MOJE INTRO & KOTWICE (Podpięte pod przycisk SOS 60 s!)
// ==========================================================================
function renderIntrosTab(el, nav) {
  const state = getState();

  el.innerHTML = `
    <div class="stack-md">
      ${renderIllustration('intro_frames', { kicker: 'Schemat 15 sekund (podpięty pod SOS)', compact: true })}

      <div class="hint-box">
        <strong>Twoje karty pod przyciskiem SOS:</strong> wpisz tu swoje prawdziwe imię, nazwisko i 1 haczyk. Znak <code>|</code> oznacza 1-sekundową pauzę na spokojny wydech.
      </div>

      ${state.intros
        .map(
          (card) => `
          <div class="group group-pad stack-sm">
            <div class="row-between">
              <div class="row-title is-strong">${esc(card.label)}</div>
              <button class="btn-plain" style="font-size:0.82rem; min-height:28px;" data-practice-intro="${esc(card.id)}" type="button">Ćwicz na głos</button>
            </div>
            <div class="script-card" style="font-size:0.93rem;">${formatScriptHtml(card.text)}</div>
            <textarea class="writing-area" style="min-height: 82px;" data-intro-text="${esc(card.id)}" aria-label="${esc(card.label)}">${esc(card.text)}</textarea>
            <button class="btn btn-sm btn-primary" data-save-intro="${esc(card.id)}" data-intro-label="${esc(card.label)}" type="button">Zapisz zmiany</button>
          </div>
        `
        )
        .join('')}
    </div>
  `;

  el.querySelectorAll('[data-save-intro]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.saveIntro;
      const label = btn.dataset.introLabel;
      const area = el.querySelector(`[data-intro-text="${CSS.escape(id)}"]`);
      saveIntroCard(id, label, area ? area.value : '');
      nav.toast('Zapisano kartę Intro (zaktualizowano w SOS).');
      renderIntrosTab(el, nav);
    });
  });

  el.querySelectorAll('[data-practice-intro]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.practiceIntro;
      const card = getState().intros.find((i) => i.id === id);
      if (card) {
        nav.startSession('voice', {
          customStory: { title: `Moje Intro: ${card.label}`, text: card.text }
        });
      }
    });
  });
}

// ==========================================================================
// 2. BANK HISTORII (Homework for Life)
// ==========================================================================
function renderStoriesTab(el, nav) {
  const state = getState();
  let chosenTag = 'Codzienne';

  el.innerHTML = `
    <div class="stack-md">
      <div class="group group-pad stack-sm">
        <div class="section-label">Dodaj 1 moment z dzisiaj (30 sekund)</div>
        <input id="st-title" class="ios-input" type="text" maxlength="90" placeholder="Krótki tytuł (np. Zabawna pomyłka w sklepie)" />
        <textarea id="st-text" class="writing-area" style="min-height: 88px;" placeholder="Co się wydarzyło? Scena + co zaskoczyło + puenta..."></textarea>
        <div class="row-wrap">
          ${['Codzienne', 'Praca / Studia', 'Zabawne', 'Ludzie']
            .map(
              (t, idx) => `
              <button class="tag-toggle ${idx === 0 ? 'active' : ''}" type="button" data-st-tag="${esc(t)}">${esc(t)}</button>
            `
            )
            .join('')}
        </div>
        <button id="st-add-btn" class="btn btn-primary btn-full" type="button">Dodaj do Banku Historii</button>
      </div>

      <div class="section-header" style="margin-top: 6px;">
        <span class="section-label">Twoje zapisane historie (${state.stories.length})</span>
      </div>

      ${
        state.stories.length === 0
          ? `
          <div class="stack-sm">
            ${renderIllustration('homework_life', { kicker: 'Metoda Matthew Dicksa', compact: true })}
            <div class="group group-pad">
              <div class="row-title is-strong">Jeszcze pusto — dodaj pierwszy moment powyżej</div>
              <p class="row-sub" style="margin-top:4px;">
                Po 10 dniach masz w kieszeni gotową listę lekkich historii do opowiedzenia w pracy i ze znajomymi.
              </p>
            </div>
          </div>
        `
          : `
          <div class="stack-sm">
            ${state.stories
              .map(
                (s) => `
                <div class="group group-pad stack-xs">
                  <div class="row-between">
                    <span class="meta-dot is-orange">${esc(s.tag)}</span>
                    <span class="row-sub">${esc(formatDatePl(s.dateKey))}</span>
                  </div>
                  <div class="row-title is-strong">${esc(s.title)}</div>
                  <p style="font-size: 0.88rem; color: var(--ink-secondary); line-height: 1.46;">${esc(s.text)}</p>
                  <div class="row-between" style="padding-top: 6px;">
                    <button class="btn btn-sm btn-tinted" type="button" data-practice-story="${esc(s.id)}">
                      ${icon('mic', 14)} Przećwicz na głos
                    </button>
                    <button class="btn-plain btn-danger-text" style="font-size:0.8rem;" type="button" data-del-story="${esc(s.id)}">Usuń</button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        `
      }
    </div>
  `;

  const tagBtns = Array.from(el.querySelectorAll('[data-st-tag]'));
  tagBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      chosenTag = btn.dataset.stTag;
      tagBtns.forEach((b) => b.classList.toggle('active', b.dataset.stTag === chosenTag));
    });
  });

  el.querySelector('#st-add-btn')?.addEventListener('click', () => {
    const title = (el.querySelector('#st-title')?.value || '').trim();
    const text = (el.querySelector('#st-text')?.value || '').trim();
    if (!title && !text) {
      nav.toast('Wpisz krótki tytuł lub opis momentu.');
      return;
    }
    addStoryEntry({ title: title || text.slice(0, 50), text: text || title, tag: chosenTag });
    nav.toast('Zapisano w Banku Historii!');
    renderStoriesTab(el, nav);
  });

  el.querySelectorAll('[data-practice-story]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const st = getState().stories.find((x) => x.id === btn.dataset.practiceStory);
      if (st) nav.startSession('voice', { customStory: st });
    });
  });

  el.querySelectorAll('[data-del-story]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteStoryEntry(btn.dataset.delStory);
      nav.toast('Usunięto historię.');
      renderStoriesTab(el, nav);
    });
  });
}

// ==========================================================================
// 3. DZIENNIK WYGRANYCH, POZYTYWNY FEEDBACK I PRÓBKI GŁOSU (Dzień 1 vs Dziś)
// ==========================================================================
function renderWinsTab(el, nav) {
  const state = getState();

  el.innerHTML = `
    <div class="stack-md">
      <button id="wins-add-custom" class="btn btn-primary btn-full" type="button">
        ${icon('plus', 17)} Zapisz rozmowę / pozytywny feedback
      </button>

      <!-- Nagrania porównawcze Dzień 1 vs dziś -->
      <div class="section-header" style="margin-top: 4px;">
        <span class="section-label">Próbki głosu na tym iPhonie (${state.voiceSamples.length})</span>
      </div>
      ${
        state.voiceSamples.length === 0
          ? `
          <div class="group group-pad">
            <div class="row-title is-strong">Brak zapisanych próbek porównawczych</div>
            <p class="row-sub" style="margin-top:4px;">
              Nagraj w Studiu Głosu swoją pierwszą próbkę („Dzień 1”) i kliknij „Zapisz próbkę kontrolną”. Za 2–4 tygodnie usłyszysz wyraźną różnicę w tempie i spokoju!
            </p>
          </div>
        `
          : `
          <div class="group">
            ${state.voiceSamples
              .map(
                (smp) => `
                <div class="list-row" style="flex-direction: column; align-items: stretch; gap: 8px;">
                  <div class="row-between">
                    <div>
                      <div class="row-title is-strong">${esc(smp.label)}</div>
                      <div class="row-sub">${esc(smp.title)} · ${esc(formatDatePl(smp.dateKey))} · ${smp.durationSec} s · pauzy: ${smp.pauseCount} (${smp.pausePct}%)</div>
                    </div>
                    <button class="btn-plain btn-danger-text" style="font-size:0.78rem;" data-del-sample="${esc(smp.id)}" type="button">Usuń</button>
                  </div>
                  <div id="smp-player-${esc(smp.id)}">
                    <button class="btn btn-sm btn-tinted" data-load-sample="${esc(smp.id)}" type="button">${icon('play', 14)} Odsłuchaj nagranie</button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        `
      }

      <!-- Lista wygranych z terenu -->
      <div class="section-header" style="margin-top: 4px;">
        <span class="section-label">Dowody z realnych rozmów (${state.wins.length})</span>
      </div>
      ${
        state.wins.length === 0
          ? `
          <div class="group group-pad">
            <div class="row-title is-strong">Zbieraj dowody, że ludzie chętnie Cię słuchają</div>
            <p class="row-sub" style="margin-top:4px;">
              Każdy uśmiech, dopytanie albo spokojna pauza mimo zacięcia trafia tutaj — krok po kroku nadpisując dawne skojarzenia ze szkoły.
            </p>
          </div>
        `
          : `
          <div class="stack-sm">
            ${state.wins
              .map(
                (w) => `
                <div class="group group-pad stack-xs">
                  <div class="row-between">
                    <span class="meta-dot ${w.stress <= 2 ? 'is-green' : w.stress === 3 ? 'is-blue' : 'is-orange'}">
                      Stres: ${w.stress}/5
                    </span>
                    <span class="row-sub">${esc(formatDatePl(w.dateKey))}</span>
                  </div>
                  <div class="row-title is-strong">${esc(w.title)}</div>
                  ${
                    w.tags && w.tags.length > 0
                      ? `<div class="row-wrap" style="margin-top: 2px;">
                          ${w.tags
                            .map((tid) => `<span class="tag-toggle active" style="min-height:24px; padding:2px 9px; font-size:0.74rem;">${esc(tagLabelMap.get(tid) || tid)}</span>`)
                            .join('')}
                        </div>`
                      : ''
                  }
                  ${w.note ? `<p class="row-sub" style="color:var(--ink-secondary); margin-top:4px;">${esc(w.note)}</p>` : ''}
                  <div style="text-align:right; margin-top:2px;">
                    <button class="btn-plain btn-danger-text" style="font-size:0.78rem; min-height:24px;" data-del-win="${esc(w.id)}" type="button">Usuń</button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        `
      }
    </div>
  `;

  el.querySelector('#wins-add-custom')?.addEventListener('click', () => {
    nav.startSession('field', {});
  });

  el.querySelectorAll('[data-load-sample]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.loadSample;
      const slot = el.querySelector(`#smp-player-${CSS.escape(id)}`);
      const blob = await loadAudioBlob(id);
      if (!blob) {
        nav.toast('Plik audio nie jest dostępny w tej przeglądarce (zostaje tylko lokalnie).');
        return;
      }
      const url = URL.createObjectURL(blob);
      activePlaybackUrls.push(url);
      if (slot) {
        slot.innerHTML = `<audio class="audio-native" controls autoplay src="${url}"></audio>`;
      }
    });
  });

  el.querySelectorAll('[data-del-sample]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.delSample;
      await deleteAudioBlob(id);
      deleteVoiceSampleMeta(id);
      nav.toast('Usunięto próbkę głosu.');
      renderWinsTab(el, nav);
    });
  });

  el.querySelectorAll('[data-del-win]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteFieldWin(btn.dataset.delWin);
      nav.toast('Usunięto wpis.');
      renderWinsTab(el, nav);
    });
  });
}

// ==========================================================================
// 4. BAZA WIEDZY (iOS-BEZPIECZNE WYSZUKIWANIE) + OPCJE + BACKUP SCHOWEK/JSON
// ==========================================================================
function renderSettingsTab(el, nav) {
  const state = getState();

  el.innerHTML = `
    <div class="stack-md">
      <!-- Wyszukiwarka ściągawek: input montowany RAZ, aktualizujemy tylko #bank-search-results -->
      <div class="stack-sm">
        <input id="bank-search-input" class="ios-search" type="search" placeholder="Szukaj techniki (np. bruksizm, nazwisko, PREP, small talk)..." />
        <div id="bank-search-results"></div>
      </div>

      <!-- Sprawdzone źródła -->
      <div class="section-header" style="margin-top: 4px;">
        <span class="section-label">Sprawdzone źródła (logopedia, Stanford, retoryka)</span>
      </div>
      <div class="group">
        ${CURATED_SOURCES.map(
          (src) => `
          <a class="list-row" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">
            <div class="row-main">
              <div class="row-title">${esc(src.title)}</div>
              <div class="row-sub">${esc(src.category)} · ${esc(src.note)}</div>
            </div>
            <span class="row-trailing">${icon('external', 16)}</span>
          </a>
        `
        ).join('')}
      </div>

      <!-- Wygląd i iPhone PWA -->
      <div class="section-header" style="margin-top: 4px;">
        <span class="section-label">Wygląd i iPhone</span>
      </div>
      <div class="group group-pad stack-sm">
        <div class="row-between">
          <span class="row-title">Motyw ekranu</span>
          <div class="segmented" style="width: 170px;">
            <button class="seg-btn ${state.theme !== 'dark' ? 'active' : ''}" data-set-theme="light" type="button">Jasny</button>
            <button class="seg-btn ${state.theme === 'dark' ? 'active' : ''}" data-set-theme="dark" type="button">Ciemny</button>
          </div>
        </div>
        <div class="divider-line"></div>
        <button id="opt-install-guide" class="list-row" style="padding: 4px 0; min-height: 40px;" type="button">
          <div class="row-main">
            <div class="row-title">Jak dodać na ekran główny iPhone'a</div>
            <div class="row-sub">Safari → Udostępnij → Dodaj do ekranu początkowego</div>
          </div>
          <span class="chevron">${icon('chevronRight', 16)}</span>
        </button>
      </div>

      <!-- Transfer i Kopia Zapasowa (Krytyczne dla izolacji Safari vs Ikona na iOS!) -->
      <div class="section-header" style="margin-top: 4px;">
        <span class="section-label">Kopia postępów (Safari ↔ Ikona na iPhonie)</span>
      </div>
      <div class="group group-pad stack-sm">
        <p class="row-sub">
          iOS przechowuje dane Safari i ikony na ekranie głównym osobno. Użyj schowka poniżej, aby przenieść postępy, Moje Intro, Bank Historii i Wygrane.
        </p>
        <div class="row-gap">
          <button id="opt-copy-backup" class="btn btn-sm btn-primary" style="flex:1;" type="button">
            ${icon('copy', 15)} Kopiuj do schowka
          </button>
          <button id="opt-download-json" class="btn btn-sm btn-secondary" type="button">
            ${icon('download', 15)} Plik .json
          </button>
        </div>

        <div class="divider-line"></div>

        <div class="stack-xs">
          <div class="row-between">
            <span class="row-title" style="font-size:0.88rem;">Wklej postępy ze schowka</span>
            <button id="opt-paste-clip" class="btn-plain" style="font-size:0.8rem; min-height:28px;" type="button">
              ${icon('clipboard', 14)} Wklej ze schowka
            </button>
          </div>
          <textarea id="opt-import-area" class="writing-area" style="min-height: 76px; font-family: var(--font-mono); font-size: 16px;" placeholder="Wklej tu skopiowany kod JSON..."></textarea>
          <div id="opt-import-msg"></div>
          <button id="opt-apply-import" class="btn btn-sm btn-tinted btn-full" type="button">Wczytaj postępy z pola powyżej</button>
        </div>
      </div>

      <div class="group">
        <button id="opt-reset" class="list-row" type="button">
          <div class="row-main">
            <div class="row-title btn-danger-text">Wyzeruj wszystkie postępy</div>
            <div class="row-sub">Czyści moduły, Bank Historii i Wygrane (nieodwracalne bez kopii).</div>
          </div>
        </button>
      </div>
    </div>
  `;

  // Wyszukiwarka (nigdy nie przerysowuje inputa!)
  const searchInput = el.querySelector('#bank-search-input');
  const resultsEl = el.querySelector('#bank-search-results');

  function renderSearchResults(query) {
    const q = (query || '').trim().toLowerCase();
    const matches = MODULES.filter((m) => {
      if (!q) return true;
      const haystack = [
        m.code,
        m.title,
        m.subtitle,
        m.tag,
        m.cheatSheet.coreIdea,
        ...m.cheatSheet.formulas.map((f) => `${f.label} ${f.pattern} ${f.example}`)
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (matches.length === 0) {
      resultsEl.innerHTML = `<div class="group group-pad"><div class="row-sub">Brak pasujących ściągawek dla „${esc(query)}”.</div></div>`;
      return;
    }

    resultsEl.innerHTML = `
      <div class="group">
        ${matches
          .slice(0, q ? 12 : 4)
          .map(
            (m) => `
            <details class="ios-details">
              <summary>
                <div class="row-main">
                  <div class="row-title">${esc(m.code)} · ${esc(m.title)}</div>
                  <div class="row-sub">${esc(m.tag)}</div>
                </div>
                <span class="chevron">${icon('chevronRight', 15)}</span>
              </summary>
              <div class="ios-details-body stack-xs">
                <p style="font-size:0.86rem; color:var(--ink-secondary); line-height:1.45;">${formatRichText(m.cheatSheet.coreIdea)}</p>
                <button class="btn btn-sm btn-tinted" style="margin-top:6px;" data-open-cs-mod="${m.id}" type="button">Otwórz pełną ściągawkę (${esc(m.code)})</button>
              </div>
            </details>
          `
          )
          .join('')}
      </div>
      ${
        !q
          ? `<p class="section-footer">Wpisz słowo kluczowe powyżej, żeby przeszukać wszystkie 12 ściągawek.</p>`
          : ''
      }
    `;

    resultsEl.querySelectorAll('[data-open-cs-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        nav.startSession('cheatSheet', { moduleId: Number(btn.dataset.openCsMod) });
      });
    });
  }

  renderSearchResults('');
  searchInput?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  // Motyw
  el.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateState({ theme: btn.dataset.setTheme });
      nav.applyTheme(btn.dataset.setTheme);
    });
  });

  el.querySelector('#opt-install-guide')?.addEventListener('click', () => nav.openInstallGuide());

  // Kopia do schowka (z awaryjnym modalem zaznaczenia dla iOS)
  el.querySelector('#opt-copy-backup')?.addEventListener('click', async () => {
    const json = exportStateJson();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(json);
        nav.toast('Skopiowano postępy do schowka!');
        return;
      }
    } catch {
      // Fallback modal below
    }
    nav.openModal(
      `
      <div class="modal-sheet stack-md" role="dialog" aria-modal="true">
        <div class="row-between">
          <h2 style="font-size:1.05rem; font-weight:600;">Skopiuj ręcznie kod postępów</h2>
          <button id="fb-close" class="btn-plain" type="button">Zamknij</button>
        </div>
        <textarea id="fb-json" class="writing-area" readonly style="min-height:160px; font-family:var(--font-mono); font-size:16px;">${esc(json)}</textarea>
        <button id="fb-select" class="btn btn-primary btn-full" type="button">Zaznacz całość</button>
      </div>
    `,
      (mEl, close) => {
        mEl.querySelector('#fb-close')?.addEventListener('click', close);
        mEl.querySelector('#fb-select')?.addEventListener('click', () => {
          const ta = mEl.querySelector('#fb-json');
          if (ta) {
            ta.focus();
            ta.select();
          }
        });
      }
    );
  });

  // Pobierz .json
  el.querySelector('#opt-download-json')?.addEventListener('click', () => {
    const json = exportStateJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kompas-glosu-kopia-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    nav.toast('Pobrano plik kopii .json');
  });

  // Wklej ze schowka
  el.querySelector('#opt-paste-clip')?.addEventListener('click', async () => {
    const area = el.querySelector('#opt-import-area');
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (area) area.value = text;
        nav.toast('Wklejono ze schowka — kliknij „Wczytaj postępy”.');
        return;
      }
    } catch {
      // iOS sometimes blocks programmatic readText
    }
    nav.toast('Przytrzymaj pole tekstowe poniżej i wybierz „Wklej”.');
    area?.focus();
  });

  // Zastosuj import
  el.querySelector('#opt-apply-import')?.addEventListener('click', () => {
    const raw = el.querySelector('#opt-import-area')?.value || '';
    const msgSlot = el.querySelector('#opt-import-msg');
    try {
      const restored = importStateJson(raw);
      nav.applyTheme(restored.theme || 'light');
      if (msgSlot) msgSlot.innerHTML = `<div class="feedback-strip ok">Postępy zostały wczytane!</div>`;
      nav.toast('Przywrócono postępy z kopii!');
    } catch (err) {
      if (msgSlot) msgSlot.innerHTML = `<div class="feedback-strip bad">${esc(err.message)}</div>`;
    }
  });

  // Reset
  el.querySelector('#opt-reset')?.addEventListener('click', () => {
    nav.openModal(
      `
      <div class="modal-sheet stack-md" role="dialog" aria-modal="true">
        <h2 style="font-size:1.1rem; font-weight:700;">Wyzerować wszystkie postępy?</h2>
        <p class="row-sub">Usunie to ukończone moduły, Bank Historii i Dziennik Wygranych z tej przeglądarki.</p>
        <div class="stack-sm">
          <button id="rst-yes" class="btn btn-red btn-full" type="button">Tak, wyzeruj wszystko</button>
          <button id="rst-no" class="btn btn-secondary btn-full" type="button">Anuluj</button>
        </div>
      </div>
    `,
      (mEl, close) => {
        mEl.querySelector('#rst-no')?.addEventListener('click', close);
        mEl.querySelector('#rst-yes')?.addEventListener('click', () => {
          resetState();
          close();
          nav.toast('Postępy zostały wyzerowane.');
          nav.goTab('today');
        });
      }
    );
  });
}

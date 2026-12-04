import { getState, updateState, subscribe, getActiveMistakes } from './engine/state.js';
import { getModuleById } from './data/curriculum.js';
import { icon } from './ui/icons.js';
import { renderTodayView } from './ui/view-today.js';
import { renderRoadmapView } from './ui/view-roadmap.js';
import { renderStudioHub, renderStudioSession, cleanupStudio } from './ui/view-studio.js';
import { renderBankView } from './ui/view-bank.js';

const mainEl = document.getElementById('app-main');
const modePillEl = document.getElementById('mode-quick-pill');
const modeLabelEl = document.getElementById('mode-quick-label');
const sosQuickBtn = document.getElementById('sos-quick-btn');
const headerContextEl = document.getElementById('header-context');
const themeBtnEl = document.getElementById('theme-toggle-btn');
const themeIconSlot = document.getElementById('theme-icon-slot');
const studioBadgeEl = document.getElementById('nav-studio-badge');
const toastRootEl = document.getElementById('toast-root');
const modalRootEl = document.getElementById('modal-root');

const MODE_ORDER = ['quiet', 'voice', 'field'];
const MODE_LABELS = { quiet: 'Cicho', voice: 'Głos', field: 'Teren' };

let route = { tab: 'today', moduleId: null, subTab: null, session: null };
let prevRoute = { tab: 'today', moduleId: null, subTab: null, session: null };
let toastTimer = null;

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? '#000000' : '#E8E8EE');
  }
  const appleBar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
  if (appleBar) {
    appleBar.setAttribute('content', theme === 'dark' ? 'black-translucent' : 'default');
  }
  if (themeIconSlot) {
    themeIconSlot.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon', 18);
  }
  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.setTheme === theme);
  });
}

function syncChrome() {
  const state = getState();
  applyTheme(state.theme || 'light');

  if (modeLabelEl) {
    modeLabelEl.textContent = MODE_LABELS[state.mode] || 'Cicho';
  }

  const mod = getModuleById(state.activeModuleId);
  if (headerContextEl) {
    headerContextEl.textContent = `${mod.code}/12`;
  }

  document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === route.tab);
  });

  const weakCount = getActiveMistakes(50, state).length;
  if (studioBadgeEl) {
    if (weakCount > 0) {
      studioBadgeEl.textContent = weakCount > 9 ? '9+' : String(weakCount);
      studioBadgeEl.classList.remove('hidden');
    } else {
      studioBadgeEl.classList.add('hidden');
    }
  }
}

function showToast(msg) {
  if (!toastRootEl) return;
  if (toastTimer) clearTimeout(toastTimer);
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastRootEl.innerHTML = '';
  toastRootEl.appendChild(el);
  toastTimer = setTimeout(() => {
    if (el.parentNode === toastRootEl) el.remove();
    toastTimer = null;
  }, 2900);
}

let closeActiveModal = null;

function openModal(html, onMount) {
  if (!modalRootEl) return null;
  if (closeActiveModal) closeActiveModal();

  modalRootEl.classList.remove('hidden');
  modalRootEl.setAttribute('aria-hidden', 'false');
  modalRootEl.innerHTML = html;

  const onBackdropClick = (e) => {
    if (e.target === modalRootEl) close();
  };
  const onKeyDown = (e) => {
    if (e.key === 'Escape') close();
  };

  function close() {
    modalRootEl.removeEventListener('click', onBackdropClick);
    window.removeEventListener('keydown', onKeyDown);
    modalRootEl.classList.add('hidden');
    modalRootEl.setAttribute('aria-hidden', 'true');
    modalRootEl.innerHTML = '';
    if (closeActiveModal === close) closeActiveModal = null;
  }

  closeActiveModal = close;
  modalRootEl.addEventListener('click', onBackdropClick);
  window.addEventListener('keydown', onKeyDown);

  if (typeof onMount === 'function') {
    onMount(modalRootEl, close);
  }
  return close;
}

function openInstallGuide() {
  openModal(
    `
    <div class="modal-sheet stack-md" role="dialog" aria-modal="true" aria-labelledby="install-title">
      <div class="row-between" style="padding: 0 4px;">
        <h2 id="install-title" style="font-size: 1.08rem; font-weight: 600;">Dodaj na ekran iPhone'a</h2>
        <button id="modal-close-x" class="btn-plain" type="button">Gotowe</button>
      </div>
      <div class="group">
        <div class="list-row">
          <div class="row-main">
            <div class="row-title">1. Otwórz w Safari</div>
            <div class="row-sub">Wejdź na stronę Kompas Głosu w systemowej przeglądarce Safari na iPhonie.</div>
          </div>
        </div>
        <div class="list-row">
          <div class="row-main">
            <div class="row-title">2. Kliknij Udostępnij</div>
            <div class="row-sub">Ikona kwadratu ze strzałką w górę na dolnym pasku Safari.</div>
          </div>
        </div>
        <div class="list-row">
          <div class="row-main">
            <div class="row-title">3. Dodaj do ekranu początkowego</div>
            <div class="row-sub">Aplikacja uruchomi się pełnoekranowo, zadziała offline, a nagrania głosu zostaną wyłącznie na Twoim telefonie.</div>
          </div>
        </div>
        <div class="list-row">
          <div class="row-main">
            <div class="row-title">Przenoszenie danych z Safari do ikony</div>
            <div class="row-sub">iOS trzyma pamięć Safari i ikony osobno. Wejdź w Bank → Baza i Opcje → Kopiuj do schowka, a w ikonie użyj „Wklej ze schowka”.</div>
          </div>
        </div>
      </div>
      <button id="modal-close-btn" class="btn btn-full btn-primary" type="button">Zamknij</button>
    </div>
  `,
    (el, close) => {
      el.querySelector('#modal-close-x')?.addEventListener('click', close);
      el.querySelector('#modal-close-btn')?.addEventListener('click', close);
    }
  );
}

const nav = {
  goTab(tab, opts = {}) {
    cleanupStudio();
    prevRoute = { ...route };
    route = { tab, moduleId: null, subTab: opts.subTab || null, session: null };
    render();
  },
  openModule(moduleId) {
    cleanupStudio();
    prevRoute = { ...route };
    route = { tab: 'roadmap', moduleId: Number(moduleId), subTab: null, session: null };
    render();
  },
  startSession(type, params = {}) {
    cleanupStudio();
    prevRoute = { ...route };
    route = { tab: 'studio', moduleId: params.moduleId || null, subTab: null, session: { type, params } };
    render();
  },
  goBack() {
    cleanupStudio();
    if (prevRoute && !prevRoute.session) {
      route = { ...prevRoute };
    } else {
      route = { tab: 'today', moduleId: null, subTab: null, session: null };
    }
    render();
  },
  setMode(mode) {
    updateState({ mode });
    const toastMap = {
      quiet: 'Tryb: Cicho (ściągawki, symulator, historie)',
      voice: 'Tryb: Głos (rozgrzewka żuchwy i nagrywarka)',
      field: 'Tryb: Teren (mikro-misje z ludźmi)'
    };
    showToast(toastMap[mode] || 'Zmieniono tryb');
    // Krytyczna zasada iOS UX: przełączenie trybu w nagłówku NIE resetuje aktywnego ćwiczenia!
    if (route.session) {
      syncChrome();
      const quietNote = mainEl.querySelector('[data-quiet-note]');
      if (quietNote) {
        quietNote.classList.toggle('hidden', mode !== 'quiet');
      }
      return;
    }
    render();
  },
  applyTheme,
  toast: showToast,
  openModal,
  openInstallGuide
};

function render() {
  syncChrome();
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (route.session) {
    renderStudioSession(mainEl, nav, route.session.type, route.session.params);
    return;
  }

  if (route.tab === 'today') {
    renderTodayView(mainEl, nav);
  } else if (route.tab === 'roadmap') {
    renderRoadmapView(mainEl, nav, route.moduleId);
  } else if (route.tab === 'studio') {
    renderStudioHub(mainEl, nav);
  } else if (route.tab === 'bank') {
    renderBankView(mainEl, nav, route.subTab);
  }
}

// Wstrzyknięcie ikon w dolnym pasku iOS TabBar
document.querySelectorAll('.nav-icon[data-icon]').forEach((slot) => {
  slot.innerHTML = icon(slot.dataset.icon, 22);
});

document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => nav.goTab(btn.dataset.tab));
});

document.getElementById('brand-btn')?.addEventListener('click', () => nav.goTab('today'));

sosQuickBtn?.addEventListener('click', () => {
  nav.startSession('sos');
});

modePillEl?.addEventListener('click', () => {
  const cur = getState().mode;
  const next = MODE_ORDER[(MODE_ORDER.indexOf(cur) + 1) % MODE_ORDER.length];
  nav.setMode(next);
});

themeBtnEl?.addEventListener('click', () => {
  const next = getState().theme === 'dark' ? 'light' : 'dark';
  updateState({ theme: next });
  applyTheme(next);
});

subscribe(() => {
  syncChrome();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

render();

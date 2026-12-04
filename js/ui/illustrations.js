// Spójny system wizualny Kompas Głosu:
// - 8 precyzyjnych renderów anatomicznych i komunikacyjnych 3D (./images/*.webp, bez tekstu w obrazie)
// - 8 czystych schematów strukturalnych SVG (wyłącznie wykresy/ramy myślowe — zero rysowanych „patyczaków”)

import { esc } from './icons.js';

const DIAGRAMS = {
  // ========================================================================
  // A. RENDERY ANATOMICZNE I SCENICZNE 3D (WebP 960×540, 100% offline)
  // ========================================================================
  jaw_rest: {
    kind: 'photo',
    src: './images/jaw_rest_tmj.webp',
    alt: 'Anatomiczny przekrój żuchwy, stawu skroniowo-żuchwowego (TMJ) i rozdzielonych zębów',
    legend: [
      { tone: 'green', label: 'Rozluźniony staw (TMJ)' },
      { tone: 'green', label: 'Przerwa 2–3 mm między zębami' },
      { tone: 'neutral', label: 'Pasywny opad brody w dół' }
    ],
    caption: 'Pozycja spoczynkowa 3×0: zęby NIE dotykają się, język leży miękko za górnymi zębami, a żuchwa opada własnym ciężarem.'
  },

  masseter_massage: {
    kind: 'photo',
    src: './images/masseter_massage.webp',
    alt: 'Anatomia mięśnia żwacza i mięśnia skroniowego z zaznaczonym obszarem automasażu',
    legend: [
      { tone: 'red', label: 'Mięsień żwacz (punkt napięcia bruksizmu)' },
      { tone: 'neutral', label: '2 palce · wolne kółka 30 s na wydechu' }
    ],
    caption: 'Mięsień żwacz leży tuż poniżej kości policzkowej, przed uchem. Rozmasowanie go opuszkami palców zdejmuje zacisk szczęki.'
  },

  lip_trill_vowels: {
    kind: 'photo',
    src: './images/mouth_vowels.webp',
    alt: 'Trzy prawidłowe, swobodne ułożenia ust i żuchwy dla samogłosek A, O, E',
    legend: [
      { tone: 'green', label: '1. A — pionowy opad żuchwy' },
      { tone: 'neutral', label: '2. O — miękkie zaokrąglenie' },
      { tone: 'neutral', label: '3. E — luźne otwarcie bez napięcia' }
    ],
    caption: 'Otwieraj usta w pionie (opuszczając brodę w dół), a nie sztywno na boki — głos od razu zyskuje czystość i głębię.'
  },

  rib_breath: {
    kind: 'photo',
    src: './images/rib_diaphragm.webp',
    alt: 'Anatomia przepony i dolnych żeber rozszerzających się na boki podczas spokojnego wdechu',
    legend: [
      { tone: 'green', label: 'Dolne żebra i przepona pracują na boki' },
      { tone: 'neutral', label: 'Barki zostają nisko i nieruchomo' }
    ],
    caption: 'Prawidłowy oddech mówcy: wdech 3 s do dolnych żeber (barki w dół), długi spokojny wydech 5 s — zdejmuje ucisk z szyi.'
  },

  sovt_resonance: {
    kind: 'photo',
    src: './images/sovt_vocal_tract.webp',
    alt: 'Przekrój strzałkowy toru głosowego: swobodny przepływ powietrza przez krtań do wibrujących warg (SOVT)',
    legend: [
      { tone: 'green', label: 'Płynny przepływ przez luźną krtań' },
      { tone: 'green', label: 'Wibracja na wargach („mmm” / „brrrr”)' }
    ],
    caption: 'Ćwiczenia SOVT wyrównują ciśnienie w krtani i przenoszą dźwięk do przodu na wargi — głos brzmi głębiej bez wysiłku.'
  },

  easy_onset: {
    kind: 'photo',
    src: './images/easy_onset_larynx.webp',
    alt: 'Porównanie anatomiczne krtani: zaciśnięte fałdy głosowe w bloku kontra miękki start fonacji Easy Onset',
    legend: [
      { tone: 'red', label: 'Lewa: zaciśnięte struny (blok)' },
      { tone: 'green', label: 'Prawa: najpierw wydech → miękki start głosu' }
    ],
    caption: 'Easy Onset: nie uderzaj twardo w pierwszą literę nazwiska. Najpierw wypuść lekki strumień powietrza, a potem włącz głos.'
  },

  warmth_competence: {
    kind: 'photo',
    src: './images/posture_warmth.webp',
    alt: 'Porównanie postawy mówcy: napięty kark i barki kontra wyprostowana, otwarta sylwetka',
    legend: [
      { tone: 'red', label: 'Lewa: napięcie karku i barków' },
      { tone: 'green', label: 'Prawa: otwarta klatka, spokojna pionowa oś' }
    ],
    caption: 'Otwarta, luźna postawa odblokowuje przeponę i krtań, a odbiorca natychmiast odczytuje spokój i naturalny luz.'
  },

  group_gaze: {
    kind: 'photo',
    src: './images/group_presence.webp',
    alt: 'Rozmowa w grupie 4 osób: spokojny kontakt wzrokowy 1-na-1 z wybranym słuchaczem',
    legend: [
      { tone: 'green', label: '3 s spokojnego wzroku do 1 osoby naraz' },
      { tone: 'neutral', label: 'Otwarty, spokojny gest dłonią' }
    ],
    caption: 'W grupie nie mów „w powietrze” do tłumu — rozmawiaj kolejno po 3 sekundy z jedną przyjazną twarzą, potem przenieś wzrok.'
  },

  // ========================================================================
  // B. CZYSTE SCHEMATY STRUKTURALNE I WYKRESY (SF Pro, zero postaci)
  // ========================================================================
  pull_out: {
    kind: 'svg',
    caption: 'Pull-Out (Van Riper): zamiast przeć siłą przez zacięcie, zatrzymujesz nacisk na 0,5 s, luzujesz i płynnie kończysz.',
    svg: `
      <svg viewBox="0 0 340 148" class="diagram-svg" role="img" aria-label="3 fazy techniki Pull-Out: zauważ blok, rozluźnij, dokończ spokojnie">
        <line x1="20" y1="104" x2="320" y2="104" stroke="var(--separator-opaque)" stroke-width="1"/>
        <path d="M24 86 L48 86 L56 44 L64 80 L72 48 L80 78 L94 72" fill="none" stroke="var(--red)" stroke-width="2" stroke-linejoin="round"/>
        <path d="M94 72 C126 72 140 92 176 92 C196 92 206 84 222 80" fill="none" stroke="var(--tint)" stroke-width="2.2" stroke-dasharray="4 3" stroke-linecap="round"/>
        <path d="M222 80 C238 72 254 72 270 80 C286 88 302 72 316 78" fill="none" stroke="var(--green)" stroke-width="2.2" stroke-linecap="round"/>

        <circle cx="64" cy="48" r="4" fill="var(--red)"/>
        <circle cx="164" cy="92" r="4.5" fill="var(--tint)"/>
        <circle cx="272" cy="80" r="4.5" fill="var(--green)"/>

        <g font-family="var(--font-text)" text-anchor="middle">
          <text x="64" y="25" font-size="9.5" font-weight="700" fill="var(--red)">1. Blok</text>
          <text x="64" y="123" font-size="9.5" fill="var(--ink-secondary)">Nie pchaj siłą</text>

          <text x="166" y="25" font-size="9.5" font-weight="700" fill="var(--tint)">2. Pull-Out (0,5 s)</text>
          <text x="166" y="123" font-size="9.5" fill="var(--tint)" font-weight="600">Zatrzymaj nacisk + wydech</text>

          <text x="274" y="25" font-size="9.5" font-weight="700" fill="var(--green-ink)">3. Finisz</text>
          <text x="274" y="123" font-size="9.5" fill="var(--green-ink)">Wolno dokończ + wzrok</text>
        </g>
      </svg>
    `
  },

  intonation_pause: {
    kind: 'svg',
    caption: 'Zwolnienie, wyraźna pauza 1,5 s przed sednem i zejście tonu w dół ↘ budują spokój i autorytet.',
    svg: `
      <svg viewBox="0 0 340 150" class="diagram-svg" role="img" aria-label="Wykres intonacji: nerwowy ciąg bez pauz kontra pauza statusowa i kropka głosem w dół">
        <text x="18" y="25" font-family="var(--font-text)" font-size="9.5" font-weight="700" fill="var(--red)">Nerwowy ciąg bez pauz (pytający ton)</text>
        <path d="M18 48 Q68 46 118 47 Q168 48 218 46 Q256 44 282 32" fill="none" stroke="var(--red)" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round"/>
        <text x="290" y="36" font-family="var(--font-display)" font-size="11.5" font-weight="700" fill="var(--red)">↗?</text>

        <line x1="18" y1="68" x2="322" y2="68" stroke="var(--separator)" stroke-width="1"/>

        <text x="18" y="87" font-family="var(--font-text)" font-size="9.5" font-weight="700" fill="var(--green-ink)">Pewny rytm · pauza · kropka w dół</text>
        <path d="M18 111 C48 105 80 103 114 109" fill="none" stroke="var(--ink-primary)" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="122" y="95" width="66" height="28" rx="7" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.2"/>
        <text x="155" y="113" text-anchor="middle" font-family="var(--font-text)" font-size="9.5" font-weight="700" fill="var(--tint)">1,5 s ciszy</text>
        <path d="M196 105 C224 101 252 103 286 123" fill="none" stroke="var(--green)" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="288" cy="124" r="3.5" fill="var(--green)"/>
        <text x="298" y="127" font-family="var(--font-display)" font-size="12" font-weight="700" fill="var(--green-ink)">↘.</text>

        <text x="66" y="138" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--ink-tertiary)">wstęp</text>
        <text x="242" y="138" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--green-ink)">puenta (kropka)</text>
      </svg>
    `
  },

  prep_framework: {
    kind: 'svg',
    caption: 'Szkielet PREP (Matt Abrahams): gdy wiesz, jakie 4 klocki mówisz po kolei, znika „mgła w głowie”.',
    svg: `
      <svg viewBox="0 0 340 140" class="diagram-svg" role="img" aria-label="4-krokowy schemat wypowiedzi PREP: Teza, Powód, Przykład, Puenta">
        <line x1="48" y1="52" x2="292" y2="52" stroke="var(--separator-opaque)" stroke-width="1.5"/>

        <g transform="translate(16, 20)">
          <rect x="0" y="0" width="68" height="96" rx="11" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.4"/>
          <circle cx="34" cy="24" r="13" fill="var(--tint)"/>
          <text x="34" y="28.5" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="#FFFFFF">P</text>
          <text x="34" y="54" text-anchor="middle" font-family="var(--font-text)" font-size="10.5" font-weight="700" fill="var(--ink-primary)">Teza</text>
          <text x="34" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">1 zdanie</text>
          <text x="34" y="82" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">sedna</text>
        </g>

        <g transform="translate(96, 20)">
          <rect x="0" y="0" width="68" height="96" rx="11" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.2"/>
          <circle cx="34" cy="24" r="13" fill="var(--tint-soft)"/>
          <text x="34" y="28.5" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="var(--tint)">R</text>
          <text x="34" y="54" text-anchor="middle" font-family="var(--font-text)" font-size="10.5" font-weight="700" fill="var(--ink-primary)">Powód</text>
          <text x="34" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">dlaczego</text>
          <text x="34" y="82" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">tak sądzę</text>
        </g>

        <g transform="translate(176, 20)">
          <rect x="0" y="0" width="68" height="96" rx="11" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.2"/>
          <circle cx="34" cy="24" r="13" fill="var(--tint-soft)"/>
          <text x="34" y="28.5" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="var(--tint)">E</text>
          <text x="34" y="54" text-anchor="middle" font-family="var(--font-text)" font-size="10.5" font-weight="700" fill="var(--ink-primary)">Przykład</text>
          <text x="34" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">1 krótki</text>
          <text x="34" y="82" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">konkret</text>
        </g>

        <g transform="translate(256, 20)">
          <rect x="0" y="0" width="68" height="96" rx="11" fill="var(--bg-surface)" stroke="var(--green)" stroke-width="1.4"/>
          <circle cx="34" cy="24" r="13" fill="var(--green)"/>
          <text x="34" y="28.5" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="#FFFFFF">P</text>
          <text x="34" y="54" text-anchor="middle" font-family="var(--font-text)" font-size="10.5" font-weight="700" fill="var(--green-ink)">Puenta</text>
          <text x="34" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">kropka ↘</text>
          <text x="34" y="82" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">i koniec</text>
        </g>
      </svg>
    `
  },

  intro_frames: {
    kind: 'svg',
    caption: 'Przedstawienie w 3 kadrach (15 s): zero wymyślania pod presją, a ludzki haczyk sam przyciąga rozmówców.',
    svg: `
      <svg viewBox="0 0 340 142" class="diagram-svg" role="img" aria-label="Oś czasu 15-sekundowego przedstawienia się w 3 kadrach">
        <line x1="20" y1="24" x2="320" y2="24" stroke="var(--separator-opaque)" stroke-width="1.4"/>
        <circle cx="64" cy="24" r="4" fill="var(--tint)"/>
        <circle cx="170" cy="24" r="4" fill="var(--ink-secondary)"/>
        <circle cx="276" cy="24" r="4" fill="var(--green)"/>

        <text x="64" y="15" text-anchor="middle" font-family="var(--font-text)" font-size="9" font-weight="700" fill="var(--tint)">0 – 4 s</text>
        <text x="170" y="15" text-anchor="middle" font-family="var(--font-text)" font-size="9" font-weight="600" fill="var(--ink-tertiary)">4 – 10 s</text>
        <text x="276" y="15" text-anchor="middle" font-family="var(--font-text)" font-size="9" font-weight="700" fill="var(--green-ink)">10 – 15 s</text>

        <g transform="translate(14, 36)">
          <rect x="0" y="0" width="98" height="90" rx="10" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.2"/>
          <text x="49" y="23" text-anchor="middle" font-family="var(--font-display)" font-size="11" font-weight="700" fill="var(--ink-primary)">1. Imię + pauza</text>
          <text x="49" y="44" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">Miękki start na</text>
          <text x="49" y="57" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">nazwisku +</text>
          <text x="49" y="74" text-anchor="middle" font-family="var(--font-text)" font-size="9" font-weight="700" fill="var(--tint)">1 s oddechu</text>
        </g>

        <g transform="translate(121, 36)">
          <rect x="0" y="0" width="98" height="90" rx="10" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.1"/>
          <text x="49" y="23" text-anchor="middle" font-family="var(--font-display)" font-size="11" font-weight="700" fill="var(--ink-primary)">2. Co robię</text>
          <text x="49" y="44" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">1 proste zdanie</text>
          <text x="49" y="57" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">o studiach lub</text>
          <text x="49" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">pracy (bez CV)</text>
        </g>

        <g transform="translate(228, 36)">
          <rect x="0" y="0" width="98" height="90" rx="10" fill="var(--bg-surface)" stroke="var(--green)" stroke-width="1.2"/>
          <text x="49" y="23" text-anchor="middle" font-family="var(--font-display)" font-size="11" font-weight="700" fill="var(--green-ink)">3. Haczyk ↘</text>
          <text x="49" y="44" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">1 konkretny detal</text>
          <text x="49" y="57" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">po godzinach,</text>
          <text x="49" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--green-ink)">o który dopytają</text>
        </g>
      </svg>
    `
  },

  opener_context: {
    kind: 'svg',
    caption: 'Nie musisz wymyślać błyskotliwego tekstu — nawiąż do wspólnej sytuacji „tu i teraz” + lekkie pytanie.',
    svg: `
      <svg viewBox="0 0 340 136" class="diagram-svg" role="img" aria-label="Schemat niskoprogowego otwarcia przez wspólny kontekst tu i teraz">
        <rect x="16" y="28" width="84" height="68" rx="11" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.2"/>
        <text x="58" y="55" text-anchor="middle" font-family="var(--font-display)" font-size="11" font-weight="700" fill="var(--ink-primary)">1. Kontekst</text>
        <text x="58" y="73" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--ink-tertiary)">kawa / zajęcia</text>

        <line x1="100" y1="62" x2="124" y2="62" stroke="var(--tint)" stroke-width="1.6"/>
        <polyline points="119 57 124 62 119 67" fill="none" stroke="var(--tint)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>

        <rect x="128" y="22" width="96" height="80" rx="12" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.35"/>
        <text x="176" y="47" text-anchor="middle" font-family="var(--font-display)" font-size="11" font-weight="700" fill="var(--tint)">2. Otwarcie</text>
        <text x="176" y="64" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-primary)">1 obserwacja</text>
        <text x="176" y="78" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">+ lekkie pytanie</text>

        <line x1="224" y1="62" x2="246" y2="62" stroke="var(--green)" stroke-width="1.6"/>
        <polyline points="241 57 246 62 241 67" fill="none" stroke="var(--green)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>

        <rect x="250" y="28" width="74" height="68" rx="11" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.2"/>
        <text x="287" y="55" text-anchor="middle" font-family="var(--font-display)" font-size="11" font-weight="700" fill="var(--green-ink)">3. Luz</text>
        <text x="287" y="73" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--green-ink)">rozmówca mówi</text>

        <text x="170" y="122" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-tertiary)">
          Zasada 5 sekund: rzuć 1 zwykłe zdanie, zanim zaczniesz analizować
        </text>
      </svg>
    `
  },

  threading_map: {
    kind: 'svg',
    caption: 'Każde zdanie rozmówcy zawiera 2–3 „nitki”. Wybierz 1 słowo → zareaguj → dorzuć 1 zdanie → dopytaj.',
    svg: `
      <svg viewBox="0 0 340 152" class="diagram-svg" role="img" aria-label="Mapa wyłapywania nitek w rozmowie (Conversational Threading)">
        <rect x="14" y="14" width="312" height="36" rx="10" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.15"/>
        <text x="170" y="35.5" text-anchor="middle" font-family="var(--font-text)" font-size="9.4" font-weight="500" fill="var(--ink-primary)">
          „W sobotę robiłem <tspan font-weight="700" fill="var(--tint)">ramen</tspan> — <tspan font-weight="700" fill="var(--teal)">pierwszy raz</tspan>, totalny <tspan font-weight="700" fill="var(--green-ink)">bałagan</tspan>!”
        </text>

        <path d="M132 50 C132 66 64 62 64 78" fill="none" stroke="var(--tint)" stroke-width="1.5"/>
        <path d="M198 50 C198 64 170 64 170 78" fill="none" stroke="var(--teal)" stroke-width="1.4" stroke-dasharray="3 2.5"/>
        <path d="M268 50 C268 66 276 62 276 78" fill="none" stroke="var(--green)" stroke-width="1.5"/>

        <rect x="16" y="78" width="96" height="44" rx="9" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.2"/>
        <text x="64" y="96" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" font-weight="700" fill="var(--tint)">Nitka: ramen</text>
        <text x="64" y="111" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--ink-secondary)">„Bulion od zera?”</text>

        <rect x="122" y="78" width="96" height="44" rx="9" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.1"/>
        <text x="170" y="96" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" font-weight="700" fill="var(--teal)">Pierwszy raz</text>
        <text x="170" y="111" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--ink-secondary)">„Co Cię wkręciło?”</text>

        <rect x="228" y="78" width="96" height="44" rx="9" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.2"/>
        <text x="276" y="96" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" font-weight="700" fill="var(--green-ink)">Bałagan</text>
        <text x="276" y="111" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--green-ink)">„Znam to! U mnie…”</text>

        <text x="170" y="140" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" font-weight="600" fill="var(--ink-tertiary)">
          Reakcja + 1 zdanie o sobie + dopytanie = płynny dialog
        </text>
      </svg>
    `
  },

  homework_life: {
    kind: 'svg',
    caption: '30 sekund wieczorem: wyławiasz 1 drobny moment dnia → po 2 tygodniach masz gotowy Bank Historii na każdą rozmowę.',
    svg: `
      <svg viewBox="0 0 340 134" class="diagram-svg" role="img" aria-label="Proces Homework for Life: 1 moment dziennie buduje Bank Historii">
        <g transform="translate(18, 24)">
          <text x="0" y="0" font-family="var(--font-text)" font-size="9.2" font-weight="700" fill="var(--ink-tertiary)">Zwykły tydzień</text>
          <circle cx="14" cy="36" r="8" fill="var(--bg-surface)" stroke="var(--separator-opaque)" stroke-width="1.2"/>
          <circle cx="42" cy="36" r="8" fill="var(--bg-surface)" stroke="var(--separator-opaque)" stroke-width="1.2"/>
          <circle cx="70" cy="36" r="10" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.6"/>
          <circle cx="70" cy="36" r="3.5" fill="var(--tint)"/>
          <circle cx="98" cy="36" r="8" fill="var(--bg-surface)" stroke="var(--separator-opaque)" stroke-width="1.2"/>
          <text x="56" y="72" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">1 drobna iskra dnia</text>
          <text x="56" y="85" text-anchor="middle" font-family="var(--font-text)" font-size="8.4" fill="var(--ink-tertiary)">(absurd / wpadka / odkrycie)</text>
        </g>

        <line x1="138" y1="60" x2="174" y2="60" stroke="var(--tint)" stroke-width="1.6" stroke-linecap="round"/>
        <polyline points="168 55 174 60 168 65" fill="none" stroke="var(--tint)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="156" y="49" text-anchor="middle" font-family="var(--font-text)" font-size="9" font-weight="700" fill="var(--tint)">30 s</text>

        <g transform="translate(186, 20)">
          <rect x="8" y="10" width="128" height="72" rx="10" fill="var(--bg-surface-secondary)" stroke="var(--separator)" stroke-width="1"/>
          <rect x="4" y="5" width="128" height="72" rx="10" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1"/>
          <rect x="0" y="0" width="128" height="72" rx="10" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.35"/>
          <text x="14" y="21" font-family="var(--font-text)" font-size="8.8" font-weight="700" fill="var(--tint)">Bank Historii</text>
          <text x="14" y="39" font-family="var(--font-display)" font-size="11.5" font-weight="700" fill="var(--ink-primary)">Akcja z kurierem</text>
          <text x="14" y="55" font-family="var(--font-text)" font-size="8.8" fill="var(--ink-tertiary)">Gotowe na kawę w pracy</text>
          <text x="64" y="99" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--green-ink)" font-weight="600">Zawsze masz o czym gadać</text>
        </g>
      </svg>
    `
  },

  story_arc: {
    kind: 'svg',
    caption: 'Wejdź późno (prosto w scenę), wyjdź wcześnie (zaraz po puencie). Pauza tuż przed zwrotem robi połowę efektu.',
    svg: `
      <svg viewBox="0 0 340 150" class="diagram-svg" role="img" aria-label="Łuk dobrej historii: Haczyk, Kontrast, Pauza i Zwrot, Czysta Puenta">
        <line x1="16" y1="112" x2="66" y2="112" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="3 2.5"/>
        <text x="41" y="128" text-anchor="middle" font-family="var(--font-text)" font-size="8.4" fill="var(--red)" text-decoration="line-through">daty / dojazd</text>

        <path d="M72 112 C110 108 142 50 186 48 C210 47 224 52 238 60 C260 74 278 96 312 108" fill="none" stroke="var(--tint)" stroke-width="2.3" stroke-linecap="round"/>

        <circle cx="76" cy="111" r="4.5" fill="var(--ink-primary)"/>
        <circle cx="164" cy="56" r="4.5" fill="var(--tint)"/>
        <rect x="192" y="15" width="50" height="22" rx="6" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.25"/>
        <text x="217" y="29.5" text-anchor="middle" font-family="var(--font-text)" font-size="9" font-weight="700" fill="var(--tint)">Pauza</text>
        <line x1="217" y1="37" x2="217" y2="49" stroke="var(--tint)" stroke-width="1" stroke-dasharray="2 2"/>
        <circle cx="246" cy="65" r="4.5" fill="var(--teal)"/>
        <circle cx="310" cy="107" r="5" fill="var(--green)"/>

        <g font-family="var(--font-text)" text-anchor="middle">
          <text x="86" y="96" font-size="9.5" font-weight="700" fill="var(--ink-primary)">1. Scena</text>
          <text x="148" y="42" font-size="9.5" font-weight="700" fill="var(--tint)">2. Kontrast</text>
          <text x="276" y="61" font-size="9.5" font-weight="700" fill="var(--teal)">3. Zwrot</text>
          <text x="298" y="130" font-size="9.5" font-weight="700" fill="var(--green-ink)">4. Puenta ↘</text>
        </g>
      </svg>
    `
  }
};

export const MODULE_DIAGRAM_MAP = {
  1: { cheatSheet: 'jaw_rest', secondary: 'masseter_massage', voice: 'lip_trill_vowels' },
  2: { cheatSheet: 'easy_onset', voice: 'easy_onset' },
  3: { cheatSheet: 'pull_out', voice: 'pull_out' },
  4: { cheatSheet: 'sovt_resonance', secondary: 'intonation_pause', voice: 'intonation_pause' },
  5: { cheatSheet: 'prep_framework', voice: 'prep_framework' },
  6: { cheatSheet: 'intro_frames', voice: 'intro_frames' },
  7: { cheatSheet: 'opener_context', voice: 'opener_context' },
  8: { cheatSheet: 'threading_map', voice: 'threading_map' },
  9: { cheatSheet: 'warmth_competence', voice: 'rib_breath' },
  10: { cheatSheet: 'homework_life', voice: 'homework_life' },
  11: { cheatSheet: 'story_arc', voice: 'story_arc' },
  12: { cheatSheet: 'group_gaze', voice: 'group_gaze' }
};

export const WARMUP_STEP_DIAGRAMS = {
  express: ['jaw_rest', 'masseter_massage', 'jaw_rest', 'sovt_resonance', 'lip_trill_vowels'],
  full: ['rib_breath', 'masseter_massage', 'jaw_rest', 'sovt_resonance', 'sovt_resonance', 'easy_onset', 'intonation_pause']
};

export function renderIllustration(key, { kicker = null, compact = false } = {}) {
  const item = DIAGRAMS[key];
  if (!item) return '';

  if (item.kind === 'photo') {
    const legendHtml = Array.isArray(item.legend) && item.legend.length > 0
      ? `
        <div class="diagram-legend">
          ${item.legend
            .map(
              (lg) => `
              <span class="legend-item is-${esc(lg.tone || 'neutral')}">
                <span class="legend-dot" aria-hidden="true"></span>
                <span>${esc(lg.label)}</span>
              </span>
            `
            )
            .join('')}
        </div>
      `
      : '';

    return `
      <figure class="diagram-frame ${compact ? 'is-compact' : ''}">
        ${kicker ? `<div class="diagram-kicker">${esc(kicker)}</div>` : ''}
        <div class="diagram-canvas is-photo">
          <img class="diagram-media" src="${esc(item.src)}" alt="${esc(item.alt)}" width="960" height="540" loading="eager" decoding="async" />
        </div>
        ${legendHtml}
        <figcaption class="diagram-caption">${esc(item.caption)}</figcaption>
      </figure>
    `;
  }

  return `
    <figure class="diagram-frame ${compact ? 'is-compact' : ''}">
      ${kicker ? `<div class="diagram-kicker">${esc(kicker)}</div>` : ''}
      <div class="diagram-canvas">${item.svg}</div>
      <figcaption class="diagram-caption">${esc(item.caption)}</figcaption>
    </figure>
  `;
}

export function getAllDiagramKeys() {
  return Object.keys(DIAGRAMS);
}

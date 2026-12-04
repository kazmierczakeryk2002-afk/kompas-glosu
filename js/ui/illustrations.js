// Precyzyjne, wektorowe ilustracje instruktażowe i schematy w stylu Warm Editorial Studio
// Korzystają wyłącznie ze zmiennych CSS aplikacji — automatycznie dopasowują się do motywu jasnego i ciemnego.

import { esc } from './icons.js';

const DIAGRAMS = {
  // 1. Pozycja spoczynkowa 3x0 + opad żuchwy (Bruksizm / M01 / SOS)
  jaw_rest: {
    caption: 'Pozycja spoczynkowa 3×0: zęby rozdzielone o 2–3 mm, język miękko za górnymi zębami, broda opada w dół.',
    svg: `
      <svg viewBox="0 0 340 162" class="diagram-svg" role="img" aria-label="Schemat rozluźnionej żuchwy i przerwy 2-3 mm między zębami">
        <!-- Czysty profil boczny głowy i żuchwy (styl anatomiczno-redakcyjny) -->
        <g fill="none" stroke="var(--ink-primary)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
          <!-- Czoło, nos, górna warga -->
          <path d="M98 20 C114 22 126 30 130 44 L142 62 C144 65 141 69 136 69 L132 69 C134 74 134 79 130 82"/>
          <!-- Dolna warga, broda, linia żuchwy i szyja -->
          <path d="M129 90 C133 93 133 99 128 104 C126 113 121 121 112 123 C98 125 84 121 74 114 L70 138"/>
          <!-- Tył czaszki / ucho (subtelny kontur) -->
          <path d="M52 24 C36 42 36 78 46 108 L48 138" stroke="var(--ink-tertiary)" stroke-width="1.25" opacity="0.65"/>
          <path d="M68 62 C61 62 59 78 67 84" stroke="var(--ink-tertiary)" stroke-width="1.25" opacity="0.7"/>
        </g>

        <!-- Strefa jamy ustnej (przekrój) -->
        <!-- Górne i dolne zęby z wyraźną szczeliną 2–3 mm -->
        <rect x="108" y="75" width="12" height="6" rx="2" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.35"/>
        <rect x="108" y="88" width="12" height="6" rx="2" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.35"/>

        <!-- Podświetlenie szczeliny luzu (miedź) -->
        <rect x="105" y="82.5" width="22" height="4" rx="2" fill="var(--tint)" opacity="0.32"/>

        <!-- Miękki język za górnymi zębami (szałwia) -->
        <path d="M84 89 C88 80 99 77 106 79 C104 86 95 92 84 89 Z" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.4"/>

        <!-- Strzałka opadu żuchwy grawitacją w dół -->
        <g stroke="var(--tint)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="114" y1="128" x2="114" y2="147"/>
          <polyline points="109 142 114 148 119 142"/>
        </g>

        <!-- Czytelne linie wskaźnikowe i opisy po prawej -->
        <g font-family="var(--font-text)" font-size="10.5" fill="var(--ink-primary)">
          <!-- Wskaźnik 1: Język -->
          <line x1="99" y1="77" x2="174" y2="42" stroke="var(--green)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
          <circle cx="99" cy="77" r="2.6" fill="var(--green)"/>
          <text x="180" y="39" font-weight="600" fill="var(--green-ink)">1. Język miękko u góry</text>
          <text x="180" y="52" font-size="9.5" fill="var(--ink-tertiary)">za górnymi zębami, bez docisku</text>

          <!-- Wskaźnik 2: Przerwa między zębami -->
          <line x1="127" y1="84.5" x2="174" y2="84.5" stroke="var(--tint)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
          <circle cx="127" cy="84.5" r="2.6" fill="var(--tint)"/>
          <text x="180" y="82" font-weight="600" fill="var(--tint)">2. Przerwa 2–3 mm</text>
          <text x="180" y="95" font-size="9.5" fill="var(--ink-tertiary)">zęby NIE dotykają się</text>

          <!-- Wskaźnik 3: Opad żuchwy -->
          <line x1="124" y1="138" x2="170" y2="132" stroke="var(--ink-tertiary)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
          <text x="176" y="129" font-weight="600" fill="var(--ink-primary)">3. Opad brody w dół</text>
          <text x="176" y="142" font-size="9.3" fill="var(--ink-tertiary)">ciężarem, bez napięcia</text>
        </g>
      </svg>
    `
  },

  // 2. Automasaż mięśni żwaczy (Bruksizm)
  masseter_massage: {
    caption: 'Mięsień żwacz leży tuż pod kością policzkową, przed uchem. Masuj opuszkami w wolnych kółkach na wydechu.',
    svg: `
      <svg viewBox="0 0 340 162" class="diagram-svg" role="img" aria-label="Punkt automasażu mięśni żwaczy poniżej kości policzkowej">
        <!-- Profil 3/4 twarzy i szczęki -->
        <g fill="none" stroke="var(--ink-primary)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
          <path d="M108 18 C126 20 137 32 138 48 L145 64 C146 68 142 71 137 71 C138 77 137 84 133 88 C135 92 134 98 130 103 C128 113 121 123 111 125 C95 127 80 120 71 110 L66 142"/>
          <path d="M56 24 C42 40 40 76 48 112 L50 142" stroke="var(--ink-tertiary)" stroke-width="1.25" opacity="0.6"/>
          <!-- Ucho -->
          <path d="M74 58 C65 58 63 82 73 88 C77 90 80 86 79 81" stroke="var(--ink-secondary)" stroke-width="1.4"/>
          <!-- Łuk jarzmowy (kość policzkowa) -->
          <path d="M79 65 C94 64 109 65 120 68" stroke="var(--ink-tertiary)" stroke-width="1.2" stroke-dasharray="3 2.5"/>
          <!-- Kąt żuchwy -->
          <path d="M77 104 C85 113 98 118 114 118" stroke="var(--ink-tertiary)" stroke-width="1.15" opacity="0.7"/>
        </g>

        <!-- Strefa mięśnia żwacza (wypełnienie miedziane) -->
        <ellipse cx="94" cy="88" rx="14" ry="18" transform="rotate(-12 94 88)" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.4"/>
        <!-- Strzałki ruchu okrężnego -->
        <path d="M88 83 A8 8 0 1 1 97 95" fill="none" stroke="var(--tint)" stroke-width="1.65" stroke-linecap="round"/>
        <polyline points="94 92 98 95.5 93.5 98" fill="none" stroke="var(--tint)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="94" cy="88" r="2.2" fill="var(--tint)"/>

        <!-- Opisy po prawej -->
        <g font-family="var(--font-text)" font-size="10.5" fill="var(--ink-primary)">
          <line x1="108" y1="66" x2="174" y2="38" stroke="var(--ink-tertiary)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
          <text x="180" y="36" font-weight="600">Kość policzkowa</text>
          <text x="180" y="49" font-size="9.5" fill="var(--ink-tertiary)">górna granica punktu masażu</text>

          <line x1="108" y1="88" x2="170" y2="85" stroke="var(--tint)" stroke-width="1.1" stroke-dasharray="2.5 2.5"/>
          <text x="176" y="82" font-weight="600" fill="var(--tint)">Mięsień żwacz</text>
          <text x="176" y="95" font-size="9.5" fill="var(--ink-tertiary)">2 palce · wolne kółka 30 s</text>

          <line x1="106" y1="118" x2="174" y2="128" stroke="var(--green)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
          <text x="180" y="126" font-weight="600" fill="var(--green-ink)">Wypuść powietrze</text>
          <text x="180" y="139" font-size="9.5" fill="var(--ink-tertiary)">pozwól żuchwie lekko opaść</text>
        </g>
      </svg>
    `
  },

  // 3. Otwieranie ust na samogłoskach A – O – E vs zaciśnięta szczelina
  lip_trill_vowels: {
    caption: 'Pionowe otwarcie na A, O, E daje przestrzeni głosowi — bez sztywnego rozciągania warg na boki.',
    svg: `
      <svg viewBox="0 0 340 148" class="diagram-svg" role="img" aria-label="Kształt otwarcia ust dla samogłosek A, O, E w porównaniu do zaciśniętych zębów">
        <!-- 1. Zaciśnięte (błąd) -->
        <g transform="translate(18, 22)">
          <rect x="0" y="0" width="68" height="82" rx="10" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1" opacity="0.9"/>
          <path d="M16 42 Q34 39 52 42 Q34 45 16 42 Z" fill="var(--bg-surface)" stroke="var(--red)" stroke-width="1.5"/>
          <text x="34" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--red)">BŁĄD</text>
          <text x="34" y="68" text-anchor="middle" font-family="var(--font-text)" font-size="9.5" fill="var(--red)">Przez zęby</text>
        </g>

        <!-- Strzałka przejścia -->
        <line x1="93" y1="63" x2="105" y2="63" stroke="var(--ink-tertiary)" stroke-width="1.4" stroke-linecap="round"/>
        <polyline points="101 59 106 63 101 67" fill="none" stroke="var(--ink-tertiary)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- 2. Samogłoska A -->
        <g transform="translate(114, 22)">
          <rect x="0" y="0" width="64" height="82" rx="10" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.25"/>
          <ellipse cx="32" cy="43" rx="11" ry="15" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.7"/>
          <line x1="32" y1="61" x2="32" y2="71" stroke="var(--tint)" stroke-width="1.3"/>
          <polyline points="29 68 32 72 35 68" fill="none" stroke="var(--tint)" stroke-width="1.3"/>
          <text x="32" y="19" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="var(--ink-primary)">A</text>
        </g>

        <!-- 3. Samogłoska O -->
        <g transform="translate(186, 22)">
          <rect x="0" y="0" width="64" height="82" rx="10" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.25"/>
          <ellipse cx="32" cy="43" rx="9" ry="12" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.7"/>
          <text x="32" y="19" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="var(--ink-primary)">O</text>
          <text x="32" y="71" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--ink-tertiary)">miękko</text>
        </g>

        <!-- 4. Samogłoska E -->
        <g transform="translate(258, 22)">
          <rect x="0" y="0" width="64" height="82" rx="10" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.25"/>
          <ellipse cx="32" cy="43" rx="13" ry="9" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.7"/>
          <text x="32" y="19" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="var(--ink-primary)">E</text>
          <text x="32" y="71" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--ink-tertiary)">luźny opad</text>
        </g>

        <text x="170" y="128" text-anchor="middle" font-family="var(--font-text)" font-size="9.6" fill="var(--ink-secondary)">
          Otwieraj w pionie (broda w dół) na głównych samogłoskach
        </text>
      </svg>
    `
  },

  // 4. Miękki start fonacji (Easy Onset) vs twardy blok (M02)
  easy_onset: {
    caption: 'Easy Onset: najpierw rusza łagodny wydech („hhh...”), dopiero ułamek sekundy później włącza się głos.',
    svg: `
      <svg viewBox="0 0 340 154" class="diagram-svg" role="img" aria-label="Porównanie twardego bloku i miękkiego startu fonacji Easy Onset">
        <!-- Lewa strona: Twardy blok -->
        <rect x="14" y="14" width="146" height="126" rx="10" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1"/>
        <text x="87" y="33" text-anchor="middle" font-family="var(--font-mono)" font-size="8.6" font-weight="700" fill="var(--red)">TWARDY START (BLOK)</text>
        <!-- Oś bazowa -->
        <line x1="24" y1="98" x2="148" y2="98" stroke="var(--separator-opaque)" stroke-width="1"/>
        <!-- Zatrzymanie oddechu + pionowe uderzenie -->
        <line x1="26" y1="98" x2="72" y2="98" stroke="var(--red)" stroke-width="2" stroke-dasharray="3 2.5"/>
        <path d="M72 98 L76 48 L81 108 L86 54 L92 94 L98 68 L108 88 L120 78 L142 84" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-linejoin="round"/>
        <text x="48" y="83" text-anchor="middle" font-family="var(--font-text)" font-size="8.4" fill="var(--ink-tertiary)">wstrzymany</text>
        <text x="87" y="122" text-anchor="middle" font-family="var(--font-text)" font-size="9.1" fill="var(--red)">Zacisk głośni i warg</text>

        <!-- Prawa strona: Miękki start -->
        <rect x="170" y="14" width="156" height="126" rx="10" fill="var(--bg-surface)" stroke="var(--green)" stroke-width="1.2"/>
        <text x="248" y="33" text-anchor="middle" font-family="var(--font-mono)" font-size="8.6" font-weight="700" fill="var(--green-ink)">MIĘKKI START · EASY ONSET</text>
        <line x1="182" y1="98" x2="316" y2="98" stroke="var(--separator-opaque)" stroke-width="1"/>
        <!-- Strefa łagodnego wydechu hhh -->
        <path d="M184 98 C198 96 212 90 226 80 L226 98 Z" fill="var(--tint-soft)"/>
        <path d="M184 98 C198 96 212 90 226 80" fill="none" stroke="var(--tint)" stroke-width="2" stroke-linecap="round"/>
        <!-- Płynna fala głosu -->
        <path d="M226 80 C236 70 246 66 256 76 C266 86 276 66 286 76 C296 86 306 72 314 78" fill="none" stroke="var(--green)" stroke-width="2" stroke-linecap="round"/>
        <text x="205" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="var(--tint)">hhh…</text>
        <text x="276" y="59" text-anchor="middle" font-family="var(--font-text)" font-size="9.5" font-weight="600" fill="var(--green-ink)">płynny głos</text>
        <text x="249" y="122" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--green-ink)">1. Wydech → 2. Lekki głos</text>
      </svg>
    `
  },

  // 5. Wyjście z bloku — Pull-Out wg Van Ripera (M03)
  pull_out: {
    caption: 'Pull-Out (Van Riper): zamiast przeć siłą przez zacięcie, zatrzymujesz nacisk na 0,5 s, luzujesz i płynnie kończysz.',
    svg: `
      <svg viewBox="0 0 340 150" class="diagram-svg" role="img" aria-label="3 fazy techniki Pull-Out: zauważ blok, rozluźnij, dokończ spokojnie">
        <!-- Krzywa 3 faz -->
        <line x1="20" y1="106" x2="320" y2="106" stroke="var(--separator-opaque)" stroke-width="1"/>

        <!-- Faza 1: Napięcie/blok -->
        <path d="M24 88 L48 88 L56 44 L64 82 L72 48 L80 80 L94 74" fill="none" stroke="var(--red)" stroke-width="2" stroke-linejoin="round"/>
        <!-- Faza 2: Oddech i rozluźnienie -->
        <path d="M94 74 C126 74 140 94 176 94 C196 94 206 86 222 82" fill="none" stroke="var(--tint)" stroke-width="2.2" stroke-dasharray="4 3" stroke-linecap="round"/>
        <!-- Faza 3: Płynny finisz -->
        <path d="M222 82 C238 74 254 74 270 82 C286 90 302 74 316 80" fill="none" stroke="var(--green)" stroke-width="2.2" stroke-linecap="round"/>

        <!-- Punkty kontrolne -->
        <circle cx="64" cy="48" r="4" fill="var(--red)"/>
        <circle cx="164" cy="94" r="4.5" fill="var(--tint)"/>
        <circle cx="272" cy="82" r="4.5" fill="var(--green)"/>

        <!-- Opisy -->
        <g font-family="var(--font-text)" text-anchor="middle">
          <text x="64" y="25" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--red)">1. BLOK</text>
          <text x="64" y="124" font-size="9.5" fill="var(--ink-secondary)">Nie pchaj siłą</text>

          <text x="166" y="25" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--tint)">2. PULL-OUT (0,5 s)</text>
          <text x="166" y="124" font-size="9.5" fill="var(--tint)" font-weight="600">Zatrzymaj nacisk + wydech</text>

          <text x="274" y="25" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--green-ink)">3. FINISZ</text>
          <text x="274" y="124" font-size="9.5" fill="var(--green-ink)">Wolno dokończ + wzrok</text>
        </g>
      </svg>
    `
  },

  // 6. Oddech do dolnych żeber (Warmup / SOS)
  rib_breath: {
    caption: 'Barki zostają nisko i nieruchomo — powietrze rozszerza dolne żebra na boki, zdejmując napięcie z szyi.',
    svg: `
      <svg viewBox="0 0 340 156" class="diagram-svg" role="img" aria-label="Prawidłowy oddech przeponowy do dolnych żeber z luźnymi barkami">
        <!-- Minimalistyczny kontur tułowia i żeber -->
        <g fill="none" stroke="var(--ink-primary)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <!-- Głowa i szyja -->
          <circle cx="96" cy="28" r="13"/>
          <path d="M90 41 L90 50 M102 41 L102 50"/>
          <!-- Barki i tułów -->
          <path d="M90 50 C74 52 60 58 56 72 L52 136"/>
          <path d="M102 50 C118 52 132 58 136 72 L140 136"/>
        </g>

        <!-- Strefa dolnych żeber (szałwia) -->
        <path d="M70 86 C70 72 122 72 122 86 C122 106 116 116 96 116 C76 116 70 106 70 86 Z" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.4"/>

        <!-- Strzałki barków w dół -->
        <g stroke="var(--tint)" stroke-width="1.5" stroke-linecap="round" fill="none">
          <line x1="64" y1="44" x2="64" y2="55"/>
          <polyline points="61 52 64 56 67 52"/>
          <line x1="128" y1="44" x2="128" y2="55"/>
          <polyline points="125 52 128 56 131 52"/>
        </g>

        <!-- Strzałki rozszerzania dolnych żeber na boki -->
        <g stroke="var(--green)" stroke-width="1.7" stroke-linecap="round" fill="none">
          <line x1="76" y1="98" x2="58" y2="98"/>
          <polyline points="62 94 57 98 62 102"/>
          <line x1="116" y1="98" x2="134" y2="98"/>
          <polyline points="130 94 135 98 130 102"/>
        </g>

        <!-- Opisy po prawej -->
        <g font-family="var(--font-text)" font-size="10.5" fill="var(--ink-primary)">
          <line x1="134" y1="52" x2="174" y2="42" stroke="var(--tint)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
          <text x="180" y="40" font-weight="600" fill="var(--tint)">Barki luźno w dół</text>
          <text x="180" y="53" font-size="9.5" fill="var(--ink-tertiary)">nie unoszą się przy wdechu</text>

          <line x1="138" y1="98" x2="174" y2="92" stroke="var(--green)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
          <text x="180" y="89" font-weight="600" fill="var(--green-ink)">Dolne żebra na boki</text>
          <text x="180" y="102" font-size="9.5" fill="var(--ink-tertiary)">wdech 3 s nosem → wydech 5 s</text>

          <text x="180" y="132" font-family="var(--font-mono)" font-size="9.2" fill="var(--ink-secondary)">LUŹNA SZYJA = PŁYNNY GŁOS</text>
        </g>
      </svg>
    `
  },

  // 7. SOVT: Mruczenie i Lip Trill (M04 / Warmup)
  sovt_resonance: {
    caption: 'SOVT (mruczenie „mmm” / lip trill „brrrr”) wyrównuje ciśnienie w krtani i przenosi dźwięk miękko na wargi.',
    svg: `
      <svg viewBox="0 0 340 154" class="diagram-svg" role="img" aria-label="Przepływ rezonansu w ćwiczeniach SOVT: luźna krtań i wibracja na wargach">
        <!-- Profil głowy z torem głosowym -->
        <g fill="none" stroke="var(--ink-primary)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M98 18 C116 20 128 30 131 46 L142 63 C144 67 140 70 135 70 L132 75 C135 80 135 85 130 89 C129 99 124 111 114 115 C101 118 89 113 80 107 L77 142"/>
          <path d="M56 26 C42 46 42 82 52 118 L54 142" stroke="var(--ink-tertiary)" stroke-width="1.2" opacity="0.6"/>
        </g>

        <!-- Płynny przepływ powietrza od krtani do maski/warg -->
        <path d="M74 132 C74 102 82 88 106 82 L134 80" fill="none" stroke="var(--teal)" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Delikatne fale rezonansu przy wargach -->
        <path d="M144 72 C150 76 150 84 144 88" fill="none" stroke="var(--tint)" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M151 67 C160 74 160 86 151 93" fill="none" stroke="var(--tint)" stroke-width="1.4" stroke-linecap="round" opacity="0.72"/>
        <path d="M158 63 C169 72 169 88 158 97" fill="none" stroke="var(--tint)" stroke-width="1.1" stroke-linecap="round" opacity="0.45"/>

        <!-- Punkt luźnej krtani -->
        <circle cx="75" cy="116" r="8" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.3"/>

        <!-- Opisy po prawej -->
        <g font-family="var(--font-text)" font-size="10.5" fill="var(--ink-primary)">
          <text x="176" y="42" font-family="var(--font-mono)" font-size="9.2" font-weight="700" fill="var(--tint)">WIBRACJA NA WARGACH</text>
          <text x="176" y="56" font-size="9.4" fill="var(--ink-secondary)">lekkie łaskotanie przy „mmm”</text>
          <text x="176" y="69" font-size="9.4" fill="var(--ink-secondary)">lub luźnym „brrrr”</text>

          <line x1="84" y1="116" x2="170" y2="116" stroke="var(--teal)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
          <text x="176" y="113" font-weight="600" fill="var(--teal)">Odciążona krtań</text>
          <text x="176" y="126" font-size="9.4" fill="var(--ink-tertiary)">głębszy głos bez napięcia</text>
        </g>
      </svg>
    `
  },

  // 8. Pauza statusowa + kropka w dół (M04)
  intonation_pause: {
    caption: 'Zwolnienie, wyraźna pauza 1,5 s przed sednem i zejście tonu w dół ↘ budują spokój i autorytet.',
    svg: `
      <svg viewBox="0 0 340 152" class="diagram-svg" role="img" aria-label="Wykres intonacji: nerwowy ciąg bez pauz kontra pauza statusowa i kropka głosem w dół">
        <!-- Górny tor: nerwowo i w górę -->
        <text x="18" y="25" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--red)">NERWOWY CIĄG (BEZ PAUZ)</text>
        <path d="M18 48 Q68 46 118 47 Q168 48 218 46 Q256 44 282 32" fill="none" stroke="var(--red)" stroke-width="1.7" stroke-dasharray="4 3" stroke-linecap="round"/>
        <text x="290" y="36" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--red)">↗?</text>

        <line x1="18" y1="68" x2="322" y2="68" stroke="var(--separator)" stroke-width="1"/>

        <!-- Dolny tor: pauza + kropka w dół -->
        <text x="18" y="88" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--green-ink)">PEWNY RYTM + PAUZA + KROPKA W DÓŁ</text>

        <!-- Fraza 1 -->
        <path d="M18 112 C48 106 80 104 114 110" fill="none" stroke="var(--ink-primary)" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Okno pauzy -->
        <rect x="122" y="96" width="66" height="28" rx="7" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.2"/>
        <text x="155" y="114" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--tint)">1,5 s ciszy</text>
        <!-- Fraza 2 z wyraźnym zejściem w dół -->
        <path d="M196 106 C224 102 252 104 286 124" fill="none" stroke="var(--green)" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="288" cy="125" r="3.5" fill="var(--green)"/>
        <text x="298" y="128" font-family="var(--font-mono)" font-size="12" font-weight="700" fill="var(--green-ink)">↘.</text>

        <text x="66" y="138" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--ink-tertiary)">wstęp</text>
        <text x="242" y="138" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--green-ink)">puenta (kropka)</text>
      </svg>
    `
  },

  // 9. Szkielet PREP (M05)
  prep_framework: {
    caption: 'Szkielet PREP (Matt Abrahams): gdy wiesz, jakie 4 klocki mówisz po kolei, znika „mgła w głowie”.',
    svg: `
      <svg viewBox="0 0 340 144" class="diagram-svg" role="img" aria-label="4-krokowy schemat wypowiedzi PREP: Teza, Powód, Przykład, Puenta">
        <!-- Linia łącząca -->
        <line x1="48" y1="54" x2="292" y2="54" stroke="var(--separator-opaque)" stroke-width="1.5"/>

        <!-- Krok 1: P -->
        <g transform="translate(16, 22)">
          <rect x="0" y="0" width="68" height="96" rx="11" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.4"/>
          <circle cx="34" cy="24" r="13" fill="var(--tint)"/>
          <text x="34" y="28.5" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="#FAF8F4">P</text>
          <text x="34" y="54" text-anchor="middle" font-family="var(--font-text)" font-size="10.5" font-weight="700" fill="var(--ink-primary)">Teza</text>
          <text x="34" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">1 zdanie</text>
          <text x="34" y="82" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">sedna</text>
        </g>

        <!-- Krok 2: R -->
        <g transform="translate(96, 22)">
          <rect x="0" y="0" width="68" height="96" rx="11" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.2"/>
          <circle cx="34" cy="24" r="13" fill="var(--tint-soft)"/>
          <text x="34" y="28.5" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="var(--tint)">R</text>
          <text x="34" y="54" text-anchor="middle" font-family="var(--font-text)" font-size="10.5" font-weight="700" fill="var(--ink-primary)">Powód</text>
          <text x="34" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">dlaczego</text>
          <text x="34" y="82" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">tak sądzę</text>
        </g>

        <!-- Krok 3: E -->
        <g transform="translate(176, 22)">
          <rect x="0" y="0" width="68" height="96" rx="11" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.2"/>
          <circle cx="34" cy="24" r="13" fill="var(--tint-soft)"/>
          <text x="34" y="28.5" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="var(--tint)">E</text>
          <text x="34" y="54" text-anchor="middle" font-family="var(--font-text)" font-size="10.5" font-weight="700" fill="var(--ink-primary)">Przykład</text>
          <text x="34" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">1 krótki</text>
          <text x="34" y="82" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">konkret</text>
        </g>

        <!-- Krok 4: P -->
        <g transform="translate(256, 22)">
          <rect x="0" y="0" width="68" height="96" rx="11" fill="var(--bg-surface)" stroke="var(--green)" stroke-width="1.4"/>
          <circle cx="34" cy="24" r="13" fill="var(--green)"/>
          <text x="34" y="28.5" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="700" fill="#FAF8F4">P</text>
          <text x="34" y="54" text-anchor="middle" font-family="var(--font-text)" font-size="10.5" font-weight="700" fill="var(--green-ink)">Puenta</text>
          <text x="34" y="70" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">kropka ↘</text>
          <text x="34" y="82" text-anchor="middle" font-family="var(--font-text)" font-size="8.6" fill="var(--ink-tertiary)">i koniec</text>
        </g>
      </svg>
    `
  },

  // 10. Przedstawienie w 3 kadrach · 15 sekund (M06 / Bank Intro)
  intro_frames: {
    caption: 'Przedstawienie w 3 kadrach (15 s): zero wymyślania pod presją, a ludzki haczyk sam przyciąga rozmówców.',
    svg: `
      <svg viewBox="0 0 340 144" class="diagram-svg" role="img" aria-label="Oś czasu 15-sekundowego przedstawienia się w 3 kadrach">
        <!-- Oś czasu na górze -->
        <line x1="20" y1="24" x2="320" y2="24" stroke="var(--separator-opaque)" stroke-width="1.4"/>
        <circle cx="64" cy="24" r="4" fill="var(--tint)"/>
        <circle cx="170" cy="24" r="4" fill="var(--ink-secondary)"/>
        <circle cx="276" cy="24" r="4" fill="var(--green)"/>

        <text x="64" y="15" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" font-weight="700" fill="var(--tint)">0 – 4 s</text>
        <text x="170" y="15" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" font-weight="700" fill="var(--ink-tertiary)">4 – 10 s</text>
        <text x="276" y="15" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" font-weight="700" fill="var(--green-ink)">10 – 15 s</text>

        <!-- Kadr 1 -->
        <g transform="translate(14, 36)">
          <rect x="0" y="0" width="98" height="92" rx="10" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.2"/>
          <text x="49" y="23" text-anchor="middle" font-family="var(--font-display)" font-size="11.5" font-weight="700" fill="var(--ink-primary)">1. Imię + pauza</text>
          <text x="49" y="45" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">Miękki start na</text>
          <text x="49" y="58" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">nazwisku +</text>
          <text x="49" y="75" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" font-weight="700" fill="var(--tint)">1 s oddechu</text>
        </g>

        <!-- Kadr 2 -->
        <g transform="translate(121, 36)">
          <rect x="0" y="0" width="98" height="92" rx="10" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.1"/>
          <text x="49" y="23" text-anchor="middle" font-family="var(--font-display)" font-size="11.5" font-weight="700" fill="var(--ink-primary)">2. Co robię</text>
          <text x="49" y="45" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">1 proste zdanie</text>
          <text x="49" y="58" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">o studiach lub</text>
          <text x="49" y="71" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">pracy (bez CV)</text>
        </g>

        <!-- Kadr 3 -->
        <g transform="translate(228, 36)">
          <rect x="0" y="0" width="98" height="92" rx="10" fill="var(--bg-surface)" stroke="var(--green)" stroke-width="1.2"/>
          <text x="49" y="23" text-anchor="middle" font-family="var(--font-display)" font-size="11.5" font-weight="700" fill="var(--green-ink)">3. Haczyk ↘</text>
          <text x="49" y="45" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">1 konkretny detal</text>
          <text x="49" y="58" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">po godzinach,</text>
          <text x="49" y="71" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--green-ink)">o który dopytają</text>
        </g>
      </svg>
    `
  },

  // 11. Niskoprogowe otwarcia — wspólny kontekst (M07)
  opener_context: {
    caption: 'Nie musisz wymyślać błyskotliwego tekstu — po prostu nawiąż do wspólnej sytuacji „tu i teraz” + lekkie pytanie.',
    svg: `
      <svg viewBox="0 0 340 144" class="diagram-svg" role="img" aria-label="Schemat niskoprogowego otwarcia przez wspólny kontekst tu i teraz">
        <!-- Ty -->
        <circle cx="54" cy="64" r="22" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.5"/>
        <text x="54" y="68" text-anchor="middle" font-family="var(--font-display)" font-size="12" font-weight="700" fill="var(--ink-primary)">Ty</text>
        <text x="54" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.6" fill="var(--ink-tertiary)">5 s decyzji</text>

        <!-- Rozmówca -->
        <circle cx="286" cy="64" r="22" fill="var(--bg-surface)" stroke="var(--ink-secondary)" stroke-width="1.5"/>
        <text x="286" y="68" text-anchor="middle" font-family="var(--font-display)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">Ktoś</text>
        <text x="286" y="102" text-anchor="middle" font-family="var(--font-mono)" font-size="8.6" fill="var(--ink-tertiary)">otwiera się</text>

        <!-- Most wspólnego kontekstu pośrodku -->
        <line x1="76" y1="64" x2="112" y2="64" stroke="var(--tint)" stroke-width="1.6"/>
        <line x1="228" y1="64" x2="264" y2="64" stroke="var(--green)" stroke-width="1.6"/>
        <polyline points="258 59 264 64 258 69" fill="none" stroke="var(--green)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>

        <rect x="112" y="24" width="116" height="80" rx="12" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.35"/>
        <text x="170" y="45" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" font-weight="700" fill="var(--tint)">TU I TERAZ</text>
        <text x="170" y="63" text-anchor="middle" font-family="var(--font-text)" font-size="9.5" font-weight="600" fill="var(--ink-primary)">1 obserwacja</text>
        <text x="170" y="77" text-anchor="middle" font-family="var(--font-text)" font-size="9.5" fill="var(--ink-secondary)">+ lekkie pytanie</text>
        <text x="170" y="94" text-anchor="middle" font-family="var(--font-text)" font-size="8.4" fill="var(--ink-tertiary)">(kawa, zajęcia, weekend)</text>

        <text x="170" y="129" text-anchor="middle" font-family="var(--font-text)" font-size="9.4" fill="var(--ink-secondary)">
          Zdejmuje presję z Ciebie — piłka od razu przechodzi na drugą stronę
        </text>
      </svg>
    `
  },

  // 12. Wyłapywanie nitek — Conversational Threading (M08)
  threading_map: {
    caption: 'Każde zdanie rozmówcy zawiera 2–3 „nitki”. Wybierz 1 słowo → zareaguj → dorzuć 1 zdanie → dopytaj.',
    svg: `
      <svg viewBox="0 0 340 156" class="diagram-svg" role="img" aria-label="Mapa wyłapywania nitek w rozmowie (Conversational Threading)">
        <!-- Zdanie rozmówcy na górze -->
        <rect x="14" y="14" width="312" height="36" rx="10" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.15"/>
        <text x="170" y="35.5" text-anchor="middle" font-family="var(--font-text)" font-size="9.4" font-weight="500" fill="var(--ink-primary)">
          „W sobotę robiłem <tspan font-weight="700" fill="var(--tint)">ramen</tspan> — <tspan font-weight="700" fill="var(--teal)">pierwszy raz</tspan>, totalny <tspan font-weight="700" fill="var(--green-ink)">bałagan</tspan>!”
        </text>

        <!-- 3 rozgałęziające się nitki -->
        <path d="M132 50 C132 66 64 62 64 78" fill="none" stroke="var(--tint)" stroke-width="1.5"/>
        <path d="M198 50 C198 64 170 64 170 78" fill="none" stroke="var(--teal)" stroke-width="1.4" stroke-dasharray="3 2.5"/>
        <path d="M268 50 C268 66 276 62 276 78" fill="none" stroke="var(--green)" stroke-width="1.5"/>

        <!-- Węzeł 1 -->
        <rect x="16" y="78" width="96" height="44" rx="9" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.2"/>
        <text x="64" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--tint)">NITKA: RAMEN</text>
        <text x="64" y="111" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--ink-secondary)">„Bulion od zera?”</text>

        <!-- Węzeł 2 -->
        <rect x="122" y="78" width="96" height="44" rx="9" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1.1"/>
        <text x="170" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--teal)">PIERWSZY RAZ</text>
        <text x="170" y="111" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--ink-secondary)">„Co Cię wkręciło?”</text>

        <!-- Węzeł 3 (wybrany) -->
        <rect x="228" y="78" width="96" height="44" rx="9" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.2"/>
        <text x="276" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="var(--green-ink)">BAŁAGAN</text>
        <text x="276" y="111" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--green-ink)">„Znam to! U mnie…”</text>

        <text x="170" y="142" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="600" fill="var(--ink-tertiary)">
          REAKCJA + 1 ZDANIE O SOBIE + DOPYTANIE = PŁYNNA ROZMOWA
        </text>
      </svg>
    `
  },

  // 13. Matryca Ciepło + Spokój (M09)
  warmth_competence: {
    caption: 'Charyzma i naturalny luz to górny prawy róg: życzliwe ciepło połączone ze spokojnym tempem i otwartą postawą.',
    svg: `
      <svg viewBox="0 0 340 158" class="diagram-svg" role="img" aria-label="Wykres charyzmy: połączenie ciepła i spokoju daje naturalny luz">
        <!-- Osie -->
        <line x1="170" y1="22" x2="170" y2="136" stroke="var(--separator-opaque)" stroke-width="1.2"/>
        <line x1="34" y1="79" x2="306" y2="79" stroke="var(--separator-opaque)" stroke-width="1.2"/>

        <!-- Złota strefa (Prawy górny kwadrant) -->
        <rect x="176" y="24" width="128" height="50" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.4"/>
        <text x="240" y="45" text-anchor="middle" font-family="var(--font-display)" font-size="12" font-weight="700" fill="var(--green-ink)">Naturalny luz</text>
        <text x="240" y="61" text-anchor="middle" font-family="var(--font-text)" font-size="8.8" fill="var(--green-ink)">spokój + uśmiech + wzrok</text>

        <!-- Pozostałe kwadranty (stonowane) -->
        <text x="102" y="48" text-anchor="middle" font-family="var(--font-text)" font-size="9.5" fill="var(--ink-tertiary)">Miły, ale spięty</text>
        <text x="102" y="61" text-anchor="middle" font-family="var(--font-text)" font-size="8.4" fill="var(--ink-quaternary)">(szybkie potakiwanie)</text>

        <text x="240" y="106" text-anchor="middle" font-family="var(--font-text)" font-size="9.5" fill="var(--ink-tertiary)">Chłodny dystans</text>
        <text x="240" y="119" text-anchor="middle" font-family="var(--font-text)" font-size="8.4" fill="var(--ink-quaternary)">(sztywna poza)</text>

        <text x="102" y="108" text-anchor="middle" font-family="var(--font-text)" font-size="9.5" fill="var(--ink-quaternary)">Wycofanie</text>

        <!-- Etykiety osi -->
        <text x="170" y="14" text-anchor="middle" font-family="var(--font-mono)" font-size="8.8" font-weight="700" fill="var(--tint)">▲ CIEPŁO (uśmiech, imię, uwaga)</text>
        <text x="306" y="149" text-anchor="end" font-family="var(--font-mono)" font-size="8.8" font-weight="700" fill="var(--ink-secondary)">SPOKÓJ I STATUS (tempo, pauza, postawa) ▶</text>
      </svg>
    `
  },

  // 14. Homework for Life — Bank Historii (M10 / Bank)
  homework_life: {
    caption: '30 sekund wieczorem: wyławiasz 1 drobny moment dnia → po 2 tygodniach masz gotowy Bank Historii na każdą rozmowę.',
    svg: `
      <svg viewBox="0 0 340 138" class="diagram-svg" role="img" aria-label="Proces Homework for Life: 1 moment dziennie buduje Bank Historii">
        <!-- 5 dni z iskierkami -->
        <g transform="translate(18, 26)">
          <text x="0" y="0" font-family="var(--font-mono)" font-size="8.6" font-weight="700" fill="var(--ink-tertiary)">ZWYKŁY TYDZIEŃ</text>
          <circle cx="14" cy="36" r="8" fill="var(--bg-surface)" stroke="var(--separator-opaque)" stroke-width="1.2"/>
          <circle cx="42" cy="36" r="8" fill="var(--bg-surface)" stroke="var(--separator-opaque)" stroke-width="1.2"/>
          <circle cx="70" cy="36" r="10" fill="var(--tint-soft)" stroke="var(--tint)" stroke-width="1.6"/>
          <circle cx="70" cy="36" r="3.5" fill="var(--tint)"/>
          <circle cx="98" cy="36" r="8" fill="var(--bg-surface)" stroke="var(--separator-opaque)" stroke-width="1.2"/>
          <text x="56" y="72" text-anchor="middle" font-family="var(--font-text)" font-size="9.2" fill="var(--ink-secondary)">1 mała iskra dnia</text>
          <text x="56" y="85" text-anchor="middle" font-family="var(--font-text)" font-size="8.4" fill="var(--ink-tertiary)">(absurd / wpadka / odkrycie)</text>
        </g>

        <!-- Strzałka -->
        <line x1="138" y1="62" x2="174" y2="62" stroke="var(--tint)" stroke-width="1.6" stroke-linecap="round"/>
        <polyline points="168 57 174 62 168 67" fill="none" stroke="var(--tint)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="156" y="51" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--tint)">30 s</text>

        <!-- Stos kart Banku Historii -->
        <g transform="translate(186, 22)">
          <rect x="8" y="10" width="128" height="72" rx="10" fill="var(--bg-surface-secondary)" stroke="var(--separator)" stroke-width="1"/>
          <rect x="4" y="5" width="128" height="72" rx="10" fill="var(--bg-surface)" stroke="var(--separator)" stroke-width="1"/>
          <rect x="0" y="0" width="128" height="72" rx="10" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.35"/>
          <text x="14" y="21" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="var(--tint)">BANK HISTORII</text>
          <text x="14" y="39" font-family="var(--font-display)" font-size="11.5" font-weight="700" fill="var(--ink-primary)">Akcja z kurierem</text>
          <text x="14" y="55" font-family="var(--font-text)" font-size="8.8" fill="var(--ink-tertiary)">Gotowe na kawę w pracy</text>
          <text x="64" y="100" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--green-ink)" font-weight="600">Zawsze masz o czym gadać</text>
        </g>
      </svg>
    `
  },

  // 15. Łuk historii H-K-Z-P (M11)
  story_arc: {
    caption: 'Wejdź późno (prosto w scenę), wyjdź wcześnie (zaraz po puencie). Pauza tuż przed zwrotem robi połowę efektu.',
    svg: `
      <svg viewBox="0 0 340 154" class="diagram-svg" role="img" aria-label="Łuk dobrej historii: Haczyk, Kontrast, Pauza i Zwrot, Czysta Puenta">
        <!-- Przekreślony zbędny wstęp -->
        <line x1="16" y1="112" x2="66" y2="112" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="3 2.5"/>
        <text x="41" y="128" text-anchor="middle" font-family="var(--font-text)" font-size="8.4" fill="var(--red)" text-decoration="line-through">daty / dojazd</text>

        <!-- Krzywa napięcia historii -->
        <path d="M72 112 C110 108 142 50 186 48 C210 47 224 52 238 60 C260 74 278 96 312 108" fill="none" stroke="var(--tint)" stroke-width="2.3" stroke-linecap="round"/>

        <!-- 4 punkty -->
        <circle cx="76" cy="111" r="4.5" fill="var(--ink-primary)"/>
        <circle cx="164" cy="56" r="4.5" fill="var(--tint)"/>
        <!-- Pauza czysto nad punktem szczytowym -->
        <rect x="192" y="16" width="50" height="22" rx="6" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.25"/>
        <text x="217" y="30.5" text-anchor="middle" font-family="var(--font-mono)" font-size="8.6" font-weight="700" fill="var(--tint)">PAUZA</text>
        <line x1="217" y1="38" x2="217" y2="50" stroke="var(--tint)" stroke-width="1" stroke-dasharray="2 2"/>
        <circle cx="246" cy="65" r="4.5" fill="var(--teal)"/>
        <circle cx="310" cy="107" r="5" fill="var(--green)"/>

        <!-- Opisy -->
        <g font-family="var(--font-text)" text-anchor="middle">
          <text x="86" y="96" font-size="9.5" font-weight="700" fill="var(--ink-primary)">1. Scena</text>
          <text x="148" y="42" font-size="9.5" font-weight="700" fill="var(--tint)">2. Kontrast</text>
          <text x="276" y="61" font-size="9.5" font-weight="700" fill="var(--teal)">3. Zwrot</text>
          <text x="298" y="130" font-size="9.5" font-weight="700" fill="var(--green-ink)">4. Puenta ↘</text>
        </g>
      </svg>
    `
  },

  // 16. Głos w grupie — Wzrok 1-na-1 (M12)
  group_gaze: {
    caption: 'Nie mów „w powietrze” do całej sali — rozmawiaj kolejno po 3 sekundy z jedną przyjazną twarzą naraz.',
    svg: `
      <svg viewBox="0 0 340 152" class="diagram-svg" role="img" aria-label="Schemat kontaktu wzrokowego 1-na-1 podczas mówienia w grupie">
        <!-- 4 osoby w półkolu u góry -->
        <circle cx="72" cy="54" r="15" fill="var(--bg-surface)" stroke="var(--green)" stroke-width="1.6"/>
        <text x="72" y="58" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--green-ink)">1</text>

        <circle cx="136" cy="34" r="15" fill="var(--bg-surface)" stroke="var(--tint)" stroke-width="1.6"/>
        <text x="136" y="38" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--tint)">2</text>

        <circle cx="204" cy="34" r="15" fill="var(--bg-surface)" stroke="var(--separator-opaque)" stroke-width="1.3"/>
        <text x="204" y="38" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-tertiary)">3</text>

        <circle cx="268" cy="54" r="15" fill="var(--bg-surface)" stroke="var(--separator-opaque)" stroke-width="1.3"/>
        <text x="268" y="58" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-tertiary)">4</text>

        <!-- Linie spokojnego wzroku od Ciebie -->
        <line x1="158" y1="106" x2="86" y2="63" stroke="var(--green)" stroke-width="1.7"/>
        <line x1="166" y1="102" x2="142" y2="50" stroke="var(--tint)" stroke-width="1.5" stroke-dasharray="3.5 2.5"/>
        <line x1="176" y1="102" x2="198" y2="50" stroke="var(--separator-opaque)" stroke-width="1.1" stroke-dasharray="3 3"/>

        <!-- Łuk przeniesienia wzroku 1 -> 2 -->
        <path d="M88 46 Q104 34 118 36" fill="none" stroke="var(--tint)" stroke-width="1.3" stroke-linecap="round"/>
        <polyline points="113 33 119 36 114 40" fill="none" stroke="var(--tint)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Ty na dole -->
        <circle cx="170" cy="116" r="19" fill="var(--btn-primary-bg)"/>
        <text x="170" y="120" text-anchor="middle" font-family="var(--font-display)" font-size="11.5" font-weight="700" fill="var(--btn-primary-fg)">Ty</text>

        <text x="72" y="84" text-anchor="middle" font-family="var(--font-mono)" font-size="8.4" fill="var(--green-ink)">3 s wzroku</text>
        <text x="272" y="114" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--ink-secondary)">Seria mikro-rozmów</text>
        <text x="272" y="127" text-anchor="middle" font-family="var(--font-text)" font-size="9" fill="var(--ink-tertiary)">1-na-1 zamiast „tłumu”</text>
      </svg>
    `
  }
};

// Mapowanie modułów (1–12) na główną ilustrację w Ściągawce i Studiu Głosu
export const MODULE_DIAGRAM_MAP = {
  1: { cheatSheet: 'jaw_rest', secondary: 'masseter_massage', voice: 'lip_trill_vowels' },
  2: { cheatSheet: 'easy_onset', voice: 'easy_onset' },
  3: { cheatSheet: 'pull_out', voice: 'pull_out' },
  4: { cheatSheet: 'intonation_pause', secondary: 'sovt_resonance', voice: 'intonation_pause' },
  5: { cheatSheet: 'prep_framework', voice: 'prep_framework' },
  6: { cheatSheet: 'intro_frames', voice: 'intro_frames' },
  7: { cheatSheet: 'opener_context', voice: 'opener_context' },
  8: { cheatSheet: 'threading_map', voice: 'threading_map' },
  9: { cheatSheet: 'warmth_competence', voice: 'rib_breath' },
  10: { cheatSheet: 'homework_life', voice: 'homework_life' },
  11: { cheatSheet: 'story_arc', voice: 'story_arc' },
  12: { cheatSheet: 'group_gaze', voice: 'group_gaze' }
};

// Mapowanie kroków rozgrzewek (express i full) na dokładne ilustracje anatomiczne
export const WARMUP_STEP_DIAGRAMS = {
  express: ['jaw_rest', 'masseter_massage', 'jaw_rest', 'sovt_resonance', 'lip_trill_vowels'],
  full: ['rib_breath', 'masseter_massage', 'jaw_rest', 'sovt_resonance', 'sovt_resonance', 'easy_onset', 'intonation_pause']
};

export function renderIllustration(key, { kicker = null, compact = false } = {}) {
  const item = DIAGRAMS[key];
  if (!item) return '';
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

import { MODULES_PART_1 } from './modules-part1.js';
import { MODULES_PART_2 } from './modules-part2.js';

export const PHASES = [
  {
    id: 1,
    code: 'Etap 1',
    shortTitle: 'Żuchwa i spokój',
    title: 'Ciało, żuchwa i spokój przed blokiem',
    subtitle: 'Rozluźnienie bruksizmu, otwarte usta, miękki start fonacji i wyjście z bloku bez walki.',
    color: 'blue',
    moduleIds: [1, 2, 3]
  },
  {
    id: 2,
    code: 'Etap 2',
    shortTitle: 'Głos i struktura',
    title: 'Głos i koniec mgły myśli',
    subtitle: 'Tempo, pauza statusowa, framework PREP i pewne 15-sekundowe przedstawienie się.',
    color: 'teal',
    moduleIds: [4, 5, 6]
  },
  {
    id: 3,
    code: 'Etap 3',
    shortTitle: 'Small talk',
    title: 'Small talk i płynna rozmowa',
    subtitle: 'Niskoprogowe otwarcia, wyłapywanie nitek (threading) oraz energia Ciepło + Spokój.',
    color: 'orange',
    moduleIds: [7, 8, 9]
  },
  {
    id: 4,
    code: 'Etap 4',
    shortTitle: 'Historie i luz',
    title: 'Storytelling i naturalny luz',
    subtitle: 'Bank Historii (Homework for Life), struktura wciągającej opowieści i swoboda w grupie.',
    color: 'green',
    moduleIds: [10, 11, 12]
  }
];

// Jawne wagi: 40% Cicho (15 + 25) + 35% Głos + 25% Teren = 100%
export const MODULE_STEPS = [
  {
    key: 'cheatSheet',
    label: 'Ściągawka w 2 min',
    shortLabel: 'Ściągawka',
    mode: 'quiet',
    weight: 15,
    duration: '2 min',
    description: 'Esencja techniki, 3 pułapki i gotowe frazy z pauzami.'
  },
  {
    key: 'mix',
    label: 'Symulator rozmowy (Miks)',
    shortLabel: 'Symulator',
    mode: 'quiet',
    weight: 25,
    duration: '4 min',
    description: '6 praktycznych mikro-zadań: reakcje, układanie struktury i wyłapywanie pułapek.'
  },
  {
    key: 'voice',
    label: 'Ćwiczenie w Studiu Głosu',
    shortLabel: 'Głos',
    mode: 'voice',
    weight: 35,
    duration: '4 min',
    description: 'Mówienie na głos z miernikiem pauz, odsłuchem i check-listą mechaniki.'
  },
  {
    key: 'field',
    label: 'Mikro-misja w terenie',
    shortLabel: 'Teren',
    mode: 'field',
    weight: 25,
    duration: '1 sytuacja',
    description: 'Mały test z żywym człowiekiem + zapis stresu i pozytywnej reakcji.'
  }
];

export const MODULES = [...MODULES_PART_1, ...MODULES_PART_2];

export function getModuleById(id) {
  const num = Number(id);
  return MODULES.find((m) => m.id === num) || MODULES[0];
}

export function getPhaseById(phaseId) {
  const num = Number(phaseId);
  return PHASES.find((p) => p.id === num) || PHASES[0];
}

// Deterministyczne wyszukiwanie każdego ćwiczenia po ID (dla Silnika Słabych Punktów 2×)
const EXERCISE_INDEX = new Map();
for (const mod of MODULES) {
  for (const item of mod.mix) {
    EXERCISE_INDEX.set(item.id, { ...item, moduleId: mod.id, moduleCode: mod.code });
  }
}

export function getExerciseById(itemId) {
  return EXERCISE_INDEX.get(itemId) || null;
}

export function getAllExercises() {
  return Array.from(EXERCISE_INDEX.values());
}

export const WARMUP_ROUTINES = {
  express: {
    id: 'express',
    title: 'Szybki reset żuchwy i głosu',
    subtitle: 'Idealny rano przy bruksizmie lub 2 min przed spotkaniem.',
    totalLabel: '2 min',
    steps: [
      {
        title: 'Rozdziel zęby i opuść barki',
        seconds: 20,
        cue: 'Niech zęby górne i dolne nie stykają się. Zrób 2 długie wydechy ustami i poczuj ciężar barków w dół.'
      },
      {
        title: 'Automasaż mięśni żwaczy',
        seconds: 30,
        cue: 'Połóż opuszki palców tuż pod kośćmi policzkowymi (przed uszami). Rób wolne kółka, pozwalając żuchwie lekko opaść.'
      },
      {
        title: '2 ciche ziewnięcia na rozluźnienie',
        seconds: 25,
        cue: 'Ziewnij swobodnie z rozluźnioną szyją i miękkim podniebieniem — to najszybsze rozluźnienie krtani.'
      },
      {
        title: 'Mruczenie SOVT („mmmm”)',
        seconds: 25,
        cue: 'Zamknij miękko wargi (zęby rozdzielone) i mrucz cicho na wygodnej wysokości, czując lekkie łaskotanie na wargach.'
      },
      {
        title: '3 miękkie samogłoski z opadem brody',
        seconds: 20,
        cue: 'Powiedz cicho i wolno: „hhh-aaa | hhh-ooo | hhh-eee” — najpierw delikatny wydech, potem głos, broda luźno w dół.'
      }
    ]
  },
  full: {
    id: 'full',
    title: 'Pełna rozgrzewka SOVT + artykulacja',
    subtitle: '5 minut w domu: bruksizm, głęboki oddech, rezonans i czyste otwieranie ust.',
    totalLabel: '5 min',
    steps: [
      {
        title: 'Oddech do dolnych żeber',
        seconds: 35,
        cue: 'Połóż dłonie na dolnych żebrach. Spokojny wdech nosem (3 s), długi miękki wydech ustami (5 s). Barki nieruchomo.'
      },
      {
        title: 'Masaż żwaczy i skroni (bruksizm)',
        seconds: 45,
        cue: 'Wolne, głębokie kółka na żwaczach, a potem na skroniach. Wypuść powietrze przy każdym okrążeniu — bez zaciskania zębów.'
      },
      {
        title: 'Pasywny opad żuchwy (prawie ziew)',
        seconds: 35,
        cue: 'Połóż 2 palce na brodzie i pozwól żuchwie opaść własnym ciężarem 6 razy. Zero siłowego rozciągania na boki.'
      },
      {
        title: 'Bezgłośny i dźwięczny Lip Trill („brrrr”)',
        seconds: 45,
        cue: 'Wypuszczaj powietrze przez luźne wargi („prrrr”), potem dodaj delikatny głos w górę i w dół jak spokojna syrena.'
      },
      {
        title: 'Mruczenie i rezonans w masce',
        seconds: 45,
        cue: 'Mrucz „mmm-maa, mmm-moo, mmm-mee”, przechodząc z mruczenia prosto w szeroko otwartą, luźną samogłoskę.'
      },
      {
        title: 'Miękki start (Easy Onset) na parach sylab',
        seconds: 45,
        cue: 'Powiedz wolno na bieżącym wydechu: „hhh-a-dam | hhh-o-la | pa-po-pu | ka-ko-ku” (tylko 30% nacisku na spółgłoskach!).'
      },
      {
        title: '2 zdania kontrolne o 15% wolniej',
        seconds: 50,
        cue: 'Powiedz na głos swoje przedstawienie lub 2 zdania o dzisiejszym dniu — z luźną szczęką i wyraźną pauzą w środku.'
      }
    ]
  }
};

export const FEEDBACK_TAGS = [
  { id: 'luz_szczeki', label: 'Luźna szczęka' },
  { id: 'miekki_start', label: 'Miękki start zadziałał' },
  { id: 'spokojne_tempo', label: 'Spokojne tempo' },
  { id: 'pauza_zamiast_yyy', label: 'Pauza zamiast „yyy”' },
  { id: 'kontakt_wzrokowy', label: 'Spokojny wzrok' },
  { id: 'brak_paniki', label: 'Zero paniki' },
  { id: 'luz_mimo_zaciecia', label: 'Luz mimo zacięcia' },
  { id: 'jasna_struktura', label: 'Jasna struktura' },
  { id: 'rozmowca_sie_usmiechnal', label: 'Uśmiech / śmiech rozmówcy' },
  { id: 'rozmowca_dopytal', label: 'Rozmówca dopytał' },
  { id: 'pociagnal_temat', label: 'Rozmowa sama płynęła' },
  { id: 'rozmowca_sluchal', label: 'Uważnie mnie słuchał' },
  { id: 'swietny_feedback', label: 'Pozytywny feedback' }
];

export const EXPOSURE_LADDER = [
  {
    id: 'exp_1_1',
    level: 1,
    title: 'Zamówienie z opadem żuchwy',
    instruction: 'Kupując kawę, bułkę albo odbierając paczkę: rozdziel zęby przed startem i powiedz zamówienie o 15% wolniej.',
    example: '„Dzień dobry, | poproszę małą czarną na wynos.”'
  },
  {
    id: 'exp_1_2',
    level: 1,
    title: 'Kontakt wzrokowy + „Dzień dobry” z uśmiechem',
    instruction: 'Przy wejściu do biura, sklepu lub windy spójrz na 1 osobę, zrób mikro-pauzę i przywitaj się ciepłym tonem.',
    example: '„Dzień dobry↘!” (bez uciekania wzrokiem w telefon)'
  },
  {
    id: 'exp_1_3',
    level: 1,
    title: 'Miękki start przez telefon',
    instruction: 'Podczas krótkiej rozmowy telefonicznej zacznij pierwsze słowo na lekkim wydechu (Easy Onset), bez pośpiechu.',
    example: '„(wydech) Cześć, | masz dosłownie minutę?”'
  },
  {
    id: 'exp_1_4',
    level: 1,
    title: 'Jedno małe pytanie w codziennej sytuacji',
    instruction: 'Zapytaj obsługę, kolegę lub znajomego o 1 drobną rekomendację (np. co poleca z menu / jak działa dana rzecz).',
    example: '„Które z tych ciast jest dziś najbardziej świeże?”'
  },
  {
    id: 'exp_2_1',
    level: 2,
    title: 'Niskoprogowy small talk przy kawie / przed zajęciami',
    instruction: 'W ciągu 5 sekund rzuć 1 luźne pytanie o tydzień lub wspólną sytuację do osoby stojącej obok.',
    example: '„Hej, | udało się trochę odpocząć w weekend, czy za szybko minął?”'
  },
  {
    id: 'exp_2_2',
    level: 2,
    title: 'Wyłap 1 nitkę (Conversational Threading)',
    instruction: 'W rozmowie chwyć 1 konkretne słowo z odpowiedzi rozmówcy, dorzuć krótkie skojarzenie i dopytaj.',
    example: '„O, byłeś w Gdańsku? Uwielbiam morze poza sezonem — trafiłeś na słońce?”'
  },
  {
    id: 'exp_2_3',
    level: 2,
    title: 'Świadoma pauza 1,5 s zamiast „yyy”',
    instruction: 'Kiedy ktoś zada Ci pytanie, policz w myślach spokojnie „raz”, zanim zaczniesz odpowiadać.',
    example: '„Dobre pytanie... [1,5 s ciszy] ...myślę, że najlepiej sprawdzi się pierwsza opcja↘.”'
  },
  {
    id: 'exp_2_4',
    level: 2,
    title: 'Dokończ zdanie mimo zacięcia (bez ucieczki wzrokiem)',
    instruction: 'Jeśli pojawi się mikro-blok — nie ucinaj myśli. Zrób spokojny wydech, utrzymaj wzrok i dokończ.',
    example: 'Pull-out: odpuszczam nacisk na 0,5 s i kończę słowo spokojniej.'
  },
  {
    id: 'exp_3_1',
    level: 3,
    title: 'Odpowiedź PREP w pracy lub na uczelni',
    instruction: 'Odpowiedz na czyjeś pytanie w 4 krótkich krokach (Teza → Powód → Przykład → Puenta) i oddaj głos.',
    example: '„Moim zdaniem warto (P), bo... (R). Ostatnio... (E). Więc jestem za↘ (P).”'
  },
  {
    id: 'exp_3_2',
    level: 3,
    title: 'Zajawka 1 momentu z Banku Historii',
    instruction: 'Na pytanie „co u Ciebie?” zamiast „po staremu”, rzuć 2-zdaniową zajawkę zabawnej lub ciekawej rzeczy z ostatnich dni.',
    example: '„Spokojnie, ale wczoraj miałem śmieszną akcję w sklepie...”'
  },
  {
    id: 'exp_3_3',
    level: 3,
    title: 'Przedstawienie się nowej osobie z haczykiem',
    instruction: 'Podejdź do kogoś nowego, powiedz imię na miękkim starcie i dorzuć 1 lekkie pytanie.',
    example: '„Cześć, chyba się jeszcze nie znamy — jestem [Imię]. Skąd znasz ekipę?”'
  },
  {
    id: 'exp_3_4',
    level: 3,
    title: 'Szczery, konkretny komplement z kropką',
    instruction: 'Powiedz komuś jedną konkretną dobrą rzecz o tym, co zrobił — spokojnie, z uśmiechem i bez przepraszania.',
    example: '„Swoją drogą, super klarownie dzisiaj to przedstawiłeś↘.”'
  },
  {
    id: 'exp_4_1',
    level: 4,
    title: '45-sekundowa historia (Haczyk → Kontrast → Zwrot → Puenta)',
    instruction: 'Opowiedz jedną historię ze swojego Banku Historii w gronie znajomych lub współpracowników — z pauzą przed puentą.',
    example: 'Wejdź prosto w scenę, bez poprawiania dat, wyląduj czystą puentą.'
  },
  {
    id: 'exp_4_2',
    level: 4,
    title: 'Pierwszy głos w grupie (w pierwszych 5 minutach)',
    instruction: 'Na spotkaniu grupowym wrzuć krótkie pytanie lub komentarz w pierwszych 5 minutach, zanim urośnie bariera ciszy.',
    example: 'Mów do 1 przyjaznej osoby naraz przez 3 sekundy, potem przenieś wzrok.'
  },
  {
    id: 'exp_4_3',
    level: 4,
    title: 'Odbicie docinki z humorem i luzem',
    instruction: 'Gdy ktoś lekko zażartuje w Twoim kierunku — zamiast się tłumaczyć, uśmiechnij się i podbij żart o 20%.',
    example: '„Raz w kwartale muszę podbić statystyki, żebyście nie przywykli↘.”'
  },
  {
    id: 'exp_4_4',
    level: 4,
    title: 'Własna inicjatywa spotkania / kawy',
    instruction: 'Zaproponuj konkretnej osobie z pracy lub studiów krótką kawę, lunch albo wspólne wyjście.',
    example: '„Hej, idę za 10 minut po kawę — dołączysz na chwilę?”'
  }
];

export const IMPROMPTU_PROMPTS = [
  {
    id: 'imp_1',
    category: 'Przedstawienie',
    durationSec: 30,
    title: 'Pierwsze zajęcia / nowa grupa',
    prompt: 'Przedstaw się z imienia i nazwiska (miękki start + pauza), powiedz w 1 zdaniu czym się zajmujesz i rzuć 1 ludzki haczyk.',
    cue: 'Pamiętaj: luźna żuchwa → wydech → imię i nazwisko → pauza 1 s.'
  },
  {
    id: 'imp_2',
    category: 'PREP',
    durationSec: 45,
    title: 'Praca z domu czy z biura?',
    prompt: 'Odpowiedz w schemacie PREP: 1 zdanie Tezy → 1 Powód → 1 krótki Przykład z życia → 1 zdanie Puenty z kropką w dół.',
    cue: 'Krótkie zdania. Zero „yyy” — w razie zastanowienia zrób 1 s ciszy.'
  },
  {
    id: 'imp_3',
    category: 'Story',
    durationSec: 45,
    title: 'Najlepsza lub najzabawniejsza rzecz z tego tygodnia',
    prompt: 'Opowiedz 1 małą sytuację z ostatnich 7 dni (Haczyk/Scena → Kontrast → Zwrot z pauzą → Puenta). Nie zaczynaj od daty!',
    cue: 'Wejdź od razu w scenę: „Wyobraź sobie taką sytuację...”'
  },
  {
    id: 'imp_4',
    category: 'Small talk',
    durationSec: 35,
    title: 'Poniedziałek rano przy ekspresie',
    prompt: 'Zacznij rozmowę z kolegą w pracy: powiedz ciepłe otwarcie, potem odpowiedz krótko jak minął Twój weekend z 1 konkretnym detalem.',
    cue: 'Uśmiech w głosie + otwarte samogłoski (a, o, e).'
  },
  {
    id: 'imp_5',
    category: 'PREP',
    durationSec: 45,
    title: 'Poleć 1 film, serial, książkę lub miejsce',
    prompt: 'Użyj PREP: co polecasz, dlaczego to działa, 1 konkretna scena lub detal (bez spoilerów) i krótkie podsumowanie.',
    cue: 'Podkreśl 1 słowo w każdym zdaniu i opuść głos na kropce ↘.'
  },
  {
    id: 'imp_6',
    category: 'Story',
    durationSec: 45,
    title: 'Drobna wpadka, z której dziś się śmiejesz',
    prompt: 'Opowiedz krótką historię o zwykłej codziennej pomyłce (np. w sklepie, kuchni, komunikacji). Użyj 1 krótkiego cytatu!',
    cue: 'Zwolnij tuż przed puentą i daj jej wybrzmieć w 1 s ciszy.'
  },
  {
    id: 'imp_7',
    category: 'Przedstawienie',
    durationSec: 35,
    title: 'Rezerwacja / telefon / podanie nazwiska',
    prompt: 'Przećwicz 3 krótkie sytuacje z Twoim nazwiskiem: rezerwacja stolika, odbiór paczki i przywitanie z nowym znajomym.',
    cue: 'Delikatny kontakt na pierwszej literze (30% siły) na bieżącym wydechu.'
  },
  {
    id: 'imp_8',
    category: 'Praca / Studia',
    durationSec: 40,
    title: 'Status projektu (Co → I co z tego → Co dalej)',
    prompt: 'Powiedz w 3 klarownych krokach nad czym ostatnio pracowałeś lub czego się uczyłeś, jaki jest efekt i jaki jest następny krok.',
    cue: '3 zdania + 2 wyraźne pauzy między nimi = brzmienie pełne kontroli.'
  },
  {
    id: 'imp_9',
    category: 'Small talk',
    durationSec: 40,
    title: 'Wyłapywanie nitek (Odbij + Dorzuć)',
    prompt: 'Wyobraź sobie, że ktoś mówi: „Wróciłem wczoraj z wypadu w góry, nogi mi odpadają”. Zareaguj ciepło, dodaj 1 zdanie o sobie i zadaj 2 fajne pytania.',
    cue: 'Spokojne tempo — wyobraź sobie kontakt wzrokowy z tą osobą.'
  },
  {
    id: 'imp_10',
    category: 'Charyzma',
    durationSec: 40,
    title: 'Reakcja na żartobliwą docinkę + wejście w grupę',
    prompt: 'Odbij z uśmiechem żart „Znowu z tą kawą?” (zgódź się i przerysuj), a potem zabierz głos w grupie jednym konkretnym zdaniem.',
    cue: 'Wstań prosto, opuść barki — zero pośpiechu i zero tłumaczenia się.'
  }
];

export const DEFAULT_INTROS = [
  {
    id: 'intro_group',
    label: 'Uczelnia / Nowa grupa',
    text: 'Cześć wszystkim, | nazywam się [Imię] | [Nazwisko]. | Na co dzień zajmuję się [Twój temat], | a po godzinach [1 konkretny haczyk]. | Fajnie Was poznać↘.'
  },
  {
    id: 'intro_work',
    label: 'Praca / Nowa osoba 1-on-1',
    text: 'Hej, | chyba się jeszcze nie znamy — jestem [Imię]. | Działam przy [czym się zajmujesz]. | A Ty w którym zespole jesteś?'
  },
  {
    id: 'intro_casual',
    label: 'Luźne spotkanie / Znajomi',
    text: 'Cześć, | jestem [Imię]. | Znam [imię gospodarza] z [skąd]. | A jak Tobie mija ten tydzień?'
  }
];

export const CURATED_SOURCES = [
  {
    category: 'Logopedia, jąkanie i głos',
    title: 'Fundacja FIKS — Słownik pojęć (jąkanie, Easy Onset, Van Riper)',
    url: 'https://fiks.org.pl/slownik-pojec',
    note: 'Rzetelna polska baza wiedzy o nowoczesnej terapii jąkania i modyfikacji bloków.'
  },
  {
    category: 'Logopedia, jąkanie i głos',
    title: 'Stuttering Therapy Online — Easy Onset & Speech Blocks',
    url: 'https://www.stutteringtherapyonline.com/easy-onsets.html',
    note: 'Przystępne wyjaśnienie techniki miękkiego startu i wychodzenia z bloków u dorosłych.'
  },
  {
    category: 'Logopedia, jąkanie i głos',
    title: 'TMRG — Przewodnik po ćwiczeniach SOVT (rozluźnianie głosu i krtani)',
    url: 'https://tmrgsolutions.com/blogs/articles/sovt-exercises',
    note: 'Sprawdzony 5-minutowy protokół mruczenia, lip trills i rozluźniania aparatu mowy.'
  },
  {
    category: 'Struktura, retoryka i storytelling',
    title: 'Matt Abrahams (Stanford) — Think Fast, Talk Smart',
    url: 'https://www.fastersmarter.io/300-matts-answers-for-better-speaking-and-leadership/',
    note: 'Najlepsze na świecie źródło frameworków mówienia bez przygotowania (PREP, What–So What–Now What).'
  },
  {
    category: 'Struktura, retoryka i storytelling',
    title: 'Matthew Dicks — Storyworthy & Homework for Life',
    url: 'https://podcasts.apple.com/us/podcast/168-how-story-can-change-everything-in-your-career/id1494989268?i=1000676659425&uo=4',
    note: 'Jak wyłapywać historie ze zwykłego dnia i zamieniać codzienność w świetne opowieści.'
  },
  {
    category: 'Small talk i charyzma',
    title: 'Tomasz Kammel — Sztuka komunikacji i wystąpień',
    url: 'https://tomaszkammel.pl/sztuka-komunikacji/',
    note: 'Polskie spojrzenie na pracę głosem, pauzy, opanowanie tremy i swobodną rozmowę.'
  },
  {
    category: 'Small talk i charyzma',
    title: 'Vanessa Van Edwards (Science of People) — Small Talk & Charyzma',
    url: 'https://www.scienceofpeople.com/small-talk/',
    note: 'Oparte na badaniach wzorce small talku, wyłapywania nitek i równowagi Ciepło + Kompetencja.'
  }
];

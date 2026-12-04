// Moduły 1–6: Etap 1 (Ciało, Żuchwa i Spokój) + Etap 2 (Głos i Koniec Mgły Myśli)

export const MODULES_PART_1 = [
  {
    id: 1,
    code: 'M01',
    phaseId: 1,
    title: 'Reset żuchwy, bruksizm i otwarte usta',
    subtitle: 'Zdejmij fizyczne napięcie z mięśni żwaczy, żeby głos wychodził swobodnie, a nie przez zaciśnięte zęby.',
    tag: 'Mechanika i luz',
    cheatSheet: {
      coreIdea:
        'Gdy zmagasz się z bruksizmem, mięśnie żwacze są stale napięte i same domykają usta. Mała szczelina między zębami dusi brzmienie, spina język i krtań oraz zwiększa ryzyko zacięcia. Zamiast „mówić głośniej”, najpierw opuść żuchwę — głos sam nabierze przestrzeni i spokoju.',
      formulas: [
        {
          label: 'Pozycja spoczynkowa 3×0',
          pattern: 'Zęby nie dotykają się | Wargi lekko razem | Język miękko za górnymi zębami',
          example: 'Sprawdź to 3 razy dziennie w pracy: jeśli zęby są zaciśnięte, wypuść powietrze i opuść brodę o 3 mm.'
        },
        {
          label: 'Opad żuchwy na samogłoskach',
          pattern: 'A – O – E otwierają pionowo (nie szeroko w uśmiech)',
          example: 'Powiedz „Cześć, ma-my chwi-lę?”, pozwalając brodzie lekko opaść w dół na „a” i „e”.'
        },
        {
          label: 'Automasaż 30 sekund',
          pattern: 'Opuszki palców na żwaczach (poniżej kości policzkowych) → 10 wolnych kółek na wydechu',
          example: 'Zrób to rano po przebudzeniu i w łazience przed ważną rozmową.'
        }
      ],
      traps: [
        {
          wrong: 'Zmuszanie się do szerokiego otwierania ust na sztywnej szczęce.',
          right: 'Najpierw 20 s rozluźnienia żwaczy i lekkiego „opadu” brody grawitacją.',
          why: 'Otwieranie spiętej szczęki na siłę tylko dokłada napięcia. Żuchwa ma opadać ciężarem w dół, nie ciągnąć w bok.'
        },
        {
          wrong: 'Mówienie szybciej, żeby ukryć, że mówisz niewyraźnie.',
          right: 'Zwolnienie o 15% i domknięcie samogłosek (a, o, e, u).',
          why: 'Pośpiech zamyka usta jeszcze bardziej. Wolniejsze samogłoski automatycznie dodają dykcji i powagi.'
        },
        {
          wrong: 'Przypominanie sobie o szczęce dopiero w połowie stresującej rozmowy.',
          right: 'Krótki nawyk „zęby luźno” przy każdym odblokowaniu telefonu.',
          why: 'Mięśnie uczą się przez powtórzenia bez stresu, żeby w stresie zadziałał automat.'
        }
      ],
      quickScripts: [
        {
          cue: 'W sklepie / kawiarni (trening opadu żuchwy)',
          line: 'Dzień do-bry, | po-pro-szę czar-ną ka-wę na wy-nos.',
          note: 'Opuść lekko żuchwę na „do-bry” i „ka-wę”, bez podnoszenia głosu.'
        },
        {
          cue: 'Krótkie przywitanie w pracy',
          line: 'Hej, | jak tam po-czą-tek ty-go-dnia?',
          note: 'Zrób mikro-pauzę po „Hej” i wypuść powietrze przed pytaniem.'
        }
      ]
    },
    mix: [
      {
        id: 'm1_chat_1',
        type: 'chat',
        sender: 'Kolega przy ekspresie do kawy',
        bubble: 'Hej, zamawiamy coś dzisiaj na obiad, czy masz swoje?',
        prompt: 'Czujesz, że szczęka jest zaciśnięta po poranku. Jaki pierwszy ruch przed odpowiedzią zadziała najlepiej?',
        options: [
          'Biorę szybki wdech i od razu rzucam krótkie „mam swoje”, żeby mieć to z głowy.',
          'Wypuszczam lekko powietrze, opuszczam żuchwę na 1 sekundę i odpowiadam spokojnie: „Dzisiaj mam swoje, ale jutro chętnie dołączę”.',
          'Mówię głośniej niż zwykle, żeby brzmieć pewnie mimo spiętej szczęki.'
        ],
        answer: 1,
        schema: 'Wydech + opad żuchwy → wolna odpowiedź + mały haczyk',
        explanation: 'Mikro-wydech zdejmuje napięcie z krtani i żwaczy, a spokojna, lekko rozwinięta odpowiedź otwiera naturalny kontakt bez pośpiechu.'
      },
      {
        id: 'm1_chat_2',
        type: 'chat',
        sender: 'Barista w kawiarni',
        bubble: 'Co dla Pana podać?',
        prompt: 'Chcesz przećwiczyć otwieranie ust bez wrażenia sztuczności. Która strategia jest najskuteczniejsza?',
        options: [
          'Przesadnie otwieram usta na każdej literze i mówię bardzo głośno.',
          'Skupiam się tylko na tym, żeby miękko otworzyć 2–3 główne samogłoski (np. „do-bry”, „ka-wę”) i mówię o 15% wolniej.',
          'Mówię jak najciszej, żeby nikt nie usłyszał ewentualnego zacięcia.'
        ],
        answer: 1,
        schema: 'Miękkie samogłoski + tempo −15%',
        explanation: 'Nie musisz wyglądać jak na próbie w teatrze. Wystarczy minimalnie głębszy opad żuchwy na głównych samogłoskach, by głos zabrzmiał czysto i naturalnie.'
      },
      {
        id: 'm1_build_1',
        type: 'builder',
        prompt: 'Ułóż 4-krokowy mikro-reset żuchwy przed wejściem na rozmowę (od początku do końca):',
        blocks: [
          'Rozdziel zęby — niech górne i dolne nie stykają się',
          'Zrób 10 sekund miękkich kółek opuszkami na mięśniach żwaczy',
          'Zrób cichy, długi wydech i opuść barki w dół',
          'Wypowiedz pierwsze zdanie z lekkim opadem brody na samogłoskach'
        ],
        hint: 'Zacznij od rozdzielenia zębów, potem rozmasuj mięsień, zejdź z oddechem i dopiero zacznij mówić.',
        why: 'Najpierw zdejmujesz fizyczny zacisk (bruksizm), potem obniżasz napięcie w klatce piersiowej, a dopiero na końcu uruchamiasz głos.'
      },
      {
        id: 'm1_build_2',
        type: 'builder',
        prompt: 'Ułóż swobodne zamówienie z naturalną pauzą zamiast nerwowego potoku słów:',
        blocks: [
          'Dzień dobry, (krótki kontakt wzrokowy)',
          '(pauza na lekki wdech i luźną szczękę)',
          'poproszę średnie americano na wynos.',
          'Dzięki, miłego dnia!'
        ],
        hint: 'Przywitanie + mikro-pauza rozdzielają start od właściwej prośby.',
        why: 'Podzielenie krótkiej kwestii na 2 spokojne frazy zapobiega połykaniu końcówek i daje czas na otwarcie ust.'
      },
      {
        id: 'm1_err_1',
        type: 'errorSpot',
        quote: '„Zawsze gdy się stresuję, zaciskam zęby jeszcze mocniej, żeby nikt nie widział, że się denerwuję, i mówię szybko na jednym wdechu.”',
        prompt: 'Co jest głównym błędem w tym podejściu i jak go zamienić?',
        options: [
          'Błąd: szybkie mówienie na zaciśniętej szczęce dusi głos i wywołuje bloki. Zamiana: rozdziel zęby, zrób pauzę po pierwszym słowie i zwolnij.',
          'Błąd: mówienie za wolno. Zamiana: lepiej mówić jeszcze szybciej, zanim pojawi się blok.',
          'Błąd: branie wdechu przed mówieniem. Zamiana: mów bez zatrzymywania się na oddech.'
        ],
        answer: 0,
        schema: 'Zaciśnięta szczęka = wąskie gardło dla głosu',
        explanation: 'Mięśnie żuchwy są anatomicznie połączone z napięciem dna jamy ustnej i krtani. Zwolnienie i rozdzielenie zębów natychmiast daje głosowi swobodę.'
      },
      {
        id: 'm1_scen_1',
        type: 'scenario',
        prompt: 'Budzisz się rano z obolałą, spiętą szczęką po nocnym zaciskaniu (bruksizm), a za godzinę masz spotkanie. Co przyniesie najlepszy efekt w 2 minuty?',
        options: [
          'Ćwiczenie szybkich łamańców językowych, żeby „rozruszać” język na siłę.',
          'Ciepły masaż żwaczy + 3 spokojne ziewnięcia z luźną szyją + ciche mruczenie „mmm” na wydechu.',
          'Milczenie aż do samego spotkania, żeby nie męczyć głosu.'
        ],
        answer: 1,
        schema: 'Ciepło/masaż → ziewnięcie → ciche mruczenie (SOVT)',
        explanation: 'Łamańce na spiętej szczęce tylko pogłębiają blokadę. Ziewnięcie i ciche mruczenie bezpiecznie rozluźniają mięśnie i budzą rezonans bez wysiłku.'
      }
    ],
    voiceDrill: {
      title: 'Trening opadu żuchwy na samogłoskach',
      durationSec: 45,
      focus: 'Rozluźnione żwacze + pionowe otwarcie ust na „a, o, e”',
      prompt: 'Przeczytaj na głos poniższe krótkie zdania o 20% wolniej niż zwykle. Przyłóż palce lekko pod uszy — poczuj, że żuchwa opada miękko w dół bez zgrzytania i pośpiechu.',
      script: 'Dzień do-bry, | jak mi-ja dzi-siej-szy dzień? | Ma-my chwi-lę, | że-by spo-koj-nie po-ga-dać? | Wczo-raj wie-czo-rem | po-sze-dłem na dłu-gi spa-cer | i od ra-zu le-piej się po-czu-łem.',
      pacingTip: 'Zrób wyraźną 1-sekundową przerwę w każdym miejscu ze znacznikiem „pauza”. To nie ma brzmieć szybko, tylko stabilnie i wyraźnie.',
      checklist: [
        'Przed startem rozdzieliłem zęby i rozluźniłem barki',
        'Na samogłoskach (a, o, e) czułem wyraźny, luźny opad brody w dół',
        'Zrobiłem spokojne pauzy w miejscach ze znakiem „|”',
        'Na odsłuchu głos brzmi czyściej i mniej „przez zęby”'
      ]
    },
    fieldMission: {
      title: 'Zamówienie lub krótkie przywitanie z luźną szczęką',
      level: 1,
      instruction: 'W sklepie, kawiarni albo przy pierwszym przywitaniu w pracy/na uczelni: zanim otworzysz usta, rozdziel zęby, wypuść powietrze i wypowiedz 1 krótkie zdanie o 15% wolniej z otwartymi samogłoskami.',
      preTip: 'Nie oceniaj całej rozmowy — liczy się wyłącznie ten jeden fizyczny ruch: luźna szczęka na pierwszym zdaniu.',
      example: '„Dzień dobry, | poproszę tę bułkę z ziarnami i małą wodę.”',
      suggestedTags: ['luz_szczeki', 'spokojne_tempo', 'kontakt_wzrokowy']
    },
    externalResource: {
      title: 'SOVT & Jaw Release — przewodnik ćwiczeń rozluźniających głos',
      url: 'https://tmrgsolutions.com/blogs/articles/sovt-exercises',
      note: 'Prosta, sprawdzona 5-minutowa sekwencja oddechu i rozluźniania krtani/żuchwy stosowana przez terapeutów głosu.'
    }
  },
  {
    id: 2,
    code: 'M02',
    phaseId: 1,
    title: 'Miękki start fonacji i słowo-pułapka (np. nazwisko)',
    subtitle: 'Opanuj technikę Easy Onset i delikatny kontakt artykulacyjny, żeby nie blokować się na pierwszej literze.',
    tag: 'Logopedia dorosłych',
    cheatSheet: {
      coreIdea:
        'Blok na nazwisku lub pierwszym słowie powstaje wtedy, gdy próbujesz naraz: wstrzymać oddech, zacisnąć struny głosowe albo wargi/język i „wypchnąć” dźwięk pod ciśnieniem. Technika Easy Onset (miękki start) rozdziela te ruchy: najpierw rusza lekki wydech, a głos włącza się na nim płynnie jak ruszający samochód na jedynce.',
      formulas: [
        {
          label: 'Miękki start (Easy Onset) dla samogłosek',
          pattern: 'Cichy wydech „hhh...” → płynne dołączenie głosu (bez twardego „uderzenia”)',
          example: 'Zamiast twardego „!Adam!” spróbuj bardzo delikatnego „(wydech) Aaa-dam” — miękko i z luzem.'
        },
        {
          label: 'Delikatny kontakt (Light Contact) dla spółgłosek P/B/T/D/K/G',
          pattern: 'Wargi lub język dotykają się na 30% siły zamiast 100% zacisku',
          example: 'Gdy nazwisko zaczyna się od K, P lub T: dotknij językiem/wargami lekko jak piórkiem i od razu przejdź do następnej samogłoski.'
        },
        {
          label: 'Rozbieg przed nazwiskiem',
          pattern: 'Krótka, naturalna fraza + pauza + imię i nazwisko na jednym lekkim wydechu',
          example: '„Cześć, | nazywam się [Imię] | [Nazwisko].” — pauza zdejmuje ciśnienie z punktu startu.'
        }
      ],
      traps: [
        {
          wrong: 'Wstrzymywanie oddechu na 3 sekundy przed powiedzeniem nazwiska.',
          right: 'Krótki, naturalny wdech i natychmiastowy, miękki start wydechu.',
          why: 'Zatrzymany wdech zamyka głośnię na zamek — stąd uczucie „ściany” i niemożność wydobycia pierwszej litery.'
        },
        {
          wrong: 'Dociskanie warg lub języka z całej siły przy spółgłoskach (P, B, K, T).',
          right: 'Zmniejszenie siły styku do lekkiego muśnięcia i przeciągnięcie kolejnej samogłoski.',
          why: 'Blok mechaniczny to nadmierne ciśnienie. Mniejszy nacisk = mniejsze tarcie i brak „zatrzaśnięcia”.'
        },
        {
          wrong: 'Unikanie własnego nazwiska lub dodawanie nerwowych „yyy, no więc jestem...”.',
          right: 'Spokojna cisza 1 s → miękki start na wydechu.',
          why: 'Unikanie uczy mózg, że nazwisko to zagrożenie. Spokojne powtórzenia z miękkim startem przeprogramowują ten odruch.'
        }
      ],
      quickScripts: [
        {
          cue: 'Przedstawienie się 1-on-1',
          line: 'Cześć, | jestem [Twoje imię]. | Miło poznać.',
          note: 'Wypuść lekko powietrze przed imieniem, dotknij pierwszej głoski na 30% siły.'
        },
        {
          cue: 'Przedstawienie w grupie / na zajęciach',
          line: 'Cześć wszystkim, | nazywam się [Imię] [Nazwisko]. | Na co dzień zajmuję się...',
          note: 'Zamiast pędzić, po nazwisku zrób 1 s pauzy — daje to poczucie kontroli.'
        }
      ]
    },
    mix: [
      {
        id: 'm2_chat_1',
        type: 'chat',
        sender: 'Prowadzący na pierwszych zajęciach',
        bubble: 'To idziemy po kolei — przedstawcie się proszę z imienia i nazwiska.',
        prompt: 'Zbliża się Twoja kolej i czujesz, że zaraz zablokujesz się na pierwszej literze nazwiska. Co robisz na 3 sekundy przed zabraniem głosu?',
        options: [
          'Biorę bardzo głęboki wdech i trzymam go w płucach aż przyjdzie moja kolej.',
          'Robię cichy wydech, rozluźniam barki i żuchwę, a zaczynając wypuszczam odrobinę powietrza na miękkim starcie.',
          'Powtarzam w myślach „tylko się nie zatnij, tylko się nie zatnij”.'
        ],
        answer: 1,
        schema: 'Wydech + rozluźnienie → miękki start (Easy Onset)',
        explanation: 'Wstrzymywanie powietrza zamyka głośnię, a nakaz „nie zatnij się” podnosi napięcie. Wydech i miękki start fizycznie otwierają tor głosu.'
      },
      {
        id: 'm2_chat_2',
        type: 'chat',
        sender: 'Recepcja / Urząd / Nowa osoba',
        bubble: 'Na jakie nazwisko jest rezerwacja?',
        prompt: 'Twoje nazwisko zaczyna się od twardej spółgłoski (np. K, P, T, B). Jak użyć techniki „delikatnego kontaktu”?',
        options: [
          'Mocno dociskam język/wargi, żeby litera wyszła głośno i wyraźnie.',
          'Dotykam artykulatorami lekko (ok. 30% siły) na bieżącym wydechu i płynnie przechodzę na pierwszą samogłoskę.',
          'Przeliterowuję nazwisko zamiast je wypowiadać.'
        ],
        answer: 1,
        schema: 'Light Articulatory Contact = 30% nacisku → płynna samogłoska',
        explanation: 'Delikatny kontakt uniemożliwia „zatrzaśnięcie” warg lub języka w bloku, a przejście w samogłoskę natychmiast daje płynny dźwięk.'
      },
      {
        id: 'm2_build_1',
        type: 'builder',
        prompt: 'Ułóż 4 fazy techniki Easy Onset (miękkiego startu) we właściwej kolejności:',
        blocks: [
          'Weź spokojny, średni wdech (bez przepełniania klatki)',
          'Zacznij cichy, łagodny wydech (uczucie lekkiego westchnienia)',
          'Płynnie włącz głos na wydechu, bez „uderzenia” w gardle',
          'Przeciągnij delikatnie pierwszą samogłoskę i dokończ słowo'
        ],
        hint: 'Oddech zawsze rusza ułamek sekundy przed dźwiękiem.',
        why: 'Płynący strumień powietrza uniemożliwia nagłe zaciśnięcie fałdów głosowych — to sedno Easy Onset.'
      },
      {
        id: 'm2_build_2',
        type: 'builder',
        prompt: 'Ułóż spokojną sekwencję przedstawienia się z kontrolą tempa:',
        blocks: [
          'Cześć, (spokojny kontakt wzrokowy)',
          '(mikro-wydech i luźna szczęka)',
          'nazywam się [Imię Nazwisko].',
          '(1 sekunda pauzy) Fajnie Was poznać.'
        ],
        hint: 'Najpierw proste otwarcie, potem krótki reset oddechu, potem imię i nazwisko, a na końcu pauza.',
        why: 'Oddzielenie powitania od nazwiska daje Ci sekundę na miękki start, a pauza po nazwisku zdejmuje wrażenie pośpiechu.'
      },
      {
        id: 'm2_err_1',
        type: 'errorSpot',
        quote: '„Gdy czuję blok na nazwisku, napinam brzuch i gardło, żeby jak najszybciej wypchnąć zablokowaną literę.”',
        prompt: 'Dlaczego to pogarsza blok i jak to zmienić?',
        options: [
          'Parcie siłowe jeszcze mocniej zamyka krtań. Zamiast przeć: zatrzymaj nacisk na ułamek sekundy, wypuść trochę powietrza i rusz miękko.',
          'Trzeba napinać gardło jeszcze mocniej, żeby dźwięk szybciej wyszedł.',
          'Lepiej zawsze zmieniać słowo na synonim.'
        ],
        answer: 0,
        schema: 'Siła zamyka blok • Powietrze i luz go otwierają',
        explanation: 'W terapii jąkania dorosłych podstawowa zasada brzmi: napięcie karmi blok. Zmniejszenie nacisku pozwala dźwiękowi przejść.'
      },
      {
        id: 'm2_scen_1',
        type: 'scenario',
        prompt: 'Chcesz oswoić mówienie własnego nazwiska, żeby w nowej grupie nie wywoływało paniki. Który trening w domu jest najskuteczniejszy?',
        options: [
          'Powtarzanie nazwiska 10 razy w głowie bez użycia głosu.',
          'Wypowiedzenie nazwiska na głos 5 razy dziennie w 3 krótkich wariantach (samo, w zdaniu, po pauzie) z miękkim startem i nagraniem do odsłuchu.',
          'Unikanie ćwiczenia nazwiska, żeby o nim nie myśleć.'
        ],
        answer: 1,
        schema: 'Trening motoryczny w realnym kontekście = nowy nawyk',
        explanation: 'Mięśnie mowy uczą się ruchu, nie myślenia o ruchu. Krótki, spokojny trening nazwiska na głos buduje bezpieczną pamięć mięśniową.'
      }
    ],
    voiceDrill: {
      title: 'Trening własnego imienia i nazwiska (Easy Onset)',
      durationSec: 45,
      focus: 'Wydech przed słowem + 30% siły na pierwszej literze',
      prompt: 'Wypowiedz na głos 3 krótkie przedstawienia (użyj swojego prawdziwego imienia i nazwiska). Przed każdym nazwiskiem wypuść odrobinę powietrza i zacznij miękko, bez uderzenia.',
      script: '1) Cześć, | jestem [Twoje Imię].\n2) Dzień dobry, | nazywam się [Imię] | [Nazwisko].\n3) Cześć wszystkim, | jestem [Imię] [Nazwisko], | na co dzień [czym się zajmujesz] | i fajnie tu być.',
      pacingTip: 'Jeśli poczujesz napięcie przed pierwszą literą — NIE pchaj. Zrób cichy mikro-wydech i dopiero włącz głos.',
      checklist: [
        'Przed nazwiskiem poczułem delikatny ruch powietrza (bez wstrzymania oddechu)',
        'Pierwszą spółgłoskę/samogłoskę zacząłem miękko, bez „twardego uderzenia”',
        'Zrobiłem krótką pauzę po powiedzeniu imienia i nazwiska',
        'Brzmiało spokojniej niż moje zwykłe, stresowe przedstawianie się'
      ]
    },
    fieldMission: {
      title: 'Jedno miękkie otwarcie na wydechu',
      level: 1,
      instruction: 'Podczas rozmowy telefonicznej, odbioru paczki albo witania się z kimś — użyj świadomie „miękkiego startu” na pierwszym słowie („Dzień dobry”, „Cześć” albo swoje nazwisko).',
      preTip: 'Wydech zaczyna się ułamek sekundy przed dźwiękiem. Nawet jeśli wyjdzie lekko inaczej niż idealnie — zaliczasz próbę.',
      example: '„(lekki wydech) Dzień dobry, | odbiór na nazwisko [Nazwisko].”',
      suggestedTags: ['miekki_start', 'spokojne_tempo', 'brak_paniki']
    },
    externalResource: {
      title: 'Easy Onset Technique — Stuttering Therapy Online (opis krok po kroku)',
      url: 'https://www.stutteringtherapyonline.com/easy-onsets.html',
      note: 'Rzetelny opis logopedycznej techniki miękkiego startu fonacji stosowanej u dorosłych.'
    }
  },
  {
    id: 3,
    code: 'M03',
    phaseId: 1,
    title: 'Pauza i wyjście z bloku — koniec z walką i wstydem',
    subtitle: 'Zamiast panikować przy zacięciu, użyj techniki pull-out (Van Riper) i zamień stres w opanowanie.',
    tag: 'Modyfikacja jąkania',
    cheatSheet: {
      coreIdea:
        'Badania i nowoczesna balbutologopedia pokazują jedno: słuchaczom niemal nigdy nie przeszkadza samo drobne zacięcie — czują dyskomfort dopiero wtedy, gdy widzą, że Ty walczysz, uciekasz wzrokiem i wpadasz w panikę. Gdy przy zacięciu robisz spokojną pauzę, rozluźniasz mięsień (pull-out) i utrzymujesz wzrok, wyglądasz jak człowiek z pełnym opanowaniem.',
      formulas: [
        {
          label: 'Pull-Out (wyjście w trakcie bloku)',
          pattern: 'Czujesz blok → NIE pchasz → zatrzymujesz nacisk na 0,5 s → luzujesz → płynnie kończysz słowo',
          example: 'Zamiast „K-k-k-k-kawa!” na bezdechu: czujesz napięcie na „K”, odpuszczasz nacisk języka i miękko wypowiadasz „kaaa-wa”.'
        },
        {
          label: 'Zasada kontaktu wzrokowego w zacięciu',
          pattern: 'Zacięcie + utrzymanie spokojnego wzroku = sygnał „mam pełną kontrolę”',
          example: 'Gdy nie odwracasz nerwowo oczu w podłogę, rozmówca odbiera mikro-przerwę jako namysł, nie problem.'
        },
        {
          label: 'Rozbrajanie starego wstydu (Reframing)',
          pattern: 'Myśl ze szkoły: „Męczą się słuchając mnie” → Fakt: „Ludzie lubią spokój, nie idealnego robota”',
          example: 'Jeśli zdarzy się większe zacięcie, jedno luźne „o, język mi się zaplątał” z uśmiechem całkowicie rozładowuje napięcie.'
        }
      ],
      traps: [
        {
          wrong: 'Uciekanie z rozmowy albo urywanie zdania w pół po drobnym zacięciu.',
          right: 'Dokończenie myśli spokojnie, nawet jeśli zajęło to 2 sekundy dłużej.',
          why: 'Każde urwanie wzmacnia lęk w mózgu. Każde spokojne dokończenie buduje twardy dowód, że dajesz radę.'
        },
        {
          wrong: 'Przepraszanie bez przerwy („przepraszam, że się zacinam”).',
          right: 'Zwykła kontynuacja rozmowy, jakby nic wielkiego się nie stało.',
          why: 'Nadmierne przepraszanie komunikuje słuchaczowi, że stało się coś złego. Twój spokój nadaje ton całej rozmowie.'
        },
        {
          wrong: 'Główny cel: „0% zacięć za wszelką cenę”.',
          right: 'Główny cel: „Mówię, co chcę powiedzieć, z luzem i spokojnym tempem”.',
          why: 'Paradoks kontroli: im bardziej obsesyjnie gonisz za 100% płynnością, tym bardziej spinasz ciało. Luz przynosi płynność jako efekt uboczny.'
        }
      ],
      quickScripts: [
        {
          cue: 'Gdy lekko się zatniesz w luźnej rozmowie',
          line: 'Zaraz, | [pull-out: luźny wydech] | ...dokładnie o to chodziło, że w piątek zmienili plan.',
          note: 'Utrzymaj kontakt wzrokowy i nie przyspieszaj kolejnego zdania.'
        },
        {
          cue: 'Gdy chcesz rozbroić większe potknięcie z dystansem',
          line: 'Haha, | mózg wyprzedził język — | chodziło mi o to, że...',
          note: 'Lekki uśmiech i autoironia natychmiast budują sympatię i wysoki status.'
        }
      ]
    },
    mix: [
      {
        id: 'm3_chat_1',
        type: 'chat',
        sender: 'Koleżanka z grupy na uczelni',
        bubble: 'I jak Ci poszła ta część zadania, którą robiłeś wczoraj?',
        prompt: 'W połowie zdania czujesz wyraźny blok na trudnym słowie. Jaka reakcja utrzyma najlepszy klimat rozmowy?',
        options: [
          'Spuszczam wzrok, czerwienię się i szybko ucinam: „A nieważne, jakoś poszło”.',
          'Zatrzymuję siłowe parcie na pół sekundy, biorę spokojny oddech z kontaktem wzrokowym i miękko kończę słowo (pull-out).',
          'Przyspieszam dwa razy, żeby jak najszybciej zagadać to zacięcie.'
        ],
        answer: 1,
        schema: 'Pull-out + wzrok = spokój ważniejszy niż perfekcja',
        explanation: 'Rozmówcy czytają Twoje emocje, nie idealną dykcję. Spokojne wyjście z bloku wysyła sygnał pewności siebie i pozwala naturalnie ciągnąć temat.'
      },
      {
        id: 'm3_chat_2',
        type: 'chat',
        sender: 'Znajomy ze studiów',
        bubble: 'Słuchaj, idziemy po zajęciach na coś szybkiego?',
        prompt: 'Głowa podpowiada starą myśl ze szkoły: „Jak pójdę, to będę mówił chaotycznie i się zacinam, pewnie się znudzą”. Jaką zdrowszą myśl wstawiasz w zamian?',
        options: [
          '„Muszę dzisiaj mówić absolutnie idealnie, ani jednego zacięcia.”',
          '„Nie muszę być idealny — mam swoje tempo, mogę robić pauzy i głównie ciekawie słuchać oraz pytać.”',
          '„Lepiej odpuszczę i pójdę, jak już kiedyś zupełnie przestanę się jąkać.”'
        ],
        answer: 1,
        schema: 'Cel = udział i luz, nie 100% perfekcja',
        explanation: 'Odkładanie relacji na „kiedy będę idealny” utrwala blokadę. Najlepsi rozmówcy to często ci, którzy są spokojni i ciekawi innych, nie najszybsi.'
      },
      {
        id: 'm3_build_1',
        type: 'builder',
        prompt: 'Ułóż 4 kroki techniki Pull-Out (wyjścia z bloku bez walki):',
        blocks: [
          'Zauważ, że właśnie napinasz wargi, język lub gardło',
          'Zatrzymaj siłowe parcie — nie dociskaj dalej',
          'Rozluźnij na ułamek sekundy miejsce napięcia i wypuść powietrze',
          'Spokojnie dokończ słowo i utrzymaj wolne tempo kolejnej frazy'
        ],
        hint: 'Zauważenie → zatrzymanie siły → rozluźnienie → dokończenie.',
        why: 'Technika Van Ripera uczy układ nerwowy, że nawet w środku bloku nadal masz ster w ręku.'
      },
      {
        id: 'm3_build_2',
        type: 'builder',
        prompt: 'Ułóż reakcję z luzem, gdy język wyraźnie się zaplącze przy znajomych:',
        blocks: [
          '(nie uciekasz wzrokiem, lekki uśmiech)',
          'O, język mi dzisiaj nie nadąża za głową —',
          '(pauza 1 s i spokojny wydech)',
          'chodziło mi o to, że w sobotę możemy wyskoczyć wcześniej.'
        ],
        hint: 'Spokojna mowa ciała → krótki dystans do siebie → pauza → dokończenie myśli.',
        why: 'Autoironia bez samokrytyki odbiera sytuacji cały ciężar i sprawia, że ludzie czują przy Tobie luz.'
      },
      {
        id: 'm3_err_1',
        type: 'errorSpot',
        quote: '„Jak tylko poczuję, że się zaciąłem, od razu mówię dużo szybciej, żeby rozmówca zapomniał o wpadce.”',
        prompt: 'Co jest pułapką w przyspieszaniu po zacięciu?',
        options: [
          'Przyspieszanie podnosi adrenalinę, skraca oddech i niemal gwarantuje kolejne zacięcie 3 sekundy później. Po potknięciu zawsze świadomie ZWALNIASZ.',
          'Przyspieszanie jest świetne, bo skraca całą wypowiedź.',
          'Po zacięciu najlepiej już nic więcej nie mówić w tej rozmowie.'
        ],
        answer: 0,
        schema: 'Po zacięciu: ZWOLNIJ, nie przyspieszaj',
        explanation: 'Zwolnienie po mikro-potknięciu resetuje tętno i daje Ci natychmiastowe poczucie panowania nad sytuacją.'
      },
      {
        id: 'm3_scen_1',
        type: 'scenario',
        prompt: 'Dlaczego w terapii jąkania (Van Riper) mówi się, że „utrzymanie kontaktu wzrokowego w trakcie zacięcia” jest tak ważne?',
        options: [
          'Bo zmusza rozmówcę do szybkiej odpowiedzi.',
          'Bo przerywa spiralę wstydu i pokazuje rozmówcy, że nie panikujesz — dzięki temu druga osoba też zachowuje spokój.',
          'Bo wzrok fizycznie otwiera struny głosowe.'
        ],
        answer: 1,
        schema: 'Twój spokój = spokój rozmówcy (zarażanie emocjonalne)',
        explanation: 'Ludzie dopasowują swoje emocje do Twoich. Jeśli Ty jesteś spokojny mimo zacięcia, rozmówca automatycznie odbiera to jako drobiazg.'
      }
    ],
    voiceDrill: {
      title: 'Symulacja kontrolowanego pull-outu i pauzy',
      durationSec: 45,
      focus: 'Świadome zatrzymanie napięcia → wydech → spokojne dokończenie',
      prompt: 'Przeczytaj tekst na głos. W 2 miejscach oznaczonych [PAUZA] zatrzymaj się celowo na pełną 1,5 sekundy, rozluźnij żuchwę i spokojnie rusz dalej bez przyspieszania.',
      script: 'Ostatnio zastanawiałem się nad tym, | [PAUZA] | co tak naprawdę sprawia, że z kimś dobrze się rozmawia. | I wyszło mi, że to wcale nie idealne zdania, | [PAUZA] | tylko to, czy druga osoba ma w sobie spokój i naprawdę słucha.',
      pacingTip: 'Po każdej pauzie pilnuj, żeby NIE przyspieszyć. Pierwsze 3 słowa po pauzie powiedz nawet ciut wolniej.',
      checklist: [
        'W miejscach [PAUZA] wytrzymałem pełną 1–1,5 sekundy ciszy bez „yyy”',
        'W trakcie pauzy rozluźniłem barki i szczękę',
        'Po pauzie ruszyłem spokojnym tempem, bez nadrabiania szybkością',
        'Na odsłuchu pauzy brzmią naturalnie i dodają wypowiedzi powagi'
      ]
    },
    fieldMission: {
      title: 'Dokończenie zdania z kontaktem wzrokowym',
      level: 2,
      instruction: 'W dzisiejszej rozmowie (w pracy, na uczelni lub ze znajomym), gdy poczujesz chęć przyspieszenia albo drobne zacięcie: NIE urywaj zdania i NIE spuszczaj wzroku. Zrób 1 s pauzy i spokojnie dokończ myśl.',
      preTip: 'Celem tej misji nie jest idealna płynność, tylko pokazanie swojemu mózgowi, że w zacięciu lub pauzie nic złego się nie dzieje.',
      example: '„Chodziło mi o to, że... (1 s spokojnej pauzy + wzrok) ...możemy to ogarnąć po południu.”',
      suggestedTags: ['brak_paniki', 'kontakt_wzrokowy', 'luz_mimo_zaciecia']
    },
    externalResource: {
      title: 'Stuttering Modification (Van Riper) + słownik Fundacji FIKS',
      url: 'https://fiks.org.pl/slownik-pojec',
      note: 'Polski słownik rzetelnej wiedzy o jąkaniu, modyfikacji bloków i nowoczesnej logopedii.'
    }
  },
  {
    id: 4,
    code: 'M04',
    phaseId: 2,
    title: 'Tempo, pauza statusowa i głębia głosu (SOVT)',
    subtitle: 'Zamiast monotonnego i szybkiego mówienia — użyj pauzy, rezonansu i melodii głosu, żeby ludzie chcieli Cię słuchać.',
    tag: 'Emisja głosu',
    cheatSheet: {
      coreIdea:
        'Kiedy się stresujemy, głos robi się wyższy, szybszy i kończy zdania intonacją w górę (jakbyśmy prosili o zgodę). Tomasz Kammel i Vinh Giang podkreślają jedną z najskuteczniejszych dźwigni charyzmy: mów o 15% wolniej, rób świadome pauzy przed ważnym słowem i opuszczaj głos na kropce.',
      formulas: [
        {
          label: 'Pauza statusowa (przed puentą)',
          pattern: 'Wstęp → pauza 1,5 s → kluczowe słowo',
          example: '„Wiesz, co było w tym najdziwniejsze? | [pauza] | Że nikt tego wcześniej nie sprawdził.”'
        },
        {
          label: 'Opuszczona końcówka (kropka w dół)',
          pattern: 'Zdanie oznajmujące kończysz lekkim zejściem tonu w dół ↘ (nie pytającym ↗)',
          example: '„Zajmuję się programowaniem↘” brzmi 2× pewniej niż „Zajmuję się programowaniem?↗”.'
        },
        {
          label: '1 słowo do podkreślenia w zdaniu',
          pattern: 'Zamiast mówić wszystko płasko — lekko zwolnij i zaakcentuj 1 kluczowy wyraz',
          example: '„Ten film był **naprawdę** zaskakujący, bo końcówka wywraca wszystko.”'
        }
      ],
      traps: [
        {
          wrong: 'Wypełnianie każdej ciszy dźwiękiem „yyy”, „eee”, „no tak jakby”.',
          right: 'Zamiana „yyy” na czystą ciszę (zamknięte wargi lub spokojny wdech).',
          why: 'Cisza 1 s daje mózgowi czas na znalezienie słowa, a dla słuchacza brzmi inteligentnie i pewnie.'
        },
        {
          wrong: 'Podnoszenie intonacji na końcu każdego zdania (tzw. upspeak).',
          right: 'Wyraźna kropka głosem w dół na końcu swojej myśli.',
          why: 'Intonacja w górę brzmi jak niepewność („czy dobrze mówię?”). Kropka w dół daje wrażenie spokoju.'
        },
        {
          wrong: 'Mówienie ciągiem na jednym, płaskim poziomie głośności.',
          right: 'Zmiana tempa: szybszy opis tła, wolniejsza i cichsza puenta.',
          why: 'Ludzkie ucho wyłącza się przy monotonii. Lekki kontrast tempa natychmiast przyciąga uwagę.'
        }
      ],
      quickScripts: [
        {
          cue: 'Zwrócenie uwagi w luźnej rozmowie',
          line: 'Słuchaj, | dziś rano widziałem coś, | w co serio trudno uwierzyć↘.',
          note: 'Pauza przed „w co serio...” buduje ciekawość — słuchacz sam się pochyla.'
        },
        {
          cue: 'Wyrażenie własnej opinii z kropką',
          line: 'Moim zdaniem ten drugi pomysł jest prostszy↘. | Oszczędzi nam masę czasu↘.',
          note: 'Opuść lekko głos na „prostszy” i „czasu” — bez przepraszającego tonu.'
        }
      ]
    },
    mix: [
      {
        id: 'm4_chat_1',
        type: 'chat',
        sender: 'Znajomy przy stoliku',
        bubble: 'I co, polecasz ten serial, o którym mówiłeś?',
        prompt: 'Chcesz odpowiedzieć tak, żeby zabrzmieć pewnie i ciekawie (z pauzą i kontrastem), a nie płasko. Co wybierasz?',
        options: [
          'No tak, w sumie fajny, niezły jest, możesz sobie zobaczyć, chyba Ci się spodoba?',
          'Pierwsze dwa odcinki są wolne... | ale od trzeciego nie mogłem się oderwać↘. Zdecydowanie warto↘.',
          'Tak, super serial, super aktorzy, bardzo polecam, naprawdę super.'
        ],
        answer: 1,
        schema: 'Kontrast + pauza + wyraźna kropka w dół',
        explanation: 'Krótki kontrast („wolne... ale od trzeciego”) + pauza tworzą napięcie, a stanowcze „Zdecydowanie warto↘” zamyka myśl bez asekuranckiego „chyba”.'
      },
      {
        id: 'm4_chat_2',
        type: 'chat',
        sender: 'Współpracownik na spotkaniu',
        bubble: 'Kiedy realnie dasz radę na to zerknąć?',
        prompt: 'W głowie masz jeszcze pustkę i musisz przez sekundę policzyć czas. Co robisz zamiast nerwowego „yyyy, eeee, no nie wiem”?',
        options: [
          'Ciągnę „yyyyy” przez 3 sekundy, żeby zająć przestrzeń.',
          'Robię 1,5 sekundy spokojnej ciszy, patrząc na rozmówcę, i mówię: „Dziś o 15:00 mogę usiąść do tego na spokojnie↘”.',
          'Rzucam bez zastanowienia „zaraz to zrobię”, mimo że nie mam czasu.'
        ],
        answer: 1,
        schema: 'Cisza 1,5 s > „yyy”',
        explanation: 'Krótka, świadoma cisza w odpowiedzi na pytanie buduje autorytet. Pokazuje, że ważysz słowa zamiast reagować nerwowo.'
      },
      {
        id: 'm4_build_1',
        type: 'builder',
        prompt: 'Ułóż zdanie tak, by wykorzystać pauzę przed puentą (budowanie uwagi):',
        blocks: [
          'Przez pół roku szukałem, czemu ten projekt się sypie.',
          '(pauza 1,5 s + lekkie zwolnienie)',
          'A okazało się, że błąd był w jednej małej linijce↘.',
          'Zajęło to dokładnie dwie minuty.'
        ],
        hint: 'Tło → pauza → zaskoczenie z kropką → domknięcie.',
        why: 'Pauza przed kluczowym zwrotem działa jak reflektor — ludzki mózg automatycznie skupia się na tym, co pada zaraz po ciszy.'
      },
      {
        id: 'm4_build_2',
        type: 'builder',
        prompt: 'Ułóż 4 kroki krótkiej rozgrzewki głosu SOVT przed ważną rozmową:',
        blocks: [
          '3 spokojne oddechy do dolnych żeber z luźną żuchwą',
          '30 sekund cichego mruczenia „mmmm” z wyczuwalną wibracją na wargach',
          '30 sekund brzęczenia warg (lip trill / „brrrr”) w górę i w dół',
          '2 próbne zdania mówione wolniej z wyraźną kropką w dół'
        ],
        hint: 'Oddech → ciche mruczenie → rozluźnienie warg → płynne przejście do mowy.',
        why: 'Ćwiczenia SOVT ustawiają głos na naturalnym rezonansie, więc przestaje być cienki i spięty ze stresu.'
      },
      {
        id: 'm4_err_1',
        type: 'errorSpot',
        quote: '„Zrobiłem to wczoraj wieczorem?↗ I chyba działa już dobrze?↗ Nie wiem, możesz zobaczyć?↗”',
        prompt: 'Co psuje odbiór tej wypowiedzi (i jak to naprawić)?',
        options: [
          'Pytająca intonacja na końcach i słowa „chyba / nie wiem” brzmią niepewnie. Zamiana: „Zrobiłem to wczoraj i działa↘. Zerkniesz przy okazji?”',
          'Brakuje jeszcze większej liczby zmiękczeń typu „tak jakby”.',
          'Zdanie jest zbyt krótkie — powinno trwać co najmniej minutę.'
        ],
        answer: 0,
        schema: 'Kropka w dół ↘ + wycięcie słów-osłabiaczy („chyba”, „tak jakby”)',
        explanation: 'Nawet świetna praca brzmi słabo, gdy podajesz ją pytającym tonem. Jedna czysta kropka i jedno konkretne pytanie zmieniają cały odbiór.'
      },
      {
        id: 'm4_scen_1',
        type: 'scenario',
        prompt: 'Na odsłuchu własnego nagrania słyszysz, że Twój głos brzmi płasko i za szybko. Jaka jedna zmiana da największy efekt od razu?',
        options: [
          'Mówienie dwa razy głośniej przez całe zdanie.',
          'Zwolnienie o 15% + wstawienie 1–2 krótkich pauz + wyraźne zaakcentowanie jednego słowa w każdym zdaniu.',
          'Sztuczne obniżanie głosu siłą w gardle.'
        ],
        answer: 1,
        schema: 'Tempo + Pauza + 1 Akcent = żywy, ciekawy głos',
        explanation: 'Siłowe obniżanie głosu tylko męczy krtań. Prawdziwa głębia i charyzma biorą się z pauz, luźnej żuchwy i zróżnicowania tempa.'
      }
    ],
    voiceDrill: {
      title: 'Kropka w dół i pauza zamiast „yyy”',
      durationSec: 45,
      focus: 'Wyraźne pauzy (bez wypełniaczy) + opadający ton na końcu zdań ↘',
      prompt: 'Wypowiedz na głos 3 krótkie opinie o ulubionym filmie, jedzeniu albo sporcie. Po każdej części zrób pełną pauzę i zakończ zdanie tonem w dół ↘.',
      script: 'Jeśli mam polecić jedną rzecz na wolny wieczór, | to będzie [Twój film / gra / miejsce]↘. | Na pierwszy rzut oka wygląda niepozornie, | ale po 10 minutach totalnie wciąga↘. | Najbardziej lubię w tym [1 konkret]↘.',
      pacingTip: 'Patrz na miernik ciszy poniżej — celuj w 20–35% udziału pauz! To znak, że nie pędzisz ciurkiem.',
      checklist: [
        'Uniknąłem wypełniaczy „yyy / eee” — w ich miejsce była cisza',
        'Każde zdanie skończyłem spokojnym tonem w dół ↘ (bez pytającej końcówki)',
        'Podkreśliłem wyraźnie 1 kluczowe słowo w każdym zdaniu',
        'Wskaźnik pauz pokazał naturalne przerwy na oddech'
      ]
    },
    fieldMission: {
      title: 'Jedna świadoma pauza zamiast „yyy”',
      level: 2,
      instruction: 'Kiedy ktoś zada Ci dziś pytanie w pracy, na studiach albo w rozmowie — zanim odpowiesz, policz w głowie spokojnie „raz” (1 s ciszy), a potem odpowiedz kończąc zdanie kropką w dół ↘.',
      preTip: 'Dla Ciebie 1 sekunda ciszy wydaje się długa, ale dla rozmówcy wygląda po prostu jak spokojny namysł.',
      example: 'Pytanie: „Jak wrażenia po weekendzie?” → [1 s ciszy + lekki uśmiech] → „Wreszcie się wyspałem↘. Nawet udało mi się wyskoczyć za miasto↘.”',
      suggestedTags: ['pauza_zamiast_yyy', 'spokojne_tempo', 'rozmowca_sluchal']
    },
    externalResource: {
      title: 'Tomasz Kammel — Sztuka komunikacji i rola pauzy',
      url: 'https://tomaszkammel.pl/sztuka-komunikacji/',
      note: 'Polskie spojrzenie na pracę głosem, opanowanie tremy i budowanie uwagi odbiorcy.'
    }
  },
  {
    id: 5,
    code: 'M05',
    phaseId: 2,
    title: 'Koniec mgły myśli — szkielet PREP i „Co / I co / Co dalej”',
    subtitle: 'Nie wymyślaj struktury od zera w stresie. Wrzucaj każdą odpowiedź w prosty 3- lub 4-krokowy szkielet.',
    tag: 'Struktura bez chaosu',
    cheatSheet: {
      coreIdea:
        'Mgła w głowie i plątanie wątków pojawiają się, bo w stresie próbujesz jednocześnie wymyślać treść, pilnować płynności i układać kolejność. Jak uczy Matt Abrahams ze Stanforda (*Think Faster, Talk Smarter*): struktura uwalnia pamięć roboczą. Gdy wiesz, że mówisz wg prostego schematu PREP albo „Co → I co z tego → Co dalej”, myśli same wskakują na tory.',
      formulas: [
        {
          label: 'PREP (opinia / pytanie w pracy lub rozmowie)',
          pattern: 'P (Point/Teza) → R (Reason/Powód) → E (Example/Przykład) → P (Point/Krótka puenta)',
          example: '„Wolę pracę hybrydową (P), bo w domu łatwiej o skupienie, a w biurze szybciej dogaduje się tematy (R). W zeszłym tygodniu w 15 minut na żywo zamknęliśmy sprawę z 20 maili (E). Więc miks wygrywa (P).”'
        },
        {
          label: 'Co? → I co z tego? → Co dalej? (szybki status / odpowiedź)',
          pattern: '1. Fakt (Co) → 2. Znaczenie (I co z tego) → 3. Następny krok (Co dalej)',
          example: '„Skończyłem pierwszą część raportu (Co). Dzięki temu mamy już pełne liczby na jutro (I co z tego). Zostało mi tylko przejrzeć 2 wykresy po lunchu (Co dalej).”'
        },
        {
          label: 'Zasada „1 myśl = 1 krótkie zdanie”',
          pattern: 'Zamiast 4 przecinków i „który, ale, bo w sumie” → stawiaj kropkę co 8–12 słów',
          example: 'Krótkie zdania = częstszy oddech, mniej bloków i 2× łatwiejsze słuchanie.'
        }
      ],
      traps: [
        {
          wrong: 'Zaczynanie od długiego wstępu i kontekstu sprzed 3 tygodni, zanim podasz sedno.',
          right: 'Najpierw 1-zdaniowa teza/sedno (Point), a dopiero potem krótki przykład.',
          why: 'Gdy zaczynasz od chaosu, słuchacz traci wątek, a Ty czujesz, że go nudzisz — i stres rośnie.'
        },
        {
          wrong: 'Kręcenie się w kółko na końcu wypowiedzi („no więc tak to właśnie wygląda, w sumie tyle...”).',
          right: 'Krótka puenta (1 zdanie) + kropka + oddanie głosu („A Ty jak to widzisz?”).',
          why: 'Czyste lądowanie zostawia po Tobie wrażenie człowieka konkretnego i ogarniętego.'
        },
        {
          wrong: 'Próba powiedzenia wszystkich szczegółów naraz.',
          right: 'Powiedz 1 najlepszy przykład — jeśli rozmówca będzie ciekawy, sam dopyta.',
          why: 'Niedosyt wywołuje pytania i rozmowę. Monolog zamyka rozmowę.'
        }
      ],
      quickScripts: [
        {
          cue: 'Odpowiedź na zaskakujące pytanie „Co o tym sądzisz?”',
          line: 'Na pierwszy rzut oka brzmi dobrze (P), | bo upraszcza całą sprawę (R). | Ostatnio robiliśmy podobnie i zadziałało bez zgrzytów (E). | Więc ja jestem za↘ (P).',
          note: '4 krótkie zdania, 15 sekund, zero chaosu.'
        },
        {
          cue: 'Gdy w pracy ktoś pyta „Na czym stoisz?”',
          line: 'Główny temat mam gotowy (Co). | Możemy już testować całość (I co z tego). | Do 14:00 dorzucę drobne poprawki i podeślę link (Co dalej).',
          note: 'Konkretny status w 10 sekund — zawsze robi świetne wrażenie.'
        }
      ]
    },
    mix: [
      {
        id: 'm5_chat_1',
        type: 'chat',
        sender: 'Znajomy przy obiedzie',
        bubble: 'Ej, warto się w ogóle przenosić na siłownię rano zamiast wieczorem?',
        prompt: 'Chcesz odpowiedzieć klarownie i ciekawie bez plątania się (schemat PREP). Która odpowiedź jest najlepsza?',
        options: [
          'No wiesz, zależy jak kto śpi, bo ja kiedyś chodziłem wieczorem, chociaż wtedy jest tłok, no ale rano też ciężko wstać, więc sam nie wiem, różnie bywa.',
          'Zdecydowanie rano (P), bo masz zero kolejek do sprzętu i głowa jest od razu rozbudzona (R). W tym tygodniu w 45 minut zrobiłem trening, który wieczorem zajmował mi półtorej godziny (E). Pierwsze trzy dni są ciężkie, ale potem wygrywa (P).',
          'Rano jest lepiej, bo tak gdzieś czytałem, no i ogólnie spoko.'
        ],
        answer: 1,
        schema: 'PREP: Teza → Powód → Konkretny przykład → Puenta',
        explanation: 'Odpowiedź w PREP ma konkretny obraz (45 min vs 1,5 h), jest zwięzła i naturalnie zachęca rozmówcę do dalszej rozmowy.'
      },
      {
        id: 'm5_chat_2',
        type: 'chat',
        sender: 'Lider projektu na daily / zajęciach',
        bubble: 'Jak wygląda Twoja część na dziś?',
        prompt: 'Użyj schematu „Co → I co z tego → Co dalej”, żeby uniknąć chaotycznego tłumaczenia się.',
        options: [
          'No wczoraj trochę siedziałem nad tym, ale wyskoczył jakiś problem i nie wiedziałem czy dobrze robię, więc jeszcze grzebię.',
          'Zrobiłem główną część modułu (Co). | Dzięki temu ekran już działa i można go kliknąć (I co z tego). | Dziś domykam ostatni drobiazg i przed 15:00 wrzucam do podglądu (Co dalej).',
          'Wszystko ok, pracuję nad tym.'
        ],
        answer: 1,
        schema: 'Co? → I co z tego? → Co dalej?',
        explanation: 'Dajesz pełny obraz w 3 krótkich zdaniach. Zero mgły w głowie, bo z góry wiesz, jakie 3 klocki masz powiedzieć.'
      },
      {
        id: 'm5_build_1',
        type: 'builder',
        prompt: 'Ułóż rozrzuconą odpowiedź o uczeniu się po pracy w czysty schemat PREP:',
        blocks: [
          'Najlepiej działają krótkie sesje po 15 minut dziennie. (Point)',
          'Bo nie męczą głowy po pracy i łatwiej je utrzymać niż 2-godzinne maratony. (Reason)',
          'Odkąd ćwiczę po 10 minut w przerwach, w miesiąc zrobiłem więcej niż wcześniej przez rok. (Example)',
          'Więc mały, codzienny rytm wygrywa ze zrywami. (Point)'
        ],
        hint: 'Teza → Dlaczego → Przykład z życia → Krótka puenta.',
        why: 'Gdy znasz kolejność P-R-E-P, nigdy nie zastanawiasz się w połowie zdania „co ja miałem dalej powiedzieć?”.'
      },
      {
        id: 'm5_build_2',
        type: 'builder',
        prompt: 'Ułóż klarowną wypowiedź w strukturze „Co → I co z tego → Co dalej”:',
        blocks: [
          'Sprawdziłem dziś 3 różne miejsca na wspólny wyjazd. (Co)',
          'Dwa są już zajęte, ale trzecie ma świetne opinie i dobry dojazd. (I co z tego)',
          'Wrzuciłem Wam link na grupę — dajcie znać do wieczora, czy klepiemy. (Co dalej)'
        ],
        hint: 'Fakt → Konsekwencja/wniosek → Propozycja kolejnego kroku.',
        why: 'Ten 3-krokowy szkielet zamienia chaotyczne „a bo patrzyłem i w sumie...” w konkret lidera.'
      },
      {
        id: 'm5_err_1',
        type: 'errorSpot',
        quote: '„No bo wiesz, jak byłem w zeszłym miesiącu, a w sumie to może dwa miesiące temu, u znajomego, który też tak miał, to chciałem powiedzieć, że chyba warto spróbować...”',
        prompt: 'Dlaczego słuchacz gubi się już w 5. sekundzie i jak to naprawić?',
        options: [
          'Brak tezy na początku i dygresja w dygresji. Naprawa: zacznij od sedna („Moim zdaniem warto spróbować”), a potem daj 1 krótki przykład bez zbędnych dat.',
          'Zabrakło dokładnej daty spotkania ze znajomym.',
          'Trzeba mówić ciszej, żeby brzmieć tajemniczo.'
        ],
        answer: 0,
        schema: 'Najpierw sedno, potem 1 przykład (tnij dygresje!)',
        explanation: 'W codziennych rozmowach nikt nie potrzebuje dokładnej chronologii sprzed dwóch miesięcy. Zacznij od tezy — od razu zyskasz klarowność.'
      },
      {
        id: 'm5_scen_1',
        type: 'scenario',
        prompt: 'Ktoś zadaje Ci niespodziewane pytanie i łapie Cię nagła „mgła w głowie”. Co jest najlepszym ruchem na pierwsze 3 sekundy?',
        options: [
          'Zacząć mówić cokolwiek, licząc, że myśl pojawi się po drodze.',
          'Zrobić 1–2 s pauzy („Dobre pytanie...”) i w myślach wybrać 1 zdanie tezy (P z PREP), a potem dopiero mówić.',
          'Powiedzieć szybko „nie wiem” i uciąć temat.'
        ],
        answer: 1,
        schema: 'Kup 2 sekundy („Dobre pytanie...”) → wybierz tezę → dopiero mów',
        explanation: 'Krótka pauza z akceptacją pytania („Ciekawe pytanie...”) daje mózgowi bezcenne 2 sekundy na ustawienie pierwszego zdania.'
      }
    ],
    voiceDrill: {
      title: 'Odpowiedź w 30 sekund schematem PREP',
      durationSec: 40,
      focus: '4 krótkie zdania (P → R → E → P) z pauzą między krokami',
      prompt: 'Wybierz jedno pytanie: „Kawa czy herbata?”, „Miasto czy natura?” albo „Praca z domu czy z biura?”. Odpowiedz na głos w dokładnie 4 krokach PREP.',
      script: 'P (Teza): Moim zdaniem wygrywa [wybór]↘.\n| R (Powód): Głównie dlatego, że [1 powód]↘.\n| E (Przykład): Ostatnio [1 krótkie zdanie z życia]↘.\n| P (Puenta): Więc w większości dni stawiam właśnie na to↘.',
      pacingTip: 'Zrób krótką pauzę przed każdym z 4 klocków. Nie doklejaj piątego zdania — wyląduj czysto na puencie!',
      checklist: [
        'Zacząłem od jasnej tezy w pierwszym zdaniu (bez zbędnego wstępu)',
        'Podałem 1 konkretny przykład z życia zamiast ogólników',
        'Każdy krok był krótkim zdaniem z przerwą na oddech',
        'Zakończyłem czysto puentą bez kręcenia się w kółko („no w sumie tyle...”)'
      ]
    },
    fieldMission: {
      title: 'Jedna odpowiedź schematem PREP lub Co–I co–Co dalej',
      level: 2,
      instruction: 'Gdy dziś ktoś zapyta Cię o opinię, film, jedzenie albo postęp w pracy/na studiach — odpowiedz świadomie w 3 krótkich krokach (Teza → Powód/Przykład → Puenta) i oddaj głos pytaniem.',
      preTip: 'Nie musi być podręcznikowo — wystarczy, że zaczniesz od konkretu w pierwszym zdaniu i skończysz czystą kropką.',
      example: '„Ten lokal jest super, bo robią świetny ramen w 10 minut. Byłem tam w piątek i wyszedłem mega najedzony. A Ty wolisz coś na ciepło czy na szybko?”',
      suggestedTags: ['jasna_struktura', 'rozmowca_dopytal', 'spokojne_tempo']
    },
    externalResource: {
      title: 'Matt Abrahams (Stanford) — Think Fast, Talk Smart & PREP',
      url: 'https://www.fastersmarter.io/300-matts-answers-for-better-speaking-and-leadership/',
      note: 'Wykładowca ze Stanforda pokazuje, jak proste struktury (PREP, What–So What–Now What) usuwają pustkę w głowie.'
    }
  },
  {
    id: 6,
    code: 'M06',
    phaseId: 2,
    title: 'Pierwsze 15 sekund — przedstawianie się z luzem i haczykiem',
    subtitle: 'Rozbrój stres pierwszego wrażenia na studiach i w pracy gotowym 3-kadrowym „intro”, które otwiera rozmowę.',
    tag: 'Pierwsze wrażenie',
    cheatSheet: {
      coreIdea:
        'Dlaczego przedstawianie się na pierwszych zajęciach albo w nowej grupie tak bardzo stresuje? Bo czekasz na swoją kolej bez gotowego planu, a potem próbujesz jednocześnie zwalczyć blok na nazwisku i wymyślić coś ciekawego o sobie. Rozwiązanie: przygotuj z góry 3 krótkie wersje swojego „intro” w Banku i przećwicz je na głos tak, by w stresie leciały na autopilocie.',
      formulas: [
        {
          label: 'Przedstawienie w 3 kadrach (15 sekund)',
          pattern: '1. Imię/Nazwisko z pauzą + 2. Co robię (1 proste zdanie) + 3. Ludzki haczyk do rozmowy',
          example: '„Cześć, jestem [Imię] [Nazwisko]. | Pracuję w IT / studiuję finanse, | a po godzinach próbuję zrobić idealną pizzę w domu i właśnie testuję trzeci przepis.”'
        },
        {
          label: 'Haczyk rozmowy (Conversation Hook)',
          pattern: 'Zamiast suchego „lubię sport i muzykę” → 1 konkretny, obrazowy detal',
          example: '„Ostatnio wkręciłem się w bieganie o 7 rano” albo „Właśnie wróciłem z gór” daje innym gotowy temat, żeby sami do Ciebie zagadali!'
        },
        {
          label: 'Protokół 10 sekund przed swoją koleją',
          pattern: 'Zamiast powtarzać w panice całą mowę → fizjologiczne westchnienie + rozluźnienie żuchwy + tylko pierwsze 3 słowa w głowie',
          example: 'Gdy wiesz, że zaczynasz od spokojnego „Cześć wszystkim, | jestem...”, reszta płynie naturalnie.'
        }
      ],
      traps: [
        {
          wrong: 'Suche, urwane przedstawienie: „Jestem [Imię], w sumie nic ciekawego, lubię spać”.',
          right: 'Krótkie, normalne 2–3 zdania z jednym konkretnym detalem, bez deprecjonowania siebie.',
          why: 'Umniejszanie sobie („nic ciekawego”) podcina pewność siebie i utrudnia innym zagadanie do Ciebie.'
        },
        {
          wrong: 'Próba streszczenia całego życiorysu w 90 sekund bez oddechu.',
          right: '15–20 sekund, uśmiech, kropka w dół i przekazanie pałeczki dalej.',
          why: 'Krótka, zwarta wizytówka brzmi najbardziej pewnie — nikt w nowej grupie nie słucha długich monologów.'
        },
        {
          wrong: 'Brak przećwiczenia własnego intro na głos (tylko „jakoś to będzie”).',
          right: 'Zapisanie swoich 3 wersji w zakładce „Bank → Moje Intro” i powiedzenie ich 3 razy na głos.',
          why: 'To, co mięśnie powiedziały już 5 razy w spokoju, w stresie idzie bez mgły myśli.'
        }
      ],
      quickScripts: [
        {
          cue: 'Na uczelni / kursie / nowej grupie',
          line: 'Cześć wszystkim, | nazywam się [Imię] [Nazwisko]. | Interesuje mnie [1 rzecz z zajęć/branży], | a po godzinach [1 konkretny haczyk]. | Fajnie Was poznać↘.',
          note: 'Zapisz swoją własną wersję w zakładce Bank → Moje Intro, żeby mieć ją pod przyciskiem SOS.'
        },
        {
          cue: 'Nowa osoba 1-on-1 (praca / znajomi)',
          line: 'Hej, | chyba się jeszcze nie znamy — jestem [Imię]. | Skąd znasz [gospodarza / z jakiego jesteś zespołu]?',
          note: 'Krótkie przedstawienie + od razu lekkie pytanie przerzuca piłkę na drugą stronę i zdejmuje presję z Ciebie.'
        }
      ]
    },
    mix: [
      {
        id: 'm6_chat_1',
        type: 'chat',
        sender: 'Runda zapoznawcza w nowej grupie',
        bubble: 'Powiedz proszę 2 zdania o sobie i czym się interesujesz poza zajęciami.',
        prompt: 'Która wersja daje największy „haczyk” do tego, żeby ktoś sam do Ciebie zagadał na przerwie?',
        options: [
          'Cześć, jestem Tomek, lubię słuchać muzyki, oglądać filmy i spotykać się ze znajomymi.',
          'Cześć, | jestem Tomek Kowalski. | Na co dzień ogarniam analitykę, a ostatnio wkręciłem się w parzenie kawy przelewowej i szukam najlepszej palarni w mieście↘.',
          'Eee, jestem Tomek, w sumie to nic ciekawego u mnie, po prostu przyszedłem się pouczyć.'
        ],
        answer: 1,
        schema: 'Imię z pauzą + konkretny detal (haczyk) = łatwość zagadania',
        explanation: '„Muzyka i filmy” ma każdy, więc trudno się zaczepić. Konkret („szukam dobrej palarni kawy”) sprawia, że na przerwie ktoś sam podejdzie i poleci Ci miejsce!'
      },
      {
        id: 'm6_chat_2',
        type: 'chat',
        sender: 'Przerwa w pracy / na wydarzeniu',
        bubble: '(Stoisz obok nowej osoby przy ekspresie, zapada cisza)',
        prompt: 'Chcesz przełamać lody i przedstawić się bez niezręczności. Co zadziała najbardziej naturalnie?',
        options: [
          'Patrzę w telefon i udaję, że piszę ważną wiadomość.',
          'Uśmiecham się lekko: „Hej, chyba się jeszcze nie znamy — jestem [Imię]. | Długo już jesteś w tym zespole?”',
          'Zaczynam opowiadać długą historię o całym swoim dziale.'
        ],
        answer: 1,
        schema: 'Ciepłe „chyba się nie znamy” + Imię + lekkie pytanie',
        explanation: 'To najbardziej ludzkie i niskoprogowe otwarcie świata. Zdejmuje z Ciebie presję gadania, bo od razu oddajesz głos drugiej osobie.'
      },
      {
        id: 'm6_build_1',
        type: 'builder',
        prompt: 'Ułóż 3-kadrowe przedstawienie się (15 sekund z haczykiem):',
        blocks: [
          'Cześć wszystkim, | nazywam się [Imię Nazwisko]. (Kadr 1: spokojny start)',
          'Na co dzień pracuję przy aplikacjach webowych. (Kadr 2: 1 proste zdanie co robię)',
          'Po godzinach testuję nowe trasy rowerowe wokół miasta. (Kadr 3: ludzki haczyk)',
          'Fajnie Was poznać↘. (Czyste lądowanie)'
        ],
        hint: 'Imię z pauzą → czym się zajmujesz → konkretny haczyk → krótkie zamknięcie.',
        why: 'Mając 4 stałe klocki, nigdy nie zgubisz wątku ani nie będziesz musiał wymyślać tekstu pod presją spojrzeń grupy.'
      },
      {
        id: 'm6_build_2',
        type: 'builder',
        prompt: 'Ułóż sekwencję na ostatnie 30 sekund przed Twoją koleją w rundzie przedstawiania się:',
        blocks: [
          'Zrób 1 dyskretne fizjologiczne westchnienie (2 krótkie wdechy nosem, długi wydech)',
          'Rozdziel zęby i opuść barki o 2 cm',
          'Przypomnij sobie tylko pierwsze 3 słowa startowe („Cześć wszystkim, | jestem...”)',
          'Gdy przyjdzie kolej, zacznij o 15% wolniej na miękkim wydechu'
        ],
        hint: 'Najpierw regulacja ciała (oddech + żuchwa), potem jedno proste zdanie startowe.',
        why: 'Próba recytowania całej przemowy w głowie przed koleją napędza stres. Wystarczy spokojny oddech i znany początek.'
      },
      {
        id: 'm6_err_1',
        type: 'errorSpot',
        quote: '„W sumie to jestem [Imię], nie bardzo wiem co powiedzieć, nic specjalnego nie robię, po prostu tu jestem.”',
        prompt: 'Co jest nie tak w takim „bezpiecznym” przedstawieniu?',
        options: [
          'Autodeprecjacja wysyła sygnał „nie warto ze mną gadać”. Wystarczy 1 normalny fakt z codzienności bez chwalenia się i bez umniejszania sobie.',
          'Trzeba było opowiedzieć o największych życiowych sukcesach przez 3 minuty.',
          'Nie powinno się mówić swojego imienia.'
        ],
        answer: 0,
        schema: 'Zero przechwałek, zero umniejszania → normalny, ludzki konkret',
        explanation: 'Nie musisz być podróżnikiem na Mount Everest, żeby być ciekawy. Zwykły konkret („szukam dobrego serialu / robię własną kawę / ogarniam siłownię”) brzmi autentycznie i przyjaźnie.'
      },
      {
        id: 'm6_scen_1',
        type: 'scenario',
        prompt: 'Dlaczego konkretny „haczyk” w przedstawieniu pomaga osobom bardziej introwertycznym?',
        options: [
          'Bo zmusza innych do słuchania długiej przemowy.',
          'Bo wykonuje połowę pracy za Ciebie — daje innym łatwy pretekst, żeby sami podeszli i zaczęli rozmowę na temat, w którym czujesz się swobodnie.',
          'Bo pozwala ukryć swoje imię.'
        ],
        answer: 1,
        schema: 'Dobry haczyk przyciąga rozmówców na Twój teren',
        explanation: 'Kiedy rzucisz jeden konkretny temat, który lubisz, rozmowy na przerwie same zaczynają się wokół rzeczy, o których mówi Ci się lekko.'
      }
    ],
    voiceDrill: {
      title: 'Twoje 15-sekundowe Intro (3 kadry)',
      durationSec: 35,
      focus: 'Miękki start na nazwisku + 1 ludzki haczyk + kropka w dół',
      prompt: 'Powiedz na głos swoje własne 15-sekundowe przedstawienie (jakbyś właśnie siedział na pierwszych zajęciach lub w nowej ekipie). Po nagraniu zapisz je w zakładce Bank → Moje Intro!',
      script: 'Cześć wszystkim, | nazywam się [Twoje Imię] | [Twoje Nazwisko]. | Na co dzień [czym się zajmujesz w 1 zdaniu], | a po godzinach [1 konkretny haczyk, np. sport, kawa, film, projekt]. | Fajnie Was poznać↘.',
      pacingTip: 'Zwróć uwagę na pierwsze 3 sekundy: zero pośpiechu. Zapisz tę próbkę jako „Dzień 1”, żeby za 2 tygodnie usłyszeć różnicę!',
      checklist: [
        'Użyłem miękkiego startu i pauzy przed swoim nazwiskiem',
        'Zmieściłem się w swobodnych 15–25 sekundach bez zbędnych dygresji',
        'Dodałem 1 konkretny haczyk zamiast ogólnego „lubię muzykę i filmy”',
        'Zakończyłem spokojnym tonem w dół i zapisałem swoje intro w Banku'
      ]
    },
    fieldMission: {
      title: 'Przedstawienie się z małym haczykiem (lub test na znajomym)',
      level: 2,
      instruction: 'Przedstaw się nowej osobie (albo gdy ktoś pyta „czym się zajmujesz / co u Ciebie?”) używając schematu 2–3 zdań z jednym konkretnym detalem, o który łatwo dopytać.',
      preTip: 'Przed rozmową zajrzyj na 10 sekund do swojej karty w Bank → Moje Intro albo włącz szybkie SOS.',
      example: '„Hej, jestem [Imię]. | Ogarniam [temat], a ostatnio próbuję wrócić do regularnego biegania. | A Ty czym się tu zajmujesz?”',
      suggestedTags: ['miekki_start', 'rozmowca_dopytal', 'spokojne_tempo']
    },
    externalResource: {
      title: 'Vanessa Van Edwards — jak robić świetne pierwsze wrażenie i small talk',
      url: 'https://www.scienceofpeople.com/small-talk/',
      note: 'Oparte na badaniach wzorce pierwszych 15 sekund rozmowy i tworzenia naturalnych „haczyków”.'
    }
  }
];

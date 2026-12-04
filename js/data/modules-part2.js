// Moduły 7–12: Etap 3 (Small Talk i Płynna Rozmowa) + Etap 4 (Storytelling i Charyzma)

export const MODULES_PART_2 = [
  {
    id: 7,
    code: 'M07',
    phaseId: 3,
    title: 'Niskoprogowe otwarcia (Low-Stakes Openers)',
    subtitle: 'Jak zacząć small talk w pracy, na studiach i ze znajomymi bez sztucznych tekstów i niezręcznej ciszy.',
    tag: 'Przełamywanie bariery',
    cheatSheet: {
      coreIdea:
        'Większość ludzi nie zagaduje, bo myśli, że musi wymyślić błyskotliwy tekst na start. Tymczasem najlepsze otwarcia świata są banalnie proste: opierają się na tym, co dzieje się TU I TERAZ (wspólna sytuacja, kawa, zajęcia, pogoda w nowej formie, drobna obserwacja + lekkie pytanie). Zero presji, zero sztuczności.',
      formulas: [
        {
          label: 'Formuła: Wspólna obserwacja + krótkie pytanie',
          pattern: '[Co oboje widzicie/przeżywacie] + [lekkie pytanie na 1 zdanie]',
          example: '„Dziś ta kolejka do ekspresu jak po bilety na koncert. | Dużo masz dziś jeszcze do ogarnięcia?”'
        },
        {
          label: 'Lepsze pytania zamiast martwego „Co tam?”',
          pattern: 'Pytaj o 1 konkretny wycinek (weekend, plany, najciekawsza rzecz)',
          example: 'Zamiast „Co słychać?” („nic, stara bieda”) zapytaj: „Jaki plan na weekend?” albo „Co dobrego ostatnio oglądałeś?”'
        },
        {
          label: 'Zasada 5 sekund (bez nadmiernego analizowania)',
          pattern: 'Masz impuls, żeby zagadać → rzuć 1 luźne zdanie w ciągu 5 sekund',
          example: 'Im dłużej analizujesz w głowie, tym trudniej otworzyć usta. Małe zdanie otwiera drzwi szybciej niż idealne przemówienie.'
        }
      ],
      traps: [
        {
          wrong: 'Pytanie „Co tam?” albo „Wszystko dobrze?”, które zabija rozmowę jednosłowną odpowiedzią „Spoko”.',
          right: 'Pytanie z lekkim konkretem („Jak Ci mija tydzień — bardziej spokojnie czy młyn?”).',
          why: 'Konkretny wybór od razu podsuwa rozmówcy temat, więc nie musi się wysilać, żeby odpowiedzieć.'
        },
        {
          wrong: 'Czekanie na idealny, mega zabawny tekst otwierający.',
          right: 'Zwykłe, ciepłe zdanie o wspólnej sytuacji wypowiedziane z uśmiechem.',
          why: 'Liczy się 80% tonu i ciepła, a tylko 20% samego tekstu. Normalne zdanie z luzem wygrywa zawsze.'
        },
        {
          wrong: 'Zamykanie rozmowy w głowie po krótkiej odpowiedzi rozmówcy („pewnie nie chce gadać”).',
          right: 'Danie 1 krótkiej reakcji + jednego follow-up pytania — a jeśli ktoś naprawdę się spieszy, luźne zakończenie bez brania tego do siebie.',
          why: 'Ludzie często są po prostu zamyśleni na starcie i otwierają się dopiero po 2–3 wymianach zdań.'
        }
      ],
      quickScripts: [
        {
          cue: 'W pracy / na uczelni (przed spotkaniem lub zajęciami)',
          line: 'Hej, | jak tam dziś — spokojny dzień czy raczej bieganina?',
          note: 'Pytanie z dwoma wariantami niemal zawsze daje dłuższą, naturalną odpowiedź.'
        },
        {
          cue: 'Na spotkaniu towarzyskim / ze znajomymi znajomych',
          line: 'Cześć, jestem [Imię]. | Skąd w ogóle znasz [imię gospodarza]?',
          note: 'Najbezpieczniejsze i najbardziej skuteczne otwarcie na każdej imprezie lub wyjściu.'
        }
      ]
    },
    mix: [
      {
        id: 'm7_chat_1',
        type: 'chat',
        sender: 'Kolega z biura w poniedziałek rano',
        bubble: '(Wchodzicie razem do kuchni, jeszcze nikt nic nie powiedział)',
        prompt: 'Chcesz zacząć lekki small talk, który nie skończy się po 2 sekundach na „spoko”. Co mówisz?',
        options: [
          'Cześć, wszystko dobrze?',
          'Hej, | udało się trochę odpocząć w weekend, czy za szybko zleciał?',
          'Ale dzisiaj poniedziałek, co nie?'
        ],
        answer: 1,
        schema: 'Pytanie z lekką alternatywą uruchamia opowieść',
        explanation: 'Pytanie „odpocząć czy za szybko zleciał?” daje rozmówcy gotowy punkt zaczepienia — w 9 na 10 przypadków opowie, co robił w weekend.'
      },
      {
        id: 'm7_chat_2',
        type: 'chat',
        sender: 'Nowa osoba na zajęciach / warsztatach',
        bubble: '(Siedzicie obok siebie 3 minuty przed startem, cisza)',
        prompt: 'Jak zagadać całkowicie naturalnie, bez wrażenia sztuczności?',
        options: [
          '„Cześć, jestem [Imię]. | Wiesz może, czy ten prowadzący robi raczej praktykę, czy same slajdy?”',
          'Milczę i czekam, aż ona pierwsza coś powie.',
          'Zaczynam od „Jakie jest Twoje największe marzenie w życiu?”'
        ],
        answer: 0,
        schema: 'Wspólny kontekst tu i teraz = zero niezręczności',
        explanation: 'Pytanie o wspólną sytuację (zajęcia, lokal, wydarzenie) jest w 100% naturalne, niskoprogowe i natychmiast buduje sojusz.'
      },
      {
        id: 'm7_build_1',
        type: 'builder',
        prompt: 'Ułóż naturalne otwarcie small talku w nowej ekipie (od początku do przejęcia inicjatywy):',
        blocks: [
          'Lekki uśmiech i kontakt wzrokowy (bez patrzenia w telefon)',
          'Krótkie przywitanie z imieniem: „Hej, jestem [Imię]”',
          'Wspólna obserwacja: „Fajne miejsce wybrali na to spotkanie”',
          'Lekkie pytanie otwierające: „Skąd w ogóle znasz ekipę?”'
        ],
        hint: 'Mowa ciała → przywitanie → wspólna obserwacja → pytanie.',
        why: 'Taka sekwencja trwa 8 sekund, a od razu przenosi ciężar mówienia na rozmówcę i tworzy ciepłą atmosferę.'
      },
      {
        id: 'm7_build_2',
        type: 'builder',
        prompt: 'Zamień martwe „Co tam?” w żywy mikro-dialog (ułóż dobrą kolejność):',
        blocks: [
          'Hej! Jak Ci mija ten tydzień — bardziej na luzie czy sporo na głowie?',
          '(Rozmówca: „Oj sporo, wczoraj robiłem projekt do wieczora.”)',
          'O kurczę, to brzmi intensywnie — ale udało się chociaż domknąć?',
          '(Rozmówca się otwiera i zaczyna opowiadać szczegóły)'
        ],
        hint: 'Konkretne pytanie → odpowiedź → krótkie potwierdzenie emocji + dopytanie.',
        why: 'Jedno dobrze zadane pytanie + reakcja z empatią robią więcej dla sympatii niż 5 minut mówienia o sobie.'
      },
      {
        id: 'm7_err_1',
        type: 'errorSpot',
        quote: '„Nie zagaduję pierwszy, bo jak nie mam gotowego, super ciekawego tematu na 10 minut, to pewnie wyjdzie dziwnie.”',
        prompt: 'Dlaczego to przekonanie blokuje relacje?',
        options: [
          'Nikt nie zaczyna znajomości od genialnej historii. 90% fajnych relacji zaczyna się od 15-sekundowego, zwykłego pytania o kawę, weekend albo wspólne zajęcia.',
          'Faktycznie — przed zagadaniem trzeba zawsze mieć 3 dowcipy w zanadrzu.',
          'Small talk jest tylko dla ekstrawertyków.'
        ],
        answer: 0,
        schema: 'Small talk to rozgrzewka, nie występ stand-upowy',
        explanation: 'Small talk ma tylko otworzyć drzwi i sprawdzić, czy druga osoba jest chętna pogadać. Zwykła życzliwość bije na głowę wymyślne teksty.'
      },
      {
        id: 'm7_scen_1',
        type: 'scenario',
        prompt: 'Zagadałeś do kogoś, ale ta osoba odpowiedziała bardzo krótko, bo akurat patrzy w notatki i się spieszy. Co myślisz i robisz?',
        options: [
          '„Znowu wyszło niezręcznie, nie nadaję się do small talku.”',
          '„Spoko, ma teraz swoje sprawy” — uśmiecham się, mówię „To nie przeszkadzam, powodzenia!” i zaliczam sobie punkt za inicjatywę.',
          'Stoję nad nią dalej i zadaję 4 kolejne pytania.'
        ],
        answer: 1,
        schema: 'Sukces = podjęta próba i wyczucie, nie 100% długich rozmów',
        explanation: 'Nawet najbardziej charyzmatyczni ludzie trafiają na zajętych rozmówców. Spokojne wycofanie z uśmiechem pokazuje świetne wyczucie społeczne.'
      }
    ],
    voiceDrill: {
      title: '3 naturalne otwarcia z ciepłym tonem',
      durationSec: 35,
      focus: 'Lekki uśmiech w głosie + spokojne tempo bez pośpiechu',
      prompt: 'Wypowiedz na głos 3 różne niskoprogowe otwarcia, jakbyś naprawdę stał obok tej osoby. Pilnuj, żeby głos był ciepły i lekko wolniejszy.',
      script: '1) Hej, | jak tam tydzień — spokojnie czy raczej młyn?\n2) Cześć, chyba się jeszcze nie znamy, | jestem [Imię]. | Długo już tu działasz?\n3) Dobre miejsce, | pierwszy raz tu jesteś czy masz już coś sprawdzonego?',
      pacingTip: 'Delikatny uśmiech w trakcie mówienia słychać nawet przez telefon — fizycznie ociepla barwę głosu.',
      checklist: [
        'Mówiłem z lekkim uśmiechem (ciepły, otwarty ton)',
        'Zrobiłem krótką pauzę po „Hej / Cześć”',
        'Brzmiało to naturalnie, jak do znajomego, a nie jak wyuczony tekst',
        'Odsłuchałem siebie i wybrałem 1 frazę, której użyję dziś w realu'
      ]
    },
    fieldMission: {
      title: 'Jedno niskoprogowe zagadanie (zasada 5 sekund)',
      level: 2,
      instruction: 'W pracy, na uczelni, w kolejce albo na siłowni — w ciągu 5 sekund rzuć 1 lekkie otwarcie oparte na wspólnej sytuacji albo zapytaj kogoś o konkretny wycinek dnia/tygodnia.',
      preTip: 'Twoim celem jest samo otwarcie ust i 1–2 wymiany zdań. Jeśli rozmowa popłynie dalej — super bonus!',
      example: '„Hej, | udało się trochę odpocząć w weekend, czy przeleciał za szybko?”',
      suggestedTags: ['rozmowca_sie_usmiechnal', 'pociagnal_temat', 'brak_paniki']
    },
    externalResource: {
      title: 'Science of People — How to Master Small Talk',
      url: 'https://www.scienceofpeople.com/small-talk/',
      note: 'Sprawdzone pytania otwierające, które zamieniają sztywną ciszę w luźną rozmowę.'
    }
  },
  {
    id: 8,
    code: 'M08',
    phaseId: 3,
    title: 'Wyłapywanie nitek (Threading) i pytania otwierające',
    subtitle: 'Już nigdy nie poczujesz „o czym teraz gadać?” — naucz się łapać wątki prosto z odpowiedzi rozmówcy.',
    tag: 'Płynność dialogu',
    cheatSheet: {
      coreIdea:
        'Kiedy boisz się ciszy, zamiast słuchać rozmówcy, gorączkowo wymyślasz w głowie następny temat — i dlatego robi się mgła. Technika Conversational Threading (wyłapywanie nitek) uwalnia Cię z tej pułapki: w niemal każdym zdaniu drugiej osoby kryją się 2–3 „nitki” (miejsce, emocja, czynność). Wystarczy złapać jedną z nich i dopytać lub dorzucić krótkie skojarzenie.',
      formulas: [
        {
          label: 'Wyłapanie nitki (1 zdanie = 3 tematy)',
          pattern: '„W weekend byłem z bratem w górach, ale strasznie lało.” → Nitki: [brat] • [góry] • [ulewa]',
          example: 'Łapiesz jedną: „O, gdzie dokładnie byliście?” albo „Haha, czyli klasyczne góry w Polsce — dało się w ogóle gdzieś wyjść?”'
        },
        {
          label: 'Zasada „Odbij + Dorzuć” (zamiast przesłuchania)',
          pattern: 'Krótka reakcja + mikro-skojarzenie o sobie (1 zdanie) + otwarte pytanie',
          example: '„Serio, w Tatrach? Ja ostatnio utknąłem tam w takiej mgle, że nie było widać schroniska. Który szlak wybraliście?”'
        },
        {
          label: '3 złote dopytania, które działają zawsze',
          pattern: '„Jak to się zaczęło?” • „Co było w tym najlepsze?” • „I co zrobiłeś dalej?”',
          example: 'Te 3 pytania sprawiają, że rozmówca sam przechodzi w tryb opowiadania historii i uwielbia z Tobą rozmawiać.'
        }
      ],
      traps: [
        {
          wrong: 'Tryb przesłuchania: pytanie → odpowiedź → zupełnie inne pytanie z innej beczki.',
          right: 'Krótka reakcja na to, co padło + 1 zdanie od siebie + pogłębienie tej samej nitki.',
          why: 'Przeskakiwanie tematów sprawia, że rozmowa jest sztywna. Pogłębianie jednej nitki buduje prawdziwą więź.'
        },
        {
          wrong: 'Odpowiadanie wyłącznie „aha, spoko, fajnie” i oddawanie ciszy.',
          right: 'Powtórzenie 1 ciekawego słowa + ciekawość („Fajnie, że... / A jak to ogarnąłeś?”).',
          why: '„Aha, spoko” brzmi jak zamykanie tematu, nawet jeśli w środku chciałeś gadać dalej.'
        },
        {
          wrong: 'Myślenie w trakcie słuchania wyłącznie o tym, co powiesz za chwilę.',
          right: 'Szukanie 1 słowa-nitki w tym, co właśnie mówi rozmówca.',
          why: 'Skupienie na rozmówcy automatycznie wycisza stres i samo podsuwa temat.'
        }
      ],
      quickScripts: [
        {
          cue: 'Gdy rozmówca rzuci krótkie zdanie o pracy/hobby',
          line: 'O, ciekawie! | A co Cię w ogóle w to wkręciło?',
          note: '„Co Cię w to wkręciło?” to jedno z najbardziej lubianych pytań — ludzie uwielbiają o tym mówić.'
        },
        {
          cue: 'Odbicie + mikro-dodatek od siebie (buduje luz)',
          line: 'Mam dokładnie tak samo — | u mnie najlepiej działa [1 krótki przykład]. | A u Ciebie jak to wygląda?',
          note: 'Dzielisz się kawałkiem siebie (nie przesłuchujesz) i płynnie oddajesz pałeczkę.'
        }
      ]
    },
    mix: [
      {
        id: 'm8_chat_1',
        type: 'chat',
        sender: 'Kolega po weekendzie',
        bubble: 'W sobotę próbowałem pierwszy raz zrobić domowy ramen i wyszedł nawet spoko, tylko kuchnia wyglądała jak pobojowisko.',
        prompt: 'W tym zdaniu są 3 nitki (ramen, pierwszy raz, bałagan). Która odpowiedź używa „Odbij + Dorzuć” najlepiej?',
        options: [
          'Aha, fajnie. A masz jakieś plany na wakacje?',
          'Haha, znam to — u mnie po ambitnym gotowaniu zmywarka chodzi dwa razy. | Z jakiego przepisu robiłeś, bulion gotowałeś od zera?',
          'No spoko, lubię ramen.'
        ],
        answer: 1,
        schema: 'Śmiech + mikro-skojarzenie od siebie + dopytanie o nitkę',
        explanation: 'Reagujesz na humor („pobojowisko”), dorzucasz 1 relatywne zdanie o sobie i chwytasz nitkę „ramen”. Rozmowa płynie lekko i naturalnie!'
      },
      {
        id: 'm8_chat_2',
        type: 'chat',
        sender: 'Koleżanka na studiach / w pracy',
        bubble: 'Zastanawiam się, czy nie zapisać się na ściankę wspinaczkową, bo bieganie mnie już trochę nudzi.',
        prompt: 'Jak pociągnąć rozmowę, żeby druga osoba naprawdę się ożywiła?',
        options: [
          'Ścianka jest spoko.',
          'O, super pomysł! | Co Cię najbardziej kusi w ściance — bardziej jako wyzwanie dla głowy czy żeby się fizycznie wyżyć?',
          'Ja też nie lubię biegać. No ale trzeba się ruszać.'
        ],
        answer: 1,
        schema: 'Entuzjazm + pytanie o motywację/emocję',
        explanation: 'Zamiast zamknąć temat jednym słowem, wchodzisz głębiej w emocję i powód. Ludzie czują, że naprawdę ich słuchasz.'
      },
      {
        id: 'm8_build_1',
        type: 'builder',
        prompt: 'Ułóż 4-krokowy mechanizm „Odbij + Dorzuć” w rozmowie 1-on-1:',
        blocks: [
          'Słuchaj uważnie i wyłap 1 konkretne słowo-nitkę w zdaniu rozmówcy',
          'Zareaguj naturalnie na emocję (uśmiech / „o, nieźle!” / „brzmi intensywnie”)',
          'Dorzuć 1 krótkie skojarzenie od siebie (żeby nie było przesłuchania)',
          'Zadaj 1 lekkie pytanie otwarte (jak? co najbardziej? skąd?)'
        ],
        hint: 'Usłysz nitkę → zareaguj → daj kawałek siebie → dopytaj.',
        why: 'Taki rytm utrzymuje równowagę 50/50 — nie musisz wygłaszać monologów, a rozmówca odbiera Cię jako super rozmówcę.'
      },
      {
        id: 'm8_build_2',
        type: 'builder',
        prompt: 'Rozmówca powiedział: „Właśnie wróciłem z krótkiego wypadu do Gdańska”. Ułóż naturalną kontynuację:',
        blocks: [
          'O, zazdroszczę! (ciepła reakcja)',
          'Uwielbiam klimat nad morzem poza sezonem, kiedy nie ma tłumów. (mikro-skojarzenie)',
          '(krótka pauza)',
          'Trafiłeś na dobrą pogodę, czy typowy wiatr prosto w twarz? (lekkie pytanie)'
        ],
        hint: 'Reakcja → Twoje krótkie skojarzenie → pauza → pytanie z humorem.',
        why: 'Mieszanka własnego zdania i luźnego pytania sprawia, że rozmowa od razu nabiera ciepła i lekkości.'
      },
      {
        id: 'm8_err_1',
        type: 'errorSpot',
        quote: '„— Wróciłem z koncertu. — Aha. A w pracy wszystko ok? — No ok. — A co będziesz jadł na obiad?”',
        prompt: 'Dlaczego ta rozmowa nie klei się i co tu zmienić?',
        options: [
          'Tryb przesłuchania bez łapania nitek. Wystarczyło złapać słowo „koncert”: „O, na kim byłeś? Jak wypadli na żywo?”',
          'Pytania były za długie.',
          'Trzeba było od razu zmienić temat na pogodę.'
        ],
        answer: 0,
        schema: '1 głęboka nitka > 5 powierzchownych pytań',
        explanation: 'Kiedy ignorujesz fajną rzecz, którą ktoś właśnie wspomniał („koncert”), rozmówca czuje, że pytasz z obowiązku. Złapanie nitki natychmiast buduje chemię.'
      },
      {
        id: 'm8_scen_1',
        type: 'scenario',
        prompt: 'Jesteś introwertykiem i czasem w rozmowie czujesz presję, że „musisz cały czas zabawiać innych”. Jak wyłapywanie nitek rozwiązuje ten problem?',
        options: [
          'Pozwala Ci w ogóle nie odzywać się przez całą rozmowę.',
          'Przenosi ciężar rozmowy na ciekawość drugiej osoby — zadając dobre pytania z nitek, mówisz mniej i spokojniej, a rozmówca i tak uważa Cię za świetnego kompana.',
          'Zmusza Cię do zapamiętania 50 gotowych żartów.'
        ],
        answer: 1,
        schema: 'Ciekawość to supermoc introwertyka',
        explanation: 'Badania Harvardu pokazują, że osoby zadające trafne pytania pogłębiające (follow-up) są oceniane jako najbardziej lubiane i charyzmatyczne.'
      }
    ],
    voiceDrill: {
      title: 'Trening refleksu: Wyłap nitkę + 1 zdanie od siebie',
      durationSec: 45,
      focus: 'Płynne przejście: reakcja → krótkie skojarzenie → pytanie',
      prompt: 'Wyobraź sobie, że znajomy właśnie powiedział: „Ostatnio zacząłem uczyć się gotować włoskie makarony, ale ciągle rozgotowuję sos”. Zareaguj na głos z uśmiechem, używając formuły Odbij + Dorzuć.',
      script: 'Haha, | szacun za ambicję — | u mnie z gotowaniem jest dokładnie tak, że [1 krótkie zdanie o sobie]. | A co dokładnie robiłeś ostatnio, | carbonarę czy coś z pomidorami?',
      pacingTip: 'Zrób lekką pauzę po reakcji („Haha,”) — daje to czas na znalezienie skojarzenia bez stresu.',
      checklist: [
        'Zareagowałem z ciepłem na to, co powiedział rozmówca',
        'Dorzuciłem 1 krótkie, naturalne zdanie od siebie',
        'Zadałem konkretne pytanie pogłębiające nitkę (nie zmieniłem tematu)',
        'Utrzymałem spokojne, swobodne tempo głosu'
      ]
    },
    fieldMission: {
      title: 'Złap 1 nitkę i pogłęb ją pytaniem',
      level: 2,
      instruction: 'W dzisiejszej rozmowie wyłap jedno konkretne słowo z odpowiedzi rozmówcy (np. miejsce, plan, film, problem), dorzuć krótką reakcję i zapytaj „jak to się zaczęło?” albo „co było w tym najciekawsze?”.',
      preTip: 'Zamiast planować swój kolejny tekst, po prostu poluj na 1 ciekawe słowo w tym, co właśnie słyszysz.',
      example: '„O, serio wkręciłeś się w [temat]? A co Cię najbardziej w tym zaskoczyło?”',
      suggestedTags: ['rozmowca_dopytal', 'pociagnal_temat', 'rozmowca_sie_usmiechnal']
    },
    externalResource: {
      title: 'Harvard Research & Conversational Threading — moc pytań pogłębiających',
      url: 'https://www.scienceofpeople.com/how-to-keep-a-conversation-going/',
      note: 'Praktyczny przewodnik po technice wyłapywania nitek i naturalnego podtrzymywania rozmowy.'
    }
  },
  {
    id: 9,
    code: 'M09',
    phaseId: 3,
    title: 'Energia rozmowy: Ciepło + Spokój (Mowa ciała i obecność)',
    subtitle: 'Naturalna charyzma to nie głośne ego, tylko połączenie spokoju (kompetencji) z życzliwym ciepłem.',
    tag: 'Charyzma i luz',
    cheatSheet: {
      coreIdea:
        'Psychologia społeczna (Amy Cuddy, Vanessa Van Edwards) pokazuje, że ludzie w pierwszych sekundach oceniają dwa wymiary: **Ciepło** („czy mogę Ci zaufać, czy czuję się przy Tobie swobodnie?”) oraz **Kompetencję/Spokój** („czy masz kontrolę nad sobą?”). Sam chłód brzmi sztywno, samo nadskakiwanie brzmi niepewnie. Naturalny „luz” to dokładnie środek: **spokojne tempo + luźna postawa + życzliwy wzrok**.',
      formulas: [
        {
          label: 'Postawa otwarta (bez kurczenia się)',
          pattern: 'Barki lekko w dół i do tyłu • Ciężar równomiernie na obu stopach • Dłonie widoczne (nie schowane głęboko w kieszeniach)',
          example: 'Gdy zajmujesz normalną, swobodną przestrzeń, układ nerwowy dostaje sygnał „jestem bezpieczny” — łatwiej też nabrać oddechu.'
        },
        {
          label: 'Zasada kontaktu wzrokowego 60/40',
          pattern: 'Gdy słuchasz: patrz spokojnie ~70% czasu • Gdy mówisz: ~50–60% (możesz naturalnie zerknąć w bok myśląc)',
          example: 'Nie musisz wpatrywać się jak laser. Krótkie spojrzenie na początku i na końcu zdania robi 80% roboty.'
        },
        {
          label: 'Powolny, autentyczny uśmiech (Delayed Smile)',
          pattern: 'Patrzysz na osobę → 0,5 s pauzy → dopiero pojawia się ciepły uśmiech',
          example: 'Taki uśmiech wygląda na skierowany specjalnie do tej osoby (a nie przyklejony z nerwów).'
        }
      ],
      traps: [
        {
          wrong: 'Nerwowe kiwanie głową jak sprężynka i mówienie „tak, tak, dokładnie, no tak” co 2 sekundy.',
          right: 'Spokojne, powolne skinienie głową raz na dłuższą myśl + skupiony wzrok.',
          why: 'Szybkie potakiwanie sygnalizuje pośpiech i stres. Wolniejsze ruchy natychmiast podnoszą charyzmę i autorytet.'
        },
        {
          wrong: 'Mylenie „bycia chadem / pewnym siebie” z graniem zimnego i niedostępnego.',
          right: 'Połączenie spokoju (wolne ruchy, pauza) z ciepłem (życzliwość, uśmiech, pamiętanie imienia).',
          why: 'Prawdziwy wysoki status sprawia, że inni czują się przy Tobie dobrze, a nie spięci.'
        },
        {
          wrong: 'Mówienie ze zgarbioną szyją w dół (szczególnie po patrzeniu w telefon).',
          right: 'Wyprostowanie klatki i lekkie cofnięcie głowy nad barki przed odezwaniem się.',
          why: 'Zgarbiona szyja fizycznie uciska przeponę i krtań, pogłębiając spięcie głosu.'
        }
      ],
      quickScripts: [
        {
          cue: 'Przywitanie z ciepłem i spokojem (z użyciem imienia)',
          line: '[Spokojny wzrok → lekki uśmiech] | Hej [Imię], | dobrze Cię widzieć↘.',
          note: 'Użycie imienia drugiej osoby przy powitaniu natychmiast buduje sympatię i obecność.'
        },
        {
          cue: 'Komplement bez podlizywania się (konkretny i luźny)',
          line: 'Swoją drogą, | mega konkretnie to ogarnąłeś dzisiaj↘. | Szacun.',
          note: 'Krótki, szczery komplement zakończony kropką (bez rozwijania w poemat) buduje ogromną sympatię.'
        }
      ]
    },
    mix: [
      {
        id: 'm9_chat_1',
        type: 'chat',
        sender: 'Sytuacja w grupie 4 osób',
        bubble: 'Ktoś właśnie kończy opowiadać historię i wszyscy się śmieją, a potem ktoś pyta o Twoje zdanie.',
        prompt: 'Który zestaw sygnałów mowy ciała najlepiej łączy „Ciepło + Spokój”?',
        options: [
          'Zaczynam mówić natychmiast, garbię się nad stołem i bardzo szybko gestykuluję przy samej twarzy.',
          'Opieram się swobodnie, opuszczam barki, spoglądam po rozmówcach, robię 1 s pauzy i mówię spokojnym tempem z luźnymi gestami na wysokości klatki.',
          'Zakładam ręce mocno na piersi, patrzę w stół i odpowiadam jednym chłodnym słowem.'
        ],
        answer: 1,
        schema: 'Otwarta postawa + wolniejsze gesty + spokojny wzrok',
        explanation: 'Swobodna postawa i gesty na wysokości klatki pokazują otwartość i brak pośpiechu — to wizualny odpowiednik pewnego głosu.'
      },
      {
        id: 'm9_chat_2',
        type: 'chat',
        sender: 'Znajomy po prezentacji / wspólnym zadaniu',
        bubble: 'Uff, dobrze, że już po wszystkim, strasznie się stresowałem.',
        prompt: 'Chcesz dać mu fajny, naturalny feedback, który podbuduje relację (ciepło bez sztuczności). Co mówisz?',
        options: [
          'E tam, nie było tak źle.',
          'Serio? W ogóle nie było widać stresu — | szczególnie ta druga część wyszła Ci super klarownie↘.',
          'No trochę było widać na początku, ale potem spoko.'
        ],
        answer: 1,
        schema: 'Konkretny, szczery feedback = najwyższy poziom ciepła',
        explanation: 'Konkretny komplement („ta druga część wyszła klarownie”) brzmi w 100% szczerze i sprawia, że ludzie bardzo lubią przebywać w Twoim towarzystwie.'
      },
      {
        id: 'm9_build_1',
        type: 'builder',
        prompt: 'Ułóż 4 elementy „Ciepła + Spokoju” przy przywitaniu z kimś:',
        blocks: [
          'Odłóż telefon i wyprostuj na sekundę barki (otwarta klatka)',
          'Złap spokojny kontakt wzrokowy',
          'Dodaj po ułamku sekundy naturalny, ciepły uśmiech',
          'Przywitaj się spokojnym tempem, używając imienia tej osoby'
        ],
        hint: 'Postawa → wzrok → uśmiech → spokojny głos z imieniem.',
        why: 'Zwalniając o ułamek sekundy przy powitaniu, sprawiasz, że druga osoba czuje się zauważona i doceniona.'
      },
      {
        id: 'm9_build_2',
        type: 'builder',
        prompt: 'Ułóż zdrową sekwencję słuchania, która buduje charyzmę bez nerwowości:',
        blocks: [
          'Patrz spokojnie na rozmówcę, rozluźnij szczękę',
          'Zamiast szybko kiwać głową, raz na dłuższe zdanie skinij spokojnie',
          'Pozwól mu dokończyć myśl bez przerywania i dopowiadania za niego',
          'Zrób 0,5 s pauzy i dopiero odpowiedz z uśmiechem'
        ],
        hint: 'Spokojne ciało → brak nerwowego potakiwania → pełne wysłuchanie → pauza przed odpowiedzią.',
        why: 'Charyzmatyczni ludzie nie przerywają i nie spieszą się z reakcją — ich uważne słuchanie działa na innych jak magnes.'
      },
      {
        id: 'm9_err_1',
        type: 'errorSpot',
        quote: '„Gdy tylko ktoś mówi, kiwam szybko głową i co 3 sekundy rzucam: no tak, dokładnie, mhm, tak, żeby wiedział, że słucham.”',
        prompt: 'Jak odbiera to rozmówca i jak to poprawić?',
        options: [
          'Szybkie potakiwanie wygląda na nerwowość albo poganianie („kończ już”). Zastąp je spokojnym wzrokiem i jednym wolnym skinieniem na koniec myśli.',
          'Trzeba potakiwać jeszcze szybciej.',
          'Najlepiej patrzeć w bok, żeby nie stresować rozmówcy.'
        ],
        answer: 0,
        schema: 'Wolniejsze ruchy = większy spokój i status',
        explanation: 'W komunikacji niewerbalnej tempo ruchów przekłada się wprost na postrzeganą pewność siebie.'
      },
      {
        id: 'm9_scen_1',
        type: 'scenario',
        prompt: 'Dlaczego prosta zmiana postawy (barki w dół, wyprostowane plecy, rozluźniony brzuch) pomaga również na płynność mowy?',
        options: [
          'Działa wyłącznie wizualnie, nie ma wpływu na głos.',
          'Odblokowuje przeponę i zdejmuje ucisk z szyi/krtani, dzięki czemu oddech płynie głębiej i łatwiej o miękki start głosu.',
          'Sprawia, że mówisz szybciej.'
        ],
        answer: 1,
        schema: 'Postawa = przestrzeń dla oddechu i głosu',
        explanation: 'Ciało i głos to jeden instrument. Wyprostowana, luźna sylwetka fizycznie ułatwia swobodne mówienie.'
      }
    ],
    voiceDrill: {
      title: 'Głos w postawie otwartej (Ciepło + Spokój)',
      durationSec: 40,
      focus: 'Mówienie na stojąco z rozluźnionymi barkami i użyciem imienia',
      prompt: 'Wstań na 40 sekund (albo usiądź prosto, nie zgarbiony nad ekranem). Opuść barki, uśmiechnij się lekko i wypowiedz na głos 3 krótkie, życzliwe reakcje z wyraźną kropką w dół.',
      script: 'Hej Marek, | fajnie Cię widzieć↘. | Słuchaj, ta rzecz, którą wczoraj podesłałeś, | naprawdę mocno mi pomogła↘. | Dzięki wielkie, | wpadniesz później na chwilę na kawę?',
      pacingTip: 'Poczuj, jak inaczej brzmi głos, gdy stoisz prosto i patrzysz przed siebie zamiast w dół na telefon.',
      checklist: [
        'Stałem lub siedziałem prosto z luźnymi barkami i szyją',
        'W głosie słychać było ciepło (lekki uśmiech) bez przesady',
        'Utrzymałem spokojne tempo bez nerwowego przyspieszania',
        'Zakończyłem zdania oznajmujące wyraźną kropką w dół ↘'
      ]
    },
    fieldMission: {
      title: 'Ciepłe przywitanie z imieniem lub konkretny komplement',
      level: 3,
      instruction: 'Przywitaj się dziś z 1 osobą używając jej imienia z lekkim uśmiechem (bez patrzenia w telefon) ALBO daj komuś jeden krótki, konkretny i szczery komplement zakończony kropką.',
      preTip: 'Nie dodawaj przepraszających wstępów — po prostu powiedz to spokojnie, na luzie i z uśmiechem.',
      example: '„Hej [Imię], | dobrze Cię widzieć. Swoją drogą fajnie wczoraj załatwiłeś tę sprawę.”',
      suggestedTags: ['rozmowca_sie_usmiechnal', 'kontakt_wzrokowy', 'swietny_feedback']
    },
    externalResource: {
      title: 'Vanessa Van Edwards — Cues: Warmth & Competence',
      url: 'https://www.scienceofpeople.com/charisma/',
      note: 'Badania laboratorium Science of People nad połączeniem ciepła i kompetencji w codziennej charyzmie.'
    }
  },
  {
    id: 10,
    code: 'M10',
    phaseId: 4,
    title: 'Homework for Life — jak mieć zawsze o czym opowiadać',
    subtitle: 'Koniec z pustką „nic ciekawego się u mnie nie działo”. Naucz się wyłapywać mikro-historie ze zwykłego dnia.',
    tag: 'Bank historii',
    cheatSheet: {
      coreIdea:
        'Dlaczego w pracy albo przy znajomych wydaje Ci się, że „nie masz o czym opowiadać”? Nie dlatego, że masz nudne życie — tylko dlatego, że mózg natychmiast kasuje drobne sytuacje, zanim zdążysz je docenić. Matthew Dicks (*Storyworthy*) wymyślił genialnie prosty nawyk **Homework for Life**: raz dziennie w 30 sekund zapisujesz **1 najbardziej warty zapamiętania moment dnia**. Zwykłe sytuacje (absurd w sklepie, zabawna pomyłka, małe odkrycie) to najlepszy materiał na luźne rozmowy!',
      formulas: [
        {
          label: 'Pytanie na koniec dnia (30 sekund w Banku Historii)',
          pattern: '„Gdybym musiał opowiedzieć o dzisiejszym dniu 1 rzecz w 30 sekund — co by to było?”',
          example: '„Dziś kierowca autobusu zatrzymał się i poczekał na starszego gościa z zakupami — cały autobus klaskał.”'
        },
        {
          label: 'Co robi dobrą mikro-historię? (Zwykłość + 1 iskra)',
          pattern: 'Nie potrzebujesz skoku ze spadochronem — wystarczy mały absurd, zaskoczenie, lekcja lub śmieszna wpadka',
          example: 'Ludzie 10× bardziej lubią słuchać o tym, jak przypadkiem posoliłeś kawę, niż o idealnych wakacjach z katalogu.'
        },
        {
          label: 'Otwarcie historii w pracy bez niezręczności',
          pattern: '„Nie uwierzycie, co mi się wczoraj przytrafiło...” albo „A propos tego, wczoraj miałem zabawną sytuację...”',
          example: 'Krótkie nawiązanie do tematu rozmowy płynnie wpuszcza Twoją historię bez wrażenia, że się wcinasz.'
        }
      ],
      traps: [
        {
          wrong: 'Czekanie na „epicką przygodę życia”, żeby w ogóle zabrać głos.',
          right: 'Opowiadanie 30-sekundowych, prawdziwych sytuacji z ostatnich 2–3 dni.',
          why: 'Najbardziej lubiani gawędziarze zamieniają drobiazgi (sklep, korek, siłownia, gotowanie) w krótkie, ciepłe obrazki.'
        },
        {
          wrong: 'Odpowiadanie na „co u Ciebie?” jednym słowem: „nic, po staremu”.',
          right: 'Wyciągnięcie 1 świeżego momentu z Banku Historii („W sumie spokojnie, ale wczoraj miałem śmieszną akcję...”).',
          why: '„Nic, po staremu” natychmiast zabija rozmowę. Jeden drobny obrazek od razu uruchamia śmiech i wymianę zdań.'
        },
        {
          wrong: 'Brak zapisywania ciekawych momentów (liczenie na pamięć).',
          right: '1 krótkie zdanie dziennie w zakładce „Bank → Bank Historii”.',
          why: 'Po 10 dniach masz w telefonie gotową listę 10 tematów — przed wyjściem do ludzi rzucasz okiem przez 15 sekund i już wiesz, o czym możesz pogadać.'
        }
      ],
      quickScripts: [
        {
          cue: 'Odpowiedź na „Co u Ciebie?” w pracy (zamiast „po staremu”)',
          line: 'Całkiem dobrze — | wczoraj wieczorem miałem zresztą małą przygodę z [1 rzecz z Banku Historii]↘.',
          note: 'Zatrzymaj się po tej zajawce — jeśli rozmówca jest ciekawy, sam zapyta „o, a co się stało?”.'
        },
        {
          cue: 'Zajawka na 1 zdanie przy kawie',
          line: 'Słuchaj, | odkryłem wczoraj genialny patent na [drobna codzienna rzecz]...',
          note: 'Praktyczne odkrycia i drobne absurdy to złoto w codziennym small talku.'
        }
      ]
    },
    mix: [
      {
        id: 'm10_chat_1',
        type: 'chat',
        sender: 'Kolega w pracy w środę rano',
        bubble: 'Hej, co tam u Ciebie słychać w tym tygodniu?',
        prompt: 'Wczoraj miałeś zabawną sytuację, gdy kurier zostawił paczkę sąsiada o tym samym imieniu. Co odpowiadasz, żeby rozruszać rozmowę?',
        options: [
          'A nic, praca, dom, po staremu.',
          'W sumie spokojnie, | ale wczoraj miałem zabawną akcję z kurierem — | przez pół godziny próbowałem rozgryźć, po co zamówiłem karmę dla kota, skoro nie mam kota↘.',
          'Wszystko ok, a u Ciebie?'
        ],
        answer: 1,
        schema: 'Zwykła codzienność + mały absurd = świetna rozmowa',
        explanation: 'To trwa 8 sekund, wywołuje natychmiastowy uśmiech i sprawia, że rozmówca chce słuchać dalej — bez żadnego udawania!'
      },
      {
        id: 'm10_chat_2',
        type: 'chat',
        sender: 'Znajomi przy stole',
        bubble: 'Rozmawiają o tym, jak ciężko ostatnio o dobrą pizzę w okolicy.',
        prompt: 'Przypomina Ci się wpis z Twojego Banku Historii o Twoim eksperymencie z pieczeniem w domu. Jak naturalnie wejść w rozmowę?',
        options: [
          'Siedzę cicho, bo moja historia nie jest aż tak niesamowita.',
          '„A propos pizzy — | w zeszły piątek stwierdziłem, że sam zrobię lepszą. | Piekarnik przeżył, ale sufit w kuchni prawie nie↘.”',
          'Przerywam w pół słowa i opowiadam 5-minutowy przepis na ciasto.'
        ],
        answer: 1,
        schema: 'Pomost („A propos...”) + 2-zdaniowy obrazek z dystansem',
        explanation: 'Krótki pomost i lekka autoironia natychmiast skupiają uwagę całego stołu, a potem ludzie sami dopytują o szczegóły.'
      },
      {
        id: 'm10_build_1',
        type: 'builder',
        prompt: 'Ułóż 3-krokowy nawyk „Homework for Life”, który buduje Twój Bank Historii:',
        blocks: [
          'Wieczorem zadaj sobie 1 pytanie: „Co dziś było choć trochę inne, zabawne albo zaskakujące?”',
          'Zapisz w Banku Historii 1–2 krótkie zdania (bez pisania wypracowania)',
          'Przed spotkaniem ze znajomymi lub pracą zerknij przez 15 sekund na 2 ostatnie wpisy'
        ],
        hint: 'Zauważenie momentu → krótki zapis → szybkie przypomnienie przed ludźmi.',
        why: 'Mózg w stresie nie pamięta codziennych historii. Zewnętrzny Bank w telefonie natychmiast usuwa pustkę w głowie.'
      },
      {
        id: 'm10_build_2',
        type: 'builder',
        prompt: 'Ułóż lekką odpowiedź na „Jak minął weekend?” z użyciem techniki zajawki:',
        blocks: [
          'Całkiem fajnie, nawet udało się odpocząć.',
          'Najlepszy moment był w niedzielę rano na spacerze —',
          'zobaczyłem gościa wyprowadzającego na smyczy... wielkiego królika↘.',
          'A jak u Ciebie, robiłeś coś ciekawego?'
        ],
        hint: 'Krótka ocena → zajawka momentu → zaskakujący obrazek → pytanie zwrotne.',
        why: 'Jeden konkretny obrazek zostaje w pamięci i od razu nakręca luźny, sympatyczny klimat.'
      },
      {
        id: 'm10_err_1',
        type: 'errorSpot',
        quote: '„Nie mam o czym opowiadać w pracy, bo nie jeżdżę co weekend w Alpy ani nie mam zwariowanego życia.”',
        prompt: 'Dlaczego to jeden z największych mitów o byciu ciekawym rozmówcą?',
        options: [
          'Ludzie najbardziej lubią historie, z którymi mogą się utożsamić (drobne wpadki, śmieszne obserwacje, małe odkrycia) — nie przechwałki z egzotycznych wypraw.',
          'Rzeczywiście, ciekawe są tylko historie z dalekich podróży.',
          'W pracy lepiej w ogóle nie rozmawiać o prywatnych drobiazgach.'
        ],
        answer: 0,
        schema: 'Bliskość i humor > wielkie przygody',
        explanation: 'Drobna, dobrze opowiedziana wpadka w sklepie czy zabawne odkrycie budzi 10× więcej ciepła i śmiechu niż chwalenie się wielkimi wyczynami.'
      },
      {
        id: 'm10_scen_1',
        type: 'scenario',
        prompt: 'Czym różni się „zajawka historii” od „długiego monologu”?',
        options: [
          'Zajawka trwa 1–2 zdania i daje słuchaczowi wybór, czy chce dopytać — dzięki temu nigdy nie czujesz, że kogoś zanudzasz.',
          'Zajawka nie ma żadnego zakończenia.',
          'Monolog jest zawsze ciekawszy, bo zawiera wszystkie szczegóły.'
        ],
        answer: 0,
        schema: 'Testuj zainteresowanie krótką zajawką',
        explanation: 'Gdy rzucasz 1–2 zdania i widzisz uśmiech albo pytanie „serio? i co dalej?”, dostajesz zielone światło i mówisz na pełnym luzie!'
      }
    ],
    voiceDrill: {
      title: 'Twoja pierwsza 30-sekundowa mikro-historia',
      durationSec: 40,
      focus: '1 drobna sytuacja z ostatnich 3 dni + obraz zamiast raportu',
      prompt: 'Pomyśl o jednej małej, prawdziwej sytuacji z ostatnich dni (zabawna wpadka, fajne odkrycie, ciekawa obserwacja) i opowiedz ją w 30 sekund jak koledze przy kawie. Potem dodaj ją do Banku Historii!',
      script: 'Słuchaj, | wczoraj miałem drobną, ale całkiem zabawną akcję. | [1 zdanie: gdzie byłeś i co robiłeś]. | Nagle [1 zdanie: co się stało / zaskoczyło]. | Skończyło się na tym, że [1 zdanie puenty↘].',
      pacingTip: 'Zwolnij tuż przed momentem zaskoczenia („Nagle...”) — pauza robi połowę efektu komediowego!',
      checklist: [
        'Wybrałem prawdziwą, codzienną sytuację (bez czekania na wielką przygodę)',
        'Zmieściłem całość w konkretnych 25–40 sekundach',
        'Zrobiłem krótką pauzę przed najważniejszym momentem',
        'Wpisałem ten moment do zakładki Bank → Bank Historii'
      ]
    },
    fieldMission: {
      title: 'Zamiast „po staremu” — 1 mały moment z Banku Historii',
      level: 3,
      instruction: 'Gdy dziś ktoś zapyta Cię „co u Ciebie?” albo „jak dzień/weekend?”, zamiast powiedzieć „nic, po staremu”, rzuć 2-zdaniową zajawkę 1 konkretnego momentu z ostatnich dni.',
      preTip: 'Jeśli osoba dopyta — opowiedz resztę w 20 sekund. Jeśli tylko się uśmiechnie — to już jest super pozytywny feedback!',
      example: '„W sumie dobrze, | tylko wczoraj przez 20 minut szukałem kluczy, które cały czas miałem w kieszeni kurtki↘.”',
      suggestedTags: ['rozmowca_sie_usmiechnal', 'rozmowca_dopytal', 'swietny_feedback']
    },
    externalResource: {
      title: 'Matthew Dicks — Storyworthy & Homework for Life (Think Fast Talk Smart)',
      url: 'https://podcasts.apple.com/us/podcast/168-how-story-can-change-everything-in-your-career/id1494989268?i=1000676659425&uo=4',
      note: 'Rozmowa Matta Abrahamsa z Matthew Dicksem o tym, jak zauważać i opowiadać historie ze zwykłego dnia.'
    }
  },
  {
    id: 11,
    code: 'M11',
    phaseId: 4,
    title: 'Struktura wciągającej historii (Haczyk → Kontrast → Zwrot → Puenta)',
    subtitle: 'Jak zamienić chaotyczną relację w historię, której ludzie słuchają z zaciekawieniem do ostatniego słowa.',
    tag: 'Storytelling',
    cheatSheet: {
      coreIdea:
        'Dlaczego niektóre historie nudzą, a inne wciągają od pierwszego zdania? Nudne to **raport chronologiczny** („Wstałem, ubrałem się, wsiadłem w autobus, wysiadłem...”). Wciągające zaczynają się **od razu w scenie**, mają **kontrast/napięcie** (czego się spodziewałeś vs co się stało) i kończą się **krótką, czystą puentą** (bez ciągnięcia po zakończeniu).',
      formulas: [
        {
          label: 'Szkielet 45-sekundowej historii (H-K-Z-P)',
          pattern: '1. Haczyk/Scena (tu i teraz) → 2. Kontrast/Problem → 3. Moment zwrotny (pauza!) → 4. Krótka puenta',
          example: '„Wchodzę wczoraj na siłownię pewien, że zrobię życiówkę (H). | Już przy szatni orientuję się, że zamiast butów spakowałem... dwie różne klapki (K). | Stwierdziłem, że trudno, idę w skarpetkach na matę (Z). | I szczerze? To był najlepszy trening w tym miesiącu↘ (P).”'
        },
        {
          label: 'Zasada „Wchodź późno, wychodź wcześnie”',
          pattern: 'Wytnij cały dojazd i zbędne daty — zacznij 10 sekund przed tym, co ciekawe, i skończ zaraz po puencie',
          example: 'Zamiast „To było w zeszły wtorek albo środę, nie pamiętam...” → „Stoję przy kasie w Biedronce...”'
        },
        {
          label: 'Czas teraźniejszy + krótki cytat (ożywia obraz)',
          pattern: '„Wchodzę... patrzę... a on mówi: «Serio?»” działa 3× mocniej niż suchy opis w czasie przeszłym',
          example: 'Drobny dialog w historii automatycznie zmienia intonację Twojego głosu i przykuwa uwagę słuchaczy.'
        }
      ],
      traps: [
        {
          wrong: 'Poprawianie nieistotnych szczegółów („to było w czwartek... nie, czekaj, w środę, bo w czwartek padało...”).',
          right: '„Parę dni temu...” i lecisz od razu do sceny.',
          why: 'Słuchacza w ogóle nie obchodzi, czy to był wtorek czy środa. Zatrzymywanie się na detalach zabija tempo i podnosi chaos.'
        },
        {
          wrong: 'Zdradzanie puenty w pierwszym zdaniu („Opowiem Wam, jak rozbiłem telefon w kałuży”).',
          right: 'Zostawienie małego napięcia („Nie uwierzysz, co zrobiłem z nowym telefonem w 5 minut po wyjściu ze sklepu...”).',
          why: 'Kiedy zdradzisz finał na początku, mózg słuchacza nie ma już zagadki do rozwiązania.'
        },
        {
          wrong: 'Tłumaczenie swojej puenty po fakcie („no i dlatego właśnie było to śmieszne, rozumiecie...”).',
          right: 'Powiedz puentę, zrób kropkę w dół i uśmiechnij się — daj ludziom 2 sekundy na reakcję.',
          why: 'Najlepsze puenty wybrzmiewają w krótkiej ciszy zaraz po nich.'
        }
      ],
      quickScripts: [
        {
          cue: 'Wejście prosto w scenę (czas teraźniejszy)',
          line: 'Wyobraź sobie taką scenę: | wchodzę rano do biura z dwiema kawami, | otwieram drzwi łokciem...',
          note: '„Wyobraź sobie...” natychmiast uruchamia kino w głowie słuchacza.'
        },
        {
          cue: 'Pauza przed zwrotem akcji',
          line: 'Byłem pewien, że to koniec. | [pauza 1,5 s] | A potem podszedł ten gość i powiedział jedno zdanie...',
          note: 'Krótka pauza tuż przed zwrotem to ulubiony trik prezenterów i mistrzów storytellingu.'
        }
      ]
    },
    mix: [
      {
        id: 'm11_chat_1',
        type: 'chat',
        sender: 'Ekipa na kawie / spotkaniu',
        bubble: 'Opowiadaj, jak było na tym wyjeździe w góry!',
        prompt: 'Chcesz opowiedzieć 1 krótką, wciągającą historię zamiast nudnego „byliśmy w hotelu, jedliśmy jajecznicę, było fajnie”. Który początek wciągnie ich najbardziej?',
        options: [
          'No więc wyjechaliśmy w piątek o 6:15, chociaż mieliśmy o 6:00, potem staliśmy w korku pod Krakowem...',
          'Wyjazd ogólnie super, | ale najlepsza akcja była na szlaku: | idziemy w totalnej mgle, myślimy że zabłądziliśmy, | aż nagle 3 metry przed nami wyrasta schronisko i zapach szarlotki↘.',
          'Było bardzo fajnie, piękne widoki, polecam każdemu.'
        ],
        answer: 1,
        schema: 'Wejdź późno (prosto w scenę) + kontrast + zmysłowy detal',
        explanation: 'Wycięcie korka pod Krakowem i wejście od razu w mgłę + zapach szarlotki tworzy film w głowie słuchacza w 10 sekund.'
      },
      {
        id: 'm11_chat_2',
        type: 'chat',
        sender: 'Rozmowa 1-on-1',
        bubble: 'I co się wtedy stało?!',
        prompt: 'Zbliżasz się do najlepszego punktu swojej historii (zwrotu akcji). Jak użyć głosu i tempa?',
        options: [
          'Przyspieszam maksymalnie, żeby szybko skończyć.',
          'Zwalniam, robię krótką pauzę tuż przed zwrotem i mówię puentę spokojnie z kropką w dół↘.',
          'Ściszam głos tak mocno, że prawie nic nie słychać.'
        ],
        answer: 1,
        schema: 'Zwolnienie + pauza = reflektor na puentę',
        explanation: 'Kiedy przyspieszasz ze stresu, słuchacz gubi najlepszy moment. Spokojna pauza podbija napięcie i daje Ci pełny luz oddechowy.'
      },
      {
        id: 'm11_build_1',
        type: 'builder',
        prompt: 'Ułóż 4 klocki dobrej 45-sekundowej historii we właściwej kolejności (H-K-Z-P):',
        blocks: [
          'Haczyk/Scena: „Stoję rano na przystanku z pełnym kubkiem kawy, pierwszy dzień w nowej koszuli.”',
          'Kontrast/Problem: „Nagle mój autobus podjeżdża 3 minuty wcześniej — ruszam biegiem, ale potykam się o krawężnik.”',
          'Zwrot (pauza!): „(pauza) Złapałem równowagę jak akrobata, nie rozlałem ani kropli — i wbiłem do środka.”',
          'Puenta: „Kierowca tylko pokazał kciuk w górę i powiedział: «Dziesięć na dziesięć»↘.”'
        ],
        hint: 'Scena startowa → problem/napięcie → moment zwrotny → krótki cytat na puentę.',
        why: 'Taka historia trwa 20 sekund, ma napięcie, obraz i cytat na koniec — ludzie będą się śmiać i pytać dalej.'
      },
      {
        id: 'm11_build_2',
        type: 'builder',
        prompt: 'Ułóż 3 zasady cięcia chaosu ze swoich opowieści:',
        blocks: [
          'Wytnij zbędne daty i dojazd („to było w czwartek czy piątek...”) — zacznij w scenie',
          'Zbuduj 1 wyraźny kontrast: czego się spodziewałeś vs co się wydarzyło',
          'Zakończ zaraz po puencie bez dopowiadania „no więc tak to było”'
        ],
        hint: 'Wejdź późno → pokaż kontrast → wyjdź wcześnie.',
        why: 'Cięcie zbędnego tłuszczu sprawia, że nawet prosta anegdota brzmi jak opowieść zawodowego mówcy.'
      },
      {
        id: 'm11_err_1',
        type: 'errorSpot',
        quote: '„To było w zeszły wtorek — a nie, czekaj, we wtorek byłem u dentysty, więc w środę, chociaż mój kolega mówi, że w czwartek...”',
        prompt: 'Co natychmiast zabija energię tej historii?',
        options: [
          'Ugrzęźnięcie w nieistotnych datach i dygresjach. Powiedz po prostu „Kilka dni temu...” i wejdź od razu w wydarzenie.',
          'Za mało szczegółów o wizycie u dentysty.',
          'Zbyt szybkie przejście do puenty.'
        ],
        answer: 0,
        schema: '„Kilka dni temu...” ratuje każdą historię przed chaosem',
        explanation: 'Drobiazgowa weryfikacja dat to wróg storytellingu. Jedno „Ostatnio...” pozwala Ci ruszyć płynnie od pierwszego zdania.'
      },
      {
        id: 'm11_scen_1',
        type: 'scenario',
        prompt: 'Dlaczego wstawienie krótkiego dialogu („a on patrzy na mnie i mówi: ...”) podnosi jakość Twojej opowieści?',
        options: [
          'Bo wydłuża historię o 5 minut.',
          'Bo naturalnie zmienia melodię głosu (koniec monotonii) i przenosi słuchacza w sam środek sceny.',
          'Bo pozwala uniknąć kontaktu wzrokowego.'
        ],
        answer: 1,
        schema: 'Dialog w historii = naturalna melodia głosu',
        explanation: 'Kiedy cytujesz czyjąś krótką reakcję, Twój głos sam staje się bardziej ekspresyjny i żywy — bez sztucznego aktorstwa.'
      }
    ],
    voiceDrill: {
      title: 'Historia w 45 sekund (Haczyk → Kontrast → Zwrot → Puenta)',
      durationSec: 50,
      focus: 'Wejście w scenę + pauza przed zwrotem + czysta puenta',
      prompt: 'Weź jedną sytuację ze swojego Banku Historii (albo przypomnij sobie zabawną wpadkę/zaskoczenie) i opowiedz ją w 4 krótkich krokach. Użyj czasu teraźniejszego i 1 krótkiego cytatu!',
      script: 'Wyobraź sobie taką akcję: | [Scena — gdzie jesteś i czego się spodziewasz]. | Wszystko idzie spoko, aż nagle [Problem / Kontrast]. | [Pauza 1,5 s] | I wtedy [Zwrot akcji]. | Koniec końców [Krótka puenta↘].',
      pacingTip: 'Nie poprawiaj dat w trakcie! Pilnuj tylko jednej rzeczy: wyraźnej pauzy przed zwrotem i czystej kropki na końcu.',
      checklist: [
        'Wszedłem od razu w scenę (bez „to było w czwartek albo środę...”)',
        'Był wyraźny kontrast między oczekiwaniem a tym, co się stało',
        'Zrobiłem pauzę przed zwrotem / puentą',
        'Wylądowałem czysto na puencie bez dopowiadania „no i tyle”'
      ]
    },
    fieldMission: {
      title: 'Opowiedz 1 krótką historię z Banku (H-K-Z-P)',
      level: 4,
      instruction: 'W rozmowie ze znajomym, w pracy albo przy obiedzie — opowiedz jedną 30–45 sekundową historię ze swojego Banku Historii, wchodząc od razu w scenę i robiąc pauzę przed puentą.',
      preTip: 'Obserwuj reakcję słuchacza po puencie (uśmiech, śmiech, dopytanie) i zapisz ją potem w Dzienniku Wygranych!',
      example: '„A propos tego — ostatnio miałem śmieszną akcję...” → [Scena → Problem → Pauza → Puenta↘].',
      suggestedTags: ['rozmowca_sie_usmiechnal', 'rozmowca_dopytal', 'swietny_feedback']
    },
    externalResource: {
      title: 'Tomasz Kammel — Jak opowiadać, żeby ludzie słuchali',
      url: 'https://www.youtube.com/watch?v=-__usLrLy98',
      note: 'Praktyczne zasady przyciągania uwagi, budowania historii i mówienia z lekkością w codziennych rozmowach.'
    }
  },
  {
    id: 12,
    code: 'M12',
    phaseId: 4,
    title: 'Luz pod presją — grupa, docinki i zbieranie pozytywnego feedbacku',
    subtitle: 'Jak zabierać głos w większej grupie, obracać potknięcia w pewność siebie i utrwalać nową tożsamość mówcy.',
    tag: 'Pełny luz',
    cheatSheet: {
      coreIdea:
        'Ostatnia bariera to rozmowa w większej grupie, żartobliwe docinki albo momenty, kiedy nagle wszystkie oczy patrzą na Ciebie. Prawdziwy luz nie oznacza braku stresu — oznacza umiejętność **niewalenia sobie samobója w głowie**, reagowania z uśmiechem na przekomarzanie i świadomego **zbierania pozytywnego feedbacku**, który krok po kroku nadpisuje dawne szkolne przekonania.',
      formulas: [
        {
          label: 'Wejście w rozmowę grupową (3 sekundy)',
          pattern: 'Złap wzrok 1 przyjaznej osoby → lekki gest dłonią → krótki pomost („A wiesz co jest ciekawe...”) → 1 myśl',
          example: 'W grupie nie musisz mówić „do wszystkich” naraz — mów na zmianę do 1 konkretnej osoby przez 2–3 sekundy, potem przenieś wzrok na kolejną.'
        },
        {
          label: 'Reakcja na żartobliwą docinkę („Zgódź się i przerysuj”)',
          pattern: 'Zamiast sztywnej obrony → lekki uśmiech + podbicie żartu o 20%',
          example: 'Ktoś żartuje: „O, znowu z kawą!” → Ty z uśmiechem: „Bez trzeciej przed południem w ogóle nie uruchamiam systemu↘.”'
        },
        {
          label: 'Pętla Pozytywnego Feedbacku (nadpisywanie nawyków)',
          pattern: 'Po każdej fajnej interakcji nazwij 1 konkretny dowód: „Uśmiechnął się”, „Dopytała”, „Było lekko mimo bloku”',
          example: 'Mózg naturalnie pamięta 1 wpadkę mocniej niż 5 sukcesów. Dziennik Wygranych przywraca równowagę faktom.'
        }
      ],
      traps: [
        {
          wrong: 'Sztywne tłumaczenie się i bronienie w reakcji na niewinną żartobliwą docinkę.',
          right: 'Dystans, uśmiech i lekkie podbicie żartu.',
          why: 'Przekomarzanie to w grupach często test luzu i oznaka sympatii. Uśmiech i dystans natychmiast budują status.'
        },
        {
          wrong: 'Wycofanie się na 30 minut w grupie, bo „nie było idealnego momentu, żeby się odezwać”.',
          right: 'Wrzucenie 1 krótkiego komentarza albo pytania już w pierwszych 5 minutach spotkania.',
          why: 'Im dłużej milczysz w grupie, tym wyższa staje się psychologiczna ściana. Jedno małe zdanie na początku całkowicie ją zburzy.'
        },
        {
          wrong: 'Roztrząsanie po spotkaniu jednego drobnego zacięcia i ignorowanie 20 minut świetnej rozmowy.',
          right: 'Krótkie zapisanie 1 pozytywnego momentu z rozmowy w Dzienniku Wygranych.',
          why: 'Pewność siebie buduje się z realnych wspomnień sukcesu, które świadomie utrwaliłeś.'
        }
      ],
      quickScripts: [
        {
          cue: 'Wejście w pierwszych 5 minutach spotkania grupowego',
          line: 'O, | mam dokładnie podobne doświadczenie — | ostatnio [1 krótkie zdanie]↘.',
          note: 'Krótka obecność na starcie od razu ustawia Cię jako pełnoprawnego uczestnika rozmowy.'
        },
        {
          cue: 'Gdy ktoś przerwie Ci w grupie (spokojny powrót bez złości)',
          line: '[Spokojnie dajesz mu skończyć, potem z uśmiechem]: | Dokładnie — | a kończąc tamten wątek, chodziło mi jeszcze o [puenta]↘.',
          note: 'Zero irytacji, pełna kultura i spokojne dokończenie własnej myśli = czysty spokój i wysoki status.'
        }
      ]
    },
    mix: [
      {
        id: 'm12_chat_1',
        type: 'chat',
        sender: 'Znajomy w grupie (żartobliwa docinka)',
        bubble: 'Oho, dzisiaj punktualnie co do minuty — chyba święto jakieś!',
        prompt: 'Jak zareagować z największym luzem i dystansem, żeby cała grupa się uśmiechnęła?',
        options: [
          'Zaczynam się tłumaczyć: „Ale ja przecież zwykle nie spóźniam się aż tak bardzo, ostatnio tylko korki były...”',
          'Lekki uśmiech: „Raz w kwartale muszę podbić statystyki, żebyście nie przywykli za bardzo↘.”',
          'Mówię sztywno „No tak wyszło” i patrzę w podłogę.'
        ],
        answer: 1,
        schema: 'Zgódź się + podbij żart z uśmiechem = luz i status',
        explanation: 'Sztywna obrona daje sygnał napięcia. Lekkie podbicie żartu pokazuje, że masz do siebie zdrowy dystans — ludzie natychmiast to szanują.'
      },
      {
        id: 'm12_chat_2',
        type: 'chat',
        sender: 'Rozmowa w 5-osobowej ekipie',
        bubble: 'Rozmawiacie od 15 minut. Jeszcze prawie się nie odzywałeś i czujesz, że coraz trudniej się wtrącić.',
        prompt: 'Jaki jest najprostszy, najniżej-stresowy sposób, żeby wejść w rozmowę grupową?',
        options: [
          'Czekam, aż zapadnie totalna cisza i wygłaszam długie przemówienie.',
          'Wyłapuję 1 nitkę z wypowiedzi osoby obok, łapię z nią wzrok i wrzucam 1 krótkie pytanie albo 1-zdaniową reakcję.',
          'Wyjmuję telefon, żeby wyglądać na zajętego.'
        ],
        answer: 1,
        schema: '1 małe pytanie lub 1-zdaniowa reakcja przełamuje ciszę w grupie',
        explanation: 'Nie musisz przejmować całej sceny. Jedno celne zdanie lub pytanie skierowane do jednej osoby od razu włącza Cię w środek rozmowy.'
      },
      {
        id: 'm12_build_1',
        type: 'builder',
        prompt: 'Ułóż 4 kroki zabierania głosu w grupie bez przytłoczenia spojrzeniami:',
        blocks: [
          'Odezwi się 1 krótkim zdaniem już w pierwszych 5 minutach (zanim urośnie bariera)',
          'Zamiast mówić „w powietrze”, mów przez 3 sekundy do 1 przyjaznej twarzy, potem do kolejnej',
          'Użyj prostego szkieletu (1 teza + 1 konkret + kropka w dół)',
          'Po skończeniu uśmiechnij się i spokojnie oddaj uwagę grupie'
        ],
        hint: 'Szybkie wejście → wzrok 1-na-1 → krótka struktura → spokojne lądowanie.',
        why: 'Mówienie do jednej osoby naraz zamienia stresującą „grupę” w serię luźnych mikro-rozmów 1-on-1.'
      },
      {
        id: 'm12_build_2',
        type: 'builder',
        prompt: 'Ułóż zdrowy nawyk podsumowania rozmowy po powrocie do domu:',
        blocks: [
          'Zauważ 1 konkretną pozytywną reakcję rozmówcy (uśmiech, śmiech, pytanie)',
          'Jeśli zdarzyło się potknięcie — potraktuj je jako zwykłą powtórkę na siłowni, nie porażkę',
          'Zapisz 1 małe zwycięstwo w Dzienniku Wygranych w aplikacji',
          'Wybierz 1 mikro-rzecz, którą powtórzysz z luzem jutro'
        ],
        hint: 'Pozytywny fakt → brak samobiczowania → zapis dowodu → mały krok na jutro.',
        why: 'Zapisując dowody z realnych rozmów, realnie budujesz nową, pewną siebie tożsamość.'
      },
      {
        id: 'm12_err_1',
        type: 'errorSpot',
        quote: '„Całe spotkanie poszło dobrze i ludzie się śmiali z mojej historii, ale raz zaciąłem się na jednym słowie — więc ogólnie masakra.”',
        prompt: 'Jaki błąd poznawczy tu działa i jak go skorygować?',
        options: [
          'Filtr negatywny (1 potknięcie przekreśla 99% sukcesu). Korekta: ludzie zapamiętali śmiech i dobrą historię, a nie 1-sekundowe zacięcie.',
          'Faktycznie jedno zacięcie psuje całą 30-minutową rozmowę.',
          'Trzeba unikać opowiadania historii w grupie.'
        ],
        answer: 0,
        schema: 'Fakty > stary filtr negatywny ze szkoły',
        explanation: 'To, co Ty analizujesz przez 2 godziny, rozmówcy zapominają po 5 sekundach — zapamiętują natomiast, jak się przy Tobie czuli.'
      },
      {
        id: 'm12_scen_1',
        type: 'scenario',
        prompt: 'Co najbardziej odróżnia osobę z naturalnym luzem i charyzmą od osoby udającej pewność siebie?',
        options: [
          'Idealnie płynna mowa bez ani jednej pauzy i najgłośniejszy głos w pokoju.',
          'Spokój z własnymi niedoskonałościami, brak pośpiechu, dystans do siebie i szczere zainteresowanie drugim człowiekiem.',
          'Wygłaszanie jak najdłuższych monologów na każdy temat.'
        ],
        answer: 1,
        schema: 'Prawdziwy luz = spokój + obecność + dystans do siebie',
        explanation: 'Kiedy nie musisz niczego nikomu udowadniać, spada napięcie w ciele, oddech płynie swobodnie, a ludzie sami ciągną do Twojej energii.'
      }
    ],
    voiceDrill: {
      title: 'Symulacja wejścia w grupę + reakcja z dystansem',
      durationSec: 45,
      focus: 'Swobodna energia, uśmiech w głosie, zero defensywy',
      prompt: 'Przećwicz na głos dwa krótkie wejścia grupowe: (1) lekkie odbicie żartobliwej docinki z uśmiechem, (2) 20-sekundowe zabranie głosu z własną opinią i kropką w dół.',
      script: '1) [Z uśmiechem]: Haha, | raz w miesiącu muszę trzymać wysoki poziom, | żebyście nie zapomnieli↘.\n2) [Do grupy, spokojnym tempem]: A wiesz, co mi się w tym najbardziej podoba? | [1 konkret]↘. | Ostatnio miałem podobną sytuację i serio zadziałało bez problemu↘.',
      pacingTip: 'Wyobraź sobie, że mówisz do dwóch życzliwych znajomych — przenieś wzrok z lewej na prawą między zdaniami.',
      checklist: [
        'Reakcja na żart brzmiała lekko i z dystansem (bez tłumaczenia się)',
        'Mówiłem spokojnym tempem z wyraźnymi pauzami',
        'Przenosiłem wzrok (jak w grupie) zamiast patrzeć w jeden punkt',
        'Zapisałem dzisiejszą próbkę i porównałem ją ze swoją pierwszą próbką!'
      ]
    },
    fieldMission: {
      title: 'Pierwszy głos w grupie (w pierwszych 5 minutach)',
      level: 4,
      instruction: 'Na spotkaniu w pracy, na uczelni albo w gronie znajomych — odezwij się świadomie choć jednym krótkim pytaniem lub komentarzem w pierwszych 5 minutach, zanim urośnie bariera ciszy.',
      preTip: 'Po spotkaniu wejdź w Bank → Wygrane i zapisz minimum 1 dobrą reakcję ludzi!',
      example: '„O, dokładnie tak samo miałem ostatnio — jak to finalnie rozwiązaliście?”',
      suggestedTags: ['swietny_feedback', 'pociagnal_temat', 'luz_mimo_zaciecia']
    },
    externalResource: {
      title: 'ASHA — Fluency Disorders & pewność komunikacji u dorosłych',
      url: 'https://www.asha.org/practice-portal/clinical-topics/fluency-disorders/',
      note: 'Przegląd klinicznych zasad budowania swobodnej komunikacji i obniżania lęku przed mówieniem.'
    }
  }
];

// Katalog technik artystycznych, część 1: nr 1–41 (G1 Czas i ruch, G2 Nakładanie i łączenie, G3 Przed obiektywem i optyka)
window.TECHNIKI = (window.TECHNIKI || []).concat([

  // ===================== G1. Czas i ruch =====================
  {
    nr: 1, id: 'dlugi-czas', g: 'G1', name: 'Długi czas',
    short: 'Ruch zamienia się w gładkość: woda robi się mleczna, chmury ciągną smugi, a nieruchome rzeczy zostają ostre.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'BULB + filtr ND', T: 'Pro do 30 s', A: 'B + wężyk, korekta czasu' },
    level: 1,
    gear: ['statyw', 'filtr ND (6–10 stopni)', 'pilot z blokadą'],
    co: 'Migawka jest otwarta od kilku sekund do kilku minut. Wszystko, co się porusza, rozmazuje się wzdłuż swojej drogi: fale zlewają się w mgiełkę, chmury ciągną smugi z wiatrem. Skały i budynki zostają ostre, bo przez cały czas trafiają w te same piksele.',
    dlaczego: 'Matryca zbiera światło przez cały czas otwarcia migawki, a każdy piksel zapisuje <b>uśrednione</b> światło z tego okresu. Fala, która raz jest w danym miejscu, a raz nie, daje w pikselu wartość pośrednią, stąd mleczna gładkość. To jak długi pogłos w muzyce: pojedyncze nuty zlewają się w jedną plamę dźwięku. Filtr ND to „ściszacz” światła, a każdy jego stopień to podwojenie czasu: ND 10 stopni zamienia 1/30 s w ok. 30 s. Na filmie przy długich czasach dochodzi <b>efekt Schwarzschilda</b>: emulsja reaguje coraz słabiej, więc czas trzeba wydłużyć bardziej, niż wynika z pomiaru.',
    ops: [1, 5],
    sony: [
      'Statyw, tryb M, Minolta 28 mm, przysłona f/8–f/11 ustawiona pierścieniem, ISO 100.',
      'Ostrość bez filtra: MF z peakingiem i powiększeniem (Focus Magnifier; MF Assist z Minoltą na adapterze sam się nie włączy), potem nie ruszaj pierścienia.',
      'Zmierz ekspozycję bez filtra (np. 1/30 s), nakręć ND i wydłuż czas o tyle stopni, ile ma filtr. Powyżej 30 s przekręć pokrętło czasu za 30" na BULB.',
      'Do 30 s wyzwalaj samowyzwalaczem 2 s, w BULB pilotem przewodowym z blokadą spustu i stoperem w telefonie. Stabilizacji nie ma ani w a6300, ani w Minolcie, więc nic nie trzeba wyłączać.',
      'Long Exposure NR włączony przy pojedynczych zdjęciach: po naświetleniu aparat robi drugą, „ciemną” klatkę tej samej długości i odejmuje gorące piksele, więc czekasz drugie tyle. Przy seriach wyłącz.',
      'Sprawdź histogram: jasne niebo łatwo przepalić.'
    ],
    phone: [
      'Tryb Pro, telefon na statywie z uchwytem, obiektyw 1×, zapis RAW.',
      'ISO 50, czas 2–30 s. Przysłony w telefonie nie zmienisz, więc w dzień potrzebny jest filtr ND na klips.',
      'Ostrość ręczna (MF), samowyzwalacz 2–3 s.',
      'Bez statywu: zdjęcie z Motion Photo, potem w Galerii efekt długiej ekspozycji (sprawdź w menu Galerii).'
    ],
    analog: [
      'Statyw, wężyk z blokadą, migawka na B.',
      'Zmierz światłomierzem bez filtra i dodaj stopnie ND.',
      'Powyżej ok. 1 s sprawdź kartę filmu (Schwarzschild): dla wielu negatywów cz-b 10 s z pomiaru to w praktyce 20–30 s.',
      'Kolorowe filmy przy długich czasach mogą dostać dominanty; negatyw wybacza więcej niż slajd.'
    ],
    edycja: 'Filtry ND często dają zimną lub purpurową dominantę: popraw balans bieli w Camera Raw pipetą na neutralnym kamieniu lub betonie. Kontrast lokalny (Texture, Clarity) dodawaj pędzlem tylko na skały, nie na wodę.',
    pulapki: [
      'Przez gęsty ND prawie nie da się ostrzyć ani kadrować; zrób to przed nakręceniem filtra.',
      'Wiatr porusza statywem; obciąż go torbą i nie wysuwaj kolumny centralnej.',
      'Tanie ND przy 28 mm dają winietę i nierówną dominantę kolorystyczną.'
    ],
    lessons: [4, 36], sim: 45
  },

  {
    nr: 2, id: 'duchy-w-tlumie', g: 'G1', name: 'Duchy w tłumie',
    short: 'Ludzie w ruchu znikają albo zostają półprzezroczystymi duchami, a to, co stało, jest ostre.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'ND + 10–60 s', T: 'Pro 30 s + ND', A: 'ND, B, korekta filmu' },
    level: 1,
    gear: ['statyw', 'filtr ND 10 stopni', 'pilot z blokadą'],
    co: 'W ruchliwym miejscu robisz zdjęcie z czasem kilkudziesięciu sekund. Kto szedł, zostawia ledwo widoczną smugę albo znika. Kto stał kilka sekund, robi się półprzezroczysty, a kto stał cały czas, wygląda normalnie.',
    dlaczego: 'Każdy piksel to średnia z całego czasu naświetlania. Przechodzień zasłania dany punkt przez ułamek sekundy z trzydziestu, więc jego „głos” w średniej jest cichy, a tło gra przez resztę czasu i wygrywa. To jak chór: śpiewak, który zaśpiewa jedną nutę i wyjdzie, ginie w brzmieniu całości. Im dłuższy czas w porównaniu z tym, jak długo ktoś stoi w jednym miejscu, tym bardziej znika.',
    ops: [5, 1],
    sony: [
      'Statyw, tryb M, Minolta 28 mm, f/11, ISO 100, RAW.',
      'MF z peakingiem na tło, zanim założysz filtr.',
      'ND 10 stopni; w dzień przy f/11 daje to zwykle 15–60 s. Do 30 s samowyzwalacz 2 s, dłużej BULB z pilotem z blokadą.',
      'Long Exposure NR włączony (pojedyncze zdjęcie).',
      'Bez ND: seria i mediana (technika 3) albo średnia (technika 4).'
    ],
    phone: [
      'Tryb Pro na statywie, ISO 50, czas 10–30 s; w dzień tylko z ND na klips, inaczej przepał.',
      'O zmierzchu filtr niepotrzebny: 10–30 s wystarcza.',
      'Szybka namiastka: Motion Photo i efekt długiej ekspozycji w Galerii. Nagranie trwa kilka sekund, więc wyjdą raczej duchy niż zniknięcie.'
    ],
    analog: [
      'Film ISO 100 lub wolniejszy, f/16–f/22, ND 10 stopni.',
      'Pomiar bez filtra, dodaj 10 stopni i korektę Schwarzschilda z karty filmu.',
      'Wężyk z blokadą i stoper.'
    ],
    edycja: 'Resztki smug usuń pędzlem korygującym w Camera Raw albo w PS (Content-Aware Fill). Gdy duchy są zbyt wyraźne, połącz ujęcie z medianą z serii (technika 3).',
    pulapki: [
      'Ludzie stojący w miejscu (kolejka, rozmowa) nie znikną, zostaną duchami.',
      'Gęsty tłum w ciemnych ubraniach na jasnym bruku robi szary welon na całym przejściu.',
      'Chmury zmieniające światło w czasie minuty utrudniają pomiar; zostaw zapas po prawej stronie histogramu.'
    ],
    lessons: [36, 4], sim: null
  },

  {
    nr: 3, id: 'usuwanie-ludzi-mediana', g: 'G1', name: 'Usuwanie ludzi medianą',
    short: 'Z serii zdjęć ze statywu powstaje kadr bez przechodniów, jakby plac był pusty.',
    dev: { S: '✓', T: '✓', A: '~' },
    devNote: { S: 'seria ze statywu + PS', T: 'seria ze statywu + PS', A: 'skan klatek + PS' },
    level: 2,
    gear: ['statyw', 'Photoshop'],
    co: 'Robisz 15–30 identycznych zdjęć tego samego kadru co kilka sekund. Ludzie na każdej klatce są gdzie indziej. Program dla każdego piksela wybiera wartość „typową”, więc przechodnie znikają bez śladu, nawet bez smug.',
    dlaczego: 'Mediana to wartość środkowa: ustawiasz wszystkie odczyty jednego piksela w kolejce od najciemniejszego do najjaśniejszego i bierzesz ten ze środka. Jeśli tło widać w więcej niż połowie klatek, środek kolejki zawsze wypada na tle, a przechodnie to fałszywe nuty, które lądują na końcach kolejki i są pomijane. W przeciwieństwie do średniej mediana nie zostawia duchów. To jak jury w konkursie, które odrzuca najwyższą i najniższą notę.',
    ops: [9],
    sony: [
      'Statyw, tryb M, MF na tło; stały czas, przysłona, ISO i balans bieli (Auto ISO i Auto WB wyłączone), RAW.',
      'Zrób 20–30 klatek co 3–5 s pilotem albo spustem; drobne przesunięcia aparatu wyrówna Photoshop.',
      'a6300 nie ma interwałometru, ale tu nie jest potrzebny: liczy się tylko to, żeby ludzie zdążyli się przesunąć między klatkami.',
      'W Camera Raw ustaw jedno zdjęcie i zsynchronizuj ustawienia na wszystkie.'
    ],
    phone: [
      'Tryb Pro na statywie, ręczna ekspozycja i ostrość, żeby klatki były identyczne.',
      '20–30 zdjęć co kilka sekund, potem przenieś na komputer; Snapseed tego nie zrobi.'
    ],
    analog: [
      'Statyw i 10–15 klatek tej samej sceny przy stałej ekspozycji.',
      'Skan z identycznymi ustawieniami i mediana w PS; na filmie to drogie, raczej ciekawostka.'
    ],
    edycja: 'PS: <b>File → Scripts → Load Files into Stack</b> (zaznacz Attempt to Automatically Align i Create Smart Object), potem <b>Layer → Smart Objects → Stack Mode → Median</b>. Pozostałości usuń pędzlem korygującym.',
    pulapki: [
      'Osoba stojąca w jednym miejscu w ponad połowie klatek zostanie, bo mediana uzna ją za tło.',
      'Zmienne światło (chmury) daje łaty; rób serię szybko.',
      'Drzewa na wietrze i woda wyjdą lekko rozmyte, podobnie jak przy średniej.',
      'Każda klatka musi mieć identyczną ekspozycję; jedna jaśniejsza psuje wynik.'
    ],
    lessons: [36], sim: null
  },

  {
    nr: 4, id: 'symulowany-nd', g: 'G1', name: 'Symulowany ND, czyli średnia z serii',
    short: 'Średnia z serii krótkich zdjęć udaje długi czas: woda gładka, chmury rozmyte, bez filtra ND i z mniejszym szumem.',
    dev: { S: '✓', T: '✓', A: '~' },
    devNote: { S: 'seria + PS Mean', T: 'seria lub Motion Photo', A: 'skan + PS, nieopłacalne' },
    level: 2,
    gear: ['statyw', 'Photoshop'],
    co: 'Zamiast jednej klatki 30 s robisz np. 30 klatek po 1 s albo 60 po 1/2 s. Po uśrednieniu woda i chmury wyglądają jak na długim czasie, a szum jest wyraźnie mniejszy niż na pojedynczym zdjęciu.',
    dlaczego: 'Długi czas uśrednia światło fizycznie, w matrycy. Średnia z serii robi to samo w komputerze: każdy piksel to suma wartości ze wszystkich klatek podzielona przez ich liczbę. Ruch się rozmywa, a szum, który na każdej klatce jest inny, w średniej się znosi (16 klatek to ok. czterokrotnie mniej szumu). To jak nagranie tej samej frazy wiele razy i nałożenie ścieżek: przypadkowe szmery giną, melodia zostaje. Różnica: między klatkami są przerwy, więc szybki ruch daje lekko schodkowe smugi.',
    ops: [5, 9],
    sony: [
      'Statyw, tryb M, f/8–f/11, ISO 100, stały balans bieli, RAW, MF.',
      'Najdłuższy czas, który nie przepala (np. 1/4–1 s w pochmurny dzień).',
      'Tryb seryjny i pilot z blokadą (albo przytrzymany spust): 20–60 klatek. Long Exposure NR wyłączony, żeby nie było przerw.',
      'Łączny czas serii decyduje o wyglądzie: 30 klatek po 1 s wygląda jak ok. 30 s.'
    ],
    phone: [
      'Tryb Pro na statywie, stała ekspozycja, seria zdjęć (sprawdź w ustawieniach aparatu, co robi przeciągnięcie przycisku migawki).',
      'Szybciej: Motion Photo i efekt długiej ekspozycji w Galerii, który uśrednia kilka sekund nagrania.'
    ],
    analog: [
      'Możliwe przez skan kilku klatek i średnią w PS, ale nieopłacalne. Na filmie prościej zrobić prawdziwy długi czas z ND.'
    ],
    edycja: 'PS: <b>File → Scripts → Load Files into Stack</b> (auto-align, smart object), potem <b>Layer → Smart Objects → Stack Mode → Mean</b>. Przed łączeniem zsynchronizuj ustawienia w Camera Raw.',
    pulapki: [
      'Za krótki czas pojedynczej klatki daje kilka ostrych kopii fal zamiast gładkości.',
      'Ruch aparatu między klatkami rozmywa całość; auto-align pomaga tylko trochę.',
      'Stos 60 RAW-ów po 24 Mpx potrzebuje dużo pamięci; zacznij od 15–20 klatek.'
    ],
    lessons: [36, 4], sim: null
  },

  {
    nr: 5, id: 'panning', g: 'G1', name: 'Panning',
    short: 'Poruszający się obiekt jest ostry, a tło rozmyte w poziome smugi.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'M, 1/30–1/60 s, Auto ISO', T: 'Pro, 1/30 s', A: '1/30 s, ostrość z góry' },
    level: 2,
    gear: [],
    co: 'Prowadzisz aparat za jadącym rowerzystą lub samochodem i naciskasz spust w trakcie ruchu. Obiekt wychodzi ostry, bo względem kadru stoi, a tło przesuwa się i rozmywa w smugi wzdłuż kierunku jazdy.',
    dlaczego: 'Liczy się ruch względem matrycy, nie względem ziemi. Jeśli obracasz aparat z tą samą prędkością kątową co obiekt, jego obraz stoi na matrycy, a tło przez nią przejeżdża. Długość smug zależy od tego, o jaki kąt się obrócisz w czasie naświetlania, i od ogniskowej: dłuższa ogniskowa i dłuższy czas to dłuższe smugi. To jak śpiewanie w unisonie z melodią: kiedy idziesz równo, nie słychać różnicy, a reszta orkiestry rozmywa się w tło.',
    ops: [8],
    sony: [
      'Tryb M, czas 1/30–1/60 s (rower) albo 1/60–1/125 s (samochód), przysłona f/8 na obiektywie, Auto ISO (działa w M).',
      'Ostrość z góry: MF na miejsce, przez które obiekt przejedzie; przy 28–50 mm i f/8 głębia wybacza.',
      'Tryb seryjny Hi. Zacznij prowadzić aparat, zanim obiekt dojedzie, naciśnij w środku ruchu i prowadź dalej po wyzwoleniu.',
      'Obracaj się w biodrach, stopy ustaw w stronę miejsca zdjęcia. Stabilizacji nie ma, więc pion trzymasz sam.'
    ],
    phone: [
      'Tryb Pro: czas 1/30 s, ISO auto, telefon oburącz.',
      'Seria zdjęć i wybór najlepszej klatki.',
      'Obiektyw 3× (69 mm ekw.) daje mocniejsze smugi niż 1×.'
    ],
    analog: [
      'Czas 1/30 s, przysłona f/8–f/11, ostrość ustawiona wcześniej na odległość toru jazdy.',
      'Dalmierz ułatwia: widzisz obiekt także w chwili zdjęcia, a w lustrzance lustro zasłania wizjer.'
    ],
    edycja: 'Smugi wzmocnisz w PS filtrem Path Blur lub Motion Blur z maską chroniącą obiekt. Obiekt delikatnie wyostrz i podbij Texture tylko na nim.',
    pulapki: [
      'Za krótki czas (1/250 s) nie rozmyje tła i zdjęcie wygląda zwyczajnie.',
      'Pionowe drgania ręki rozmywają obiekt; prowadź płynnie i dalej po wyzwoleniu.',
      'Nogi rowerzysty i koła zawsze będą rozmyte, bo poruszają się inaczej niż całość; to dodaje dynamiki.',
      'Przy 1/30 s i 135 mm trafność jest niska; zacznij od 50 mm.'
    ],
    lessons: [35], sim: null
  },

  {
    nr: 6, id: 'icm', g: 'G1', name: 'ICM, celowy ruch aparatu',
    short: 'Celowy ruch aparatu w czasie naświetlania zamienia pejzaż w malarskie smugi koloru.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'czas 1/4–1/2 s', T: 'Pro 1/4–1/2 s', A: 'czas 1/4–1/2 s' },
    level: 1,
    gear: ['filtr ND lub polaryzator (w słońcu)'],
    co: 'Ustawiasz czas od 1/8 do 1 s i w trakcie ruszasz aparatem: w pionie wzdłuż pni brzóz, w poziomie wzdłuż horyzontu morza, łukiem albo krótkim szarpnięciem. Kształty rozmywają się w kierunku ruchu, zostają plamy koloru i linie.',
    dlaczego: 'Każdy punkt sceny rysuje na matrycy ślad w kształcie twojego ruchu, a jasne punkty zostawiają mocniejszy ślad niż ciemne. Ruch wzdłuż linii w scenie (pnie, horyzont) wzmacnia je, bo ślady nakładają się na podobne kolory; ruch w poprzek zaciera wszystko. To jak glissando na skrzypcach: zamiast osobnych dźwięków słyszysz płynne przejście. Krótki, szarpnięty ruch daje echo obrazu, długi i płynny daje malarską fakturę.',
    ops: [8, 5],
    sony: [
      'Tryb M, ISO 100, Minolta przymknięta do f/16–f/22, czas 1/4–1/2 s; w słońcu dodaj ND 3 stopnie albo polaryzator.',
      'MF na scenę; przy 28 mm i f/16 prawie wszystko i tak będzie ostre.',
      'Zacznij ruch przed naciśnięciem spustu i prowadź po wyzwoleniu. Rób 20–40 prób, każdą inaczej.',
      'Spróbuj też krótkiej pauzy na początku ruchu: dostaniesz ostrą warstwę pod smugami.'
    ],
    phone: [
      'Tryb Pro: ISO 50, czas 1/4–1/2 s; w jasny dzień bez ND na klips będzie przepał.',
      'Prowadź telefon jak pędzel; łatwiej o zmierzchu albo w pochmurny dzień.'
    ],
    analog: [
      'Film ISO 50–100, f/16–f/22, czas 1/4–1/2 s, w słońcu filtr ND.',
      'Klatki są drogie, więc ćwicz ruch na cyfrze, a na filmie rób kilka najlepszych wariantów.'
    ],
    edycja: 'ICM lubi kolor i kontrast: w Camera Raw Vibrance i delikatna krzywa S, w Color.io Density, żeby nasycić barwy bez neonowego efektu. Przytnij kadr tak, by smugi szły w jednym kierunku.',
    pulapki: [
      'Za długi czas daje szarą papkę; zacznij od 1/4 s.',
      'Przy f/22 widać każdy pyłek na matrycy, szczególnie na niebie.',
      'Na początku udane jest może jedno zdjęcie na dwadzieścia; to normalne.'
    ],
    lessons: [36], sim: 38
  },

  {
    nr: 7, id: 'zoom-burst', g: 'G1', name: 'Zoom burst',
    short: 'Smugi rozchodzą się promieniście ze środka kadru, jak wybuch prędkości.',
    dev: { S: '~', T: '✗', A: '✓' },
    devNote: { S: 'tylko z obiektywem zoom', T: 'zoom cyfrowy, nie optyczny', A: 'zoom, czas 1/4 s' },
    level: 2,
    gear: ['obiektyw zoom (kitowy lub manualny)', 'statyw (opcjonalnie)'],
    co: 'W czasie naświetlania 1/4–1 s kręcisz pierścieniem zooma. Środek kadru zostaje w miarę ostry, a reszta rozjeżdża się w promieniste smugi, jakby obraz wybiegał na ciebie.',
    dlaczego: 'Zmiana ogniskowej powiększa obraz wokół osi obiektywu. Punkt w samym środku stoi w miejscu, a punkty przy brzegach przesuwają się najdalej, bo powiększenie odsuwa je od środka. Każdy jasny punkt rysuje więc odcinek skierowany od środka na zewnątrz. To jak crescendo całej orkiestry naraz: wszystko rośnie, ale tonika w środku się nie zmienia. Krótka pauza zooma na początku lub na końcu daje ostrą warstwę pod smugami.',
    ops: [8],
    sony: [
      'Potrzebny zoom: kitowy 16–50 PZ (pierścień steruje silnikiem, więc ruch jest wolny, daj czas 1/2–1 s) albo manualny zoom na adapterze, jeśli kiedyś trafisz (np. Minolta MD 35–70).',
      'Statyw, tryb M, ISO 100, f/8–f/16, czas 1/4–1 s.',
      'Ostrość na środek przy końcowej ogniskowej. Naciśnij spust, odczekaj ułamek sekundy i kręć zoomem.',
      'Ze stałką Minolty da się to tylko udawać: przybliżaj aparat do obiektu w czasie 1/4 s albo dorób efekt w PS.'
    ],
    phone: [],
    analog: [
      'Zoom na lustrzance (np. 28–85 mm), statyw, f/11–f/16, czas 1/4–1/2 s.',
      'Kręć w jedną stronę i zatrzymaj na chwilę na końcu, żeby dostać ostry rdzeń.'
    ],
    edycja: 'Bez zooma: PS <b>Filter → Blur → Radial Blur</b>, metoda Zoom, z maską chroniącą środek. Telefonem: brak prawdziwego zooma optycznego w czasie naświetlania, więc zostaje edycja.',
    pulapki: [
      'Kitowy PZ zmienia ogniskową silnikiem, więc smugi mogą być nierówne lub krótkie.',
      'Bardzo jasny środek przepala ostrą część; kadruj na ciemniejszy środek.',
      'Tanie zoomy zmieniają ostrość przy zoomowaniu; ostrz na długim końcu.'
    ],
    lessons: [], sim: 38
  },

  {
    nr: 8, id: 'spin', g: 'G1', name: 'Obrót aparatu, spin',
    short: 'Obrót aparatu wokół osi obiektywu zamienia światła i kształty w okręgi i spirale.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'obrót na statywie', T: 'Pro, obrót w dłoniach', A: 'obrót na statywie' },
    level: 2,
    gear: ['statyw z głowicą (opcjonalnie)'],
    co: 'W czasie 1/2–2 s obracasz aparat wokół osi obiektywu. Środek obrotu zostaje ostry, a punkty dalej od środka zmieniają się w łuki. Najlepiej działa na światłach nocą, kwiatach fotografowanych z góry i karuzelach.',
    dlaczego: 'Obrót aparatu to obrót obrazu na matrycy wokół jednego punktu. Każdy jasny punkt zakreśla łuk, który jest tym dłuższy, im dalej od środka leży. Pół obrotu daje półkola, pełny obrót pierścienie. To jak płyta winylowa: im dalej od środka, tym szybciej biegnie rowek pod igłą. Połączenie obrotu z zoomem daje spiralę.',
    ops: [8],
    sony: [
      'Nocą: ISO 100, f/8, czas 1–2 s. W dzień f/22 i filtr ND.',
      'Aparat na statywie z poluzowaną głowicą, obracany tak, by oś przechodziła przez obiektyw. Bez statywu obracaj w dłoniach.',
      'Samowyzwalacz 2 s, ruch zacznij zaraz po naciśnięciu, żeby trwał przez całe naświetlanie.',
      'Minolta 28 mm przy f/8 daje głębię, która nie wymaga precyzyjnego ostrzenia.'
    ],
    phone: [
      'Tryb Pro, ISO 50, czas 1/2–2 s.',
      'Obracaj telefon tak, by oś przechodziła przez obiektyw, nie przez środek telefonu; uchwyt statywowy bardzo pomaga.'
    ],
    analog: [
      'Jak w cyfrze, ekspozycja z pomiaru; pół obrotu w 1 s to dobry start.'
    ],
    edycja: 'Wycentruj środek obrotu kadrowaniem; Blacks i Contrast w Camera Raw wydobędą światła na ciemnym tle. Imitacja: PS Radial Blur, metoda Spin.',
    pulapki: [
      'Gdy oś obrotu nie przechodzi przez obiektyw, środek też się rozmyje.',
      'Statyw z wysuniętą kolumną chwieje się przy obracaniu.',
      'W dzień bez ND czas jest za krótki na pełny łuk.'
    ],
    lessons: [], sim: 38
  },

  {
    nr: 9, id: 'smugi-swiatel', g: 'G1', name: 'Smugi świateł aut',
    short: 'Samochodów nie widać, zostają czerwone i białe linie świateł płynące drogą.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'M, 10–30 s', T: 'Pro do 30 s', A: 'B + wężyk' },
    level: 1,
    gear: ['statyw', 'pilot lub samowyzwalacz'],
    co: 'O zmierzchu ustawiasz statyw nad ruchliwą drogą i robisz zdjęcia 10–30 s. Auta są za ciemne i za szybkie, żeby zostawić ślad, ale ich lampy rysują ciągłe linie: białe z przodu, czerwone z tyłu.',
    dlaczego: 'Lampa to bardzo jasny punkt, który świeci przez całą drogę, więc w każdym miejscu zostawia trochę światła i powstaje linia. Ciemna karoseria jest w danym miejscu krótko i niesie mało światła, więc znika. Czas decyduje o długości i liczbie smug, przysłona o ich jasności. To jak pociągnięcie smyczkiem zamiast szarpnięcia struny: ciągły dźwięk zamiast pojedynczych nut.',
    ops: [1, 5],
    sony: [
      'Niebieska godzina (ok. 20–40 min po zachodzie), kiedy niebo ma jeszcze kolor.',
      'Statyw, tryb M, ISO 100, f/8–f/11, czas 10–30 s; dłużej BULB z pilotem.',
      'MF: Minolta 28 mm przy f/11 ustawiona na ok. 3,5 m daje ostrość mniej więcej od 1,8 m do nieskończoności.',
      'Samowyzwalacz 2 s. Long Exposure NR włączony przy pojedynczych zdjęciach, wyłączony przy serii do łączenia.',
      'Zrób kilka klatek, żeby w edycji zagęścić smugi.'
    ],
    phone: [
      'Tryb Pro: ISO 50, czas 10–30 s, ostrość ręczna, statyw.',
      'Tryb Nocny da ładne zdjęcie, ale nie długie smugi; tu potrzebny jest Pro.'
    ],
    analog: [
      'Film ISO 100, f/11, B 15–30 s z wężykiem.',
      'Schwarzschild przyciemni tło; smugi są tak jasne, że i tak wyjdą.'
    ],
    edycja: 'Kilka klatek połącz w PS: wszystkie jako warstwy w trybie <b>Lighten</b>. W Camera Raw obniż Highlights, żeby smugi nie były białymi wstęgami, i ustaw balans bieli tak, by sodowe latarnie nie zalały kadru pomarańczem.',
    pulapki: [
      'Całkiem czarne niebo wygląda płasko; łap niebieską godzinę.',
      'Kładka lub most drżą od ruchu i rozmazują całość.',
      'Przy f/16 latarnie robią się gwiazdkami (technika 35); to efekt, nie błąd.'
    ],
    lessons: [4, 36], sim: null
  },

  {
    nr: 10, id: 'zamrozenie-ruchu', g: 'G1', name: 'Zamrożenie ruchu',
    short: 'Krople, skoki i rozbryzgi zatrzymane w ułamku chwili, ostre co do szczegółu.',
    dev: { S: '✓', T: '~', A: '✓' },
    devNote: { S: '1/4000 s lub lampa', T: 'krótki czas tylko w słońcu', A: '1/1000 s lub lampa' },
    level: 2,
    gear: ['lampa błyskowa (opcjonalnie)'],
    co: 'Bardzo krótki czas albo krótki błysk zatrzymuje ruch, którego oko nie widzi: koronę kropli, rozbryzg wody z wiadra, włosy w skoku. Gdy światło daje tylko lampa, tło może zostać czarne.',
    dlaczego: 'Rozmycie to droga, jaką obiekt przebędzie w czasie naświetlania. Kropla spadająca kilka metrów na sekundę przesuwa się w 1/1000 s o kilka milimetrów, a w 1/10 000 s o ułamek milimetra. Skrócenie czasu o połowę skraca smugę o połowę. W ciemnym pomieszczeniu, gdzie jedynym światłem jest lampa, liczy się czas błysku, a nie migawki; mały błysk przy małej mocy trwa ok. 1/10 000 s lub krócej. To jak stopklatka z nagrania: zamiast ciągłego tonu dostajesz jedną próbkę.',
    ops: [1],
    sony: [
      'W dzień: tryb M, czas 1/2000–1/4000 s, Minolta otwarta do f/2–f/2,8, Auto ISO.',
      'Z lampą: ciemne pomieszczenie, tryb M, czas 1/160 s (synchronizacja a6300), f/8, ISO 100–200. Ruch zamraża błysk, bo światło zastane prawie nic nie dodaje.',
      'Wbudowana lampa świeci z osi obiektywu i ma małą moc; lepsza zewnętrzna lampa z boku sceny na małej mocy (1/16–1/64).',
      'MF na punkt, w który spadnie kropla (połóż tam długopis i ustaw na nim ostrość), tryb seryjny Hi.'
    ],
    phone: [
      'Tryb Pro: czas 1/2000 s lub krótszy, ISO auto; wymaga mocnego słońca.',
      'Seria zdjęć i wybór najlepszej klatki.'
    ],
    analog: [
      'Najkrótszy czas aparatu (1/1000–1/4000 s), film ISO 400, słońce.',
      'Albo lampa w ciemnym pokoju na małej mocy, przy czasie synchronizacji aparatu (w starszych lustrzankach zwykle 1/60–1/125 s).'
    ],
    edycja: 'Tło dociśnij do czerni krzywą lub suwakiem Blacks. Zamrożone krople zyskują przy wyostrzaniu z maską (Sharpening, Masking w Camera Raw) i lekkim podbiciu Texture.',
    pulapki: [
      'Cicha migawka (elektroniczna) przy szybkim ruchu krzywi obiekty, a przy świetle lamp daje pasy; używaj mechanicznej.',
      'Przy 1/4000 s i otwartej przysłonie głębia jest płytka; kropla musi trafić w punkt ostrości.',
      'Za dużo światła zastanego przy lampie daje rozmytego ducha obok ostrego obrazu; zaciemnij pokój.'
    ],
    lessons: [4], sim: null
  },

  {
    nr: 11, id: 'dragging-the-shutter', g: 'G1', name: 'Dragging the shutter: lampa + długi czas',
    short: 'Jedno zdjęcie łączy ostrą, zamrożoną błyskiem postać z rozmytymi smugami ruchu i jasnym tłem.',
    dev: { S: '✓', T: '✗', A: '✓' },
    devNote: { S: 'Slow Sync / Rear Sync', T: 'dioda, nie prawdziwy błysk', A: 'lampa + długi czas' },
    level: 2,
    gear: ['lampa (wbudowana wystarczy)', 'statyw (opcjonalnie)'],
    co: 'Lampa błyska, a migawka zostaje otwarta jeszcze 1/4–1 s. Błysk zamraża osobę, a światło zastane dorysowuje smugi ruchu i jasne tło miasta. Przy błysku na drugiej kurtynie smugi ciągną się za obiektem, przy pierwszej wyprzedzają go.',
    dlaczego: 'Na jednym zdjęciu dodają się dwa naświetlenia: krótki, mocny błysk i długi, słaby obraz z otoczenia. Błysk ustala ostry kształt, czas migawki jasność tła i długość smug, i każdym sterujesz osobno. Pierwsza kurtyna błyska na początku, więc ostra postać stoi na początku drogi, a smuga leci przed nią. Druga kurtyna błyska na końcu, więc smuga zostaje za postacią jak warkocz komety. To jak akord zagrany staccato na tle trzymanej nuty basu: dwie warstwy w jednym takcie.',
    ops: [1],
    sony: [
      'Tryb M, ISO 200–400, f/5,6, czas 1/4–1 s (dłuższy czas to jaśniejsze tło i dłuższe smugi).',
      'Podnieś lampę i w menu trybu lampy wybierz <b>Rear Sync.</b> (druga kurtyna) albo <b>Slow Sync.</b> (pierwsza).',
      'Wbudowana lampa jest słaba: przy f/5,6 i ISO 200–400 sięga ok. 1,5–2 m. Ustaw MF na tę odległość.',
      'Gdy błysk jest za mocny, korekta błysku −1 EV. Pomiar błysku odbywa się przez obiektyw przy przysłonie ustawionej na Minolcie; sprawdź na próbie.',
      'Dla mocniejszych smug rusz aparatem w czasie naświetlania.'
    ],
    phone: [],
    analog: [
      'Lampa w trybie automatycznym lub manualnym, czas 1/4–1/2 s, przysłona według liczby przewodniej lampy.',
      'Druga kurtyna wymaga aparatu i lampy, które ją obsługują; bez tego masz pierwszą kurtynę.'
    ],
    edycja: 'Mieszane światło (zimny błysk, pomarańczowe latarnie) wyrównaj pędzlem z suwakiem Temperature w Camera Raw albo przy zdjęciu załóż na lampę pomarańczową folię. Color.io Halation ładnie podkreśla smugi świateł.',
    pulapki: [
      'Pierwsza kurtyna przy ruchu w bok daje smugi przed obiektem, co wygląda jak jazda do tyłu.',
      'Jasne tło prześwituje przez postać, bo po błysku dalej się naświetla (duch).',
      'Wbudowana lampa daje płaskie światło z przodu; najlepiej działa na 1–2 m.'
    ],
    lessons: [4], sim: 39
  },

  {
    nr: 12, id: 'stroboskop', g: 'G1', name: 'Stroboskop, kilka błysków na klatce',
    short: 'Kilka błysków na jednej klatce pokazuje ten sam ruch w kolejnych fazach, jak klatki filmu na jednym zdjęciu.',
    dev: { S: '~', T: '✗', A: '✓' },
    devNote: { S: 'zewnętrzna lampa z trybem Multi', T: 'brak lampy błyskowej', A: 'B + lampa' },
    level: 3,
    gear: ['zewnętrzna lampa z trybem stroboskopowym (Multi/RPT)', 'czarne tło', 'statyw'],
    co: 'W ciemnym pomieszczeniu migawka jest otwarta 1–2 s, a lampa błyska np. 8 razy w ciągu sekundy. Żongler, tancerz albo piłka pojawia się na zdjęciu w kilku miejscach naraz i każda faza jest ostra.',
    dlaczego: 'W ciemności matryca rejestruje tylko to, co oświetli błysk. Każdy błysk to osobne krótkie zdjęcie, a wszystkie sumują się na jednej klatce. Gdzie postać była na tle czerni, zostaje jej obraz; gdzie dwie fazy się nakładają, robi się jaśniej i półprzezroczyście. To jak metronom: każde tyknięcie zapisuje jedną pozycję wahadła. Cała seria błysków musi się zmieścić w czasie otwarcia migawki (8 błysków po 8 na sekundę to 1 s).',
    ops: [10, 1],
    sony: [
      'Zewnętrzna lampa z trybem Multi/RPT na stopce (taki tryb mają m.in. niektóre lampy Godox do Sony; sprawdź w opisie lampy).',
      'Tryb M, ISO 200, f/8, czas 1–2 s albo BULB; ciemny pokój i czarne tło kilka metrów za obiektem.',
      'Lampa na małej mocy (1/32–1/128), 5–10 błysków na sekundę, 6–10 błysków.',
      'MF z góry na płaszczyznę ruchu, wyzwalanie pilotem.',
      'Bez trybu Multi: BULB w ciemności i kilka ręcznych błysków przyciskiem testowym lampy.'
    ],
    phone: [],
    analog: [
      'Lampa ze stroboskopem albo kilka błysków przyciskiem testowym przy migawce na B.',
      'Przysłona według liczby przewodniej dla jednego błysku; nakładające się fazy wyjdą jaśniejsze.'
    ],
    edycja: 'Tło dociśnij do czystej czerni krzywą lub suwakiem Blacks. Za jasne nakładki faz przyciemnij w PS pędzlem na masce krzywej.',
    pulapki: [
      'Jasne tło lub podłoga sumują wszystkie błyski i zjadają postać; tło musi być daleko i ciemne.',
      'Przy dużej mocy lampa nie nadąży z ładowaniem; tryb Multi działa tylko na małej mocy.',
      'Ruch w miejscu nakłada fazy na siebie; najlepiej działa ruch w poprzek kadru.'
    ],
    lessons: [4], sim: null
  },

  {
    nr: 13, id: 'light-painting', g: 'G1', name: 'Light painting',
    short: 'Latarką lub diodą rysujesz w ciemności linie i napisy albo „malujesz” światłem wybrane części sceny.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'BULB + pilot', T: 'Pro do 30 s', A: 'B + wężyk' },
    level: 1,
    gear: ['statyw', 'latarka lub taśma LED', 'pilot'],
    co: 'W ciemności migawka jest otwarta 10–60 s. Wchodzisz w kadr z latarką: świecąc w stronę aparatu, rysujesz linie, świecąc na przedmioty, oświetlasz je jak pędzlem. Sam nie wychodzisz na zdjęciu, jeśli się ruszasz i nie świecisz na siebie.',
    dlaczego: 'Matryca sumuje światło przez cały czas, a w ciemności nic poza latarką nie dodaje jasności. Punkt świecący w obiektyw rysuje linię jak długopis na kalce. Ty jako ciemna, ruchoma postać jesteś w każdym miejscu przez ułamek sekundy, więc znikasz jak przechodnie przy długim czasie. Im dłużej oświetlasz dane miejsce, tym jaśniejsze wyjdzie. To jak nagrywanie wielościeżkowe: każde pociągnięcie latarki to nowa ścieżka dodana do miksu.',
    ops: [1, 5],
    sony: [
      'Statyw, tryb M, ISO 100–200, f/8, BULB z pilotem z blokadą albo 30 s z samowyzwalaczem 2 s.',
      'Ostrość: zapal latarkę w miejscu, gdzie będziesz rysować, ustaw MF z powiększeniem i peakingiem, potem nie ruszaj pierścienia.',
      'Zdjęcie próbne bez latarki ma wyjść prawie czarne; jeśli nie, przymknij przysłonę.',
      'Long Exposure NR włączony daje czystsze tło, ale każde ujęcie trwa dwa razy dłużej.'
    ],
    phone: [
      'Tryb Pro: ISO 50–100, czas 10–30 s, ostrość ręczna, statyw.',
      'Drugi telefon z ekranem w jednym kolorze to dobra miękka „latarka”.'
    ],
    analog: [
      'B + wężyk z blokadą, f/8, film ISO 100.',
      'Jasność linii zależy od przysłony i od tego, jak szybko rysujesz, a nie od czasu migawki; zrób 2–3 warianty przysłony.'
    ],
    edycja: 'Kolor linii poprawiaj w panelu Color Mixer (dawne HSL), nie globalnym balansem bieli. Kilka ujęć z różnymi elementami połącz w PS trybem Lighten.',
    pulapki: [
      'Światło latarki odbite od ubrania lub dłoni zostawia ducha; ubierz się na ciemno i zasłaniaj świecący koniec od siebie.',
      'Latarnie lub księżyc rozjaśniają tło i ciebie; szukaj ciemności albo przymknij przysłonę.',
      'Napis pisany normalnie przodem do aparatu wyjdzie lustrzanie; pisz odwrotnie albo odbij zdjęcie w edycji.'
    ],
    lessons: [4, 36], sim: null
  },

  {
    nr: 14, id: 'steel-wool', g: 'G1', name: 'Steel wool',
    short: 'Kręcona płonąca wełna stalowa rozsiewa wokół postaci spiralę iskier.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'BULB lub 10–15 s', T: 'Pro 5–15 s', A: 'B + wężyk' },
    level: 3,
    gear: ['statyw', 'wełna stalowa 0000', 'trzepaczka na lince lub łańcuchu', 'bateria 9 V', 'gaśnica lub wiadro wody', 'okulary i nakrycie głowy'],
    co: 'Wełnę stalową w trzepaczce na lince podpalasz baterią 9 V i kręcisz nią nad głową. Rozżarzone okruchy wylatują z okręgu, a przy czasie kilku sekund aparat rysuje okrąg i setki łuków iskier.',
    dlaczego: 'Cienkie włókna stali mają ogromną powierzchnię w stosunku do masy. Gdy zewrą bieguny baterii, prąd je rozgrzewa i zaczynają się żarzyć, a pęd powietrza przy kręceniu dostarcza tlenu. Iskry odrywają się i lecą po stycznej do okręgu, jak krople z mokrego parasola, którym kręcisz. Każda iskra to świecący punkt w ruchu, więc przy długim czasie rysuje linię jak latarka w light paintingu.',
    ops: [1, 8],
    sony: [
      'Statyw co najmniej 8–10 m od kręcącego, poza kierunkiem lotu iskier.',
      'Tryb M, ISO 100, f/8–f/11, czas 10–15 s albo BULB; samowyzwalacz 2 s lub pilot.',
      'MF przed zapaleniem: niech kręcący poświeci latarką na swoją twarz, ustaw ostrość z powiększeniem.',
      'Long Exposure NR wyłączony, żeby szybciej robić kolejne podejścia (wełna pali się 15–30 s).'
    ],
    phone: [
      'Tryb Pro: ISO 50, czas 5–10 s, ostrość ręczna, statyw daleko od iskier.',
      'Telefonem fotografuje druga osoba; kręcący nie trzyma niczego w drugiej ręce.'
    ],
    analog: [
      'B + wężyk, f/8, film ISO 100; iskry są jasne, więc ekspozycja jest wyrozumiała.'
    ],
    edycja: 'Ustaw temperaturę tak, by niebo było niebieskie, a iskry ciepłe. Obniż Highlights, żeby środek okręgu nie był białą plamą.',
    pulapki: [
      '<b>Bezpieczeństwo:</b> tylko na mokrym, niepalnym podłożu (beton przy wodzie, plaża), nigdy przy suchej trawie, lesie, budynkach ani w czasie suszy. Sprawdź lokalne zakazy.',
      'Ubranie z bawełny lub wełny, czapka, okulary, rękawice; syntetyki topią się od iskier. Woda lub gaśnica obok i druga osoba na straży.',
      'Aparat i obiektyw chroń odległością; iskra wypala ślad na szkle.',
      'Po zakończeniu zgaś resztki wełny w wodzie, bo żarzą się długo.'
    ],
    lessons: [4], sim: null
  },

  {
    nr: 15, id: 'slady-gwiazd', g: 'G1', name: 'Ślady gwiazd',
    short: 'Gwiazdy zamieniają się w koncentryczne łuki wokół bieguna nieba.',
    dev: { S: '✓', T: '~', A: '✓' },
    devNote: { S: 'seria 30 s, pilot z blokadą', T: 'seria w Pro, łączenie w PS', A: 'B, 30–90 min' },
    level: 3,
    gear: ['statyw', 'pilot przewodowy z blokadą', 'zapasowe baterie', 'StarStaX lub Photoshop'],
    co: 'Przez 30–120 minut aparat robi zdjęcie za zdjęciem. Ziemia się obraca, więc gwiazdy przesuwają się po niebie, a połączone klatki pokazują ich drogi jako łuki. Kadr skierowany na północ pokazuje okręgi wokół Gwiazdy Polarnej.',
    dlaczego: 'Niebo obraca się o pełny okrąg w ciągu doby, czyli o jeden stopień co cztery minuty. Każda gwiazda zakreśla łuk, który rośnie z czasem i z ogniskową. Jedno zdjęcie godzinne zebrałoby też godzinę szumu i łuny, dlatego robi się serię po 20–30 s i łączy trybem <b>Lighten</b>: dla każdego piksela program bierze najjaśniejszą wartość z całej serii. Gwiazda, która w którejś klatce przeszła przez dany piksel, wygrywa, a niebo zostaje ciemne jak na jednej klatce. To jak zapisanie wszystkich nut z kolejnych taktów na jednej pięciolinii.',
    ops: [8, 9],
    sony: [
      'Ciemne miejsce, statyw, Minolta 28 mm przy f/2,8–f/4, ISO 800–1600, czas 20–30 s.',
      'Ostrość: MF z powiększeniem na najjaśniejszą gwiazdę albo odległe światło, potem zaklej pierścień taśmą. Nie ufaj znaczkowi nieskończoności na adapterze.',
      'Long Exposure NR <b>wyłączony</b>, inaczej po każdej klatce jest przerwa i łuki się rwą. Tryb seryjny Lo, czas 30 s.',
      'a6300 nie ma interwałometru, ale tu nie jest potrzebny: naciśnij spust pilotem przewodowym, zablokuj, a aparat sam robi klatkę za klatką.',
      'Wyłącz podgląd po zdjęciu, przyciemnij ekran, zapasowe baterie trzymaj w ciepłej kieszeni.',
      'Na koniec kilka klatek z zaślepką na obiektywie (dark frames) do odjęcia gorących pikseli.'
    ],
    phone: [
      'Tryb Pro: ISO 800, czas 30 s, ostrość ręczna na nieskończoność, statyw; seria ręcznie lub pilotem Bluetooth, potem łączenie na komputerze.',
      'Expert RAW ma tryb Astrophoto do pojedynczych zdjęć nieba; Hyperlapse w części wersji ma opcję śladów gwiazd (sprawdź w menu).'
    ],
    analog: [
      'Jedna długa ekspozycja: B, wężyk z blokadą, f/4–f/5,6, film ISO 100–400, 30–90 min.',
      'Schwarzschild tu pomaga: tło nieba narasta wolniej, niż wynikałoby z czasu, a jasne gwiazdy i tak zostawiają ślad.',
      'Aparat mechaniczny nie zużywa baterii na B; elektroniczny może ją wyczerpać w godzinę.'
    ],
    edycja: '<b>StarStaX</b> (darmowy) albo PS: wszystkie klatki jako warstwy, każda w trybie <b>Lighten</b>. Wcześniej w Camera Raw identyczne ustawienia dla całej serii (balans bieli ok. 3800–4200 K, redukcja szumu). Ślady samolotów usuń maską z pojedynczej warstwy.',
    pulapki: [
      'Po godzinie przednia soczewka zaparowuje od rosy; pomaga opaska grzewcza na obiektyw.',
      'Przerwy między klatkami (LENR, wolna karta) dają łuki z kropek.',
      'Księżyc i łuna miasta rozjaśniają niebo; skróć czas klatki albo przymknij.',
      'Bateria a6300 w zimnie szybko pada; licz z zapasem.'
    ],
    lessons: [4], sim: 40
  },

  {
    nr: 16, id: 'timelapse', g: 'G1', name: 'Timelapse',
    short: 'Setki zdjęć co kilka sekund składają się w film, w którym chmury pędzą, a miasto pulsuje.',
    dev: { S: '~', T: '✓', A: '✗' },
    devNote: { S: 'zewnętrzny interwałometr', T: 'tryb Hyperlapse', A: 'setki klatek, nieopłacalne' },
    level: 2,
    gear: ['statyw', 'interwałometr na złącze Multi/Micro USB', 'zapasowe baterie'],
    co: 'Aparat robi zdjęcie np. co 5 s przez godzinę, a z 720 klatek powstaje film 30 s przy 24 klatkach na sekundę. Ruch, który trwał godzinę, ogląda się w pół minuty.',
    dlaczego: 'Timelapse to próbkowanie czasu dużo rzadziej niż w filmie. Film rejestruje 24 klatki na sekundę, timelapse jedną co kilka sekund, ale odtwarza je w normalnym tempie, więc czas biegnie wielokrotnie szybciej. To jak zagranie melodii z co dziesiątą nutą w tempie oryginału: forma zostaje, tempo rośnie. Czas naświetlania pojedynczej klatki decyduje o płynności: przy bardzo krótkim ruch skacze, przy dłuższym smuży się i film płynie.',
    ops: [10, 1],
    sony: [
      'a6300 nie ma interwałometru w menu; potrzebny zewnętrzny interwałometr na złącze Multi/Micro USB (sprawdź zgodność z Sony).',
      'Statyw, tryb M, stały czas, przysłona, ISO i balans bieli; Auto ISO i Auto WB dają migotanie.',
      'MF. Manualna Minolta nie przymyka przysłony przed każdą klatką, więc nie ma migotania od przysłony; to zaleta starych stałek.',
      'Odstęp: chmury 2–5 s, ludzie 1–2 s, zachód słońca 5–10 s. Long Exposure NR wyłączony.',
      'Ekran wyłączony lub przyciemniony; bateria starcza na kilkaset klatek, więc weź zapasową.'
    ],
    phone: [
      'Aparat → Więcej → <b>Hyperlapse</b>, telefon na statywie.',
      'Zamiast prędkości automatycznej wybierz stałą (sprawdź dostępne wartości), jeśli scena zmienia się wolno.'
    ],
    analog: [],
    edycja: 'Wywołaj pierwszą klatkę w Camera Raw i zsynchronizuj ustawienia na całą serię, eksportuj do JPEG. W PS: <b>File → Open</b>, zaznacz pierwszą klatkę i opcję <b>Image Sequence</b>, a potem <b>File → Export → Render Video</b>.',
    pulapki: [
      'Migotanie z Auto ISO, Auto WB lub automatyki ekspozycji; wszystko na ręcznych.',
      'Przy zachodzie słońca stała ekspozycja zrobi koniec za ciemny; zmieniaj czas stopniowo o 1/3 EV albo wyrównaj w edycji.',
      '720 plików RAW to kilkanaście gigabajtów; licz miejsce na karcie.'
    ],
    lessons: [36], sim: null
  },

  // ===================== G2. Nakładanie i łączenie =====================
  {
    nr: 17, id: 'podwojna-ekspozycja-w-aparacie', g: 'G2', name: 'Podwójna / wielokrotna ekspozycja w aparacie',
    short: 'Dwa ujęcia na jednej klatce: sylwetka wypełniona lasem, miasto przenikające twarz.',
    dev: { S: '~', T: '✓', A: '✓' },
    devNote: { S: 'tylko z aplikacją Multiple Exposure, jeśli już jest w aparacie', T: 'Expert RAW: Multiple exposure', A: 'dźwignia MX lub cofnięcie filmu' },
    level: 2,
    gear: [],
    co: 'Na tę samą klatkę trafiają dwa naświetlenia. W ciemnych miejscach pierwszego obrazu widać drugi, w jasnych prawie nie. Klasyka: portret jako ciemna sylwetka na jasnym niebie, a potem gałęzie lub tekstura, która wypełnia sylwetkę.',
    dlaczego: 'Światło z obu naświetleń się dodaje. Gdzie pierwszy obraz jest jasny, film lub matryca są już prawie „pełne” i drugi obraz niewiele dopisze; gdzie pierwszy jest ciemny, jest miejsce na drugi. Dlatego każde naświetlenie robi się ciemniej, przy dwóch zwykle o 1 EV. To jak dwa instrumenty w jednym nagraniu: każdy grasz ciszej, żeby razem nie przesterować. a6300 nie ma tej funkcji w fabrycznym menu. Była dostępna jako płatna aplikacja „Multiple Exposure” (PlayMemories Camera Apps), ale Sony zamknęło ten sklep (sprzedaż we wrześniu 2023, pobieranie w sierpniu 2025). Aplikacja zainstalowana wcześniej działa nadal; bez niej każda klatka jest zapisywana osobno.',
    ops: [1, 5],
    sony: ['Sprawdź MENU → Application → Application List. Jeśli jest tam aplikacja Multiple Exposure, uruchom ją, wybierz sposób łączenia i zrób dwa ujęcia; wynik zapisuje się jako JPEG.', 'Jeśli aplikacji nie ma, nie da się jej już oficjalnie doinstalować: zrób dwa osobne zdjęcia w RAW i połącz je w Photoshopie (technika 18).'],
    phone: [
      'Expert RAW (z Galaxy Store) → tryb wielokrotnej ekspozycji (sprawdź nazwę w menu trybów).',
      'Wybierz sposób łączenia i liczbę ujęć (nazwy opcji sprawdź w aplikacji).',
      'Pierwsze ujęcie: sylwetka na jasnym niebie. Drugie: tekstura (liście, kwiaty, miasto), kadrowana z podglądem pierwszego na ekranie.'
    ],
    analog: [
      'Dźwignia lub przycisk MX, jeśli aparat ma: naświetl, przełącz MX, napnij migawkę bez przesuwu filmu, naświetl drugi raz.',
      'Bez MX: napnij korbkę zwijania (bez zwijania), wciśnij przycisk zwalniający przesuw filmu na spodzie i przesuń dźwignię; film zostaje na miejscu, kadr może się przesunąć o milimetr.',
      'Ekspozycja: przy dwóch ujęciach każde −1 EV; negatyw wybacza, więc tło sylwetki może dostać pełną ekspozycję, a tekstura −1 EV.',
      'Inna droga: cała rolka naświetlona drugi raz po zwinięciu z wystającym językiem (technika 19).'
    ],
    edycja: 'Z Expert RAW dostajesz DNG: ustaw punkt czerni i bieli w Camera Raw. Skan filmowej wielokrotnej ekspozycji lubi krzywą z miękką czernią; w Color.io pasuje emulacja filmu z delikatnym Halation.',
    pulapki: [
      'Dwa ujęcia na pełnej ekspozycji dają mleczną, prześwietloną papkę.',
      'Dwa jasne, szczegółowe obrazy się kłócą; jeden powinien mieć dużo ciemnych, pustych miejsc.',
      'Na a6300 namiastką jest BULB w ciemności z kilkoma błyskami lampy (technika 12) albo łączenie w edycji (technika 18).'
    ],
    lessons: [4, 24], sim: 37
  },

  {
    nr: 18, id: 'podwojna-ekspozycja-w-edycji', g: 'G2', name: 'Podwójna ekspozycja w edycji',
    short: 'Dwa zdjęcia łączone warstwami i trybami mieszania, z pełną kontrolą, gdzie widać który obraz.',
    dev: { S: '✓', T: '✓', A: '~' },
    devNote: { S: 'dwa RAW + PS', T: 'Snapseed: Double Exposure', A: 'skan + PS' },
    level: 1,
    gear: ['Photoshop lub Snapseed'],
    co: 'Kładziesz jedno zdjęcie na drugim i wybierasz tryb mieszania. Screen i Lighten dają klasyczny efekt filmowy, Multiply przyciemnia jak dwa slajdy złożone razem, a krycie 50% w trybie Normal to zwykła średnia. Maska pozwala pokazać teksturę tylko w sylwetce.',
    dlaczego: 'Tryby mieszania to proste przepisy na połączenie dwóch wartości tego samego piksela. <b>Średnia</b> bierze po połowie z każdego obrazu. <b>Multiply</b> mnoży jasności, więc ciemne z któregokolwiek obrazu wygrywa, jak dwa filtry jeden za drugim. <b>Screen</b> działa odwrotnie: wygrywa jasne, co jest bliskie temu, co robi film przy dwóch naświetleniach. <b>Lighten</b> po prostu bierze jaśniejszą z dwóch wartości. To jak miksowanie dwóch ścieżek: krycie to suwak głośności, a tryb to rodzaj efektu na kanale.',
    ops: [3, 5, 4],
    sony: [
      'Zrób dwa ujęcia zaplanowane do łączenia: sylwetkę na jasnym, gładkim tle (tło prześwietlone o 1–2 EV) i teksturę (gałęzie, kwiaty, miasto nocą).',
      'RAW, oba wywołane w Camera Raw z podobnym balansem bieli.'
    ],
    phone: [
      'Snapseed: Narzędzia → <b>Podwójna ekspozycja</b>, dodaj drugie zdjęcie, wybierz tryb (m.in. Lighten, Darken, Multiply, Screen; sprawdź listę) i krycie.',
      'Potem w historii zmian otwórz ten krok i pędzlem ogranicz teksturę do sylwetki.'
    ],
    analog: [
      'Zeskanuj dwa negatywy i połącz w PS jak pliki cyfrowe; w ciemni możesz naświetlić dwa negatywy kolejno na jednym papierze.'
    ],
    edycja: 'PS: oba zdjęcia jako warstwy, górna w trybie <b>Screen</b> (efekt filmowy) lub <b>Multiply</b> (ciemniejszy, graficzny). Dodaj maskę warstwy i miękkim pędzlem odsłoń teksturę tylko tam, gdzie chcesz. Na koniec wspólna krzywa i grading w Color.io, żeby obie części miały jeden klimat.',
    pulapki: [
      'Screen na dwóch jasnych obrazach wypłukuje kontrast; jeden z nich musi mieć duże ciemne partie.',
      'Różny balans bieli zdradza montaż; ujednolić go przed łączeniem.',
      'Pracuj w 16 bitach: po kilku warstwach i krzywych 8 bitów łatwo daje banding na niebie.'
    ],
    lessons: [24, 26, 14], sim: 37
  },

  {
    nr: 19, id: 'film-swap', g: 'G2', name: 'Film swap',
    short: 'Dwie osoby naświetlają tę samą rolkę filmu jedna po drugiej, a klatki nakładają się przypadkowo.',
    dev: { S: '~', T: '~', A: '✓' },
    devNote: { S: 'wymiana plików + PS', T: 'wymiana plików + Snapseed', A: 'jedna rolka, dwa aparaty' },
    level: 2,
    gear: ['rolka filmu', 'partner do wymiany'],
    co: 'Pierwsza osoba naświetla całą rolkę i zwija ją, zostawiając wystający język. Druga ładuje tę samą rolkę i naświetla ją jeszcze raz. Na każdej klatce są dwa obrazy z różnych miejsc, często z różnych miast, nałożone bez planu.',
    dlaczego: 'Fizycznie to podwójna ekspozycja: światło z obu naświetleń dodaje się na tej samej emulsji. Różnica polega na przypadku: nie wiesz, co jest już na klatce, więc nie dopasujesz kadrów. Klatki z dwóch aparatów zwykle nie pokrywają się równo, więc obrazy są przesunięte, a przerwy między klatkami robią paski. To jak jam session dwóch muzyków nagrywających osobno: harmonia wychodzi przypadkiem.',
    ops: [5, 1],
    sony: [
      'Wersja cyfrowa: ty i partner wymieniacie po 10–20 zdjęć i łączycie losowe pary w PS trybem Screen.'
    ],
    phone: [
      'Wymień zdjęcia ze znajomym i połącz w Snapseedzie: Podwójna ekspozycja, tryb Lighten lub Screen.'
    ],
    analog: [
      'Negatyw ISO 200–400; wybacza więcej niż slajd.',
      'Ustalcie korektę: każdy naświetla −1 EV (np. ISO 400 ustawione jako 800) albo obaj na nominalnej czułości, licząc na tolerancję negatywu.',
      'Pierwsza osoba przy ładowaniu zaznacza flamastrem na filmie miejsce przy znaczniku w aparacie; zwija tylko do chwili, gdy poczuje odczepienie filmu od szpuli, żeby został język.',
      'Druga osoba ładuje rolkę z tym samym znakiem w tym samym miejscu i robi 1–2 puste klatki z zaślepką.',
      'Opisz kasetę „naświetlona raz”, żeby nikt jej nie oddał do wywołania.'
    ],
    edycja: 'Skan poprawiaj ostrożnie: jedna krzywa i balans bieli dla całej rolki. Pełne skany z paskami między klatkami często wyglądają ciekawiej niż przycięte kadry.',
    pulapki: [
      'Zwinięcie rolki do końca chowa język; potrzebny wyciągacz albo ciemnia.',
      'Różne aparaty zaczynają pierwszą klatkę w innym miejscu; przesunięcie jest częścią efektu.',
      'Dwa naświetlenia na pełnej czułości w słońcu dają gęsty, mleczny negatyw.'
    ],
    lessons: [4], sim: 37
  },

  {
    nr: 20, id: 'sandwich-negatywow', g: 'G2', name: 'Sandwich negatywów',
    short: 'Dwa negatywy lub slajdy złożone razem w ramce powiększalnika lub skanera dają jeden obraz.',
    dev: { S: '~', T: '~', A: '✓' },
    devNote: { S: 'odpowiednik: Multiply/Screen w PS', T: 'odpowiednik w Snapseedzie', A: 'dwa negatywy w ramce' },
    level: 2,
    gear: ['powiększalnik lub skaner', 'dwa negatywy lub slajdy'],
    co: 'Kładziesz dwa wywołane negatywy (albo dwa slajdy) jeden na drugim i robisz z nich jedną odbitkę lub skan. Gęste miejsca jednego zasłaniają drugi, a przezroczyste pozwalają mu prześwitywać.',
    dlaczego: 'Światło przechodzi przez obie warstwy po kolei, więc każda klisza działa jak filtr, który przepuszcza tylko część tego, co przepuściła poprzednia: ich przepuszczalności się <b>mnożą</b>. Przy slajdach wynik jest ciemniejszy i działa jak tryb Multiply. Przy negatywach odbitka odwraca tony, więc wygrywa to, co jasne na którymkolwiek z dwóch zdjęć, i efekt przypomina Screen, czyli podwójną ekspozycję. To jak dwa kolorowe filtry założone na jedną latarkę: każdy coś zabiera.',
    ops: [3],
    sony: [
      'Odpowiednik cyfrowy: dwa zdjęcia jako warstwy w PS, tryb <b>Multiply</b> (jak sandwich slajdów) albo <b>Screen</b> (jak sandwich negatywów).'
    ],
    phone: [
      'Snapseed: Podwójna ekspozycja w trybie Multiply lub Darken (jak slajdy) albo Lighten (jak negatywy).'
    ],
    analog: [
      'Wybierz negatywy o małej gęstości (lekko niedoświetlone); dwa normalne razem są za gęste. Do slajdów odwrotnie: lekko prześwietlone.',
      'Złóż klisze emulsją do emulsji, żeby oba obrazy były blisko jednej płaszczyzny ostrości; ułóż kadr na podświetlarce.',
      'W powiększalniku wydłuż czas o 1–2 stopnie względem pojedynczego negatywu i zrób próbkę schodkową.'
    ],
    edycja: 'Skan dwóch kolorowych negatywów ma podwójnie pomarańczową podstawę: po odwróceniu balans wymaga mocnej korekty, a punkty czerni i bieli ustaw krzywą w Camera Raw.',
    pulapki: [
      'Dwie klisze nie leżą w jednej płaszczyźnie; przymknięcie obiektywu powiększalnika do f/8–f/11 pomaga.',
      'Kurz i odciski palców między kliszami trudno potem usunąć; czyść przed złożeniem.',
      'Dwa gęste negatywy wymagają bardzo długiego naświetlania i dają płaski obraz.'
    ],
    lessons: [29, 31], sim: 37
  },

  {
    nr: 21, id: 'hdr-bracketing', g: 'G2', name: 'HDR / bracketing',
    short: 'Kilka zdjęć o różnej jasności łączy się w jedno, na którym widać i niebo przy słońcu, i szczegóły w cieniu.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'BRK C 3/5 klatek', T: 'HDR wbudowany lub Pro', A: 'ręczny bracketing + skan' },
    level: 2,
    gear: ['statyw (zalecany)'],
    co: 'Robisz serię, np. −2, 0, +2 EV. Ciemna klatka ma niebo bez przepału, jasna ma szczegóły we wnętrzu. Program łączy je w jeden plik o bardzo dużej rozpiętości tonalnej, który potem trzeba „zmieścić” w zakresie ekranu.',
    dlaczego: 'Matryca ma ograniczony zakres: najjaśniejsze miejsca się przepalają, najciemniejsze toną w szumie. Każda klatka serii łapie inny wycinek jasności, a każdy 1 EV to podwojenie światła. Program bierze dla każdego piksela klatkę, w której był dobrze naświetlony, i przelicza wszystko na wspólną skalę obejmującą kilkanaście stopni. Potem krzywa (tone mapping) ściska tę skalę do ekranu, jak kompresor w studiu, który ścisza najgłośniejsze i podgłaśnia najcichsze fragmenty. Za mocny kompresor daje płaski, męczący dźwięk; za mocny tone mapping daje szare niebo i aureole.',
    ops: [1, 2, 4],
    sony: [
      'Statyw, tryb M, ISO 100, f/8 na Minolcie, MF. W M aparat zmienia przy bracketingu czas, a przysłona stoi, i tak ma być.',
      'Tryb wyzwalania <b>BRK C</b> (bracketing ciągły): 3 klatki co 2 EV albo 5 klatek co 1 EV (dostępne kroki sprawdź w menu).',
      'Wyzwalaj pilotem albo przytrzymaj spust do końca serii.',
      'Sprawdź histogramy: najciemniejsza klatka bez przepałów, najjaśniejsza z czytelnymi cieniami. Przy bardzo mocnym kontraście zrób dwie serie przesunięte o 2 EV.',
      'DRO/Auto HDR z menu łączy klatki tylko do JPEG; z RAW masz więcej kontroli.'
    ],
    phone: [
      'Zwykły tryb Zdjęcie już łączy kilka klatek automatycznie; HDR jest wbudowany.',
      'Do własnego HDR: Pro w RAW, trzy zdjęcia ze statywu z korektą −2, 0, +2 EV.',
      'Expert RAW zapisuje DNG złożony z wielu klatek, więc ma większą rozpiętość niż pojedynczy RAW z trybu Pro.'
    ],
    analog: [
      'Negatyw ma dużą tolerancję na prześwietlenie; często wystarczy jedna klatka naświetlona na cienie.',
      'Do pełnego HDR: statyw, trzy klatki co 2 EV, skan każdej z identycznymi ustawieniami, łączenie w PS.'
    ],
    edycja: 'Camera Raw 13: zaznacz serię na pasku miniatur, prawy klik → <b>Merge to HDR</b> (Align Images, przy ruchu Deghost). Powstaje DNG, który edytujesz jak zwykły RAW, z suwakiem ekspozycji w szerszym zakresie. Highlights w dół, Shadows w górę z umiarem, kontrast lokalny raczej Texture niż Clarity, żeby uniknąć aureol.',
    pulapki: [
      'Ruch liści i ludzi między klatkami daje duchy; włącz Deghost.',
      'Aureole wokół drzew i budynków to znak przesadzonego tone mappingu.',
      'Za mały krok (0,3 EV) nic nie daje; przy mocnym kontraście 2 EV między klatkami.',
      'Bez statywu klatki się rozjeżdżają; Align pomaga, ale obcina brzegi.'
    ],
    lessons: [4, 13, 14, 24], sim: 41
  },

  {
    nr: 22, id: 'focus-stacking', g: 'G2', name: 'Focus stacking',
    short: 'Kilka zdjęć z ostrością w różnych miejscach składa się w jedno, ostre od przodu do tyłu.',
    dev: { S: '✓', T: '~', A: '~' },
    devNote: { S: 'seria z MF + PS', T: 'MF w Pro, głównie makro', A: 'skan + PS' },
    level: 2,
    gear: ['statyw', 'Photoshop', 'szyna makro (opcjonalnie)'],
    co: 'W makro i przy otwartej przysłonie głębia ostrości ma milimetry. Robisz serię, za każdym razem przesuwając ostrość trochę dalej, a program składa z każdej klatki tylko ostre fragmenty.',
    dlaczego: 'Program porównuje klatki fragment po fragmencie i szuka, gdzie jest najwięcej drobnego detalu, czyli najwięcej gwałtownych zmian jasności na małym obszarze (wysokie częstotliwości). Rozmycie to właśnie brak takich zmian. Dla każdego miejsca wybiera klatkę z najostrzejszym detalem i skleja je maskami. To jak nagranie utworu w kilku podejściach i złożenie go z najlepszych taktów. Przymknięcie do f/16–f/22 dałoby głębię bez sklejania, ale dyfrakcja rozmyłaby wszystko po trochu.',
    ops: [11],
    sony: [
      'Statyw, tryb M, f/5,6–f/8 (najostrzejszy zakres Minolty), ISO 100, stały balans bieli, RAW.',
      'MF z peakingiem i powiększeniem: zacznij od najbliższego punktu i przesuwaj ostrość małymi krokami, tak by ostre strefy na siebie zachodziły. W makro 10–30 klatek, w pejzażu 3–5.',
      'W makro lepiej przesuwać cały aparat szyną niż kręcić pierścieniem, bo skala zostaje stała.',
      'Po każdym ruchu pierścienia wyzwalaj samowyzwalaczem 2 s albo pilotem.'
    ],
    phone: [
      'Tryb Pro, ostrość ręczna, statyw, kilka zdjęć z coraz dalszą ostrością.',
      'W zwykłych kadrach telefon ma dużą głębię ostrości, więc stacking ma sens głównie w makro z bliska.'
    ],
    analog: [
      'Statyw, kilka klatek z różną ostrością, skan z identycznymi ustawieniami, łączenie w PS; w praktyce rzadko się opłaca.'
    ],
    edycja: 'PS: <b>File → Scripts → Load Files into Stack</b> (Attempt to Automatically Align), zaznacz wszystkie warstwy i <b>Edit → Auto-Blend Layers → Stack Images</b> z Seamless Tones and Colors. Sprawdź krawędzie przy 100% i popraw maski pędzlem.',
    pulapki: [
      'Zmiana ostrości zmienia powiększenie (focus breathing); wyrównanie to poprawia, ale obcina brzegi, więc zostaw zapas w kadrze.',
      'Ruch obiektu (wiatr, owad) psuje składanie; fotografuj w bezwietrzny ranek albo w domu.',
      'Za duży krok między klatkami zostawia rozmyty pas; lepiej za dużo klatek niż za mało.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 23, id: 'panorama', g: 'G2', name: 'Panorama',
    short: 'Szeroki widok sklejony z kilku zdjęć, z dużą rozdzielczością i bez zniekształceń szerokiego kąta.',
    dev: { S: '✓', T: '✓', A: '~' },
    devNote: { S: 'seria + Photomerge', T: 'tryb Panorama', A: 'seria + skan' },
    level: 2,
    gear: ['statyw z poziomicą (zalecany)'],
    co: 'Robisz serię zdjęć, obracając aparat w poziomie, z zakładką między kolejnymi kadrami. Program znajduje wspólne punkty, wygina zdjęcia i skleja je w jeden pas. Z Minoltą 50 mm trzymaną pionowo wychodzi panorama o rozdzielczości kilkudziesięciu megapikseli.',
    dlaczego: 'Każde zdjęcie to wycinek widoku pod innym kątem. Program dopasowuje wspólne fragmenty z zakładek, rzutuje wszystkie wycinki na wspólną powierzchnię (np. walec) i, ponieważ nowa siatka pikseli nie trafia dokładnie w starą, „zgaduje” wartości pomiędzy sąsiednimi pikselami. Żeby bliskie i dalekie przedmioty się zgadzały, obraca się aparat wokół punktu w obiektywie (źrenicy wejściowej), a nie wokół siebie. To jak nagrywanie chóru kilkoma mikrofonami: trzeba je ustawić tak, by głosy na styku się pokrywały.',
    ops: [8, 7],
    sony: [
      'Lepiej seria niż Sweep Panorama: Sweep zapisuje tylko JPEG o ograniczonej rozdzielczości, a z Minoltą bez styków aparat nie zna ogniskowej, więc sklejanie bywa zawodne.',
      'Aparat w pionie, Minolta 50 mm, tryb M, f/8, stały czas, ISO i balans bieli; ekspozycję ustal na najjaśniejszym fragmencie, żeby nic się nie przepaliło.',
      'MF na główny plan, potem bez zmian.',
      'Zakładka 30–50%: obracaj o mniej więcej połowę szerokości kadru. Statyw wypoziomowany; z ręki obracaj aparat wokół obiektywu, nie wokół siebie.'
    ],
    phone: [
      'Tryb Panorama: prowadź telefon powoli i równo, trzymając wskaźnik na linii.',
      'Dla lepszej jakości: zablokuj ekspozycję, zrób serię zwykłych zdjęć z zakładką i sklej w PS.'
    ],
    analog: [
      'Seria jak w cyfrze, stała ekspozycja, skan z identycznymi ustawieniami, sklejanie w PS.',
      'Bliskie przedmioty w kadrze wymagają obrotu wokół źrenicy wejściowej; przy dalekim pejzażu wystarczy statyw.'
    ],
    edycja: 'Camera Raw 13: zaznacz serię, prawy klik → <b>Merge to Panorama</b> (rzut Cylindrical lub Spherical, Boundary Warp zamiast przycinania); wynik to DNG. Albo PS: <b>File → Automate → Photomerge</b>. Kolory i ekspozycję ujednolić przed łączeniem.',
    pulapki: [
      'Polaryzator przy szerokiej panoramie robi na niebie ciemną plamę; zdejmij go.',
      'Bliskie przedmioty przy obrocie poza źrenicą wejściową nie pasują do siebie (paralaksa).',
      'Ruchome elementy (fale, ludzie) na zakładkach rozcinają się na pół; popraw maską w PS.',
      'Auto WB lub automat ekspozycji dają pasy na niebie.'
    ],
    lessons: [], sim: null
  },

  {
    nr: 24, id: 'metoda-brenizera', g: 'G2', name: 'Metoda Brenizera',
    short: 'Portret o szerokim kadrze i bardzo płytkiej głębi ostrości, jakiej nie da żaden zwykły szeroki obiektyw.',
    dev: { S: '✓', T: '~', A: '~' },
    devNote: { S: 'Minolta 50 lub 135, seria', T: 'mała matryca, słaby efekt', A: 'wiele klatek + skan' },
    level: 3,
    gear: ['jasny obiektyw 50 mm lub 135 mm', 'Photoshop'],
    co: 'Robisz portret Minoltą 135 mm przy otwartej przysłonie, a potem fotografujesz otoczenie postaci siatką 3×3 do 5×5 zdjęć bez zmiany ostrości. Po sklejeniu masz kadr szeroki jak z obiektywu 35–50 mm, ale z rozmyciem tła jak z 135 mm przy f/2,8, bo to właśnie jest 135 mm przy f/2,8.',
    dlaczego: 'Rozmycie tła zależy od tego, jak duży jest krążek rozmycia w porównaniu z postacią w kadrze, a to rośnie z ogniskową i z otwarciem przysłony. Szeroki obiektyw przy tej samej przysłonie ma mały otwór i rozmywa słabo. Sklejając wiele zdjęć z dłuższej ogniskowej, dostajesz szeroki kadr, w którym zostaje rozmycie długiej ogniskowej. Wynik wygląda jak zdjęcie z nieistniejącego, bardzo jasnego szerokiego obiektywu. To jak nagranie dużej sali kilkoma bliskimi mikrofonami zamiast jednym z daleka: każdy łapie bliski, intymny dźwięk, a razem obejmują całość.',
    ops: [8],
    sony: [
      'Minolta 50 mm f/1,4–1,7 otwarta albo 135 mm przy f/2,8–f/3,5. Tryb M, stały czas, ISO i balans bieli.',
      'MF z powiększeniem na oko modela, potem nie dotykaj pierścienia. Ręczna ostrość i przysłona Minolty to tu zaleta: nic się nie zmienia między klatkami.',
      'Najpierw zdjęcie twarzy, potem otoczenie rzędami, od góry w dół, z zakładką 30–40%. Przy 135 mm 15–40 zdjęć, przy 50 mm 6–15.',
      'Model stoi nieruchomo do końca serii; ty obracasz aparat w miejscu, nie robisz kroków.'
    ],
    phone: [
      'Obiektyw 3× w trybie Pro z ręczną ostrością; mała matryca rozmywa słabo, więc efekt jest ledwo widoczny.'
    ],
    analog: [
      'Możliwe lustrzanką z 135 mm, ale jeden kadr to 10–30 klatek filmu i skan każdej z tymi samymi ustawieniami.'
    ],
    edycja: 'Camera Raw: identyczne ustawienia dla całej serii, potem <b>Merge to Panorama</b> (rzut Perspective lub Cylindrical). Gdy nie chce się złożyć, spróbuj PS Photomerge w trybie Auto. Twarz z pierwszego zdjęcia wklej warstwą na wierzch, jeśli w panoramie się zdeformowała.',
    pulapki: [
      'Jednolite, rozmyte tło nie daje programowi punktów zaczepienia; dawaj 40% zakładki i łap w kadrach jakieś krawędzie.',
      'Model mrugnie lub się poruszy między klatkami; twarz fotografuj na początku i na końcu serii.',
      'Chmury zmieniające światło dają łaty na tle.',
      'Z 135 mm z bliska trudno to skleić; zacznij od 50 mm i siatki 3×3.'
    ],
    lessons: [7], sim: 42
  },

  {
    nr: 25, id: 'tilt-shift-miniatura', g: 'G2', name: 'Tilt-shift / miniatura',
    short: 'Prawdziwe miasto wygląda jak makieta: wąski pas ostrości i mocne rozmycie nad nim i pod nim.',
    dev: { S: '✓', T: '✓', A: '~' },
    devNote: { S: 'Picture Effect Miniature', T: 'Snapseed: Tilt-Shift', A: 'freelensing lub edycja skanu' },
    level: 1,
    gear: [],
    co: 'Fotografujesz z góry (z wieży, mostu, dachu) ruchliwą scenę i zostawiasz ostry tylko wąski poziomy pas. Tak płytką głębię mózg zna z bliskich zdjęć małych przedmiotów, więc uznaje ulicę za makietę.',
    dlaczego: 'Przy fotografowaniu z bliska głębia ostrości jest płytka. Rozmyta góra i dół kadru przy widoku z góry podsuwają mózgowi właśnie małą odległość, więc wnioskuje, że auta są zabawkami. Prawdziwy obiektyw tilt-shift przechyla płaszczyznę ostrości względem matrycy, freelensing robi to samo krzywo trzymanym obiektywem, a edycja tylko udaje rozmycie, usuwając drobny detal poza pasem. Podbite nasycenie i kontrast dopełniają wrażenie plastiku. To jak dźwięk nagrany tuż przy instrumencie: od razu słychać, że mikrofon był blisko.',
    ops: [11, 8],
    sony: [
      'Picture Effect → <b>Miniature</b>: działa tylko w JPEG (RAW wyłączony), położenie ostrego pasa wybierasz w ustawieniach efektu (sprawdź w menu).',
      'Kadr z wysokiego punktu, 30–60° w dół; Minolta 50 mm lub 135 mm.',
      'Prawdziwe przechylenie płaszczyzny ostrości: freelensing Minoltą 50 mm (technika 30).'
    ],
    phone: [
      'Snapseed: Narzędzia → <b>Tilt-Shift</b>, ustaw szerokość pasa i siłę rozmycia, potem podbij nasycenie.'
    ],
    analog: [
      'Prawdziwy tilt-shift na filmie daje aparat wielkoformatowy albo obiektyw z przechyłem; w małym obrazku zostaje efekt w edycji skanu.'
    ],
    edycja: 'PS: <b>Filter → Blur Gallery → Tilt-Shift</b>, potem Vibrance i Contrast w Camera Raw. Rozmycie musi narastać stopniowo od pasa, inaczej widać montaż.',
    pulapki: [
      'Widok z poziomu ulicy nie działa; potrzebna perspektywa z góry.',
      'Wysokie pionowe obiekty przecinające pas ostrości zdradzają trik.',
      'JPEG z efektem nie da się cofnąć; zrób też zwykłe ujęcie w RAW.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 26, id: 'joiner', g: 'G2', name: 'Joiner, kolaż w stylu Hockneya',
    short: 'Kolaż z wielu nachodzących na siebie zdjęć, który pokazuje scenę z kilku chwil i kątów naraz.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'seria z ręki + PS', T: 'seria + PS lub aplikacja', A: 'odbitki + klej' },
    level: 1,
    gear: ['odbitki lub Photoshop'],
    co: 'Fotografujesz scenę kawałek po kawałku, celowo z lekko różnych punktów i w różnych chwilach, i układasz zdjęcia jak mozaikę o nierównych brzegach. W przeciwieństwie do panoramy szwy są widoczne i o to chodzi: obraz składa się z kolejnych spojrzeń, a nie z jednego mrugnięcia migawki.',
    dlaczego: 'Pojedyncze zdjęcie to jedno oko i jedna chwila. Oko w rzeczywistości skacze po scenie, a mózg skleja te spojrzenia w całość. Joiner pokazuje ten proces: każdy kadr ma swoją perspektywę, a drobne niezgodności opowiadają o ruchu i upływie czasu. David Hockney robił tak z polaroidów i odbitek. To jak fuga, w której ten sam temat wchodzi kolejno w różnych głosach.',
    ops: [8],
    sony: [
      'Minolta 50 mm, tryb A; różnice jasności między kadrami są częścią stylu, więc stała ekspozycja nie jest konieczna.',
      'Fotografuj z ręki fragmenty sceny w szachownicę, 20–60 zdjęć, zmieniając lekko pozycję i odległość.',
      'Ludzie mogą się ruszać i pojawiać kilka razy; to zaleta.'
    ],
    phone: [
      'Seria zdjęć z ręki z zakładką; ułóż je w PS albo w aplikacji do kolaży z dowolnym układem (sprawdź, czy pozwala obracać i nakładać zdjęcia).'
    ],
    analog: [
      'Odbitki 10×15 albo polaroidy ułożone na kartonie i przyklejone.'
    ],
    edycja: 'PS: duże płótno, każde zdjęcie jako warstwa (<b>File → Place Embedded</b>), lekki obrót (Ctrl+T), cienka biała ramka lub cień, żeby było widać krawędzie odbitek. Na końcu wspólny grading na scalonej warstwie (Filter → Camera Raw Filter) albo w Color.io.',
    pulapki: [
      'Zbyt równe ułożenie wygląda jak nieudana panorama; potrzebna celowa nieregularność.',
      'Za mało nakładania gubi ciągłość sceny; ważne linie (horyzont, krawędź stołu) powinny przechodzić przez kilka kadrów.',
      'Joiner z kilkudziesięciu RAW-ów jest ciężki; eksportuj klatki do JPEG ok. 3000 px przed układaniem.'
    ],
    lessons: [], sim: null
  },

  // ===================== G3. Przed obiektywem i optyka =====================
  {
    nr: 27, id: 'pryzmat-krysztal', g: 'G3', name: 'Pryzmat, kryształ, szkło',
    short: 'Pryzmat, kryształ lub kawałek szkła przy obiektywie dodaje tęczowe smugi, odbicia i rozmyte kopie sceny.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'pryzmat przy obiektywie', T: 'mały pryzmat przy szkle', A: 'najwygodniej w lustrzance' },
    level: 1,
    gear: ['pryzmat szklany, kryształ lub kieliszek'],
    co: 'Trzymasz pryzmat tuż przed obiektywem, przy krawędzi kadru. Część obrazu przechodzi przez szkło i zostaje odbita albo przesunięta: pojawia się rozmyta kopia sceny, tęczowy pas albo poświata. Reszta kadru zostaje czysta.',
    dlaczego: 'Szkło załamuje światło, czyli zmienia jego kierunek, a krótkie fale (niebieskie) skręcają mocniej niż długie (czerwone), więc białe światło rozszczepia się w tęczę. Ścianki pryzmatu działają też jak lustra i wrzucają w kadr obraz spoza niego. Ponieważ szkło jest bardzo blisko obiektywu, daleko poza głębią ostrości, wychodzi jako miękka mgła. To jak efekt chorus na gitarze: do czystego dźwięku dochodzą przesunięte kopie, które go rozmywają i barwią.',
    ops: [8],
    sony: [
      'Minolta 50 mm lub 28 mm, przysłona f/1,7–f/2,8, żeby pryzmat był miękki. Tryb A, Auto ISO.',
      'Ostrość MF z powiększeniem na obiekt; peaking przez szkło bywa mylący.',
      'Obracaj pryzmat powoli przy krawędzi przedniej soczewki i obserwuj efekt w wizjerze; słońce lub lampa z boku daje tęczę.',
      'Tryb seryjny i wiele wariantów, bo efekt zmienia się z każdym milimetrem.'
    ],
    phone: [
      'Mały pryzmat tuż przy obiektywie 1×, zasłaniający część kadru; ostrość dotknięciem na obiekcie.'
    ],
    analog: [
      'Jak w cyfrze. Lustrzanka pokazuje efekt w wizjerze, dalmierz nie, więc w dalmierzu fotografujesz na wyczucie.'
    ],
    edycja: 'Tęczę wzmocnisz suwakiem Vibrance albo lokalnie pędzlem z Saturation. Gdy mgła zjada kontrast, podnieś Dehaze tylko na części bez efektu.',
    pulapki: [
      'Przy f/8 i mniejszym otworze pryzmat robi się ostry i widać na nim rysy i kurz.',
      'Za dużo szkła w kadrze daje płaską, mleczną papkę; zostaw większość kadru czystą.',
      'Ostre krawędzie pryzmatu rysują przednią soczewkę; nie dotykaj nim szkła.'
    ],
    lessons: [], sim: null
  },

  {
    nr: 28, id: 'frenching', g: 'G3', name: 'Fotografowanie przez coś (frenching)',
    short: 'Liście, firanka lub szyba tuż przed obiektywem stają się kolorową mgłą, która otula ostry obiekt w głębi.',
    dev: { S: '✓', T: '~', A: '✓' },
    devNote: { S: 'Minolta otwarta', T: 'słabe rozmycie, obiektyw 3×', A: 'jasny obiektyw otwarty' },
    level: 1,
    gear: [],
    co: 'Coś trzymasz bardzo blisko obiektywu: kwiaty, trawę, firankę, szybę z kroplami. Przy otwartej przysłonie te rzeczy rozmywają się w plamy koloru, a osoba w głębi jest ostra i wygląda, jakby była obserwowana ukradkiem.',
    dlaczego: 'Rzeczy tuż przy obiektywie są daleko poza głębią ostrości, a szeroko otwarta przysłona sprawia, że każdy ich punkt zamienia się w duży krąg. Ten krąg jest półprzezroczysty, bo światło od obiektu w głębi przechodzi obok liścia przez resztę otworu przysłony. Dlatego liść nie zasłania, tylko zabarwia. To jak cichy pogłos przed głównym dźwiękiem: buduje przestrzeń, nie zagłuszając melodii.',
    ops: [11, 8],
    sony: [
      'Minolta 50 mm f/1,4–1,7 lub 135 mm, przysłona całkiem otwarta, tryb A, Auto ISO.',
      'Liście lub kwiaty 1–5 cm od przedniej soczewki, przy krawędzi kadru.',
      'MF z powiększeniem na oczy; peaking może zaznaczać fałszywe krawędzie, więc sprawdzaj w powiększeniu.'
    ],
    phone: [
      'Obiektyw 3× i przedmiot możliwie blisko szkła; mała matryca rozmywa słabo, więc efekt jest delikatniejszy.'
    ],
    analog: [
      'Jasny obiektyw otwarty do końca; efekt zobaczysz w lustrzance, w dalmierzu nie.'
    ],
    edycja: 'Rozmyty pierwszy plan obniża kontrast całości: podnieś Contrast lub Dehaze maską tylko na obiekcie. W Color.io FX Diffusion może pogłębić mgłę.',
    pulapki: [
      'Przy f/8 przedmiot przed obiektywem robi się wyraźny i brzydki.',
      'Za dużo zasłony na środku kadru zabiera kontrast z twarzy.',
      'Szyba ustawiona ukośnie odbija światło; trzymaj ją prostopadle do osi obiektywu.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 29, id: 'soft-focus-diy', g: 'G3', name: 'Soft focus DIY',
    short: 'Miękka poświata wokół świateł i zmiękczone kontury, jak w portretach z lat 30.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'pończocha lub filtr UV', T: 'tkanina, chuchnięcie', A: 'pończocha lub filtr UV' },
    level: 1,
    gear: ['cienka pończocha lub tiul', 'tani filtr UV i wazelina'],
    co: 'Naciągasz cienką pończochę na obiektyw, smarujesz brzegi taniego filtra UV wazeliną albo chuchasz na filtr tuż przed zdjęciem. Szczegóły zostają, ale jasne miejsca rozlewają się w mleczną poświatę.',
    dlaczego: 'Część światła przechodzi czysto i rysuje ostry obraz, a część rozprasza się na włóknach, tłuszczu albo kropelkach pary i ląduje obok. Na zdjęciu nakładają się więc dwa obrazy, ostry i bardzo rozmyty, w proporcji, którą ustalasz grubością warstwy. Najbardziej widać to wokół świateł, bo rozproszona część jasnego miejsca jest mocna w porównaniu z ciemnym otoczeniem. To jak pogłos dodany do suchego wokalu: głos zostaje wyraźny, ale otacza go aura. Czarna pończocha zachowuje więcej kontrastu, biała rozjaśnia cienie.',
    ops: [5, 11],
    sony: [
      'Minolta 50 mm, przysłona f/2–f/4; bardziej otwarta przysłona daje mocniejszy efekt. Tryb A, Auto ISO.',
      'Pończochę naciągnij na przód obiektywu i przytrzymaj gumką albo umieść między obiektywem a adapterem (efekt mocniejszy).',
      'Wazelina tylko na filtrze UV, cienko, na brzegach; środek zostaw czysty. Nigdy na soczewce.',
      'MF z powiększeniem; peaking przez dyfuzor działa słabo.'
    ],
    phone: [
      'Kawałek tiulu lub folii z odrobiną balsamu przy obiektywie; chuchnięcie na szkło daje efekt na kilka sekund.'
    ],
    analog: [
      'Jak w cyfrze; na negatywie cz-b efekt jest szczególnie ładny w miękkim świetle.',
      'Dyfuzor pod obiektywem powiększalnika działa odwrotnie: rozlewają się cienie, a nie światła.'
    ],
    edycja: 'Color.io: FX <b>Diffusion</b>, a dla ciepłej filmowej poświaty <b>Halation</b>. W PS: kopia warstwy, Gaussian Blur 20–40 px, tryb Screen lub Lighten, krycie 20–40%. W Snapseedzie: Glamour Glow.',
    pulapki: [
      'Za dużo wazeliny daje rozmazaną plamę bez ostrego rdzenia.',
      'Pod światło efekt jest bardzo silny i kontrast spada; ustaw się bokiem do słońca.',
      'Tłuste palce łatwo trafiają na soczewkę; trzymaj osobny, tani filtr tylko do tego.'
    ],
    lessons: [31], sim: null
  },

  {
    nr: 30, id: 'freelensing', g: 'G3', name: 'Freelensing / lens whacking',
    short: 'Obiektyw odłączony od aparatu i przechylany w dłoni daje ukośny pas ostrości i ciepłe flary z boku.',
    dev: { S: '✓', T: '✗', A: '~' },
    devNote: { S: 'krótki rejestr bagnetu E', T: 'obiektyw wbudowany', A: 'tylko makro, przecieki światła' },
    level: 3,
    gear: ['obiektyw manualny 50 mm', 'gruszka do kurzu'],
    co: 'Zdejmujesz Minoltę z adaptera i trzymasz ją tuż przed bagnetem aparatu, lekko przechyloną. Płaszczyzna ostrości staje ukośnie, więc ostry jest pas biegnący pod kątem, a reszta się rozmywa. Szczelina między obiektywem a aparatem wpuszcza światło, które robi ciepłe flary.',
    dlaczego: 'Normalnie obiektyw jest równoległy do matrycy, więc płaszczyzna ostrości też jest równoległa. Przechylenie obiektywu przechyla tę płaszczyznę; to zasada obiektywów tilt-shift. Bezlusterkowiec ma krótki rejestr, czyli małą odległość bagnetu od matrycy (ok. 18 mm), a Minolta jest zaprojektowana na ok. 43,5 mm. Dlatego trzymając ją ok. 2,5 cm przed bagnetem, możesz ostrzyć aż do nieskończoności, a przybliżając, wchodzisz w zbliżenia. To jak ustawienie mikrofonu ukośnie do sceny: jedna strona brzmi blisko i wyraźnie, druga z daleka.',
    ops: [8],
    sony: [
      'Menu: <b>Release w/o Lens</b> na Enable, inaczej migawka nie zadziała bez obiektywu.',
      'Tryb M, czas 1/250–1/500 s w dzień, Auto ISO. Przysłona Minolty działa pierścieniem także poza adapterem; zacznij od f/1,7–f/2,8.',
      'Pierścień ostrości na nieskończoność, obiektyw ok. 2–2,5 cm przed bagnetem, przechylaj lekko w jedną stronę; ostrość ustawiasz odległością i kątem, patrząc na peaking.',
      'Aparat bagnetem w dół lub w bok, nie w górę. Tryb seryjny i dużo klatek.'
    ],
    phone: [],
    analog: [
      'Lustrzanka ma rejestr taki, na jaki projektowano obiektyw, więc odsunięty obiektyw ostrzy tylko z bliska. Szczelina naświetla film i zwykle daje mocne przecieki; ćwicz na cyfrze.'
    ],
    edycja: 'Flary od szczeliny zostaw albo osłab maską z Dehaze; kolory ociepl w Color.io. Pas ostrości możesz podkreślić pędzlem z Texture.',
    pulapki: [
      '<b>Kurz na matrycy:</b> odsłonięty bagnet zbiera pył. Rób to w bezwietrznym miejscu, bagnetem w dół, krótko, a potem przedmuchaj gruszką.',
      'Tylna soczewka nie może dotknąć matrycy ani wejść w bagnet.',
      'Trzymaj obiektyw pewnie; upadek kończy się wgnieceniem albo pękniętym szkłem.',
      'Efekt trudno powtórzyć dwa razy tak samo; rób serię.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 31, id: 'makro-odwrocony-obiektyw', g: 'G3', name: 'Makro z odwróconym obiektywem',
    short: 'Odwrócona Minolta staje się obiektywem makro ze skalą w okolicy 1:1 lub większą.',
    dev: { S: '✓', T: '~', A: '✓' },
    devNote: { S: 'pierścień odwracający', T: 'soczewka makro na klips', A: 'pierścień odwracający' },
    level: 2,
    gear: ['pierścień odwracający (gwint filtra na bagnet E)', 'statyw lub szyna makro', 'latarka lub lampa'],
    co: 'Obiektyw mocujesz do aparatu przodem, za gwint filtra, przez pierścień odwracający. Fotografujesz z odległości kilku centymetrów: oczy owada, strukturę liścia, łuski skrzydła. Głębia ostrości ma ułamek milimetra.',
    dlaczego: 'Obiektyw normalnie zmniejsza duży świat do małego obrazu na matrycy. Odwrócony robi odwrotnie: mały przedmiot tuż przed nim zostaje powiększony na matrycę. Im krótsza ogniskowa, tym większe powiększenie: z 50 mm wychodzi mniej więcej 1:1, z 28 mm wyraźnie więcej. Przysłonę Minolty ustawia się pierścieniem, więc działa także po odwróceniu, co jest dużą zaletą starych stałek. To jak lornetka trzymana od drugiej strony, tylko tu zamiast oddalać, przybliża.',
    ops: [8],
    sony: [
      'Pierścień odwracający z gwintem jak filtr Minolty (sprawdź średnicę, np. 49 lub 55 mm) i bagnetem E.',
      'Menu: <b>Release w/o Lens</b> na Enable, bo aparat nie widzi obiektywu.',
      'Tryb M, przysłona f/5,6–f/8 pierścieniem, czas 1/160–1/250 s z ręki lub dowolny ze statywu, Auto ISO.',
      'Ostrzysz przesuwając cały aparat (szyna makro albo kołysanie ciałem), z peakingiem i powiększeniem; pierścień ostrości zmienia głównie skalę.',
      'Światło z boku: lampa lub latarka; przy tej skali i f/8 światła jest mało.'
    ],
    phone: [
      'Soczewka makro na klips; ewentualnie stary obiektyw trzymany odwrotnie przed obiektywem telefonu (trudne do utrzymania).'
    ],
    analog: [
      'Pierścień odwracający na bagnet lustrzanki; pomiar przez obiektyw przy przymkniętej przysłonie.',
      'Lustrzanka pokazuje dokładnie to, co zarejestruje film; dalmierz się tu nie nadaje.'
    ],
    edycja: 'Przy dużej skali widać każdy pyłek na matrycy: w Camera Raw Spot Removal z opcją Visualize Spots. Płytką głębię rozwiążesz focus stackingiem (technika 22).',
    pulapki: [
      'Po odwróceniu tylna soczewka i dźwignia przysłony są od strony obiektu, bez osłony; chroń je przed kurzem, palcami i uderzeniem.',
      'Głębia przy 1:1 i f/8 to ok. pół milimetra; każde drżenie przesuwa ostrość, więc rób serie.',
      'Przy f/16 dyfrakcja rozmywa detal; f/5,6–f/8 to rozsądny zakres.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 32, id: 'pierscienie-posrednie', g: 'G3', name: 'Pierścienie pośrednie',
    short: 'Puste tuleje między aparatem a obiektywem pozwalają podejść bliżej i robić makro bez dodatkowego szkła.',
    dev: { S: '✓', T: '✗', A: '✓' },
    devNote: { S: 'tuleje E bez styków', T: 'obiektyw wbudowany', A: 'tuleje do bagnetu' },
    level: 1,
    gear: ['pierścienie pośrednie (wersja bez styków wystarczy)'],
    co: 'Między aparat a adapter z Minoltą wkładasz pustą tuleję 10–30 mm. Obiektyw jest dalej od matrycy, więc ostrzy dużo bliżej, ale traci nieskończoność. Z 50 mm i tuleją 25 mm dostajesz mniej więcej połowę skali naturalnej.',
    dlaczego: 'Obiektyw ostrzy na bliskie rzeczy, odsuwając się od matrycy. Pierścień ostrości ma ograniczony skok, a tuleja dokłada brakującą odległość. Im dłuższa tuleja w porównaniu z ogniskową, tym większe powiększenie: tuleja równa ogniskowej daje mniej więcej 1:1, dlatego z krótszym obiektywem łatwiej o duże powiększenie. Światło rozkłada się na większy obraz, więc na każdy piksel przypada go mniej i trzeba dłużej naświetlać. To jak wysunięcie suwaka puzonu: ten sam instrument gra w innym zakresie.',
    ops: [8, 1],
    sony: [
      'Kolejność: aparat, tuleje, adapter MD, obiektyw. Tanie tuleje bez styków w zupełności wystarczą do Minolty.',
      'Tryb A lub M, przysłona f/8, Auto ISO; aparat mierzy przez obiektyw, więc sam uwzględni utratę światła.',
      'Ostrzysz głównie odległością aparatu, z peakingiem i powiększeniem.'
    ],
    phone: [],
    analog: [
      'Tuleje do bagnetu aparatu; pomiar przez obiektyw koryguje ekspozycję sam.',
      'Z zewnętrznym światłomierzem wydłuż czas: przy skali 1:1 o ok. 2 EV.'
    ],
    edycja: 'Jak przy odwróconym obiektywie: usuwanie kurzu, kontrast lokalny Texture, ewentualnie focus stacking.',
    pulapki: [
      'Z 135 mm tuleje dają małe powiększenie; lepiej 50 mm.',
      'Z tuleją nie zrobisz zwykłego zdjęcia z daleka; zdejmuj ją między ujęciami.',
      'Tanie tuleje odbijają światło od błyszczącego wnętrza i obniżają kontrast.'
    ],
    lessons: [7, 4], sim: null
  },

  {
    nr: 33, id: 'pinhole', g: 'G3', name: 'Pinhole',
    short: 'Zdjęcie bez obiektywu, przez dziurkę od igły: miękkie, z ogromną głębią i ciemnymi rogami.',
    dev: { S: '✓', T: '✗', A: '✓' },
    devNote: { S: 'przekłuta zaślepka body', T: 'nie zdejmiesz obiektywu', A: 'zaślepka lub puszka' },
    level: 2,
    gear: ['zaślepka body E', 'blaszka z puszki, igła, drobny papier ścierny', 'statyw'],
    co: 'W zaślepce body wycinasz otwór, zaklejasz go cienką blaszką z dziurką ok. 0,2 mm i zakładasz zamiast obiektywu. Obraz jest miękki, ale wszystko od kilkunastu centymetrów do nieskończoności jest jednakowo (nie)ostre. Czasy są długie: w dzień od ułamków sekundy do sekundy.',
    dlaczego: 'Mała dziurka przepuszcza z każdego punktu sceny tylko wąską wiązkę, która trafia w jedno miejsce matrycy, więc obraz powstaje bez soczewki. Większa dziurka daje jaśniejszy, ale bardziej rozmyty obraz. Zbyt mała też rozmywa, bo światło przechodzące przez wąski otwór rozlewa się (dyfrakcja), więc istnieje rozmiar najlepszy. Dla zaślepki na bagnecie E (ok. 18–20 mm od matrycy) to ok. 0,2 mm, czyli przysłona rzędu f/90–f/100. To jak dziurka w kartonie przy zaćmieniu słońca: obraz tarczy na ziemi rysuje sam otwór.',
    ops: [8, 1],
    sony: [
      'Menu: <b>Release w/o Lens</b> na Enable.',
      'Tryb A lub M, ISO 400–1600, statyw; aparat sam zmierzy ekspozycję (w dzień zwykle 1/15–1 s, w pomieszczeniu sekundy, dłużej niż 30 s w BULB).',
      'Samowyzwalacz 2 s; Long Exposure NR włączony przy czasach od sekundy.',
      'Podgląd jest ciemny i ziarnisty, ale wystarcza do kadrowania; ostrości się nie ustawia.'
    ],
    phone: [],
    analog: [
      'Zaślepka body z dziurką w lustrzance (lustro nie przeszkadza) albo puszka lub pudełko z papierem fotograficznym.',
      'Przysłonę wylicz z odległości dziurki od filmu i jej średnicy (kalkulatory pinhole w sieci), dolicz korektę Schwarzschilda; w słońcu na ISO 100 wychodzi rzędu sekundy lub kilku.'
    ],
    edycja: 'Pinhole ma mało kontrastu: krzywa S i Texture w Camera Raw. Winiety nie usuwaj, to charakter tej techniki. Plamy kurzu usuń pędzlem korygującym.',
    pulapki: [
      'Przy f/90 każdy pyłek na matrycy jest ostrą czarną kropką; wyczyść matrycę przed sesją.',
      'Postrzępiona dziurka daje bardzo miękki obraz; przekłuwaj, obracając igłę, i przeszlifuj obie strony.',
      'Błyszczące wnętrze zaślepki odbija światło; pomaluj je na czarno matowo.'
    ],
    lessons: [4, 7], sim: 44
  },

  {
    nr: 34, id: 'ksztalty-bokeh', g: 'G3', name: 'Kształty bokeh',
    short: 'Rozmyte światła w tle przyjmują kształt serc, gwiazdek lub liter wyciętych w czarnym papierze.',
    dev: { S: '✓', T: '~', A: '✓' },
    devNote: { S: 'wycinanka na Minolcie', T: 'mały obiektyw, słaby efekt', A: 'wycinanka' },
    level: 1,
    gear: ['czarny brystol', 'nożyk lub dziurkacz ozdobny'],
    co: 'Na przód jasnego obiektywu zakładasz krążek z czarnego papieru z małym kształtem w środku. Ostrzysz na coś blisko, a punktowe światła w tle (lampki, odblaski na wodzie) zamieniają się w setki serduszek albo gwiazdek.',
    dlaczego: 'Rozmyty punkt światła ma kształt otworu, przez który światło weszło do obiektywu, zwykle okrągłej przysłony. Gdy przed obiektywem jest mniejszy otwór w kształcie serca, to on staje się najwęższym miejscem dla światła, więc każde rozmyte światło przybiera jego kształt. W płaszczyźnie ostrości nic nie widać, bo tam wszystkie promienie z punktu zbiegają się z powrotem w punkt. To jak foremka do ciastek: każda rozmyta lampka jest odciśnięta tą samą foremką.',
    ops: [8, 11],
    sony: [
      'Minolta 50 mm f/1,4–1,7 lub 135 mm, przysłona całkiem otwarta.',
      'Kształt ok. 10–15 mm, mniejszy niż otwór przysłony widoczny z przodu obiektywu; krążek wielkości przedniej oprawy.',
      'Obiekt blisko (minimalna odległość ostrzenia), lampki daleko w tle; MF z powiększeniem.',
      'Tryb A, Auto ISO; wycinanka zabiera sporo światła, więc czas się wydłuży.'
    ],
    phone: [
      'Mała wycinanka przy obiektywie 3×, obiekt blisko, lampki daleko; przy małym obiektywie efekt jest słaby.'
    ],
    analog: [
      'Jak w cyfrze; w lustrzance przy otwartej przysłonie zobaczysz kształty w wizjerze.'
    ],
    edycja: 'Kształty zyskują przy lekko obniżonej ekspozycji tła i podbitych Highlights. Color.io Halation dodaje im czerwonawej poświaty.',
    pulapki: [
      'Za duży kształt daje zwykły okrągły bokeh, bo najwęższym miejscem zostaje przysłona.',
      'Przy brzegach kadru kształty bywają ucięte (winietowanie mechaniczne).',
      'Potrzebne są punktowe światła daleko za obiektem; gładkie tło nic nie pokaże.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 35, id: 'gwiazdki-od-slonca', g: 'G3', name: 'Gwiazdki od słońca',
    short: 'Słońce, latarnie i odblaski zamieniają się w ostre gwiazdki z promieniami.',
    dev: { S: '✓', T: '~', A: '✓' },
    devNote: { S: 'f/16, Minolta 28 mm', T: 'stała przysłona, zależy od obiektywu', A: 'f/16' },
    level: 1,
    gear: [],
    co: 'Przy przymkniętej przysłonie (f/11–f/22) bardzo jasne punkty, takie jak słońce, latarnie czy odblaski, dostają promienie. Liczba ramion zależy od liczby listków przysłony.',
    dlaczego: 'Światło przechodzące przy prostej krawędzi ugina się (dyfrakcja) i rozchodzi prostopadle do niej, w obie strony. Każdy listek przysłony daje więc parę przeciwnych promieni. Przy parzystej liczbie listków przeciwległe krawędzie są równoległe i ich promienie się pokrywają: 6 listków daje 6 ramion. Przy nieparzystej nie pokrywają się: 7 listków daje 14 ramion. Im mniejszy otwór, tym wyraźniejsze promienie. To jak fala odbita od prostego nabrzeża: rozchodzi się prostopadle do krawędzi.',
    ops: [11, 8],
    sony: [
      'Minolta 28 mm, przysłona f/16; f/22 daje dłuższe promienie, ale dyfrakcja zmiękcza cały kadr.',
      'Słońce częściowo za krawędzią (gałąź, róg budynku, horyzont): mały widoczny fragment daje ładniejszą gwiazdkę niż cała tarcza.',
      'Tryb A, korekta ekspozycji −1 EV albo pomiar punktowy obok słońca; zebra pokaże przepały.',
      'Policz listki przysłony, zaglądając w obiektyw przy przymkniętej przysłonie, żeby przewidzieć liczbę ramion.'
    ],
    phone: [
      'Przysłony nie zmienisz; ustaw słońce przy krawędzi przedmiotu i sprawdź, który z obiektywów (13/23/69 mm) daje ładniejsze promienie.'
    ],
    analog: [
      'f/16, słońce przy krawędzi przedmiotu; mierz na scenę, nie na słońce.'
    ],
    edycja: 'Gwiazdka zyskuje, gdy obniżysz Highlights wokół niej i lekko podbijesz Whites. Dorobionej w edycji gwiazdki prawie zawsze widać sztuczność.',
    pulapki: [
      'W lustrzance nie patrz w słońce przez wizjer, szczególnie przez 135 mm; w bezlusterkowcu nie zostawiaj aparatu długo skierowanego w słońce.',
      'Brudna przednia soczewka daje plamy i mgłę; wyczyść ją.',
      'Przy f/22 cały kadr traci ostrość przez dyfrakcję.'
    ],
    lessons: [], sim: 43
  },

  {
    nr: 36, id: 'flary-i-kontra', g: 'G3', name: 'Celowe flary i kontra',
    short: 'Słońce w kadrze lub tuż obok daje poświatę, kolorowe plamki i zmiękczony, ciepły obraz.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'Minolta bez osłony', T: 'słabsze, dobre powłoki', A: 'stary obiektyw bez osłony' },
    level: 1,
    gear: [],
    co: 'Fotografujesz pod światło, ze słońcem w kadrze albo tuż za jego krawędzią. Kontrast spada, pojawia się jasna mgiełka i rząd kolorowych plamek ułożonych na linii przechodzącej przez środek kadru.',
    dlaczego: 'Każda powierzchnia szkła w obiektywie odbija część światła. Część tych odbić odbija się drugi raz i trafia na matrycę w złym miejscu: jako mgła rozjaśniająca cienie albo jako kopie otworu przysłony (stąd sześciokąty). Plamki leżą na prostej przez źródło i środek kadru, bo obiektyw jest symetryczny wokół swojej osi. Stare powłoki odbijają więcej niż nowoczesne, więc flary Minolty są mocniejsze. To jak sprzężenie w nagłośnieniu: dźwięk wraca do mikrofonu i dokłada swój ślad.',
    ops: [8],
    sony: [
      'Minolta 50 mm lub 28 mm bez osłony, słońce nisko (złota godzina). Tryb A, Auto ISO.',
      'Przysłona f/2–f/4 daje mgłę, f/8–f/16 wyraźniejsze plamki i gwiazdki.',
      'Przesuwaj kadr o kilka stopni i patrz w wizjerze, jak zmienia się flara; zebra pilnuje przepałów.',
      'Twarz pod światło wymaga korekty +0,7 do +1 EV.'
    ],
    phone: [
      'Słońce przy krawędzi kadru; telefon ma dobre powłoki, więc flary są słabsze i często zielonkawe. Sprawdź różne obiektywy.'
    ],
    analog: [
      'Jak w cyfrze; negatyw dobrze znosi mgłę z flary.'
    ],
    edycja: 'Mgłę zostaw albo przywróć kontrast suwakiem Dehaze i punktem czerni. W Color.io Halation i Diffusion wzmacniają filmowy charakter, a ciepły balans dopełnia złotą godzinę.',
    pulapki: [
      'Mgła utrudnia ręczne ostrzenie; ustaw ostrość, zasłaniając słońce dłonią, a potem ją zabierz.',
      'Flara może przykryć twarz; przesuń się lekko w bok.',
      'W lustrzance nie patrz długo w słońce przez wizjer.'
    ],
    lessons: [24, 26], sim: null
  },

  {
    nr: 37, id: 'light-leaks', g: 'G3', name: 'Light leaks',
    short: 'Pomarańczowe i czerwone smugi przy brzegach klatki, jak z nieszczelnego starego aparatu.',
    dev: { S: '~', T: '~', A: '✓' },
    devNote: { S: 'freelensing lub edycja', T: 'Snapseed: Retrolux', A: 'nieszczelność, taśma' },
    level: 1,
    gear: [],
    co: 'Na filmie przeciek światła przez szczelinę w obudowie zaświetla brzeg klatki. Powstają ciepłe, przejaskrawione smugi, często przechodzące z jednej klatki na drugą.',
    dlaczego: 'Światło wpadające z boku nie przechodzi przez obiektyw, więc nie rysuje obrazu, tylko równo zaświetla kawałek filmu i dodaje się do obrazu. Na kolorowym negatywie takie przecieki wychodzą zwykle czerwono-pomarańczowe, a gdy światła jest dużo, żółte do białych. Na matrycy prawdziwy przeciek prawie się nie zdarza, bo aparat jest szczelny, więc w cyfrze dorabia się go w edycji albo freelensingiem. To jak szum z otwartego okna w studiu: nie należy do utworu, ale dodaje klimatu.',
    ops: [5],
    sony: [
      'Freelensing (technika 30) daje prawdziwy przeciek przez szczelinę przy bagnecie.',
      'Albo latarka z pomarańczową folią świecąca z boku na przednią soczewkę przy czasie 1/15–1 s.'
    ],
    phone: [
      'Snapseed: <b>Retrolux</b> ma warianty z przeciekami światła (sprawdź style).'
    ],
    analog: [
      'Stary aparat z zużytymi uszczelkami zrobi to sam.',
      'Kontrolowany przeciek: zaklej szczelinę klapki taśmą, zostawiając mały odcinek, i fotografuj w słońcu.',
      'Przecieki psują klatki; nie eksperymentuj na ważnej rolce.'
    ],
    edycja: 'PS: nowa warstwa, miękki pędzel pomarańczowy lub czerwony przy brzegu, tryb <b>Screen</b> lub Linear Dodge (Add), krycie 40–70%. Prawdziwe przecieki zeskanowane z negatywu możesz nakładać jako teksturę w trybie Screen.',
    pulapki: [
      'Symetryczny, równy przeciek wygląda sztucznie; prawdziwy wchodzi od krawędzi, nieregularnie.',
      'Prawdziwy przeciek w analogu zwykle psuje więcej klatek, niż chcesz.',
      'Przeciek na twarzy niszczy portret; planuj go na brzeg kadru.'
    ],
    lessons: [31], sim: null
  },

  {
    nr: 38, id: 'podczerwien', g: 'G3', name: 'Podczerwień',
    short: 'Liście i trawa świecą bielą, niebo jest prawie czarne, a skóra gładka jak porcelana.',
    dev: { S: '~', T: '✗', A: '✓' },
    devNote: { S: 'R72 i długie czasy lub przeróbka', T: 'filtr IR-cut w telefonie', A: 'film IR + R72' },
    level: 3,
    gear: ['filtr R72 (720 nm)', 'statyw'],
    co: 'Filtr R72 przepuszcza tylko bliską podczerwień, której oko nie widzi. Zielone liście odbijają jej bardzo dużo, więc są białe jak śnieg, a czyste niebo ma jej mało, więc ciemnieje. Woda jest czarna, a chmury mocno odcinają się od nieba.',
    dlaczego: 'Liście pochłaniają czerwień i niebieski do fotosyntezy, ale bliską podczerwień odbijają bardzo silnie (efekt Wooda). Niebo jest niebieskie, bo powietrze rozprasza głównie krótkie fale; podczerwień prawie się nie rozprasza, więc niebo w niej ciemnieje. Matryca jest czuła na podczerwień, ale leży przed nią filtr IR-cut, który przepuszcza jej tylko odrobinę, stąd czasy rzędu sekund do minut przez R72. Po wywołaniu kanały koloru miesza się na nowo (mikser), żeby dostać fałszywe barwy. To jak słuchanie samego basu, którego zwykle nie słychać: ten sam utwór brzmi zupełnie inaczej.',
    ops: [6],
    sony: [
      'Statyw, R72 na Minolcie (sprawdź gwint filtra), tryb M, ISO 400–800, f/5,6–f/8.',
      'Ostrość ustaw <b>przed</b> nakręceniem filtra. Podczerwień ogniskuje się nieco dalej, więc przy f/8 polegaj na głębi albo przekręć minimalnie w stronę nieskończoności; niektóre stare obiektywy mają na skali czerwony znaczek IR.',
      'Czas w słońcu zwykle od kilku do kilkudziesięciu sekund; zrób próbę i sprawdź histogram. Long Exposure NR włączony.',
      'Balans bieli własny (Custom) zmierzony przez filtr na zielonej trawie w słońcu; RAW.',
      'Przeróbka aparatu (usunięcie filtra IR-cut) skraca czasy do normalnych, ale jest nieodwracalna.'
    ],
    phone: [],
    analog: [
      'Film czuły na podczerwień (np. Rollei Infrared 400) z filtrem R72; ładuj i wyjmuj w cieniu.',
      'Pomiar przez R72 jest niewiarygodny: czułość efektywną weź z karty filmu i bracketuj szeroko (±2 EV).',
      'Ostrość przesuń na znaczek IR, jeśli obiektyw go ma.'
    ],
    edycja: 'Z Camera Raw obraz wychodzi czerwono-brązowy; ustaw balans bieli pipetą na liściach. Fałszywy kolor: PS <b>Channel Mixer</b>, w kanale Red ustaw Red 0 i Blue 100, w kanale Blue Red 100 i Blue 0. Niebo robi się niebieskie, liście jasne. Wersja cz-b: Channel Mixer z zaznaczonym Monochrome.',
    pulapki: [
      'Hotspot: jasna plama na środku kadru; zależy od obiektywu, więc sprawdź każdą Minoltę na próbie.',
      'Wiatr przy czasach 30 s rozmywa liście w mgłę.',
      'Camera Raw schodzi z temperaturą tylko do 2000 K; czasem potrzebny jest własny profil (DNG Profile Editor).',
      'Przez R72 prawie nic nie widać w wizjerze; kadruj i ostrz przed założeniem filtra.'
    ],
    lessons: [18, 29], sim: null
  },

  {
    nr: 39, id: 'polaryzator', g: 'G3', name: 'Polaryzator',
    short: 'Filtr gasi odbicia: niebo ciemnieje, woda robi się przejrzysta, a plastik między dwoma polaryzatorami mieni się tęczą.',
    dev: { S: '✓', T: '~', A: '✓' },
    devNote: { S: 'CPL na Minolcie', T: 'filtr trzymany przed obiektywem', A: 'CPL lub liniowy' },
    level: 1,
    gear: ['filtr polaryzacyjny kołowy (CPL)', 'monitor LCD do fotoelastyczności'],
    co: 'Obracając polaryzator, ściemniasz błękit nieba (najmocniej pod kątem prostym do kierunku słońca), zdejmujesz odbicia z wody i szyb, a liście tracą połysk i nabierają koloru. Przezroczysty plastik (linijka, pudełko po płycie) między białym ekranem monitora a polaryzatorem na obiektywie pokazuje tęczowe wzory naprężeń.',
    dlaczego: 'Światło to drgania, które mogą zachodzić w różnych kierunkach w poprzek promienia. Światło odbite od wody lub szkła i rozproszone w niebie drga głównie w jednym kierunku. Polaryzator przepuszcza drgania tylko w jednym kierunku, więc obrócony w poprzek wycina to odbite światło. Ekran LCD świeci światłem już spolaryzowanym, a naprężony plastik obraca kierunek drgań różnie dla różnych kolorów; polaryzator na obiektywie zamienia te różnice w barwne pasy (fotoelastyczność). To jak sztachety płotu: przejdzie przez nie tylko skakanka machana w pionie.',
    ops: [8],
    sony: [
      'Polaryzator kołowy na gwint Minolty (sprawdź średnicę). Tryb A, aparat sam doliczy utratę 1–2 EV.',
      'Obracaj filtr, patrząc w wizjer. Niebo: słońce z boku, pod kątem prostym do osi kadru.',
      'Fotoelastyczność: biały ekran monitora, przed nim przezroczysty plastik, polaryzator obrócony tak, by ekran zgasł; Minolta 50 mm, tryb A, statyw.'
    ],
    phone: [
      'Przyłóż filtr polaryzacyjny albo okulary polaryzacyjne do obiektywu i obracaj.',
      'Fotoelastyczność: plastik przed białym ekranem laptopa i okulary polaryzacyjne przed telefonem.'
    ],
    analog: [
      'W lustrzance z autofokusem albo z pomiarem przez półprzepuszczalne lustro potrzebny jest kołowy (CPL); w prostej manualnej zwykle wystarczy liniowy.',
      'Przy zewnętrznym światłomierzu dodaj ok. 1,5 EV.'
    ],
    edycja: 'Polaryzacji nie da się dorobić w edycji, bo odbicia są już w danych. Można ją podkreślić: w Camera Raw w panelu Color Mixer obniż Luminance dla Blues. Tęcze fotoelastyczne lubią czarne tło i Vibrance.',
    pulapki: [
      'Szeroki kąt z polaryzatorem daje nierówne niebo z ciemną plamą.',
      'Ze słońcem za plecami lub przed sobą polaryzator prawie nie działa na niebo.',
      'Zdejmuje wszystkie odbicia, także te ładne (mokra ulica, błysk w oku); obracaj z umiarem.'
    ],
    lessons: [], sim: null
  },

  {
    nr: 40, id: 'odbicia', g: 'G3', name: 'Odbicia',
    short: 'Lustrzane odbicie sceny w kałuży, szybie albo w ekranie telefonu podłożonym pod obiektyw.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'aparat nisko, uchylny ekran', T: 'telefon odwrócony nisko', A: 'aparat nisko' },
    level: 1,
    gear: ['telefon z czarnym ekranem lub lusterko (opcjonalnie)'],
    co: 'Ustawiasz obiektyw kilka centymetrów nad kałużą albo podkładasz pod niego wygaszony ekran telefonu. Dół kadru pokazuje odwrócone odbicie budynków, nieba lub osoby, czasem z miękkim przejściem między światem a odbiciem.',
    dlaczego: 'Gładka powierzchnia odbija światło pod takim samym kątem, pod jakim padło. Im niżej obiektyw nad powierzchnią, tym bardziej płaski kąt, a pod płaskim kątem nawet woda i szkło odbijają dużo światła, więc odbicie jest jasne i pełne. Mała kałuża przy obiektywie zajmuje pół kadru, bo jest bardzo blisko. To jak echo w pustej sali: odbita fala jest kopią oryginału, trochę cichszą.',
    ops: [8],
    sony: [
      'Minolta 28 mm, aparat 2–5 cm nad kałużą, uchylny ekran skierowany do góry.',
      'f/8–f/11, żeby scena i odbicie były ostre. Odbicie jest tak daleko jak sam obiekt, więc ostrz na obiekt.',
      'Z czarnym ekranem telefonu pod obiektywem przysłona f/2–f/4 rozmyje krawędź ekranu w miękkie przejście.',
      'Polaryzator osłabia odbicie; zdejmij go albo obróć na największe odbicie.'
    ],
    phone: [
      'Odwróć telefon do góry nogami, żeby obiektyw był jak najbliżej kałuży; ostrość dotknięciem na odbiciu.',
      'Lusterko albo drugi telefon przy obiektywie da symetrię.'
    ],
    analog: [
      'Jak w cyfrze; średni format z wizjerem kominowym (patrzysz z góry) jest tu bardzo wygodny.'
    ],
    edycja: 'Odbicie jest zwykle o 0,5–1 EV ciemniejsze i mniej kontrastowe; rozjaśnij je filtrem gradientowym w Camera Raw. Wyprostuj horyzont, bo krzywe odbicie od razu zdradza przechylony aparat.',
    pulapki: [
      'Wiatr marszczy wodę; czekaj na ciszę albo użyj zmarszczek jako efektu.',
      'Krawędź telefonu przy f/11 jest ostra; rozmyj ją otwartą przysłoną.',
      'Odciski palców i kurz na ekranie telefonu wychodzą w odbiciu; wytrzyj go.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 41, id: 'charakter-vintage', g: 'G3', name: 'Charakter vintage',
    short: 'Stary obiektyw przy otwartej przysłonie daje wirujące tło, miękkie brzegi i flary, czyli charakter trudny do podrobienia.',
    dev: { S: '✓', T: '~', A: '✓' },
    devNote: { S: 'Minolta otwarta', T: 'tylko w edycji', A: 'stary obiektyw' },
    level: 1,
    gear: ['stary obiektyw manualny', 'filtr ND 3 stopnie (w słońcu)'],
    co: 'Minolta 50 mm przy f/1,4–f/2 daje miękki obraz z poświatą na kontrastowych krawędziach, tło, które przy brzegach kadru układa się w owalne plamy (u niektórych konstrukcji wyraźnie wirujące), i flary przy świetle z boku. Po przymknięciu do f/4–f/5,6 robi się ostra i całkiem współczesna.',
    dlaczego: 'Starsze konstrukcje mają więcej niepoprawionych wad optycznych. Aberracja sferyczna sprawia, że promienie z brzegu soczewki ogniskują się trochę inaczej niż ze środka, stąd mgiełka wokół ostrego rdzenia. Przy brzegach kadru otwór widziany ukośnie jest ścięty przez oprawę obiektywu, więc krążki rozmycia robią się owalne i układają w okręgu wokół środka, co oko odbiera jako wirowanie. Proste powłoki odbijają więcej światła, więc flary są silniejsze. Przymknięcie przysłony odcina brzegi soczewek i wady znikają. To jak stare pianino: lekko rozstrojone, ale z barwą, której nie ma cyfrowy instrument.',
    ops: [11, 8],
    sony: [
      'Minolta 50 mm przy f/1,4–f/2, tryb A, Auto ISO. W słońcu przy f/1,4 nawet 1/4000 s i ISO 100 nie wystarczą, więc załóż ND ok. 3 stopnie.',
      'Wirowanie: obiekt w środku kadru na 1,5–3 m, tło z drobnymi elementami (liście, światła) 10–20 m dalej.',
      'MF z powiększeniem; przy f/1,4 peaking bywa mylący przez poświatę, sprawdzaj w powiększeniu.',
      'Zrób ten sam kadr przy f/5,6, żeby zobaczyć, ile charakteru daje otwarta przysłona.'
    ],
    phone: [
      'Telefon nie ma takiej optyki; charakter dorabiasz w edycji (Snapseed: Lens Blur, Glamour Glow, Vintage).'
    ],
    analog: [
      'Ten sam obiektyw na lustrzance daje to samo; na filmie poświata otwartej przysłony łączy się z ziarnem i halacją emulsji.'
    ],
    edycja: 'Nie szukaj profilu korekcji obiektywu (dla Minolty go nie ma) i zostaw winietę. W Color.io <b>Halation</b> i <b>Diffusion</b> współgrają z poświatą, a krzywa z lekko podniesioną czernią dopełnia starego wyglądu.',
    pulapki: [
      'Przy f/1,4 trafienie ostrości ręcznie jest trudne; rób serię, lekko kołysząc się w przód i w tył.',
      'Wirowanie widać tylko przy odpowiednim tle i odległościach; gładkie tło nic nie pokaże.',
      'Obiektyw z mgłą lub grzybem w środku daje mleczny obraz, nie charakter; prześwietl go latarką przed zakupem.'
    ],
    lessons: [7, 31], sim: null
  }
]);

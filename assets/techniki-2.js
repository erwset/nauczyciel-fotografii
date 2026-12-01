// Katalog technik artystycznych, część 2: techniki 42–74 (grupy G4–G8).
window.TECHNIKI = (window.TECHNIKI || []).concat([

  // ===================== G4. Światło =====================
  {
    nr: 42, id: 'sylwetka', g: 'G4', name: 'Sylwetka',
    short: 'Czarny, czytelny kształt człowieka lub przedmiotu na tle jasnego nieba.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'pomiar punktowy na niebo', T: 'dotknij nieba, suwak w dół', A: 'zmierz światło z nieba' },
    level: 1,
    gear: [],
    co: 'Obiekt stoi między tobą a jasnym tłem (zachód, okno, jasne niebo). Naświetlasz <b>na tło</b>, więc obiekt traci szczegóły i zostaje czarnym konturem. Liczy się kształt: profil twarzy, rozstawione ręce, drzewo, rower.',
    dlaczego: 'Między niebem a cieniem po stronie obiektu jest różnica nawet 6–10 EV, czyli światła jest kilkadziesiąt do kilkuset razy mniej. Matryca nie zmieści obu naraz, więc wybierasz, co ma mieć tony. Miernik wielosegmentowy chce zrobić z całości średnią szarość i rozjaśniłby postać; pomiar punktowy na niebie mówi mu: <i>to</i> ma być średnie. Analogia z miksu: ściszasz cały utwór tak, żeby najgłośniejszy instrument nie przesterował, a cichy bas po prostu znika.',
    ops: [1, 9, 4],
    sony: [
      'Tryb A albo M, f/8 na Minolcie 28 mm lub 50 mm, ISO 100.',
      'Pomiar: punktowy. Ustaw punkt na jasnym niebie obok słońca (nie na samym słońcu), zablokuj ekspozycję przyciskiem AEL albo w trybie M dobierz czas tak, by miernik pokazał 0.',
      'Kadruj tak, by postać była w całości na tle nieba, bez nakładania na drzewa i budynki. Odstęp rąk od ciała i profil zamiast twarzy en face dają czytelny kształt.',
      'Histogram: postać przy lewej krawędzi, niebo na środku lub wyżej.',
      'Balans bieli: Światło dzienne lub ok. 5500 K, żeby aparat nie „naprawił” ciepłego zachodu.'
    ],
    phone: [
      'Zwykły tryb Zdjęcie: dotknij nieba obok słońca, potem przesuń suwak jasności w dół, aż postać będzie czarna.',
      'Tryb Pro: ISO 50, WB ok. 5500 K, czas tak dobrany, by niebo miało kolor (zwykle 1/500–1/2000 s).',
      'Jeśli telefon sam rozjaśnia postać (automatyczny HDR), użyj trybu Pro albo Expert RAW.'
    ],
    analog: [
      'Zmierz światło odbite z nieba obok słońca i naświetl dokładnie tak, bez korekty.',
      'Slajd E-6 da najczystsze, nasycone niebo. Negatyw C-41 zniesie więcej, ale automatyczny skan w labie może rozjaśnić postać: poproś o skan bez korekty albo przyciemnij sam.'
    ],
    edycja: 'Camera Raw: Czernie w dół do pierwszego przycięcia (Alt przy suwaku pokazuje, co już jest czyste czarne), lekka krzywa S, Jaskrawość (Vibrance) dla nieba. W Color.io delikatny Halation wokół słońca daje filmowy żar.',
    pulapki: [
      'Pomiar wielosegmentowy uśredni scenę: postać wyjdzie szara, a niebo białe.',
      'Postać na tle drzew lub budynków zlewa się w czarną plamę bez kształtu.',
      'W analogowej lustrzance nie patrz w słońce przez wizjer, zwłaszcza na 135 mm. Wizjer a6300 jest elektroniczny, ale nie trzymaj słońca długo w kadrze teleobiektywu.',
      'Stara Minolta bez osłony łapie flarę, która rozjaśnia czernie; osłoń obiektyw dłonią.'
    ],
    lessons: [4, 24], sim: null
  },

  {
    nr: 43, id: 'high-low-key', g: 'G4', name: 'High key i low key',
    short: 'Zdjęcie świadomie bardzo jasne (high key) albo bardzo ciemne (low key) bez utraty najważniejszych szczegółów.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'kompensacja EV i zebra', T: 'suwak jasności, Pro', A: 'korekta ekspozycji, gradacja papieru' },
    level: 1,
    gear: ['dla low key: jedno źródło światła i ciemne tło'],
    co: '<b>High key</b>: jasne tło, mało cieni, miękkie światło, histogram przesunięty w prawo. <b>Low key</b>: przeważa czerń, światło wycina tylko fragment twarzy lub przedmiotu, histogram po lewej. Oba style to decyzja, a nie błąd ekspozycji.',
    dlaczego: 'Miernik zakłada, że świat jest średnio szary, więc biel robi szarą, a czerń też szarą. Tu każesz mu tego nie robić: +1,7 EV to ponad trzy razy więcej światła (każdy EV to podwojenie), −1,5 EV prawie trzy razy mniej. Potem krzywa decyduje, czy jasne partie zostaną miękkie. To jak tonacja w muzyce: ta sama melodia zagrana wysoko brzmi lekko, zagrana w basie ciężko.',
    ops: [1, 4, 9],
    sony: [
      'High key: tryb A, f/2–4, pomiar wielosegmentowy, kompensacja +1 do +2 EV. Zebra na 100+ ostrzega przed wypaleniem skóry (białe pasy mają się pojawiać tylko na tle).',
      'High key: jasne tło (okno z firanką, biała ściana, pochmurne niebo), obiekt oświetlony miękko od przodu.',
      'Opcjonalnie Picture Effect Soft High-key (tylko JPEG) daje gotowy jasny, chłodny wygląd.',
      'Low key: jedno źródło z boku (okno przy zasłoniętych pozostałych, lampka), tło ciemne i daleko za obiektem.',
      'Low key: pomiar punktowy na oświetlonej części twarzy, kompensacja ok. +0,7 EV (skóra jaśniejsza od średniej szarości). Reszta sama spadnie w cień. Przy pomiarze wielosegmentowym zacznij od −1 do −2 EV. ISO jak najniższe.'
    ],
    phone: [
      'Dotknij obiektu i przesuń suwak jasności: w górę dla high key, w dół dla low key.',
      'Tryb Pro: ISO 50, stały WB, czas regulowany. Jeśli Pro pokazuje histogram, kontroluj go zamiast podglądu.'
    ],
    analog: [
      'High key na negatywie C-41: naświetl +1 do +2 EV, negatyw to zniesie; poproś o jasny, miękki skan.',
      'Low key na slajdzie: mierz punktowo światła i nie dodawaj ekspozycji. Na czarno-białym w powiększalniku pogłębisz czernie twardszą gradacją papieru (np. 3–4).'
    ],
    edycja: 'High key: Ekspozycja i Biele w górę, Czernie lekko w górę, Klarowność w dół. Low key: Cienie i Czernie w dół, winieta, krzywa z obniżonym dolnym odcinkiem. W Color.io krzywa i Density pozwolą przyciemnić kolory bez szarzenia.',
    pulapki: [
      'High key mylony z prześwietleniem: skóra bez struktury to błąd, a nie styl. Patrz na zebrę i histogram.',
      'Low key na wysokim ISO: ciemne partie szumią, a ich podciąganie w edycji niszczy klimat.',
      'W małym jasnym pokoju światło odbija się od ścian i zabija low key; zasłoń, odsuń obiekt od ścian.'
    ],
    lessons: [4, 24, 26], sim: null
  },

  {
    nr: 44, id: 'kontra-rim', g: 'G4', name: 'Kontra i światło konturowe (rim light)',
    short: 'Światło zza obiektu rysuje jasną obwódkę na włosach i krawędziach, a obiekt odcina się od ciemnego tła.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'pomiar punktowy, blenda lub lampa', T: 'dotknij twarzy, przyciemnij', A: 'mierz na cień lub obwódkę' },
    level: 2,
    gear: ['osłona przeciwsłoneczna', 'opcjonalnie blenda lub biała kartka'],
    co: 'Słońce, latarnia lub lampa stoi <b>za</b> obiektem, lekko z boku. Włosy, ramiona, liście i para z ust świecą jasną obwódką, przód jest w cieniu. Często pojawia się flara i gwiazdka od słońca.',
    dlaczego: 'Krawędzie obiektu są jedynym miejscem, które „widzi” źródło, a światło przechodzące przez cienkie włosy i liście rozprasza się w stronę obiektywu. Obwódka bywa o kilka EV jaśniejsza od twarzy, więc musisz wybrać, co naświetlasz. Działa jak głos solisty na cichym tle: im ciemniejsze tło, tym wyraźniej słychać obwódkę. Gwiazdka od słońca powstaje na listkach przysłony, dlatego rośnie przy f/16.',
    ops: [1, 8, 9],
    sony: [
      'Ustaw źródło za obiektem, trochę z boku (jak godzina 10 lub 2 za głową). Za obiektem szukaj ciemnego tła: cień, krzaki, brama.',
      'Chcesz widzieć twarz: pomiar punktowy na twarzy, kompensacja +0,7 do +1 EV. Chcesz samą obwódkę: pomiar punktowy na obwódce, kompensacja −1 EV.',
      'Doświetl twarz białą kartką z dołu lub wbudowaną lampą z kompensacją lampy −1 do −2 EV. Lampa synchronizuje maksymalnie do 1/160 s, więc w słońcu przymknij przysłonę zamiast skracać czas.',
      'Gwiazdka od słońca: częściowo schowaj słońce za krawędzią (gałąź, róg budynku) i przymknij do f/16.',
      'Ostrość ręcznie z lupą, bo przy flarze peaking gubi krawędzie.'
    ],
    phone: [
      'Dotknij twarzy (ostrość i jasność), potem lekko przyciemnij suwakiem, żeby obwódka się nie wypaliła.',
      'Jeśli flara zjada kontrast, zasłoń słońce dłonią tuż poza kadrem.'
    ],
    analog: [
      'Negatyw C-41 lub cz-b: mierz na cieniu twarzy i naświetl wg tego, negatyw zniesie jasną obwódkę.',
      'Slajd: mierz na obwódce, twarz zostanie ciemna.',
      'Stare obiektywy z prostszymi powłokami dają ciepłą, mleczną flarę. To część stylu, ale osłona pomoże, gdy chcesz kontrast.'
    ],
    edycja: 'Camera Raw: maska lub pędzel na twarz z dodatnią Ekspozycją, globalnie Światła w dół, żeby ocalić obwódkę. W Color.io Halation podkreśla obwódkę czerwonawym żarem jak na filmie.',
    pulapki: [
      'Pomiar wielosegmentowy zrobi z twarzy czarną plamę albo wypali całe tło; zdecyduj, co jest ważne.',
      'Jasne tło za obiektem odbiera obwódce sens.',
      'Flara obniża kontrast całego kadru; czasem pół kroku w bok wystarczy, by zniknęła.'
    ],
    lessons: [4, 24], sim: 43
  },

  {
    nr: 45, id: 'zlota-niebieska-godzina', g: 'G4', name: 'Złota i niebieska godzina',
    short: 'Ciepłe, niskie światło tuż przed zachodem i głęboki granat nieba tuż po nim.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'WB stały, statyw na niebieską', T: 'Pro z WB w K', A: 'film dzienny, statyw' },
    level: 1,
    gear: ['statyw na niebieską godzinę', 'aplikacja z godzinami słońca'],
    co: '<b>Złota godzina</b>: słońce nisko nad horyzontem (poniżej ok. 6°), światło ciepłe, miękkie, długie cienie. <b>Niebieska godzina</b>: słońce tuż pod horyzontem, niebo granatowe, latarnie i okna świecą pomarańczowo, kontrast między nimi jest niewielki.',
    dlaczego: 'Powietrze rozprasza krótkie fale (niebieskie) dużo mocniej niż długie (czerwone); to <b>rozpraszanie Rayleigha</b> i dlatego niebo w dzień jest niebieskie. Gdy słońce wisi nisko, jego światło idzie do nas przez wielokrotnie grubszą warstwę atmosfery niż w południe, więc po drodze traci większość niebieskiego, a dociera pomarańcz. To jak długi korytarz wyłożony gąbką: wysokie tony giną po drodze, na końcu słychać bas. Po zachodzie słońce nie świeci już bezpośrednio, świeci tylko rozproszone niebo, a warstwa ozonu dodatkowo pochłania część pomarańczu, stąd głęboki granat.',
    ops: [6, 8, 1],
    sony: [
      'Sprawdź godzinę zachodu (aplikacja z efemerydami, np. PhotoPills, albo pogodowa). Złota godzina to mniej więcej ostatnia godzina przed zachodem; niebieska zaczyna się ok. 15–20 min po zachodzie i trwa ok. 20–30 min.',
      'Złota: WB Światło dzienne lub 5200–5500 K. Auto WB zneutralizuje złoto. Pomiar wielosegmentowy, kompensacja −0,3 do −0,7 EV.',
      'Niebieska: statyw, ISO 100, f/8, czas 1–15 s, WB 4000–5000 K (niebo granatowe, latarnie pomarańczowe), samowyzwalacz 2 s.',
      'Ustaw kadr na niebieską przed zachodem; najlepszy moment to kiedy jasność nieba i świateł miasta jest podobna.'
    ],
    phone: [
      'Wyłącz Optymalizator scen, jeśli neutralizuje kolor, albo użyj Pro z WB 5500 K.',
      'Niebieska godzina: tryb Nocny albo Pro 1–4 s z telefonem opartym o coś stabilnego.'
    ],
    analog: [
      'Film dzienny (ok. 5500 K) sam pokaże złoto; nie dawaj filtra korekcyjnego.',
      'Niebieska: statyw i czasy kilku sekund. Powyżej ok. 1 s wiele filmów potrzebuje dłużej, niż mówi miernik (efekt Schwarzschilda); sprawdź kartę danych filmu.'
    ],
    edycja: 'Camera Raw: nie używaj Auto WB. Temperatura w górę o kilkaset K dla złotej, w dół dla niebieskiej. W Color.io Scattering: ciepło w światłach i chłód w cieniach wzmacnia oba efekty.',
    pulapki: [
      'Auto WB traktuje złote światło jak błąd i robi z niego szarość.',
      'Niebieska godzina mija szybko; statyw i kadr przygotuj wcześniej.',
      'Latem w Polsce zachód jest po 20:30, zimą ok. 15:30–16:00. Zimą słońce stoi nisko cały dzień, więc „złote” światło trwa dłużej.'
    ],
    lessons: [4], sim: null
  },

  {
    nr: 46, id: 'gobo', g: 'G4', name: 'Cienie i gobo',
    short: 'Wzór cienia z rolet, firanek, liści lub wyciętego kartonu rzucony na twarz lub ścianę.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'pomiar punktowy na świetle', T: 'dotknij światła, przyciemnij', A: 'mierz na oświetlonej skórze' },
    level: 1,
    gear: ['żaluzje, firanka, liście albo karton z wycięciami', 'opcjonalnie latarka'],
    co: 'Twarde światło (słońce, latarka) przechodzi przez przeszkodę z otworami i rysuje paski, kropki, liście na obiekcie. Wzór owija się wokół kształtów, co daje głębię i nastrój.',
    dlaczego: 'Ostrość cienia zależy od dwóch rzeczy: jak duże jest źródło widziane z obiektu i jak daleko jest przeszkoda od powierzchni. Słońce jest na niebie małe (pół stopnia), więc żaluzje tuż przy twarzy dają ostre paski; odsuń twarz od żaluzji, a brzegi się rozmyją. Pochmurne niebo to ogromne źródło i cienia nie zrobi wcale. Muzycznie: małe źródło to czysty, krótki dźwięk trąbki, duże to rozlany pogłos.',
    ops: [8, 1],
    sony: [
      'Szukaj twardego słońca w oknie z żaluzjami, rano albo późnym popołudniem, gdy wpada nisko.',
      'Pomiar punktowy na jasnym pasku na skórze, kompensacja +0,3 do +0,7 EV. Cienie zostaną ciemne.',
      'Ostrzejszy wzór: przysuń obiekt do przeszkody. Miększy: odsuń.',
      'Własne gobo: karton z wycięciami, gałązka, koronka, szklanka z wodą. Wbudowana lampa świeci z osi obiektywu i za blisko, więc lepiej latarka 1–2 m od przeszkody.',
      'WB ustaw ręcznie (np. Światło dzienne), bo kolorowe firanki rozregulują Auto WB.'
    ],
    phone: [
      'Dotknij jasnej części wzoru i przesuń suwak jasności w dół, aż cienie się pogłębią.',
      'Latarka drugiego telefonu przez durszlak, koronkę lub wycięty karton to domowe gobo.'
    ],
    analog: [
      'Slajd: mierz punktowo na oświetlonej skórze i dodaj ok. +0,5 EV.',
      'Negatyw: mierz na średnim tonie oświetlonej ściany, cienie zostaw w spokoju.'
    ],
    edycja: 'Camera Raw: krzywa S lub Kontrast w górę, Czernie w dół, na skórze Tekstura lekko w dół. Dorysowany w Photoshopie cień rzadko przekonuje, bo prawdziwy owija się po kształtach twarzy.',
    pulapki: [
      'Pasek cienia na jednym oku zwykle wygląda przypadkowo; ustaw tak, by oko było w świetle.',
      'Pochmurny dzień nie da gobo, źródło jest za duże.',
      'Zbyt drobny wzór na całej twarzy robi szum zamiast nastroju; wystarczy kilka wyraźnych pasów.'
    ],
    lessons: [4], sim: null
  },

  {
    nr: 47, id: 'zele-mieszane-swiatlo', g: 'G4', name: 'Kolorowe żele i mieszane światło',
    short: 'Dwa źródła o różnych barwach dają np. ciepłą twarz na morskim tle, czyli teal & orange zrobione w aparacie.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'żel CTO na lampie, WB 3200 K', T: 'WB w K, kolorowa lampka', A: 'film tungsten lub żele' },
    level: 2,
    gear: ['żel pomarańczowy CTO (lub inne kolory)', 'lampa lub latarka LED'],
    co: 'Twarz oświetla lampa z pomarańczowym żelem, a tło świeci światłem dziennym albo zmierzchem. Przy WB ustawionym na żarówkę twarz jest neutralna, a tło robi się niebieskie. W mieście ten sam efekt dają latarnie sodowe, LED i neony.',
    dlaczego: 'Matryca mierzy osobno czerwony, zielony i niebieski (separacja kolorów, lekcja 29). Balans bieli to mnożenie kanałów: ustawienie 3200 K mówi aparatowi „światło jest pomarańczowe”, więc ten wzmacnia niebieski i osłabia czerwony w całym obrazie. Pomarańczowa twarz wraca do neutralnej, a wszystko, co było już neutralne, przesuwa się w niebieski. Jak korektor w aplikacji muzycznej: podbijasz jedno pasmo dla całego miksu, więc instrument, który był w nim już mocny, nagle wychodzi na pierwszy plan.',
    ops: [6, 3],
    sony: [
      'Przyklej kawałek pomarańczowego żelu (pełny CTO) na wbudowaną lampę albo na latarkę LED.',
      'Balans bieli ręcznie: 3200 K albo preset Żarówka.',
      'Scena: zmierzch lub cień z niebem w tle; twarz doświetlona lampą z żelem.',
      'Tryb M: 1/60–1/160 s (synchronizacja lampy maks. 1/160 s), f/2,8–4, ISO tak, by tło było ok. 1 EV ciemniejsze od twarzy. Lampa: kompensacja −1 EV na start.',
      'Bez lampy, w mieście: ustaw WB na jedno źródło (np. 3200 K na latarnie sodowe) i pozwól innym odpłynąć w kolor.'
    ],
    phone: [
      'Pro: WB ręcznie ok. 3200 K, twarz oświetl ciepłą lampką albo latarką przez pomarańczową folię.',
      'Prostsze źródło koloru: lampka RGB albo ekran drugiego telefonu lub laptopa wyświetlający jednolity kolor.'
    ],
    analog: [
      'Film tungsten (np. CineStill 800T) działa jak WB 3200 K: twarz w świetle żarówki jest neutralna, światło dzienne idzie w niebieski.',
      'Film dzienny: lampa bez żelu na twarz, zmierzch w tle wyjdzie niebieski sam. Kolorowe żele na lampie działają na filmie tak samo jak w cyfrze, ale kolor zobaczysz dopiero po wywołaniu.'
    ],
    edycja: 'Nie wyrównuj WB na siłę. W Camera Raw Color Mixer: pomarańcze lekko w stronę żółci, niebieskie w stronę cyjanu, kontrola Odcienia (Tint), jeśli LED daje zieleń. W Color.io Scattering pogłębia morskie cienie.',
    pulapki: [
      'Auto WB zniweluje efekt; zawsze ustaw WB ręcznie.',
      'Świetlówki i tanie LED dają zielony zafarb; skoryguj Odcieniem w stronę magenty.',
      'Twarz oświetlona dwoma kolorami naraz bez rozdzielenia wygląda brudno; niech każde źródło ma swoją część kadru.',
      'Żel tuż przy gorącej żarówce może się stopić; przy LED i lampie błyskowej to nie problem.'
    ],
    lessons: [29, 18], sim: null
  },

  {
    nr: 48, id: 'twarda-lampa-street', g: 'G4', name: 'Twarda lampa w street',
    short: 'Błysk lampy z bliska na ulicy: ostre cienie, nasycona skóra, ciemniejsze tło.',
    dev: { S: '✓', T: '✗', A: '✓' },
    devNote: { S: 'wbudowana lampa, maks. 1/160 s', T: 'dioda LED to nie błysk', A: 'lampa błyskowa na sankach' },
    level: 2,
    gear: ['lampa błyskowa (w a6300 wbudowana)'],
    co: 'Lampa odpala z odległości 1–2 m. Ludzie są ostro oświetleni, z twardym cieniem za sobą, a tło jest ciemniejsze lub rozmyte ruchem, jeśli czas jest dłuższy. Styl znany ze zdjęć Martina Parra i Bruce’a Gildena.',
    dlaczego: 'Światło lampy słabnie bardzo szybko z odległością: twarz na 1 m dostaje cztery razy więcej niż ściana na 2 m, czyli o 2 EV więcej. Lampa jest malutka, więc cienie są ostre. Błysk trwa ułamek tysięcznej sekundy i zamraża ruch, a czas migawki decyduje tylko o tym, ile zastanego światła z tła się dołoży. Masz więc dwa suwaki: przysłona, ISO i moc lampy dla obiektu, czas dla tła. Muzycznie: lampa to krótki werbel na pierwszym planie, czas migawki to długi pad w tle.',
    ops: [8, 1],
    sony: [
      'Tryb M, Minolta 28 mm, f/8, ISO 400–800, ostrość ręcznie na 1,5–2 m (zone focusing).',
      'Dzień: 1/160 s (maksymalna synchronizacja), żeby przyciemnić tło. Wieczór: 1/30–1/60 s, żeby tło nie zgasło.',
      'Tryb lampy: błysk wypełniający. TTL zwykle działa też z ręcznym obiektywem, bo przedbłysk jest mierzony przez obiektyw; za jasne twarze: kompensacja lampy −1 do −2 EV.',
      'Wbudowana lampa ma liczbę przewodnią ok. 6 przy ISO 100; przy ISO 800 i f/8 sięga ok. 2 m. Podchodź blisko.',
      'Synchronizacja na drugą zasłonę (tylna synchronizacja, sprawdź w menu Tryb lampy) przy 1/15 s daje smugi ruchu za postacią.'
    ],
    phone: [],
    analog: [
      'Lampa na sankach z automatyką lub mocą ręczną. Przysłona z liczby przewodniej: liczba przewodnia podzielona przez odległość w metrach.',
      'Sprawdź czas synchronizacji swojego aparatu (zwykle 1/60–1/250 s; migawki centralne synchronizują na każdym czasie).',
      'Film ISO 400, f/8–11, ostrość ustawiona z góry na 1,5–2 m.'
    ],
    edycja: 'Camera Raw: Kontrast w górę, Czernie w dół, Światła w dół pędzlem na błyszczące czoła. Emulacja slajdu w Color.io dobrze pasuje do tego stylu.',
    pulapki: [
      'Publikacja wizerunku rozpoznawalnej osoby w Polsce co do zasady wymaga zgody (wyjątki: osoba publiczna w roli publicznej, szczegół większej całości, np. tłumu). Lampa z bliska jest inwazyjna; bywa, że trzeba porozmawiać.',
      'Wieczorem czerwone oczy: lampa jest blisko osi obiektywu.',
      'Czas krótszy niż 1/160 s z lampą: aparat go ograniczy albo w kadrze pojawi się ciemny pas.',
      'Z bliska przy 28 mm długi obiektyw lub osłona może rzucić cień na dół kadru; zdejmij osłonę.'
    ],
    lessons: [7, 4], sim: 39
  },

  {
    nr: 49, id: 'neony-noc', g: 'G4', name: 'Neony i miasto nocą',
    short: 'Kolorowe szyldy, mokry asfalt z odbiciami i ludzie w świetle witryn.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'f/1,4–2, ISO 1600–3200', T: 'tryb Nocny lub Pro', A: 'film 800 lub push' },
    level: 2,
    gear: ['jasny obiektyw (Minolta 50 mm f/1,4–1,7)'],
    co: 'Nocne miasto z wieloma źródłami o różnych kolorach. Najlepiej po deszczu: kałuże podwajają światła. Ludzie przechodzą przez plamy koloru z szyldów.',
    dlaczego: 'Neon i LED świecą wąskimi pasmami jednego koloru, często bardziej nasyconymi, niż mieści ekran w sRGB (gamut, lekcja 18). Na matrycy taki kolor jest bardzo mocny w jednym kanale i ten kanał przepala się pierwszy: czerwony szyld staje się płaską plamą, choć reszta kadru jest ciemna. Dlatego naświetla się na światła, ciemniej niż mówi miernik. Jak jeden bardzo głośny instrument w miksie: przestery słychać, choć reszta jest cicha, więc ściszasz całość.',
    ops: [1, 9, 4],
    sony: [
      'Minolta 50 mm, f/1,4–2, ISO 1600–3200, czas 1/125 s. Bez stabilizacji trzymaj co najmniej ok. 1/(ogniskowa × 1,5), czyli ok. 1/80 s dla 50 mm.',
      'Pomiar wielosegmentowy z kompensacją −0,7 do −1 EV albo punktowy na szyldzie z +1 EV, żeby neon miał kolor, a nie biel.',
      'WB 3200–4000 K daje chłodne, filmowe miasto; Auto WB często daje brudną żółć.',
      'Ostrość ręcznie z lupą lub z peakingiem w kolorze, którego nie ma w neonach (np. biały peaking przy czerwonych szyldach).',
      'RAW obowiązkowo: mieszane światło i tak będziesz korygować.'
    ],
    phone: [
      'Tryb Nocny dla statycznych scen; dla ludzi w ruchu zwykły tryb Zdjęcie, bo Nocny rozmazuje postacie.',
      'Pro: ISO 400–800, 1/30–1/60 s, WB 3500–4000 K; przyciemnij, żeby szyldy nie wybiły.',
      'Nocą używaj głównego obiektywu 23 mm, jest jaśniejszy niż 69 mm.'
    ],
    analog: [
      'CineStill 800T (film tungsten bez warstwy przeciwodblaskowej): chłodne miasto i czerwone poświaty wokół świateł. Naświetlaj jak ISO 800 lub 500.',
      'Portra 800 albo film 400 pushowany o 1–2 EV (lab musi wiedzieć). Na negatywie mierz na cienie, światła zniesie.'
    ],
    edycja: 'Camera Raw: Highlights w dół, w Color Mixer Saturation dla Reds i Magentas lekko w dół, żeby nie wyszły poza gamut wydruku, Detail → Noise Reduction 15–30. W Color.io Halation daje czerwoną poświatę jak z CineStill.',
    pulapki: [
      'Przepalony kanał to neon bez koloru; w Camera Raw sprawdź histogram kanałów i ostrzeżenie o przycięciu.',
      'ISO 6400 w a6300 już wyraźnie szumi; jaśniejsza przysłona jest lepsza niż wyższe ISO.',
      'Mieszane źródła dają różne kolory skóry w jednym kadrze; nie ma jednego dobrego WB, wybierz klimat.',
      'Przy 1/30 s bez stabilizacji kadry wychodzą poruszone; oprzyj się o ścianę albo podnieś ISO.'
    ],
    lessons: [18, 14], sim: null
  },

  // ===================== G5. Kolor w aparacie i w chemii =====================
  {
    nr: 50, id: 'picture-effects', g: 'G5', name: 'Picture Effects a6300',
    short: 'Gotowe efekty liczone w aparacie: zabawkowy aparat, posteryzacja, częściowy kolor, miniatura i inne.',
    dev: { S: '✓', T: '~', A: '✗' },
    devNote: { S: 'tylko JPEG, menu Picture Effect', T: 'filtry aparatu, Snapseed', A: 'efekty są cyfrowe' },
    level: 1,
    gear: [],
    co: 'a6300 przetwarza zdjęcie w aparacie i zapisuje gotowy JPEG: <b>Toy Camera</b> (winieta, przesunięty kolor), <b>Pop Color</b>, <b>Posteryzacja</b>, <b>Retro Photo</b>, <b>Soft High-key</b>, <b>Partial Color</b> (jeden kolor, reszta cz-b), <b>High Contrast Mono</b>, <b>Soft Focus</b>, <b>HDR Painting</b>, <b>Rich-tone Mono</b>, <b>Miniatura</b>, <b>Akwarela</b>, <b>Ilustracja</b>.',
    dlaczego: 'Każdy efekt to złożenie operacji z kursu. Posteryzacja to schodki: zostawia tylko kilka poziomów jasności. Partial Color wybiera piksele po kącie na kole barw i resztę odbarwia. Miniatura rozmywa pas obrazu (wycina wysokie częstotliwości). HDR Painting i Rich-tone Mono łączą trzy zdjęcia o różnej ekspozycji. To jak filtr VSCO wypalony na stałe: w RAW nic z tego nie zostaje, więc nie zmienisz zdania później.',
    ops: [10, 8, 11, 4],
    sony: [
      'Jakość obrazu: JPEG (Extra fine lub Fine). Przy RAW lub RAW+JPEG efekty są niedostępne albo nie trafiają do RAW; sprawdź w menu.',
      'Menu Picture Effect: wybierz efekt. Część ma parametry, np. Partial Color: kolor do zachowania; Toy Camera: odcień; Posteryzacja: kolor lub cz-b; Miniatura: położenie pasa ostrości (sprawdź w menu).',
      'HDR Painting i Rich-tone Mono robią serię trzech zdjęć: trzymaj aparat nieruchomo albo użyj statywu.',
      'Miniatura działa najlepiej z góry: z mostu, wieży, okna na ulicę lub plac.',
      'Partial Color: szukaj sceny z jednym dominującym kolorem (czerwony parasol w szarym mieście).'
    ],
    phone: [
      'Aparat Samsung ma filtry w trybie Zdjęcie (ikona u góry podglądu, sprawdź) i możliwość tworzenia własnych filtrów z gotowego zdjęcia.',
      'Snapseed: Rozmycie obiektywu w trybie liniowym (miniatura), Czarno-białe, Retrolux, Grunge. Częściowy kolor zrobisz pędzlem lub narzędziem Selektywne z nasyceniem w dół.'
    ],
    analog: [],
    edycja: 'Dla kontroli fotografuj RAW i odtwórz efekt w edycji: Posteryzacja w Photoshopie (Image > Adjustments > Posterize), Partial Color przez HSL (nasycenie wszystkich kolorów poza jednym na zero), Toy Camera przez winietę i krzywe kanałów.',
    pulapki: [
      'Zapomniany efekt zostaje włączony na kolejną sesję; wyłącz go po zabawie.',
      'Bez RAW nie poprawisz potem ekspozycji ani WB, więc ustaw je dobrze w aparacie.',
      'Efekty wielozdjęciowe (HDR Painting, Rich-tone Mono) dają duchy przy ruchu.',
      'Posteryzacja i mocne efekty pokazują banding w niebie; to celowe, ale łatwo wygląda tanio.'
    ],
    lessons: [14, 26], sim: null
  },

  {
    nr: 51, id: 'kreatywny-wb', g: 'G5', name: 'Kreatywny balans bieli',
    short: 'Celowo „zły” balans bieli: żarówka ustawiona w dzień daje niebieski, chłodny świat.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'WB w Kelwinach 2500–9900', T: 'Pro, WB w K', A: 'filtry 80A i 85' },
    level: 1,
    gear: ['dla analogu: filtr 80A lub 85'],
    co: 'Balans ustawiony na żarówkę (ok. 3200 K) w świetle dziennym barwi wszystko na niebiesko: zima, chłód, „noc za dnia”. Odwrotnie, bardzo wysoka wartość (8000–9900 K) o zachodzie przesadnie złoci scenę.',
    dlaczego: 'WB to mnożenie kanałów. Przy 3200 K aparat zakłada, że światło jest pomarańczowe, więc wzmacnia niebieski i osłabia czerwony. Gdy światło jest naprawdę dzienne, ta korekta okazuje się nadmiarowa i obraz przechodzi w niebieski. Jak korektor w telefonie ustawiony pod słuchawki z mocnym basem, a włożone słuchawki bez basu: wszystko brzmi piskliwie. Filtr 80A na filmie robi to samo fizycznie: niebieskie szkło przepuszcza głównie niebieski, kosztem ok. 2 EV światła.',
    ops: [6, 3],
    sony: [
      'Balans bieli: preset Żarówka albo Temperatura barwowa 2800–3200 K w świetle dziennym daje niebieski świat; 7500–9900 K o zachodzie daje przesadne złoto.',
      '„Noc za dnia”: dodatkowo kompensacja −1,5 do −2 EV i kadr bez słońca oraz z możliwie ciemnym niebem.',
      'Dostrajanie odcienia: w ustawieniach WB można przesunąć barwę w osiach zielony–magenta i bursztyn–niebieski (sprawdź w menu).',
      'RAW + JPEG: JPEG pokazuje efekt od razu, RAW pozwala zmienić decyzję.'
    ],
    phone: [
      'Pro: WB ręcznie w K, np. 3000 K w dzień, 9000 K o zachodzie.',
      'Lightroom mobile na zdjęciu RAW: suwak Temperatura działa tak samo jak w aparacie.'
    ],
    analog: [
      'Filtr 80A (niebieski) na filmie dziennym: chłodny świat. Współczynnik ok. 2 EV; światłomierz mierzący przez obiektyw zwykle uwzględni to sam.',
      'Filtr 85 (bursztynowy) na filmie dziennym: mocne złoto, ok. 2/3 EV.',
      'Na negatywie lab może „naprawić” kolor przy skanie; poproś o skan bez korekty barw. Na slajdzie efekt zostaje.'
    ],
    edycja: 'W Camera Raw to te same suwaki Temperatura i Odcień. Do „nocy za dnia” dodaj niebieski w cieniach (Color Grading), obniż Nasycenie i Ekspozycję, przyciemnij niebo gradientem.',
    pulapki: [
      'Skóra przy 3200 K w dzień wygląda trupio; pasuje do klimatu, nie do portretu.',
      'Auto WB w serii zmienia kolor między klatkami; trzymaj ręczny WB przez całą sesję.',
      'Słońce i jasne niebo w kadrze zdradzają „noc za dnia”.'
    ],
    lessons: [29], sim: null
  },

  {
    nr: 52, id: 'cz-b-filtr-kolorowy', g: 'G5', name: 'Czarno-białe z filtrem kolorowym',
    short: 'Filtr kolorowy decyduje, które kolory w czerni i bieli będą jasne, a które ciemne; czerwony robi ciemne niebo.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'RAW + B&W Mix', T: 'Lightroom mobile, Snapseed', A: 'filtr na obiektyw, film cz-b' },
    level: 1,
    gear: ['dla analogu: filtr żółty, pomarańczowy, czerwony lub zielony'],
    co: 'Czerwony filtr: niebo prawie czarne, chmury białe, skóra jasna i gładka. Żółty: delikatnie ciemniejsze niebo. Zielony: jaśniejsze liście, ciemniejsza skóra. Ta sama scena, a zupełnie inny rozkład tonów.',
    dlaczego: 'Filtr przepuszcza swój kolor, a blokuje przeciwny. Niebo jest niebieskie, więc przez czerwony filtr dociera z niego mało światła i w czerni i bieli wychodzi ciemne; białe chmury mają też czerwień, więc zostają jasne. W cyfrze B&W Mix robi to samo jako średnią ważoną: decydujesz, ile każdego koloru wchodzi do szarości. Jak mikser na koncercie: podkręcasz gitarę (czerwony), wyciszasz smyczki (niebieski) i z tego samego nagrania powstaje inny utwór.',
    ops: [5, 6, 3],
    sony: [
      'Najwięcej kontroli: RAW bez filtra, konwersja w Camera Raw.',
      'Podgląd na żywo: Creative Style Czarno-biały (B/W) w JPEG. Możesz też nakręcić prawdziwy filtr na Minoltę (gwint zwykle 49 lub 55 mm, sprawdź na obiektywie).',
      'Z czerwonym filtrem RAW będzie czerwony; w Camera Raw ustaw cz-b i oprzyj się głównie na kanale czerwonym.',
      'Pilnuj, by kanał przepuszczany przez filtr nie był przepalony.'
    ],
    phone: [
      'Lightroom mobile: zmień na Czarno-biały, potem B&W Mix: niebieski w lewo, czerwony i pomarańczowy w prawo.',
      'Snapseed: narzędzie Czarno-białe ma filtry kolorowe (m.in. czerwony, pomarańczowy, żółty, zielony).'
    ],
    analog: [
      'Film cz-b i filtr: żółty ok. +1 EV, pomarańczowy ok. +1,5–2 EV, czerwony ok. +3 EV, zielony ok. +2 EV. Dokładny współczynnik jest na oprawie filtra.',
      'Pomiar TTL zwykle to uwzględnia, ale przy czerwonym bywa niedokładny; bezpieczniej zmierzyć bez filtra i dodać współczynnik ręcznie.',
      'Czerwony filtr + polaryzator dają niemal czarne niebo.'
    ],
    edycja: 'Camera Raw: przycisk B&W u góry panelu Edit, potem panel B&W Mixer: Blues −40 do −80, Aquas w dół, Oranges +10 do +20 dla skóry. Photoshop: warstwa Channel Mixer z zaznaczonym Monochromatyczny, np. czerwony 100, zielony 0, niebieski 0.',
    pulapki: [
      'Mocne przesunięcie niebieskiego w cyfrze daje szum, banding w niebie i jasne halo wzdłuż krawędzi.',
      'Czerwony filtr daje woskową skórę i ciemne usta; do portretu lepszy pomarańczowy lub żółty.',
      'Białe, zachmurzone niebo nie ma koloru, więc żaden filtr go nie przyciemni.'
    ],
    lessons: [29], sim: 46
  },

  {
    nr: 53, id: 'cross-processing', g: 'G5', name: 'Cross-processing',
    short: 'Film wywołany w niewłaściwej chemii: nasycone, przesunięte kolory i mocny kontrast.',
    dev: { S: '~', T: '~', A: '✓' },
    devNote: { S: 'emulacja krzywymi kanałów', T: 'krzywe kanałów w aplikacji', A: 'E-6 w C-41 w labie' },
    level: 2,
    gear: ['film slajdowy E-6', 'lab, który przyjmie cross'],
    co: '<b>Slajd E-6 w chemii C-41</b> daje negatyw bez pomarańczowej maski: po skanie mocny kontrast, nasycone barwy i zafarby, często żółto-zielone w światłach i niebiesko-cyjanowe w cieniach. <b>Negatyw C-41 w E-6</b> daje blady pozytyw z łososiowym zafarbem od maski.',
    dlaczego: 'Każdy film jest zaprojektowany pod swój proces: trzy warstwy barwne mają dobrane krzywe, a negatyw ma maskę, która przy normalnym skanie się znosi. W cudzej chemii krzywe trzech warstw rozjeżdżają się o różne wartości, więc w cieniach przeważa jeden kolor, a w światłach inny. Jak zespół grający ten sam utwór, ale każdy instrument trochę w innej tonacji: melodia znajoma, brzmienie dziwne. W edycji odtwarzasz to krzywą osobno dla każdego kanału.',
    ops: [4, 6],
    sony: [
      'Fotografuj RAW z normalną ekspozycją lub +0,3 EV; efekt zrobisz w edycji.',
      'W aparacie nie ma takiego efektu; Pop Color albo Toy Camera dają co najwyżej podobny klimat.'
    ],
    phone: [
      'Lightroom mobile lub Snapseed: Krzywe osobno na kanałach R, G, B (jak w polu Edycja).'
    ],
    analog: [
      'Slajd E-6 naświetl na nominalną czułość albo +1 EV (wiele osób tak robi, zależy od filmu) i oddaj do labu jako C-41 z wyraźną adnotacją, że to cross.',
      'Zapytaj lab wcześniej, nie każdy przyjmuje. Poproś o skan bez automatycznej korekty barw, inaczej maszyna „naprawi” efekt.',
      'C-41 w E-6 jest rzadszy, bo labów E-6 jest mało; wynik jest blady, często poleca się +1 EV.'
    ],
    edycja: 'Camera Raw, krzywa w trybie kanałów: czerwony z lekkim S, niebieski z podniesionymi cieniami i obniżonymi światłami (żółte światła, niebieskawe cienie), zielony lekko w górę w światłach. Kontrast +20–40. W Color.io to samo krzywymi i Scattering.',
    pulapki: [
      'Wynik zależy od filmu i labu i nie da się go dokładnie przewidzieć; zrób rolkę testową.',
      'Skóra wychodzi żółta lub czerwona; technika pasuje do architektury, nieba i kolorów, mniej do portretu.',
      'Automatyczny skan w labie potrafi zjeść cały efekt.'
    ],
    lessons: [31, 26], sim: null
  },

  {
    nr: 54, id: 'redscale', g: 'G5', name: 'Redscale',
    short: 'Kolorowy negatyw naświetlony od strony podłoża daje kadry w czerwieni, pomarańczu i żółci.',
    dev: { S: '~', T: '~', A: '✓' },
    devNote: { S: 'emulacja WB i krzywymi', T: 'emulacja w aplikacji', A: 'film nawinięty odwrotnie' },
    level: 2,
    gear: ['film C-41 lub gotowy film redscale', 'pusta kaseta, taśma, rękaw ciemniowy'],
    co: 'Cały kadr w czerwieni i miedzi; przy większej ekspozycji kolory przechodzą w pomarańcz i żółć. Obraz jest odwrócony w poziomie, ziarno wyraźne.',
    dlaczego: 'Kolorowy negatyw ma warstwy ułożone jedna na drugiej: na wierzchu czuła na niebieski, pod nią żółty filtr, potem zielona, najgłębiej czerwona. Odwrócony film przyjmuje światło od podłoża, więc najpierw dostaje je warstwa czerwona, a niebieska z samego wierzchu dostaje resztki. Jak kolejka do bufetu, która nagle wchodzi od tyłu: kto zwykle jadł ostatni, teraz bierze najwięcej. Więcej ekspozycji przebija się głębiej, stąd żółknięcie przy prześwietleniu.',
    ops: [3, 4],
    sony: [
      'Podgląd klimatu w JPEG: WB ręcznie 9000–9900 K i przesunięcie dostrajania mocno w stronę bursztynu (sprawdź w menu WB).',
      'Właściwy efekt zrób z RAW w edycji (pole Edycja).'
    ],
    phone: [
      'Lightroom mobile: Temperatura i Odcień w prawo, w Krzywej kanał niebieski mocno w dół, zielony lekko w dół.'
    ],
    analog: [
      'Najprościej: gotowy film redscale (np. Lomography Redscale XR 50–200).',
      'Samodzielnie: w całkowitej ciemności wyciągnij film C-41 ISO 200–400, odetnij i nawiń odwrotnie do pustej kasety (mocno przyklej do szpulki).',
      'Naświetl +1 do +3 EV względem pudełka (film 200 jak ISO 50–100). Więcej ekspozycji = więcej żółci, mniej czerwieni.',
      'Wywołanie normalne C-41. Skan odbij w poziomie. W formacie 120 samodzielne odwracanie jest kłopotliwe przez papier ochronny; łatwiej kupić gotowy redscale.'
    ],
    edycja: 'Cyfrowo: krzywa kanału niebieskiego, górny punkt mocno w dół; zielony lekko w dół; Temperatura w prawo; ziarno. W Color.io Scattering: cienie w bordo, światła w żółć. Po skanie filmu: odbicie w poziomie i ewentualnie zdjęcie nadmiaru magenty.',
    pulapki: [
      'Niedoświetlony redscale wychodzi ciemnobrązowy i bardzo ziarnisty.',
      'Przewijanie filmu przy świetle niszczy go; tylko całkowita ciemność.',
      'Słabo przyklejony film zostaje w kasecie przy przewijaniu; trzeba go wtedy wyjąć w ciemności.'
    ],
    lessons: [29, 31], sim: null
  },

  {
    nr: 55, id: 'push-pull', g: 'G5', name: 'Push i pull',
    short: 'Film naświetlony jak czulszy lub mniej czuły i odpowiednio wywołany; w cyfrze niedoświetlenie i podciągnięcie RAW.',
    dev: { S: '~', T: '~', A: '✓' },
    devNote: { S: 'niedoświetlenie RAW, potem podciągnięcie', T: 'RAW, ostrożnie', A: 'push/pull w labie' },
    level: 2,
    gear: [],
    co: '<b>Push</b>: np. film 400 naświetlony jak 1600 i dłużej wywołany. Więcej kontrastu i ziarna, głębokie cienie bez szczegółów. <b>Pull</b>: film naświetlony jak mniej czuły i krócej wywołany. Miękki, łagodny obraz, pastelowe barwy.',
    dlaczego: 'Wywoływacz działa najmocniej tam, gdzie jest dużo naświetlonego srebra, czyli w światłach i średnich tonach. Dłuższe wywołanie głównie je dociąga, a cienie, gdzie światła prawie nie było, zostają puste: krzywa staje się stromsza. Pull odwrotnie: dużo ekspozycji, krótkie wywołanie, łagodna krzywa. W cyfrze matryca o niskim szumie odczytu (ISO-niezmienna) zachowuje się podobnie: ciemny RAW przy niższym ISO podniesiony w komputerze daje szum zbliżony do wysokiego ISO, a światła mają więcej zapasu. Jak wzmocnienie mikrofonu kontra podgłośnienie gotowego nagrania: przy dobrym sprzęcie wynik prawie ten sam.',
    ops: [1, 4, 9],
    sony: [
      'Najpierw test swojego egzemplarza: statyw, scena z ciemnymi miejscami. Zdjęcie A: ISO 3200, poprawna ekspozycja. Zdjęcie B: ISO 800, ten sam czas i przysłona (−2 EV). W Camera Raw podnieś B o +2 EV i porównaj szum w cieniach przy 100%.',
      'Jeśli różnica jest mała, nocą możesz fotografować na ISO 800–1600 z −1 do −2 EV i ratować przepalone światła.',
      'Nie schodź niżej niż ok. −3 EV. Poniżej ISO 400 podciąganie daje więcej szumu niż wyższe ISO w aparacie, bo przy ISO 400 a6300 przełącza matrycę na czulszy tryb wzmocnienia; sprawdź w teście.'
    ],
    phone: [
      'Pro z zapisem RAW lub Expert RAW: ciemniej o 1–2 EV, rozjaśnij w Lightroom mobile.',
      'Telefon i tak łączy wiele klatek, więc zysk bywa mniejszy niż w a6300.'
    ],
    analog: [
      'Cz-b (np. film ISO 400) naświetl jak 1600 i powiedz labowi „push +2” albo wydłuż wywołanie wg tabeli dla swojego wywoływacza (np. Massive Dev Chart).',
      'C-41: laby robią push +1/+2, zwykle za dopłatą; kolor i kontrast rozjeżdżają się bardziej niż w cz-b.',
      'Pull −1: film 400 naświetlony jak 200 i krótsze wywołanie; dobre na ostre słońce i miękką skórę.',
      'Cała rolka na jednej czułości, bo wywołanie dotyczy całego filmu.'
    ],
    edycja: 'Podnosząc ciemny RAW, zacznij od Ekspozycji, nie od samych Cieni. Redukcja szumu Luminancja 20–40, Kolor ok. 25. Wygląd pushu dodasz krzywą S i ziarnem (Efekty > Ziarno albo Color.io Texture).',
    pulapki: [
      'Cyfrowe −3 EV i więcej: fioletowe lub zielone zafarby w cieniach i banding.',
      'Zmiana czułości w połowie rolki psuje push, bo lab wywoła całość jednakowo.',
      'Push nie dodaje szczegółów w cieniach, tylko kontrast.'
    ],
    lessons: [4, 14, 24], sim: null
  },

  {
    nr: 56, id: 'przeterminowany-film-soup', g: 'G5', name: 'Przeterminowany film i film soup',
    short: 'Stary film daje zamglenie i przesunięte barwy, a film moczony w płynach plamy, bąble i wycieki koloru.',
    dev: { S: '~', T: '~', A: '✓' },
    devNote: { S: 'emulacja w edycji', T: 'emulacja w VSCO, LR', A: 'stary film, kąpiel po naświetleniu' },
    level: 2,
    gear: ['przeterminowany film lub film na soup', 'słoik, płyn (sok z cytryny, ocet, kawa)'],
    co: '<b>Przeterminowany film</b>: niższa czułość, szare czernie (mgła), przesunięcia barw (magenta, zieleń, ciepło), więcej ziarna. <b>Film soup</b>: film moczony w płynie przed wywołaniem; powstają plamy, bąble, przebarwienia i pęknięcia emulsji w przypadkowych miejscach.',
    dlaczego: 'Emulsja z czasem dostaje słabą „ekspozycję” od ciepła i naturalnego promieniowania tła, jakby ktoś ją stale lekko naświetlał: stąd mgła. Warstwy barwne starzeją się nierówno, więc jedna traci czułość szybciej i kolory się przesuwają. W soup kwasy i zasady uszkadzają fragmenty warstw tam, gdzie płyn dotrze. Jak stara kaseta magnetofonowa: szum w tle i zniekształcony jeden zakres tonów.',
    ops: [4, 9],
    sony: [
      'Efekt symulujesz w edycji. W aparacie najbliżej są Retro Photo i Toy Camera (tylko JPEG).'
    ],
    phone: [
      'VSCO lub Lightroom mobile: podnieś czernie krzywą, dodaj ziarno, przesuń odcień. Tekstury plam jako druga warstwa (np. w aplikacji z warstwami).'
    ],
    analog: [
      'Zasada kciuka: +1 EV na każde ok. 10 lat po dacie ważności; więcej, jeśli film leżał w cieple, mniej przy przechowywaniu w lodówce. Lepiej prześwietlić niż niedoświetlić.',
      'Wysokie czułości (800 i więcej) starzeją się szybciej, slajd jest bardziej kapryśny niż negatyw.',
      'Soup: naświetl rolkę, potem mocz w płynie (np. woda z sokiem z cytryny lub octem, od kilku godzin do doby), wypłucz wodą i susz kilka dni do całkowitej suchości.',
      'Uprzedź lab, że to soup; część odmawia, bo resztki płynu zanieczyszczają chemię.'
    ],
    edycja: 'Skan starego filmu: kroplomierzem WB w neutralną szarość, Czernie w dół, żeby zdjąć mgłę. Nie usuwaj wszystkiego, bo zniknie urok. Cyfrowo: Color.io Texture i Halation, krzywa z podniesionymi czerniami.',
    pulapki: [
      'Wilgotny lub lepki film po soup może zniszczyć maszynę w labie i własny aparat.',
      'Nie używaj wybielaczy ani silnych chemikaliów; wybielacz z kwasem (np. octem) wydziela trujący chlor.',
      'Film nieznanego pochodzenia: najpierw rolka testowa, dopiero potem ważne zdjęcia.'
    ],
    lessons: [31], sim: null
  },

  {
    nr: 57, id: 'split-toning', g: 'G5', name: 'Split toning',
    short: 'Jeden kolor w cieniach, drugi w światłach, np. morskie cienie i ciepłe światła.',
    dev: { S: '~', T: '✓', A: '~' },
    devNote: { S: 'w edycji, nie w aparacie', T: 'Lightroom mobile: Color Grading', A: 'tonowanie odbitek sepia/selen' },
    level: 1,
    gear: [],
    co: 'Ciemne partie dostają jeden odcień, jasne drugi. Najczęściej chłodne cienie i ciepłe światła, ale też np. fioletowe cienie i kremowe światła w czerni i bieli. Spina serię zdjęć jednym klimatem.',
    dlaczego: 'Każdy piksel dostaje dodatek koloru zależnie od jasności: ciemny głównie barwę cieni, jasny barwę świateł, pośrodku mieszankę (średnia ważona). Na kole barw kąt wybiera odcień, a odległość od środka nasycenie. Ciepłe barwy odbieramy jako bliższe, chłodne jako dalsze, więc taki podział dodaje głębi. Jak dwa różne pogłosy w miksie: jeden na basie, drugi na wokalu.',
    ops: [8, 5],
    sony: [
      'RAW z neutralnym Creative Style; aparat nie ma osobnego koloru dla cieni i świateł.',
      'Szukaj scen, w których podział ma sens: ciepłe słońce i chłodne cienie, latarnie i niebieska godzina.'
    ],
    phone: [
      'Lightroom mobile: Kolor > Gradacja kolorów (Color Grading), koła dla cieni, tonów średnich i świateł.',
      'Snapseed: brak osobnego narzędzia; częściowo zrobisz to krzywymi kanałów R, G, B.'
    ],
    analog: [
      'Odbitka cz-b: toner sepia barwi najpierw światła i średnie tony na ciepło, toner selenowy najpierw cienie na chłodniej i głębiej. Czas i rozcieńczenie wg instrukcji tonera.',
      'Kolorowy negatyw: podział zrobisz przy skanowaniu i obróbce, jak w cyfrze.'
    ],
    edycja: 'Camera Raw 13, panel Color Grading: Cienie odcień ok. 200–220° (morski), nasycenie 10–25; Światła ok. 40–50° (pomarańcz), 10–20; Balance przesuwa granicę, Blending zmiękcza przejście. W Color.io koła Scattering dla cieni i świateł działają tak samo, Balance dodatkowo ustawia ogólną barwę.',
    pulapki: [
      'Za duże nasycenie barwi skórę: zielonoszara twarz w cieniu. Na portretach raczej poniżej 15–20.',
      'Tonowanie zdjęcia z zafarbem (złe WB) daje brud; najpierw WB, potem toning.',
      'Te same wartości nie pasują do każdego kadru; przy jasnych zdjęciach zmień Balance.'
    ],
    lessons: [26, 29], sim: null
  },

  {
    nr: 58, id: 'flat-profil-grading', g: 'G5', name: 'Flat profil i grading',
    short: 'Celowo płaskie, szare nagranie lub zdjęcie z zapasem w światłach i cieniach, któremu styl nadaje dopiero grading.',
    dev: { S: '~', T: '~', A: '~' },
    devNote: { S: 'S-Log do filmu, do zdjęć RAW', T: 'RAW jako płaski materiał', A: 'płaski skan negatywu' },
    level: 3,
    gear: [],
    co: 'Obraz wygląda na wyblakły i szary, ale ma zachowane szczegóły w jasnych i ciemnych partiach. Dopiero krzywe, LUT i koła kolorów nadają mu kontrast i klimat. <b>Uczciwie:</b> Picture Profile z S-Log2/S-Log3 w a6300 to narzędzie do filmu. Do zdjęć lepszy jest RAW.',
    dlaczego: 'Profil log zapisuje jasność logarytmicznie: każde podwojenie światła (każdy EV) dostaje mniej więcej tyle samo miejsca w zapisie, zamiast oddawać połowę wartości najjaśniejszemu EV. Dzięki temu w 8 bitach JPEG lub filmu mieści się szerszy zakres, ale tony stoją ciasno i przy mocnym gradingu wychodzą schodki (banding). RAW to surowe dane z matrycy z dużo większą liczbą poziomów, więc grading ma więcej materiału. Jak nagranie przepuszczone przez mocny kompresor do małego pliku mp3: wszystko słychać, ale przy podbijaniu wychodzą artefakty. RAW to surowa ścieżka ze studia.',
    ops: [2, 4, 7, 10],
    sony: [
      'Picture Profile: PP7 to S-Log2, PP8 i PP9 to S-Log3. Krzywa dotyczy filmu i JPEG; do RAW nie trafia, ale profil z S-Log wymusza ISO od 800 i pomiar pod log, więc do zdjęć w RAW wyłącz Picture Profile.',
      'Do zdjęć: RAW + Creative Style Neutralny z kontrastem −3. Podgląd i histogram są wtedy bliższe temu, co jest w RAW. Grading w Camera Raw lub Color.io.',
      'Jeśli używasz S-Log2 (głównie do filmu): minimalne ISO rośnie do ok. 800; naświetlaj +1 do +2 EV ponad wskazanie miernika, żeby cienie nie szumiały. Zebra pomoże pilnować świateł.',
      'WB przy S-Log ustawiaj ręcznie, w Kelwinach; późniejsza korekta 8-bitowego materiału jest trudna.'
    ],
    phone: [
      'Do zdjęć Expert RAW lub Pro z DNG: to w praktyce płaski materiał z zapasem tonów.',
      'Log w wideo zależy od wersji oprogramowania (sprawdź tryb Pro Wideo); bez niego grading rób na RAW.'
    ],
    analog: [
      'Odpowiednik: negatyw naświetlony obficie (+1 EV) i płaski skan bez automatycznej korekty, z zapasem w światłach i cieniach. Potem grading jak w cyfrze.',
      'Pull −1 dodatkowo spłaszcza kontrast negatywu.'
    ],
    edycja: 'Kolejność: WB i ekspozycja, potem krzywa kontrastu, potem kolor (Color Grading w Camera Raw lub Scattering w Color.io), na końcu nasycenie. LUT z S-Log2 do Rec.709 stosuj tylko do materiału nagranego w S-Log2, nigdy do RAW.',
    pulapki: [
      'Niedoświetlony S-Log: szum i plamy w cieniach. Log lubi raczej prześwietlenie.',
      '8-bitowy JPEG w log po mocnym gradingu pokazuje banding w niebie (lekcja 14).',
      'LUT do innej krzywej (S-Log3 zamiast S-Log2) lub z innego aparatu daje złe kolory i kontrast.',
      'Płaski podgląd utrudnia ocenę ekspozycji; patrz na histogram i zebrę, nie na „ładność”.'
    ],
    lessons: [13, 14, 22, 26], sim: null
  },

  // ===================== G6. Kompozycja i perspektywa =====================
  {
    nr: 59, id: 'wymuszona-perspektywa', g: 'G6', name: 'Wymuszona perspektywa',
    short: 'Złudzenie skali: człowiek „trzyma” wieżę albo stoi na czyjejś dłoni.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: '28 mm, f/11, nisko', T: '13 mm, duża głębia', A: 'szeroki kąt, przymknięta przysłona' },
    level: 1,
    gear: [],
    co: 'Bliski przedmiot wydaje się ogromny, daleki malutki. Gdy oba są ostre i stykają się w kadrze, oko bierze je za leżące w tej samej odległości: dłoń podtrzymuje Księżyc, kubek mieści człowieka.',
    dlaczego: 'Aparat nie widzi odległości, tylko kąty: coś dwa razy dalej zajmuje w kadrze dwa razy mniej. Mózg ocenia odległość po wskazówkach (ostrość, cienie, nakładanie się), więc gdy je usuniesz, przyjmie twoją wersję. Jak z dźwiękiem: cichy głos z bliska i krzyk z daleka mogą brzmieć tak samo głośno.',
    ops: [8],
    sony: [
      'Minolta 28 mm, f/11 (żeby oba plany były ostre).',
      'Ostrość ręczna ze skali głębi ostrości na obiektywie, ale czytaj ją o jedną przysłonę ostrożniej (dla f/11 kreski f/8), bo matryca APS-C jest mniejsza niż klatka filmu.',
      'Aparat nisko, pierwszy plan 0,5–1 m od obiektywu, osoba w tle 10–30 m dalej.',
      'Kieruj osobą gestami, aż punkt styku się zgadza; sprawdź w powiększeniu, czy oba plany są równie ostre.'
    ],
    phone: [
      'Obiektyw 13 mm ma ogromną głębię ostrości i pozwala podejść bardzo blisko pierwszego planu.',
      'Nie używaj trybu Portret: rozmyje tło i zdradzi trik.'
    ],
    analog: [
      'Szeroki kąt, f/11–16, ostrość ze skali głębi ostrości; film ISO 400 w słońcu daje wystarczająco krótki czas.'
    ],
    edycja: 'Wyprostuj horyzont, kadruj tak, by punkt styku był wyraźny. Cień, który zdradza odległość, można usunąć w Photoshopie (Wypełnienie z uwzględnieniem zawartości).',
    pulapki: [
      'Inne oświetlenie i cienie na obu planach zdradzają trik.',
      'f/22 na Minolcie to już dyfrakcja i miękki obraz; przy 28 mm zwykle wystarczy f/11.',
      'Przy kucaniu łatwo przechylić horyzont; włącz siatkę lub poziomicę (sprawdź w ustawieniach wyświetlania).'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 60, id: 'rama-w-ramie', g: 'G6', name: 'Rama w ramie',
    short: 'Brama, okno, łuk lub gałęzie otaczają główny motyw i prowadzą do niego wzrok.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'pomiar punktowy na motywie', T: 'dotknij motywu w ramie', A: 'mierz na motywie' },
    level: 1,
    gear: [],
    co: 'Ciemna lub ostra rama na brzegach kadru, jasny motyw w środku ramy. Rama daje głębię (jest blisko, motyw daleko) i wskazuje, gdzie patrzeć.',
    dlaczego: 'Oko szuka granic i kontrastu: ciemna obwódka wokół jasnego wnętrza zamyka obraz i mówi „tu”. To prawdziwa, sensowna winieta zamiast suwaka w aplikacji. W muzyce działa tak cisza przed i po solówce: dzięki niej solówkę w ogóle słychać.',
    ops: [8],
    sony: [
      'Ustaw się tak, by rama zajmowała brzegi kadru, a motyw siedział w jasnym otworze.',
      'Pomiar punktowy na motywie; rama zejdzie w cień, co zwykle pomaga.',
      'Rama ostra: f/8. Rama jako miękka plama na pierwszym planie: Minolta 50 mm na f/2 i ostrość na motywie.',
      'Kadr gotowy, ostrość ustawiona ręcznie, czekasz, aż ktoś wejdzie w ramę.'
    ],
    phone: [
      'Dotknij motywu, by na nim ustawić jasność i ostrość.',
      '13 mm łatwo zmieści całe okno lub bramę, ale wygina linie przy brzegach.'
    ],
    analog: [
      'Mierz światło na motywie, nie na ramie. Na negatywie ciemna rama i tak zachowa szczegóły.'
    ],
    edycja: 'Camera Raw: maska na ramę z ujemną Ekspozycją lub Klarownością, żeby nie przyciągała uwagi; motyw lekko rozjaśnij. Ramę z architektury wyprostuj w Transformacji.',
    pulapki: [
      'Rama jaśniejsza lub bardziej kolorowa niż motyw kradnie uwagę.',
      'Za mały motyw: tematem staje się sama rama.',
      'Krzywe linie okna, gdy aparat jest przechylony w górę lub w dół przy 28 mm.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 61, id: 'warstwy-street', g: 'G6', name: 'Warstwy w street',
    short: 'Kilka planów naraz: ktoś blisko, ktoś w środku, coś w tle, i każdy robi coś swojego.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: '28 mm, f/8, ostrość 3 m', T: '13 lub 23 mm, seria', A: 'zone focusing, cierpliwość' },
    level: 3,
    gear: [],
    co: 'Gęsty, opowiadający kadr: pierwszy plan często przycięty i trochę miękki, środek z głównym gestem, tło z dodatkową sceną. Styl kojarzony np. z Alexem Webbem.',
    dlaczego: 'W płaskim zdjęciu głębię budują nakładanie (bliższy zasłania dalszego) i wielkość. Szeroki kąt z bliska rozciąga odległości: blisko wszystko jest duże, dalej szybko maleje, więc plany wyraźnie się rozdzielają. Jak utwór z basem, perkusją i melodią: każda warstwa ma swój rejestr i nie zagłusza pozostałych. Klucz to separacja: głowy i ręce nie mogą na siebie nachodzić.',
    ops: [8],
    sony: [
      'Minolta 28 mm, f/8, ostrość na ok. 3 m (na APS-C ostro mniej więcej od 2 do 8 m). Tryb M, 1/250–1/500 s, ISO Auto.',
      'Najpierw tło (ciekawa ściana, witryna), potem środek, potem czekasz na pierwszy plan; stój w miejscu 10–20 min.',
      'Pierwszy plan 1–1,5 m od aparatu będzie lekko miękki i to zwykle pomaga.',
      'Seria (Hi) w momencie, gdy warstwy się układają; potem wybierz klatkę z czystą separacją.'
    ],
    phone: [
      '13 mm lub 23 mm, zwykły tryb Zdjęcie. Telefon ma dużą głębię ostrości, więc ostre będą wszystkie warstwy.',
      'Seria: przeciągnij spust w dół (sprawdź w ustawieniach aparatu).'
    ],
    analog: [
      'Zone focusing jak w a6300, film ISO 400, 1/250 s, f/8. Bez serii łapiesz jeden moment, więc obserwuj ruch ludzi.'
    ],
    edycja: 'Rozdziel plany jasnością: maską przyciemnij lub rozjaśnij warstwę, która się zlewa. Kilka procent kadrowania potrafi usunąć postać przeciętą przez brzeg.',
    pulapki: [
      'Nakładające się głowy i kończyny robią bałagan; czekaj na wolną przestrzeń wokół postaci.',
      'Zbyt wiele warstw bez głównego motywu: oko nie wie, gdzie patrzeć.',
      'Na f/2 w ulicznym ruchu ręcznie nie trafisz z ostrością.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 62, id: 'zestawienia', g: 'G6', name: 'Zestawienia (juxtaposition)',
    short: 'Dwa elementy w kadrze tworzą razem komentarz: podobieństwo, kontrast albo żart.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'kadr gotowy, czekasz na drugi element', T: 'tele 69 mm, seria', A: 'ostrość i ekspozycja z góry' },
    level: 2,
    gear: [],
    co: 'Przechodzień w tej samej pozie co postać na billboardzie, staruszka obok reklamy młodości, czerwony płaszcz pod czerwonym napisem. Zdjęcie działa dzięki relacji, nie dzięki jednemu elementowi.',
    dlaczego: 'Mózg czyta zdjęcie jak zdanie: gdy dwie rzeczy stoją obok siebie, szuka między nimi związku. Związek może być podobieństwem (kształt, kolor, gest) albo przeciwieństwem. Jak sampel w muzyce: wstawiony w nowy utwór zmienia sens obu.',
    ops: [8],
    sony: [
      'Znajdź połowę zestawienia, która się nie ruszy: billboard, mural, witryna, pomnik.',
      'Ustaw kadr, ostrość i ekspozycję wcześniej (M, f/8, ostrość ręcznie), potem czekaj na drugą połowę: przechodnia, psa, gest.',
      '135 mm z daleka spłaszcza odległość i zestawia rzeczy oddalone od siebie jak sąsiednie; 28 mm z bliska je rozdziela.'
    ],
    phone: [
      'Teleobiektyw 69 mm do zestawień z dystansu, seria zdjęć, gdy ktoś przechodzi.'
    ],
    analog: [
      'Najpierw element stały, ostrość i ekspozycja z góry, potem cierpliwość; jedna klatka na moment.'
    ],
    edycja: 'Kadruj ciasno, żeby zostały oba elementy i niewiele więcej. W reportażu nie usuwaj i nie dodawaj elementów, bo to fałszuje scenę.',
    pulapki: [
      'Zbyt oczywiste zestawienie szybko się nudzi; szukaj subtelniejszych powiązań.',
      'Jeden z elementów za mały lub nieczytelny; napis musi dać się przeczytać.',
      'Ostrość tylko na jednym elemencie, gdy drugi jest kluczem do sensu.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 63, id: 'minimalizm', g: 'G6', name: 'Pusta przestrzeń i minimalizm',
    short: 'Mały motyw w dużej, jednolitej przestrzeni: niebo, mgła, ściana, śnieg, woda.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'ekspozycja na tło, ISO 100', T: 'siatka, prosty kadr', A: 'korekta na śnieg i mgłę' },
    level: 1,
    gear: [],
    co: 'Motyw zajmuje niewielką część kadru, reszta to spokojna płaszczyzna. Daje wrażenie ciszy, samotności lub skali.',
    dlaczego: 'Gdy w kadrze jest mało informacji, każdy element waży więcej. Gładkie tło ma mało drobnych szczegółów (mało wysokich częstotliwości), więc oko od razu trafia w jedyne miejsce z detalem. Jak pojedyncza nuta fortepianu w ciszy. Na gładkiej płaszczyźnie widać za to każdy szum i każdy schodek w zapisie (banding).',
    ops: [11, 10],
    sony: [
      'Motyw na ok. 1/10–1/20 kadru, przy linii trójpodziału, z wolną przestrzenią w stronę, w którą patrzy lub idzie.',
      'Ekspozycja na tło: jasne niebo lub śnieg +1 do +1,7 EV (inaczej wyjdzie szare), ciemna ściana −1 EV.',
      'ISO 100: w gładkich płaszczyznach szum widać najbardziej.',
      'Proste tła: poranna mgła, jednolite chmury, morze, świeżo pomalowany mur.'
    ],
    phone: [
      'Włącz siatkę. Przy 13 mm usuwaj z kadru wszystko poza motywem i tłem.'
    ],
    analog: [
      'Śnieg i mgła oszukują światłomierz: +1 do +2 EV; na negatywie lepiej więcej niż mniej.'
    ],
    edycja: 'Usuń drobne śmieci w tle (Usuwanie plam w Camera Raw). Gładkie niebo w 8 bitach łatwo pokazuje banding: edytuj w 16 bitach i przed eksportem do JPEG dodaj odrobinę ziarna.',
    pulapki: [
      'Motyw w samym środku, patrzący poza kadr, wygląda na przypadek.',
      'Kurz na matrycy jest dobrze widoczny na jednolitym niebie przy f/11–16; przy f/8 mniej.',
      'Banding w niebie po mocnej edycji JPEG.'
    ],
    lessons: [14, 4], sim: null
  },

  {
    nr: 64, id: 'symetria', g: 'G6', name: 'Symetria',
    short: 'Kadr lustrzany: architektura, korytarze, odbicia w wodzie, motyw dokładnie na osi.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'siatka i poziomica', T: 'linie siatki', A: 'matówka z siatką' },
    level: 1,
    gear: ['statyw we wnętrzach'],
    co: 'Lewa i prawa (lub górna i dolna) połowa są prawie takie same. Porządek uspokaja, a jeden element łamiący symetrię (człowiek w drzwiach) od razu staje się punktem.',
    dlaczego: 'Mózg wychwytuje symetrię natychmiast, więc każde zaburzenie rzuca się w oczy. Linie zbiegają się do środka tylko wtedy, gdy aparat stoi dokładnie na osi i nie jest przechylony. Jak równy rytm metronomu: wystarczy jedna synkopa, żeby zrobiło się ciekawie.',
    ops: [8],
    sony: [
      'Stań dokładnie na osi symetrii: środek ścieżki, linia płytek, środek mostu.',
      'Włącz siatkę i poziomicę cyfrową (sprawdź w menu i pod przyciskiem DISP).',
      'Matryca równoległa do fasady, aparat nie przechylony w górę: piony zostaną pionowe. Brakujące niebo dokadruj później.',
      'f/8, 28 mm lub 50 mm; we wnętrzach statyw i samowyzwalacz 2 s.'
    ],
    phone: [
      'Linie siatki w ustawieniach aparatu; 13 mm daje mocne zbieganie linii w korytarzach.'
    ],
    analog: [
      'Matówka z siatką bardzo pomaga; stań na osi i nie przechylaj aparatu.'
    ],
    edycja: 'Camera Raw: Transformacja (Upright lub ręcznie Pion i Poziom), potem kadrowanie. Ręczna korekta dystorsji w panelu Optyka, bo stare Minolty nie mają profilu.',
    pulapki: [
      'Oś przesunięta o kilka centymetrów wygląda jak błąd, nie jak zamiar.',
      'Dystorsja beczkowata starego szerokokątnego obiektywu wygina linie przy brzegach.',
      'Sama symetria bez punktu zaczepienia szybko nudzi.'
    ],
    lessons: [], sim: null
  },

  {
    nr: 65, id: 'zabia-ptasia', g: 'G6', name: 'Żabia i ptasia perspektywa',
    short: 'Aparat przy ziemi albo wysoko nad sceną: zmienia się tło, skala i emocja.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'odchylany ekran', T: 'telefon do góry nogami', A: 'wizjer kominkowy pomaga' },
    level: 1,
    gear: [],
    co: '<b>Z dołu</b>: obiekt wysoki i potężny, tłem jest niebo. <b>Z góry</b>: ludzie mali, scena staje się mapą lub wzorem, tłem jest ziemia.',
    dlaczego: 'Zmiana wysokości aparatu zmienia, co jest za obiektem, i jak zbiegają się linie. Z dołu bliskie części rosną, a piony uciekają w górę; z góry cienie i chodniki tworzą geometrię. Jak ten sam utwór zagrany oktawę niżej albo wyżej: nuty te same, emocja inna.',
    ops: [8],
    sony: [
      'Ekran a6300 odchyla się w górę i w dół: trzymaj aparat przy ziemi i patrz na ekran z góry.',
      'Żabia: 28 mm kilka centymetrów nad ziemią, f/8–11, ostrość ręcznie (np. 1 m albo zone focusing).',
      'Ptasia: z mostu, okna, schodów; 50 mm lub 135 mm na wzory ludzi i cieni na placu, 1/500 s, żeby zamrozić przechodniów.',
      'Żabia z jasnym niebem w tle: pomiar punktowy na twarzy lub kompensacja +0,7 EV.'
    ],
    phone: [
      'Telefon do góry nogami: obiektywy są wtedy na dole, bliżej ziemi.',
      '13 mm z góry na ruchome schody, ulicę, stół.'
    ],
    analog: [
      'Wizjer pryzmatyczny utrudnia żabią; średni format z wizjerem kominkowym (patrzysz z góry) jest do niej idealny.'
    ],
    edycja: 'Ptasią często warto lekko wyprostować Transformacją. Żabią zostaw ze zbieżnymi liniami, jeśli są celowe; połowiczne prostowanie wygląda na błąd.',
    pulapki: [
      'Przy ziemi łatwo zabrudzić przednią soczewkę.',
      'Nie wychylaj się z mostów i okien; aparat nad ulicą trzymaj na pasku.',
      'Portret z dołu poszerza podbródek i nos.'
    ],
    lessons: [7], sim: null
  },

  {
    nr: 66, id: 'holenderski-kat', g: 'G6', name: 'Holenderski kąt',
    short: 'Aparat wyraźnie przechylony: horyzont i piony idą ukośnie, scena wydaje się niespokojna lub dynamiczna.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: 'przechyl o 20–30°', T: 'przechyl telefon', A: 'przechyl aparat' },
    level: 1,
    gear: [],
    co: 'Kadr obrócony o 15–45°. Budynki „padają”, schody spadają po skosie, ruch wydaje się szybszy. Typowy dla kina grozy i teledysków.',
    dlaczego: 'Oko spodziewa się poziomych horyzontów i pionowych budynków, bo tak działa grawitacja. Przechylenie łamie to oczekiwanie i obraz wydaje się niestabilny. Mały kąt (2–5°) wygląda na pomyłkę, wyraźny na decyzję. Jak dysonans w muzyce, który trzyma napięcie, zanim się rozwiąże.',
    ops: [8],
    sony: [
      'Przechyl aparat wyraźnie: 20–30°.',
      'Najlepiej działa z mocnymi liniami: schody, budynki, latarnie, długie cienie.',
      'Zrób też ten sam kadr prosto i porównaj.'
    ],
    phone: [
      'Przechyl telefon; siatka pomoże ocenić, czy kąt jest wyraźny.'
    ],
    analog: [
      'Przechyl aparat; kadruj od razu, bo obrót przy powiększaniu obcina rogi.'
    ],
    edycja: 'Obrót w Camera Raw (Kadrowanie) jest możliwy, ale obcina rogi; lepiej przechylić już w aparacie.',
    pulapki: [
      'Za mały kąt wygląda na krzywo trzymany aparat.',
      'Użyty w każdym kadrze serii traci siłę.',
      'Ukos i do tego mocno zbiegające się linie z 28 mm dają chaos; prostsza scena działa lepiej.'
    ],
    lessons: [], sim: null
  },

  {
    nr: 67, id: 'z-biodra', g: 'G6', name: 'Strzelanie z biodra',
    short: 'Zdjęcia bez przykładania aparatu do oka, z ostrością ustawioną z góry.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: '28 mm, f/8, 3 m, 1/500', T: '13 mm, przycisk głośności', A: 'skala odległości, f/8' },
    level: 2,
    gear: [],
    co: 'Aparat na wysokości pasa lub klatki piersiowej, ty nie zwracasz uwagi. Ludzie są naturalni, kadr bywa krzywy i ciasny, część zdjęć się nie uda.',
    dlaczego: 'Nie musisz patrzeć ani ostrzyć, jeśli wcześniej ustawisz <b>strefę ostrości</b>: przy szerokim kącie i przymkniętej przysłonie ostre jest wszystko od ok. 2 do 8 m (lekcja 7). Czas 1/500 s zamraża ruch ludzi i drganie ręki. Jak muzyk grający bez patrzenia na gryf: pozycje ma w palcach, bo wszystko przygotował wcześniej.',
    ops: [8, 1],
    sony: [
      'Minolta 28 mm, f/8, pierścień ostrości na 3 m (na APS-C ostro mniej więcej od 2 do 8 m).',
      'Skala głębi ostrości na obiektywie jest liczona dla klatki 35 mm: dla f/8 czytaj kreski f/5,6.',
      'Tryb M: 1/500 s, f/8, ISO Auto; w pochmurny dzień zaakceptuj ISO 1600–3200.',
      'Wyłącz sygnał dźwiękowy; rozważ cichą migawkę (elektroniczna, może wykrzywiać szybki ruch; sprawdź w menu).',
      'Seria Hi, obiektyw lekko w górę (ok. 10°), bo z pasa łatwo uciąć głowy. Ćwicz na znanych obiektach, ile mieści kadr 28 mm.'
    ],
    phone: [
      '13 mm lub 23 mm: telefon ma ogromną głębię ostrości, ostre będzie prawie wszystko od ok. 1 m.',
      'Przycisk głośności jako spust (ustawienia aparatu, metody fotografowania; sprawdź), seria przez przeciągnięcie spustu.',
      'Uważaj, żeby palec nie zasłaniał obiektywu 13 mm.'
    ],
    analog: [
      'Aparat ze skalą odległości (dalmierz, kompakt z ręczną ostrością): f/8–11, 3 m, 1/250–1/500 s, film ISO 400.'
    ],
    edycja: 'Prostowanie horyzontu i kadrowanie: z biodra zwykle trzeba obciąć 10–20%. Krzywy kadr zostaw, jeśli wygląda na zamierzony.',
    pulapki: [
      'Ostrość na 3 m, a ludzie mijają cię w odległości 1 m: będą miękcy. Pilnuj dystansu.',
      'Ucięte głowy i niebo zamiast ludzi: celuj wyżej, niż się wydaje.',
      'Ukradkowe fotografowanie bywa odbierane jako nieuczciwe; zastanów się, co publikujesz (zgoda na wizerunek).'
    ],
    lessons: [7], sim: null
  },

  // ===================== G7. Niebo i noc =====================
  {
    nr: 68, id: 'droga-mleczna', g: 'G7', name: 'Droga Mleczna',
    short: 'Pas Drogi Mlecznej i tysiące gwiazd nad krajobrazem, bez smug.',
    dev: { S: '✓', T: '✓', A: '~' },
    devNote: { S: '28 mm f/2,8, ISO 3200–6400', T: 'Expert RAW, tryb astro', A: 'trudne, najlepiej z trackerem' },
    level: 3,
    gear: ['statyw', 'pilot, aplikacja lub samowyzwalacz', 'czołówka z czerwonym światłem', 'opaska grzewcza na obiektyw'],
    co: 'Jasny pas galaktyki z ciemnymi pasmami pyłu, najjaśniejsze jądro w kierunku gwiazdozbioru Strzelca. W Polsce jądro widać mniej więcej od kwietnia do września, nisko nad południowym horyzontem; potrzebne ciemne niebo i nów Księżyca.',
    dlaczego: 'Ziemia się obraca, więc gwiazdy powoli wędrują po niebie. Przy zbyt długim czasie gwiazda zamiast punktu rysuje kreskę. Dłuższa ogniskowa powiększa ten ruch, więc maksymalny czas się skraca. <b>Reguła 500</b>: 500 podzielone przez ogniskową razy crop. <b>NPF</b> uwzględnia też wielkość piksela i przysłonę: gęsta matryca szybciej „zauważa” kreskę, więc wychodzi krócej. Światła jest bardzo mało, stąd otwarta przysłona i wysokie ISO. Jak pociąg za oknem: im mocniej przybliżasz, tym szybciej ucieka z kadru.',
    ops: [8, 1, 9],
    sony: [
      'Ciemne miejsce (mapa zanieczyszczenia światłem), nów, bezchmurnie. W Polsce np. Bieszczady, Izerski Park Ciemnego Nieba.',
      'Minolta 28 mm, f/2,8 (f/3,5, jeśli gwiazdy w rogach mają ogony), ISO 3200–6400. Czas: reguła 500 daje ok. 12 s (500 ÷ (28 × 1,5)), NPF ok. 7–8 s. Zacznij od 10 s i sprawdź gwiazdy w powiększeniu.',
      'Menu: wyzwalanie bez obiektywu (Release w/o Lens) włączone; redukcja szumu długich czasów wyłączona albo licz się z czekaniem drugie tyle po każdym zdjęciu; samowyzwalacz 2 s lub pilot. Sprawdź nazwy w menu.',
      'Ostrość: MF z powiększeniem na najjaśniejszej gwieździe lub planecie, kręć do najmniejszego punktu. Nie ufaj znaczkowi ∞, na adapterze ostrość bywa przed nim lub za nim. Zaznacz położenie pierścienia taśmą.',
      'Tryb M, RAW, WB ręcznie ok. 3800–4200 K, ekran przyciemniony. Histogram: górka w lewej trzeciej części, nie przyklejona do krawędzi.'
    ],
    phone: [
      'Expert RAW, tryb astrofotografii: statyw obowiązkowy, czas wybierz wg podpowiedzi aplikacji.',
      'Pro: ISO 1600–3200, 10–20 s, ostrość ręczna na nieskończoność (sprawdź w powiększeniu), WB ok. 4000 K, zapis RAW.'
    ],
    analog: [
      'Najjaśniejszy szeroki obiektyw, film ISO 400–800 (cz-b także 3200), BULB z wężykiem, 15–30 s.',
      'Efekt Schwarzschilda: przy długich czasach film traci część czułości; gwiazdy rysują kreski szybciej, niż film zbiera światło. Najpraktyczniej z głowicą śledzącą niebo (star tracker), wtedy czasy kilku minut.'
    ],
    edycja: 'Camera Raw: WB 3800–4500 K, Detail → Noise Reduction 30–50, Dehaze +10–25 i Clarity tylko na niebie (Camera Raw 13 nie ma automatycznej maski nieba, użyj gradientu lub pędzla). Uśrednianie kilku klatek zmniejsza szum (statystyka), ale wymaga osobnego wyrównania nieba i ziemi; zostaw to na później.',
    pulapki: [
      'Rosa na obiektywie po północy; opaska grzewcza lub ogrzewacz do rąk przy obiektywie.',
      'Ostrość ustawiona za dnia na ∞ prawie nigdy nie jest ostra na gwiazdach.',
      'Księżyc większy niż ćwierć zabija Drogę Mleczną; sprawdź fazę i godzinę wschodu.',
      'Jasny ekran oszukuje: podgląd wygląda dobrze, a histogram pokazuje niedoświetlenie.'
    ],
    lessons: [4, 7], sim: 40
  },

  {
    nr: 69, id: 'ksiezyc', g: 'G7', name: 'Księżyc',
    short: 'Tarcza Księżyca z kraterami albo Księżyc nad krajobrazem w zmierzchu.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: '135 mm, Looney 11, statyw', T: 'tele 3×, uwaga na AI', A: 'f/11, czas ≈ 1/ISO' },
    level: 2,
    gear: ['statyw', 'najdłuższy obiektyw (Minolta 135 mm)'],
    co: 'Ostra tarcza z kraterami, najlepiej widocznymi przy terminatorze, czyli granicy światła i cienia (kilka dni przed lub po pełni). Albo mały Księżyc nad krajobrazem tuż po wschodzie, gdy niebo jest jeszcze jasne.',
    dlaczego: 'Księżyc jest oświetlony tym samym słońcem co plaża w południe, więc ekspozycja jest dzienna, nie nocna. <b>Looney 11</b>: f/11 i czas mniej więcej 1/ISO (ISO 100 → 1/100–1/125 s). To o 1 EV jaśniej niż zasada „słonecznej 16”, bo skała księżycowa jest ciemna, mniej więcej jak asfalt. Wielkość tarczy na matrycy to w przybliżeniu ogniskowa podzielona przez 110: przy 135 mm ok. 1,2 mm, przy szerokości matrycy 23,5 mm to mała kropka. Jak oświetlona scena koncertowa oglądana z daleka: nie potrzeba nocnych ustawień, tylko lornetki.',
    ops: [1, 8, 3],
    sony: [
      'Minolta 135 mm, tryb M, ISO 100, f/8–11, 1/125–1/250 s przy pełni; przy cienkim sierpie dłużej o 1–2 EV.',
      'Statyw i samowyzwalacz 2 s: 135 mm bez stabilizacji drga. Ignoruj pomiar wielosegmentowy, bo czarne niebo prześwietli tarczę; użyj reguły albo pomiaru punktowego na tarczy.',
      'Ostrość ręcznie z powiększeniem na krawędzi kraterów przy terminatorze.',
      'Tarcza zajmie ok. 1,2 mm z 23,5 mm szerokości matrycy, więc mocno wykadrujesz; to wystarczy na mały wydruk.',
      'Księżyc nad krajobrazem: tuż po wschodzie lub przed zachodem, w niebieskiej godzinie, gdy jasność nieba i tarczy jest podobna.'
    ],
    phone: [
      'Teleobiektyw 69 mm (3×) i zoom cyfrowy do 30×. Przy Księżycu Samsung włącza optymalizator sceny, który mocno wyostrza i dodaje szczegóły algorytmem; to w dużej części przetwarzanie, nie optyka.',
      'Pro: ISO 50–100, 1/250–1/500 s, ręczna ostrość albo dotknij tarczy i przyciemnij suwakiem.'
    ],
    analog: [
      'Looney 11: film ISO 100, f/11, 1/125 s. Najdłuższy obiektyw, statyw, wężyk.',
      'Podwójna ekspozycja: krajobraz szerokim kątem, potem Księżyc długim obiektywem na tej samej klatce.'
    ],
    edycja: 'Camera Raw: Tekstura i Klarowność +20–40, wyostrzanie z maską, ewentualnie lekki Dehaze. Ostrożnie z Kontrastem: przy pełni kratery są płaskie i łatwo o sztuczny wygląd.',
    pulapki: [
      'Pomiar wielosegmentowy patrzy na czarne niebo i robi z Księżyca białą plamę.',
      'Drgania powietrza nisko nad horyzontem i nad dachami rozmywają szczegóły; najostrzejszy Księżyc jest wysoko.',
      'Pełnia ma najmniej widocznych kraterów, bo światło pada na wprost.',
      'Krajobraz nocą i Księżyc w jednym ujęciu dzieli kilkanaście EV; wybierz zmierzch albo dwa zdjęcia.'
    ],
    lessons: [4], sim: null
  },

  {
    nr: 70, id: 'zorza', g: 'G7', name: 'Zorza polarna',
    short: 'Zielone i czerwone poświaty na północnym niebie, w Polsce widoczne przy silnych burzach geomagnetycznych.',
    dev: { S: '✓', T: '✓', A: '✓' },
    devNote: { S: '28 mm f/2,8, ISO 1600–3200', T: 'tryb Nocny lub Pro', A: 'film 800+, krótkie BULB' },
    level: 2,
    gear: ['statyw', 'aplikacja z indeksem Kp'],
    co: 'Nisko nad północnym horyzontem pojawia się zielona łuna, wyżej czerwień i róż, czasem pionowe filary. Aparat widzi kolory wyraźniej niż oko, więc często zorza „pojawia się” dopiero na ekranie.',
    dlaczego: 'Cząstki wiatru słonecznego wpadają w górną atmosferę i pobudzają atomy tlenu i azotu, a te oddają energię jako światło o konkretnym kolorze, jak gaz w neonówce. Tlen na wysokości ok. 100–200 km świeci na zielono, wyżej na czerwono. Z Polski zwykle widzimy górną, czerwoną część zorzy wiszącej nad Skandynawią. Oko w ciemności słabo rozróżnia kolory, a matryca zbiera światło przez kilka sekund. Jak struna, która zawsze wydaje ten sam dźwięk: atom zawsze świeci tym samym kolorem.',
    ops: [1, 9],
    sony: [
      'Śledź indeks Kp i alerty (np. SpaceWeatherLive, NOAA). W północnej Polsce szanse zwykle od Kp ok. 5–6, na południu od ok. 7. Pomaga ujemna składowa Bz.',
      'Minolta 28 mm, f/2,8, ISO 1600–3200, czas 4–15 s; przy aktywnej zorzy krócej, żeby zachować filary.',
      'RAW, WB ok. 3500–4500 K, ostrość na gwiazdę jak przy Drodze Mlecznej, statyw, samowyzwalacz 2 s.',
      'Kadruj na północ z elementem krajobrazu. Zrób zdjęcie próbne, nawet gdy gołym okiem nic nie widać.'
    ],
    phone: [
      'Tryb Nocny z telefonem na statywie lub opartym.',
      'Pro: ISO 1600–3200, ok. 10 s, ostrość na nieskończoność, WB ok. 4000 K.'
    ],
    analog: [
      'Najjaśniejszy obiektyw, film ISO 800–3200, czasy 5–20 s. Przy takich czasach efekt Schwarzschilda jest umiarkowany, większym problemem jest niedoświetlenie.',
      'Kolorowy negatyw o wysokiej czułości dobrze odda kolory; slajd potrzebowałby za długich czasów.'
    ],
    edycja: 'Camera Raw: WB tak, by zieleń nie była żółta (ok. 3800–4200 K), Redukcja szumu, lekki Dehaze. Nie przesadzaj z Nasyceniem: zieleń i magenta szybko wychodzą poza gamut ekranu (lekcja 18).',
    pulapki: [
      'Wysokie Kp nie gwarantuje zorzy: chmury, Księżyc i łuna miasta od północy potrafią wszystko zabrać.',
      'Za długi czas (20–30 s) rozmywa filary w jednolitą mgłę.',
      'Zorza przychodzi falami; po pierwszym wybuchu warto czekać, prognozy zmieniają się w ciągu godzin.'
    ],
    lessons: [18, 4], sim: null
  },

  // ===================== G8. Bez aparatu =====================
  {
    nr: 71, id: 'fotogram', g: 'G8', name: 'Fotogram',
    short: 'Przedmioty położone na papierze fotograficznym zostawiają białe sylwetki na czarnym tle.',
    dev: { S: '✗', T: '✗', A: '✓' },
    devNote: { S: 'tylko cyfrowa imitacja', T: 'imitacja albo ekran jako światło', A: 'ciemnia, papier cz-b' },
    level: 1,
    gear: ['papier fotograficzny cz-b', 'wywoływacz, przerywacz, utrwalacz', 'ciemnia z lampą ochronną', 'powiększalnik lub żarówka'],
    co: 'Liście, koronki, klucze, szkło kładzie się na papierze fotograficznym i naświetla. Pod przedmiotami zostaje biel, wokół czerń; półprzezroczyste rzeczy dają szarości, a odsunięte od papieru mają miękkie brzegi.',
    dlaczego: 'Papier ciemnieje po wywołaniu tam, gdzie dotarło światło. Przedmiot blokuje światło, więc pod nim zostaje biel: to negatyw kształtu. Szkło i tkanina przepuszczają część światła i dają szarości. Jak opalanie z plastrem na ręce.',
    ops: [1, 8],
    sony: [
      'Cyfrowa imitacja: przedmioty na podświetlonym tle (okno, tablet z białym ekranem, podświetlarka), aparat z góry, ekspozycja na tło.',
      'W Photoshopie odwrócenie (Ctrl+I), konwersja do cz-b i krzywa: tło czarne, sylwetki białe.'
    ],
    phone: [
      'Ta sama imitacja telefonem: przedmioty na białym ekranie tabletu lub laptopa, zdjęcie z góry, w Lightroom mobile odwrócenie krzywą (lewy punkt na górę, prawy na dół).',
      'W ciemni ekran telefonu z czarno-białym obrazem na najniższej jasności może sam naświetlić papier stykowo; czas ustal paskiem testowym.'
    ],
    analog: [
      'Ciemnia z czerwonym lub bursztynowym światłem ochronnym, papier cz-b (RC jest najłatwiejszy), kuwety: wywoływacz, przerywacz, utrwalacz, potem płukanie.',
      'Przedmioty na papierze pod powiększalnikiem bez negatywu albo pod żarówką. Najpierw pasek testowy, np. f/8 i kolejne pasy co 2–3 s; wybierz czas, przy którym tło jest pełną czernią.',
      'Wywołanie wg instrukcji chemii; dla RC zwykle ok. 1 min wywoływacza, kilkanaście sekund przerywacza, 1–2 min utrwalacza i kilka minut płukania. Czasy sprawdź na butelce.',
      'Ostre krawędzie: przedmioty płaskie, dociśnięte szybą. Miękkie: przedmioty stojące lub uniesione nad papierem.'
    ],
    edycja: 'Zeskanuj lub sfotografuj odbitkę (statyw, dwa źródła światła pod kątem 45°). W Camera Raw ustaw Biele i Czernie; lekki ciepły ton w Color Grading da wrażenie papieru barytowego.',
    pulapki: [
      'Chemia ciemniowa drażni skórę: rękawice nitrylowe lub szczypce, wentylacja, nie jedz w ciemni.',
      'Pudełko papieru otwarte przy białym świetle: cała paczka zaświetlona.',
      'Za krótkie utrwalanie lub płukanie: odbitka z czasem żółknie lub ciemnieje.'
    ],
    lessons: [4], sim: null
  },

  {
    nr: 72, id: 'cyjanotypia', g: 'G8', name: 'Cyjanotypia',
    short: 'Biało-niebieskie odbitki w kolorze błękitu pruskiego, naświetlane słońcem przez przedmioty lub negatyw.',
    dev: { S: '✗', T: '✗', A: '✓' },
    devNote: { S: 'zdjęcie jako źródło negatywu', T: 'negatyw z telefonu na folii', A: 'chemia + słońce' },
    level: 2,
    gear: ['gotowy zestaw lub cytrynian żelazowo-amonowy i żelazicyjanek potasu', 'papier akwarelowy', 'pędzel, szyba', 'folia do druku (na negatyw)'],
    co: 'Papier pokryty światłoczułym roztworem naświetla się w słońcu przez przedmioty (rośliny) albo przez negatyw na przezroczystej folii. Po płukaniu w wodzie zostaje głęboki błękit tam, gdzie dotarło światło, i biel papieru tam, gdzie go nie było.',
    dlaczego: 'Roztwór to mieszanka dwóch soli żelaza. Ultrafiolet ze słońca zmienia jedną z nich tak, że razem z drugą tworzy nierozpuszczalny błękit pruski. Nienaświetlona, żółtozielona mieszanka spływa w wodzie. Proces jest powolny i czuły głównie na UV, więc można pracować w przyciemnionym pokoju. To odbitka stykowa: obraz ma wielkość negatywu. Jak opalanie, gdzie przedmiot jest kremem z filtrem.',
    ops: [3],
    sony: [
      'Fotografuj z myślą o cyjanotypii: proste kształty, mocny kontrast, mało drobnych szczegółów w cieniach.',
      'Negatyw cyfrowy w Photoshopie: konwersja do cz-b, odwrócenie (Ctrl+I), krzywa podnosząca kontrast, odbicie lustrzane (strona z tuszem ma przylegać do papieru), wydruk czarnym tuszem na folii do drukarek atramentowych w docelowym rozmiarze.',
      'Imitacja bez chemii: cz-b i Mapa gradientu (Gradient Map) od granatu do bieli, do tego tekstura papieru (np. Color.io Texture).'
    ],
    phone: [
      'Telefon jako źródło negatywu: zdjęcie w cz-b, odwrócone krzywą w Lightroom mobile, z podbitym kontrastem; wydruk na folii transparentnej w punkcie ksero lub drukarni.',
      'Ekran telefonu nie naświetli cyjanotypii, bo nie daje UV.'
    ],
    analog: [
      'Najprościej: gotowy zestaw albo papier już uczulony.',
      'Klasyczny przepis: roztwór A ok. 25 g cytrynianu żelazowo-amonowego (zielonego) na 100 ml wody, roztwór B ok. 10 g żelazicyjanku potasu na 100 ml wody. Równe części mieszaj tuż przed użyciem.',
      'W przyciemnionym pokoju pokryj papier akwarelowy cienką, równą warstwą; susz w ciemności.',
      'Przedmioty lub negatyw dociśnij szybą i wystaw na słońce, zwykle 5–20 min w pełnym słońcu, dłużej przy chmurach; zrób próbę paskową.',
      'Płucz w zimnej wodzie, aż żółty kolor zniknie z jasnych miejsc (ok. 5 min). Kąpiel w wodzie z odrobiną wody utlenionej szybciej pogłębia błękit. Susz płasko.'
    ],
    edycja: 'Skanuj w kolorze. W Camera Raw przywróć głębię błękitu (Color Mixer, Saturation dla Blues) i biel papieru (Whites); nie neutralizuj koloru.',
    pulapki: [
      'Żelazicyjanek potasu ma niską toksyczność, ale nie wolno go podgrzewać ani mieszać z silnymi kwasami, bo może wydzielić trujący cyjanowodór. Rękawice, osobne naczynia nie do jedzenia, z dala od dzieci i zwierząt.',
      'Cyjanotypia blaknie od zasad: unikaj papieru buforowanego węglanem wapnia i proszków do prania przy tkaninach.',
      'Za gruba warstwa roztworu łuszczy się i robi plamy przy płukaniu.',
      'Zbyt przezroczysty wydruk negatywu daje szare zamiast białych świateł; drukuj w najwyższej jakości albo złóż dwie folie.'
    ],
    lessons: [26], sim: null
  },

  {
    nr: 73, id: 'lumen-print', g: 'G8', name: 'Lumen print',
    short: 'Papier fotograficzny z przedmiotami wystawiony na słońce sam rysuje obraz w różach, fioletach i brązach, bez wywoływacza.',
    dev: { S: '✗', T: '✗', A: '✓' },
    devNote: { S: 'tylko cyfrowa imitacja', T: 'skan odbitki przed utrwaleniem', A: 'papier cz-b + słońce' },
    level: 1,
    gear: ['papier fotograficzny cz-b (może być przeterminowany)', 'szyba', 'opcjonalnie utrwalacz'],
    co: 'Rośliny lub przedmioty dociśnięte szybą do papieru leżą w słońcu od kilkunastu minut do kilku godzin. Obraz pojawia się sam, w kolorach zależnych od rodzaju papieru, wilgoci i czasu: róże, fiolety, brązy, oliwki.',
    dlaczego: 'Bardzo długie światło wytwarza srebro bezpośrednio w papierze, bez wywoływacza. Te cząstki są tak drobne, że nie są czarne, tylko barwią obraz na różne kolory zależnie od wielkości, podobnie jak drobiny złota barwią średniowieczne witraże na czerwono. Utrwalacz usuwa resztę światłoczułej soli i zwykle zmienia kolory, więc najpierw skan. Jak nagranie na żywo bez masteringu: surowe, niepowtarzalne.',
    ops: [],
    sony: [
      'Cyfrowa imitacja: przedmioty na białym tle, odwrócenie i cz-b w Photoshopie, potem Mapa gradientu od ciemnego fioletu przez róż do kremowego; tekstura papieru w Color.io Texture.'
    ],
    phone: [
      'Najważniejsza rola telefonu: zeskanuj odbitkę od razu po zdjęciu przedmiotów, przed utrwaleniem. Równe, rozproszone światło, bez lampy błyskowej.'
    ],
    analog: [
      'Papier cz-b, różne gatunki dają różne kolory. Można pracować w przytłumionym świetle pokoju, bo obraz wymaga wielu minut słońca.',
      'Ułóż przedmioty (świeże, wilgotne liście dają ciekawsze barwy), dociśnij szybą i wystaw na słońce od ok. 10 min do kilku godzin; zaglądaj co jakiś czas.',
      'Zdejmij przedmioty w cieniu i od razu zeskanuj lub sfotografuj.',
      'Opcjonalnie utrwalacz (często rozcieńczony) i płukanie; kolory wtedy jaśnieją i się zmieniają. Bez utrwalenia odbitka dalej ciemnieje na świetle.'
    ],
    edycja: 'Skan jest tu właściwą pracą. W Camera Raw ustaw Biele i Czernie, nasycenie delikatnie; nie neutralizuj WB, bo kolor jest treścią.',
    pulapki: [
      'Utrwalacz potrafi mocno zmienić kolory; zawsze najpierw skan.',
      'Mokre rośliny przyklejają się do emulsji; zdejmuj ostrożnie.',
      'Utrwalacz i papier tylko w rękawicach i nie w kuchni.'
    ],
    lessons: [], sim: null
  },

  {
    nr: 74, id: 'chemigram', g: 'G8', name: 'Chemigram',
    short: 'Obraz malowany chemią na papierze fotograficznym w pełnym świetle, z użyciem lakieru, oleju lub wosku jako rezerwy.',
    dev: { S: '✗', T: '✗', A: '✓' },
    devNote: { S: 'tylko cyfrowa imitacja', T: 'dokumentacja i skan', A: 'papier cz-b, wywoływacz, utrwalacz' },
    level: 2,
    gear: ['papier fotograficzny cz-b', 'wywoływacz i utrwalacz', 'rezerwy: lakier, olej, wosk, klej', 'rękawice nitrylowe'],
    co: 'Na papier nakłada się substancje, które blokują lub opóźniają dostęp chemii (lakier do paznokci, olej, wosk, klej, miód). Potem papier na zmianę trafia do wywoływacza i utrwalacza, w zwykłym świetle. Powstają ciemne i jasne pola, pęknięcia, pręgi i spirale. Technikę rozwinął Pierre Cordier.',
    dlaczego: 'Papier w świetle dziennym jest już naświetlony, więc wywoływacz robi czerń wszędzie, gdzie dotrze. Utrwalacz, jeśli dotrze pierwszy, usuwa światłoczułą sól i zostawia biel na stałe. Rezerwy decydują, która kąpiel dotrze gdzie i kiedy, a na ich granicach powstają najciekawsze ślady. Jak improwizacja jazzowa: masz zasady i temat, ale wynik powstaje w trakcie.',
    ops: [],
    sony: [
      'Cyfrowa imitacja: zdjęcia z bliska plam, pęknięć farby, rdzy lub atramentu w wodzie (Minolta 50 mm z bliska), potem Picture Effect High Contrast Mono lub Posteryzacja albo krzywe w edycji.'
    ],
    phone: [
      'Telefon do dokumentowania każdego etapu (zdjęcie po każdej kąpieli) i do skanu gotowej pracy. Snapseed Noir lub Grunge do cyfrowych szkiców.'
    ],
    analog: [
      'Papier cz-b (może być przeterminowany), pracuj w świetle dziennym. Potrzebne: wywoływacz do papieru, utrwalacz, woda, rękawice.',
      'Nanieś rezerwę: lakier do paznokci, olej, wosk ze świecy, klej, miód; poczekaj, aż zastygnie lub wsiąknie.',
      'Zanurzaj na zmianę w wywoływaczu (ciemnieje) i utrwalaczu (zostaje jasne), płucz między kąpielami. Zdrapuj lub rozpuszczaj rezerwę w kolejnych etapach.',
      'Na koniec pełne utrwalenie i dokładne płukanie; resztki tłuszczu usuń delikatnie, np. wodą z płynem do naczyń.'
    ],
    edycja: 'Skan lub zdjęcie z równym światłem. W Camera Raw kontrast i lekkie wyostrzenie struktur; kolorów nie neutralizuj, chemigramy bywają brązowe, oliwkowe lub różowe.',
    pulapki: [
      'Wywoływacze (np. z metolem) mogą uczulać skórę: rękawice nitrylowe, fartuch, wentylacja, nie dotykaj twarzy.',
      'Aceton i rozpuszczalniki do usuwania lakieru są łatwopalne, a ich opary szkodzą: otwarte okno, żadnego ognia.',
      'Zużyty utrwalacz zawiera srebro; nie wylewaj go do zlewu, oddaj do punktu odbioru odpadów (PSZOK) lub zapytaj, jak lokalnie.',
      'Wynik jest nieprzewidywalny: pracuj na małych arkuszach i notuj, co robisz.'
    ],
    lessons: [], sim: null
  }
]);

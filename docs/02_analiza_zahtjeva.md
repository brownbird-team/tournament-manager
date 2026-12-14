# Analiza zahtjeva

## Izvori zahtjeva

| ID izvora | Naziv izvora | Opis izvora |
|-----------|--------------|-------------|
| IZ-01 | Opseg projekta | Predviđene funkcionalnosti i ciljevi projekta. |
| IZ-02 | Potrebe korisnika | Upravljanje korisničkim računom i pristup informacijama. |
| IZ-03 | Potrebe natjecatelja | Prijava, sudjelovanje i komunikacija za vrijeme turnira. |
| IZ-04 | Potrebe organizatora | Organizacija turnira i upravljanje natjecateljima. |
| IZ-05 | Potrebe administratora | Upravljanje sustavom i korisnicima. |
| IZ-06 | Tehničke odluke tima | Arhitektura, integracije, sigurnost, API i proširivost sustava. |
| IZ-07 | Zahtjevi kolegija | Zahtjevi povezani s projektnom dokumentacijom. |

## Funkcijski zahtjevi

Zbog lakšeg snalaženja, tablice ispod grupiraju funkcijske zahtjeve po dijelovima sustava.

### Korisnik

| ID | Opis | Prioritet | Izvor | Kriterij prihvaćanja |
|----|------|-----------|-------|----------------------|
| F-01 | Sustav omogućuje javni prikaz odabranih podataka o korisniku: korisničko ime, profilnu sliku, opis profila, odabrane widgete. | niski | IZ-02 | Neprijavljeni posjetitelj može vidjeti javne profile registriranih korisnika i vidjeti njihovo korisničko ime, profilnu sliku, opis profila i odabrane widgete. |
| F-02 | Sustav korisniku pruža mogućnost izmjene podataka vlastitog računa. | visoki | IZ-02 | Prijavljeni korisnik može izmijeniti i spremiti podatke na vlastitom računu. Nakon ponovnog učitavanja stranice izmijenjeni će podatci ostati spremljeni. |
| F-03 | Sustav omogućuje prikaz svih povezanih i povezivanje korisničkog računa s novim vanjskim servisima putem OAuth2 protokola te uklanjanje postojećih veza | visoki | IZ-01, IZ-02, IZ-06 | Korisnik može vidjeti povezane vanjske servise, uspješno povezati novi (podržani) servis putem protokola OAuth2 te ukloniti postojeću vezu. Lista povezanih servisa nakon promjene prikazuje novo stanje. |
| F-04 | Sustav prikazuje listu nadolazećih turnira na koje je korisnik prijavljen u ulozi natjecatelja | niski | IZ-03 | Korisnik vidi sve nadolazeće turnire u kojima se natječe. Na toj listi nisu završeni turniri i turniri na koje korisnik nije prijavljen. |
| F-05 | Sustav korisniku prikazuje listu organizacija za koje je nadležan. | srednji | IZ-04 | Korisniku se prikazuju sve organizacije za koje je nadležan, dok se organizacije za koje nema ovlasti ne prikazuju na toj listi. |

### Organizacija

| ID | Opis | Prioritet | Izvor | Kriterij prihvaćanja |
|----|------|-----------|-------|----------------------|
| F-06 | Sustav korisniku omogućuje stvaranje novih organizacija te izmjenu postavki i brisanje organizacija kojima je vlasnik. Izmjena postavki uključuje i dodjelu te uklanjanje uloge vlasnika organizacije drugim korisnicima. | visoki | IZ-01, IZ-04 | Prijavljeni korisnik može stvoriti novu organizaciju. Vlasnik organizacije može izmijeniti i spremiti postavke organizacije, obrisati ju te dodijeliti ili obrisati ulogu vlasnika drugim korisnicima. Korisnik bez vlasničkih ovlasti ne može izvršiti vlasničke radnje, ali može stvoriti organizaciju. |
| F-07 | Sustav omogućuje javni prikaz podataka o organizaciji: ime organizacije, opis organizacije, profilnu sliku organizacije | visoki | IZ-01,IZ-02 | Neprijavljeni posjetitelj može vidjeti javne podatke organizacija (ime, opis i profilnu sliku). |
| F-08 | Sustav omogućuje kreiranje API tokena na razini organizacije | niski | IZ-04, IZ-06 | Vlasnik organizacije može kreirati API token koji je povezan s organizacijom i on omogućuje izvršavanje dopuštenih API operacija. |
| F-09 | Sustav vlasniku omogućuje izbacivanje korisnika na razini organizacije | niski | IZ-04 | Vlasnik organizacije može izbaciti korisnika iz svoje organizacije i izbačeni korisnik više ne može ući u tu organizaciju. Izbačeni korisnik i dalje može pregledavati javne podatke organizacije, ali ne može biti njezin član. |

### Turnir

| ID | Opis | Prioritet | Izvor | Kriterij prihvaćanja |
|----|------|-----------|-------|----------------------|
| F-10 | Sustav omogućuje vlasniku organizacije kreiranje turnira unutar organizacije, postavljanje podataka o turniru: ime turnira, slug turnira, banner, opis turnira, pravila, datum i vrijeme, odabir neke od Steam igara kao igru turnira | visoki | IZ-01,IZ-04 | Vlasnik organizacije može kreirati turnir, unutar svoje organizacije te postaviti podatke o turniru (ime, slug, banner, opis, pravila, datum, vrijeme) i odabrati jednu od Steam igara kao igru turnira. Nakon unosa i spremanja podataka turnira, podatci ostaju spremljeni. |
| F-11 | Sustav omogućuje prikaz osnovnih podataka o turniru te prikaz nadolazećih, trenutnih i prošlih turnira organizacije | visoki | IZ-02, IZ-03, IZ-04 | Korisnik može pregledati osnovne podatke o turniru, a turniri organizacije su ispravno raspoređeni na nadolazeće, trenutne i prošle turnire. |
| F-12 | Sustav omogućuje postojanje skica turnira koje nisu javno vidljive na stranici organizacije | srednji | IZ-04 | Vlasnik organizacije može spremiti turnir kao skicu i ona nije javno vidljiva. |
| F-13 | Sustav omogućuje postavljanje liste vanjskih usluga koje korisnik mora imati povezane kako bi se prijavio na turnir te prijavu korisnicima koji zadovoljavaju uvjete | visoki | IZ-01, IZ-04 | Vlasnik organizacije može odrediti vanjske usluge koje korisnik mora imati povezane kako bi se mogao prijaviti na turnir. Korisnik koji ima sve obavezne vanjske usluge povezane se može prijaviti na turnir, a korisnik koji ih nema se ne može prijaviti na turnir. |
| F-14 | Sustav omogućuje *check-in* korisnika prije početka turnira | visoki | IZ-01, IZ-03, IZ-04 | Prijavljeni natjecatelj prije početka turnira može potvrditi svoje sudjelovanje u turniru. Nakon potvrde korisnika o sudjelovanju, sustav evidentira da je korisnik izvršio *check-in*. |
| F-15 | Sustav omogućuje podjelu natjecatelja u grupe, odabir maksimalnog broja natjecatelja po grupi, odabir broja natjecatelja koji prelaze u završnu fazu turnira po grupi | visoki | IZ-01, IZ-04 | Vlasnik organizacije može raspodijeliti natjecatelje u grupe, odrediti maksimalan broj natjecatelja u grupi te odrediti zadani broj natjecatelja iz grupe koji prelaze u završnu fazu turnira. Nijedna grupa ne smije sadržavati više natjecatelja nego je dozvoljeno maksimumom, a iz svake grupe samo zadani broj natjecatelja može prijeći u završnu fazu. Maksimalan broj članova u grupi nije nužno isti kao i maksimalan broj članova grupe koji mogu prijeći u završnu fazu. |
| F-16 | Sustav podržava algoritme *swiss*, *round robin*, *single elimination* i *double elimination* | srednji | IZ-01, IZ-04 | Vlasnik organizacije može odabrati swiss, round robin, single elimination ili double elimination kao algoritam turnira. Za svaki algoritam, sustav generira raspored dvoboja i određuje napredovanje natjecatelja u skladu s algoritamskim pravilima. |
| F-17 | Sustav omogućuje izmjenu postavki o fazi turnira, odjavu natjecatelja prije početka ili izlazak tijekom turnira | visoki | IZ-03, IZ-04 | Vlasnik organizacije može izmijeniti postavke faze turnira. Natjecatelj se može odjaviti iz turnira prije početka ili tijekom samog održavanja turnira. Sustav evidentira promjene i osvježava statuse natjecatelja. |
| F-18 | Sustav omogućuje prikaz svih natjecatelja na turniru | srednji | IZ-02, IZ-04 | Korisnik može vidjeti listu svih natjecatelja na odabranom turniru, a lista odgovara evidentiranim natjecateljima na tom turniru. |
| F-19 | Sustav vlasniku omogućuje diskvalifikaciju natjecatelja sa turnira | srednji | IZ-04 | Vlasnik organizacije može diskvalificirati natjecatelja s turnira. Sustav zabilježava diskvalifikaciju i natjecatelj više ne može sudjelovati u turniru. |
| F-20 | Sustav vlasniku omogućuje odabir liste widgeta koji će se prikazati na listi natjecatelja, ždrijebu i na stranici meča | srednji | IZ-01, IZ-04 | Vlasnik organizacije može odabrati i spremiti listu widgeta koji će se prikazivati na listi natjecatelja, ždrijebu i na stranici dvoboja. Nakon spremanja, na sučelju će se prikazati samo odabrani widgeti. |
| F-21 | Sustav natjecatelju prikazuje njegove nadolazeće mečeve tijekom turnira | srednji | IZ-03 | Tijekom turnira, natjecatelj može vidjeti listu svojih nadolazećih dvoboja. Lista ne prikazuje završene dvoboje ni dvoboje u kojima natjecatelj ne sudjeluje. |
| F-22 | Sustav omogućuje ručni unos rezultata meča od strane vlasnika, unos od strane natjecatelja i unos putem API-a (unos od strane natjecatelja vlasnik može omogućiti na razini turnira) | niski | IZ-01, IZ-03, IZ-04 | Vlasnik organizacije može ručno unijeti rezultat dvoboja. Ako je vlasnik omogućio, natjecatelj može sam unijeti rezultat dvoboja. Ako vlasnik nije to omogućio, natjecatelj ne može unijeti rezultat. Rezultat se može unijeti i putem API-ja. Sustav će spremiti uneseni rezultat. |
| F-23 | Sustav natjecateljima pruža funkcionalnost web chata tijekom meča te ga zaključava nakon završetka, također podržava web chat za organizatore i omogućava komunikaciju sa organizatorom tijekom meča te ga obavještava kada je pozvan | visoki | IZ-01,IZ-03, IZ-04 | Natjecatelji tijekom dvoboja mogu međusobno razmjenjivati poruke u web chatu. Nakon završetka dvoboja slanje poruka u tom chatu je onemogućeno. Organizatori turnira mogu međusobno komunicirati putem zasebnog chata. Natjecatelj tijekom dvoboja može pozvati organizatora, organizator će dobiti obavijest o pozivu i moći će komunicirati s natjecateljem. |

### Ostalo

| ID | Opis | Prioritet | Izvor | Kriterij prihvaćanja |
|----|------|-----------|-------|----------------------|
| F-24 | Sustav omogućuje pretraživanje korisnika po korisničkom imenu i organizacija po imenu organizacije | niski | IZ-02 | Korisnik može pretraživati druge korisnike prema korisničkom imenu te organizacije po imenu organizacije. Sustav prikazuje rezultate koji odgovaraju pretraživanju, a ukoliko  nije pronađen niti jedan rezultat prikazuje se poruka da ne postoji niti jedan rezultat koji odgovara pretraživanju. |
| F-25 | Sustav podržava dodavanje načina autentifikacije putem pluginova te svaki od pluginova ima mogućnost kreiranja widgeta koji se prikazuju na različitim sučeljima sustava (spominju se u prethodnim FZ) | visoki | IZ-01, IZ-06 | Dodavanjem odgovarajućeg plugina sustav omogućuje novi način autentifikacije korisnika. Plugin može definirati widget koji je dostupan za odabir i prikaz na određenim sučeljima. |
| F-26 | Sustav tretira administratora kao vlasnika svih organizacija i omogućuje mu izbacivanje korisnika na razini sustava, brisanje organizacija te pregled korisnika i njihovih podataka | niski | IZ-05 | Administrator ima vlasničke ovlasti nad svim organizacijama u sustavu. Može pregledati korisnike i njihove podatke, te ih izbaciti na razini sustava, također može brisati i organizacije. Korisnik bez administratorskih ovlasti ne može izvršavati radnje rezervirane za administratora. |
| F-27 | Sustav implementira bot API koji omogućuje programski pristup turniru. Uključene mogućnosti: interakcija sa web chatovima, upis rezultata, pristup podacima o stanju turnira. | visoki | IZ-01,IZ-04, IZ-06 | Bot s odgovarajućim ovlastima putem API-ja može pristupiti web chatovima, unositi rezultate dvoboja te dohvaćati podatke o stanju turnira. Sustav izvršava dopuštene zahtjeve, dok zahtjeve bez potrebnih ovlasti ne izvršava. |

## Nefunkcijski zahtjevi

| ID | Opis | Prioritet | Izvor | Kriterij prihvaćanja |
|----|------|-----------|-------|----------------------|
| NF-01 | Sustav mora podržavati barem 500 istovremenih korisnika, pri čemu vrijeme odziva barem 95% zahtjeva ne smije biti više od 2 sekunde, a udio neuspješnih zahtjeva mora biti manji od 1%. | niski | IZ-06 | Provođenjem testa opterećenja s 500 istovremenih korisnika tijekom 15 minuta utvrđuje se zadovoljava li sustav zadane uvjete. |
| NF-02 | Sve funkcionalnosti koje Bot API podržava moraju se dokumentirati (sadržavati opis, način autentifikacije, ulazne parametre, očekivani odgovor, moguće pogreške i primjer korištenja). | niski | IZ-06 | Usporedbom dokumentacije s implementiranim API operacijama se utvrđuje jesu li se sve operacije dokumentirale i sadrže sva navedena svojstva. |
| NF-03 | Dokumentacija sustava mora sadržavati opis projekta, analizu zahtjeva, obrasce uporabe, arhitekturu sustava, model podataka, upute za postavljanje i upute za korištenje sustava. | srednji | IZ-07 | Pregledom dokumentacije se utvrđuje sadrži li sve navedene stavke i jesu li one usklađene s najnovijom verzijom sustava i zahtjevima kolegija. |
| NF-04 | Dokumentacija mora imati sve preduvjete, konfiguracijske postavke i naredbe kako bi pokrila sve korake postavljanja sustava na Linux operacijskom sustavu koristeći Podman alat | niski | IZ-06 | Osoba koja do sada nije postavljala sustav može uspješno pokrenuti sustav i pristupiti aplikaciju slijedeći sve dokumentirane korake. Ne smije postojati nedokumentirani koraci koje osoba mora izvršiti. |
| NF-05 | Implementacija mora biti modularna kako bi podržala dodavanje novih načina autentifikacije i widgeta pomoću pluginova, bez izmjene implementacije postojećih pluginova. | visoki | IZ-01, IZ-06 | Dodavanjem novog plugina s novom autentifikacijom i widgetom vidimo da se implementacija postojećih pluginova nije promijenila i da njihove funkcionalnosti ispravno rade. |
| NF-06 | Sustav mora imati limite na određenim operacijama (slanje poruka u chatu - 25 poruka u minuti po korisniku, učitavanje profilne slike - 6MB po datoteci, API zahtjevi - 110 zahtjeva u minuti po tokenu) kako zlonamjerni korisnici ne bi mogli preopteretiti sustav ili ga zapuniti podacima | niski | IZ-06 | Ispitivanjem svake navedene operacije vidimo da sustav prihvaća valjane zahtjeve unutar ograničenja. Zahtjevi koji prekoračuju ograničenja se ne izvode i sustav nesmetano nastavlja s radom.
| NF-07 | Sustav mora omogućiti naknadno dodavanje novih jezika odvajanjem tekstualnog sadržaja sučelja od programske logike aplikacije. | niski | IZ-06 | Dodavanjem tekstualnog prijevoda jedne stranice na drugi jezik omogućuje da se svi tekstualni elementi izmijene u drugi jezik bez izmjene programske logike. |

## Dionici i akteri

| ID | Uloga | Opis| Obuhvaćeni funkcijski zahtjevi |
|----|-------|-----|--------------------------------|
| A-01 | Korisnik | Bilo koji korisnik koji posjeduje račun na instanci aplikacije. | F-01, F-02, F-03, F-04, F-05, F-06, F-07, F-11, F-13, F-18, F-24, F-25 |
| A-02 | Natjecatelj | Korisnik koji se prijavio na turnir. | F-04, F-13, F-14, F-17, F-18, F-21, F-22, F-23 |
| A-03 | Vlasnik organizacije | Korisnik koji je postavljen kao jedan od vlasnika organizacije | F-05, F-06, F-07, F-08, F-09, F-10, F-11, F-12, F-13, F-15, F-16, F-17, F-18, F-19, F-20, F-22, F-23 |
| A-04 | Administrator | Korisnik koji održava instancu aplikacije i ima potpune ovlasti. | F-26 |
| A-05 | Posjetitelj | Posjetitelj stranice koji nije autentificiran. | F-01, F-07, F-11, F-18, F-24 |
| A-06 | Bot | Program koji pristupa sustavu putem API-ja. Vezan je uz organizaciju | F-22, F-27 |

Napomena: Natjecatelj i vlasnik organizacije imaju ovlasti korisnika sustava. Administrator ima i ovlasti vlasnika organizacija. 


## Matrica sljedivosti zahtjeva

| ID zahtjeva | Izvor | Akteri | Obrasci uporabe |
|-------------|-------|--------|-----------------|
| F-01 | IZ-02 | A-01, A-05 | UC-07 |
| F-02 | IZ-02 | A-01 | UC-03 |
| F-03 | IZ-01, IZ-02, IZ-06 | A-01 | Nedostaje |
| F-04 | IZ-03 | A-01, A-02 | Nedostaje |
| F-05 | IZ-04 | A-01, A-03 | Nedostaje |
| F-06 | IZ-01, IZ-04 | A-01, A-03 | UC-04, UC-05, UC-06, UC-24 |
| F-07 | IZ-01, IZ-02 | A-01, A-03, A-05 | UC-08 |
| F-08 | IZ-04,IZ-06 | A-03 | UC-11 |
| F-09 | IZ-04 | A-03 | UC-05 (nepotpuno) |
| F-10 | IZ-01, IZ-04 | A-03 | UC-09, UC-10 |
| F-11 | IZ-02, IZ-03, IZ-04 | A-01, A-03, A-05 | UC-10 (nepotpuno) |
| F-12 | IZ-04 | A-03 | Nedostaje |
| F-13 | IZ-01, IZ-04 | A-01, A-02, A-03 | UC-10, UC-12 |
| F-14 | IZ-01, IZ-03, IZ-04 | A-02 | UC-13 |
| F-15 | IZ-01, IZ-04 | A-03 | UC-10 |
| F-16 | IZ-01, IZ-04 | A-03 | UC-10 |
| F-17 | IZ-03, IZ-04 | A-02, A-03 | UC-10, UC-14, UC-15 |
| F-18 | IZ-02, IZ-04 | A-01, A-02, A-03, A-05 | UC-16 |
| F-19 | IZ-04 | A-03 | UC-16 |
| F-20 | IZ-01, IZ-04 | A-03 | Nedostaje |
| F-21 | IZ-03 | A-02 | UC-23 (predložena poveznica) |
| F-22 | IZ-01, IZ-03, IZ-04 | A-02, A-03, A-06 | UC-17, UC-21 (predložena dodatna poveznica) |
| F-23 | IZ-01, IZ-03, IZ-04 | A-02, A-03 | UC-18, UC-19, UC-22 |
| F-24 | IZ-02 | A-01, A-05 | UC-07, UC-08 |
| F-25 | IZ-01, IZ-06 | A-01 | Nedostaje |
| F-26 | IZ-05 | A-04 | UC-20 (djelomično) |
| F-27 | IZ-01, IZ-04, IZ-06 | A-06 | UC-21 |

Napomena: potrebno uskladiti s ispravljenim obrascima uporabe!


### Sljedivost nefunkcijskih zahtjeva

| ID zahtjeva | Izvor | Metoda provjere |
|-------------|-------|-----------------|
| NF-01 | IZ-06 | Testiranje opterećenja i mjerenje vremena odziva |
| NF-02 | IZ-06 | Pregled dokumentacije Bot API-ja |
| NF-03 | IZ-07 | Pregled projektne dokumentacije |
| NF-04 | IZ-06 | Ispitivanje postupka postavljanja sustava |
| NF-05 | IZ-01, IZ-06 | Dodavanje testnog plugina i provjera postojećih funkcionalnosti |
| NF-06 | IZ-06 | Ispitivanje graničnih vrijednosti operacija |
| NF-07 | IZ-06 | Dodavanje testnog prijevoda korisničkog sučelja |


## Ograničenja i pretpostavke

| ID | Ograničenje ili pretpostavka | Izvor | Posljedica ili način provjere |
|----|-------|-----|--------------------------------|
| C-01 | Prijava u sustav i povezivanje računa mora se provoditi putem OAuth2 protokola. | IZ-06, F-03 | Provjerava se uspješnost prijave u sustav i povezivanja računa s podržanim vanjskim servisima pomoću OAuth2 protokola. |
| C-02 |Sustav mora biti prilagođen za postavljanje na Linux operacijskom sustavu pomoću alata Podman | IZ-06 / NF-04 | Slijedeći dokumentirane korake, sustav se mora moći postaviti na Linux operacijskom sustavu pomoću alata Podman. |
| C-03 | Arhitektura sustava mora biti modularna radi dodavanja novih funkcionalnosti i pluginova | IZ-01, IZ-06 / NF-05 | Provjera mogućnosti dodavanja pluginova bez narušavanja implementacije postojećih pluginova i njihove funkcionalnosti. |
| AS-01 | Vanjski servisi na koje se sustav oslanja bit će stabilni i pouzdani| Prepostavka o dostupnosti vanjskih servisa | Zbog nedostupnosti vanjskih servisa, autentifikacija korisnika i povezivanje računa mogu postati privremeno nedostupni. |
| AS-02 | Opterećenje sustava neće značajno prelaziti 500 istovremenih korisnika| Pretpostavka o opterećenju sustava, NF-01 | Sustav se ispituje s 500 istovremenih korisnika. Pri većem opterećenju nije zajamčeno da će se ostvariti kriteriji sustava iz NF-01. |



NAPOMENE:
> Navedeni izvori zahtjeva i predložene mjerljive vrijednosti nefunkcijskih zahtjeva predstavljaju radni prijedlog koji treba pregledati i potvrditi.
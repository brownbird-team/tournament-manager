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
| F-15 | Sustav omogućuje podjelu natjecatelja u grupe, odabir maksimalnog broja natjecatelja po grupi, odabir broja natjecatelja koji prelaze u završnu fazu turnira po grupi | visoki | IZ-01, IZ-04 | Vlasnik organizacije može raspodijeliti natjecatelje u grupe, odrediti maksimalan broj natjecatelja u grupi te odrediti zadani broj natjecatelja iz grupe koji prelaze u završnu fazu turnira. Nijedna grupa ne smije sadržavati više natjecatelja nego je dozvoljeno maksimumom, a iz svake grupe samo zadani broj natjecatelja može prijeći u završnu fazu. |
| F-16 | Sustav podržava algoritme *swiss*, *round robin*, *single elimination* i *double elimination* | srednji | IZ-01, IZ-04 | Vlasnik organizacije može odabrati swiss, round robin, single elimination ili double elimination kao algoritam turnira. Za svaki algoritam, sustav generira raspored mečeva i određuje napredovanje natjecatelja u skladu s algoritamskim pravilima. |
| F-17 | Sustav omogućuje izmjenu postavki o fazi turnira, odjavu natjecatelja prije početka ili izlazak tijekom turnira | visoki | IZ-03, IZ-04 | Vlasnik organizacije može izmijeniti postavke faze turnira. Natjecatelj se može odjaviti iz turnira prije početka ili tijekom samog održavanja turnira. Sustav evidentira promjene i osvježava statuse natjecatelja. |
| F-18 | Sustav omogućuje prikaz svih natjecatelja na turniru | srednji | IZ-02, IZ-04 | Korisnik može vidjeti listu svih natjecatelja na odabranom turniru, a lista odgovara evidentiranim natjecateljima na tom turniru. |
| F-19 | Sustav vlasniku omogućuje diskvalifikaciju natjecatelja sa turnira | srednji | IZ-04 | Vlasnik organizacije može diskvalificirati natjecatelja s turnira. Sustav zabilježava diskvalifikaciju i natjecatelj više ne može sudjelovati u turniru. |
| F-20 | Sustav vlasniku omogućuje odabir liste widgeta koji će se prikazati na listi natjecatelja, ždrijebu i na stranici meča | srednji | IZ-01, IZ-04 | Vlasnik organizacije može odabrati i spremiti listu widgeta koji će se prikazivati na listi natjecatelja, ždrijebu i na stranici meča. Nakon spremanja, na sučelju će se prikazati samo odabrani widgeti. |
| F-21 | Sustav natjecatelju prikazuje njegove nadolazeće mečeve tijekom turnira | srednji | IZ-03 | Tijekom turnira, natjecatelj može vidjeti listu svojih nadolazećih mečeva. Lista ne prikazuje završene mečeve ni mečeve u kojima natjecatelj ne sudjeluje. |
| F-22 | Sustav omogućuje ručni unos rezultata meča od strane vlasnika, unos od strane natjecatelja i unos putem API-a (unos od strane natjecatelja vlasnik može omogućiti na razini turnira) | niski | IZ-01, IZ-03, IZ-04 | Vlasnik organizacije može ručno unijeti rezultat meča. Ako je vlasnik omogućio, natjecatelj može sam unijeti rezultat meča. Ako vlasnik nije to omogućio, natjecatelj ne može unijeti rezultat. Rezultat se može unijeti i putem API-ja. Sustav će spremiti uneseni rezultat. |
| F-23 | Sustav natjecateljima pruža funkcionalnost web chata tijekom meča te ga zaključava nakon završetka, također podržava web chat za organizatore i omogućava komunikaciju sa organizatorom tijekom meča te ga obavještava kada je pozvan | visoki | IZ-01,IZ-03, IZ-04 | Natjecatelji tijekom meča mogu međusobno razmjenjivati poruke u web chatu. Nakon završetka meča slanje poruka u tom chatu je onemogućeno. Organizatori turnira mogu međusobno komunicirati putem zasebnog chata. Natjecatelj tijekom meča može pozvati organizatora, organizator će dobiti obavijest o pozivu i moći će komunicirati s natjecateljem. |

### Ostalo

| ID | Opis | Prioritet | Izvor | Kriterij prihvaćanja |
|----|------|-----------|-------|----------------------|
| F-24 | Sustav omogućuje pretraživanje korisnika po korisničkom imenu i organizacija po imenu organizacije | niski | IZ-02 | Korisnik može pretraživati druge korisnike prema korisničkom imenu te organizacije po imenu organizacije. Sustav prikazuje rezultate koji odgovaraju pretraživanju, a ukoliko  nije pronađen niti jedan rezultat prikazuje se poruka da ne postoji niti jedan rezultat koji odgovara pretraživanju. |
| F-25 | Sustav podržava dodavanje načina autentifikacije putem pluginova te svaki od pluginova ima mogućnost kreiranja widgeta koji se prikazuju na različitim sučeljima sustava (spominju se u prethodnim FZ) | visoki | IZ-01, IZ-06 | Dodavanjem odgovarajućeg plugina sustav omogućuje novi način autentifikacije korisnika. Plugin može definirati widget koji je dostupan za odabir i prikaz na određenim sučeljima. |
| F-26 | Sustav tretira administratora kao vlasnika svih organizacija i omogućuje mu izbacivanje korisnika na razini sustava, brisanje organizacija te pregled korisnika i njihovih podataka | niski | IZ-05 | Administrator ima vlasničke ovlasti nad svim organizacijama u sustavu. Može pregledati korisnike i njihove podatke, te ih izbaciti na razini sustava, također može brisati i organizacije. Korisnik bez administratorskih ovlasti ne može izvršavati radnje rezervirane za administratora. |
| F-27 | Sustav implementira bot API koji omogućuje programski pristup turniru. Uključene mogućnosti: interakcija sa web chatovima, upis rezultata, pristup podacima o stanju turnira. | visoki | IZ-01,IZ-04, IZ-06 | Bot s odgovarajućim ovlastima putem API-ja može pristupiti web chatovima, unositi rezultate meča te dohvaćati podatke o stanju turnira. Sustav izvršava dopuštene zahtjeve, dok zahtjeve bez potrebnih ovlasti ne izvršava. |

## Nefunkcijski zahtjevi

| ID | Opis | Prioritet | Izvor | Način provjere |
|----|------|-----------|-------|----------------|
| NF-01 | Sustav mora podržavati barem 500 istovremenih korisnika, pri čemu vrijeme odziva barem 95% zahtjeva ne smije biti više od 2 sekunde, a udio neuspješnih zahtjeva mora biti manji od 1%. | niski | IZ-06 | Provođenjem testa opterećenja s 500 istovremenih korisnika tijekom 15 minuta utvrđuje se zadovoljava li sustav zadane uvjete. |
| NF-02 | Sve funkcionalnosti koje Bot API podržava moraju se dokumentirati (sadržavati opis, način autentifikacije, ulazne parametre, očekivani odgovor, moguće pogreške i primjer korištenja). | niski | IZ-06 | Usporedbom dokumentacije s implementiranim API operacijama se utvrđuje jesu li se sve operacije dokumentirale i sadrže sva navedena svojstva. |
| NF-03 | Dokumentacija sustava mora sadržavati opis projekta, analizu zahtjeva, obrasce uporabe, arhitekturu sustava, model podataka, upute za postavljanje i upute za korištenje sustava. | srednji | IZ-07 | Pregledom dokumentacije se utvrđuje sadrži li sve navedene stavke i jesu li one usklađene s najnovijom verzijom sustava i zahtjevima kolegija. |
| NF-04 | Dokumentacija mora imati sve preduvjete, konfiguracijske postavke i naredbe kako bi pokrila sve korake postavljanja sustava na Linux operacijskom sustavu koristeći Podman alat | niski | IZ-06 | Osoba koja do sada nije postavljala sustav može uspješno pokrenuti sustav i pristupiti aplikaciju slijedeći sve dokumentirane korake. Ne smije postojati nedokumentirani koraci koje osoba mora izvršiti. |
| NF-05 | Implementacija mora biti modularna kako bi podržala dodavanje novih načina autentifikacije i widgeta pomoću pluginova, bez izmjene implementacije postojećih pluginova. | visoki | IZ-01, IZ-06 | Dodavanjem novog plugina s novom autentifikacijom i widgetom vidimo da se implementacija postojećih pluginova nije promijenila i da njihove funkcionalnosti ispravno rade. |
| NF-06 | Sustav mora imati limite na određenim operacijama (slanje poruka u chatu - 25 poruka u minuti po korisniku, učitavanje profilne slike - 6MB po datoteci, API zahtjevi - 110 zahtjeva u minuti po tokenu) kako zlonamjerni korisnici ne bi mogli preopteretiti sustav ili ga zapuniti podacima | niski | IZ-06 | Ispitivanjem svake navedene operacije vidimo da sustav prihvaća valjane zahtjeve unutar ograničenja. Zahtjevi koji prekoračuju ograničenja se ne izvode i sustav nesmetano nastavlja s radom.
| NF-07 | Sustav mora omogućiti naknadno dodavanje novih jezika odvajanjem tekstualnog sadržaja sučelja od programske logike aplikacije. | niski | IZ-06 | Dodavanjem tekstualnog prijevoda jedne stranice na drugi jezik omogućuje da se svi tekstualni elementi izmijene u drugi jezik bez izmjene programske logike. |

## Dionici i akteri

| ID | Odnos prema sustavu| Opis | Obuhvaćeni funkcijski zahtjevi |
|----|--------------------|------|--------------------------------|
| A-01 | Korisnik | Bilo koji korisnik koji posjeduje račun na instanci aplikacije. | F-01: prikaz podataka, F-02: izmjena podataka, F-03: spajanje vanjskih servisa, F-04: pregled nadolazećih turnira, F-05: prikaz organizacija kojima je nadležan, F-06: stvaranje novih i izmjena postojećih organizacija kojima je vlasnik, F-07: javni prikaz podataka o organizaciji, F-11: prikaz podataka o turniru, F-13: lista obaveznih vanjskih usluga, F-18: prikaz svih natjecatelja turnira, F-24: pretraživanje korisnika i organizacija, F-25: dodavanje načina autentifikacije putem pluginova |
| A-02 | Natjecatelj | Korisnik koji se prijavio na turnir. | F-04: pregled nadolazećih turnira, F-05: prikaz organizacije kojima je nadležan, F-13: lista obaveznih vanjskih usluga, F-14: check-in korisnika, F-17: kao vlasnik mijenja postavke turnira; kao natjecatelj se može odjaviti iz turnira, F-18: prikaz svih natjecatelja turnira, F-21: prikaz nadolazećih mečeva, F-22: unos rezultata ako je vlasnik omogućio, F-23: web chat za vrijeme meča i komunikacija s organizatorom |
| A-03 | Vlasnik organizacije | Korisnik koji je postavljen kao jedan od vlasnika organizacije | F-05: prikaz organizacije kojima je nadležan, F-06: stvaranje novih i izmjena postojećih organizacija kojima je vlasnik, F-07: javni prikaz podataka o organizaciji, F-08: kreiranje API tokena, F-09: izbacivanje korisnika, F-10: kreiranje turnira i postavljanje osnovnih podataka, F-11: prikaz osnovnih podataka turnira; prikaz svih turnira organizacije, F-12: skice turnira (nisu javne), F-13: uvjet liste povezanih vanjskih usluga kod natjecatelja, F-15: kreiranje grupa natjecatelja; određivanje maksimalnog broja natjecatelja u grupi i maksimalnog broja natjecatelja iz grupe koji mogu ići u završnu fazu, F-16: 4 vrste algoritma igranja, F-17: kao vlasnik mijenja postavke turnira; kao natjecatelj se može odjaviti iz turnira, F-18: prikaz svih natjecatelja turnira, F-19: diskvalifikacija natjecatelja sa turnira, F-20: odabir liste vidljivih widgeta, F-22: ručni unos rezultata; omogućavanje unosa natjecateljima, F-23: web chat za vrijeme meča i komunikacija s organizatorom |
| A-04 | Administrator | Korisnik koji održava instancu aplikacije i ima potpune ovlasti. | F-26: izbacivanje korisnika iz sustava; brisanje organizacija; pregled korisnika i njegovih podataka |
| A-05 | Posjetitelj | Posjetitelj stranice koji nije autentificiran. | F-01: javni prikaz podataka o korisniku, F-07: javni prikaz podataka o organizaciji, F-11: prikaz osnovnih podataka o turniru; prikaz svih turnira organizacije, F-18: prikaz svih natjecatelja turnira, F-24: pretraživanje korisnika i organizacija |
| A-06 | Bot | Program koji pristupa sustavu putem API-ja. Vezan je uz organizaciju | F-22: mogućnost unosa rezultata, F-27: interakcija s web chatom; upis rezultata; pristup podacima o stanju turnira |

## Ograničenja i pretpostavke

| ID | Ograničenje ili pretpostavka | Izvor | Posljedica ili način provjere |
|----|-------|-----|--------------------------------|
| C-01 | Prijava u sustav i povezivanje računa mora se provoditi putem OAuth2 protokola. | IZ-06, F-03 | Provjerava se uspješnost prijave u sustav i povezivanja računa s podržanim vanjskim servisima pomoću OAuth2 protokola. |
| C-02 |Sustav mora biti prilagođen za postavljanje na Linux operacijskom sustavu pomoću alata Podman | IZ-06 / NF-04 | Slijedeći dokumentirane korake, sustav se mora moći postaviti na Linux operacijskom sustavu pomoću alata Podman. |
| C-03 | Arhitektura sustava mora biti modularna radi dodavanja novih funkcionalnosti i pluginova | IZ-01, IZ-06 / NF-05 | Provjera mogućnosti dodavanja pluginova bez narušavanja implementacije postojećih pluginova i njihove funkcionalnosti. |
| AS-01 | Vanjski servisi na koje se sustav oslanja bit će stabilni i pouzdani| Pretpostavka o dostupnosti vanjskih servisa | Zbog nedostupnosti vanjskih servisa, autentifikacija korisnika i povezivanje računa mogu postati privremeno nedostupni. |
| AS-02 | Opterećenje sustava neće značajno prelaziti 500 istovremenih korisnika| Pretpostavka o opterećenju sustava, NF-01 | Sustav se ispituje s 500 istovremenih korisnika. Pri većem opterećenju nije zajamčeno da će se ostvariti kriteriji sustava iz NF-01. |

## Značajne promjene zahtjeva

| Datum | ID zahtjeva | Promjena i razlog | Dogovoreno s / dokaz |
|-------|-------------|-------------------|----------------------|

## Sljedivost zahtjeva

| ID zahtjeva | Obrazac uporabe / modul | Arhitekturna realizacija | Ispitivanje / provjera |
|-------------|-------------------------|--------------------------|------------------------|
| F-01 | UC-07: Pretraga korisnika | Web klijent; Korisnički API; Upravitelj korisnicima | Pregled javnih profila bez potrebe za prijavom. |
| F-02 | UC-03: Izmjena podataka o korisniku | Web klijent; Korisnički API; Upravitelj korisnicima | Promjena podataka i njihovo ažuriranje. |
| F-03 | Povezivanje vanjskih servisa | Web klijent; Korisnički API; Upravitelj korisnicima | Povezivanje s vanjskim servisom i njegovo uklanjanje. |
| F-04 | Pregled nadolazećih turnira | Web klijent; Korisnički API; Upravitelj turnira | Provjera prikaza vlastitih nadolazećih turnira. |
| F-05 | Pregled vlastitih organizacija | Web klijent; Korisnički API; Upravitelj organizacijama | Provjera prikaza organizacija s obzirom na ovlasti korisnika. |
| F-06 | UC-04: Stvaranje nove organizacije, UC-05: Izmjena postavki organizacije, UC-06: Brisanje organizacije, UC-24: Izmjena vlasnika organizacije | Web klijent; Korisnički API; Upravitelj organizacijama | Stvaranje, izmjena i brisanje organizacije te provjera ovlasti. |
| F-07 | UC-08: Pretraga organizacija | Web klijent; Korisnički API; Upravitelj organizacijama | Pregled javnih podataka organizacije bez potrebe za prijavom. |
| F-08 | UC-11: Resetiranje API tokena organizacije | Web klijent; Korisnički API; Upravitelj organizacijama; Bot API | Kreiranje API tokena i izvršavanje operacija koje su dopuštene. |
| F-09 | UC-05: Izmjena postavki organizacije | Korisnički API; Upravitelj organizacijama | Izbacivanje korisnika. |
| F-10 | UC-09: Stvaranje novog turnira, UC-10: Izmjena postavki turnira | Web klijent; Korisnički API; Upravitelj turnira | Kreiranje turnira i provjera podataka turnira. |
| F-11 | UC-10: Izmjena postavki turnira | Web klijent; Korisnički API; Upravitelj turnira | Provjera prikaza i redoslijeda turnira. |
| F-12 | Stvaranje skice turnira | Web klijent; Korisnički API; Upravitelj turnira | Stvaranje skice i provjera je li javno vidljiva. |
| F-13 | UC-10: Izmjena postavki turnira, UC-12: Prijava na turnir | Korisnički API; Upravitelj turnira; Upravitelj korisnicima | Prijava na turnir sa svim obaveznim servisima i prijava bez svih obaveznih servisa. |
| F-14 | UC-13: Check in na turnir | Web klijent; Korisnički API; Upravitelj turnira | Potvrđivanje sudjelovanja i provjera evidentiranog statusa korisnika. |
| F-15 | UC-10: Izmjena postavki turnira | Upravitelj turnira; PostgreSQL | Provjera broja članova u grupama i broj natjecatelja koji prolaze u završnu fazu. |
| F-16 | UC-10: Izmjena postavki turnira | Upravitelj turnira | Provjera generiranog rasporeda turnira i napredovanja natjecatelja za sva 4 algoritma. |
| F-17 | UC-10: Izmjena postavki turnira, UC-14: Odjava s turnira prije početka, UC-15: Predaja tijekom turnira | Web klijent; Korisnički API; Upravitelj turnira | Izmjena postavki faze turnira, odjava iz turnira i izlazak iz turnira. |
| F-18 | UC-16: Diskvalifikacija natjecatelja s turnira | Web klijent; Korisnički API; Upravitelj turnira | Usporedba evidencije natjecatelja s prikazanim natjecateljima. |
| F-19 | UC-16: Diskvalifikacija natjecatelja s turnira | Korisnički API; Upravitelj turnira | Diskvalifikacija natjecatelja i provjera zabrane sudjelovanja. |
| F-20 | Odabir widgeta | Web klijent; Korisnički API; Upravitelj turnira | Biranje  i spremanje widgeta koji će se prikazati. |
| F-21 | UC-23: Sudjelovanje u meču tijekom turnira | Web klijent; Korisnički API; Upravitelj turnira | Provjera prikazanih nadolazećih mečeva korisnika. |
| F-22 | UC-17: Prijava rezultata meča, UC-21: Izvršavanje akcija putem API-ja | Web klijent; Korisnički API; Bot API; Upravitelj turnira | Provjera ovlasti te pisanje rezultata koristeći sva tri načina. |
| F-23 | UC-18: Komunikacija tijekom meča (chat), UC-19: Prijava problema tijekom meča, UC-22: Odgovor na prijavu problema tijekom meča | Web klijent; Web chat upravitelj; WebSocket | Slanje poruka, zaključavanje chata i pozivanje organizatora u chat. |
| F-24 | UC-07: Pretraga korisnika, UC-08: Pretraga organizacija | Web klijent; Korisnički API; Upravitelj korisnicima; Upravitelj organizacijama | Pretraživanje postojećih i nepostojećih korisnika i organizacija. |
| F-25 | Dodavanje pluginova | Upravitelj korisnicima; Web klijent | Dodavanje načina autentifikacije i prikaz odgovarajućih widgeta. |
| F-26 | UC-20: Onemogućavanje pristupa stranici natjecatelju | Web klijent; Korisnički API; Upravitelj korisnicima; Upravitelj organizacijama | Provjera administratorskih funkcionalnosti i ovlasti. |
| F-27 | UC-21: Izvršavanje akcija putem API-ja | Bot API; Upravitelj turnira; Web chat upravitelj | Provjera svih API operacija i provjera ovlasti. |
| | | | |
| NF-01 | Performanse sustava | Cjelokupni sustav | Test opterećenja (500 korisnika tijekom 15 minuta). |
| NF-02 | Dokumentacija Bot API-ja | Bot API | Usporedba dokumentacije i implementiranih API operacija. |
| NF-03 | Projektna dokumentacija | Projektna dokumentacija | Pregled aktualnosti dokumentacije sa sadržajem sustava. |
| NF-04 | Postavljanje sustava | Postavljanje sustava pomoću Podmana | Postavljanje i pokretanje sustava koristeći dokumentirane korake. |
| NF-05 | Proširivost sustava | Modularna arhitektura; Upravitelj korisnicima | Dodavanje testnog plugina i provjera svih pluginova. |
| NF-06 | Ograničenja operacija | Korisnički API; Bot API; Web chat upravitelj | Ispitivanje graničnih vrijednosti i zahtjeva koji prekoračuju zadane vrijednosti. |
| NF-07 | Višejezičnost | Web klijent; SvelteKit | Dodavanje prijevoda  |


## Pregled zahtjeva

| Kontrolna točka | Povratna informacija ili nalaz | Odluka o zahtjevu ili opsegu |
|-----------------|--------------------------------|------------------------------|
| Iteracija 1 | Nedostaju izvori, kriteriji prihvaćanja, mjerljivost nefunkcijskih zahtjeva i sljedivost. | Nadopuna analize zahtjeva. |
| Demo 2 | Na čekanju | Na čekanju |
| Završni pregled | Na čekanju | Na čekanju |
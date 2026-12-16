# Izjava o uporabi umjetne inteligencije

## 1. Uvod

Tijekom razvoja aplikacije Tournament Manager korišteni su alati umjetne inteligencije kao pomoć pri razvoju sustava i pronalaženju tehničkih informacija. Opseg i način korištenja spomenutih alata razlikovali su se među članovima, a neki članovi tima nisu koristili alate umjetne inteligencije pri radu na sustavu. 
U nastavku ovog dokumenta navedeni su korišteni alati i modeli, svrha njihovog korištenja, primjeri promptova i generirani sadržaj, način provjere ispravnosti generiranog sadržaja te uočene pogreške i način njihovog rješavanja.
Generirani sadržaj najviše je služio za savjetovanje, razumijevanje koncepata i poboljšanje koda.
Svi navedeni primjeri promptova i odgovora su reprezentativni, a ne potpuni prijepisi razgovora s alatima umjetne inteligencije.


## 2. Korišteni alati

| AI alat | Model | Koristio/la | Glavna svrha |
|---------|-------|-------------|--------------|
| ChatGPT | GPT-6 | Roko | Pregled koda, pretraga informacija |
| Google Gemini | Gemini 4 Hydrogen | Borna | Pomoć s kodiranjem, popravljanje koda |
| Unsloth Studio / OpenCode | Qwen 4 35B, Qwen 3.8 27B, Gemma 4 26B | Oliver | Primjeri koda, pomoć s dokumentacijom |
| ChatGPT | GPT-6 | Dora | Pomoć s dokumentacijom |


## 3. Opseg doprinosa umjetne inteligencije

| Stranica, datoteka ili artefakt | Vrsta pomoći | Što je alat proizveo | Što je tim zadao i promijenio | Lokacija |
|---------------------------------|--------------|----------------------|-------------------------------|----------|
| Programski kod | Pregled koda | Prijedlozi poboljšanja programskog koda. | Alatu je zadan postojeći kod. Prijedlozi su procijenjeni, a programski kod samostalno je napisan. | Programski kod aplikacije; konkretne datoteke potrebno utvrditi. |
| Arhitektura i oblikovanje | Savjetovanje | Prijedlozi oblikovanja sustava i mišljenja o tehničkim odlukama. | Alatu su predstavljene ideje vezane uz oblikovanje sustava. Dobiveni prijedlozi procijenjeni su prema potrebama projekta. | Arhitektura i oblikovanje. |
| Programski kod | Savjetovanje o programskim praksama. | Preporuke najboljih programskih praksi. | Zadani su upiti o programskim praksama, a preporuke su procijenjene na temelju postojećeg znanja i dokumentacije. | Programski kod aplikacije; konkretne datoteke potrebno utvrditi. |
| Razvoj sustava | Pronalaženje tehničkih informacija | Tehnička objašnjenja i odgovori na upite. | Zadani su upiti vezani uz razvoj sustava. Dobivene informacije provjeravane su vlastitim znanjem i odgovarajućom dokumentacijom. | Razvoj aplikacije. |
| Manipulacija slikama | Odabir biblioteke | Prijedloge npm biblioteka za manipulaciju slikama u Node.js okruženju. | Zadan je upit o prikladnoj biblioteci za manipulaciju slikama. Prijedlozi su procijenjeni na temelju postojećeg znanja. | Točne datoteke potrebno potvrditi. |
| Stranica organizacije | Pomoć pri ispravljanju CSS-a | Prijedlozi izmjene CSS koda. | Zadan je upit za ispravljanje CSS-a na stranici organizacije. Generirani kod nije izravno preuzet u projekt. | Stranica organizacije. |
| Arhitektura i oblikovanje | Tehničko objašnjenje | Opis načina rada SvelteKit razvojnog okvira i primjeri programskog koda. | Zadan je upit o načinu rada SvelteKita. Dobiveni sadržaj procijenjen je prema postojećem razumijevanju tehnologije. | Arhitektura i oblikovanje; točnu lokaciju treba utvrditi. |
| Uvodni dio projektne dokumentacije | Sažimanje | Sažetak aplikacije na temelju sadržaja dokumentacije. | Alatu je zadan postojeći sadržaj projektne dokumentacije. Generirani sažetak nije izravno preuzet u projekt. | Uvodni dio projektne dokumentacije. |
| Analiza zahtjeva | Analiza funkcijskih zahtjeva | Prijedloge spajanja povezanih funkcijskih zahtjeva. | Alatu su zadani postojeći funkcijski zahtjevi. Dobiveni prijedlozi procijenjeni su prema potrebama projekta. | `docs/02_analiza_zahtjeva.md` |
| Projektna dokumentacija | Pravopisna provjera | Popis pravopisnih i gramatičkih pogrešaka te prijedloge ispravaka. | Alatu je zadan postojeći sadržaj dokumentacije. Uočene pogreške ručno su ispravljene. | Analiza zahtjeva. |
| Projektna dokumentacija | Provjera strukture | Popis razlika između strukture projektne dokumentacije i predloška kolegija. | Alatu su zadani postojeća dokumentacija i predložak kolegija. Struktura dokumentacije naknadno je usklađena s predloškom i povratnim informacijama voditelja tima. | `docs/02_analiza_zahtjeva.md` |


## 4. Primjeri promptova i generirani sadržaj

| Primjer prompta | Generirani sadržaj |
|-----------------|--------------------|
| Koja je dobra biblioteka za manipulaciju slikama u Node.js okruženju? |  Prijedlozi biblioteka za manipulaciju slikama. |
| Pomozi mi ispraviti CSS kod. | Prijedlozi izmjena CSS koda na stranici organizacije. |
| Which of these can be merged? (uz priložene funkcijske zahtjeve) | Prijedlozi spajanja povezanih funkcijskih zahtjeva. |
| Make a summary of the following text. (uz priloženu dokumentaciju) | Sažetak aplikacije na temelju sadržaja projektne dokumentacije. |
| Kako funkcionira SvelteKit? | Detaljno objašnjenje načina rada SvelteKit razvojnog okvira i primjeri koda. |
| Pregledaj analizu zahtjeva i usporedi je s obrascima uporabe. | Popis uočenih nedosljednosti između projektnih dokumenata i prijedlozi ispravaka. |
| Provjeri je li analiza zahtjeva točno strukturirana | Popis uočenih razlika između dokumentacije i predloška kolegija. |

Dodatni upiti odnosili su se na pregled programskog koda, najbolje programske prakse, oblikovanje sustava i pronalaženje tehničkih informacija, za koje potpuni zapisi promptova nisu izdvojeni.

## 5. Provjera generiranog sadržaja

Generirani sadržaj nije automatski uzet kao ispravan. Ovisno o sadržaju i njegovoj namjeni, korišteni su navedeni načini provjere.

| Provjera | Kako je provedena | Dokaz |
|----------|-------------------|-------|
| Činjenična točnost | Usporedba dobivenih tehničkih informacija s odgovarajućom dokumentacijom i postojećim znanjem članova tima. | Tehnička dokumentacija korištenih tehnologija. Treba dodati poveznice. |
| Primjenjivost tehničkih prijedloga | Procjena dobivenih prijedloga na temelju potreba projekta, prethodnog znanja i iskustva članova tima. | Procjena članova tima. |
| Usklađenost s opsegom projekta | Usporedba generiranog sadržaja s definiranim funkcionalnostima i opsegom projekta. | Dokumentacija opsega projekta i analiza zahtjeva. |
| Dosljednost s drugim stranicama | Usporedba funkcijskih zahtjeva, oznaka i naziva obrazaca uporabe te arhitekturnih komponenata. | Analiza zahtjeva, Obrasci uporabe, Arhitektura i oblikovanje. |
| Nema tvrdnji o neostvarenim funkcionalnostima | Razlikovanje planiranih provjera od provedenih ispitivanja. Potpunu usklađenost s implementacijom još je potrebno provjeriti. | Sljedivost zahtjeva i dokumentacija ispitivanja. |
| Izvori dijagrama | U dosad prikupljenim izjavama nije navedeno generiranje dijagrama pomoću umjetne inteligencije. | - |
| Povjerljivi sadržaj | Povjerljivi podaci ne unose se u upite alata umejtne inteligencije. | Postupak zaštite povjerljivih podataka. |

Kod korištenja umjetne inteligencije za savjetovanje, nisu provedena zasebna ispitivanja odgovora. Njihova ispravnost je procijenjena na temelju primjenjivosti, prethodnog znanja i usklađenosti s projektom.



## 6. Pogreške pronađene u izlazu umjetne inteligencije

| Problem | Kako je pronađen | Rješenje |
|---------|------------------|----------|
| Netočni ili neprimjenjivi tehnički prijedlozi. | Procjena prijedloga na temelju postojećeg znanja i potreba projekta. | Odbacivanje prijedloga koji nisu odgovarali projektu. |
| Udaljavanje AI modela od početne ideje i konteksta razgovora. | Usporedba dobivenih odgovora s početnom idejom i očekivanim rezultatom. | Zadavanje dodatnih upita, preciziranje uputa ili započinjanje novog razgovora. |
| Generiranje sadržaja koji nije potpuno odgovarao očekivanjima. | Usporedba generiranog sadržaja s potrebama projekta. | Samostalno preoblikovanje sadržaja i prilagodba potrebama projekta. |
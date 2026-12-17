# Izjava o uporabi umjetne inteligencije

## 1. Uvod

Tijekom razvoja aplikacije Tournament Manager korišteni su alati umjetne inteligencije kao pomoć pri razvoju sustava i pronalaženju tehničkih informacija. Opseg i način korištenja spomenutih alata razlikovali su se među članovima, a neki članovi tima nisu koristili alate umjetne inteligencije pri radu na sustavu. 
U nastavku ovog dokumenta navedeni su korišteni alati i modeli, svrha njihovog korištenja, primjeri promptova i generirani sadržaj, način provjere ispravnosti generiranog sadržaja te uočene pogreške i način njihovog rješavanja.
Generirani sadržaj najviše je služio za savjetovanje, razumijevanje koncepata i poboljšanje koda.
Svi navedeni primjeri promptova i odgovora su reprezentativni, a ne potpuni prijepisi razgovora s alatima umjetne inteligencije.


## 2. Korišteni alati

| AI alat | Model | Koristio/la | Glavna svrha |
|---------|-------|-------------|--------------|
| ChatGPT | GPT-6 | Roko | Ispravljanje koda, pretraga informacija |
| Google Gemini | Gemini 4 Hydrogen | Borna | Pomoć s kodiranjem, popravljanje koda |
| Unsloth Studio / OpenCode | Qwen 4 35B, Qwen 3.8 27B, Gemma 4 26B | Oliver | Primjeri koda, pomoć s dokumentacijom |
| ChatGPT | GPT-6 | Dora | Pomoć s dokumentacijom, ispravljanje koda |
| ChatGPT | GPT-a | Lucija | Ispravljanje koda |
| Claude Code | Sonnet 5.5 i Opus 5.5 | Patrik | Ispravljanje koda, pomoć s dokumentacijom |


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
| Korisnička stranica | Pomoć pri razvoju korisničkog sučelja | Prijedlozi vezani uz izradu korisničke stranice. | Alatu su zadani upiti vezani uz izradu korisničke stranice. | Userpage |
| Korisnička stranica | Provjera pogrešaka | Pomoć pri pronalaženju pogrešaka u programskom kodu. | Alatu su zadani upiti vezani uz provjeru pogrešaka. | Userpage |
| Korisnička stranica | Oblikovanje korisničkog sučelja | Prijedlozi različitih mogućnosti oblikovanja grida. | Od alata su zatražene različite mogućnosti izvedbe grida. | Userpage |
| Projektna dokumentacija (poglavlja 4 – 7) | Izrada nacrta, nadopuna i ispravljanje dokumentacije | Markdown sadržaj i tablice. | Alatu su zadani zahtjevi, ER model i postojeći programski kod. Generirani sadržaj ručno je pregledan, prepravljen ili obrisan. Informacije koje nije bilo moguće zaključiti iz postojećih izvora označene su oznakom TODO. | Poglavlja 4 - 7 projektne dokumentacije |
| Dijagram razreda | Generiranje izvora dijagrama | PlantUML kod dijagrama razreda. | Provjereno je koji elementi dijagrama proizlaze iz postojećeg programskog koda, a koji predstavljaju pretpostavke. Uočena je neodgovarajuća uporaba kompozicije umjesto agregacije. | PlantUML dijagram razreda |
| Sekvencijski dijagram | Generiranje izvora dijagrama | PlantUML kod sekvencijskog dijagrama. | Sadržaj je izrađivan na temelju zahtjeva, ER modela i postojećeg programskog koda. | PlantUML sekvencijski dijagram |
| Dijagram stanja | Generiranje izvora dijagrama | PlantUML kod dijagrama stanja. | Predložena stanja meča koja nisu definirana u postojećem modelu označena su za naknadni pregled. | PlantUML dijagram stanja |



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
| Pomozi mi pri izradi korisničke stranice. | Prijedlozi vezani uz izradu korisničkog sučelja. |
| Pomozi mi pronaći pogreške u kodu. | Pomoć pri pronalaženju pogrešaka u programskom kodu. |
| Koje su mogućnosti oblikovanja grida? | Prijedlozi različitih načina organizacije i oblikovanja grida. |


Dodatni upiti odnosili su se na pregled programskog koda, najbolje programske prakse, oblikovanje sustava i pronalaženje tehničkih informacija, za koje potpuni zapisi promptova nisu izdvojeni.

Pri izradi i nadopuni projektne dokumentacije te generiranju PlantUML dijagrama komunikacija s AI alatom odvijala se kroz duži razgovor koji je uključivao postojeće zahtjeve, ER model i programski kod. Zbog opsežnosti razgovora pojedinačni promptovi nisu izdvojeni. Generirani sadržaj uključivao je Markdown tekst, tablice i PlantUML kod, ali ne i programski kod aplikacije.


## 5. Provjera generiranog sadržaja

Generirani sadržaj nije automatski uzet kao ispravan. Ovisno o sadržaju i njegovoj namjeni, korišteni su navedeni načini provjere.

| Provjera | Kako je provedena | Dokaz |
|----------|-------------------|-------|
| Činjenična točnost | Usporedba dobivenih tehničkih informacija s odgovarajućom dokumentacijom i postojećim znanjem članova tima. | Tehnička dokumentacija korištenih tehnologija. Treba dodati poveznice. |
| Primjenjivost tehničkih prijedloga | Procjena dobivenih prijedloga na temelju potreba projekta, prethodnog znanja i iskustva članova tima. | Procjena članova tima. |
| Usklađenost s opsegom projekta | Usporedba generiranog sadržaja s definiranim funkcionalnostima i opsegom projekta. | Dokumentacija opsega projekta i analiza zahtjeva |
| Dosljednost s drugim stranicama | Usporedba funkcijskih zahtjeva, oznaka i naziva obrazaca uporabe te arhitekturnih komponenata. | Analiza zahtjeva, Obrasci uporabe, Arhitektura i oblikovanje |
| Nema tvrdnji o neostvarenim funkcionalnostima | Razlikovanje planiranih provjera od provedenih ispitivanja. Potpunu usklađenost s implementacijom još je potrebno provjeriti. | Sljedivost zahtjeva i dokumentacija ispitivanja |
| Izvori dijagrama | U dosad prikupljenim izjavama nije navedeno generiranje dijagrama pomoću umjetne inteligencije. | - |
| Povjerljivi sadržaj | Povjerljivi podaci ne unose se u upite alata umejtne inteligencije. | Postupak zaštite povjerljivih podataka. |
| Izvori dijagrama | Usporedba elemenata dijagrama razreda s postojećim programskim kodom te razlikovanje stvarnih elemenata sustava od pretpostavki AI alata. | PlantUML dijagram razreda i postojeći programski kod |
| Ispravnost projektne dokumentacije | Ručni pregled generiranog Markdown sadržaja i tablica te usporedba sa zahtjevima, ER modelom i postojećim programskim kodom. Neispravan ili nepotreban sadržaj prepravljen je ili obrisan. | Poglavlja 4–7 projektne dokumentacije, ER model i programski kod |
| Nepotvrđene informacije | Informacije koje nije bilo moguće zaključiti iz postojećih izvora označene su oznakom TODO. Predložena stanja meča označena su za naknadni pregled. | TODO oznake u dokumentaciji i dijagram stanja |

Kod korištenja umjetne inteligencije za savjetovanje, nisu provedena zasebna ispitivanja odgovora. Njihova ispravnost je procijenjena na temelju primjenjivosti, prethodnog znanja i usklađenosti s projektom.



## 6. Pogreške pronađene u izlazu umjetne inteligencije

| Problem | Kako je pronađen | Rješenje |
|---------|------------------|----------|
| Netočni ili neprimjenjivi tehnički prijedlozi. | Procjena prijedloga na temelju postojećeg znanja i potreba projekta. | Odbacivanje prijedloga koji nisu odgovarali projektu. |
| Udaljavanje AI modela od početne ideje i konteksta razgovora. | Usporedba dobivenih odgovora s početnom idejom i očekivanim rezultatom. | Zadavanje dodatnih upita, preciziranje uputa ili započinjanje novog razgovora. |
| Generiranje sadržaja koji nije potpuno odgovarao očekivanjima. | Usporedba generiranog sadržaja s potrebama projekta. | Samostalno preoblikovanje sadržaja i prilagodba potrebama projekta. |
| Neodgovarajuće ili nepotrebne formulacije u projektnoj dokumentaciji. | Ručni pregled generiranog teksta. | Ručno preoblikovanje ili uklanjanje nepotrebnog sadržaja. |
| Neodgovarajuća uporaba kompozicije umjesto agregacije u dijagramu razreda. | Ručni pregled odnosa među razredima i usporedba s postojećim sustavom. | Utvrđeno je da je agregacija prikladniji odnos; potrebno potvrditi je li ispravak proveden. |
| Generiranje stanja meča koja nisu definirana u postojećem modelu. | Usporedba predloženih stanja s postojećim modelom sustava. | Označavanje predloženih stanja za naknadni pregled. |
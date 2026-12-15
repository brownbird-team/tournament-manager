# Izjava o uporabi umjetne inteligencije

## 1. Uvod

Tijekom razvoja aplikacije Tournament Manager, korišteni su alati umjetne inteligencije kao pomoć pri razvoju sustava i pronalaženju tehničkih informacija. Opseg i način korištenja spomenutih alata razlikovali su se među članovima, a neki članovi tima nisu koristili alate umjetne inteligencije pri radu na sustavu. 
U nastavku ovog dokumenta navedeni su korišteni alati i modeli, svrha njihovog korištenja, primjeri promptova i generirani sadržaj, način provjere ispravnosti generiranog sadržaja te uočene pogreške i način njihovog rješavanja.
Generirani sadržaj najviše je služio za savjetovanje, razumijevanje koncepata i poboljšanje koda.
Svi navedeni primjeri promptova i odgovora su reprezentativni, a ne potpuni prijepisi razgovora s alatima umjetne inteligencije.


## 2. Korišteni AI alati i modeli

| AI alat | Model |
|---------|-------|
| ChatGPT | GPT-6.2 |
| Google Gemini | Gemini 4 Hydrogen |
| Unsloth Studio / OpenCode | Qwen 4 35B, Qwen 3.8 27B, Gemma 4 26B |


## 3. Svrha korištenja umjetne inteligencije

Alati umjetne inteligencije korišteni su za:
- pregled programskog koda i prijedlozi poboljšanja
- savjetovanje pri oblikovanju i dizajnu sustava
- upite o najboljim programskim praksama
- pronalaženje tehničkih informacija
- odabir biblioteke za manipulaciju slikama u Node.js okruženju
- pomoć pri ispravljanju CSS-a na stranici organizacije
- objašnjenje načina rada SvelteKit razvojnog okvira
- generiranje sažetka aplikacije za uvodni dio dokumentacije
- analizu funkcijskih zahtjeva i prijedloge njihova spajanja
- ispravljanje tipfelera u dokumentaciji
- provjera podudarnosti strukture projektne dokumentacije s predloškom kolegija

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

## 5. Provjera ispravnosti generiranog sadržaja

Generirani sadržaj nije automatski uzet kao ispravan. Ovisno o sadržaju i njegovoj namjeni, korišteni su sljedeći načini provjere:
- usporedba dobivenih tehničkih informacija s odgovarajućom dokumentacijom
- procjena tehničkih prijedloga na temelju postojećeg znanja i iskustva članova tima
- usporedba generiranog sadržaja s dogovorenim funkcionalnostima i opsegom projekta
- testiranje / pokretanje koda
- pregled i dorada koda na temelju povrtanih informacija voditelja tima
- usporedba analize zahtjeva s obrascima uporabe predloškom kolegija

Kod korištenja umjetne inteligencije za savjetovanje, nisu provedena zasebna ispitivanja odgovora. Njihova ispravnost je procijenjena na temelju primjenjivosti, prethodnog znanja i usklađenosti s projektom.


## 6. Uočene pogreške i način njihova rješavanja

| Uočena pogreška | Način rješavanja |
|-----------------|------------------|
| Netočni ili neprimjenjivi tehnički prijedlozi. | Odbacivanje prijedloga koji nisu odgovarali potrebama projekta. |
| Udaljavanje AI modela od početne ideje i konteksta razgovora. | Zadavanje dodatnih upita, preciziranje uputa ili započinjanje novog razgovora. |
| Generiranje sadržaja koji nije u potpunosti odgovarao očekivanjima. | Samostalno preoblikovanje sadržaja i prilagodba potrebama projekta. |
| Odstupanje predložene strukture analize zahtjeva od predloška kolegija. | Usporedba s profesorovim predloškom i naknadno usklađivanje dokumentacije. |
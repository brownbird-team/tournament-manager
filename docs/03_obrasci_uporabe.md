# Obrasci uporabe

## Dijagram obrazaca uporabe

![](assets/puml/uc.png)

## Specifikacije obrazaca uporabe

### UC-01: Prijava u sustav

| Polje | Opis |
|-------|------|
| Primarni akter | Posjetitelj (A-05) |
| Povezani zahtjevi | Nema |
| Preduvjeti | Nalazi se na stranici za prijavu |
| Glavni tijek | 1. Posjetitelj odabire autentifikacijskog poslužitelja (npr. tetr.io, Steam) <br> 2. Posjetitelj je preusmjeren na stranice vanjskog poslužitelja (oauth2 protokol) <br> 3. Posjetitelj izvršava potrebne korake autentifikacije <br> 4. Posjetitelj je preusmjeren natrag na stranice aplikacije <br> 5. Korisnik je preusmjeren na svoj dashboard |
| Alternativni ili neuspješni tijekovi, ako postoje | **3a - Autentifikacijski poslužitelj nije dostupan:** korisnik dobiva poruku da pokuša kasnije <br> **5a - Račun na IDM-u nije povezan ni na jedan korisnički račun:** korisniku se dodjeljuje nasumično korisničko ime i preusmjeren je na svoj novi dashboard  |
| Rezultat | Korisnik je autentificiran i podaci o korisniku i sjednici su spremljeni u sustav |

### UC-03: Izmjena podataka o korisniku

| Polje | Opis |
|-------|------|
| Primarni akter | Korisnik (A-01) |
| Povezani zahtjevi | F-02 |
| Preduvjeti | Korisnik je prijavljen |
| Glavni tijek | 1. Korisnik otvara postavke profila <br> 2. Unosi promjene (nickname, opis, banner) <br> 3. Aplikacija provjerava i sprema promjene |
| Alternativni ili neuspješni tijekovi, ako postoje | **3a - Nevaljani unos (npr. prazan nickname):** Aplikacija korisniku prikazuje grešku s detaljima o neispravnom unosu |
| Rezultat | Podatci o korisniku su izmjenjeni |

### UC-04: Stvaranje nove organizacije

| Polje | Opis |
|-------|------|
| Primarni akter | Korisnik (A-01) |
| Povezani zahtjevi | F-06 |
| Preduvjeti | Korisnik je prijavljen |
| Glavni tijek | 1. Korisnik pokreće stvaranje organizacije, unosi osnovne podatke <br> 2. Aplikacija provjerava valjanost podataka <br> 3. Aplikacija stvara organizaciju, postavlja korisnika kao vlasnika, generira stranice organizacije |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Nevaljani unos (npr. već zauzeto ime):** Aplikacija ispisuje problem i ne stvara organizaciju |
| Rezultat | Organizacija postoji i javno je dostupna, vlasnik može stvarati turnire |

### UC-05: Izmjena postavki organizacije

| Polje | Opis |
|-------|------|
| Primarni akter | Vlasnik organizacije (A-03) |
| Povezani zahtjevi | F-06, F-09 |
| Preduvjeti | Vlasnik organizacije je prijavljen i zadužen za organizaciju koju želi izmijeniti |
| Glavni tijek | 1. Vlasnik otvara stranicu za izmjenu postavki organizacije <br> 2. Mijenja postavke o organizaciji i/ili dodaje nove vlasnike organizacije <br> 3. Aplikacija sprema promjene |
| Alternativni ili neuspješni tijekovi, ako postoje | **3a - Nevaljani unos:** Aplikacija ispisuje problem i zadržava prethodne postavke organizacije |
| Rezultat | Promijenjeni su podatci organizacije te skup vlasnika |

### UC-06: Brisanje organizacije

| Polje | Opis |
|-------|------|
| Primarni akter | Vlasnik organizacije (A-03) |
| Povezani zahtjevi | F-06 |
| Preduvjeti | Vlasnik organizacije je prijavljen i zadužen za organizaciju koju želi izbrisati |
| Glavni tijek | 1. Vlasnik otvara stranicu za izmjenu postavki organizacije <br> 2. Odabire opciju za brisanje organizacije <br> 3. Potvrđuje da želi izbrisati organizaciju, brisanje je trajno |
| Alternativni ili neuspješni tijekovi, ako postoje | **3a - Brisanje nije potvrđeno:** Organizacija ostaje nepromijenjena |
| Rezultat | Organizacija je izbrisana, javne stranice nisu dostupne |


### UC-07: Pretraga korisnika

| Polje | Opis |
|-------|------|
| Primarni akter | Posjetitelj (A-05) |
| Povezani zahtjevi | F-01, F-24 |
| Preduvjeti | Nema |
| Glavni tijek | 1. Posjetitelj unosi pojam za pretragu korisnika <br> 2. Aplikacija vraća popis korisnika koji se podudaraju s unosom <br> 3. Posjetitelj prelazi na profilnu stranicu korisnika |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Nema podudaranja:** Aplikacija ispisuje da ne postoji korisnik koji se podudara s unosom |
| Rezultat | Nema promjene stanja |

### UC-08: Pretraga organizacija

| Polje | Opis |
|-------|------|
| Primarni akter | Posjetitelj (A-05) |
| Povezani zahtjevi | F-24, F-07 |
| Preduvjeti | Nema |
| Glavni tijek | 1. Posjetitelj unosi pojam za pretragu organizacija <br> 2. Aplikacija vraća popis organizacija koje se podudaraju s unosom <br> 3. Posjetitelj prelazi na stranicu organizacije |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Nema podudaranja:** Aplikacija ispisuje da ne postoji organizacija koja se podudara s unosom |
| Rezultat | Nema promjene stanja |

### UC-09: Stvaranje novog turnira

| Polje | Opis |
|-------|------|
| Primarni akter | Vlasnik organizacije (A-03) |
| Povezani zahtjevi | F-10 |
| Preduvjeti | Vlasnik organizacije je prijavljen |
| Glavni tijek | 1. Vlasnik otvara stranicu za stvaranje novih turnira i unosi osnovne podatke turnira <br> 2. Aplikacija provjerava valjanost podataka <br> 3. Aplikacija stvara novi turnir, generira stranice turnira |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Nevaljani unos:** Aplikacija ispisuje pogrešku i ne stvara novi turnir |
| Rezultat | Stvoren je novi turnir unutar organizacije |

### UC-10: Izmjena postavki turnira

| Polje | Opis |
|-------|------|
| Primarni akter | Vlasnik organizacije (A-03) |
| Povezani zahtjevi | F-10, F-11, F-13, F-15, F-16, F-17 |
| Preduvjeti | Vlasnik organizacije je prijavljen |
| Glavni tijek | 1. Vlasnik otvara stranicu za izmjenu postavki turnira <br> 2. Mijenja podatke o turniru kao što su ime, banner, opis, pravila, datum, podjelu u grupe, algoritam za faze... <br> 3. Stranica provjerava valjanost unesenih podataka i sprema promjene |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Nevaljani unos:** Aplikacija ispisuje pogrešku i ne sprema nove postavke |
| Rezultat | Promijenjene su postavke turnira |

### UC-11: Resetiranje API tokena organizacije

| Polje | Opis |
|-------|------|
| Primarni akter | Vlasnik organizacije (A-03) |
| Povezani zahtjevi | F-08 |
| Preduvjeti | Vlasnik organizacije je prijavljen |
| Glavni tijek | 1. Vlasnik otvara API postavke organizacije. <br> 2. Briše stari i stvara novi API token. <br> 3. Aplikacija mijenja stari token novim i jednokratno ga prikazuje |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Organizacija sada može koristiti bota putem API tokena |

### UC-12: Prijava na turnir

| Polje | Opis |
|-------|------|
| Primarni akter | Korisnik (A-01) |
| Povezani zahtjevi | F-13 |
| Preduvjeti | Korisnik je prijavljen |
| Glavni tijek | 1. Natjecatelj otvara stranicu turnira <br> 2. Odabire opciju za prijavu na turnir <br> 3. Aplikacija traži od korisnika da se poveže vanjskom platformom koju natjecanje zahtjeva <br> 4. Aplikacija prijavljuje korisnika na turnir |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Natjecatelj je već prijavljen:** Aplikacija ispisuje grešku i ne mijenja stanje <br> **3a - Korisnik nije uspješno povezao vanjsku platformu:** Aplikacija ispisuje grešku i ne mijenja stanje <br> **4a - Prijava bi premašila ograničenje natjecatelja:** Aplikacija ispisuje da postoji ograničenje na broj natjecatelja i ne mijenja stanje |
| Rezultat | Korisnik je prijavljen na turnir, postaje natjecatelj, A-02 |

### UC-13: Check in na turnir

| Polje | Opis |
|-------|------|
| Primarni akter | Natjecatelj (A-02) |
| Povezani zahtjevi | F-14 |
| Preduvjeti | Natjecatelj je prijavljen u sustav i na turnir, period za check in je otvoren |
| Glavni tijek | 1. Natjecatelj otvara stranicu turnira <br> 2. Aplikacija prikazuje sučelje za check in <br> 3. Natjecatelj potvrđuje check in <br> 4. Aplikacija zapisuje prisutnost |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Check in period nije otvoren:** Aplikacija ispisuje grešku |
| Rezultat | Natjecatelj je označen kao prisutan |

### UC-14: Odjava s turnira prije početka

| Polje | Opis |
|-------|------|
| Primarni akter | Natjecatelj (A-02) |
| Povezani zahtjevi | F-17 |
| Preduvjeti | Natjecatelj je prijavljen u sustav i na turnir, turnir još nije počeo |
| Glavni tijek | 1. Natjecatelj otvara stranicu turnira <br> 2. Odabire opciju za odjavu turnira <br> 3. Aplikacija briše prijavu i uklanja natjecatelja |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Natjecatelj više nije prijavljen na turnir |

### UC-15: Predaja tjekom turnira

| Polje | Opis |
|-------|------|
| Primarni akter | Natjecatelj (A-02) |
| Povezani zahtjevi | F-17 |
| Preduvjeti | Natjecatelj je prijavljen u sustav i na turnir, traje turnir |
| Glavni tijek | 1. Natjecatelj otvara stranicu turnira dok traje <br> 2. Odabire opciju za predaju/izlazak iz turnira <br> 3. Aplikacija bilježi izlazak i prilagođava iduće mečeve |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Natjecatelj je izašao iz turnira, mečevi se ažuriraju |

### UC-16: Diskvalifikacija natjecatelja s turnira

| Polje | Opis |
|-------|------|
| Primarni akter | Vlasnik organizacije (A-03) |
| Povezani zahtjevi | F-18, F-19 |
| Preduvjeti | Vlasnik organizacije je prijavljen u sustav, postoji natjecatelj kojeg treba izbaciti |
| Glavni tijek | 1. Vlasnik otvara popis natjecatelja na turniru <br> 2. Pronalazi natjecatelja i odabire opciju za izbacivanje natjecatelja <br> 3. Aplikacija uklanja natjecatelja i prilagođava iduće mečeve |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Natjecatelj je uklonjen iz turnira, mečevi se ažuriraju |

### UC-17: Prijava rezultata meča

| Polje | Opis |
|-------|------|
| Primarni akter | Natjecatelj (A-02) |
| Povezani zahtjevi | F-22 |
| Preduvjeti | Natjecatelj je prijavljen u sustav, meč je završio |
| Glavni tijek | 1. Natjecatelj otvara stranicu meča <br> 2. Natjecatelji ručno unose rezultat meča <br> 3. Aplikacija provjerava slažu li se prijavljeni rezultati koje natjecatelji prijavljuju <br> 4. Aplikacija pohranjuje rezultat |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Ručni unos je isključen:** Aplikacija odbija unos natjecatelja i objašnjava da rezultate mogu prijavljivati organizatori i/ili bot <br> **3a - Rezultati se ne slažu:** Aplikacija ispisuje da se rezultati moraju poklapati, obavještava organizatora |
| Rezultat | Rezultat meča je zabilježen |

### UC-18: Komunikacija tijekom meča (chat)

| Polje | Opis |
|-------|------|
| Primarni akter | Natjecatelj (A-02) |
| Povezani zahtjevi | F-23 |
| Preduvjeti | Natjecatelj je prijavljen u sustav, meč je aktivan |
| Glavni tijek | 1. Natjecatelj otvara stranicu meča <br> 2. Šalje tekstualnu poruku preko web chata meča <br> 3. Aplikacija prenosi poruku |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Poslana je poruka primatelju |

### UC-19: Prijava problema tijekom meča

| Polje | Opis |
|-------|------|
| Primarni akter | Natjecatelj (A-02) |
| Povezani zahtjevi | F-23 |
| Preduvjeti | Natjecatelj je prijavljen u sustav, postoji problem kojeg treba prijaviti |
| Glavni tijek | 1. Natjecatelj pritišće tipku za prijavu problema <br> 2. Aplikacija u chat prozoru *pinga* organizatora <br> 3. Aplikacija postavlja oznaku problema na sučelju organizatora |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Organizator je obaviješten o problemu |

### UC-20: Onemogućavanje pristupa stranici natjecatelju

| Polje | Opis |
|-------|------|
| Primarni akter | Administrator (A-04) |
| Povezani zahtjevi | F-26 |
| Preduvjeti | Administrator je prijavljen u sustav, postoji natjecatelj kojem treba pristup biti onemogućen |
| Glavni tijek | 1. Administrator otvara administrativno sučelje za upravljanje korisnicima <br> 2. Pronalazi korisnika kojemu pristup treba biti onemogućen <br> 3. Aplikacija onemogućuje pristup korisniku |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Korisniku je trajno onemogućen pristup stranici |


### UC-21: Izvršavanje akcija putem API-ja

| Polje | Opis |
|-------|------|
| Primarni akter | Bot (A-06) |
| Povezani zahtjevi | F-27 |
| Preduvjeti | API ključ je valjan |
| Glavni tijek | 1. Bot upisuje rezultat, šalje ili prima poruku u meču |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Token je neispravan:** Ispisuje se greška u *JSON* obliku |
| Rezultat | Izvršena je akcija putem API-ja |

### UC-22: Odgovor na prijavu problema tijekom meča

| Polje | Opis |
|-------|------|
| Primarni akter | Vlasnik organizacije (A-03) |
| Povezani zahtjevi | F-23 |
| Preduvjeti | Vlasnik organizacije je prijavljen u sustav, postoji prijavljeni problem |
| Glavni tijek | 1. Vlasnik organizacije pritišće ikonicu koja označava prijavljeni problem <br> 2. Stranica vlasnika odvodi na sučelje meča u kojem je problem prijavljen <br> 3. Vlasnik vrši interakciju sa natjecateljima putem web *chata* i rješava problem |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Vlasnik organizacije je odgovorio na prijavljeni problem |

### UC-23: Sudjelovanje u meču tijekom turnira

| Polje | Opis |
|-------|------|
| Primarni akter | Natjecatelj (A-02) |
| Povezani zahtjevi | Nema |
| Preduvjeti | Korisnik je prijavljen na turnir i turnir je započeo |
| Glavni tijek | 1. Natjecatelj pritišće tipku moji mečevi <br> 2. Natjecatelj odabire prvi sljedeći meč <br> 3. Na stranici meča, natjecatelj vidi podatke o meču i vrši interakciju sa protovinikom pomoću funkcionalnosti opisanih u drugim UC-ovima |
| Alternativni ili neuspješni tijekovi, ako postoje | Nema |
| Rezultat | Vlasnik organizacije je odgovorio na prijavljeni problem |

### UC-24: Izmjena vlasnika organizacije

| Polje | Opis |
|-------|------|
| Primarni akter | Vlasnik organizacije (A-03) |
| Povezani zahtjevi | F-06 |
| Preduvjeti | Korisnik ima potrebne ovlasti |
| Glavni tijek | 1. Vlasnik organizacije otvara postavke organizacije <br> 2. Bira kojem korisniku želi oduzeti ulogu vlasnika ili upisuje korisničko ime korisnika kojem ulogu želi dodati <br> 3. Potvrđuje svoju akciju <br> 4. Sustav pohranjuje promjenu |
| Alternativni ili neuspješni tijekovi, ako postoje | **2a - Odabir samog sebe:** Vlasnik organizacije ne može sam sebi ponovo dodati ili oduzeti ovlasti. Aplikacija ispisuje grešku. <br> **2b - Odabir drugog vlasnika za dodavanje:** Ako je korisnik već dodan neće biti među ponuđenima prilikom pretraživanja. <br> **4a - Istovremen zahtjev dvaju vlasnika:** Operacija provjere i oduzimanja ovlasti je atomična te će stoga jedan od vlasnika dobiti grešku. |
| Rezultat | Lista vlasnika organizacije je izmijenjena |
# Promptit ja AI-keskustelu

## Prompt 1: Alkuperäinen toteutus

**Pyyntö:**
Tee Node.js + TypeScript -pohjainen REST API kokoushuoneiden varauksille. 
> API:n tulee tukea seuraavia toimintoja:
1. Luo varaus tietylle kokoushuoneelle annetulla aikavälillä
2. Poista varaus
3. Listaa kaikki varaukset tietylle kokoushuoneelle

- Käytä Express.js:ää palvelinrunkoona ja tallenna varaukset muistissa (ei tarvita tietokantaa).

- Business rules:
  * Ei päällekkäisiä varauksia
  * Ei varauksia menneisyyteen
  * startTime < endTime
- Generoi booking ID:t UUID:lla
- Palauta JSON-vastaukset
- Käytä TypeScript-tyyppejä

**AI:n vastaus:**
AI loi seuraavat tiedostot:
- src/index.ts
- package.json
- tsconfig.json
- README.md

## Vaihe 2: Ihmisen vastuu ja jatkokehitys

### Tausta

Vaiheessa 1 tekoälyä hyödynnettiin alustavan Node.js + TypeScript -pohjaisen REST API:n luomiseen kokoushuoneiden varaamista varten. Vaiheessa 2 vastuu teknisestä toteutuksesta siirtyi kehittäjälle. Tekoälyn tuottama koodi katselmoitiin kriittisesti ja sitä refaktoroitiin merkittävästi.

---

## Havaitut puutteet tekoälyn tuottamassa koodissa

Seuraavat ongelmat tunnistettiin alkuperäisestä toteutuksesta:

* Kaikki logiikka oli yhdessä tiedostossa (controller + business logic sekoittuneina)
* Ei erillistä business logic -kerrosta
* In-memory storage toteutettu globaalina taulukkona
* Aikojen validointi puutteellinen (Date-parsinta ilman virhetarkistusta)
* ISO 8601 -muotoa ei validoitu
* Päällekkäisyystarkistus ei ollut eksplisiittinen eikä helposti testattava
* Virheenkäsittely perustui hajanaisiin `res.status(...)` -palautuksiin
* TypeScript-tyypit eivät olleet johdonmukaisia (string vs Date)

---

## Vaiheessa 2 tehdyt toimenpiteet

### 1. Projektirakenteen refaktorointi

Sovellus jaettiin loogisiin kerroksiin:

* routes (HTTP-reititys)
* controllers (request/response)
* services (business logic)
* storage (in-memory data)
* models (TypeScript-tyypit)
* utils (aika- ja validointiapurit)

Tämä paransi luettavuutta, testattavuutta ja ylläpidettävyyttä.

---

### 2. Business logic -kerroksen eriyttäminen

Varausten luontiin liittyvä logiikka (päällekkäisyydet, aikavalidointi, ID:n generointi) siirrettiin erilliseen `bookingService`-moduuliin. Controller vastaa vain HTTP-rajapinnasta.

---

### 3. Aikojen ja syötteen validointi

* ISO 8601 -aikaleimojen turvallinen parsinta
* Virheellinen syöte palauttaa 400 Bad Request
* Sisäisesti käytetään Date-objekteja, ei merkkijonoja

---

### 4. Päällekkäisyyslogiikan selkeyttäminen

Päällekkäisyys tarkistetaan eksplisiittisellä `[start, end)`-mallilla:

```
startA < endB && endA > startB
```

Tämä vastaa määriteltyjä business ruleja ja käsittelee edge caset oikein.

---

### 5. Virheenkäsittelyn parantaminen

Business logic heittää semanttisia virheitä, jotka controller mapittaa oikeisiin HTTP-statuskoodeihin (400, 404, 409, 500).

---

## Yhteenveto

Vaiheessa 2 tekoälyn tuottama koodi otettiin kehittäjän hallintaan. Toteutusta parannettiin merkittävästi rakenteen, luettavuuden, virheenkäsittelyn ja laajennettavuuden osalta. Tekoälyä käytettiin tukena, mutta lopulliset arkkitehtuuriratkaisut ja korjaukset tehtiin tietoisesti ihmisen toimesta.

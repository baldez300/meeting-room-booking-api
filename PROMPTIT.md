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


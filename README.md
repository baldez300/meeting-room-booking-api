# Kokoushuoneiden varausrajapinta

Yksinkertainen REST API kokoushuoneiden varaamiseen.

---

## Oletukset

* Varaus koskee yhtä huonetta kerrallaan
* Aikavälit ovat ISO 8601 -muodossa (esim. `2026-02-01T10:00:00Z`)
* Aikaväli on `[start, end)` eli loppuaika ei ole inklusiivinen päällekkäisyystarkastelussa
* Ei autentikointia tai käyttäjähallintaa
* Kaikki ajat käsitellään UTC-aikana
* Varaus-ID:t generoidaan UUID v4:llä
* In-memory storage: data ei säily palvelun uudelleenkäynnistyksissä

---

## Asennus

```bash
npm install
```

---

## Käynnistys

### Kehitystila

```bash
npm run dev
```

### Tuotanto

```bash
npm run build
npm start
```

---

## Virheiden debuggaus (Express not found)
The error indicates that Express isn't installed in my project (Lisäsin tämän osan itse, enkä tekoälyä):
```bash
npm install express
npm install --save-dev @types/express typescript @types/node
```

---

## API-endpointit

### Luo varaus

**POST** `/rooms/:roomId/bookings`

**Request body:**

```json
{
  "startTime": "2026-02-01T10:00:00Z",
  "endTime": "2026-02-01T11:00:00Z"
}
```

**Response (201 Created):**

```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "roomId": "room-1",
  "startTime": "2026-02-01T10:00:00Z",
  "endTime": "2026-02-01T11:00:00Z"
}
```

---

### Poista varaus

**DELETE** `/rooms/:roomId/bookings/:bookingId`

**Response:**
`204 No Content`

---

### Listaa huoneen varaukset

**GET** `/rooms/:roomId/bookings`

**Response (200 OK):**

```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "roomId": "room-1",
    "startTime": "2026-02-01T10:00:00Z",
    "endTime": "2026-02-01T11:00:00Z"
  }
]
```

---

## Business rules

* Varaukset eivät saa olla päällekkäisiä samassa huoneessa
* Varauksia ei voi tehdä menneisyyteen
* Aloitusajan tulee olla ennen lopetusaikaa

---

## Virheenkäsittely

* `400 Bad Request` – virheellinen syöte
* `404 Not Found` – varausta ei löydy
* `409 Conflict` – varaus menee päällekkäin olemassa olevan varauksen kanssa

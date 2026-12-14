* **Készítő neve:** Pintér Viktor
* **Évfolyam / Szakma:** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus
* **Értékelő szaktanárok:** Bencze István és ifj. Bencze István
* **Dátum és verzió:** 2026. december 15. | Verzió: v1.0.0

# Backend technológia

A backendet Node.js-ben és Express.js keretrendszerrel készítjük. Az adatokat MariaDB adatbázisban tároljuk, amit a `mysql2` csomaggal érünk el. A backend REST API-t ad a React frontendnek, JSON formátumban.

- **Node.js:** Nem blokkoló I/O-t használ, vagyis amíg az adatbázis válaszra vár, addig más kéréseket is ki tud szolgálni. Ráadásul a frontend is JavaScript, így a JSON adatok kezelése egyszerű.
- **Express.js:** Egyszerűen megadhatjuk, hogy melyik URL melyik kódot futtassa. A middleware-ekkel (például bejelentkezés-ellenőrzés) a kérés feldolgozás közben ellenőrizhető, így nem kell minden végponthoz külön megírni.

Használt csomagok: `express`, `mysql2`, `bcrypt` (jelszó hash-elés), `jsonwebtoken` (bejelentkezési token), `multer` (videófeltöltés), `cors`, `dotenv`.

# Mappastruktúra

```
backend/
├── database/
│   └── bandr.sql
├── src/
│   ├── server.js
│   ├── app.js
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   └── middleware/
├── uploads/
│   └── videos/
└── package.json
```

A kérés a következő rétegeken megy át:

- **Route:** Megmondja, hogy melyik URL melyik controllerhez tartozik.
- **Middleware:** Ellenőrzi például, hogy be van-e jelentkezve a felhasználó.
- **Controller:** Fogadja a kérést, és elküldi a választ.
- **Service:** Itt van a logika, például hogy módosíthatja-e a felhasználó az adott zenekart.
- **Repository:** Az SQL lekérdezéseket futtatja.

# Bejelentkezés és jogosultságok

A jelszót nem mentjük el sima szövegként, `bcrypt`-tel hash-eljük. Bejelentkezéskor a szerver egy **JWT tokent** ad vissza, amit a frontend minden védett kérésnél elküld az `Authorization: Bearer <token>` fejlécben. Ha a token hibás vagy lejárt, a szerver `401` hibát ad.

Jogosultságok:

- Zenekart bárki létrehozhat, aki be van jelentkezve.
- Zenekart csak a létrehozója módosíthat és törölhet.
- Meghívást és elfogadást csak a zenekar létrehozója intézhet, a meghívást pedig csak a meghívott fogadhatja el.
- Videót csak az törölhet, aki feltöltötte.

Ha valakinek nincs joga a művelethez, `403` hibát kap.

# Hibakódok

| Kód | Jelentése |
|---|---|
| 200 | Sikeres kérés |
| 201 | Sikeres létrehozás |
| 204 | Sikeres törlés, nincs válasz |
| 400 | Hibás bemenet |
| 401 | Nincs bejelentkezve |
| 403 | Nincs jogosultsága |
| 404 | Nem található |
| 409 | Ütközés (pl. már létező e-mail) |
| 413 | Túl nagy fájl |
| 500 | Szerverhiba |

Hibaválasz példa:

```json
{
  "error": "NOT_FOUND",
  "message": "A keresett felhasználó nem található."
}
```

# REST API végpontok

Alap útvonal: `/api/v1`

## Felhasználók

| Metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| POST | `/auth/register` | `name`, `email`, `password` | 201 – Új felhasználó | 400, 409, 500 |
| POST | `/auth/login` | `email`, `password` | 200 – Token és felhasználó | 400, 401, 500 |
| GET | `/users/me` | Token | 200 – Saját profil | 401, 500 |
| GET | `/users/:id` | `id` | 200 – Felhasználó profilja | 404, 500 |
| PUT | `/users/me/profile` | Token, `cityId`, `bio`, `instruments` | 200 – Frissített profil | 400, 401, 500 |
| GET | `/users` | Query: `nev`, `hangszer`, `lakhely`, `tapasztalat` | 200 – Felhasználók listája | 400, 500 |

Bejelentkezés kérés:

```json
{
  "email": "peter@example.com",
  "password": "TitkosJelszo123"
}
```

Bejelentkezés válasz (200):

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 12, "name": "Kiss Péter", "email": "peter@example.com" }
}
```

Keresés példa: `/api/v1/users?hangszer=Gitár&lakhely=Budapest`

## Videók

| Metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| POST | `/videos` | Token, videófájl (`multipart/form-data`), `bandId` (nem kötelező) | 201 – Feltöltött videó | 400, 401, 403, 413, 500 |
| GET | `/videos/feed` | Query: `page`, `limit` | 200 – Videók listája | 400, 500 |
| GET | `/videos/:id` | `id` | 200 – Videó adatai | 404, 500 |
| DELETE | `/videos/:id` | Token, `id` | 204 – Törölve | 401, 403, 404, 500 |

A videókat a `multer` menti el az `uploads/videos/` mappába, a fájlnevet a szerver generálja. Az adatbázisba csak a fájl elérési útja kerül. Csak `mp4`, `webm` és `mov` formátum engedélyezett, és egy videó legfeljebb 60 másodperc lehet.

Válasz (201):

```json
{
  "id": 41,
  "url": "/media/videos/3f2a9c1e.mp4",
  "createdAt": "2026-12-15T11:00:00Z"
}
```

## Zenekarok

| Metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| POST | `/bands` | Token, `name`, `description`, `cityId`, `genreIds` | 201 – Új zenekar | 400, 401, 500 |
| GET | `/bands` | Query: `nev`, `mufaj`, `lakhely` | 200 – Zenekarok listája | 400, 500 |
| GET | `/bands/:id` | `id` | 200 – Zenekar adatai és tagjai | 404, 500 |
| PUT | `/bands/:id` | Token, `id`, módosított adatok | 200 – Frissített zenekar | 400, 401, 403, 404, 500 |
| DELETE | `/bands/:id` | Token, `id` | 204 – Törölve | 401, 403, 404, 500 |

Zenekar létrehozás kérés:

```json
{
  "name": "Blue Notes",
  "description": "Blues-rock zenekar.",
  "cityId": 1,
  "genreIds": [2, 4]
}
```

Létrehozáskor a készítő automatikusan `leader` szerepű, `active` státuszú tag lesz a zenekarban.

## Meghívások és jelentkezések

A tagságot a `band_memberships` tábla `status` mezője kezeli: `invited` (meghívták), `applied` (jelentkezett), `active` (tag) vagy `declined` (elutasítva).

| Metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| POST | `/bands/:id/invitations` | Token, `id`, `userId` | 201 – Meghívás létrehozva | 400, 401, 403, 404, 409 |
| POST | `/bands/:id/applications` | Token, `id` | 201 – Jelentkezés rögzítve | 401, 404, 409 |
| GET | `/users/me/invitations` | Token | 200 – Beérkezett meghívások | 401, 500 |
| POST | `/bands/:id/members/:userId/accept` | Token, `id`, `userId` | 200 – Elfogadva | 401, 403, 404, 409 |
| POST | `/bands/:id/members/:userId/decline` | Token, `id`, `userId` | 200 – Elutasítva | 401, 403, 404, 409 |
| DELETE | `/bands/:id/members/:userId` | Token, `id`, `userId` | 204 – Tag eltávolítva | 401, 403, 404 |

Az elfogadást és elutasítást a meghívásnál a meghívott felhasználó, jelentkezésnél a zenekar létrehozója végezheti.

Meghívás kérés:

```json
{ "userId": 15 }
```

Válasz (201):

```json
{ "bandId": 7, "userId": 15, "status": "invited" }
```

# Szekvenciadiagram – bejelentkezés

```mermaid
sequenceDiagram
    actor K as React kliens
    participant C as Controller
    participant S as Service
    participant R as Repository
    participant DB as Adatbázis

    K->>C: POST /auth/login (email, password)
    C->>S: login(email, password)
    S->>R: findByEmail(email)
    R->>DB: SELECT * FROM users WHERE email = ?
    DB-->>R: felhasználó
    R-->>S: felhasználó
    S->>S: jelszó ellenőrzése (bcrypt)
    alt Hibás e-mail vagy jelszó
        S-->>K: 401 Unauthorized
    else Helyes adatok
        S->>S: JWT token generálása
        S-->>C: token és felhasználó
        C-->>K: 200 OK
    end
```

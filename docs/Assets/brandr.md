BandR API doksi

API verzió: v1  
Alap útvonal: `/api/v1`

## Felhasználók és profilok

| HTTP metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| POST | `/auth/register` | Név, email, jelszó | 201 – Regisztrált felhasználó | 400, 409, 500 |
| POST | `/auth/login` | Email, jelszó | 200 – Token és felhasználói adatok | 400, 401, 500 |
| GET | `/users/me` | Bejelentkezési token | 200 – Saját profil | 401, 500 |
| GET | `/users/:id` | Felhasználó ID | 200 – Felhasználói profil | 404, 500 |
| PUT | `/users/me/profile` | Hangszer, tapasztalat, lakhely, műfaj, bemutatkozás | 200 – Frissített profil | 400, 401, 500 |

## Zenészek keresése

| HTTP metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| GET | `/users` | Query: név, hangszer, lakhely, tapasztalat, műfaj | 200 – Felhasználók listája | 400, 500 |

Példa: `/api/v1/users?hangszer=Gitár&lakhely=Budapest`

## Videók

| HTTP metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| POST | `/videos` | Videófájl, leírás | 201 – Feltöltött videó adatai | 400, 401, 413, 500 |
| GET | `/videos/feed` | Query: page, limit | 200 – Videók listája | 400, 500 |
| GET | `/videos/:id` | Videó ID | 200 – Videó adatai | 404, 500 |
| DELETE | `/videos/:id` | Videó ID, token | 204 – Sikeres törlés | 401, 403, 404, 500 |

A videó feltöltése `multipart/form-data` formátumban történik.

## Zenekarok

| HTTP metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| POST | `/bands` | Név, leírás, műfaj, lakhely | 201 – Létrehozott zenekar | 400, 401, 500 |
| GET | `/bands` | Query: név, műfaj, lakhely | 200 – Zenekarok listája | 400, 500 |
| GET | `/bands/:id` | Zenekar ID | 200 – Zenekar adatai és tagjai | 404, 500 |
| PUT | `/bands/:id` | Zenekar ID, módosított adatok | 200 – Frissített zenekar | 400, 401, 403, 404, 500 |
| DELETE | `/bands/:id` | Zenekar ID, token | 204 – Sikeres törlés | 401, 403, 404, 500 |

## Meghívások és zenekari tagság

| HTTP metódus | Végpont | Bemenet | Válasz | Hibakódok |
|---|---|---|---|---|
| POST | `/bands/:id/invitations` | Zenekar ID, meghívandó felhasználó ID | 201 – Meghívás létrehozva | 400, 401, 403, 404, 409 |
| GET | `/users/me/invitations` | Bejelentkezési token | 200 – Beérkezett meghívások | 401, 500 |
| POST | `/invitations/:id/accept` | Meghívás ID, token | 200 – Meghívás elfogadva | 401, 403, 404, 409 |
| POST | `/invitations/:id/decline` | Meghívás ID, token | 200 – Meghívás elutasítva | 401, 403, 404 |
| DELETE | `/bands/:id/members/:userId` | Zenekar ID, felhasználó ID, token | 204 – Tag eltávolítva | 401, 403, 404 |

## Státuszkódok

| Kód | Jelentés |
|---|---|
| 200 | Sikeres kérés |
| 201 | Sikeres létrehozás |
| 204 | Sikeres művelet, válasz nélkül |
| 400 | Hibás bemenet |
| 401 | Bejelentkezés szükséges |
| 403 | Nincs jogosultság |
| 404 | Nem található |
| 409 | Adatütközés |
| 413 | Túl nagy fájl |
| 500 | Szerverhiba |

## Hibaválasz példa

```json
{
  "error": "NOT_FOUND",
  "message": "A keresett felhasználó nem található."
}
```

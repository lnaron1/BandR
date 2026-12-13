**Készítő neve:** Ellenbacher Áron\
**Évfolyam / Szakma:** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus\
**Értékelő szaktanárok:** Bencze István és ifj. Bencze István\
**Dátum és verzió:** 2026. december 15. | Verzió: v1.0.0
# A Probléma
Csapatunknak egyes tagjai létrehoztak egy rock-bandát. Azonban a bandából hiányoztak tagok. A keresés folyamán szembesültek vele, hogy nincsen olyan egységes weboldal, amelyen bandát vagy bandatagot lehetne keresni. 
# Cél
Célunk egy olyan weboldal létrehozása, ami lehetőséget nyújt a bandáknak, hangszerre, városra, tapasztalatra, nemre, korra vagy akár stílusra szűrve bandatagot keresni. Ezzel jelentősen megkönnyítené a kisebb bandáknak, vagy a zenébe nemrég belekezdett emberek dolgát. 
# Felhasználói szerepkörök
A használat regisztrációhhoz kötött.
- **Regisztrát:** A regisztrát felhasznláló kap hozzáférést a weboldalhoz. Tud bandákat, tagokat keresni és böngészni, adatokat, képeket, videókat feltölteni a saját profiljára, és bandákat létrehozni, meghívni másokat valamint a létrtehozott bandát ami az ő tulajdonában áll kezelni.
- **Moderátor:** A moderátor szerepe lesz a szabálytalanságért bejelenettett fiókok ellenőrzése, moderálása. Jogosultsága lesz felhasználói fiókok felfüggesztésére.
# Követelmények
**Funkcionális követelmények:**
|Azonosító|Követelmény|Prioritás|
|:--------|:----------|:--------|
|1F|A felhasználó tud fiókot létrehozni|Kötelező|
|2F|A felhasználó be tud jelentkezni a fiókjába|Kötelező|
|3F|A felhasználó tudja módosítani a profilját|Kötelező|
|4F|A felhasználó tud böngészni a bandák és bandatagok közül|Kötelező|
|5F|A felhasználó tud bandákat létrehozni|Fontos|
|6F|A felhasználó tud bandákba tagokat felvenni|Fontos|
|7F|A felhasználó tud bandákat törölni|Fontos|
|8F|A felhasználó tud bandékba csatlakozni|Fontos|
|9F|A felhasználó tud fiókokat bejelenteni a moderátoroknak|Fontos|
|10F|A moderátor tud fiókokat felfüggeszteni|Fontos|

\
**Nem funkcionális követelmények:**
|Terület|Példa|
|:------|:----|
|Válaszidő|A főoldalon megjelenített elemek legalább két másodperc alatt töltsenek be|
|Biztonság|A felhasználói adatokat a szerver ellenőrizze, és az adatbázisba biztonságosan, titkosítva kerüljenek be|
|Reszponzivitás|A weboldal legyen használható telefonon, tableten, laptopon és asztali számítógépen is egyaránt|
|Hibakezelés|A felhasználó hiba esetén érthető hibaüzenetet kapjon|
# Use Case diagram
```mermaid
graph LR
Felhasználó --> Regisztrál
Regisztrál --> Bejelentkezik
Bejelentkezik --> Profilt_módosít
Bejelentkezik --> Főoldalt_böngész
Bejelentkezik --> Bandát_hoz_létre
Bejelentkezik --> Bandához_csatlakozik
Profilt_módosít --> Médiát_tölt_fel
Bandát_hoz_létre --> Bandát_módosít
Bandát_hoz_létre --> Bandát_töröl
Bandát_hoz_létre --> Lagokat_hív_meg
Bejelentkezik --> Fiókot_jelent_be
Moderátor --> Bejelentést_ellenőriz
Bejelentést_ellenőriz --> Felhasználót_felfüggeszt
```
# Rendszerarchitektúra
```mermaid
flowchart LR
  A[Frontend]
  B[Backend]
  C[(Adatbázis)]
  A -->|HTTP kérelem| B
  B -->|SQL query| C
  C -->|Adatok| B
  B -->|Adatok| A
```

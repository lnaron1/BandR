**Készítő neve:** Forintos Milán  
**Évfolyam / Szakma:** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus  
**Értékelő szaktanárok:** Bencze István és ifj. Bencze István  
**Dátum és verzió:** 2026. december 15. | Verzió: v1.0.0

# Adatbázis-technológia

A projekt adatainak tárolására MariaDB relációs adatbázis-kezelő rendszert alkalmazunk. A fejlesztés során a phpMyAdmin felületét használjuk az adatbázis kezelésére és az SQL-parancsok futtatására.


# Adatbázis felépítése

Az adatbázis neve: `bandr`.

Az adatbázis egy zenészeket és zenekarokat összekötő közösségi platform működését szolgálja.

A rendszerben lehetőség van felhasználói fiókok létrehozására, profilok kezelésére, zenekarok létrehozására, zenekari tagságok kezelésére, hangszerek és zenei műfajok megadására, valamint képek és egyéb médiafájlok tárolására.

Az adatbázis összesen 14 táblából épül fel.

## Táblák ismertetése

**1. users**

A felhasználók alapadatait tárolja. Ide tartozik a név, az e-mail-cím, a jelszó hash-elt változata és a regisztráció időpontja.

**2. profiles**

A felhasználók részletes profiladatait tárolja. Egy felhasználóhoz egy profil tartozik. Tartalmazza a bemutatkozást és a lakóhelyet.

**3. cities**

A települések és az országok adatait tárolja. Ezt a táblát használják a profilok és a zenekarok a lakóhely meghatározására.

**4. bands**

A létrehozott zenekarok adatait tartalmazza. Tárolja a zenekar nevét, leírását, létrehozóját és települését.

**5. band_memberships**

A felhasználók és a zenekarok közötti tagságokat kezeli. Tárolja a tag szerepkörét, státuszát és a tagság létrehozásának időpontját.

**6. genres**

A rendszerben elérhető zenei műfajokat tárolja, például rock, pop vagy jazz.

**7. band_genres**

Összekapcsolja a zenekarokat a zenei műfajokkal. Egy zenekar több műfajhoz is tartozhat.

**8. instruments**

A rendszerben elérhető hangszereket tartalmazza.

**9. band_instruments**

A zenekarokhoz kapcsolódó hangszereket kezeli. Azt is tárolja, hogy milyen tudásszint szükséges, illetve hogy a zenekar keres-e új tagot az adott hangszerre.

**10. user_instruments**

A felhasználók által játszott hangszereket és az azokhoz tartozó tudásszintet tárolja.

**11. media**

A képek és egyéb médiafájlok hivatkozásait tárolja, valamint azok típusát és feltöltési időpontját.

**12. media_types**

A médiafájlok típusait tartalmazza.

**13. band_media**

Összekapcsolja a zenekarokat a hozzájuk tartozó médiafájlokkal.

**14. profile_media**

Összekapcsolja a felhasználói profilokat a hozzájuk tartozó médiafájlokkal.

# Kapcsolatok az adatbázisban

Az adatbázisban egy-a-többhöz (1:N), valamint több-a-többhöz (N:M) kapcsolatok is megtalálhatók.

## 1:N kapcsolatok

**users – bands**

Egy felhasználó több zenekart is létrehozhat, azonban egy zenekarnak egy létrehozója van. A kapcsolatot a `bands.created_by` idegen kulcs biztosítja.

**users – profiles**

Egy felhasználóhoz egy profil tartozik. Ezt a `profiles.user_id` mező UNIQUE megszorítása biztosítja, amely megakadályozza, hogy ugyanahhoz a felhasználóhoz több profil tartozzon.

**cities – profiles**

Egy településhez több felhasználói profil is tartozhat, de egy profil csak egy települést jelölhet meg.

**cities – bands**

Egy településen több zenekar is működhet, azonban egy zenekar egy településhez kapcsolódik.

**media_types – media**

Egy médiatípushoz több médiafájl is tartozhat, de egy médiafájlnak egy meghatározott típusa van.

## N:M kapcsolatok

**users – bands**

Egy felhasználó több zenekarnak is tagja lehet, és egy zenekarnak több tagja is lehet. Ezt a kapcsolatot a `band_memberships` kapcsolótábla valósítja meg.

**bands – genres**

Egy zenekar több zenei műfajt is megadhat, és egy műfaj több zenekarhoz is tartozhat. A kapcsolatot a `band_genres` tábla kezeli.

**bands – instruments**

Egy zenekar több hangszerhez kapcsolódhat, és egy hangszer több zenekarnál is szerepelhet. Ezt a `band_instruments` tábla biztosítja.

**users – instruments**

Egy felhasználó több hangszeren játszhat, és egy hangszert több felhasználó is használhat. A kapcsolatot a `user_instruments` tábla kezeli.

**bands – media**

Egy zenekarhoz több médiafájl is tartozhat, és egy médiafájl több zenekarhoz is hozzárendelhető. A kapcsolatot a `band_media` tábla valósítja meg.

**profiles – media**

Egy profilhoz több médiafájl is kapcsolható, és egy médiafájl több profilhoz is hozzárendelhető. Ezt a `profile_media` tábla kezeli.

# Normalizálás – 3NF levezetése

Az adatbázis kialakításánál fontos szempont volt a harmadik normálforma (3NF) alkalmazása. Ennek célja az adatok ismétlődésének csökkentése, valamint a módosítási, beszúrási és törlési anomáliák elkerülése.

## 1. Első normálforma (1NF)

Az első normálforma követelménye, hogy minden mező egyetlen, atomi értéket tartalmazzon. Nem tárolunk több különböző adatot egy mezőben, és nem használunk ismétlődő adatcsoportokat.

Például a felhasználó által játszott hangszereket nem egyetlen szöveges mezőben tároljuk, hanem a `user_instruments` kapcsolótáblában.

Így minden hangszer külön rekordként jelenik meg.

## 2. Második normálforma (2NF)

A második normálforma megköveteli, hogy a tábla már megfeleljen az 1NF követelményeinek, és minden nem kulcs attribútum teljes egészében függjön az elsődleges kulcstól.

Az adatbázis kapcsolótábláinál összetett elsődleges kulcsokat alkalmazunk.

Például a `band_memberships` táblában a `user_id` és a `band_id` együtt alkotják az elsődleges kulcsot.

A `role`, `status` és `created_at` mezők a teljes összetett kulcstól függenek, nem csak annak egyik részétől.

## 3. Harmadik normálforma (3NF)

A harmadik normálforma követelménye, hogy a tábla már megfeleljen a 2NF-nek, és ne legyenek tranzitív függőségek a nem kulcs attribútumok között.

Például a települések nevét és országát nem tároljuk ismételten a `profiles` és `bands` táblákban.

Ezeket külön `cities` táblában tároljuk, és a többi tábla csak a `city_id` idegen kulcs segítségével hivatkozik rá.

Hasonló megoldást alkalmazunk a hangszerek, műfajok és médiatípusok esetében is.

**Összegzés:**

Az adatbázis táblái úgy lettek kialakítva, hogy megfeleljenek az 1NF, 2NF és 3NF követelményeinek. Az ismétlődő adatokat külön táblákba szerveztük, a táblák közötti kapcsolatokat pedig elsődleges és idegen kulcsokkal biztosítottuk.

# Kulcsok és megszorítások

Az adatbázisban az adatok helyességének biztosítására különböző megszorításokat alkalmazunk.

- **PRIMARY KEY (PK):** Minden rekord egyedi azonosítására szolgál.
- **FOREIGN KEY (FK):** Két tábla közötti kapcsolatot biztosít.
- **UNIQUE:** Megakadályozza az azonos értékek ismétlődését az adott mezőben vagy mezőcsoportban.
- **NOT NULL:** Kötelezővé teszi az adott mező kitöltését.
- **AUTO_INCREMENT:** Automatikusan növeli az elsődleges kulcs értékét új rekord beszúrásakor.
- **ON DELETE CASCADE:** Egy rekord törlésekor automatikusan törli az ahhoz kapcsolódó rekordokat.
- **ON UPDATE CASCADE:** A hivatkozott kulcs módosításakor automatikusan frissíti a kapcsolódó idegen kulcsokat.

A CASCADE megszorításokat elsősorban a kapcsolótábláknál alkalmazzuk, hogy ne maradjanak érvénytelen hivatkozások az adatbázisban.

# Adatbázis diagram

Az adatbázis táblái és kapcsolatai az alábbi ábrán láthatók.

![Adatbázis váza](./Assets/database.png)

# SQL DDL szkript

Az adatbázis létrehozásához SQL DDL (Data Definition Language) parancsokat használunk.

![A schema.sql fájl tartalmazza az adatbázis és az összes szükséges tábla létrehozásához szükséges SQL-parancsokat.](../backend/database/bandr.sql)

A szkript tartalmazza:
- Az adatbázis létrehozását.
- A 14 tábla létrehozását.
- Az elsődleges kulcsok meghatározását.
- Az idegen kulcsok beállítását.
- Az egyedi megszorításokat.
- A CASCADE és SET NULL szabályokat.
- Az indexek létrehozását.

**[IDE ILLESZD BE A PHPMYADMIN FELÜLETÉRŐL KÉSZÍTETT KÉPERNYŐKÉPET]**

# Összegzés

A BandR adatbázisát úgy alakítottuk ki, hogy megfelelően támogassa a zenészek és zenekarok közötti kapcsolatokat. A relációs adatmodell segítségével az adatok logikusan elkülönülnek, miközben az idegen kulcsok biztosítják a táblák közötti összefüggéseket.

A normalizált szerkezet csökkenti az adatok ismétlődését, a kapcsolótáblák pedig lehetővé teszik a több-a-többhöz kapcsolatok hatékony kezelését.
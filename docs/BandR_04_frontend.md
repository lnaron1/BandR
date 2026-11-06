**Készítő neve:** Ellenbacher Áron\
**Évfolyam / Szakma:** 13. évfolyam, Szoftverfejlesztő és -tesztelő technikus\
**Értékelő szaktanárok:** Bencze István és ifj. Bencze István\
**Dátum és verzió:** 2026. december 15. | Verzió: v1.0.0

# Technológia

A React keretrendszert alkalmazzuk a frontend elkészítéséhez. Ennek főbb okai:
- React komponens alapú. 

Ez azt jelenti, hogy újra használható kódrészletekből épül fel. Ezeket nevezzük komponenseknek. Igy megkönnyebbül a weboldal karbantartása, és időben is rövidül a feljesztés, mivel nem kell egyes elemeket újra leprogramozni. Sokkal átláthatóbb is lesz a kódstruktúra. A választásunk másik fő oka az a Virtuális DOM volt. 
- Vitruális DOM 

A Virtzális DOM a felhasználói felület aktuális állapotának egy könnyen kezelhető reprezentációja. Amikor megváltozik a egy komponens állapota, akkor a React elkészíti az új virtuális DOM-ot, összehasonlítja a kotábbi változattal majd megállapítja, hogy milyen változások szükségesek. Ez alapján frissíti a böngésző tényleges DOM-jának a megfelelő részeit.
- Kliensoldali útválasztás

Ez azt jelenti, hogy a router határozza meg, hogy egy adott URL milyen oldalt jelenít meg. Ehhez a React-routert használjuk. Azért előnyös ez a megközelítés, mert így a weboldal újratölrése nélkül le tudjuk cserélni az aktuális nézetet.

# Állapotkezelési stratégia
- `useState` - Segítségével egy komponensen belül tárolunk adatokat amelyek változnak.
- `useEffect` - Segítségével végrehajthatunk adott műveleteket, amelyeket egy komponens vagy egy state frissülésénél szeretnénk, hogy lefusson.
- `useContext` - Segítségével hozzáférunk több komponensben ugyan ahhoz az adathoz, anélkül hogy komponenseken keresztül kellene átadogatni. 

# Komponensfa hierarchia


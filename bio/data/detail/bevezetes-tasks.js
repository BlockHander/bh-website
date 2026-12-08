// Slide-level detail layer for module `bevezetes` — NagyZH tasks (zh-02, zh-03)

export const TASK_DETAIL = {
  "zh-02": {
    blocks: [
      {
        t: "h",
        text: "Teljes megoldási algoritmus: SMILES → szerkezeti képlet → IUPAC név",
        ref: "Molvil_15 · 7–13. dia & Szerves ea · 22–32. dia",
      },
      {
        t: "p",
        text: "A nagyZH egyik legbiztosabb pontszerző feladata a SMILES-kódok visszafejtése és szabályos elnevezése. A hibák 90%-a két helyen keletkezik: (1) rossz helyre kötött elágazás a zárójel bezárása után, és (2) a SMILES-gerinc téves elfogadása IUPAC-főláncként. Kövesd minden egyes feladatnál az alábbi **ötlépéses protokollt**:",
      },
      {
        t: "ol",
        items: [
          "**1. Atomok számozása balról jobbra:** írd le sorban a nehézatomokat, és minden `(` nyitó zárójelnél jelöld meg a **közvetlenül előtte álló elágazási atomot** (húzz rá egy kis pöttyöt). A `)` bezárása után a következő atom **ehhez a megjelölt elágazási atomhoz** csatlakozik, soha nem a zárójel belsejének végéhez!",
          "**2. Többszörös kötések és gyűrűzárások bekötése:** `=` kettős, `#` hármas kötés. Ha számjegyet (`1`, `2`, ...) látsz egy atom mögött, jelöld meg; amikor ugyanaz a szám másodszor is megjelenik, kösd össze a két megjelölt atomot (ha `=1`, akkor kettős kötéssel). Kisbetűs atomok (`c, n, o`) aromás gyűrűt jelentenek.",
          "**3. Implicit hidrogének és funkciós csoportok ellenőrzése:** pótold a H-kat a normál vegyértékig (`C:4, N:3, O:2, S:2, halogén:1`), szögletes zárójelnél (`[NH4+]`, `[O-]`) viszont a bent kiírt explicit H-t és töltést vedd figyelembe. Keresd meg a fő funkciós csoportot (`–COOH`, `–C(=O)O–`, `–CONH₂`, `–C#N`, `–CHO`, `>C=O`, `–OH`, `–NH₂`).",
          "**4. Újrajátszás IUPAC szerint (FŐLÁNC KERESÉS):** felejtsd el, milyen sorrendben jöttek az atomok a SMILES-ban! A kész vonalas/gyökcsoportos rajzon keresd meg a **fő funkciós csoportot tartalmazó leghosszabb szénláncot** (alkánnál döntetlen esetén a **több szubsztituenst** hordozó lánc nyer).",
          "**5. Számozás és ABC-rendezés:** a fő funkciós csoport kapja a legkisebb lokánst (karbonsavnál, nitrilnél, aldehidnél mindig az `1`-est); alkánoknál az első elágazás, döntetlennél a második, majd az ABC-sorrend dönt. A `di-, tri-, szek-, terc-` előtagokat hagyd ki az ABC-ből!",
        ],
      },
      {
        t: "example",
        title: "Molvil_15 11. dia mintafeladat: egymásba ágyazott elágazás (`CCCC(C(=O)O)CCC`)",
        steps: [
          "1. Belső bontás: `C1–C2–C3–C4` lánc indul balról (4 szénatom).",
          "2. A `C4`-en zárójel nyílik: `(C(=O)O)` — itt a belső `(=O)` a zárójelen belüli szénhez kapcsolódik, majd ugyanehhez a szénhez az `O` (implicit H-val `–OH`) → tehát a `C4`-hez egy teljes `–COOH` karboxilcsoport kapcsolódik!",
          "3. A külső zárójel bezárása után a `CCC` visszacsatlakozik a `C4`-re → még egy 3 szénatomos propilág (`–CH₂CH₂CH₃`).",
          "4. Kész szerkezet: `(CH₃CH₂CH₂)₂CH–COOH` (két azonos propilcsoport egy `CH–COOH` egységen).",
          "5. IUPAC név: a karboxil-szén kötelezően az `1`-es! A leghosszabb, karboxilcsoportot tartalmazó lánc 5 szénatomos (`pentánsav`), a `2`-es szénen pedig egy `propil` szubsztituens áll.",
        ],
        answer: "**2-propilpentánsav** (valproinsav — pontosan a Molvil_15 11. diáján szereplő vegyület!).",
      },
      {
        t: "example",
        title: "Molvil_15 13. dia mintafeladat: aromás gyűrű + két szubsztituens (`COc(c1)cccc1C#N`)",
        steps: [
          "1. Balról indulunk: `CO` = metoxicsoport (`CH₃–O–`), amely a benzolgyűrű első aromás szénatomjához (`c`, nevezzük A-nak) csatlakozik.",
          "2. Az A szénatomon elágazás nyílik `(c1)`: ez a szomszédos B szénatom, ahol az `1`-es gyűrűzárás nyit.",
          "3. A zárójel után a főág az A széntől a másik irányba halad körbe a gyűrűn: négy aromás szénatom (`c` = F, `c` = E, `c` = D, `c1` = C), ahol a C szénen a `1` bezárja a hattagú benzolgyűrűt a B szénhez.",
          "4. A C szénhez (amely a gyűrűben az A-tól meta-, azaz 1,3-helyzetben van!) kapcsolódik a `C#N` nitrilcsoport (`–C≡N`).",
          "5. Nevezéktan: anizol (metoxibenzol) alapon a 3-as helyzetben cianocsoport áll → **3-cianoanizol** (szisztematikusan: **3-metoxibenzonitril**).",
        ],
        answer: "**3-cianoanizol** (vagy 3-metoxibenzonitril).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "A két legveszélyesebb ZH-csapda: (1) `C1=CCCCC1` = **ciklohexén** (a `1` címke, nem plusz szénatom!). (2) `CC(CC)CCC` = **3-metilhexán** (a lánc befordul a zárójelbe, így 6 szénatomos, NEM 2-etilpentán!).",
      },
    ],
  },

  "zh-03": {
    blocks: [
      {
        t: "h",
        text: "Teljes megoldási algoritmus: IUPAC név → szerkezeti képlet → érvényes SMILES",
        ref: "Molvil_15 · 7–13. dia & Szerves ea · 22–43. dia",
      },
      {
        t: "p",
        text: "A névből SMILES-t előállító feladatnál a legfontosabb megnyugtató tény: **egy molekulának sok különböző, egyaránt 100%-osan helyes SMILES kódja létezik** — a nagyZH-n bármelyik szintaktikailag érvényes, pontosan ugyanazt a kötésgráfot leíró SMILES teljes pontot ér (nem kell kanonikus algoritmust fejben futtatni!). Viszont a zárójeleknek, a gyűrűzáró számoknak és a vegyértékeknek hibátlanul kell stimmelniük.",
      },
      {
        t: "ol",
        items: [
          "**1. A név visszafejtése hátulról előre:** először rajzold fel a **tőnevet** (pl. `pentánsav` = 5 C, C1-en `–COOH`; `ciklohexán` = 6-tagú gyűrű; `anizol` = benzol + `–OCH₃`), majd számozd meg a főláncot.",
          "**2. Szubsztituensek és többszörös kötések felrakása:** helyezd el minden csoportot a lokánsa szerint. (Ha a feladat szándékosan nem szabályos nevet ad meg gyakorlásként — pl. `2-etilpentán` —, akkor is pontosan a leírt szerkezetet rajzold fel: 5 C-es lánc 2-es szénjén etilcsoport!)",
          "**3. Gyűrűk felvágása (ha van gyűrű):** minden gyűrűben válassz ki egyetlen kötést, amit gondolatban elvágsz, és mindkét végére írj azonos számot (`1`, második gyűrűre `2` stb.).",
          "**4. Bejárás és SMILES leírása:** indulj el a rajz egyik végéről, haladj végig a leghosszabb ágon, és minden mellékágat tégy `( ... )` zárójelbe közvetlenül a hordozó atom mögé. Kettős kötés `=`, hármas `#`, aromás gyűrű kisbetűs `c`.",
          "**5. Kötelező önellenőrzés (visszafejtés):** olvasd vissza a saját SMILES-odat úgy, mintha idegen kódot látnál! Számold meg a szén- és heteroatomokat, ellenőrizd, hogy minden `(`-nek van-e `)` párja, és minden gyűrűszám pontosan kétszer szerepel-e!",
        ],
      },
      {
        t: "example",
        title: "Elágazó alkán és gyűrűs alkohol: `3-etil-2-metilhexán` és `2-metilciklohexán-1-ol`",
        steps: [
          "1. **3-etil-2-metilhexán:** 6 szénatomos főlánc (`C1–C2–C3–C4–C5–C6`). A C2-re egy metil `(C)`, a C3-ra egy etil `(CC)` kerül.",
          "2. Bejárás C1-től C6-ig: `CC(C)C(CC)CCC`. Ellenőrzés: összesen 6 + 1 + 2 = 9 szénatom (`C₉H₂₀`), C2-n metil, C3-on etil, két nyitó és két záró zárójel — hibátlan!",
          "3. **2-metilciklohexán-1-ol** (Molvil_15 · 6. dia): 6-tagú telített gyűrű (`C1CCCCC1`), C1-en `–OH`, szomszédos C2-n `–CH₃`.",
          "4. Bejárás C1-től: a C1-re írjuk a `1`-es gyűrűnyitást és az `(O)` hidroxilt, majd a C2-re a `(C)` metilt, és bezárjuk a maradék 4 szénnel: `C1(O)C(C)CCCC1` (vagy egyszerűbben a hidroxiltól indulva: `OC1C(C)CCCC1`).",
        ],
        answer: "3-etil-2-metilhexán: `CC(C)C(CC)CCC` · 2-metilciklohexán-1-ol: `OC1C(C)CCCC1`.",
      },
      {
        t: "example",
        title: "Aromás kondenzált és ionos példák: `naftalin`, `bifenil` és `perklorátion`",
        steps: [
          "1. **Naftalin** (Molvil_15 · 12. dia): két közös éllel összenőtt benzolgyűrű (10 aromás `c`). Két gyűrűzárás kell (`1` és `2`): körbejárjuk az első gyűrűt `c1cc2ccccc2cc1` — a `c2...c2` bezárja a belső/második gyűrűt, a `c1...c1` az elsőt. (Egy atomon két gyűrű is záródhat: `c12c(cccc1)cccc2`.)",
          "2. **Bifenil** (12. dia): két benzolgyűrű egyszeres kötéssel összekötve → `c1ccccc1c2ccccc2` (vagy a `1` szám újrahasználatával: `c1ccccc1c1ccccc1`, mert az első gyűrű már lezárult, mielőtt a második megnyílik!).",
          "3. **Perklorátion (`ClO₄⁻`)** (11. dia): központi klóratom három kettős kötésű oxigénnel (`=O`) és egy egyszeres kötésű, negatív töltésű oxigénnel (`[O-]`) → `O=Cl(=O)(=O)[O-]` (vagy `Cl(=O)(=O)(=O)[O-]`).",
        ],
        answer: "Naftalin: `c1cc2ccccc2cc1` · Bifenil: `c1ccccc1c2ccccc2` · Perklorátion: `O=Cl(=O)(=O)[O-]`.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori SMILES-írási hiba karbonsavaknál és észtereknél: a `–COOH` karboxilcsoport SMILES-a `C(=O)O` (vagy `C(O)=O`), **SOHA** nem `COOH` (az oxigén–oxigén peroxid-kötést adna!) és **SOHA** nem `C=OO`!",
      },
    ],
  },
};

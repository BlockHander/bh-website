export const QUESTION_DETAIL_1 = {
  "q-133": {
    blocks: [
      {
        t: "p",
        text: "A **kromofór csoport** definíció szerint a molekula azon funkciós csoportja, amelynek kötő (`π`) vagy nemkötő (`n`) elektronjai az átlagosnál kisebb energiával, intenzíven gerjeszthetők, így elsődlegesen felelős a molekula közeli UV (200–380 nm) és látható (380–780 nm) fényabszorpciójáért (MolVil_22 · 12. dia). A kurzus által kiemelt legfontosabb kromofórok: **aromás gyűrű, `–C=C–`, `–C=O`, `–C=N–`, `–NO₂`, `–SO₂–`, `–N=N–`**. Ezek nélkül (pl. tiszta alkánokban) csak nagy energiájú `σ→σ*` átmenetek (<150 nm) léteznek."
      },
      {
        t: "p",
        text: "Az **auxokróm csoport** (`–OH`, `–OR`, `–NH₂`, halogének) önmagában nem okoz fényelnyelést a 200–780 nm tartományban, de közvetlenül egy kromofórhoz kapcsolódva — **mezomer (+M), induktív és szterikus hatásokon** keresztül — kiterjeszti a konjugációt. A szabad elektronpárja keveredik a kromofór π-rendszerével, ami megemeli a HOMO energiáját és csökkenti a `ΔE(HOMO–LUMO)` rést. Ennek kettős következménye van a spektrumra: az elnyelési maximum hosszabb hullámhossz felé tolódik (**batokróm / vöröseltolódás**), és nő az elnyelés valószínűsége, azaz az extinkciós együttható (**hiperkróm hatás**)."
      },
      {
        t: "example",
        title: "Benzol → fenol → anilin sorozat izooktánban (MolVil_22 · 13. dia)",
        steps: [
          "Benzol (tiszta kromofór): `λ_max ≈ 255 nm`, `lg ε ≈ 2,3`, éles rezgési finomszerkezettel.",
          "Fenol (`–OH` auxokróm): `λ_max ≈ 270–275 nm`, `lg ε ≈ 3,0` (batokróm + hiperkróm).",
          "Anilin (`–NH₂`, még erősebb +M auxokróm): `λ_max ≈ 285–290 nm`, `lg ε ≈ 3,2`, a finomszerkezet elmosódik."
        ]
      },
      {
        t: "callout",
        kind: "trap",
        text: "Vizsgahiba csak a hullámhossz-eltolódást említeni: az auxokróm **mind a helyet** (batokróm), **mind az intenzitást** (hiperkróm) megváltoztatja, és csak akkor hat erősen, ha közvetlenül (konjugációban) kapcsolódik a kromofórhoz."
      }
    ]
  },

  "q-134": {
    blocks: [
      {
        t: "p",
        text: "Amikor egy molekulában egymástól elszigetelt `C=C` kettős kötések vannak, mindegyikük saját, azonos energiájú `π` és `π*` pályával rendelkezik, így a `ΔE` nagy marad. Ha azonban a kettős kötések **konjugáltan** helyezkednek el (egyes és kettős kötések váltakozása, folyamatos `p_z`-pálya átfedés), a molekulapálya-elmélet szerint `n` db `p`-pálya lineáris kombinációjából `n` db, energiában egyre sűrűbben elhelyezkedő molekulapálya jön létre (MolVil_22 · 8–9. dia)."
      },
      {
        t: "p",
        text: "A konjugált rendszer növelésével a legmagasabb betöltött molekulapálya (**HOMO**) energiája folyamatosan **emelkedik**, míg a legalacsonyabb üres molekulapálya (**LUMO**) energiája **csökken**. Emiatt a köztük lévő **`ΔE = E_LUMO − E_HOMO`** energiakülönbség egyre kisebb lesz. Mivel a foton energiája és hullámhossza fordítottan arányos (**`ΔE = h·c / λ`**, azaz `λ = h·c / ΔE`), a kisebb gerjesztési energia szükségképpen **nagyobb hullámhosszú (`λ_max`) elnyeléshez** vezet — ez a **batokróm (vörös) eltolódás**, amelyet általában az intenzitás növekedése (**hiperkróm hatás**) is kísér."
      },
      {
        t: "example",
        title: "Konjugáció hatása a kurzus példáin (MolVil_22 · 8–9. dia)",
        steps: [
          "Aceton (izolált `C=O`) vs. metil-vinil-keton (konjugált `C=C–C=O`): a `π→π*` sáv `187 nm`-ről `219 nm`-re, az `n→π*` sáv `270 nm`-ről `324 nm`-re tolódik.",
          "D-Tesztoszteron (1 konjugált enon, `λ_max = 241 nm`, színtelen) vs. β-karotin (11 konjugált `C=C`, `λ_max = 451 nm` és `481 nm`, `lg ε > 5`, élénk narancssárga, mert elnyeli a kék fényt!)."
        ]
      }
    ]
  },

  "q-135": {
    blocks: [
      {
        t: "p",
        text: "Az UV-Vis spektrum elnyelési sávjainak elmozdulását két irányba definiáljuk a hullámhossz-tengely mentén (MolVil_22 · 10. dia): **batokróm eltolódásnak (vöröseltolódásnak)** nevezzük a sávrendszer eltolódását **nagyobb hullámhossz (kisebb energia)** felé; **hipszokróm eltolódásnak (kékeltolódásnak)** pedig az eltolódást **kisebb hullámhossz (nagyobb energia)** irányába. Ezek párja az intenzitás-tengelyen a **hiperkróm** (intenzitásnövelő) és **hipokróm** (intenzitáscsökkentő) hatás."
      },
      {
        t: "p",
        text: "Egy **auxokróm csoport** (például a fenol **`–OH`** csoportja) nemkötő elektronpárjaival (+M mezomer hatás) belép a benzolgyűrű delokalizált `π`-rendszerébe. Ez kiterjeszti a konjugációt, felemeli a HOMO szintet, így lecsökkenti a `ΔE(HOMO–LUMO)` különbséget → **batokróm eltolódás** (benzol ~255 nm → fenol ~270 nm) és az átmeneti dipólusmomentum növekedése miatt **hiperkróm hatás** (`lg ε` ~2,3 → ~3,0)."
      },
      {
        t: "callout",
        kind: "why",
        text: "**pH-függő ellentétes eltolódások (MolVil_22 · 11. dia):** Fenolhoz lúgot (`OH⁻`) adva **fenolát-anion (`Ph–O⁻`)** keletkezik, ahol a negatív töltésű oxigén még erősebb auxokróm → további **batokróm eltolódás** (270 → 287 nm). Ezzel szemben anilinhez savat (`H⁺`) adva a nitrogén protonálódik (**anilíniumion, `Ph–NH₃⁺`**), eltűnik a nemkötő elektronpár, megszűnik a konjugáció → erős **hipszokróm eltolódás** (280 → 254 nm, vissza a benzol sávjához)!"
      }
    ]
  },

  "q-136": {
    blocks: [
      {
        t: "p",
        text: "A **nagyhatékonyságú folyadékkromatográfia (HPLC)** és az **UV-Vis spektrofotométer** összekapcsolása (HPLC–UV / HPLC–DAD) két egymást kiegészítő analitikai feladatot egyesít (MolVil_22 · 18–19. dia). A klasszikus küvettás UV-Vis mérés keverékek esetén használhatatlan, mert a széles sávrendszerek átfednek egymással. A **HPLC** azonban időben és térben **szétválasztja a keverék komponenseit** az oszlopon (eltérő retenciós idővel eluálódnak), az átáramlásos detektorcellába kötött **UV-Vis spektrofotométer** pedig folyamatosan, roncsolásmentesen és nagy érzékenységgel detektálja a kilépő anyagokat."
      },
      {
        t: "ul",
        items: [
          "**Nagy érzékenység és kis mintaigény**: már ~10 μg (sőt nanogrammos) mintamennyiségből pontos jel nyerhető a Lambert–Beer-törvény (`A = ε·l·c`) alapján, így a csúcs alatti terület közvetlenül **mennyiségi meghatározásra** alkalmas.",
          "**Szelektivitás**: a detektálási hullámhossz megválasztásával célzottan csak a kívánt kromofórt tartalmazó komponensek mérhetők, míg a mobilfázis (pl. víz, acetonitril, metanol) átlátszó marad.",
          "**Teljes spektrumfelvétel (DAD)**: modern diódasoros detektorral minden eluálódó csúcsról felvehető a teljes UV-Vis spektrum, ami a retenciós idő mellett **minőségi azonosítást** és csúcstisztaság-ellenőrzést is biztosít."
        ]
      },
      {
        t: "callout",
        kind: "tip",
        text: "Az összekapcsolás lényege egy mondatban: a **HPLC elválaszt** (szeparáció), az **UV-Vis pedig detektál, kvantifikál és kromofór alapján azonosít** — gyógyszeranalitikában és reakciókinetikában ez az ipari alapmódszer."
      }
    ]
  },

  "q-137": {
    blocks: [
      {
        t: "p",
        text: "Az **infravörös (IR) spektrum** a látható fény és a mikrohullámok közötti **`4000–400 cm⁻¹`** hullámszámtartományban (2,5–25 μm; 47,7–4,77 kJ/mol) alakul ki, amikor a molekula IR-fotonokat nyel el (MolVil_22 · 21–24. dia). Az infravörös sugárzás a molekulák **rezgési (vibrációs)** és a kisebb energiájú **forgási (rotációs)** állapotait gerjeszti. Mivel egy rezgési átmenethez számos forgási átmenet kapcsolódik, az IR-spektrum nem tűéles vonalakból, hanem **sávokból** áll (a forgási finomszerkezet csak gőzfázisban figyelhető meg)."
      },
      {
        t: "p",
        text: "Két fő rezgéstípust különböztetünk meg: a **vegyértékrezgéseket** (kötéshossz-változás: `ν_s` szimmetrikus, `ν_as` aszimmetrikus) és a **deformációs rezgéseket** (kötésszög-változás: `β` síkban, `γ` síkra merőlegesen, `δ` általános). Kvantummechanikai kiválasztási szabály, hogy **csak azok a rezgések IR-aktívak, amelyek során megváltozik a molekula elektromos dipólusmomentuma** — ezért például az `N₂` és `O₂` nem ad IR-sávot."
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért a transzmittanciát (%) ábrázoljuk a hullámszám (`cm⁻¹`) függvényében?** (1) A **hullámszám** (`ν̃ = 1/λ`) egyenesen arányos a foton energiájával (**`E = h·c·ν̃`**), így a skála lineáris az energiára nézve, szemben a hullámhosszal (`λ`), ahol fordított lenne az arány. (2) A **transzmittancia** (`T = I/I₀ · 100%`) a mintán áthaladó fény hányadát mutatja: 100%-nál nincs elnyelés, az elnyelési sávok pedig jól áttekinthető, lefelé mutató csúcsokként (erős, közepes, gyenge, éles vagy széles sávként) jelennek meg."
      }
    ]
  },

  "q-138": {
    blocks: [
      {
        t: "p",
        text: "A középső IR-spektrumot (`4000–400 cm⁻¹`) két alapvetően eltérő diagnosztikai szerepű tartományra osztjuk (MolVil_22 · 23., 27–31. dia). A **`4000–1300 cm⁻¹` közötti csoportrezgési tartomány** sávjai egy-egy konkrét két- vagy háromatomos kötéshez, azaz **funkciós csoporthoz** rendelhetők hozzá (Hooke-törvény: `ν̃ = (1/2πc)·√(f/μ)`). Ide tartoznak az `X–H` nyújtások (`~3600–2850 cm⁻¹`: `O–H`, `N–H`, `C–H`), a hármas kötések és kumulének (`2400–2100 cm⁻¹`: `C≡N`, `C≡C`), valamint a kettős kötések (`1850–1400 cm⁻¹`: `C=O`, `C=C`, `NO₂`). **Tehát a csoportrezgési tartomány (4000–1300 cm⁻¹) szolgál a funkciós csoportok közvetlen azonosítására** (jelenlétük vagy hiányuk igazolására)."
      },
      {
        t: "p",
        text: "Ezzel szemben az **`1300–800 cm⁻¹` (tágabban `1300–400 cm⁻¹`) közötti ujjlenyomat-tartomány** az egész molekulaváz csatolt `C–C`, `C–O`, `C–N` vegyértékrezgéseit és a szénváz deformációs rezgéseit tartalmazza. Mivel ezek az alaprezgések a molekula szinte minden atomját érintik, a sávok összetett, sűrű mintázatot alkotnak, amely két különböző (akár azonos funkciós csoportú izomer) vegyületnél sosem egyezik meg. Külön hasznosak alatta (`800–690 cm⁻¹`) az aromás `γ(C–H)` sávok, amelyek az orto/meta/para szubsztitúciót mutatják."
      },
      {
        t: "example",
        title: "Funkciós csoport vs. ujjlenyomat a gyakorlatban",
        steps: [
          "1-Butanol és 2-butanol egyaránt ad széles `O–H` sávot `~3350 cm⁻¹`-nél és `sp³ C–H` sávot `3000–2850 cm⁻¹`-nél (csoportrezgési tartomány → mindkettő alkohol).",
          "A két izomert a `1300–800 cm⁻¹` ujjlenyomat-tartomány (pl. a `C–O` nyújtás pontos helye és a vázrezgések mintázata) választja el egyértelműen adatbázis-összevetéssel."
        ]
      }
    ]
  },

  "q-139": {
    blocks: [
      {
        t: "p",
        text: "A **tömegspektrometria (MS)** alapelve, hogy a vizsgált anyag molekuláiból **nagyvákuumban** (`~10⁻⁵ Pa`) töltött részecskéket (ionokat, jellemzően kationokat és gyökkationokat) állítunk elő, majd ezeket **elektromos és/vagy mágneses mezők** segítségével **fajlagos tömegük (`m/z` = tömeg / töltésszám)** szerint szétválasztjuk (MolVil_22 · 33–34., 38. dia). A szétválasztott ionok intenzitásának (ionáramának) `m/z` szerinti folyamatos mérésével kapjuk a vonaldiagram alakú tömegspektrumot, amelyből a pontos molekulatömeg és a fragmensek tömege alapján a molekulaszerkezet is meghatározható."
      },
      {
        t: "ol",
        items: [
          "**Mintabeviteli rendszer**: a minta elpárologtatása vagy kromatográfiás (GC, HPLC) csatolása a nagyvákuumú térbe.",
          "**Ionforrás**: a semleges molekulák ionizálása (pl. EI, CI, FAB, ESI, MALDI) és elektromos térrel való felgyorsítása.",
          "**Analizátor**: az ionforrásból érkező ionok fajlagos tömeg (`m/z`) szerinti szétválasztása (mágneses szektor, kettős fókuszálású HRMS, repülési idő [TOF], kvadrupól [Q], ioncsapda [ITMS] vagy FTICR).",
          "**Detektor**: a becsapódó ionok intenzitásával arányos elektromos jel előállítása (elektronsokszorozó vagy szcintillációs / fotoelektron-sokszorozó).",
          "**Adatfeldolgozó rendszer**: a karakterisztikus tömegspektrum (báziscsúcsra normált vonaldiagram) kirajzolása és könyvtári kiértékelése."
        ]
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért nélkülözhetetlen a nagyvákuum (`~10⁻⁵ Pa`)?** Ha az analizátorban levegőmolekulák lennének, a felgyorsított ionok ütköznének velük, eltérülnének pályájukról, vagy másodlagos reakciókkal elbomlanának, így nem jutnának el a detektorba."
      }
    ]
  },

  "q-140": {
    blocks: [
      {
        t: "p",
        text: "A tömegspektrometriás ionizációs módszereket az ionnak átadott energiatöbblet alapján **kemény** és **lágy** módszerekre osztjuk (MolVil_22 · 39–43. dia). A **kemény ionizáció** legfontosabb példája az **elektronütközéses ionizáció (EI)**: a gázfázisú mintát `50–75 eV` (szabványosan 70 eV) energiájú elektronnyalábbal ütköztetjük (`M + e⁻ → M•⁺ + 2 e⁻`). Mivel a szerves molekulák ionizációs energiája csupán `8–12 eV`, a hatalmas energiatöbblet **jelentős fragmentációt** vált ki. Ennek előnye a jelgazdag, ujjlenyomatszerű spektrum (kis, illékony molekulák szerkezetfelderítése, GC-MS), hátránya viszont, hogy a molekulaion (`M•⁺`) gyakran elbomlik, és termikusan érzékeny nagy molekulák nem mérhetők."
      },
      {
        t: "p",
        text: "A **lágy ionizációs módszerek** (pl. **ESI** — elektroporlasztás, **MALDI** — mátrix-asszisztált lézerdeszorpció, valamint CI és FAB) minimális energiatöbblettel, elpárologtatási hőbomlás nélkül képeznek ionokat (tipikusan `[M+H]⁺` vagy többszörös töltésű `[M+nH]ⁿ⁺` ionokat), így **alig okoznak fragmentációt**, a molekula egyben marad."
      },
      {
        t: "table",
        caption: "Kemény (EI) vs. lágy (ESI, MALDI) ionizáció összehasonlítása (MolVil_22 · 40–43. dia)",
        head: ["Szempont", "EI (kemény)", "ESI (lágy)", "MALDI (lágy)"],
        rows: [
          ["Fázis / elv", "Gázfázis (25–400 °C), 70 eV elektronok", "Oldat porlasztása nagyfeszültséggel, szárítógáz", "Szilárd mátrix + UV-lézer fotodeszorpció"],
          ["Fragmentáció", "Erős, jelgazdag spektrum", "Minimális / nincs", "Minimális / nincs"],
          ["Alkalmazási kör", "Kis, illékony szerves molekulák (GC-MS)", "Termikusan érzékeny makromolekulák **~200 kDa**-ig (LC-MS)", "Fehérjék, biológiai makromolekulák, proteomika **~500 kDa**-ig"]
        ]
      }
    ]
  },

  "q-141": {
    blocks: [
      {
        t: "p",
        text: "A **molekulaion (`M•⁺`)** egységnyi pozitív töltésű gyökkation, amely a vizsgált semleges molekulából **egyetlen vegyértékelektron leadásával** keletkezik (`M + e⁻ → M•⁺ + 2 e⁻`, MolVil_22 · 36., 40. dia). Tömegszáma megegyezik a molekula pontos molekulatömegével, így a spektrum legnagyobb `m/z` értékű fő csúcsa (az izotópcsúcsokat leszámítva). A **töredékion (`m⁺`)** ezzel szemben a molekulaionból az ionbomlás (**fragmentáció**) során kötésfelhasadással és/vagy átrendeződéssel keletkező kisebb tömegű töltött részecske (lehet páros elektronú kation, pl. `AB⁺`, vagy új gyökkation, pl. `AB•⁺`)."
      },
      {
        t: "p",
        text: "Az **ionizációs energia (IE)** az a minimális energia (szerves molekuláknál jellemzően **`8–12 eV`**), amely éppen fedezi egy elektron kilépését a semleges molekulából, vagyis az `M•⁺` molekulaion kialakulását. A **megjelenési energia (AE)** az a minimális energia, amely egy adott `m⁺` töredékion keletkezéséhez és a spektrumban való megjelenéséhez szükséges."
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért mindig nagyobb a megjelenési energia az ionizációs energiánál (`AE > IE`)?** Mert a töredékion létrejöttéhez nemcsak el kell távolítani egy elektront a molekulából (`IE`), hanem ezen felül fel kell hasítani legalább egy kovalens kémiai kötést is (és esetleg átrendeződési aktiválási gátat is le kell küzdeni). Például metánnál `IE(CH₄•⁺) ≈ 12,6 eV`, míg a `CH₃⁺` töredékion megjelenési energiája `AE ≈ 14,3 eV`."
      }
    ]
  },

  "q-142": {
    blocks: [
      {
        t: "p",
        text: "Az **izotópcsúcsok** a molekulaion (`M•⁺`) és a töredékionok mellett `M+1`, `M+2` (esetleg `M+4`) tömegegységgel nagyobb `m/z` értéknél megjelenő kísérőcsúcsok (MolVil_22 · 37. dia). Fizikai eredetük, hogy a kémiai elemek a természetben többféle tömegszámú, stabil izotóp keverékeként fordulnak elő, és a tömegspektrométer nem átlagolt atomtömeget, hanem az egyes izotopomerek pontos tömegét méri külön-külön."
      },
      {
        t: "ul",
        items: [
          "**Szén (`¹²C` 98,9%, `¹³C` 1,1%)**: minden szénatom `~1,1%`-kal növeli az **`M+1`** csúcs relatív intenzitását `M`-hez képest. Így az `(M+1)/M` arányból megbecsülhető a molekula szénatomszáma (`n_C ≈ I(M+1) / [1,1% · I(M)]`).",
          "**Klór (`³⁵Cl` 75,8%, `³⁷Cl` 24,2%)**: 1 db klóratom esetén rendkívül jellegzetes **`M : (M+2) ≈ 3 : 1`** intenzitásarány jelenik meg (2 db Cl esetén `9 : 6 : 1` az `M, M+2, M+4` csúcsokra).",
          "**Bróm (`⁷⁹Br` 50,7%, `⁸¹Br` 49,3%)**: 1 db brómatom esetén közel egyforma magasságú **`M : (M+2) ≈ 1 : 1`** ikercsúcs látható (pl. 1-brómbután: `m/z = 136` és `138` azonos intenzitással; 2 db Br esetén `1 : 2 : 1`).",
          "**Kén (`³²S` 95%, `³⁴S` 4,2%)**: a szokásosnál jóval nagyobb, **`~4,4%`-os `M+2`** csúcs utal egy kénatom jelenlétére."
        ]
      },
      {
        t: "callout",
        kind: "tip",
        text: "Az izotópcsúcsok a töredékionokon is megmaradnak, amíg a halogénatom a töredékben van — ha egy `M − 79` vagy `M − 81` hasadás után eltűnik az `1 : 1` ikercsúcs, az közvetlenül igazolja, hogy a brómatom lépett ki!"
      }
    ]
  },

  "q-143": {
    blocks: [
      {
        t: "p",
        text: "Az egyszeres fókuszálású (csak mágneses szektoros) analizátorban az ionforrásból kilépő, azonos `m/z`-jű ionok kinetikus energiája kissé szóródik, ezért a mágneses térben eltérő sugarú körpályán haladnak, ami kiszélesíti a csúcsokat és rontja a felbontást (`R_s ≈ 1000–2000`, MolVil_22 · 48–50. dia). A **kettős fókuszálású mágneses analizátor (HRMS)** ezt úgy küszöböli ki, hogy a mágneses szektor (`B`) elé egy **elektromos szektort (`E`)** kapcsol: az elektromos tér a kinetikus energia szerint szűri és fókuszálja az ionnyalábot, a mágneses tér pedig irányra és fajlagos tömegre (`m/z = r²B² / 2U`) fókuszál. Így **`R_s = m / Δm = 10⁴–10⁵`** nagy felbontóképesség érhető el."
      },
      {
        t: "p",
        text: "A **nagy felbontóképesség (HRMS)** döntő jelentősége, hogy lehetővé teszi a **pontos elemi összetétel (összegképlet)** meghatározását egyetlen tömegmérésből (51–53. dia). A magkötési energia (tömegdefektus) miatt a `¹²C = 12,0000` kivételével az izotópok pontos tömege eltér az egész számtól: **`¹H = 1,0078`**, **`¹⁴N = 14,003`**, **`¹⁶O = 15,995`**. Így az azonos nominális tömegszámú, de különböző összegképletű ionok pontos tömege megkülönböztethető."
      },
      {
        t: "example",
        title: "Nominális m/z = 30 és m/z = 321 szétválasztása HRMS-sel (MolVil_22 · 51–53. dia)",
        steps: [
          "`m/z = 30` esetén: `C₂H₆ = 30,046950`, `CH₂O = 30,010565`, `NO = 29,997989`. A `CH₂O` és `NO` szétválasztásához `R_s = 30 / 0,012576 ≈ 2400` szükséges.",
          "`m/z = 321` esetén: `C₂₁H₂₃NS = 321,155122` és `C₂₄H₁₉N = 321,151750` szétválasztásához már **`R_s ≈ 95 000`** kell — ezt csak kettős fókuszálású HRMS vagy FTICR képes megoldani."
        ]
      }
    ]
  },

  "q-144": {
    blocks: [
      {
        t: "p",
        text: "Elektronütközéses ionizációban (EI, 70 eV) a keletkező `ABC•⁺` molekulaion nagy belső energiatöbblettel bír, amelyet a nagyvákuumban lejátszódó **monomolekuláris bomlási (fragmentációs) folyamatokkal** ad le (MolVil_22 · 55–58. dia). A fő bomlási csatornák: (1) **egyszerű kötéshasadás** (`ABC•⁺ → AB⁺ + C•` vagy `AB• + C⁺`), amelyből egy **páros elektronú kation** (ezt detektáljuk) és egy semleges gyök keletkezik; (2) **átrendeződéssel járó bomlás** (`ABC•⁺ → AB•⁺ + C`), ahol egy **új gyökkation** és egy stabilis semleges molekula (pl. `H₂O`, `CO`, `C₂H₄`) keletkezik; (3) **izomerizáció** (`ABC•⁺ → ACB•⁺`)."
      },
      {
        t: "ul",
        items: [
          "**σ-hasadás és α-hasadás**: a heteroatom vagy karbonilcsoport melletti α-kötés hasadása kiemelten kedvezményezett, mert a keletkező karbokationt vagy oxónium/acílium-iont a szomszédos nemkötő elektronpár rezonanciával stabilizálja.",
          "**McLafferty-átrendeződés**: γ-hidrogént tartalmazó karbonilvegyületeknél (aldehidek, ketonok, észterek) hattagú ciklikus átmeneti állapoton át egy H-atom a karbonil-oxigénre vándorol, miközben semleges alkén (pl. etén, 28 Da) lép ki, és egy stabilis páros tömegű enol gyökkation marad vissza.",
          "**Gyakori semleges vesztések**: `M−15` (`CH₃`), `M−17` (`OH/NH₃`), `M−18` (`H₂O`), `M−28` (`CO/C₂H₄`), `M−29` (`CHO/C₂H₅`), `M−44` (`CO₂`), `M−45` (`COOH`)."
        ]
      },
      {
        t: "example",
        title: "2-Metilbután-1-al (M = 86) fő fragmensei (MolVil_22 · 56–57. dia)",
        steps: [
          "α-hasadással két kation jön létre: **`m/z = 57`** (`[CH₃CH₂CH(CH₃)]⁺`, szek-butil-kation, báziscsúcs) és **`m/z = 29`** (`HCO⁺`).",
          "McLafferty-átrendeződéssel etén (`28 Da`) kilépése mellett **`m/z = 58`** (`[CH₃CH=CHOH]•⁺`) enol gyökkation keletkezik."
        ]
      }
    ]
  },

  "q-145": {
    blocks: [
      {
        t: "p",
        text: "A **báziscsúcs** a tömegspektrum **legintenzívebb csúcsa**, amelynek intenzitását definíció szerint **100%-nak** tekintjük, és a spektrum összes többi csúcsának relatív intenzitását ehhez viszonyítva adjuk meg — az így normált ábrát nevezzük **karakterisztikus tömegspektrumnak** (MolVil_22 · 36–37. dia). Fontos, hogy EI-spektrumban a báziscsúcs legtöbbször **nem a molekulaion**, hanem a fragmentáció során legnagyobb valószínűséggel képződő, legstabilabb töredékion."
      },
      {
        t: "p",
        text: "Az olyan intenzív, kis tömegű fragmensek, mint az **`m/z = 41` (`C₃H₅⁺`, allilkation)** vagy az **`m/z = 77` (`C₆H₅⁺`, fenilkation)** azért jelennek meg kiemelkedően nagy intenzitással (gyakran báziscsúcsként), mert a bomlási reakciók mindig a **termodinamikailag legstabilabb ionok** (rezonancia-stabilizált, aromás vagy tercier kationok) képződése felé haladnak (MolVil_22 · 58. dia). Jelenlétük közvetlen szerkezeti ujjlenyomatként azonosít egész molekularészeket:"
      },
      {
        t: "ul",
        items: [
          "`m/z = 41` (`C₃H₅⁺`, allilkation): telítetlen vagy elágazó alkilláncokra jellemző.",
          "`m/z = 77` (`C₆H₅⁺`, fenilkation) és `m/z = 78` (`C₆H₆•⁺`): monoszubsztituált benzolgyűrű biztos jele (gyakran `m/z = 91` aromás tropíliumkationnal együtt benzilszármazékoknál).",
          "További jellegzetes stabilis ionok a 58. diáról: `31` (`CH₂OH⁺`, primer alkohol), `45` (`COOH⁺`, `C₂H₄OH⁺`), `60` (`CH₃COOH•⁺`), `149` (`(ftálsavanhidrid+H)⁺`, ftalát-szennyezés)."
        ]
      }
    ]
  },

  "q-146": {
    blocks: [
      {
        t: "p",
        text: "Egy atommag pontosan akkor **NMR-aktív**, ha saját **magspin-kvantumszáma nem nulla (`I ≠ 0`)** (MolVil_23 · 10–11. dia). Csak `I ≠ 0` esetén rendelkezik a mag `P = (h / 2π) · √(I(I+1))` spinmomentummal és ezzel arányos **`μ = γ·P`** mágneses dipólusmomentummal, amely kölcsönhatásba léphet a külső `B₀` mágneses térrel. Az `I` értéke a magot felépítő protonok (`Z`) és neutronok (`N`) számának párosságától függ:"
      },
      {
        t: "table",
        caption: "NMR-aktivitás a proton- és neutronszám függvényében (MolVil_23 · 10. dia)",
        head: ["Protonszám", "Neutronszám", "Spinkvantumszám (I)", "NMR-aktivitás", "Példák"],
        rows: [
          ["Páros", "Páros", "`I = 0`", "**NMR-inaktív**", "`¹²C`, `¹⁶O`, `³²S`"],
          ["Páratlan", "Páratlan", "Egész (`I = 1, 2, 3...`)", "NMR-aktív (kvadrupól)", "`¹⁴N` (`I=1`), `²H` (`I=1`)"],
          ["Egyik páros", "Másik páratlan", "Félegész (`I = 1/2, 3/2...`)", "NMR-aktív (`I=1/2` ideális!)", "`¹H`, `¹³C`, `¹⁵N`, `¹⁹F`, `³¹P`"]
        ]
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért az `I = 1/2` magok a legalkalmasabbak nagy felbontású NMR-re?** Az `I = 1/2` magok töltéseloszlása gömbszimmetrikus (nincs elektromos kvadrupólmomentumuk), így lassan relaxálnak és rendkívül éles rezonanciavonalakat adnak. Ezzel szemben az `I ≥ 1` magok (pl. `¹⁴N`) kvadrupól-relaxációja kiszélesíti a jeleket."
      }
    ]
  },

  "q-147": {
    blocks: [
      {
        t: "p",
        text: "Az NMR spektroszkópia fizikai alapja a nem nulla spinű (`I ≠ 0`) atommagok mágneses momentumának viselkedése állandó (`B₀`) és rádiófrekvenciás (`B₁`) mágneses térben (MolVil_23 · 12–15. dia). Külső `B₀` tér távollétében a magspinek irányai véletlenszerűek és azonos energiájúak. A `z`-irányú **`B₀` állandó mágneses tér bekapcsolásakor** két jelenség lép fel: (1) **iránykvantálás** — a mágneses momentum `z`-komponense csak `2I + 1` diszkrét értéket vehet fel (`I = 1/2` esetén két Zeeman-energiaszint: alacsonyabb energiájú `α` [`m = +1/2`, ↑] és magasabb energiájú `β` [`m = −1/2`, ↓], amelyek között **`ΔE = (h / 2π) · γ · B₀`**); (2) **Larmor-precesszió** — a mágneses momentumok pörgettyűként kúp mentén keringenek `B₀` körül, `ω = γ·B₀` körfrekvenciával."
      },
      {
        t: "p",
        text: "A termikus egyensúlyban az `α` szint enyhe Boltzmann-többlettel bír (`N_β/N_α = e^(−ΔE/kT)`), ami eredő `z`-irányú makroszkopikus mágnesezettséget hoz létre. Amikor `B₀`-ra merőlegesen a rezonanciafeltételt (`h·ν₀ = ΔE`) kielégítő **`B₁` változó rádiófrekvenciás teret** (`B₀ >> B₁`) kapcsolunk be: egy **90°-os impulzus** az `xy`-síkba fordítja a mágnesezettséget — azaz **kiegyenlíti az α és β szintek betöltöttségét, és fáziskoherenciát hoz létre** a spinek között (a 180°-os impulzus invertálja a populációkat)."
      },
      {
        t: "p",
        text: "Az impulzus megszűnése után a koherensen precesszáló `xy`-mágnesezettség relaxálódik, miközben a vevőtekercsben csillapodó váltakozó feszültséget, úgynevezett **FID (Free Induction Decay)** időfüggő jelet indukál. Ebből **Fourier-transzformációval (FT)** kapjuk meg a frekvenciafüggő NMR-spektrumot."
      }
    ]
  }
};

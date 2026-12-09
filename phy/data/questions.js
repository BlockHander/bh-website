export const EXAM_QUESTIONS = [
  // 20 Igaz/Hamis a Fizika-2.-Zh-gyakorlás.pdf (1. feladat a–t)
  {
    id: "pq-01",
    index: 1,
    moduleId: "egyenaram",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (a) Párhuzamos kapcsolás esetén a vezetőképességek összeadódnak.",
    coreIdea: "IGAZ — párhuzamos kapcsolásban a feszültség közös, az áramok összeadódnak, így Ge = G₁ + G₂.",
    explanation: "Párhuzamosan kapcsolt ellenállásokon ugyanaz az U feszültség esik, miközben a főág árama eloszlik: I = I₁ + I₂. Mivel G = I/U = 1/R (képletek2), osztva U-val kapjuk: Ge = G₁ + G₂.",
    example: "Ha R₁ = 10 Ω (G₁ = 0,1 S) és R₂ = 20 Ω (G₂ = 0,05 S) párhuzamos, akkor Ge = 0,15 S → Re = 1/0,15 = 6,67 Ω.",
    examTip: "Soros kapcsolásnál az ellenállások (Re = R₁+R₂), párhuzamosnál a vezetőképességek (1/Re = 1/R₁+1/R₂) adódnak össze."
  },
  {
    id: "pq-02",
    index: 2,
    moduleId: "egyenaram",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (b) Ha egy ellenálláson nem folyik áram, akkor a feszültség a két kivezetése között bármekkora lehet.",
    coreIdea: "HAMIS — Ohm törvénye (R = U/I → U = I·R) szerint ha I = 0 és R véges, akkor U kötelezően 0 V.",
    explanation: "Egy valós, véges R értékű ellenállásra mindig érvényes Ohm törvénye: U = I·R. Ha az áram I = 0, akkor U = 0·R = 0 V. Bármekkora feszültség csak szakadáson (R = ∞) vagy ideális kondenzátoron eshet nulla áram mellett.",
    example: "Feszültségosztóban vagy Thévenin-feladatnál (6. feladatsor 9. feladat) a terheletlen ág ellenállásán (R₂, ahol I = 0) a feszültségesés mindig pontosan 0 V.",
    examTip: "Ne keverd össze az ellenállást a szakadással vagy az egyenáramon feltöltött kondenzátorral!"
  },
  {
    id: "pq-03",
    index: 3,
    moduleId: "egyenaram",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (c) Adott ellenálláson az elektromos teljesítmény egyenesen arányos az ellenálláson átfolyó árammal.",
    coreIdea: "HAMIS — a képletlapon P = I²·R szerepel, tehát adott R mellett a teljesítmény az áram NÉGYZETÉVEL arányos.",
    explanation: "Adott R állandó mellett P = U·I és U = I·R összevonásából P = I²·R adódik. Ha az áram kétszeresére nő, az ellenálláson disszipált hőteljesítmény négyszeresére emelkedik.",
    example: "10 Ω-on 1 A áramnál P = 10 W; 2 A áramnál P = 2²·10 = 40 W (és ezért csökkentjük az áramot nagyfeszültségű átvitellel!).",
    examTip: "Akkor lenne egyenesen arányos I-vel, ha U lenne állandó (P = U·I), de adott R-en U maga is nő I-vel."
  },
  {
    id: "pq-04",
    index: 4,
    moduleId: "egyenaram",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (d) Ideális áramgenerátor belső ellenállása végtelen.",
    coreIdea: "IGAZ — az ideális áramforrás árama független a terheléstől, tehát párhuzamos belső ellenállása R_b = ∞.",
    explanation: "Egy valós áramgenerátor egy ideális I₀ áramforrásból és vele párhuzamos R_b belső ellenállásból áll. Ha R_b → ∞, akkor semmi áram nem szivárog el házon belül, a kimenetre mindig pontosan I₀ jut. (Ezzel szemben az ideális feszültségforrás soros belső ellenállása 0 Ω!)",
    example: "Szuperpozíciónál ezért helyettesítjük a kikapcsolt áramforrást szakadással (∞ ellenállás), a feszültségforrást pedig rövidzárral (0 Ω).",
    examTip: "2024 ZH 1a pontosan az inverzét kérdezte: 'Ideális feszültségforrás belső ellenállása végtelen' → HAMIS (0 Ω)!"
  },
  {
    id: "pq-05",
    index: 5,
    moduleId: "egyenaram",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (e) Akkor érhető el legnagyobb hatásfok, ha a terhelő ellenállás megegyezik a generátor belső ellenállásával.",
    coreIdea: "HAMIS — R_t = R_b esetén a leadott TELJESÍTMÉNY maximális (η = 50%), a HATÁSFOK viszont R_t ≫ R_b esetén tart 100%-hoz.",
    explanation: "Soros belső ellenállás mellett a hatásfok η = P_t / P_össz = (I²R_t) / (I²(R_t + R_b)) = R_t / (R_t + R_b). Ez szigorúan növekszik R_t növelésével! R_t = R_b-nél (teljesítményillesztés) a hatásfok pontosan 50%.",
    example: "Ha R_b = 1 Ω és R_t = 1 Ω, η = 50%. Ha R_t = 99 Ω, η = 99%!",
    examTip: "Klasszikus ZH beugratós kérdés: teljesítményillesztés ≠ maximális hatásfok!"
  },
  {
    id: "pq-06",
    index: 6,
    moduleId: "valtakozaram",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (f) A kondenzátor impedanciája a frekvenciával egyenesen arányos.",
    coreIdea: "HAMIS — X_C = 1/(ωC) = 1/(2πfC), tehát a frekvenciával FORDÍTOTTAN arányos.",
    explanation: "A képletlapon X_C = −1/(ωC) szerepel. Alacsony frekvencián (ω → 0) a kondenzátor impedanciája végtelenhez tart (szakadás egyenáramnak), míg nagy frekvencián nullához tart (átengedi a jelet). A tekercs (X_L = ωL) arányos egyenesen a frekvenciával.",
    example: "Ha a frekvenciát megduplázzuk, a kondenzátor |X_C| reaktanciája a felére csökken.",
    examTip: "Figyelj a feszültség- és áramfüggésre: i = C·du/dt → gyorsabb változás (nagyobb f) nagyobb áramot ad, azaz KISEBB impedanciát."
  },
  {
    id: "pq-07",
    index: 7,
    moduleId: "valtakozaram",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (g) A rezonanciafrekvencián a soros RLC kapcsolás impedanciája minimális.",
    coreIdea: "IGAZ — ω₀ = 1/√(LC) mellett X_L = X_C, így |Z| = √(R² + 0²) = R, ami a lehetséges minimum.",
    explanation: "Soros RLC impedancia nagysága |Z| = √(R² + (ωL − 1/(ωC))²). Mivel a négyzet tag ≥ 0, a minimum ott van, ahol ωL = 1/(ωC) (Thomson-képlet). Ekkor |Z| = R.",
    example: "Ha R = 80 Ω, rezonancián |Z| = 80 Ω (és az áram maximális!).",
    examTip: "Vigyázz a 2024 ZH 1b csapdájára: 'a rezonanciafrekvencián az impedancia NULLA' → HAMIS, mert R megmarad!"
  },
  {
    id: "pq-08",
    index: 8,
    moduleId: "magnesseg",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (h) Csak a változó áram hoz létre mágneses teret, az egyenáram nem.",
    coreIdea: "HAMIS — az állandó egyenáram is kelt állandó mágneses teret (B = μ₀I/(2πr)).",
    explanation: "Mind a Biot–Savart-, mind az Ampère-törvény megmutatja, hogy minden I áramerősség (ha állandó is!) mágneses teret hoz létre maga körül. Időben változó mágneses tér csak az INDUKÁLT feszültséghez (Faraday-törvény) kell.",
    example: "Egy 1 A egyenárammal táplált szolenoid vagy körhurok állandó mágnesként viselkedik.",
    examTip: "Ne keverd össze a mágneses tér létrehozását (elég az I ≠ 0) az elektromágneses indukcióval (kell a dΦ/dt ≠ 0)!"
  },
  {
    id: "pq-09",
    index: 9,
    moduleId: "magnesseg",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (i) Áramjárta vezetők között az áramokkal egyenesen arányos erő hat.",
    coreIdea: "IGAZ — két párhuzamos vezető között F/l = μ₀·I₁·I₂ / (2πd), ami mindkét árammal egyenesen arányos.",
    explanation: "Az I₁ áram keltette B₁ = μ₀I₁/(2πd) mágneses tér az I₂ áramú második vezetőre F = B₁·I₂·l = (μ₀·I₁·I₂·l)/(2πd) Lorentz-erőt fejt ki. Tehát az erő mind I₁-gyel, mind I₂-vel egyenesen arányos.",
    example: "Ha megduplázzuk I₁-et, az erő kétszeres lesz; ha mindkettőt megduplázzuk, négyszeres.",
    examTip: "Ez a kérdés a 2024 ZH 1c-ben szóról szóra visszaköszönt!"
  },
  {
    id: "pq-10",
    index: 10,
    moduleId: "magnesseg",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (j) Az indukált feszültség mindig segíti az őt létrehozó folyamatot.",
    coreIdea: "HAMIS — Lenz törvénye (ε = −dΦ/dt) miatt az indukált feszültség mindig AKADÁLYOZZA az őt létrehozó fluxusváltozást.",
    explanation: "Ha segítené a változást, önmagát erősítő folyamatként végtelen energiát hozna létre a semmiből, ami sértené az energiamegmaradást. A Faraday-törvény negatív előjele fejezi ki az akadályozó (Lenz-) jelleget.",
    example: "Ha egy mágnest közelítünk egy tekercshez, az indukált áram olyan mágneses pólust kelt, amely taszítja (fékezi) a közelítő mágnest.",
    examTip: "Mindig keresd a 'segíti' vs 'akadályozza / gátolja' szópárt!"
  },
  {
    id: "pq-11",
    index: 11,
    moduleId: "optika",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (k) Az optikailag sűrűbb közegben a fény frekvenciája nagyobb lesz.",
    coreIdea: "HAMIS — közegváltáskor a frekvencia (f) VÁLTOZATLAN marad; a terjedési sebesség és a hullámhossz csökken.",
    explanation: "A képletlapon n = c/v = λ₀/λ₁ és λ = c/f. Egy foton energiája E_f = h·f csak a forrástól függ, nem a közegtől. Sűrűbb közegben (n > 1) v = c/n kisebb, ezért λ₁ = λ₀/n rövidebb, hogy v/λ₁ = f állandó maradjon.",
    example: "Az 532 nm-es zöld lézer vízben (n=1,33) 400 nm hullámhosszúvá rövidül, de frekvenciája továbbra is 5,64·10¹⁴ Hz!",
    examTip: "Ez a kérdés szintén szó szerint szerepelt a 2024 ZH 1d-ben!"
  },
  {
    id: "pq-12",
    index: 12,
    moduleId: "optika",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (l) Optikailag sűrűbb közegbe érve a fénysugár a beesési merőlegeshez törik.",
    coreIdea: "IGAZ — Snellius–Descartes-törvényből (n₁·sin α = n₂·sin β): ha n₂ > n₁, akkor sin β < sin α, tehát β < α.",
    explanation: "Levegőből (n₁ ≈ 1) vízbe vagy üvegbe (n₂ > 1) lépve a hullámfront lelassul, ezért a beesési merőlegeshez közelebb hajlik (kisebb törési szög). Ritkább közegbe lépve távolodik tőle (teljes visszaverődés lehetősége!).",
    example: "Levegőből 30°-kal vízbe (n=1,33) érkező fény β = 22,08°-kal halad tovább.",
    examTip: "Mindig emlékezz: sűrűbb → merőlegesHEZ; ritkább → merőlegesTŐL."
  },
  {
    id: "pq-13",
    index: 13,
    moduleId: "optika",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (m) A törésmutató általában függ a fény frekvenciájától.",
    coreIdea: "IGAZ — ez a diszperzió jelensége, emiatt bontja a prizma fehér fényt szivárványra és okoz kromatikus aberrációt.",
    explanation: "Üvegben és vízben a rövidebb hullámhosszú (nagyobb frekvenciájú) kék fény törésmutatója kissé nagyobb, mint a vörösé (pl. N-BK7 üveg: n₄₀₀ = 1,53 vs n₆₅₀ = 1,515).",
    example: "Ezért lesz egy domború lencse fókusztávolsága rövidebb kék fényre, mint vörösre (2024 ZH 3c!).",
    examTip: "A 'vákuumtól' eltérő közegek diszperzívek — csak vákuumban c állandó minden frekvencián."
  },
  {
    id: "pq-14",
    index: 14,
    moduleId: "optika",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (n) A virtuális kép egy ernyőre leképeződik, a szemünkkel azonban közvetlenül nem láthatjuk, csak egy lencsén keresztül.",
    coreIdea: "HAMIS — pont fordítva: a virtuális kép ernyőre NEM képezhető le (nem metszik egymást a sugarak), de szemünkkel láthatjuk!",
    explanation: "A 9. előadás 10. diája explicit hangsúlyozza: a virtuális képet a szemünkkel (vagy más képalkotó eszközzel, amely tartalmaz gyűjtőlencsét a retinára vetítéshez) tudjuk érzékelni, de egy ernyőt odatéve nem jön létre rajta kép.",
    example: "A síktükörben vagy a nagyító alatt látott egyenes állású kép virtuális: látjuk, de papírlapra nem vetíthető ki.",
    examTip: "2024 ZH 1e-ben is megjelent! Jegyezd meg: ernyőn = VALÓDI (k > 0); csak szemmel/lencsével = VIRTUÁLIS (k < 0)."
  },
  {
    id: "pq-15",
    index: 15,
    moduleId: "optika",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (o) Minél kisebb résen halad át a fény, annál keskenyebb fénynyalábot kapunk a rés másik oldalán távol elhelyezett ernyőn.",
    coreIdea: "HAMIS — diffrakció miatt (a·sin θ = λ) minél KISEBB a rés, annál SZÉLESEBB lesz a fényfolt az ernyőn!",
    explanation: "A Huygens–Fresnel-elv szerint az a szélességű résen áthaladó hullám első sötét minimuma sin θ = λ/a szögben van. Ha csökkentjük a-t, növekszik θ, vagyis a nyaláb annál jobban kiszélesedik (elhajlik).",
    example: "Ezért nem látjuk éles pontnak a lézert egy hajszálvékony rés mögött, hanem széles csíkot kapunk.",
    examTip: "Fordított arányosság: keskeny rés → széles elhajlás."
  },
  {
    id: "pq-16",
    index: 16,
    moduleId: "optika",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (p) Polarizált fény a természetben nem fordul elő, csak mesterségesen állíthatjuk elő.",
    coreIdea: "HAMIS — a természetben is gyakori (pl. vízfelszínről visszavert fény Brewster-szög környékén, és az égbolt szórt fénye).",
    explanation: "Amikor a Nap természetes (polarizálatlan) fénye levegőmolekulákon szóródik vagy vízről/üvegről verődik vissza, részben vagy (Brewster-szögnél, tan α_B = n) teljesen síkpolarizálttá válik.",
    example: "A polarizált horgász-napszemüveg pontosan a vízfelületről visszaverődő vízszintesen polarizált csillogást szűri ki.",
    examTip: "A természetben előforduló polarizált fényre több állatfaj (pl. méhek) tájékozódása is épül."
  },
  {
    id: "pq-17",
    index: 17,
    moduleId: "felvezetok",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (q) Tiszta félvezetőkben a tiltott sáv mérete akkora, hogy szobahőmérsékleten rossz vezetők.",
    coreIdea: "IGAZ — a tiltott sáv ~1 eV (pl. Si ~1,1 eV), míg szobahőn k_B·T ≈ 0,026 eV, így kevés elektron jut át a vezetési sávba.",
    explanation: "Abszolút nulla fokon a tiszta félvezető teljesen szigetelő. Szobahőmérsékleten ugyan néhány elektron termikus gerjesztéssel átugrik a tiltott sávon, de koncentrációjuk sok nagyságrenddel kisebb, mint a fémekben, ezért adalékolás nélkül rossz vezető.",
    example: "Tiszta Si szobahőn alig vezet; melegítve vagy ppm adalékkal drasztikusan javul a vezetőképessége.",
    examTip: "Félvezetők ellenállása hőmérsékletre CSÖKKEN, fémeké NŐ!"
  },
  {
    id: "pq-18",
    index: 18,
    moduleId: "felvezetok",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (r) Az n-típusú félvezetőket olyan anyaggal adalékolták, aminek eggyel több vegyértékelektronja van, mint az adalékolt félvezető kristály atomjainak.",
    coreIdea: "IGAZ — pl. a 4 vegyértékű Si-kristályba 5 vegyértékű As⁵⁺ vagy P donor atomot tesznek → felesleges elektron (negatív töltéshordozó = n).",
    explanation: "A 10. előadás 5. diája szerint az n-típusú adalékolásnál (As⁵⁺) 4 elektron kötést képez a szomszédos Si⁴⁺ atomokkal, az 5. elektron pedig lazán kötött, könnyen a vezetési sávba lép.",
    example: "p-típusnál (B³⁺) eggyel KEVESEBB vegyértékelektron van → pozitív lyuk jön létre.",
    examTip: "n = negatív (donor, +1 elektron); p = pozitív (akceptor, −1 elektron → lyuk)."
  },
  {
    id: "pq-19",
    index: 19,
    moduleId: "felvezetok",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (s) Dióda csak olyan félvezetőből készíthető, amiben az atomok legalább kb. 1%-át teszi ki az adalékolt atomok száma.",
    coreIdea: "HAMIS — az adalékolás jellemzően ppm–tízmilliómod (10⁻⁶ – 10⁻⁴) arányú, 1% már tönkretenné a kristályrácsot és fémes vezetést adna.",
    explanation: "Már egymillió szilíciumatomra jutó 1–100 idegen atom is sokszorosára növeli a töltéshordozó-koncentrációt és tökéletes PN-átmenetet képez. 1% már túl sok.",
    example: "Tipikus adalékkoncentráció ~10¹⁵–10¹⁸ cm⁻³, míg a Si kristály atomi sűrűsége ~5·10²² cm⁻³.",
    examTip: "Ha százalékos (1%+) adalékolást állít egy kérdés a félvezetőknél, szinte biztosan HAMIS."
  },
  {
    id: "pq-20",
    index: 20,
    moduleId: "felvezetok",
    subtopic: "2. ZH gyakorlás · Igaz / Hamis",
    question: "Igaz vagy hamis? (t) A lézerdiódában a spontán emisszió helyett a stimulált emisszió az elsődleges fénykibocsátási mechanizmus.",
    coreIdea: "IGAZ — a LASER (Light Amplification by Stimulated Emission of Radiation) lényege a stimulált emisszió és az optikai rezonátor.",
    explanation: "Míg a hagyományos LED-ben a rekombináció véletlenszerű (spontán emisszió → inkoherens fény), a lézerdiódában a polírozott felületek alkotta rezonátorban egy beérkező foton kényszeríti ki az azonos fázisú, irányú és hullámhosszú második foton kibocsátását.",
    example: "Ezért koherens, éles spektrumú és jól fókuszálható a lézerdióda fénye (10. előadás 12. dia).",
    examTip: "LED = spontán emisszió; Lézerdióda = stimulált emisszió!"
  },
  // Extra valós 2024.12.05 B csoport I/H + kulcs-kérdések
  {
    id: "pq-21",
    index: 21,
    moduleId: "egyenaram",
    subtopic: "2024.12.05 ZH (B csoport) · Igaz / Hamis",
    question: "Igaz vagy hamis? (2024 ZH 1a) Ideális feszültségforrás belső ellenállása végtelen.",
    coreIdea: "HAMIS — az ideális feszültségforrás belső ellenállása 0 Ω; az ideális áramforrásé végtelen.",
    explanation: "Ha a feszültségforrásnak soros R_b belső ellenállása van, akkor U_ki = U₀ − I·R_b. Ahhoz, hogy terheléstől függetlenül mindig U₀-t adjon, R_b = 0 Ω kell legyen.",
    example: "Szuperpozícióban ezért rövidzárral (0 Ω) helyettesítjük a kikapcsolt feszültségforrást.",
    examTip: "Feszültségforrás: R_b = 0; Áramforrás: R_b = ∞; Feszültségmérő: R_b = ∞; Árammérő: R_b = 0."
  },
  {
    id: "pq-22",
    index: 22,
    moduleId: "valtakozaram",
    subtopic: "2024.12.05 ZH (B csoport) · Igaz / Hamis",
    question: "Igaz vagy hamis? (2024 ZH 1b) A rezonanciafrekvencián a soros RLC kapcsolás impedanciája nulla.",
    coreIdea: "HAMIS — rezonancián X_L és X_C ejti ki egymást, így |Z| = R (minimális, de nem nulla!).",
    explanation: "A komplex impedancia Z = R + j(ωL − 1/(ωC)). Thomson-rezonancián (ω₀ = 1/√(LC)) a képzetes rész nulla, de a valós R ellenállás megmarad!",
    example: "Csak ideális (R = 0 Ω) LC rezgőkörben lenne Z = 0, valós RLC-ben Z = R.",
    examTip: "Figyelj a szóhasználatra: 'minimális' = IGAZ, 'nulla' = HAMIS!"
  },
  {
    id: "pq-23",
    index: 23,
    moduleId: "egyenaram",
    subtopic: "Elméleti összefüggések · Képletlap",
    question: "Hogyan működik a Kirchhoff I. és II. törvénye, és mire épül fizikailag?",
    coreIdea: "Kirchhoff I. a töltésmegmaradás (csomópontban ∑I = 0), Kirchhoff II. az energiamegmaradás (zárt hurokban ∑U = 0).",
    explanation: "Egy csomópontban nem halmozódhat fel és nem tűnhet el töltés, ezért a befolyó áramok összege egyenlő a kifolyó áramok összegével. Egy zárt hurok mentén körbeérve a potenciálváltozások összege nulla.",
    example: "Kéttelepes 3-ágú hálózatban (pl. 6. feladatsor 8. vagy 2. ZH 5/C) 1 csomóponti és 2 független hurokegyenlettel mindhárom ágáram egyértelműen kiszámítható.",
    examTip: "Először mindig rajzolj áramirányokat és hurok-körüljárási irányokat, csak utána írd fel az egyenleteket!"
  },
  {
    id: "pq-24",
    index: 24,
    moduleId: "valtakozaram",
    subtopic: "Elméleti összefüggések · Képletlap",
    question: "Mit jelent a vektorábra (fázisdiagram) egy soros RL vagy RC körben, és hogyan számítjuk a fáziseltolódást?",
    coreIdea: "Az áramot vesszük referencia-iránynak (0°); az R feszültsége fázisban van vele, L feszültsége +90°-kal siet, C feszültsége −90°-kal késik.",
    explanation: "Mivel i = C·du/dt és u = L·di/dt, szinuszos gerjesztésre U_R = I·R (valós tengely), U_L = j·I·X_L (+j irány), U_C = −j·I·X_C (−j irány). A teljes feszültség a Pitagorasz-tételből U = √(U_R² + (U_L − U_C)²), így |Z| = √(R² + (X_L − X_C)²).",
    example: "80 Ω-os ellenállás és 60 Ω-os X_C esetén |Z| = √(80² + 60²) = 100 Ω, és tan(φ) = −60/80 → φ = −36,87°.",
    examTip: "3–4–5 (60–80–100) és 5–12–13 (50–120–130) Pitagoraszi számhármasok szinte minden ZH-ban előfordulnak!"
  },
  {
    id: "pq-25",
    index: 25,
    moduleId: "optika",
    subtopic: "Elméleti összefüggések · Képletlap",
    question: "Milyen vastag antireflexiós bevonat szükséges egy lencsére a visszaverődés kioltásához, és miért működik?",
    coreIdea: "A két határfelületről visszaverődő hullámok destruktív interferenciájához d = λ₀ / (4·n_bevonat) vastagság kell.",
    explanation: "Ha a levegő–bevonat (n₂) és a bevonat–üveg (n₁ > n₂ > 1) felületén is ugyanakkora (λ/2) fázisugrás van, akkor az oda-vissza megtett 2·n₂·d optikai útkülönbségnek pontosan λ₀/2-nek kell lennie a kioltáshoz.",
    example: "n₂ = 1,38 (MgF₂) és λ₀ = 550 nm esetén d = 550 / (4·1,38) ≈ 99,6 nm (9. feladatsor 4. feladat).",
    examTip: "Figyelj arra, hogy a közegben mért hullámhossz λ₂ = λ₀/n₂, ezért d = λ₂/4 = λ₀/(4n₂)!"
  }
];

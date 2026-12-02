// AP-style practice, one or two questions per page (keys are page indices, as in PAGES).
// Every number is computed here from model.js; checks.mjs recomputes each answer another way.
import * as M from './model.js';

const p3 = x => ((x < 0 ? '−' : '') + Math.abs(x).toPrecision(3)).replace('.', ',');   // 3 significant figures
const f = (x, n = 2) => ((x < 0 ? '−' : '') + Math.abs(x).toFixed(n)).replace('.', ',');
const G = M.G, rad = d => d * Math.PI / 180, RE = M.EARTH.R, GM = M.GM, m = M.SAT_M;
const B = M.BALL;

// 0 · twice the speed
const AC0 = M.ac(M.V2, B.r);
// 1 · half the string
const T1 = B.m * M.V1 ** 2 / (B.r / 2);
// 2 · a wet road
const MU2 = 0.40, V2MAX = Math.sqrt(MU2 * G * M.CAR.r);
// 3 · the cone at 60°
const TH3 = 60, R3 = M.CONE.L * Math.sin(rad(TH3)), V3 = Math.sqrt(R3 * G * Math.tan(rad(TH3))), T3 = M.CONE.m * G / Math.cos(rad(TH3));
// 4 · the loop's top at 9.0 m/s
const L = M.LOOP, V4 = 9.0, N4 = L.m * (V4 ** 2 / L.r - G);
// 5 · a wider banked curve
const R5 = 40, V5 = Math.sqrt(R5 * G * Math.tan(M.BANK.th));
// 6 · a record turntable
const RPM6 = 100 / 3, R6 = 0.15, V6 = R6 * RPM6 * 2 * Math.PI / 60;
// 7 · g one Earth radius up
const G7 = M.EARTH.g / 4;
// 8 · orbit at 3 R_E
const V8 = Math.sqrt(GM / (3 * RE));
// 9 · an ellipse from 2 R_E to 4 R_E
const RP9 = 2 * RE, RA9 = 4 * RE, VP9 = M.visViva(RP9, (RP9 + RA9) / 2), VA9 = VP9 * RP9 / RA9;
// 10 · the page's ellipse: K at apogee from energy
const KP = 0.5 * m * M.ELL.vp ** 2, UP = M.Ugrav(M.ELL.rp), UA = M.Ugrav(M.ELL.ra), KA = KP + UP - UA;
// 11 · gravity's work from 4 R_E in to 2 R_E; ΔU to 100 km
const W11 = GM * m * (1 / (2 * RE) - 1 / (4 * RE)), H11 = 100e3, DU11 = GM * m * (1 / RE - 1 / (RE + H11)), MGH11 = m * M.EARTH.g * H11;
// 12 · escape from 4 R_E; from a circular orbit at 2 R_E
const VE12 = M.vEsc(4 * RE), R12 = 2 * RE;
const GJ = x => f(x / 1e9, 2);

export const PRACTICE = {
  0: [
    { q: 'A labda állandó sebességgel kering. Merre mutat a gyorsulása?',
      choices: ['a sebesség irányába, a kör érintője mentén', 'a kör középpontja felé', 'a középponttal ellentétes irányba', 'semerre: az állandó sebesség nulla gyorsulást jelent'], answer: 1,
      why: `<p>A sebesség vektormennyiség; iránya folyamatosan a középpont felé fordul, ezért Δ<i>v</i> (és <i>a</i>) is a középpont felé mutat, merőlegesen <i>v</i>-re. Az állandó <b>sebességnagyság</b> azt jelenti, hogy <i>a</i>-nak nincs <i>v</i> irányú komponense, nem pedig azt, hogy <i>a</i> nulla.</p>` },
    { q: `A labda ugyanazon a ${f(B.r)} m sugarú körön kering ${f(M.V1, 1)} m/s helyett ${f(M.V2, 1)} m/s sebességgel. Mekkora a centripetális gyorsulása?`,
      choices: [`${p3(2 * M.ac(M.V1, B.r))} m/s²`, `${p3(M.ac(M.V1, B.r))} m/s²`, `${p3(AC0)} m/s²`, `${p3(M.ac(M.V1, B.r) / 2)} m/s²`], answer: 2,
      why: `<div class="eq"><i>a</i><sub>c</sub> = <i>v</i>²/<i>r</i> = (${f(M.V2, 1)})² / ${f(B.r)} = ${p3(AC0)} m/s²</div><p>A sebesség négyzetesen szerepel: kétszeres sebességnél a gyorsulás a ${f(M.ac(M.V1, B.r))} m/s² négyszerese, nem kétszerese.</p>` },
  ],
  1: [
    { q: `A ${f(B.m)} kg-os labda továbbra is ${f(M.V1, 1)} m/s sebességgel mozog, de fele olyan hosszú, ${f(B.r / 2)} m-es fonálon. Mekkora a fonálerő?`,
      choices: [`${p3(T1)} N`, `${p3(T1 / 4)} N`, `${p3(2 * T1)} N`, `${p3(T1 / 2)} N`], answer: 0,
      why: `<p>Sima asztalon a fonálerő az egyetlen vízszintes erő, tehát ez adja a teljes centripetális erőt:</p><div class="eq"><i>T</i> = <i>mv</i>²/<i>r</i> = ${f(B.m)} × (${f(M.V1, 1)})² / ${f(B.r / 2)} = ${p3(T1)} N</div><p>Azonos sebesség mellett a sugár felezése megkétszerezi <i>T</i>-t (az eredeti ${f(M.tension(M.V1))} N-ról).</p>` },
    { q: 'Felülnézetből látjuk, hogy a köröző labda fonala elszakad. Közvetlenül ezután a labda',
      choices: ['kifelé tartó spirálpályán mozog', 'a régi fonál mentén, sugárirányban kifelé indul', 'egyenes vonalban, az adott pontbeli érintő mentén mozog', 'ugyanazon a körön halad tovább, de lassul'], answer: 2,
      why: `<p>A fonál elszakadása után nincs vízszintes erő, ezért Newton első törvénye szerint a labda megtartja a korábbi sebességét: egyenesen, a kör érintője mentén halad tovább. Nincs kifelé mutató erő, amely sugárirányban kilökné.</p>` },
  ],
  2: [
    { q: `Esős időben a gumiabroncsok μ<sub>s</sub> értéke ${f(MU2)}-re csökken. Mekkora a legnagyobb sebesség, amellyel az autó be tudja venni a ${M.CAR.r} m sugarú sík kanyart?`,
      choices: [`${p3(M.CAR.vmax)} m/s`, `${p3(M.CAR.vmax / 2)} m/s`, `${p3(MU2 * G * M.CAR.r)} m/s`, `${p3(V2MAX)} m/s`], answer: 3,
      why: `<p>A határhelyzetben a tapadási súrlódás maximális értéke éppen a szükséges centripetális erő: μ<sub>s</sub><i>mg</i> = <i>mv</i>²/<i>r</i>.</p><div class="eq"><i>v</i><sub>max</sub> = √(μ<sub>s</sub><i>gr</i>) = √(${f(MU2)} × ${f(G)} × ${M.CAR.r}) = ${p3(V2MAX)} m/s</div><p>μ<sub>s</sub> felezése <i>v</i><sub>max</sub>-ot √2-vel osztja, nem 2-vel.</p>` },
    { q: 'Egy teherautó tömege kétszer akkora, mint egy autóé. Ugyanazokon a gumiabroncsokon halad, és ugyanazt a sík kanyart veszi be a lehető legnagyobb sebességgel. Az autó legnagyobb sebességéhez képest a teherautó sebessége',
      choices: ['feleakkora', '1/√2-szeres', 'ugyanakkora', '√2-szeres'], answer: 2,
      why: `<p>μ<sub>s</sub><i>mg</i> = <i>mv</i>²/<i>r</i>: a tömeg mindkét oldalon szerepel, ezért kiesik, így <i>v</i><sub>max</sub> = √(μ<sub>s</sub><i>gr</i>). A teherautóhoz kétszer akkora súrlódási erő szükséges, de a kétszeres súlya miatt az út is kétszer akkora erőt képes kifejteni rá.</p>` },
  ],
  3: [
    { q: `A ${f(M.CONE.m)} kg-os labdát ${f(M.CONE.L, 1)} m-es fonálon addig gyorsítjuk, amíg a fonál ${TH3}°-os szöget zár be a függőlegessel. Mekkora a labda sebessége?`,
      choices: [`${p3(Math.sqrt(M.CONE.L * G * Math.tan(rad(TH3))))} m/s`, `${p3(Math.sqrt(R3 * G / Math.tan(rad(TH3))))} m/s`, `${p3(V3)} m/s`, `${p3(Math.sqrt(G * M.CONE.L))} m/s`], answer: 2,
      why: `<p>A sugár a vízszintes vetület: <i>r</i> = <i>L</i> sin θ = ${f(R3, 3)} m, nem pedig <i>L</i>. A <i>g</i> tan θ = <i>v</i>²/<i>r</i> összefüggésből:</p><div class="eq"><i>v</i> = √(<i>rg</i> tan θ) = √(${f(R3, 3)} × ${f(G)} × ${f(Math.tan(rad(TH3)), 3)}) = ${p3(V3)} m/s</div><p>A ${p3(Math.sqrt(R3 * G / Math.tan(rad(TH3))))} m/s-os válasz a vízszintestől mért szög tangensét használja.</p>` },
    { q: `Ugyanez a labda, a fonál ${TH3}°-os szöget zár be a függőlegessel. Mekkora a fonálerő?`,
      choices: [`${p3(T3)} N`, `${p3(M.CONE.m * G * Math.cos(rad(TH3)))} N`, `${p3(M.CONE.m * G / Math.sin(rad(TH3)))} N`, `${p3(M.CONE.m * G)} N`], answer: 0,
      why: `<p>Függőleges irányban nincs gyorsulás, ezért a fonálerő függőleges komponense tartja meg a testet:</p><div class="eq"><i>T</i> cos θ = <i>mg</i> &nbsp;→ <i>T</i> = ${f(M.CONE.m * G, 2)} / cos ${TH3}° = ${p3(T3)} N</div><p>A fonálerőnek <b>nagyobbnak</b> kell lennie <i>mg</i>-nél, mert csak egy része mutat felfelé; az <i>mg</i> cos θ rossz irányú felbontás.</p>` },
  ],
  4: [
    { q: `A ${L.m} kg-os kocsi ${f(V4, 1)} m/s sebességgel halad át fejjel lefelé a ${f(L.r, 1)} m sugarú hurok tetején. Mekkora erővel nyomja a pálya?`,
      choices: [`${p3(L.m * (V4 ** 2 / L.r + G) / 1000)} kN`, `${p3(N4 / 1000)} kN`, `${p3(L.m * V4 ** 2 / L.r / 1000)} kN`, `${p3(L.W / 1000)} kN`], answer: 1,
      why: `<p>A hurok tetején mindkét erő lefelé, a középpont felé mutat, és együtt adják az <i>mv</i>²/<i>r</i> centripetális erőt:</p><div class="eq"><i>F</i><sub>N</sub> + <i>mg</i> = <i>mv</i>²/<i>r</i> &nbsp;→ <i>F</i><sub>N</sub> = ${L.m}(${f(V4 ** 2 / L.r, 2)} − ${f(G)}) = ${f(N4, 0)} N = ${p3(N4 / 1000)} kN</div><p>Az <i>mg</i> hozzáadása a hurok <b>aljára</b> vonatkozó egyenletben szerepel.</p>` },
    { q: `Mekkora az a legkisebb sebesség, amellyel a kocsi áthaladhat a ${f(L.r, 1)} m sugarú hurok tetején úgy, hogy a pályán maradjon?`,
      choices: [`${p3(Math.sqrt(2 * G * L.r))} m/s`, `${p3(G * L.r)} m/s`, `${p3(Math.sqrt(G * L.r / 2))} m/s`, `${p3(L.vmin)} m/s`], answer: 3,
      why: `<p>Kisebb sebességnél a pálya kisebb erővel nyomja a kocsit. A határesetben <i>F</i><sub>N</sub> = 0, és egyedül a gravitáció biztosítja a centripetális erőt:</p><div class="eq"><i>mg</i> = <i>mv</i>²/<i>r</i> &nbsp;→ <i>v</i><sub>min</sub> = √(<i>gr</i>) = √(${f(G)} × ${f(L.r, 1)}) = ${p3(L.vmin)} m/s</div><p>A tömeg kiesik; ennél kisebb sebességnél a gravitáció a kör belseje felé húzza a kocsit, amely elhagyja a pályát.</p>` },
  ],
  5: [
    { q: `Egy ${R5} m sugarú kanyar dőlésszöge ugyanúgy ${M.BANK.thetaDeg}°. Mekkora sebességgel vehető be a kanyar teljesen súrlódásmentesen?`,
      choices: [`${p3(M.BANK.v)} m/s`, `${p3(Math.sqrt(R5 * G))} m/s`, `${p3(R5 * G * Math.tan(M.BANK.th))} m/s`, `${p3(V5)} m/s`], answer: 3,
      why: `<p>Függőleges irányban: <i>F</i><sub>N</sub> cos θ = <i>mg</i>. Vízszintesen: <i>F</i><sub>N</sub> sin θ = <i>mv</i>²/<i>r</i>. A két egyenlet hányadosa:</p><div class="eq">tan θ = <i>v</i>²/(<i>rg</i>) &nbsp;→ <i>v</i> = √(${R5} × ${f(G)} × tan ${M.BANK.thetaDeg}°) = ${p3(V5)} m/s</div><p>Négyszeres sugárhoz kétszeres sebesség tartozik a ${M.BANK.r} m sugarú kanyarban érvényes ${f(M.BANK.v)} m/s-hoz képest.</p>` },
    { q: 'Egy jeges (súrlódásmentes) döntött kanyarban az autó a kanyarhoz tartozó megfelelő sebességnél gyorsabban halad. Mi történik?',
      choices: ['Felfelé sodródik a döntött úton, a kanyar külső oldala felé.', 'Lefelé csúszik, a kanyar belső oldala felé.', 'Követi a kanyart, mert a nyomóerő megnő, hogy fedezze a szükségletet.', 'Nem kanyarodik tovább, hanem egyenesen lefelé halad a lejtőn.'], answer: 0,
      why: `<p>Súrlódás nélkül a nyomóerőnek egyszerre kell megtartania az autót (<i>F</i><sub>N</sub> cos θ = <i>mg</i>) és elfordítania, ezért vízszintes komponense rögzített: <i>mg</i> tan θ. Gyorsabb autónak ennél nagyobb centripetális erő kell, így nem tud a körpályán maradni, hanem nagyobb sugár felé, felfelé sodródik a döntött úton.</p>` },
  ],
  6: [
    { q: `Egy lemezjátszó fordulatszáma 33⅓ ford/perc. Mekkora sebességgel mozog egy porszem, amely ${f(R6)} m-re van a középponttól?`,
      choices: [`${p3(R6 * RPM6 / 60)} m/s`, `${p3(V6)} m/s`, `${p3(R6 * RPM6)} m/s`, `${p3(2 * R6 * RPM6 * 2 * Math.PI / 60)} m/s`], answer: 1,
      why: `<p>Először váltsuk át rad/s-ra: ω = 33⅓ × 2π/60 = ${f(RPM6 * 2 * Math.PI / 60, 3)} rad/s. Ezután:</p><div class="eq"><i>v</i> = <i>r</i>ω = ${f(R6)} × ${f(RPM6 * 2 * Math.PI / 60, 3)} = ${p3(V6)} m/s</div><p>Az <i>v</i> = <i>r</i>ω képletben ω értékét rad/s-ban kell megadni; a ${p3(R6 * RPM6)} közvetlenül használja a ford/perc értéket, a ${p3(R6 * RPM6 / 60)} pedig ford/s-ban számol, és figyelmen kívül hagyja a 2π szorzót.</p>` },
    { q: `Egy forgó korongon testek helyezkednek el a középponttól ${f(M.DISC.r1)} m-re és ${f(M.DISC.r2)} m-re. A belső testhez képest mekkora a külső test centripetális gyorsulása?`,
      choices: ['feleakkora', 'ugyanakkora', 'kétszer akkora', 'négyszer akkora'], answer: 2,
      why: `<p>A két test szögsebessége azonos, ezért <i>a</i><sub>c</sub> = <i>v</i>²/<i>r</i> = <i>r</i>ω² arányos <i>r</i>-rel. (A <i>v</i>²/<i>r</i> alak szerint <i>v</i> és <i>r</i> is kétszeresére nő: 4/2 = 2, nem 4.)</p>` },
  ],
  7: [
    { q: 'Két gömb <i>F</i> erővel vonzza egymást. Az egyik tömeget megháromszorozzuk, a tömegközéppontjaik távolságát pedig megkétszerezzük. Az erő értéke',
      choices: [`${(3 / 4).toFixed(3).replace('.', ',')} <i>F</i>`, `${(3 / 2).toFixed(2).replace('.', ',')} <i>F</i>`, `${(3 / 8).toFixed(3).replace('.', ',')} <i>F</i>`, `${(3 * 4).toFixed(1).replace('.', ',')} <i>F</i>`], answer: 0,
      why: `<p><i>F</i> ∝ <i>m</i><sub>1</sub><i>m</i><sub>2</sub>/<i>r</i>²: szorozzuk össze a tényezőket: 3 × 1 / 2² = ¾. Ha elfelejtjük négyzetre emelni <i>r</i>-t, 1,5 <i>F</i> adódik.</p>` },
    { q: `Mekkora a gravitációs térerősség (a szabadesési gyorsulás) a felszín fölött egy földsugárnyi magasságban? (A felszínen <i>g</i> = ${f(M.EARTH.g)} m/s²)`,
      choices: [`${p3(M.EARTH.g / 2)} m/s²`, `${p3(G7)} m/s²`, `${p3(M.EARTH.g / 9)} m/s²`, `${p3(M.EARTH.g)} m/s²`], answer: 1,
      why: `<p>A felszín <b>fölötti</b> egy földsugárnyi magasság a középponttól számítva 2<i>R</i><sub>E</sub>; <i>g</i> = <i>GM</i>/<i>r</i>² a távolság négyzetével fordítottan arányos:</p><div class="eq"><i>g</i>′ = ${f(M.EARTH.g)} / 2² = ${p3(G7)} m/s²</div><p>A felezés azt feltételezné, hogy a gravitáció 1/<i>r</i>-rel arányos.</p>` },
  ],
  8: [
    { q: 'A B műhold körpályájának sugara kétszer akkora, mint az A műholdé; mindkettő ugyanazon bolygó körül kering. Hányszor akkora B keringési ideje A-éhoz képest?',
      choices: [`${p3(Math.SQRT2)}`, `${p3(2)}`, `${p3(4)}`, `${p3(2 ** 1.5)}`], answer: 3,
      why: `<p>Kepler harmadik törvénye szerint <i>T</i>² ∝ <i>r</i>³, ezért <i>T</i> ∝ <i>r</i><sup>3/2</sup>: 2<sup>3/2</sup> = ${p3(2 ** 1.5)}. (A táblázatban a 2 <i>R</i><sub>E</sub> és 4 <i>R</i><sub>E</sub> sugarú pályák keringési ideje ${f(M.orbitT(M.SAT.r1) / 3600)} h és ${f(M.orbitT(M.SAT.r2) / 3600)} h.)</p>` },
    { q: `Mekkora sebességgel mozog egy műhold a Föld körül 3 <i>R</i><sub>E</sub> sugarú körpályán? (<i>GM</i><sub>E</sub> = ${f(GM / 1e14)} × 10<sup>14</sup> m³/s², <i>R</i><sub>E</sub> = ${f(RE / 1e6)} × 10<sup>6</sup> m)`,
      choices: [`${p3(Math.sqrt(GM / RE) / 3 / 1000)} km/s`, `${p3(Math.sqrt(2 * GM / (3 * RE)) / 1000)} km/s`, `${p3(V8 / 1000)} km/s`, `${p3(Math.sqrt(GM / RE) / 1000)} km/s`], answer: 2,
      why: `<p>A gravitáció adja a centripetális erőt: <i>GMm</i>/<i>r</i>² = <i>mv</i>²/<i>r</i>, tehát</p><div class="eq"><i>v</i> = √(<i>GM</i>/<i>r</i>) = √(${f(GM / 1e14)} × 10<sup>14</sup> / ${f(3 * RE / 1e7, 3)} × 10<sup>7</sup>) = ${p3(V8 / 1000)} km/s</div><p><i>v</i> ∝ 1/√<i>r</i>, nem 1/<i>r</i>; a √2-szeres sebesség a szökési sebesség.</p>` },
  ],
  9: [
    { q: `Egy műhold pályája a 2 <i>R</i><sub>E</sub> földközelponttól a 4 <i>R</i><sub>E</sub> földtávolpontig tart. A földközelpontban ${f(VP9 / 1000)} km/s sebességgel halad. Mekkora a sebessége a földtávolpontban?`,
      choices: [`${p3(VP9 * (RP9 / RA9) ** 2 / 1000)} km/s`, `${p3(VA9 / 1000)} km/s`, `${p3(VP9 * Math.sqrt(RP9 / RA9) / 1000)} km/s`, `${p3(2 * VP9 / 1000)} km/s`], answer: 1,
      why: `<p>A Földre vonatkoztatott perdület megmarad (a gravitáció forgatónyomatéka a Föld középpontjára nézve nulla), és mindkét végpontban <i>v</i> ⟂ <i>r</i>:</p><div class="eq"><i>r</i><sub>p</sub><i>v</i><sub>p</sub> = <i>r</i><sub>a</sub><i>v</i><sub>a</sub> &nbsp;→ <i>v</i><sub>a</sub> = ${f(VP9 / 1000)} × 2/4 = ${p3(VA9 / 1000)} km/s</div><p>A √(<i>GM</i>/<i>r</i>) összefüggés (${p3(VP9 * Math.sqrt(RP9 / RA9) / 1000)} km/s) csak <b>körpályák</b> között érvényes.</p>` },
    { q: 'Ellipszispályán keringő műhold esetén melyik mennyiség azonos a földközel- és a földtávolpontban?',
      choices: ['a sebessége', 'a mozgási energiája', 'a Föld középpontjára vonatkoztatott perdülete', 'a rá ható gravitációs erő'], answer: 2,
      why: `<p>A gravitáció a Föld középpontja felé mutat, ezért arra nézve nem fejt ki forgatónyomatékot, így <i>L</i> = <i>mvr</i><sub>⊥</sub> állandó. A sebesség és a mozgási energia a földközelpontban a legnagyobb; itt a gravitációs erő is nagyobb, mert <i>r</i> kisebb.</p>` },
  ],
  10: [
    { q: `Az oldalon látható pályán a ${m} kg-os műhold földközelponti <i>K</i> = ${GJ(KP)} GJ mozgási és <i>U</i> = ${GJ(UP)} GJ helyzeti energiájú. A földtávolpontban <i>U</i> = ${GJ(UA)} GJ. Mekkora <i>K</i> a földtávolpontban?`,
      choices: [`${p3(KP / 1e9)} GJ`, `${p3(KP / 3 / 1e9)} GJ`, `${p3(KA / 1e9)} GJ`, `${p3((KP - UP + UA) / 1e9)} GJ`], answer: 2,
      why: `<p>Csak a gravitáció hat, amely konzervatív erő, ezért <i>K</i> + <i>U</i> mindkét végpontban azonos:</p><div class="eq"><i>K</i><sub>a</sub> = <i>K</i><sub>p</sub> + <i>U</i><sub>p</sub> − <i>U</i><sub>a</sub> = ${GJ(KP)} + (${GJ(UP)}) − (${GJ(UA)}) = ${p3(KA / 1e9)} GJ</div><p>Ellenőrzés: a sebesség harmadakkora, így a mozgási energia kilencedakkora. A ${p3((KP - UP + UA) / 1e9)} GJ-os válasz a negatív <i>U</i>-k előjelének eltévesztéséből ered.</p>` },
    { q: 'Hogyan változik a műhold–Föld rendszer energiája, miközben a műhold a földközelponttól a földtávolpont felé halad?',
      choices: ['K csökken, U nő (kevésbé negatív lesz), E változatlan marad', 'K csökken, U csökken, E csökken', 'K változatlan marad, U nő, E nő', 'K és U is nő, tehát E is nő'], answer: 0,
      why: `<p>A Földtől távolodva a gravitáció sebességgel ellentétes komponense negatív munkát végez, így <i>K</i> csökken. <i>U</i> = −<i>GMm</i>/<i>r</i> ugyanennyivel nő, közelít a nullához. Külső erő nem végez munkát, tehát <i>E</i> = <i>K</i> + <i>U</i> állandó.</p>` },
  ],
  11: [
    { q: `Mennyi munkát végez a gravitáció egy ${m} kg-os műholdon, miközben <i>r</i> = 4 <i>R</i><sub>E</sub>-ről 2 <i>R</i><sub>E</sub>-re esik? (<i>GM</i><sub>E</sub> = ${f(GM / 1e14)} × 10<sup>14</sup> m³/s²)`,
      choices: [`${p3(-W11 / 1e9)} GJ`, `${p3(W11 / 1e9)} GJ`, `${p3(m * G * 2 * RE / 1e9)} GJ`, `${p3(2 * W11 / 1e9)} GJ`], answer: 1,
      why: `<p>Az erő <i>r</i>-rel változik, ezért integráljunk. A gravitáció befelé mutat, <i>F</i><sub>r</sub> = −<i>GMm</i>/<i>r</i>²:</p><div class="eq"><i>W</i> = ∫<sub>4<i>R</i></sub><sup>2<i>R</i></sup> (−<i>GMm</i>/<i>r</i>²) d<i>r</i> = <i>GMm</i>[1/<i>r</i>]<sub>4<i>R</i></sub><sup>2<i>R</i></sup> = <i>GMm</i>/4<i>R</i> = ${p3(W11 / 1e9)} GJ</div><p>Az előjel pozitív: az erő és az elmozdulás is befelé mutat. A <i>h</i> = 2<i>R</i><sub>E</sub>-re alkalmazott <i>mgh</i> (${p3(m * G * 2 * RE / 1e9)} GJ) azt feltételezi, hogy <i>g</i> végig ${f(G)} m/s² marad.</p>` },
    { q: `Határozd meg pontosan, hogyan változik egy ${m} kg-os test helyzeti energiája, ha a felszínről <i>h</i> = ${f(H11 / 1000, 0)} km magasra emeljük. Hasonlítsd össze az eredményt az <i>mgh</i> közelítéssel, és mutasd meg, hogy a relatív eltérés körülbelül <i>h</i>/<i>R</i><sub>E</sub>.`,
      solution: `<p>1. Δ<i>U</i> = −∫<sub><i>R</i></sub><sup><i>R</i>+<i>h</i></sup> <i>F</i><sub>r</sub> d<i>r</i> = ∫<sub><i>R</i></sub><sup><i>R</i>+<i>h</i></sup> <i>GMm</i>/<i>r</i>² d<i>r</i> = <i>GMm</i>(1/<i>R</i> − 1/(<i>R</i> + <i>h</i>)) = <i>GMmh</i> / [<i>R</i>(<i>R</i> + <i>h</i>)].</p><div class="eq">Δ<i>U</i> = ${f(DU11 / 1e9, 4)} GJ</div><p>2. <i>g</i> = <i>GM</i>/<i>R</i>² = ${f(M.EARTH.g)} m/s² esetén: <i>mgh</i> = <i>GMmh</i>/<i>R</i>² = ${f(MGH11 / 1e9, 4)} GJ.</p><p>3. Arány: <i>mgh</i>/Δ<i>U</i> = (<i>R</i> + <i>h</i>)/<i>R</i> = 1 + <i>h</i>/<i>R</i> = 1 + ${f(H11 / 1000, 0)}/${f(RE / 1000, 0)} = ${f(MGH11 / DU11, 4)}. Tehát az <i>mgh</i> ${f(100 * (MGH11 / DU11 - 1), 1)}%-kal túlbecsül, mert végig a felszíni <i>g</i> értékkel számol.</p>` },
  ],
  12: [
    { q: `Mekkora a szökési sebesség a Föld középpontjától 4 <i>R</i><sub>E</sub> távolságban? (<i>GM</i><sub>E</sub> = ${f(GM / 1e14)} × 10<sup>14</sup> m³/s², <i>R</i><sub>E</sub> = ${f(RE / 1e6)} × 10<sup>6</sup> m)`,
      choices: [`${p3(M.orbitV(4 * RE) / 1000)} km/s`, `${p3(VE12 / 1000)} km/s`, `${p3(M.vEsc(RE) / 4 / 1000)} km/s`, `${p3(2 * M.orbitV(4 * RE) / 1000)} km/s`], answer: 1,
      why: `<p>A végtelenig éppen eljutó test teljes energiája nulla: <i>E</i> = ½<i>mv</i>² − <i>GMm</i>/<i>r</i> = 0:</p><div class="eq"><i>v</i><sub>esc</sub> = √(2<i>GM</i>/<i>r</i>) = √(2 × ${f(GM / 1e14)} × 10<sup>14</sup> / ${f(4 * RE / 1e7, 3)} × 10<sup>7</sup>) = ${p3(VE12 / 1000)} km/s</div><p>Ez az ottani körpálya-sebesség (${p3(M.orbitV(4 * RE) / 1000)} km/s) √2-szerese, nem kétszerese; továbbá 1/√<i>r</i>-rel, nem 1/<i>r</i>-rel arányos.</p>` },
    { q: `Egy ${m} kg-os műhold <i>r</i> = 2 <i>R</i><sub>E</sub> sugarú körpályán kering. Mutasd meg, hogy <i>K</i> = −<i>U</i>/2, majd határozd meg a szökéshez hozzáadandó legkisebb energiát, valamint az egyszeri, oldalirányú hajtóműimpulzussal elérhető sebességnövekedést.`,
      solution: `<p>1. Körpályán: <i>GMm</i>/<i>r</i>² = <i>mv</i>²/<i>r</i>, tehát <i>K</i> = ½<i>mv</i>² = <i>GMm</i>/2<i>r</i> = −<i>U</i>/2, és <i>E</i> = <i>K</i> + <i>U</i> = −<i>GMm</i>/2<i>r</i>.</p><div class="eq"><i>E</i> = −${f(GM / 1e14)} × 10<sup>14</sup> × ${m} / (2 × ${f(R12 / 1e7, 3)} × 10<sup>7</sup>) = ${GJ(M.circE(R12))} GJ</div><p>2. A szökés feltétele <i>E</i> ≥ 0 (vagyis a <i>K</i> fedezi a gravitáció ellenében végzett ∫<sub><i>r</i></sub><sup>∞</sup> <i>GMm</i>/<i>r</i>′² d<i>r</i>′ = <i>GMm</i>/<i>r</i> munkát). Ezért legalább ${GJ(-M.circE(R12))} GJ energiát kell hozzáadni.</p><p>3. Sebességek: <i>v</i><sub>c</sub> = √(<i>GM</i>/<i>r</i>) = ${f(M.orbitV(R12) / 1000)} km/s, <i>v</i><sub>esc</sub> = √(2<i>GM</i>/<i>r</i>) = ${f(M.vEsc(R12) / 1000)} km/s, vagyis a <i>v</i> irányában ${f((M.vEsc(R12) - M.orbitV(R12)) / 1000)} km/s sebességnövekedés szükséges.</p>` },
  ],
};

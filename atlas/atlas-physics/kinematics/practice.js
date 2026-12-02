// AP-style practice, one or two questions per page (keys are page indices, as in PAGES).
// Every number is computed here from model.js; checks.mjs recomputes each answer another way.
import * as M from './model.js';

const p3 = x => ((x < 0 ? '−' : '') + Math.abs(x).toPrecision(3)).replace('.', ',');   // 3 significant figures
const f = (x, n = 2) => ((x < 0 ? '−' : '') + Math.abs(x).toFixed(n)).replace('.', ',');
const dg = r => r * 180 / Math.PI;

// 0 · a faster throw
const H2 = (2 * M.VY0) ** 2 / (2 * M.G);
// 1 · caught on the way down, below the launch point
const DROP = 1.50, DIST1 = 2 * M.H + DROP;
// 2 · averages over the first 1.50 s
const T2 = 1.50, Y2 = M.y(T2), D2 = 2 * M.H - Y2;
// 3 · strobe gaps shrink by gτ²
const TAU = M.STROBE;
// 5 · speed at 3.00 m up
const Y5 = 3.00, V5 = Math.sqrt(M.VY0 ** 2 - 2 * M.G * Y5);
// 6 · twice the sideways speed
const R6 = 2 * M.VX * M.T;
// 7 · a faster car
const VC7 = 20.0, A7 = dg(Math.atan2(VC7, M.RAIN.vr));
// 8 · a stronger current, aimed straight across
const VW8 = 2.0;
// 9 · the fading pull, at 2.00 s
const T9 = 2.00, V9 = M.PULL.a0 * T9 - 0.5 * M.PULL.k * T9 ** 2;

export const PRACTICE = {
  0: [
    { q: `A labdát ${f(M.VY0)} m/s helyett ${f(2 * M.VY0, 1)} m/s sebességgel dobják függőlegesen felfelé. Milyen magasra emelkedik? (A légellenállást hagyjuk figyelmen kívül.)`,
      choices: [`${p3(2 * M.H)} m`, `${p3(Math.SQRT2 * M.H)} m`, `${p3(H2)} m`, `${p3(8 * M.H)} m`], answer: 2,
      why: `<p>A legmagasabb ponton <i>v</i> = 0, ezért <i>h</i> = <i>v</i><sub>0</sub>²/2<i>g</i>. A magasság a kezdősebesség <b>négyzetével</b> arányos: ha <i>v</i><sub>0</sub> kétszeresére nő, a magasság a ${f(M.H)} m négyszerese lesz.</p><div class="eq"><i>h</i> = (${f(2 * M.VY0, 1)})² / (2 × ${f(M.G)}) = ${p3(H2)} m</div><p>A ${p3(2 * M.H)} m-es válasz abból a téves feltevésből adódik, hogy a magasság egyenesen arányos a sebességgel.</p>` },
    { q: 'Mekkora a labda gyorsulása abban a pillanatban, amikor eléri a legmagasabb pontot?',
      choices: ['nulla', `${f(M.G)} m/s² lefelé`, `${f(M.G)} m/s² felfelé`, 'nem értelmezhető, mert irányt vált'], answer: 1,
      why: `<p>Minden pillanatban csak a gravitáció hat rá, ezért <i>a</i> = <i>g</i> = ${f(M.G)} m/s² a teljes repülés alatt, lefelé. A legmagasabb ponton a <b>sebesség</b> nulla, de továbbra is változik: egy pillanattal később már lefelé mutat.</p>` },
  ],
  1: [
    { q: `Egy párkányról ${f(M.VY0)} m/s kezdősebességgel függőlegesen felfelé dobnak egy labdát, majd lefelé menet a dobás helye <b>alatt</b> ${f(DROP)} m-rel elkapják. Mekkora utat tett meg összesen?`,
      choices: [`${p3(DROP)} m`, `${p3(2 * M.H - DROP)} m`, `${p3(M.H + DROP)} m`, `${p3(DIST1)} m`], answer: 3,
      why: `<p>Az út a pálya minden szakaszának hosszát összeadja. A labda <i>h</i> = <i>v</i><sub>0</sub>²/2<i>g</i> = ${f(M.H)} m magasra emelkedik, visszaesik ${f(M.H)} m-t a dobás helyéig, majd további ${f(DROP)} m-t esik:</p><div class="eq">${f(M.H)} + ${f(M.H)} + ${f(DROP)} = ${p3(DIST1)} m</div><p>A ${p3(DROP)} m az <b>elmozdulás</b> nagysága (−${f(DROP)} m, ha a felfelé irány pozitív), nem pedig a megtett út.</p>` },
    { q: 'Egy egyenes mentén mozgó testnél hogyan viszonyul az elmozdulás nagysága a megtett úthoz?',
      choices: ['Mindig egyenlő a kettő.', 'Az elmozdulás nagyobb is lehet a megtett útnál.', 'Az elmozdulás sosem nagyobb; csak akkor egyenlő a megtett úttal, ha a test nem vált irányt.', 'Az elmozdulás mindig kisebb a megtett útnál.'], answer: 2,
      why: `<p>A megtett út a pálya minden méterét számolja, az elmozdulás csak a nettó helyzetváltozást. Irányváltáskor az elmozdulás egy része kiesik, a megtett úthoz viszont hozzáadódik (oda-vissza út esetén az elmozdulás 0 m, a megtett út pedig ${f(2 * M.H)} m). Irányváltás nélkül egyenlők, ezért az „mindig kisebb” állítás sem igaz.</p>` },
  ],
  2: [
    { q: `Mekkora a labda átlagos <b>gyorsasága</b> a dobástól a <i>t</i> = ${f(T2)} s időpontig? (${f(M.VY0)} m/s sebességgel dobják felfelé, és ${f(M.T / 2)} s-nál éri el a ${f(M.H)} m-es csúcsmagasságot.)`,
      choices: [`${p3(D2 / T2)} m/s`, `${p3(Y2 / T2)} m/s`, `${p3(M.H / T2)} m/s`, `${p3((M.VY0 + Math.abs(M.vy(T2))) / 2)} m/s`], answer: 0,
      why: `<p>Átlagos gyorsaság = megtett út / idő. ${f(T2)} s-nál a labda <i>y</i> = ${f(M.VY0)}(${f(T2)}) − ½(${f(M.G)})(${f(T2)})² = ${f(Y2, 3)} m magasan van, lefelé tartva. A megtett út = felfelé ${f(M.H)} m + lefelé ${f(M.H - Y2, 3)} m = ${f(D2, 3)} m.</p><div class="eq">${f(D2, 3)} m / ${f(T2)} s = ${p3(D2 / T2)} m/s</div><p>A ${p3(Y2 / T2)} m/s az átlagos <b>sebességvektor</b> nagysága (elmozdulás / idő).</p>` },
    { q: 'Hasonlítsd össze a labda sebességét közvetlenül azután, hogy elhagyja a kezet, illetve közvetlenül azelőtt, hogy visszatér a kézhez.',
      choices: ['A két sebesség azonos.', 'A visszaérkezéskori sebesség nagyobb, mert a gravitáció hosszabb ideig hatott.', 'Mindkettő átlagosan nulla, ezért nem hasonlíthatók össze.', 'A gyorsaságuk azonos, az irányuk ellentétes.'], answer: 3,
      why: `<p>A mozgás szimmetrikus: a labda dobáskor +${f(M.VY0)} m/s sebességű, ugyanazon a magasságon lefelé haladva pedig −${f(M.VY0)} m/s (<i>v</i>² = <i>v</i><sub>0</sub>² + 2<i>a</i>Δ<i>y</i>, ahol Δ<i>y</i> = 0). A gyorsaságuk egyenlő, de a sebességvektor irányt is tartalmaz, ezért a két sebességvektor különbözik.</p>` },
  ],
  3: [
    { q: 'Legyen a felfelé irány pozitív. A repülés melyik szakaszában nő a labda gyorsasága?',
      choices: ['Felfelé haladva, mert a sebessége pozitív.', 'A legmagasabb ponton, mert ott a legnagyobb a gyorsulása.', 'Lefelé haladva, mert <i>v</i> és <i>a</i> előjele azonos.', 'Soha: a negatív gyorsulás mindig lassítja a testet.'], answer: 2,
      why: `<p>A gyorsaság akkor nő, ha <i>v</i> és <i>a</i> azonos irányú. <i>a</i> = −${f(M.G)} m/s² a teljes mozgás során; lefelé menet <i>v</i> szintén negatív, így a gyorsaság nő. A negatív <i>a</i> csak akkor lassítja a labdát, amikor <i>v</i> pozitív.</p>` },
    { q: `A stroboszkóp ${f(TAU, 3)} s-onként villan. Felfelé menet mennyivel lesz kisebb az egymást követő képek közötti távolság az előző réshez képest?`,
      choices: [`${p3(0.5 * M.G * TAU ** 2)} m`, `${p3(M.G * TAU ** 2)} m`, `${p3(M.G * TAU)} m`, `${p3(2 * M.G * TAU ** 2)} m`], answer: 1,
      why: `<p>Egy-egy rés az adott időköz alatt megtett út, vagyis <i>v</i>τ − ½<i>g</i>τ², ahol <i>v</i> az időköz kezdetén érvényes gyorsaság. A következő résnél <i>v</i> értéke <i>g</i>τ-val kisebb, ezért a rés mérete (<i>g</i>τ)τ értékkel csökken:</p><div class="eq">Δ(rés) = <i>g</i>τ² = ${f(M.G)} × (${f(TAU, 3)})² = ${p3(M.G * TAU ** 2)} m</div><p>Az ½ az egyetlen időköz alatti úthoz tartozik, nem két egymást követő rés különbségéhez.</p>` },
  ],
  4: [
    { q: `A labda <i>v</i>–<i>t</i> grafikonján (a felfelé irány pozitív, <i>v</i><sub>0</sub> = ${f(M.VY0)} m/s) mekkora a görbe és az időtengely közötti nettó terület 0 és ${f(T2)} s között?`,
      choices: [`${p3(D2)} m`, `${p3(M.VY0 * T2)} m`, `${p3(M.H)} m`, `${p3(Y2)} m`], answer: 3,
      why: `<p>A <i>v</i>–<i>t</i> grafikon alatti előjeles terület az elmozdulás; a tengely alatti terület negatív. A tengely felett, ${f(M.T / 2)} s-ig egy háromszög területe: +½(${f(M.VY0)})(${f(M.T / 2)}) = +${f(M.H)} m. Alatta, ${f(M.T / 2)} és ${f(T2)} s között: −½(${f(T2 - M.T / 2)})(${f(-M.vy(T2))}) = −${f(M.H - Y2, 3)} m.</p><div class="eq">nettó elmozdulás = ${f(M.H)} − ${f(M.H - Y2, 3)} = ${p3(Y2)} m</div><p>A ${p3(D2)} m úgy adódik, ha a tengely alatti részt nem levonjuk, hanem hozzáadjuk: ez a megtett út.</p>` },
    { q: 'Melyik mennyiség nulla abban a pillanatban, amikor a labda a legmagasabb ponton van?',
      choices: ['az <i>y</i>–<i>t</i> grafikon meredeksége', 'a <i>v</i>–<i>t</i> grafikon meredeksége', 'az <i>a</i>–<i>t</i> grafikon leolvasott értéke', 'az <i>a</i>–<i>t</i> grafikon alatti, dobás óta összegzett terület'], answer: 0,
      why: `<p>Az <i>y</i>–<i>t</i> grafikon meredeksége a sebesség, amely a legmagasabb ponton nulla. A <i>v</i>–<i>t</i> grafikon meredeksége és az <i>a</i>–<i>t</i> grafikon értéke egyaránt −${f(M.G)} m/s². Az <i>a</i>–<i>t</i> grafikon alatti, dobás óta összegzett terület Δ<i>v</i> = −${f(M.VY0)} m/s, tehát nem nulla.</p>` },
  ],
  5: [
    { q: `Mekkora a labda gyorsasága, amikor a dobás helye fölött ${f(Y5)} m magasan van? (<i>v</i><sub>0</sub> = ${f(M.VY0)} m/s felfelé.)`,
      choices: [`${p3(Math.sqrt(M.VY0 ** 2 + 2 * M.G * Y5))} m/s`, `${p3(V5)} m/s`, `${p3(Math.sqrt(M.VY0 ** 2 - M.G * Y5))} m/s`, `${p3(V5 ** 2)} m/s`], answer: 1,
      why: `<p>Az idő nincs megadva, és nincs is rá szükség, ezért azt az egyenletet használjuk, amelyből hiányzik <i>t</i>; itt <i>a</i> = −${f(M.G)} m/s²:</p><div class="eq"><i>v</i>² = ${f(M.VY0)}² + 2(−${f(M.G)})(${f(Y5)}) = ${f(V5 ** 2)} m²/s², &nbsp;<i>v</i> = ${p3(V5)} m/s</div><p>A ${p3(Math.sqrt(M.VY0 ** 2 + 2 * M.G * Y5))} m/s érték abból adódik, ha <i>a</i> = +<i>g</i>-t veszünk: a labdának itt lassabban, nem gyorsabban kell haladnia. (A ${f(Y5)} m-es magasságot felfelé és lefelé haladva is eléri, azonos gyorsasággal.)</p>` },
    { q: `Mennyi idő alatt éri el először a labda a ${f(Y5)} m-es magasságot, ha csak <i>v</i><sub>0</sub>, <i>a</i> és Δ<i>y</i> ismert? Melyik egyenletből számítható ki közvetlenül?`,
      choices: ['<i>v</i> = <i>v</i><sub>0</sub> + <i>at</i>', '<i>v</i>² = <i>v</i><sub>0</sub>² + 2<i>a</i>Δ<i>y</i>', 'Δ<i>y</i> = <i>v</i><sub>0</sub><i>t</i> + ½<i>at</i>²', 'Δ<i>y</i> = ½(<i>v</i><sub>0</sub> + <i>v</i>)<i>t</i>'], answer: 2,
      why: `<p>A felesleges ismeretlen a végsebesség, <i>v</i>, ezért azt az egyenletet választjuk, amelyben nem szerepel: Δ<i>y</i> = <i>v</i><sub>0</sub><i>t</i> + ½<i>at</i>². Ez <i>t</i>-re nézve másodfokú egyenlet; a kisebbik gyök a felfelé tartó mozgáshoz tartozik. A másik három egyenlet vagy tartalmazza <i>v</i>-t, vagy nem tartalmazza <i>t</i>-t.</p>` },
  ],
  6: [
    { q: `A második labdát ${f(M.VX)} m/s vízszintes és ${f(M.VY0)} m/s felfelé mutató sebességkomponenssel dobják el. Mekkora a gyorsasága a pálya legmagasabb pontján?`,
      choices: ['0 m/s', `${p3(M.VY0)} m/s`, `${p3(M.V0P)} m/s`, `${p3(M.VX)} m/s`], answer: 3,
      why: `<p>A legmagasabb ponton csak <i>v</i><sub>y</sub> nulla. Vízszintes irányban nem hat erő, ezért <i>v</i><sub>x</sub> továbbra is ${f(M.VX)} m/s, így a gyorsaság √(<i>v</i><sub>x</sub>² + 0²) = ${p3(M.VX)} m/s. A „0 m/s” csak a függőlegesen feldobott labdára igaz.</p>` },
    { q: `A labdát vízszintes talajról ismét eldobva a felfelé irányuló sebességkomponens ${f(M.VY0)} m/s marad, a vízszintes komponens viszont <b>kétszeresére</b>, ${f(2 * M.VX)} m/s-ra nő. Milyen messze ér földet?`,
      choices: [`${p3(M.RANGE)} m`, `${p3(R6)} m`, `${p3(4 * M.RANGE)} m`, `${p3(Math.SQRT2 * M.RANGE)} m`], answer: 1,
      why: `<p>A levegőben töltött idő csak a függőleges mozgástól függ: <i>t</i> = 2<i>v</i><sub>0y</sub>/<i>g</i> = ${f(M.T)} s, tehát nem változik. A vízszintes mozgás egyenletes:</p><div class="eq">Δ<i>x</i> = <i>v</i><sub>x</sub><i>t</i> = ${f(2 * M.VX)} × ${f(M.T)} = ${p3(R6)} m</div><p>A ${p3(4 * M.RANGE)} m-es eredmény a teljes kezdősebesség kétszerezéséből adódna, ami a levegőben töltött időt is megkétszerezné.</p>` },
  ],
  7: [
    { q: `Az eső függőlegesen, ${f(M.RAIN.vr, 1)} m/s sebességgel esik. Az autó ${f(VC7, 1)} m/s-ra gyorsít. Az autóból nézve milyen szöget zárnak be az esőcsíkok a függőlegessel?`,
      choices: [`${p3(dg(Math.atan2(M.RAIN.vr, VC7)))}°`, `${p3(M.RAIN_ANGLE)}°`, `${p3(A7)}°`, `${p3(dg(Math.atan2(M.RAIN.vr, M.RAIN.vc)))}°`], answer: 2,
      why: `<p><i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>: ${f(M.RAIN.vr, 1)} m/s lefelé és ${f(VC7, 1)} m/s hátrafelé, egymásra merőlegesen. A függőlegessel bezárt szög esetén a szemközti befogó a vízszintes komponens:</p><div class="eq">tan θ = ${f(VC7, 1)} / ${f(M.RAIN.vr, 1)}, &nbsp;θ = ${p3(A7)}°</div><p>A ${p3(dg(Math.atan2(M.RAIN.vr, VC7)))}°-os szög a <b>vízszintessel</b> bezárt szög.</p>` },
    { q: `Az autó utasa szerint milyen sebességgel mozog az út, ha az autó ${f(M.RAIN.vc, 1)} m/s sebességgel halad előre?`,
      choices: [`${f(M.RAIN.vc, 1)} m/s hátrafelé`, `${f(M.RAIN.vc, 1)} m/s előrefelé`, 'nulla: az út a vonatkoztatási rendszer', `${f(M.vlen(M.V_RC))} m/s, ferdén`], answer: 0,
      why: `<p>Az indexbetűk felcserélése megfordítja a vektort: <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>. Az út vonatkoztatási rendszerében az autó ${f(M.RAIN.vc, 1)} m/s sebességgel halad előre, ezért az autó vonatkoztatási rendszerében az út ${f(M.RAIN.vc, 1)} m/s sebességgel mozog hátrafelé. Az, hogy melyik testet választjuk vonatkoztatási rendszernek, választás kérdése.</p>` },
  ],
  8: [
    { q: `A folyó sodrásának sebessége ${f(VW8, 1)} m/s-ra nő. A csónak továbbra is ${f(M.RIVER.vb, 1)} m/s sebességgel halad a vízhez képest, és egyenesen a ${M.RIVER.w} m széles folyónak tart. Mennyi idő alatt kel át?`,
      choices: [`${p3(M.RIVER.w / Math.hypot(M.RIVER.vb, VW8))} s`, `${p3(M.RIVER.w / Math.sqrt(M.RIVER.vb ** 2 - VW8 ** 2))} s`, `${p3(M.RIVER.w / (M.RIVER.vb + VW8))} s`, `${p3(M.RIVER.w / M.RIVER.vb)} s`], answer: 3,
      why: `<p>A csónakot csak a sebesség folyóra merőleges komponense viszi át a túlpartra, a sodrásnak nincs ilyen komponense. Ezért</p><div class="eq"><i>t</i> = <i>w</i> / <i>v</i><sub>b</sub> = ${M.RIVER.w} / ${f(M.RIVER.vb, 1)} = ${p3(M.RIVER.w / M.RIVER.vb)} s</div><p>az átkelés ideje változatlan; az erősebb sodrás csak messzebbre viszi folyásirányban (${f(VW8 * M.RIVER.w / M.RIVER.vb, 1)} m). A teljes, ${f(Math.hypot(M.RIVER.vb, VW8))} m/s-os sebességgel osztani azt jelentené, hogy a ferde pálya menti sebességet használjuk a folyóra merőleges távolság kiszámításához.</p>` },
    { q: `A ${f(M.RIVER.vw, 1)} m/s-os sodrásnál a ${f(M.RIVER.vb, 1)} m/s sebességű csónaknak milyen szögben kell a folyásiránnyal szemben haladnia, hogy a szemközti ponton érjen partot?`,
      choices: [`${p3(dg(Math.atan(M.RIVER.vw / M.RIVER.vb)))}°`, `${p3(dg(M.AIM_UP))}°`, `${p3(dg(Math.acos(M.RIVER.vw / M.RIVER.vb)))}°`, `${p3(dg(Math.atan(M.RIVER.vb / M.RIVER.vw)))}°`], answer: 1,
      why: `<p>A csónak folyásiránnyal szembeni sebességkomponense kiegyenlíti a sodrást. A csónak sebessége az átfogó:</p><div class="eq"><i>v</i><sub>b</sub> sin θ = <i>v</i><sub>w</sub> &nbsp;→ sin θ = ${f(M.RIVER.vw, 1)} / ${f(M.RIVER.vb, 1)}, θ = ${p3(dg(M.AIM_UP))}°</div><p>A tan θ = ${f(M.RIVER.vw, 1)}/${f(M.RIVER.vb, 1)} összefüggés tévesen a ${f(M.RIVER.vb, 1)} m/s-ot tekinti a folyóra merőleges komponensnek, pedig ez a csónak teljes vízhez viszonyított sebessége.</p>` },
  ],
  9: [
    { q: `Az autó nyugalomból indul, gyorsulása <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> (m/s², <i>t</i> másodpercben). Mekkora a gyorsasága <i>t</i> = ${f(T9)} s-nál?`,
      choices: [`${p3(M.PULL.a0 * T9 - M.PULL.k * T9 ** 2)} m/s`, `${p3(M.PULL.a0 * T9)} m/s`, `${p3(V9)} m/s`, `${p3(M.pa(T9))} m/s`], answer: 2,
      why: `<p><i>a</i> nem állandó, ezért integrálunk:</p><div class="eq"><i>v</i>(<i>t</i>) = ∫<sub>0</sub><sup><i>t</i></sup> (${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i>′) d<i>t</i>′ = ${f(M.PULL.a0, 1)}<i>t</i> − ${f(M.PULL.k / 2)}<i>t</i>²</div><div class="eq"><i>v</i>(${f(T9)}) = ${f(M.PULL.a0 * T9, 1)} − ${f(M.PULL.k / 2 * T9 ** 2, 1)} = ${p3(V9)} m/s</div><p>A ${p3(M.PULL.a0 * T9 - M.PULL.k * T9 ** 2)} m/s-os hibás eredményből kimarad a <i>t</i> integrálásából származó ½; a ${p3(M.PULL.a0 * T9)} m/s pedig úgy kezeli a gyorsulást, mintha végig állandóan ${f(M.PULL.a0, 1)} m/s² lenne.</p>` },
    { q: `Mutasd meg, hogy ugyanaz az autó (<i>a</i> = <i>a</i><sub>0</sub> − <i>kt</i>, amíg a gyorsulás nullára nem csökken, utána pedig <i>a</i> = 0; indulás nyugalomból, <i>x</i> = 0 helyről) a gyorsulás nullává válásakor <i>x</i><sub>1</sub> = <i>a</i><sub>0</sub>³/3<i>k</i>² utat tett meg, majd határozd meg a helyzetét <i>t</i> = 5,00 s-nál.`,
      solution: `<p>1. <i>a</i> = 0, amikor <i>t</i><sub>1</sub> = <i>a</i><sub>0</sub>/<i>k</i> = ${f(M.T1)} s.</p><p>2. <i>v</i> = ∫<sub>0</sub><sup><i>t</i></sup><i>a</i> d<i>t</i>′ = <i>a</i><sub>0</sub><i>t</i> − ½<i>kt</i>², ezért <i>v</i><sub>1</sub> = <i>a</i><sub>0</sub>²/2<i>k</i> = ${f(M.V1, 1)} m/s.</p><p>3. <i>x</i> = ∫<sub>0</sub><sup><i>t</i></sup><i>v</i> d<i>t</i>′ = ½<i>a</i><sub>0</sub><i>t</i>² − <i>kt</i>³/6. <i>t</i><sub>1</sub>-nél:</p><div class="eq"><i>x</i><sub>1</sub> = <i>a</i><sub>0</sub>³/2<i>k</i>² − <i>a</i><sub>0</sub>³/6<i>k</i>² = <i>a</i><sub>0</sub>³/3<i>k</i>² = ${f(M.PULL.a0, 1)}³ / (3 × ${f(M.PULL.k, 1)}²) = ${f(M.X1, 1)} m</div><p>4. <i>t</i><sub>1</sub> után <i>a</i> = 0, tehát <i>v</i> állandóan ${f(M.V1, 1)} m/s marad:</p><div class="eq"><i>x</i>(5,00) = ${f(M.X1, 1)} + ${f(M.V1, 1)} × (5,00 − ${f(M.T1)}) = ${f(M.px(5), 1)} m</div>` },
  ],
  10: [
    { q: `Egy részecske mozgását az <i>x</i> = <i>t</i>³ − 3<i>t</i> (m, s) egyenlet írja le. Mekkora a gyorsulása abban a pillanatban, amikor a sebessége nulla (<i>t</i> &gt; 0)?`,
      choices: [`${p3(M.ca(M.T_TURN))} m/s²`, '0 m/s²', `${p3(M.cx(M.T_TURN))} m/s²`, `${p3(3 * M.CUBE.A * M.T_TURN)} m/s²`], answer: 0,
      why: `<p><i>v</i> = d<i>x</i>/d<i>t</i> = 3<i>t</i>² − 3 = 0, amikor <i>t</i> = ${f(M.T_TURN)} s. <i>a</i> = d<i>v</i>/d<i>t</i> = 6<i>t</i> = ${p3(M.ca(M.T_TURN))} m/s².</p><p>A nulla sebesség nem jelent nulla gyorsulást: a részecske irányt vált, tehát a sebessége változik. (${p3(M.cx(M.T_TURN))} m az akkori helyzete.)</p>` },
    { q: 'Egy részecske gyorsulása <i>a</i> = 6<i>t</i> (m/s²), <i>v</i>(0) = −3 m/s, <i>x</i>(0) = 0. Határozd meg <i>x</i>(<i>t</i>)-t, azt a <i>t</i> &gt; 0 időpontot, amikor visszatér az <i>x</i> = 0 helyre, és az akkori sebességét.',
      solution: `<p>1. Integráljunk egyszer: <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub>; a <i>v</i>(0) = −3 feltételből <i>C</i><sub>1</sub> = −3.</p><p>2. Integráljunk újra: <i>x</i> = <i>t</i>³ − 3<i>t</i> + <i>C</i><sub>2</sub>; az <i>x</i>(0) = 0 feltételből <i>C</i><sub>2</sub> = 0.</p><p>3. <i>x</i> = <i>t</i>(<i>t</i>² − 3) = 0, amikor <i>t</i> = √3 = ${f(Math.sqrt(3))} s.</p><div class="eq"><i>v</i>(√3) = 3(3) − 3 = ${f(M.cv(Math.sqrt(3)))} m/s</div><p>1 s-nál balra haladva elérte az <i>x</i> = −2 m-es helyet, majd jobbra visszafordult; ekkor gyorsabban halad, mint kezdetben.</p>` },
  ],
};

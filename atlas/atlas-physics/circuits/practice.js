// circuits/practice.js — AP Physics C style practice, one or two questions per page (keys are page indices, as in PAGES).
// Every number is computed here; a quantitative item keeps its choices' numbers in `nums` (in the units shown),
// and checks.mjs recomputes the keyed one by another route.
import * as M from './model.js';

const p = (x, d) => x.toFixed(d).replace('.', ',');
const { CU, E_CH } = M;

// ---- page 0: drift speed in a round copper wire; charge from a changing current ----
const P0 = { I: 3.0, D: 2.0e-3 };
const vd = A => P0.I / (CU.n * E_CH * A);
P0.v = vd(Math.PI * (P0.D / 2) ** 2);
P0.nums = [P0.v, vd(Math.PI * P0.D ** 2), vd(P0.D ** 2), vd((P0.D / 2) ** 2)].map(x => x * 1e3);   // right · diameter as radius · A = D² · forgot π
const P0b = { a: 4.0, b: 1.0, T: 4.0 };                     // I = a t − b t² (A), 0 to T
P0b.q = P0b.a * P0b.T ** 2 / 2 - P0b.b * P0b.T ** 3 / 3;
P0b.Imax = P0b.a ** 2 / (4 * P0b.b);
P0b.nums = [P0b.Imax * P0b.T, P0b.Imax * P0b.T / 2, P0b.q, P0b.a * P0b.T ** 2 / 2];   // peak × time · triangle · right · dropped the t² term
// ---- page 1: the page's thin nichrome wire; a tapered one ----
const { rho } = M.RES, L1 = 2.0, rA = M.RES.dThin / 2, rB = M.RES.dThick / 2;
const P1 = { R: M.rThin(L1) };
P1.nums = [rho * L1 / (Math.PI * M.RES.dThin ** 2), rho * L1 / rA ** 2, P1.R, rho * L1 / M.RES.dThin ** 2];   // diameter as radius · forgot π · right · A = d²
const P1b = { R: rho * L1 / (Math.PI * rA * rB) };
P1b.nums = [rho * L1 / (Math.PI * ((rA + rB) / 2) ** 2), (M.rThin(L1) + M.rThick(L1)) / 2, M.rThin(L1), P1b.R];   // mean radius · mean of the ends · thin end only · right
// ---- page 2: a hollow carbon cylinder, current flowing radially ----
const P2 = { rho: 3.5e-5, a: 0.010, b: 0.020, L: 0.050 };
P2.R = P2.rho * Math.log(P2.b / P2.a) / (2 * Math.PI * P2.L);
P2.nums = [P2.rho * (P2.b - P2.a) / (2 * Math.PI * P2.a * P2.L), P2.R, P2.rho * (P2.b - P2.a) / (2 * Math.PI * P2.b * P2.L), P2.rho * P2.L / (Math.PI * (P2.b ** 2 - P2.a ** 2))].map(x => x * 1e5);
// inner area only · right · outer area only · current along the axis instead
// ---- page 3: two of the page's bulbs in series; a ramped voltage ----
const { E: VB, R: RB } = M.BULB;
const P3 = { P: VB ** 2 / (2 * RB) };
P3.nums = [2 * VB ** 2 / RB, VB ** 2 / RB, P3.P, VB ** 2 / (4 * RB)];   // parallel · one bulb · right · each bulb
const P3b = { T: 10 };
P3b.E = VB ** 2 / RB * P3b.T / 3;
P3b.nums = [VB ** 2 / RB * P3b.T / 2, P3b.E, VB ** 2 / RB * P3b.T, (VB / 2) ** 2 / RB * P3b.T];   // average P linear · right · full P · P at the average V
// ---- page 4: the page's cell on 4 Ω; what r is best ----
const { E: EC, r: rC } = M.CELL, RL4 = 4;
const P4 = { V: EC * RL4 / (RL4 + rC) };
P4.nums = [EC, EC * rC / (RL4 + rC), P4.V, EC / 2];                 // ideal · the Ir drop · right · half
// ---- page 5: strips side by side ----
const P5 = { R0: 12 };
P5.R = P5.R0 / 2;                                                    // σ averages 2σ₀ across the width
P5.nums = [P5.R0 * Math.log(3) / 2, P5.R0 / 3, P5.R, P5.R0];         // strips in series · edge at 3σ₀ · right · σ₀ throughout
// ---- page 6: the page's combination with R₃ broken; R₃ as a variable resistor ----
const CB = M.COMBO;
const P6 = { I: CB.E / (CB.R1 + CB.R245) };
P6.nums = [CB.E / CB.Req, P6.I, CB.E / CB.R1, CB.E / CB.R245];      // unchanged · right · R₁ only · the 8 Ω only
const P6b = { R: CB.R1 * CB.R245 / (CB.R1 + CB.R245) };
P6b.nums = [P6b.R, CB.R1, CB.R245, CB.R1 + CB.R245];                 // right · R₁ only · the branch only · in series
// ---- page 7: the page's network with the 6 V battery replaced by a wire ----
const K7 = M.KIRCH, R345 = 1 / (1 / K7.R5 + 1 / (K7.R3 + K7.R4));
const P7 = { I: K7.E1 / (K7.R1 + K7.R2 + R345) };
const I1now = M.edgeI(K7, M.solve(K7.edges, 'bl'), 'R1');
P7.nums = [I1now, P7.I, K7.E1 / (K7.R1 + K7.R2), K7.E1 / (K7.R1 + K7.R2 + K7.R3 + K7.R4)].map(x => x * 1e3);   // unchanged · right · R₅ a short · R₅ ignored
const P7b = { dI: 1 / 44, E2zero: -2.4 };                            // from the solution below; checked numerically
// ---- page 8: the page's RC circuit ----
const { E: ER, tau } = M.RC, V8 = 9.0;
const P8 = { t: -tau * Math.log(1 - V8 / ER) };
P8.nums = [tau * Math.log(ER / V8), P8.t, tau * V8 / ER, tau];   // ln upside down · right · linear · τ
const P8b = { f: 1 - Math.exp(-2) };
P8b.nums = [(1 - Math.exp(-1)) * 100, P8b.f * 100, Math.exp(-1) * 100, 50];   // used e^(−t/RC) for the energy · right · what's left of q · half

export const PRACTICE = {
  0: [
    { q: `Egy rézvezeték átmérője <b>${p(P0.D * 1e3, 1)} mm</b>, rajta ${p(P0.I, 1)} A áram folyik (<i>n</i> = 8,5 × 10<sup>28</sup> m<sup>−3</sup>). Mekkora az elektronok sodródási sebessége?`,
      choices: P0.nums.map(x => `${p(x, 4)} mm/s`), answer: 0, nums: P0.nums,
      why: `<p>A keresztmetszetet a <b>sugárból</b> számítsuk: <i>A</i> = π(${p(P0.D / 2 * 1e3, 1)} mm)<sup>2</sup> = ${p(Math.PI * (P0.D / 2) ** 2 * 1e6, 3)} mm². Ezután</p><div class="eq"><i>v</i><sub>d</sub> = <i>I</i>/<i>neA</i> = ${P0.I} / (8,5×10<sup>28</sup> × 1,60×10<sup>−19</sup> × ${p(Math.PI * (P0.D / 2) ** 2 * 1e6, 3)}×10<sup>−6</sup>) = ${p(P0.v * 1e3, 4)} mm/s</div><p>Ha a sugár helyett az átmérővel számolnánk, ${p(P0.nums[1], 4)} mm/s adódna, ami a helyes érték negyede.</p>` },
    { q: `Egy vezetékben az áramerősség <i>I</i>(<i>t</i>) = ${p(P0b.a, 1)}<i>t</i> − ${p(P0b.b, 1)}<i>t</i><sup>2</sup> (A, ahol <i>t</i> másodpercben értendő), <i>t</i> = 0-tól ${p(P0b.T, 1)} s-ig. Mennyi töltés halad át egy keresztmetszeten?`,
      choices: P0b.nums.map(x => `${p(x, 1)} C`), answer: 2, nums: P0b.nums,
      why: `<div class="eq"><i>q</i> = ∫<i>I dt</i> = ∫<sub>0</sub><sup>${P0b.T}</sup> (${P0b.a}<i>t</i> − <i>t</i><sup>2</sup>) <i>dt</i> = ${p(P0b.a / 2, 0)}(${P0b.T})<sup>2</sup> − (${P0b.T})<sup>3</sup>/3 = ${p(P0b.a * P0b.T ** 2 / 2, 0)} − ${p(P0b.b * P0b.T ** 3 / 3, 2)} = ${p(P0b.q, 1)} C</div><p>Az <i>I</i>(<i>t</i>) görbe alatti terület egy ${p(P0b.Imax, 0)} A maximális értékű parabola integrálja. A maximum és az idő szorzata (${p(P0b.nums[0], 1)} C) túlbecsüli, a háromszög területe (${p(P0b.nums[1], 1)} C) alábecsüli a töltést.</p>` },
  ],
  1: [
    { q: `Az oldalon látható vékony nikrómhuzal hossza ${p(L1, 1)} m, fajlagos ellenállása ρ = 1,10 × 10<sup>−6</sup> Ω·m, <b>átmérője</b> pedig ${p(M.RES.dThin * 1e3, 1)} mm. Mekkora az ellenállása?`,
      choices: P1.nums.map(x => `${p(x, 2)} Ω`), answer: 2, nums: P1.nums,
      why: `<div class="eq"><i>R</i> = ρ<i>L</i>/<i>A</i> = ρ<i>L</i>/π<i>r</i><sup>2</sup> = 1,10×10<sup>−6</sup> × ${L1} / (π × (${p(rA * 1e3, 2)}×10<sup>−3</sup>)<sup>2</sup>) = ${p(P1.R, 2)} Ω</div><p>A sugár az átmérő fele; ha tévesen az átmérőt használnánk sugárként, ${p(P1.nums[0], 2)} Ω-ot kapnánk, ami a helyes érték negyede.</p>` },
    { q: `Egy ${p(L1, 1)} m hosszú nikrómrúd sugara az egyik végén ${p(rA * 1e3, 2)} mm, a másikon ${p(rB * 1e3, 2)} mm, a változás pedig lineáris. Mekkora a rúd két vége közötti ellenállás?`,
      choices: P1b.nums.map(x => `${p(x, 2)} Ω`), answer: 3, nums: P1b.nums,
      why: `<p>A <i>dx</i> hosszúságú szeletek sorosan kapcsolódnak; mindegyik ellenállása <i>dR</i> = ρ <i>dx</i>/π<i>r</i>(<i>x</i>)<sup>2</sup>, ahol <i>r</i> = <i>a</i> + (<i>b</i> − <i>a</i>)<i>x</i>/<i>L</i>, így <i>dx</i> = <i>L dr</i>/(<i>b</i> − <i>a</i>):</p><div class="eq"><i>R</i> = (ρ<i>L</i>/π(<i>b</i> − <i>a</i>)) ∫<sub><i>a</i></sub><sup><i>b</i></sup> <i>dr</i>/<i>r</i><sup>2</sup> = ρ<i>L</i>/π<i>ab</i> = ${p(P1b.R, 2)} Ω</div><p>Az eredmény sem a közepes sugárra épülő becslés (${p(P1b.nums[0], 2)} Ω), sem a két vég értékének átlaga (${p(P1b.nums[1], 2)} Ω): a vékonyabb vég hatása nagyobb, de nem kizárólagos.</p>` },
  ],
  2: [
    { q: 'Az oldalon bemutatott áramkörben egy 6 V-os elem, egy 3 Ω-os ellenállás és ideális vezetékek vannak. Mekkora a potenciálkülönbség a pozitív elemkivezetést az ellenállással összekötő vezeték két vége között?',
      choices: ['6 V', '3 V', '2 V', '0 V'], answer: 3,
      why: '<p>Az ideális vezeték ellenállása <i>R</i> = 0, ezért rajta Δ<i>V</i> = <i>IR</i> = 0 a feszültségesés, bármilyen áram folyik is. A vezeték minden pontjának potenciálja megegyezik az elem pozitív kivezetésének potenciáljával; a teljes 6 V feszültség az ellenálláson esik.</p>' },
    { q: `Egy széncső fajlagos ellenállása ρ = ${p(P2.rho * 1e5, 1)} × 10<sup>−5</sup> Ω·m, belső sugara ${p(P2.a * 100, 0)} cm, külső sugara ${p(P2.b * 100, 0)} cm, hossza pedig ${p(P2.L * 100, 0)} cm. Az áram <b>sugárirányban</b>, a belső felszíntől a külső felé folyik. Mekkora a cső ellenállása?`,
      choices: P2.nums.map(x => `${p(x, 2)} × 10<sup>−5</sup> Ω`), answer: 1, nums: P2.nums,
      why: `<p>A vékony, hengeres rétegek sorosan kapcsolódnak; mindegyik radiális vastagsága <i>dr</i>, az áram irányára merőleges felülete pedig 2π<i>rL</i>:</p><div class="eq"><i>R</i> = ∫<sub><i>a</i></sub><sup><i>b</i></sup> ρ <i>dr</i>/2π<i>rL</i> = (ρ/2π<i>L</i>) ln(<i>b</i>/<i>a</i>) = ${p(P2.R * 1e5, 2)} × 10<sup>−5</sup> Ω</div><p>A keresztmetszeti felület az <i>r</i> sugárral nő, ezért sem a belső felülettel (${p(P2.nums[0], 2)}), sem a külsővel (${p(P2.nums[2], 2)}) számoló eredmény nem helyes.</p>` },
  ],
  3: [
    { q: `Az oldalon bemutatott, egyenként ${RB} Ω-os izzók közül kettőt <b>sorosan</b> kapcsolunk a ${VB} V-os elemre. Mekkora a két izzó együttes teljesítménye?`,
      choices: P3.nums.map(x => `${p(x, 1)} W`), answer: 2, nums: P3.nums,
      why: `<p>Soros kapcsolásban <i>R</i><sub>eq</sub> = ${2 * RB} Ω, ezért</p><div class="eq"><i>P</i> = Δ<i>V</i><sup>2</sup>/<i>R</i><sub>eq</sub> = ${VB}<sup>2</sup>/${2 * RB} = ${p(P3.P, 1)} W</div><p>Ez az egy izzó teljesítményének fele (${p(P3.nums[1], 1)} W): az áram a felére csökken, és mindkét izzó az eredeti teljesítményének negyedét kapja (${p(P3.nums[3], 1)} W). Párhuzamos kapcsolásban az összteljesítmény ${p(P3.nums[0], 1)} W lenne.</p>` },
    { q: `Egy ${RB} Ω-os ellenállás feszültsége egyenletesen, 0-ról ${VB} V-ra nő ${P3b.T} s alatt. Mennyi energia alakul hővé ezalatt?`,
      choices: P3b.nums.map(x => `${p(x, 1)} J`), answer: 1, nums: P3b.nums,
      why: `<p>Ha Δ<i>V</i> = (${VB}/${P3b.T})<i>t</i>, akkor <i>P</i> = Δ<i>V</i><sup>2</sup>/<i>R</i> a <i>t</i><sup>2</sup>-tel arányosan nő:</p><div class="eq"><i>E</i> = ∫<i>P dt</i> = ∫<sub>0</sub><sup><i>T</i></sup> (${VB}<i>t</i>/${P3b.T})<sup>2</sup>/${RB} <i>dt</i> = (${VB}<sup>2</sup>/${RB})·<i>T</i>/3 = ${p(P3b.E, 1)} J</div><p>A teljesítmény lineáris átlagolása (${p(P3b.nums[0], 1)} J), illetve az átlagfeszültséggel való számolás (${p(P3b.nums[3], 1)} J) nem veszi figyelembe, hogy <i>P</i> Δ<i>V</i> négyzetével arányos.</p>` },
  ],
  4: [
    { q: `Az oldalon bemutatott elem elektromotoros ereje ℰ = ${EC} V, belső ellenállása pedig <i>r</i> = ${rC} Ω; egy ${RL4} Ω-os izzót táplál. Mekkora a kapocsfeszültség?`,
      choices: P4.nums.map(x => `${p(x, 1)} V`), answer: 2, nums: P4.nums,
      why: `<div class="eq"><i>I</i> = ℰ/(<i>R</i> + <i>r</i>) = ${EC}/${RL4 + rC} = ${p(EC / (RL4 + rC), 1)} A, &nbsp; Δ<i>V</i> = ℰ − <i>Ir</i> = ${EC} − ${p(EC / (RL4 + rC) * rC, 1)} = ${p(P4.V, 1)} V</div><p>Az elektromotoros erő csak akkor egyenlő a kapocsfeszültséggel, ha nem folyik áram; az elem belső ellenállásán ${p(P4.nums[1], 1)} V feszültség esik.</p>` },
    { q: `Most az izzó ellenállása rögzített: <i>R</i> = ${RL4} Ω. Az elem <i>r</i> belső ellenállása szabadon választható (ℰ változatlan). Melyik <i>r</i> esetén világít legfényesebben az izzó?`,
      choices: [`<i>r</i> = ${2 * RL4} Ω`, `<i>r</i> = ${RL4} Ω, azonos a terheléssel`, `<i>r</i> = ${RL4 / 2} Ω`, '<i>r</i> = 0'], answer: 3,
      why: `<p><i>P</i> = ℰ<sup>2</sup><i>R</i>/(<i>R</i> + <i>r</i>)<sup>2</sup>, most pedig <i>r</i> a változó:</p><div class="eq"><i>dP</i>/<i>dr</i> = −2ℰ<sup>2</sup><i>R</i>/(<i>R</i> + <i>r</i>)<sup>3</sup> < 0</div><p>Ez minden <i>r</i> esetén igaz, így a teljesítmény a legkisebb, azaz nulla belső ellenállásnál maximális. Az <i>R</i> = <i>r</i> feltétel akkor ad maximális teljesítményt, ha az <b>terhelőellenállást</b> változtatjuk rögzített elem mellett, nem fordítva.</p>` },
  ],
  5: [
    { q: 'Ideális 9 V-os elemre egy negyedik ellenállást kapcsolunk párhuzamosan az oldalon szereplő 2, 4 és 6 Ω-os ellenállásokkal. Hogyan változik (i) a 2 Ω-os ág árama és (ii) az elemből folyó áram?',
      choices: ['(i) nő; (ii) nő', '(i) nem változik; (ii) nő', '(i) csökken; (ii) nő', '(i) csökken; (ii) nem változik'], answer: 1,
      why: '<p>Minden ág továbbra is a teljes 9 V feszültségre kapcsolódik, ezért a 2 Ω-os ág árama 9/2 = 4,5 A marad. Az új ág saját áramot vesz fel, az elem pedig az ágáramok összegét adja: több útvonal, kisebb <i>R</i><sub>eq</sub>, nagyobb összáram. (Belső ellenállás esetén csökkenne a kapocsfeszültség, így az ágáram kissé kisebb lenne.)</p>' },
    { q: `Egy homogén vezetőképességű rúd ellenállása a két vége között ${P5.R0} Ω lenne. Ehelyett a vezetőképesség <b>a szélesség mentén</b> lineárisan nő: az egyik szélen σ<sub>0</sub>, a másikon 3σ<sub>0</sub>. Mekkora a rúd ellenállása?`,
      choices: P5.nums.map(x => `${p(x, 2)} Ω`), answer: 2, nums: P5.nums,
      why: `<p>A <i>dy</i> szélességű, hosszanti sávok ugyanahhoz a két végponthoz csatlakoznak, tehát <b>párhuzamosak</b>; a vezetőképességük összeadódik:</p><div class="eq">1/<i>R</i> = ∫<sub>0</sub><sup><i>w</i></sup> σ(<i>y</i>)<i>t dy</i>/<i>L</i> = (σ<sub>0</sub><i>wt</i>/<i>L</i>)·∫<sub>0</sub><sup>1</sup>(1 + 2<i>u</i>) <i>du</i> = 2/<i>R</i><sub>0</sub></div><p><i>R</i> = ${P5.R0}/2 = ${p(P5.R, 2)} Ω. Ha a sávokat sorosan kapcsolnánk össze, (ln 3/2)<i>R</i><sub>0</sub> = ${p(P5.nums[0], 2)} Ω adódna.</p>` },
  ],
  6: [
    { q: `Az oldalon szereplő kapcsolásban (9 V; R<sub>1</sub> = 2 Ω, R<sub>3</sub> = 2 Ω, R<sub>2</sub> + R<sub>4</sub> + R<sub>5</sub> = ${CB.R245} Ω) az R<sub>3</sub> kiég, azaz megszakad. Mekkora lesz az R<sub>1</sub>-en folyó áram?`,
      choices: P6.nums.map(x => `${p(x, 2)} A`), answer: 1, nums: P6.nums,
      why: `<p>Az R<sub>3</sub> kiesik, így az R<sub>1</sub> és a ${CB.R245} Ω-os ellenálláslánc egyszerűen sorosan kapcsolódik:</p><div class="eq"><i>I</i> = 9 V / (2 + ${CB.R245}) Ω = ${p(P6.I, 2)} A</div><p>Ez kisebb az előző ${p(P6.nums[0], 2)} A-nél, mert egy párhuzamos ág eltávolítása <i>növeli</i> az eredő ellenállást.</p>` },
    { q: 'Az R<sub>3</sub> helyére változtatható <i>x</i> ellenállást teszünk, a többi elem változatlan marad. Melyik <i>x</i> esetén maximális az rajta disszipált teljesítmény?',
      choices: P6b.nums.map(x => `${p(x, 1)} Ω`), answer: 0, nums: P6b.nums,
      why: `<p>Az <i>x</i> kapcsai felől nézve a hálózat többi része az elemmel sorba kapcsolt R<sub>1</sub> és a ${CB.R245} Ω-os ág párhuzamos kapcsolása. Ha eltávolítjuk <i>x</i>-et, a Thévenin-feszültség ℰ<sub>th</sub> = 9 × ${CB.R245}/${CB.R1 + CB.R245} = ${p(9 * CB.R245 / (CB.R1 + CB.R245), 1)} V, a Thévenin-ellenállás pedig <i>R</i><sub>th</sub> = 2 × ${CB.R245}/(2 + ${CB.R245}) = ${p(P6b.R, 1)} Ω. Ezért</p><div class="eq"><i>P</i>(<i>x</i>) = ℰ<sub>th</sub><sup>2</sup><i>x</i>/(<i>R</i><sub>th</sub> + <i>x</i>)<sup>2</sup>, &nbsp; <i>dP</i>/<i>dx</i> = 0 → <i>x</i> = <i>R</i><sub>th</sub> = ${p(P6b.R, 1)} Ω</div><p>Ha csak az R<sub>1</sub> értékét vennénk figyelembe (2 Ω), figyelmen kívül hagynánk, hogy a ${CB.R245} Ω-os ág is az <i>x</i> kapcsaira csatlakozik.</p>` },
  ],
  7: [
    { q: `Az oldalon szereplő áramkörben a ${K7.E2} V-os elemet ideális vezetékkel helyettesítjük. Mekkora lesz a ${K7.E1} V-os elemen átfolyó áram (<i>I</i><sub>1</sub>)?`,
      choices: P7.nums.map(x => `${p(x, 0)} mA`), answer: 1, nums: P7.nums,
      why: `<p>Az egyetlen megmaradó elemmel egyszerűsíthető a hálózat: az R<sub>3</sub> + R<sub>4</sub> = ${K7.R3 + K7.R4} Ω párhuzamosan kapcsolódik az R<sub>5</sub> = ${K7.R5} Ω ellenállással; eredőjük ${p(R345, 3)} Ω. Ez soros kapcsolatban van az R<sub>1</sub> + R<sub>2</sub> = ${K7.R1 + K7.R2} Ω értékkel:</p><div class="eq"><i>I</i><sub>1</sub> = ${K7.E1} V / ${p(K7.R1 + K7.R2 + R345, 3)} Ω = ${p(P7.I * 1e3, 0)} mA</div><p>Ez kisebb, mint az eredeti ${p(I1now * 1e3, 0)} mA. A szuperpozíció alapján a 6 V-os elem (pozitív pólusa alul) ${p((I1now - P7.I) * 1e3, 0)} mA-rel növelte <i>I</i><sub>1</sub> értékét. Ha az R<sub>5</sub>-öt rövidzárnak tekintenénk, ${p(P7.nums[2], 0)} mA-t kapnánk; ha kihagynánk, ${p(P7.nums[3], 0)} mA adódna.</p>` },
    { q: `Szabadon kidolgozható feladat. Az oldalon látható áramkörben a második elem ℰ<sub>2</sub> elektromotoros ereje (pozitív pólusa az ábrán alul van) legyen változó. Az oldalon megadott két hurokegyenlet és az <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub> összefüggés segítségével határozd meg <i>dI</i><sub>3</sub>/<i>d</i>ℰ<sub>2</sub> értékét, majd azt az ℰ<sub>2</sub>-t, amelynél <i>I</i><sub>3</sub> = 0.`,
      solution: `<p>1. hurok: 20<i>I</i><sub>1</sub> + 5<i>I</i><sub>2</sub> = 12. 2. hurok: 40<i>I</i><sub>3</sub> − 5<i>I</i><sub>2</sub> = ℰ<sub>2</sub>. Helyettesítsük az 1. hurokba az <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub> összefüggést:</p><div class="eq">25<i>I</i><sub>2</sub> + 20<i>I</i><sub>3</sub> = 12 &nbsp;→&nbsp; <i>I</i><sub>2</sub> = (12 − 20<i>I</i><sub>3</sub>)/25</div><div class="eq">40<i>I</i><sub>3</sub> − (12 − 20<i>I</i><sub>3</sub>)/5 = ℰ<sub>2</sub> &nbsp;→&nbsp; <i>I</i><sub>3</sub> = (ℰ<sub>2</sub> + 2,4)/44</div><p>Így <i>dI</i><sub>3</sub>/<i>d</i>ℰ<sub>2</sub> = 1/44 A/V = ${p(P7b.dI * 1e3, 1)} mA/V. Mivel az áramkör lineáris, ez minden ℰ<sub>2</sub> értékre igaz. Ha ℰ<sub>2</sub> = 6 V, akkor <i>I</i><sub>3</sub> = 8,4/44 = ${p(8.4 / 44, 3)} A, ahogy az oldalon is látható. <i>I</i><sub>3</sub> = 0 esetén ℰ<sub>2</sub> = ${p(P7b.E2zero, 1)} V: egy 2,4 V-os elem, amelynek pozitív pólusa <b>felül</b> van, éppen kiegyenlíti az R<sub>5</sub>-ön keresztül a 12 V-os elem hatását.</p>`, val: P7b },
  ],
  8: [
    { q: `Az oldalon bemutatott RC-áramkörben ℰ = ${ER} V és τ = <i>RC</i> = ${p(tau, 1)} s. A teljesen kisütött kondenzátor feszültsége mennyi idő alatt éri el a ${p(V8, 1)} V-ot?`,
      choices: P8.nums.map(x => `${p(x, 2)} s`), answer: 1, nums: P8.nums,
      why: `<div class="eq">Δ<i>V</i><sub>C</sub> = ℰ(1 − e<sup>−<i>t</i>/τ</sup>) &nbsp;→&nbsp; <i>t</i> = −τ ln(1 − Δ<i>V</i><sub>C</sub>/ℰ) = ${p(tau, 1)} s × ln ${p(ER / (ER - V8), 0)} = ${p(P8.t, 2)} s</div><p>A folyamat nem lineáris (${p(P8.nums[2], 2)} s): a kondenzátor feltöltődésével lassul a töltés. Egy időállandó alatt a feszültség csak az ${ER} V 63%-át éri el.</p>` },
    { q: 'A teljesen feltöltött kondenzátor most az <i>R</i> ellenálláson keresztül sül ki. A benne tárolt energia mekkora hányada alakul hővé egy időállandó alatt?',
      choices: P8b.nums.map(x => `${p(x, 1)} %`), answer: 1, nums: P8b.nums,
      why: `<p>Az áram <i>I</i><sub>0</sub>e<sup>−<i>t</i>/τ</sup>, ezért az <i>I</i><sup>2</sup><i>R</i> teljesítmény kétszer ilyen gyorsan cseng le:</p><div class="eq"><i>E</i> = ∫<sub>0</sub><sup>τ</sup> <i>I</i><sub>0</sub><sup>2</sup><i>R</i> e<sup>−2<i>t</i>/τ</sup> <i>dt</i> = ½<i>I</i><sub>0</sub><sup>2</sup><i>R</i>τ(1 − e<sup>−2</sup>) = <i>U</i><sub>0</sub>(1 − e<sup>−2</sup>)</div><p>(½<i>I</i><sub>0</sub><sup>2</sup><i>R</i>τ = <i>Q</i><sup>2</sup>/2<i>C</i> = <i>U</i><sub>0</sub>.) Tehát az energia ${p(P8b.f * 100, 1)}%-a alakul hővé. A töltés 36,8%-ra csökkent, az energia viszont <i>q</i><sup>2</sup>-tel arányos: csak e<sup>−2</sup> = ${p(Math.exp(-2) * 100, 1)}% marad.</p>` },
  ],
};

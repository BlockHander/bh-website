// magnetism/practice.js — AP Physics C style practice, one or two questions per page (keys are page indices, as in PAGES).
// Every number is computed here; a quantitative item keeps its choices' numbers in `nums` (in the units shown),
// and checks.mjs recomputes the keyed one by another route.
import * as M from './model.js';

const p = (x, d) => x.toFixed(d).replace('.', ',');
const { MU0, QE, MP } = M;
const k2 = MU0 / (2 * Math.PI);                                       // μ₀/2π = 2×10⁻⁷ T·m/A

// ---- page 0: flux through a dome in a uniform field ----
const P0 = { B: 0.40, R: 0.050 };
P0.phi = P0.B * Math.PI * P0.R ** 2;
P0.nums = [P0.B * 2 * Math.PI * P0.R ** 2, 0, P0.phi, P0.B * 4 * Math.PI * P0.R ** 2].map(x => x * 1e3);   // dome's area · closed-surface zero · right · whole sphere
// ---- page 1: the force averaged over the page's sweep of θ ----
const F1 = M.RHR.Fmax;
const P1 = { avg: 2 / Math.PI * F1 };
P1.nums = [F1 / 2, P1.avg, F1, F1 / Math.SQRT2].map(x => x / 1e-14);    // linear in θ · right · peak · rms
// ---- page 2: a deuteron through the page's 200 V ----
const rp = M.CYC.r[1];
const P2 = { m: 2 * MP, V: M.CYC.dV[1] };
P2.r = Math.sqrt(2 * P2.m * QE * P2.V) / (QE * M.CYC.B);
P2.nums = [2 * rp, rp, rp / Math.SQRT2, P2.r].map(x => x * 100);       // r ∝ m · unchanged · upside down · right
// ---- page 3: the page's selector ----
const { E: SE, B: SB, v0 } = M.SEL;
const P3 = { v: 1.25 * v0 };
P3.F = QE * (P3.v * SB - SE);
P3.nums = [QE * SE, P3.F, QE * P3.v * SB, QE * (P3.v * SB + SE)].map(x => x / 1e-17);   // qE only · right · qvB only · added
const S0 = M.SEL.paths[0], s0 = S0[S0.length - 1];
const P3b = { vi: M.SEL.k[0] * v0, dy: +Math.abs(s0.p[1] * 100).toFixed(3) / 100 };   // the drop as shown, from the model's path
P3b.v = Math.sqrt(P3b.vi ** 2 + 2 * QE * SE * P3b.dy / MP);
P3b.nums = [P3b.vi, Math.sqrt(P3b.vi ** 2 - 2 * QE * SE * P3b.dy / MP), P3b.v, v0].map(x => x / 1e4);   // unchanged · sign · right · E/B
// ---- page 4: turning the page's loop over; a semicircular wire ----
const { mu, B: LB } = M.LOOP;
const P4 = { W: 2 * mu * LB };
P4.nums = [mu * LB, Math.PI * mu * LB, 0, P4.W];                      // only to 90° · τ_max × π · start = end? · right
const P4b = { I: 2.0, R: 0.10, B: 0.50 };
P4b.F = 2 * P4b.I * P4b.R * P4b.B;
P4b.nums = [Math.PI * P4b.I * P4b.R * P4b.B, P4b.F, 0, P4b.I * P4b.R * P4b.B];   // arc length · right · cancels · radius
// ---- page 5: inside the page's thick wire; the page's rectangle ----
const { I: AI, a: Aa } = M.AMP, r5 = 0.005;
const P5 = { B: MU0 * AI * r5 / (2 * Math.PI * Aa ** 2) };
P5.nums = [k2 * AI / r5, k2 * AI / Aa, k2 * AI * r5 ** 2 / Aa ** 3, P5.B].map(x => x * 1e6);   // outside formula · surface value · ∝ r² · right
const { a: Fa, c: Fc, b: Fb } = M.FLUX, area5 = Fb * Fc;
P5.fnums = [k2 * AI / (Fa + Fc / 2) * area5, k2 * AI / Fa * area5, M.FLUX.phi, k2 * AI / (Fa + Fc) * area5].map(x => x * 1e6);   // B at the middle · near side · right · far side
// ---- page 6: the page's ring on its axis; a semicircle with radial leads ----
const { R: RR, I: RI, Bc } = M.RING;
const P6 = { B: M.ringAxis(RR) };
P6.nums = [P6.B, Bc / 2, Bc, Bc / 4].map(x => x * 1e6);              // right · halved · centre · 1/z²
const P6b = { B: Bc / 2 };
P6b.nums = [Bc, Bc / 2 + k2 * RI / RR, P6b.B, k2 * RI / RR].map(x => x * 1e6);   // whole loop · leads added · right · leads only
// ---- page 7: a rod perpendicular to a long wire ----
const P7 = { I1: M.WIRES.I, I2: M.WIRES.I, r1: 0.05, r2: 0.25 };
P7.F = k2 * P7.I1 * P7.I2 * Math.log(P7.r2 / P7.r1);
const L7 = P7.r2 - P7.r1;
P7.nums = [P7.F, k2 * P7.I1 / ((P7.r1 + P7.r2) / 2) * P7.I2 * L7, k2 * P7.I1 / P7.r1 * P7.I2 * L7, k2 * P7.I1 / P7.r2 * P7.I2 * L7].map(x => x * 1e3);   // right · B at the middle · near end · far end
// ---- page 8: the page's toroid at 12 cm; the end of the page's solenoid ----
const { N: TN, I: TI, R0 } = M.TOR, r8 = 0.12;
const P8 = { B: MU0 * TN * TI / (2 * Math.PI * r8) };
P8.nums = [MU0 * TN * TI / (2 * Math.PI * M.TOR.a), 0, MU0 * TN * TI / (2 * Math.PI * R0), P8.B].map(x => x * 1e6);   // used the tube radius · "outside" · mean radius · right
const { L: SL, R: SR } = M.SOL;
const P8b = { B: M.SOL.B / 2 * SL / Math.hypot(SL, SR) };
P8b.nums = [P8b.B, M.SOL.B, M.SOL.B / 4, 0].map(x => x * 1e6);       // right · the long-solenoid value · quarter · "outside"

export const PRACTICE = {
  0: [
    { q: 'A feladat ábráján látható rúdmágnes északi pólusa körül zárt doboz van. A dobozon kifelé áthaladó eredő mágneses fluxus',
      choices: ['nulla: ugyanannyi fluxus lép be, mint amennyi kilép', 'pozitív: az erővonalak kilépnek az északi pólusból', 'negatív: a mágnes belsejében a mező a doboz felé tart', 'pozitív, és nagyobb, ha nagyobb a doboz'], answer: 0,
      why: '<p>Minden zárt felületre ∮<b>B</b>·<i>d</i><b>A</b> = 0: mágneses töltések nincsenek. Az erővonalak a külső lapokon kilépnek, de ugyanennyi lép be azon a lapon, amely átvágja a mágnest; ott a belső mező délről észak felé, az északi vég irányába mutat. A mágneses pólus nem úgy forrása <b>B</b>-nek, ahogy az elektromos töltés az <b>E</b>-nek.</p>' },
    { q: `Homogén, ${p(P0.B, 2)} T indukciójú mágneses mező függőlegesen felfelé mutat. Egy ${p(P0.R * 100, 0)} cm sugarú, nyitott félgömb alakú búra felfelé néző domború felével egy vízszintes asztalon áll. Mennyi a domború felületen kifelé áthaladó mágneses fluxus?`,
      choices: P0.nums.map(x => `${p(x, 2)} mWb`), answer: 2, nums: P0.nums,
      why: `<p>A búra és az alatta lévő körlap együtt zárt felületet alkot, ezért a fluxusaik kiegyenlítik egymást: a búra felületén kifelé áthaladó fluxus megegyezik a körlapon befelé áthaladó <i>B</i>π<i>R</i><sup>2</sup> fluxussal. Integrálással is megkapható, ha θ-t a függőlegestől mérjük:</p><div class="eq">Φ = ∫ <i>B</i> cos θ · 2π<i>R</i><sup>2</sup> sin θ <i>d</i>θ (0-tól π/2-ig) = <i>B</i>π<i>R</i><sup>2</sup> = ${p(P0.phi * 1e3, 2)} mWb</div><p>A <i>B</i> × 2π<i>R</i><sup>2</sup> szorzat (${p(P0.nums[0], 2)} mWb) figyelmen kívül hagyná, hogy a búra nagy részén <b>B</b> nem merőleges a felületre.</p>` },
  ],
  1: [
    { q: 'Egy elektron +<i>x</i> irányban mozog egy +<i>y</i> irányú homogén mágneses mezőben. Milyen irányú mágneses erő hat rá?',
      choices: ['+<i>z</i> irányú', '−<i>y</i> irányú', 'semmilyen: az erő nulla', '−<i>z</i> irányú'], answer: 3,
      why: '<p><b>F</b> = <i>q</i><b>v</b> × <b>B</b>, és <i>x̂</i> × <i>ŷ</i> = +<i>ẑ</i>. Az elektron töltése negatív, ezért az erő iránya megfordul: −<i>z</i>. Az erő soha nem <b>B</b> irányába mutat, hanem merőleges mind <b>v</b>-re, mind <b>B</b>-re.</p>' },
    { q: `Az ábrán a proton <b>v</b> sebességvektora és <b>B</b> között mért θ szög egyenletesen változik 0°-tól 180°-ig (<i>F</i><sub>max</sub> = <i>qvB</i> = ${p(F1 / 1e-14, 2)} × 10<sup>−14</sup> N). Mennyi az erő nagyságának átlaga a teljes szögváltozás során?`,
      choices: P1.nums.map(x => `${p(x, 2)} × 10<sup>−14</sup> N`), answer: 1, nums: P1.nums,
      why: `<p>Mivel θ időben egyenletesen változik, az időátlag a θ szerinti átlaggal egyezik meg:</p><div class="eq">⟨<i>F</i>⟩ = (1/π) ∫<sub>0</sub><sup>π</sup> <i>qvB</i> sin θ <i>d</i>θ = (2/π)<i>qvB</i> = ${p(P1.avg / 1e-14, 2)} × 10<sup>−14</sup> N</div><p>Ez nem a maximális erő fele (${p(P1.nums[0], 2)}): a sin θ nem egyenes vonal, az erő hosszabb ideig van a maximum közelében.</p>` },
  ],
  2: [
    { q: `Egy deuteront (töltése +<i>e</i>, tömege 2<i>m</i><sub>p</sub>) nyugalomból a feladatban szereplő ${P2.V} V feszültséggel gyorsítunk fel, majd ugyanabba a ${p(M.CYC.B, 2)} T indukciójú mezőbe lép be, amelyben a ${P2.V} V feszültséggel gyorsított proton <i>r</i> = ${p(rp * 100, 2)} cm sugarú körpályán mozog. Mekkora a deuteron pályájának sugara?`,
      choices: P2.nums.map(x => `${p(x, 2)} cm`), answer: 3, nums: P2.nums,
      why: `<p>A töltés és a Δ<i>V</i> azonos, tehát a mozgási energia is ugyanakkora: <i>e</i>Δ<i>V</i>. Ekkor <i>mv</i> = √(2<i>m</i> · <i>e</i>Δ<i>V</i>), így</p><div class="eq"><i>r</i> = <i>mv</i>/<i>qB</i> = √(2<i>m</i>Δ<i>V</i>/<i>q</i>)/<i>B</i> ∝ √<i>m</i> &nbsp;→&nbsp; √2 × ${p(rp * 100, 2)} cm = ${p(P2.r * 100, 2)} cm</div><p>A kétszeres tömeg nem jelent kétszeres sugarat (${p(P2.nums[0], 2)} cm), mert a deuteron sebessége √2-szer kisebb.</p>` },
    { q: `Kidolgozandó feladat. Egy <i>q</i> töltésű, <i>m</i> tömegű részecske <b>v</b> sebessége merőleges a <b>B</b> = <i>B</i><i>ẑ</i> homogén mezőre. Newton II. törvényéből kiindulva írd fel a <i>v<sub>x</sub></i> és <i>v<sub>y</sub></i> komponensekre vonatkozó differenciálegyenleteket, oldd meg őket, és határozd meg a keringési időt. Számítsd ki a feladatban szereplő protonokra, ha <i>B</i> = ${p(M.CYC.B, 2)} T.`,
      solution: `<p><b>F</b> = <i>q</i><b>v</b> × <b>B</b>, ahol <b>v</b> × <i>ẑ</i> = (<i>v<sub>y</sub></i>, −<i>v<sub>x</sub></i>, 0):</p><div class="eq"><i>m dv<sub>x</sub></i>/<i>dt</i> = <i>qBv<sub>y</sub></i>, &nbsp; <i>m dv<sub>y</sub></i>/<i>dt</i> = −<i>qBv<sub>x</sub></i></div><p>Deriváljuk az első egyenletet, majd használjuk fel a másodikat: <i>d</i><sup>2</sup><i>v<sub>x</sub></i>/<i>dt</i><sup>2</sup> = −ω<sup>2</sup><i>v<sub>x</sub></i>, ahol ω = <i>qB</i>/<i>m</i>. Ebből</p><div class="eq"><i>v<sub>x</sub></i> = <i>v</i> cos ω<i>t</i>, &nbsp; <i>v<sub>y</sub></i> = −<i>v</i> sin ω<i>t</i></div><p>A sebesség nagysága <i>v</i> marad; újabb integrálással az <i>v</i>/ω = <i>mv</i>/<i>qB</i> sugarú körpálya adódik, amely a +<i>z</i> irányból nézve az óramutató járásával megegyezően fut be, ha <i>q</i> > 0. A keringési idő nem függ <i>v</i>-től:</p><div class="eq"><i>T</i> = 2π/ω = 2π<i>m</i>/<i>qB</i> = 2π × 1,67×10<sup>−27</sup> / (1,60×10<sup>−19</sup> × ${p(M.CYC.B, 2)}) = ${p(M.CYC.T * 1e6, 3)} μs</div><p>Ezért találkozik újra a kiindulópontban minden fordulat után az ábrán szereplő, 50 V-tal és 200 V-tal gyorsított proton.</p>`, val: M.CYC.T },
  ],
  3: [
    { q: `Az ábrán látható sebességszelektorban (<i>E</i> = ${p(SE, 0)} V/m lefelé, <i>B</i> = ${p(SB, 3)} T a lap síkja mögé mutat) egy proton 1,25<i>E</i>/<i>B</i> = ${p(P3.v / 1e5, 3)} × 10<sup>5</sup> m/s sebességgel lép be. Mekkora az eredő erő nagysága a belépéskor?`,
      choices: P3.nums.map(x => `${p(x, 1)} × 10<sup>−17</sup> N`), answer: 1, nums: P3.nums,
      why: `<p>A két erő ellentétes irányú: <i>qE</i> lefelé, <i>qvB</i> felfelé mutat. Ha a sebesség nagyobb, mint <i>E</i>/<i>B</i>, a mágneses erő lesz nagyobb:</p><div class="eq"><i>F</i> = <i>q</i>(<i>vB</i> − <i>E</i>) = 1,60×10<sup>−19</sup> × (${p(P3.v * SB, 0)} − ${p(SE, 0)}) = ${p(P3.F / 1e-17, 1)} × 10<sup>−17</sup> N, felfelé</div><p>Az erők összeadása (${p(P3.nums[3], 1)}) figyelmen kívül hagyná, hogy ellentétes irányúak; a készülék működése éppen ezen alapul.</p>` },
    { q: `Az ábrán látható lassú proton ${p(P3b.vi / 1e4, 1)} × 10<sup>4</sup> m/s sebességgel lép be, majd a lemezeket a belépési pontnál ${p(P3b.dy * 100, 3)} cm-rel lejjebb hagyja el (a negatív lemez felé). Mekkora a sebessége kilépéskor?`,
      choices: P3b.nums.map(x => `${p(x, 2)} × 10<sup>4</sup> m/s`), answer: 2, nums: P3b.nums,
      why: `<p>A munka ∫<b>F</b>·<i>d</i><b>s</b>. A mágneses erő mindig merőleges <i>d</i><b>s</b>-re, így nem végez munkát; a proton lefelé mozdulásakor az elektromos erő <i>qE</i>Δ<i>y</i> munkát végez:</p><div class="eq">½<i>mv</i><sup>2</sup> = ½<i>mv</i><sub>i</sub><sup>2</sup> + <i>qE</i>Δ<i>y</i> &nbsp;→&nbsp; <i>v</i> = √(<i>v</i><sub>i</sub><sup>2</sup> + 2<i>qE</i>Δ<i>y</i>/<i>m</i>) = ${p(P3b.v / 1e4, 2)} × 10<sup>4</sup> m/s</div><p>Lefelé, az alacsonyabb potenciál felé haladva felgyorsul. Nem éri el az <i>E</i>/<i>B</i> = ${p(v0 / 1e4, 1)} × 10<sup>4</sup> m/s sebességet: a részecske nem ehhez a sebességhez tart.</p>` },
  ],
  4: [
    { q: `Az ábrán látható hurok (μ = ${p(mu, 2)} A·m², <i>B</i> = ${p(LB, 2)} T) lassan elfordul θ = 0°-tól (μ párhuzamos <b>B</b>-vel) θ = 180°-ig. Mekkora munkát végez az, aki elfordítja?`,
      choices: P4.nums.map(x => `${p(x, 3)} J`), answer: 3, nums: P4.nums,
      why: `<p>A visszatérítő μ<i>B</i> sin θ forgatónyomatékkal szemben végzett munka:</p><div class="eq"><i>W</i> = ∫<sub>0</sub><sup>π</sup> μ<i>B</i> sin θ <i>d</i>θ = 2μ<i>B</i> = ${p(P4.W, 3)} J</div><p>Ez megegyezik a Δ<i>U</i> = (−μ<i>B</i> cos 180°) − (−μ<i>B</i> cos 0°) = 2μ<i>B</i> energiaváltozással. Ha csak 90°-ig fordítjuk el, a munka μ<i>B</i>; a τ<sub>max</sub> × π szorzat (${p(P4.nums[1], 3)} J) tévesen állandónak tekinti a forgatónyomatékot.</p>` },
    { q: `Egy ${p(P4b.R * 100, 0)} cm sugarú félkör alakúra hajlított vezetékben ${p(P4b.I, 1)} A áram folyik. A vezeték síkjára merőleges, homogén mágneses mező indukciója ${p(P4b.B, 2)} T. Mekkora a félkörre ható eredő mágneses erő?`,
      choices: P4b.nums.map(x => `${p(x, 3)} N`), answer: 1, nums: P4b.nums,
      why: `<p>Összegezzük a <i>d</i><b>F</b> = <i>I d</i><b>s</b> × <b>B</b> erőelemeket. Mivel <b>B</b> homogén, kiemelhető az integrálból, ∫<i>d</i><b>s</b> pedig a két végpontot összekötő egyenes vektor, amelynek hossza 2<i>R</i>:</p><div class="eq"><i>F</i> = <i>I</i>(2<i>R</i>)<i>B</i> = ${P4b.I} × ${p(2 * P4b.R, 2)} × ${P4b.B} = ${p(P4b.F, 3)} N</div><p>A vezetékdarabok oldalirányú erőkomponensei kioltják egymást, így a félkör π<i>R</i> ívhosszával számolva túlbecsülnénk az erőt (${p(P4b.nums[0], 3)} N).</p>` },
  ],
  5: [
    { q: `Az ábrán látható vezeték sugara ${p(Aa * 100, 0)} cm, keresztmetszetében egyenletesen oszlik el a ${AI} A áram. Mekkora a vezeték <b>belsejében</b> a mágneses mező indukciója a tengelytől ${p(r5 * 1000, 0)} mm távolságban?`,
      choices: P5.nums.map(x => `${p(x, 0)} μT`), answer: 3, nums: P5.nums,
      why: `<p>Az <i>r</i> < <i>a</i> sugarú Amper-féle kör a teljes áramnak csak az <i>r</i><sup>2</sup>/<i>a</i><sup>2</sup> hányadát fogja közre:</p><div class="eq"><i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i><i>r</i><sup>2</sup>/<i>a</i><sup>2</sup> &nbsp;→&nbsp; <i>B</i> = μ<sub>0</sub><i>Ir</i>/2π<i>a</i><sup>2</sup> = ${p(P5.B * 1e6, 0)} μT</div><p>A μ<sub>0</sub><i>I</i>/2π<i>r</i> összefüggés (${p(P5.nums[0], 0)} μT) a körön kívül folyó áramot is figyelembe venné.</p>` },
    { q: `Az ábrán látható téglalap oldalai közül az egyik (${p(Fb * 100, 0)} cm) párhuzamos a ${AI} A-es vezetékkel, a közelebbi oldal ${p(Fa * 100, 0)} cm-re van tőle, a téglalap szélessége pedig ${p(Fc * 100, 0)} cm. Mekkora a rajta áthaladó mágneses fluxus?`,
      choices: P5.fnums.map(x => `${p(x, 2)} μWb`), answer: 2, nums: P5.fnums,
      why: `<p><i>B</i> a téglalap szélessége mentén változik, ezért d<i>r</i> szélességű, <i>b</i> hosszúságú sávokra bontjuk a felületet:</p><div class="eq">Φ = ∫<sub><i>a</i></sub><sup><i>a</i>+<i>c</i></sup> (μ<sub>0</sub><i>I</i>/2π<i>r</i>) <i>b dr</i> = (μ<sub>0</sub><i>Ib</i>/2π) ln(${p((Fa + Fc) / Fa, 0)}) = ${p(M.FLUX.phi * 1e6, 2)} μWb</div><p>A középpontban vett <i>B</i> és a terület szorzata ${p(P5.fnums[0], 2)} μWb-t adna: ez alulbecslés, mert 1/<i>r</i> nem lineárisan változik, és a közelebbi sávokhoz nagyobb mező tartozik.</p>` },
  ],
  6: [
    { q: `Az ábrán a hurok középpontjában <i>R</i> = ${p(RR * 100, 0)} cm a sugár, és <i>B</i> = ${p(Bc * 1e6, 1)} μT az indukció. Mekkora a mező a hurok tengelyén, a középponttól <i>z</i> = <i>R</i> távolságra?`,
      choices: P6.nums.map(x => `${p(x, 1)} μT`), answer: 0, nums: P6.nums,
      why: `<div class="eq"><i>B</i> = μ<sub>0</sub><i>IR</i><sup>2</sup>/2(<i>R</i><sup>2</sup> + <i>z</i><sup>2</sup>)<sup>3/2</sup> = (μ<sub>0</sub><i>I</i>/2<i>R</i>) · 1/2<sup>3/2</sup> = ${p(Bc * 1e6, 1)}/${p(2 ** 1.5, 3)} = ${p(P6.B * 1e6, 1)} μT</div><p>Nem egyszerűen a középponti mező fele: minden vezetékelem √2-szer távolabb van (ez az 1/<i>r</i><sup>2</sup> tényezőt ½-re csökkenti), és d<b>B</b> vektorának csak cos 45°-os része mutat a tengely mentén (ez további 1/√2 tényező).</p>` },
    { q: `Egy ${RI} A-es vezeték egyenes szakasza a ${p(RR * 100, 0)} cm sugarú félkör középpontja felé mutat; a vezeték végigfut a félkörön, majd a középponttól egyenesen elfelé mutató szakasszal folytatódik. Mekkora a mágneses mező a középpontban?`,
      choices: P6b.nums.map(x => `${p(x, 1)} μT`), answer: 2, nums: P6b.nums,
      why: `<p>Az egyenes szakaszokon <i>d</i><b>l</b> párhuzamos <b>r̂</b>-vel, ezért <i>d</i><b>l</b> × <b>r̂</b> = 0: ezek nem járulnak hozzá a mezőhöz. Az ív minden eleme merőleges <b>r̂</b>-re, és <i>R</i> távol van a középponttól:</p><div class="eq"><i>B</i> = (μ<sub>0</sub><i>I</i>/4π<i>R</i><sup>2</sup>) ∫<i>dl</i> = (μ<sub>0</sub><i>I</i>/4π<i>R</i><sup>2</sup>)(π<i>R</i>) = μ<sub>0</sub><i>I</i>/4<i>R</i> = ${p(P6b.B * 1e6, 1)} μT</div><p>Ez egy teljes hurok mezőjének fele. Félrevezető lenne az egyenes szakaszokat a középponttól oldalra elhelyezkedő, félig végtelen vezetékekként kezelni (${p(P6b.nums[1], 1)} μT).</p>` },
  ],
  7: [
    { q: 'Két hosszú, párhuzamos vezetékben 20 A, illetve 10 A áram folyik <b>ellentétes</b> irányban. A 20 A-es vezetékre ható erőhöz képest mekkora a 10 A-es vezetékre ható erő?',
      choices: ['kétszer akkora, és a vezetékek vonzzák egymást', 'ugyanakkora, és a vezetékek vonzzák egymást', 'ugyanakkora, és a vezetékek taszítják egymást', 'feleakkora, és a vezetékek taszítják egymást'], answer: 2,
      why: '<p>Az <i>F</i>/<i>L</i> = μ<sub>0</sub><i>I</i><sub>1</sub><i>I</i><sub>2</sub>/2π<i>d</i> kifejezés szimmetrikus a két áramra (Newton III. törvénye): az erők nagysága megegyezik. Az ellentétes irányú áramok taszítják egymást. A 10 A-es vezeték kétszer erősebb mezőben van, de a rajta átfolyó áram feleakkora.</p>' },
    { q: `Egy egyenes rudat egy hosszú vezetékkel párhuzamos síkban, arra <b>merőlegesen</b> helyezünk el; a rúd a vezetéktől ${p(P7.r1 * 100, 0)}–${p(P7.r2 * 100, 0)} cm távolságig tart. Mindkettőben ${P7.I1} A áram folyik, a feladat ábrájának megfelelően. Mekkora mágneses erő hat a rúdra?`,
      choices: P7.nums.map(x => `${p(x, 3)} mN`), answer: 0, nums: P7.nums,
      why: `<p>A vezeték mezője mindenütt merőleges a rúdra, de a rúd mentén gyengül, ezért integráljuk a <i>dF</i> = <i>I</i><sub>2</sub><i>B</i>(<i>r</i>) <i>dr</i> erőelemet:</p><div class="eq"><i>F</i> = ∫<sub><i>r</i><sub>1</sub></sub><sup><i>r</i><sub>2</sub></sup> (μ<sub>0</sub><i>I</i><sub>1</sub>/2π<i>r</i>) <i>I</i><sub>2</sub> <i>dr</i> = (μ<sub>0</sub><i>I</i><sub>1</sub><i>I</i><sub>2</sub>/2π) ln(${p(P7.r2 / P7.r1, 0)}) = ${p(P7.F * 1e3, 3)} mN</div><p>Ha a rúd közepén vett <i>B</i>-vel számolnánk (${p(P7.nums[1], 3)} mN), alulbecsülnénk a vezeték közelében erősebb mező hatását.</p>` },
  ],
  8: [
    { q: `Az ábrán ${TN} menetes, ${TI} A-es toroid látható; vasmagja a középponttól ${p((R0 - M.TOR.a) * 100, 0)}–${p((R0 + M.TOR.a) * 100, 0)} cm-ig terjed. Mekkora a mágneses mező indukciója a vasmagban, <i>r</i> = ${p(r8 * 100, 0)} cm távolságban?`,
      choices: P8.nums.map(x => `${p(x, 1)} μT`), answer: 3, nums: P8.nums,
      why: `<p>A <i>r</i> sugarú Amper-féle kör a vasmag belsejében minden menetet egyszer fog közre:</p><div class="eq"><i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i> &nbsp;→&nbsp; <i>B</i> = μ<sub>0</sub><i>NI</i>/2π<i>r</i> = 2×10<sup>−7</sup> × ${TN} × ${TI} / ${p(r8, 2)} = ${p(P8.B * 1e6, 1)} μT</div><p><i>B</i> függ <i>r</i>-től: a ${p(R0 * 100, 0)} cm-es átlagos sugárnál ${p(P8.nums[2], 1)} μT az indukció; ez csak az átlagos sugáron érvényes.</p>` },
    { q: `Az ábrán látható szolenoid mentén áramhurkok mezőit összegezve (<i>n</i> = ${p(M.SOL.n, 0)} menet/m, <i>I</i> = ${M.SOL.I} A, <i>L</i> = ${p(SL * 100, 0)} cm, <i>R</i> = ${p(SR * 100, 0)} cm) a tengelyen <i>B</i> = (μ<sub>0</sub><i>nI</i>/2)(cos θ<sub>1</sub> − cos θ<sub>2</sub>) adódik. Mekkora a mező az egyik <b>vég</b> középpontjában?`,
      choices: P8b.nums.map(x => `${p(x, 1)} μT`), answer: 0, nums: P8b.nums,
      why: `<p>Minden <i>dx</i> vastagságú szelet egy <i>nI dx</i> áramú huroknak felel meg; a hurkok tengelyirányú mezői összeadódnak:</p><div class="eq"><i>B</i> = ∫<sub>0</sub><sup><i>L</i></sup> μ<sub>0</sub><i>nI R</i><sup>2</sup> <i>dx</i> / 2(<i>R</i><sup>2</sup> + <i>x</i><sup>2</sup>)<sup>3/2</sup> = (μ<sub>0</sub><i>nI</i>/2) · <i>L</i>/√(<i>L</i><sup>2</sup> + <i>R</i><sup>2</sup>) = ${p(P8b.B * 1e6, 1)} μT</div><p>Ez közel fele a μ<sub>0</sub><i>nI</i> = ${p(M.SOL.B * 1e6, 1)} μT értéknek, mert a tekercs vége felől nézve csak az egyik oldalon folytatódik.</p>` },
  ],
};

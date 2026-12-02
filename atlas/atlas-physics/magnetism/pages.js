// Chapter 14, page by page (after the AP Physics C E&M organizer, Unit 7). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n).replace('.', ',');
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${f(m, n)}×10${String(e).split('').map(c => SUP[c]).join('')}`; };
const uT = x => f(x * 1e6, 1);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const axisNum = x => String(x).replace('.', ',');
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x) + 4}" y="${H - P.b - 6}">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${axisNum(y1)}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${axisNum(y0)}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${axisNum(x0)}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${axisNum(x1)}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  magnet: { x0: -40, x1: 40, y0: 0, y1: 300 },
  rhr: { x0: 0, x1: 180, y0: 0, y1: 2 },
  cyclo: { x0: 0, x1: 2.5, y0: 0, y1: 3 },
  selector: { x0: 0, x1: 2, y0: -2, y1: 2 },
  loop: { x0: 0, x1: 180, y0: -0.08, y1: 0.08 },
  ampere: { x0: 0, x1: 15, y0: 0, y1: 400 },
  ring: { x0: 0, x1: 36, y0: 0, y1: 45 },
  wires: { x0: 0, x1: 40, y0: 0, y1: 2 },
  solenoid: { x0: -40, x1: 40, y0: 0, y1: 300 },
};

// the closed surface round the magnet's N end, summed once
export const MAGFLUX = M.boxFlux(M.magnetB, M.MAG_BOX.c, M.MAG_BOX.h, 60);
const BC = M.magnetB([0, 0, 0])[0], SOLC = M.solB([0, 0, 0])[0];
const slow = c => sci(c, 1);

export const PAGES = [
  {
    kicker: '14. fejezet', title: 'Mágneses mezők', sub: 'mozgó töltések hozzák létre',
    body: `
      <p class="lede">A <b>B</b> mágneses mezőt mozgó töltések hozzák létre: például elektromos áram, illetve a mágnes belsejében az elektronok spinje. Mértékegysége a tesla (1 T = 10<sup>4</sup> gauss).</p>
      <p>A mágnesen kívül az erővonalak az északi pólustól a déli felé futnak, belül pedig délről észak felé térnek vissza, tehát minden erővonal zárt. Mágneses monopólusok nincsenek (ha kettévágunk egy mágnest, két kisebb mágnes keletkezik), ezért bármely zárt felületen át</p>
      <div class="eq">∮ <b>B</b> · d<b>A</b> = 0</div>
      <p>Az ábrán látható, ${f(M.MAG.L * 100, 0)} cm-es mágnes Ampère elképzelése szerint jelenik meg: oldalain áramréteg fut körbe. Az erővonalakat ennek az áramnak a Biot–Savart-törvény szerinti összege határozza meg.</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: 'x az tengely mentén (cm)', ylabel: 'B (mT)', label: 'A mágnes tengelye menti mágneses mező', vlines: [[-10, 'D'], [10, 'É']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">Kattints a mágnesre az északi pólusát körülvevő zárt doboz megjelenítéséhez. Egy rácsegység 10 cm.</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: 'Az erővonalak az északi pólusból indulnak, és a délibe térnek vissza',
  },
  {
    kicker: '14.1', title: 'Mágneses erő', sub: 'F = qv × B',
    body: `
      <p class="lede">A mágneses mező csak <b>mozgó</b> töltésre hat, arra is oldalirányú erőt fejt ki: az erő merőleges mind a <b>v</b> sebességre, mind a <b>B</b> mezőre.</p>
      <div class="eq"><b>F</b> = <i>q</i> <b>v</b> × <b>B</b>, &nbsp; <i>F</i> = <i>qvB</i> sin θ</div>
      <p><b>Jobbkéz-szabály:</b> hüvelykujj a <b>v</b> irányába, mutatóujj a <b>B</b> irányába mutasson; a középső ujj jelöli ki a <b>F</b> erő irányát pozitív töltésre. Negatív töltésnél az erő ellentétes irányú. Ha a töltés a <b>B</b> irányával párhuzamosan mozog, nem hat rá erő.</p>
      <p><b>F</b> mindig merőleges <b>v</b>-re, ezért a <b>B</b> mező nem végez <b>munkát</b>: eltéríti a töltést, de nem növeli a sebességét. Elektromos <b>E</b> mező jelenlétében <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b>; ezt nevezzük Lorentz-erőnek.</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: 'θ a v és B között (°)', ylabel: 'F (10⁻¹⁴ N)', cursor: 'rhr', label: 'Az erő nagysága a szög függvényében', series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline">Kattints a <b>v</b> sebesség <b>B</b>-vel párhuzamos és arra merőleges komponensének megjelenítéséhez. <i>v</i> = ${sci(M.RHR.v, 1)} m/s, <i>B</i> = ${f(M.RHR.B)} T; <b>F</b> nagysága ${sci(M.RHR.Fmax, 1)} N esetén 1,5 rácsegység.</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: 'Egy proton és egy elektron azonos sebességgel',
  },
  {
    kicker: '14.2', title: 'Körmozgás mágneses mezőben', sub: 'r = mv/qB',
    body: `
      <p class="lede">Homogén <b>B</b> mezőben az erő mindig merőleges a sebességre. Centrális erőként a töltést állandó sebességű körmozgásra kényszeríti.</p>
      <div class="eq"><i>qvB</i> = <i>mv</i>²/<i>r</i> → <i>r</i> = <i>mv</i>/<i>qB</i>, &nbsp;ω = <i>qB</i>/<i>m</i></div>
      <p>Két protont nyugalomból indítunk, az egyiket 50 V, a másikat 200 V feszültséggel gyorsítva (50 eV, illetve 200 eV; <i>q</i>Δ<i>V</i> = ½<i>mv</i>²). Négyszeres energia kétszeres sebességet és kétszeres sugarat eredményez: ${f(M.CYC.r[0] * 100)} és ${f(M.CYC.r[1] * 100)} cm.</p>
      <p>Mindkettőnél <i>T</i> = 2π<i>m</i>/<i>qB</i> = ${f(M.CYC.T * 1e6, 3)} μs, ezért minden fordulatnál ugyanahhoz a kezdőponthoz érnek vissza. A <b>ciklotron</b> ezt használja ki: a részecskék ${f(M.CYC.f / 1e6)} MHz frekvenciával haladnak át a gyorsító résen.</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: 'v (10⁵ m/s)', ylabel: 'r (cm)', label: 'A körpálya sugara a sebesség függvényében', series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">Kattints az erők és a pályasugarak megjelenítéséhez. <i>B</i> = ${f(M.CYC.B)} T, lefelé. Egy rácsegység 1 cm; az idő ${slow(M.CYC.show / M.CYC.T)}-szor lassabban telik.</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: 'Kétszeres sebesség, kétszeres sugár, azonos periódusidő',
  },
  {
    kicker: '14.3', title: 'Keresztezett E és B mező', sub: 'sebességszelektor',
    body: `
      <p class="lede">A lemezek közötti <b>E</b> mező <i>qE</i> erővel a negatív lemez felé téríti el a protont. A lap síkja mögé mutató <b>B</b> mező <i>qvB</i> erővel az ellenkező irányba téríti. Egyetlen sebességnél a két erő kiegyenlíti egymást:</p>
      <div class="eq"><i>qE</i> = <i>qvB</i> &nbsp;→&nbsp; <i>v</i> = <i>E</i>/<i>B</i></div>
      <p>Itt <i>E</i> = ${f(M.SEL.E, 0)} V/m és <i>B</i> = ${f(M.SEL.B, 3)} T, ezért ${sci(M.SEL.v0, 1)} m/s sebességnél a részecske egyenes vonalban halad. Kisebb sebességnél a <i>qE</i> erő dominál, ezért lefelé térül el; nagyobb sebességnél a <i>qvB</i> erő dominál, és felfelé térül el.</p>
      <p>A <b>Hall-effektus</b> ugyanezt az egyensúlyt hozza létre egy vezetékben: töltések halmozódnak fel az egyik szélen, amíg <i>qE</i> = <i>qv</i><sub>d</sub><i>B</i> nem lesz. Ennek eredménye a Δ<i>V</i><sub>H</sub> = <i>v</i><sub>d</sub><i>Bd</i> = <i>IBd</i>/<i>nqA</i> Hall-feszültség.</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: 'v (10⁵ m/s)', ylabel: 'qvB − qE, felfelé (10⁻¹⁶ N)', label: 'Az eredő erő a sebesség függvényében',
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0,8', 'E/B', '1,25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">Kattints a protonra ható <i>q</i><b>E</b> és <i>q</i><b>v</b> × <b>B</b> erők megjelenítéséhez. Egy rácsegység 1 cm.</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: 'Csak a v = E/B sebességű részecske halad egyenesen',
  },
  {
    kicker: '14.4', title: 'Erő az áramjárta vezetékre', sub: 'és az áramhurokra ható forgatónyomaték',
    body: `
      <p class="lede">Az elektromos áram sok mozgó töltés eredő hatása. Mivel <i>I</i> = <i>nqAv</i><sub>d</sub>, a vezetékben lévő <i>nqAL</i> töltésre ható erő alakja</p>
      <div class="eq"><b>F</b> = <i>I</i> <b>L</b> × <b>B</b></div>
      <p>Homogén mezőben az áramhurok oldalaira ható erők eredője nulla, a két függőleges oldalra ható erők azonban különböző hatásvonal mentén, ellentétes irányba mutatnak. Elforgatják a hurkot:</p>
      <div class="eq"><b>τ</b> = <b>μ</b> × <b>B</b>, &nbsp; <b>μ</b> = <i>I</i><b>A</b></div>
      <p>Az elektromos dipólus potenciális energiája <i>U</i> = −<b>p</b> · <b>E</b>, ennek megfelelően a mágneses dipólusé <i>U</i> = −<b>μ</b> · <b>B</b>: a <b>B</b> irányával párhuzamosan a legkisebb (stabil), azzal ellentétesen a legnagyobb (instabil). Itt μ = ${f(M.LOOP.mu, 2)} A·m².</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: 'θ a μ és B között (°)', ylabel: 'τ (N·m), U (J)', cursor: 'loop', label: 'A forgatónyomaték és az energia a szög függvényében',
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">A hurok lassan végigfordul minden szöghelyzeten. Kattints rá az egyes oldalakra ható erők megjelenítéséhez (4 rácsegység/N).</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm, ${f(M.LOOP.I, 1)} A, B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: 'Ampère-törvény', sub: 'B egy hosszú vezeték körül',
    body: `
      <p class="lede">A hosszú vezeték körül az erővonalak körök. A jobb kéz hüvelykujja az <i>I</i> irányába mutasson, a behajlított ujjak pedig a <b>B</b> irányát jelölik ki.</p>
      <div class="eq">∮ <b>B</b> · d<b>s</b> = μ<sub>0</sub><i>I</i><sub>enc</sub></div>
      <p>Kör alakú Amper-féle görbe mentén <b>B</b> ∥ d<b>s</b>, és <i>B</i> állandó: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i>, tehát <i>B</i> = μ<sub>0</sub><i>I</i>/2π<i>r</i>. Egy vastag vezeték belsejében <i>B</i> = μ<sub>0</sub><i>Ir</i>/2π<i>a</i>².</p>
      <p>A téglalapon át a felületet keskeny sávokra bontva összegezzük: ∫<sub><i>a</i></sub><sup><i>a</i>+<i>c</i></sup> (μ<sub>0</sub><i>I</i>/2π<i>r</i>) <i>b</i> d<i>r</i>, vagyis</p>
      <div class="eq">Φ = (μ<sub>0</sub><i>Ib</i>/2π) ln((<i>a</i> + <i>c</i>)/<i>a</i>)</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: 'r (cm)', ylabel: 'B (μT)', cursor: 'ampere', label: 'A mágneses mező a vastag vezetéktől mért távolság függvényében', vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">Kattints a vezetékre a d<b>s</b> elemek, a téglalapra pedig a sávok megjelenítéséhez. <b>B</b>: 0,8 rácsegység 100 μT-onként.</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `${f(M.AMP.I, 0)} A folyik felfelé a hosszú vezetékben`,
  },
  {
    kicker: '14.6', title: 'Biot–Savart-törvény', sub: 'az egyes vezetékelemek hozzájárulásainak összege',
    body: `
      <p class="lede">Szimmetria hiányában a vezeték minden d<b>l</b> elemének mezőjét összegezzük, ahogy a Coulomb-törvény az egyes töltések hozzájárulásait összegzi. A <b>r̂</b> egységvektor a d<b>l</b> elemtől a P pont felé mutat:</p>
      <div class="eq">d<b>B</b> = (μ<sub>0</sub><i>I</i>/4π) d<b>l</b> × <b>r̂</b> / <i>r</i>²</div>
      <p>A hurok tengelyén minden d<b>l</b> ⊥ <b>r</b>. A d<b>B</b> oldalirányú komponensei a hurok mentén kioltják egymást; a tengellyel párhuzamos komponensek (cos θ = <i>R</i>/<i>r</i>) összeadódnak:</p>
      <div class="eq"><i>B</i> = μ<sub>0</sub><i>IR</i>² / 2(<i>R</i>² + <i>z</i>²)<sup>3/2</sup></div>
      <p>A középpontban μ<sub>0</sub><i>I</i>/2<i>R</i> = ${uT(M.RING.Bc)} μT. Nagy távolságban μ<sub>0</sub><i>IR</i>²/2<i>z</i>³ adódik: a dipólus tere 1/<i>z</i>³ szerint csökken.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: 'z a tengely mentén (cm)', ylabel: 'B (μT)', cursor: 'ring', label: 'A mágneses mező a hurok tengelye mentén',
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">Kattints a hurokra a ${M.RING.pieces} d<b>l</b> vezetékelem és a hozzájuk tartozó d<b>B</b> megjelenítéséhez (az ábrán 5-szörös hosszúsággal). <b>B</b>: 1 rácsegység 20 μT-onként.</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm, I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: 'Párhuzamos vezetékek', sub: 'az egyirányú áramok vonzzák egymást',
    body: `
      <p class="lede">Mindkét vezeték a másik mágneses mezejében van, ezért mindkettőre <b>F</b> = <i>I</i> <b>L</b> × <b>B</b> erő hat.</p>
      <div class="eq"><i>B</i><sub>1</sub> = μ<sub>0</sub><i>I</i><sub>1</sub>/2π<i>d</i> &nbsp;→&nbsp; <i>F</i>/<i>L</i> = μ<sub>0</sub><i>I</i><sub>1</sub><i>I</i><sub>2</sub>/2π<i>d</i></div>
      <p>Ha mindkét vezetékben ${f(M.WIRES.I, 0)} A folyik, és ${f(M.WIRES.d * 100, 0)} cm-re vannak egymástól, az egységnyi hosszra jutó erő ${f(M.WIRES.FL * 1000)} mN/m. Az <b>azonos</b> irányú áramok vonzzák, az <b>ellentétes</b> irányúak taszítják egymást; ez a töltésekre ható erővel ellentétes viselkedés.</p>
      <p>Ezt az erővonalak is mutatják. Az azonos irányú áramok között a mezők kioltják egymást (<i>B</i> = 0 félúton), kívül pedig az erővonalak mindkét vezetéket körülölelik. Az ellentétes irányú áramok között a mezők összeadódnak.</p>
      <div class="charts">${chart({ ...R.wires, xlabel: 'd (cm)', ylabel: 'F/L (mN/m)', label: 'Az egységnyi hosszra jutó erő a távolság függvényében',
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">Kattints a vezetékkettősre a másik vezeték által keltett mező megjelenítéséhez. Az erő ábrázolása: 2 rácsegység mN/m-enként.</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: 'Először azonos, majd ellentétes irányú áramok',
  },
  {
    kicker: '14.8', title: 'Szolenoidok', sub: 'és toroidok: homogén mágneses mező',
    body: `
      <p class="lede">Ha sok áramhurkot egymás mellé helyezünk, a mezőik belül összeadódnak, kívül pedig közel kioltják egymást. Ezt az eszközt <b>szolenoidnak</b> nevezzük.</p>
      <p>Képzeljünk el egy téglalapot, amelynek egyik fele a szolenoid belsejében van. Csak a belső oldalon járul hozzá a vonalintegrálhoz (<b>B</b> ⊥ d<b>s</b> a végeken, kívül pedig <i>B</i> ≈ 0), ezért <i>BL</i> = μ<sub>0</sub><i>NI</i>. Ha <i>n</i> = <i>N</i>/<i>L</i> az egységnyi hosszra jutó menetszám:</p>
      <div class="eq"><i>B</i> = μ<sub>0</sub><i>nI</i> &nbsp;&nbsp; toroid: <i>B</i> = μ<sub>0</sub><i>NI</i>/2π<i>r</i></div>
      <p>Itt μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT; a Biot–Savart-törvény szerinti összeg ${uT(SOLC)} μT-t ad, mivel a tekercs hossza csak ${f(M.SOL.L / M.SOL.R, 1)}-szerese a sugarának. Ha gyűrűvé hajlítjuk, <b>toroidot</b> kapunk: belül <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i>, az üregben és kívül pedig <i>B</i> = 0.</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: 'x a tengely mentén (cm)', ylabel: 'B (μT)', label: 'A mágneses mező a szolenoid tengelye mentén', vlines: [[-20, 'vég'], [20, 'vég']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">Kattints a szolenoidra az Amper-féle téglalap, a toroidra pedig a belső mező megjelenítéséhez. <b>B</b>: 1 rácsegység 100 μT-onként.</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} menet és ${M.TOR.N} menet, ${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `A mágnes áttetszővé válik, így láthatóvá válnak a belső erővonalak, majd az északi pólusa körül megjelenik egy zárt doboz. Az erővonalak a doboz külső lapjain lépnek ki, és ugyanennyi erővonal tér vissza azon a lapon, amely átvágja a mágnest. A ki- és belépő fluxus kiegyenlíti egymást: nincs önálló mágneses pólus.`,
    facts: () => [['Kilépő fluxus', `${sci(MAGFLUX.out)} Wb`], ['Belépő fluxus', `${sci(MAGFLUX.in)} Wb`], ['Teljes ∮B·dA', `${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}% of the flux out: 0`], ['B a középpontban', `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> felbontható a <b>B</b>-vel párhuzamos és az arra merőleges (szürkével jelölt) összetevőre. Erő csak a merőleges összetevőre hat: <i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sin θ. <b>F</b> merőleges mind <b>v</b>-re, mind <b>B</b>-re. A negatív töltésű elektronra az erő ellentétes irányban hat.`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ['v B-vel párhuzamos összetevője', `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ['v B-re merőleges összetevője', `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ['F = qv⊥B', `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ['Az F által végzett munka', '0']]; } },
  cyclo: { text: `Az erő (pirossal) mindkét kör középpontja felé mutat, és merőleges <b>v</b>-re, ezért a sebesség nagysága nem változik. A gyorsabb proton nagyobb körpályán mozog, de ugyanannyi idő alatt tesz meg egy fordulatot.`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [['t az aktuális fordulatban', `${f(t * 1e6, 3)} μs / ${f(M.CYC.T * 1e6, 3)} μs`], ['Erő az 50 V-tal gyorsított protonra', `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ['Erő a 200 V-tal gyorsított protonra', `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ['ω = qB/m', `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `A lemezek közötti mindhárom protonra lefelé hat a <i>q</i><b>E</b> erő, amely mindegyiknél azonos, felfelé pedig a sebességgel növekvő <i>q</i><b>v</b> × <b>B</b> erő. Az eredőjük (pirossal) csak <i>v</i> = <i>E</i>/<i>B</i> esetén nulla. Munkát csak a <b>E</b> mező végez, ezért a lassú proton lefelé, a negatív lemez felé haladva felgyorsul.`,
    facts: () => [['qE (mindhárom esetben)', `${sci(M.QE * M.SEL.E)} N`], ['qvB, ha v = 0,8 E/B', `${sci(0.8 * M.QE * M.SEL.E)} N`], ['qvB, ha v = E/B', `${sci(M.QE * M.SEL.E)} N`], ['qvB, ha v = 1,25 E/B', `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `A hurok minden oldalára <b>F</b> = <i>I</i> <b>L</b> × <b>B</b> erő hat. A függőleges oldalakon ható <b>F</b><sub>1</sub> és <b>F</b><sub>3</sub> nagysága mindig <i>IbB</i>, de különböző hatásvonalúak, ezért forgatják a hurkot. A felső és alsó oldalon ható <b>F</b><sub>2</sub> és <b>F</b><sub>4</sub> azonos hatásvonalú, egyenlő nagyságú és ellentétes irányú: csak nyújtják vagy összenyomják a hurkot. Hajlított vezeték esetén is ugyanez érvényes: egy <i>R</i> sugarú félkörre ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i> erő hat, ugyanakkora, mint a félkör húrjára.`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ['F₁, F₃ (függőleges oldalak)', `${f(M.len(S[0].F), 3)} N oldalanként`], ['F₂, F₄ (felső, alsó oldal)', `${f(M.len(S[1].F), 3)} N oldalanként`], ['ΣF', '0 N'], ['τ = μB sin θ', `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `Az Amper-féle kör d<b>s</b> elemekre bontható. Minden elemen <b>B</b> a d<b>s</b>-sel azonos irányú és nagyságú, ezért ∮<b>B</b> · d<b>s</b> = <i>B</i> × 2π<i>r</i>. Ahogy a kör sugara nő, <i>B</i> ugyanilyen arányban csökken: a vonalintegrál értéke végig μ<sub>0</sub><i>I</i> marad.`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ['B · 2πr', `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `A téglalap ${M.FLUX.strips} darab, d<i>r</i> szélességű sávra bomlik. <i>B</i> egy-egy sávon belül közel állandó, ezért az adott sáv fluxusa <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i>. A vezetékhez közelebbi sávok fluxusa nagyobb. Ezek összege adja az integrált.`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`${i + 1}. sáv (r = ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm)`, `${f(x * 1e9, 0)} nWb`]), ['Összeg', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ['(μ₀Ib/2π) ln((a+c)/a)', `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `A hurok tizenkét d<b>l</b> eleméhez tartozó d<b>B</b> vektort a P pontban szürke nyilak jelölik. Mindegyik d<b>B</b> merőleges d<b>l</b>-re és <b>r</b>-re, ezért együtt kúpfelületet alkotnak. A hurok körül az oldalirányú komponensek páronként kioltják egymást, a tengelyirányú komponensek pedig összeadódva adják <b>B</b>-t.`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ['Egy dB nagysága', `${f(one * 1e6, 2)} μT`], ['Egy dB tengelyirányú összetevője', `${f(p[0].dB[0] * 1e6, 2)} μT`], [`A ${p.length} összetevő összege`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `A 2. vezetéknél az 1. vezeték <b>B</b><sub>1</sub> mezője merőleges a vezetékre. Az <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> erő az 1. vezeték felé mutat. Ugyanez történik fordítva is: a két erő egyenlő nagyságú és ellentétes irányú.`,
    facts: () => [['B₁ a 2. vezetéknél', `${uT(M.ampereB(M.WIRES.d))} μT`], ['F/L mindkét vezetékre', `${f(M.WIRES.FL * 1000)} mN/m`], ['B félúton', '0'], ['Irány', 'egymás felé']] },
  opposite: { text: `Ha megfordítjuk az <i>I</i><sub>2</sub> áram irányát, az <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> erő iránya is megfordul: a vezetékek taszítják egymást. Közöttük most a két mező összeadódik.`,
    facts: () => [['B₁ a 2. vezetéknél', `${uT(M.ampereB(M.WIRES.d))} μT`], ['F/L mindkét vezetékre', `${f(M.WIRES.FL * 1000)} mN/m`], ['B félúton', `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['Irány', 'egymástól elfelé']] },
  solenoid: { text: `A menetek áttetszővé válnak, így látható a szolenoid belső mezője: közel homogén, az erővonalai közel párhuzamosak. A szaggatott Amper-féle téglalap ${M.rectTurns()} menetet fog közre. A tengellyel párhuzamos oldala járul hozzá a ∮<b>B</b> · d<b>s</b> vonalintegrálhoz.`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [['Közrefogott menetek száma, N', `${N}`], ['Belső oldal, L', `${f(L * 100, 0)} cm`], ['μ₀NI / L', `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ['∮B·ds (a modellből összegezve)', `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `A menetek áttetszővé válnak. A szaggatott kör a központi üregből a vasmagon át a külső térig tágul, majd összehúzódik. A <b>B</b> nyilak csak akkor láthatók, amikor a tekercselésen belül járunk: ekkor a kör mind a ${M.TOR.N} menetet egyszer fogja közre.`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ['current enclosed', r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ['from the model', `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};

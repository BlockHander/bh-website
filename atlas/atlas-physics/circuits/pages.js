// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n).replace('.', ',');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n).replace('.', ',')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `Magasság: rácsegységenként ${f(1 / HS, 0)} V.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const axisNum = x => String(x).replace('.', ',');
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const cs = cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${axisNum(y1)}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${axisNum(y0)}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${axisNum(x0)}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${axisNum(x1)}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  drude: { x0: 0, x1: 4, y0: 0, y1: 2.4 },
  res: { x0: 0, x1: 2, y0: 0, y1: 12 },
  energy: { x0: 0, x1: M.BULB.run, y0: 0, y1: 60 },
  term: { x0: 0, x1: 6, y0: 0, y1: 12 },
  pload: { x0: 0, x1: 8, y0: 0, y1: 20 },
  rc: { x0: 0, x1: M.RC.cycle, y0: -100, y1: 100 },
};

const { CU, RC } = M;
const ohmI = M.OHM.E / M.OHM.R, bulbI = M.BULB.E / M.BULB.R, bulbP = bulbI * M.BULB.E;
const kr = M.solve(M.KIRCH.edges, 'bl'), kI = n => M.edgeI(M.KIRCH, kr, n), kd = M.solve(M.kirchEdges(false), 'bl');

export const PAGES = [
  {
    kicker: '13. fejezet', title: 'Elektromos áram', sub: 'mozgó töltések',
    body: `
      <p class="lede">Az elem két kivezetése között állandó potenciálkülönbséget tart fenn. Ha vezetékkel kötjük össze őket, a fémben kialakuló elektromos mező mozgásba hozza a szabad töltéseket: elektromos áram indul.</p>
      <div class="eq"><i>I</i> = d<i>q</i>/d<i>t</i> = <i>nqAv</i><sub>d</sub>,  <i>J</i> = <i>I</i>/<i>A</i> = <i>nqv</i><sub>d</sub> = σ<i>E</i></div>
      <p>1 A = 1 C/s; az áram irányát úgy definiáljuk, mintha pozitív töltések mozognának, ezért az elektronok ezzel ellentétes irányba sodródnak. A Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> hosszúságú vezetőszakaszban <i>nqA</i>Δ<i>x</i> töltés van, amely Δ<i>t</i> idő alatt mind áthalad az <i>A</i> keresztmetszeten. Általánosan <i>I</i> = ∫<b>J</b>·d<b>A</b>.</p>
      <table class="data">
        <tr><td>1 A áram 1 mm²-es rézvezetékben: <i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>sodródási sebesség, <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>Az elektronok felgyorsulnak, ionba ütköznek, lelassulnak, majd újra gyorsulnak (Drude-modell); átlagos sebességük <i>v</i><sub>d</sub>. Egy méter megtételéhez ${f(CU.hours, 1)} óra kellene. A lámpa mégis azonnal felgyullad, mert az elektromos mező gyorsan végigterjed a vezetéken.</p>
      <div class="charts">${chart({ ...R.drude, xlabel: 'idő (ütközések)', ylabel: 'egy elektron sebessége / v_d', cursors: ['drude'], label: 'Egy elektron fűrészfogszerű sebességváltozása; átlagértéke a sodródási sebesség',
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">Kattints a vezetékre az <i>A</i> keresztmetszeten áthaladó szakasz megjelenítéséhez. A rajz a valós méret ${MAG}-szerese; a sodródás ${SPEEDUP}-szor gyorsabb a valóságosnál.</p>`,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: 'Az elektronok az árammal ellentétesen sodródnak',
  },
  {
    kicker: '13.1', title: 'Ellenállás', sub: 'a hosszú és vékony vezeték ellenállása nagyobb',
    body: `
      <p class="lede">Az <b>ellenállás</b> <i>R</i> = Δ<i>V</i>/<i>I</i>, mértékegysége az ohm (V/A), és azt jellemzi, mennyire nehéz áramot átvezetni az adott anyagon.</p>
      <div class="eq"><i>R</i> = ρ<i>L</i>/<i>A</i> = <i>L</i>/σ<i>A</i></div>
      <p>Az anyagra jellemző a <b>fajlagos ellenállás</b>, ρ = 1/σ (réz: ${sci(M.RHO.copper, 2)}, nikróm: ${sci(M.RHO.nichrome, 2)} Ω·m); az alakot az <i>L</i>/<i>A</i> hányados veszi figyelembe. Kétszeres hossz esetén sorba kapcsolt két szakaszt kapunk, így <i>R</i> kétszeresére nő. Kétszeres átmérő esetén négy azonos keresztmetszetű szál kerül egymás mellé, ezért <i>R</i> a negyedére csökken.</p>
      <p>A ${f(M.RES.dThin * 1e3, 1)} és ${f(M.RES.dThick * 1e3, 1)} mm átmérőjű nikrómhuzal két végére egyaránt 1,5 V feszültséget kapcsolunk. A töltéshordozók sodródási sebessége mindkét huzalban azonos (az <i>E</i> = Δ<i>V</i>/<i>L</i> térerősség megegyezik), a vastagabb huzalban viszont négyszer annyi töltéshordozó halad.</p>
      <div class="charts">${chart({ ...R.res, xlabel: 'hossz, L (m)', ylabel: 'R (Ω)', cursors: ['thin', 'thick'], label: 'Ellenállás a hossz függvényében két különböző átmérőjű huzal esetén',
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">Kattints a vastag huzal négy szálra bontásához. A hossz méretaránya ${LEN_SCALE * 100} cm/m; a vastagság nem méretarányos.</p>`,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: 'Azonos 1,5 V, eltérő alak',
  },
  {
    kicker: '13.2', title: 'Ohm törvénye', sub: 'V = IR',
    body: `
      <p class="lede">Ohmos vezetőn az áramerősség arányos a vezető két vége közötti feszültséggel; a hányados az ellenállás.</p>
      <p>Induljunk ki az Ohm-törvény anyagi alakjából, <i>J</i> = σ<i>E</i>, ahol a vezeték mentén <i>E</i> = Δ<i>V</i>/<i>L</i>:</p>
      <div class="eq"><i>I</i> = <i>JA</i> = σ<i>A</i>Δ<i>V</i>/<i>L</i>  ⟹  Δ<i>V</i> = <i>IR</i></div>
      <p>${M.OHM.E} V feszültség a ${M.OHM.R} Ω-os ellenálláson ${f(ohmI, 1)} A áramot hajt át. Az ábrán a pontok magassága a potenciált jelzi: az elem ${M.OHM.E} V-tal emeli a töltések potenciálját, az ideális vezeték vízszintes, az ellenálláson pedig lefelé lejt a vonal. Az ellenálláson az áram irányában haladva a potenciál <i>csökken</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: 'ΔV (V)', ylabel: 'I (A)', label: 'Áramerősség a feszültség függvényében egy 3 ohmos ellenálláson: egyenes arányosság',
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, 'meredekség: 1/R'] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V, ${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">Kattints az ellenállás belsejében kialakuló elektromos mező megjelenítéséhez. ${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: 'Felfelé az elemen, lefelé az ellenálláson',
  },
  {
    kicker: '13.3', title: 'Teljesítmény', sub: 'P = IΔV',
    body: `
      <p class="lede">Az elemben minden coulombnyi töltés Δ<i>V</i> joule energiát nyer, amelyet az ellenálláson hőként, az izzóban pedig hőként és fényként ad le.</p>
      <div class="eq"><i>P</i> = d<i>U</i>/d<i>t</i> = <i>I</i>Δ<i>V</i> = <i>I</i>²<i>R</i> = Δ<i>V</i>²/<i>R</i></div>
      <p>Az utolsó két alak a Δ<i>V</i> = <i>IR</i> összefüggésből adódik: <i>I</i>²<i>R</i>-t használunk, ha az áramerősséget ismerjük (soros kapcsolásnál), Δ<i>V</i>²/<i>R</i>-t pedig, ha a feszültséget (párhuzamos kapcsolásnál). A teljesítmény mértékegysége a watt (J/s).</p>
      <table class="data">
        <tr><td><i>I</i>Δ<i>V</i></td><td>${f(bulbI, 2)} A × ${M.BULB.E} V = ${f(bulbP, 1)} W</td></tr>
        <tr><td><i>I</i>²<i>R</i></td><td>(${f(bulbI, 2)} A)² × ${M.BULB.R} Ω = ${f(bulbI ** 2 * M.BULB.R, 1)} W</td></tr>
        <tr><td>Δ<i>V</i>²/<i>R</i></td><td>(${M.BULB.E} V)² / ${M.BULB.R} Ω = ${f(M.BULB.E ** 2 / M.BULB.R, 1)} W</td></tr>
      </table>
      <p>Energia: <i>E</i> = <i>Pt</i>; ${f(bulbP * M.BULB.run, 0)} J energia gyűlik össze ${M.BULB.run} s alatt.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: 'idő (s)', ylabel: 'energia (J)', cursors: ['energy'], label: 'Az átadott energia az idő függvényében; a P meredekségű egyenes', series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, 'meredekség: P = 6 W'] }] })}</div>
      <p class="hintline">Kattints az izzóra az üvegburájának eltávolításához.</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: 'Hat watt hő és fény',
  },
  {
    kicker: '13.4', title: 'Elektromotoros erő', sub: 'valóságos elem',
    body: `
      <p class="lede">Az ℰ <b>elektromotoros erő</b> az elem kémiai folyamatai által minden coulombnyi töltésnek átadott energia. A neve ellenére nem erő.</p>
      <p>A valóságos elemnek <b>belső ellenállása</b> is van (<i>r</i>), ezért az áram <i>Ir</i> feszültséget veszít az elem belsejében:</p>
      <div class="eq">Δ<i>V</i><sub>terminal</sub> = ℰ − <i>Ir</i>,  <i>I</i> = ℰ/(<i>R</i> + <i>r</i>)</div>
      <p>Itt ℰ = ${M.CELL.E} V, <i>r</i> = ${M.CELL.r} Ω, az izzó <i>R</i> ellenállása pedig ${M.CELL.Rmin}–${M.CELL.Rmax} Ω között változik. Nagyobb áram esetén kisebb a kapocsfeszültség, és az <i>I</i>²<i>r</i> hő melegíti az elemet. Az izzó teljesítménye ℰ²<i>R</i>/(<i>R</i> + <i>r</i>)²; <i>R</i> = <i>r</i> esetén d<i>P</i>/d<i>R</i> = 0, ekkor a legfényesebb az izzó: ℰ²/4<i>r</i> = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)} W.</p>
      <div class="charts">${chart({ ...R.pload, xlabel: 'terhelőellenállás, R (Ω)', ylabel: 'az izzó teljesítménye (W)', cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: 'A terhelés teljesítménye a terhelőellenállás függvényében; maximuma R = r esetén van',
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">Kattints az elemre a belsejének megjelenítéséhez. ${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: '12 V elektromotoros erő, 2 Ω belső ellenállás',
  },
  {
    kicker: '13.5', title: 'Soros és párhuzamos kapcsolás', sub: 'egy ágon vagy több ágon',
    body: `
      <p class="lede"><b>Soros kapcsolásnál</b> az áram egyetlen úton folyik, ezért minden ellenálláson azonos, a feszültségek pedig összeadódnak. <b>Párhuzamos kapcsolásnál</b> minden ág ugyanahhoz a két ponthoz csatlakozik, így az ágakon azonos a feszültség, az áramerősségek pedig összeadódnak.</p>
      <div class="eq"><i>R</i><sub>s</sub> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>,  1/<i>R</i><sub>p</sub> = 1/<i>R</i><sub>1</sub> + 1/<i>R</i><sub>2</sub> + …</div>
      <table class="data cols">
        <tr><th>soros, 9 V</th><th>párhuzamos, 9 V</th></tr>
        <tr><td><i>R</i><sub>eq</sub> = 2 + 4 = 6 Ω</td><td><i>R</i><sub>eq</sub> = ${f(M.parallelR([2, 4, 6]), 3)} Ω</td></tr>
        <tr><td><i>I</i> = 9/6 = 1,5 A</td><td><i>I</i><sub>1</sub> = 9/2 = 4,5 A</td></tr>
        <tr><td>Δ<i>V</i><sub>1</sub> = 1,5 × 2 = 3 V</td><td><i>I</i><sub>2</sub> = 9/4 = 2,25 A</td></tr>
        <tr><td>Δ<i>V</i><sub>2</sub> = 1,5 × 4 = 6 V</td><td><i>I</i><sub>3</sub> = 9/6 = 1,5 A</td></tr>
        <tr><td>3 + 6 = 9 V ✓</td><td><i>I</i> = 8,25 A ✓</td></tr>
      </table>
      <p>Soros kapcsolásnál további ellenállások hozzáadásával nő az eredő ellenállás. Párhuzamos kapcsolásnál csökken, és a legkisebb ágellenállásnál is kisebb lesz. Párhuzamos kapcsolásban a vezetősínek mentén gyorsabban mozognak a pontok, ahol az ágáramok összeadódnak.</p>
      <p class="hintline">Kattints valamelyik áramkörre a kiemeléséhez. A pontok sebessége arányos az áramerősséggel (párhuzamos kapcsolásnál ${f(K_DOT.parallel / K_DOT.series, 1)}-szeres a sebesség amperenként).</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: '2 Ω és 4 Ω; illetve 2, 4 és 6 Ω',
  },
  {
    kicker: '13.6', title: 'Összetett kapcsolások', sub: 'egyszerűsíts, majd számolj visszafelé',
    body: `
      <p class="lede">A soros és párhuzamos részekből álló áramkör lépésről lépésre egyetlen eredő ellenállásra egyszerűsíthető. Ezután visszafelé meghatározható minden feszültség és áramerősség.</p>
      <ol class="rules">
        <li>Az R<sub>2</sub>, R<sub>4</sub> és R<sub>5</sub> ellenálláson ugyanaz az áram folyik, mert sorosan kapcsolódnak: 4 + 2 + 2 = ${M.COMBO.R245} Ω.</li>
        <li>Az R<sub>3</sub> és az ${M.COMBO.R245} Ω-os ág ugyanahhoz a két ponthoz csatlakozik, tehát párhuzamosan kapcsolódnak: 1/(½ + ⅛) = ${f(M.COMBO.R2345, 1)} Ω.</li>
        <li>Az R<sub>1</sub> sorosan kapcsolódik az eredőhöz: <i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω, ezért <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A.</li>
      </ol>
      <table class="data">
        <tr><th>visszaszámítás</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>2,5 × 2 = 5 V</td><td>2,5 A</td></tr>
        <tr><td>R<sub>3</sub> (párhuzamos ág)</td><td>9 − 5 = 4 V</td><td>4/2 = 2,0 A</td></tr>
        <tr><td>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub></td><td>2, 1, 1 V</td><td>4/8 = 0,5 A</td></tr>
      </table>
      <p>Az áram minden egyszerűsítési szakaszban ugyanaz, 2,5 A: ezt jelenti az „eredő” helyettesítő áramkör. (A tananyagban R<sub>245</sub> = 10 Ω és 3,667 Ω szerepel; a címkék szerint azonban 4 + 2 + 2 = 8 Ω.)</p>
      <p class="hintline">Kattints a teljes áramkörre (1) a kiemeléséhez.</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: 'Öt ellenállás helyettesítése egy eredővel',
  },
  {
    kicker: '13.7', title: 'Kirchhoff törvényei', sub: 'a töltés és az energia megmarad',
    body: `
      <p class="lede">Ha különböző ágakban több elem van, az áramkör nem egyszerűsíthető egyetlen ellenállásra. Kirchhoff két törvénye ilyenkor is alkalmazható.</p>
      <ul class="rules"><li><b>Csomóponti törvény</b> (a töltés megmarad): a befolyó áramok összege egyenlő a kifolyókéval. Az A pontnál <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>.</li>
        <li><b>Huroktörvény</b> (az energia megmarad): bármely hurok mentén ΣΔ<i>V</i> = 0. Ellenálláson az áram irányában haladva −<i>IR</i> a feszültségváltozás; az elemen a negatív pólustól a pozitív felé haladva +ℰ.</li></ul>
      <div class="eq">1:  −10<i>I</i><sub>1</sub> − 5<i>I</i><sub>2</sub> − 10<i>I</i><sub>1</sub> + 12 = 0</div>
      <div class="eq">2:  −20<i>I</i><sub>3</sub> + 6 − 20<i>I</i><sub>3</sub> + 5<i>I</i><sub>2</sub> = 0</div>
      <p>Így <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A, <i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A és <i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A; ezek a tananyagban megadott válaszok. Ehhez a 6 V-os elem pozitív pólusának alul kell lennie, ahogy az ábrán. A tananyag ábráján a pozitív pólus felül van: ekkor a 2. hurokban −6 V-tal számolunk, és <i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A, vagyis az áram ellenkező irányba folyik.</p>
      <p class="hintline">Kattints az áramkör kiemeléséhez, majd járd végig a hurkokat. ${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: 'I₁ = I₂ + I₃; ΣΔV = 0 minden hurok mentén',
  },
  {
    kicker: '13.8', title: 'RC-áramkörök', sub: 'feltöltés és kisütés',
    body: `
      <p class="lede"><b>a</b> állásban az elem az <i>R</i> ellenálláson keresztül feltölti a kondenzátort; <b>b</b> állásban a kondenzátor az ellenálláson át visszahajtja az áramot, amíg ki nem sül.</p>
      <div class="eq">ℰ − <i>IR</i> − <i>q</i>/<i>C</i> = 0, <i>I</i> = d<i>q</i>/d<i>t</i></div><div class="eq"><i>q</i> = ℰ<i>C</i>(1 − e<sup>−<i>t</i>/<i>RC</i></sup>)</div>
      <p>(A változók szétválasztása: ∫d<i>q</i>/(ℰ<i>C</i> − <i>q</i>) = ∫d<i>t</i>/<i>RC</i>.) <i>I</i> = (ℰ/<i>R</i>)e<sup>−<i>t</i>/<i>RC</i></sup>. τ = <i>RC</i> = ${f(RC.tau, 1)} s: egy időállandó után <i>q</i> az ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC 63,2%-át éri el, az <i>I</i> áram pedig az ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA 36,8%-ára csökken. Kisütéskor <i>q</i> = <i>Q</i><sub>max</sub>e<sup>−<i>t</i>/<i>RC</i></sup>.</p>
      <p>Kisütött állapotban a kondenzátor vezetékként viselkedik; teljesen feltöltve szakadásként. Az elem <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ energiájának fele a kondenzátorban tárolódik, a másik fele hővé alakul.</p>
      <div class="charts">${chart({ ...R.rc, xlabel: 'idő (s)', ylabel: 'a maximum %-ában', cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: 'Töltés és áramerősség az idő függvényében feltöltés és kisütés közben',
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63,2%'], [RC.tau, 36.8, '36,8%', 6, -6]] })}</div>
      <p class="hintline">Kattints az áramkör kiemeléséhez: a Δ<i>V</i><sub>R</sub> csökken, miközben a Δ<i>V</i><sub>C</sub> nő.</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: '20 kΩ, 100 µF: τ = 2,0 s',
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `A kék vezetőszakasz az <i>A</i> keresztmetszet előtt helyezkedik el, hossza Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i>. A benne lévő összes elektron Δ<i>t</i> idő alatt áthalad az <i>A</i> keresztmetszeten, ezért az azon átáramló töltés <i>nqA</i>Δ<i>x</i>, az áramerősség pedig <i>nqAv</i><sub>d</sub>.`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [['szakasz hossza, Δx', `${f(dx * 1e3, 2)} mm (az ábrán 1,5 egység)`], ['az áthaladás ideje, Δt = Δx/v_d', `${f(dt, 1)} s`], ['töltés a szakaszban, nqAΔx', `${f(Q, 1)} C`], ['I = Q/Δt', `${f(Q / dt, 2)} A`], ['két ütközés közötti idő', `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `A vastag vezeték négy vékony szálra bontható; mindegyik megegyezik az eredeti vékony vezetékkel. Négy azonos, párhuzamos útvonal azonos feszültségnél négyszeres áramot vezet, tehát az ellenállás a negyedére csökken.`,
    facts: s => { const L = M.resLength(s.clock); return [['hossz, L', `${f(L)} m`], ['vékony: R = ρL/A', `${f(M.rThin(L))} Ω, I ${f(1.5 / M.rThin(L))} A`], ['vastag: R/4', `${f(M.rThick(L))} Ω, I ${f(1.5 / M.rThick(L))} A`], ['ρ (nikróm)', `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `A kék nyilak az ellenállásban kialakuló mezőt mutatják, amely lefelé mutat a lejtőn. Az ideális vezetékekben nincs lejtés, ezért mezőre sincs szükség: az ellenállás és a feszültség nulla. A teljes ${M.OHM.E} V feszültség az ellenálláson esik.`,
    facts: () => [['feszültségemelkedés az elemnél', `+${M.OHM.E} V`], ['vezetékek', '0 V'], ['feszültségesés az ellenálláson, IR', `−${f(ohmI * M.OHM.R, 1)} V`], ['áramerősség', `${f(ohmI, 1)} A`], ['a hurok menti összeg', '0 V']] },
  bulb: { text: `Az üvegbura alatt vékony volfrámhuzalból készült tekercs található: ez az ellenállás olyan forróvá válik, hogy izzani kezd. Az izzó az áramkörben egy ${M.BULB.R} Ω-os ellenállásnak felel meg.`,
    facts: s => { const t = s.clock % M.BULB.run; return [['P = IΔV', `${f(bulbP, 1)} W`], ['P = I²R', `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ['P = ΔV²/R', `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ['eddig átadott energia, E = Pt', `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `Az elem belsejében egy ideális, ${M.CELL.E} V-os elektromotoros erő és egy ${M.CELL.r} Ω-os ellenállás van sorba kapcsolva. Kiemelve az elem ${M.CELL.E} V-tal emeli a töltések potenciálját, a belső ellenálláson pedig <i>Ir</i> feszültség esik.`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [['terhelés, R', `${f(R)} Ω`], ['áramerősség, I = ℰ/(R + r)', `${f(I)} A`], ['feszültségesés belül, Ir', `${f(I * M.CELL.r)} V`], ['kapocsfeszültség, ΔV = ℰ − Ir', `${f(M.terminalV(I))} V`], ['az izzó teljesítménye', `${f(M.loadP(R))} W`], ['belső veszteség, I²r', `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `Kiemelve az elem 9 V-tal emeli a töltések potenciálját, az áram pedig egymás után két lejtőn halad lefelé: 3 V-ot esik a 2 Ω-os, és 6 V-ot a 4 Ω-os ellenálláson. A nagyobb ellenállásra nagyobb feszültségesés jut.`,
    facts: () => [['eredő ellenállás, R_eq', '6 Ω'], ['áramerősség mindenhol, I', '1,5 A'], ['ΔV₁', '3,0 V'], ['ΔV₂', '6,0 V'], ['összeg', '9,0 V']] },
  parallel: { text: `Kiemelve a bal oldali vezetősín potenciálja 9 V, a jobb oldalié 0 V; ezért minden ágban a teljes 9 V feszültség esik. Minden ág a ΔV/R arány szerinti áramot veszi fel, a vezetősínekben pedig ezek összeadódnak.`,
    facts: () => [['feszültség minden ágban, ΔV', '9,0 V'], ['I₁ (2 Ω)', '4,50 A'], ['I₂ (4 Ω)', '2,25 A'], ['I₃ (6 Ω)', '1,50 A'], ['elem árama', '8,25 A'], ['eredő ellenállás, R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `Kiemelve: 5 V esik az R<sub>1</sub> ellenálláson, a fennmaradó 4 V pedig egyszerre két úton oszlik meg: teljes egészében az R<sub>3</sub>-on, vagy három lépésben, 2, 1 és 1 V értékkel az R<sub>2</sub>, R<sub>4</sub> és R<sub>5</sub> ellenálláson.`,
    facts: () => [['eredő ellenállás, R_eq', `${f(M.COMBO.Req, 1)} Ω`], ['az elem árama', '2,5 A'], ['feszültség R₁-en', '5,0 V'], ['feszültség R₃-on', '4,0 V, 2,0 A'], ['R₂, R₄, R₅', '2,0, 1,0, 1,0 V; 0,5 A']] },
  kirch: { text: `Kiemelve minden pont a potenciáljának megfelelő magasságba kerül. A kék golyó végighalad az 1., majd a 2. hurkon, és összegzi az összes feszültségemelkedést és -esést. Mindig visszaér a kiindulási pontra: ΣΔV = 0.`,
    facts: s => [['potenciál az A pontban', `${f(kr.V.a)} V`], ['potenciál a B pontban', `${f(kr.V.b)} V`], ['I₁ = I₂ + I₃', `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ['bejárt hurok', `${s.walk.loop}`], ['eddigi feszültségösszeg, ΣΔV', `${f(s.walk.sum)} V`]] },
  rc: { text: `Kiemelve az elem 12 V-tal emeli a potenciált; az ellenállás lejtője az <i>IR</i>, a kondenzátor lépcsője pedig a <i>q</i>/<i>C</i>. Feltöltés közben csökken az ellenállásra jutó feszültség, és nő a kondenzátorra jutó, összegük mindig 12 V. Kisütéskor az elem lekapcsolódik, a kondenzátor feszültsége pedig visszahajtja az áramot.`,
    facts: s => { const r = s.rc; return [['kapcsolóállás', r.charging ? 'a: feltöltés' : 'b: kisütés'], ['kapcsolás óta eltelt idő, t', `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['töltés, q', `${vC(r.Q * 1e3)} mC (${f(100 * r.Q / RC.Qmax, 1)}%)`], ['áramerősség, I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ['tárolt energia, q²/2C', `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};

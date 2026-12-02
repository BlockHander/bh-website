// Chapter 2, page by page (after the AP Physics 1 organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, KN_SCALE, F_SCALE, TUG_SCALE, DRAG_SCALE, HONEY_SCALE } from './world.js';

const f = (x, n = 2) => ((x < 0 ? '−' : '') + Math.abs(x).toFixed(n)).replace('.', ',');
const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG, HN = M.HONEY;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('-', '−')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };

const frictionChart = chart({
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: 'alkalmazott erő (N)', ylabel: 'súrlódási erő (N)', cursor: 'friction', label: 'Súrlódási erő az alkalmazott erő függvényében',
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, 'tapadási: f = F'] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, 'csúszási: μk·FN →'] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: '2. fejezet', title: 'Newton törvényei', sub: 'mi változtatja meg a mozgást',
    body: `
      <p class="lede">A kinematika leírja a mozgást, a dinamika pedig megmagyarázza: az <b>erő</b> lökés vagy húzás, és az erők változtatják meg a mozgást.</p>
      <p>Az erő vektormennyiség, amelyet a test középpontjából kiinduló nyíllal ábrázolunk. 1 newton az az erő, amely 1 kg tömegű testnek 1 m/s² gyorsulást ad. Erre a ${f(M.M1, 1)} kg-os testre két erő hat:</p>
      <table class="data">
        <tr><th>erő</th><th>jelölés</th><th>itt</th></tr>
        <tr><td>súlyerő (gravitáció)</td><td><i>F</i><sub>g</sub> = <i>mg</i></td><td>${f(M.W1, 1)} N lefelé</td></tr>
        <tr><td>nyomóerő (a felület részéről)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N felfelé</td></tr>
        <tr><td>kötélerő</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>súrlódási erő</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>közegellenállási erő (levegő)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>Mindig <b>szabadtest-ábrával</b> kezdd: a testet ponttal, a rá ható összes erőt pedig nyíllal jelöld. Kattints a testre az ábra megtekintéséhez.</p>`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: 'Nyugalomban lévő test',
  },
  {
    kicker: '2.1', title: 'Kötélerő', sub: 'a kötél csak húzni tud',
    body: `
      <p class="lede"><b>A kötélerő</b> <i>T</i> a kötél mentén ható húzóerő. A kötél húzni tud, tolni nem.</p>
      <p>Balra a ${f(M.M1, 1)} kg-os test egy kötélről függ. Egyensúlyban van, ezért <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N.</p>
      <p>Jobbra két kötél tartja a terhet. Csak a kötélerők függőleges komponense tartja a testet, ezért 2<i>T</i> sin θ = <i>mg</i>, vagyis</p>
      <div class="eq"><i>T</i> = <i>mg</i> / (2 sin θ)</div>
      <p>Ahogy a kötelek egyre laposabbak, θ csökken, a kötélerő pedig nő: 70°-nál ${f(M.tension2(70), 1)} N, 30°-nál ${f(M.tension2(30), 1)} N, 20°-nál ${f(M.tension2(20), 1)} N. Ezért nem lehet egy ruhaszárító kötelet teljesen vízszintesre feszíteni. A vízszintes komponensek kiegyenlítik egymást.</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: 'a kötél szöge θ (°)', ylabel: 'a kötelek kötélerői (N)', cursor: 'tension', label: 'Kötélerő a kötél szögének függvényében',
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">Kattints a kötelekre, hogy lásd a kötélerők komponenseit.</p>`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: 'Egy kötél, majd kettő',
  },
  {
    kicker: '2.2', title: 'Az első törvény', sub: 'tehetetlenség',
    body: `
      <p class="lede">A nyugalomban lévő test nyugalomban marad, az egyenes vonal mentén mozgó test pedig változatlan sebességgel halad tovább, hacsak nem hat rá nem nulla <b>eredő erő</b>.</p>
      <p>Ez a test súrlódásmentes felületen ${f(M.V_GLIDE, 1)} m/s sebességgel csúszik. A súlyerő és a nyomóerő kiegyenlíti egymást, így Σ<i>F</i> = 0, és a mozgása nem változik. A stroboszkópfelvételeken a képek egyenlő távolságra vannak egymástól.</p>
      <p>Az <b>egyensúly</b> azt jelenti, hogy Σ<i>F</i> = 0. Ez az állandó sebességű mozgást is magában foglalja, nemcsak a nyugalmat. A mozgás <i>fenntartásához</i> nincs szükség erőre.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: 'idő (s)', ylabel: 'helyzet (m)', label: 'Helyzet az idő függvényében: egyenes vonal', series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: 'Állandó sebesség, nulla eredő erő',
  },
  {
    kicker: '2.3', title: 'Vízszintes repülés', sub: 'mozgás egyensúlyban',
    body: `
      <p class="lede">Egy ${M.PLANE.m} kg tömegű repülőgép vízszintesen, egyenes vonalban, állandó ${M.PLANE.v} m/s sebességgel halad. Sebessége nem változik, ezért az első törvény szerint az eredő erő nulla.</p>
      <table class="data">
        <tr><td>felhajtóerő (felfelé, a szárnyak részéről)</td><td>${(M.PLANE.L / 1000).toFixed(2).replace('.', ',')} kN</td></tr>
        <tr><td>súlyerő (lefelé)</td><td>${(M.PLANE.W / 1000).toFixed(2).replace('.', ',')} kN</td></tr>
        <tr><td>tolóerő (előre, a légcsavar részéről)</td><td>${(M.PLANE.T / 1000).toFixed(2).replace('.', ',')} kN</td></tr>
        <tr><td><b>légellenállás</b> (hátrafelé, a levegő részéről)</td><td>${(M.PLANE.D / 1000).toFixed(2).replace('.', ',')} kN</td></tr>
      </table>
      <p>A <b>közegellenállás</b> az az erő, amelyet a közeg a benne mozgó testre a mozgással ellentétes irányban kifejt. A gyorsasággal nő, közelítőleg <i>F</i><sub>d</sub> = ½<i>DρAv</i>² szerint (<i>D</i> a közegellenállási tényező, <i>A</i> az áramlással szembenéző felület). A hajtóműnek nem a repülőgép mozgását kell fenntartania, hanem a légellenállást kell kiegyenlítenie.</p>
      <p class="hintline">Az ábrán a nyilak hossza ${(KN_SCALE * 100).toFixed(0)} cm kilonewtononként.</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: 'Felhajtóerő = súlyerő, tolóerő = légellenállás',
  },
  {
    kicker: '2.4', title: 'A második törvény', sub: 'ΣF = ma',
    body: `
      <p class="lede">Az eredő erő a saját irányába mutató gyorsulást hoz létre, amelynek nagysága Σ<i>F</i>/<i>m</i>.</p>
      <p>Mindkét testre ugyanakkora, ${f(M.PUSH, 1)} N erő hat egy súrlódásmentes felületen. A ${f(M.M1, 1)} kg-os test gyorsulása ${f(M.A1, 1)} m/s². A kétszer akkora tömegű, ${f(M.M2, 1)} kg-os test gyorsulása feleekkora: ${f(M.A2, 1)} m/s².</p>
      <p>Nagyobb erő nagyobb gyorsulást eredményez. Nagyobb tömeg kisebb gyorsulást eredményez.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: 'eredő erő (N)', ylabel: 'gyorsulás (m/s²)', label: 'Gyorsulás az eredő erő függvényében 2 kg és 4 kg tömeg esetén', series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, '2 kg'] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, '4 kg'] }], marks: [[M.PUSH, M.A1, '3,0'], [M.PUSH, M.A2, '1,5']] })}</div>`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: 'Ugyanaz a 6,0 N erő 2 kg és 4 kg tömegre',
  },
  {
    kicker: '2.5', title: 'Mi gyorsítja az autót?', sub: 'az út felől érkező erő',
    body: `
      <p class="lede">A motor forgatja a kerekeket, de a motor az autó része, és egy test sem tudja önmagát előretolni. Az autóra ható előre mutató erőt az <b>út</b> fejti ki: a gumiabroncsokra ható tapadási súrlódás.</p>
      <p>A gumiabroncsok hátrafelé nyomják az utat. Newton harmadik törvénye szerint az út előrefelé nyomja a gumiabroncsokat, itt ${f(M.CAR.F / 1000, 1)} kN erővel. A gumiabroncs nem csúszik meg, ezért ez <i>tapadási</i> súrlódás, annak ellenére, hogy az autó mozog.</p>
      <p>A légellenállás hátrafelé hat, és <i>v</i>²-tel nő: ${f(M.car(M.CAR.run).D, 0)} N ${f(M.car(M.CAR.run).v, 1)} m/s-nál, autópálya-sebességnél (30 m/s) viszont már ${f(M.CAR.k * 30 * 30, 0)} N. Ahogy az autó gyorsul, csökken az eredő erő, így a gyorsulása is.</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: 'idő (s)', ylabel: 'gyorsaság (m/s)', cursor: 'car', label: 'Az autó gyorsasága az idő függvényében',
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">A nyilak hossza ${(KN_SCALE * 100).toFixed(0)} cm kilonewtononként.</p>`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: 'Súrlódás előre, légellenállás hátra',
  },
  {
    kicker: '2.6', title: 'Súrlódás', sub: 'tapadási, majd csúszási',
    body: `
      <p class="lede">Érdes padlón a tolóerő másodpercenként ${f(M.RAMP, 1)} N-nal nő. A test kezdetben nem mozdul: a <b>tapadási súrlódás</b> pontosan kiegyenlíti a tolóerőt.</p>
      <p>A tapadási súrlódásnak van egy határértéke: μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N. Ha ennél nagyobb erővel toljuk, a test megindul. Ezután a <b>csúszási súrlódás</b> hat rá: állandó, kisebb értéke μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N, a tolóerő nagyságától függetlenül. A piros nyíl az eredő erőt jelöli, és csak akkor jelenik meg, amikor a tolóerő nagyobb a súrlódásnál.</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: 'Növekvő tolóerő érdes padlón',
  },
  {
    kicker: '2.7', title: 'A harmadik törvény', sub: 'az erők párokban lépnek fel',
    body: `
      <p class="lede">Ha az A test erőt fejt ki a B testre, akkor a B ugyanabban a pillanatban, ugyanakkora, ellentétes irányú erőt fejt ki az A testre.</p>
      <p>Egy ${f(M.PUSH, 1)} N-os erő mindkét testet együtt ${f(M.A_PAIR, 1)} m/s² gyorsulással mozgatja. Ahhoz, hogy a B test (${f(M.M2, 1)} kg) ekkora gyorsulást kapjon, az A testnek ${f(M.CONTACT, 1)} N erővel kell tolnia. A B ugyanekkora erővel nyomja vissza az A-t, így az A-ra ható eredő erő ${f(M.PUSH - M.CONTACT, 1)} N, azaz pontosan ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s².</p>
      <p>Az erőpár két tagja <b>különböző testekre</b> hat, ezért nem oltják ki egymást. A súlyerő és a nyomóerő <i>nem</i> alkot erőpárt: mindkettő ugyanarra a testre hat. A testre ható súlyerő párja az az erő, amellyel a test felfelé húzza a Földet.</p>`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: 'A tolja B-t, B visszatolja A-t',
  },

  {
    kicker: '2.8', title: 'A rendszer megválasztása', sub: 'a belső erők kiegyenlítik egymást',
    body: `
      <p class="lede">Rajzolj határt tetszőleges testek köré, és nevezd őket <b>rendszernek</b>. A rendszeren belüli testek között fellépő erők <b>belső erők</b>. A rendszeren kívüli testektől származó erők <b>külső erők</b>.</p>
      <p>A ${TG.mA} kg tömegű A és a ${TG.mB} kg tömegű B korcsolyázó súrlódásmentes jégen áll, és egy könnyű kötelet húz maga felé. A kötél mindkettőjüket ${TG.T} N erővel húzza, ezért A gyorsulása ${f(TG.aA, 1)} m/s², B-é pedig ${f(TG.aB, 1)} m/s²; egymás felé mozognak.</p>
      <p>Tekintsük a korcsolyázókat és a kötelet egyetlen rendszernek. A kötélerők belső erők, és egyenlő, ellentétes párokban lépnek fel, így összegük nulla. A súlyerő és a nyomóerő külső erők, de kiegyenlítik egymást. A teljes rendszer gyorsulása nulla. A rendszer <b>tömegközéppontja</b> helyben marad:</p>
      <div class="eq"><i>x</i><sub>cm</sub> = Σ<i>m</i><i>x</i> / Σ<i>m</i></div>
      <div class="eq">= (<i>m</i><sub>A</sub><i>x</i><sub>A</sub> + <i>m</i><sub>B</sub><i>x</i><sub>B</sub>) / (<i>m</i><sub>A</sub> + <i>m</i><sub>B</sub>)</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>kezdetben</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0,00 m</td></tr>
        <tr><td>${f(TG.run, 2)} s elteltével</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0,00 m</td></tr>
      </table>
      <p>A könnyebb korcsolyázó nagyobb utat tesz meg a jégen: ${f(M.tug(TG.run).xA - TG.xA0, 1)} m-t, míg a másik ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m-t. Az arány éppen akkora, hogy <i>x</i><sub>cm</sub> állandó maradjon. Ha együtt siklanának, <i>x</i><sub>cm</sub> továbbra is ugyanazzal a sebességgel mozogna.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: 'idő (s)', ylabel: 'helyzet (m)', cursor: 'tug', label: 'A két korcsolyázó és a tömegközéppont helyzete az idő függvényében',
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, 'x<tspan dy="3" font-size="8">cm</tspan>'] }] })}</div>
      <p class="hintline">A nyilak hossza itt ${(TUG_SCALE * 100).toFixed(1).replace('.', ',')} cm newtononként. Kattints a korcsolyázókra a rendszerhatár megtekintéséhez.</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: 'Kötél behúzása a jégen',
  },
  {
    kicker: '2.9', title: 'A tömegközéppont gyorsulása', sub: 'ΣF_ext = M a_cm',
    body: `
      <p class="lede">Írd fel az <i>F</i> = <i>ma</i> összefüggést a rendszer minden részére, majd add össze az egyenleteket. A belső erők páronként kiesnek, a megmaradó összefüggés pedig a teljes rendszerre vonatkozó második törvény:</p>
      <div class="eq">Σ<i>F</i><sub>ext</sub> = <i>M</i> <i>a</i><sub>cm</sub>, &nbsp; <i>M</i> = Σ<i>m</i></div>
      <p>Egy ${f(BD.m, 1)} kg-os test egy ${f(BD.Mb, 1)} kg-os deszkán nyugszik a jégen. A deszkát ${BD.F} N erővel húzzuk. Ez nagyobb, mint a tapadási súrlódás legnagyobb értéke (μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N), ezért a test megcsúszik. A ${f(BD.f)} N-os csúszási súrlódás előrefelé húzza a testet, a deszkát pedig hátrafelé.</p>
      <table class="data">
        <tr><td>test: <i>f</i>/<i>m</i></td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>deszka: (<i>F</i> − <i>f</i>)/<i>M</i><sub>deszka</sub></td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>rendszer</b>: <i>F</i>/(<i>m</i> + <i>M</i><sub>deszka</sub>)</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>Ellenőrzés: (${f(BD.m, 1)} × ${f(BD.aBlock)} + ${f(BD.Mb, 1)} × ${f(BD.aBoard)}) / ${f(BD.M, 1)} = ${f(BD.aCm)} m/s². A súrlódás nem befolyásolta <i>a</i><sub>cm</sub>-et. Ugyanez történik, ha kirántjuk az abroszt az edények alól: csak a súrlódás húzza magával az edényeket, és legfeljebb μ<i>g</i> gyorsulást adhat nekik.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: 'idő (s)', ylabel: 'sebesség (m/s)', cursor: 'board', label: 'A test, a deszka és a tömegközéppont sebessége az idő függvényében',
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">A nyilak hossza ${(F_SCALE * 100).toFixed(0)} cm newtononként. Kattints a testre, hogy felemeld, és megjelenjen a súrlódási erőpár.</p>`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: 'A test alól kihúzott deszka',
  },
  {
    kicker: '2.10', title: 'Lejtő', sub: 'a tengelyek elforgatása',
    body: `
      <p class="lede">Lejtőn mérjünk a lejtő mentén és arra merőlegesen. A súlyerő ekkor két komponensre bontható.</p>
      <table class="data">
        <tr><td>a lejtő mentén</td><td><i>mg</i> sin θ = ${f(M.W_PAR)} N</td></tr>
        <tr><td>a lejtőre merőlegesen</td><td><i>mg</i> cos θ = ${f(M.W_PERP)} N</td></tr>
      </table>
      <p>A lejtőre merőleges irányban nincs gyorsulás, ezért a nyomóerő kiegyenlíti a súlyerő második komponensét: <i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N. Csak a lejtő menti komponens marad: <i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s².</p>
      <p>Súrlódás esetén a test állandó gyorsasággal csúszik, ha tan θ = μ<sub>k</sub>. μ<sub>k</sub> = ${f(M.MU_K)} esetén θ = ${f(M.critical(M.MU_K), 1)}°.</p>
      <p class="hintline">Kattints a testre a súlyerő komponenseinek megjelenítéséhez.</p>`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `${M.THETA_DEG}°-os lejtő`,
  },
  {
    kicker: '2.11 · AP Physics C', title: 'A sebességgel arányos közegellenállás', sub: 'határsebesség',
    body: `
      <p class="lede">A közegellenállási erő a sebességgel ellentétes irányú, és a gyorsaság növekedésével nő. Sűrű közegben mozgó kisméretű, lassú testek esetén egyenesen arányos a sebességgel: <i>F</i><sub>d</sub> = −<i>bv</i>.</p>
      <p>Egy ${f(DR.m, 2)} kg tömegű labdát nyugalomból elengedünk; <i>b</i> = ${f(DR.b)} kg/s. Válasszuk a lefelé mutató irányt pozitívnak:</p>
      <div class="eq"><i>m</i> d<i>v</i>/d<i>t</i> = <i>mg</i> − <i>bv</i></div>
      <p>Kezdetben <i>v</i> = 0 és <i>a</i> = <i>g</i>. A gyorsaság növekedésével a közegellenállás is nő, ezért az eredő erő csökken. Amikor <i>bv</i> = <i>mg</i>, az eredő erő nulla: ez a <b>határsebesség</b>, <i>v</i><sub>t</sub> = <i>mg</i>/<i>b</i> = ${f(DR.vt)} m/s. Válasszuk szét a változókat, ahol τ = <i>m</i>/<i>b</i>:</p>
      <div class="eq">d<i>v</i> / (<i>v</i><sub>t</sub> − <i>v</i>) = d<i>t</i> / τ</div>
      <div class="eq">∫<sub>0</sub><sup><i>v</i></sup> d<i>v</i>′/(<i>v</i><sub>t</sub> − <i>v</i>′) = ∫<sub>0</sub><sup><i>t</i></sup> d<i>t</i>′/τ</div>
      <div class="eq">−ln(1 − <i>v</i>/<i>v</i><sub>t</sub>) = <i>t</i>/τ</div>
      <div class="eq"><i>v</i>(<i>t</i>) = <i>v</i><sub>t</sub> (1 − e<sup>−<i>t</i>/τ</sup>)</div>
      <p>Itt τ = ${f(DR.tau)} s. Egy τ elteltével a labda sebessége <i>v</i><sub>t</sub> 1 − 1/e-ed része, azaz 63,2%-a; 3τ után 95%-a, 5τ után pedig 99,3%-a. A határsebességet pontosan soha nem éri el.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: 'idő (s)', ylabel: 'gyorsaság (m/s)', cursor: 'drag', label: 'A gyorsaság az idő függvényében, a határsebességhez közeledve',
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, 'v<tspan dy="3" font-size="8">t</tspan>'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `63,2% τ = ${f(DR.tau, 1)} s-nál`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: 'idő (s)', ylabel: 'erő (N)', cursor: 'dragF', label: 'A közegellenállás és a súlyerő az idő függvényében',
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, 'súlyerő <tspan font-style="italic">mg</tspan>'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, 'közegellenállás <tspan font-style="italic">bv</tspan>'] }] })}</div>
      <p class="hintline">A nyilak hossza ${(DRAG_SCALE * 100).toFixed(0)} cm newtononként. Kattints a labdára az erőket bemutató szabadtest-ábrához.</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: 'Légellenállás mellett eső labda, F_d = −bv',
  },
  {
    kicker: '2.12 · AP Physics C', title: 'Valós közegek', sub: 'helyzet és a közegellenállás törvénye',
    body: `
      <p class="lede">A megtett út meghatározásához integráljunk még egyszer:</p>
      <div class="eq"><i>x</i>(<i>t</i>) = ∫<sub>0</sub><sup><i>t</i></sup> <i>v</i> d<i>t</i>′ = <i>v</i><sub>t</sub> [ <i>t</i> − τ (1 − e<sup>−<i>t</i>/τ</sup>) ]</div>
      <p>Néhány τ elteltével ez közelítőleg <i>v</i><sub>t</sub>(<i>t</i> − τ): a labda úgy esik, mintha végig <i>v</i><sub>t</sub> sebességgel haladt volna, de τ idővel később indult volna (az ábrán szaggatott vonal).</p>
      <p>A lineáris közegellenállás kisméretű, lassú testekre és sűrű közegekre érvényes. A nagy vagy gyors testek félretolják a közeget, és az ellenállási erő <i>kv</i>²-tel arányos, ahogy a 2.5. oldali autónál is. Ekkor <i>v</i><sub>t</sub> = √(<i>mg</i>/<i>k</i>).</p>
      <table class="data">
        <tr><th>eső test</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>közegellenállás</th></tr>
        <tr><td>ködcsepp, 20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td><i>bv</i></td></tr>
        <tr><td>acélgolyó mézben, 10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td><i>bv</i></td></tr>
        <tr><td>esőcsepp, 2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td><i>kv</i>²</td></tr>
      </table>
      <p>Az esőcseppre a <i>bv</i> modell ${f(M.drop(1e-3).vLin, 0)} m/s-os határsebességet jósolna. A csepp valójában körülbelül 6,5 m/s sebességgel esik, ahogy a <i>kv</i>² modell előre jelzi.</p>
      <p>A mézben eső acélgolyóra (az ábrán tízszeres méretben látható) a felhajtóerő, <i>B</i>, is hat, ezért az <i>mg</i> súlyerő helyett <i>mg</i> − <i>B</i>-vel számolunk, a határsebesség pedig <i>v</i><sub>t</sub> = (<i>mg</i> − <i>B</i>)/<i>b</i>. Mivel τ mindössze ${f(HN.tau * 1000, 1)} ms, a golyó már az indulás után szinte azonnal eléri a határsebességet; úgy tűnik, mintha kezdettől állandó gyorsasággal süllyedne.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: 'idő (s)', ylabel: 'esési út (m)', label: 'Az esési út az idő függvényében, az aszimptotával',
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, 'v<tspan dy="3" font-size="8">t</tspan><tspan dy="-3">(t − τ)</tspan>'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: 'idő (s)', ylabel: 'gyorsaság (m/s), azonos v_t', label: 'Lineáris és négyzetes közegellenállás azonos határsebességnél',
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p>A <i>kv</i>² közegellenállás <i>v</i><sub>t</sub> alatt kisebb, mint a <i>bv</i> szerinti erő, ezért azonos határsebesség esetén hamarabb közelíti meg azt: <i>t</i> = τ-nál ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}%, nem 63%.</p>
      <p class="hintline">A nyilak hossza itt ${HONEY_SCALE} m newtononként. Kattints a labdára az erőinek megjelenítéséhez.</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: 'Mézben süllyedő acélgolyó',
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `A halvány keret a rendszert jelöli: mindkét korcsolyázót és a kötelet. Az A-ra, illetve B-re ható kötélerők belső erők; egyenlő nagyságúak és ellentétes irányúak, ezért összegük nulla. Mindkét korcsolyázó súlyerejét kiegyenlíti a jég nyomóereje. Eredő külső erő hiányában a tömegközéppont (a negyedekre osztott korong) nem mozdulhat el.`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [['x<sub>A</sub>, v<sub>A</sub>', `${f(r.xA)} m, ${f(r.vA)} m/s`], ['x<sub>B</sub>, v<sub>B</sub>', `${f(r.xB)} m, ${f(r.vB)} m/s`], ['x<sub>cm</sub> = Σmx/Σm', `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ['belső erők: T_A + T_B', `${TG.T} − ${TG.T} = 0 N`], ['külső erők: ΣF<sub>ext</sub>', '0 N']]; } },
  board: { text: `A testeket széthúzva láthatóvá válik a súrlódási erőpár: a deszka ${f(BD.f)} N erővel húzza előre a testet, a test pedig ugyanekkora erővel húzza hátra a deszkát. A test és a deszka rendszerén belül ezek kiegyenlítik egymást. Csak az F húzóerő külső erő, ezért a tömegközéppont gyorsulása F/M; értéke a test és a deszka gyorsulása közé esik.`,
    facts: s => { const t = s.board.t, r = M.board(t); return [['ΣF<sub>ext</sub> = F', `${BD.F} N`], ['M = m + M<sub>deszka</sub>', `${f(BD.M, 1)} kg`], ['a<sub>cm</sub> = ΣF<sub>ext</sub>/M', `${f(BD.aCm)} m/s²`], ['v<sub>test</sub>, v<sub>deszka</sub>', `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ['v<sub>cm</sub>', `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `A labda helyére a rá ható erőket bemutató szabadtest-ábra kerül: lefelé a súlyerő, felfelé a közegellenállás. A közegellenállás bv-vel arányos, ezért a gyorsasággal együtt nő, amíg el nem éri a súlyerő nagyságát; eközben a piros nyíllal jelölt eredő erő nullára csökken. A gyorsulás g e<sup>−t/τ</sup>: kezdetben a legnagyobb, a határsebességnél pedig nulla.`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['idő', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ['sebesség, v', `${f(r.v)} m/s = ${(100 * r.v / DR.vt).toFixed(1).replace('.', ',')}% a v<sub>t</sub>-hez képest`], ['közegellenállás, bv', `${f(r.D)} N`], ['súlyerő, mg', `${f(DR.W)} N`], ['eredő erő, ma', `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `Három erő hat a testre, és ezek már egyensúlyban vannak: lefelé a súlyerő, felfelé a közegellenállás és a felhajtóerő. A golyó határsebességgel halad, ezért a stroboszkópfelvételeken a képek egyenlő távolságra látszanak. A közegellenállás itt lineáris, mert a Reynolds-szám (ρvd/η), amely a közeg félretolásának hatását hasonlítja össze a közeg viszkozitásával, jóval kisebb 1-nél.`,
    facts: () => [['súlyerő, mg', `${f(HN.W * 1000, 1)} mN`], ['felhajtóerő, B', `${f(HN.B * 1000, 1)} mN`], ['közegellenállás, bv<sub>t</sub> (b = 6πηr)', `${f(HN.b * HN.vt * 1000, 1)} mN`], ['eredő erő', '0 N'], ['v<sub>t</sub>, τ', `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ['Reynolds-szám', f(HN.Re, 3)]] },
  tension: { text: `Minden kötélerő két komponensre bontható: egy vízszintesre és egy függőlegesre (szürke). A vízszintes komponensek egyenlő nagyságúak és ellentétes irányúak, ezért kiesnek. A két függőleges komponens összege kiegyenlíti a súlyerőt. Minél laposabban állnak a kötelek, annál kisebb a függőleges komponensük, tehát annál nagyobb kötélerő szükséges.`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [['szög, θ', `${th.toFixed(1).replace('.', ',')}°`], ['kötélerő, T', `${f(T)} N kötelénként`], ['függőleges komponens, T sin θ', `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ['vízszintes komponens, T cos θ', `${f(T * Math.cos(r))} N; kiegyenlítik egymást`]]; } },
  plane: { text: `Négy erő, két kiegyenlített erőpár. Figyeld meg, hogy ezek nem Newton harmadik törvénye szerinti erőpárok: mind a négy a repülőgépre hat. A felhajtóerő és a súlyerő azért egyenlíti ki egymást, mert a gép nem emelkedik és nem süllyed; a tolóerő és a légellenállás pedig azért, mert a gyorsasága nem változik.`,
    facts: () => [['felhajtóerő − súlyerő', '0 N'], ['tolóerő − légellenállás', '0 N'], ['gyorsulás', '0 m/s²'], ['gyorsaság', `${M.PLANE.v} m/s, állandó`]] },
  car: { text: `A súlyerő és a nyomóerő kiegyenlíti egymást. Vízszintes irányban két erő hat: az út felől érkező, előre mutató tapadási súrlódás és a hátrafelé mutató légellenállás. Különbségük az eredő erő (piros).`,
    facts: s => { const c = M.car(s.car.t); return [['úttól származó tapadási súrlódás (előre)', `${f(M.CAR.F)} N`], ['légellenállás (hátra)', `${f(c.D)} N`], ['eredő erő', `${f(M.CAR.F - c.D)} N`], ['gyorsulás', `${f(c.a)} m/s²`], ['gyorsaság', `${f(c.v)} m/s`]]; } },
  rest: { text: `A test egyetlen ponttá zsugorodik, így csak a rá ható erők látszanak: ez a szabadtest-ábrája. Két egyenlő nagyságú, ellentétes irányú erő hat rá, ezért az eredő erő nulla, és a test nyugalomban marad.`,
    facts: () => [['súlyerő, F<sub>g</sub>', `${f(M.W1)} N lefelé`], ['nyomóerő, F<sub>N</sub>', `${f(M.FN)} N felfelé`], ['eredő erő', '0 N']] },
  glide: { text: `A szabadtest-ábra megegyezik a nyugalomban lévő testével. A Σ<i>F</i> = 0 nem azt jelenti, hogy „a test nem mozog”, hanem azt, hogy „a sebessége nem változik”.`,
    facts: s => [['sebesség', `${f(M.V_GLIDE)} m/s, állandó`], ['eredő erő', '0 N'], ['gyorsulás', '0 m/s²']] },
  second: { text: `A piros nyilak a testekre ható eredő erőt mutatják: mindkét esetben 6,0 N. A gyorsulást az erő tömeggel való osztásával kapjuk meg.`,
    facts: s => [['2,0 kg: a = 6,0/2,0', `${f(M.A1)} m/s²`], ['4,0 kg: a = 6,0/4,0', `${f(M.A2)} m/s²`], ['idő', `${f(s.second.t)} s`]] },
  friction: { text: `A testre ható négy erő pillanatnyi ábrája. A függőleges erők kiegyenlítik egymást. Vízszintesen a súrlódási erő addig egyezik meg a tolóerővel, amíg a tolóerő meg nem haladja a ${f(M.F_SMAX)} N-t. Ekkor a súrlódási erő ${f(M.F_K)} N-ra csökken, a különbség pedig gyorsítja a testet.`,
    facts: s => { const r = M.friction(s.friction.t); const kind = r.kind === 'static' ? 'tapadási súrlódás' : 'csúszási súrlódás'; return [['tolóerő, F<sub>app</sub>', `${f(r.F)} N`], [kind, `${f(r.f)} N`], ['eredő erő', `${f(r.F - r.f)} N`], ['gyorsulás', `${f(r.a)} m/s²`]]; } },
  third: { text: `Ha egy pillanatra széthúzzuk a testeket, jól látszik az erőpár: A ${f(M.CONTACT, 1)} N erővel előrefelé nyomja B-t, B pedig ugyanekkora erővel hátrafelé nyomja A-t. Az erők egyenlő nagyságúak, ellentétes irányúak, és különböző testekre hatnak.`,
    facts: () => [['A-ra ható erő (külső tolóerő)', `${f(M.PUSH, 1)} N →`], ['F<sub>B→A</sub>', `${f(M.CONTACT, 1)} N ←`], ['F<sub>A→B</sub>', `${f(M.CONTACT, 1)} N →`], ['mindkét test gyorsulása', `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `A függőlegesen lefelé mutató súlyerőt a megdöntött tengelyek menti két komponensével helyettesítjük. A nyomóerő kiegyenlíti a lejtőre merőleges komponenst. A lejtő menti komponens az eredő erő, ezért a test gyorsulva csúszik lefelé.`,
    facts: () => [['mg sin θ', `${f(M.W_PAR)} N`], ['mg cos θ = F<sub>N</sub>', `${f(M.W_PERP)} N`], ['a = g sin θ', `${f(M.A_INC)} m/s²`]] },
};

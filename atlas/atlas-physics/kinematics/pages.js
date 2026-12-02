// The chapter, page by page: text on the left, and for the figure on the right the camera,
// the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, RAIN_V, RIV, PULLS } from './world.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace('.', ',');
const tau = M.STROBE;
const deg = r => (r * 180 / Math.PI).toFixed(1).replace('.', ',');

// ---------- small SVG charts for pages 1.7–1.10 (live parts are updated in main.js) ----------
const CW = 420, CH = 86, CP = { l: 40, r: 12, t: 9, b: 19 };
export const KR = {
  rain: { x0: 0, x1: 30, y0: 0, y1: 90 },
  map: { x0: -2, x1: 16, y0: 0, y1: 24 },
  pa: { x0: 0, x1: 5, y0: 0, y1: 6 }, pv: { x0: 0, x1: 5, y0: 0, y1: 12 }, px: { x0: 0, x1: 5, y0: 0, y1: 45 },
  cx: { x0: 0, x1: 2, y0: -3, y1: 3 }, cv: { x0: 0, x1: 2, y0: -3, y1: 9 }, ca: { x0: 0, x1: 2, y0: 0, y1: 12 },
};
export const KC = {
  sx: (x, R) => CP.l + (x - R.x0) / (R.x1 - R.x0) * (CW - CP.l - CP.r),
  sy: (y, R) => CP.t + (1 - (y - R.y0) / (R.y1 - R.y0)) * (CH - CP.t - CP.b),
};
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
function kchart(R, { series, xlabel, ylabel, label, live = '', marks = [] }) {
  const sx = x => KC.sx(x, R), sy = y => KC.sy(y, R);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = R.y0 < 0 ? `<line class="zero" x1="${CP.l}" x2="${CW - CP.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const fmt = v => (v < 0 ? '−' : '') + Math.abs(v);
  return `<svg class="chart" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${label}">
    <rect class="frame" x="${CP.l}" y="${CP.t}" width="${CW - CP.l - CP.r}" height="${CH - CP.t - CP.b}"/>${zero}${live}${paths}${mk}
    <text class="ax" x="${CP.l - 6}" y="${sy(R.y1) + 4}" text-anchor="end">${fmt(R.y1)}</text><text class="ax" x="${CP.l - 6}" y="${sy(R.y0) + 4}" text-anchor="end">${fmt(R.y0)}</text>
    <text class="ax" x="${CP.l}" y="${CH - 7}">${R.x0}</text><text class="ax" x="${CW - CP.r}" y="${CH - 7}" text-anchor="end">${R.x1}</text>
    <text class="lab" x="${CP.l + 6}" y="${CP.t + 13}">${ylabel}</text><text class="ax" x="${(CP.l + CW - CP.r) / 2}" y="${CH - 7}" text-anchor="middle">${xlabel}</text>
  </svg>`;
}
// live pieces: a shaded area (filled by main.js), a red tangent, a cursor
const AREA = k => `<path data-area="${k}" style="fill:rgba(229,72,77,.18);stroke:none"/>`;
const TAN = k => `<line data-tan="${k}" style="stroke:#e5484d;stroke-width:1.4"/>`;
const CUR = k => `<circle class="cursor" r="4.5" data-cursor="${k}"/>`;

export const PAGES = [
  {
    kicker: '1. fejezet', title: 'Kinematika', sub: 'a mozgás leírása',
    body: `
      <p class="lede">A kinematika három mennyiséggel írja le a mozgást: hol van a test, milyen gyorsan mozog, és hogyan változik a mozgása. Azt nem vizsgálja, hogy miért mozog.</p>
      <p>A fejezet példáiban egy függőlegesen feldobott labda mozgását vizsgáljuk, amelynek kezdeti sebessége ${f(M.VY0)} m/s. Miután elhagyja a kezet, csak a gravitáció hat rá, így <b>szabadesésben</b> mozog. Ez felfelé és lefelé haladva is igaz.</p>
      <p>A labda ${f(M.T / 2)} s alatt emelkedik, ${f(M.H)} m magasan megáll, majd ${f(M.T)} s múlva földet ér. Az ábra a mozgást fél sebességgel játssza le.</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: 'Függőlegesen feldobott labda',
  },
  {
    kicker: '1.1', title: 'Helyzet', sub: 'elmozdulás és megtett út',
    body: `
      <p class="lede"><b>A helyzet</b> <i>y</i> a labda helyét adja meg egy origótól mérve. Itt az origó a dobás helye, a felfelé irány pozitív.</p>
      <p><b>Az elmozdulás</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> a helyzet nettó változása. Vektormennyiség: nagysága és iránya is van (a tengely melletti fekete nyíl jelzi).</p>
      <p><b>A megtett út</b> a pálya teljes hossza. Skalármennyiség, ezért nem lehet negatív.</p>
      <table class="data">
        <tr><th></th><th>elmozdulás</th><th>megtett út</th></tr>
        <tr><td>dobás → legmagasabb pont</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>dobás → földet érés</td><td>0,00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: 'A helyzettengely',
  },
  {
    kicker: '1.2', title: 'Sebesség', sub: 'és a gyorsaság; a kettő nem ugyanaz',
    body: `
      <p class="lede"><b>A sebességvektor</b> <i>v</i> = Δ<i>y</i>/Δ<i>t</i> megadja, milyen gyorsan és milyen irányban változik a helyzet. <b>A gyorsaság</b> ennek a nagysága, irány nélkül.</p>
      <p>A nyíl a sebességvektort jelöli. Kezdetben +${f(M.VY0)} m/s, a legmagasabb ponton nullára csökken, majd lefelé mutatva nő −${f(M.VY0)} m/s-ig, amikor a labda földet ér. A dobáskor és a földet éréskor a gyorsaság azonos, a sebességvektorok azonban ellentétes irányúak.</p>
      <p>Ugyanez a különbség a teljes repülésre vett átlagoknál is érvényes:</p>
      <table class="data">
        <tr><td>átlagsebesség</td><td>Δ<i>y</i>/Δ<i>t</i> = 0 / ${f(M.T)} = 0 m/s</td></tr>
        <tr><td>átlagos gyorsaság</td><td>megtett út/Δ<i>t</i> = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)} m/s</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: 'Sebességvektor',
  },
  {
    kicker: '1.3', title: 'Gyorsulás', sub: 'a sebesség változásának üteme',
    body: `
      <p class="lede"><b>A gyorsulás</b> <i>a</i> = Δ<i>v</i>/Δ<i>t</i>. Ennél a labdánál végig −${f(M.G)} m/s²: felfelé menet, a legmagasabb ponton és lefelé menet is. A piros nyíl nem változik.</p>
      <p>A halvány labdák stroboszkópos felvételek, ${f(tau, 1)} másodpercenként készültek. Felfelé menet az egymást követő képek távolsága minden alkalommal <i>g</i>τ² = ${f(M.G * tau * tau)} m-rel csökken. Lefelé menet a képek pontosan ugyanazokon a magasságokon jelennek meg.</p>
      <p><b>Gyorsul vagy lassul?</b> Hasonlítsd össze az előjeleket. Ha <i>v</i> és <i>a</i> ellentétes előjelű, a labda lassul (felfelé menet). Ha az előjelük azonos, gyorsul (lefelé menet). Mindkét esetben gyorsulásról van szó; a lassulás nem külön fizikai mennyiség.</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: 'Stroboszkópfelvételek, ' + tau.toFixed(1).replace('.', ',') + ' s',
  },
  {
    kicker: '1.4', title: 'A mozgás grafikonjai', sub: 'meredekségek és területek',
    body: `
      <p class="lede">Mindhárom grafikon ugyanazt a repülést ábrázolja. A helyzetgrafikon méretarányos: a magasságok a labda tényleges magasságát mutatják.</p>
      <ul class="rules">
        <li>az <i>x</i>–<i>t</i> grafikon meredeksége = sebesség</li>
        <li>az <i>v</i>–<i>t</i> grafikon meredeksége = gyorsulás</li>
        <li>az <i>v</i>–<i>t</i> grafikon alatti előjeles terület = elmozdulás</li>
        <li>az <i>a</i>–<i>t</i> grafikon alatti terület = a sebesség változása</li>
      </ul>
      <p>Állandó gyorsulás esetén az <i>a</i>–<i>t</i> grafikon vízszintes egyenes, a <i>v</i>–<i>t</i> grafikon egyenes, az <i>x</i>–<i>t</i> grafikon pedig parabola. Mindegyik grafikon az előzőhöz képest eggyel alacsonyabb fokszámú függvényt ábrázol.</p>
      <p class="hintline">Kattints egy grafikonra a meredekség és a terület megjelenítéséhez.</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: 'Helyzet, sebesség és gyorsulás az idő függvényében',
  },
  {
    kicker: '1.5', title: 'Kinematikai egyenletek', sub: 'csak állandó gyorsulás esetén',
    body: `
      <p class="lede">A mozgást öt mennyiség írja le: Δ<i>y</i>, <i>v</i><sub>0</sub>, <i>v</i>, <i>a</i>, <i>t</i>. Mindegyik egyenletből hiányzik egy mennyiség; azt válaszd, amelyik nem tartalmazza azt az ismeretlent, amelyre nincs szükséged.</p>
      <table class="data eqs">
        <tr><th>egyenlet</th><th>kimarad</th></tr>
        <tr><td><i>v</i> = <i>v</i><sub>0</sub> + <i>at</i></td><td>Δ<i>y</i></td></tr>
        <tr><td>Δ<i>y</i> = <i>v</i><sub>0</sub><i>t</i> + ½<i>at</i>²</td><td><i>v</i></td></tr>
        <tr><td><i>v</i>² = <i>v</i><sub>0</sub>² + 2<i>a</i>Δ<i>y</i></td><td><i>t</i></td></tr>
        <tr><td>Δ<i>y</i> = ½(<i>v</i><sub>0</sub> + <i>v</i>)<i>t</i></td><td><i>a</i></td></tr>
        <tr><td>Δ<i>y</i> = <i>vt</i> − ½<i>at</i>²</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>Milyen magasra jut? A legmagasabb ponton <i>v</i> = 0, és <i>t</i>-re nincs szükség: 0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>, ezért Δ<i>y</i> = ${f(M.H)} m.</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: 'Egy repülés, öt mennyiség',
  },
  {
    kicker: '1.6', title: 'Hajítás', sub: 'két egyidejű mozgás',
    body: `
      <p class="lede">Egy második labdát ugyanakkor dobnak el, azonos nagyságú, felfelé irányuló ${f(M.VY0)} m/s kezdősebességgel, emellett ${f(M.VX)} m/s sebességgel vízszintesen is.</p>
      <p>Végig az első labdával azonos magasságban marad, és ugyanakkor ér földet. A függőleges mozgás szabadesés, amelyet a vízszintes sebesség nem befolyásol. A talajra vetülő árnyéka egyenlő ${f(M.VX * tau)} m-es lépésekben halad: a vízszintes mozgás egyenletes.</p>
      <table class="data cols">
        <tr><th>vízszintes · egyenletes</th><th>függőleges · szabadesés</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s, <i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>Δ<i>x</i> = <i>v</i><sub>x</sub><i>t</i> = ${f(M.RANGE, 1)} m</td><td><i>a</i> = −${f(M.G)} m/s², Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>A legmagasabb ponton csak a függőleges sebességkomponens, <i>v</i><sub>y</sub> nulla. A labda továbbra is vízszintesen mozog, mégpedig ${f(M.VX)} m/s sebességgel.</p>`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: 'Mindvégig azonos magasságban',
  },
  {
    kicker: '1.7', title: 'Vonatkoztatási rendszerek', sub: 'a sebesség attól függ, ki figyeli a mozgást',
    body: `
      <p class="lede">Minden sebességet valamihez képest mérünk. Az eső az úthoz képest ${f(M.RAIN.vr, 1)} m/s sebességgel függőlegesen esik; egy ${f(M.RAIN.vc, 1)} m/s sebességű autóból nézve ferdén halad, ${f(M.vlen(M.V_RC))} m/s.</p>
      <p>Jelölje <i>v</i><sub>AB</sub> az A sebességét B-hez képest (R: eső, C: autó, G: talaj). A sebességvektorok összeadásakor a szomszédos indexbetűk megegyeznek:</p>
      <div class="eq"><i>v</i><sub>AC</sub> = <i>v</i><sub>AB</sub> + <i>v</i><sub>BC</sub></div>
      <p>Így <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>: a vektorokat egymás után, az egyik nyilának végétől a másik nyílhegyéig illesztjük. Az indexek felcserélésével a vektor iránya megfordul: az autóból nézve az út hátrafelé mozog, <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>. A két komponens merőleges egymásra, ezért |<i>v</i><sub>RC</sub>| = √(${f(M.RAIN.vc, 1)}² + ${f(M.RAIN.vr, 1)}²) = ${f(M.vlen(M.V_RC))} m/s, ahol tan θ = ${f(M.RAIN.vc, 1)}/${f(M.RAIN.vr, 1)}. Az eső pályája ${f(M.RAIN_ANGLE, 1)}°-kal tér el a függőlegestől. Minél gyorsabb az autó, annál nagyobb a dőlés:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: 'az autó sebessége (m/s)', ylabel: 'dőlés a függőlegestől (°)', label: 'Az eső látszólagos dőlése az autó sebességének függvényében',
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">Méretarány: 1:1. A nyilak ${(RAIN_V * 100).toFixed(0)} cm-t jelölnek minden m/s-hoz. A mozgás negyed sebességgel látható. Kattints a háromszögre a szög megjelenítéséhez.</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: 'Ugyanaz az eső, két vonatkoztatási rendszerből',
  },
  {
    kicker: '1.8', title: 'Átkelés a folyón', sub: 'két sebességvektor összeadása',
    body: `
      <p class="lede">A csónak parthoz viszonyított sebessége a vízhez viszonyított sebességének és a víz parthoz viszonyított sebességének összege:</p>
      <div class="eq"><i>v</i><sub>BS</sub> = <i>v</i><sub>BW</sub> + <i>v</i><sub>WS</sub></div>
      <p>Mindkét csónak ${f(M.RIVER.vb, 1)} m/s sebességgel halad a vízhez képest; a víz ${f(M.RIVER.vw, 1)} m/s sebességgel folyik. A folyó szélessége ${M.RIVER.w} m.</p>
      <table class="data">
        <tr><th>m/s, s, m</th><th>egyenesen a túlpart felé célozva</th><th>${deg(M.AIM_UP)}°-kal a sodrással szemben célozva</th></tr>
        <tr><td>gyorsaság</td><td>√(${f(M.RIVER.vb, 1)}² + ${f(M.RIVER.vw, 1)}²) = ${f(M.vlen(M.vBS(0)))}</td><td>√(${f(M.RIVER.vb, 1)}² − ${f(M.RIVER.vw, 1)}²) = ${f(M.vlen(M.vBS(M.AIM_UP)))}</td></tr>
        <tr><td>idő</td><td>${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)} s</td><td>${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)} s</td></tr>
        <tr><td>sodródás</td><td>${f(M.RIVER.vw, 1)} × ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)} m</td><td>0 m</td></tr>
      </table>
      <p>A csónakot csak a folyóra merőleges sebességkomponens viszi át, ezért az egyenes átkelés a leggyorsabb; a sodrás csak lefelé viszi. Ha a túlpart szemközti pontján akar partot érni, a sodrással szemben kell céloznia úgy, hogy sin θ = ${f(M.RIVER.vw, 1)}/${f(M.RIVER.vb, 1)}.</p>
      <div class="charts">${kchart(KR.map, { xlabel: 'folyásirányban (m)', ylabel: 'folyóra merőlegesen (m)', label: 'A két csónak pályája felülnézetből',
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, 'egyenesen át'] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'a sodrással szemben'] }] })}</div>
      <p class="hintline">Méretarány: 1 m = ${(RIV.s * 100).toFixed(0)} cm. A nyilak ${(RIV.v * 100).toFixed(0)} cm-t jelölnek minden m/s-hoz. A mozgás sebessége ${M.RIVER.rate}-szeres sebességgel látható.</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: 'Egy irányba céloz, másfelé sodródik',
  },
  {
    kicker: '1.9 · AP Physics C', title: 'Kinematika kalkulussal', sub: 'változó gyorsulás esetén',
    body: `
      <p class="lede">Az 1.5. rész egyenletei állandó <i>a</i>-t feltételeznek. Ennek az autónak <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s² gyorsulása fokozatosan nullára csökken <i>t</i><sub>1</sub> = ${f(M.T1)} s-nál, ezért inkább integráljunk. Az autó a rajtvonalnál nyugalomból indul: <i>v</i><sub>0</sub> = 0, <i>x</i><sub>0</sub> = 0.</p>
      <div class="eq"><i>v</i> = <i>v</i><sub>0</sub> + ∫<i>a</i> d<i>t</i> = ${f(M.PULL.a0, 1)}<i>t</i> − ${f(M.PULL.k / 2)}<i>t</i>² &nbsp;→ ${f(M.V1, 1)} m/s</div>
      <div class="eq"><i>x</i> = <i>x</i><sub>0</sub> + ∫<i>v</i> d<i>t</i> = ${f(M.PULL.a0 / 2, 1)}<i>t</i>² − ${f(M.PULL.k / 6)}<i>t</i>³ &nbsp;→ ${f(M.X1, 1)} m</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: 't (s)', ylabel: 'a (m/s²) · terület = Δv', label: 'Gyorsulás az idő függvényében, satírozott területtel', live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: 't (s)', ylabel: 'v (m/s) · terület = Δx, meredekség = a', label: 'Sebesség az idő függvényében, satírozott területtel', live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: 't (s)', ylabel: 'x (m) · meredekség = v', label: 'Helyzet az idő függvényében és az érintője', live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">Satírozott terület = integrál; piros vonal = derivált. Az ábrán 1 m ${(PULLS.s * 100).toFixed(0)} cm-nek felel meg.</p>`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: 'a = ' + M.PULL.a0.toFixed(1).replace('.', ',') + ' − ' + M.PULL.k.toFixed(1).replace('.', ',') + 't',
  },
  {
    kicker: '1.10 · AP Physics C', title: 'Mozgás az x(t) alapján', sub: 'deriválással visszafelé, integrálással előrefelé',
    body: `
      <p class="lede">Ha adott <i>x</i>(<i>t</i>), deriválással kapjuk a sebességet. Az <i>x</i> = <i>t</i>³ − 3<i>t</i>:</p>
      <div class="eq"><i>v</i> = 3<i>t</i>² − 3 &nbsp;&nbsp; <i>a</i> = 6<i>t</i></div>
      <p>Kezdetben balra halad ${f(-M.cv(0))} m/s sebességgel, majd <i>t</i> = ${f(M.T_TURN)} s-nál, <i>x</i> = ${f(M.cx(M.T_TURN))} m helyen irányt vált. 2 s alatt az elmozdulása ${f(M.cx(2))} m, a megtett útja ${f(M.cdist(2))} m.</p>
      <p><b>A mozgás visszanyeréséhez</b> kezdeti feltételekre van szükség: az <i>a</i> = 6<i>t</i>, <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub> és <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>; a <i>v</i>(0) = −3 és <i>x</i>(0) = 0 feltételből <i>C</i><sub>1</sub> = −3, <i>C</i><sub>2</sub> = 0.</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: 't (s)', ylabel: 'x (m) · meredekség = v', label: 'Helyzet az idő függvényében', live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: 't (s)', ylabel: 'v (m/s) · terület = Δx', label: 'Sebesség az idő függvényében, előjelesen satírozott területtel', live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: 't (s)', ylabel: 'a (m/s²) · terület = Δv', label: 'Gyorsulás az idő függvényében, satírozott területtel', live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">0,2 másodpercenkénti képek; a visszafelé tartó szakasz van előtérben ábrázolva.</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: 'x = t³ − 3t',
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `A labda szabadesésben mozog. A dobás után nem hat rá felfelé irányuló erő; azért emelkedik tovább, mert még felfelé mozog. A gravitáció másodpercenként ${M.G.toFixed(2).replace('.', ',')} m/s-mal változtatja meg a sebességét.`,
    facts: t => [['idő', `${t.toFixed(2).replace('.', ',')} s`], ['helyzet, y', `${M.y(t).toFixed(2).replace('.', ',')} m`], ['sebesség, v', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2).replace('.', ',')} m/s`], ['gyorsulás, a', `−${M.G.toFixed(2).replace('.', ',')} m/s²`]] },
  staff: { text: `A függőleges vonal a helyzettengely, amelynek nullpontja a dobás helye. A rövid jel a labda magasságát, a fekete nyíl pedig az origótól mért elmozdulását mutatja. Földet éréskor az elmozdulás nulla, noha a labda összesen ${(2 * M.H).toFixed(2).replace('.', ',')} m utat tett meg.`,
    facts: t => [['helyzet, y', `${M.y(t).toFixed(2).replace('.', ',')} m`], ['elmozdulás', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2).replace('.', ',')} m`], ['eddig megtett út', `${M.distance(t).toFixed(2).replace('.', ',')} m`]] },
  vArrow: { text: `A nyíl hossza a gyorsaságot, iránya pedig a sebesség előjelét mutatja. A méretarány rögzített: kétszeres gyorsasághoz kétszer olyan hosszú nyíl tartozik.`,
    facts: t => [['sebesség', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2).replace('.', ',')} m/s`], ['gyorsaság', `${Math.abs(M.vy(t)).toFixed(2).replace('.', ',')} m/s`], ['irány', M.vy(t) > 1e-9 ? 'felfelé' : M.vy(t) < -1e-9 ? 'lefelé' : 'pillanatnyilag nincs']] },
  aArrow: { text: `A gyorsulás minden pillanatban azonos, ezért a nyíl nem változik. Az, hogy a labda gyorsul vagy lassul, attól függ, hogy a sebesség és a gyorsulás azonos vagy ellentétes irányú.`,
    facts: t => [['gyorsulás', `−${M.G.toFixed(2).replace('.', ',')} m/s²`], ['sebesség', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2).replace('.', ',')} m/s`], ['a labda éppen', M.vy(t) > 1e-9 ? 'lassul' : M.vy(t) < -1e-9 ? 'gyorsul' : 'a legmagasabb ponton van']] },
  boardX: { text: `A piros vonal az érintő az adott pillanatban. Meredeksége (a függőleges változás osztva a vízszintes változással) a sebesség: a dobáskor meredek, a legmagasabb ponton vízszintes, földet éréskor pedig az ellenkező irányba meredek.`,
    facts: t => [['meredekség = v', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2).replace('.', ',')} m/s`]] },
  boardV: { text: `A grafikon egyenes, ezért a meredeksége, vagyis a gyorsulás állandó. Az egyenes és a nulla közötti satírozott terület az addigi elmozdulást mutatja. A nulla alatti terület negatív, így földet éréskor a két rész kioltja egymást.`,
    facts: t => [['meredekség = a', `−${M.G.toFixed(2).replace('.', ',')} m/s²`], ['terület = Δy', `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2).replace('.', ',')} m`]] },
  boardA: { text: `Vízszintes egyenes: a gyorsulás állandó. A satírozott terület az addigi sebességváltozás, a·t.`,
    facts: t => [['terület = Δv', `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2).replace('.', ',')} m/s`], ['v = v₀ + Δv', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2).replace('.', ',')} m/s`]] },
  proj: { text: `Két egymástól független mozgás zajlik egyszerre: vízszintesen egyenletes mozgás, függőlegesen szabadesés. Mindkettő külön egydimenziós feladat, saját egyenletekkel; csak az idő közös.`,
    facts: t => [['x', `${M.x(t).toFixed(2).replace('.', ',')} m`], ['y', `${M.y(t).toFixed(2).replace('.', ',')} m`], ['idő', `${t.toFixed(2).replace('.', ',')} s`]] },
  projV: { text: `A sebességvektor egy állandó vízszintes és egy, az első labdáéhoz hasonlóan változó függőleges komponensre bontható. A két komponenst egymás után illesztve visszakapjuk az eredeti vektort.`,
    facts: t => [['vₓ', `${M.VX.toFixed(2).replace('.', ',')} m/s`], ['vᵧ', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2).replace('.', ',')} m/s`], ['gyorsaság √(vₓ² + vᵧ²)', `${Math.hypot(M.VX, M.vy(t)).toFixed(2).replace('.', ',')} m/s`]] },
  shadow: { text: `A felülről érkező fény a talajra vetíti a mozgást. Így a vízszintes mozgás marad látható: egyenlő idők alatt egyenlő távolságokat tesz meg a test, mert vízszintes irányban nem hat rá erő.`,
    facts: t => [['eddigi elmozdulás, Δx', `${M.x(t).toFixed(2).replace('.', ',')} m`], ['lépés minden ' + M.STROBE.toFixed(1).replace('.', ',') + ' s', `${(M.VX * M.STROBE).toFixed(2).replace('.', ',')} m`]] },
  rainRoad: { text: `Az úthoz képest minden esőcsepp függőlegesen esik, ${M.RAIN.vr.toFixed(1).replace('.', ',')} m/s sebességgel, az autó pedig ${M.RAIN.vc.toFixed(1).replace('.', ',')} m/s sebességgel halad alatta. Ebben a vonatkoztatási rendszerben az eső útja nem ferde.`,
    facts: () => [['autó, v_CG', `${M.RAIN.vc.toFixed(2).replace('.', ',')} m/s előre`], ['eső, v_RG', `${M.RAIN.vr.toFixed(2).replace('.', ',')} m/s lefelé`], ['az esőcsepp pályája', 'függőleges']] },
  rainCar: { text: `Az autó vonatkoztatási rendszerében az autó nyugalomban van. Az út ${M.RAIN.vc.toFixed(1).replace('.', ',')} m/s sebességgel hátrafelé mozog. Minden esőcsepp lefelé esik, miközben az úttal együtt hátrafelé is halad, ezért a nyoma ferde.`,
    facts: () => [['eső, v_RC', `${M.vlen(M.V_RC).toFixed(2).replace('.', ',')} m/s`], ['dőlés a függőlegestől', `${M.RAIN_ANGLE.toFixed(1).replace('.', ',')}°`], ['út, v_GC', `${M.RAIN.vc.toFixed(2).replace('.', ',')} m/s hátrafelé`], ['autó', '0 m/s']] },
  rainSum: { text: `Illeszd egymáshoz a vektorokat: először vedd az eső talajhoz viszonyított sebességét, majd add hozzá a talaj autóhoz viszonyított sebességét. Az első nyílvégtől az utolsó nyílhegyig mutató vektor az eső autóból látható sebessége.`,
    facts: () => [['előre mutató komponens', `${M.V_RC[0].toFixed(2).replace('.', ',').replace('-', '−')} m/s`], ['felfelé mutató komponens', `${M.V_RC[1].toFixed(2).replace('.', ',').replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2).replace('.', ',')} m/s`], ['tan θ = 10,0 / 7,0', `θ = ${M.RAIN_ANGLE.toFixed(1).replace('.', ',')}°`]] },
  river: { text: `A víz ${M.RIVER.vw.toFixed(1).replace('.', ',')} m/s sebességgel mozog a parthoz képest. Minden úszó tárgyat, például a leveleket vagy a csónakot, magával sodor; ehhez adódik hozzá a tárgy vízhez viszonyított saját mozgása.`,
    facts: (t, s) => [['sodrás, v_WS', `${M.RIVER.vw.toFixed(2).replace('.', ',')} m/s folyásirányban`], ['szélesség', `${M.RIVER.w} m`], ['idő', `${s.river.t.toFixed(1).replace('.', ',')} s`]] },
  boatA: { text: `Egyenesen a túlpart felé célozva a csónak w/v_b = ${M.crossTime(0).toFixed(1).replace('.', ',')} s alatt ér partot, ami a lehető legrövidebb idő. A sodrás azonban ${M.drift(0).toFixed(1).replace('.', ',')} m-rel folyásirányban sodorja. A csónak egy irányba céloz, de másfelé mozog.`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `A csónakot ${deg(M.AIM_UP)}°-kal a sodrással szemben fordítva a felfelé mutató komponens (${M.RIVER.vb.toFixed(1).replace('.', ',')} sin θ = ${M.RIVER.vw.toFixed(1).replace('.', ',')} m/s) kiegyenlíti az áramlást. Így a szemközti ponton ér partot, de csak ${M.vBS(M.AIM_UP)[1].toFixed(1).replace('.', ',')} m/s sebességkomponense viszi át a folyón, ezért az átkelés ${M.crossTime(M.AIM_UP).toFixed(1).replace('.', ',')} s-ig tart.`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `A gyorsulás nem állandó, ezért az 1.5. rész kinematikai egyenletei nem alkalmazhatók. A sebesség az a–t grafikon alatti addigi terület, a helyzet pedig a v–t grafikon alatti terület. A stroboszkópképek közötti távolság tovább nő, de egyre kisebb mértékben; amikor a = 0, a távolságok egyenlővé válnak.`,
    facts: (t, s) => { const u = s.pull.t; return [['idő', `${u.toFixed(2).replace('.', ',')} s`], ['x = ∫v dt', `${M.px(u).toFixed(2).replace('.', ',')} m`], ['v = ∫a dt', `${M.pv(u).toFixed(2).replace('.', ',')} m/s`], ['a', `${M.pa(u).toFixed(2).replace('.', ',')} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1).replace('.', ',')} − ${M.PULL.k.toFixed(1).replace('.', ',')}t: ez a v–t grafikon meredeksége, amely fokozatosan nullára csökken t₁ = ${M.T1.toFixed(2).replace('.', ',')} s-nál. Változási sebessége, da/dt = −${M.PULL.k.toFixed(1).replace('.', ',')} m/s³; ezt rántásnak (angolul jerknek) nevezik.`,
    facts: (t, s) => { const u = s.pull.t; return [['a = dv/dt', `${M.pa(u).toFixed(2).replace('.', ',')} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2).replace('.', ',')} m/s³` : '0'], ['eddigi terület = v', `${M.pv(u).toFixed(2).replace('.', ',')} m/s`]]; } },
  bead: { text: `x = t³ − 3t. Egyszer deriválva megkapjuk a sebességet, kétszer deriválva a gyorsulást. Az irányváltáskor v = 0, de a = ${M.ca(M.T_TURN).toFixed(1).replace('.', ',')} m/s²: a nulla sebesség nem jelent nulla gyorsulást.`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['idő', `${u.toFixed(2).replace('.', ',')} s`], ['x', `${f(M.cx(u))} m`], ['v = 3t² − 3', `${f(v)} m/s`], ['a = 6t', `${f(a)} m/s²`], ['mozgás', Math.abs(v) < 0.02 ? 'irányt vált' : v * a > 0 ? 'gyorsul' : a === 0 ? 'a = 0, egy pillanatra' : 'lassul']]; } },
  cubeLine: { text: `A fekete nyíl a kezdőponttól mért elmozdulást mutatja. A részecske 2 m-t halad balra, majd 4 m-t jobbra: 2 s-nál az elmozdulása +2 m, a megtett útja viszont 6 m.`,
    facts: (t, s) => { const u = s.cube.t; return [['helyzet, x', `${f(M.cx(u))} m`], ['elmozdulás', `${f(M.cx(u))} m`], ['eddig megtett út', `${M.cdist(u).toFixed(2).replace('.', ',')} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  const comma = x => x.toFixed(1).replace('.', ',');
  return [['idő', `${comma(tt)} s`], ['átkelés', `${comma(dy)} / ${M.RIVER.w} m`], ['folyásirányú sodródás', `${Math.abs(dx) < 0.05 ? '0,0' : comma(dx)} m`], ['gyorsaság |v_BS|', `${M.vlen(M.vBS(phi)).toFixed(2).replace('.', ',')} m/s`], ['partot ér', `${comma(M.crossTime(phi))} s, ${Math.abs(M.drift(phi)) < 0.05 ? '0,0' : comma(M.drift(phi))} m-rel lejjebb`]];
}


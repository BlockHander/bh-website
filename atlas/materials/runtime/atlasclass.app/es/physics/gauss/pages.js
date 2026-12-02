// Chapter 10, page by page (after the AP Physics C E&M organizer, Unit 2). Text and an E(r) chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, Y0 } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const nC = q => f(q * 1e9, 2);
const arrowNote = s => `Flechas: ${f(s, 1)} cuadro${s === 1 ? '' : 's'} por kN/C. Un cuadro de la cuadrícula mide 10 cm.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const cs = [cursor, ...cursors].filter(Boolean).map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  flux: { x0: 0, x1: 180, y0: -80, y1: 80 },
  point: { x0: 0, x1: 26, y0: 0, y1: 2 },
  line: { x0: 0, x1: 22, y0: 0, y1: 0.8 },
  sheet: { x0: -15, x1: 15, y0: -0.5, y1: 0.5 },
  sphere: { x0: 0, x1: 26, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 17, y0: 0, y1: 0.8 },
  cage: { x0: -40, x1: 40, y0: 0, y1: 3.2 },
};
const kE = fn => r => fn(r / 100) / 1000;     // r in cm → E in kN/C
const sphereChart = (fn, cursor, extra = []) => chart({ ...R.sphere, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor, label: "Intensidad del campo contra la distancia al centro",
  vlines: [[10, 'R']], series: [...extra, { pts: curve(kE(fn), 0.001, 26, 120) }] });

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Flujo eléctrico", sub: "cuánto campo lo atraviesa",
    body: `
      <p class="lede">El <b>flujo</b> Φ de un campo a través de una superficie mide cuánto del campo la atraviesa. Cuenta las líneas de campo que perforan la superficie.</p>
      <div class="eq">${tex(String.raw`\Phi = \vec{E}\cdot\vec{A} = EA\cos\theta`)}</div>
      <p>El vector de área <b>A</b> es perpendicular a la superficie y su longitud es el área; θ es el ángulo entre <b>E</b> y <b>A</b>. Más campo, más área o más de frente: más flujo. Unidades: N·m²/C.</p>
      <p>Este cuadrado de ${f(M.FLUX.side * 100, 0)} cm gira en un campo uniforme de ${f(M.FLUX.E / 1000, 1)} kN/C. De frente, Φ = ${f(M.FLUX.max, 0)} N·m²/C; de canto, 0; girado más allá de 90°, negativo. A través de cualquier superficie <i>cerrada</i>, el flujo de un campo uniforme es 0.</p>
      <div class="charts">${chart({ ...R.flux, zero: true, xlabel: "θ (°)", ylabel: "Φ (N·m²/C)", cursor: 'flux', label: "Flujo contra ángulo", series: [{ pts: curve(M.flux, 0, 180) }] })}</div>
      <p class="hintline">Haz clic en el cuadrado para descomponer <b>E</b>. ${arrowNote(SC.flux)}</p>`,
    cam: { target: [STATIONS.flux + 0.3, Y0 - 0.2, 0], az: -16, el: 26, dist: 17 }, lit: 'flux', scene: 'flux', look: {},
    fig: "Un cuadrado que gira en un campo uniforme",
  },
  {
    kicker: '10.1', title: "Ley de Gauss", sub: "flujo saliente = carga encerrada",
    body: `
      <p class="lede">A través de cualquier superficie <b>cerrada</b>, el flujo total saliente es la carga encerrada dividida entre ε<sub>0</sub>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{E}\cdot d\vec{A} = \frac{q_\text{enc}}{\varepsilon_0}`)}</div>
      <p>d<b>A</b> apunta hacia afuera. La esfera se expande y se contrae, pero Φ se mantiene en ${f(M.POINT.flux, 0)} N·m²/C: <i>E</i> disminuye como ${tex.inline(String.raw`1/r^2`)}, y el área 4π<i>r</i>² crece como <i>r</i>². En ella <b>E</b> ∥ d<b>A</b> y <i>E</i> es constante, así que</p>
      <div class="eq">${tex(String.raw`E \cdot 4\pi r^2 = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{kq}{r^2}`)}</div>
      <p>que es la ley de Coulomb. La caja no contiene carga: toda línea que entra, sale, así que su flujo es cero.</p>
      <div class="charts">${chart({ ...R.point, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'point', label: "Campo de una carga puntual contra distancia", series: [{ pts: curve(kE(M.pointE), 6.5, 26) }] })}</div>
      <p class="hintline">Haz clic en la esfera para ver d<b>A</b>, y en la caja para ver cada cara. ${arrowNote(SC.point)}</p>`,
    cam: { target: [STATIONS.gauss + 1.2, Y0, 0], az: -10, el: 14, dist: 29 }, lit: 'gauss', scene: 'gauss', look: {},
    fig: `q = ${nC(M.POINT.q)} nC, dos superficies cerradas`,
  },
  {
    kicker: '10.2', title: "Una línea de carga", sub: "un cilindro a su alrededor",
    body: `
      <p class="lede">Una línea infinita con carga λ por metro. Por simetría, <b>E</b> apunta radialmente hacia afuera de la línea, así que rodéala con un cilindro coaxial de radio <i>r</i> y longitud <i>L</i>.</p>
      <p>Divide la superficie en dos tapas y una pared curva. En las tapas <b>E</b> ⊥ d<b>A</b>: no hay flujo. En la pared lateral <b>E</b> ∥ d<b>A</b> y <i>E</i> es constante:</p>
      <div class="eq">${tex(String.raw`E \cdot 2\pi rL = \frac{\lambda L}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{2k\lambda}{r}`)}</div>
      <p><i>L</i> se cancela, y el campo disminuye como ${tex.inline(String.raw`1/r`)}, más lento que el de una carga puntual. Aquí λ = ${nC(M.LINE.lam)} nC/m, así que <i>E</i> = ${f(M.lineE(0.1), 0)} N/C a 10 cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'line', label: "Campo de una línea de carga contra distancia", series: [{ pts: curve(kE(M.lineE), 4.5, 22) }] })}</div>
      <p class="hintline">Haz clic en el cilindro para quitarle las tapas. ${arrowNote(SC.line)}</p>`,
    cam: { target: [STATIONS.line, Y0, 0], az: -32, el: 18, dist: 23 }, lit: 'line', scene: 'line', look: {},
    fig: "Tapas y lado",
  },
  {
    kicker: '10.3', title: "Láminas y placas", sub: "una caja de píldora que atraviesa la superficie",
    body: `
      <p class="lede">Una caja gaussiana atraviesa cada superficie. Su lado es paralelo a <b>E</b>, así que solo las tapas tienen flujo, y la carga encerrada es σ<i>A</i>.</p>
      <table class="data">
        <tr><th></th><th>lámina no conductora</th><th>placa metálica</th></tr>
        <tr><td>flujo saliente de</td><td>ambas tapas: ${tex.inline(String.raw`2EA`)}</td><td>una tapa: ${tex.inline(String.raw`EA`)}</td></tr>
        <tr><td>entonces <i>E</i> =</td><td>${tex.inline(String.raw`\sigma/2\varepsilon_0`)} = ${f(M.SHEET.E, 0)} N/C</td><td>${tex.inline(String.raw`\sigma/\varepsilon_0`)} = ${f(M.PLATE.E, 0)} N/C</td></tr>
      </table>
      <p>Dentro del metal <i>E</i> = 0, así que la tapa interior de la placa no tiene flujo. Aquí σ = ${nC(M.SHEET.sigma)} nC/m² es la carga por área de la lámina y de <i>cada cara</i> de la placa. Ningún campo depende de la distancia: es uniforme.</p>
      <div class="charts">${chart({ ...R.sheet, zero: true, xlabel: "altura sobre el centro (cm)", ylabel: "E (kN/C, hacia arriba)", label: "Campo contra altura para la lámina y la placa",
        series: [{ cls: 'trend', pts: [[-15, -M.SHEET.E / 1000], [0, -M.SHEET.E / 1000], [0, M.SHEET.E / 1000], [15, M.SHEET.E / 1000]], tag: [-14, -M.SHEET.E / 1000 + 0.1, 'sheet'] },
          { pts: [[-15, -M.PLATE.E / 1000], [-3, -M.PLATE.E / 1000], [-3, 0], [3, 0], [3, M.PLATE.E / 1000], [15, M.PLATE.E / 1000]], tag: [5, M.PLATE.E / 1000 - 0.16, 'plate'] }] })}</div>
      <p class="hintline">Haz clic en cualquiera para abrir su caja gaussiana. ${arrowNote(SC.sheet)}</p>`,
    cam: { target: [(STATIONS.sheet + STATIONS.plate) / 2, Y0, 0], az: -10, el: 24, dist: 30 }, lit: 'sheet', scene: 'sheet', look: {},
    fig: "Una lámina y una placa metálica",
  },
  {
    kicker: '10.4', title: "Una esfera metálica", sub: "dentro y fuera",
    body: `
      <p class="lede">En un conductor, la carga se distribuye en la <b>superficie</b>. Una esfera gaussiana dentro del metal no encierra nada de ella.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = 0`)}</td><td>${tex.inline(String.raw`E = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = Q`)}</td><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = Q/\varepsilon_0`)} → ${tex.inline(String.raw`E = kQ/r^2`)}</td></tr>
      </table>
      <p>Afuera, la esfera actúa como una carga puntual en su centro. El campo salta de 0 a ${tex.inline(String.raw`kQ/R^2`)} = ${f(M.cSphere.E(M.SPH.R), 0)} N/C en la superficie. Aquí <i>Q</i> = ${nC(M.SPH.Q)} nC y <i>R</i> = ${f(M.SPH.R * 100, 0)} cm. Se recortó una cuña para que puedas ver el interior.</p>
      <div class="charts">${sphereChart(M.cSphere.E, 'csphere')}</div>
      <p class="hintline">Haz clic en la esfera para ver qué encierra la esfera gaussiana. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.csphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'csphere', scene: 'csphere', look: {},
    fig: "La carga está solo en la superficie",
  },
  {
    kicker: '10.5', title: "Esfera aislante", sub: "carga distribuida en todo su volumen",
    body: `
      <p class="lede">En un aislante la carga se queda en su lugar: aquí está distribuida uniformemente en el volumen, ${tex.inline(String.raw`\rho = Q/(\tfrac43 \pi R^3)`)} = ${f(M.SPH.rho * 1e6, 3)} μC/m³.</p>
      <p>Adentro, <i>q</i><sub>enc</sub> = ρ⁴⁄₃π<i>r</i>³: usa <i>r</i> pequeña adentro y <i>R</i> grande afuera.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi r^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = \rho r/3\varepsilon_0`)}, adentro</td></tr>
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi R^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = kQ/r^2`)}, afuera</td></tr>
      </table>
      <p><i>E</i> crece linealmente hasta un máximo en la superficie y luego disminuye como ${tex.inline(String.raw`1/r^2`)}. Afuera coincide con la esfera metálica (misma <i>Q</i>, <i>R</i>). Si es hueca, <i>E</i> = 0 en la cavidad.</p>
      <div class="charts">${sphereChart(M.iSphere.E, 'isphere')}</div>
      <p class="hintline">Haz clic en la esfera para ver la carga encerrada. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.isphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'isphere', scene: 'isphere', look: {},
    fig: "E ∝ r adentro, 1/r² afuera",
  },
  {
    kicker: '10.6', title: "Varillas cargadas", sub: "metálica y aislante",
    body: `
      <p class="lede">Dos varillas largas de radio <i>R</i> = ${f(M.ROD.R * 100, 0)} cm, cada una con λ = ${nC(M.ROD.lam)} nC por metro. Cada una recibe un cilindro coaxial; sus tapas no tienen flujo.</p>
      <table class="data">
        <tr><th></th><th>metal (σ en la superficie)</th><th>aislante (ρ en el interior)</th></tr>
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`E = 0`)}</td><td>${tex.inline(String.raw`E = \rho r/2\varepsilon_0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`E = \sigma R/\varepsilon_0r`)}</td><td>${tex.inline(String.raw`E = \rho R^2/2\varepsilon_0r`)}</td></tr>
      </table>
      <p>Dentro del aislante, <i>q</i><sub>enc</sub> = ρπ<i>r</i>²<i>L</i> y ${tex.inline(String.raw`E \cdot 2\pi rL = q_\text{enc}/\varepsilon_0`)}. Afuera, ambas son simplemente ${tex.inline(String.raw`2k\lambda/r`)}, de nuevo la línea de carga. Una varilla o esfera aislante hueca tiene <i>E</i> = 0 en su cavidad.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "r (cm)", ylabel: "E (kN/C)", cursors: ['crod', 'irod'], label: "Campos de las varillas en función de la distancia", vlines: [[5, 'R']],
        series: [{ cls: 'trend', pts: curve(kE(M.cRod.E), 0.001, 17, 120), tag: [1.2, 0.07, 'metal'] }, { pts: curve(kE(M.iRod.E), 0.001, 17, 120), tag: [1.6, 0.36, 'insulator'] }] })}</div>
      <p class="hintline">Haz clic en una varilla para ver qué encierra su cilindro. ${arrowNote(SC.rod)}</p>`,
    cam: { target: [(STATIONS.crod + STATIONS.irod) / 2, Y0 + 0.3, 0], az: -12, el: 14, dist: 19 }, lit: 'irod', scene: 'rods', look: {},
    fig: "Metal a la izquierda, aislante a la derecha",
  },
  {
    kicker: '10.7', title: "Carga no uniforme", sub: "ρ(r) = br",
    body: `      <p class="lede">Cuando ρ cambia con <i>r</i>, suma cascarones delgados, cada uno con carga ρ(<i>r</i>) · 4π<i>r</i>² d<i>r</i>.</p>
      <div class="eq">${tex(String.raw`q_\text{enc} = \int_0^r br' \cdot 4\pi r'^2\,dr' = \pi b r^4`)}</div>
      <p>Adentro, ${tex.inline(String.raw`E \cdot 4\pi r^2 = \pi br^4/\varepsilon_0`)} → ${tex.inline(String.raw`E = br^2/4\varepsilon_0`)}. Afuera, ${tex.inline(String.raw`E = bR^4/4\varepsilon_0r^2`)}. Aquí <i>b</i> = ${f(M.SPH.b * 1e6, 2)} μC/m⁴: los mismos ${nC(M.SPH.Q)} nC.</p>
      <table class="data"><tr><th>${tex.inline(String.raw`\rho(r)`)}</th><td>${tex.inline(String.raw`C`)}</td><td>${tex.inline(String.raw`br`)}</td><td>${tex.inline(String.raw`br^2`)}</td><td>${tex.inline(String.raw`br^3`)}</td></tr><tr><th>E interior ∝</th><td>${tex.inline(String.raw`r`)}</td><td>${tex.inline(String.raw`r^2`)}</td><td>${tex.inline(String.raw`r^3`)}</td><td>${tex.inline(String.raw`r^4`)}</td></tr></table>
      <div class="charts">${sphereChart(M.nSphere.E, 'nsphere', [{ cls: 'trend', pts: curve(kE(M.iSphere.E), 0.001, 10, 40), tag: [3.5, 0.95, 'uniform'] }])}</div>
      <p class="hintline">Los puntos de carga se hacen menos densos hacia el centro. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.nsphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'nsphere', scene: 'nsphere', look: {},
    fig: "Más densa hacia la superficie",
  },
  {
    kicker: '10.8', title: "Conductores", sub: "en equilibrio: la jaula de Faraday",
    body: `      <p class="lede">Cuando las cargas de un conductor dejan de moverse:</p>
      <ol class="rules">
        <li><i>E</i> = 0 en todo el interior del metal.</li>
        <li>Cualquier carga en exceso se queda en la superficie.</li>
        <li>Justo afuera, <b>E</b> es perpendicular a la superficie, con ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}.</li>
        <li>Una cavidad hueca, sin carga en su interior, no tiene campo: una <b>jaula de Faraday</b>.</li>
      </ol>
      <p>Este cascarón sin carga está en un campo uniforme de ${f(M.CAGE.E0 / 1000, 1)} kN/C. Los electrones se amontonan a la izquierda y dejan positiva la derecha; su campo cancela a <b>E</b><sub>0</sub> en el interior y curva las líneas para que lleguen a la superficie en ángulo recto. (Con una corriente circulando, <i>E</i> en un cable no es cero.)</p>
      <div class="charts">${chart({ ...R.cage, xlabel: "x (cm)", ylabel: "E (kN/C)", label: "Campo a lo largo del eje que atraviesa la cáscara", vlines: [[-14, '−R'], [14, 'R']],
        series: [{ pts: curve(x => M.len(M.cageField([x / 100, 0, 0])) / 1000, -40, 40, 400) }] })}</div>
      <p class="hintline">Haz clic en el cascarón para ver una superficie gaussiana dentro del metal. ${arrowNote(SC.cage)}</p>`,
    cam: { target: [STATIONS.cage, Y0, 0], az: -18, el: 14, dist: 21 }, lit: 'cage', scene: 'cage', look: {},
    fig: "No hay campo dentro de la cáscara",
  },
];

// ---------- click a scene: what it breaks into ----------
const rNow = (s, sc) => M.breathe(s.clock, sc.rMin, sc.rMax, sc.T);
const sphereFacts = model => s => { const r = rNow(s, M.SPH); return [["Radio gaussiano r", `${f(r * 100, 1)} cm (R = ${f(M.SPH.R * 100, 0)} cm)`], ["q<sub>enc</sub>", `${nC(model.qenc(r))} nC`], ["flujo q<sub>enc</sub>/ε<sub>0</sub>", `${f(model.qenc(r) / M.EPS0, 1)} N·m²/C`], ["E = flujo / 4πr²", `${f(model.E(r), 0)} N/C`]]; };
const rodFacts = model => s => { const r = rNow(s, M.ROD); return [["Radio gaussiano r", `${f(r * 100, 1)} cm (R = ${f(M.ROD.R * 100, 0)} cm)`], ["cilindro de longitud L", `${f(M.ROD.L * 100, 0)} cm`], ["q<sub>enc</sub>", `${f(model.qenc(r) * 1e12, 0)} pC`], ["E = q<sub>enc</sub>/(ε<sub>0</sub> 2πrL)", `${f(model.E(r), 0)} N/C`]]; };
export const PLATES = {
  flux: { text: `<b>E</b> se descompone en una parte a lo largo de <b>A</b>, <i>E</i> cos θ, y una parte contenida en la superficie, <i>E</i> sen θ, que pasa rozando sin atravesarla. Solo la primera aporta flujo. Dicho de otro modo: la sombra del cuadrado a lo largo del campo tiene área <i>A</i> cos θ (línea punteada).`,
    facts: s => { const d = M.fluxAngle(s.clock); return [['θ', `${f(d, 1)}°`], ["E cos θ", `${f(M.FLUX.E * Math.cos(d * Math.PI / 180), 0)} N/C`], ['A', `${f(M.FLUX.A, 3)} m²`], ["Φ = EA cos θ", `${f(M.flux(d), 1)} N·m²/C`]]; } },
  gauss: { text: `Cada pequeño parche d<b>A</b> (negro) apunta hacia afuera, a lo largo de <b>E</b> (azul). Así, <b>E</b> · d<b>A</b> = <i>E</i> d<i>A</i> en cada parche y, con <i>E</i> igual en toda la esfera, ${tex.inline(String.raw`\oint E\,dA = E\cdot 4\pi r^2`)}.`,
    facts: s => { const r = rNow(s, M.POINT); return [['r', `${f(r * 100, 1)} cm`], ["E = kq/r²", `${f(M.pointE(r), 0)} N/C`], ['4πr²', `${f(4 * Math.PI * r * r, 4)} m²`], ["Φ = E · 4πr²", `${f(M.pointE(r) * 4 * Math.PI * r * r, 1)} N·m²/C`], ["q/ε<sub>0</sub>", `${f(M.POINT.flux, 1)} N·m²/C`]]; } },
  box: { text: `Las seis caras separadas, cada una con su propio flujo en N·m²/C, calculado numéricamente a partir del campo de la carga. Entra flujo (−) por la cara más cercana a la carga y sale flujo (+) por las otras cinco. La suma es cero: la caja no encierra carga.`,
    facts: () => { const b = M.boxFaces(); return [["cara cercana (entra)", `${f(b[1], 1)} N·m²/C`], ["cara lejana", `${f(b[0], 1)} N·m²/C`], ["cuatro lados", `${f(b[2] + b[3] + b[4] + b[5], 1)} N·m²/C`], ['total', `${f(Math.abs(b.reduce((a, c) => a + c)) < 0.05 ? 0 : b.reduce((a, c) => a + c), 1)} N·m²/C`]]; } },
  line: { text: `Se quitan las tapas. En una tapa el campo es paralelo a ella (flechas grises), así que <b>E</b> ⊥ d<b>A</b> y no la cruza flujo. Todo el flujo sale por la superficie lateral curva, donde <b>E</b> ∥ d<b>A</b>.`,
    facts: s => { const r = rNow(s, M.LINE); return [['r', `${f(r * 100, 1)} cm`], ["área lateral 2πrL", `${f(2 * Math.PI * r * M.LINE.L, 4)} m²`], ["E = 2kλ/r", `${f(M.lineE(r), 0)} N/C`], ["flujo a través de la cara lateral", `${f(M.lineE(r) * 2 * Math.PI * r * M.LINE.L, 2)} N·m²/C`], ["λL/ε<sub>0</sub>", `${f(M.LINE.lam * M.LINE.L / M.EPS0, 2)} N·m²/C`]]; } },
  sheet: { text: `Se levantan las tapas. Cada una aporta <i>EA</i> hacia afuera; la superficie lateral no aporta nada. ${tex.inline(String.raw`2EA = \sigma A/\varepsilon_0`)}, por lo que ${tex.inline(String.raw`E = \sigma/2\varepsilon_0`)}, sin importar la altura de la caja gaussiana.`,
    facts: () => [['σ', `${nC(M.SHEET.sigma)} nC/m²`], ["área de la tapa A", `${f(M.SHEET.Abox * 1e4, 1)} cm²`], ["q<sub>enc</sub> = σA", `${f(M.SHEET.sigma * M.SHEET.Abox * 1e12, 1)} pC`], ["E = σ/2ε<sub>0</sub>", `${f(M.SHEET.E, 0)} N/C`]] },
  plate: { text: `La tapa interior está dentro del metal, donde <i>E</i> = 0, así que solo la tapa exterior aporta flujo: ${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}. La misma σ que la lámina, el doble de campo.`,
    facts: () => [["σ en cada cara", `${nC(M.PLATE.sigma)} nC/m²`], ["E en el metal", '0'], ["E afuera = σ/ε<sub>0</sub>", `${f(M.PLATE.E, 0)} N/C`]] },
  csphere: { text: `El metal se desvanece. Adentro, la esfera gaussiana no encierra nada: no hay flujo ni campo. Cuando es más grande que el metal, encierra toda la <i>Q</i> (cascarón rojo) y <i>E</i> = <i>kQ</i>/<i>r</i>².`, facts: sphereFacts(M.cSphere) },
  isphere: { text: `La esfera roja es la carga que encierra la esfera gaussiana. Adentro crece como <i>r</i>³, mientras que el área crece como <i>r</i>², así que <i>E</i> crece como <i>r</i>. Afuera se queda en <i>Q</i>.`, facts: sphereFacts(M.iSphere) },
  nsphere: { text: `La esfera roja es la carga encerrada, ahora π<i>br</i>⁴: los cascarones externos tienen más carga, así que crece rápido como <i>r</i>⁴, y <i>E</i> = <i>q</i><sub>enc</sub>/(4π<i>r</i>²ε<sub>0</sub>) crece como <i>r</i>².`, facts: sphereFacts(M.nSphere) },
  crod: { text: `El metal se desvanece. Un cilindro gaussiano dentro del metal no encierra carga. Afuera encierra σ · 2π<i>RL</i> (rojo), y <i>E</i> · 2π<i>rL</i> = σ2π<i>RL</i>/ε<sub>0</sub>.`, facts: rodFacts(M.cRod) },
  irod: { text: `El núcleo rojo es la carga dentro del cilindro gaussiano, ρπ<i>r</i>²<i>L</i> mientras <i>r</i> &lt; <i>R</i>. Divide entre ε<sub>0</sub> y entre el área lateral 2π<i>rL</i>: <i>E</i> = ρ<i>r</i>/2ε<sub>0</sub>.`, facts: rodFacts(M.iRod) },
  cage: { text: `Una esfera gaussiana dibujada dentro del metal (punteada). <i>E</i> = 0 sobre ella, así que no encierra carga neta: no hay carga en la pared interior ni campo en la cavidad. Las flechas en la superficie son perpendiculares a ella: entran en el lado − y salen en el lado +.`,
    facts: () => [["E<sub>0</sub>", `${f(M.CAGE.E0, 0)} N/C`], ["σ en el polo +", `${f(M.cageSigma(1) * 1e9, 2)} nC/m²`], ["E en el polo = σ/ε<sub>0</sub>", `${f(M.cageSigma(1) / M.EPS0, 0)} N/C`], ["E en la cavidad", '0'], ["carga neta en la cáscara", '0']] },
};

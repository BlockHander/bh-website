// Chapter 12, page by page (after the AP Physics C E&M organizer, Unit 4). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pF = c => f(c * 1e12, 1);
const BLUE = COLOR.blue, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, under = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const area = (R, pts) => `<path d="M${CH.sx(pts[0][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}${pts.map(([x, y]) => `L${CH.sx(x, R.x0, R.x1).toFixed(1)},${CH.sy(y, R.y0, R.y1).toFixed(1)}`).join('')}L${CH.sx(pts[pts.length - 1][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}Z" style="fill:${COLOR.blueLo};stroke:none"/>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  charge: { x0: 0, x1: 100, y0: 0, y1: 800 },
  gap: { x0: 0, x1: 10, y0: 0, y1: 20 },
  sph: { x0: 0, x1: 25, y0: 0, y1: 2500 },
  cyl: { x0: 0, x1: 10, y0: 0, y1: 5000 },
  fill: { x0: 0, x1: 800, y0: 0, y1: 120 },
  slab: { x0: 0, x1: 1, y0: 0, y1: 2500 },
  energy: { x0: 0, x1: 1, y0: 0, y1: 3.5 },
  probe: { x0: -28, x1: 28, y0: 0, y1: 3500 },
};
const RS = R.sph, RC = R.cyl;
const sphCurve = samples(120, 0, 25, r => M.sphE(r / 100)), cylCurve = samples(200, 0, 10, r => M.cylE(r / 100));
const S = M.SER, PA = M.PAR, u = x => (x * 1e6).toFixed(0);

// a bar chart of the charge on each capacitor, series against parallel
const qBars = (() => {
  const bars = [['C₁', S.Q1, 0], ['C₂', S.Q2, 1], ['C₁', PA.Q1, 3], ['C₂', PA.Q2, 4]], base = 140, top = 24, max = 40e-6, bw = 46, x0 = 70;
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Carga en cada capacitor, en serie y en paralelo">
    <line class="zero" x1="${x0 - 20}" x2="${x0 + 5.6 * (bw + 16)}" y1="${base}" y2="${base}"/>
    ${bars.map(([n, q, i]) => { const h = (base - top) * q / max, x = x0 + i * (bw + 16); return `<rect class="bar" x="${x}" y="${base - h}" width="${bw}" height="${h}"/><text class="ax" x="${x + bw / 2}" y="${base - h - 6}" text-anchor="middle">${u(q)} µC</text><text class="lab" x="${x + bw / 2}" y="${base + 16}" text-anchor="middle">${n}</text>`; }).join('')}
    <text class="ax" x="${x0 + (bw + 16) - 8}" y="${base + 32}" text-anchor="middle">serie: misma Q</text>
    <text class="ax" x="${x0 + 3.5 * (bw + 16) + bw / 2}" y="${base + 32}" text-anchor="middle">paralelo: las Q se suman</text>
  </svg>`;
})();

const dielTable = `<table class="data">${[0, 2, 4, 6].map(i => `<tr><td>${M.DIELECTRICS[i][0]}</td><td>${M.DIELECTRICS[i][1]}</td><td>${M.DIELECTRICS[i + 1][0]}</td><td>${M.DIELECTRICS[i + 1][1]}</td></tr>`).join('')}</table>`;
const full = { iso: M.slab(1, false), con: M.slab(1, true) };

const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Capacitores", sub: "carga mantenida separada",
    body: `
      <p class="lede">Un <b>capacitor</b> son dos conductores mantenidos separados. Una batería mueve carga de uno al otro y deja +<i>Q</i> y −<i>Q</i> con un campo entre ellos.</p>
      <p>Si duplicas el voltaje, la carga se duplica. Su cociente, la <b>capacitancia</b>, no cambia:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\Delta V}`)}</div>
      <p>Se mide en farads (1 F = 1 C/V) y nunca es negativa. Depende solo de la <b>geometría</b> y del material en el espacio entre las placas. Estas placas son cuadradas de 20 cm de lado y están separadas 5 cm: <i>C</i> = ${pF(M.C0)} pF.</p>
      <div class="charts">${chart({ ...R.charge, xlabel: "ΔV (V)", ylabel: "Q (pC)", cursors: [['charge']], label: "Carga contra voltaje: una recta de pendiente C",
        series: [{ pts: [[0, 0], [100, M.Q0 * 1e12]], tag: [58, M.C0 * 58e12 - 190, `pendiente = C = ${pF(M.C0)} pF`] }] })}</div>
      <p class="hintline">Una línea de campo por cada par ±. Haz clic en las placas. Dibujado a escala.</p>`,
    cam: { target: [ST.plates, 1.4, 0], az: 24, el: 16, dist: 10.5 }, lit: 'plates', scene: 'plates', look: {},
    fig: "Una batería que sube y baja",
  },
  {
    kicker: '12.1', title: "Placas paralelas", sub: "Ley de Gauss, luego ΔV, luego C",
    body: `
      <p class="lede">Tres pasos, siempre: <i>E</i> con la ley de Gauss, Δ<i>V</i> integrando, ${tex.inline(String.raw`C = Q/\Delta V`)}.</p>
      ${steps([
        [`${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}`, 'pillbox'],
        [`${tex.inline(String.raw`E = \sigma/\varepsilon_0 = Q/\varepsilon_0 A`)}`, 'uniform'],
        [`${tex.inline(String.raw`\Delta V = -\int_d^0 E\,ds = Ed`)}`, "E constante"],
        [`${tex.inline(String.raw`C = Q/\Delta V = \boldsymbol{\varepsilon_0 A/d}`)}`, "Q se cancela"],
      ])}
      <p><i>Q</i> es constante mientras cambia la separación: <i>E</i> se mantiene en ${f(M.E0, 0)} V/m, Δ<i>V</i> = <i>Ed</i> aumenta, <i>C</i> disminuye como ${tex.inline(String.raw`1/d`)}.</p>
      <div class="charts">${chart({ ...R.gap, xlabel: "separación d (cm)", ylabel: "C (pF)", cursors: [['gap']], label: "Capacitancia contra separación",
        series: [{ pts: samples(80, 1.8, 10, d => M.cPlate(M.PLATE.A, d / 100) * 1e12) }] })}</div>
      <p class="hintline">Haz clic en la caja gaussiana para sacarla.</p>`,
    cam: { target: [ST.pillbox, 1.45, 0], az: 24, el: 15, dist: 11 }, lit: 'pillbox', scene: 'gap', look: {},
    fig: "La misma carga, con la separación cambiando",
  },
  {
    kicker: '12.2', title: "Dos esferas", sub: "una esfera dentro de un cascarón",
    body: `
      <p class="lede">Una esfera (<i>a</i> = ${M.SPH.a * 100} cm, +<i>Q</i>) dentro de un cascarón (<i>b</i> = ${M.SPH.b * 100} cm, −<i>Q</i>), cortados por la mitad.</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 4\pi r^2 = Q/\varepsilon_0`)}`, `Gauss, ${tex.inline(String.raw`a < r < b`)}`],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/4\pi\varepsilon_0 r^2`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= Q(b - a)/4\pi\varepsilon_0 ab`)}`, ''],
        [`${tex.inline(String.raw`C = \boldsymbol{4\pi\varepsilon_0 ab/(b - a)}`)}`, `${pF(M.SPH.C)} pF`],
      ])}
      <p>Cuando <i>b</i> → ∞, <i>C</i> → 4πε<sub>0</sub><i>a</i>, una esfera aislada. Sombreado: Δ<i>V</i> = ${M.V0} V.</p>
      <div class="charts">${chart({ ...RS, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['sph']], label: "Campo contra radio, cero fuera de la separación", under: area(RS, sphCurve.filter(([r]) => r >= 10 && r <= 20)), series: [{ pts: sphCurve }] })}</div>
      <p class="hintline">Haz clic para abrir el cascarón. Flechas: 2 cm por kV/m.</p>`,
    cam: { target: [ST.sphere, 2.2, 0], az: 14, el: 12, dist: 17 }, lit: 'sphere', scene: 'sphere', look: {},
    fig: "E ∝ 1/r² entre los cascarones",
  },
  {
    kicker: '12.3', title: "Dos cilindros", sub: "una varilla dentro de un tubo",
    body: `
      <p class="lede">Una varilla (<i>a</i> = ${M.CYL.a * 100} cm) dentro de un tubo (<i>b</i> = ${M.CYL.b * 100} cm), de <i>L</i> = ${M.CYL.L * 100} cm de largo: un cable coaxial corto.</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 2\pi rL = Q/\varepsilon_0`)}`, "Gauss, solo la superficie lateral"],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/2\pi\varepsilon_0 rL`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= (Q/2\pi\varepsilon_0 L)\ln(b/a)`)}`, tex.inline(String.raw`\int dr/r = \ln r`)],
        [`${tex.inline(String.raw`C = \boldsymbol{2\pi\varepsilon_0 L/\ln(b/a)}`)}`, `${pF(M.CYL.C)} pF`],
      ])}
      <p><i>E</i> ∝ ${tex.inline(String.raw`1/r`)}, más suave que ${tex.inline(String.raw`1/r^{2}`)}, de ahí el logaritmo. <i>C</i> ∝ longitud: ${f(M.CYL.C / M.CYL.L * 1e12, 0)} pF por metro.</p>
      <div class="charts">${chart({ ...RC, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['cyl']], label: "Campo contra radio para el par coaxial", under: area(RC, cylCurve.filter(([r]) => r >= 2 && r <= 8)), series: [{ pts: cylCurve }] })}</div>
      <p class="hintline">Haz clic para deslizar el tubo hacia afuera. Flechas: 1 cm por kV/m.</p>`,
    cam: { target: [ST.coax, 1.5, 0], az: 16, el: 14, dist: 14 }, lit: 'coax', scene: 'coax', look: {},
    fig: "E ∝ 1/r dentro de un tubo",
  },
  {
    kicker: '12.4', title: "Energía almacenada", sub: "el trabajo de cargar",
    body: `
      <p class="lede">Cada poco de carga <i>dq</i> se lleva de − a + contra el campo que ya existe, a través de ${tex.inline(String.raw`\Delta V = q/C`)}. Los primeros trozos salen gratis; los últimos cuestan los ${M.V0} V completos.</p>
      <div class="eq">${tex(String.raw`U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}`)}</div>
      <p>= ½<i>Q</i>Δ<i>V</i> = ½<i>C</i>Δ<i>V</i><sup>2</sup>: el triángulo bajo la recta, ${f(M.U0 * 1e9, 1)} nJ en este caso. La energía vive en el campo, con una <b>densidad de energía</b> (J/m³)</p>
      <div class="eq">${tex(String.raw`u = \tfrac12\varepsilon_0 E^2`)}</div>
      <div class="charts">${chart({ ...R.fill, xlabel: "carga movida q (pC)", ylabel: "ΔV (V)", cursors: [['fill']], label: "Voltaje contra carga movida; el área bajo la curva es la energía almacenada",
        under: `<path data-area="fill" style="fill:${COLOR.blueLo}"/>`, series: [{ pts: [[0, 0], [800, 800e-12 / M.C0]] }] })}</div>
      <p class="live" id="filllive"></p>
      <p class="hintline">El azul en el espacio entre placas se oscurece con u. Haz clic en las placas.</p>`,
    cam: { target: [ST.energy + 0.4, 1.45, 0], az: 24, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "Carga, poco a poco",
  },
  {
    kicker: '12.5', title: "Serie y paralelo", sub: "misma Q, o mismo ΔV",
    body: `
      <p class="lede">${M.CIRC.C1 * 1e6} µF y ${M.CIRC.C2 * 1e6} µF con ${M.CIRC.V} V. El área de las placas se dibuja ∝ <i>C</i>; una marca es 2 µC.</p>
      <table class="data cols">
        <tr><th>serie</th><th>paralelo</th></tr>
        <tr><td>la misma <i>Q</i> en cada uno</td><td>el mismo Δ<i>V</i> en cada uno</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V = \Delta V_1 + \Delta V_2`)}</td><td>${tex.inline(String.raw`Q = Q_1 + Q_2`)}</td></tr>
        <tr><td>${tex.inline(String.raw`1/C_\text{eq} = 1/C_1 + 1/C_2`)}</td><td>${tex.inline(String.raw`C_\text{eq} = C_1 + C_2`)}</td></tr>
        <tr><td>${f(S.C * 1e6)} µF: ${f(S.V1, 0)} V + ${f(S.V2, 0)} V</td><td>${f(PA.C * 1e6, 0)} µF: ${u(PA.Q1)} + ${u(PA.Q2)} µC</td></tr>
      </table>
      <p>En serie, el cable entre ellos es una isla neutra: +<i>Q</i> en un extremo significa −<i>Q</i> en el otro. El capacitor más pequeño toma más del voltaje; en paralelo, el más grande toma más carga.</p>
      <div class="charts">${qBars}</div>
      <p class="hintline">Haz clic en un circuito para ver sus cargas y voltajes.</p>`,
    cam: { target: [ST.circuits, 1.6, 0], az: 16, el: 9, dist: 19 }, lit: 'series', scene: 'circuits', look: {},
    fig: "2 µF y 4 µF con 9 V",
  },
  {
    kicker: '12.6', title: "Dieléctricos", sub: "un aislante en el espacio entre placas",
    body: `
      <p class="lede">Un aislante en el espacio entre placas se <b>polariza</b>: cada dipolo molecular siente τ = <i>p</i>×<i>E</i> = <i>pE</i> sen θ y gira hacia <i>U</i> = −<i>p</i>·<i>E</i>, su energía más baja.</p>
      <p>Los extremos alineados dejan <b>carga ligada</b> en las caras; su campo <i>E</i><sub>ind</sub> se opone al de las placas:</p>
      <div class="eq">${tex(String.raw`E = E_0 - E_\text{ind} = \frac{E_0}{\kappa}`)}</div>
      <p>Con <i>Q</i> fija, Δ<i>V</i> disminuye por κ y ${tex.inline(String.raw`C = \kappa\varepsilon_0A/d`)} aumenta por κ ≥ 1.</p>
      ${dielTable}
      <div class="charts">${chart({ ...R.slab, xlabel: "fracción del espacio ocupada", ylabel: "E (V/m)", cursors: [['slab']], label: "Campo contra qué tanto entró la placa",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, false).E) }], marks: [[1, full.iso.E, `E₀/κ`, -46, -8]] })}</div>`,
    cam: { target: [ST.slab, 1.85, 0], az: 26, el: 13, dist: 11.5 }, lit: 'slab', scene: 'slab', look: {},
    fig: "Una placa con κ = 3, placas aisladas",
  },
  {
    kicker: '12.7', title: "Conectado o no", sub: "lo que la batería mantiene fijo",
    body: `
      <p class="lede">Parcialmente dentro, la placa y el aire a su lado son dos capacitores en paralelo: <i>C</i> = <i>C</i><sub>0</sub>(1 + (κ − 1)<i>x</i>); a la mitad, ${tex.inline(String.raw`C_0/2 \cdot (1 + \kappa)`)}.</p>
      <table class="data">
        <tr><th>placa totalmente dentro</th><th>conectado</th><th>desconectado</th></tr>
        <tr><td>se mantiene fijo</td><td>Δ<i>V</i> = ${M.V0} V</td><td><i>Q</i> = ${f(M.Q0 * 1e12, 0)} pC</td></tr>
        <tr><td><i>Q</i></td><td>${tex.inline(String.raw`\kappa Q_0 = ${f(full.con.Q * 1e12, 0)}\ \text{pC}`)}</td><td><i>Q</i><sub>0</sub></td></tr>
        <tr><td>Δ<i>V</i>, <i>E</i></td><td>sin cambio</td><td>÷ κ (${f(full.iso.V, 1)} V)</td></tr>
        <tr><td><i>U</i></td><td>× κ (${f(full.con.U * 1e9, 1)} nJ)</td><td>÷ κ (${f(full.iso.U * 1e9, 1)} nJ)</td></tr>
      </table>
      <p>Conectado, fluye más carga donde está la placa; la batería realiza un trabajo Δ<i>V</i>·Δ<i>Q</i>, el doble del aumento de la energía almacenada. En ambos casos las placas jalan la placa hacia adentro.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "fracción del espacio ocupada", ylabel: "U / U₀", cursors: [['enA'], ['enB', GREY]], label: "Energía almacenada contra fracción ocupada, conectado y desconectado",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, true).U / M.U0), tag: [0.3, 1.75, 'connected'] }, { pts: samples(60, 0, 1, x => M.slab(x, false).U / M.U0), color: GREY, tag: [0.6, 0.55, 'disconnected'] }] })}</div>
      <p class="hintline">Haz clic en cualquiera de los capacitores.</p>`,
    cam: { target: [ST.compare, 1.75, 0], az: 24, el: 11, dist: 16.5 }, lit: 'battery', scene: 'compare', look: {},
    fig: "Batería conectada (izquierda), desconectada (derecha)",
  },
  {
    kicker: '12.8', title: "Conductores", sub: "en equilibrio electrostático",
    body: `
      <p class="lede">Una esfera metálica neutra en un campo de ${M.COND.E0} V/m. Sus electrones libres se desplazan hasta que su propio campo cancela al exterior en el interior. Entonces:</p>
      <ul class="rules">
        <li><i>E</i> = 0 en todo el interior del metal;</li>
        <li>cualquier carga queda en la superficie;</li>
        <li>justo afuera, <i>E</i> ⊥ superficie y ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)};</li>
        <li>todo el conductor está a un mismo potencial.</li>
      </ul>
      <p>Aquí σ = 3ε<sub>0</sub><i>E</i><sub>0</sub> cos θ, con suma cero; en los polos <i>E</i> = 3<i>E</i><sub>0</sub>. Una placa metálica de grosor <i>t</i> en un capacitor deja dos espacios en serie: ${tex.inline(String.raw`C = \varepsilon_0A/(d - t)`)}.</p>
      <div class="charts">${chart({ ...R.probe, xlabel: "a lo largo del eje (cm)", ylabel: "E (V/m)", cursors: [['probe']], label: "Campo a lo largo del eje que pasa por la esfera",
        series: [{ pts: samples(160, -28, -10.0001, x => M.condAxisE(x / 100)) }, { pts: [[-10, 0], [10, 0]] }, { pts: samples(160, 10.0001, 28, x => M.condAxisE(x / 100)) }] })}</div>
      <p class="hintline">Haz clic en la esfera para cortarla. Líneas de campo trazadas a partir del modelo.</p>`,
    cam: { target: [ST.conductor, 1.8, 0], az: 40, el: 10, dist: 19 }, lit: 'conductor', scene: 'conductor', look: {},
    fig: "Una esfera metálica neutra en un campo",
  },
];

// ---------- click a scene: what it breaks into ----------
const sph = r => [["Radio gaussiano r", `${f(r * 100, 1)} cm`], ["E(r) = Q/4πε₀r²", `${f(M.sphE(r), 0)} V/m`], ["flujo E·4πr²", `${f(M.sphE(r) * 4 * Math.PI * r * r, 1)} V·m`], ['Q/ε₀', `${f(M.SPH.Q / M.EPS0, 1)} V·m`]];
export const PLATES = {
  plates: { text: `Cada placa por sí sola produce un campo σ/2ε₀ que se aleja de + y se dirige hacia − (gris). Entre las placas los dos apuntan en el mismo sentido y se suman a σ/ε₀. Afuera apuntan en sentidos opuestos y se cancelan. Por eso el campo está todo en el espacio entre las placas.`,
    facts: s => { const r = M.charging(s.charge.t); return [['ΔV', `${f(r.V, 1)} V`], ["Q = CΔV", `${f(r.Q * 1e12, 0)} pC`], ["cada placa σ/2ε₀", `${f(r.E / 2, 0)} V/m`], ["entre ellas: suma", `${f(r.E, 0)} V/m`], ["afuera: diferencia", "0 V/m"]]; } },
  pillbox: { text: `La caja gaussiana abarca la placa +. Su cara exterior está en campo cero y su lado corre a lo largo del campo, así que el único flujo pasa por la cara en el espacio entre placas: E·A. Dentro está la carga σA. Gauss: EA = σA/ε₀.`,
    facts: s => { const r = M.gapScene(s.gap.t), A = M.PILLBOX.A; return [["área de la cara A", `${f(A * 1e4, 1)} cm²`], ["flujo E·A", `${f(r.E * A, 3)} V·m`], ['q_enc/ε₀', `${f(M.Q0 / M.PLATE.A * A / M.EPS0, 3)} V·m`], ["separación d", `${f(r.d * 100, 1)} cm`], ["ΔV = Ed", `${f(r.V, 0)} V`], ["C = ε₀A/d", `${pF(r.C)} pF`]]; } },
  sphere: { text: `Abierto, el cascarón muestra la esfera y la esfera gaussiana entre ellos. Sea cual sea su radio, el flujo a través de ella es el mismo, Q/ε₀, así que E disminuye como 1/r².`,
    facts: s => sph(M.gaussR(s.sweep.t, M.SPH.a, M.SPH.b)) },
  coax: { text: `Con el tubo a un lado, se ven la varilla y el cilindro gaussiano. El flujo sale solo por la superficie lateral, de área 2πrL, así que E = Q/2πε₀rL disminuye como 1/r.`,
    facts: s => { const r = M.gaussR(s.sweep.t, M.CYL.a, M.CYL.b); return [["Radio gaussiano r", `${f(r * 100, 1)} cm`], ['E(r)', `${f(M.cylE(r), 0)} V/m`], ["flujo E·2πrL", `${f(M.cylE(r) * 2 * Math.PI * r * M.CYL.L, 1)} V·m`], ['Q/ε₀', `${f(M.CYL.Q / M.EPS0, 1)} V·m`], ['C', `${pF(M.CYL.C)} pF`]]; } },
  energy: { text: `La energía está repartida en el volumen del espacio entre las placas, A × d, con densidad u = ½ε₀E². Multiplícalos y recuperas ½CΔV².`,
    facts: s => { const r = M.filling(s.fill.t), vol = M.PLATE.A * M.PLATE.d; return [['E', `${f(r.E, 0)} V/m`], ["u = ½ε₀E²", `${f(r.u * 1e6, 2)} µJ/m³`], ["volumen Ad", `${f(vol * 1e6, 0)} cm³`], ['u·Ad', `${f(r.u * vol * 1e9, 2)} nJ`], ['Q²/2C', `${f(r.U * 1e9, 2)} nJ`]]; } },
  series: { text: `La batería mueve ${u(S.Q)} µC alrededor del circuito. Las dos placas interiores y el cable entre ellas forman una isla neutra: −${u(S.Q)} µC de un lado, +${u(S.Q)} µC del otro. El voltaje de cada capacitor es Q/C, y suman ${M.CIRC.V} V.`,
    facts: () => [['C_eq', `${f(S.C * 1e6)} µF`], ["Q en cada uno", `${u(S.Q)} µC`], ["ΔV₁ = Q/C₁", `${f(S.V1, 1)} V`], ["ΔV₂ = Q/C₂", `${f(S.V2, 1)} V`], ["energía ½C_eqV²", `${f(S.U * 1e6, 0)} µJ`]] },
  parallel: { text: `Ambos capacitores están conectados directamente a la batería, así que cada uno tiene los ${M.CIRC.V} V completos. Cada uno toma Q = CΔV, y la batería suministra la suma.`,
    facts: () => [['C_eq', `${f(PA.C * 1e6, 0)} µF`], ["ΔV en cada uno", `${M.CIRC.V} V`], ["Q₁ = C₁ΔV", `${u(PA.Q1)} µC`], ["Q₂ = C₂ΔV", `${u(PA.Q2)} µC`], ["energía ½C_eqV²", `${f(PA.U * 1e6, 0)} µJ`]] },
  slab: { text: `En la placa dieléctrica: la carga libre de las placas por sí sola produciría E₀ (gris, derecha). La carga ligada en las caras de la placa produce E_ind (gris, izquierda). Lo que queda es E (azul), igual en la placa y en el aire a su lado, ya que ambos abarcan el mismo ΔV.`,
    facts: s => { const x = M.fillOf(s.slide.t), r = M.slab(x, false); return [["placa dentro", `${f(x * 100, 0)} %`], ["E₀ = σ_libre/ε₀ (parte con la placa)", `${f(r.Efree, 0)} V/m`], ["E_ind = σ_ligada/ε₀", `${f(r.Eind, 0)} V/m`], ["E = E₀ − E_ind", `${f(r.E, 0)} V/m`], ['ΔV', `${f(r.V, 1)} V`], ['C', `${pF(r.C)} pF`]]; } },
  battery: { text: `La batería mantiene ΔV en ${M.V0} V, así que E = ΔV/d no puede cambiar. Conforme entra la placa, fluye más carga a las placas que la enfrentan hasta que hay κ veces más ahí.`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), true); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  isolated: { text: `Nada puede entrar ni salir, así que Q se mantiene. La carga se desplaza hacia la placa, el campo disminuye en todo el espacio entre placas, y también ΔV.`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), false); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  conductor: { text: `Cortada: no hay carga ni campo en el interior, solo en la superficie. Una superficie gaussiana en cualquier parte del metal tiene E = 0 sobre ella, así que no encierra carga. Lo mismo vale para un cascarón hueco, por lo que una caja metálica protege lo que hay dentro.`,
    facts: s => { const x = M.probeX(s.clock); return [["sonda en", `${f(x * 100, 1)} cm`], ["E ahí", `${f(M.condAxisE(x), 0)} V/m`], ["E dentro", "0 V/m"], ["σ en los polos", `±${f(M.condSigma(0) * 1e9, 1)} nC/m²`], ["E en los polos = σ/ε₀", `${f(M.condSigma(0) / M.EPS0, 0)} V/m`]]; } },
};

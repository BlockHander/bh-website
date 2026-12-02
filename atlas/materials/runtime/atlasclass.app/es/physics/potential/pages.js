// Chapter 11, page by page (after the AP Physics C E&M organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST, SC } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const BLUE = COLOR.blue;
const uJ = J => f(J * 1e6, 3);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false, extra = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" style="fill:none${s.color ? `;stroke:${s.color}` : ''}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}${extra}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges, shared with the live cursors in main.js
export const R = {
  pair: { x0: 10, x1: 40, y0: -1, y1: 1 },
  square: { x0: 0, x1: 4.8, y0: 0, y1: 1.2 },
  uniform: { x0: 0, x1: 20, y0: -12, y1: 0 },
  hill: { x0: 0, x1: 0.4, y0: 0, y1: 200 },
  rod: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  ring: { x0: 0, x1: 0.25, y0: 0, y1: 250 },
  sphV: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  sphE: { x0: 0, x1: 0.4, y0: 0, y1: 2 },
  accel: { x0: 0, x1: 6, y0: 0, y1: 6 },
};

const Ulike = M.pair(M.PAIR.run, 1), Uunl = M.pair(M.PAIR.run, -1);
const steps = [0, 1, 2, 3].map(M.sqStep);
const dipAxis = M.VdipAxis(M.DIP.axisX), rodA = M.VrodAxis(0.1), rodB = M.VrodBis(M.ROD.bisA);
// split a sampled curve into the runs that stay inside ±lim (it blows up at each charge)
const runs = (pts, lim) => pts.reduce((out, p, i) => { if (Math.abs(p[1]) > lim || !isFinite(p[1])) return out; if (i && Math.abs(pts[i - 1][1]) <= lim && out.length) out.at(-1).push(p); else out.push([p]); return out; }, []);

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Energía potencial eléctrica", sub: "el trabajo almacenado en un par de cargas",
    body: `
      <p class="lede">Si empujas una carga hacia otra del mismo signo, haces trabajo contra la repulsión. Ese trabajo se almacena como <b>energía potencial eléctrica</b>.</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p><i>U</i> = 0 cuando las cargas están infinitamente lejos. Acercar +2 nC desde ${M.PAIR.r0 * 100} cm hasta ${M.PAIR.r1 * 100} cm de +4 nC requiere ${uJ(Ulike.W)} μJ. Las cargas opuestas se atraen, así que su <i>U</i> es <b>negativa</b> y disminuye al acercarse. <i>U</i> es un escalar: los signos de las cargas le dan su signo.</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "separación r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "Energía potencial contra separación para pares de cargas iguales y opuestas",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "iguales: U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "opuestas: U < 0"] }] })}</div>
      <p class="hintline">Haz clic para ver la trayectoria por pasos, cada uno suma <i>F</i>Δ<i>r</i>. 1 cuadro = 10 cm; fuerza ${(SC.F * 10).toFixed(1)} cm por μN.</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "Pares de cargas iguales y opuestas, acercándose",
  },
  {
    kicker: '11.1', title: "Armado de cargas", sub: "suma todos los pares",
    body: `
      <p class="lede">La energía de un grupo de cargas es el trabajo para traerlas desde el infinito, una por una.</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>aún no hay nada</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>Cuatro cargas de +2 nC, <i>a</i> = ${M.SQ.a * 100} cm. Seis pares, en cualquier orden.</p>
      <div class="charts">${chart({ ...R.square, xlabel: "tiempo (s)", ylabel: "U del grupo (μJ)", cursors: [['square']], label: "Energía del grupo conforme llegan las cargas",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">Haz clic en el cuadrado para ver sus seis pares.</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "Cuatro cargas, seis pares",
  },
  {
    kicker: '11.2', title: "Potencial eléctrico", sub: "energía por unidad de carga",
    body: `
      <p class="lede">El <b>potencial</b> <i>V</i> es la energía potencial por unidad de carga, en volts (J/C). Una carga <i>q</i> colocada ahí tiene <i>U</i> = <i>qV</i>.</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>Solo cuenta la parte de cada paso d<b><i>s</i></b> a lo largo de <b><i>E</i></b>. Con <i>E</i> = ${M.UNI.E} N/C: A → B va en dirección transversal a <b><i>E</i></b> y suma 0; B → C mide 0.2 m a lo largo de ella, −${M.UNI.E} × 0.2 = <b>−10 V</b>. A → C en línea recta da lo mismo. Al moverte <b>con</b> <b><i>E</i></b>, <i>V</i> disminuye. Las láminas claras son <b>equipotenciales</b>, perpendiculares a <b><i>E</i></b>. Para <i>E</i> = 4<i>x</i>: ${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V.</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "distancia a lo largo de E (cm)", ylabel: "V (volts)", cursors: [['uni']], label: "Potencial contra distancia a lo largo del campo", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">Haz clic para dividir A → C en pasos d<b><i>s</i></b>. <b><i>E</i></b>: un cuadro por cada 25 N/C.</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C; de A a C baja 10 V",
  },
  {
    kicker: '11.3', title: "La colina de potencial", sub: "V = kq/r, y E = −∇V",
    body: `
      <p class="lede">Alrededor de una carga puntual solo cuenta la parte radial de cada paso, <b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>Desde el infinito, ${tex.inline(String.raw`V = kq/r`)}, dibujado como altura para +1 nC. Los círculos son equipotenciales cada 30 V; se amontonan donde la colina es empinada. <b><i>E</i></b> apunta cuesta abajo, y su magnitud es la de la pendiente: <b><i>E</i></b> = −∇<i>V</i>, o <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}.</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "distancia r (m)", ylabel: "V (volts)", cursors: [['hill']], label: "Potencial contra distancia, con la tangente en la sonda",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">Haz clic para levantar la colina de su mapa. Altura: un cuadro por cada 60 V (redondeado por encima de 150 V); <b><i>E</i></b>: un cuadro por kN/C.</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "Altura = potencial; las flechas van cuesta abajo",
  },
  {
    kicker: '11.4', title: "El dipolo", sub: "los potenciales se suman como números",
    body: `
      <p class="lede">El potencial es un escalar: con varias cargas, suma cada ${tex.inline(String.raw`kq/r`)} con su signo. Sin componentes.</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>Eso es ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)} para ±1 nC, a ${2 * M.DIP.a * 100} cm de distancia: una colina junto a un pozo. En P, a ${M.DIP.axisX * 100} cm, <i>V</i> = ${f(dipAxis, 1)} V. Cada punto de la mediatriz está igual de lejos de ambas, así que <i>V</i> = <b>0</b> ahí, aunque <b><i>E</i></b> no lo sea. Para dos cargas iguales, <i>V</i> en la mediatriz no es 0: alcanza su máximo en el punto medio.</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "posición a lo largo del eje (m)", ylabel: "V en el eje (volts)", label: "Potencial a lo largo del eje del dipolo",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P: ${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">Haz clic para ver la aportación de cada carga en P y P′. Altura: un cuadro por cada 60 V. Azul: líneas de campo trazadas a partir del modelo.</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "Una colina, un pozo, y V = 0 en medio",
  },
  {
    kicker: '11.5', title: "Una barra cargada", sub: "suma todos los dq",
    body: `
      <p class="lede">Corta una carga distribuida en trozos d<i>q</i>, cada uno aporta ${tex.inline(String.raw`k \,dq/r`)}, e integra.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)}, ${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P, en el eje: ${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′, en la mediatriz: ${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>+3 nC en ${M.ROD.L * 100} cm, valores en <i>a</i> = 10 cm, con ${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)} de ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)}. Lejos, la varilla se comporta como una carga puntual (línea punteada).</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "distancia a desde el extremo (m)", ylabel: "V en P (volts)", cursors: [['rod']], label: "Potencial en el eje de la varilla contra distancia",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">Haz clic en la varilla para cortarla en 12 trozos d<i>q</i>.</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m; P se desliza a lo largo del eje",
  },
  {
    kicker: '11.6', title: "Anillo, arco y disco", sub: "cuando cada dq está a la misma distancia",
    body: `
      <p class="lede">En el centro de un anillo o de un arco, cada d<i>q</i> está a la misma distancia <i>R</i>, así que ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}.</p>
      <table class="data eqs">
        <tr><td>anillo, en su eje</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>disco, ${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>centro del disco, ${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>Cada uno con +2 nC, <i>R</i> = ${M.RING.R * 100} cm. Centros del anillo y del semianillo: ${f(M.Varc0, 1)} V. Centro del disco: ${f(M.Vdisc(0), 1)} V, el doble, porque la misma carga está más cerca.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "distancia z a lo largo del eje (m)", ylabel: "V (volts)", cursors: [['ring'], ['disc', BLUE]], label: "Potencial en el eje de un anillo y de un disco",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">Haz clic en el anillo, el arco o el disco para dividirlo en trozos d<i>q</i>.</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "kQ/R en el centro; P afuera, sobre el eje",
  },
  {
    kicker: '11.7', title: "Esferas cargadas", sub: "conductor y aislante",
    body: `
      <p class="lede">Halla <b><i>E</i></b> en cada región con la ley de Gauss y luego avanza desde el infinito: ∞ → <i>R</i> afuera, <i>R</i> → <i>r</i> adentro.</p>
      <p>Afuera, ambas actúan como una carga puntual, ${tex.inline(String.raw`V = kQ/r`)}. Dentro de un <b>conductor</b> <i>E</i> = 0, así que <i>V</i> se mantiene en ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V. Dentro de un <b>aislante</b> ${tex.inline(String.raw`E = kQr/R^3`)} sigue aumentando:</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V en el centro (+2 nC, <i>R</i> = ${M.SPH.R * 100} cm). <i>V</i> nunca da saltos.</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V (volts)", cursors: [['sphVc'], ['sphVi', BLUE]], label: "Potencial contra r para las dos esferas",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">Haz clic en una esfera para ver <b><i>E</i></b> a lo largo de la trayectoria. Varillas: un cuadro por cada 150 V; <b><i>E</i></b>: un cuadro por cada 2.5 kN/C.</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "Caminando hacia adentro desde 40 cm",
  },
  {
    kicker: '11.8', title: "El electronvolt", sub: "energía a partir de una diferencia de potencial",
    body: `      <p class="lede">Deja ir una carga: la energía potencial se convierte en cinética y la energía mecánica se conserva.</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>Un protón rueda “cuesta abajo” con <b><i>E</i></b> de 7 V a 1 V; un electrón va en sentido contrario. Cada uno gana ${M.ACC.dV} <b>eV</b> (1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J, una <i>e</i> a través de 1 V), pero el electrón es ${Math.round(M.M_P / M.M_E)} veces más ligero:</p>
      <table class="data">
        <tr><th></th><th>protón</th><th>electrón</th></tr>
        <tr><td>rapidez final</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>tiempo para cruzar 6 cm</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "distancia a la placa de 7 V (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "Energía cinética contra posición para el protón y el electrón",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "protón →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← electrón"] }] })}</div>
      <p class="hintline">Cada uno se frenó para cruzar en ${M.ACC.run} s. Haz clic para ver fuerzas y estroboscopías. 1 cuadro = 1 cm; <b><i>E</i></b>: un cuadro por cada 50 V/m.</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "Baja 6 V y sube 6 V: 6 eV cada uno",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["separación r", `${f(a.r * 100, 1)} cm`], ["iguales: F sobre +2 nC", `${f(a.F * 1e6)} μN, hacia afuera`], ["iguales: U", `${uJ(a.U)} μJ`], ["iguales: trabajo realizado hasta ahora", `${uJ(a.W)} μJ`], ["opuestas: U", `${uJ(b.U)} μJ`], ["opuestas: trabajo realizado hasta ahora", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `Los fantasmas marcan la trayectoria en pasos de 5 cm, cada uno con la fuerza eléctrica en ese punto. La fuerza crece como 1/<i>r</i>², así que cada paso cuesta más que el anterior; el total, ${tex.inline(String.raw`-\int F\,dr`)}, es el cambio de <i>U</i>. En el par de cargas iguales empujas contra la fuerza (trabajo positivo); en el par de cargas opuestas la fuerza jala y tú la contienes (trabajo negativo).`, facts: pairFacts },
  square: { text: `Los seis enlaces son los seis pares. Cada uno almacena ${tex.inline(String.raw`kq^2/r`)}: los cuatro lados a <i>r</i> = <i>a</i>, las dos diagonales a ${tex.inline(String.raw`\sqrt{2}\,a`)}. Su suma es la energía del grupo.`,
    facts: s => { const st = M.square(s.square.t); return [["cargas colocadas", `${st.n} de 4`], ["U ahora", `${uJ(st.U)} μJ`], ["cada lado kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["cada diagonal kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["las seis", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C dividido en cuatro pasos d<b><i>s</i></b> (negro). Solo cuenta la parte gris d<i>x</i>, a lo largo de <b><i>E</i></b>: <b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>. Cuatro pasos de 5 cm cada uno bajan el potencial 2.5 V. La parte lateral de cada paso va a lo largo de una equipotencial y no aporta nada, por eso la trayectoria no importa.`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["cada paso: −E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C, cuatro pasos", "−10.00 V"], ["carga en", `x = ${f(r.p[0] * 100, 1)} cm`], ["V ahí", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `La superficie se levanta del mapa del piso. Cada anillo de contorno cae sobre su círculo equipotencial: una equipotencial es un camino a nivel alrededor de la colina. Las flechas azules de <b><i>E</i></b> cruzan los círculos en ángulo recto, apuntan cuesta abajo y son más largas donde los círculos se juntan.`,
    facts: s => { const r = M.hillProbe(s.clock); return [["sonda en r", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["pendiente −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `En cada punto, la barra roja es el ${tex.inline(String.raw`kq/r`)} de +1 nC, la azul el de −1 nC y la negra su suma. Sobre el eje gana la −q más cercana. Sobre la mediatriz en P′ las dos se cancelan exactamente: <i>V</i> = 0 y la barra negra desaparece.`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P: debido a +q", `${f(v1, 1)} V`], ["P: debido a −q", `${f(v2, 1)} V`], ["P: total", `${f(v1 + v2, 1)} V`], ["P′: ±q cada una", `±${f(w, 1)} V`], ["P′: total", "0 V"]]; } },
  rod: { text: `La varilla como ${12} rebanadas de d<i>q</i> = λΔ<i>x</i> = 0.25 nC, cada una una carga puntual. Cada rebanada envía ${tex.inline(String.raw`k \,dq/r`)} a P y a P′; las líneas son esas distancias <i>r</i>. Doce rebanadas ya se acercan mucho a la integral.`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P: distancia a", `${f(a * 100, 1)} cm`], ["P: kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P: suma de 12 segmentos", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′: forma cerrada", `${f(rodB, 1)} V`], ["P′: suma de 12 segmentos", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `Dieciséis piezas de 0.125 nC, todas a la misma distancia ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)} de P, así que la suma es simplemente <i>kQ</i> entre esa distancia.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["P en z", `${f(z * 100, 1)} cm`], ["cada pieza es", `a ${f(Math.hypot(M.RING.R, z) * 100, 1)} cm`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["suma de 16 piezas", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `Un semianillo, ocho piezas de 0.25 nC, todas a ${M.ARC.R * 100} cm del centro C. La extensión del arco no importa, solo su carga total: ${tex.inline(String.raw`V_c = kQ/R`)}. (Su campo en C dependería de la forma; su potencial no.)`,
    facts: () => [["cada pieza", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["ocho piezas", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `Cinco anillos, separados. Cada uno es un anillo de carga d<i>q</i> = σ · 2π<i>r</i> d<i>r</i> a una distancia ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)} de P; los anillos externos tienen más carga pero están más lejos. Sumarlos es la integral sobre <i>r</i>.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["P en z", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["suma de 5 anillos", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `El recorrido hacia adentro, en dos tramos. De ∞ a <i>R</i> el campo es ${tex.inline(String.raw`kQ/r^2`)} (azul) y <i>V</i> sube hasta ${tex.inline(String.raw`kQ/R`)}. Adentro, <i>E</i> = 0: no hay flechas, no hay nada que sumar, así que <i>V</i> se mantiene constante. Todo el conductor es una sola equipotencial.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["sonda en r", `${f(r * 100, 1)} cm`], ["E ahí", `${f(M.Econd(r), 0)} N/C`], ["V ahí", `${f(M.Vcond(r), 1)} V`], ["∞ → R suma", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 suma", "0 V"]]; } },
  insulator: { text: `El mismo recorrido. Afuera, el mismo campo ${tex.inline(String.raw`kQ/r^2`)}. Adentro, el campo disminuye hacia el centro como ${tex.inline(String.raw`kQr/R^3`)} (solo cuenta la carga dentro de <i>r</i>) pero no es cero, así que <i>V</i> sigue subiendo, otro ${tex.inline(String.raw`kQ/2R`)} hasta el centro.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["sonda en r", `${f(r * 100, 1)} cm`], ["E ahí", `${f(M.Eins(r), 0)} N/C`], ["V ahí", `${f(M.Vins(r), 1)} V`], ["∞ → R suma", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 suma", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `La misma fuerza <i>eE</i> sobre cada una, en sentidos opuestos: las cargas positivas son empujadas a lo largo de <b><i>E</i></b> y las negativas en contra. Las imágenes estroboscópicas, separadas por tiempos iguales, se espacian más conforme cada una acelera. Fuerzas iguales en distancias iguales: trabajo igual, 6 eV cada una.`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["fuerza eE sobre cada una", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["protón: V, K", `${f(p.V)} V, ${f(M.eV(p.K))} eV`], ["protón: v", `${f(p.v / 1000, 1)} km/s`], ["electrón: V, K", `${f(e.V)} V, ${f(M.eV(e.K))} eV`], ["electrón: v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};

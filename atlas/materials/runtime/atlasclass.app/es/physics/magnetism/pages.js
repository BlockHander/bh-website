// Chapter 14, page by page (after the AP Physics C E&M organizer, Unit 7). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${f(m, n)}×10${String(e).split('').map(c => SUP[c]).join('')}`; };
const uT = x => f(x * 1e6, 1);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x) + 4}" y="${H - P.b - 6}">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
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
    kicker: "Capítulo 14", title: "Campos magnéticos", sub: "producido por cargas en movimiento",
    body: `
      <p class="lede">Un <b>campo magnético</b> <b>B</b> lo produce la carga en movimiento: una corriente, o los electrones que giran dentro de un imán. Se mide en tesla (1 T = 10<sup>4</sup> gauss).</p>
      <p>Fuera de un imán las líneas van de N a S; dentro, de S a N, así que cada línea se cierra sobre sí misma. No existen monopolos magnéticos (si cortas un imán obtienes dos imanes), así que para cualquier superficie cerrada</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{A} = 0`)}</div>
      <p>Este imán de ${f(M.MAG.L * 100, 0)} cm está dibujado como lo imaginó Ampère, una lámina de corriente alrededor de sus lados. Cada línea se traza a partir de la suma de Biot–Savart de esa corriente.</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: "x a lo largo del eje (cm)", ylabel: "B (mT)", label: "Campo a lo largo del eje del imán", vlines: [[-10, 'S'], [10, 'N']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">Haz clic en el imán para ver una caja cerrada alrededor de su polo N. Un cuadro de la cuadrícula mide 10 cm.</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: "Las líneas salen de N y regresan a S",
  },
  {
    kicker: '14.1', title: "La fuerza magnética", sub: "F = qv × B",
    body: `
      <p class="lede">Un campo magnético solo empuja a una carga <b>en movimiento</b>, y de lado: en ángulo recto con <b>v</b> y con <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\vec{F} = q\,\vec{v}\times\vec{B},\quad F = qvB\sin\theta`)}</div>
      <p><b>Regla de la mano derecha:</b> pulgar a lo largo de <b>v</b>, índice a lo largo de <b>B</b>; el dedo medio da <b>F</b> sobre una carga +, y al revés para una carga −. Si se mueve a lo largo de <b>B</b>, no hay fuerza.</p>
      <p><b>F</b> ⊥ <b>v</b> siempre, así que <b>B</b> <b>no realiza trabajo</b>: desvía a la carga pero nunca la acelera. Con <b>E</b> también, <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b> (la fuerza de Lorentz).</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: "θ entre v y B (°)", ylabel: "F (10⁻¹⁴ N)", cursor: 'rhr', label: "Fuerza contra ángulo", series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline">Haz clic para separar <b>v</b> a lo largo y a través de <b>B</b>. <i>v</i> = ${sci(M.RHR.v, 1)} m/s, <i>B</i> = ${f(M.RHR.B)} T; <b>F</b> mide 1.5 cuadros con ${sci(M.RHR.Fmax, 1)} N.</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: "Un protón y un electrón, con la misma velocidad",
  },
  {
    kicker: '14.2', title: "Movimiento circular en un campo", sub: "r = mv/qB",
    body: `
      <p class="lede">En un <b>B</b> uniforme, la fuerza se mantiene perpendicular a la velocidad. Es una fuerza centrípeta: la carga describe un círculo con rapidez constante.</p>
      <div class="eq">${tex(String.raw`qvB = \frac{mv^2}{r}\quad\Rightarrow\quad r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}`)}</div>
      <p>Dos protones parten del reposo a través de 50 V y 200 V (50 eV y 200 eV, con ${tex.inline(String.raw`q\,\Delta V = \tfrac12 mv^2`)}). Cuatro veces la energía, el doble de rapidez, el doble de radio: ${f(M.CYC.r[0] * 100)} y ${f(M.CYC.r[1] * 100)} cm.</p>
      <p>Sin embargo, ${tex.inline(String.raw`T = \frac{2\pi m}{qB} = ${f(M.CYC.T * 1e6, 3)}\ \mu\text{s}`)} para ambos, así que coinciden en el punto de partida en cada vuelta. Un <b>ciclotrón</b> aprovecha esto, impulsándolos a través de una separación a ${f(M.CYC.f / 1e6)} MHz.</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: "v (10⁵ m/s)", ylabel: "r (cm)", label: "Radio contra rapidez", series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">Haz clic para ver las fuerzas y los radios. <i>B</i> = ${f(M.CYC.B)} T, hacia abajo. Un cuadro de la cuadrícula mide 1 cm; el tiempo corre ${slow(M.CYC.show / M.CYC.T)}× más lento.</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: "El doble de rapidez, el doble de radio, el mismo periodo",
  },
  {
    kicker: '14.3', title: "E y B cruzados", sub: "el selector de velocidad",
    body: `
      <p class="lede"><b>E</b> entre las placas empuja a un protón hacia la placa − con <i>qE</i>. <b>B</b> hacia dentro de la página lo empuja de regreso con <i>qvB</i>. Se cancelan a una sola rapidez:</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad v = \frac{E}{B}`)}</div>
      <p>Aquí <i>E</i> = ${f(M.SEL.E, 0)} V/m y <i>B</i> = ${f(M.SEL.B, 3)} T, así que ${sci(M.SEL.v0, 1)} m/s sigue recto. Más lento, gana <i>qE</i> y se desvía hacia abajo; más rápido, gana <i>qvB</i> y se desvía hacia arriba.</p>
      <p>El <b>efecto Hall</b> es el mismo equilibrio en un cable: la carga se acumula en un borde hasta que <i>qE</i> = <i>qv</i><sub>d</sub><i>B</i>, y deja ${tex.inline(String.raw`\Delta V_H = v_dBd = \frac{IBd}{nqA}`)}.</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: "v (10⁵ m/s)", ylabel: "qvB − qE, hacia arriba (10⁻¹⁶ N)", label: "Fuerza neta contra rapidez",
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0.8', 'E/B', '1.25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">Haz clic para ver <i>q</i><b>E</b> y <i>q</i><b>v</b> × <b>B</b> sobre cada protón. Un cuadro de la cuadrícula mide 1 cm.</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: "Solo v = E/B pasa en línea recta",
  },
  {
    kicker: '14.4', title: "Fuerza sobre una corriente", sub: "y el momento de torsión sobre una espira",
    body: `
      <p class="lede">Una corriente son muchas cargas en movimiento. Con <i>I</i> = <i>nqAv</i><sub>d</sub>, la fuerza sobre la carga <i>nqAL</i> de un cable se convierte en</p>
      <div class="eq">${tex(String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`)}</div>
      <p>En una espira dentro de un campo uniforme, las fuerzas de los lados se suman a cero, pero los dos lados verticales empujan en sentidos opuestos a lo largo de líneas distintas. La hacen girar:</p>
      <div class="eq">${tex(String.raw`\vec{\tau} = \vec{\mu}\times\vec{B},\quad \vec{\mu} = I\vec{A}`)}</div>
      <p>Como <i>U</i> = −<b>p</b> · <b>E</b> para un dipolo de cargas, <i>U</i> = −<b>μ</b> · <b>B</b>: es mínima a lo largo de <b>B</b> (estable) y máxima en contra (inestable). Aquí μ = ${f(M.LOOP.mu, 2)} A·m².</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: "θ entre μ y B (°)", ylabel: "τ (N·m), U (J)", cursor: 'loop', label: "Torca y energía contra ángulo",
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">La espira gira lentamente por todos los ángulos. Haz clic en ella para ver la fuerza sobre cada lado (4 cuadros por N).</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm, ${f(M.LOOP.I, 1)} A, B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: "Ley de Ampère", sub: "B alrededor de un alambre largo",
    body: `
      <p class="lede">Alrededor de un cable largo las líneas son círculos: pulgar a lo largo de <i>I</i>, los dedos se curvan con <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{s} = \mu_0 I_\text{enc}`)}</div>
      <p>En un círculo <b>B</b> ∥ d<b>s</b>, <i>B</i> constante: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i>, así que ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}. Dentro de un cable grueso, ${tex.inline(String.raw`B = \frac{\mu_0 Ir}{2\pi a^2}`)}.</p>
      <p>A través del rectángulo, suma las franjas: ${tex.inline(String.raw`\int_a^{a+c} \frac{\mu_0 I}{2\pi r}\,b\,dr`)}, o</p>
      <div class="eq">${tex(String.raw`\Phi = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{a + c}{a}\right)`)}</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: "r (cm)", ylabel: "B (μT)", cursor: 'ampere', label: "Campo contra distancia en un cable grueso", vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">Haz clic en el cable para ver d<b>s</b>, y en el rectángulo para ver sus franjas. <b>B</b>: 0.8 cuadros por 100 μT.</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `${f(M.AMP.I, 0)} A hacia arriba por un cable largo`,
  },
  {
    kicker: '14.6', title: "Biot–Savart", sub: "suma de todos los segmentos",
    body: `
      <p class="lede">Sin simetría, suma el campo de cada trozo d<b>l</b> de cable, como la ley de Coulomb suma trozos de carga. <b>r̂</b> apunta de d<b>l</b> a P:</p>
      <div class="eq">${tex(String.raw`d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l}\times\hat{r}}{r^2}`)}</div>
      <p>En el eje de una espira, cada d<b>l</b> ⊥ <b>r</b>. Las partes laterales de d<b>B</b> se cancelan alrededor de la espira; las partes a lo largo del eje (${tex.inline(String.raw`\cos\theta = \frac{R}{r}`)}) se suman:</p>
      <div class="eq">${tex(String.raw`B = \frac{\mu_0 IR^2}{2(R^2 + z^2)^{3/2}}`)}</div>
      <p>En el centro, ${tex.inline(String.raw`\frac{\mu_0 I}{2R} = ${uT(M.RING.Bc)}\ \mu\text{T}`)}. Lejos, ${tex.inline(String.raw`\frac{\mu_0 IR^2}{2z^3}`)}: la de un dipolo, ${tex.inline(String.raw`\frac{1}{z^3}`)}.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "z a lo largo del eje (cm)", ylabel: "B (μT)", cursor: 'ring', label: "Campo a lo largo del eje de una espira",
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">Haz clic en la espira para ver ${M.RING.pieces} trozos d<b>l</b> y sus d<b>B</b> (dibujados 5× más largos). <b>B</b>: 1 cuadro por 20 μT.</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm, I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: "Alambres paralelos", sub: "las corrientes del mismo sentido se atraen",
    body: `
      <p class="lede">Cada cable está en el campo del otro, así que cada uno siente <b>F</b> = <i>I</i> <b>L</b> × <b>B</b>.</p>
      <div class="eq">${tex(String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}\quad\Rightarrow\quad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`)}</div>
      <p>Con ${f(M.WIRES.I, 0)} A en cada uno, a ${f(M.WIRES.d * 100, 0)} cm de distancia, son ${f(M.WIRES.FL * 1000)} mN por metro. Las corrientes en el <b>mismo</b> sentido se atraen; en sentidos <b>opuestos</b> se repelen, al revés que las cargas.</p>
      <p>Las líneas de campo lo muestran. Las corrientes iguales se cancelan entre los cables (<i>B</i> = 0 a la mitad) y las líneas exteriores rodean a ambos. Las corrientes opuestas concentran el campo entre ellas.</p>
      <div class="charts">${chart({ ...R.wires, xlabel: "d (cm)", ylabel: "F/L (mN/m)", label: "Fuerza por unidad de longitud contra separación",
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">Haz clic en un par para ver el campo que siente cada cable por el otro. Fuerzas: 2 cuadros por mN/m.</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: "En el mismo sentido, luego en sentidos opuestos",
  },
  {
    kicker: '14.8', title: "Solenoides", sub: "y toroides: un campo uniforme",
    body: `
      <p class="lede">Apila muchas espiras: sus campos se suman dentro y casi se cancelan fuera. Eso es un <b>solenoide</b>.</p>
      <p>Toma un rectángulo mitad dentro. Solo cuenta su lado interior (<b>B</b> ⊥ d<b>s</b> en los extremos, <i>B</i> ≈ 0 afuera), así que <i>BL</i> = μ<sub>0</sub><i>NI</i>. Con ${tex.inline(String.raw`n = \frac{N}{L}`)} vueltas por metro:</p>
      <div class="eq">${tex(String.raw`B = \mu_0 nI\qquad\text{toroid: } B = \frac{\mu_0 NI}{2\pi r}`)}</div>
      <p>Aquí μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT; la suma de Biot–Savart da ${uT(SOLC)} μT, pues esta bobina mide solo ${f(M.SOL.L / M.SOL.R, 1)} radios de largo. Doblado en anillo es un <b>toroide</b>: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i> adentro, y 0 en el hueco y afuera.</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: "x a lo largo del eje (cm)", ylabel: "B (μT)", label: "Campo a lo largo del eje del solenoide", vlines: [[-20, 'end'], [20, 'end']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">Haz clic en el solenoide para ver su rectángulo amperiano, y en el toroide para ver su interior. <b>B</b>: 1 cuadro por 100 μT.</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} vueltas y ${M.TOR.N} vueltas, ${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `El imán se desvanece para mostrar las líneas de su interior, y se coloca una caja cerrada alrededor de su polo N. Las líneas salen por las caras exteriores de la caja, y las mismas líneas regresan por la cara que corta el imán. Lo que sale y lo que entra se cancela: no hay un polo aislado.`,
    facts: () => [["flujo saliente", `${sci(MAGFLUX.out)} Wb`], ["flujo entrante", `${sci(MAGFLUX.in)} Wb`], ["total ∮B·dA", `${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}% del flujo sale: 0`], ["B en el centro", `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> se divide en una parte a lo largo de <b>B</b> y otra a través de él (gris). Solo la parte transversal siente fuerza: <i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sen θ. <b>F</b> es ⊥ a <b>v</b> y a <b>B</b>. El electrón, con carga negativa, es empujado en el sentido contrario.`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ["v a lo largo de B", `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ["v perpendicular a B", `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ["F = qv⊥B", `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ["trabajo realizado por F", '0']]; } },
  cyclo: { text: `La fuerza (roja) apunta al centro de cada círculo, ⊥ a <b>v</b>, así que la rapidez nunca cambia. El protón más rápido necesita un círculo más grande, pero lo recorre en el mismo tiempo.`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [["t en esta vuelta", `${f(t * 1e6, 3)} μs de ${f(M.CYC.T * 1e6, 3)} μs`], ["F sobre el protón de 50 V", `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ["F sobre el protón de 200 V", `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ["ω = qB/m", `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `Sobre cada protón entre las placas: <i>q</i><b>E</b> hacia abajo, igual para todos, y <i>q</i><b>v</b> × <b>B</b> hacia arriba, que crece con la rapidez. Su suma (roja) es cero solo para ${tex.inline(String.raw`v = \frac{E}{B}`)}. Solo <b>E</b> realiza trabajo, así que el protón lento aumenta su rapidez al caer hacia la placa −.`,
    facts: () => [["qE (las tres)", `${sci(M.QE * M.SEL.E)} N`], ["qvB a 0.8 E/B", `${sci(0.8 * M.QE * M.SEL.E)} N`], ["qvB a E/B", `${sci(M.QE * M.SEL.E)} N`], ["qvB a 1.25 E/B", `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `<b>F</b> = <i>I</i> <b>L</b> × <b>B</b> en cada lado. <b>F</b><sub>1</sub> y <b>F</b><sub>3</sub> en los lados verticales siempre valen <i>IbB</i>, pero actúan sobre rectas distintas, así que producen un giro. <b>F</b><sub>2</sub> y <b>F</b><sub>4</sub>, arriba y abajo, son iguales y opuestas sobre la misma recta: solo estiran o comprimen la espira. Un alambre doblado no es distinto: una semicircunferencia de radio <i>R</i> experimenta ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i>, igual que su cuerda recta.`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ["F₁, F₃ (lados verticales)", `${f(M.len(S[0].F), 3)} N cada uno`], ["F₂, F₄ (lado superior e inferior)", `${f(M.len(S[1].F), 3)} N cada uno`], ['ΣF', "0 N"], ["τ = μB sen θ", `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `El círculo amperiano se corta en pedazos d<b>s</b>. En cada pedazo <b>B</b> va en el mismo sentido que d<b>s</b> y tiene el mismo valor, así que ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} es simplemente <i>B</i> × 2π<i>r</i>. Al crecer el círculo, <i>B</i> disminuye en la misma proporción: el total sigue siendo μ<sub>0</sub><i>I</i>.`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ["B · 2πr", `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `El rectángulo se corta en ${M.FLUX.strips} franjas de ancho d<i>r</i>. <i>B</i> es casi constante en cada franja, así que el flujo de cada una es <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i>. Las franjas cercanas aportan más. Sumarlas es la integral.`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`franja ${i + 1} (r ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm)`, `${f(x * 1e9, 0)} nWb`]), ['sum', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ["(μ₀Ib/2π) ln((a+c)/a)", `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `Doce pedazos d<b>l</b> de la espira, cada uno con su d<b>B</b> en P (gris). Cada d<b>B</b> es ⊥ a d<b>l</b> y a <b>r</b>, así que juntos forman un cono. Alrededor de la espira, las partes laterales se cancelan por pares y las partes a lo largo del eje se suman para dar <b>B</b>.`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ["cada |dB|", `${f(one * 1e6, 2)} μT`], ["cada una a lo largo del eje", `${f(p[0].dB[0] * 1e6, 2)} μT`], [`suma de ${p.length}`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `En el alambre 2, el campo del alambre 1, <b>B</b><sub>1</sub>, es ⊥ al alambre. <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> apunta hacia el alambre 1. Lo mismo ocurre al revés: un par igual y opuesto.`,
    facts: () => [["B₁ en el alambre 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L en cada uno", `${f(M.WIRES.FL * 1000)} mN/m`], ["B a la mitad", '0'], ['direction', "uno hacia el otro"]] },
  opposite: { text: `Si inviertes <i>I</i><sub>2</sub>, <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> también se invierte: los alambres se repelen. Entre ellos, los dos campos ahora se suman.`,
    facts: () => [["B₁ en el alambre 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L en cada uno", `${f(M.WIRES.FL * 1000)} mN/m`], ["B a la mitad", `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['direction', 'apart']] },
  solenoid: { text: `Las vueltas se desvanecen para mostrar el campo interior: casi uniforme, casi paralelo. El rectángulo amperiano punteado encierra ${M.rectTurns()} vueltas. Solo su lado a lo largo del eje contribuye a ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)}.`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [["vueltas encerradas N", `${N}`], ["lado interior, L", `${f(L * 100, 0)} cm`], ["μ₀NI / L", `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ["∮B·ds, sumada a partir del modelo", `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `Las vueltas se desvanecen. El círculo punteado se expande y se contrae desde el hueco, pasando por el núcleo, hasta el exterior. Sus flechas de <b>B</b> aparecen solo cuando está dentro del devanado, donde encierra las ${M.TOR.N} vueltas una vez.`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ["corriente encerrada", r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ["a partir del modelo", `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};

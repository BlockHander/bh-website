// Chapter 4, page by page (after the AP Physics 1 organizer, Unit 5). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC, BAR_COLORS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const ST = STATIONS;
const INK = COLOR.ink, BLUE = COLOR.blue, AMBER = COLOR.amberDark, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1, h = H) => P.t + (1 - (y - y0) / (y1 - y0)) * (h - P.t - P.b) };   // h: a chart may be shorter
function chart({ x0, x1, y0, y1, h: H = 170, series, xlabel, ylabel, marks = [], cursors = [], label, under = '', zero = false }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1, H);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// live energy bars on the left page (the pendulum): heights set in main.js
export const BARS = { x: 70, w: 64, gap: 46, base: 150, top: 20 };
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Gráfica de barras de energía, en vivo">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.top}" y2="${BARS.top}"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${f(Emax)} J</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  pull: { x0: 0, x1: 3.2, y0: 0, y1: 70 },
  toss: { x0: 0, x1: 1.25, y0: -10, y1: 10 },
  car: { x0: 0, x1: 8, y0: 0, y1: 25 },
  drop: { x0: 0, x1: 3, y0: 0, y1: 16 },
  spring: { x0: 0, x1: 0.5, y0: 0, y1: 25 },
  slide: { x0: 0, x1: 2.2, y0: 0, y1: 18 },
  lift: { x0: 0, x1: 4.2, y0: 0, y1: 250 },
  push: { x0: 0, x1: 4, y0: 0, y1: 20, h: 140 },
  beadU: { x0: 0, x1: 6, y0: 0, y1: 4, h: 125 },
  beadF: { x0: 0, x1: 6, y0: -2, y1: 2, h: 110 },
  bondU: { x0: 0.13, x1: 0.34, y0: -1.2, y1: 0.4, h: 135 },
};
const P0 = M.pull(M.PULL.run), XS = M.SPRING.xmax;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Trabajo", sub: "una fuerza a lo largo de una distancia",
    body: `
      <p class="lede">El <b>trabajo</b> es la energía que una fuerza transfiere hacia un objeto o desde él. Una fuerza realiza trabajo solo si el objeto se mueve mientras la fuerza actúa.</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ es el ángulo entre la fuerza y el desplazamiento. El trabajo se mide en joules: 1 J es 1 N actuando a lo largo de 1 m.</p>
      <p>Una cuerda jala esta caja de ${f(M.PULL.m, 1)} kg con ${f(M.PULL.F, 0)} N a ${M.PULL.deg}° sobre un piso sin fricción. Solo <i>F</i> cos θ = ${f(M.PULL.Fx, 1)} N apunta a lo largo del movimiento. <i>F</i> sen θ = ${f(M.PULL.Fy, 1)} N jala de manera transversal y no realiza trabajo. En ${f(P0.x)} m la cuerda realiza ${f(P0.W, 1)} J, menos que los ${f(M.PULL.F * P0.x, 1)} J de un jalón horizontal.</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "desplazamiento Δx (m)", ylabel: "trabajo de la cuerda (J)", cursors: [['pull']], label: "Trabajo contra desplazamiento",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">Haz clic en la caja para separar el jalón. Flechas: ${SC.pull.F * 100} cm por newton.</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "Un jalón a 30°",
  },
  {
    kicker: '4.1', title: "Trabajo positivo y negativo", sub: "a favor del movimiento o en contra",
    body: `
      <p class="lede">Una fuerza a favor del movimiento (θ &lt; 90°) realiza trabajo <b>positivo</b>: el objeto gana energía cinética. Una fuerza en contra (θ &gt; 90°) realiza trabajo <b>negativo</b>: el objeto pierde energía cinética.</p>
      <p>Una pelota de ${f(M.TOSS.m)} kg lanzada hacia arriba a ${f(M.TOSS.v0, 1)} m/s: al subir, la gravedad es opuesta al movimiento (θ = 180°) y realiza ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J de trabajo hasta el punto más alto, donde la pelota se detiene. Al caer (θ = 0°), la gravedad devuelve los ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J. Las barras suman: <i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>.</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "tiempo (s)", ylabel: "energía (J)", cursors: [['tossK', BLUE], ['tossW']], label: "Energía cinética y trabajo de la gravedad contra el tiempo",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "trabajo de la gravedad"] }] })}</div>
      <p class="hintline">Flechas: <b>v</b> ${SC.toss.v * 100} cm por m/s, <i>F</i><sub>g</sub> ${SC.toss.F * 100} cm/N. Barras: ${SC.toss.E * 100} cm/J.</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "Hacia arriba contra la gravedad, hacia abajo a su favor",
  },
  {
    kicker: '4.2', title: "Fuerzas que no realizan trabajo", sub: "perpendicular al movimiento",
    body: `
      <p class="lede">Una fuerza a 90° del desplazamiento no realiza trabajo, porque cos 90° = 0. Puede cambiar la dirección del movimiento, pero nunca la rapidez.</p>
      <p>Una pelota de ${f(M.WHIRL.m)} kg atada a una cuerda de ${f(M.WHIRL.r, 1)} m gira sobre una mesa lisa a ${f(M.WHIRL.v, 1)} m/s. La cuerda la jala hacia el centro con <i>T</i> = ${f(M.WHIRL.T, 1)} N, siempre perpendicular a su velocidad. Su energía cinética se mantiene en ${f(M.WHIRL.K)} J.</p>
      <p>Un satélite en órbita circular es igual: la gravedad apunta hacia el planeta, perpendicular a la velocidad, así que no realiza trabajo sobre él. Lo mismo ocurre con la fuerza normal sobre un piso horizontal.</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "ángulo θ (°)", ylabel: "trabajo de 10 N a lo largo de 1 m (J)", label: "Trabajo contra ángulo",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "cero a 90°", 8, -8]] })}</div>
      <p class="hintline">Haz clic en la pelota para ver momentos anteriores. <b>v</b>: ${SC.whirl.v * 100} cm por m/s; <i>T</i>: ${SC.whirl.F * 100} cm/N.</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Tensión perpendicular a la velocidad",
  },
  {
    kicker: '4.3', title: "Energía cinética", sub: "el teorema del trabajo y la energía",
    body: `
      <p class="lede">La <b>energía cinética</b> es la energía del movimiento, ${tex.inline(String.raw`K = \tfrac12 mv^2`)}. Es un escalar, se mide en joules y nunca es negativa.</p>
      <p>El <b>teorema trabajo–energía</b>: el trabajo neto es igual al cambio en la energía cinética.</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>El camino empuja este auto de ${M.CAR.m} kg hacia adelante con ${f(M.CAR.F / 1000, 1)} kN (sin considerar la resistencia del aire). Después de ${f(M.car(M.CAR.run).x)} m ha realizado ${f(M.car(M.CAR.run).Wnet / 1000)} kJ de trabajo, y el auto se mueve a ${f(M.car(M.CAR.run).v, 1)} m/s: ${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}. Las dos barras crecen juntas.</p>
      <div class="charts">${chart({ ...R.car, xlabel: "distancia (m)", ylabel: "K = W_neto (kJ)", cursors: [['car', BLUE]], label: "Energía cinética contra distancia",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "pendiente = F = 3.0 kN"] }] })}</div>
      <p class="hintline">Haz clic en el auto: el peso y la fuerza normal no realizan trabajo. Flechas: 25 cm por kN. Barras: 7.5 cm por kJ.</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Entra trabajo neto, sale energía cinética",
  },
  {
    kicker: '4.4', title: "Energía potencial gravitacional", sub: "energía de la altura",
    body: `
      <p class="lede">La <b>energía potencial</b> es energía almacenada que depende de la posición. Cerca de la superficie terrestre</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>con Δ<i>y</i> medido desde donde elijas que <i>U</i><sub>g</sub> = 0. Es igual al trabajo mínimo necesario para elevar el objeto hasta ahí contra la gravedad.</p>
      <p>Esta pelota de ${f(M.DROP.m)} kg se suelta desde ${f(M.DROP.h, 1)} m: <i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J, <i>K</i> = 0. Al caer, <i>U</i><sub>g</sub> se convierte en <i>K</i>; justo antes de tocar el suelo <i>K</i> = ${f(M.DROP.E, 1)} J, así que <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s. Si se suelta desde cierta altura, <i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>.</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "altura sobre el suelo (m)", ylabel: "energía (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "Energía potencial y cinética contra la altura",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">Haz clic en la pelota para mover el cero. Barras: ${SC.drop.E * 100} cm por joule.</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "La altura se convierte en rapidez",
  },
  {
    kicker: '4.5', title: "Energía potencial elástica", sub: "Ley de Hooke",
    body: `
      <p class="lede">Un resorte empuja de regreso hacia su longitud natural, con más fuerza cuanto más se comprime o se estira.</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>opuesta a Δx; <i>k</i> en N/m</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>energía almacenada</td></tr></table>
      <p>Con <i>k</i> = ${M.SPRING.k} N/m, el bloque de ${f(M.SPRING.m, 1)} kg (<i>K</i> = ${f(M.SPRING.E, 1)} J) se detiene en Δ<i>x</i> = ${f(XS)} m: los ${f(M.SPRING.E, 1)} J se almacenan y luego se devuelven. El trabajo es el <b>área bajo una gráfica de fuerza contra desplazamiento</b>; bajo <i>kx</i> es un triángulo, ${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)}.</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "compresión Δx (m)", ylabel: "fuerza del resorte (N)", cursors: [['spring']], label: "Fuerza del resorte contra compresión, con el área sombreada igual a la energía almacenada",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">Sin fricción. Flechas: ${SC.spring.F * 100} cm/N. Barras: ${SC.spring.E * 100} cm/J.</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Comprimir un resorte",
  },
  {
    kicker: "4.6 · AP Physics C", title: "Trabajo de una fuerza variable", sub: "el área bajo F(x)",
    body: `
      <p class="lede">Cuando la fuerza cambia a lo largo del recorrido, divide la trayectoria en franjas delgadas, suma <i>F</i>Δ<i>x</i> de cada una y deja que las franjas se hagan más pequeñas. La suma se convierte en el <b>área bajo la gráfica de F(x)</b>:</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>Una caja de ${f(M.PUSH.m, 1)} kg sobre un piso liso recibe ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)}, ${M.PUSH.F0} N que disminuyen hasta 0 en <i>L</i> = ${f(M.PUSH.L, 1)} m. Al integrar, ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)}, todo como energía cinética.</p>
      <div class="charts">${chart({ ...R.push, xlabel: "posición x (m)", ylabel: "empuje F(x) (N)", cursors: [['push']], label: "Empuje contra posición, con el área hasta la caja sombreada y seis franjas marcadas",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">6 franjas (punteadas) ${f(M.pushStrips(6))} J; 64 franjas ${f(M.pushStrips(64), 3)} J. ${SC.push.F * 100} cm/N.</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "El trabajo es el área bajo F(x)",
  },
  {
    kicker: '4.7', title: "Conservación de la energía", sub: "la energía mecánica permanece constante",
    body: `
      <p class="lede">La energía mecánica, <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub>, se mantiene igual cuando no hay fricción ni resistencia del aire.</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>Una plomada de ${f(M.PEND.m, 1)} kg en una cuerda de ${f(M.PEND.L, 1)} m, se suelta a ${M.PEND.deg0}°. En los extremos todo es <i>U</i><sub>g</sub>, ${f(M.PEND.E)} J. En el punto más bajo todo es <i>K</i>, a ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s. La cuerda jala perpendicular al movimiento y no realiza trabajo. Consejo: busca primero los términos que valen cero (<i>v</i> = 0 en los extremos, Δ<i>y</i> = 0 en el punto más bajo).</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">Haz clic en la plomada para separar su peso. Flechas: ${SC.pendulum.F * 100} cm/N. Barras: ${SC.pendulum.E * 100} cm/J.</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K y U se intercambian",
  },
  {
    kicker: "4.8 · AP Physics C", title: "La fuerza a partir de la energía potencial", sub: "menos la pendiente de U",
    body: `
      <p class="lede">Como ${tex.inline(String.raw`dW = F\,dx = -dU`)}, una fuerza conservativa es <b>menos la pendiente</b> de <i>U</i>(<i>x</i>): apunta cuesta abajo y es cero donde <i>U</i> es plana.</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>Una cuenta de ${f(M.BEAD.m)} kg en un alambre liso, con <i>x</i> medida a lo largo de él: <i>U</i> = <i>mgh</i>(<i>x</i>).</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "x a lo largo del alambre (m)", ylabel: "U (J) y su tangente", cursors: [['beadU']], label: "Energía potencial a lo largo del alambre, con la tangente en la cuenta",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "x a lo largo del alambre (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "Fuerza a lo largo del alambre",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">Haz clic en la cuenta para ver la tangente. ${SC.bead.F * 100} cm/N.</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "Cuesta abajo en la gráfica de U",
  },
  {
    kicker: "4.9 · AP Physics C", title: "Diagramas de energía", sub: "puntos de retorno y equilibrio",
    body: `
      <p class="lede">Traza una línea en la energía total <i>E</i>: la distancia sobre <i>U</i>(<i>x</i>) es <i>K</i>. La partícula da vuelta en los <b>puntos de retorno</b>, donde <i>U</i> = <i>E</i>.</p>
      <table class="data eqs"><tr><td>estable</td><td>U mínima, ${tex.inline(String.raw`U'' > 0`)}: F empuja de regreso</td></tr><tr><td>inestable</td><td>U máxima, ${tex.inline(String.raw`U'' < 0`)}: F empuja hacia afuera (cresta)</td></tr><tr><td>neutro</td><td>U plana: sin fuerza (extremo derecho del alambre)</td></tr></table>
      <p>Un átomo ligero unido a uno pesado, con <i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV. Cerca del fondo, un pozo actúa como un resorte, <i>k</i> = <i>U</i>″:</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "separación r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "Energía potencial del enlace con la línea de energía total y los puntos de retorno",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">Dibujado 0.1 nm = 1 m, <i>F</i> ${SC.bond.F * 100} cm/nN, ${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()}× más lento.</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "Una partícula en un pozo",
  },
  {
    kicker: '4.10', title: "Cuando no se conserva", sub: "la fricción convierte energía en calor",
    body: `
      <p class="lede">La fricción y la resistencia del aire son fuerzas <b>resistivas</b>. Apuntan contra el movimiento, así que su trabajo siempre es negativo. La energía mecánica que quitan se convierte en energía térmica.</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>El bloque de ${f(M.SLIDE.m, 1)} kg se desliza sobre un piso rugoso a ${f(M.SLIDE.v0, 1)} m/s. Con μ<sub>k</sub> = ${f(M.SLIDE.mu)}, la fricción es <i>f</i> = μ<sub>k</sub><i>mg</i> = ${f(M.SLIDE.f)} N. Se detiene después de ${f(M.SLIDE.d)} m: |<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J, toda su <i>K</i>. <i>E</i><sub>mec</sub> baja a cero; el total, incluido el calor, nunca cambia.</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "distancia deslizada (m)", ylabel: "energía (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "Energía cinética y térmica contra la distancia",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">Haz clic en el bloque. Flechas: ${SC.slide.F * 100} cm/N. Barras: ${SC.slide.E * 100} cm/J.</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "La energía cinética se vuelve calor",
  },
  {
    kicker: '4.11', title: "Potencia", sub: "qué tan rápido se realiza el trabajo",
    body: `
      <p class="lede">La <b>potencia</b> es la rapidez con que se realiza trabajo, o con que la energía pasa de una forma a otra. Se mide en watts: 1 W = 1 J/s, y 1 caballo de fuerza = ${M.HP} W.</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>Las dos cajas de ${M.LIFT.m} kg suben ${f(M.LIFT.h, 1)} m a rapidez constante, así que cada cuerda jala con <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N y realiza ${f(M.LIFT.work, 0)} J. La rápida tarda ${f(M.LIFT.tFast, 1)} s: ${f(M.LIFT.Pfast, 0)} W. La lenta tarda ${f(M.LIFT.tSlow, 1)} s: ${f(M.LIFT.Pslow, 0)} W. Mismo trabajo, el doble de potencia. Si te dan rapideces y tiempos, ${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} suele ser lo más rápido.</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "tiempo (s)", ylabel: "trabajo realizado (J)", cursors: [['liftF'], ['liftS']], label: "Trabajo contra tiempo, rápido y lento",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "rápido: pendiente 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "lento: 49 W"] }] })}</div>
      <p class="hintline">Se ignora el breve arranque y frenado. Flechas: ${SC.lift.F * 100} cm por newton.</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "El mismo trabajo en la mitad del tiempo",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `El jalón se separa en dos partes (gris). <i>F</i> cos θ está a lo largo del desplazamiento y realiza todo el trabajo. <i>F</i> sen θ apunta directo hacia arriba, a 90° del movimiento, y no realiza trabajo: solo hace que el piso empuje menos hacia arriba. El trabajo de la cuerda es igual a la energía cinética de la caja, porque nada más realiza trabajo.`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ (a lo largo de Δx)", `${f(M.PULL.Fx)} N`], ["F sen θ (transversal)", `${f(M.PULL.Fy)} N, sin trabajo`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `Observa el ángulo entre el peso y la velocidad. Al subir son opuestos (180°): el trabajo de la gravedad es negativo y la barra de K se reduce. Al bajar coinciden (0°): el trabajo es positivo y K vuelve a crecer. En cada instante K = K<sub>0</sub> + W<sub>g</sub>.`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["W de la gravedad hasta ahora", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `Momentos anteriores, separados un cuarto de vuelta: en cada uno, la tensión (hacia la clavija) y la velocidad (a lo largo del círculo) forman 90°. En cualquier paso pequeño el desplazamiento va a lo largo de <b>v</b>, así que T·Δx·cos 90° = 0. El peso y el empuje de la mesa son verticales y tampoco realizan trabajo.`,
    facts: () => [["tensión T", `${f(M.WHIRL.T)} N`], ["ángulo entre T y v", '90°'], ["trabajo de T", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s, constante`], ['K', `${f(M.WHIRL.K)} J, constante`]] },
  car: { text: `El peso y la fuerza normal son verticales, a 90° del movimiento, así que no realizan trabajo y se descartan. La única fuerza a lo largo de Δx es el empuje del camino, y también es la fuerza neta (roja). Su trabajo, F·Δx, es todo el cambio de energía cinética.`,
    facts: s => { const r = M.car(s.car.t); return [["F (camino, hacia adelante)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_neto = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `Si subes el cero a ${f(M.DROP.ref2, 1)} m, todos los valores de U<sub>g</sub> bajan mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J. Por debajo del nuevo cero, U<sub>g</sub> es negativa. Pero el <i>cambio</i> de U<sub>g</sub> durante la caída es el mismo, así que la rapidez que predices es la misma. Elige el cero que haga más fácil la aritmética.`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g, cero en el suelo", `${f(r.U)} J`], [`U_g, cero en ${f(M.DROP.ref2, 1)} m`, `${f(m * (r.y - M.DROP.ref2))} J`], ["ΔU_g desde que se soltó", `${f(r.U - M.DROP.E)} J de las dos formas`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `La flecha gris es la compresión Δx, medida desde la longitud natural del resorte. La fuerza del resorte F<sub>s</sub> = −kΔx apunta al otro lado. Al frenarse el bloque, su barra de K se vacía en la barra de U<sub>s</sub>; con la compresión máxima todo es U<sub>s</sub>. El total nunca cambia.`,
    facts: s => { const r = M.spring(s.spring.t); return [["compresión Δx", `${f(r.x, 3)} m`], ["F_s = −kΔx", `${f(r.F)} N`], ["U_s = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_s", `${f(r.K + r.U)} J`]]; } },
  push: { text: `El área bajo F(x) se divide en ${6} franjas. Cada una es F(x<sub>i</sub>)·Δx, el trabajo en un paso corto donde el empuje casi no cambia. Su suma, ${f(M.pushStrips(6))} J, ya se acerca a la integral, ${f(M.PUSH.W)} J; con franjas más delgadas se cierra la diferencia. El piso es plano y liso, así que el peso y la normal no realizan trabajo y toda el área es energía cinética.`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["W = ∫F dx hasta ahora", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["suma de 6 franjas, empuje completo", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `La línea punteada es la tangente al alambre. La gravedad se separa en una parte a lo largo del alambre, mg sin θ, y otra perpendicular, que absorbe el empuje del alambre. Como U = mgh y dh/dx = sin θ a lo largo del alambre, la parte a lo largo de él es exactamente −dU/dx. En el fondo del valle y en la cima de la loma la tangente es horizontal: no hay fuerza, hay equilibrio.`,
    facts: s => { const r = M.bead(s.bead.t); return [["x a lo largo del alambre", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx (pendiente)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `El enlace es un modelo de Lennard-Jones, U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶], r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm; el átomo pesado casi no se mueve. Los fantasmas marcan los puntos de retorno, donde U = E y el átomo se detiene. La parábola azul punteada es ½k(r − r<sub>0</sub>)² con k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m: ajusta el fondo del pozo, por eso las vibraciones pequeñas son armónicas simples con ω² = U″/m. Más arriba el pozo real es asimétrico, empinado por dentro y suave por fuera, así que esta oscilación es más lenta y pasa más tiempo estirada.`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T pequeña / este vaivén", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `El peso se separa en mg sin θ, a lo largo de la trayectoria, y mg cos θ, a lo largo de la cuerda. Solo mg sin θ realiza trabajo: frena la masa al subir y la acelera al bajar. La tensión y mg cos θ son perpendiculares al movimiento y no realizan trabajo, por eso K + U<sub>g</sub> se mantiene constante.`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["ángulo θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sen θ (a lo largo de la trayectoria)", `${f(r.Ftan)} N`], ["tensión T", `${f(r.T)} N, sin trabajo`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `El peso y la fuerza normal no realizan trabajo y se descartan. La fricción es la única fuerza a lo largo del movimiento y apunta hacia atrás: θ = 180°, así que su trabajo es −f·Δx. Ese trabajo negativo es justo la energía cinética perdida, que reaparece como calor en el bloque y el piso.`,
    facts: s => { const r = M.slide(s.slide.t); return [["fricción f = μk mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_f = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["energía térmica", `${f(r.Eth)} J`], ["K + térmica", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `Las flechas grises son la subida Δy de cada caja. A rapidez constante, la tensión de la cuerda iguala al peso, así que cada cuerda realiza W = mgΔy. Alturas iguales significan trabajo igual; la caja más rápida llega en la mitad del tiempo, así que su cuerda entrega el doble de potencia.`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["rápido: trabajo hasta ahora", `${f(a.W, 0)} J, P ${f(a.P, 0)} W`], ["lento: trabajo hasta ahora", `${f(b.W, 0)} J, P ${f(b.P, 0)} W`], ["P = Fv (rápido)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};

// Chapter 5, page by page (after the AP Physics 1 organizer, Unit 6). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, F_WALL, F_EGG, EGG_ZOOM, CRASH_SCALE, W_SCALE, W_PLATE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const k = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const cm = s => `${(s * 100).toFixed(0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 140, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const d = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  const paths = series.map(s => (s.fill ? `<path class="area" d="${d(s.pts)}L${sx(s.pts.at(-1)[0]).toFixed(1)},${sy(0).toFixed(1)}L${sx(s.pts[0][0]).toFixed(1)},${sy(0).toFixed(1)}Z"/>` : '') +
    `<path class="${s.cls || 'curve'}" d="${d(s.pts)}"/>` + (s.tag ? `<text class="lab${s.cls === 'total' ? ' blue' : ''}" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.tag[3] ? ' text-anchor="end"' : ''}>${s.tag[2]}</text>` : '')).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const samples = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// collision pages: momentum of each cart and the total, against time
export const COLL_T = { y0: -3, y1: 7 };
const momChart = (c, key, tags) => chart({
  x0: 0, x1: c.run, ...COLL_T, xlabel: "tiempo (s)", ylabel: "cantidad de movimiento (kg·m/s)", cursors: [key], label: "Cantidad de movimiento de cada carrito y total contra el tiempo",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P, total", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th><i>P</i> total</th><th><i>KE</i></th></tr>
    <tr><td>antes</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>después</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vectores de cantidad de movimiento sumados punta con cola">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_auto ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_camión ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · este → norte ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "altura (m)", cursors: ['shell'], label: "Trayectorias del casco, sus dos mitades y el centro de masa",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "centro de masa"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "mitad trasera", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "mitad delantera"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "x a lo largo de la varilla (m)", ylabel: "λ (kg/m) y x·λ (kg)", cursors: ['rodL', 'rodM'], label: "Densidad lineal y su momento a lo largo de la varilla; se marca el punto de equilibrio",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ: área = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ: área = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "número de franjas n", ylabel: "suma de franjas ÷ exacto", label: "Estimaciones del centro de masa por suma de franjas que se acercan a la integral al crecer n",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "arriba: triángulo", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "abajo: semicírculo", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "la integral", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Cantidad de movimiento", sub: "qué tan difícil es detenerlo",
    body: `
      <p class="lede">La <b>cantidad de movimiento</b> mide qué tan difícil es detener un objeto en movimiento: su masa por su velocidad, un vector en kg·m/s.</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>Una pelota ligera y rápida y un carrito pesado y lento pueden tener la misma cantidad de movimiento:</p>
      <table class="data">
        <tr><th></th><th>masa</th><th>velocidad</th><th>cantidad de movimiento</th><th>KE</th></tr>
        <tr><td>pelota</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>carrito</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>Pero no tienen la misma energía cinética: ${tex.inline(String.raw`K = \frac{p^2}{2m}`)}, así que el más ligero tiene más. Un cambio en la cantidad de movimiento es Δ<i>p</i> = <i>m</i>Δ<i>v</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "velocidad (m/s)", ylabel: "cantidad de movimiento (kg·m/s)", label: "Cantidad de movimiento contra velocidad para 0.5 kg y 2 kg",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">Flechas de cantidad de movimiento: ${cm(P_SCALE)} por kg·m/s. Haz clic para sumar velocidades.</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "Misma p, distintas m y v",
  },
  {
    kicker: '5.1', title: "Impulso", sub: "una fuerza durante un tiempo",
    body: `
      <p class="lede">Empuja un objeto durante un tiempo y su cantidad de movimiento cambia. La fuerza por el tiempo es el <b>impulso</b>.</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>La pelota de ${f(Wl.m, 1)} kg llega a +${f(Wl.v, 1)} m/s y sale a −${f(Wl.v, 1)} m/s: Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s, el doble de su cantidad de movimiento, porque debe detenerse <i>y</i> regresar.</p>
      <p>El empuje de la pared sube y baja durante ${f(Wl.tau, 2)} s, con un pico de ${f(Wl.Fpk, 0)} N. El <b>área bajo la gráfica fuerza–tiempo</b> es el impulso, ${f(Wl.J, 1)} N·s: lo mismo que una fuerza constante de ${f(Wl.Favg, 0)} N durante ${f(Wl.tau, 2)} s. Apunta en el sentido de la fuerza, alejándose de la pared.</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "tiempo (s)", ylabel: "empuje de la pared (N)", cursors: ['wall'], label: "Fuerza sobre la pelota contra el tiempo; el área sombreada es el impulso",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `área = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C: para una fuerza variable, el impulso es la integral ${tex.inline(String.raw`J = \int F\,dt`)}. Para este pulso:</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">${M.SLOW_HIT}× la rapidez. Fuerza ${cm(F_WALL)} por newton. Haz clic para ver Δp.</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "El empuje de la pared invierte el movimiento de la pelota",
  },
  {
    kicker: '5.2', title: "Menos fuerza", sub: "el mismo Δp, en más tiempo",
    body: `
      <p class="lede">Dos huevos caen ${f(Eg.h * 100, 0)} cm y llegan a ${f(Eg.v0, 1)} m/s. Cada uno debe perder ${f(Eg.J, 2)} kg·m/s, así que ambos necesitan el mismo impulso.</p>
      <p>La almohada cede y tarda ${f(Eg.tauSoft, 2)} s; el piso tarda ${f(Eg.tauHard, 2)} s. <i>F</i>Δ<i>t</i> es fijo, así que seis veces menos tiempo significa seis veces más fuerza:</p>
      <table class="data">
        <tr><th></th><th>tiempo de frenado</th><th>fuerza neta promedio</th><th>pico</th></tr>
        <tr><td>almohada</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>piso</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "tiempo después de caer (s)", ylabel: "fuerza neta (N)", cursors: ['eggS', 'eggH'], label: "Dos pulsos de fuerza con la misma área",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "piso: misma área"] }] })}</div>
      <p>Las bolsas de aire, las zonas de deformación y las rodillas flexionadas no pueden cambiar Δ<i>p</i>; alargan Δ<i>t</i>.</p>
      <p class="hintline">Dibujado a ${EGG_ZOOM}× el tamaño real y a ${M.SLOW_HIT}× la rapidez. Rojo: fuerza neta, ${cm(F_EGG * EGG_ZOOM)} por newton. Haz clic para comparar.</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "El mismo Δp, distribuido en más tiempo",
  },
  {
    kicker: '5.3', title: "Conservación", sub: "carritos que se pegan",
    body: `
      <p class="lede">Trata los dos carritos como un solo <b>sistema cerrado</b>, sin fuerza externa neta. Su cantidad de movimiento total no puede cambiar.</p>
      <p>Los carritos se dan impulsos iguales y opuestos: lo que uno pierde, el otro lo gana.</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.m1, 1)} kg a ${f(S.u1, 1)} m/s choca con ${f(S.m2, 1)} kg a ${f(S.u2, 1)} m/s. Quedan pegados a ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)}. <b>Perfectamente inelástico</b>: la KE se pierde en calor, sonido y abolladuras.</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">Azul: <i>P</i> total. Disco: centro de masa. Haz clic para comparar.</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔKE < 0",
  },
  {
    kicker: '5.4', title: "Colisiones elásticas", sub: "carritos que rebotan",
    body: `
      <p class="lede">Si los carritos rebotan y no se pierde energía, la colisión es <b>elástica</b>: se conservan la cantidad de movimiento <i>y</i> la energía cinética.</p>
      <p>${f(B.m1, 1)} kg a ${f(B.u1, 1)} m/s golpea a ${f(B.m2, 1)} kg en reposo. Dos incógnitas, dos ecuaciones:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>Entonces <i>v</i>₁′ = ${f(B.v1, 1)} m/s y <i>v</i>₂′ = ${f(B.v2, 1)} m/s. Impulsos iguales y opuestos de ${f(B.m2 * B.v2, 1)} N·s: la masa menor recibe el mayor Δ<i>v</i>.</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0, ΔKE = 0",
  },
  {
    kicker: '5.5', title: "Explosiones", sub: "se separan desde el reposo",
    body: `      <p class="lede">Dos carritos están juntos y en reposo; se suelta un resorte colocado entre ellos. La cantidad de movimiento total era cero, así que sigue siendo cero.</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p>Con <i>v</i> = 0, las dos cantidades de movimiento son iguales y opuestas, así que el carrito de ${f(X.m1, 1)} kg se mueve tres veces más rápido que el de ${f(X.m2, 1)} kg. Los ${f(X.Q, 1)} J del resorte se convierten en energía cinética: la EC <i>aumenta</i>.</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>colisión</th><th>Δ<i>p</i></th><th>Δ<i>EC</i></th><th>pista</th></tr>
        <tr><td>inelástica</td><td>0</td><td>&lt; 0</td><td>se pierde EC; más si quedan unidos</td></tr>
        <tr><td>elástica</td><td>0</td><td>0</td><td>rebotan, no se pierde nada</td></tr>
        <tr><td>explosión</td><td>0</td><td>&gt; 0</td><td>empiezan juntos, salen disparados</td></tr>
      </table>
      <p class="hintline">El centro de masa se queda quieto. Haz clic para ver el antes y el después.</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0, ΔKE > 0",
  },
  {
    kicker: '5.6', title: "Péndulo balístico", sub: "primero cantidad de movimiento, luego energía",
    body: `      <p class="lede">Un trozo de plastilina de ${f(Pd.m, 1)} kg a ${f(Pd.u, 0)} m/s se incrusta en un bloque de ${f(Pd.M, 1)} kg colgado de una cuerda de ${f(Pd.L, 1)} m, y el bloque sube oscilando. Dos pasos, dos leyes:</p>
      <table class="data">
        <tr><th>paso</th><th>ley</th><th>aquí</th></tr>
        <tr><td>el choque</td><td>${tex.inline(String.raw`\Delta p = 0`)}: ${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>la oscilación</td><td>${tex.inline(String.raw`\Delta E = 0`)}: ${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>La energía no se conserva en el choque (${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J), y la cantidad de movimiento no se conserva en la oscilación (la cuerda y la gravedad son fuerzas externas). Con Δ<i>y</i> = <i>L</i>(1 − cos θ), θ = ${deg(Pd.theta)}°:</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "tiempo después del impacto (s)", ylabel: "energía (J)", cursors: ['pendK', 'pendU'], label: "Energía cinética y potencial durante la oscilación",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">Haz clic para marcar Δy, L y θ, y otras formas de hallar v′.</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "En el impacto Δp = 0, en la oscilación ΔE = 0",
  },
  {
    kicker: '5.7', title: "Dos dimensiones", sub: "un choque en un crucero",
    body: `      <p class="lede">Un auto de ${k(C.m1)} kg que va al este a ${f(C.v1, 0)} m/s y un camión de ${k(C.m2)} kg que va al norte a ${f(C.v2, 0)} m/s chocan y quedan unidos. La cantidad de movimiento se conserva en cada dirección por separado.</p>
      <table class="data">
        <tr><th>este (<i>x</i>)</th><th>norte (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>Suma las cantidades de movimiento punta con cola: ${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s, así que ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)}, ${C.angle.toFixed(1)}° al norte del este. Nunca sumes las rapideces.</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">Flechas aquí: ${cm(CRASH_SCALE)} por 1000 kg·m/s. Haz clic para sumarlas punta con cola.</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_auto + p_camión = P",
  },
  {
    kicker: '5.8', title: "Centro de masa", sub: "sigue su camino como si nada hubiera pasado",
    body: `      <p class="lede">El <b>centro de masa</b> es la posición promedio de un sistema, ponderada por la masa. Los empujes internos no pueden cambiar cómo se mueve: en las páginas de los carritos pasaba en línea recta a través de cada colisión.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>Un proyectil de ${f(Sh.m, 1)} kg se dispara a ${f(Sh.v0, 0)} m/s, ${Sh.deg}° hacia arriba, y estalla en dos mitades iguales en el punto más alto. La mitad trasera queda en reposo y cae hasta ${tex.inline(String.raw`\frac{R}{2}`)}. La mitad delantera se lleva toda la cantidad de movimiento, ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)}, y cae en ${tex.inline(String.raw`\frac{3R}{2}`)}. El centro de masa cae en <i>R</i> = ${f(Sh.R)} m, como si nunca hubiera estallado.</p>
      <div class="charts">${shellChart}</div>
      <p>Consejo: los dos fragmentos siempre reciben impulsos iguales y opuestos, así que el más ligero tiene el mayor Δ<i>v</i>.</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "El centro de masa cae en R",
  },
  {
    kicker: "5.9 · AP Physics C", title: "Cuerpos sólidos", sub: "centro de masa por integración",
    body: `      <p class="lede">Corta una varilla sólida en trozos ${tex.inline(String.raw`dm = \lambda\,dx`)} (λ: masa por metro), pondera cada uno según dónde está e integra.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>varilla de ${f(Rd.L, 1)} m</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)}, λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>Divide entre ${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)}: ${tex.inline(String.raw`\frac{2L}{3}`)}, más allá de la mitad. Cada varilla se equilibra sobre un filo en su <i>x</i><sub>cm</sub>, donde el torque neto ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)}.</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">Más oscuro = más denso. Haz clic para cortar (${cm(W_SCALE)} por N).</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "En equilibrio en x_cm",
  },
  {
    kicker: "5.10 · AP Physics C", title: "Placas", sub: "franja por franja",
    body: `      <p class="lede">Corta una placa (σ = ${f(M.SIGMA, 1)} kg/m²) en tiras paralelas a un borde. Una tira a una distancia <i>u</i> del borde, con ancho <i>w</i>(<i>u</i>), tiene ${tex.inline(String.raw`dm = \sigma w\,du`)}.</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>placa</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>triángulo, <i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>semicírculo, <i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>÷ área ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)}. El triángulo es la varilla de la página anterior puesta de lado: desde el vértice, sus tiras se ensanchan como ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)}. Las sumas de tiras se van acercando:</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">Los alfileres marcan los centros de masa. Haz clic para separar las tiras (${cm(W_PLATE)} por N).</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "Partes y huecos", sub: "suma las piezas, resta los huecos",
    body: `      <p class="lede">Para un cuerpo formado por piezas simples, coloca la masa de cada pieza en su propio centro de masa y suma. Un hueco es una pieza de masa negativa.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L, desde su esquina interior</th><th>masa</th><th>(<i>x</i>, <i>y</i>), m</th></tr>
        <tr><td>brazo A, ${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>brazo B, ${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>la L</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>Ese punto está en el hueco, no sobre la L. Como un anillo o un bumerán, no puede equilibrarse sobre un alfiler, pero colgada de una cuerda gira hasta que su centro de masa queda justo debajo del nudo.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>Un cuadrado de ${f(Ho.s, 1)} m (${f(Ho.mFull)} kg) pierde un tapón de radio ${f(Ho.r, 1)} m (${f(Ho.mPlug)} kg) en ${xy(Ho.c)}: ${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)}, a ${f(Math.hypot(...Ho.cm) * 100, 1)} cm del centro, alejándose del hueco.</p>
      <p class="hintline">Haz clic para separar la L y sacar el tapón.</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "Fuera del material",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["P total", `${f(r.P)} kg·m/s`], ["energía cinética", `${f(r.K)} J`], ["velocidad del centro de masa", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `Las flechas grises son las velocidades: la de la pelota es cuatro veces más larga. Las flechas negras de cantidad de movimiento tienen la misma longitud, porque el carrito tiene cuatro veces más masa. La cantidad de movimiento combina masa y velocidad.`,
    facts: () => [["pelota: 0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["carrito: 2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["EC de la pelota = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["EC del carrito = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `Cantidad de movimiento antes (derecha) y después (izquierda). El cambio Δp = p<sub>después</sub> − p<sub>antes</sub> es el doble de largo que cualquiera de ellas y apunta alejándose de la pared, en el mismo sentido que el empuje de la pared. Ese cambio es el impulso.`,
    facts: s => { const w = M.wall(s.wall.t); return [["p antes", `+${f(Wl.m * Wl.v)} kg·m/s`], ["p después", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["tiempo de contacto", `${f(Wl.tau)} s`], ["fuerza ahora", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `Las flechas grises son los dos impulsos: idénticos, porque ambos huevos pierden la misma cantidad de movimiento. Lo que cambia es cuánto tarda, y por tanto qué tan fuerte tiene que ser el empuje.`,
    facts: () => [["impulso, cada uno", `${f(Eg.J, 3)} N·s`], ["almohada: J / Δt", `${f(Eg.J / Eg.tauSoft)} N durante ${f(Eg.tauSoft)} s`], ["piso: J / Δt", `${f(Eg.J / Eg.tauHard)} N durante ${f(Eg.tauHard)} s`], ["razón de fuerzas", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `Arriba, las cantidades de movimiento antes y después, colocadas punta con cola. Cada fila suma el mismo total azul. La cantidad de movimiento del carrito 2 incluso cambia de signo; el total no cambia en absoluto.`, facts: collFacts(S) },
  bounce: { text: `Antes: toda la cantidad de movimiento está en el carrito 1. Después: la del carrito 1 es negativa y la del carrito 2 es mayor que el total. Punta con cola, ambas filas siguen sumando la misma flecha azul.`, facts: collFacts(B) },
  burst: { text: `Antes: nada. Después: dos flechas iguales y opuestas que suman cero. La cantidad de movimiento total es cero todo el tiempo, así que el centro de masa nunca se mueve.`, facts: collFacts(X) },
  pend: { text: `Las líneas punteadas marcan la parte baja y la alta de la oscilación, separadas Δy. Del triángulo, cos θ = (L − Δy)/L, así que Δy = L(1 − cos θ). Otras formas de hallar v′ tras un choque: el bloque se desliza hasta detenerse en un piso rugoso, v′ = √(2μ<sub>k</sub>gΔx); comprime un resorte, v′ = √(kΔx²/(m+M)); sale volando de una mesa, v′ = Δx/√(2Δy/g).`,
    facts: s => { const q = M.pend(s.pend.t); return [["v′ después del golpe", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["θ máx", `${deg(Pd.theta)}°`], ["ángulo ahora", `${deg(q.th)}°`], ["EC + Ug ahora", `${f(q.K + q.U)} J`], ["una bala de 10 g en 2.0 kg, mismo θ", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `La cantidad de movimiento del auto apunta al este; la del camión, al norte. Colocadas punta con cola forman un triángulo rectángulo; la hipotenusa azul es el total, que los restos se llevan a ${C.angle.toFixed(1)}° al norte del este.`,
    facts: () => [["p del auto (este)", `${k(C.px)} kg·m/s`], ["p del camión (norte)", `${k(C.py)} kg·m/s`], ["P total", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `${C.angle.toFixed(1)}° al norte del este`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `La gravedad, una fuerza externa, curva la trayectoria de todos, así que la cantidad de movimiento vertical sigue cambiando. El estallido es interno: en ese instante la cantidad de movimiento total (azul) es la misma antes y después, y ahora toda está en la mitad delantera.`,
    facts: s => { const q = M.shell(s.shell.t); return [["x del centro de masa", `${f(q.cm[0])} m`], ["antes de la explosión: m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["después: (m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["cae en", `${f(Sh.R / 2)} m y ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `Cada rebanada se dibuja en su propio centro de masa con su peso d<i>m</i>·<i>g</i> (${cm(W_SCALE)} por newton). En la varilla uniforme los diez pesos son iguales; en la otra crecen con <i>x</i>, así que pocas rebanadas más pesadas a la derecha equilibran muchas más ligeras a la izquierda. Respecto al filo, los torques de ambos lados son iguales.`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["uniforme: cada rebanada", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L: primera y última rebanada", `${f(sl[0].dm, 3)} kg, ${f(sl.at(-1).dm, 3)} kg`], ["x_cm, uniforme / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["torca de las rebanadas de la izquierda", `${f(L, 3)} N·m`], ["torca de las rebanadas de la derecha", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `Ocho tiras en cada una, cada una dibujada en su propio centro de masa con su peso (${cm(W_PLATE)} por newton). Las tiras anchas cerca de la base o del diámetro son las más pesadas, por eso el punto de equilibrio queda más cerca de ese borde que de la punta lejana.`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["triángulo: M = σbh/2", `${f(Tr.M)} kg`], ["triángulo: franja más pesada / más ligera", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["semicírculo: M = σπR²/2", `${f(Se.M)} kg`], ["semicírculo: franja más pesada / más ligera", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["8 rectángulos: triángulo, semicírculo", `${f(M.stripSum(M.triW, Tr.h, 8), 3)}, ${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["las integrales: h/3, 4R/3π", `${f(Tr.ucm, 3)}, ${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `Separado, cada brazo es una masa puntual en su propio centro (los discos pequeños). El centro de masa de la L está sobre la línea que los une, más cerca del brazo más pesado, y se queda en su lugar mientras se separan. Al sacarlo, el tapón es la masa negativa: el centro del cuadrado, el del tapón y el centro de masa de la placa están sobre una misma línea, con el punto de equilibrio del lado opuesto al hueco.`,
    facts: () => [["brazo A", `${f(Ll.pA.m)} kg en ${xy(Ll.pA.c)} m`], ["brazo B", `${f(Ll.pB.m)} kg en ${xy(Ll.pB.c)} m`], ["la L", `${f(Ll.M)} kg en ${xy(Ll.cm)} m`], ["cuadrado completo − tapón", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["x_cm, y_cm de la placa con hueco", `${f(Ho.cm[0], 3)}, ${f(Ho.cm[1], 3)} m`]] },
};

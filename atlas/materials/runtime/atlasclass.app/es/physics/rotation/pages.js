// Chapter 7, page by page (after the AP Physics 1 organizer, Unit 8, with the AP Physics C additions). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, V_SCALE, A_SCALE, F_LIGHT, F_HEAVY, F_SHAPES, RACE_V, F_PAX, F_WRENCH, F_SLIP, P_SCALE, LP_SCALE } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const dg = r => (r * 180 / Math.PI).toFixed(1);
const cm = s => `${(s * 100).toFixed(s * 100 < 1 ? 1 : 0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
const sx = (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false }) {
  const X = x => sx(x, x0, x1), Y = y => sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${X(s.tag[0]) + 4}" y="${Y(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${X(x)}" cy="${Y(y)}" r="3.5"/><text class="ax" x="${X(x) + dx}" y="${Y(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}"/>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${Y(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${Y(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
export const CH = { sx, sy };
const curvePts = (fn, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// race: where the energy goes, a stacked bar per racer
function energyBars() {
  const bw = W - 150 - P.r, rowH = 30, top = 22, mgh = M.RACE.m * M.G * M.RACE.h;
  const rows = M.RACE.list.map((o, i) => {
    const kt = 1 / (1 + o.f), y = top + i * rowH;
    return `<text class="ax" x="${140}" y="${y + 14}" text-anchor="end">${o.name}</text>
      <rect class="bar" x="150" y="${y}" width="${(bw * kt).toFixed(1)}" height="18"/>
      <rect x="${(150 + bw * kt).toFixed(1)}" y="${y}" width="${(bw * (1 - kt)).toFixed(1)}" height="18" fill="${COLOR.mid}"/>
      <text class="ax" x="${155}" y="${y + 13}">${Math.round(kt * 100)}%</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="Proporción de la energía cinética que es de traslación y de rotación en cada competidor">
    <text class="lab" x="150" y="14">mgh = ${f(mgh)} J al llegar abajo →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv² (avanzando)</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω² (girando)</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Rotación", sub: "girar, en el lenguaje del movimiento",
    body: `
      <p class="lede">Todos los puntos de una rueda que gira recorren el mismo <b>ángulo</b> θ (en radianes) en el mismo tiempo. Por eso describimos toda la rueda con ángulos: ${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)} en rad/s, ${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)} en rad/s².</p>
      <p>El sentido antihorario es positivo. Esta rueda acelera a ${f(M.WHEEL.alpha, 1)} rad/s² y luego frena con la misma magnitud. Al acelerar, ω y α tienen el <b>mismo signo</b>; al frenar, signos <b>opuestos</b>. Las ecuaciones de cinemática se conservan con x → θ, v → ω, a → α:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>sin Δθ</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>sin ω</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>sin t</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "tiempo (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "Velocidad angular contra tiempo: sube y luego baja",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">Haz clic en la rueda para ver el ángulo que ha girado.</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "Una rueda que acelera y luego frena",
  },
  {
    kicker: '7.1', title: "Dos ciclistas", sub: "v = rω",
    body: `
      <p class="lede">En un carrusel, ambas personas comparten la misma ω. La que está en el borde recorre un círculo más grande en el mismo tiempo, así que se mueve más rápido: el doble de radio, el doble de rapidez.</p>
      <table class="data">
        <tr><th></th><th>lineal</th><th>angular</th><th>relación</th></tr>
        <tr><td>desplazamiento</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>velocidad</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>aceleración</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>Cada persona también tiene una aceleración centrípeta a<sub>c</sub> = rω² hacia el centro, debida al cambio de dirección.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "tiempo (s)", ylabel: "rapidez v (m/s)", cursors: ['disc1', 'disc2'], label: "Rapidez de los dos ciclistas contra el tiempo",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">Haz clic para separar la aceleración de cada persona. v: ${cm(V_SCALE)} por m/s; a: ${cm(A_SCALE)} por m/s².</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "Dos ciclistas, una misma ω",
  },
  {
    kicker: '7.2', title: "Torque", sub: "lo que hace que las cosas giren",
    body: `
      <p class="lede">Un empujón hace girar una puerta solo si actúa lejos de la bisagra y no directamente hacia ella. Su efecto de giro es el <b>torque</b>, en N·m:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r va de la bisagra al punto del empujón y φ es el ángulo entre r y F. Solo F sen φ, la parte perpendicular a la puerta, la hace girar.</p>
      <table class="data">
        <tr><th>el mismo empujón de ${f(M.DOOR.F, 0)} N</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "ángulo φ entre r y F (°)", ylabel: "τ (N·m)", label: "Torque contra ángulo del empujón a dos distancias",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">Haz clic en las puertas para dibujar cada brazo de palanca. Flechas: ${cm(F_LIGHT)} por newton.</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "El mismo empujón, tres torques",
  },
  {
    kicker: '7.3', title: "Equilibrio", sub: "sin empuje, no hay giro",
    body: `
      <p class="lede">Un puente de tabla y una caja de ${M.PLANK.m} kg que se desliza despacio sobre él. Para que todo siga en reposo, Σ<i>F</i> = 0 <i>y</i> Στ = 0.</p>
      <p>Calcula los torques respecto al punto con más incógnitas: el apoyo A, donde <i>F</i><sub>A</sub> no tiene brazo de palanca. Antihorario +, horario −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>Luego Σ<i>F</i> = 0 da <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub>. Cuanto más cerca está la caja de un apoyo, más carga soporta ese apoyo.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "posición x de la caja desde A (m)", ylabel: "fuerza de apoyo (N)", cursors: ['plankA', 'plankB'], label: "Fuerzas de apoyo contra la posición de la caja",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">Haz clic en la tabla para ver los torques respecto a A. Flechas: ${cm(F_HEAVY)} por newton.</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `Una tabla de ${M.PLANK.M} kg, una caja de ${M.PLANK.m} kg`,
  },
  {
    kicker: '7.4', title: "La escalera", sub: "¿qué tan inclinada puede estar?",
    body: `
      <p class="lede">Una escalera de ${M.LADDER.m} kg sobre un piso rugoso, recargada en una pared lisa, que solo puede empujar en dirección perpendicular a ella.</p>
      <p>Fuerzas: <i>F</i><sub>N</sub> = mg y <i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>. Torques respecto al pie O, donde dos fuerzas se anulan:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>Cuanto más baja está la escalera, más fricción necesita el pie. La fricción da como máximo μ<sub>s</sub>mg, así que resbala por debajo de ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)}: ${dg(M.LADDER.thMin)}° para μ<sub>s</sub> = ${f(M.LADDER.muS)}, sin importar su masa ni su longitud.</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "ángulo de la escalera θ (°)", ylabel: "fricción necesaria (N)", cursors: ['ladder'], label: "Fricción necesaria contra el ángulo de la escalera",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "máxima fricción disponible"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">mín</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">Haz clic en la escalera para ver los brazos de palanca respecto a O. Flechas: ${cm(F_HEAVY)} por newton.</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "Una escalera sobre un piso rugoso",
  },
  {
    kicker: '7.5', title: "Momento de inercia", sub: "Στ = Iα",
    body: `
      <p class="lede">La segunda ley de Newton para el giro es Στ = Iα. El <b>momento de inercia</b> ${tex.inline(String.raw`I = \sum mr^2`)} hace el papel de la masa, y la masa lejos del eje cuenta más.</p>
      <p>Cada forma tiene ${f(M.SHAPES.M, 1)} kg, radio de ${f(M.SHAPES.R, 1)} m y el mismo jalón de ${f(M.SHAPES.F, 1)} N en una cuerda alrededor de su borde: τ = ${f(M.SHAPES.tau)} N·m.</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "tiempo (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "Velocidad angular del anillo, el disco y la esfera",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">Haz clic en las formas para cortar el disco en anillos. Flechas: ${cm(F_SHAPES)} por newton.</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "El mismo torque, tres formas",
  },
  {
    kicker: "7.6 · AP Physics C", title: "Sumar I", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">Corta un cuerpo en pedazos pequeños dm y suma r² dm de cada uno: ${tex.inline(String.raw`I = \int r^2\,dm`)}. El resultado depende de dónde esté el eje.</p>
      <p>Una varilla uniforme (${f(R0.M, 1)} kg, ${f(R0.L, 1)} m) tiene ${tex.inline(String.raw`\lambda = \frac{M}{L}`)}, así que una rebanada dx tiene dm = λ dx. Un disco son anillos delgados, cada uno con dm = σ·2πr dr (${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>varilla, eje en el centro</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>varilla, eje en el extremo</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>disco, eje en el centro</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "distancia r al eje (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "Contribución a I por metro de varilla contra distancia al eje",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `extremo: área 0→L = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `centro: 2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">Haz clic para separar las rebanadas y los anillos y comparar la suma con la integral.</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "Rebanadas y anillos",
  },
  {
    kicker: "7.7 · AP Physics C", title: "Ejes paralelos", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">Si mueves el eje una distancia d del centro de masa, I aumenta en Md²:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>Articulada en su extremo, ${tex.inline(String.raw`d = \frac{L}{2}`)}: ${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)} (una puerta en sus bisagras: ⅓MW²). Así que el mismo τ = ${f(M.PAX.tau)} N·m la acelera cuatro veces más despacio.</p>
      <table class="data">
        <tr><th>articulada en</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "tiempo (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "Velocidad angular de las dos varillas contra tiempo",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "fija en el extremo"] : [0.75, 2.2, "en el centro"] })) })}</div>
      <p class="hintline">Haz clic en las varillas para ver la distancia d. Flechas: ${cm(F_PAX)} por newton.</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "El mismo empujón, dos ejes",
  },
  {
    kicker: '7.8', title: "Trabajo y potencia", sub: "W = τΔθ, P = τω",
    body: `
      <p class="lede">Un empujón de ${f(WR.F, 0)} N sobre una llave de ${f(WR.r, 2)} m de largo hace girar una tuerca. La mano se mueve a lo largo de un arco s = rΔθ, así que el trabajo que realiza es</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>el equivalente rotacional de W = Fd. La rapidez con que se realiza trabajo es la potencia, equivalente de P = Fv:</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>Aquí τ = ${f(WR.tau, 0)} N·m a una rapidez constante de ${f(WR.w, 1)} rad/s: P = ${f(WR.P, 0)} W, y un movimiento de 120° requiere ${f(M.wrench(9).W, 1)} J. La fricción de la rosca mantiene ω constante, así que este trabajo se vuelve calor, no giro. Sin fricción pasaría a ½Iω².</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "ángulo girado Δθ (rad)", ylabel: "trabajo W (J)", cursors: ['wrench'], label: "Trabajo contra ángulo girado: una línea recta de pendiente τ",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `pendiente = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">Haz clic en la llave para ver el radio y el arco. Flecha ${cm(F_WRENCH)} por newton.</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "Una llave sobre una tuerca",
  },
  {
    kicker: '7.9', title: "Rodamiento", sub: "la carrera por la rampa",
    body: `
      <p class="lede">Una esfera, un disco y un anillo ruedan desde el reposo por una rampa de ${dg(M.RACE.theta)}°, junto a una caja que se desliza sobre hielo. Los objetos que ruedan deben gastar algo de energía en el giro:</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>Con I = fmR² y ${tex.inline(String.raw`\omega = \frac{v}{R}`)}, ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}. La masa y el radio se cancelan; mientras menor sea el factor de forma f, más rápido. Gana la caja, luego la esfera, el disco y el anillo. Al rodar <i>hacia arriba</i> de una colina, la energía de giro da altura extra.</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">Haz clic en los competidores para ver cómo se mueve un disco que rueda. Flechas ${cm(RACE_V)} por m/s.</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "Caja, esfera, disco, anillo",
  },
  {
    kicker: "7.10 · AP Physics C", title: "Deslizamiento y luego rodamiento", sub: "una bola de boliche",
    body: `
      <p class="lede">Una bola de boliche sale de la mano a ${f(B.v0, 1)} m/s sin giro. Su parte inferior derrapa, así que la fricción cinética μ<sub>k</sub>mg actúa hacia atrás: frena la bola y, al actuar en R, la hace girar.</p>
      <table class="data cols">
        <tr><th>avance: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>giro: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>Rueda sin deslizar cuando v = Rω:</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>Con μ<sub>k</sub> = ${f(B.muK, 1)}: t* = ${f(B.tStar)} s y ${f(B.xStar)} m, y después rueda a ${f(B.vf)} m/s. ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J se convirtieron en calor.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "tiempo (s)", ylabel: "rapidez (m/s)", cursors: ['slipV', 'slipW'], label: "Rapidez v de la bola y rapidez del borde R omega contra el tiempo, que coinciden en t estrella",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">Haz clic en la bola para ver qué tan rápido desliza su parte inferior. v: ${cm(RACE_V)} por m/s; f: ${cm(F_SLIP)} por newton.</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "Lanzada deslizando",
  },
  {
    kicker: '7.11', title: "El pozo", sub: "fuerza y torca juntas",
    body: `
      <p class="lede">Un balde de ${f(M.WELL.m, 1)} kg en una cuerda enrollada en un tambor de ${f(M.WELL.M, 1)} kg, un cilindro sólido. Suéltalo: el balde cae y el tambor empieza a girar.</p>
      <table class="data cols">
        <tr><th>balde: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>tambor: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)}, así que ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N, menor que el peso. Un tambor más pesado hace que la caída sea más lenta.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "tiempo (s)", ylabel: "rapidez del balde (m/s)", cursors: ['well'], label: "Rapidez del balde contra el tiempo, comparada con la caída libre",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "en el tambor"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "caída libre"] }] })}</div>
      <p class="hintline">Haz clic en el pozo para comparar con la caída libre. Flechas ${cm(F_LIGHT)} por newton.</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "Un balde y un tambor que enrolla la cuerda",
  },
  {
    kicker: '7.12', title: "Impulso angular", sub: "τΔt = ΔL",
    body: `
      <p class="lede">Un objeto que gira tiene <b>momento angular</b> L = Iω. Un torque lo cambia, igual que una fuerza cambia p:</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt es el <b>impulso angular</b>, el área bajo la gráfica τ–t. Dos carruseles iguales (I = ½MR² = ${f(M.IMP.I, 0)} kg·m²) reciben dos empujones en el borde: A fuerte y corto, B suave y largo. Las áreas coinciden, así que terminan con el mismo L y la misma ω = ${f(IM[0].wf)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "tiempo (s)", ylabel: "torca τ (N·m)", cursors: ['impT0', 'impT1'], label: "Torque contra tiempo para los dos empujones: áreas iguales",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B: ${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A: ${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">Haz clic en un carrusel para ver su brazo de palanca. Flechas ${cm(F_HEAVY)} por newton.</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "Fuerte y breve, suave y prolongado",
  },
  {
    kicker: '7.13', title: "El giro", sub: "momento angular, L = Iω",
    body: `
      <p class="lede">Sin torque externo, el <b>momento angular</b> L = Iω no puede cambiar: I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>.</p>
      <p>Una patinadora gira con pesas de ${f(M.SKATE.m, 1)} kg con los brazos extendidos y luego las sube sobre la cabeza. El hielo casi no ejerce torque. Al acercar la masa al eje, I disminuye y ω aumenta. L se conserva, pero K<sub>r</sub> aumenta: sus brazos realizan trabajo.</p>
      <table class="data">
        <tr><th></th><th>brazos extendidos</th><th>brazos arriba</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "tiempo (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "Velocidad angular de la patinadora contra el tiempo",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">Haz clic en la patinadora para ver dónde empezaron las pesas.</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "Brazos hacia dentro, más giro",
  },
  {
    kicker: "7.14 · AP Physics C", title: "L de una partícula", sub: "L = r × p",
    body: `
      <p class="lede">Una bola que se desliza en línea recta tiene momento angular respecto a un punto O:</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d es la distancia de O a la línea de movimiento. Mientras la bola se desliza, r y φ cambian pero r sin φ sigue siendo d: <b>L es constante</b> a lo largo de una línea recta. Luego choca con una varilla de ${f(HT.M, 1)} kg articulada en O. El pasador no ejerce torque respecto a O, así que L respecto a O se conserva:</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>Elástico: la bola de ${f(HT.m, 1)} kg rebota a ${f(-HT.v1)} m/s; la varilla gira a ${f(HT.w)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "tiempo (s)", ylabel: "L respecto a O (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "Momento angular de la bola, la varilla y el total contra el tiempo",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">Haz clic para dibujar L como vectores. p: ${cm(P_SCALE)} por kg·m/s.</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "Una bola, un pivote y una varilla",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `La línea punteada es donde empezó el rayo marcado; el arco gris es el ángulo que ha girado desde entonces, θ, medido en radianes. La válvula ha recorrido un arco s = rθ a lo largo del borde. Todos los puntos de la rueda giran el mismo θ, pero los puntos más alejados recorren más distancia. Una vuelta completa es un desplazamiento angular de 2π rad, aunque la válvula vuelva a donde empezó (desplazamiento lineal cero).`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} vueltas`], ["longitud de arco s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["rapidez del borde v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `La aceleración de cada pasajera se divide en dos. a<sub>t</sub> (a lo largo de la trayectoria) cambia su rapidez; apunta hacia adelante mientras el juego acelera y hacia atrás cuando frena. a<sub>c</sub> (hacia el centro) la hace girar en el círculo y crece con ω². La flecha roja es su suma, ${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}. Ambas se duplican al doble del radio.`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω, α (comunes)", `${f(q.w)} rad/s, ${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `Prolonga cada fuerza a lo largo de su <b>línea de acción</b> (punteada). El <b>brazo de palanca</b> r<sub>⊥</sub> es la distancia más corta de la bisagra a esa línea, perpendicular a ella. τ = F·r<sub>⊥</sub>. En la puerta de la derecha, el empujón se divide en F<sub>⊥</sub>, que hace girar la puerta, y F<sub>∥</sub>, que empuja a lo largo de ella hacia la bisagra y no contribuye al giro. Si reduces r a la mitad, o inclinas el empujón a 30° (sen 30° = ½), el torque se reduce a la mitad.`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `Torques respecto a A. Cada fuerza hace girar la tabla según (su distancia a A) × (la fuerza). El peso de la tabla actúa en su centro, L/2; el del cajón, en x; F<sub>B</sub>, en L. F<sub>A</sub> actúa en el pivote, así que no tiene torque. Los pesos la hacen girar en sentido horario (−), F<sub>B</sub> en sentido antihorario (+), y se cancelan.`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["τ de F<sub>B</sub> (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["τ de la tabla Mg (−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["τ de la caja mg (−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["Στ respecto a A", "0 N·m"], ["F<sub>A</sub>, F<sub>B</sub>", `${f(q.FA, 1)} N, ${f(q.FB, 1)} N`]]; } },
  ladder: { text: `Respecto al pie O, solo dos fuerzas tienen torque. La fuerza de la pared es horizontal, así que prolóngala hacia un lado: su brazo de palanca es la altura del extremo superior, L sen θ. El peso es vertical, así que prolóngalo hacia abajo: su brazo de palanca es la distancia horizontal al punto medio, ½L cos θ. F<sub>N</sub> y f<sub>s</sub> actúan en O mismo y no cuentan.`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sen θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["fricción necesaria", `${f(q.f, 1)} N`], ["máximo disponible μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `El disco se separa en cuatro anillos delgados de igual ancho. Cada anillo tiene toda su masa aproximadamente a un radio, así que su I es aproximadamente mr². Los anillos exteriores tienen más masa <i>y</i> están más lejos, así que dominan. Al sumarlos se obtiene ½MR², la mitad de un anillo con toda la masa en el borde. Una esfera sólida tiene aún más masa cerca del eje: ⅖MR².`,
    facts: () => M.discAsRings(4).map((r, k) => [`anillo ${k + 1}: ${f(r.r0, 1)}–${f(r.r1, 1)} m, ${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `Al rodar sin deslizar, el punto que toca la rampa está momentáneamente en reposo. El centro se mueve a v y la parte superior a 2v: todo el disco gira alrededor del punto de contacto. Por eso ${tex.inline(String.raw`\omega = \frac{v}{R}`)}. La caja, que se desliza sobre hielo, no tiene giro que pagar y llega primero. El reparto de energía es el mismo para cualquier masa o tamaño: la esfera conserva ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71% como ½mv².`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `El fantasma es un balde en caída libre: sin nada que hacer girar, caería con g. La cuerda tira del borde del tambor, a una distancia r del eje y perpendicular a él, así que su torque es rT. Ese torque tiene que acelerar el giro del tambor, por lo que T queda por debajo de mg y el balde cae a solo ${f(M.WELL.a)} m/s². Dos masas sobre una polea pesada (máquina de Atwood) funcionan igual: ${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}.`,
    facts: s => { const q = M.well(s.well.t); return [["el balde cae", `${f(q.y)} m a ${f(q.v)} m/s`], ["en caída libre sería", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["torca rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["ω del tambor", `${f(q.w)} rad/s`]]; } },
  skater: { text: `Las esferas fantasma marcan dónde estaban las pesas con los brazos extendidos. Al acercarlas desde r = ${f(M.SKATE.rOut)} m, 2mr² se reduce de ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} a ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m². L = Iω no cambia, así que ω aumenta en el mismo factor en que I disminuye.`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `Las rebanadas se separan y los anillos se levantan. Cada rebanada tiene la misma masa dm = λΔx, pero su aporte a I es r²dm, así que las más lejanas cuentan más: en la varilla con el eje en un extremo, la última rebanada está 19 veces más lejos que la primera, así que cuenta 19² = 361 veces más. Suma las rebanadas, ${tex.inline(String.raw`\sum r^2\Delta m`)}, y la suma se acerca a la integral conforme las rebanadas se hacen más delgadas. Los anillos funcionan igual, pero la masa de cada anillo también crece con r (dm = σ2πr dr), así que ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}.`,
    facts: () => [[`${R0.N} rebanadas, eje en el centro`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["integral ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`${R0.N} rebanadas, eje en el extremo`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["integral ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 rebanadas, centro", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `La línea punteada es un segundo eje que pasa por el centro de masa de la varilla fija por un extremo, paralelo al pivote. Respecto de ese eje, la varilla tiene ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)}, igual que la otra varilla. Medida desde el pivote, cada pieza está en su posición respecto del centro de masa más ${tex.inline(String.raw`d = \frac{L}{2}`)}. Eleva al cuadrado y suma: los términos cruzados se cancelan (respecto del centro de masa, las piezas se equilibran) y queda I<sub>cm</sub> + Md². El teorema solo funciona desde el eje que pasa por el centro de masa: ahí I es mínimo.`,
    facts: s => PX.map(p => [`fija en ${p.key}: I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}: ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `El contorno gris es donde comenzó el movimiento. La trayectoria de la mano es el arco gris, s = rΔθ, y el empuje siempre va a lo largo de ella, perpendicular al mango. Entonces W = Fs = F·rΔθ = τΔθ: el trabajo es el momento de torsión por el ángulo (en radianes). Una llave el doble de larga necesita la mitad de la fuerza para el mismo τ, pero la mano recorre el doble de distancia: el mismo trabajo.`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["arco s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `La parte inferior de la pelota se mueve a v − Rω (gris, en el piso). Mientras no sea cero, la pelota patina y la fricción cinética apunta en contra. v disminuye y Rω aumenta (la flecha gris de arriba) hasta que se igualan; entonces la parte inferior está en reposo, la fricción desaparece y la pelota rueda. Respecto de la línea de contacto, la fricción no produce momento de torsión, así que mvR + Iω se mantiene igual: ${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} vuelve a dar ${tex.inline(String.raw`v = \frac{5v_0}{7}`)}.`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["la parte inferior se desliza a v − Rω", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `${f(B.f, 1)} N hacia atrás` : "ninguna: rodamiento"], ['K', `${f(q.K, 1)} J de ${f(0.5 * B.m * B.v0 ** 2, 1)} J`]]; } },
  impulse: { text: `Cada empuje actúa en el borde, perpendicular al radio, así que el brazo de palanca es el radio completo R = ${f(M.IMP.R, 1)} m y τ = FR. El empuje fuerte da un τ grande durante poco tiempo; el suave, un τ pequeño durante más tiempo. Lo que cuenta para el giro final es τΔt, el área. Después del empuje no hay momento de torsión (el cojinete es liso), así que L se mantiene.`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}: τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → L ahora ${f(q.L, 0)}, ω ${f(q.w)} rad/s`]; }) },
  particle: { text: `L respecto de O dibujado como vectores, hacia arriba para sentido antihorario visto desde arriba (regla de la mano derecha). Antes del golpe, solo la pelota tiene L, mv<sub>0</sub>d. Después, la L de la pelota apunta hacia abajo (se mueve en sentido contrario) y la de la varilla hacia arriba. El total azul no cambia: el pivote empuja la varilla en O mismo, así que no produce momento de torsión respecto de O. La cantidad de movimiento lineal <i>no</i> se conserva aquí: el pivote empuja.`,
    facts: s => { const q = M.hit(s.particle.t); return [["r (de O a la bola)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["L pelota = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["L de la varilla = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};

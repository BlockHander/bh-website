// Chapter 3, page by page (after the AP Physics 1 organizer, Units 4 and 6, and AP Physics C
// gravitation and orbits). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, V_SCALE, A_SCALE, F_SCALE, ROAD, COASTER, SPACE, ORBIT, WELLS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const cm = x => (x * 100).toFixed(x * 100 < 1 ? 1 : 0);
const deg = r => r * 180 / Math.PI;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });

const lapW = M.period(M.V1, M.BALL.r);
const vb = M.loopV(0), Nb = M.loopN(0), Nt = M.loopN(Math.PI);
const r1 = M.SAT.r1, r2 = M.SAT.r2, RE = M.EARTH.R;
const Kp = 0.5 * M.SAT_M * M.ELL.vp ** 2, Ka = 0.5 * M.SAT_M * M.ELL.va ** 2;
const dE = M.circE(M.SAT.r2) - M.circE(M.SAT.r1), dU = M.Ugrav(M.SAT.r2) - M.Ugrav(M.SAT.r1);
const F1 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMin), F3 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMax);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Movimiento circular", sub: "rapidez constante, pero con aceleración",
    body: `
      <p class="lede">Una pelota que gira atada a una cuerda mantiene la misma rapidez, pero está acelerando todo el tiempo. Su velocidad cambia de <b>dirección</b> en cada punto del círculo.</p>
      <p>La velocidad es un vector: cambia si cambia su magnitud <i>o</i> su dirección. Esta pelota gira sobre una mesa lisa a ${f(M.V1, 1)} m/s con una cuerda de ${f(M.BALL.r)} m; las imágenes tenues, cada ⅛ de vuelta, están igualmente espaciadas.</p>
      <table class="data">
        <tr><td><i>v</i> (azul)</td><td>tangente al círculo</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)} (rojo)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s², hacia el centro, ⟂ <i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>${f(lapW)} s por vuelta</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "tiempo (s)", ylabel: "velocidad (m/s)", cursor: 'whirl', label: "Una componente de la velocidad oscila mientras la rapidez permanece constante",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">Haz clic en la pelota para hallar Δv. ${cm(V_SCALE)} cm por m/s, ${cm(A_SCALE)} cm por m/s².</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Una pelota en una cuerda, vista desde arriba",
  },
  {
    kicker: '3.1', title: "Fuerza centrípeta", sub: "una función, no una fuerza nueva",
    body: `
      <p class="lede">La aceleración hacia el centro necesita una fuerza neta hacia el centro: ${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}. No es un nuevo tipo de fuerza, sino la fuerza real que apunta hacia adentro:</p>
      <table class="data">
        <tr><td>pelota en una cuerda</td><td>tensión <i>T</i></td></tr>
        <tr><td>agua en un balde que se hace girar</td><td>fuerza normal del balde</td></tr>
        <tr><td>auto en una curva plana</td><td>fricción estática <i>f</i><sub>s</sub></td></tr>
        <tr><td>auto en una curva peraltada</td><td>parte de la fuerza normal</td></tr>
        <tr><td>Luna alrededor de la Tierra</td><td>gravedad <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>Aquí <i>F</i><sub>N</sub> = <i>mg</i>, y ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}: ${f(M.tension(M.V1))} N a ${f(M.V1, 1)} m/s, <b>${f(M.tension(M.V2))} N</b> a ${f(M.V2, 1)} m/s. Si duplicas la rapidez, la tensión se cuadruplica; si reduces el radio a la mitad, se duplica.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "rapidez v (m/s)", ylabel: "tensión T (N)", label: "La tensión crece con el cuadrado de la rapidez",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">Haz clic en una pelota: diagrama de cuerpo libre. ${cm(F_SCALE)} cm por N.</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "2.0 m/s y 4.0 m/s en la misma cuerda",
  },
  {
    kicker: '3.2', title: "Un automóvil en una curva", sub: "la fricción hace que gire",
    body: `
      <p class="lede">En una curva plana, la única fuerza lateral sobre el auto es la <b>fricción estática</b> del camino, dirigida hacia el centro. Es estática porque las llantas no se deslizan hacia los lados; como máximo puede valer μ<sub>s</sub><i>F</i><sub>N</sub>.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)}; la masa se cancela:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>Con mayor rapidez, el auto se sale por la tangente: sigue derecho, no es lanzado hacia afuera.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "rapidez v (m/s)", ylabel: "fricción necesaria (kN)", cursor: 'flatcar', label: "Fricción necesaria contra la rapidez, y lo máximo que puede dar el camino",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">máx</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">Haz clic en el auto para ver su diagrama de cuerpo libre. Dibujado 1:4; ${cm(ROAD.kN)} cm por kN, ${cm(ROAD.v)} cm por m/s.</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `Una curva de ${M.CAR.r} m a ${f(M.CAR.v, 1)} m/s`,
  },
  {
    kicker: '3.3', title: "Girando en un cono", sub: "la cuerda se inclina",
    body: `
      <p class="lede">Si haces girar una pelota con una cuerda, la cuerda no puede quedar horizontal: algo debe sostener la pelota contra la gravedad. La cuerda se inclina hacia abajo hasta que su tirón cumple ambas tareas.</p>
      <p>Mide θ desde la vertical. Entonces la parte horizontal usa sen θ y la parte vertical usa cos θ:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)}, por lo tanto ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>Divide una entre la otra y la tensión se cancela:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>Aquí una cuerda de ${f(M.CONE.L, 1)} m con θ = ${M.CONE.thetaDeg}° describe un círculo de <i>r</i> = ${f(M.CONE.r)} m, así que la pelota debe ir a ${f(M.CONE.v)} m/s, dando una vuelta cada ${f(M.period(M.CONE.v, M.CONE.r))} s. Una cuerda perfectamente horizontal es imposible: nada equilibraría a <i>mg</i>.</p>
      <p class="hintline">Haz clic en la pelota para descomponer la tensión. Fuerzas: ${cm(F_SCALE)} cm por newton.</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `Una cuerda de ${f(M.CONE.L, 1)} m a ${M.CONE.thetaDeg}° de la vertical`,
  },
  {
    kicker: '3.4', title: "Círculos verticales", sub: "parte alta y baja de un rizo",
    body: `
      <p class="lede">En un rizo vertical interviene la gravedad. Abajo y arriba, el centro está justo arriba o justo abajo, así que ahí la fuerza neta es vertical: ${tex.inline(String.raw`\frac{mv^2}{r}`)}.</p>
      <table class="data eqs">
        <tr><td>abajo: ${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>arriba: ${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>Lo mismo ocurre con un balde de agua girado por encima de la cabeza. Este carrito de ${M.LOOP.m} kg pasa por la parte alta del rizo a ${f(M.LOOP.vTop, 1)} m/s y llega a ${f(vb, 1)} m/s abajo; entre ambos puntos, una parte de la fuerza neta lo acelera o lo frena.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "ángulo alrededor del rizo desde el punto más bajo (°)", ylabel: "fuerza normal (kN)", cursor: 'loop', label: "Fuerza normal a lo largo del rizo",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">Haz clic en el carrito para ver los diagramas de cuerpo libre. Dibujado 1:5, fuerzas ${cm(COASTER.kN)} cm por kN.</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `Un rizo de ${f(M.LOOP.r, 0)} m, ${f(M.LOOP.vTop, 0)} m/s en la parte alta`,
  },
  {
    kicker: '3.5', title: "Curvas peraltadas", sub: "inclina el camino",
    body: `
      <p class="lede">Si inclinas el camino, la fuerza normal se inclina con él, según el ángulo de peralte θ. Su parte horizontal hace girar al auto, sin nada de fricción.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>Cada peralte tiene una rapidez adecuada, ${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}: aquí ${f(M.BANK.v)} m/s. Con más rapidez, el auto sube por el peralte; con menos, se desliza hacia abajo.</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "ángulo de peralte θ (°)", ylabel: "rapidez adecuada (m/s)", label: "Rapidez adecuada contra ángulo de peralte para una curva de 10 m",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°: ${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">Haz clic en el auto para descomponer la fuerza normal. Dibujado 1:4, fuerzas ${cm(ROAD.kN)} cm por kN.</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `Peraltada a ${M.BANK.thetaDeg}°, sin fricción`,
  },
  {
    kicker: '3.6', title: "Velocidad angular", sub: "v = rω",
    body: `
      <p class="lede">Todos los puntos de un disco que gira recorren el mismo ángulo en el mismo tiempo: una sola <b>velocidad angular</b> ω. Los puntos más alejados recorren más distancia, así que se mueven más rápido.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s (o rpm)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>longitud de arco; 1 rad cuando ${tex.inline(String.raw`s = r`)}</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>rapidez tangencial; ${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>Con ω = ${f(M.DISC.w)} rad/s (${f(M.radToRpm(M.DISC.w), 1)} rpm; ${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)}), el bloque a ${f(M.DISC.r1)} m se mueve a ${f(M.DISC.v1)} m/s, y el que está al doble de distancia, a ${f(M.DISC.v2)} m/s. Ambos tardan ${f(M.DISC.T)} s por vuelta; la masa no importa.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "distancia al centro r (m)", ylabel: "rapidez v (m/s)", label: "La rapidez crece en proporción al radio",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "pendiente = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">Haz clic en el disco para ver un radián barrido.</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "Gravitación", sub: "toda masa atrae a toda otra masa",
    body: `
      <p class="lede">Toda masa atrae a cualquier otra con una fuerza proporcional a ambas masas e inversamente proporcional al cuadrado de la distancia entre sus centros.</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg². Estas esferas se atraen con ${f(F1 * 1e6, 0)} μN a ${f(M.SPHERES.rMin, 1)} m (el peso de medio grano de arroz); a tres veces la distancia, la fuerza es nueve veces menor: ${f(F3 * 1e6, 1)} μN. La Tierra da ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}: ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N sobre una persona de ${M.PERSON} kg, justo <i>mg</i>.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "distancia entre centros r (m)", ylabel: "fuerza (μN)", cursor: 'gravity', label: "Fuerza gravitacional contra distancia: inverso del cuadrado",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">Haz clic para comparar aceleraciones. ${f(SPACE.uN * 1000, 0)} mm por μN.</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg y ${M.SPHERES.m2} kg de hierro`,
  },
  {
    kicker: '3.8', title: "Órbitas", sub: "la gravedad en una cuerda",
    body: `
      <p class="lede">Un satélite en órbita circular es como una pelota en una cuerda, con la gravedad como cuerda. Para cualquier problema en el espacio, parte de <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>La masa del satélite se cancela. Si pones ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)}, sale la tercera ley de Kepler, <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>radio de órbita</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>Órbita más alta: periodo más largo y rapidez <b>menor</b>. Es lo contrario del disco, donde todos los puntos comparten una misma ω y el exterior se mueve más rápido. Las órbitas reales son elipses con el planeta en un foco (primera ley de Kepler), que barren áreas iguales en tiempos iguales (su segunda ley). La siguiente página dibuja una.</p>
      <p class="hintline">Se muestra 3600× más rápido: un segundo aquí es una hora. 1 m por ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km; ${cm(ORBIT.v)} cm por km/s, ${cm(ORBIT.a)} cm por m/s².</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "Órbitas a 2 y 4 radios terrestres",
  },
  {
    kicker: '3.9', title: "Órbitas elípticas", sub: "áreas iguales en tiempos iguales",
    body: `
      <p class="lede">La mayoría de las órbitas son elipses, con la Tierra en un foco (primera ley de Kepler). La gravedad no ejerce torca respecto al centro de la Tierra, así que el momento angular <i>mvr</i><sub>⊥</sub> se conserva. En el perigeo y el apogeo <i>v</i> ⟂ <i>r</i>:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>perigeo, 2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>apogeo, 6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>A tres veces la distancia, un tercio de la rapidez. El radio barre áreas iguales en tiempos iguales (segunda ley de Kepler); su tercera ley se cumple con el semieje mayor <i>a</i> en lugar de <i>r</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "ángulo desde el perigeo (°)", ylabel: "rapidez (km/s)", cursor: 'kepler', label: "Rapidez a lo largo de la elipse: máxima en el perigeo, mínima en el apogeo",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">Haz clic para ver perigeo y apogeo. Sectores: una hora cada uno (azul: el último). 3600×; ${cm(ORBIT.v)} cm por km/s.</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "Perigeo a 2, apogeo a 6 radios terrestres",
  },
  {
    kicker: '3.10', title: "Energía en una órbita", sub: "la cinética y la potencial se intercambian",
    body: `
      <p class="lede">Solo actúa la gravedad, y la gravedad es conservativa, así que el sistema satélite–Tierra conserva su energía mecánica:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>Al caer hacia el perigeo, la gravedad tiene una componente a lo largo de <i>v</i>. Realiza trabajo positivo: ${tex.inline(String.raw`U = -\frac{GMm}{r}`)} disminuye y <i>K</i> aumenta en la misma cantidad. Al alejarse, esa misma componente lo frena.</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>perigeo</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>apogeo</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "ángulo desde el perigeo (°)", ylabel: "energía (GJ)", label: "Energía cinética, potencial y total a lo largo de la elipse",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">Haz clic en el satélite para descomponer la gravedad a lo largo y a lo ancho de <i>v</i>. ${f(ORBIT.kN * 100, 0)} cm por kN; barras ${f(ORBIT.GJ * 100, 0)} cm por GJ.</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `Un satélite de ${M.SAT_M} kg, K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "Energía potencial", sub: "U = −GMm/r, cero en el infinito",
    body: `
      <p class="lede">Lejos del suelo <i>g</i> cambia y <i>mgh</i> deja de valer. Toma <i>U</i> = 0 en el infinito; integra ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)}:</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>Es negativa, porque la gravedad realiza trabajo positivo al jalar a <i>m</i> desde el infinito. Solo importan las diferencias, y ${tex.inline(String.raw`-\frac{dU}{dr}`)} te devuelve <i>F</i><sub>r</sub>. Cerca del suelo, <i>r</i> = <i>R</i> + <i>h</i> con <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "altura h (radios terrestres)", ylabel: "ΔU desde el suelo (GJ)", label: "mgh contra el cambio exacto de energía potencial, 1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline"><i>mgh</i> es ${f(100e3 / M.EARTH.R * 100, 1)}% mayor a 100 km; haz clic en la curva. 1 m por cada ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km a lo ancho, ${cm(WELLS.GJ)} cm por GJ hacia abajo, ${cm(WELLS.kN)} cm por kN.</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `U(r) para un satélite de ${M.SAT_M} kg`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "ligado por debajo de cero",
    body: `
      <p class="lede">En una órbita circular ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}, así que ${tex.inline(String.raw`K = -\frac{U}{2}`)} y</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>Subir ${M.SAT_M} kg de 2 a 4 <i>R</i><sub>T</sub> cuesta ${f(dE / 1e9, 1)} GJ, y aun así termina más lento: <i>U</i> aumenta ${f(dU / 1e9, 1)} GJ, <i>K</i> disminuye ${f(dE / 1e9, 1)}. Para llegar a <i>r</i> → ∞ se necesita <i>E</i> ≥ 0:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s desde el suelo, en cualquier dirección; ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)} desde 2 <i>R</i><sub>T</sub>. Por debajo, una elipse; en ese valor, una parábola; por encima, una hipérbola.</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "radio de la órbita circular (radios terrestres)", ylabel: "energía (GJ)", label: "U(r) con la energía total y la energía cinética de órbitas circulares a 2 y 4 radios terrestres",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "escape: E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">T</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">T</tspan>", 6, 12]] })}</div>
      <p class="hintline">Haz clic en un lanzamiento para comparar rapideces. Se muestra ${M.ESC_TIME}×; ${cm(ORBIT.v)} cm por km/s.</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "Lanzado horizontalmente desde 2 radios terrestres",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `Toma la velocidad en dos momentos, separados ${f(deg(M.DPHI), 0)}° en el círculo, y dibuja ambas desde un mismo punto. El cambio Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub> (rojo) apunta hacia el centro del círculo. Reduce el tiempo entre ambas y Δ<i>v</i>/Δ<i>t</i> se vuelve exactamente <i>v</i>²/<i>r</i>, siempre dirigida al centro.`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sen(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `Cada bola se reduce a un punto: su diagrama de cuerpo libre. Hacia arriba y hacia abajo, el empuje de la mesa cancela el peso. La única fuerza horizontal es la de la cuerda, así que la tensión <i>es</i> la fuerza neta (roja), dirigida hacia el clavo.`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N, ambas`], [`T a ${f(M.V1, 1)} m/s`, `${f(M.tension(M.V1))} N`], [`T a ${f(M.V2, 1)} m/s`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `El auto se reduce a un punto: el peso y la fuerza normal se cancelan; la fricción estática, hacia el centro, es la fuerza neta. La línea punteada es la trayectoria que seguiría el auto si la fricción desapareciera, sobre hielo: recta a lo largo de la tangente.`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub> (el límite)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>máx</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `La tensión se divide en una parte vertical, que sostiene la bola contra <i>mg</i>, y una parte horizontal, que apunta al centro del círculo. La parte horizontal es toda la fuerza neta (roja).`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sen θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `Diagramas de cuerpo libre en la parte alta y en la baja. Abajo la pista empuja hacia arriba y además debe vencer la gravedad: ${f(Nb / M.LOOP.W, 1)} × el peso. Arriba la pista y la gravedad empujan ambas hacia abajo, hacia el centro; juntas dan <i>mv</i>²/<i>r</i>.`,
    facts: () => [["abajo: F<sub>N</sub>", `${f(Nb / 1000)} kN a ${f(vb)} m/s`], ["arriba: F<sub>N</sub>", `${f(Nt / 1000)} kN a ${f(M.LOOP.vTop)} m/s`], ["peso mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>mín</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `La fuerza normal se divide en una parte vertical, que equilibra exactamente el peso, y una parte horizontal hacia el centro. Esa parte horizontal es la fuerza neta (roja). A la rapidez adecuada no se necesita fricción.`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["rapidez propia", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `En el mismo instante ambos bloques giran un radián. El arco exterior es el doble de largo, porque <i>s</i> = <i>r</i>θ. Mismo tiempo, el doble de distancia: el doble de rapidez.`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["tiempo para 1 rad", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `Las dos atracciones son un par de la tercera ley: iguales en magnitud y opuestas en dirección, aunque una esfera tenga el doble de masa. Sus aceleraciones (rojas, <i>a</i> = <i>F</i>/<i>m</i>) no son iguales: la esfera más ligera recibe el doble.`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `Los arcos muestran cuánto recorre cada satélite en la misma hora. El interior barre ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°; el exterior, solo ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°. A diferencia de los puntos de un disco, las órbitas no comparten la velocidad angular: mientras más lejos, más lento en todos los sentidos.`,
    facts: () => [["T₁², T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³, ambos`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `El satélite en el perigeo y en el apogeo. En ambos, <i>v</i> es ⟂ <i>r</i>, así que <i>L</i> = <i>mvr</i>. A tres veces la distancia, se mueve a un tercio de la rapidez. Las cuñas de una hora tienen áreas iguales: una corta y ancha cerca de la Tierra, una larga y delgada lejos.`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["área por hora (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `La gravedad (roja) se divide en una parte a lo largo de la velocidad y otra perpendicular a ella. Solo la parte a lo largo de <i>v</i> realiza trabajo: acelera el satélite al acercarse y lo frena al alejarse. En el perigeo y el apogeo desaparece, y la rapidez está en sus extremos.`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>T</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `La línea roja es <i>U</i>(<i>R</i>) + <i>mgh</i>, la tangente a la curva en el suelo con pendiente <i>mg</i>. Es correcta para <i>h</i> pequeña; más arriba la curva real se aplana porque <i>g</i> se debilita, y nunca llega a cero, mientras que la línea cruza el cero a un radio terrestre de altura.`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>T</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `Las cuatro rapideces de lanzamiento lado a lado, todas horizontales desde el mismo punto. El signo de <i>E</i> decide: por debajo de cero la bola está ligada y regresa; en cero apenas escapa, con su rapidez tendiendo a cero a lo lejos; por encima de cero se va con rapidez de sobra.`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};

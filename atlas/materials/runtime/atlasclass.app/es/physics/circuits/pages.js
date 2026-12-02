// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `Altura: un cuadro de la cuadrícula por cada ${f(1 / HS, 0)} V.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const cs = cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  drude: { x0: 0, x1: 4, y0: 0, y1: 2.4 },
  res: { x0: 0, x1: 2, y0: 0, y1: 12 },
  energy: { x0: 0, x1: M.BULB.run, y0: 0, y1: 60 },
  term: { x0: 0, x1: 6, y0: 0, y1: 12 },
  pload: { x0: 0, x1: 8, y0: 0, y1: 20 },
  rc: { x0: 0, x1: M.RC.cycle, y0: -100, y1: 100 },
};

const { CU, RC } = M;
const ohmI = M.OHM.E / M.OHM.R, bulbI = M.BULB.E / M.BULB.R, bulbP = bulbI * M.BULB.E;
const kr = M.solve(M.KIRCH.edges, 'bl'), kI = n => M.edgeI(M.KIRCH, kr, n), kd = M.solve(M.kirchEdges(false), 'bl');

export const PAGES = [
  {
    kicker: "Capítulo 13", title: "Corriente", sub: "carga en movimiento",
    body: `
      <p class="lede">Una batería mantiene dos terminales a una diferencia de potencial fija. Únelas con un cable y un campo dentro del metal empuja sus cargas libres: una <b>corriente</b>.</p>
      <div class="eq">${tex(String.raw`I = \frac{dq}{dt} = nqAv_d,\quad J = \frac{I}{A} = nqv_d = \sigma E`)}</div>
      <p>1 A = 1 C/s, contada como si se moviera carga <i>positiva</i>; los electrones se desplazan en sentido contrario. Un segmento de longitud Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> contiene <i>nqA</i>Δ<i>x</i>, y toda esa carga cruza <i>A</i> en Δ<i>t</i>. En general, ${tex.inline(String.raw`I = \int \vec{J}\cdot d\vec{A}`)}.</p>
      <table class="data">
        <tr><td>1 A en 1 mm² de cobre: <i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>rapidez de deriva <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>Cada electrón acelera, choca con un ion, se detiene y vuelve a empezar (el modelo de Drude), con un promedio de <i>v</i><sub>d</sub>: ${f(CU.hours, 1)} h por metro. Aun así, un foco se enciende al instante, porque el campo se propaga muy rápido por el cable.</p>
      <div class="charts">${chart({ ...R.drude, xlabel: "tiempo (colisiones)", ylabel: "rapidez de un electrón / v_d", cursors: ['drude'], label: "Rapidez en diente de sierra de un electrón, con promedio igual a la rapidez de deriva",
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">Haz clic en el cable para ver el segmento que cruza <i>A</i>. Dibujado ${MAG}× el tamaño real; deriva ${SPEEDUP}× más rápida que la real.</p>`,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Los electrones se desplazan en sentido contrario a la corriente",
  },
  {
    kicker: '13.1', title: "Resistencia", sub: "largo y delgado resiste más",
    body: `
      <p class="lede">La <b>resistencia</b> ${tex.inline(String.raw`R = \frac{\Delta V}{I}`)}, en ohms (V/A), indica qué tan difícil es hacer pasar una corriente por algo.</p>
      <div class="eq">${tex(String.raw`R = \frac{\rho L}{A} = \frac{L}{\sigma A}`)}</div>
      <p>El material determina la <b>resistividad</b> ${tex.inline(String.raw`\rho = \frac{1}{\sigma}`)} (cobre ${sci(M.RHO.copper, 2)}, nicromo ${sci(M.RHO.nichrome, 2)} Ω·m); la forma determina <i>L</i>/<i>A</i>. El doble de largo: dos piezas en serie, el doble de <i>R</i>. El doble de diámetro: cuatro hilos lado a lado, una cuarta parte de <i>R</i>.</p>
      <p>Cables de nicromo de ${f(M.RES.dThin * 1e3, 1)} y ${f(M.RES.dThick * 1e3, 1)} mm de diámetro, con 1.5 V en cada uno. Los portadores se desplazan igual de rápido en ambos (mismo ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)}); el grueso tiene cuatro veces más.</p>
      <div class="charts">${chart({ ...R.res, xlabel: "longitud L (m)", ylabel: "R (Ω)", cursors: ['thin', 'thick'], label: "Resistencia contra longitud para dos diámetros",
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">Haz clic para dividir el cable grueso en cuatro. Longitudes de ${LEN_SCALE * 100} cm por metro; grosor ampliado.</p>`,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: "Los mismos 1.5 V, distintas formas",
  },
  {
    kicker: '13.2', title: "Ley de Ohm", sub: "V = IR",
    body: `
      <p class="lede">En un conductor óhmico, la corriente es proporcional al voltaje entre sus extremos; el cociente es su resistencia.</p>
      <p>Parte de la ley de Ohm en el metal, <i>J</i> = σ<i>E</i>, con ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)} a lo largo de un alambre:</p>
      <div class="eq">${tex(String.raw`I = JA = \frac{\sigma A\,\Delta V}{L}\quad\Rightarrow\quad \Delta V = IR`)}</div>
      <p>${M.OHM.E} V a través de ${M.OHM.R} Ω producen ${f(ohmI, 1)} A. Cada punto se dibuja a la altura de su potencial: la batería sube la carga ${M.OHM.E} V, los cables ideales quedan a nivel y el resistor es una rampa hacia abajo. Al seguir la corriente a través de un resistor, <i>pierdes</i> potencial.</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: "ΔV (V)", ylabel: "I (A)", label: "Corriente contra voltaje para un resistor de 3 ohms: una línea recta",
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, "pendiente 1/R"] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V, ${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">Haz clic para ver el campo en el resistor. ${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: "Sube por la batería, baja por el resistor",
  },
  {
    kicker: '13.3', title: "Potencia", sub: "P = IΔV",
    body: `
      <p class="lede">Cada coulomb gana Δ<i>V</i> joules en la batería y los cede en el resistor como calor y, en un foco, como luz.</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = I\,\Delta V = I^2R = \frac{\Delta V^2}{R}`)}</div>
      <p>Las dos últimas usan Δ<i>V</i> = <i>IR</i>: <i>I</i>²<i>R</i> cuando conoces la corriente (serie), ${tex.inline(String.raw`\frac{\Delta V^2}{R}`)} cuando conoces el voltaje (paralelo). Unidad: el watt, J/s.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`I\Delta V`)}</td><td>${tex.inline(String.raw`${f(bulbI, 2)}\ \text{A} \times ${M.BULB.E}\ \text{V} = ${f(bulbP, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I^2R`)}</td><td>${tex.inline(String.raw`(${f(bulbI, 2)}\ \text{A})^2 \times ${M.BULB.R}\ \Omega = ${f(bulbI ** 2 * M.BULB.R, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V^2/R`)}</td><td>${tex.inline(String.raw`(${M.BULB.E}\ \text{V})^2 / ${M.BULB.R}\ \Omega = ${f(M.BULB.E ** 2 / M.BULB.R, 1)}\ \text{W}`)}</td></tr>
      </table>
      <p>Energía <i>E</i> = <i>Pt</i>: ${f(bulbP * M.BULB.run, 0)} J cada ${M.BULB.run} s.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "tiempo (s)", ylabel: "energía (J)", cursors: ['energy'], label: "Energía entregada contra tiempo: una línea recta de pendiente P", series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, "pendiente P = 6 W"] }] })}</div>
      <p class="hintline">Haz clic en el foco para quitar el vidrio.</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: "Seis watts de calor y luz",
  },
  {
    kicker: '13.4', title: "Fem", sub: "una batería real",
    body: `
      <p class="lede">La <b>fem</b> ℰ es la energía que la química de una batería da a cada coulomb. No es una fuerza, a pesar del nombre.</p>
      <p>Una batería real tiene una <b>resistencia interna</b> <i>r</i>, y la corriente pierde <i>Ir</i> dentro de ella:</p>
      <div class="eq">${tex(String.raw`\Delta V_\text{terminal} = \mathcal{E} - Ir,\quad I = \frac{\mathcal{E}}{R + r}`)}</div>
      <p>Aquí ℰ = ${M.CELL.E} V, <i>r</i> = ${M.CELL.r} Ω, y la <i>R</i> del foco varía de ${M.CELL.Rmin} a ${M.CELL.Rmax} Ω. Más corriente, menor voltaje en las terminales, e <i>I</i>²<i>r</i> calienta la batería. El foco recibe ${tex.inline(String.raw`\frac{\mathcal{E}^2 R}{(R + r)^2}`)}; ${tex.inline(String.raw`\frac{dP}{dR} = 0`)} en <i>R</i> = <i>r</i>, donde brilla más: ${tex.inline(String.raw`\frac{\mathcal{E}^2}{4r} = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)}\ \text{W}`)}.</p>
      <div class="charts">${chart({ ...R.pload, xlabel: "carga R (Ω)", ylabel: "potencia en el foco (W)", cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: "Potencia en la carga contra resistencia de la carga, con máximo en R = r",
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">Haz clic en la batería para abrirla. ${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: "Fem de 12 V, resistencia interna de 2 Ω",
  },
  {
    kicker: '13.5', title: "Serie y paralelo", sub: "un solo camino, o lado a lado",
    body: `
      <p class="lede">En <b>serie</b> la corriente tiene un solo camino, así que es la misma en cada resistor y los voltajes se suman. En <b>paralelo</b> cada rama une los mismos dos puntos, así que el voltaje es el mismo y las corrientes se suman.</p>
      <div class="eq">${tex(String.raw`R_s = R_1 + R_2,\quad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots`)}</div>
      <table class="data cols">
        <tr><th>serie, 9 V</th><th>paralelo, 9 V</th></tr>
        <tr><td>${tex.inline(String.raw`R_\text{eq} = 2 + 4 = 6\ \Omega`)}</td><td>${tex.inline(String.raw`R_\text{eq} = ${f(M.parallelR([2, 4, 6]), 3)}\ \Omega`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I = 9/6 = 1.5\ \text{A}`)}</td><td>${tex.inline(String.raw`I_1 = 9/2 = 4.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_1 = 1.5 \times 2 = 3\ \text{V}`)}</td><td>${tex.inline(String.raw`I_2 = 9/4 = 2.25\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_2 = 1.5 \times 4 = 6\ \text{V}`)}</td><td>${tex.inline(String.raw`I_3 = 9/6 = 1.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`3 + 6 = 9\ \text{V}`)} ✓</td><td>${tex.inline(String.raw`I = 8.25\ \text{A}`)} ✓</td></tr>
      </table>
      <p>Más resistores en serie aumentan <i>R</i><sub>eq</sub>; más en paralelo la reducen, por debajo de la rama más pequeña. En paralelo los puntos se aceleran a lo largo de los rieles, donde se juntan las corrientes de las ramas.</p>
      <p class="hintline">Haz clic en cualquiera de los circuitos para levantarlo. Rapidez de los puntos ∝ corriente (${f(K_DOT.parallel / K_DOT.series, 1)}× más rápido por amperio en paralelo).</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: "2 Ω y 4 Ω; 2, 4 y 6 Ω",
  },
  {
    kicker: '13.6', title: "Combinaciones", sub: "reduce y luego regresa paso a paso",
    body: `
      <p class="lede">Un circuito de partes en serie y en paralelo se reduce, paso a paso, a un solo resistor equivalente. Luego se regresa para hallar cada voltaje y corriente.</p>
      <ol class="rules">
        <li>R<sub>2</sub>, R<sub>4</sub> y R<sub>5</sub> llevan la misma corriente: en serie, 4 + 2 + 2 = ${M.COMBO.R245} Ω.</li>
        <li>R<sub>3</sub> y esos ${M.COMBO.R245} Ω unen los mismos dos puntos: en paralelo, ${tex.inline(String.raw`\frac{1}{\frac12 + \frac18} = ${f(M.COMBO.R2345, 1)}\ \Omega`)}.</li>
        <li>R<sub>1</sub> en serie con ese resultado: <i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω, así que <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A.</li>
      </ol>
      <table class="data">
        <tr><th>de regreso</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>${tex.inline(String.raw`2.5 \times 2 = 5\ \text{V}`)}</td><td>2.5 A</td></tr>
        <tr><td>R<sub>3</sub> (parte en paralelo)</td><td>${tex.inline(String.raw`9 - 5 = 4\ \text{V}`)}</td><td>${tex.inline(String.raw`4/2 = 2.0\ \text{A}`)}</td></tr>
        <tr><td>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub></td><td>2, 1, 1 V</td><td>${tex.inline(String.raw`4/8 = 0.5\ \text{A}`)}</td></tr>
      </table>
      <p>Cada etapa toma los mismos 2.5 A: eso significa “equivalente”. (El organizador escribe R<sub>245</sub> = 10 Ω y 3.667 Ω; con las etiquetas dadas, 4 + 2 + 2 = 8 Ω.)</p>
      <p class="hintline">Haz clic en el circuito completo (1) para levantarlo.</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: "Cinco resistores en uno",
  },
  {
    kicker: '13.7', title: "Reglas de Kirchhoff", sub: "la carga y la energía se conservan",
    body: `
      <p class="lede">Dos baterías en ramas distintas no se reducen a un solo resistor. Las dos reglas de Kirchhoff siempre funcionan.</p>
      <ul class="rules"><li><b>Regla de los nodos</b> (la carga se conserva): entra = sale. En A, <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>.</li>
        <li><b>Regla de las mallas</b> (la energía se conserva): ${tex.inline(String.raw`\sum \Delta V = 0`)} en cualquier malla. Con la corriente a través de un resistor, −<i>IR</i>; a través de una batería de − a +, +ℰ.</li></ul>
      <div class="eq">${tex(String.raw`\text{1:}\quad -10I_1 - 5I_2 - 10I_1 + 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\text{2:}\quad -20I_3 + 6 - 20I_3 + 5I_2 = 0`)}</div>
      <p>Así, <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A, <i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A, <i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A, las respuestas del organizador. Requieren el extremo + de la batería de 6 V abajo, como se dibuja aquí. Su hoja dibuja el + arriba: entonces la malla 2 tiene −6 e <i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A, con la corriente en sentido contrario.</p>
      <p class="hintline">Haz clic para levantarlo y recorrer cada malla. ${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: "I₁ = I₂ + I₃; ΣΔV = 0 en cada malla",
  },
  {
    kicker: '13.8', title: "Circuitos RC", sub: "carga y descarga",
    body: `
      <p class="lede">En <b>a</b> la batería carga el capacitor a través de <i>R</i>; en <b>b</b> el capacitor empuja la corriente de regreso por <i>R</i> hasta quedar vacío.</p>
      <div class="eq">${tex(String.raw`\mathcal{E} - IR - \frac{q}{C} = 0,\quad I = \frac{dq}{dt}`)}</div><div class="eq">${tex(String.raw`q = \mathcal{E}C\left(1 - e^{-t/RC}\right)`)}</div>
      <p>(Por separado: ${tex.inline(String.raw`\int \frac{dq}{\mathcal{E}C - q} = \int \frac{dt}{RC}`)}.) ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R}e^{-t/RC}`)}. τ = <i>RC</i> = ${f(RC.tau, 1)} s: después de un τ, <i>q</i> es 63.2% de ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC e <i>I</i> es 36.8% de ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA. En la descarga, <i>q</i> = <i>Q</i><sub>máx</sub>e<sup>−<i>t</i>/<i>RC</i></sup>.</p>
      <p>Vacío, un capacitor actúa como un cable; lleno, como un circuito abierto. De los <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ de la batería, la mitad se almacena y la mitad es calor.</p>
      <div class="charts">${chart({ ...R.rc, xlabel: "tiempo (s)", ylabel: "% del máximo", cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: "Carga y corriente contra tiempo durante la carga y la descarga",
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63.2%'], [RC.tau, 36.8, '36.8%', 6, -6]] })}</div>
      <p class="hintline">Haz clic para levantarlo: Δ<i>V</i><sub>R</sub> disminuye mientras Δ<i>V</i><sub>C</sub> crece.</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: "20 kΩ, 100 µF: τ = 2.0 s",
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `La placa azul es el alambre entre <i>A</i> y una distancia Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> corriente arriba. Cada electrón en ella cruza <i>A</i> dentro de Δ<i>t</i>, así que la carga que pasa por <i>A</i> es <i>nqA</i>Δ<i>x</i> y la corriente es <i>nqAv</i><sub>d</sub>.`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [["longitud de la rebanada Δx", `${f(dx * 1e3, 2)} mm (dibujado con 1.5 unidades)`], ["tiempo en cruzar Δt = Δx/v_d", `${f(dt, 1)} s`], ["carga en ella nqAΔx", `${f(Q, 1)} C`], ["I = Q/Δt", `${f(Q / dt, 2)} A`], ["tiempo entre colisiones", `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `El alambre grueso se separa en cuatro hilos delgados, cada uno igual al alambre delgado. Cuatro caminos iguales en paralelo llevan cuatro veces la corriente con el mismo voltaje: una cuarta parte de la resistencia.`,
    facts: s => { const L = M.resLength(s.clock); return [["longitud L", `${f(L)} m`], ["delgado: R = ρL/A", `${f(M.rThin(L))} Ω, I ${f(1.5 / M.rThin(L))} A`], ["grueso: R/4", `${f(M.rThick(L))} Ω, I ${f(1.5 / M.rThick(L))} A`], ["ρ (nicromo)", `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `Flechas azules: el campo en el resistor, apuntando hacia abajo de la pendiente. En los cables ideales no hay pendiente, así que no se necesita campo: resistencia cero, voltaje cero. Los ${M.OHM.E} V completos se gastan en el resistor.`,
    facts: () => [["aumento en la batería", `+${M.OHM.E} V`], ['wires', "0 V"], ["caída en el resistor IR", `−${f(ohmI * M.OHM.R, 1)} V`], ['current', `${f(ohmI, 1)} A`], ["alrededor de la malla", "0 V"]] },
  bulb: { text: `Bajo el vidrio hay una espiral de alambre delgado de tungsteno: un resistor que se calienta hasta brillar. El foco no es más que ${M.BULB.R} Ω en el circuito.`,
    facts: s => { const t = s.clock % M.BULB.run; return [["P = IΔV", `${f(bulbP, 1)} W`], ["P = I²R", `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ["P = ΔV²/R", `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ["energía hasta ahora E = Pt", `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `Dentro: una fem ideal de ${M.CELL.E} V y un resistor de ${M.CELL.r} Ω en serie. Levantada, la batería sube la carga ${M.CELL.E} V y el resistor interno le quita <i>Ir</i> antes de la terminal.`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [["carga R", `${f(R)} Ω`], ["corriente I = ℰ/(R + r)", `${f(I)} A`], ["pérdida interna Ir", `${f(I * M.CELL.r)} V`], ["ΔV en las terminales = ℰ − Ir", `${f(M.terminalV(I))} V`], ["potencia del foco", `${f(M.loadP(R))} W`], ["desperdiciada en el interior I²r", `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `Levantada, la batería sube 9 V y la corriente baja dos rampas, una tras otra: 3 V por los 2 Ω, 6 V por los 4 Ω. A mayor resistor, mayor parte del voltaje.`,
    facts: () => [['R_eq', "6 Ω"], ["I (en todos lados)", "1.5 A"], ['ΔV₁', "3.0 V"], ['ΔV₂', "6.0 V"], ['sum', "9.0 V"]] },
  parallel: { text: `Levantado, el riel izquierdo está a 9 V y el derecho a 0 V, así que cada rama cae los 9 V completos. Cada una toma su propia corriente, ΔV/R; los rieles llevan la suma.`,
    facts: () => [["ΔV en cada rama", "9.0 V"], ["I₁ (2 Ω)", "4.50 A"], ["I₂ (4 Ω)", "2.25 A"], ["I₃ (6 Ω)", "1.50 A"], ['battery', "8.25 A"], ['R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `Levantado: 5 V por R<sub>1</sub>, luego los 4 V restantes de dos maneras a la vez: todos de una vez por R<sub>3</sub>, o en tres pasos de 2, 1 y 1 V por R<sub>2</sub>, R<sub>4</sub> y R<sub>5</sub>.`,
    facts: () => [['R_eq', `${f(M.COMBO.Req, 1)} Ω`], ["corriente de la batería", "2.5 A"], ["a través de R₁", "5.0 V"], ["en R₃", "4.0 V, 2.0 A"], ["R₂, R₄, R₅", "2.0, 1.0, 1.0 V a 0.5 A"]] },
  kirch: { text: `Levantado, cada punto está en su potencial. La bola azul recorre la malla 1 y luego la malla 2, sumando cada subida y cada caída. Siempre regresa al punto de partida: ΣΔV = 0.`,
    facts: s => [["V en A", `${f(kr.V.a)} V`], ["V en B", `${f(kr.V.b)} V`], ["I₁ = I₂ + I₃", `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ["recorrido de la malla", `${s.walk.loop}`], ["ΣΔV hasta ahora", `${f(s.walk.sum)} V`]] },
  rc: { text: `Levantado: la batería sube 12 V; la rampa del resistor es <i>IR</i>, el escalón del capacitor es <i>q</i>/<i>C</i>. En la carga, la parte del resistor disminuye mientras crece la del capacitor; siempre suman 12 V. En la descarga, la batería queda fuera y el escalón del capacitor impulsa la corriente de regreso.`,
    facts: s => { const r = s.rc; return [['switch', r.charging ? "a: carga" : "b: descarga"], ["t desde la conmutación", `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['q', `${vC(r.Q * 1e3)} mC (${f(100 * r.Q / RC.Qmax, 1)}%)`], ['I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ["almacenada q²/2C", `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};

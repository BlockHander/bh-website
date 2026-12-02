// Chapter 15, page by page (after the AP Physics C E&M organizer, Unit 8). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS as ST } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const GREY = COLOR.mid;

// ---------- small SVG charts for the left page: two quantities, one axis each side ----------
const W = 420, HH = 160, P = { l: 44, r: 44, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (HH - P.t - P.b) };
function chart({ L, Rt, series, xlabel, ylabel, rlabel, marks = [], cursors = [], label, under = '' }) {
  const { x0, x1 } = L, sx = x => CH.sx(x, x0, x1), sy = (y, a = L) => CH.sy(y, a.y0, a.y1);
  const paths = series.map(s => { const a = s.r ? Rt : L, c = s.r ? GREY : null;
    return `<path class="curve"${c ? ` style="stroke:${c}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y, a).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1], a) - 6}"${c ? ` style="fill:${c}"` : ''}>${s.tag[2]}</text>` : ''); }).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = L.y0 < 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${HH - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(L.y1) + 4}" text-anchor="end">${L.y1}</text><text class="ax" x="${P.l - 6}" y="${sy(L.y0) + 4}" text-anchor="end">${L.y0}</text>
    <text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y1, Rt) + 4}" style="fill:${GREY}">${Rt.y1}</text><text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y0, Rt) + 4}" style="fill:${GREY}">${Rt.y0}</text>
    <text class="ax" x="${P.l}" y="${HH - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${HH - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="lab" x="${W - P.r - 6}" y="${P.t + 13}" text-anchor="end" style="fill:${GREY}">${rlabel}</text>
    <text class="ax" x="${(P.l + W - P.r) / 2}" y="${HH - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, r]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${r ? ` style="fill:${GREY}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges (left and right axes), shared with the live cursors in main.js
export const R = {
  phi0: { x0: 0, x1: 6, y0: -40, y1: 40 }, emf0: { x0: 0, x1: 6, y0: -45, y1: 45 },
  i1: { x0: 0, x1: 6, y0: -2, y1: 2 }, emf2: { x0: 0, x1: 6, y0: -0.3, y1: 0.3 },
  phiW: { x0: 0, x1: 3, y0: 0, y1: 1.5 }, emfW: { x0: 0, x1: 3, y0: 0, y1: 2 },
  phiX: { x0: 0, x1: 2, y0: -40, y1: 40 }, emfX: { x0: 0, x1: 2, y0: -60, y1: 60 },
  v: { x0: 0, x1: 5, y0: 0, y1: 1 }, pw: { x0: 0, x1: 5, y0: 0, y1: 0.2 },
  iS: { x0: 0, x1: 4, y0: -2, y1: 2 }, eS: { x0: 0, x1: 4, y0: -6, y1: 6 },
  iRL: { x0: 0, x1: 8, y0: -3, y1: 3 }, vRL: { x0: 0, x1: 8, y0: -12, y1: 12 },
  qLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 }, iLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 },
};
// live energy bars (the LC circuit): heights set in main.js, full height = the total Q²/2C
export const BARS = { x: 90, w: 56, gap: 50, base: 112, top: 16 };
const barChart = (key, items, top) => `<svg class="chart" viewBox="0 0 ${W} ${BARS.base + 26}" role="img" aria-label="Energy bar chart, live">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.top}" y2="${BARS.top}" style="stroke:${COLOR.faint};stroke-dasharray:3 3"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${top}</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;
const sq = k => `un cuadro de la cuadrícula = ${k}`;
const two = (l, r, o) => `<div class="charts">${chart({ L: R[l], Rt: R[r], cursors: [[l], [r, 1]], ...o })}</div>`;

// Lenz's four cases, from the model at mid-run
const lenzRows = M.CASES.map(c => {
  const r = M.lenzCase(c, M.LENZ.run * 0.6), Bdir = r.Bx < 0 ? '←' : '→', grows = c.move === 'in';
  return `<tr><td>${c.name}</td><td>${Bdir} ${grows ? 'growing' : 'shrinking'}</td><td>${f(r.emf * 1e6, 1)} µV</td><td>${r.emf > 0 ? '←' : '→'}</td></tr>`;
}).join('');
const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 15", title: "Inducción", sub: "un flujo cambiante produce una fem",
    body: `
      <p class="lede">Las corrientes producen campos magnéticos. Faraday encontró lo inverso: un flujo magnético <b>variable</b> a través de una espira impulsa una corriente en ella.</p>
      <div class="eq">${tex(String.raw`\Phi_B = \int \vec{B}\cdot d\vec{A}\qquad \mathcal{E} = -\frac{d\Phi_B}{dt}`)}</div>
      <p>El flujo es el campo sumado sobre una superficie que abarca la espira, en webers (T·m²); <i>N</i> vueltas dan ${tex.inline(String.raw`\mathcal{E} = -N\frac{d\Phi}{dt}`)}. La fem es ${tex.inline(String.raw`\oint \vec{E}\cdot d\vec{s}`)} de un <b>campo eléctrico inducido</b> que no tiene principio ni fin: no es conservativo. Aquí un imán se acerca a una espira y se aleja; ε es la pendiente negativa de Φ.</p>
      ${two('phi0', 'emf0', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "Flujo a través de la espira y fem, contra el tiempo",
        series: [{ pts: samples(160, 0, 6, t => M.fluxScene(t).Phi * 1e6) }, { r: 1, pts: samples(160, 0, 6, t => M.fluxScene(t).emf * 1e6) }] })}
      <p class="hintline">Haz clic en la espira para ver B·dA parte por parte. 1 m = 10 cuadros; ${sq("5 mA")}.</p>`,
    cam: { target: [ST.flux + 1.0, 1.7, 0], az: 30, el: 12, dist: 13 }, lit: 'flux', scene: 'flux', look: {},
    fig: "Un imán que entra y sale de una espira",
  },
  {
    kicker: '15.1', title: "Ley de Lenz", sub: "la corriente se opone al cambio",
    body: `
      <p class="lede">El signo menos: la corriente inducida produce un campo <i>B</i><sub>ind</sub> que <b>se opone al cambio</b> de flujo, no al flujo mismo.</p>
      <table class="data"><tr><th>caso</th><th>B en la espira</th><th>ε</th><th>B<sub>ind</sub></th></tr>${lenzRows}</table>
      <ul class="rules">
        <li>flujo creciente: <i>B</i><sub>ind</sub> apunta contra <i>B</i>;</li>
        <li>flujo decreciente: <i>B</i><sub>ind</sub> apunta con <i>B</i>;</li>
        <li>la regla de la mano derecha convierte <i>B</i><sub>ind</sub> en <i>I</i>.</li>
      </ul>
      <p>Es conservación de la energía: la espira repele un polo que se acerca y atrae uno que se aleja, así que producir la corriente requiere trabajo. En un metal sólido, el mismo frenado produce <b>corrientes parásitas</b>, que lo calientan. Vector de área hacia la izquierda: Φ > 0 cuando <i>B</i> apunta a la izquierda.</p>
      <p class="hintline">Haz clic en una espira para ver su propio campo, en línea punteada. <i>I</i> y las flechas punteadas solo indican la dirección; ${sq("10 mT")}.</p>`,
    cam: { target: [ST.lenz - 0.35, 2.1, 0], az: 26, el: 8, dist: 21 }, lit: 'nIn', scene: 'lenz', look: {},
    fig: "N o S, acercándose o alejándose",
  },
  {
    kicker: '15.2', title: "Inducción mutua", sub: "una corriente, la fem de otra",
    body: `
      <p class="lede">Una corriente variable en la bobina 1 cambia su campo a través de la bobina 2. Ese flujo es proporcional a <i>I</i><sub>1</sub>, así que</p>
      <div class="eq">${tex(String.raw`\mathcal{E}_2 = -N_2\frac{d\Phi_2}{dt} = -M\frac{dI_1}{dt}`)}</div>
      <p>La <b>inductancia mutua</b> <i>M</i> depende de la geometría: ${f(M.COILS.M * 1e6, 0)} µH para estas bobinas de 100 vueltas. Con un <b>núcleo de hierro</b>, el hierro lleva el flujo a través de ambos devanados, μ<sub>r</sub> ≈ ${M.CORE.muR} veces más fuerte: <i>M</i> = ${f(M.CORE.M * 1e3, 0)} mH. Cuando <i>I</i>(<i>t</i>) aumenta, <i>B</i>(<i>t</i>) crece hacia la izquierda y <i>B</i><sub>ind</sub> apunta a la derecha.</p>
      ${two('i1', 'emf2', { xlabel: "t (s)", ylabel: "I₁ (A)", rlabel: "ε₂ (mV)", label: "Corriente en la bobina 1 y fem en la bobina 2, contra el tiempo",
        series: [{ pts: samples(120, 0, 6, t => M.coilsScene(t).I1) }, { r: 1, pts: samples(120, 0, 6, t => M.coilsScene(t).emf * 1e3) }] })}
      <p class="hintline">Haz clic en cualquiera. ${sq("4 A")} en la bobina 1, 0.5 mA en la bobina 2, 0.25 T en el hierro.</p>`,
    cam: { target: [ST.mutual, 1.95, 0], az: 26, el: 10, dist: 13.5 }, lit: 'mutual', scene: 'mutual', look: {},
    fig: "Dos bobinas; un núcleo de hierro",
  },
  {
    kicker: '15.3', title: "Alejándose de un alambre", sub: "hacia un campo más débil",
    body: `
      <p class="lede">Una espira de ${M.WIRE.b * 100} × ${M.WIRE.a * 100} cm se aleja de un alambre que lleva ${M.WIRE.I} A a ${M.WIRE.v * 100} cm/s. ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)} varía, así que súmalo en franjas:</p>
      ${steps([
        [tex.inline(String.raw`\Phi = \int_r^{r+a} \frac{\mu_0 I}{2\pi s}\,b\,ds`), 'strips'],
        [tex.inline(String.raw`\quad = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{r + a}{r}\right)`), ''],
        [tex.inline(String.raw`\mathcal{E} = \frac{\mu_0 Iabv}{2\pi r(r + a)}`), tex.inline(String.raw`-\frac{d\Phi}{dt}`)],
      ])}
      <p>Debajo del alambre, <i>B</i> apunta hacia dentro de la página y disminuye, así que la corriente va en sentido horario, añadiendo campo hacia dentro de la página.</p>
      ${two('phiW', 'emfW', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "Flujo y fem en función del tiempo",
        series: [{ pts: samples(90, 0, 3, t => M.wireScene(t).Phi * 1e6) }, { r: 1, pts: samples(90, 0, 2.999, t => M.wireScene(t).emf * 1e6) }] })}
      <p class="hintline">Haz clic en la espira para ver sus franjas. Área de ⊗ ∝ <i>B</i>. ${sq("0.4 mA")}.</p>`,
    cam: { target: [ST.wire - 0.3, 2.2, 0], az: 6, el: 6, dist: 17 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Alambre largo, espira que se aleja",
  },
  {
    kicker: '15.4', title: "Fem de movimiento", sub: "una barra que se mueve en un campo",
    body: `
      <p class="lede">Una barra metálica se mueve a <i>v</i> a través de <i>B</i>. Cada carga en ella también se mueve y siente <i>F</i> = <i>qv</i>×<i>B</i> a lo largo de la barra.</p>
      <p>La carga libre se desliza hasta que + se acumula en un extremo y − en el otro. Su campo <i>E</i> empuja de regreso; la carga deja de moverse cuando</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad \mathcal{E} = EL = BLv`)}</div>
      <table class="data">
        <tr><td><i>B</i>, <i>L</i>, <i>v</i></td><td>${M.BAR.B} T, ${M.BAR.L * 100} cm, ${M.BAR.v} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`E = vB`)}</td><td>${f(M.BAR.E, 2)} V/m</td></tr>
        <tr><td>${tex.inline(String.raw`\mathcal{E} = BLv`)}</td><td>${f(M.BAR.emf, 2)} V</td></tr>
      </table>
      <p>Nada cierra el circuito, así que una vez separadas las cargas <b>no fluye corriente</b>. Si detienes la barra, las cargas se dispersan de nuevo.</p>
      <p class="hintline">Haz clic en la barra para ver las dos fuerzas sobre una carga. 1 m = 4 cuadros; ${sq("0.25 V/m")}.</p>`,
    cam: { target: [ST.bar, 1.75, 0], az: 8, el: 6, dist: 15 }, lit: 'bar', scene: 'bar', look: {},
    fig: "Una barra a 0.5 m/s en un campo de 0.4 T",
  },
  {
    kicker: '15.5', title: "A través de un campo", sub: "solo cuentan los bordes",
    body: `
      <p class="lede">Una espira de ${M.CROSS.w * 100} × ${M.CROSS.h * 100} cm cruza una región de ${M.CROSS.W * 100} cm con ${M.CROSS.B} T a ${M.CROSS.v} m/s.</p>
      <table class="data">
        <tr><th>etapa</th><th>Φ</th><th>ε</th></tr>
        <tr><td>entrando</td><td>crece</td><td>${tex.inline(String.raw`-Bhv = -${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)}\ \text{mV}`)}</td></tr>
        <tr><td>toda dentro</td><td>constante ${tex.inline(String.raw`Bhw`)}</td><td>0</td></tr>
        <tr><td>saliendo</td><td>disminuye</td><td>+${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)} mV</td></tr>
      </table>
      <p>En un campo uniforme, los dos lados verticales tienen <i>BLv</i> y empujan en el mismo sentido; a lo largo de la espira se cancelan. Solo hay corriente mientras un lado está dentro y el otro fuera: ${f(M.CROSS.B * M.CROSS.h * M.CROSS.v / M.CROSS.R * 1e3, 0)} mA a través de ${M.CROSS.R} Ω.</p>
      ${two('phiX', 'emfX', { xlabel: "t (s)", ylabel: "Φ (mWb)", rlabel: "ε (mV)", label: "Flujo y fem en función del tiempo",
        series: [{ pts: samples(200, 0, 2, t => M.crossScene(t).Phi * 1e3) }, { r: 1, pts: samples(400, 0, 1.999, t => M.crossScene(t).emf * 1e3) }] })}
      <p class="hintline">Haz clic en la espira para ver el empuje de cada lado. ${sq("0.2 A")}.</p>`,
    cam: { target: [ST.crossing, 1.75, 0], az: 6, el: 6, dist: 15 }, lit: 'crossing', scene: 'crossing', look: {},
    fig: "Entra, atraviesa, sale",
  },
  {
    kicker: '15.6', title: "Una barra sobre rieles", sub: "fem de movimiento con un circuito",
    body: `
      <p class="lede">Unos rieles unidos por un resistor cierran el circuito. A la barra se le da ${M.RAIL.v0} m/s y se suelta.</p>
      ${steps([
        [tex.inline(String.raw`\Phi = BLx,\quad \mathcal{E} = BLv,\quad I = \frac{BLv}{R}`), 'counterclockwise'],
        [tex.inline(String.raw`F = ILB = \frac{B^2L^2v}{R}`), 'backward'],
        [tex.inline(String.raw`v = v_0e^{-t/\tau},\quad \tau = \frac{mR}{B^2L^2}`), `${f(M.RAIL.tau, 1)} s`],
      ])}
      <p>El freno crece con la rapidez, así que la barra se frena exponencialmente y recorre ${f(M.RAIL.v0 * M.RAIL.tau * 100, 0)} cm. La potencia que necesita, <i>Fv</i>, es exactamente <i>I</i><sup>2</sup><i>R</i>: los ${f(0.5 * M.RAIL.m * M.RAIL.v0 ** 2 * 1e3, 0)} mJ de energía cinética terminan como calor.</p>
      ${two('v', 'pw', { xlabel: "t (s)", ylabel: "v (m/s)", rlabel: "P = I²R (W)", label: "Rapidez de la barra y potencia disipada contra el tiempo; el área sombreada es el calor",
        under: `<path data-area="pw" style="fill:${COLOR.grid}"/>`, series: [{ pts: samples(100, 0, 5, t => M.railScene(t).v) }, { r: 1, pts: samples(100, 0, 5, t => M.railScene(t).P) }], marks: [[M.RAIL.tau, M.RAIL.v0 / Math.E, "v₀/e en τ"]] })}
      <p class="live" id="raillive"></p>
      <p class="hintline">Haz clic en el circuito. ${sq("2 A")}, o 0.25 N.</p>`,
    cam: { target: [ST.rails, 1.7, 0], az: 6, el: 7, dist: 15.5 }, lit: 'rails', scene: 'rails', look: {},
    fig: "Frenada por su propia corriente",
  },
  {
    kicker: '15.7', title: "Inductancia", sub: "una bobina se opone a su propio cambio",
    body: `
      <p class="lede">La corriente de una bobina produce flujo a través de sus propias vueltas. Si cambias la corriente, cambia el flujo e induce una <b>fem inversa</b> que se opone al cambio.</p>
      ${steps([
        [tex.inline(String.raw`L = \frac{N\Phi}{I},\quad \mathcal{E}_L = -L\frac{dI}{dt}`), "henrys, H"],
        [tex.inline(String.raw`B = \mu_0 nI\quad\Rightarrow\quad L = \frac{\mu_0 N^2 A}{\ell}`), `${f(M.SOL.L * 1e3, 2)} mH`],
        [tex.inline(String.raw`U = \tfrac12 LI^2,\quad u = \frac{B^2}{2\mu_0}`), 'stored'],
      ])}
      <p>${M.SOL.N} vueltas en ${M.SOL.len * 100} cm, radio ${M.SOL.r * 100} cm (μ<sub>0</sub><i>nI</i> es ${f((1 - M.solCentreB(1) / (M.MU0 * M.SOL.n)) * 100, 0)} % mayor para una bobina tan corta). Aumentar de 0 a ${M.SOL.Imax} A en ${M.SOL.ramp} s da ε<sub><i>L</i></sub> = ${f(-M.SOL.L * M.SOL.Imax / M.SOL.ramp * 1e3, 2)} mV; con una corriente constante, ninguna. Los inductores suavizan los cambios bruscos.</p>
      ${two('iS', 'eS', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ε_L (mV)", label: "Corriente y fem inducida contra el tiempo",
        series: [{ pts: samples(200, 0, 4, t => M.solCurrent(t).I) }, { r: 1, pts: samples(400, 0, 3.999, t => M.solScene(t).emfL * 1e3) }] })}
      <p class="hintline">Se dibujan 25 de 400 vueltas. Haz clic para ver el flujo de una vuelta. ${sq("5 mT")}.</p>`,
    cam: { target: [ST.solenoid, 1.85, 0], az: 22, el: 12, dist: 11.5 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: "Un solenoide con corriente en aumento lineal",
  },
  {
    kicker: '15.8', title: "Circuitos RL", sub: "crecimiento y decaimiento, τ = L/R",
    body: `
      <p class="lede">${M.RL.E} V, ${M.RL.R} Ω, ${M.RL.L} H. Alrededor del circuito ${tex.inline(String.raw`\mathcal{E} - IR - L\frac{dI}{dt} = 0`)}, así que</p>
      <div class="eq">${tex(String.raw`I = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right),\quad \tau = \frac{L}{R}`)}</div>
      <p>Al principio el inductor es un <b>interruptor abierto</b>: <i>I</i> = 0, y los ${M.RL.E} V caen en él. Después es <b>un simple alambre</b>: ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R} = ${f(M.RL.Imax, 0)}\ \text{A}`)}. Si quitas la batería, mantiene la corriente, <i>I</i><sub>0</sub><i>e</i><sup>−<i>t</i>/τ</sup>, mientras que ${tex.inline(String.raw`\tfrac12 LI^2 = ${f(0.5 * M.RL.L * M.RL.Imax ** 2, 0)}\ \text{J}`)} se convierte en calor. τ = ${f(M.RL.tau, 1)} s.</p>
      ${two('iRL', 'vRL', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ΔV (V)", label: "Corriente y voltaje del inductor contra el tiempo, crecimiento y luego decaimiento",
        series: [{ pts: samples(320, 0, 7.999, t => M.rlScene(t).I) }, { r: 1, pts: samples(320, 0, 7.999, t => M.rlScene(t).VL), tag: [4.6, -8.5, "L dI/dt"] }],
        marks: [[M.RL.tau, M.rlScene(M.RL.tau).I, '63 %'], [M.RL.phase + M.RL.tau, M.rlScene(M.RL.phase + M.RL.tau).I, '37 %']] })}
      <p class="hintline">Negro: <i>I</i>, e <i>IR</i> en la escala derecha. Haz clic en el circuito para ver cada ΔV. ${sq("4 A")}.</p>`,
    cam: { target: [ST.rl - 0.15, 1.75, 0], az: 8, el: 8, dist: 14 }, lit: 'rl', scene: 'rl', look: {},
    fig: "12 V, 4 Ω, 2 H",
  },
  {
    kicker: '15.9', title: "Oscilaciones LC", sub: "carga que oscila a través de una bobina",
    body: `      <p class="lede">Carga un capacitor de ${f(M.LC.C * 1e6, 0)} µF a ${f(M.LC.Q * 1e6, 0)} µC y conéctalo a una bobina de ${f(M.LC.L * 1e3, 0)} mH. La carga fluye por la bobina, se pasa de largo, carga las placas en sentido contrario y vuelve a fluir de regreso.</p>
      ${steps([
        [tex.inline(String.raw`\frac{q}{C} + L\frac{dI}{dt} = 0`), "regla de las mallas"],
        [tex.inline(String.raw`L\frac{d^2q}{dt^2} + \frac{q}{C} = 0`), tex.inline(String.raw`I = \frac{dq}{dt}`)],
        [tex.inline(String.raw`q = Q\cos\omega t,\quad I = -\omega Q\sin\omega t`), tex.inline(String.raw`\omega = \frac{1}{\sqrt{LC}} = ${f(M.LC.w, 0)}\ \text{rad/s}`)],
      ])}
      <p>El periodo es ${tex.inline(String.raw`T = 2\pi\sqrt{LC} = ${f(M.LC.T * 1e3, 2)}\ \text{ms}`)} (${f(M.LC.f, 0)} Hz); la figura corre ${Math.round(M.LC.slow / 10) * 10}× más lenta. La corriente alcanza su máximo, ω<i>Q</i> = ${f(M.LC.Imax * 1e3, 0)} mA, cuando <i>q</i> pasa por 0, y es cero cuando las placas están llenas: un cuarto de periodo después. La fem inducida de la bobina es la que mantiene la corriente más allá de <i>q</i> = 0.</p>
      ${two('qLC', 'iLC', { xlabel: "t (ms)", ylabel: "q (µC)", rlabel: "I (mA)", label: "Carga en la placa superior y corriente contra tiempo",
        series: [{ pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).q * 1e6) }, { r: 1, pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).I * 1e3) }],
        marks: [[M.LC.T * 1e3, 100, 'T', 6, 14]] })}
      <div class="eq">${tex(String.raw`\frac{q^2}{2C} + \tfrac12 LI^2 = \frac{Q^2}{2C} = ${f(M.LC.U * 1e3, 2)}\ \text{mJ}`)}</div>
      <div class="charts">${barChart('lc', [['UE', "U_E = q²/2C", COLOR.blueLo], ['UB', "U_B = ½LI²", COLOR.lo], ['U', 'total', COLOR.board]], `${f(M.LC.U * 1e3, 2)} mJ`)}</div>
      <table class="data"><tr><th>masa en un resorte</th><th>circuito LC</th></tr>
        <tr><td>${tex.inline(String.raw`x,\quad v`)}</td><td>${tex.inline(String.raw`q,\quad I`)}</td></tr>
        <tr><td>${tex.inline(String.raw`m,\quad k`)}</td><td>${tex.inline(String.raw`L,\quad 1/C`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kx^2,\quad \tfrac12 mv^2`)}</td><td>${tex.inline(String.raw`q^2/2C,\quad \tfrac12 LI^2`)}</td></tr></table>
      <p class="hintline">Haz clic en las placas o en la bobina para ver la energía de cada una. ${sq("10 kV/m (E), 2 mT (B), 100 mA (I)")}.</p>`,
    cam: { target: [ST.lc + 0.3, 1.8, 0], az: 8, el: 8, dist: 12.5 }, lit: 'lcCap', scene: 'lc', look: {},
    fig: "25 µF, 40 mH, 100 µC",
  },
];

// ---------- click a scene: what it breaks into ----------
const lenzPlate = c => ({
  text: c.move === 'in'
    ? `El polo ${c.pole} se acerca, así que más de su campo atraviesa la espira. La espira responde con una corriente cuyo propio campo (línea punteada) apunta en sentido contrario a través de ella, y su cara cercana también se vuelve un polo ${c.pole}: polos iguales, así que el imán es empujado hacia atrás.`
    : `El polo ${c.pole} se aleja, así que menos de su campo atraviesa la espira. Ahora la corriente produce un campo (línea punteada) que apunta en el mismo sentido a través de la espira, para compensar la pérdida; su cara cercana se vuelve un polo ${c.pole === 'N' ? 'S' : 'N'} y atrae al imán de regreso.`,
  facts: s => { const r = M.lenzCase(c, s.lenz.t); return [['distance', `${f(r.d * 100, 1)} cm`], ["B en el centro", `${f(Math.abs(r.Bx) * 1e3, 2)} mT ${r.Bx < 0 ? '←' : '→'}`], ["Φ (vector de área ←)", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 2)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; },
});
export const PLATES = {
  flux: { text: `Extiende una superficie plana sobre la espira y divídela en pequeños parches dA. En cada uno, B·dA es el campo que la atraviesa perpendicularmente por el área del parche (flechas grises: la componente a lo largo del eje de la espira). Súmalos todos y tienes Φ. Cerca del imán las flechas son largas; al alejarse se reducen casi a nada.`,
    facts: s => { const r = M.fluxScene(s.flux.t); return [["distancia del imán", `${f(r.d * 100, 1)} cm`], ["B en el centro", `${f(r.Bc * 1e3, 2)} mT`], ["Φ = ∫B·dA", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 1)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; } },
  ...Object.fromEntries(M.CASES.map(c => [c.key, lenzPlate(c)])),
  mutual: { text: `Las líneas de campo de la bobina 1 (se desvanecen con su corriente) atraviesan la bobina 2. El flujo a través de cada espira de la bobina 2 es ${tex.inline(String.raw`\frac{MI_1}{N_2}`)}. Mientras I₁ aumenta, la corriente de la bobina 2 produce un campo opuesto (punteado); mientras I₁ disminuye, en el mismo sentido.`,
    facts: s => { const r = M.coilsScene(s.coil.t); return [['I₁', `${f(r.I1, 2)} A`], ['dI₁/dt', `${f(r.dI1, 2)} A/s`], ['M', `${f(M.COILS.M * 1e6, 0)} µH`], ["ε₂ = −M dI₁/dt", `${f(r.emf * 1e3, 3)} mV`], ["I₂ (R = 1 Ω)", `${f(r.I2 * 1e3, 3)} mA`]]; } },
  core: { text: `Con el secundario levantado: el hierro guía el flujo, así que el mismo Φ = BA pasa por cada espira de ambos devanados. La fem del secundario es N₂ veces la de una espira, y ${tex.inline(String.raw`\frac{\mathcal{E}_2}{\mathcal{E}_1} = \frac{N_2}{N_1}`)}, que es como un transformador cambia el voltaje.`,
    facts: s => { const r = M.coreScene(s.coil.t); return [['I₁', `${f(r.I1, 3)} A`], ["B = μᵣμ₀N₁I₁/ℓ", `${f(r.B, 3)} T`], ["sin hierro", `${f(r.Bair * 1e3, 3)} mT`], ["Φ por espira", `${f(r.Phi * 1e6, 1)} µWb`], ["ε₂ = −N₂ dΦ/dt", `${f(r.emf2 * 1e3, 2)} mV`], ['ε₂/ε₁', `${f(r.emf2 / (r.emf1 || 1e-30), 2)}`]]; } },
  wire: { text: `B cambia a lo ancho de la espira pero no a lo largo del cable, así que corta la espira en franjas paralelas al cable, cada una de ancho b y altura dr (sombreadas según su campo). Cada una contiene B(r)·b dr de flujo; la integral da el logaritmo. De forma equivalente, el lado cercano corta campo a B_cerca bv, el lado lejano a B_lejos bv, y la diferencia es ε.`,
    facts: s => { const r = M.wireScene(s.wire.t); return [["r (lado cercano)", `${f(r.r * 100, 1)} cm`], ["B cercano", `${f(r.Bnear * 1e6, 0)} µT`], ["B lejano", `${f(r.Bfar * 1e6, 0)} µT`], ['Φ', `${f(r.Phi * 1e6, 3)} µWb`], ["ε = (B_cercano − B_lejano)bv", `${f(r.emf * 1e6, 3)} µV`], ["I (R = 10 mΩ)", `${f(r.I * 1e3, 3)} mA`]]; } },
  bar: { text: `Una carga + en la barra. La fuerza magnética qv×B la empuja hacia arriba por la barra; el campo E de las cargas ya acumuladas en los extremos la empuja hacia abajo con qE. En equilibrio, solo se mueve junto con la barra. El trabajo por carga a lo largo de la barra es vB·L = ε.`,
    facts: s => { const r = M.barScene(s.bar.t, s.bar.resting); return [['v', `${f(r.v, 2)} m/s`], ["qvB (carga de un protón)", `${(r.Fmag).toExponential(2)} N`], ['qE', `${(M.E_CHARGE * r.E).toExponential(2)} N`], ["E = vB", `${f(r.E, 2)} V/m`], ["ε = BLv", `${f(r.emf, 3)} V`], ['current', '0']]; } },
  crossing: { text: `En cada lado vertical que está en el campo, v×B empuja la carga hacia arriba por el lado con una fem BLv. Cuando solo un lado está dentro, ese empuje impulsa la corriente por la espira. Con ambos dentro, los empujes chocan de frente en la espira y se cancelan: ε = 0, aunque la espira se mueva a través de un campo.`,
    facts: s => { const r = M.crossScene(s.cross.t); return [["lado delantero", r.inLead ? "dentro del campo" : 'outside'], ["lado trasero", r.inTrail ? "dentro del campo" : 'outside'], ["cada lado BLv", `${f(r.sideEmf * 1e3, 0)} mV`], ['Φ', `${f(r.Phi * 1e3, 1)} mWb`], ["ε alrededor de la espira", `${f(r.emf * 1e3, 0)} mV`], ["I = ε/R", `${f(r.I * 1e3, 0)} mA`]]; } },
  rails: { text: `El área sombreada Lx es la espira por la que pasa el flujo, y crece al moverse la barra. La corriente que induce sube por la barra, e ILB sobre esa corriente apunta hacia atrás (rojo: la única fuerza horizontal, la fuerza neta). La potencia de frenado Fv es lo que calienta el resistor.`,
    facts: s => { const r = M.railScene(s.rail.t); return [['v', `${f(r.v, 3)} m/s`], ["ε = BLv", `${f(r.emf, 3)} V`], ["I = ε/R", `${f(r.I, 3)} A`], ["F = ILB", `${f(r.F, 3)} N`], ["Fv", `${f(r.F * r.v, 4)} W`], ['I²R', `${f(r.P, 4)} W`], ["calor hasta ahora", `${f(r.heat * 1e3, 1)} mJ`]]; } },
  solenoid: { text: `Dentro de una bobina larga B = μ₀nI es uniforme, así que cada espira contiene Φ = BA (la espira sombreada). Las N espiras juntas contienen NΦ, y ${tex.inline(String.raw`\frac{N\Phi}{I}`)} es la inductancia. Cuando I cambia, NΦ cambia, y la fem inducida ${tex.inline(String.raw`-L\frac{dI}{dt}`)} apunta de modo que se oponga: + por donde entra la corriente mientras aumenta.`,
    facts: s => { const r = M.solScene(s.sol.t); return [['I', `${f(r.I, 2)} A`], ["B = μ₀nI", `${f(r.B * 1e3, 2)} mT`], ["Φ por espira = BA", `${f(r.Phi * 1e6, 2)} µWb`], ["NΦ = LI", `${f(r.NPhi * 1e3, 3)} mWb`], ["ε_L = −L dI/dt", `${f(r.emfL * 1e3, 2)} mV`], ["U = ½LI²", `${f(r.U * 1e3, 2)} mJ`]]; } },
  rl: { text: `Recorre la espira siguiendo la corriente: sube por la batería (+ε, mientras está conectada), baja por el resistor (−IR), baja por el inductor (${tex.inline(String.raw`-L\frac{dI}{dt}`)}). Siempre suman cero. Cuando la corriente crece, el inductor toma lo que el resistor no; cuando decae, se convierte en la fuente.`,
    facts: s => { const r = M.rlScene(s.rl.t); return [[r.growing ? "creciente, t" : "decreciente, t", `${f(r.s, 2)} s`], ['I', `${f(r.I, 3)} A`], ["ε (batería)", `${f(r.emfBat, 1)} V`], ['IR', `${f(r.VR, 2)} V`], ["L dI/dt", `${f(r.VL, 2)} V`], ["U = ½LI²", `${f(r.U, 2)} J`], ["tasa de calor I²R", `${f(r.P, 2)} W`]]; } },
  lcCap: { text: `La energía está en el campo entre las placas (sombreado: más oscuro con más energía). ${tex.inline(String.raw`\Delta V = \frac{q}{C}`)}, y ${tex.inline(String.raw`U_E = \frac{q^2}{2C} = \tfrac12 C\,\Delta V^2`)}. Conforme las placas se descargan por la bobina, el sombreado se desvanece; regresa cuando las placas se cargan en sentido contrario, con E invertido.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["t (real)", `${f(s.lc.t * 1e3, 2)} ms`], ["q (placa superior)", `${f(r.q * 1e6, 1)} µC`], ["ΔV = q/C", `${f(r.V, 2)} V`], ["E = ΔV/d (d = 1 mm)", `${f(r.E / 1e3, 2)} kV/m`], ["U_E = q²/2C", `${f(r.UE * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
  lcCoil: { text: `La energía está en el campo magnético de la bobina (sombreado). ${tex.inline(String.raw`U_B = \tfrac12 LI^2`)} es máxima cuando q pasa por 0. La fem inducida de la bobina es igual al ΔV del capacitor en todo instante, así que ${tex.inline(String.raw`L\frac{dI}{dt} = -\frac{q}{C}`)}: frena la corriente mientras las placas se llenan y la mantiene mientras se vacían.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["I = dq/dt", `${f(r.I * 1e3, 1)} mA`], ["dI/dt = −q/LC", `${f(r.dI, 0)} A/s`], ["L dI/dt", `${f(M.LC.L * r.dI, 2)} V`], ["B = LI/NA (1600 espiras)", `${f(r.B * 1e3, 3)} mT`], ["U_B = ½LI²", `${f(r.UB * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
};

// Chapter 9, page by page (after the AP Physics C: E&M organizer, Unit 1). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, S, E_SCALE, F_SCALE, PL } from './world.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} × 10<sup>${p < 0 ? '−' + -p : p}</sup>`; };
const sciT = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} \\times 10^{${p < 0 ? '−' + -p : p}}`; };   // sci() as LaTeX
const cm = x => (x * 100).toFixed(0);
const kNC = x => (x / 1000).toFixed(2);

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
const curve = (x0, x1, fn, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });
const clip = (y, y1) => Math.min(y, y1);
// chart ranges shared with main.js (live cursors)
export const RANGE = {
  induce: { x0: 0, x1: Math.ceil(M.INDUCE.run), y0: -1, y1: 4 },
  coulomb: { x0: 15, x1: 50, y0: 0, y1: 4 },
  line: { x0: 10, x1: 40, y0: -0.4, y1: 0.3 },
  field: { x0: 5, x1: 35, y0: 0, y1: 4 },
  dipole: { x0: 10, x1: 50, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 40, y0: 0, y1: 4 },
  ring: { x0: 0, x1: 60, y0: 0, y1: 1.5 },
  plates: { x0: 0, x1: 12, y0: 0, y1: 14 },
};
const at = (k, x = 0, y = 0.4) => [STATIONS[k] + x, y, 0];
const R = RANGE;

const pairF = r => M.coulomb(M.PAIR.q1, M.PAIR.q2, r);
const inducedSeries = () => curve(0, M.INDUCE.run, t => M.induce(t).Qnet / M.nC, 200);

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Carga eléctrica", sub: "contada en electrones",
    body: `
      <p class="lede">Los átomos están formados por partes con carga: <b>protones</b> (+) en el núcleo, <b>electrones</b> (−) a su alrededor y neutrones neutros. Las cargas iguales se repelen; las cargas opuestas se atraen.</p>
      <table class="data">
        <tr><th>partícula</th><th>carga</th><th>masa</th></tr>
        <tr><td>protón</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>electrón</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>neutrón</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>Cantidades iguales: <b>neutro</b>. Electrones de más: <b>negativo</b>. Electrones de menos: <b>positivo</b>. Al cargar sólidos solo se mueven electrones, y toda carga es un múltiplo entero de <i>e</i>.</p>
      <p><b>Conservación de la carga:</b> la carga nunca se crea ni se destruye, solo se mueve. Frota una varilla con piel y una queda con +<i>q</i> y la otra con −<i>q</i>.</p>
      <p class="hintline">Haz clic en los átomos para encontrar el electrón extra y el que falta.</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "Neutro, negativo, positivo",
  },
  {
    kicker: '9.1', title: "Cargar objetos", sub: "cuatro formas de mover electrones",
    body: `
      <p class="lede">Cargar un objeto nunca crea carga. Mueve electrones hacia el objeto, fuera de él o a través de él.</p>
      <table class="data">
        <tr><td><b>fricción</b></td><td>frota piel sobre PVC: los electrones pasan de uno a otro</td></tr>
        <tr><td><b>conducción</b></td><td>por contacto: se reparte en un metal, se queda en su lugar en un aislante</td></tr>
        <tr><td><b>inducción</b></td><td>sin contacto: empuja los electrones de un metal y conéctalo a tierra</td></tr>
        <tr><td><b>polarización</b></td><td>las moléculas de un aislante se estiran y forman dipolos</td></tr>
      </table>
      <p>La varilla de ${f(M.ROD.Q / M.nC, 0)} nC se acerca a ${cm(M.ROD.near)} cm. Los electrones libres de la esfera se amontonan en el lado lejano; la conexión a tierra les permite escapar. La esfera conserva <b>+${f(M.QG / M.nC)} nC</b>, opuesta a la varilla.</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "tiempo (s)", ylabel: "carga neta de la esfera (nC)", cursor: 'induce', label: "Carga neta de la esfera durante el ciclo de inducción",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">El tamaño de la cuenta es la carga superficial σ. Haz clic en la esfera o en el globo.</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "Inducción y polarización",
  },
  {
    kicker: '9.2', title: "Ley de Coulomb", sub: "el inverso del cuadrado",
    body: `
      <p class="lede">La fuerza entre dos cargas puntuales aumenta con el producto de las cargas y disminuye con el cuadrado de la distancia.</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C². Usa los valores absolutos |<i>q</i>|; los signos solo indican si hay atracción o repulsión. Las dos fuerzas son un par de la tercera ley: iguales, aunque una carga sea el doble de la otra.</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "separación r (cm)", ylabel: "fuerza sobre cada una (N)", cursor: 'coulomb', label: "Fuerza contra separación, que disminuye como uno sobre r al cuadrado",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>¿Qué tan fuerte?</b> Si dos personas de ${M.PEOPLE.m} kg, separadas 1 m, tuvieran 1% más protones que electrones: ${sci(M.PEOPLE.q)} C cada una, y <i>F</i> = ${sci(M.PEOPLE.F)} N, suficiente para acelerar la Tierra a ${f(M.PEOPLE.a, 1)} m/s².</p>
      <p class="hintline">${S}× el tamaño real; fuerzas ${cm(F_SCALE.coulomb)} cm por N. Haz clic para ver un par de cargas iguales.</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC y −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "Fuerza neta", sub: "y el punto de equilibrio",
    body: `
      <p class="lede">Con varias cargas, halla cada fuerza sobre tu carga y luego súmalas como vectores: <b>superposición</b>.</p>
      <p>Una carga de prueba de +${f(M.LINE.q0 / M.uC, 1)} μC está entre A (+${M.LINE.qA / M.uC} μC) y B (+${M.LINE.qB / M.uC} μC), separadas ${cm(M.LINE.D)} cm. Ambas la empujan. Los empujes se equilibran donde</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>El punto de equilibrio siempre está <b>más cerca de la carga menor</b>. No tiene que estar entre ellas: si B es negativa, se mueve más allá de B, a ${cm(M.LINE.xEqUnlike)} cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "posición x (cm)", ylabel: "fuerza neta sobre q₀ (N)", cursor: 'line', label: "Fuerza neta sobre la carga de prueba contra la posición, que cruza cero en el punto de equilibrio",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">Fuerzas ${f(F_SCALE.line, 0)} cm por 0.01 N. Haz clic para colocar la carga de prueba en el punto de equilibrio.</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "Una carga de prueba entre A y B",
  },
  {
    kicker: '9.4', title: "El campo eléctrico", sub: "fuerza por unidad de carga",
    body: `
      <p class="lede">Una carga modifica el espacio a su alrededor. Una <b>carga de prueba</b> positiva pequeña <i>q</i><sub>0</sub> colocada en cualquier punto siente una fuerza; el campo es esa fuerza por cada coulomb.</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b> apunta alejándose de <i>Q</i>. Para +<i>Q</i> el campo apunta hacia afuera; para −<i>Q</i>, hacia adentro. Unidades: N/C.</p>
      <table class="data">
        <tr><td><b>líneas de campo</b></td><td>indican la dirección, y la intensidad según qué tan juntas están; salen de + y llegan a −</td></tr>
        <tr><td><b>vectores de campo</b></td><td>también muestran el tamaño: ${f(M.pointMag(M.POINT.Q, 0.1), 0)}, ${f(M.pointMag(M.POINT.Q, 0.2), 0)}, ${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C a 10, 20, 30 cm</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "distancia r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "Intensidad del campo contra distancia, que disminuye como uno sobre r al cuadrado",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">Cada carga dibujada sola, ${S}× el tamaño real; E ${cm(E_SCALE.field * 100)} cm por 100 N/C. La fuerza sobre la carga de prueba de +${f(M.POINT.q0 / M.nC, 1)} nC se dibuja tan larga como E. Haz clic para ver r̂.</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC y −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "El dipolo eléctrico", sub: "los campos se suman como vectores",
    body: `
      <p class="lede">Dos cargas opuestas ±<i>q</i>, separadas 2<i>a</i>. <b>E</b> en P es la suma vectorial del campo de cada carga.</p>
      <p><b>Sobre el eje</b> ambos campos están a lo largo de la recta y gana la carga más cercana:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>Sobre la mediatriz</b> las partes en <i>y</i> se cancelan y las partes en <i>x</i> se suman:</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>Muy lejos se vuelven ${tex.inline(String.raw`4kqa/x^3`)} y ${tex.inline(String.raw`2kqa/y^3`)}: los dos campos casi se cancelan, así que E disminuye como <b>${tex.inline(String.raw`1/r^3`)}</b>.</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "distancia al centro (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "Campo del dipolo sobre el eje y sobre la mediatriz contra la distancia, con sus aproximaciones de campo lejano",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">Línea punteada: 1/r³. ${S}× el tamaño real; E ${cm(E_SCALE.dipole * 100)} cm por 100 N/C. Haz clic para separar E en E₊ y E₋.</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC, separadas ${cm(2 * M.DIPOLE.a)} cm`,
  },
  {
    kicker: '9.6', title: "Una barra cargada", sub: "suma de los segmentos",
    body: `
      <p class="lede">Corta la varilla en rebanadas d<i>x</i>, cada una con d<i>q</i> = λ d<i>x</i> (${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m). Cada rebanada es una carga puntual; integra.</p>
      <p><b>Sobre el eje</b>, a una distancia <i>a</i> del extremo:</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>Sobre la mediatriz</b>, a una altura <i>a</i> sobre el centro, las partes en <i>x</i> se cancelan:</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>Muy lejos (<i>a</i> ≫ <i>L</i>) ambos se vuelven ${tex.inline(String.raw`kQ/a^2`)}, como una carga puntual. Cerca del centro (<i>a</i> ≪ <i>L</i>) es ${tex.inline(String.raw`2k\lambda/a`)}.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "distancia a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "Campo de la varilla sobre el eje y sobre la mediatriz contra la distancia, con el campo de una carga puntual",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">${S}× el tamaño real; E ${cm(E_SCALE.rod * 100)} cm por 100 N/C. Haz clic para cortar la varilla en ${M.RODE.slices} rebanadas.</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `+${M.RODE.Q / M.nC} nC en una varilla de ${cm(M.RODE.L)} cm`,
  },
  {
    kicker: '9.7', title: "Un anillo de carga", sub: "y un disco",
    body: `
      <p class="lede">Cada pedazo de un anillo está a la misma distancia de un punto P de su eje. Las partes laterales se cancelan; solo sobrevive ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)} de cada una.</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>Es cero en el centro, ${tex.inline(String.raw`kQ/z^2`)} muy lejos, y tiene un máximo entre ambos, en ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "distancia a lo largo del eje z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "Campo del anillo a lo largo del eje: cero en el centro, un máximo y luego disminuye",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>Un disco</b> es una pila de anillos, d<i>q</i> = σ 2π<i>r</i> d<i>r</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>Justo arriba de su centro es ${tex.inline(String.raw`\sigma/2\varepsilon_0`)}, no cero: el disco tiene carga justo debajo de P.</p>
      <p class="hintline">${S}× el tamaño real; E ${cm(E_SCALE.ring * 100)} cm por 100 N/C, d<i>E</i> ×2. Haz clic para ver los pedazos.</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `+${(M.RING.Q / M.nC).toFixed(0)} nC en un anillo, R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "Un campo uniforme", sub: "tiro parabólico, otra vez",
    body: `
      <p class="lede">Entre dos placas grandes con cargas opuestas, el campo es igual en todas partes, de + a −. Una carga ahí siente una fuerza constante y se mueve como una pelota lanzada.</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>Un electrón entra a ${sci(M.PLATES.v0, 1)} m/s; <i>E</i> = ${M.PLATES.E} N/C. Su fuerza apunta <i>contra</i> <b>E</b>, hacia la placa +.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s², hacia arriba</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>${f(M.PLATES.tCross * 1e9, 1)} ns entre las placas de ${cm(M.PLATES.L)} cm</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm; sale a ${f(M.PLATES.angle, 1)}°</td></tr>
      </table>
      <p>Un protón se desviaría al otro lado, ${f(M.MP / M.ME, 0)}× menos: ${f(M.PLATES.yProton * 1e6, 1)} μm.</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "La trayectoria del electrón: una parábola entre las placas y luego una línea recta",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "fin de las placas"] }] })}</div>
      <p class="hintline">Ralentizado ~10⁹×; ${PL.S}× el tamaño real; E ${f(PL.E * 100 * 1000, 0)} cm por kN/C. Haz clic para ver v<sub>x</sub>, v<sub>y</sub>.</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "Un electrón entre placas cargadas",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `Los tres tienen el mismo núcleo: 6 protones, +6<i>e</i>. El ion negativo ganó un electrón extra, que aquí se muestra separado. El ion positivo perdió uno; el contorno marca su lugar vacío. La carga neta siempre es (protones − electrones) × <i>e</i>. (Es una caricatura: un átomo real mide unos 10⁻¹⁰ m de ancho, su núcleo es 100 000 veces más pequeño y los electrones no orbitan como planetas.)`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `El tamaño de las cuentas es la densidad superficial de carga σ en la esfera. Con la varilla cerca y nada conectado, σ es + en el lado cercano y − en el lado lejano, pero la suma sigue siendo cero: los electrones solo se movieron. Conectar a tierra deja salir a los electrones del lado lejano. Lo que queda lo retiene la varilla, y se reparte de manera uniforme cuando la varilla se aleja.`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["de la punta de la barra al centro", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["carga neta de la esfera", `${f(st.Qnet / M.nC)} nC`], ["después de conectar a tierra", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `La pared es aislante, así que sus electrones no pueden salir de sus moléculas. Cada molécula solo se estira, con su extremo − hacia el globo +. Los extremos − están más cerca, así que su atracción supera la repulsión de los extremos +, y el globo es atraído. Aquí el estiramiento crece con el campo del globo.`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["carga del globo", `+${M.BALLOON.q / M.nC} nC`], ["distancia a la pared", `${f(g * 100, 1)} cm`], ["campo del globo en la pared", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `Abajo, un par de cargas iguales a la misma distancia: se repelen. La carga de +4 μC siente una fuerza del mismo tamaño que la menor en ambos pares. El producto q₁q₂ fija el tamaño de la fuerza, y los signos fijan si hay atracción o repulsión.`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["F a 2r", `${f(pairF(2 * r))} N (¼)`], ["par de cargas opuestas", 'attract'], ["par de cargas iguales", 'repel']]; } },
  line: { text: `Al colocarla en x<sub>eq</sub>, los dos empujes son iguales y opuestos, y la fuerza neta roja se anula. Si la mueves hacia cualquier lado, la carga más cercana la empuja de vuelta: a lo largo de esta recta el punto es estable. El método: (1) decide dónde puede equilibrarse, según hacia dónde apunta cada fuerza; (2) iguala las fuerzas y despeja la distancia; (3) comprueba que esté más cerca de la carga menor.`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `${cm(M.LINE.xEq)} cm desde A`], ["F<sub>A</sub> ahí", `${f(r.FA[0], 3)} N →`], ["F<sub>B</sub> ahí", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `La carga de prueba se detiene a 20 cm. r̂ (gris) es un vector unitario, de longitud 1, que apunta desde la carga hacia afuera pasando por la carga de prueba. El campo es ${tex.inline(String.raw`kQ/r^2`)} veces r̂. Con −Q la misma fórmula da −r̂, así que la fuerza sobre una carga de prueba positiva apunta hacia adentro.`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sin 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `En cada P, las flechas delgadas son E₊ (de +q, apuntando hacia afuera) y E₋ (hacia −q). Sobre el eje apuntan en sentidos opuestos y gana la más cercana. Sobre la mediatriz son iguales: las partes grises en y se cancelan y las partes en x se suman. El método para cualquier conjunto de cargas: (1) halla el campo de cada carga en P; (2) ve qué componentes se cancelan por simetría; (3) calcula el resto con seno y coseno a partir de las longitudes de los lados; (4) suma.`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["eje: E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["mediatriz: cada una", `${f(k / (a * a + y * y), 0)} N/C`], ["mediatriz: 2 E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `Ambos P se acercan. La varilla se separó en ${M.RODE.slices} rebanadas, cada una una carga puntual Q/${M.RODE.slices}. Sus flechas dE en el P de arriba se abren en abanico de forma simétrica, así que las partes laterales se cancelan. Su suma vectorial ya se acerca a la integral; más rebanadas, más delgadas, la hacen exacta. Sobre la mediatriz, las integrales usan ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)}, que da E<sub>x</sub> = 0 entre límites simétricos, y ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)} para E<sub>y</sub>.`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a (mediatriz)", `${f(b * 100, 1)} cm`], [`suma de ${M.RODE.slices} rebanadas`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0, se cancela"]]; } },
  ring: { text: `P se detiene en el máximo, ${tex.inline(String.raw`z = R/\sqrt{2}`)}. Cada uno de los ${M.RING.beads} pedazos da un dE a lo largo de su propia línea desde el anillo (punteada). Alrededor del anillo, las partes laterales apuntan en todas direcciones y se cancelan; las partes a lo largo del eje se suman todas. Cada pedazo tiene la misma <i>r</i> y el mismo cos φ, así que la integral sobre θ es simplemente 2π: ${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}. Para un disco, integra estos anillos de <i>r</i> = 0 a <i>R</i> con ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)}.`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["cada dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `Las dos componentes de la velocidad, en gris. v<sub>x</sub> nunca cambia; v<sub>y</sub> crece de manera constante mientras el electrón está entre las placas, y luego ambas se quedan fijas. Es un proyectil en el que el campo hace el papel de la gravedad. Los contornos estroboscópicos están separados por tiempos iguales.`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};

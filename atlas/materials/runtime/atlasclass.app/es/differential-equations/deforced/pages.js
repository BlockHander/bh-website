// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Oscilaciones forzadas", sub: "empujar un resorte, y la resonancia",
    body: `
      <p class="lede">Empuja un columpio al compás de su vaivén y sube más cada vez. Una ecuación forzada añade un término impulsor al lado derecho:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>La masa roja tiene <i>m</i> = 1 y <i>k</i> = 1, así que oscila naturalmente a ω₀ = 1 rad/s, y la empuja cos <i>t</i>, exactamente a esa frecuencia, sin ningún amortiguamiento. Su vaivén crece una cantidad constante en cada ciclo, sin límite.</p>
      <p>El capítulo encuentra soluciones particulares de dos maneras (4.1, 4.2) y luego estudia qué le hace el forzamiento a un resorte: batimientos (4.3), resonancia (4.4) y la respuesta estacionaria de un sistema amortiguado (4.5).</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "Coeficientes indeterminados", sub: "adivinar la forma de la respuesta",
    body: `
      <p class="lede">Toda solución de una ecuación lineal forzada es una solución particular <i>Y</i> más la solución general de la no forzada:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>Cuando el forzamiento es un polinomio, una exponencial, un seno o un coseno, o productos de estos, <i>Y</i> tiene la misma forma con coeficientes desconocidos:</p>
      <table class="data">
        <tr><th>forzamiento</th><th>proponer</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td>polinomio de grado <i>n</i></td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} o ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>Si un término de la propuesta ya resuelve la ecuación no forzada, multiplica la propuesta por <i>t</i> (o ${t('t^2')}).</p>
      <p>Para ${t(String.raw`y'' + 3y' + 2y = 2t + 3`)}, prueba <i>Y</i> = <i>At</i> + <i>B</i>: ${t(String.raw`3A + 2At + 2B = 2t + 3`)}, así que <i>A</i> = ${M.UA}, <i>B</i> = ${M.UB}, y <i>Y</i> = <i>t</i>. Con raíces −1 y −2,</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>Las exponenciales se extinguen, así que toda solución termina a lo largo de la recta azul <i>Y</i> = <i>t</i>. Desde <i>y</i>(0) = 1, <i>y</i>′(0) = 0: ${t(String.raw`y = t + e^{-t}`)}.</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "Variación de parámetros", sub: "una solución particular para cualquier forzamiento",
    body: `
      <p class="lede">Cuando el forzamiento no es de esas formas, como sec <i>t</i>, deja que las constantes varíen: busca ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}.</p>
      <p>Exigir ${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} mantiene simple a <i>Y</i>′, y la ecuación ${t(String.raw`y'' + p y' + q y = g`)} da entonces</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>Para ${t(String.raw`y'' + y = \sec t`)} toma ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)}, con <i>W</i> = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>La figura apila las dos piezas en un <i>t</i> móvil: gris ${t(String.raw`u_1\cos t`)}, luego azul ${t(String.raw`u_2\sin t`)}, terminando en la <i>Y</i> roja. El método funciona para cualquier <i>g</i> continua; el precio son dos integrales que pueden ser difíciles.</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "Batimientos", sub: "forzamiento cerca de la frecuencia natural",
    body: `
      <p class="lede">Un resorte sin amortiguamiento, ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)}, parte del reposo. Su frecuencia natural es 1; el empuje es a ${M.BW}.</p>
      <p>Los coeficientes indeterminados dan ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)}, y las condiciones iniciales añaden el movimiento natural:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>La segunda forma viene de ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}. Es una onda rápida, a la frecuencia promedio 0.9, dentro de una envolvente lenta ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)}.</p>
      <p>El vaivén crece mientras el empuje y el movimiento van al compás, y luego se apaga por completo cuando se desfasan, cada ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} unidades de tiempo. Dos cuerdas de guitarra ligeramente desafinadas producen el mismo patrón en el sonido: un tono que se hincha y se desvanece.</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "Batimientos: ω = 0.8, ω₀ = 1",
  },
  {
    kicker: '4.4', title: "Resonancia", sub: "forzamiento exactamente a la frecuencia natural",
    body: `
      <p class="lede">Para ${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)} la propuesta ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} falla: resuelve la ecuación no forzada. Multiplica por <i>t</i>.</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>Desde el reposo, con <i>F</i> = ω₀ = 1, esa es toda la solución: ${t(String.raw`y = \tfrac{t}{2}\sin t`)}. La envolvente ±<i>t</i>/2 (azul) crece sin cota. Es el límite de los batimientos cuando ω → ω₀: el periodo del batimiento ${t(String.raw`2\pi/|\omega_0 - \omega|`)} se vuelve infinito, y el vaivén nunca tiene oportunidad de desvanecerse.</p>
      <p>En cada ciclo el empuje va al compás de la velocidad, así que siempre hace trabajo positivo, y la energía sigue aumentando. En una estructura real algo cede: el amortiguamiento limita la amplitud (4.5), o el resorte deja de obedecer la ley de Hooke, o se rompe.</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "Movimiento forzado amortiguado", sub: "transitorio, estado estacionario y la curva de respuesta",
    body: `
      <p class="lede">Añade amortiguamiento: ${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}. La parte homogénea ahora se extingue, el <b>transitorio</b>, y lo que queda es el <b>estado estacionario</b>, una onda a la frecuencia del forzamiento:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>con retraso ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}. La hoja superior grafica <i>A</i> contra ω; la inferior muestra el forzamiento (azul) y la respuesta (roja) para la ω móvil.</p>
      <ul>
        <li>Forzamiento lento: <i>A</i> → <i>F</i>/<i>k</i> = 1, en fase (φ → 0).</li>
        <li>Cerca de ω₀: <i>A</i> tiene su pico en ω ≈ ${f(M.W_PEAK, 3)} con <i>A</i> ≈ ${f(M.A_PEAK)}; en ω = 1 exactamente, <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)} y φ = π/2.</li>
        <li>Forzamiento rápido: <i>A</i> → 0, y la masa se mueve en sentido opuesto al empuje (φ → π).</li>
      </ul>
      <p>Menos amortiguamiento hace el pico más alto y más angosto. La misma ecuación gobierna un circuito RLC, ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)}, con la inductancia en lugar de la masa, la resistencia en lugar del amortiguamiento y 1/<i>C</i> en lugar de la rigidez: un radio sintoniza una estación al poner su pico en la frecuencia de esa estación.</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) y el estado estacionario",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "Una masa sin amortiguamiento en un resorte, m = 1 y k = 1: frecuencia natural 1 rad/s, periodo 2π.", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "La fuerza impulsora cos t, exactamente a la frecuencia natural.", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "Las rectas ±t/2. La respuesta las toca una vez por oscilación.", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t: cada oscilación un poco mayor que la anterior.", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t: se propone At + B, y al igualar los términos en t y las constantes se obtiene A = 1, B = 0.", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "Soluciones para otras condiciones iniciales. Las exponenciales se desvanecen, así que todas se encuentran con la recta.", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "La solución con y(0) = 1, y′(0) = 0: c₁ = 1, c₂ = 0.", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "Una solución más, mientras c₁ y c₂ recorren un círculo.", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "Las soluciones de y″ + y = 0. Su wronskiano es cos²t + sin²t = 1.", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t no está definida en ±π/2, así que la solución vive entre ellos.", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "La solución particular por variación de parámetros.", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t) (gris) y u₂ sin t = t sin t (azul), apiladas para formar Y.",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t). El punto azul es donde vuelve a cero, en t = 10π.`, facts: () => [['amplitude', ff(M.BAMP)], ["en silencio cada", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "La solución completa: una onda a 0.9 dentro de la envolvente.", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "La respuesta a medida que corre el tiempo.", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "La amplitud en estado estacionario contra la frecuencia del forzamiento, para c = 0.25.", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `La mayor respuesta, en ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}.`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "La frecuencia de forzamiento actual y su amplitud.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "El empuje, cos ωt.", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "Lo que queda tras el transitorio: la misma frecuencia, escalada por A(ω) y retrasada por φ.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};

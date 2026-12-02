// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La transformada de Laplace", sub: "convertir el cálculo en álgebra",
    body: `
      <p class="lede">La transformada de Laplace convierte una función del tiempo <i>t</i> en una función de una nueva variable <i>s</i>. Las derivadas se vuelven multiplicación por <i>s</i>, así que una ecuación diferencial se convierte en un problema de álgebra.</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>La hoja superior muestra ${t(String.raw`e^{-st}f(t)`)} para ${t(String.raw`f(t) = e^{t/2}`)}; su área roja es un solo número. Cambia <i>s</i> y el área cambia: la hoja inferior registra cada área como una altura. Esa curva es la transformada.</p>
      <p>La transformada brilla donde el capítulo anterior tuvo dificultades: forzamientos que se encienden y apagan (5.3), golpes repentinos (5.4) y la respuesta a cualquier entrada (5.5).</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "Un área para cada s",
  },
  {
    kicker: '5.1', title: "Definición y tabla", sub: "transformadas de las funciones usuales",
    body: `
      <p class="lede">Para ${t(String.raw`f(t) = e^{at}`)} la integral es ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)}, que es finita solo cuando <i>s</i> &gt; <i>a</i>:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p>Con <i>a</i> = ½ y <i>s</i> = ${M.S_EX}, el área roja es ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}. Conforme <i>s</i> baja hacia ½, el integrando decae más despacio, el área crece y en ½ se vuelve infinita: la recta punteada.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>La transformada es lineal, y multiplicar por ${t('e^{at}')} la desplaza: ${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}. Integrar por partes da la regla que la hace útil:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>La integral existe siempre que <i>f</i> sea continua por tramos y no crezca más rápido que algún ${t(String.raw`Ce^{at}`)}.</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "Resolver problemas de valor inicial", sub: "transformar, resolver, invertir",
    body: `
      <p class="lede">Transforma la ecuación, con las condiciones iniciales incluidas, despeja <i>Y</i>(<i>s</i>) y luego lee <i>y</i>(<i>t</i>) en la tabla.</p>
      <p>Para ${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>Cada pieza está en la tabla, así que</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>Las condiciones iniciales entraron desde el principio, así que no queda ninguna constante por ajustar. Las raíces de ${t(String.raw`s^2 - s - 2`)}, los <b>polos</b> de <i>Y</i>, son las raíces de la ecuación característica: cada polo <i>p</i> da un término ${t('e^{pt}')}. El polo en 2 hace crecer la solución; en <i>t</i> = 2 vale ${f(M.yivp(2))}, casi todo del término azul.</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "Funciones escalón", sub: "forzamiento que se enciende y se apaga",
    body: `
      <p class="lede">El escalón unitario ${t('u_c(t)')} vale 0 antes de <i>t</i> = <i>c</i> y 1 después. Un pulso que está encendido de 1 a 4 es ${t(String.raw`u_1(t) - u_4(t)`)}.</p>
      <p>Retrasar una función en <i>c</i> multiplica su transformada por ${t('e^{-cs}')}:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>Para ${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>y ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} es la transformada de ${t(String.raw`1 - e^{-t}`)}. Desplazándola en 1 y en 4:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>La respuesta sube hacia 1 mientras el forzamiento está encendido, alcanza ${f(M.ystep(M.OFF), 3)} en <i>t</i> = 4 y luego decae. Una sola fórmula cubre los tres tramos de tiempo.</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "Impulsos", sub: "la función delta",
    body: `
      <p class="lede">Un martillazo entrega un impulso finito en casi nada de tiempo. El golpe idealizado en <i>t</i> = <i>c</i> es la <b>función delta</b> δ(<i>t</i> − <i>c</i>): cero en todas partes salvo en <i>c</i>, con área total 1.</p>
      <p>Es el límite de pulsos cada vez más altos y angostos de área 1, y su transformada es el límite de las de ellos:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>Una masa con ${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)}, en reposo, recibe un golpe en <i>t</i> = π:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>No pasa nada hasta el golpe. Entonces la masa sale del reposo con velocidad 1, el tamaño del impulso, y oscila y se estabiliza. Llega a su punto más alto en <i>t</i> = π + π/4, con ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}.</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "Un golpe en t = π",
  },
  {
    kicker: '5.5', title: "Convolución", sub: "la respuesta a cualquier entrada",
    body: `
      <p class="lede">La transformada de un producto no es el producto de las transformadas, pero la transformada de una <b>convolución</b> sí lo es:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>Para ${t(String.raw`y'' + 2y' + 2y = g(t)`)} desde el reposo, ${t(String.raw`Y = H(s)G(s)`)} con la <b>función de transferencia</b> ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}. Su inversa ${t(String.raw`h(t) = e^{-t}\sin t`)} es la respuesta al impulso de 5.4, y</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>Léela como una suma de golpes: la entrada en cada instante anterior τ es un impulso pequeño ${t(String.raw`g(\tau)\,d\tau`)}, y su efecto en el instante <i>t</i> es ${t(String.raw`h(t - \tau)`)} veces ese impulso.</p>
      <p>La hoja superior desliza la respuesta invertida ${t(String.raw`h(t - \tau)`)} a lo largo del pulso ${t(String.raw`g = u_1 - u_4`)}; el área roja de su producto es <i>y</i>(<i>t</i>), graficada abajo. Una sola <i>h</i> da la respuesta a cualquier entrada.</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) por f(t) = e^(t/2): juntas e^(−(s − ½)t), que decae cuando s > ½.", facts: s => [['s', ff(sAt(s))], ["tasa de decaimiento", ff(sAt(s) - M.A1)]] },
  area: { text: "El área bajo ella de 0 a ∞. Su valor es F(s).", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½): cada punto es un área de la hoja de arriba.", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "En s = ½ el integrando deja de decaer y el área es infinita. La transformada existe solo para s > ½.", facts: () => [['s', '½']] },
  sNow: { text: "La s actual, y el área como altura.", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "El término del polo s = 2: coeficiente 1/3, creciente.", facts: () => [["en t = 2", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "El término del polo s = −1: coeficiente 2/3, decreciente.", facts: () => [["en t = 2", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "Su suma, la solución: y(0) = 1/3 + 2/3 = 1, y′(0) = 2/3 − 2/3 = 0.", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "El término decreciente (gris) y el creciente (azul) apilados en el t móvil.",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "El forzamiento: 1 de t = 1 a t = 4, 0 en el resto.", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "La solución completa, en una sola fórmula.", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "La respuesta a medida que corre el tiempo: empieza solo cuando empieza el forzamiento.", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "Una masa con y″ + 2y′ + 2y = δ(t − π), en reposo.", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "El impulso en t = π, dibujado como flecha porque no tiene altura, solo área: 1.", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "La respuesta: cero, y luego e^(−(t−π)) sin(t − π).", facts: () => [["máximo en", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "El pulso de entrada g.", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ): la respuesta al impulso invertida, con su inicio en τ = t.", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ). Su área, ∫₀ᵗ h(t − τ)g(τ) dτ, es la respuesta en el instante t.", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "y = h ∗ g para cada t: la respuesta al pulso.", facts: () => [["más alto en", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "El t actual y su área, como altura.", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};

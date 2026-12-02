// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Ecuaciones lineales de segundo orden", sub: "resortes y la ecuación característica",
    body: `
      <p class="lede">Una masa en un resorte obedece una ecuación con una segunda derivada: la aceleración depende de la posición y de la velocidad. Las ecuaciones lineales de segundo orden con coeficientes constantes describen resortes, circuitos, péndulos que oscilan poco y edificios durante un sismo.</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Todas se pueden resolver de la misma manera: propón ${t("y = e^{rt}")}, y la ecuación se convierte en una cuadrática en <i>r</i>. Sus raíces, reales, complejas o repetidas, deciden si la masa regresa lentamente al reposo o lo rebasa oscilando.</p>
      <p>El bloque rojo cuelga de un resorte con <i>m</i> = ${M.MS} kg, <i>k</i> = ${M.KS} N/m y un poco de amortiguamiento, <i>c</i> = ${M.CS} N·s/m. Jalado 1 m hacia arriba y soltado, dibuja su propia posición contra el tiempo en el papel que está a su lado.</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "Un resorte amortiguado dibujando y(t)",
  },
  {
    kicker: '3.1', title: "La ecuación resorte–masa", sub: "La ley de Newton con dos fuerzas",
    body: `
      <p class="lede">Mide <i>y</i> desde la posición de reposo. Además de las fuerzas equilibradas, actúan otras dos.</p>
      <ul>
        <li>El <b>resorte</b> tira hacia atrás en proporción al estiramiento: −<i>ky</i> (ley de Hooke). Flecha azul.</li>
        <li>El <b>amortiguador</b> (aire, fricción, un amortiguador hidráulico) se opone al movimiento: −<i>cy</i>′. Flecha gris.</li>
      </ul>
      <p>La segunda ley de Newton, <i>my</i>″ = −<i>ky</i> − <i>cy</i>′, se reordena como</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Es <b>lineal</b> (<i>y</i> y sus derivadas aparecen a la primera potencia) y <b>homogénea</b> (el lado derecho es 0). Necesita dos condiciones iniciales, la posición inicial y la velocidad inicial: aquí <i>y</i>(0) = 1, <i>y</i>′(0) = 0.</p>
      <p>Sin amortiguamiento la masa oscilaría a ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s, con un periodo de ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s. El amortiguamiento de aquí frena un poco la oscilación, a ${f(M.SPRING.w, 3)} rad/s, y la reduce en ${t('e^{-t/4}')}.</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "La ecuación característica", sub: "dos raíces reales",
    body: `
      <p class="lede">Prueba ${t("y = e^{rt}")} en ${t(String.raw`ay'' + by' + cy = 0`)}. Cada derivada baja una <i>r</i>, y ${t('e^{rt}')} nunca es cero, así que</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>Para ${t(String.raw`y'' + 5y' + 6y = 0`)} eso es ${t(String.raw`(r + 2)(r + 3) = 0`)}: <i>r</i> = −2 y −3. Ambas exponenciales son soluciones, y también lo es cualquier combinación:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>Ajusta las condiciones iniciales: ${t(String.raw`c_1 + c_2 = 1`)} y ${t(String.raw`-2c_1 - 3c_2 = 0`)} dan ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}.</p>
      <p>La figura apila los dos términos en cada instante: el azul ${t('3e^{-2t}')} más el gris ${t('-2e^{-3t}')} es la solución roja. El término más rápido se extingue primero, así que para <i>t</i> grande, ${t(String.raw`y \approx 3e^{-2t}`)}: la raíz más cercana a cero determina qué tan lento se estabiliza la solución.</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "Raíces complejas", sub: "decaimiento por oscilación",
    body: `
      <p class="lede">Para ${t(String.raw`y'' + 2y' + 5y = 0`)}, la ecuación característica ${t(String.raw`r^2 + 2r + 5 = 0`)} tiene raíces ${t(String.raw`r = -1 \pm 2i`)}.</p>
      <p>La fórmula de Euler ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} convierte ${t(String.raw`e^{(-1 + 2i)t}`)} en ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)}, y sus partes real e imaginaria son cada una soluciones reales. Para raíces ${t(String.raw`\lambda \pm i\mu`)}:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p>Desde <i>y</i>(0) = 1 y <i>y</i>′(0) = 0: ${t("c_1 = 1")} y ${t(String.raw`-c_1 + 2c_2 = 0`)}, así que ${t(String.raw`c_2 = \tfrac12`)}.</p>
      <p>La parte real λ = −1 fija la <b>envolvente</b> (azul), ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)}, dentro de la cual se reducen las oscilaciones. La parte imaginaria μ = 2 fija la <b>cuasifrecuencia</b>: la solución toca la envolvente cada ${t(String.raw`2\pi/\mu = \pi`)}.</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "Raíces repetidas", sub: "la segunda solución lleva un factor t",
    body: `
      <p class="lede">Para ${t(String.raw`y'' + 4y' + 4y = 0`)}, ${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}: una raíz, <i>r</i> = −2, dos veces. Da una sola exponencial, ${t('e^{-2t}')}, y una ecuación de segundo orden necesita dos soluciones independientes.</p>
      <p>La segunda es ${t('te^{-2t}')}. Compruébalo: con ${t("y = te^{-2t}")},</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(El método que la encuentra, la <b>reducción de orden</b>, prueba ${t(String.raw`y = v(t)e^{-2t}`)} y encuentra ${t(String.raw`v'' = 0`)}.) Así que</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p>Con <i>y</i>(0) = 1, <i>y</i>′(0) = 0, ${t(String.raw`y = (1 + 2t)e^{-2t}`)}. Las curvas rojas empiezan todas en 1 con distintas pendientes; el factor <i>t</i> permite que una solución suba o cruce el cero una vez, pero nunca que oscile.</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2, dos veces",
  },
  {
    kicker: '3.5', title: "Superposición y el wronskiano", sub: "dos soluciones generan todas",
    body: `
      <p class="lede">Si ${t('y_1')} y ${t('y_2')} resuelven una ecuación lineal homogénea, también lo hace ${t(String.raw`c_1y_1 + c_2y_2`)}: el <b>principio de superposición</b>.</p>
      <p>Dan todas las soluciones, un <b>conjunto fundamental</b>, exactamente cuando su <b>wronskiano</b> no es cero:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>Esa es la condición para resolver ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}, ${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} para cualesquiera valores iniciales. Por el teorema de Abel, <i>W</i> nunca es cero o siempre es cero en un intervalo.</p>
      <p>Para ${t(String.raw`y'' + 4y = 0`)}, ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}. Toda solución es ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)}, y es una sola onda:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>Por ejemplo ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)}, con ${t(String.raw`\tan\delta = \tfrac43`)}, δ ≈ ${f(M.EX5_D, 3)}. En la figura (${t('c_1')}, ${t('c_2')}) recorre una elipse; la onda roja conserva su frecuencia, y solo cambian su altura <i>R</i> y su desfase δ.</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "Amortiguamiento", sub: "subamortiguado, crítico y sobreamortiguado",
    body: `
      <p class="lede">Para ${t(String.raw`my'' + cy' + ky = 0`)} las raíces son ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)}, y el signo de ${t(String.raw`c^2 - 4mk`)} clasifica el movimiento.</p>
      <p>Tres masas, cada una con <i>m</i> = 1 y <i>k</i> = 4, se jalan hacia arriba 1 y se sueltan. El amortiguamiento crítico es ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}.</p>
      <table class="data">
        <tr><th><i>c</i></th><th>raíces</th><th>movimiento</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>subamortiguado: se pasa y oscila</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}, dos veces</td><td>críticamente amortiguado</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}, ${f(O.roots[1][0], 3)}</td><td>sobreamortiguado: sin pasarse, lento</td></tr>
      </table>
      <p>El amortiguamiento crítico regresa más rápido sin pasarse. Más amortiguamiento es más lento, no más rápido: la masa sobreamortiguada es frenada por su raíz más cercana a cero, ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)}, frente a −2 en la crítica. Por eso los amortiguadores de los autos se ajustan cerca del punto crítico.</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "Subamortiguado, crítico y sobreamortiguado",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `Una masa de ${M.MS} kg en un resorte de rigidez ${M.KS} N/m, con poco amortiguamiento. Arriba es positivo; 0 es donde cuelga en reposo.`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "Su posición contra el tiempo: una oscilación que se reduce.", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "Ley de Hooke: el resorte empuja de regreso hacia el reposo con −ky, más fuerte cuanto más lejos del reposo está la masa.", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "El amortiguamiento se opone a la velocidad con −cy′: cero en lo alto y en lo bajo de cada oscilación, máximo al pasar por el reposo.", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "El término de r = −2. Decae por un factor e cada medio unidad de tiempo.", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "El término de r = −3: negativo, y se va más rápido.", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "Su suma, la solución con y(0) = 1 y y′(0) = 0. Empieza plana, porque 3(−2) + (−2)(−3) = 0.", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "En el tiempo móvil: la barra azul es 3e^(−2t), la barra gris −2e^(−3t) encima de ella, y el punto rojo su suma.",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t), fijada por la parte real de las raíces. La solución se queda entre ellas.", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "La solución completa e^(−t)(cos 2t + ½ sin 2t).", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "La solución, dibujada a medida que corre el tiempo.", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "Donde la solución toca la envolvente, separados por π: el cuasiperiodo 2π/μ.", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "Las dos soluciones base para la raíz repetida −2.", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "La solución con y(0) = 1, y′(0) = 0.", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "Soluciones que empiezan en 1 con pendiente b − 2. Una b suficientemente grande hace que la masa suba antes de estabilizarse; una negativa hace que cruce 0 una vez.",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t resuelve y″ + 4y = 0: su segunda derivada es −4 cos 2t.", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t también la resuelve, y no es múltiplo de cos 2t.", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "c₁ cos 2t + c₂ sin 2t para c₁ y c₂ móviles: siempre una onda de periodo π.",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "Las rectas ±R, R = √(c₁² + c₂²): la altura de la onda.", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}: c² = 1 < 16. Se pasa y oscila a ${ff(U.w, 3)} rad/s dentro de e^(−t/2).`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}: c² = 16 = 4mk. Regresa tan rápido como puede sin pasarse: y = (1 + 2t)e^(−2t).`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}: c² = 36 > 16. Dos raíces reales; la más lenta, ${ff(O.roots[0][0], 3)}, la hace regresar despacio.`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};

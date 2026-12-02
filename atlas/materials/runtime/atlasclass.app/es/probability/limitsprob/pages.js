// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Desigualdades y teoremas del límite", sub: "por qué los promedios se estabilizan y las sumas se vuelven normales",
    body: `
      <p class="lede">Lanza un dado y todas las caras son igualmente probables: la distribución es plana. Suma dos y es una carpa. Suma cinco, diez, treinta, y la forma es inconfundible. Es la curva de campana, aunque nada en un dado tiene forma de campana.</p>
      <p>La figura dibuja la distribución exacta de la suma de <i>n</i> dados, desplazada y escalada a media 0 y DE 1, contra la densidad normal estándar en rojo. Con <i>n</i> = 5 ya es difícil distinguirlas.</p>
      <p>Ese es el <b>teorema del límite central</b>, y es la razón por la que la distribución normal aparece dondequiera que se suman muchas piezas pequeñas e independientes. Su compañera es la <b>ley de los grandes números</b>: el promedio de muchas extracciones independientes se asienta en la media.</p>
      <p>Este capítulo demuestra ambos a partir de desigualdades sencillas, la de Markov y la de Chebyshev, que acotan una probabilidad usando solo una media o una varianza. En el camino presenta la función generadora de momentos, la herramienta detrás del TLC, y la aproximación normal que permite estimar rápido probabilidades binomiales.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "Sumas de dados que se vuelven normales",
  },
  {
    kicker: '6.1', title: "Markov y Chebyshev", sub: "cotas a partir de una media y una varianza",
    body: `
      <p class="lede">Si X nunca es negativa y <i>a</i> &gt; 0, la <b>desigualdad de Markov</b> dice que</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>La razón: X ≥ <i>a</i> · 1(X ≥ <i>a</i>) siempre, y al tomar esperanzas queda E(X) ≥ <i>a</i> P(X ≥ <i>a</i>). Así, como máximo 1/5 de una población puede tener más de 5 veces el ingreso promedio, sea cual sea la distribución.</p>
      <p>La cota es burda. Para X ~ Expo(1), con media 1, Markov da P(X ≥ 3) ≤ 1/3, mientras que lo verdadero es e<sup>−3</sup> = ${f(M.P_GE3, 4)}. En la figura, la curva azul 1/<i>a</i> siempre queda por encima de la cola roja e<sup>−<i>a</i></sup>, como debe ser.</p>
      <p>Aplica Markov a (X − μ)² y usa la varianza: esta es la <b>desigualdad de Chebyshev</b>.</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>Cualquier distribución tiene como máximo 1/4 de su probabilidad a 2 o más DE de su media, y como máximo 1/9 a 3 o más. Para una normal, la proporción verdadera a 2 es ${f(M.NORM2, 4)}; para Expo(1) es P(X ≥ 3) = ${f(M.P_GE3, 4)}. Chebyshev es holgada para una distribución dada, pero vale para todas, y eso la hace útil en demostraciones.</p>`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "La cota de Markov sobre la cola verdadera",
  },
  {
    kicker: '6.2', title: "La ley de los grandes números", sub: "los promedios se asientan en la media",
    body: `
      <p class="lede">Sean X<sub>1</sub>, X<sub>2</sub>, … independientes con la misma distribución, media μ y varianza σ². Su promedio acumulado es X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>.</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ, y como las varianzas de términos independientes se suman, Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>. Entonces Chebyshev da la <b>ley débil de los grandes números</b>: para cualquier ε &gt; 0,</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>Para un dado, σ² = 35/12. Tras 100 lanzamientos, P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}. La <b>ley fuerte</b> dice más: con probabilidad 1, la sucesión X̄<sub><i>n</i></sub> converge a μ.</p>
      <p>La figura muestra cinco series de ${M.LLN.n} lanzamientos cada una. Al principio oscilan mucho; al final todas están cerca de 3.5: ${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}.</p>
      <p>La ley no dice que una racha de lanzamientos altos se “corrija” después con otros bajos. Los dados no tienen memoria. Los excesos iniciales no se cancelan, solo se diluyen entre los muchos lanzamientos que siguen. Creer lo contrario es la <b>falacia del apostador</b>.</p>`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "Cinco series de medias acumuladas",
  },
  {
    kicker: '6.3', title: "Funciones generadoras de momentos", sub: "una distribución empaquetada en una función",
    body: `
      <p class="lede">La <b>función generadora de momentos</b> (FGM) de X es <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>), cuando es finita para <i>t</i> en algún intervalo alrededor de 0.</p>
      <p>Desarrolla e<sup><i>tX</i></sup> como serie de potencias y toma esperanzas: los coeficientes son los momentos.</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>Para X ~ Expo(1), <i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>) para <i>t</i> &lt; 1. Esa es la serie geométrica 1 + <i>t</i> + <i>t</i>² + ⋯, así que E(X<sup><i>n</i></sup>) = <i>n</i>!. En la figura, la tangente roja se desliza por la curva; en <i>t</i> = 0 su pendiente es E(X) = 1. La curva azul es la FGM de N(0, 1), e<sup><i>t</i>²/2</sup>, plana en 0 porque su media es 0.</p>
      <p>Dos hechos hacen poderosas a las FGM. Si X y Y son independientes, la FGM de X + Y es el producto, <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>). Y una FGM determina su distribución: dos variables con la misma FGM cerca de 0 tienen la misma distribución.</p>
      <p>Juntos resuelven las sumas. N(μ<sub>1</sub>, σ<sub>1</sub>²) tiene FGM e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>; al multiplicar dos de estas los exponentes se suman, así que una suma de normales independientes es normal. El TLC se demuestra de la misma manera: la FGM de una suma estandarizada tiende a e<sup><i>t</i>²/2</sup>.</p>`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "La FGM de Expo(1)",
  },
  {
    kicker: '6.4', title: "El teorema del límite central", sub: "las sumas de muchas piezas son casi normales",
    body: `
      <p class="lede">Sean X<sub>1</sub>, X<sub>2</sub>, … independientes con la misma distribución, media μ y varianza finita σ². El <b>teorema del límite central</b> dice que la suma estandarizada se acerca a la normal estándar:</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>De manera equivalente, para <i>n</i> grande la suma S<sub><i>n</i></sub> es aproximadamente N(<i>n</i>μ, <i>n</i>σ²), y la media X̄<sub><i>n</i></sub> aproximadamente N(μ, σ²/<i>n</i>). La forma de la distribución original no importa, solo su media y su varianza.</p>
      <p>La figura recorre <i>n</i> hasta ${M.CLT.ns.join(', ')} dados. Cada barra es P(S<sub><i>n</i></sub> = <i>s</i>), calculada exactamente por convolución y dibujada como densidad en la escala estandarizada.</p>
      <p><b>Ejemplo.</b> Lanza 30 dados. La suma tiene media 105 y DE √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}. El TLC da P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}; la respuesta exacta es ${f(M.P30_EXACT, 4)}.</p>
      <p>El teorema necesita varianza finita. Los promedios de la distribución de Cauchy, que no tiene varianza, nunca se asientan: la media de <i>n</i> valores de Cauchy vuelve a ser Cauchy, tan dispersa como un solo valor.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "Sumas de n dados frente a la normal",
  },
  {
    kicker: '6.5', title: "La aproximación normal", sub: "probabilidades binomiales, rápidamente",
    body: `
      <p class="lede">Una Bin(<i>n</i>, <i>p</i>) es una suma de <i>n</i> Bernoulli(<i>p</i>) independientes, así que por el TLC se parece a N(<i>np</i>, <i>np</i>(1 − <i>p</i>)) cuando <i>n</i> es grande. Una regla común pide que <i>np</i> y <i>n</i>(1 − <i>p</i>) sean ambos al menos 10.</p>
      <p>Lanza una moneda justa ${A.n} veces. X ~ Bin(${A.n}, 1/2), con media ${M.A_MU} y DE ${M.A_SD}. ¿Cuál es P(X ≥ ${A.cut})?</p>
      <p>Cada valor <i>k</i> de X es una barra de <i>k</i> − ½ a <i>k</i> + ½. Para igualar las barras desde ${A.cut} en adelante, el área normal debe empezar en ${A.cut - 0.5}: la <b>corrección por continuidad</b>.</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>La suma binomial exacta es ${f(M.P60.exact, 4)}. Sin la corrección, P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}, notablemente demasiado pequeña. La figura mueve el corte de ${A.lo} a ${A.hi} y compara las tres.</p>
      <p>Cuando <i>p</i> es pequeña y <i>n</i> grande, con <i>np</i> moderado, la aproximación de Poisson del capítulo 3 es mejor que la normal.</p>`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½) y la normal",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "La densidad de Expo(1), e^(−x): no negativa, con media 1.", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "La cola verdadera, P(X ≥ a) = e^(−a).", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "La cota de Markov E(X)/a = 1/a: vale para toda X no negativa con media 1.", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "La cola verdadera de Expo(1), e^(−a), para comparar.", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["Markov en 3", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "La media acumulada de una sucesión de lanzamientos de un dado.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["media hasta ahora", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "Cuatro series independientes más.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "La media de un lanzamiento, 3.5.", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "La FGM de Expo(1): 1/(1 − t) para t < 1. Es infinita después de t = 1.", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "La FGM de N(0, 1): e^(t²/2).", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "La tangente a M en t. Su pendiente en t = 0 es la media.", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "La FMP exacta de la suma de n dados, estandarizada: cada barra tiene área P(Sₙ = s).", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "La densidad normal estándar.", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "La FMP de Bin(100, 1/2), bajo el corte.", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "Las barras en el corte o después. Su suma es la P(X ≥ corte) exacta.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "La densidad normal con media 50 y DE 5.", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "El área normal desde corte − ½: la estimación con corrección por continuidad.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Estados ligados", sub: "pozos, niveles y el oscilador armónico",
    body: `
      <p class="lede">Si confinas una partícula en una región, con paredes, un resorte o una atracción, su energía ya no puede tomar cualquier valor. Solo caben ciertas ondas estacionarias, y cada una tiene su propia energía. De aquí viene lo “cuántico” de la mecánica cuántica.</p>
      <p>La figura muestra el caso más simple: una partícula atrapada entre dos paredes impenetrables. Sus energías permitidas crecen como 1, 4, 9, 16…, y cada estado permitido es una onda estacionaria con una cresta más que el anterior.</p>
      <p>Este capítulo resuelve la ecuación de Schrödinger independiente del tiempo <i>Ĥ</i>ψ = <i>E</i>ψ para tres potenciales: el pozo cuadrado infinito, el pozo finito y el oscilador armónico, y muestra cómo se construye cualquier estado a partir de estos estados de energía.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "Una partícula en una caja: niveles en n²",
  },
  {
    kicker: '3.1', title: "El pozo cuadrado infinito", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `
      <p class="lede">Sea <i>V</i> = 0 para 0 &lt; <i>x</i> &lt; <i>L</i> y <i>V</i> = ∞ fuera. La partícula no puede estar en las paredes, así que ψ = 0 allí, y como ψ es continua, ψ(0) = ψ(<i>L</i>) = 0. Adentro, la ecuación es −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ, que se resuelve con sen <i>kx</i> y <i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>.</p>
      <p>Para anularse en <i>x</i> = <i>L</i> se necesita <i>kL</i> = <i>n</i>π: un número entero de medias longitudes de onda a lo ancho de la caja. Así,</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p>No existe <i>n</i> = 0: ψ se anularía en todas partes. La energía más baja no es cero, como exige el principio de incertidumbre para una partícula confinada.</p>
      <p><b>Ejemplo.</b> Un electrón en una caja de ${M.L} nm de ancho:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>así que <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV y <i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV. Al bajar de 2 a 1 emite ${(M.E[1] - M.E[0]).toFixed(3)} eV, un fotón infrarrojo de ${f(M.LAM21, 0)} nm. Si reduces la caja a la mitad, cada nivel sube cuatro veces: la razón por la que los puntos cuánticos más pequeños brillan más azules.</p>
      <p>Un protón confinado en una caja del tamaño de un núcleo, ${M.NUC.L} fm, tiene <i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV: la masa mayor y la caja mucho más pequeña llevan la escala de eV a MeV, las energías de la física nuclear.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "Niveles en 1, 4, 9, 16 veces E₁",
  },
  {
    kicker: '3.2', title: "Superposición y completitud", sub: "todo estado es una suma de las φₙ",
    body: `
      <p class="lede">Los estados del pozo son <b>ortonormales</b>, ∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub> (1 si <i>m</i> = <i>n</i>, 0 si no), y <b>completos</b>: cualquier función permitida en la caja es una suma de ellos (una serie de senos de Fourier),</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>Cada término evoluciona con su propia fase <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup>, que es como se resuelve la ecuación para cualquier estado inicial. Y los coeficientes significan algo: una medición de la energía da <i>E</i><sub><i>n</i></sub> con probabilidad |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>, así que</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>La figura construye, término a término, una partícula repartida uniformemente en la mitad izquierda de la caja. Los coeficientes |<i>c</i><sub><i>n</i></sub>|<sup>2</sup> (azul) son las probabilidades de cada energía, y suman cada vez más cerca de 1.</p>
      <p><b>Ejemplo.</b> Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) tiene <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup> para <i>n</i> impar y 0 para <i>n</i> par (el estado es simétrico respecto al centro, así que los estados antisimétricos están ausentes). Entonces</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>La parábola es casi exactamente el estado base, y su energía promedio está apenas por encima de <i>E</i><sub>1</sub>. Nunca puede estar por debajo: ningún estado tiene ⟨<i>H</i>⟩ menor que el nivel más bajo, la idea detrás del método variacional.</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "Construcción de un estado a partir de las φₙ",
  },
  {
    kicker: '3.3', title: "El pozo cuadrado finito", sub: "colas en la región prohibida",
    body: `
      <p class="lede">Hagamos las paredes finitas: <i>V</i> = 0 dentro de un pozo de ancho <i>L</i>, <i>V</i> = <i>V</i><sub>0</sub> fuera. Para un estado ligado (<i>E</i> &lt; <i>V</i><sub>0</sub>), adentro ψ oscila como antes. Afuera, donde una partícula clásica jamás podría estar, la ecuación se vuelve ψ″ = κ<sup>2</sup>ψ con</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>La onda se filtra en la pared y se extingue a lo largo de una <b>profundidad de penetración</b> 1/κ. Igualar ψ y ψ′ en las paredes da una condición que solo ciertas energías cumplen. Con <i>z</i> = <i>kL</i>/2 y <i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ, los estados pares satisfacen <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), los impares −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), que se resuelven numéricamente.</p>
      <p><b>Ejemplo.</b> Un electrón en un pozo de ${M.FW.V0.toFixed(2)} eV de profundidad y ${M.FW.L.toFixed(2)} nm de ancho: <i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}, lo que permite ${M.FIN_N} estados ligados (uno por cada π/2 que <i>z</i><sub>0</sub> excede, redondeado hacia arriba):</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>pozo infinito</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Todos los niveles quedan por debajo de los del pozo infinito: al filtrarse hacia afuera, la onda se vuelve efectivamente más ancha, así que su longitud de onda es mayor. El estado superior, el más cercano al borde, se filtra más lejos. Un pozo unidimensional, por poco profundo que sea, siempre contiene al menos un estado ligado.</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "Tres estados ligados, que se filtran en las paredes",
  },
  {
    kicker: '3.4', title: "El oscilador armónico", sub: "Eₙ = (n + ½)ħω",
    body: `
      <p class="lede">Cerca del fondo de cualquier valle suave, el potencial es una parábola, <i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>. Por eso el oscilador armónico cuántico describe las vibraciones moleculares, los átomos en los sólidos y, como adivinó Planck, cada modo de la luz.</p>
      <p>Sus niveles están igualmente espaciados:</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>El estado base es una gaussiana con <b>energía del punto cero</b> ½ħω: el oscilador nunca puede estar completamente quieto. Cada φ<sub><i>n</i></sub> es un polinomio de Hermite de grado <i>n</i> por esa gaussiana, con <i>n</i> nodos.</p>
      <p>Un oscilador clásico con energía <i>E</i> da la vuelta donde <i>V</i> = <i>E</i>. El cuántico se encuentra más allá de esos <b>puntos de retorno</b>: en el estado base, el ${(100 * M.HO_OUTSIDE).toFixed(1)}% del tiempo (1 − erf 1, las colas rojas).</p>
      <p><b>Ejemplo.</b> El monóxido de carbono absorbe luz infrarroja a ${M.CO.nu} cm<sup>−1</sup>, el salto de <i>n</i> = 0 a 1. Si se trata el enlace como un resorte:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>con μ = ${(M.CO_MU / M.U).toFixed(3)} u la masa reducida de C y O. Incluso en el cero absoluto, los dos átomos vibran unos ${M.CO_X0.toFixed(0)} pm, frente a un enlace de 113 pm de longitud.</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "Niveles igualmente espaciados en una parábola",
  },
  {
    kicker: '3.5', title: "Operadores de escalera", sub: "a⁺ y a⁻ suben y bajan por los niveles",
    body: `
      <p class="lede">Dirac encontró los niveles del oscilador sin resolver una ecuación diferencial. Define</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>De [<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ (capítulo 5) se sigue</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>y por tanto <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ): <i>â</i><sub>+</sub> convierte un estado de energía <i>E</i> en uno de energía <i>E</i> + ħω, y <i>â</i><sub>−</sub> en uno de <i>E</i> − ħω. Son los <b>operadores de ascenso y descenso</b>. Con estados normalizados |<i>n</i>⟩,</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>La escalera debe tener un peldaño inferior, pues la energía no puede bajar del fondo del potencial: <i>â</i><sub>−</sub>|0⟩ = 0. Esa ecuación de primer orden da de inmediato el estado base gaussiano, y <i>Ĥ</i>|0⟩ = ½ħω|0⟩. Todo otro estado es |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!.</p>
      <p>El mismo álgebra recorre toda la física. En la teoría cuántica de la luz, <i>â</i><sub>+</sub> crea un fotón en un modo y <i>â</i><sub>−</sub> destruye uno: los paquetes de Planck <i>nhf</i> son los peldaños de esta escalera.</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "Sube con a⁺, baja con a⁻",
  },
];

export const PLATES = {
  walls: { text: "Paredes infinitamente altas: la partícula nunca puede estar en ellas, así que su función de onda es cero en ambos extremos.", facts: () => [["ancho L", `${M.L} nm (electrón)`]] },
  wlevels: { text: "Las energías permitidas, Eₙ = n²E₁, dibujadas a escala: 1, 4, 9, 16 veces la más baja.", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "Los estados estacionarios, cada uno dibujado sobre su propio nivel: un número entero de medias longitudes de onda a lo ancho de la caja. Cada uno oscila con su propia frecuencia Eₙ/ħ.", facts: () => [['φₙ', "√(2/L) sen(nπx/L)"], ["nodos en el interior", "n − 1"]] },
  target: { text: "El estado por construir: la partícula repartida uniformemente en la mitad izquierda de la caja, ψ = √(2/L) allí y 0 en otra parte.", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "La suma de los primeros N términos cₙφₙ. Cada nuevo término afila el escalón; el sobretiro en el salto nunca desaparece del todo (el fenómeno de Gibbs).", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "Cada |cₙ|²: la probabilidad de que una medición de la energía dé Eₙ. Uno de cada cuatro términos es cero.", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`Σ hasta n = ${N}`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `Un pozo finito: V = 0 adentro, ${M.FW.V0.toFixed(2)} eV afuera.`, facts: () => [["profundidad V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "Donde E < V, una partícula clásica jamás podría estar. La cuántica sí se encuentra allí, con su onda decayendo como e^(−κ|x|).", facts: () => S.map((s, j) => [`1/κ, nivel ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "Los niveles ligados, tres de ellos: las energías a las que una cola decreciente a cada lado puede igualarse con la onda del interior.", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "Los niveles del oscilador, (n + ½)ħω: igualmente espaciados, comenzando medio escalón por encima del fondo.", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "Los estados estacionarios φₙ, cada uno en su nivel: n nodos, cada vez más anchos al crecer n, cada uno oscilando con (n + ½)ω.", facts: () => [['φ₀', "una gaussiana"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "Los dos primeros niveles de un pozo infinitamente profundo del mismo ancho, para comparar: los del pozo finito quedan más abajo.", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "Los estados ligados, cada uno dibujado en su nivel: coseno o seno adentro, exponenciales decrecientes afuera.", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "Un potencial parabólico, V = ½mω²x²: una masa en un resorte, o el fondo de cualquier valle suave.", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "La probabilidad del estado base más allá de los puntos de retorno clásicos (ξ = ±1), donde V > E.", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "El operador de ascenso a⁺ lleva un estado un peldaño arriba, ħω más alto; el operador de descenso a⁻ lo baja. Debajo de |0⟩ no hay nada: a⁻|0⟩ = 0.", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};

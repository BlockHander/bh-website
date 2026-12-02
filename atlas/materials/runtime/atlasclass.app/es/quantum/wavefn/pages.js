// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "La función de onda", sub: "la regla de Born y la ecuación de Schrödinger",
    body: `
      <p class="lede">En la mecánica cuántica, todo lo que puede saberse de una partícula está contenido en una sola función de valores complejos, su <b>función de onda</b> Ψ(<i>x</i>, <i>t</i>). No es una onda en ningún medio, y no puede medirse directamente. Da probabilidades.</p>
      <p>La figura dibuja una onda compleja como una hélice: su parte real hacia arriba de la página, su parte imaginaria hacia ti. Cada punto tiene un tamaño y una fase, y al transcurrir el tiempo, la fase gira.</p>
      <p>Este capítulo expone las reglas: qué significa Ψ (la regla de Born), cómo obtener promedios a partir de ella (valores esperados), cómo interviene el momento (como un operador), cómo cambia Ψ con el tiempo (la ecuación de Schrödinger) y los estados especiales cuyas probabilidades nunca cambian (estados estacionarios).</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Una onda compleja, dibujada como hélice",
  },
  {
    kicker: '2.1', title: "La regla de Born", sub: "|Ψ|² es una densidad de probabilidad",
    body: `
      <p class="lede">La interpretación de Max Born (1926): la probabilidad de encontrar a la partícula entre <i>a</i> y <i>b</i> en el tiempo <i>t</i> es el área bajo |Ψ|<sup>2</sup> en ese intervalo,</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>Así, |Ψ|<sup>2</sup> es una probabilidad <i>por unidad de longitud</i>, y Ψ tiene unidades de 1/√longitud. Como la partícula está en algún lugar, el total debe ser 1. Una función de onda que cumple esto está <b>normalizada</b>:</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>Normalización.</b> Toma Ψ = <i>A x</i>(<i>L</i> − <i>x</i>) dentro de una caja de 0 a <i>L</i>, y cero afuera. Entonces ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}, así que <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>).</p>
      <p><b>Ejemplo.</b> El estado de la figura es una partícula en el nivel más bajo de una caja de ancho <i>L</i>, ψ = √(2/<i>L</i>) sen(π<i>x</i>/<i>L</i>). La probabilidad de encontrarla en el primer cuarto:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>Menos de un cuarto, porque |ψ|<sup>2</sup> es pequeña cerca de la pared. Una medición da un lugar definido; la regla de Born dice con qué frecuencia aparece cada lugar en muchas partículas preparadas de forma idéntica.</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "El área bajo |ψ|² es una probabilidad",
  },
  {
    kicker: '2.2', title: "Valores esperados", sub: "el promedio de muchas mediciones",
    body: `
      <p class="lede">Mide <i>x</i> en muchas partículas, todas preparadas en el mismo estado Ψ. Los resultados se dispersan, y su histograma va llenando |Ψ|<sup>2</sup>. Su promedio es el <b>valor esperado</b>:</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>y su dispersión es la desviación estándar</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ no es lo que se espera que dé una medición individual; incluso puede ser un lugar donde nunca se encuentra la partícula (un nodo).</p>
      <p><b>Ejemplo.</b> El estado base de la caja, |ψ|<sup>2</sup> = (2/<i>L</i>) sen<sup>2</sup>(π<i>x</i>/<i>L</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>Para un electrón en una caja de ${M.L} nm de ancho, σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm. La figura dibuja ${M.EXP.n} mediciones: su media y su dispersión se acercan a estos valores a medida que crece el número.</p>
      <p>La misma receta sirve para cualquier función de <i>x</i>: ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>, por ejemplo.</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "Las mediciones van llenando |ψ|²",
  },
  {
    kicker: '2.3', title: "El momento como operador", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">Una onda de número de onda definido, Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, tiene el momento de de Broglie <i>p</i> = ħ<i>k</i>. Al derivarla, ese <i>k</i> baja como factor:</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>Así, en la mecánica cuántica el momento se convierte en un <b>operador</b>, una instrucción que actúa sobre Ψ:</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>La onda plana es una <b>eigenfunción</b> de <i>p̂</i>: al actuar sobre ella devuelve la misma función multiplicada por un número, su momento. Observa que |Ψ|<sup>2</sup> = 1 en todas partes: un momento definido significa una posición completamente desconocida, como exige el principio de incertidumbre.</p>
      <p><b>Ejemplo.</b> Un electrón con λ = ${M.PW.lam} nm tiene <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>, así que</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Una función de onda real, como una onda estacionaria en una caja, tiene ⟨<i>p</i>⟩ = 0: la integral anterior es entonces puramente imaginaria, y un valor esperado debe ser real, así que se anula. Está formada por partes iguales de <i>e</i><sup><i>ikx</i></sup> y <i>e</i><sup>−<i>ikx</i></sup>, que se mueven hacia la izquierda y hacia la derecha.</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "Un momento definido: e^(ikx)",
  },
  {
    kicker: '2.4', title: "La ecuación de Schrödinger", sub: "cómo cambia Ψ con el tiempo",
    body: `
      <p class="lede">La ecuación de Erwin Schrödinger (1926) es para la mecánica cuántica lo que <i>F</i> = <i>ma</i> es para la mecánica: dados Ψ ahora y la energía potencial <i>V</i>(<i>x</i>), fija Ψ en todo instante posterior.</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>El lado derecho es el <b>hamiltoniano</b>, el operador de la energía total <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>, que actúa sobre Ψ.</p>
      <p>Para una partícula libre (<i>V</i> = 0) una onda plana la resuelve si ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>, es decir, <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>. Como ω crece como <i>k</i><sup>2</sup>, duplicar el número de onda hace que la fase gire cuatro veces más rápido (las dos hélices de la figura). Las crestas se mueven con la <b>velocidad de fase</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i>, la mitad de la rapidez de la partícula. Para el electrón de ${M.PW.lam} nm: <i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s, crestas a ${sci(M.PW_VPH)} m/s. (El capítulo 4 muestra que un paquete, la partícula misma, se mueve a la rapidez completa.)</p>
      <p>La ecuación es lineal: si Ψ<sub>1</sub> y Ψ<sub>2</sub> son soluciones, también lo es cualquier <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub>. Ese es el <b>principio de superposición</b> detrás de las dos rendijas. Y mantiene la probabilidad total en 1 todo el tiempo, así que una función de onda normalizada una vez sigue normalizada.</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "El doble de k, cuatro veces la ω",
  },
  {
    kicker: '2.5', title: "Estados estacionarios", sub: "separación de variables",
    body: `
      <p class="lede">Cuando <i>V</i> no depende del tiempo, prueba Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>). La ecuación se separa en dos: φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>, y ψ debe satisfacer la <b>ecuación de Schrödinger independiente del tiempo</b></p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>Sus soluciones son los estados de energía definida. En cada uno solo gira la fase, así que |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> nunca cambia: un <b>estado estacionario</b> (parte superior de la figura). Todo valor esperado en él es constante.</p>
      <p>Todo lo que se mueve es una superposición de estados estacionarios de distintas energías. Para dos de ellos,</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>que se mece de un lado a otro con periodo <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) (parte inferior).</p>
      <p><b>Ejemplo.</b> Un electrón en una caja de ${M.L} nm tiene <i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV y <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV (capítulo 3). En (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ oscila ${M.XAMP.toFixed(3)}<i>L</i> a cada lado del centro. Una medición de la energía da ${M.E1.toFixed(3)} eV o ${M.E2.toFixed(3)} eV, cada una la mitad de las veces, nunca el promedio ${M.E_MEAN.toFixed(3)} eV.</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "Un estado estacionario y dos que se mecen",
  },
];

export const PLATES = {
  wave1: { text: "Una onda plana e^(i(kx − ωt)), dibujada como una hélice: parte real hacia arriba, parte imaginaria hacia ti. La flecha del extremo izquierdo es ψ en x = 0 como un punto en el plano complejo, que gira a ω.", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "1 en todos los puntos"]] },
  wave2: { text: "Una onda de doble número de onda: el doble de momento, cuatro veces la energía, así que su fase gira cuatro veces más rápido.", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "La densidad de probabilidad de una onda plana: igual en todo x. Un momento definido deja la posición completamente desconocida.", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "Las paredes de un pozo cuadrado infinito: la partícula no puede estar más allá de ellas, así que ψ es cero allí.", facts: () => [['width', 'L']] },
  psi: { text: "La función de onda misma. Su valor no es una probabilidad; puede ser negativo, o complejo.", facts: () => [['ψ(x)', "√(2/L) sen(πx/L)"], ['units', '1/√length']] },
  rho: { text: "La densidad de probabilidad |ψ|²: probabilidad por unidad de longitud. Su área total es 1.", facts: () => [['peak', "2/L en x = L/2"], ['area', '1']] },
  area: { text: "La probabilidad de encontrar la partícula entre 0 y b: el área bajo |ψ|² hasta b.", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "Un histograma de posiciones medidas, cada una de una partícula nueva en el mismo estado, escalado de modo que su área sea 1.", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|², la curva a la que se acerca el histograma conforme se acumulan las mediciones.", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "La media acumulada de las mediciones, que se acerca a ⟨x⟩ = ∫x|ψ|² dx = L/2.", facts: s => { const n = M.expN(s.c); return [["media hasta ahora", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "Una desviación estándar a cada lado de la media, que se acerca a σx.", facts: s => { const n = M.expN(s.c); return [["dispersión hasta ahora", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "El estado base Ψ₁ = φ₁(x)e^(−iE₁t/ħ). Su forma nunca cambia; solo gira su fase.", facts: () => [["E₁ (1 nm, electrón)", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²: la fase se cancela, así que la densidad de probabilidad es la misma en todo momento.", facts: () => [["cambia con el tiempo", 'no']] },
  super: { text: "|Ψ|² para (φ₁ + φ₂)/√2. El término cruzado gira a (E₂ − E₁)/ħ, así que la probabilidad se mece de un lado al otro.", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["⟨x⟩ ahora", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt, oscilando alrededor del centro del pozo.", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};

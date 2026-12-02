// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "El formalismo", sub: "estados como vectores, observables como operadores",
    body: `
      <p class="lede">Las funciones de onda se suman, se escalan y tienen traslapes, igual que las flechas. La mecánica cuántica lo toma al pie de la letra: un estado es un vector de longitud 1 en un espacio de estados posibles, una cantidad medible es un operador que actúa sobre esos vectores, y toda probabilidad es el cuadrado de una proyección.</p>
      <p>La figura muestra un estado en un espacio con tres estados base. Sus componentes a lo largo de los tres ejes son las amplitudes; sus cuadrados, las barras, son las probabilidades de encontrar el sistema en cada uno, y siempre suman 1.</p>
      <p>Este es el lenguaje de todo sistema cuántico, desde el espín de un electrón (dos dimensiones) hasta una partícula en una recta (infinitas). Este capítulo expone sus reglas: la notación de Dirac, los operadores hermíticos, el postulado de la medición, los conmutadores y el principio de incertidumbre general, y la evolución temporal.</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "Un estado es un vector unitario",
  },
  {
    kicker: '5.1', title: "Estados como vectores", sub: "kets, bras y productos internos",
    body: `
      <p class="lede">La notación de Paul Dirac escribe un estado como un <b>ket</b> |ψ⟩. Los kets viven en un espacio vectorial complejo con un producto interno, un <b>espacio de Hilbert</b>. Para funciones de onda, el producto interno es una integral:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| es un <b>bra</b>: la mitad izquierda del paréntesis angular. Un estado está normalizado cuando ⟨ψ|ψ⟩ = 1. Dada una base ortonormal |<i>n</i>⟩ (⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>), todo estado es una suma de kets de la base, con componentes que se obtienen por proyección:</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>Las φ<sub><i>n</i></sub> del pozo del capítulo 3 son una de esas bases, y las <i>c</i><sub><i>n</i></sub> de allá son exactamente estas componentes.</p>
      <p><b>Ejemplo.</b> En tres dimensiones, |ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14. Sus probabilidades son</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>Con |φ⟩ = (|1⟩ + |2⟩)/√2, el traslape es ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}, y |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)} es la probabilidad de que un sistema en |ψ⟩ se encuentre en |φ⟩.</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "Las componentes son proyecciones",
  },
  {
    kicker: '5.2', title: "Observables", sub: "operadores hermíticos, eigenvalores reales",
    body: `
      <p class="lede">Toda cantidad medible, un <b>observable</b>, es un operador lineal <i>Â</i>. Su valor esperado en |ψ⟩ es ⟨ψ|<i>Â</i>|ψ⟩, y como un promedio medido debe ser real para todo estado, <i>Â</i> debe ser <b>hermítico</b>, igual a su propia transpuesta conjugada:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>Los estados especiales de un operador son sus <b>eigenvectores</b>: <i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩. Para un operador hermítico, los eigenvalores <i>a</i> son reales, los eigenvectores con distintos eigenvalores son ortogonales y forman una base completa. La figura aplica</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>a cada vector unitario. La mayoría resulta girada además de estirada. Dos direcciones resultan solo estiradas: (1, 1)/√2 por ${M.EIG[0].val}, y (1, −1)/√2 por ${M.EIG[1].val}. Esos son los eigenvectores, y son perpendiculares.</p>
      <p>Operadores conocidos: <i>x̂</i> multiplica por <i>x</i>, <i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>, y el hamiltoniano <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>), cuyos eigenvectores son los estados estacionarios del capítulo 3. La posición y el momento tienen espectros continuos: sus “eigenfunciones” δ(<i>x</i> − <i>x</i><sub>0</sub>) y <i>e</i><sup><i>ipx</i>/ħ</sup> no son normalizables, y se usan mediante integrales en lugar de sumas.</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "Los eigenvectores conservan su dirección",
  },
  {
    kicker: '5.3', title: "Medición", sub: "un eigenvalor y luego un nuevo estado",
    body: `
      <p class="lede">El postulado de la medición, en tres partes:</p>
      <p>1. Una medición de <i>A</i> da uno de los eigenvalores <i>a</i><sub><i>n</i></sub> de <i>Â</i>, y nada más.<br>2. Da <i>a</i><sub><i>n</i></sub> con probabilidad |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup> (regla de Born).<br>3. Inmediatamente después, el estado es |<i>a</i><sub><i>n</i></sub>⟩: al medir de nuevo enseguida se obtiene el mismo resultado.</p>
      <p>El paso 3, el <b>colapso</b>, no lo produce la ecuación de Schrödinger, y lo que significa físicamente aún se discute (Copenhague, muchos mundos, decoherencia). Las reglas para calcular lo que se observará no están en duda.</p>
      <p><b>Ejemplo.</b> Toma el operador <i>A</i> de la página anterior, con eigenvalores 3 y 1, y el estado</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>(la figura lo dibuja a ${M.MS.th}° de |<i>a</i><sub>1</sub>⟩). Cada medición da 3 con probabilidad ${M.P1.toFixed(2)} o 1 con probabilidad ${M.P2.toFixed(2)}, y la flecha salta a ese eje. Sobre muchas copias:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>Ninguna medición individual da jamás 2.5. Si |ψ⟩ fuera un eigenvector, σ<sub><i>A</i></sub> sería cero: el resultado sería seguro.</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "Medido: el estado salta a un eje",
  },
  {
    kicker: '5.4', title: "Conmutadores e incertidumbre", sub: "[x̂, p̂] = iħ",
    body: `
      <p class="lede">Los operadores no tienen por qué conmutar: <i>ÂB̂</i> puede diferir de <i>B̂Â</i>. Las rotaciones lo muestran (la figura gira un libro 90° alrededor de <i>x</i> y luego de <i>z</i>, y de <i>z</i> y luego de <i>x</i>; termina de forma distinta). El <b>conmutador</b> mide la diferencia:</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>El segundo resultado se obtiene al actuar sobre cualquier <i>f</i>: <i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>. Para dos observables cualesquiera se cumple la desigualdad de Robertson (1929):</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p>Con <i>x</i> y <i>p</i> es la de Heisenberg, σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2. Los observables que conmutan son <b>compatibles</b>: comparten una base de eigenvectores y ambos pueden conocerse con exactitud, como <i>Ĥ</i>, <i>L̂</i><sup>2</sup> y <i>L̂<sub>z</sub></i> en el hidrógeno (capítulo 6). Los incompatibles no: las tres componentes del momento angular cumplen [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, la misma regla que las rotaciones que generan.</p>
      <p>El tiempo no es un operador, pero se cumple una relación <b>energía–tiempo</b> en el sentido de que un estado que dura τ tiene una dispersión de energía de cerca de ħ/τ. El estado 2p del hidrógeno vive τ = ${M.TAU2P * 1e9} ns, así que su línea tiene un ancho natural ħ/τ = ${sci(M.WIDTH_EV)} eV, o 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz.</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "Dos giros, dos órdenes, dos resultados",
  },
  {
    kicker: '5.5', title: "Evolución temporal", sub: "Ehrenfest: los promedios se mueven de forma clásica",
    body: `
      <p class="lede">La ecuación de Schrödinger <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ se resuelve, para un <i>Ĥ</i> independiente del tiempo, con el <b>operador de evolución temporal</b>:</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>Es unitario: hace girar el vector de estado sin cambiar su longitud, así que la probabilidad se conserva. Cualquier valor esperado cambia como</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>de modo que un observable que conmuta con <i>Ĥ</i> se <b>conserva</b>. Para <i>x</i> y <i>p</i> da el <b>teorema de Ehrenfest</b> (1927):</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>Los promedios obedecen las leyes de Newton, con la fuerza promediada sobre el paquete. Donde la fuerza casi no cambia a lo largo del paquete, como en cualquier objeto grande, el centro se mueve exactamente como una partícula clásica. Para un oscilador armónico la fuerza es lineal en <i>x</i>, así que se cumple exactamente a cualquier tamaño: una gaussiana del estado base desplazada (un <b>estado coherente</b>, la figura) oscila de un lado a otro con ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i>, conservando su forma. La luz láser está en estados coherentes de este tipo.</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "El paquete oscila junto con la pelota",
  },
];

export const PLATES = {
  basis: { text: "Tres estados base ortonormales: cada uno de longitud 1, cada uno perpendicular a los otros.", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "El estado |ψ⟩: un vector de longitud 1. Su dirección es la física; su fase global no lo es.", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "Las componentes cₙ = ⟨n|ψ⟩: cuánto se extiende |ψ⟩ a lo largo de cada estado base.", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "Las probabilidades |cₙ|² de encontrar cada estado base. Suman 1 porque |ψ⟩ tiene longitud 1.", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "Todos los vectores unitarios del plano.", facts: () => [] },
  ellipse: { text: "Lo que el operador A hace con cada uno: el círculo se convierte en una elipse cuyos ejes son los eigenvectores.", facts: () => [['semi-axes', "3 y 1"]] },
  eigen: { text: "Los eigenvectores de A, perpendiculares entre sí. A lo largo de ellos A solo estira, por el eigenvalor.", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "Un vector de prueba v (azul) y Av (rojo), girando juntos. Apuntan en la misma dirección solo sobre un eigenvector.", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "Los eigenvectores de A: los únicos estados que una medición de A puede dejar.", facts: () => [['|a₁⟩', "valor 3"], ['|a₂⟩', "valor 1"]] },
  mstate: { text: "Cada intento: una copia nueva preparada a 30° de |a₁⟩ y luego medida. Salta a |a₁⟩ tres veces de cada cuatro.", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["este ensayo", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "La proporción de cada resultado hasta ahora, contra las predichas 3/4 y 1/4 (líneas negras).", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["dieron 3", `${t.n1}`]]; } },
  xthenz: { text: "Un libro girado 90° alrededor de x y luego 90° alrededor de z.", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "Los mismos dos giros en el otro orden: 90° alrededor de z y luego 90° alrededor de x. El libro termina de forma distinta, porque las rotaciones no conmutan.", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "Los ejes alrededor de los cuales se gira: x a la derecha, z hacia ti.", facts: () => [] },
  well5: { text: "Un potencial armónico, V = ½mω²x².", facts: () => [] },
  cohere: { text: "Un estado coherente: la gaussiana del estado base, desplazada, que oscila de un lado a otro sin ensancharse. Su centro es ⟨x⟩.", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "Una pelota clásica soltada desde el mismo lugar. El teorema de Ehrenfest mantiene ⟨x⟩ exactamente con ella, pues la fuerza es lineal en x.", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};

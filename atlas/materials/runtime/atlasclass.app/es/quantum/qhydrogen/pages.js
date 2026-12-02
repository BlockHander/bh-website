// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const ORB_CAM = { target: [ST.orbitals - 0.4, -0.1, 0], az: 0, el: 8, dist: 42 };
const LEV_CAM = { target: [ST.levels - 0.5, 0.1, 0], az: 0, el: 4, dist: 31 };
const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "El átomo de hidrógeno", sub: "un protón, un electrón, resuelto exactamente",
    body: `
      <p class="lede">El hidrógeno es el único átomo que la mecánica cuántica resuelve exactamente. En 1926 Erwin Schrödinger puso la atracción de Coulomb del protón en su nueva ecuación y salieron los niveles de energía de Bohr, sin las órbitas ad hoc de Bohr, junto con las formas de los estados, los <b>orbitales</b>.</p>
      <p>La figura muestra tres de ellos como nubes de puntos: cada punto es un lugar donde podría encontrarse el electrón, tomado al azar de |ψ|<sup>2</sup>. El estado base 1s es una esfera, 2p tiene dos lóbulos y 3d<sub><i>z</i>²</sub> tiene dos lóbulos y un anillo. Cada uno gira lentamente alrededor de su eje, un recordatorio de que son tridimensionales.</p>
      <p>Cada estado queda fijado por tres números enteros: <i>n</i> (energía y tamaño), ℓ (momento angular y forma) y <i>m</i> (orientación). Este capítulo averigua de dónde vienen y qué explican: el espectro del hidrógeno y la organización de la tabla periódica.</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "Tres estados de un electrón",
  },
  {
    kicker: '6.1', title: "Un potencial central", sub: "separar r de los ángulos",
    body: `
      <p class="lede">El electrón siente la atracción de Coulomb del protón, que depende solo de la distancia <i>r</i>:</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p>Para cualquier potencial que dependa solo de <i>r</i>, la ecuación de Schrödinger en coordenadas esféricas se separa. Todo estado estacionario es una parte radial por una parte angular:</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>Las partes angulares, los <b>armónicos esféricos</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, son las mismas para cualquier potencial central (6.2). Solo la ecuación radial sabe de <i>V</i>. Con <i>u</i> = <i>rR</i> se vuelve un problema unidimensional, como los del capítulo 3, en un <b>potencial efectivo</b>:</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>El término añadido es una <b>barrera centrífuga</b>: cuanto más momento angular, con más fuerza aleja al electrón del núcleo. Al resolverla se obtiene el estado base y la longitud natural del átomo, el <b>radio de Bohr</b>:</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>En rigor, el protón también se mueve. Usar la <b>masa reducida</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) en lugar de <i>m</i><sub>e</sub> reduce toda energía por un factor ${M.MU_RED.toFixed(5)}. Esa corrección está en cada número de este capítulo.</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "El estado base, 1s",
  },
  {
    kicker: '6.2', title: "Cantidad de movimiento angular", sub: "L² y una componente, nunca las tres",
    body: `
      <p class="lede">El momento angular <b>L</b> = <b>r</b> × <b>p</b> se convierte en tres operadores que no conmutan: [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, y lo mismo en orden cíclico. Por eso ningún estado tiene un vector <b>L</b> definido. Lo que sí puede ser preciso a la vez es su longitud y una componente, por convención <i>L<sub>z</sub></i>:</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>con ℓ = 0, 1, 2, … y <i>m</i> = −ℓ, …, ℓ: 2ℓ + 1 valores. La figura muestra ℓ = 2. La longitud es √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ, pero <i>L<sub>z</sub></i> solo puede ser 2ħ, ħ, 0, −ħ o −2ħ. Así, <b>L</b> queda sobre uno de cinco conos, con un ángulo definido respecto a <i>z</i>, y con sus componentes <i>x</i> y <i>y</i> inciertas (dibujadas como <b>L</b> girando alrededor del cono).</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p>Incluso <i>m</i> = ℓ deja a <b>L</b> a ${M.CONES[0].deg.toFixed(1)}° del eje: si estuviera a lo largo de <i>z</i>, se sabría que <i>L<sub>x</sub></i> y <i>L<sub>y</sub></i> son ambas cero, algo que el conmutador prohíbe. Las letras s, p, d, f para ℓ = 0, 1, 2, 3 vienen de las descripciones de las líneas espectrales del siglo 19: sharp (nítida), principal, diffuse (difusa), fundamental.</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "Cinco conos para ℓ = 2",
  },
  {
    kicker: '6.3', title: "Niveles de energía y el espectro", sub: "Eₙ = −13.6 eV/n²",
    body: `
      <p class="lede">La ecuación radial tiene soluciones normalizables solo para</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>con ℓ = 0 hasta <i>n</i> − 1. La energía depende solo de <i>n</i>, así que el nivel <i>n</i> contiene <i>n</i><sup>2</sup> estados (2<i>n</i><sup>2</sup> contando el espín). Con la masa reducida, <i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV, que es la energía de ionización medida del hidrógeno. En la figura, los niveles están en columnas según ℓ.</p>
      <p>Un salto entre niveles emite o absorbe un fotón que lleva la diferencia, lo que da la <b>fórmula de Rydberg</b> (hallada a partir de las líneas en 1888):</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p>Los saltos hacia <i>n</i> = 1 forman la serie ultravioleta de <b>Lyman</b>, hacia <i>n</i> = 2 la serie visible de <b>Balmer</b> (Hα ${nm(M.H_A)} nm, roja; Hβ ${nm(M.H_B)} nm), hacia <i>n</i> = 3 la serie infrarroja de <b>Paschen</b>. (Las longitudes de onda aquí son en el vacío; en el aire Hα es de 656.3 nm.)</p>
      <p>No todos los saltos ocurren. Un fotón lleva una unidad de momento angular, así que en las transiciones usuales (dipolares eléctricas) ℓ cambia exactamente en uno: <b>Δℓ = ±1</b>. La figura sigue a un electrón: un fotón ultravioleta de ${nm(M.ABS_41)} nm lo lleva de 1s a 4p; cae a 3d (${nm(M.PA_A)} nm, Paschen α), a 2p (${nm(M.H_A)} nm, Hα) y a 1s (${nm(M.LY_A)} nm, Lyman α). El estado 2s no tiene un estado inferior con ℓ distinto en uno, así que vive unos 0.12 s, unas 80 millones de veces más que 2p (1.6 ns).</p>
      <p>Efectos más finos separan ligeramente estos niveles: la relatividad y el acoplamiento espín–órbita (la <b>estructura fina</b>, del orden de α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> de la energía, con α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)}), y el magnetismo del protón, cuya separación de 5.9 × 10<sup>−6</sup> eV en 1s da la línea de radio de 21 cm que mapea el hidrógeno en toda la galaxia.</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "Sube con un fotón, baja con tres",
  },
  {
    kicker: '6.4', title: "Funciones de onda radiales", sub: "qué tan lejos está el electrón",
    body: `
      <p class="lede">La probabilidad de encontrar al electrón entre <i>r</i> y <i>r</i> + <i>dr</i>, en cualquier dirección, es la densidad de probabilidad radial, que toma en cuenta el área de cada capa:</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>Para 1s alcanza su máximo en <i>r</i> = <i>a</i><sub>0</sub>, el radio de Bohr, pero su promedio está más lejos, por la larga cola:</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>El área sombreada es la probabilidad de encontrar al electrón a una distancia menor que <i>r</i>. Dentro de un radio de Bohr es 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}: el electrón está más veces afuera que adentro.</p>
      <p>Cada <i>R</i><sub><i>n</i>ℓ</sub> tiene <i>n</i> − ℓ − 1 <b>nodos radiales</b>, esferas donde nunca se encuentra al electrón: 2s tiene uno, en <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>. Los estados con ℓ = <i>n</i> − 1 no tienen ninguno y alcanzan su máximo en <i>n</i><sup>2</sup><i>a</i><sub>0</sub> (4<i>a</i><sub>0</sub> para 2p, 9<i>a</i><sub>0</sub> para 3d): los radios de las órbitas de Bohr, como las distancias más probables. Los átomos crecen como <i>n</i><sup>2</sup>: en estados con <i>n</i> = 100, el hidrógeno mide cerca de un micrómetro de ancho.</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "Más probable en a₀, en promedio 1.5 a₀",
  },
  {
    kicker: '6.5', title: "Orbitales y números cuánticos", sub: "n, ℓ, m: las formas de la química",
    body: `
      <p class="lede">Un orbital es |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup> dibujado en el espacio. Su forma viene de <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, su tamaño de <i>R</i><sub><i>n</i>ℓ</sub>.</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>Los estados s son esféricos. 2p<sub><i>z</i></sub> se anula en el plano θ = 90°: dos lóbulos a lo largo de <i>z</i>. 3d<sub><i>z</i>²</sub> se anula en dos conos en θ = 54.7° y 125.3°, donde 3 cos<sup>2</sup>θ = 1: dos lóbulos y un anillo. Cada orbital tiene ℓ nodos angulares (planos o conos) y <i>n</i> − ℓ − 1 radiales, <i>n</i> − 1 en total.</p>
      <p>Las nubes de la figura tienen ${M.CLOUD_N} puntos cada una, tomados al azar de estas densidades, a distintas escalas (mira las barras). Los estados con <i>m</i> = ±1 son anillos alrededor de <i>z</i>; los químicos los suman en pares para obtener los orbitales reales p<sub><i>x</i></sub> y p<sub><i>y</i></sub>, copias de p<sub><i>z</i></sub> a lo largo de los otros ejes.</p>
      <p>En átomos con más electrones las mismas etiquetas se conservan, aunque ahora las energías también dependen de ℓ. Añade el espín del electrón (<i>m<sub>s</sub></i> = ±½, capítulo 7) y la regla de que dos electrones no comparten los cuatro números, y las capas contienen 2, 8, 18, 32: los periodos de la tabla periódica.</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "Dos lóbulos y un anillo: 3d",
  },
];

export const PLATES = {
  nuclei: { text: "El protón, el eje z y una barra de escala para cada nube. El protón es demasiado pequeño para verse a esta escala.", facts: () => [["radio del protón", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "El estado base 1s: una nube esférica, más densa en el protón.", facts: () => [["n, ℓ, m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "El estado 2p con m = 0 (2p_z): dos lóbulos a lo largo de z, nada en el plano entre ellos.", facts: () => [["n, ℓ, m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "El estado 3d con m = 0 (3d_z²): dos lóbulos a lo largo de z y un anillo alrededor del centro, separados por dos conos de valor cero.", facts: () => [["n, ℓ, m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "El eje z: la dirección a lo largo de la cual la componente de L es precisa.", facts: () => [] },
  cones: { text: "Para ℓ = 2, L solo puede estar sobre uno de cinco conos, uno para cada m. Todos los conos tienen la misma longitud de generatriz, √6 ħ.", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "El vector de momento angular: su longitud y su componente z son precisas, sus componentes x y y no, dibujadas como un giro alrededor del cono.", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["ángulo con z", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "La componente z Lz = mħ, un número entero de ħ.", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "Los niveles de energía, en columnas según ℓ (s, p, d, f). En el hidrógeno la energía depende solo de n.", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0: por encima de ese valor el electrón ya no está ligado.", facts: () => [["energía de ionización", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "El electrón, saltando 1s → 4p → 3d → 2p → 1s: ℓ cambia en uno en cada paso.", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "Los fotones: azul los absorbidos, rojo los emitidos. Cada uno lleva exactamente la energía entre los dos niveles, así que su longitud de onda es λ = hc/ΔE.", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "P(r) para 1s: un solo pico en a₀.", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "P(r) para 2s: una pequeña joroba interior, un nodo en 2a₀ y luego el pico principal.", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "P(r) para 2p: un pico en 4a₀, sin nodo.", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "P(r) para 3d: un pico en 9a₀, sin nodo.", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "El área sombreada: la probabilidad de encontrar un electrón 1s más cerca que r.", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "La distancia más probable (discontinua, a₀) y el promedio (continua, 1.5a₀) para 1s.", facts: () => [["más probable", "1 a₀"], ['average', "1.5 a₀"]] },
};

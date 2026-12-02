// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "El átomo", sub: "de un núcleo a órbitas cuantizadas y a ondas de materia",
    body: `
      <p class="lede">En 1900 nadie sabía cómo era un átomo por dentro. En treinta años, cinco experimentos armaron la imagen: un núcleo diminuto y pesado; luz emitida solo en longitudes de onda precisas; niveles de energía; electrones que pierden energía solo en cantidades fijas; y electrones que se difractan como ondas.</p>
      <p>La figura muestra el modelo de Bohr de 1913, el puente entre ellos. El electrón gira alrededor del protón solo en ciertas órbitas, con energías <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup>. Al saltar de <i>n</i> = 3 a <i>n</i> = 2, emite un fotón de ${f(M.EX3_E, 2)} eV: la línea roja del hidrógeno, en ${f(M.EX3_L, 0)} nm.</p>
      <p>El modelo de Bohr no es la última palabra, y la mecánica cuántica reemplaza sus órbitas por funciones de onda. Pero obtiene exactamente las energías del hidrógeno, y es la forma en que las ideas encajan.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: "Un electrón baja de n = 3 a n = 2",
  },
  {
    kicker: '5.1', title: "El núcleo", sub: "Dispersión de Rutherford",
    body: `
      <p class="lede">J. J. Thomson imaginaba el átomo como una esfera de carga positiva con electrones repartidos en su interior. Entonces, en 1909, Geiger y Marsden dispararon partículas alfa contra una lámina de oro de unos cientos de átomos de grosor. Casi todas la atravesaron en línea recta, pero alrededor de 1 de cada 8000 rebotó más de 90°.</p>
      <p>Una carga repartida no puede hacer eso. En 1911, Rutherford demostró que los resultados solo encajan si toda la carga positiva, y casi toda la masa, está en un <b>núcleo</b> diminuto. Una alfa que pasa con parámetro de impacto <i>b</i> es repelida a lo largo de una hipérbola y desviada un ángulo θ, con</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>donde <i>d</i> es la distancia de máximo acercamiento de frente, donde toda la energía cinética se ha convertido en energía potencial eléctrica.</p>
      <p><b>Ejemplo.</b> Una alfa de ${M.RU.K} MeV (carga 2<i>e</i>) que va directo hacia el oro (<i>Z</i> = ${M.RU.Z}). Con <i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm:</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>Así, el núcleo mide menos de 30 fm de diámetro (el del oro tiene un radio de unos ${f(M.RU.R, 0)} fm), frente a un átomo de unos 0.14 nm de diámetro: unas 20,000 veces más pequeño. Una alfa dirigida a menos de <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm del centro es desviada más de 90°.</p>`,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: "La mayoría de las alfas pasan; unas pocas rebotan",
  },
  {
    kicker: '5.2', title: "Espectros de líneas", sub: "la fórmula de Rydberg",
    body: `
      <p class="lede">Un gas caliente de un solo elemento no brilla con la curva suave de Planck. Emite luz en unas pocas longitudes de onda precisas, su huella digital, y absorbe exactamente esas mismas de la luz que lo atraviesa. Las líneas visibles del hidrógeno están en ${BAL.map(l => f(l, 1)).join(', ')} nm.</p>
      <p>En 1885, Balmer encontró el patrón; Rydberg lo generalizó. Cada línea del hidrógeno cumple</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>con números enteros <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i>. Cada <i>n<sub>f</sub></i> da una serie: <i>n<sub>f</sub></i> = 1 es la serie de Lyman, en el ultravioleta; 2, la serie de Balmer, en el visible; 3, la serie de Paschen, en el infrarrojo. Al crecer <i>n<sub>i</sub></i>, las líneas se amontonan hacia un límite.</p>
      <p><b>Ejemplo.</b> La primera línea de Balmer, <i>n<sub>i</sub></i> = 3:</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>La serie de Balmer termina en <i>n<sub>i</sub></i> → ∞: λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm. Que aparezcan números enteros en una fórmula de la luz fue una pista de que algo dentro del átomo se cuenta.</p>`,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: "Tres series, cada una amontonándose hacia un límite",
  },
  {
    kicker: '5.3', title: "El modelo de Bohr", sub: "Eₙ = −13.6 eV / n²",
    body: `
      <p class="lede">Un electrón en órbita se acelera y, según la física clásica, debería radiar, caer en espiral y colapsar sobre el protón en unos 10<sup>−11</sup> s. Bohr simplemente lo prohibió. Sus postulados: el electrón se mueve solo en órbitas donde su momento angular es un número entero de ħ = <i>h</i>/2π; ahí no radia; y emite o absorbe un fotón solo cuando salta entre ellas, con <i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i>.</p>
      <p>Combinando <i>mvr</i> = <i>n</i>ħ con la fuerza de Coulomb <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>El estado base tiene <i>n</i> = 1, 13.6 eV por debajo de un electrón libre en reposo: esa es la energía de ionización del hidrógeno. En él, el electrón se mueve a 2.19 × 10<sup>6</sup> m/s, cerca de <i>c</i>/137.</p>
      <p><b>Ejemplo.</b> Un salto de <i>n</i> = 3 a <i>n</i> = 2:</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>La fórmula de Bohr es la de Rydberg, con <i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup> deducida en lugar de ajustada. Falla en átomos con más de un electrón, y las órbitas mismas resultaron ser incorrectas; las energías sobreviven en la mecánica cuántica.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: "Órbitas en n²a₀, niveles en −13.6/n²",
  },
  {
    kicker: '5.4', title: "El experimento de Franck–Hertz", sub: "niveles de energía, por colisión",
    body: `
      <p class="lede">Los espectros muestran los niveles a través de la luz. En 1914, James Franck y Gustav Hertz los encontraron lanzando electrones contra átomos.</p>
      <p>Los electrones de un cátodo caliente se aceleran a través de vapor de mercurio hacia una rejilla con voltaje <i>V</i>. Después de la rejilla, un pequeño voltaje inverso frena a cualquier electrón que quede con muy poca energía, de modo que la corriente en la placa cuenta los electrones que llegan con energía de sobra.</p>
      <p>Al subir <i>V</i>, la corriente sube, hasta que <i>V</i> llega a ${M.FH.ex} V. Entonces cae bruscamente: los electrones con ${M.FH.ex} eV ya pueden ceder exactamente esa energía a un átomo de mercurio, llevándolo a su primer estado excitado, y se quedan sin nada. A ${(2 * M.FH.ex).toFixed(1)} V pueden hacerlo dos veces, a ${(3 * M.FH.ex).toFixed(1)} V tres veces. Las colisiones con menos energía son elásticas: un átomo de mercurio acepta ${M.FH.ex} eV o nada.</p>
      <p>Los átomos excitados vuelven después a su estado inicial y emiten luz ultravioleta en</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>que es la intensa línea de 253.7 nm del mercurio. El mismo salto de energía, visto por colisión y por luz.</p>`,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: "Caídas cada 4.9 volts",
  },
  {
    kicker: '5.5', title: "Ondas de materia", sub: "λ = h/p",
    body: `
      <p class="lede">Si la luz, una onda, viene en partículas, tal vez las partículas también son ondas. En 1924, Louis de Broglie propuso que toda partícula tiene una longitud de onda</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Esto explica la regla de Bohr: una órbita está permitida cuando cabe un número entero de longitudes de onda a su alrededor, 2π<i>r</i> = <i>n</i>λ, que con λ = <i>h</i>/<i>mv</i> es exactamente <i>mvr</i> = <i>n</i>ħ. En cualquier otra órbita, la onda interferiría consigo misma y se cancelaría.</p>
      <p>Para un electrón acelerado a través de <i>V</i> volts, <i>p</i> = √(2<i>meV</i>) y λ = 1.226 nm/√<i>V</i>.</p>
      <p><b>Ejemplo.</b> En 1927, Davisson y Germer dirigieron electrones de ${M.DG.V} eV contra un cristal de níquel y encontraron una reflexión intensa a ${M.DG.th}°. La longitud de onda predicha es</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>Si tratamos las filas de la superficie (<i>d</i> = ${M.DG.d} nm) como una rejilla, el máximo requiere <i>d</i> sen θ = λ: (${M.DG.d})(sen ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm. Los electrones se difractan.</p>
      <p>Una pelota de beisbol lanzada (0.145 kg a 40 m/s) tiene λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m: demasiado pequeña para que se note algún efecto ondulatorio. Las ondas de materia importan solo a la escala de los átomos, donde son el tema de la mecánica cuántica.</p>`,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: "Electrones como ondas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: "Un núcleo de oro, dibujado enormemente ampliado: su radio es de unos 7 fm y contiene 79 protones y 118 neutrones.", facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: "El círculo de máximo acercamiento de frente: donde una alfa de 7.7 MeV se detiene y regresa.", facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ["K → U", `${M.RU.K} MeV`]] },
  alphas: { text: "Partículas alfa disparadas con distintos parámetros de impacto. Entre más cerca se apunte, más cerrada es la desviación.", facts: () => [["b para 90°", `${f(M.EX1_B90, 1)} fm`], ["b para 162°", `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: "El átomo de Thomson reparte la carga, así que ninguna alfa se desviaría más que una fracción de grado.", facts: () => [] },
  lyman: { text: "La serie de Lyman: saltos hacia n = 1, todos en el ultravioleta.", facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: "La serie de Balmer: saltos hacia n = 2. Sus primeras cuatro líneas son visibles.", facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: "La serie de Paschen: saltos hacia n = 3, en el infrarrojo.", facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: "Las órbitas de Bohr n = 1, 2, 3, con radios a₀, 4a₀, 9a₀.", facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: "El protón, el núcleo del hidrógeno.", facts: () => [] },
  electron: { text: "El electrón, en un estado estacionario: momento angular nħ, sin radiación.", facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: "El fotón del salto 3 → 2: la línea Hα.", facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: "Los niveles de energía del hidrógeno, Eₙ = −13.6 eV / n². El cero es un electrón libre en reposo.", facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: "Cátodo, vapor de mercurio, rejilla a +V y una placa mantenida ligeramente por debajo de la rejilla.", facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: "Un electrón cruzando el tubo. Su energía aumenta con la distancia hasta que puede excitar un átomo.", facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: "Átomos de mercurio, golpeados donde el electrón tiene justo 4.9 eV.", facts: () => [["primer estado excitado", `${M.FH.ex} eV`]] },
  uv: { text: "Los fotones ultravioleta que emiten los átomos excitados.", facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: "Corriente en la placa contra voltaje de la rejilla: máximos separados 4.9 V, cada uno seguido de una caída brusca.", facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: "Una onda de de Broglie alrededor de una órbita, con n longitudes de onda completas. Solo estas caben sin cancelarse.", facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: "La superficie de un cristal de níquel.", facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: "Electrones acelerados a través de 54 V.", facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: "La intensidad dispersada contra el ángulo (dibujada como gráfica polar): un máximo a 50°, como predice la difracción de una onda de 0.167 nm.", facts: () => [['θ', `${M.DG.th}°`], ["d sen θ", `${M.DG_LX.toFixed(3)} nm`]] },
};

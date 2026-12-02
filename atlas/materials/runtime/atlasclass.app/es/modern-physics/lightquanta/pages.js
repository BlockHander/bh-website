// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "La luz como partículas", sub: "cuerpos negros, fotoelectrones, rayos X y Compton",
    body: `
      <p class="lede">En 1900, la luz era una onda: se difracta, interfiere y obedece las ecuaciones de Maxwell. Entonces unos cuantos experimentos se negaron a encajar. Cada uno se explicó con una idea extraña: la energía de la luz viene en paquetes, los <b>fotones</b>, y cada uno lleva</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>con la constante de Planck <i>h</i> = 6.626 × 10<sup>−34</sup> J·s. En unidades atómicas, <i>hc</i> = ${M.HC.toFixed(0)} eV·nm: un fotón violeta de ${M.EX2.lam} nm lleva ${f(M.EX2_E, 2)} eV.</p>
      <p>La figura sigue la evidencia en orden: el brillo de los objetos calientes, electrones arrancados de un metal, los rayos X y su corte abrupto, rayos X que rebotan en electrones como bolas de billar, y fotones que se convierten en materia.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "La luz arranca electrones de un metal",
  },
  {
    kicker: '4.1', title: "Radiación del cuerpo negro", sub: "Los cuantos de Planck",
    body: `
      <p class="lede">Todo objeto brilla con un espectro determinado por su temperatura. Un absorbente perfecto, un <b>cuerpo negro</b>, brilla con una curva universal. Los cuerpos más calientes son más brillantes en todas las longitudes de onda, y su máximo se desplaza hacia longitudes de onda más cortas: la <b>ley de Wien</b>,</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>La potencia total por área crece como <i>σT</i><sup>4</sup> (Stefan–Boltzmann, σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>).</p>
      <p><b>Ejemplo.</b> La superficie del Sol está a ${M.SUN_T} K, así que su máximo está en ${f(M.SUN_PEAK, 0)} nm, en el azul verdoso, y emite ${sci(M.SUN_FLUX)} W por cada metro cuadrado. Tu piel, a ${M.BODY_T} K, tiene su máximo en ${f(M.BODY_PEAK, 2)} μm, en el infrarrojo, que es lo que ven las cámaras térmicas.</p>
      <p>La física clásica reparte la energía por igual entre todos los modos de la luz en una cavidad caliente. Las longitudes de onda cortas tienen infinitos modos, así que predice un brillo que crece sin límite hacia el ultravioleta (la curva gris): la <b>catástrofe ultravioleta</b>. En 1900, Planck halló la curva correcta suponiendo que la energía se intercambia solo en cuantos <i>hf</i>. Un cuanto de longitud de onda corta cuesta más que la energía térmica <i>kT</i> disponible, así que esos modos casi no se excitan y la curva se dobla hacia abajo.</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "La curva de Planck y la catástrofe ultravioleta",
  },
  {
    kicker: '4.2', title: "El efecto fotoeléctrico", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">La luz que incide sobre un metal limpio arranca electrones. Tres hechos derrotan la imagen ondulatoria: por debajo de una <b>frecuencia umbral</b> no sale ningún electrón, por muy intensa que sea la luz; la energía máxima de los electrones depende de la frecuencia, no de la intensidad; y salen al instante, incluso con luz tenue.</p>
      <p>La explicación de Einstein de 1905: cada fotón cede toda su energía <i>hf</i> a un electrón, que debe gastar al menos la <b>función trabajo</b> φ para escapar:</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>Más luz significa más fotones, y por tanto más electrones, pero no más rápidos. El voltaje de frenado <i>V</i><sub>stop</sub> que detiene a los electrones más rápidos mide <i>K</i><sub>max</sub>. Graficado contra <i>f</i>, es una recta de pendiente <i>h</i> para todos los metales: la medición de <i>h</i> por Millikan en 1916.</p>
      <p><b>Ejemplo.</b> El sodio tiene φ = ${M.NA.phi} eV. Su umbral es <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz, o λ = ${f(M.L0, 0)} nm. Luz violeta de ${M.EX2.lam} nm:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>El voltaje de frenado es ${f(M.EX2_K, 2)} V, y los electrones más rápidos salen a ${sci(M.EX2_V, 1)} m/s. La luz roja de 650 nm (1.91 eV) no libera ninguno.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax aumenta con la frecuencia, no con la intensidad",
  },
  {
    kicker: '4.3', title: "Rayos X", sub: "el efecto fotoeléctrico a la inversa",
    body: `
      <p class="lede">En un tubo de rayos X, los electrones acelerados por un voltaje <i>V</i> se estrellan contra un blanco metálico. Al frenarse, emiten rayos X, un espectro continuo llamado <i>bremsstrahlung</i>, “radiación de frenado”, con líneas definidas de los átomos del blanco encima.</p>
      <p>El espectro se corta de golpe en una longitud de onda mínima. Es donde un electrón cede toda su energía cinética <i>eV</i> a un solo fotón:</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>Ejemplo.</b> A ${M.EX3.kv} kV, λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm, o ${f(M.EX3_L * 1000, 1)} pm. Si subes el voltaje, el corte se mueve hacia longitudes de onda más cortas; las líneas del cobre (K<sub>α</sub> en ${M.CU.ka} nm) no se mueven, porque pertenecen al átomo.</p>
      <p>Las longitudes de onda de los rayos X son comparables a la separación entre átomos, así que un cristal actúa como rejilla de difracción. Los rayos que se reflejan en planos sucesivos, separados <i>d</i>, recorren una distancia extra de 2<i>d</i> sen θ, y se refuerzan cuando es un número entero de longitudes de onda: la <b>ley de Bragg</b>,</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>Los rayos K<sub>α</sub> del cobre sobre sal de roca (<i>d</i> = ${M.NACL.d} nm) se reflejan a θ = ${f(M.BRAGG, 1)}° en primer orden y ${f(M.BRAGG2, 1)}° en segundo.</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "Un corte abrupto en hc/eV",
  },
  {
    kicker: '4.4', title: "El efecto Compton", sub: "los fotones tienen cantidad de movimiento",
    body: `
      <p class="lede">En 1923, Arthur Compton dispersó rayos X en los electrones débilmente ligados del grafito y encontró que los rayos X dispersados tenían una longitud de onda mayor, en una cantidad que depende solo del ángulo. Las ondas no hacen eso. Las bolas de billar sí.</p>
      <p>Trata el rayo X como un fotón de cantidad de movimiento <i>h</i>/λ que choca con un electrón en reposo, y conserva la energía y la cantidad de movimiento relativistas (capítulo 3). El resultado:</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>Ejemplo.</b> Rayos X de molibdeno con λ = ${M.EX4.lam} pm dispersados un ángulo de ${M.EX4.th}° salen con ${f(M.EX4_L2, 1)} pm. Su energía baja de ${f(M.EX4_E, 2)} keV a ${f(M.EX4_E2, 2)} keV; el electrón retrocede con los otros ${f(M.EX4_K, 2)} keV.</p>
      <p>El corrimiento nunca pasa de 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm, por lo que es invisible para la luz: frente a una longitud de onda de 500 nm es una parte en 100,000. (La figura dibuja el cambio de longitud de onda mucho más grande que en la realidad.)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "Un fotón rebota en un electrón",
  },
  {
    kicker: '4.5', title: "Producción y aniquilación de pares", sub: "luz en materia, y de vuelta",
    body: `
      <p class="lede">Un rayo gamma con suficiente energía, al pasar cerca de un núcleo, puede desaparecer y dejar en su lugar un electrón y su antipartícula, el <b>positrón</b>. El positrón tiene la masa del electrón y la carga opuesta, así que en un campo magnético los dos se curvan en sentidos contrarios (Anderson lo descubrió así en 1932).</p>
      <p>El fotón debe aportar ambas energías en reposo, así que el umbral es</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>Ejemplo.</b> Un rayo gamma de ${f(M.EX5.E, 2)} MeV produce un par con ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV de energía cinética entre los dos.</p>
      <p>El núcleo es necesario. Un fotón tiene <i>E</i> = <i>pc</i>, pero cualquier par de partículas con masa tiene <i>E</i> &gt; <i>pc</i>: en el espacio vacío no se pueden conservar a la vez la energía y la cantidad de movimiento. El núcleo absorbe la cantidad de movimiento sobrante, y tan poca energía que se puede ignorar.</p>
      <p>También ocurre lo contrario. Un positrón lento se encuentra con un electrón y ambos desaparecen en dos rayos gamma de ${f(M.ANN_E, 0)} keV cada uno, que salen en sentidos opuestos para que la cantidad de movimiento total siga siendo cero. Los escáneres PET localizan un trazador detectando estos pares de fotones.</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "Un rayo gamma se convierte en un electrón y un positrón",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "La banda visible, de 0.38 a 0.75 μm. Una estrella cerca de 6000 K tiene su máximo dentro de ella.", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "La curva de Planck a 4000, 5000 y 6000 K. Cada una queda por encima de las más frías en todas las longitudes de onda.", facts: () => [["máximo, 4000 K", `${M.peakUm(4000).toFixed(3)} μm`], ["máximo, 6000 K", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "La ley de Planck a la temperatura actual, escalada para que el máximo de 6000 K sea 1.", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "La ley de Rayleigh–Jeans, la respuesta de la física clásica. Correcta en longitudes de onda largas, absurda en las cortas: crece sin límite.", facts: () => [["crece como", '1/λ⁴']] },
  wien: { text: "La trayectoria que traza el máximo al cambiar la temperatura: λmax T = 2.898 × 10⁻³ m·K.", facts: () => [["Sol", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "Una superficie limpia de sodio. Un electrón necesita la función trabajo para escapar.", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "Fotones de la frecuencia actual. Su energía es hf, sea cual sea la intensidad.", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "Fotoelectrones, uno por cada fotón absorbido. Los más rápidos tienen Kmax = hf − φ.", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "no se emite ninguno"]]; } },
  kline: { text: "Kmax contra frecuencia: una recta de pendiente h que cruza el cero en el umbral f₀ y se prolonga hacia atrás hasta −φ.", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "El espectro de un tubo con blanco de cobre: bremsstrahlung, más las líneas Kα y Kβ del cobre.", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "La longitud de onda más corta que puede producir el tubo: toda la energía cinética eV de un electrón en un fotón.", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "Sal de roca: iones de sodio y cloruro en planos separados 0.282 nm.", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "Dos rayos reflejados en planos vecinos. El de abajo recorre 2d sen θ más (azul), y se refuerzan cuando eso es un número entero de longitudes de onda.", facts: () => [['λ', `${M.CU.ka} nm`], ["θ, primer orden", `${f(M.BRAGG, 1)}°`], ["θ, segundo orden", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "Un fotón de rayos X incidente.", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "El fotón dispersado, con longitud de onda mayor (el cambio está dibujado mucho más grande que en la realidad).", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "El electrón, expulsado con la cantidad de movimiento y la energía que perdió el fotón.", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "El corrimiento Compton contra el ángulo: cero hacia adelante, 2.43 pm a 90°, 4.85 pm hacia atrás.", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "Un núcleo pesado. Absorbe la cantidad de movimiento que un fotón solo no puede dar a un par, y casi nada de energía.", facts: () => [] },
  gamma: { text: "Un fotón de rayos gamma, por encima del umbral de pares.", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "El electrón (azul) y el positrón (rojo), curvándose en sentidos opuestos en un campo magnético que entra en la página, y espiralando hacia adentro al perder energía.", facts: () => [["energía en reposo, cada uno", `${M.ME} MeV`], ["K compartida", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "Un positrón lento se encuentra con un electrón. Ambos desaparecen en dos fotones, en sentidos opuestos.", facts: () => [["cada fotón", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};

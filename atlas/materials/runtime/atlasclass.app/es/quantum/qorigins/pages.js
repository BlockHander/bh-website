// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "La idea cuántica", sub: "energía en paquetes, partículas como ondas",
    body: `
      <p class="lede">Dispara electrones contra dos rendijas, uno a la vez. Cada uno cae en un solo punto, como debe hacerlo una partícula. Pero después de miles, los puntos se han acumulado en franjas: el patrón de interferencia de una onda que pasó por ambas rendijas a la vez.</p>
      <p>Ninguna imagen de la vida cotidiana encaja con eso. La física clásica dividió el mundo en partículas, que tienen posiciones, y ondas, que se extienden e interfieren. Entre 1900 y 1927, una serie de experimentos mostró que la luz y la materia son ambas cosas y ninguna: viajan como ondas y se detectan como partículas.</p>
      <p>Este capítulo sigue esa serie: los paquetes de energía de Planck, los fotones de Einstein, las ondas de materia de de Broglie, las dos rendijas que nos obligan a sumar <i>amplitudes</i> en lugar de probabilidades, y el principio de incertidumbre que viene con describir una partícula mediante una onda.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Electrones, uno a la vez, forman franjas",
  },
  {
    kicker: '1.1', title: "El cuanto de Planck", sub: "el espectro del cuerpo negro y E = nhf",
    body: `
      <p class="lede">Un objeto caliente brilla con un espectro que depende solo de su temperatura. Hacia 1900, la física clásica no podía producir esa curva.</p>
      <p>Trata la radiación en una cavidad caliente como ondas estacionarias, o modos. El número de modos por unidad de longitud de onda crece como 1/λ<sup>4</sup>, y la estadística clásica da a cada modo una energía promedio <i>kT</i>. Juntos dan la <b>ley de Rayleigh–Jeans</b>, que ajusta a longitudes de onda largas y se dispara al infinito en las cortas, la “catástrofe ultravioleta” (azul en la figura).</p>
      <p>En 1900 Max Planck halló la curva que ajusta (roja) suponiendo que un modo de frecuencia <i>f</i> solo puede contener energía en paquetes enteros:</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>Al ponderar cada <i>n</i> con el factor de Boltzmann <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup>, la energía promedio del modo resulta</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p>Para <i>f</i> baja, los paquetes son pequeños junto a <i>kT</i> y ⟨<i>E</i>⟩ → <i>kT</i>, la respuesta clásica. Para <i>f</i> alta, un paquete cuesta más de lo que el calor suele poder aportar, así que el modo permanece casi vacío y la curva desciende.</p>
      <p><b>Ejemplo.</b> La superficie del Sol está a cerca de ${M.SUN.T} K. Toma el modo de ${M.SUN.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>La física clásica le daría a ese modo ${M.SUN_KT.toFixed(2)} eV, cerca de ${f(M.SUN_RATIO, 0)} veces demasiado. El pico está en λ<sub>máx</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm (ley de Wien, <i>b</i> = ${sci(M.WIEN, 3)} m·K), en medio de la banda visible.</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s es la <b>constante de Planck</b>. Desde 2019 es exacta por definición: el kilogramo se define ahora a partir de ella.</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "La curva de Planck y la clásica",
  },
  {
    kicker: '1.2', title: "Fotones", sub: "luz absorbida un cuanto a la vez",
    body: `
      <p class="lede">En 1905 Einstein fue más allá que Planck: la luz misma viene en cuantos, llamados después <b>fotones</b>, cada uno con</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>El <b>efecto fotoeléctrico</b> lo muestra. La luz libera electrones de un metal solo por encima de una frecuencia umbral, sin importar qué tan brillante sea; por encima de ella, la energía de los electrones más rápidos aumenta con la frecuencia y no con el brillo. Un fotón entrega toda su energía a un electrón, que necesita la <b>función de trabajo</b> φ para escapar:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Ejemplo.</b> Un metal con φ = ${eV(M.PE.phi)} en luz de ${M.PE.lam} nm: <i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}, así que <i>K</i><sub>máx</sub> = ${eV(M.PE_K)} y los electrones más rápidos salen a ${sci(M.PE_V)} m/s. El umbral es <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz, o λ = ${f(M.PE_LAM0, 0)} nm. Las mediciones de Millikan (1916) confirmaron que la pendiente de la recta es <i>h</i>, para todo metal.</p>
      <p>Los fotones también llevan momento. Compton (1923) dispersó rayos X con electrones y encontró que la longitud de onda dispersada era mayor en</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>que es exactamente lo que da una colisión de bolas de billar cuando el fotón lleva <i>p</i> = <i>h</i>/λ. Con θ = ${M.CO.th}° el corrimiento es de ${M.CO_SHIFT.toFixed(2)} pm: grande para un rayo X de 0.07 nm, invisible para luz de 500 nm.</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "No salen electrones por debajo del umbral",
  },
  {
    kicker: '1.3', title: "Ondas de materia", sub: "λ = h/p también para los electrones",
    body: `
      <p class="lede">En 1924 Louis de Broglie propuso lo inverso: si las ondas de luz llevan momento <i>p</i> = <i>h</i>/λ, entonces una partícula con momento <i>p</i> tiene una longitud de onda</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Un electrón acelerado desde el reposo a través de un voltaje <i>V</i> tiene <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>), así que λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm (<i>V</i> en volts).</p>
      <p>En 1927 Clinton Davisson y Lester Germer, en los Laboratorios Bell, dirigieron electrones de ${M.DG.V} eV contra un cristal de níquel y los contaron en cada ángulo. Los conteos tuvieron un máximo en ${M.DG.th}°. Las hileras superficiales de átomos de níquel están separadas ${M.DG.d} nm, y una rejilla de separación <i>d</i> envía su primer máximo donde <i>d</i> sen θ = λ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>Coinciden dentro de ${f(100 * M.DG_ERR, 1)}%. Ese mismo año G. P. Thomson hizo pasar electrones por películas metálicas delgadas y vio anillos de difracción. Davisson y Thomson compartieron el Premio Nobel de 1937.</p>
      <p>¿Por qué no lo vemos en la vida diaria? Una pelota de beisbol de ${M.BALL.m} kg a ${M.BALL.v} m/s tiene λ = ${sci(M.BALL_LAM)} m, unas 10<sup>19</sup> veces menor que un protón. Los efectos ondulatorios importan solo cuando λ es comparable con los tamaños que la rodean: para los electrones en los átomos, lo son todo.</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "Los electrones se difractan en un cristal",
  },
  {
    kicker: '1.4', title: "Dos rendijas, un electrón", sub: "se suman amplitudes y luego se eleva al cuadrado",
    body: `
      <p class="lede">Envía electrones contra dos rendijas tan lentamente que solo hay uno a la vez en el aparato. Cada uno cae en un punto. Sin embargo, los puntos forman franjas brillantes y oscuras. Claus Jönsson lo hizo primero con electrones a través de rendijas reales en 1961; en 1989 un equipo de Hitachi dirigido por Akira Tonomura registró cómo se formaban las franjas un electrón a la vez.</p>
      <p>Si cada electrón pasara por una rendija o por la otra, el patrón sería la suma de los dos patrones de una rendija, |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>, sin franjas oscuras (azul). En cambio, la mecánica cuántica da a cada trayectoria una <b>amplitud</b>, un número complejo, suma las amplitudes y solo después eleva al cuadrado:</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>El último término es la interferencia: donde las dos amplitudes llegan desfasadas, cancela a los demás y ningún electrón cae allí.</p>
      <p><b>Ejemplo.</b> Los electrones de ${M.SL.V} eV tienen λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm. Con rendijas separadas ${f(M.SL.d * 1e6, 1)} μm y una pantalla a ${f(M.SL.D, 1)} m, las franjas brillantes están espaciadas</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>Si pones un detector en las rendijas para saber por cuál pasó cada electrón, las franjas desaparecen: el patrón se vuelve |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>. Conocer la trayectoria elimina una de las amplitudes de la suma.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Las amplitudes se suman; las probabilidades no",
  },
  {
    kicker: '1.5', title: "El principio de incertidumbre", sub: "un paquete angosto necesita muchas longitudes de onda",
    body: `
      <p class="lede">Una sola onda de número de onda <i>k</i> tiene un momento exacto <i>p</i> = ħ<i>k</i> (ħ = <i>h</i>/2π) y se extiende por todo el espacio. Para formar una partícula que esté en algún lugar, suma ondas de distintos <i>k</i>: se refuerzan en una región y se cancelan en otras, y dan un <b>paquete de ondas</b>.</p>
      <p>Mientras más angosto el paquete, más amplio es el intervalo de <i>k</i> que necesita (la figura aprieta y relaja uno). Para un paquete gaussiano, las dos dispersiones (desviaciones estándar) se multiplican y dan exactamente ½: σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½. Cualquier otra forma resulta peor. Como <i>p</i> = ħ<i>k</i>, este es el <b>principio de incertidumbre</b> de Heisenberg (1927; Kennard demostró esta forma exacta el mismo año):</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>No es un límite de nuestros instrumentos. Una partícula con posición definida y momento definido no existe, igual que una onda no puede tener una sola longitud de onda y estar en un solo lugar.</p>
      <p><b>Ejemplo.</b> Un electrón confinado dentro de σ<sub><i>x</i></sub> = ${M.UN.dx} nm, aproximadamente el tamaño de un átomo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Solo el confinamiento cuesta cerca de un electronvolt de energía cinética: la escala de la química. Por eso un electrón no puede caer en el núcleo. Comprimirlo más eleva su energía cinética más rápido de lo que reduce su energía potencial.</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "Angosto en x, ancho en k",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `Un cañón de electrones: electrones acelerados a través de ${M.SL.V} V, enviados tan lentamente que solo hay uno en camino a la vez.`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "Dos rendijas. Cada una da al electrón una trayectoria hacia la pantalla, y cada trayectoria tiene su propia amplitud.", facts: () => [["espaciamiento d", `${f(M.SL.d * 1e6, 1)} μm`], ["separación entre franjas", `${M.SL_DY.toFixed(1)} μm a ${M.SL.D.toFixed(1)} m`]] },
  screen: { text: "La pantalla, de frente. Cada electrón cae en un punto; dónde cae es aleatorio, con probabilidad |ψ₁ + ψ₂|².", facts: s => [["electrones hasta ahora", `${M.dualN(s.c)}`]] },
  pattern: { text: "Rojo: |ψ₁ + ψ₂|², el patrón que forman los electrones, con franjas oscuras donde las amplitudes se cancelan. Azul: |ψ₁|² + |ψ₂|², lo que darían partículas que pasaran por una rendija o por la otra.", facts: () => [["término de interferencia", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "La banda visible, de 400 a 700 nm. Por debajo de unos 4000 K, la mayor parte de la luz de un cuerpo negro es infrarroja.", facts: () => [] },
  planck: { text: "Ley de Planck: cada modo contiene cuantos enteros hf. Los modos de alta frecuencia cuestan más de lo que el calor puede aportar, así que la curva desciende. Gris: lo mismo a 4000 K.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmáx = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "La ley de Rayleigh–Jeans: cada modo recibe kT y el número de modos crece como 1/λ⁴, así que predice potencia ilimitada a longitudes de onda cortas.", facts: () => [["promedio por modo", 'kT'], ["a 500 nm, 5800 K", `${M.SUN_RATIO.toFixed(0)} × el de Planck`]] },
  peak: { text: "El pico, en λmáx = b/T: se mueve a longitudes de onda más cortas al aumentar la temperatura.", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `Un metal limpio con función de trabajo φ = ${M.PE.phi.toFixed(2)} eV, la mínima energía que libera uno de sus electrones.`, facts: () => [["umbral f₀", `${sci(M.PE_F0)} Hz`], ["λ más larga", nm(M.PE_LAM0)]] },
  light: { text: "Luz que llega como fotones, cada uno con energía hf. Un haz más brillante trae más fotones, no fotones más grandes.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Electrones liberados uno por fotón, con hasta hf − φ de energía cinética. Por debajo del umbral, ninguno.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "ninguno liberado"]]; } },
  kgraph: { text: "K_máx contra frecuencia: una recta de pendiente h, la misma para todo metal. Cruza el eje en f₀ y, prolongada, corta el eje K en −φ.", facts: () => [["pendiente h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `Un cristal de níquel. Sus hileras superficiales de átomos, separadas ${M.DG.d} nm, actúan como una rejilla para ondas de aproximadamente esa longitud de onda.`, facts: () => [["separación de hileras d", `${M.DG.d} nm`]] },
  beam: { text: `Electrones acelerados a través de ${M.DG.V} V, que golpean el cristal de frente.`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "Cuántos electrones salen en cada ángulo (esquema; la distancia al punto de impacto es el conteo). Un máximo a 50°, donde las ondas de hileras vecinas llegan en fase.", facts: () => [["máximo en", `${M.DG.th}°`], ["d sen θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["λ de de Broglie", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "El detector, girado de un ángulo a otro para contar los electrones dispersados.", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "El paquete: la parte real de ψ (rojo) dentro de su envolvente |ψ| (gris). Es la suma de las ondas de abajo.", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "Las ondas con las que se forma el paquete, una barra por onda: su amplitud contra su número de onda k = p/ħ.", facts: s => [["centro k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "La dispersión del paquete en posición y su dispersión en número de onda. Si aprietas una, la otra se ensancha: su producto se mantiene en ½.", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};

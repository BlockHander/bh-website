// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Dispersión y efecto túnel", sub: "paquetes libres, escalones y barreras",
    body: `
      <p class="lede">Si lanzas una pelota hacia una colina demasiado alta para ella, regresa rodando, siempre. Si lanzas un electrón contra una barrera de energía demasiado alta para él, algunas veces se le encuentra del otro lado. Nada lo empujó por encima; su onda nunca se detuvo en el muro.</p>
      <p>La figura muestra esa onda: llega desde la izquierda, se refleja en su mayor parte, decae exponencialmente dentro de la barrera y sale por la derecha más pequeña pero completa. La probabilidad de atravesarla es el cociente de las amplitudes al cuadrado, el <b>coeficiente de transmisión</b> <i>T</i>.</p>
      <p>Este capítulo trata las partículas no ligadas: cómo se mueve y se ensancha un paquete, qué hace un escalón en el potencial, cómo se atraviesa una barrera por efecto túnel y dos cosas que el efecto túnel explica: el microscopio que ve átomos individuales y el decaimiento de los núcleos pesados.</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "Una onda a través de un muro",
  },
  {
    kicker: '4.1', title: "La partícula libre", sub: "paquetes, velocidad de grupo y ensanchamiento",
    body: `
      <p class="lede">Con <i>V</i> = 0 los estados estacionarios son ondas planas <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>. Ninguna es normalizable, así que ninguna es una partícula real. Una partícula es un <b>paquete</b>, una superposición sobre un intervalo de <i>k</i>:</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>El paquete completo se mueve con la <b>velocidad de grupo</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i>, la rapidez clásica. Sus crestas avanzan con la velocidad de fase ω/<i>k</i>, la mitad de esa, así que se desplazan hacia atrás dentro de él (el punto azul frente al rojo).</p>
      <p>Como cada <i>k</i> se mueve con su propia rapidez, el paquete se ensancha. Una gaussiana de ancho inicial σ se ensancha como</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>y duplica su ancho en un tiempo 2<i>m</i>σ<sup>2</sup>√3/ħ. Mientras más angosto empieza, más amplia es su dispersión de momentos y más rápido se ensancha: el principio de incertidumbre en movimiento.</p>
      <p><b>Ejemplo.</b> Un electrón localizado con σ = ${M.EL.s} nm: 2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s, una fracción de femtosegundo. Una cuenta de ${M.BALL.m * 1000} g localizada a 1 μm: ${sci(M.BALL_TSTAR)} s, unos ${sci(M.BALL_TSTAR / M.YEAR, 0)} años, por eso los objetos cotidianos se quedan quietos.</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "Un paquete se mueve y se ensancha",
  },
  {
    kicker: '4.2', title: "Un escalón de potencial", sub: "reflexión donde una pelota pasaría",
    body: `
      <p class="lede">Una partícula encuentra un escalón: <i>V</i> = 0 para <i>x</i> &lt; 0, <i>V</i> = <i>V</i><sub>0</sub> para <i>x</i> &gt; 0. Escribe el estado estacionario como una onda incidente, una reflejada y una transmitida, e iguala ψ y ψ′ en el escalón.</p>
      <p><b>Por encima del escalón</b> (<i>E</i> &gt; <i>V</i><sub>0</sub>), el número de onda baja de <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ a <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ, y parte de la onda se refleja:</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>Una partícula clásica con energía más que suficiente siempre pasaría. Con <i>E</i> = 2<i>V</i><sub>0</sub>, <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2 y <i>R</i> = ${M.STEP_R.toFixed(4)}: cerca de 3% rebota. Donde la onda reflejada se traslapa con la incidente, |ψ|<sup>2</sup> presenta ondulaciones.</p>
      <p><b>Por debajo del escalón</b> (<i>E</i> &lt; <i>V</i><sub>0</sub>), todo se refleja, <i>R</i> = 1, pero la onda aun así entra en el escalón como <i>e</i><sup>−κ<i>x</i></sup> con κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ. Para un electrón 1 eV por debajo de la cima, la profundidad de penetración es 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm. Frente al escalón, las ondas incidente y reflejada forman una onda estacionaria.</p>
      <p>Aquí <i>T</i> no es |<i>t</i>|<sup>2</sup>: es el cociente de las corrientes de probabilidad, que incluye las rapideces, así que <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>. Cuando el otro lado tiene el mismo potencial, como en una barrera, las rapideces coinciden y <i>T</i> = |<i>t</i>|<sup>2</sup>.</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "Por encima del escalón y por debajo de él",
  },
  {
    kicker: '4.3', title: "Efecto túnel", sub: "a través de una barrera demasiado alta para escalarla",
    body: `
      <p class="lede">Ahora una barrera de altura <i>V</i><sub>0</sub> y ancho <i>a</i>, con <i>E</i> &lt; <i>V</i><sub>0</sub>. Dentro de ella ψ es una mezcla de <i>e</i><sup>κ<i>x</i></sup> y <i>e</i><sup>−κ<i>x</i></sup>, y lo que llega a la pared lejana origina una onda transmitida. Igualar en ambas paredes da exactamente</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>donde la aproximación vale cuando κ<i>a</i> ≫ 1. La exponencial lo es todo: <i>T</i> disminuye en un factor <i>e</i><sup>−2</sup> cada vez que la barrera se engrosa una profundidad de penetración (la curva debajo de la figura).</p>
      <p><b>Ejemplo.</b> Un electrón con ${M.EB.E} eV encuentra una barrera de ${M.EB.V0} eV: κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>.</p>
      <table class="data">
        <tr><th>ancho</th><th><i>T</i> exacta</th><th>aproximación</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>Al duplicar el ancho, <i>T</i> se reduce por un factor de cerca de ${f(M.EB_T05 / M.EB_T10, 0)}. Un protón en el mismo lugar tiene un κ mayor por √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43, y <i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup> para 0.5 nm: el efecto túnel es cosa de partículas ligeras y barreras delgadas.</p>
      <p>La energía se conserva en todo momento: la onda transmitida tiene la misma energía que la incidente, solo que llega menos de ella. El efecto túnel es simplemente lo que hacen las ondas ante una barrera.</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "Barrera más gruesa, exponencialmente menos transmisión",
  },
  {
    kicker: '4.4', title: "El microscopio de efecto túnel", sub: "ver átomos con una corriente de tunelamiento",
    body: `
      <p class="lede">En 1981, Gerd Binnig y Heinrich Rohrer, en IBM en Zúrich, sostuvieron una punta metálica afilada a unas décimas de nanómetro sobre una superficie conductora y aplicaron un voltaje pequeño. Los electrones cruzan por efecto túnel el vacío entre ambas, una barrera de aproximadamente una función de trabajo de altura, y la corriente varía como <i>e</i><sup>−2κ<i>d</i></sup> con la separación <i>d</i>.</p>
      <p>Con una función de trabajo de φ ≈ ${M.STM.phi} eV, κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>, así que</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>Si acercas la punta 0.1 nm, cerca de un tercio del ancho de un átomo, la corriente aumenta casi nueve veces. Esa sensibilidad es todo el truco. Un lazo de retroalimentación sube y baja la punta para mantener constante la corriente mientras barre, y la altura de la punta, registrada línea por línea, es un mapa de la superficie átomo por átomo (la traza roja).</p>
      <p>Como casi toda la corriente pasa por el único átomo del extremo de la punta, la resolución es mucho más fina que la punta misma. Binnig y Rohrer compartieron por ello el Premio Nobel de Física de 1986. La punta también puede mover átomos individuales: en 1989 un equipo de IBM escribió “IBM” con 35 átomos de xenón.</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "Una punta que siente átomos",
  },
  {
    kicker: '4.5', title: "Desintegración alfa", sub: "La explicación de Gamow",
    body: `
      <p class="lede">Una partícula alfa (dos protones y dos neutrones) dentro de un núcleo pesado es retenida por la fuerza fuerte, un pozo de unos pocos femtómetros de ancho. Afuera, el núcleo restante la repele con la fuerza de Coulomb, lo que forma una barrera muchos MeV más alta que la energía de la alfa.</p>
      <p>Clásicamente, la alfa nunca podría salir. En 1928 George Gamow, y de forma independiente Ronald Gurney y Edward Condon, la trataron como una onda que rebota dentro del núcleo, con una probabilidad minúscula de escapar por efecto túnel en cada rebote. La probabilidad es <i>e</i><sup>−2γ</sup> con γ = ∫κ <i>dr</i> a lo largo de la barrera, y κ depende de qué tan por debajo de la cima de la barrera esté la energía.</p>
      <p>Un cambio pequeño en la energía cambia el grosor de la barrera, y la exponencial lo convierte en un cambio enorme en el tiempo de vida:</p>
      <table class="data">
        <tr><th>núcleo</th><th>energía de la alfa</th><th>vida media</th></tr>
        <tr><td>polonio-212</td><td>${M.PO.E} MeV</td><td>cerca de ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>uranio-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} años</td></tr>
      </table>
      <p>Con el doble de energía, la vida media es unas ${sci(M.ALPHA_RATIO, 0)} veces más corta. La regla de Geiger–Nuttall, hallada a partir de datos en 1911 (el logaritmo de la vida media cae bruscamente al aumentar la energía alfa), esperó 17 años por esta explicación.</p>
      <p>El mismo efecto túnel, al revés, es la manera en que brilla el Sol: los protones en su núcleo no tienen la energía para vencer la barrera de Coulomb entre ellos, y se fusionan solo atravesándola por efecto túnel.</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "Una alfa se filtra a través de la barrera de Coulomb",
  },
];

export const PLATES = {
  dens: { text: "La densidad de probabilidad de un paquete libre: viaja a la rapidez clásica y se ensancha conforme avanza.", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "La parte real de ψ: las crestas dentro del paquete. Son más cortas al frente, donde se han reunido las componentes más rápidas.", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "Rojo: el centro del paquete, que se mueve a la velocidad de grupo ħk/m. Azul: una cresta, que se mueve a la velocidad de fase ħk/2m, así que retrocede a través del paquete.", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "El ancho del paquete, que crece como σ√(1 + (ħt/2mσ²)²).", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["σ en t = 0", `${M.FREE.s}`]] },
  above: { text: "Una onda con una energía del doble de la altura del escalón. La mayor parte sigue adelante, más lentamente (longitud de onda más larga); cerca de 3% se refleja, y el traslape hace que |ψ|² ondule.", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "Una onda con una energía de la mitad de la altura del escalón. Toda se refleja y forma una onda estacionaria, pero ψ penetra en el escalón como una cola que decae.", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "Una barrera rectangular del doble de altura que la energía de la partícula, con su ancho variando.", facts: s => [["ancho a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "El estado de dispersión estacionario, con su parte real girando en el tiempo: incidente más reflejada a la izquierda, una mezcla que decae dentro y una onda transmitida más pequeña a la derecha.", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²: ondulada a la izquierda donde interfieren las ondas incidente y reflejada, decreciente a través de la barrera, plana a la derecha donde solo viaja una onda.", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "La transmisión exacta contra el ancho de la barrera, para E = V₀/2. Cada unidad de ancho añadida la reduce en un factor de cerca de e^(−2κ).", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "Una superficie conductora: una hilera de átomos, cada uno una protuberancia en la densidad de los electrones.", facts: () => [["función de trabajo", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "Una punta metálica afilada, que termina en un solo átomo, sostenida a unas décimas de nanómetro sobre la superficie.", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "Electrones que cruzan por efecto túnel el vacío entre punta y superficie. La corriente disminuye como e^(−2κd): casi nueve veces por cada 0.1 nm.", facts: () => [["por cada 0.1 nm", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "La altura de la punta mientras la retroalimentación mantiene constante la corriente: un perfil de los átomos.", facts: s => [["punta en", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "La energía potencial de la alfa: un pozo profundo dentro del núcleo (la fuerza fuerte) y, afuera, una barrera de Coulomb que cae como 1/r.", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "La energía de la alfa: por debajo de la cima de la barrera, así que clásicamente está atrapada.", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "La onda de la alfa, dibujada de forma esquemática: oscila dentro, decae a través de la barrera y sale como una onda saliente pequeña.", facts: () => [["escape por rebote", "e^(−2∫κ dr)"]] },
};

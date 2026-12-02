// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const us = x => (x * 1e6).toFixed(2);
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Espacio-tiempo", sub: "eventos, líneas de universo y la transformación de Lorentz",
    body: `
      <p class="lede">Todo suceso tiene un lugar y un momento: un <b>evento</b>. En el capítulo 1 vimos que los observadores en movimiento relativo discrepan en ambos. Este capítulo encuentra la regla exacta que lleva las coordenadas de un observador a las de otro, y lo único en lo que todos coinciden.</p>
      <p>La figura es un <b>diagrama de espacio-tiempo</b>: la posición <i>x</i> a lo ancho, el tiempo hacia arriba, medido como <i>ct</i> para que ambos estén en kilómetros y la luz corra a 45°. El punto rojo es un evento. Al acelerar un segundo sistema hasta ${M.EV.beta}<i>c</i>, sus ejes (azul) se inclinan hacia la línea de luz como unas tijeras que se cierran, y el evento recibe nuevas coordenadas en él.</p>
      <p>De esta sola imagen salen la transformación de Lorentz, el intervalo invariante, la forma en que las velocidades se suman sin pasar nunca de <i>c</i>, el efecto Doppler de la luz y la resolución de la paradoja de los gemelos.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Un evento en dos sistemas de referencia",
  },
  {
    kicker: '2.1', title: "La transformación de Lorentz", sub: "de las coordenadas de un sistema a las de otro",
    body: `
      <p class="lede">El sistema S′ se mueve con velocidad <i>v</i> a lo largo del eje <i>x</i> del sistema S, y sus orígenes coinciden en <i>t</i> = <i>t</i>′ = 0. Un evento en (<i>x</i>, <i>t</i>) en S está en</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>y <i>y</i>′ = <i>y</i>, <i>z</i>′ = <i>z</i>. Para regresar, intercambia los apóstrofos y cambia el signo de <i>v</i>. A bajas rapideces γ ≈ 1 y <i>vx</i>/<i>c</i><sup>2</sup> es diminuto, y quedan las ecuaciones de Galileo, <i>x</i>′ = <i>x</i> − <i>vt</i>, <i>t</i>′ = <i>t</i>.</p>
      <p>La dilatación del tiempo, la contracción de la longitud y la relatividad de la simultaneidad salen de estas dos líneas. El término <i>vx</i>/<i>c</i><sup>2</sup> es la simultaneidad: eventos con el mismo <i>t</i> pero distinto <i>x</i> reciben distinto <i>t</i>′.</p>
      <p><b>Ejemplo.</b> En S ocurre un evento en <i>x</i> = ${M.EV.x} m, <i>t</i> = ${f(M.EV.t * 1e6, 2)} μs. S′ se mueve a ${M.EV.beta}<i>c</i>, así que γ = ${f(M.EV_G, 2)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>En la figura, las coordenadas del evento en S se leen paralelas a la cuadrícula (gris); sus coordenadas en S′, paralelas a los ejes inclinados (azul).</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "Las coordenadas del evento en S y en S′",
  },
  {
    kicker: '2.2', title: "Diagramas de espacio-tiempo", sub: "líneas de universo, líneas de luz y ejes inclinados",
    body: `
      <p class="lede">En un diagrama de espacio-tiempo, un cuerpo traza una <b>línea de universo</b>. Un cuerpo en reposo es una línea vertical; uno que se mueve con rapidez constante, una recta inclinada respecto a la vertical; la luz, una recta a 45°. Como nada se mueve más rápido que la luz, toda línea de universo es más empinada que 45°.</p>
      <p>El eje del tiempo del sistema en movimiento (<i>ct</i>′, donde <i>x</i>′ = 0) es la línea de universo de su origen: la recta <i>x</i> = <i>vt</i>, inclinada respecto a la vertical por un ángulo cuya tangente es β = <i>v</i>/<i>c</i>. Su eje espacial (<i>x</i>′, donde <i>t</i>′ = 0) es la recta <i>ct</i> = β<i>x</i>, inclinada respecto a la horizontal por el mismo ángulo. Ambos se cierran hacia la línea de luz, que se mantiene a 45° en todo sistema: el segundo postulado, dibujado.</p>
      <p>Las rectas paralelas al eje <i>x</i>′ son las líneas de “ahora” de S′. No son horizontales, lo cual es la relatividad de la simultaneidad en una imagen: los eventos sobre una misma línea horizontal (simultáneos en S) quedan en distintas líneas de “ahora” en S′.</p>
      <p>Las unidades de los ejes con apóstrofo están estiradas: las cuentas marcan <i>ct</i>′ y <i>x</i>′ de 0.5 y 1 km, en (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km, y así sucesivamente. Las longitudes en la página no se pueden comparar directamente entre los dos sistemas, solo los eventos.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Los ejes del sistema en movimiento se cierran hacia la línea de luz",
  },
  {
    kicker: '2.3', title: "El intervalo del espacio-tiempo", sub: "la única separación en la que todos los sistemas coinciden",
    body: `
      <p class="lede">Los observadores discrepan sobre Δ<i>x</i> y Δ<i>t</i> entre dos eventos, pero todos coinciden en el <b>intervalo de espacio-tiempo</b>:</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(sumando −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup> en tres dimensiones). Si sustituyes la transformación de Lorentz, sale sin cambio.</p>
      <p><b>Ejemplo.</b> Para el origen y el evento de la sección 2.1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>El intervalo clasifica los pares de eventos en tres tipos:</p>
      <ul>
        <li><b>Temporal</b> (<i>s</i><sup>2</sup> &gt; 0): un evento está dentro del cono de luz del otro. Un cuerpo puede estar en ambos, así que todos los sistemas coinciden en su orden, y un reloj que viaje entre ellos marca el tiempo propio <i>s</i>/<i>c</i>: aquí ${us(M.TAU_EV)} μs, en el sistema que se mueve a ${(M.REST_B).toFixed(3)}<i>c</i>, donde ocurren en un mismo lugar.</li>
        <li><b>Luminoso</b> (<i>s</i><sup>2</sup> = 0): solo la luz puede unirlos.</li>
        <li><b>Espacial</b> (<i>s</i><sup>2</sup> &lt; 0): demasiado lejos para cualquier señal. Los eventos separados ${M.SP.x} m y ${f(M.SP.t * 1e6, 2)} μs son de tipo espacial, pues la luz recorre solo ${(M.C * M.SP.t).toFixed(0)} m en ese tiempo. Distintos sistemas pueden verlos en cualquier orden, así que ninguno puede causar al otro.</li>
      </ul>
      <p>En la figura, cuando la rapidez del sistema barre de ${f(M.INT.lo)}<i>c</i> a ${M.INT.hi}<i>c</i>, el evento se desliza por su hipérbola (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup>, sin salirse nunca de ella.</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "Todo sistema pone el evento en la misma hipérbola",
  },
  {
    kicker: '2.4', title: "Suma de velocidades", sub: "nada pasa de la rapidez de la luz",
    body: `
      <p class="lede">Un cohete se mueve a <i>v</i> respecto al suelo y dispara una sonda hacia adelante a <i>u</i>′ respecto al cohete. Galileo sumaría: <i>u</i> = <i>u</i>′ + <i>v</i>. La transformación de Lorentz da en cambio</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>Ejemplo.</b> <i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>y no 1.2<i>c</i>. Incluso con ${M.EX4.u}<i>c</i> más ${M.EX4.v}<i>c</i> la suma es ${M.EX4_U.toFixed(4)}<i>c</i>. Si la sonda es un pulso de luz, <i>u</i>′ = <i>c</i>, y</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>para cualquier <i>v</i>: otra vez el segundo postulado. A rapideces cotidianas el denominador es tan cercano a 1 que la suma de Galileo es correcta con muchos decimales.</p>
      <p>En la figura, la sonda (roja) sale del cohete a ${M.ADD_U.toFixed(3)}<i>c</i> respecto al suelo, un poco por detrás de un pulso de luz disparado junto con ella. Una sonda a 1.2<i>c</i>, la de Galileo (gris), superaría a la luz. La gráfica muestra la suma para toda <i>u</i>′: se dobla y nunca cruza <i>c</i>.</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c más 0.6c es 0.882c",
  },
  {
    kicker: '2.5', title: "El efecto Doppler relativista", sub: "la luz de una fuente en movimiento cambia de frecuencia",
    body: `
      <p class="lede">Una fuente se mueve hacia un observador con rapidez <i>v</i>, emitiendo luz de frecuencia <i>f</i><sub>s</sub> en su propio sistema. Se combinan dos efectos: cada cresta se emite más cerca del observador que la anterior, lo que aprieta las crestas, y el reloj de la fuente anda lento por γ. Juntos:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>Para una fuente que se aleja, cambia el signo de β. A diferencia del sonido, el resultado depende solo de la velocidad relativa: no hay un medio en el cual estar en reposo.</p>
      <p>En la figura, la fuente se mueve a ${M.DOP.beta}<i>c</i>. Por delante, la frecuencia se multiplica por √(1.5/0.5) = ${M.DOP_UP.toFixed(2)} (un <b>corrimiento al azul</b>); por detrás, por ${M.DOP_DN.toFixed(3)} (un <b>corrimiento al rojo</b>).</p>
      <p><b>Ejemplo.</b> La línea roja del hidrógeno está en ${M.HA.lam} nm. Una galaxia que se aleja a ${M.HA.beta.toFixed(3)}<i>c</i> la muestra en</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(la longitud de onda va como 1/<i>f</i>, así que el factor se invierte). A bajas rapideces el corrimiento es cercano a β: λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm. Los corrimientos al rojo medidos en galaxias son la manera en que se descubrió la expansión del universo.</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "Las crestas se aprietan por delante de una fuente en movimiento",
  },
  {
    kicker: '2.6', title: "La paradoja de los gemelos", sub: "la viajera regresa más joven",
    body: `
      <p class="lede">Una gemela se queda en la Tierra. La otra vuela a una estrella a ${M.TW.d} años luz de distancia, a ${M.TW.beta}<i>c</i> (γ = ${f(M.TW_G, 3)}), y regresa directo.</p>
      <p>Según los relojes de la Tierra, el viaje dura 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} años. El reloj de la viajera anda lento por γ, así que ella envejece ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} años. En su sistema, la distancia se contrae a ${f(M.TW_LC)} años luz en cada sentido, que a ${M.TW.beta}<i>c</i> toma ${f(M.TW_TRIP / 2)} años: la misma respuesta.</p>
      <p>La paradoja: durante el vuelo, cada gemela ve que el reloj de la otra anda lento. ¿Por qué la situación no es simétrica? Porque la viajera da la vuelta. La gemela de la Tierra permanece en un solo sistema inercial; la viajera usa dos y cambia entre ellos. El diagrama muestra el efecto. Sus líneas de “ahora” en la ida cortan la línea de universo de la Tierra en ${f(M.TW_OUT)} años al dar la vuelta; en el regreso, en ${f(M.TW_IN)} años. Los ${f(M.TW_IN - M.TW_OUT)} años que hay entre ellos son los años de la Tierra que ella se salta al cambiar de sistema.</p>
      <p>En un diagrama de espacio-tiempo, el tiempo propio a lo largo de una línea de universo es máximo para la recta: el movimiento sin aceleración entre dos eventos maximiza el envejecimiento. Los relojes llevados alrededor del mundo en aviones comerciales (Hafele y Keating, 1971) y los relojes de los satélites GPS confirman el efecto.</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "Diez años para una gemela, seis para la otra",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "Líneas de universo de la luz: x = ±ct. Están a 45° en el diagrama de todo sistema, porque la rapidez de la luz es la misma en todos.", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "Los ejes del sistema S′, que se mueve a βc. Su eje del tiempo es la línea de universo de su origen; su eje espacial, su línea de “ahora” en t′ = 0. Ambos se inclinan hacia la línea de luz en un ángulo cuya tangente es β.", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "Un evento, con sus coordenadas en cada sistema.", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["x, t en S", `${M.EV.x} m, ${us(M.EV.t)} μs`], ["β de S′", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "El cono de luz del evento origen. Los eventos dentro de él (tinte rojo) pueden alcanzarse desde el origen con algo más lento que la luz; fuera, con nada.", facts: () => [] },
  hyper: { text: "Todos los puntos con (ct)² − x² igual a la s² de este evento. En cualquier sistema que se use, las coordenadas del evento quedan sobre ella.", facts: () => [['s', `${M.S.toFixed(0)} m`], ["tiempo propio s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "El evento graficado con sus coordenadas en un sistema que se mueve a β. Su x y su ct cambian con el sistema; su intervalo respecto al origen no.", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "Un evento fuera del cono de luz del origen: Δx mayor que cΔt. Los sistemas discrepan sobre el orden de tales eventos, así que ninguno puede causar al otro.", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km² (negativo)`]] },
  rocket: { text: "Un cohete que se mueve a 0.6c respecto al suelo.", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "La sonda disparada hacia adelante a 0.6c respecto al cohete. Respecto al suelo se mueve a (0.6 + 0.6)/(1 + 0.36) de c.", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "Dónde estaría la sonda si las rapideces simplemente se sumaran: 1.2c, por delante de la luz. Nada hace esto.", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "Un pulso de luz disparado hacia adelante desde el cohete. Se mueve a c respecto al cohete y respecto al suelo.", facts: () => [['u', 'c']] },
  addcurve: { text: "La rapidez respecto al suelo u para cada rapidez de lanzamiento u′ desde un cohete a 0.6c: la suma relativista (tinta) se dobla hasta tocar c en u′ = c; la recta de Galileo (gris) la pasa.", facts: () => [["en u′ = 0.6c", `${M.ADD_U.toFixed(3)}c`], ["en u′ = c", 'c']] },
  source: { text: "Una fuente de luz que se mueve a 0.5c, emitiendo crestas a intervalos iguales de su propio tiempo (dilatado).", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "Cada cresta se expande a c desde donde estaba la fuente cuando la emitió. Por delante se amontonan; por detrás se separan.", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "Un observador por delante ve una frecuencia mayor (corrimiento al azul), uno por detrás ve una frecuencia menor (corrimiento al rojo).", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "La gemela en la Tierra: un solo sistema inercial todo el tiempo, una línea de universo recta. Cada cuenta gris es un año en su reloj.", facts: s => [["Años de la Tierra", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `La gemela viajera: ida a ${M.TW.beta}c, vuelta, regreso a ${M.TW.beta}c. Cada cuenta azul es un año en su reloj, separadas γ = ${M.TW_G.toFixed(3)} años de la Tierra.`, facts: s => [["sus años", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "Las líneas de simultaneidad de la viajera, justo antes y justo después de dar la vuelta. Cambiar de sistema las hace girar, saltándose los años de la Tierra que hay entre ellas.", facts: () => [["“ahora” de ida en la Tierra", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};

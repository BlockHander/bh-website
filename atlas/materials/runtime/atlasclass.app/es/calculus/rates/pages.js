// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Derivadas en contexto", sub: "razones de cambio con significado",
    body: `
      <p class="lede">Una derivada es una razón de cambio: qué tan rápido cambia una cantidad cuando cambia otra. En una situación real tiene unidades y signo, y responde preguntas.</p>
      <p>Al cono entra agua a un ritmo constante de ${f(M.CONE.q, 1)} m³ por minuto, y aun así el nivel sube cada vez más despacio. A una profundidad de ${M.CONE.at} m sube ${f(M.CONE_DH, 3)} m por minuto; la derivada dice exactamente qué tan rápido, y por qué se frena.</p>
      <p>Este capítulo interpreta las derivadas como la velocidad de una partícula en movimiento y como razones de enfriamiento, crecimiento y llenado. Relaciona razones que cambian juntas (<b>razones relacionadas</b>), usa la recta tangente para estimar valores (<b>linealización</b>) y usa derivadas para hallar límites de las formas 0/0 y ∞/∞ (<b>regla de L’Hôpital</b>).</p>`,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "Llenado de un tanque cónico",
  },
  {
    kicker: '4.1', title: "La derivada en contexto", sub: "unidades y signo",
    body: `
      <p class="lede">Si <i>y</i> = <i>f</i>(<i>x</i>), entonces <i>f</i> ′(<i>x</i>) es la razón de cambio de <i>y</i> con respecto a <i>x</i>. Sus unidades son unidades de <i>y</i> por unidad de <i>x</i>; su signo indica si <i>y</i> sube o baja.</p>
      <p>Un café servido a ${M.COFFEE.T0} °C se enfría en un cuarto a ${M.COFFEE.room} °C: ${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)}, con <i>t</i> en minutos. La pendiente de la recta tangente roja es</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>Significado:</b> en <i>t</i> = ${T10} minutos, la temperatura del café está <i>disminuyendo</i> a ${f(-M.DT_AT)} °C por minuto. Una respuesta completa nombra la cantidad, el instante, la dirección y las unidades.</p>
      <p>No dice que el café perdió ${f(-M.DT_AT)} °C en los primeros ${T10} minutos: esa razón promedio es (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/min. Y como ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)}, el enfriamiento mismo se está frenando.</p>`,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "Una taza de café que se enfría",
  },
  {
    kicker: '4.2', title: "Posición, velocidad, aceleración", sub: "movimiento en línea recta",
    body: `
      <p class="lede">Para una partícula que se mueve sobre una recta con posición <i>x</i>(<i>t</i>), la velocidad es <i>v</i> = <i>x</i>′ y la aceleración es <i>a</i> = <i>v</i>′ = <i>x</i>″.</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>por lo que <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3) y <i>a</i> = 6<i>t</i> − 12. La partícula está <b>en reposo</b> cuando <i>v</i> = 0: en <i>t</i> = 1 y <i>t</i> = 3. <b>Cambia de dirección</b> solo donde <i>v</i> cambia de signo, lo cual ocurre en ambos. Se mueve a la derecha (<i>v</i> &gt; 0) en 0 &lt; <i>t</i> &lt; 1 y <i>t</i> &gt; 3, y a la izquierda en 1 &lt; <i>t</i> &lt; 3. La estela junto a la recta muestra cada tramo en su propio carril.</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>De 0 a 4 s su desplazamiento es ${f(M.px(4), 0)} m, pero recorre ${f(M.pdist(4), 0)} m: va, regresa y vuelve a ir.</p>`,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "Una partícula y sus gráficas",
  },
  {
    kicker: '4.3', title: "Acelerando o frenando", sub: "compara los signos de v y a",
    body: `
      <p class="lede">La rapidez es |<i>v</i>|. Una partícula <b>acelera</b> cuando <i>v</i> y <i>a</i> tienen el mismo signo, y <b>frena</b> cuando sus signos son opuestos.</p>
      <p>Una aceleración negativa por sí sola no significa que frene: en 1 &lt; <i>t</i> &lt; 2 ambas son negativas, así que la partícula se mueve a la izquierda cada vez más rápido. Las bandas sombreadas marcan dónde acelera.</p>
      <table class="data">
        <tr><th>intervalo</th><th><i>v</i></th><th><i>a</i></th><th>rapidez</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>frena</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>acelera</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>frena</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>acelera</td></tr>
      </table>
      <p>En <i>t</i> = 2, <i>a</i> = 0 y la rapidez hacia la izquierda alcanza su máximo de ${f(-M.pv(2), 0)} m/s. En una gráfica de velocidad la regla se ve de un vistazo: la partícula acelera siempre que la gráfica se aleja del eje <i>t</i>.</p>`,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "Signos iguales u opuestos",
  },
  {
    kicker: '4.4', title: "Razones de cambio en otros contextos", sub: "respecto a cualquier variable",
    body: `
      <p class="lede">Una razón de cambio no tiene que ser respecto al tiempo. La derivada de cualquier cantidad con respecto a otra tiene las unidades de la primera por unidad de la segunda.</p>
      <p>El volumen de un globo depende de su radio: ${tex.inline(String.raw`V = \tfrac43\pi r^3`)}, en cm³ con <i>r</i> en cm.</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>Significado:</b> cuando el radio es ${M.BAL.at} cm, el volumen aumenta aproximadamente ${f(M.DV_AT, 1)} cm³ por centímetro de radio.</p>
      <p>4π<i>r</i>² es el área superficial del globo, y la capa roja muestra por qué: una capa delgada de grosor Δ<i>r</i> contiene aproximadamente (área)·Δ<i>r</i>. Para Δ<i>r</i> = ${M.BAL.dr} eso son ${f(M.bdvol(3) * M.BAL.dr)} cm³; la ganancia real es ${f(M.SHELL)} cm³.</p>
      <p>En economía se lee igual: si <i>C</i>(<i>x</i>) es el costo en dólares de fabricar <i>x</i> artículos, <i>C</i>′(<i>x</i>) en dólares por artículo es aproximadamente el costo de uno más.</p>`,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "El volumen y el radio de un globo",
  },
  {
    kicker: '4.5', title: "Razones de cambio a partir de una tabla", sub: "estimar una derivada a partir de datos",
    body: `      <p class="lede">Cuando una cantidad se conoce solo en unos pocos instantes, estima su derivada con un cociente de diferencias sobre el intervalo más cercano que contenga el punto.</p>
      <table class="data">
        <tr><th><i>t</i> (horas)</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>) (galones)</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p>Para estimar <i>W</i> ′(${TAB.at}), usa <i>t</i> = 5 y <i>t</i> = 9, que lo encierran:</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>es decir, ${f(M.TAB_EST)} gal/h.</p>
      <p><b>Significado:</b> en <i>t</i> = ${TAB.at} horas la cantidad de agua aumenta a unos ${f(M.TAB_EST)} galones por hora. La pendiente de la secante es la tasa <b>promedio</b> en [5, 9], nuestra mejor aproximación de la tasa instantánea.</p>
      <p>En las 12 horas, la tasa promedio es (248 − 120)/12 = ${f(M.TAB_AVG)} gal/h. Las pendientes disminuyen intervalo por intervalo (20, 15, 7.75, 4), así que el tanque se llena cada vez más despacio.</p>`,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "Secantes a través de los datos",
  },
  {
    kicker: '4.6', title: "Razones relacionadas", sub: "cantidades que cambian juntas",
    body: `      <p class="lede">Cuando dos cantidades están ligadas por una ecuación y ambas cambian con el tiempo, derivar la ecuación respecto a <i>t</i> relaciona sus razones de cambio.</p>
      <p>Una piedra cae en un estanque y el radio de la onda crece a ${M.POND.drdt} m/s. El área interior es <i>A</i> = π<i>r</i>². Tanto <i>A</i> como <i>r</i> son funciones de <i>t</i>, así que la regla de la cadena da</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p>Cuando <i>r</i> = ${M.POND.at} m, ${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}.</p>
      <p>El radio crece de forma constante, pero el área crece cada vez más rápido: en cada instante gana una franja tan larga como la circunferencia, 2π<i>r</i> (el anillo rojo oscuro).</p>
      <p>Sustituye <i>r</i> = ${M.POND.at} solo <b>después</b> de derivar. Si lo haces antes, <i>A</i> = 16π es una constante, cuya derivada es 0.</p>`,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "Una onda que se expande",
  },
  {
    kicker: '4.7', title: "La escalera que se desliza", sub: "resolver un problema de razones relacionadas",
    body: `      <p class="lede">El método: haz un dibujo, nombra las cantidades que cambian, escribe la ecuación que las relaciona, deriva respecto a <i>t</i> y solo entonces sustituye los valores del instante.</p>
      <p>Una escalera de ${M.LAD.L} m está apoyada en una pared. Su base se jala hacia afuera a ${M.LAD.dxdt} m/s. ¿Qué tan rápido resbala hacia abajo la parte superior cuando la base está a ${M.LAD.at} m de la pared?</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>por lo que d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>). Con <i>x</i> = ${M.LAD.at}, <i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>La parte superior resbala hacia abajo a ${f(-M.LAD_DY, 1)} m/s; el signo menos indica “hacia abajo”. La base se mueve de forma constante, pero la parte superior acelera al caer, porque <i>x</i>/<i>y</i> crece: con <i>x</i> = ${M.LAD.x1} ya es de ${f(-M.ladDY(M.LAD.x1))} m/s.</p>`,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "Una escalera que se desliza por una pared",
  },
  {
    kicker: '4.8', title: "El cono que se llena", sub: "eliminar la variable extra",
    body: `      <p class="lede">Cuando la ecuación tiene una variable de más, busca otra relación (a menudo triángulos semejantes) y úsala para eliminar la variable cuya razón de cambio no conoces.</p>
      <p>Un cono invertido de ${M.CONE.R} m de radio y ${M.CONE.H} m de profundidad se llena a ${M.CONE.q} m³/min. ¿Qué tan rápido sube el nivel cuando el agua tiene ${M.CONE.at} m de profundidad?</p>
      <p>El agua también forma un cono: ${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}. Por triángulos semejantes <i>r</i>/<i>h</i> = 2/4, así que <i>r</i> = <i>h</i>/2 y</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p>Con <i>h</i> = ${M.CONE.at}: ${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)}, por lo que</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4 es el área de la superficie del agua, π<i>r</i>². El mismo flujo de entrada se reparte sobre una superficie cada vez más ancha, así que el nivel sube cada vez más despacio.</p>`,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "Un cono invertido que se llena",
  },
  {
    kicker: '4.9', title: "La sombra que se alarga", sub: "otra vez triángulos semejantes",
    body: `      <p class="lede">La luz viaja en línea recta, así que una lámpara, una persona y la punta de su sombra forman triángulos semejantes.</p>
      <p>Una persona de ${M.SHA.tall} m camina alejándose de un poste de alumbrado de ${M.SHA.lamp} m a ${M.SHA.v} m/s. Sea <i>x</i> su distancia al poste y <i>s</i> la longitud de su sombra. El triángulo grande (lámpara) y el pequeño (persona) comparten el ángulo en la punta:</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>por lo que 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>, 4.2<i>s</i> = 1.8<i>x</i> y <i>s</i> = (3/7)<i>x</i>. Deriva:</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>La sombra se alarga a ${f(M.SHA_DS, 3)} m/s, esté donde esté la persona: la razón de cambio no depende de <i>x</i>. La punta se mueve a ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s, más rápido que quien camina. Lee la pregunta con cuidado: “la longitud de la sombra” y “la punta de la sombra” son razones de cambio distintas.</p>`,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "Alejándose de una lámpara",
  },
  {
    kicker: '4.10', title: "Linealidad local", sub: "la recta tangente como estimación",
    body: `      <p class="lede">Acércate lo suficiente a una función derivable y su gráfica se ve recta: es casi su propia recta tangente.</p>
      <p>Así, cerca de <i>x</i> = <i>a</i>, la recta tangente, o <b>linealización</b>, aproxima la función:</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p>Para ${tex.inline(String.raw`f(x) = \sqrt{x}`)} en <i>a</i> = 4: <i>f</i>(4) = 2 y ${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)}, así que <i>f</i> ′(4) = 1/4 y</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>El valor real es ${f(M.LIN_TRUE, 5)}: hay una diferencia de ${f(M.LIN_EST - M.LIN_TRUE, 5)}. La figura amplía cien veces la ventana alrededor de (4, 2); la curva se endereza sobre la recta roja. Lejos de <i>a</i> la estimación empeora, así que usa un punto conocido cercano al que quieres.</p>`,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "Acercamiento a √x",
  },
  {
    kicker: '4.11', title: "¿Por encima o por debajo?", sub: "la concavidad decide",
    body: `      <p class="lede">Que una estimación con la recta tangente sea mayor o menor que el valor real depende de qué lado de la curva queda la recta tangente, y eso es la concavidad.</p>
      <p>Si <i>f</i> ″ &lt; 0 cerca de <i>a</i> (cóncava hacia abajo), la curva se dobla por debajo de su tangente: <i>L</i>(<i>x</i>) es una <b>sobrestimación</b>. Si <i>f</i> ″ &gt; 0 (cóncava hacia arriba), se dobla por encima: una <b>subestimación</b>.</p>
      <p>Para √<i>x</i>, ${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)}, así que ${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)} es una sobrestimación (la brecha roja).</p>
      <p>Para e<sup><i>x</i></sup> en 0 la recta tangente es <i>L</i>(<i>x</i>) = 1 + <i>x</i>, y ${tex.inline(String.raw`(e^x)'' = e^x > 0`)}, por lo que</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>es una subestimación: el valor real es ${f(M.EX_TRUE, 4)} (la brecha azul). En el examen AP, justifica con el signo de <i>f</i> ″ en el intervalo entre <i>a</i> y <i>x</i>.</p>`,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "Tangente por encima, tangente por debajo",
  },
  {
    kicker: '4.12', title: "Regla de L’Hôpital", sub: "la forma 0/0",
    body: `      <p class="lede">Si <i>f</i>(<i>x</i>) y <i>g</i>(<i>x</i>) tienden ambas a 0 (o ambas a ±∞) cuando <i>x</i> → <i>a</i>, entonces el límite de <i>f</i>/<i>g</i> es igual al límite de <i>f</i> ′/<i>g</i> ′, si este existe.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p>En <i>x</i> = 1, ln <i>x</i>/(<i>x</i>² − 1) es 0/0. Deriva el numerador y el denominador <b>por separado</b> (esto no es la regla del cociente):</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>Por qué funciona: cerca de <i>a</i> ambas funciones son casi sus rectas tangentes, <i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>) y <i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>), y el factor (<i>x</i> − <i>a</i>) se cancela. En la figura ambas alturas se reducen a 0 mientras su razón se estabiliza en la razón de las pendientes, 1 a 2.</p>
      <p>Revisa primero la forma: si no es 0/0 ni ∞/∞, la regla no se aplica.</p>`,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "Dos funciones que se anulan juntas",
  },
  {
    kicker: '4.13', title: "L’Hôpital en el infinito", sub: "la forma ∞/∞, usada dos veces",
    body: `      <p class="lede">La regla funciona igual para ∞/∞ y se puede usar de nuevo mientras el resultado siga siendo indeterminado.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>Ambos pasos parten de ∞/∞. Cada uno cambia la función pero no el límite: las tres curvas son distintas, pero todas caen a 0 juntas.</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>Detente cuando la forma ya no sea indeterminada: 2/e<sup><i>x</i></sup> es 2/∞, claramente 0. Repetidos, los mismos pasos muestran que e<sup><i>x</i></sup> crece más rápido que cualquier potencia de <i>x</i>.</p>`,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "Tres cocientes, un límite",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "La temperatura del café, T(t) = 20 + 70e^(−0.08t). Baja rápido al principio y luego se estabiliza hacia los 20 °C de la habitación.", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "La pendiente de la recta tangente es la razón de cambio instantánea, T′(t). Sus unidades son las del eje vertical entre las del eje horizontal: °C por minuto.", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "El termómetro está dibujado a la escala de altura de la gráfica: su columna roja queda a la misma altura que el punto en movimiento.", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "Posición contra tiempo. Su pendiente es la velocidad: donde la tangente es horizontal (t = 1 y t = 3) la partícula está momentáneamente en reposo.", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["pendiente = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "Velocidad contra tiempo. Su signo es la dirección; su pendiente es la aceleración; su distancia al eje es la rapidez.", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["pendiente = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "Aceleración contra tiempo: a = 6t − 12, cero en t = 2. Compara su signo con el de la velocidad para distinguir si la partícula acelera o frena.", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0: acelerando" : "< 0: frenando"]] },
  line: { text: "La recta numérica sobre la que se mueve la partícula. El recorrido se divide en carriles, uno por tramo: a la derecha hasta t = 1, a la izquierda hasta t = 3 y otra vez a la derecha.", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["distancia recorrida hasta ahora", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "La flecha negra es la velocidad y la roja, la aceleración. Cuando apuntan en el mismo sentido, la partícula acelera.", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "Volumen contra radio, V = (4/3)πr³. Ninguno de los ejes es el tiempo: la pendiente es una razón de volumen por unidad de radio.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "La pendiente dV/dr = 4πr², el área superficial. Crece con r: cada centímetro adicional de radio agrega más volumen que el anterior.", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "Una esfera de radio r, creciendo.", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `Una capa de ${M.BAL.dr} cm de grosor. Su volumen es aproximadamente el área superficial por el grosor: ΔV ≈ 4πr²·Δr.`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "Cinco lecturas de W(t). Entre lecturas no sabemos nada con certeza; los segmentos grises solo unen los puntos.", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "La secante que pasa por dos lecturas vecinas. Su pendiente, ΔW/Δt, es la razón de cambio promedio en ese intervalo y estima W′ dentro de él.", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] h`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "El tanque del que provienen las lecturas, que se llena más despacio conforme pasa el tiempo.", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W (unida)", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "Agua en calma. La piedra acaba de caer en el centro.", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "La onda y el área interior. El anillo oscuro es el área que gana en el siguiente cuarto de segundo: aproximadamente la circunferencia por el aumento del radio.", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "El radio crece a una razón constante de 0.5 m/s. Esa razón es un dato; lo que buscamos es la razón de cambio del área.", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "La pared forma un ángulo recto con el piso, así que x² + y² = 5² en todo instante.", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "Los dos extremos se mueven; la longitud no. Esa longitud fija es lo que relaciona dx/dt con dy/dt.", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "El pie se jala hacia afuera a razón constante.", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "La velocidad del extremo superior, dy/dt = −(x/y)·dx/dt. Conforme la escalera se acuesta, x/y crece y el extremo superior cae más rápido.", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `Un cono invertido, de ${M.CONE.R} m en la parte superior (radio) y ${M.CONE.H} m de profundidad. Cada corte horizontal es un círculo cuyo radio es la mitad de su altura sobre la punta.`, facts: () => [["volumen cuando está lleno", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "El agua forma un cono semejante al tanque: r = h/2, así que V = πh³/12 depende solo de h.", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "La rapidez del nivel, dh/dt = 1.5 / (πr²): el flujo de entrada dividido entre el área de la superficie.", facts: s => { const h = M.coneHt(s.cone.t); return [["área superficial", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "La luz, a 6 m de altura. El rayo rojo que sale de ella roza la cabeza de la persona y llega a la punta de la sombra.", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "La persona, que se aleja del poste a paso constante.", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "La sombra, s = (3/7)x. Su longitud crece a (3/7)(1.2) m/s, una constante; su punta se mueve a (10/7)(1.2) m/s.", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["rapidez de la punta", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "Toda la gráfica de √x. El marco rojo es la ventana que se muestra ampliada a la derecha, acercándose a (4, 2).", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "La ventana alrededor de (4, 2), ampliada para que siempre llene el mismo cuadrado. Al reducirse, la curva se vuelve indistinguible de su recta tangente.", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["√x en el borde de la ventana", `${r(M.sq(4 + 2 * k), 4)}`], ["L(x) ahí", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "La recta tangente en x = 4, L(x) = 2 + (x − 4)/4.", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x es cóncava hacia abajo: f″(x) = −x^(−3/2)/4 < 0. Se curva alejándose por debajo de su recta tangente.", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ es cóncava hacia arriba: su segunda derivada es eˣ > 0. Se curva alejándose por encima de su recta tangente.", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "El error L(x) − √x, positivo: la estimación con la recta tangente es demasiado grande.", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "El error L(x) − eˣ, negativo: la estimación con la recta tangente es demasiado pequeña.", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "La de arriba, ln x. Pasa por (1, 0) con pendiente 1.", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "La de abajo, x² − 1. Pasa por (1, 0) con pendiente 2.", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "Las dos rectas tangentes en x = 1, y = x − 1 y y = 2(x − 1). Cerca de 1 las curvas se pegan a ellas, así que f/g ≈ (x − 1)/(2(x − 1)) = 1/2.", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "f(x) y g(x) en el valor de x que se mueve, dibujadas como alturas. Ambas tienden a 0, pero una se mantiene en casi la mitad de la otra.", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ: el numerador y el denominador crecen sin límite, la forma ∞/∞.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "Después de un paso, 2x/eˣ. Sigue siendo ∞/∞, así que se aplica la regla otra vez.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "Después de dos pasos, 2/eˣ: el numerador es constante, el denominador crece sin límite, así que el límite es 0.", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};

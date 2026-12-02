// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Cinemática de la partícula", sub: "dónde está, qué tan rápido, hacia dónde",
    body: `
      <p class="lede">La dinámica es la parte de la mecánica que estudia los cuerpos que se aceleran. Tiene dos mitades: la <b>cinemática</b>, la geometría del movimiento (posición, velocidad, aceleración, sin preguntar qué las causa), y la <b>cinética</b>, que relaciona ese movimiento con las fuerzas que lo causan. Este capítulo es de cinemática, para una <b>partícula</b>: un cuerpo cuyo tamaño y giro no importan para la pregunta que se hace.</p>
      <p>El lugar de una partícula es su vector de posición <b>r</b>(<i>t</i>). Su velocidad es qué tan rápido cambia, y su aceleración es qué tan rápido cambia la velocidad:</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>La partícula de la figura recorre un óvalo. Su velocidad (azul) siempre va a lo largo de la trayectoria. Su aceleración (roja) no: aquí apunta al centro del óvalo todo el recorrido, así que acelera a la partícula en dos cuartos de la vuelta y la frena en los otros dos, y además la hace girar.</p>
      <p>El capítulo describe ese movimiento en las coordenadas que convengan al problema: a lo largo de una recta, en <i>x</i> y <i>y</i>, a lo largo y a través de la trayectoria, o hacia afuera desde un centro que gira. Después liga partículas con una cuerda y compara dos observadores en movimiento.</p>`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "Velocidad a lo largo de la trayectoria, aceleración no",
  },
  {
    kicker: '1.1', title: "Movimiento rectilíneo", sub: "posición, velocidad y aceleración sobre una recta",
    body: `
      <p class="lede">Sobre una recta, la posición es un solo número <i>s</i>, medido desde un origen fijo O, y lo mismo la velocidad y la aceleración. Sus signos dan sus direcciones.</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>La tercera relación sale de eliminar <i>dt</i> entre las dos primeras; es la que se usa cuando <i>a</i> se conoce como función de la posición.</p>
      <p>La partícula de aquí se mueve con ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m, con <i>t</i> en s) durante ${tex.inline(String.raw`0 \le t \le ${M.T1}`)}. Derivando,</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>La velocidad es cero en <i>t</i> = ${M.STOPS1[0]} s y ${M.STOPS1[1]} s: la partícula se detiene y regresa. Por eso el <b>desplazamiento</b> en los 6 s, ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}, no es la <b>distancia recorrida</b>, que suma cada tramo sin su signo:</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>La velocidad y la aceleración no tienen por qué coincidir en signo. Para 1 &lt; <i>t</i> &lt; 3 s, <i>v</i> &lt; 0 y <i>a</i> &lt; 0: la partícula se mueve en la dirección −<i>s</i> y acelera. Para 3 &lt; <i>t</i> &lt; 5 s, <i>a</i> &gt; 0 mientras <i>v</i> &lt; 0, así que frena.</p>`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "s, v y a de una partícula",
  },
  {
    kicker: '1.2', title: "Aceleración constante", sub: "tres ecuaciones, una distancia de frenado",
    body: `
      <p class="lede">Cuando <i>a</i> es una constante <i>a</i><sub>c</sub>, las tres relaciones se integran en forma cerrada, desde <i>s</i> = <i>s</i>₀ y <i>v</i> = <i>v</i>₀ en <i>t</i> = 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>La tercera viene de ${tex.inline(String.raw`v\,dv = a_c\,ds`)} y no necesita el tiempo. Solo valen mientras <i>a</i> sea constante: la gravedad cerca del suelo, un freno constante. Son incorrectas para un resorte, una fuerza de resistencia del aire o un cohete.</p>
      <p>Un auto a ${M.BRAKE.v0} m/s frena con una desaceleración constante de ${-M.BRAKE.a} m/s². Haciendo <i>v</i> = 0,</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p>La gráfica de <i>v</i> contra <i>s</i> es una parábola acostada. El auto pierde la mitad de su rapidez solo después de ${g(M.S_HALF, 1)} m, tres cuartas partes del camino: la energía cinética va como <i>v</i>², así que la primera mitad de la rapidez toma tres cuartas partes de la distancia de frenado. Si duplicas la rapidez, la distancia de frenado es cuatro veces mayor.</p>`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "Frenado: v contra s",
  },
  {
    kicker: '1.3', title: "Movimiento a partir de gráficas", sub: "pendientes y áreas",
    body: `
      <p class="lede">Cuando el movimiento cambia por etapas (acelera, mantiene la rapidez, frena), ninguna fórmula única lo describe. Las gráficas sí. Dos hechos permiten leerlas:</p>
      <ul>
        <li>la <b>pendiente</b> de la gráfica <i>s</i>–<i>t</i> es <i>v</i>, y la pendiente de la gráfica <i>v</i>–<i>t</i> es <i>a</i>;</li>
        <li>el <b>área</b> bajo la gráfica <i>a</i>–<i>t</i> es el cambio de <i>v</i>, y el área bajo la gráfica <i>v</i>–<i>t</i> es el cambio de <i>s</i>.</li>
      </ul>
      <p>El tren de aquí alcanza 20 m/s en 10 s, los mantiene durante 20 s y luego se detiene en 5 s. Sus aceleraciones son las tres pendientes, 2, 0 y −4 m/s². Su distancia es el área bajo <i>v</i>, un triángulo, un rectángulo y un triángulo:</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>Abajo, el área se dibuja a medida que se acumula en <i>s</i>(<i>t</i>). Donde <i>v</i> crece, <i>s</i> se curva hacia arriba (una parábola); donde <i>v</i> es constante, <i>s</i> es una recta; al frenar se curva y se aplana en ${g(M.S_ER)} m, donde la pendiente, la rapidez, llega a cero.</p>
      <p>La misma lectura funciona al revés. Una gráfica <i>a</i>–<i>s</i> da <i>v</i> mediante ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)}: el área bajo ella es la mitad del cambio de <i>v</i>².</p>`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "El área bajo v es s",
  },
  {
    kicker: '1.4', title: "Movimiento curvilíneo: x y y", sub: "dos problemas rectilíneos a la vez",
    body: `
      <p class="lede">En el plano, ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}, y como <b>i</b> y <b>j</b> nunca cambian, cada componente se deriva por separado: ${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)} y lo mismo para <i>y</i>. Un movimiento curvo se vuelve dos movimientos rectilíneos que comparten un reloj.</p>
      <p>El proyectil es el caso clásico. Sin considerar el aire, ${tex.inline(String.raw`a_x = 0`)} y ${tex.inline(String.raw`a_y = -g`)}. Una pelota sale del suelo plano a ${M.PROJ.v0} m/s, a ${M.PROJ.deg}° sobre la horizontal:</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>En la vertical es un problema de aceleración constante. Permanece en el aire hasta que <i>y</i> = 0 otra vez, ${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}, y sube hasta ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}. En la horizontal la velocidad es constante, así que cae a</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>de distancia. Al eliminar <i>t</i> se obtiene la trayectoria, ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}: una parábola. En la cima <i>v<sub>y</sub></i> = 0 pero la rapidez no: es <i>v<sub>x</sub></i>, ${g(M.VX0, 2)} m/s, y la aceleración sigue siendo <i>g</i> vertical hacia abajo.</p>`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "Un proyectil en x y y",
  },
  {
    kicker: '1.5', title: "Componentes normal y tangencial", sub: "a lo largo de la trayectoria y hacia su centro",
    body: `
      <p class="lede">Cuando se conoce la trayectoria (un camino, una pista), suele ser más sencillo medir a lo largo de ella. Sea <b>u</b><sub>t</sub> el vector que apunta en el sentido en que viaja la partícula y <b>u</b><sub>n</sub> el que apunta hacia el centro de curvatura. Entonces</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>donde ρ es el <b>radio de curvatura</b> de la trayectoria en ese punto. Las dos partes hacen trabajos distintos: <i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> cambia la rapidez, <i>a<sub>n</sub></i> = <i>v</i>²/ρ cambia la dirección. En un camino recto ρ es infinito y <i>a<sub>n</sub></i> = 0; a rapidez constante <i>a<sub>t</sub></i> = 0, pero una partícula que describe una curva sigue acelerando.</p>
      <p>Un auto en una curva de radio ${M.NT.rho} m va a ${M.NT.v} m/s y gana rapidez a razón de ${M.NT.at} m/s²:</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p>Para una trayectoria dada como <i>y</i>(<i>x</i>), el radio de curvatura es</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>En la figura el auto acelera durante la mitad de cada vuelta y frena durante la otra mitad. Observa cómo <i>a<sub>t</sub></i> cambia de sentido mientras <i>a<sub>n</sub></i> siempre apunta hacia adentro, más larga donde el auto es más rápido.</p>`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ cambia la rapidez; aₙ, la dirección",
  },
  {
    kicker: '1.6', title: "Coordenadas polares", sub: "saliendo de un centro y alrededor de él",
    body: `
      <p class="lede">Cuando una partícula se ubica por su distancia <i>r</i> a un punto y un ángulo θ (un radar, un brazo giratorio, un planeta), se usa <b>u</b><sub>r</sub> apuntando hacia afuera y <b>u</b><sub>θ</sub> perpendicular a él, en el sentido en que θ aumenta. Ambos giran al hacerlo θ, y ese giro añade términos:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} es la parte centrípeta, que apunta hacia adentro. ${tex.inline(String.raw`2\dot r\dot\theta`)} es la parte de <b>Coriolis</b>: un collarín que se desliza hacia afuera a lo largo de un brazo giratorio debe ser empujado de lado, porque más lejos el brazo se mueve más rápido.</p>
      <p>En cierto instante un collarín está en <i>r</i> = ${M.PO.r} m, deslizándose hacia afuera a ${M.PO.rd} m/s y acelerando a ${M.PO.rdd} m/s², mientras el brazo gira a una rapidez constante de ${M.PO.thd} rad/s:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>Así que el collarín se mueve a ${g(M.V_PO, 2)} m/s y acelera a ${g(M.A_PO, 2)} m/s², sobre todo hacia adentro, aunque esté acelerando hacia afuera a lo largo del brazo.</p>`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "Un collarín en un brazo giratorio",
  },
  {
    kicker: '1.7', title: "Movimiento dependiente", sub: "una cuerda, dos bloques",
    body: `
      <p class="lede">Las partículas unidas por una cuerda inextensible no pueden moverse libremente: la longitud de la cuerda fija cómo se relacionan sus posiciones. Mide cada posición desde una referencia fija, suma los tramos de cuerda e iguala el total a una constante.</p>
      <p>Aquí la cuerda está atada al techo, baja y rodea la polea que carga al bloque B, sube sobre una polea fija y baja hasta el bloque A. Midiendo <i>s<sub>A</sub></i> y <i>s<sub>B</sub></i> hacia abajo desde el techo, dos tramos cuelgan hacia B y uno hacia A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>Las longitudes de cuerda enrolladas en las poleas son constantes, así que desaparecen al derivar. Si A se jala hacia abajo a ${M.PU.vA} m/s, ${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}: B sube a ${g(-M.VB)} m/s. Se mueve la mitad de la distancia porque cada metro que sube quita cuerda de ambos tramos.</p>
      <p>El método sirve para cualquier arreglo: una ecuación por cuerda, tantas cuerdas como haya. Un bloque que cuelga de una polea con <i>n</i> tramos se mueve 1/<i>n</i> de la rapidez del extremo libre, y por eso un polipasto cambia distancia por fuerza.</p>`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "Movimiento relativo", sub: "lo que ve un observador en movimiento",
    body: `
      <p class="lede">La posición de B vista desde A es ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}. Derivando, para observadores que se mueven sin girar,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>El auto A va hacia el este a ${M.REL.vA[0]} m/s y el auto B hacia el norte a ${M.REL.vB[1]} m/s. Para un pasajero en A, la velocidad de B es</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>dirigida ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} al norte del oeste. El pasajero ve que B se desliza hacia atrás y de lado a ${g(M.VBA_MAG)} m/s, aunque ninguno de los autos va tan rápido.</p>
      <p>El triángulo de vectores de la derecha es la ecuación dibujada: <b>v</b><sub>A</sub> punta con cola con <b>v</b><sub>B/A</sub> da <b>v</b><sub>B</sub>. La lluvia en la ventana de un auto en movimiento, un avión que vuela con viento y un bote que cruza una corriente son el mismo triángulo. Cuando el observador también <i>gira</i> (una plataforma giratoria), aparecen términos adicionales; el capítulo 5 los trata para cuerpos rígidos.</p>`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "Un óvalo, x = 4 cos θ, y = 2.2 sen θ, con θ creciendo a una razón constante.", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "La partícula. Su vector de posición va del centro hasta ella.", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "La velocidad es tangente a la trayectoria en cada punto: la partícula va hacia donde apunta.", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["rapidez (por unidad de θ̇)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "La aceleración apunta al centro. Su parte a lo largo de la velocidad cambia la rapidez; su parte transversal a ella hace girar a la partícula.", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["a lo largo de la trayectoria", g(along, 2)], [along > 1e-3 ? "acelerando" : along < -1e-3 ? "frenando" : 'steady', '']]; } },
  rParticle: { text: "La partícula sobre su recta. La flecha azul es su velocidad; se invierte en t = 1 s y 5 s.", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t. Su punto más alto está en t = 1 s, el más bajo en t = 5 s.", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15, la pendiente de s. Sus ceros son donde la partícula da vuelta.", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["distancia, de 0 a 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18, la pendiente de v. Negativa antes de t = 3 s, positiva después.", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `El auto, frenando con una desaceleración constante de ${-M.BRAKE.a} m/s² desde ${M.BRAKE.v0} m/s.`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "Rapidez contra distancia: v = √(v₀² + 2as). Empinada al final: los últimos metros pierden más rapidez.", facts: () => [["v en s = 31.25 m", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v se reduce a la mitad en", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "Donde se detiene el auto: v₀²/(2|a|).", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "Velocidad en tres tramos rectos. Cada pendiente es una aceleración.", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "El área bajo v de 0 a t es la distancia que ha recorrido el tren.", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "s(t), construida a partir del área. Su pendiente en cada instante es v.", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "La parábola que sigue la pelota, sin resistencia del aire.", facts: () => [["tiempo de vuelo", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `La pelota, desde suelo plano a ${M.PROJ.v0} m/s y ${M.PROJ.deg}°.`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "La velocidad y sus componentes. vₓ se mantiene; v_y se reduce a cero en la cima y luego crece hacia abajo.", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "La gravedad: la única aceleración, igual en cada punto del vuelo.", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "Un camino circular: su radio de curvatura es el mismo en todas partes.", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `El auto, que da una vuelta cada ${M.NT_LAP} s en promedio, más rápido en un lado de la vuelta que en el otro.`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "Velocidad a lo largo de uₜ, la dirección del movimiento.", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt, a lo largo de la trayectoria: hacia adelante mientras el auto acelera, hacia atrás mientras frena.", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ, hacia el centro. Nunca se anula en una curva, ni siquiera a rapidez constante.", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "La aceleración total: las dos partes sumadas. Apunta hacia el interior de la curva, adelante o atrás del radio.", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `El brazo gira alrededor de O a razón constante, una vuelta cada ${M.PO_RUN} s.`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "El collarín se desliza hacia adentro y hacia afuera a lo largo del brazo mientras este gira.", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "Componente radial ṙ (a lo largo del brazo) y componente transversal rθ̇ (perpendicular a él).", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇² y a_θ = rθ̈ + 2ṙθ̇. El término 2ṙθ̇ es la aceleración de Coriolis.", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "Una polea fija solo hace que la cuerda dé vuelta en una esquina.", facts: () => [] },
  dCord: { text: "La cuerda. Su longitud es fija, así que las posiciones de A y B están ligadas: 2s_B + s_A = L.", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "El bloque B cuelga de dos tramos. Se mueve a la mitad de la rapidez de A, en sentido contrario.", facts: () => [["cuando v_A = 2 m/s hacia abajo", `B sube ${g(-M.VB)} m/s`]] },
  dA: { text: "El bloque A en el extremo libre de la cuerda.", facts: s => [["A se movió", `${g(M.puA(P('pulley', s)), 2)} m hacia abajo`], ["B se movió", `${g(-M.puB(P('pulley', s)), 2)} m hacia abajo`]] },
  lRoads: { text: "Dos caminos en ángulo recto. Ambos autos pasan por el cruce al mismo tiempo.", facts: () => [] },
  lA: { text: "Auto A, que va hacia el este.", facts: () => [['v_A', `${M.REL.vA[0]} m/s al este`]] },
  lB: { text: "Auto B, que va hacia el norte.", facts: () => [['v_B', `${M.REL.vB[1]} m/s al norte`]] },
  lTri: { text: "La ecuación v_B = v_A + v_B/A, dibujada punta con cola.", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "La velocidad de B tal como la ve un pasajero en A: hacia atrás (oeste) y hacia el norte.", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `${g(M.VBA_DEG, 1)}° al norte del oeste`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs

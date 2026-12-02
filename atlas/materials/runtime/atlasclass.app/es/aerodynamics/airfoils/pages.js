// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Perfiles alares y sustentación", sub: "la forma de una sección de ala",
    body: `
      <p class="lede">Si cortas un ala de adelante hacia atrás, el corte es un <b>perfil alar</b>: un <b>borde de ataque</b> redondeado, un <b>borde de salida</b> afilado y, entre ambos, una forma un poco gruesa y un poco curva.</p>
      <p>La <b>línea de cuerda</b> une los bordes de ataque y de salida; su longitud es la cuerda <i>c</i>. A medio camino entre las superficies superior e inferior corre la <b>línea de curvatura media</b>; cuánto se arquea por encima de la cuerda es la <b>curvatura</b>. El <b>ángulo de ataque</b> α se mide desde el viento relativo hasta la cuerda.</p>
      <p>La NACA (antecesora de la NASA) catalogó los perfiles con dígitos. En la serie de cuatro dígitos, NACA ${M.NACA.name} significa:</p>
      <table class="data">
        <tr><td>2</td><td>curvatura máxima ${f(M.NACA.m * 100, 0)}% de la cuerda</td></tr>
        <tr><td>4</td><td>a ${f(M.NACA.p * 100, 0)}% de la cuerda desde el borde de ataque</td></tr>
        <tr><td>12</td><td>espesor máximo ${f(M.NACA.t * 100, 0)}% de la cuerda (aquí a ${f(M.TMAX.x * 100, 0)}%)</td></tr>
      </table>
      <p>Una sección simétrica (NACA 0012) no tiene curvatura y no produce sustentación con α = 0. La curvatura permite que una sección sustente con ángulo cero: la teoría del perfil delgado pone el <b>ángulo de sustentación nula</b> del 2412 en α<sub>L0</sub> = ${f(d(M.AL0), 2)}°.</p>
      <p class="hintline">La sección está a ${6}°. Haz clic en ella para ver sus números.</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "El NACA 2412",
  },
  {
    kicker: '2.1', title: "Presión sobre la superficie", sub: "de dónde viene la sustentación",
    body: `
      <p class="lede">El aire solo puede empujar un ala de dos maneras: con presión, perpendicular a la superficie, y con fricción, a lo largo de ella. Para la sustentación, la presión es casi todo.</p>
      <p>La presión se escribe como un <b>coeficiente de presión</b>, el cambio respecto a la de la corriente libre en unidades de su presión dinámica:</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(la segunda forma es la de Bernoulli, para flujo de baja rapidez). <i>C<sub>p</sub></i> = 1 donde el aire se detiene; es negativo dondequiera que el aire corre más rápido que la corriente libre. Sobre esta sección a ${d(M.JOUK.alpha).toFixed(0)}° el aire se acelera alrededor de la nariz y de la superficie superior: <i>C<sub>p</sub></i> baja a ${f(M.CP_MIN, 2)}. Por debajo, el aire se frena y empuja un poco hacia arriba.</p>
      <p>Casi toda la sustentación es la <b>succión</b> de arriba. Suma <i>C<sub>p</sub></i> alrededor de la superficie y el resultado neto es un coeficiente de sustentación de ${f(M.liftFromPressure().cl, 3)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp (succión hacia arriba)", label: "Coeficiente de presión a lo largo de la cuerda: un gran pico de succión cerca de la nariz en la superficie superior, una pequeña presión positiva por debajo", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">Las flechas rojas jalan hacia afuera (succión); las de tinta empujan hacia adentro. La longitud de la flecha es |<i>C<sub>p</sub></i>|.</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "Succión arriba, presión abajo",
  },
  {
    kicker: '2.2', title: "Desviar el aire", sub: "corriente descendente, y la parte de arriba que se adelanta",
    body: `
      <p class="lede">Observa las líneas de tiempo rojas: filas de porciones de aire que salen juntas muy adelante del ala. En el ala la fila se divide. Las porciones que pasan por arriba no solo alcanzan a las de abajo; llegan al borde de salida <b>primero</b>, y nunca vuelven a encontrarse con sus antiguas vecinas.</p>
      <p>Así que la explicación popular, que el aire de arriba debe reunirse con el de abajo en el borde de salida y por eso tiene que ir más rápido, es falsa: nada obliga a que se encuentren. El aire va más rápido por arriba porque la sección curva el flujo, y el campo de presión que lo curva es el mismo que sustenta.</p>
      <p>Detrás del ala las líneas de corriente se inclinan hacia abajo: el ala le ha dado al aire una cantidad de movimiento hacia abajo, la <b>corriente descendente</b>. Por la tercera ley de Newton, el aire empuja el ala hacia arriba. La imagen de la presión y la de la cantidad de movimiento son la misma sustentación, contada de dos maneras.</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "Líneas de tiempo que se dividen en el ala",
  },
  {
    kicker: '2.3', title: "Circulación", sub: "el teorema de Kutta–Joukowski",
    body: `
      <p class="lede">Si haces girar un cilindro en una corriente, arrastra aire con él: el flujo de un lado se acelera y el del otro se frena. La diferencia de presión lo empuja de lado, el <b>efecto Magnus</b> que curva una pelota que gira.</p>
      <p>La cantidad de remolino es la <b>circulación</b> Γ, la integral de línea de la velocidad alrededor de cualquier lazo que encierre el cuerpo. El <b>teorema de Kutta–Joukowski</b> dice que la sustentación por unidad de envergadura de <i>cualquier</i> cuerpo bidimensional en una corriente ideal depende solo de Γ:</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>Una sección de ala sustenta porque el flujo a su alrededor lleva circulación. Un caso real: una cuerda de ${M.KJ.c} m a ${M.KJ.V} m/s al nivel del mar con <i>c<sub>l</sub></i> = ${M.KJ.cl} produce <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = ${f(M.KJ.L, 0)} N por metro de envergadura, así que Γ = ${f(M.KJ.gamma, 0)} m²/s.</p>
      <p>La misma teoría ideal predice <b>ninguna resistencia</b> (la paradoja de d’Alembert): la resistencia necesita viscosidad, Capítulo 3.</p>
      <p class="hintline">Los dos puntos rojos son donde el aire se detiene sobre el cilindro; el giro jala a ambos hacia abajo.</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "Un cilindro que gira en una corriente",
  },
  {
    kicker: '2.4', title: "La condición de Kutta", sub: "cómo elige un ala su circulación",
    body: `
      <p class="lede">El flujo ideal permite cualquier circulación en una sección. Sin ninguna (izquierda), el aire que viene por la cara inferior da la vuelta al afilado borde de salida hasta un punto de estancamiento en la parte superior. Ese giro necesitaría una rapidez infinita, y el aire real, que es un poco viscoso, no puede hacerlo.</p>
      <p>En cambio, el flujo se acomoda de modo que sale del afilado borde de salida con suavidad desde ambas superficies. Esa es la <b>condición de Kutta</b>, y fija Γ:</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>Para esta sección a ${d(M.JOUK.alpha).toFixed(0)}° da <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}. Cuando un ala empieza a moverse, el flujo da brevemente la vuelta al borde, desprende un <b>vórtice de arranque</b> que se lleva corriente abajo, y deja la circulación igual y opuesta ligada al ala.</p>
      <p class="hintline">Izquierda: Γ = 0, sin sustentación. Derecha: la circulación de Kutta. Puntos rojos: puntos de estancamiento.</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "Sin y con la condición de Kutta",
  },
  {
    kicker: '2.5', title: "La curva de sustentación", sub: "coeficiente de sustentación contra ángulo de ataque",
    body: `
      <p class="lede">La sustentación por unidad de envergadura se escribe como un coeficiente multiplicado por la presión dinámica y la cuerda:</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p>La <b>teoría del perfil delgado</b> da esa línea recta: una pendiente de 2π por radián, ${f(2 * Math.PI * M.DEG, 3)} por grado, para toda sección delgada, y un desfase fijado por su curvatura. Para el 2412, <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)} con α = 0 y ${f(M.clThin(5 * M.DEG), 3)} con 5°.</p>
      <p>Las secciones reales siguen la línea hasta que, con un ángulo alto, el aire ya no puede seguir la superficie superior y se desprende de ella: la <b>pérdida de sustentación</b>. La sustentación deja de subir y cae, y la resistencia se dispara. Los perfiles comunes pierden sustentación hacia los 12° a 18°, con <i>c<sub>l</sub></i> cerca de 1.2 a 1.8, según la forma y el número de Reynolds.</p>
      <p class="hintline">La curva gruesa es ilustrativa: la línea de la teoría hasta ${d(M.LIFT.a1).toFixed(0)}°, que se redondea hasta <i>c</i><sub><i>l</i>,máx</sub> = ${f(M.CL_MAX, 2)} en ${d(M.LIFT.aS).toFixed(0)}°, y luego la pérdida de sustentación.</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "Sustentación contra ángulo de ataque",
  },
  {
    kicker: '2.6', title: "Momento y centro de presión", sub: "dónde actúa la sustentación",
    body: `
      <p class="lede">La presión también hace girar la sección. ¿Dónde se debe dibujar la flecha de sustentación? En cualquier lugar, si se le añade un momento; la elección que simplifica todo es el punto respecto al cual el momento no cambia con α, el <b>centro aerodinámico</b>. La teoría del perfil delgado lo sitúa a un <b>cuarto de cuerda</b>:</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>Para el 2412 la teoría da ${f(M.CM4, 3)}: un pequeño giro con la nariz hacia abajo, a cualquier ángulo. (Una sección simétrica no tiene ninguno.)</p>
      <p>El punto donde la sustentación sola daría el momento correcto, el <b>centro de presión</b>, sí se mueve:</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>A 2° está en ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>; a 8°, en ${f(M.xcp(8 * M.DEG), 3)}<i>c</i>. Avanza hacia adelante al crecer la sustentación y se va muy atrás cuando cae a cero. Por eso los diseñadores usan el centro aerodinámico.</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "Sustentación en c/4 y el centro de presión en movimiento",
  },
];

export const PLATES = {
  naca: { text: `El contorno del NACA 2412 se construye a partir de su línea de curvatura y de una forma de espesor estándar colocada sobre ella en ángulo recto. La teoría del perfil delgado solo necesita la línea de curvatura para dar el ángulo de sustentación nula y el momento.`,
    facts: () => [["curvatura máxima", `${f(M.NACA.m * 100, 0)}% c en ${f(M.NACA.p * 100, 0)}% c`], ["espesor máximo", `${f(M.TMAX.t * 100, 1)}% c en ${f(M.TMAX.x * 100, 0)}% c`], ["ángulo de sustentación nula α_L0", `${f(d(M.AL0), 2)}°`], ["c_m respecto a c/4", f(M.CM4, 3)]] },
  pressure: { text: `Cada flecha es el coeficiente de presión en un punto, perpendicular a la superficie. Al sumarlas, descompuestas en dirección transversal al viento, dan la sustentación; a lo largo del viento se cancelan exactamente en flujo ideal, así que no hay resistencia.`,
    facts: () => { const r = M.liftFromPressure(); return [["ángulo de ataque", `${d(M.JOUK.alpha).toFixed(0)}°`], ["pico de succión C_p", f(M.CP_MIN, 2)], ["c_l a partir de la presión", f(r.cl, 4)], ["c_l a partir de 2Γ/(V∞c)", f(M.J.cl, 4)], ["c_d a partir de la presión", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `Las porciones rojas se soltaron en filas verticales. Por arriba se adelantan, por abajo se atrasan, y detrás de la sección las líneas de corriente se inclinan hacia abajo: la corriente descendente que lleva la cantidad de movimiento que el ala le dio al aire.`,
    facts: () => [["ángulo de ataque", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["¿las porciones de arriba y de abajo vuelven a encontrarse?", 'no']] },
  cylinder: { text: `El giro arrastra el aire: más rápido arriba, más lento abajo, así que la presión arriba es menor. Los puntos de estancamiento se deslizan hacia abajo del cilindro. La sustentación es ρVΓ y apunta a 90° del viento, hacia el lado donde el giro va con el flujo.`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["puntos de estancamiento", `${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}° debajo del eje`], ["coeficiente de sustentación sobre el diámetro", f(M.CYL_CL, 2)]] },
  kutta: { text: `A la izquierda, con Γ = 0, un punto de estancamiento está en la superficie superior cerca del borde de salida, y el flujo de abajo da la vuelta al borde afilado para llegar a él. A la derecha, la circulación ha movido ese punto al borde de salida mismo.`,
    facts: () => [["izquierda: Γ", "0, así que c_l = 0"], ["derecha: Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["derecha: c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `La línea punteada de la teoría sube 2π por radián para siempre; la curva de la sección real se redondea y cae en la pérdida de sustentación, cuando el flujo se separa de la superficie superior.`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["c_l de perfil delgado", f(M.clThin(a), 3)], ["c_l ilustrativo", f(M.clModel(a), 3)], ['c_l,max', `${f(M.CL_MAX, 2)} en ${d(M.LIFT.aS).toFixed(0)}°`]]; } },
  moment: { text: `La flecha de tinta es la sustentación colocada a un cuarto de cuerda, con su momento fijo de nariz hacia abajo; la roja es la misma sustentación colocada sola en el centro de presión, lo que da por sí sola el mismo momento.`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};

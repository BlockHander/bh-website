// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `Jugador de ${M.SHOE.m} kg`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Fuerzas en el deporte", sub: "escalares y vectores; distancia y desplazamiento",
    body: `
      <p class="lede">Todo movimiento en el deporte es un cuerpo u objeto que recibe empujones y jalones. La biomecánica describe ese movimiento con unas pocas magnitudes, y lo primero que hay que saber de cada una es si tiene dirección.</p>
      <ul>
        <li>Un <b>escalar</b> tiene solo magnitud: distancia, rapidez, masa, tiempo, energía.</li>
        <li>Un <b>vector</b> tiene magnitud y dirección: desplazamiento, velocidad, aceleración, fuerza, cantidad de movimiento. Se dibuja como una flecha.</li>
      </ul>
      <p>La <b>distancia</b> es la longitud de la trayectoria recorrida. El <b>desplazamiento</b> es el cambio de posición en línea recta, del inicio al final, con su dirección.</p>
      <p>En la figura un extremo (visto desde arriba, hipotético) corre ${M.LEGS[0][0]} m al este, ${M.LEGS[1][1]} m al norte y ${-M.LEGS[2][0]} m al oeste en ${M.RUN_S} s. La distancia es ${M.LEG_LEN.join(' + ')} = ${M.DIST} m, pero los tramos este y oeste se cancelan, así que el desplazamiento es de ${M.DISP} m al norte.</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>Una vuelta a una pista de ${M.LAP} m es una distancia de ${M.LAP} m y un desplazamiento de cero, así que la velocidad media en la vuelta es cero sin importar qué tan rápido se corrió. Los vectores se suman cola con cabeza: la flecha roja del desplazamiento es la suma de las flechas de los tres tramos.</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "Distancia y desplazamiento",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Desplazamiento, velocidad, aceleración: los 100 m", sub: "parciales, una gráfica de velocidad–tiempo y cuándo deja de acelerar un velocista",
    body: `
      <p class="lede">Una carrera de 100 m es toda una lección de cinemática. El velocista parte del reposo, acelera con fuerza y pasa la segunda mitad de la carrera casi a rapidez constante.</p>
      <p>La <b>velocidad</b> es la razón de cambio del desplazamiento; la <b>aceleración</b> es la razón de cambio de la velocidad (m/s²). En una gráfica de velocidad–tiempo, la pendiente es la aceleración y el área bajo la línea es el desplazamiento.</p>
      <p>La figura modela a un velocista de élite hipotético con la curva exponencial estándar de un sprint, con velocidad máxima de ${M.SPRINT.vmax} m/s. El tiempo de cada 10 m, calculado con ese modelo:</p>
      ${tbl(['to', "tiempo (s)", "tiempo parcial de 10 m (s)", "rapidez media (m/s)"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>Los primeros 10 m toman ${f(M.SPLITS[0].split, 2)} s; cada 10 m posterior toma menos, hasta que los parciales se estabilizan cerca de ${f(M.SPLITS[9].split, 2)} s. Si se suma un tiempo de reacción de ${M.SPRINT.react} s a los ${f(M.T100, 2)} s de carrera, el tiempo desde el disparo es de ${f(M.TIME100, 2)} s.</p>
      <p>La aceleración es mayor en la salida (${f(M.A0, 1)} m/s² aquí), y por eso importa tanto la fase de impulso desde los tacos; hacia los 50–60 m es casi cero. Los velocistas reales luego <i>desaceleran</i> un poco cerca del final, y el ganador suele ser quien menos se frena.</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "Una carrera de 100 m",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Primera y segunda leyes de Newton", sub: "inercia; F = ma al inicio de un sprint",
    body: `
      <p class="lede">Las leyes de Newton relacionan la fuerza con el movimiento. Las dos primeras dicen cuándo cambia la velocidad de un atleta y en cuánto.</p>
      <p><b>Primera ley (inercia).</b> Un cuerpo permanece en reposo, o se mueve con velocidad constante en línea recta, a menos que actúe sobre él una fuerza no equilibrada (neta). Un balón en el punto penal se queda ahí hasta que lo patean; un velocista a su máxima velocidad no necesita una fuerza neta hacia adelante para seguir, solo la suficiente para equilibrar las resistencias.</p>
      <p><b>Segunda ley.</b> La aceleración de un cuerpo es proporcional a la fuerza neta que actúa sobre él y tiene la misma dirección:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>La figura es un diagrama de cuerpo libre de la velocista al salir de los bloques. El peso (${f(M.W_SPRINT)} N) y la reacción normal de la pista se equilibran en vertical, así que no hay aceleración vertical. En horizontal, la fricción de la pista sobre sus clavos es la fuerza no equilibrada. Con una masa de ${M.SPRINT.m} kg y la aceleración inicial del modelo de ${f(M.A0, 2)} m/s²:</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>Conforme acelera, la fuerza neta disminuye: ${f(M.F_1S)} N tras ${M.T_1S} s, ${f(M.F_4S)} N tras ${M.T_4S} s. Su velocidad (azul) sigue aumentando, pero cada vez más despacio. Un atleta más pesado necesita una fuerza mayor para la misma aceleración: eso es la inercia, que se mide con la masa.</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "Diagrama de cuerpo libre de una salida de velocidad",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Tercera ley de Newton y fuerza de reacción del suelo", sub: "acción y reacción en un salto",
    body: `
      <p class="lede">Un atleta solo puede acelerar empujando algo que lo empuja de vuelta. Ese algo suele ser el suelo.</p>
      <p><b>Tercera ley.</b> Cuando un cuerpo A ejerce una fuerza sobre un cuerpo B, B ejerce sobre A una fuerza igual y opuesta. Las dos fuerzas actúan sobre cuerpos <i>distintos</i>, así que nunca se cancelan entre sí.</p>
      <p>En la figura la saltadora empuja el suelo hacia abajo (azul); el suelo la empuja hacia arriba con la misma fuerza, la <b>fuerza de reacción del suelo (FRS)</b> (roja). Estando quieta, la FRS es igual a su peso, ${f(M.J_W)} N, y la fuerza neta es cero.</p>
      <p>Para saltar empuja con más fuerza. Con una FRS media hipotética de ${M.JUMP.F} N durante ${M.JUMP.push} s:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>La Tierra también siente su empuje, pero su masa es tan grande que su aceleración es imperceptible. La misma ley impulsa a un nadador (que empuja el agua hacia atrás), a un remero (la pala sobre el agua) y a una velocista (que empuja la pista hacia atrás y hacia abajo, y la pista la impulsa hacia adelante y hacia arriba).</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "Acción y reacción en un salto",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Cantidad de movimiento e impulso", sub: "un aterrizaje suave, un aterrizaje rígido y un tacleo",
    body: `
      <p class="lede">La cantidad de movimiento es la masa en movimiento, y cambiarla requiere una fuerza que actúe durante un tiempo. Cuánto dure ese tiempo decide qué tan grande debe ser la fuerza.</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p>La <b>cantidad de movimiento</b> (kg m/s) es un vector. El <b>impulso</b> (N s) es el área bajo la gráfica de fuerza contra tiempo y es igual al cambio en la cantidad de movimiento.</p>
      <p><b>Aterrizaje.</b> Una atleta de ${M.DROP.m} kg baja de una caja de ${M.DROP.h} m y toca el suelo a ${f(M.L_V, 2)} m/s, con una cantidad de movimiento de ${f(M.L_P)} kg m/s que debe eliminar. El impulso es el mismo sin importar cómo aterrice, pero la fuerza no:</p>
      ${tbl(['landing', "tiempo para detenerse", "fuerza extra media"], [["rígida, piernas estiradas", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["suave, con rodillas y caderas flexionadas", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>En la figura, las dos curvas de fuerza contra tiempo encierran la misma área; al flexionar las articulaciones, esta se reparte en un tiempo ${f(M.DROP.soft / M.DROP.stiff, 2)} veces mayor, así que la fuerza es ${f(M.DROP.soft / M.DROP.stiff, 2)} veces menor. La misma idea explica los colchones de impacto, los guantes acolchados y "ceder" con las manos para atrapar un balón. (Estas fuerzas se suman al peso corporal.)</p>
      <p><b>Un tacleo.</b> En una colisión se conserva la cantidad de movimiento total. Un delantero de ${M.TACKLE.m1} kg que corre a ${M.TACKLE.v1} m/s se encuentra con un defensa de ${M.TACKLE.m2} kg que corre a ${-M.TACKLE.v2} m/s en sentido contrario, y ambos siguen juntos:</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>La pareja sigue moviéndose en la dirección del delantero: gana la colisión el lado con más cantidad de movimiento.</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "El mismo impulso, dos aterrizajes",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Tiro parabólico", sub: "el vuelo de una bala de lanzamiento",
    body: `
      <p class="lede">Una vez que la bala sale de la mano, el atleta ya no puede cambiar su trayectoria. Solo la gravedad (la resistencia del aire es pequeña para una bala pesada) decide dónde cae.</p>
      <p>Trata la velocidad de lanzamiento como dos partes independientes:</p>
      <ul>
        <li><b>Horizontal</b>: no hay fuerza horizontal, así que la velocidad horizontal se mantiene constante (primera ley). Los puntos de la figura, a intervalos de tiempo iguales, están igualmente espaciados en horizontal.</li>
        <li><b>Vertical</b>: la gravedad acelera la bala hacia abajo a ${M.G} m/s² todo el tiempo (segunda ley), así que se frena al subir, deja de subir en la cima y se acelera al bajar.</li>
      </ul>
      <p>Un lanzamiento hipotético a ${M.SHOT.v} m/s y ${M.SHOT.deg}°, soltado a ${M.SHOT.h} m de altura:</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>Sube durante ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} s hasta un máximo de ${f(M.S_TOP, 2)} m, y cae tras ${f(M.S_T, 2)} s en total (al resolver ${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0). El alcance es la velocidad horizontal por el tiempo de vuelo:</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>La trayectoria es una <b>parábola</b>. El centro de masa de un saltador de longitud, un balón lanzado o pateado y un clavadista siguen una, siempre que la resistencia del aire sea pequeña.</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "El vuelo de una bala",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Velocidad, ángulo y altura de lanzamiento", sub: "lo que decide qué tan lejos llega un proyectil",
    body: `
      <p class="lede">Tres cosas en el momento de soltar deciden el alcance de un proyectil: su rapidez, su ángulo y su altura. La rapidez es lo que más importa.</p>
      <p>Cambiando un factor a la vez a partir del lanzamiento de la página anterior (${M.SHOT.v} m/s, ${M.SHOT.deg}°, ${M.SHOT.h} m):</p>
      ${tbl(['release', "rapidez (m/s)", 'angle', "altura (m)", "alcance (m)"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
        <li><b>Rapidez</b>: el alcance crece aproximadamente con el cuadrado de la rapidez, así que 1 m/s más suma ${f(M.CASES[1].R - M.CASES[0].R, 2)} m. Por eso los lanzadores entrenan la potencia.</li>
        <li><b>Ángulo</b>: si se suelta y cae a la misma altura, el mejor ángulo es 45°. Si se suelta por encima del punto de caída, el mejor ángulo es <i>menor</i> que 45°: en este lanzamiento es ${f(M.S_OPT, 1)}°, con ${f(M.S_OPT_R, 2)} m. En la práctica, los lanzadores de bala sueltan cerca de 37°, porque pueden empujar más rápido con un ángulo más plano.</li>
        <li><b>Altura</b>: soltar más arriba alarga el vuelo; los lanzadores altos ganan un poco.</li>
      </ul>
      <p>Un saltador de longitud despega a unos 18–22°, muy por debajo de 45°: a la rapidez de despegue (aquí unos hipotéticos ${M.LONG.v} m/s) no puede generar mucha velocidad vertical en el breve contacto del pie, así que conserva su velocidad horizontal. Con un despegue de ${M.LONG.deg}° y un aterrizaje a nivel, el centro de masa recorre ${f(M.LONG_R, 2)} m en el aire; el salto medido suma las distancias por delante de la tabla y por detrás del punto de aterrizaje.</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "Alcance frente al ángulo de lanzamiento",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Centro de masa", sub: "el punto de equilibrio; el salto Fosbury",
    body: `
      <p class="lede">El centro de masa es el punto donde se puede considerar concentrada toda la masa de un cuerpo. La gravedad actúa a través de él, y en el aire sigue una parábola sin importar lo que hagan las extremidades.</p>
      <p>De pie y erguida, el centro de masa de una persona está aproximadamente a la altura de las caderas, a cerca del 55% de su estatura, justo delante del sacro. Se mueve siempre que el cuerpo cambia de forma, y puede quedar <i>fuera</i> del cuerpo, como ocurre en una posición de carpa o de arco. Las masas de los segmentos, como porcentaje de la masa corporal (aproximadas), son:</p>
      ${tbl(['segment', "fracción de la masa corporal"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>El salto Fosbury.</b> Un saltador de altura cruza la barra de cabeza, de espaldas a ella, y luego se arquea. La cabeza, los brazos y las piernas cuelgan por debajo de la barra a ambos lados, así que el centro de masa puede pasar <i>por debajo</i> de la barra mientras cada parte del cuerpo pasa por encima. En la figura, al modelar el cuerpo arqueado como un arco, el centro de masa queda ${f(M.COM_BELOW * 100)} cm por debajo de una barra de ${M.FLOP.bar} m en el cruce. El saltador supera una barra más alta que la que alcanza su centro de masa.</p>
      <p><b>Estabilidad.</b> Un cuerpo es más estable cuando su centro de masa es bajo y está sobre una base de apoyo amplia: un luchador se agacha y abre la postura; un velocista en la posición de listos pone el centro de masa muy adelante, cerca del borde de la base, para caer hacia adelante en la salida.</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "El centro de masa bajo la barra",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Colisiones y coeficiente de restitución", sub: "qué tan elástica es una pelota y por qué importa",
    body: `
      <p class="lede">Cuando una pelota golpea el suelo, una raqueta o un bat, parte de su energía cinética se pierde como calor, sonido y deformación. El coeficiente de restitución, <i>e</i>, mide cuánto rebote queda.</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i> va de 0 (perfectamente inelástico: los cuerpos quedan unidos, como en un tacleo) a 1 (perfectamente elástico: no se pierde energía). El reglamento del tenis prueba las pelotas dejándolas caer desde ${M.ITF.drop} cm sobre concreto; deben rebotar entre ${M.ITF.lo} y ${M.ITF.hi} cm, es decir, <i>e</i> entre ${f(M.E_LO, 2)} y ${f(M.E_HI, 2)}. La pelota de la figura rebota ${M.BALL.bounce} cm:</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>Cada rebote alcanza <i>e</i>² = ${f(M.E_BALL ** 2, 2)} de la altura anterior: ${M.BALL.drop}, luego ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm.</p>
      <p><i>e</i> depende de ambas superficies, de la rapidez del impacto y de la temperatura. Una pelota de squash se calienta antes de jugar porque una fría casi no rebota; las canchas de arcilla dan un rebote más lento y alto que el pasto; y las cuerdas de una raqueta, el "punto dulce" de un bat y el núcleo de una pelota de golf están diseñados en torno a cuánta energía devuelven.</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "Los rebotes de una pelota de tenis",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Fricción", sub: "estática y cinética; agarre y deslizamiento",
    body: `
      <p class="lede">La fricción es la fuerza entre dos superficies que se opone a que deslicen una sobre otra. Un atleta la necesita para impulsarse, y a veces quiere la menor posible.</p>
      <p>La fricción estática iguala la fuerza que intenta deslizar las superficies, hasta un límite; una vez que deslizan, la fricción cinética es casi constante y un poco menor:</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>donde <i>R</i> es la reacción normal y μ el coeficiente de fricción de las dos superficies. En la figura, un atleta empuja un trineo de entrenamiento de ${M.SLED.m} kg (coeficientes hipotéticos μ<sub>s</sub> = ${M.SLED.us}, μ<sub>k</sub> = ${M.SLED.uk}). <i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N, por lo que:</p>
      <ul>
        <li>El trineo no se mueve hasta que el empuje alcanza μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N: la fricción estática aumenta con el empuje.</li>
        <li>Una vez que desliza, la fricción baja a μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N. Para mantenerlo en movimiento a rapidez constante, ella solo necesita ese empuje (la primera ley: sin fuerza neta, no hay aceleración).</li>
      </ul>
      <p>La fricción depende de las superficies y de qué tan fuerte se presionan, no del área de contacto. El deporte la modifica en ambos sentidos: los clavos, los tacos, la magnesia y las suelas de hule aumentan μ para tener agarre (un ${SHOE_LABEL} en una cancha seca con μ<sub>s</sub> = ${M.SHOE.us} puede empujar de lado con hasta ${f(M.SHOE_F)} N antes de resbalar), mientras que los esquís se enceran, el hielo del curling se barre y las cuchillas del bobsled se pulen para reducirla.</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "Fricción sobre un trineo",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Trabajo, energía y potencia", sub: "de dónde viene la energía de un salto",
    body: `
      <p class="lede">Se realiza trabajo cuando una fuerza mueve algo en su misma dirección; la potencia es qué tan rápido se realiza el trabajo. El deporte explosivo trata de potencia.</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>Tomemos el salto en cuclillas de la página de la tercera ley: ${M.JUMP.m} kg, ${M.JUMP.F} N de fuerza de reacción del suelo durante ${M.JUMP.push} s. Las caderas suben ${f(M.J_D, 3)} m durante el empuje, así que:</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>En el aire, la energía cinética se convierte en energía potencial y la eleva otros ${f(M.J_H, 2)} m. La potencia media del empuje es ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W, y al despegar (<i>Fv</i>) llega a ${f(M.P_PEAK)} W. El mismo trabajo realizado en la mitad del tiempo duplicaría la potencia: por eso el entrenamiento pliométrico y de levantamiento olímpico busca aplicar la fuerza <i>rápidamente</i>.</p>
      <p>La energía se conserva, pero cambia de forma. Un garrochista corre a unos ${M.VAULT.v} m/s; si toda esa energía cinética se convirtiera en altura, elevaría el centro de masa ${f(M.VAULT_H, 1)} m (v²/2g). Suma la altura del centro de masa al despegar y el impulso contra la parte alta de la garrocha, y así se explica que los garrochistas superen unos 6 m.</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "Energía en un salto",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "Mecánica de fluidos: resistencia del aire", sub: "el aire y el agua resisten el movimiento, cada vez más con la rapidez",
    body: `
      <p class="lede">El aire y el agua son fluidos, y todo lo que se mueve a través de ellos encuentra resistencia. Esa resistencia, el arrastre, es la principal fuerza contra la que lucha un ciclista, un nadador o un esquiador a gran velocidad.</p>
      <p>El arrastre actúa en sentido opuesto al movimiento. Tiene tres formas:</p>
      <ul>
        <li><b>Arrastre superficial (de fricción)</b>: el fluido roza a lo largo de la superficie; se reduce con trajes lisos, piel rasurada y gorros de natación.</li>
        <li><b>Arrastre de forma (de presión)</b>: una estela de baja presión detrás del cuerpo; se reduce con una forma <b>aerodinámica</b> y un área frontal pequeña.</li>
        <li><b>Arrastre de ola</b>: en natación, la energía que se gasta en hacer olas en la superficie; se reduce nadando más profundo después de una salida o un viraje.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ es la densidad del fluido (aire ${M.RHO} kg/m³; el agua, unas 800 veces más), <i>v</i> la rapidez relativa al fluido, <i>C</i><sub>D</sub> el coeficiente de arrastre (la forma) y <i>A</i> el área frontal. El arrastre crece con el <b>cuadrado</b> de la rapidez. Para un ciclista hipotético a ${M.V_RIDE} m/s:</p>
      ${tbl(['position', "C<sub>D</sub>A (m²)", "resistencia (N)", "potencia frente a la resistencia (W)"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>La potencia necesaria es arrastre × rapidez, así que crece con el <b>cubo</b> de la rapidez. Encogerse ahorra ${f(M.P_UP - M.P_TUCK)} W aquí, y por eso los ciclistas se agachan, usan trajes de una pieza y van en grupo: <b>ir a rueda</b> en la estela de otro ciclista reduce mucho el arrastre.</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "La resistencia al avance sobre un ciclista",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "Flotabilidad, sustentación y efecto Magnus", sub: "flotar, volar y curvar el balón",
    body: `
      <p class="lede">Un fluido también puede empujar un cuerpo hacia los lados y hacia arriba. Así flotan los nadadores, planean los discos y se curvan las pelotas con efecto.</p>
      <p><b>Flotabilidad.</b> Un cuerpo en un fluido recibe un empuje hacia arriba igual al peso del fluido que desplaza (principio de Arquímedes). Los pulmones llenos de aire hacen que el nadador flote más alto. La fuerza de flotación actúa a través del <b>centro de flotación</b> (en el pecho) y el peso a través del centro de masa (cerca de las caderas), así que las piernas tienden a hundirse y el cuerpo gira: una razón para patalear con fuerza.</p>
      <p><b>La sustentación</b> actúa en ángulo recto con el flujo. Un disco o una jabalina lanzados con un <b>ángulo de ataque</b> desvían el aire hacia abajo y reciben un empuje hacia arriba (tercera ley), con lo que su vuelo se alarga; los saltadores de esquí abren los esquís en V por la misma razón. La sustentación tiene la misma forma que el arrastre, ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>.</p>
      <p><b>El efecto Magnus.</b> Una pelota que gira arrastra el aire consigo, de modo que el flujo que sale de la pelota se desvía hacia un lado y la pelota es empujada hacia el otro (tercera ley). La pelota es empujada hacia el lado donde su superficie se mueve en el mismo sentido que el aire que pasa. El efecto liftado hace caer una pelota de tenis; el efecto cortado hace subir una pelota de golf; el efecto lateral curva un tiro libre.</p>
      <p>En la figura (vista desde arriba, números hipotéticos) una pelota de ${M.KICK.m} kg es golpeada a ${M.KICK.v} m/s con efecto lateral. Tomando <i>C</i><sub>L</sub> = ${M.KICK.cl}:</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>En los ${f(M.K_T, 1)} s que tarda la pelota en recorrer ${M.KICK.dist} m, eso la desvía ½<i>at</i>² = ${f(M.K_BEND, 1)} m: golpeada por fuera de la barrera, se curva de regreso hacia la portería, donde sin efecto habría fallado.</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "El efecto Magnus en un tiro libre",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "Análisis del movimiento", sub: "fases, análisis de video y plataformas de fuerza",
    body: `
      <p class="lede">Los biomecánicos dividen una habilidad en fases, miden cada una y comparan al atleta con un modelo de buena técnica. Dos herramientas hacen casi toda la medición: el video y las plataformas de fuerza.</p>
      <p><b>Fases.</b> La mayoría de las habilidades se dividen en <b>preparación</b> (el balanceo hacia atrás, la carrera de impulso, el hundimiento antes de un salto), <b>ejecución</b> (la acción en sí) y <b>recuperación</b> (la continuación del movimiento, la caída). Analizarlas por separado muestra dónde se produce la fuerza y dónde se pierde.</p>
      <p><b>El análisis de video</b> filma el movimiento, a menudo con marcadores en las articulaciones, y mide ángulos, desplazamientos y velocidades cuadro por cuadro. La tasa de cuadros lo limita: a ${M.FPS[0]} cuadros por segundo un velocista a ${M.SPRINT.vmax} m/s se mueve ${f(100 * M.FRAME_MOVE[0])} cm entre cuadros; a ${M.FPS[1]} cuadros por segundo, ${f(100 * M.FRAME_MOVE[1], 1)} cm. Una cámara da datos en dos dimensiones, en un plano; varias dan tres.</p>
      <p><b>Las plataformas de fuerza</b> miden la fuerza de reacción del suelo muchas veces por segundo. La figura es un salto con contramovimiento de una atleta hipotética de ${M.CMJ.m} kg, con la fuerza en pesos corporales:</p>
      ${tbl(['phase', "desde (s)", "hasta (s)"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>Por debajo de la línea del peso corporal acelera hacia abajo; por encima, hacia arriba. Sumar (F − W) × Δt desde el inicio da el impulso neto, y dividirlo entre la masa da la velocidad de despegue: ${f(M.CMJ_V, 2)} m/s, así que la altura del salto es ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm y el vuelo dura ${f(M.CMJ_FT, 2)} s. La fuerza máxima fue de ${f(M.PEAK_BW, 1)} veces el peso corporal.</p>
      <p>Los entrenadores usan los mismos datos para detectar asimetrías entre las piernas, seguir la fatiga y juzgar si un atleta está listo para volver tras una lesión.</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "El registro de una plataforma de fuerza",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "Cada tramo de la carrera es un vector: una magnitud y una dirección. Sumados punta con cola dan el desplazamiento.", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "Distancia: la longitud de la trayectoria, un escalar.", facts: () => [["todo el recorrido", `${M.DIST} m`], ["rapidez promedio", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "Desplazamiento: del inicio al final en línea recta, un vector.", facts: () => [["todo el recorrido", `${M.DISP} m al norte`], ["velocidad media", `${f(M.VEL_AVG, 1)} m/s al norte`]] },
  runner: { text: "El extremo, visto desde arriba (hipotético).", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "La pista de 100 m, marcada cada 10 m; los tiempos parciales aparecen al pasar cada marca.", facts: () => [["primeros 10 m", `${f(M.SPLITS[0].split, 2)} s`], ["últimos 10 m", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "Un velocista de élite hipotético: v = vmax(1 − e^(−t/τ)).", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "Velocidad contra tiempo: la pendiente es la aceleración, el área es la distancia recorrida.", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "La pista empuja hacia arriba (reacción normal) y hacia adelante (fricción sobre los clavos).", facts: () => [["reacción normal", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `La velocista, ${M.SPRINT.m} kg.`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "determinada por su masa"]] },
  netforce: { text: "La fuerza hacia adelante no equilibrada. F = ma: disminuye al acercarse a la rapidez máxima.", facts: () => [["al inicio", `${f(M.F_START)} N`], [`tras ${M.T_1S} s`, `${f(M.F_1S)} N`], [`tras ${M.T_4S} s`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "El peso y la reacción normal: están equilibrados, así que no hay aceleración vertical.", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "Su velocidad, que crece mientras actúa una fuerza neta.", facts: () => [["velocidad máxima", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "El suelo: empuja al atleta de vuelta exactamente con la misma fuerza con que él lo empuja.", facts: jf },
  jumper: { text: `Un atleta de ${M.JUMP.m} kg haciendo un salto desde sentadilla (números hipotéticos).`, facts: () => [['weight', `${f(M.J_W)} N`], ["altura del salto", `${f(M.J_H, 2)} m`]] },
  grf: { text: "Fuerza de reacción del suelo: el suelo sobre el atleta. Por encima del peso corporal, ella acelera hacia arriba.", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "El empuje del atleta sobre el suelo: igual y opuesto a la fuerza de reacción del suelo, y actúa sobre el suelo.", facts: s => [['now', `${f(jump(s).F)} N, hacia abajo`]] },
  jweight: { text: "Peso: la atracción de la Tierra sobre el atleta, constante.", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "Una caída con las piernas rígidas detiene el cuerpo en poco tiempo, así que la fuerza es grande.", facts: () => [['time', `${M.DROP.stiff} s`], ["fuerza extra media", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "Una caída suave flexiona las articulaciones y reparte el mismo impulso en más tiempo.", facts: () => [['time', `${M.DROP.soft} s`], ["fuerza extra media", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "El lanzador: todo el vuelo del peso queda fijado en el momento de soltarlo.", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "La trayectoria del vuelo, una parábola. Los puntos a tiempos iguales quedan igualmente espaciados en horizontal.", facts: () => [['range', `${f(M.S_R, 2)} m`], ["tiempo de vuelo", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `El peso de ${M.SHOT.m} kg.`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `${f(p.x, 1)} m de largo, ${f(Math.max(p.y, 0), 1)} m de alto`]]; } },
  svel: { text: "La velocidad y sus partes horizontal y vertical.", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s (constante)`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "El peso, la única fuerza en el vuelo: cambia la velocidad vertical en 9.81 m/s cada segundo.", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s² hacia abajo`]] },
  ghosts: { text: "El mismo lanzamiento soltado a 30° y a 45°.", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "Si se suelta por encima del suelo, el mejor ángulo es menor de 45°.", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "El ángulo de lanzamiento variando; la rapidez y la altura se mantienen.", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "La barra, vista de frente.", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "El cuerpo arqueado: la cabeza y las piernas cuelgan por debajo del listón a ambos lados.", facts: () => [["modelado como", "un arco"]] },
  center: { text: "El centro de masa: sigue una parábola en el vuelo, y aquí pasa por debajo del listón.", facts: () => [["en el cruce", `${f(M.COM_Y, 2)} m arriba`], ["debajo de la barra por", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "De pie, el centro de masa está cerca de las caderas.", facts: () => [['about', "55 % de la estatura"]] },
  ruler: { text: "La prueba de rebote para pelotas de tenis: se dejan caer sobre concreto y se mide hasta la parte inferior de la pelota.", facts: () => [['drop', `${M.ITF.drop} cm`], ["rebote permitido", `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: "La pelota: cada rebote devuelve solo una parte de su rapidez.", facts: () => [['e', f(M.E_BALL, 2)], ["rapidez de entrada, de salida", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "Altura contra tiempo: cada rebote alcanza e² del anterior.", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "La superficie; junto con la base del trineo determina μ.", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `Un trineo de ${M.SLED.m} kg.`, facts: () => [["reacción normal", `${f(M.SLED_R)} N`]] },
  push: { text: "El empuje del atleta.", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "Fricción: igual al empuje mientras es estática, y luego el valor cinético mientras se desliza.", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "El límite estático y la fricción cinética.", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "El salto con sentadilla de la página de la tercera ley.", facts: () => [["rapidez de despegue", `${f(M.J_V, 2)} m/s`], ["distancia de empuje", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "Trabajo realizado por la fuerza de reacción del suelo: fuerza × distancia.", facts: () => [['work', `${f(M.W_PUSH)} J`], ["potencia media", `${f(M.P_AVG)} W`]] },
  ke: { text: "Energía cinética: ½mv².", facts: () => [["en el despegue", `${f(M.KE_TO)} J`]] },
  pe: { text: "Energía potencial ganada desde el fondo de la sentadilla: mgh.", facts: () => [["en el despegue", `${f(M.PE_PUSH)} J`], ["en el punto más alto", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "El ciclista agachado: menor área frontal, menor C<sub>D</sub>A.", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "La bicicleta; sus ruedas y bielas giran según la rapidez.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "Arrastre, agachado: ½ρv²C<sub>D</sub>A. Duplicar la rapidez lo cuadruplica.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "El mismo ciclista, sentado erguido.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "Velocidad: la rapidez a través del aire en calma.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "La barrera defensiva.", facts: () => [['distance', `${M.WALL} m`], ["el balón la pasa", `${f(-M.K_WALL_Y, 1)} m hacia un lado`]] },
  goal: { text: "La portería.", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "Sin efecto, la pelota volaría recta en la dirección de su lanzamiento.", facts: () => [["se desvía de la meta por", `${f(M.K_BEND, 1)} m desde el centro`]] },
  kick: { text: "El balón que gira y su trayectoria curva.", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "La fuerza de Magnus, en ángulo recto con la trayectoria, hacia el lado cuya superficie se mueve con el aire que pasa.", facts: () => [['force', `${f(M.K_F, 2)} N`], ["aceleración lateral", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "La velocidad del balón.", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "Una plataforma de fuerza: galgas extensiométricas o sensores piezoeléctricos bajo una placa rígida.", facts: () => [['measures', "fuerza de reacción del suelo"]] },
  cmjumper: { text: `Un atleta de ${M.CMJ.m} kg, salto con contramovimiento (registro hipotético).`, facts: () => [["altura del salto", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "Fuerza contra tiempo. El área por encima del peso corporal, menos el área por debajo, es el impulso neto.", facts: () => [["velocidad de despegue", `${f(M.CMJ_V, 2)} m/s`], ["tiempo de vuelo", `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × peso corporal`]] },
  bodyweight: { text: "La línea del peso corporal.", facts: () => [["peso corporal", `${f(M.CMJ_W)} N`]] },
};

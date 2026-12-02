// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Fuerzas e imanes", sub: "empujes, jalones, equilibrio e imanes",
    body: `
      <p class="lede">Una <b>fuerza</b> es un empujón o un jalón. Las fuerzas ponen las cosas en movimiento, las detienen, las aceleran, las frenan y las hacen girar.</p>
      <p>En la figura, dos equipos jalan una cuerda. Mientras los jalones son iguales, la cuerda se queda quieta. Cuando un quinto niño se une a un lado, la cuerda se mueve hacia ese lado.</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "Un jalón de cuerda",
  },
  {
    kicker: "1.1 · Grado 3", title: "Empujones y jalones", sub: "toda fuerza tiene una intensidad y una dirección",
    body: `
      <p class="lede">Toda fuerza tiene una <b>intensidad</b> y una <b>dirección</b>. La dibujamos como una flecha: la flecha apunta hacia donde va la fuerza, y una flecha más larga significa una fuerza más fuerte.</p>
      <p>La pelota rueda en línea recta. Nada la desvía hasta que llega un empujón desde un lado. El empujón cambia su <b>dirección</b>, y la pelota sigue rodando a unos ${M.TURN}°.</p>
      <p>Un empujón en la misma dirección en que se mueve la pelota la aceleraría. Un empujón contra su movimiento la frenaría o la detendría.</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "Un empujón desvía una pelota que rueda",
  },
  {
    kicker: "1.2 · Grado 3", title: "Fuerzas equilibradas y desequilibradas", sub: "los jalones iguales se cancelan; los jalones desiguales mueven las cosas",
    body: `
      <p class="lede">Cuando las fuerzas sobre un objeto son iguales y opuestas, están <b>equilibradas</b>. El objeto no empieza a moverse.</p>
      <p>Aquí cada niño jala con la misma fuerza. ${M.LEFT} jalan a la izquierda y ${M.RIGHT} jalan a la derecha: equilibradas, y la bandera se queda sobre la línea del centro.</p>
      <p>Luego un quinto niño se une al equipo de la derecha. Ahora ${M.RIGHT2} jalan a la derecha y solo ${M.LEFT} jalan a la izquierda. Las fuerzas están <b>desequilibradas</b>, así que la cuerda se mueve hacia la derecha.</p>
      <p>Un libro sobre una mesa también tiene fuerzas equilibradas: la gravedad lo jala hacia abajo, y la mesa lo empuja hacia arriba con la misma fuerza.</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "Cuatro contra cuatro, luego cuatro contra cinco",
  },
  {
    kicker: '1.3 · Grade 3', title: "Movimiento con un patrón", sub: "cuando un movimiento se repite, puedes predecirlo",
    body: `
      <p class="lede">Algunos movimientos se repiten en un <b>patrón</b>. Si puedes ver el patrón, puedes predecir lo que sigue.</p>
      <p>Un columpio de una cadena de unos ${M.LEN} metro de largo va y viene más o menos una vez cada ${M.PERIOD} segundos. Se frena en cada extremo, se detiene un momento y regresa.</p>
      <p>Así que puedes predecir: ${M.PREDICT_N} vaivenes tardan unos ${M.PREDICT_T} segundos. Otros patrones que puedes predecir: una pelota que baja por una rampa, un sube y baja, un trompo que gira.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "Un columpio que mantiene su ritmo",
  },
  {
    kicker: '1.4 · Grade 3', title: "Imanes y electricidad estática", sub: "fuerzas que actúan sin tocar",
    body: `
      <p class="lede">Un <b>imán</b> atrae al hierro y al acero sin tocarlos. No atrae la madera, el plástico, el papel, el vidrio ni el aluminio.</p>
      <p>Todo imán tiene un <b>polo norte</b> y un <b>polo sur</b>. Los polos opuestos se <b>atraen</b> (se jalan). Los polos iguales se <b>repelen</b> (se empujan). En la figura, el imán libre se desliza hacia el otro, se le da la vuelta y es empujado lejos.</p>
      <p>La fuerza es mayor cuando los imanes están más cerca. Un grupo probó un imán a través de montones de papel (resultados inventados):</p>
      ${rows(['gap', "clips sostenidos"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p>La <b>electricidad estática</b> también actúa sin tocar. Si frotas un globo en tu cabello, el globo atrae tu cabello hacia él.</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "Dos imanes de barra",
  },
  {
    kicker: "1.5 · 3.er grado", title: "Resolver un problema con imanes", sub: "criterios, restricciones y pruebas",
    body: `
      <p class="lede">Los ingenieros resuelven problemas. Primero enumeran los <b>criterios</b> (lo que el diseño debe hacer) y las <b>restricciones</b> (los límites, como el costo o los materiales).</p>
      <p>Problema: la puerta de un gabinete se sigue abriendo sola. Un grupo planea un cierre magnético (números inventados).</p>
      <ul class="rules">
        <li>Criterios: lo bastante fuerte para mantener la puerta cerrada (sostiene al menos ${M.NEED.min} clips), pero fácil de abrir para un niño (sostiene no más de ${M.NEED.max}).</li>
        <li>Restricción: cuesta no más de $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'magnet', "clips sostenidos", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>Prueban cada diseño de la misma manera. Solo el diseño ${M.BEST} cumple todos los criterios y la restricción.</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "Un cierre magnético",
  },
];

export const PLATES = {
  floor1: { text: "El suelo, con una línea que marca el centro.", facts: () => [] },
  rope1: { text: "La cuerda. Su bandera roja muestra hacia dónde se mueve.", facts: s => [['moved', `${M.shift(s.c).toFixed(1)} m a la derecha`]] },
  left1: { text: `${M.LEFT} niños jalando a la izquierda, cada uno con la misma fuerza.`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "El equipo de la derecha. El niño rojo se une a la mitad.", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "Los dos jalones como flechas. Las flechas iguales están equilibradas. Aparece una flecha roja cuando un lado es más fuerte.", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "Un piso plano. Nada en él desvía la pelota.", facts: () => [] },
  ball2: { text: "La pelota sigue rodando recto hasta que una fuerza cambia su movimiento.", facts: () => [["desviada por el empujón", `${M.TURN}°`]] },
  path2: { text: "Su trayectoria: una línea recta, una curva donde llegó el empujón, y luego otra línea recta.", facts: () => [] },
  push2: { text: "El empujón, desde un lado. Su dirección determina hacia dónde se desvía la pelota.", facts: () => [] },
  motion2: { text: "La flecha azul muestra hacia dónde se mueve la pelota.", facts: () => [] },
  frame3: { text: "El armazón del columpio mantiene quieta la parte de arriba de la cadena.", facts: () => [] },
  bob3: { text: `Un columpio de cadena de ${M.LEN} m. Mantiene el mismo ritmo cada vez.`, facts: s => [["un vaivén", `unos ${M.PERIOD} s`], ["oscilaciones hasta ahora", String(M.swingsDone(s.c))]] },
  ends3: { text: "Los dos extremos del vaivén. Se detiene un momento en cada uno.", facts: () => [["separado de la vertical", `${M.AMP}°`]] },
  table4: { text: "Una mesa lisa, para que el imán pueda deslizarse.", facts: () => [] },
  magA4: { text: "Un imán de barra sujeto. Su polo norte (rojo) mira a la derecha.", facts: () => [] },
  magB4: { text: "Un imán libre para deslizarse. El sur mira al norte: es atraído. Al darle la vuelta, el norte mira al norte: es empujado lejos.", facts: s => [["polos enfrentados", M.attracts(s.c) ? "S y N" : "N y N"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "La fuerza magnética sobre el imán libre. Es mayor cuando los imanes están más cerca.", facts: () => M.CLIPS.map(([cm, n]) => [`separación de ${cm} cm`, `${n} clips`]) },
  cabinet5: { text: "Un gabinete cuya puerta no se quedaba cerrada.", facts: () => [] },
  magnet5: { text: `El imán del cierre, diseño ${M.BEST}: lo bastante fuerte para sostener la puerta, fácil de abrir.`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["clips sostenidos", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "La puerta. Una placa de acero en su borde es atraída por el imán.", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};

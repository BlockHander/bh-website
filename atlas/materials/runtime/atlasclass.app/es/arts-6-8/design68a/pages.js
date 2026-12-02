// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Elementos y principios del diseño", sub: "las partes de una obra de arte y cómo están dispuestas",
    body: `
      <p class="lede">Toda obra de arte, desde una pintura rupestre hasta el cartel de un videojuego, está hecha con las mismas pocas partes. Los artistas las llaman los <b>elementos del arte</b>.</p>
      ${dl(M.ELEMENTS)}
      <p>Los <b>principios del diseño</b> son las maneras en que un artista organiza esos elementos: qué hacer que resalte, qué repetir, dónde poner el peso. Este capítulo recorre cinco de ellos por turnos: énfasis, unidad y variedad, contraste, equilibrio y proporción.</p>
      <p>Conocer las palabras sirve para dos cosas. Cuando haces arte, puedes planear con intención. Cuando miras arte, puedes explicar lo que ves y por qué funciona.</p>`,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "Los siete elementos",
  },
  {
    kicker: '1.1', title: "Énfasis", sub: "el punto focal: lo que el ojo ve primero",
    body: `
      <p class="lede">El <b>énfasis</b> hace que una parte de una obra resalte. Esa parte es el <b>punto focal</b>.</p>
      <p>El ojo va primero a lo que es <b>diferente</b>. En la figura, ${M.CELLS - 1} discos son iguales y uno no. Se vuelve diferente de tres maneras, una tras otra:</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>Los pintores hacen lo mismo con la luz, el color y la ubicación. El punto focal suele ponerse un poco fuera del centro, a un tercio del camino, donde se siente menos rígido que en el centro exacto.</p>
      <p>Un solo punto focal es claro. Cinco cosas que gritan por atención significan que ninguna gana.</p>`,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "Un disco convertido en punto focal",
  },
  {
    kicker: '1.2', title: "Unidad y variedad", sub: "pertenecer juntas y seguir siendo interesante",
    body: `
      <p class="lede">La <b>unidad</b> es la sensación de que todas las partes de una obra pertenecen juntas. La <b>variedad</b> es el uso de diferencias para mantenerla interesante.</p>
      <p>La figura repite un motivo, un cuadrado, ${M.MOTIFS} veces. Todos iguales, hay unidad pero resulta aburrido. Luego los cuadrados cambian de tamaño, giran y uno cambia de color. Aun así se leen como una sola familia, porque comparten una forma.</p>
      <p>Maneras de lograr unidad: repetir una forma, un color o una línea; mantener una paleta limitada; alinear las cosas. Maneras de agregar variedad: cambiar el tamaño, la dirección, el color o la textura.</p>
      <p>Demasiada unidad aburre; demasiada variedad es caos. La mayoría de las obras fuertes están en un punto medio.</p>`,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "Un motivo, igual y luego variado",
  },
  {
    kicker: '1.3', title: "Contraste", sub: "diferencias fuertes, una junto a otra",
    body: `
      <p class="lede">El <b>contraste</b> es una diferencia fuerte entre dos cosas puestas una junto a otra: claro y oscuro, grande y pequeño, rugoso y liso, cálido y frío.</p>
      <p>El contraste de valor es el más fuerte. Una <b>escala de valor</b> va del blanco al negro por pasos; esta tiene ${M.STEPS}. El cuadrado negro de la figura se queda negro mientras el fondo que tiene detrás pasa del blanco al negro.</p>
      <p>Sobre un fondo blanco, el cuadrado está a ${M.contrastOf(0, M.FIG_STEP)} pasos de distancia y resalta. Sobre un fondo negro, está a ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} pasos de distancia y desaparece.</p>
      <p>Por eso los artistas revisan primero el valor: entrecierra los ojos frente a una imagen, y las partes con más contraste son donde se posa la mirada.</p>`,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "Un cuadrado negro sobre un fondo que cambia",
  },
  {
    kicker: '1.4', title: "Balanza", sub: "simétrico y asimétrico",
    body: `
      <p class="lede">El <b>equilibrio</b> es cómo se reparte el peso visual en una obra, para que ningún lado parezca que se va a caer.</p>
      <p>El equilibrio <b>simétrico</b> refleja un lado en el otro, como una mariposa: dos formas del mismo peso, a la misma distancia del centro. Se siente tranquilo y formal.</p>
      <p>El equilibrio <b>asimétrico</b> usa cosas distintas que aun así se sienten parejas, como un sube y baja. Una forma pequeña y oscura tiene más peso visual del que sugiere su tamaño, así que puede equilibrar una forma grande y clara si está más lejos del centro. En la figura, ${M.ASYM.big.w} × ${M.ASYM.big.d} de un lado y ${M.ASYM.small.w} × ${M.ASYM.small.d} del otro dan los dos ${M.torque(M.ASYM.big)}.</p>
      <p>Los valores oscuros, los colores brillantes, el detalle y el aislamiento suman peso visual. El equilibrio asimétrico suele sentirse más animado.</p>`,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "Un sube y baja de peso visual",
  },
  {
    kicker: '1.5', title: "Proporción y escala", sub: "una parte frente a otra, y el tamaño frente al mundo",
    body: `
      <p class="lede">La <b>proporción</b> es el tamaño de una parte comparado con otra, o con el todo. La <b>escala</b> es el tamaño de una cosa comparado con lo que esperamos, o con el cuerpo humano.</p>
      <p>Los artistas miden el cuerpo con su propia cabeza. Una figura adulta mide unas <b>${M.HEADS} cabezas</b> de altura (las personas reales varían de más o menos 7 a 8). Los ojos están más o menos a la <b>mitad</b> de la cabeza, más abajo de donde los dibujan la mayoría de los principiantes.</p>
      <p>Romper la proporción a propósito también es una herramienta. Una caricatura le da a un personaje una cabeza enorme para que parezca joven o gracioso. Una escultura gigante de un objeto cotidiano, como una cuchara del tamaño de un puente, nos sorprende por su escala.</p>`,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "Una figura de 7½ cabezas de altura",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "elemento del arte"]] }])),
  grid: { text: `${M.CELLS - 1} discos, todos iguales. Ser iguales es lo que deja que un disco diferente resalte.`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "igual"], ['value', 'dark']] },
  focal: { text: "El punto focal: el disco que es diferente.", facts: s => [["se vuelve diferente por", M.WAYS[M.emphAt(s).k][0]], ['place', "fuera del centro"]] },
  motif: { text: `Un cuadrado repetido ${M.MOTIFS} veces. La repetición es la manera más sencilla de lograr unidad.`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "Una loseta cambia de color pero conserva su forma: variedad dentro de una familia unificada.", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `Una escala de valor de ${M.STEPS} pasos, del blanco al negro.`, facts: () => [['steps', `${M.STEPS}`], ['ends', "blanco y negro"]] },
  ground: { text: "El fondo pasa del blanco al negro y de vuelta.", facts: s => [["paso del fondo", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "Un cuadrado negro. Cuánto resalta depende del fondo que tiene detrás.", facts: s => [["su paso", `${M.FIG_STEP}`], ["pasos de distancia", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "El centro de la imagen, dibujado como el punto de apoyo de un sube y baja.", facts: () => [["nivelada cuando", "peso × distancia coinciden"]] },
  left: { text: "El lado izquierdo: en la composición asimétrica, una forma grande y clara cerca del centro.", facts: () => [["peso × distancia", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "El lado derecho: una forma pequeña y oscura lejos del centro.", facts: () => [["peso × distancia", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `Una figura adulta de pie, de unas ${M.HEADS} cabezas de altura.`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "a la mitad de la cabeza"]] },
  heads: { text: "La cabeza como regla: apila cabezas junto a la figura para revisar sus proporciones.", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};

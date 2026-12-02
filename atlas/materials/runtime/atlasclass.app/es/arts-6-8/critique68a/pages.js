// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "La ola: una maqueta de papel de la composición del grabado, simplificada.", facts: () => [['color', "Azul de Prusia"], ['shape', "una cresta que se riza con espuma como garras"]] };
const boats = { text: `${M.BOATS} botes largos y angostos, remados con fuerza entre las olas.`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "El monte Fuji: el tema de toda la serie, y lo más pequeño de la imagen.", facts: () => [["tamaño en la imagen", 'small'], ['place', "centro, debajo de la curva de la ola"]] };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "El arte a través de las culturas y el tiempo", sub: "cómo mirar, comentar y juzgar cualquier obra de arte",
    body: `
      <p class="lede">En todas las culturas y en todas las épocas la gente ha hecho arte. Mirarlo con atención y poner en palabras lo que ves es una habilidad que se puede aprender.</p>
      <p>Los críticos de arte suelen trabajar en cuatro pasos, siempre en este orden:</p>
      ${tbl(['step', "la pregunta", "qué haces"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>El orden importa. Si juzgas primero (“no me gusta”), dejas de mirar. Describir y analizar primero te da evidencia, así que tu juicio es más que una sensación.</p>
      <p>Este capítulo recorre los cuatro pasos con un famoso grabado de Japón y luego lo pone junto a arte de otros lugares y épocas.</p>`,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "Los cuatro pasos",
  },
  {
    kicker: '4.1', title: "Describir", sub: "lo que hay, y nada más",
    body: `
      <p class="lede">La obra: <b>${W.title}</b>, a menudo llamada <b>${W.nick}</b>, de ${W.artist}, ${W.date}.</p>
      <p>Para <b>describir</b>, anota solo lo que cualquiera podría ver. Todavía no hay opiniones.</p>
      ${tbl(["lo que ves", 'details'], M.SEE)}
      <p>Fíjate en el tamaño: unos ${W.cm[0]} por ${W.cm[1]} cm, más grande que una hoja de cuaderno. Se hizo para imprimirse muchas veces y venderse barato, no para colgarse solo en un museo.</p>
      <p>La figura es una maqueta de papel simplificada de la composición del grabado, no el grabado mismo.</p>`,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "La gran ola, como maqueta de papel",
  },
  {
    kicker: '4.2', title: "Analizar", sub: "cómo se usan los elementos y principios",
    body: `
      <p class="lede">Para <b>analizar</b>, explica cómo está organizada la obra, usando las palabras del capítulo 1.</p>
      <ul class="rules"><li><b>Movimiento:</b> el ojo sube por la ola, rodea la curva como una garra y baja hasta el Fuji.</li><li><b>Escala y contraste:</b> la ola enorme frente a las barcas diminutas y la montaña diminuta.</li><li><b>Énfasis:</b> el Fuji es pequeño, pero está cerca del centro, enmarcado en el hueco bajo la curva.</li><li><b>Repetición:</b> la olita de enfrente tiene una cima con la forma del Fuji, un eco que une a las dos.</li><li><b>Color:</b> una paleta limitada de azules, que unifica la imagen.</li></ul>
      <p>Cada punto nombra un elemento o principio y dice dónde está. Eso lo vuelve análisis y no solo que te guste o no te guste.</p>`,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "El camino que sigue la mirada",
  },
  {
    kicker: '4.3', title: "Interpretar", sub: "el significado y el contexto que lo explica",
    body: `
      <p class="lede">Para <b>interpretar</b>, di qué significa la obra o cómo se siente, y respáldalo con evidencia de los dos primeros pasos.</p>
      <p>Una interpretación: el mar es enorme y peligroso, las personas en las barcas son pequeñas y luchan, y el Fuji se queda tranquilo y quieto más allá de todo. El poder de la naturaleza, frente a algo que dura.</p>
      <p>El <b>contexto</b>, los datos sobre cuándo, dónde y por qué se hizo, puede reforzar una interpretación. Pero solo algunos datos son <b>relevantes</b>:</p>
      ${tbl(['fact', "¿ayuda a explicarla?"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>Hokusai tenía unos ${M.AGE[0]} años cuando la hizo, y vivía en ${W.place}.</p>`,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "Clasificar el contexto relevante",
  },
  {
    kicker: '4.4', title: "Juzgar", sub: "un juicio respaldado por criterios",
    body: `
      <p class="lede">Para <b>juzgar</b>, decide si la obra logra su propósito y di por qué. Los buenos juicios usan <b>criterios</b>: los estándares con los que mides.</p>
      ${tbl(['criterion', "la pregunta"], [['composition', "¿Las partes trabajan juntas para guiar la mirada?"], ['craftsmanship', "¿Está hecha con habilidad y cuidado?"], ['expression', "¿Te hace sentir o pensar algo?"], ['originality', "¿Es una idea nueva o una manera nueva de mostrar una idea?"]])}
      <p>Las barras muestran las calificaciones de un espectador, sobre ${M.MAXR}, como ejemplo; otro espectador podría darle otro peso a las cosas. Lo que hace sólido un juicio no es la calificación, sino que cada una apunta de vuelta a la evidencia.</p>
      <p>Puedes juzgar tu propio trabajo de la misma manera, y así es como los artistas lo corrigen.</p>`,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "Cuatro criterios, calificados",
  },
  {
    kicker: '4.5', title: "A través de las culturas y el tiempo", sub: "lo que el arte nos dice de las personas que lo hicieron",
    body: `
      <p class="lede">El arte muestra cómo vivía la gente y qué valoraba. Los mismos cuatro pasos sirven para el arte de cualquier lugar y época.</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>La línea del tiempo las pone en orden, de la más antigua a la más reciente. No está a escala: solo la distancia de Lascaux a la pirámide es de más de 12,000 años.</p>
      <p>Cada obra responde a necesidades distintas: una tumba para un gobernante, un templo para una diosa, un grabado que cualquiera podía comprar. Preguntar “¿quién hizo esto, y para quién?” es parte de interpretarlo. El arte también viaja: los grabados japoneses como ${W.nick} fueron coleccionados por pintores europeos a finales de los años 1800, y Vincent van Gogh copió algunos.</p>`,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "Una línea del tiempo de obras",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `Paso ${i + 1}, ${k}: ${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "El camino que sigue la mirada, marcado por la curva de la ola.", facts: () => [['from', "el pie izquierdo de la ola"], ['to', "Monte Fuji"]] },
  frame: { text: "El hueco bajo la curva funciona como un marco alrededor del Fuji.", facts: () => [['frames', "Monte Fuji"]] },
  trays: { text: "Dos charolas: el contexto que ayuda a explicar el significado y el que no.", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["no es relevante", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "Datos sobre la obra, clasificados uno por uno.", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `Cuatro criterios, cada uno en una escala sobre ${M.MAXR}.`, facts: () => M.CRITERIA.map(([n]) => [n, `sobre ${M.MAXR}`]) },
  ratings: { text: "Las calificaciones de un espectador, como ejemplo de un juicio con criterios.", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "Una línea del tiempo desde hace unos 17,000 años hasta 1889, en orden pero no a escala.", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "Seis obras de seis culturas.", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};

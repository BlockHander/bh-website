// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper”, fábula de Esopo, adaptada para Atlas");

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Leer cuentos", sub: "personajes, trama, tema y punto de vista",
    body: `
      <p class="lede">Un cuento tiene personajes, un problema y sucesos que van subiendo hasta un punto de giro. Debajo de todo hay un mensaje sobre la vida: el tema.</p>
      ${FABLE}
      <p>La figura es la <b>trama</b> (plot) de este cuento, dibujada como una montaña. Cada bloque es una parte, y cuanto más alto es el bloque, más tensión tiene el cuento en ese punto.</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "Una montaña del cuento",
  },
  {
    kicker: "2.1 · Grados 3–5", title: "Personajes", sub: "lo que hacen y dicen muestra cómo son",
    body: `
      <p class="lede">Los <b>rasgos</b> (traits) de un personaje son cómo es por dentro: valiente, egoísta, curioso. Los escritores casi nunca te lo dicen. Te lo muestran.</p>
      <p>Fíjate en tres tipos de evidencia: lo que un personaje <b>hace</b>, lo que <b>dice</b> y lo que <b>piensa o siente</b>.</p>
      ${rows(['evidence', "del cuento"], M.TRAIT.evidence)}
      <p>Las tres apuntan al mismo lado: Hormiga es <b>${M.TRAIT.trait}</b>. Saltamontes ${M.OTHER.evidence[0]} y pregunta: ${M.OTHER.evidence[1]} Él es <b>${M.OTHER.trait}</b>.</p>
      <p>Luego pregunta <b>por qué</b> actúa un personaje (su motivo) y cómo sus acciones hacen avanzar el cuento. La decisión de Saltamontes de cantar todo el verano es lo que lo deja con hambre en invierno.</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "La evidencia construye un personaje",
  },
  {
    kicker: "2.2 · Grados 3–5", title: "Trama", sub: "cómo se van construyendo los sucesos",
    body: `
      <p class="lede">La <b>trama</b> es la cadena de sucesos de un cuento. Cada suceso lleva al siguiente.</p>
      ${rows(['part', "en la fábula"], M.PLOT.map(([a, b]) => [a, b]))}
      <p>El <b>clímax</b> (climax) es el punto de giro, el momento de mayor tensión. Aquí es el invierno, cuando Saltamontes no tiene nada que comer. Después, el cuento se va calmando hasta la <b>resolución</b> (resolution), donde se resuelve el problema.</p>
      <p>Los cuentos más largos se dividen en <b>capítulos</b>. Cada capítulo se apoya en los anteriores, igual que cada bloque se apoya en el último.</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "La trama, parte por parte",
  },
  {
    kicker: "2.3 · Grados 3–5", title: "Tema y resumen", sub: "la lección debajo de los sucesos",
    body: `
      <p class="lede">El <b>tema</b> (theme) es el mensaje sobre la vida que enseña un cuento. El <b>asunto</b> (topic) es solo de qué trata.</p>
      <p>El asunto aquí es ${M.TOPIC}. El tema es una oración completa: <b>${M.THEME}</b></p>
      <p>Para encontrar un tema, mira los detalles clave y pregunta a qué lección llevan. En la figura, tres detalles sostienen el tema como pilares:</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>Un <b>resumen</b> (summary) cuenta los sucesos más importantes en pocas oraciones, en orden, con tus propias palabras y sin tu opinión:</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "Un tema sostenido por detalles",
  },
  {
    kicker: "2.4 · Grados 3–5", title: "Punto de vista", sub: "quién cuenta el cuento",
    body: `
      <p class="lede">El <b>narrador</b> es la voz que cuenta el cuento. El <b>punto de vista</b> del narrador determina lo que llegas a saber.</p>
      <ul class="rules">
        <li><b>Primera persona</b>: el narrador es un personaje del cuento y dice <i>I</i> y <i>me</i> (yo, me). Solo sabes lo que ese personaje sabe y siente.</li>
        <li><b>Tercera persona</b>: el narrador está fuera del cuento y dice <i>he</i>, <i>she</i> y <i>they</i> (él, ella, ellos). El narrador puede mostrar a muchos personajes.</li>
      </ul>
      ${story([M.THIRD], "tercera persona")}
      ${story([M.FIRST], "el mismo momento en primera persona, contado por Saltamontes (escrito para Atlas)")}
      <p>Si lo cuenta Saltamontes, su decisión suena sensata. Por eso el lector debe preguntarse: ¿de quién es este punto de vista? Tu propio punto de vista puede ser distinto del de un narrador o del de un personaje.</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "Un narrador afuera y luego adentro",
  },
  {
    kicker: "2.5 · Grados 3–5", title: "Inferencias y evidencia", sub: "leer entre líneas",
    body: `
      <p class="lede">Una <b>inferencia</b> (inference) es una suposición inteligente. La haces con las pistas del texto más lo que ya sabes.</p>
      ${story([M.INFER.text], "escrito para Atlas")}
      <p>El texto nunca dice que el perro está perdido. Pero las pistas (${M.INFER.clues.join(', ')}) más lo que sabes (${M.INFER.know}) suman: <b>${M.INFER.then}</b></p>
      <p>Cuando respondas una pregunta sobre un cuento, respáldala. <b>Cita</b> las palabras exactas entre comillas, o señala el detalle, y explica cómo apoya tu respuesta.</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "Pistas más lo que sabes",
  },
  {
    kicker: "2.6 · Grados 3–5", title: "Comparar cuentos", sub: "parecidos y diferentes",
    body: `
      <p class="lede">Dos cuentos muy distintos pueden compartir el mismo tema. Compararlos muestra lo que cada uno hace a su manera.</p>
      ${story(M.SNOW, "“The Snow Day Plan”, escrito para Atlas")}
      <p>La figura clasifica los dos cuentos en un diagrama de Venn. La parte donde se traslapan guarda lo que ambos comparten.</p>
      ${rows(['', "la fábula", "The Snow Day Plan"], [['characters', "Hormiga y Saltamontes", "Ava y Max"], ['setting', "un campo, del verano al invierno", "una casa, una noche de tormenta"], ["tipo de cuento", "fábula (animales que hablan)", "ficción realista"], ['theme', M.THEME, M.THEME]])}
      <p>Compara los cuentos por sus personajes, escenarios, tramas y temas. Las fábulas, los mitos y los cuentos populares de muchas culturas suelen enseñar las mismas lecciones.</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "Dos cuentos, un tema",
  },
];

export const PLATES = {
  mtEvents: { text: "Cada bloque es una parte de la trama; su altura indica cuánta tensión tiene el cuento ahí.", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "El punto de giro: el bloque más alto.", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "El lector avanza por los sucesos en orden.", facts: s => [["ahora en", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "Las líneas del cuento que muestran el rasgo de Hormiga.", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["se muestra por", "acciones y palabras"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["se muestra por", M.OTHER.evidence[0]]] },
  chEvidence: { text: "Cada evidencia lleva una parte del rasgo al personaje.", facts: () => [['kinds', "hace, dice, piensa o siente"]] },
  thDetails: { text: "Los detalles clave del cuento.", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "La lección a la que llevan los detalles.", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "El mundo del cuento y sus personajes.", facts: () => [['characters', "Hormiga, Saltamontes"]] },
  pvNarrator: { text: "La voz que cuenta el cuento.", facts: s => [["punto de vista", M.pov4(s.c) > 0.5 ? "primera persona (I)" : "tercera persona (he, she)"]] },
  inClues: { text: "Lo que te dice el texto.", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "Lo que ya sabes por la vida.", facts: () => [["Yo sé", M.INFER.know]] },
  inInference: { text: "Pistas más lo que sabes.", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "La fábula.", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "El cuento realista.", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "Lo que comparten los dos cuentos.", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Gramática y palabras", sub: "cómo funcionan juntas las palabras",
    body: `
      <p class="lede">Las palabras son como bloques. Las juntamos para formar oraciones.</p>
      <p>En <b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b>, la palabra frog nombra quién. La palabra jumps dice lo que hace la rana.</p>
      <p>Este capítulo trata de los tipos de palabras y de cómo armar buenas oraciones.</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "Una oración de bloques",
  },
  {
    kicker: "7.1 · Kínder y 1.er grado", title: "Sustantivos y verbos", sub: "palabras que nombran y palabras de acción",
    body: `
      <p class="lede">Un <b>sustantivo</b> nombra a una persona, un lugar o una cosa: ${of('noun')}.</p>
      <p>Un <b>verbo</b> es una acción, algo que haces: ${of('verb')}.</p>
      <p>Mira cómo cada palabra va a su charola.</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "Clasificar sustantivos y verbos",
  },
  {
    kicker: "7.2 · Kínder y 1.er grado", title: "Más de una", sub: "agregar -s o -es",
    body: `
      <p class="lede">Para decir más de uno, casi siempre agregamos <b>-s</b>: ${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}.</p>
      <p>Cuando una palabra termina en s, x, ch o sh, agrega <b>-es</b>: ${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}.</p>
      <p>Di boxes. Puedes oír la parte extra al final.</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "Uno y más de uno",
  },
  {
    kicker: "7.3 · Kínder y 1.er grado", title: "Mayúsculas y signos finales", sub: "corregir una oración",
    body: `
      <p class="lede">Usa una <b>letra mayúscula</b> para:</p>
      <ul class="rules">
        <li>la primera palabra de una oración</li>
        <li>nombres de personas, como Sam</li>
        <li>días de la semana, como Monday</li>
        <li>la palabra I</li>
      </ul>
      <p>Termina una oración que cuenta algo con un <b>punto</b>: <b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "Corregir las mayúsculas y el signo final",
  },
  {
    kicker: "7.4 · 1.er y 2.º grado", title: "Oraciones completas", sub: "una parte que nombra y una parte que dice",
    body: `
      <p class="lede">Una oración completa tiene dos partes.</p>
      <p>La <b>parte que nombra</b> dice quién o qué. La <b>parte que dice</b> cuenta lo que hacen.</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}” solo no es una oración. ¿Qué hace el pájaro?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "Armar oraciones",
  },
  {
    kicker: "7.5 · 1.er y 2.º grado", title: "Partes de la palabra", sub: "palabras nuevas a partir de las que ya conoces",
    body: `
      <p class="lede">Un <b>prefijo</b> va al principio de una palabra. Cambia lo que significa la palabra.</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>Dos palabras pequeñas también pueden formar una palabra nueva, una <b>palabra compuesta</b>:</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "Prefijos y palabras compuestas",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The” va antes de un sustantivo.", facts: () => [['kind', "una palabrita"]] },
  noun0: { text: "“frog” es un sustantivo: de quién trata la oración.", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps” es un verbo: lo que hace la rana.", facts: () => [['kind', 'verb']] },
  end0: { text: "El punto termina la oración.", facts: () => [['mark', '.']] },
  nouns1: { text: "Los sustantivos nombran a una persona, un lugar o una cosa.", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "Los verbos son acciones.", facts: () => [['verbs', of('verb')]] },
  words1: { text: "Palabras para clasificar.", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `Uno: ${w}.`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `Agrega -${e} para más de uno.`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "La oración, corregida.", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "Un punto termina una oración que cuenta algo.", facts: () => [["signo final", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}: la parte que nombra.`, facts: () => [['tells', "quién o qué"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}: la parte que dice.`, facts: () => [['tells', "lo que hacen"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `La palabra ${w}.`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["palabra nueva", `${p}${w}`]] }]]),
};

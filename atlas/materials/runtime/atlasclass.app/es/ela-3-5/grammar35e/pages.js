// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Gramática y convenciones", sub: "clases de palabras, tiempos verbales, comas y comillas",
    body: `
      <p class="lede">La gramática es la manera en que las palabras se unen para formar oraciones. Las convenciones son las reglas acordadas para las mayúsculas, la puntuación y la ortografía.</p>
      ${ex(SENT)}
      <p>En la figura, cada palabra de esta oración tiene una función. Mira cómo se levantan juntos los sustantivos, luego los verbos y luego las palabras que describen.</p>
      <p>Conocer las funciones te ayuda a escribir oraciones claras y correctas.</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Una oración, palabra por palabra",
  },
  {
    kicker: "7.1 · Grados 3–5", title: "Clases de palabras", sub: "la función de cada palabra",
    body: `
      <p class="lede">Cada palabra de una oración es una <b>clase de palabra</b>: un tipo de palabra con su propia función.</p>
      ${rows(["clase de palabra", 'job', 'examples'], M.POS)}
      <p>En “${SENT}”, los sustantivos son <i>dog</i>, <i>ball</i> y <i>yard</i>; el verbo es <i>chased</i>; <i>quickly</i> es un adverbio; <i>across the yard</i> es una <b>frase preposicional</b>.</p>
      <p><i>A</i>, <i>an</i> y <i>the</i> son <b>artículos</b>, un tipo pequeño de adjetivo.</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Palabras levantadas según su función",
  },
  {
    kicker: "7.2 · Grados 3–5", title: "Tiempos verbales", sub: "cuándo sucede la acción",
    body: `
      <p class="lede">El <b>tiempo</b> de un verbo dice cuándo sucede una acción: en el pasado, en el presente o en el futuro.</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li>Los tiempos <b>progresivos</b> muestran una acción que está en curso: “I was walking when it started to rain.”</li>
        <li>Los tiempos <b>perfectos</b> muestran una acción terminada antes de otro momento: “By noon, I had walked two miles.”</li>
      </ul>
      <p>Muchos verbos comunes son <b>irregulares</b>: su pasado no termina en <i>-ed</i>. ${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}.</p>
      <p>Mantén el tiempo constante. No cambies del pasado al presente a la mitad de un cuento, a menos que el tiempo realmente cambie.</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "Walk, del pasado al futuro",
  },
  {
    kicker: "7.3 · Grado 3", title: "Concordancia", sub: "sujetos y verbos, pronombres y los sustantivos que reemplazan",
    body: `
      <p class="lede">Un verbo debe <b>concordar</b> con su sujeto. Un sujeto singular lleva un verbo singular; más de uno lleva un verbo plural.</p>
      ${rows(['subject', 'verb', "cuántos"], M.AGREE)}
      <p>El truco: en el presente, el verbo de un sujeto singular casi siempre termina en <i>-s</i>. “The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p>Los <b>pronombres</b> también deben concordar. Un pronombre coincide con el sustantivo al que representa:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> representa a Maya (una niña); <i>their</i> representa a los niños (más de uno).</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "Un sujeto y su verbo, en concordancia",
  },
  {
    kicker: "7.4 · Grados 3–4", title: "Oraciones compuestas y complejas", sub: "unir ideas y evitar las oraciones pegadas",
    body: `
      <p class="lede">Una <b>oración simple</b> tiene un sujeto y un verbo. Una <b>oración compuesta</b> une dos con una coma y una conjunción.</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>Las palabras que unen son las <b>conjunciones coordinantes</b>: ${M.FANBOYS.join(', ')}.</p>
      <p>Una <b>oración compleja</b> une una idea que no puede ir sola, con palabras como <i>because</i>, <i>when</i> y <i>although</i>:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li>Una <b>oración pegada</b> junta dos oraciones sin nada que las una: <i>${M.RUNON}</i></li>
        <li>Un <b>fragmento</b> es una parte de una oración escrita como si estuviera completa: <i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "Dos oraciones unidas",
  },
  {
    kicker: "7.5 · Grados 3–5", title: "Comas", sub: "dónde hace una pausa el lector",
    body: `
      <p class="lede">Una <b>coma</b> le dice al lector dónde hacer una pausa y evita que las ideas se amontonen.</p>
      ${rows(["usa una coma", 'example'], M.COMMAS)}
      <p>La coma antes de <i>and</i> al final de una lista suele llamarse coma serial. Muchos escritores la usan para separar los dos últimos elementos.</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "Comas en una lista",
  },
  {
    kicker: "7.6 · Grados 3–4", title: "Comillas", sub: "mostrar exactamente lo que alguien dijo",
    body: `
      <p class="lede">Las <b>comillas</b> van alrededor de las palabras exactas de quien habla. Vienen en pares: una abre y otra cierra.</p>
      ${rows(["cuándo aparece la indicación de quién habla", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>En inglés, las comas y los puntos van <b>dentro</b> de las comillas de cierre. También los signos de interrogación y de exclamación que pertenecen a las palabras de quien habla.</li>
        <li>Empieza la cita con mayúscula.</li>
        <li>Empieza un párrafo nuevo cada vez que habla una persona diferente.</li>
      </ul>
      <p>Los títulos de obras cortas (canciones, poemas, cuentos) también van entre comillas.</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "Comillas alrededor de las palabras dichas",
  },
  {
    kicker: "7.7 · Grados 3–4", title: "Palabras que confunden, mayúsculas y posesivos", sub: "detalles pequeños en los que se fijan los lectores",
    body: `
      <p class="lede">Algunas palabras suenan igual, pero se escriben diferente y significan cosas distintas. Elige según el significado.</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li>Las <b>mayúsculas</b> empiezan las oraciones y los nombres, y las palabras importantes de los títulos: <i>The Cat in the Hat</i>.</li>
        <li>Un <b>posesivo</b> muestra quién es dueño de algo: la bicicleta de una niña (<i>girl’s</i>), las bicicletas de dos niñas (<i>girls’</i>).</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "Una oración: las palabras levantadas comparten una clase de palabra.", facts: s => { const p = M.pos1(s.c); return [["se muestra ahora", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "El tiempo, del pasado al futuro.", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "El verbo walk, en cada tiempo.", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "El sujeto: de quién o de qué trata la oración.", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["cuántos", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "El verbo cambia para concordar con el sujeto.", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "Una oración simple.", facts: () => [['sentence', M.A4]] },
  cpB: { text: "Otra oración simple.", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "Una coma y una conjunción las unen.", facts: () => [["palabras que unen", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "Una lista de tres cosas.", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "Comas entre los elementos de una lista.", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "Las palabras exactas de quien habla.", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "Las comillas se abren y se cierran alrededor de ellas.", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "Tres oraciones, a cada una le falta una palabra.", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "Tres palabras que suenan igual.", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};

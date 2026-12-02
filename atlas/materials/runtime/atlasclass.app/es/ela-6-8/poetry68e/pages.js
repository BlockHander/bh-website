// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every poem and line quoted comes from model.js.
//   Burns, "A Red, Red Rose" (1794): https://www.gutenberg.org/ebooks/1279
//   Dickinson, "Hope is the thing with feathers" (Poems, Second Series, 1891): https://www.gutenberg.org/ebooks/12242
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
import * as M from './model.js';
import { ST } from './world.js';

const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => l ? `<li${i && !lines[i - 1] ? ' style="margin-top: .9em"' : ''}>${l}</li>` : '').join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const [simile, metaphor] = M.COMPARE;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Poesía y lenguaje figurado", sub: "decir una cosa en términos de otra",
    body: `
      <p class="lede">Los poetas condensan el significado en pocas palabras. Comparan, repiten sonidos y eligen palabras por su sentimiento además de por su significado.</p>
      <p>El lenguaje que significa más que sus palabras literales es el <b>lenguaje figurado</b>. Cuando Robert Burns escribe que su amor es “like a red, red rose”, no quiere decir que ella tenga pétalos. Quiere decir que es hermosa y fresca, como una rosa. La figura muestra esos rasgos pasando de la rosa a la persona amada.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Los rasgos cruzan una comparación",
  },
  {
    kicker: "3.1 · 6.º grado", title: "Símil y metáfora", sub: "comparaciones, con “como” y sin “como”",
    body: `
      <p class="lede">Un <b>símil</b> compara dos cosas distintas usando <i>like</i> o <i>as</i> (“como”). Una <b>metáfora</b> hace la comparación directamente, y dice que una cosa <i>es</i> otra.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), versos 1–4")}
      <p>Burns usa dos símiles. Su amor es como una rosa (hermosa, “newly sprung”) y como una melodía (dulce, afinada).</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, verso 1")}
      <p>La comparación de Dickinson no tiene <i>like</i>: la esperanza simplemente es “the thing with feathers”. Eso es una metáfora. Para explicar una comparación, nombra el <b>sujeto principal</b> (${simile.main}; ${metaphor.main}), el <b>sujeto de la comparación</b> (${simile.comp}; ${metaphor.comp}) y los rasgos que pasan de uno a otro.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Un símil arriba, una metáfora abajo",
  },
  {
    kicker: "3.2 · 7.º grado", title: "Metáfora extendida y personificación", sub: "una comparación que continúa, y cosas con rasgos humanos",
    body: `
      <p class="lede">Una <b>metáfora extendida</b> lleva una misma comparación a lo largo de muchos versos.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers”, publicado por primera vez en 1891, estrofas 1–2")}
      <p>El pájaro nunca sale del poema. Tiene ${M.BIRD_WORDS.slice(0, 1)}, ${M.BIRD_WORDS.slice(1, 3).join(' and ')}, ${M.BIRD_WORDS[3]}, es “sweetest in the gale” y “kept so many warm”. Cada detalle dice algo de la esperanza: vive dentro de nosotros, sigue en los tiempos difíciles y consuela a los demás.</p>
      <p>La <b>personificación</b> da cualidades humanas a algo que no es humano. En “Nothing Gold Can Stay” de Robert Frost, la naturaleza recibe un pronombre de mujer: “${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "El pájaro, verso tras verso",
  },
  {
    kicker: "3.3 · 7.º grado", title: "Los sonidos de un poema", sub: "rima, esquema de rima y aliteración",
    body: `
      <p class="lede">Los poemas están hechos para escucharse. Los sonidos repetidos unen los versos y hacen que las palabras destaquen.</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p>La <b>rima final</b> repite los sonidos del final de los versos: ${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}. El <b>esquema de rima</b> marca cada sonido final nuevo con la siguiente letra: este poema es <i>${M.SCHEME}</i>, cuatro pares de versos que riman, o <b>pareados</b>.</p>
      <p>La <b>aliteración</b> repite el sonido de una consonante inicial en palabras cercanas: “${M.FROST[M.ALLIT[0].line]}” (${M.ALLIT[0].sound}) y “${M.FROST[M.ALLIT[1].line]}” (${M.ALLIT[1].sound}). Los sonidos repetidos hacen más lento el verso y lo vuelven fácil de recordar.</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "Pareados y aliteración",
  },
  {
    kicker: "3.4 · 6.º grado", title: "Connotación y tono", sub: "el sentimiento que lleva una palabra",
    body: `
      <p class="lede">La <b>denotación</b> de una palabra es su significado de diccionario. Su <b>connotación</b> es el sentimiento o la idea que la acompaña.</p>
      <p>Prueba una oración de tres maneras: “${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `Con <i>${t.w}</i>, se siente ${t.feel}.`).join(' ')}</p>
      <p>Los tres verbos significan que el aire se movió. Solo cambia la connotación, y con ella el <b>tono</b>, la actitud del autor que el lector siente. Los poetas eligen palabras con esto en mente: la tormenta de Dickinson es “sore”, y “abash” al pájaro; ambas palabras hacen que la tormenta se sienta cruel, no solo fuerte.</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "Una oración, tres tonos",
  },
  {
    kicker: "3.5 · 8.º grado", title: "Cómo la forma crea significado", sub: "versos, estrofas y estructura",
    body: `
      <p class="lede">La <b>forma</b> de un poema, sus versos, estrofas y patrón, es parte de lo que dice.</p>
      <p>“Nothing Gold Can Stay” tiene ocho versos cortos en cuatro pareados. Cada pareado baja un escalón desde algo dorado: ${M.STEPS.map(s => s.fall).join('; ')}. El último verso, “${M.FROST[7]}”, enuncia el patrón que han mostrado los escalones.</p>
      <p>La forma encaja con el significado. Los versos son cortos, como los momentos dorados; el poema termina casi apenas empieza. El poema de Dickinson funciona de otra manera: tres estrofas de cuatro versos (<b>cuartetos</b>). La primera dice qué es la esperanza, la segunda la pone a prueba en una tormenta y la tercera dice que nunca pidió “a crumb” a cambio.</p>
      <p>Para analizar la forma, pregunta: ¿cómo está dividido el poema?, ¿qué cambia de una parte a la siguiente? y ¿por qué el poeta lo habrá construido así?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "Cuatro escalones hacia abajo",
  },
];

export const PLATES = {
  comp: { text: "Los sujetos de la comparación: con qué compara el poeta.", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "Los sujetos principales: de qué tratan las comparaciones.", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "Los rasgos que pasa cada comparación.", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "El poema de Dickinson: las dos primeras de sus tres estrofas de cuatro versos.", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "Los versos que mantienen al pájaro cantando: la metáfora extendida.", facts: s => [["marcados hasta ahora", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "El poema de Frost: ocho versos, cuatro pareados.", facts: () => [["esquema de rima", M.SCHEME]] },
  rhymes: { text: "Las rimas finales, unidas en pares.", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "Aliteración: primeros sonidos repetidos.", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "Una oración, con un espacio en blanco para el verbo.", facts: () => [] },
  word: { text: "El verbo: la misma denotación cada vez, una connotación distinta.", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "El tono que da la oración, de tranquilo a amenazante.", facts: () => [] },
  steps: { text: "Los cuatro pareados como cuatro escalones hacia abajo.", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "Algo dorado que pierde su dorado en cada escalón.", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};

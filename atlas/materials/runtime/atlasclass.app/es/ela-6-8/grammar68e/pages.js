// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Gramática y oraciones", sub: "cómo se construyen las oraciones",
    body: `
      <p class="lede">La gramática es el conjunto de patrones que convierten palabras en oraciones. Conocer los patrones te permite construir oraciones a propósito y no por accidente.</p>
      <p>Este capítulo desarma las oraciones: en cláusulas, en tipos y en los trabajos que hacen sus palabras. La figura empieza con una oración:</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "Una oración, dos cláusulas",
  },
  {
    kicker: "8.1 · Grado 7", title: "Frases y cláusulas", sub: "grupos de palabras, con y sin sujeto y verbo",
    body: `
      <p class="lede">Una <b>cláusula</b> (clause) es un grupo de palabras con un sujeto y un verbo. Una <b>frase</b> (phrase) es un grupo de palabras sin ese par.</p>
      <p>“${M.SENTENCE}” tiene dos cláusulas. “${ind.text}” es una <b>cláusula independiente</b>: ${ind.why}. “${dep.text}” es una <b>cláusula dependiente</b>: ${dep.why}. Palabras como <i>when, because, although, if</i> y <i>since</i> inician cláusulas dependientes.</p>
      <p>Las frases añaden detalle, pero no pueden formar una oración: ${M.PHRASES.map(p => `“${p}”`).join(', ')}. Una cláusula dependiente sola es un <b>fragmento</b> (fragment): “When the bell rang.” Únela a una cláusula independiente.</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "Sujetos unidos a verbos",
  },
  {
    kicker: "8.2 · Grado 7", title: "Cuatro clases de oraciones", sub: "simple, compuesta, compleja, compuesta-compleja",
    body: `
      <p class="lede">Las oraciones se nombran por las cláusulas que contienen.</p>
      <table class="data"><tr><th>tipo</th><th>cláusulas</th><th>ejemplo</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>Une dos cláusulas independientes con una coma y una conjunción coordinante (<i>${M.FANBOYS.join(', ')}</i>), o con un punto y coma. Unirlas solo con una coma produce un <b>comma splice</b> (error de coma). Mezclar los cuatro tipos hace que la escritura sea más fácil de leer y te permite mostrar cómo se relacionan las ideas.</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "Oraciones según sus cláusulas",
  },
  {
    kicker: "8.3 · Grado 8", title: "Verbales", sub: "gerundios, participios e infinitivos",
    body: `
      <p class="lede">Un <b>verbal</b> (verbal) es una forma del verbo que se usa como otra parte de la oración.</p>
      ${M.VERBALS.map(v => `<p>Un <b>${v.name}</b> (“${v.form}”) funciona como ${v.job}: ${v.ex}</p>`).join('')}
      <p>Los gerundios y los participios presentes se ven iguales (los dos terminan en <i>-ing</i>). Distínguelos por su trabajo: un gerundio nombra una cosa (“Swimming is…”); un participio describe un sustantivo (“the swimming dog”).</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "Un verbo, tres trabajos",
  },
  {
    kicker: "8.4 · Grado 8", title: "Voz activa y voz pasiva", sub: "quién hace la acción y quién va primero",
    body: `
      <p class="lede">En la <b>voz activa</b> (active voice) el sujeto hace la acción. En la <b>voz pasiva</b> (passive voice) el sujeto la recibe.</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>La voz pasiva usa una forma de <i>be</i> más un participio pasado (<i>was chased</i>), y quien hace la acción pasa a una frase con “by”, o desaparece: “The window was broken.” ¿Por quién?</p>
      <p>La voz activa suele ser más clara y más fuerte. Usa la pasiva cuando se desconoce o no importa quién hizo la acción (“The museum was built in 1902”) o cuando quieres que el lector se fije en lo que recibió la acción.</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "El que actúa se mueve",
  },
  {
    kicker: "8.5 · Grado 7", title: "Modificadores mal colocados", sub: "palabras que describen, en el lugar equivocado",
    body: `
      <p class="lede">Un <b>modificador</b> (modifier) describe otra palabra. Ponlo junto a la palabra que describe, o la oración dirá algo que no querías decir.</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>Aquí, “driving to school” está junto a “a deer”, así que parece que el venado va manejando. Muévelo junto a la persona que iba manejando:</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p>Un <b>modificador sin referente</b> (dangling modifier) no tiene nada en la oración que describir: “Walking home, the rain started.” (La lluvia no iba caminando.) Se arregla diciendo quién lo hizo: “Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "Mover el modificador",
  },
];

export const PLATES = {
  dependent: { text: "La cláusula dependiente: tiene sujeto y verbo, pero no un pensamiento completo.", facts: () => [['clause', dep.text]] },
  independent: { text: "La cláusula independiente: un pensamiento completo.", facts: () => [['clause', ind.text]] },
  pairs: { text: "El sujeto de cada cláusula, unido a su verbo.", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "Bloques de cláusulas: los altos son independientes, los bajos son dependientes.", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "El tipo de oración que se muestra.", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `El verbo “${M.VERB}”.`, facts: () => [] },
  jobs: { text: "Tres trabajos que puede hacer un verbal.", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "El verbo, en la forma que hace el trabajo.", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "Quien hace la acción: el perro.", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "Quien recibe la acción: la pelota.", facts: () => [] },
  verbpart: { text: "El verbo: “chased” en la activa, “was chased” en la pasiva.", facts: () => [] },
  words: { text: "El resto de la oración.", facts: () => [] },
  modifier: { text: "El modificador “driving to school”.", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I (correcto)" : "a deer (incorrecto)"]] },
  target: { text: "La palabra a la que se une el modificador.", facts: () => [] },
};

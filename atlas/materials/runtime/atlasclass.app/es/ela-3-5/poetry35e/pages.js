// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Poesía, teatro y lenguaje figurado", sub: "estrofas, símiles, metáforas y guiones",
    body: `
      <p class="lede">Los poemas y las obras de teatro se construyen de otra manera que los cuentos. Y los escritores de todas las formas usan las palabras de maneras sorprendentes para ayudarte a ver.</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>La figura muestra este poema como una página de versos. Fíjate en los enlaces rojos: unen los versos que riman.</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "Un poema, con sus rimas unidas",
  },
  {
    kicker: "3.1 · Grados 3–4", title: "Las partes de un poema", sub: "versos, estrofas, rima y ritmo",
    body: `
      <p class="lede">Un poema se escribe en <b>versos</b> (lines), no en oraciones que llegan hasta el borde de la página. Los versos se agrupan en <b>estrofas</b> (stanzas), como los párrafos de un cuento.</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>Este poema tiene ${M.LINES} versos en ${M.STANZAS} estrofas (el resto del poema tiene dos más).</li>
        <li><b>Rima</b>: palabras que terminan con el mismo sonido. Aquí los versos riman por pares: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}.</li>
        <li><b>Ritmo</b>: el compás que oyes cuando lees en voz alta. Márcalo con golpes: “I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” Un compás constante se llama <b>métrica</b> (meter).</li>
      </ul>
      <p>Cuando escribas sobre un poema, di <b>stanza</b> (estrofa) y <b>line</b> (verso), no paragraph (párrafo) ni sentence (oración): “In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "Dos estrofas, cuatro rimas",
  },
  {
    kicker: "3.2 · Grados 4–5", title: "Símiles y metáforas", sub: "decir que una cosa es como otra",
    body: `
      <p class="lede">Un <b>símil</b> (simile) compara dos cosas distintas usando <b>like</b> o <b>as</b> (“como”). Una <b>metáfora</b> las compara sin esas palabras: dice que una cosa <i>es</i> otra.</p>
      ${quote(S.line, "Stevenson, “My Shadow”, estrofa 2, verso 3")}
      <p>La sombra se compara con ${S.comp}. No todos los rasgos de una pelota le quedan a una sombra. Solo pasan los que tienen sentido:</p>
      ${rows(["rasgo de una pelota", "¿le queda a la sombra?"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "una metáfora, escrita para Atlas")}
      <p>El pasillo no es de verdad un río. Era ${M.METAPHOR.carries}.</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "Qué pasa de una cosa a otra en un símil",
  },
  {
    kicker: "3.3 · Grados 4–5", title: "Personificación e hipérbole", sub: "dar vida a las cosas y exagerar la verdad",
    body: `
      <p class="lede">La <b>personificación</b> (personification) da acciones o sentimientos humanos a algo que no es una persona.</p>
      ${quote(M.PERS.line, "escrito para Atlas")}
      <p>Los coches no pueden toser, quejarse ni negarse de verdad. Esas acciones humanas te hacen oír a un coche viejo que se esfuerza y imaginarlo luchando por subir la colina.</p>
      <p>La <b>hipérbole</b> (hyperbole) es una exageración enorme que nadie debe creer. “${M.HYPER.line}” quiere decir ${M.HYPER.means}.</p>
      <p>Ambas son clases de <b>lenguaje figurado</b> (figurative language): palabras que significan más, o algo distinto, de lo que dicen literalmente.</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "Un coche que actúa como una persona",
  },
  {
    kicker: "3.4 · Grados 4–5", title: "Modismos, adagios y proverbios", sub: "dichos que no significan lo que dicen",
    body: `
      <p class="lede">Un <b>modismo</b> (idiom) es un dicho cuyo significado es distinto de sus palabras. Los adagios y los proverbios son dichos antiguos que dan consejos.</p>
      ${rows(['saying', 'kind', "lo que dicen las palabras", "significa"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>En la figura, el indicador pasa de la imagen que forman las palabras a lo que significa el dicho. Cuando una frase no tiene sentido palabra por palabra, pregúntate si es un modismo.</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "De las palabras al significado",
  },
  {
    kicker: "3.5 · Grado 4", title: "Teatro", sub: "historias escritas para representarse",
    body: `
      <p class="lede">Un <b>drama</b>, o obra de teatro, es una historia contada por actores en un escenario. Se escribe como un <b>guion</b> (script).</p>
      ${quote(script, "“The Lost Mitten”, escrita para Atlas")}
      <ul class="rules">
        <li>El <b>reparto</b> (cast) de personajes dice quiénes salen en la obra.</li>
        <li>El <b>escenario</b> (setting) dice dónde y cuándo ocurre.</li>
        <li>El <b>diálogo</b> (dialogue) es lo que dicen los personajes. Cada línea empieza con el nombre de quien habla.</li>
        <li>Las <b>acotaciones</b> (stage directions), entre paréntesis y en cursivas, les dicen a los actores cómo moverse y hablar. No se leen en voz alta.</li>
      </ul>
      <p>Las obras se dividen en <b>actos</b> y <b>escenas</b> en lugar de capítulos.</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "Un guion y su escenario",
  },
  {
    kicker: "3.6 · Grados 3–5", title: "Sonido e imágenes", sub: "palabras que se pueden oír, ver y sentir",
    body: `
      <p class="lede">Los escritores eligen las palabras por su sonido y por las imágenes que ponen en tu mente.</p>
      <ul class="rules">
        <li><b>Onomatopeya</b> (onomatopoeia): una palabra que suena como lo que nombra: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}.</li>
        <li><b>Aliteración</b> (alliteration): palabras cercanas que empiezan con el mismo sonido: “${M.ALLIT}”</li>
        <li><b>Imágenes</b> (imagery): palabras que hablan a los sentidos.</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>Pregunta qué aporta cada elección. “Thunder grumbled” es un sonido y un estado de ánimo a la vez: una tormenta que suena molesta.</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "Una palabra de sonido que se expande en ondas",
  },
];

export const PLATES = {
  stPoem: { text: "Cada barra es un verso del poema, tan larga como el verso. Un hueco separa las estrofas.", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "Cada enlace une dos versos que riman.", facts: () => M.RHYMES.map(r => [`versos ${r[0] + 1} y ${r[1] + 1}`, r[2]]) },
  smComp: { text: `${S.comp}: aquello con lo que se compara la sombra.`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: de lo que trata el símil.`, facts: () => [["tema principal", S.main]] },
  smTraits: { text: "Los rasgos que le quedan pasan; los demás se quedan atrás.", facts: () => S.traits.map(([t, f]) => [t, f ? "pasa" : 'stays']) },
  psCar: { text: "El coche: no es una persona.", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "Las acciones humanas que el escritor le da.", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "El dicho, palabra por palabra.", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "Lo que dicen literalmente las palabras.", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "Lo que significa el dicho.", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "El guion, línea por línea. La línea roja es la que se está leyendo.", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "Donde los actores representan el guion.", facts: () => [['setting', "un patio de juegos con nieve"]] },
  snWord: { text: "Una palabra que suena como lo que nombra.", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "El sonido, que se expande.", facts: () => [['kind', 'onomatopoeia']] },
};

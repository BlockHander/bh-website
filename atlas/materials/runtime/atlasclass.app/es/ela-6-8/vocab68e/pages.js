// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Vocabulario", sub: "descubrir qué significan las palabras",
    body: `
      <p class="lede">Los buenos lectores no conocen todas las palabras. Saben cómo descubrir las que no conocen.</p>
      <p>Tres herramientas hacen casi todo el trabajo: el <b>contexto</b> que rodea una palabra, las <b>partes</b> con las que está formada y sus <b>relaciones</b> con palabras que ya conoces. La figura empieza con el contexto:</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Las pistas vuelan hacia una palabra desconocida",
  },
  {
    kicker: "9.1 · 6.º grado", title: "Claves del contexto", sub: "las palabras que rodean una palabra",
    body: `
      <p class="lede">Las <b>pistas de contexto</b> son indicios en las palabras u oraciones cercanas que te ayudan a deducir el significado de una palabra.</p>
      <p>En la figura, “no rain had fallen for a year” te dice que <i>arid</i> significa ${C.meaning}. Las pistas son de varios tipos:</p>
      <table class="data"><tr><th>pista</th><th>ejemplo</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>Las palabras señal ayudan: <i>or, that is, such as, for example, unlike, but</i>. Después de adivinar, compruébalo: pon tu significado en lugar de la palabra y mira si la oración sigue teniendo sentido.</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "Tres pistas, un significado",
  },
  {
    kicker: "9.2 · 6.º grado", title: "Raíces y afijos", sub: "las partes con las que se forman las palabras",
    body: `
      <p class="lede">Muchas palabras del inglés se forman con partes del griego y del latín. Una <b>raíz</b> lleva el significado central; un <b>prefijo</b> antes de ella y un <b>sufijo</b> después de ella cambian ese significado.</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>Cuando conoces una parte, puedes descifrar todas las palabras que la usan: <i>vis</i> está en <i>vision</i>, <i>visible</i> y <i>visitor</i>; <i>tele</i> está en <i>television</i> y <i>telescope</i>.</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "Una palabra se arma",
  },
  {
    kicker: "9.3 · 7.º grado", title: "Familias de palabras", sub: "una raíz, muchas palabras",
    body: `
      <p class="lede">Las palabras que comparten una raíz forman una <b>familia de palabras</b>. Conocer la raíz te da ventaja con todas ellas.</p>
      <p>La raíz latina <i>${M.ROOT.root}</i> significa “${M.ROOT.means}”. ${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}.</p>
      <p>Un diccionario confirma una suposición: da el significado exacto, la categoría gramatical y, a menudo, el origen de la palabra (su <b>etimología</b>). Usa la raíz para adivinar y luego el diccionario para comprobar.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "La familia de port",
  },
  {
    kicker: "9.4 · 7.º grado", title: "Matices de significado", sub: "palabras parecidas, distinta fuerza",
    body: `
      <p class="lede">Las palabras con <b>denotaciones</b> parecidas (significados de diccionario) pueden diferir en fuerza y sentimiento.</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}: todas nombran un sentimiento bueno, de suave a abrumador. Decir que estabas “ecstatic” por un sándwich suena tonto; decir que estabas “content” después de ganar un campeonato suena demasiado tranquilo.</p>
      <p>Elige la palabra cuya fuerza coincida con lo que quieres decir. Lo mismo pasa con el sentimiento: <i>thrifty</i> elogia a alguien por ahorrar dinero; <i>stingy</i> lo critica por ello.</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "De más débil a más fuerte",
  },
  {
    kicker: "9.5 · 8.º grado", title: "Analogías", sub: "relaciones entre palabras",
    body: `
      <p class="lede">Una <b>analogía</b> compara dos pares de palabras que se relacionan de la misma manera. Lee “A : B :: C : D” como “A es a B como C es a D”.</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>Para resolver una, enuncia la relación del primer par como una oración (“a nest is where a bird lives”) y luego busca el par que encaja en la misma oración (“a hive is where a bee lives”). Relaciones comunes: parte y todo, opuestos, sinónimos, causa y efecto, una herramienta y su uso.</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "Una relación, dos pares",
  },
];

export const PLATES = {
  sentence: { text: "La oración que rodea la palabra desconocida.", facts: () => [] },
  clues: { text: "Las pistas de contexto: “no rain had fallen”.", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "La palabra desconocida.", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "Las otras partes de la palabra: prefijos, sufijos, una segunda raíz.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "La raíz: el centro del significado de la palabra.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `La raíz “${M.ROOT.root}”: ${M.ROOT.means}.`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "Palabras formadas sobre la raíz.", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "La palabra que se lee.", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "Cuatro palabras para un sentimiento bueno, de la más débil a la más fuerte.", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "La palabra elegida para la oración.", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "El primer par: establece la relación.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "El segundo par: debe compartir la relación.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "La relación que comparten ambos pares.", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};

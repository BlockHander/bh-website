// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Estudio de palabras", sub: "prefijos, sufijos, raíces y palabras largas",
    body: `
      <p class="lede">Muchas palabras largas se construyen con partes más pequeñas. Si conoces las partes, muchas veces puedes deducir la palabra.</p>
      <p>En la figura, el prefijo <b>${B.pre}</b> y el sufijo <b>${B.suf}</b> se deslizan sobre la palabra base <b>${B.root}</b>. Juntos forman <b>${B.word}</b>: ${B.means}.</p>
      <p>Este capítulo muestra las partes de las palabras, cómo dividir una palabra larga en sílabas y cómo las palabras alrededor de una palabra nueva te ayudan a entenderla.</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "Una palabra construida con tres partes",
  },
  {
    kicker: "1.1 · Grado 3", title: "Prefijos", sub: "una parte que se agrega al principio de una palabra",
    body: `
      <p class="lede">Un <b>prefijo</b> (prefix) es una parte de palabra que se agrega al comienzo de una palabra base. Cambia el significado de la palabra.</p>
      <p>La palabra base es una palabra por sí sola, como <b>heat</b>. Agrega <b>pre</b>, que significa “before” (antes), y obtienes <b>preheat</b>: calentar antes.</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>Para leer una palabra nueva con prefijo, tapa el prefijo, lee la palabra base y luego pon delante el significado del prefijo.</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "Prefijos que se unen a palabras base",
  },
  {
    kicker: "1.2 · Grado 3", title: "Sufijos", sub: "una parte que se agrega al final de una palabra",
    body: `
      <p class="lede">Un <b>sufijo</b> (suffix) es una parte de palabra que se agrega al final de una palabra base. Cambia el significado y, muchas veces, la clase de palabra.</p>
      ${rows(['suffix', 'meaning', 'example', "clase de palabra"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> y <b>careless</b> comparten la palabra base, pero significan cosas opuestas. El sufijo marca la diferencia.</p>
      <p>Los prefijos y los sufijos pueden ir en la misma palabra: <b>agree</b>, <b>agreeable</b>, <b>disagreeable</b>.</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "Sufijos que se unen a palabras base",
  },
  {
    kicker: "1.3 · Grados 4–5", title: "Raíces griegas y latinas", sub: "una raíz, muchas palabras",
    body: `
      <p class="lede">Una <b>raíz</b> (root) es la parte principal de una palabra, pero casi siempre no puede estar sola. Muchas raíces del inglés vienen del griego y del latín.</p>
      <p>La raíz <b>${R.root}</b> (${R.from}) significa “${R.means}”. Está en todas las palabras alrededor del centro:</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>Más raíces que conviene conocer:</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>Cuando encuentres una palabra nueva, busca una raíz que conozcas. <b>Company</b> y <b>companion</b> comparten una raíz, así que saber una ayuda con la otra.</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "La raíz graph y sus palabras",
  },
  {
    kicker: "1.4 · Grados 3–4", title: "Sílabas en palabras largas", sub: "divídela en partes que puedas decir",
    body: `
      <p class="lede">Una <b>sílaba</b> (syllable) es una parte de una palabra con un solo sonido vocálico. Divide una palabra larga en sílabas y lee una parte a la vez.</p>
      <p>En la figura cada palabra se separa y un punto rojo sube sobre cada sílaba por su sonido vocálico: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}.</p>
      <ul class="rules">
        <li>Aplaude la palabra, o pon una mano bajo la barbilla: cada golpe es una sílaba.</li>
        <li>Dos consonantes entre vocales casi siempre se separan: <b>rab·bit</b>, <b>fan·tas·tic</b>.</li>
        <li>Una sílaba <b>cerrada</b> termina en consonante y tiene una vocal corta: <b>${M.TYPES4.closed[0]}</b>. Una sílaba <b>abierta</b> termina en vocal y tiene una vocal larga: <b>${M.TYPES4.open[0]}</b>, como en <b>ro·bot</b>.</li>
        <li>Los prefijos y los sufijos muchas veces son sílabas por sí solos: <b>re·fill</b>, <b>care·ful</b>.</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "Palabras divididas en sílabas",
  },
  {
    kicker: "1.5 · Grados 4–5", title: "Claves del contexto", sub: "las palabras alrededor de una palabra que no conoces",
    body: `
      <p class="lede">El <b>contexto</b> (context) son las palabras y oraciones alrededor de una palabra. Muchas veces dan pistas de lo que significa una palabra nueva.</p>
      <p>“${M.CTX.words.join(' ')}” ¿Qué significa <b>treacherous</b>? Las palabras pista lo señalan: loose rocks y slippery ice (rocas sueltas y hielo resbaloso). Entonces <b>treacherous</b> significa <b>${M.CTX.means}</b>.</p>
      <p>Las pistas son de distintas clases:</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>Comprueba tu suposición: pon tu significado en lugar de la palabra y vuelve a leer la oración. Si tiene sentido, probablemente tengas razón.</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "Palabras pista que señalan una palabra nueva",
  },
  {
    kicker: "1.6 · Grados 3–5", title: "Matices de significado", sub: "palabras parecidas pero no iguales",
    body: `
      <p class="lede">Algunas palabras significan casi lo mismo. Elegir entre ellas cambia lo que dice una oración.</p>
      <p>Estas cuatro palabras dicen qué tan seguro está alguien. Suben de la menos segura a la más segura: <b>${M.SURE.join('</b>, <b>')}</b>.</p>
      <p>“Sam <b>wondered</b> if the dog took the sock” significa que no está nada seguro. “Sam <b>knew</b> the dog took the sock” significa que está convencido.</p>
      <ul class="rules">
        <li>Los <b>sinónimos</b> (synonyms) son palabras con significados parecidos: <i>${M.SIZE6[0]}</i> y <i>${M.SIZE6[1]}</i>. Casi nunca son exactamente iguales: tiny es más pequeño que small.</li>
        <li>Los <b>antónimos</b> (antonyms) son palabras con significados opuestos: <i>careful</i> y <i>careless</i>.</li>
        <li>Los <b>homógrafos</b> (homographs) se escriben igual pero significan cosas distintas: un <i>bat</i> (murciélago) que vuela y un <i>bat</i> (bate) de beisbol.</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "De wondered a knew",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["palabra base", B.root], ['suffix', B.suf]] },
  pfRows: { text: "Cada prefijo se desliza sobre su palabra base y cambia lo que significa.", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "Cada sufijo se desliza al final de su palabra base.", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: ${R.from}, “${R.means}”.`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "Todas las palabras de un rayo tienen la misma raíz.", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "Cada sílaba tiene un sonido vocálico: un punto rojo.", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "La palabra roja es la nueva; las palabras azules son pistas.", facts: () => [["palabra nueva", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "Loose rocks and slippery ice: el sendero es peligroso.", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "Cada escalón dice que quien habla está más seguro.", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "La palabra elegida le dice al lector qué tan seguro está Sam.", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};

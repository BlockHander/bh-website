// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords and spellings come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, rn, spell } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
// a four-voice score: soprano and alto on the treble staff, tenor and bass on the bass staff, numerals under
const satb = (chords, nums, { key, d = 'h', label, bpm = 66, marks = [] } = {}) => score({
  key, play: true, bpm, label, under: nums,
  staves: [{ clef: 'treble', voices: [0, 1].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v ? 'down' : 'up' })) },
    { clef: 'bass', voices: [2, 3].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v === 2 ? 'up' : 'down' })) }],
});
// chords in one staff, one per half note: pairs of applied chord and target
const pairs = (k, nums, { clef = 'treble', label, oct = 4 } = {}) => score({
  clef, key: k, play: true, bpm: 72, label, under: nums,
  notes: nums.map(n => M.tok(T.roman(k, n).notes.map(x => T.note({ ...T.parse(x), oct: T.parse(x).oct - T.parse(T.roman(k, n).notes[0]).oct + oct })), 'h')).join(' '),
});

const { G_PHRASE } = M;
const G_PLAIN = G_PHRASE.satb.map(c => c.map(n => (n === 'C#5' ? 'C5' : n)));
const LAD = M.LADDER;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Función secundaria", sub: "dominantes aplicadas y acordes de sensible, y cómo escribirlos",
    body: `
      <p class="lede">Un acorde distinto de la tónica puede hacerse sonar, por un momento, como una tónica. Se consigue poniendo delante su propia dominante, tomada de la tonalidad de ese acorde.</p>
      <p>La figura toca una frase en C mayor. Su tercer acorde, D–F♯–A–C, no pertenece a la tonalidad: F♯ es cromático. Es el acorde de séptima de dominante de G, así que tira hacia G como V7 tira hacia I, y por ese momento G suena como el hogar. Luego la frase vuelve a C.</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C mayor: I, IV, V seis-cinco de V, V, I a cuatro voces, con el bajo subiendo F, F sostenido, G" })}
      <p>Esto es la <b>tonicización</b>, y el acorde que la produce tiene una <b>función secundaria</b>: una <b>dominante secundaria</b> (dominante aplicada, V/x o V7/x) o un <b>acorde de sensible secundario</b> (vii°/x, vii°7/x o viiø7/x). El número romano después de la barra nombra el acorde que se tonicia: V<sup>6</sup><sub>5</sub>/V se lee «cinco-seis-cinco de cinco».</p>
      <p>Este capítulo trata de cómo escribir acordes secundarios en cualquier tonalidad, oírlos y encontrarlos en la música, distinguir una tonicización de un cambio de tonalidad y escribirlos a cuatro voces.</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "Una dominante aplicada y su destino",
  },
  {
    kicker: '7.1', title: "Tonicización", sub: "una tónica temporal, hecha con un grado alterado de la escala",
    body: `
      <p class="lede">La tonalidad con la que empieza y termina una obra es su tonalidad <b>principal</b> (primaria). Otros acordes pueden hacerse sonar como si fueran tónicas temporales: ese proceso es la <b>tonicización</b>.</p>
      <p>Para que G suene como tónica estando en C mayor, la música necesita la sensible de G, F♯, en lugar de F. Ese grado alterado de la escala (${deg(4)} elevado a ♯${deg(4)}) se muestra con una alteración en la partitura, y es lo primero que se ve y se oye. En la figura, F se desliza a F♯ y G sube como tónica temporal.</p>
      <p>La tonicización es <b>local y breve</b>: dura un acorde o dos, no hay una cadencia clara en la nueva tonalidad y la tonalidad principal no cambia. La música sigue en C mayor, y el análisis se queda en C, con los números con barra marcando los acordes prestados.</p>
      <p>Compara dos frases en ${kn('G')}. La primera es diatónica: I, IV, ii, V. En la segunda cambia una nota, de C a C♯, y ii se convierte en V/V: la semicadencia en V suena ahora como una pequeña llegada a una tónica.</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "Diatónica: I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G mayor: I, IV, V de V, V a cuatro voces, con la soprano subiendo B, C, C sostenido, D" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F se convierte en F♯; G se convierte en tónica",
  },
  {
    kicker: '7.1', title: "Dominantes secundarias", sub: "V/x y V7/x: la dominante de una tríada mayor o menor",
    body: `
      <p class="lede">La manera más común de tonicizar un acorde es precederlo de su propia dominante: una <b>dominante</b> <b>secundaria</b> (o <b>aplicada</b>). V/V («cinco de cinco») es la dominante de la dominante.</p>
      <p>En C mayor, V es G–B–D. Su propia dominante es D–F♯–A (V/V), o con séptima D–F♯–A–C (V7/V). Resuelve en V exactamente como V resuelve en I, usando la fuerza de una progresión de dominante a tónica para afirmar una nueva tónica temporal.</p>
      <p>V es el acorde que más se tonicia, pero se puede tonicizar <b>cualquier tríada mayor o menor</b>: V/ii resuelve en ii, V/IV en IV, V/vi en vi. Una tríada disminuida no puede ser una tónica, ni siquiera por un momento, así que vii° en modo mayor (y ii° en modo menor) nunca se tonicia. La figura recorre los cinco destinos en C mayor, con el V7 de cada uno encima.</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C mayor: cada séptima de dominante aplicada seguida de su destino, ii, iii, IV, V, vi" })}
      <p>V/IV en modo mayor es la propia tríada de tónica; solo la séptima (B♭ en C) hace que suene aplicada. Las dominantes secundarias casi siempre necesitan alteraciones, y aparecen como tríadas o como acordes de séptima de dominante, en cualquier inversión que convenga al contexto: V<sup>6</sup>/V, V<sup>6</sup><sub>5</sub>/V, V<sup>4</sup><sub>2</sub>/IV.</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "Cada destino y su dominante",
  },
  {
    kicker: '7.1', title: "Escribir dominantes secundarias", sub: "una quinta arriba, tríada mayor, séptima menor",
    body: `
      <p class="lede">Para escribir V7/x: busca la fundamental del acorde destino x, sube una quinta justa y construye ahí un acorde de séptima de dominante (una tríada mayor y una séptima menor). Deja que las alteraciones caigan donde deban.</p>
      <ol>
        <li>Busca el destino: en ${kn("Eb")}, V es ${spell("Eb", 'V')}.</li>
        <li>Sube una quinta justa desde su fundamental: ${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}.</li>
        <li>Construye una tríada mayor y una séptima menor: ${spell("Eb", 'V7/V')}.</li>
      </ol>
      <p>Aparecen dos tipos de alteración:</p>
      <ul>
        <li>La tercera del acorde es la <b>sensible temporal</b>, un semitono por debajo de la fundamental del destino. Suele ser una nota elevada: un sostenido, o un <b>becuadro</b> en una tonalidad con bemoles (A♮ en V7/V de E♭ mayor, B♮ en V7/vi).</li>
        <li>La séptima a veces necesita una nota bajada: V7/IV en C es ${spell('C', 'V7/IV')}, con B♭ (un bemol, o un becuadro en una tonalidad con sostenidos).</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "E bemol mayor: V7 de V a V, V7 de vi a vi, V7 de ii a ii, con becuadros y bemoles" })}
      <p>En modo menor, los destinos son las tríadas mayores y menores III, iv, V, VI y VII (ii° es disminuida). En ${kn('g')}: ${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}.</p>
      <p>Las inversiones siguen el bajo: con la sensible temporal en el bajo es V<sup>6</sup>/x o V<sup>6</sup><sub>5</sub>/x; con la séptima en el bajo, V<sup>4</sup><sub>2</sub>/x.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "V7/x, escrita sobre cada destino",
  },
  {
    kicker: '7.1', title: "¿Tonicización o modulación?", sub: "oír y encontrar dominantes secundarias",
    body: `
      <p class="lede">Una tonicización es fugaz: un acorde o dos, y ninguna cadencia clara en la nueva tonalidad. Cuando una nueva tonalidad se confirma con una cadencia y la música se queda allí, la tonalidad ha cambiado: eso es una <b>modulación</b>.</p>
      <p>Las dos filas de la figura empiezan igual. En la primera, G se tonicia durante dos acordes y la frase cierra con una cadencia en C: la tonalidad nunca cambió. En la segunda, la música se asienta en G y lo confirma con una cadencia auténtica perfecta en G.</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "Tonicización: de vuelta a C" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "Modulación: una cadencia en G" })}
      <p>Cómo encontrar una dominante secundaria:</p>
      <ul>
        <li><b>En una partitura</b>, busca alteraciones que no estén en la armadura (y que no sean el ${deg(6)} y el ${deg(7)} elevados del modo menor). Un sostenido o becuadro que sube por semitono suele ser una sensible temporal; busca el acorde al que conduce.</li>
        <li><b>De oído</b>, escucha una nota cromática que tira hacia arriba por semitono, a menudo en el bajo (♯${deg(4)} → ${deg(5)} bajo V<sup>6</sup>/V → V), y un acorde mayor donde se esperaría uno menor (ii convirtiéndose en V/V, iii convirtiéndose en V/vi).</li>
        <li>Luego nombra el destino: el acorde en el que resuelve el acorde aplicado. El acorde secundario es V o V7 de él.</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "Dos acordes en G, o el resto de la pieza",
  },
  {
    kicker: '7.2', title: "Conducción de voces de las dominantes secundarias", sub: "la sensible temporal sube; la séptima baja",
    body: `
      <p class="lede">Una dominante secundaria se conduce a voces como cualquier dominante: se aplican todas las reglas de duplicación y de conducción de voces de V y V7, medidas desde el acorde que tonicia.</p>
      <ul>
        <li>La <b>sensible temporal</b> (la tercera de V/x) resuelve <b>hacia arriba por semitono</b> a la fundamental del destino, y <b>nunca se duplica</b>.</li>
        <li>La <b>séptima del acorde</b> de V7/x resuelve <b>hacia abajo por grados conjuntos</b>.</li>
        <li>Como en V7 → I, un V7/x completo resuelve en un destino incompleto (fundamental triplicada, quinta omitida), y un V7/x incompleto (quinta omitida, fundamental duplicada) en uno completo.</li>
        <li>Evita las quintas y octavas paralelas, como siempre. Mantén la nota cromática en la voz que tenía la forma natural (F en una voz, F♯ en la misma voz a continuación), en lugar de dejar que F y F♯ caigan en voces distintas de acordes vecinos (una falsa relación).</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C mayor: I, V7 de V, V, I a cuatro voces; F sostenido sube a G, C baja a B", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>En la figura, cada voz es una línea a través de las alturas. El F♯ del alto (rojo) sube un semitono hasta G; el C de la soprano, la séptima (azul), baja a B. Las demás voces toman las notas más cercanas.</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "V7/V → V a cuatro voces",
  },
  {
    kicker: '7.2', title: "Sugerir una dominante secundaria", sub: "una línea de bajo bajo ♯4̂ → 5̂",
    body: `
      <p class="lede">Cuando escribes una línea de bajo bajo una melodía dada, las dos líneas sugieren acordes. Una altura cromática en la melodía puede sugerir una tonicización.</p>
      <p>El caso más común: ♯${deg(4)} que sube a ${deg(5)}. F♯ a G en C mayor es la sensible de G que va a su tónica, así que sugiere V/V (o V7/V) yendo a V. Armoniza el F♯ con un bajo en D (V/V en estado fundamental), nunca con F♯ también en el bajo: eso duplicaría la sensible temporal.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C mayor, soprano E D C A F sostenido G sobre el bajo C B C F D G: I, V6, I, IV, V de V, V" })}
      <p>La misma idea funciona en el bajo: una línea de bajo ${deg(4)}, ♯${deg(4)}, ${deg(5)} (F, F♯, G) pone la sensible temporal en el bajo, V<sup>6</sup>/V o V<sup>6</sup><sub>5</sub>/V, como en la frase de apertura de este capítulo. Otras notas cromáticas apuntan a otros destinos: ♯${deg(1)} → ${deg(2)} sugiere V/ii, ♯${deg(5)} → ${deg(6)} sugiere V/vi, y ♭${deg(7)} → ${deg(6)} la séptima de V7/IV.</p>
      <p>Rotula las armonías sugeridas con números romanos y arábigos, escribiendo la barra para el acorde aplicado (V/V, V<sup>6</sup>/V).</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "♯4̂ → 5̂ sobre el bajo",
  },
  {
    kicker: '7.3', title: "Acordes de sensible secundarios", sub: "vii°/x, vii°7/x y viiø7/x",
    body: `
      <p class="lede">Un acorde también puede tonicizarse con su propio acorde de sensible: un <b>acorde de sensible</b> <b>secundario</b> (aplicado), llamado también acorde de séptima disminuida secundario. Su fundamental es la sensible del acorde que se tonicia.</p>
      <p>vii°7/V en C mayor tonicia G: su fundamental es la sensible de G, F♯ (♯${deg(4)} de C), y apila tres terceras menores, ${spell(M.KEY, 'viio7/V')}. vii°7/ii tonicia ii (D menor) y se construye sobre C♯, ♯${deg(1)}.</p>
      <ul>
        <li>El <b>totalmente disminuido</b> (vii°7/x, tres terceras menores) puede tonicizar <b>cualquier</b> tríada mayor o menor.</li>
        <li>El <b>semidisminuido</b> (viiø7/x, una tercera mayor arriba) aparece de forma natural solo en el modo mayor, así que solo puede tonicizar tríadas <b>mayores</b>: viiø7/V (${spell(M.KEY, 'viiø7/V')}) y viiø7/IV, nunca viiø7/ii.</li>
        <li>La tríada, vii°/x, se usa como el vii° diatónico: solo en <b>primera inversión</b>, vii°<sup>6</sup>/x. Los acordes de séptima pueden estar en cualquier inversión que requiera el contexto.</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C mayor: vii totalmente disminuido siete de V a V, vii semidisminuido siete de V a V, vii disminuido seis de ii a ii" })}
      <p>De oído, un acorde de séptima disminuida tiene un sonido tenso y simétrico: todas las terceras del mismo tamaño. Escucha esa tensión resolviendo en una tríada mayor o menor cuya fundamental está un semitono por encima de la fundamental del acorde.</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "Tres terceras menores sobre F♯",
  },
  {
    kicker: '7.3', title: "Escribir acordes de sensible secundarios", sub: "un semitono hacia abajo, y luego apilar terceras",
    body: `
      <p class="lede">Para escribir vii°7/x: busca la fundamental del destino, baja una segunda menor hasta su sensible y apila tres terceras menores. Para viiø7/x haz mayor la última tercera.</p>
      <p>La sensible está siempre un semitono por debajo de la fundamental del destino, escrita con la letra siguiente hacia abajo: para E♭ la sensible es D (no C♯). La séptima disminuida por encima es entonces una tercera menor sobre la quinta, a menudo un bemol: E♭ en vii°7/V de C, D♭ en vii°7/IV.</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x (solo destinos mayores)"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>En ${kn(M.MINOR)}, la forma totalmente disminuida sirve para todos los destinos: ${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}.</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A menor: vii disminuido siete de iv a iv, vii disminuido siete de V a V", oct: 4 })}
      <p>La figura lleva ahora vii°7/x sobre cada destino. Comparte tres notas con V7/x: vii°7/V (F♯ A C E♭) es V7/V (D F♯ A C) sin su fundamental, con E♭ añadido arriba. Ambos conducen al mismo destino mediante la misma sensible temporal.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "vii°7/x, escrito sobre cada destino",
  },
  {
    kicker: '7.4', title: "Conducción de voces de los acordes de sensible secundarios", sub: "cada voz se mueve por grados conjuntos",
    body: `
      <p class="lede">Conduce a voces los acordes de sensible secundarios como harías con el vii° y el vii°7 diatónicos, medidos desde el destino: se aplican las mismas duplicaciones y resoluciones.</p>
      <ul>
        <li>La fundamental, la <b>sensible temporal</b>, sube un semitono hasta la fundamental del destino. No la dupliques.</li>
        <li>La <b>séptima</b> resuelve <b>hacia abajo por grados conjuntos</b> (en vii°7/V de C, de E♭ a D).</li>
        <li>La quinta suele bajar por grados conjuntos; la tercera puede subir o bajar (aquí A baja a G, así que la sensible de C, B, no se duplica en V).</li>
        <li>vii°<sup>6</sup>/x, la tríada, duplica su tercera (el bajo), igual que vii°<sup>6</sup>.</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C mayor: IV, vii totalmente disminuido siete de V, V, I a cuatro voces; F sostenido sube a G, E bemol baja a D", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>En la figura, cada voz de vii°7/V se mueve por grados conjuntos hasta V: F♯ (bajo) sube a G, E♭ (tenor) baja a D, C (soprano) baja a B, A (alto) baja a G.</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "vii°7/V → V a cuatro voces",
  },
  {
    kicker: '7.4', title: "Errores con acordes secundarios", sub: "notas de tendencia sin resolver, duplicaciones, paralelismos",
    body: `
      <p class="lede">La mayoría de los errores con acordes aplicados provienen de olvidar que sus notas alteradas son notas de tendencia.</p>
      <ul>
        <li><b>La sensible temporal no sube</b> (aquí F♯ baja a D), o se duplica.</li>
        <li><b>La séptima no baja</b>: salta o sube (aquí E♭ salta hacia arriba a G).</li>
        <li><b>Quintas u octavas paralelas</b>, sobre todo cuando V/x y su destino están ambos en estado fundamental, con sus fundamentales a una quinta.</li>
        <li><b>Una grafía incorrecta</b>: la sensible escrita enarmónicamente (G♭ por F♯) o el acorde construido sobre la nota equivocada.</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "Incorrecto: vii totalmente disminuido siete de V a V con la séptima saltando hacia arriba y la sensible bajando", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "Correcto: la séptima baja a D y la sensible sube a G", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>Las dos versiones de arriba usan los mismos acordes. En el examen, comprueba cada acorde aplicado: ¿está su sensible un semitono por debajo de la fundamental del acorde siguiente, y va hacia allí? ¿Baja su séptima por grados conjuntos?</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "Bien y mal",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "Una frase en C mayor que tonicia V por un momento: IV, luego V⁶₅/V con F♯ en el bajo, luego V. El bajo sube F, F♯, G por semitonos.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C mayor"], ['now', n ? rn(n) : 'rest'], ["nota cromática", 'F♯']]; } },
  applied: { text: "V⁶₅/V es el acorde de séptima de dominante de G en primera inversión. Su tercera, F♯, es la sensible de G; su séptima, C, baja a B.", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯ (la tercera)"], ["resuelve a", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "V, el acorde que se tonicia. Precedido de su propia dominante, suena por un momento como una tónica; el acorde siguiente, I, devuelve a C.", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "Cada acorde de la frase en el teclado. Las teclas del acorde aplicado son rojas, las de su destino azules.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C mayor usa solo las teclas blancas. Una tecla negra en C mayor es una nota cromática: un grado alterado de la escala.", facts: () => [["C mayor", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "La tonalidad principal: la tónica con la que la pieza empieza y termina. La tonicización no la cambia.", facts: () => [['tonic', 'C'], ['signature', "sin sostenidos ni bemoles"]] },
  tmp: { text: "Con F elevado a F♯, las notas alrededor de G son las de G mayor, y G suena como una tónica. El F♯ es ♯4̂ en C y la sensible en G.", facts: s => [["grado alterado", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["tónica temporal", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "G tonicizado" : "C mayor"]] },
  diatonic: { text: "Las siete tríadas de C mayor. Cinco de ellas, las mayores y menores, pueden tonicizarse; I ya es la tónica, y vii° es disminuida y no puede.", facts: s => [["destino ahora", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii° (disminuida)"]] },
  vx: { text: "V7/x: un acorde de séptima de dominante cuya fundamental está una quinta justa por encima de la fundamental del destino. Su tercera es la sensible temporal (roja cuando necesita una alteración).", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["resuelve a", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x: un acorde de séptima disminuida cuya fundamental es la sensible del destino, un semitono por debajo de su fundamental.", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["resuelve a", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "Tonicización: V7/V y V en C. G suena como una tónica durante dos acordes, pero no hay cadencia en G; la frase termina con V7–I en C.", facts: () => [['key', "C mayor en todo momento"], ['tonicized', "V (G)"], ['cadence', "en C"]] },
  modrow: { text: "Modulación: después de V7/V, la música se queda en G y lo confirma con una cadencia auténtica perfecta en G. La tonalidad ha cambiado.", facts: () => [['from', "C mayor"], ['to', "G mayor"], ['cadence', "V7–I en G"]] },
  satb72: { text: "I, V7/V, V, I a cuatro voces. El V7/V completo resuelve en un V incompleto (fundamental triplicada), como un V7 completo resuelve en I.", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["errores (vlErrors)", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "F♯, la sensible temporal, sube un semitono hasta G, la fundamental de V. Nunca la dupliques.", facts: () => [['from', "F♯4 (alto)"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C, la séptima de V7/V, baja por grados conjuntos a B, la tercera de V.", facts: () => [['from', "C5 (soprano)"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "Una soprano y una línea de bajo que sugieren I, V⁶, I, IV, V/V, V: una semicadencia sobre un V tonicizado.", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂: en C mayor, F♯ a G. La melodía toma prestada la sensible de G, lo que sugiere V/V → V.", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "El acorde de sensible aplicado en el teclado, luego V. F♯ y E♭ quedan ambos fuera de C mayor.", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "Las tres notas graves, F♯ A C, forman una tríada disminuida: dos terceras menores sobre la sensible de G.", facts: () => [['root', 'F♯'], ['thirds', "m3 + m3"], ["intervalo exterior", "quinta disminuida"]] },
  dim7: { text: "vii°7/V: tres terceras menores, F♯ A C E♭. La séptima, E♭, es una séptima disminuida sobre la fundamental.", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "séptima disminuida (completa)"], ['tonicizes', "V (mayor) o cualquier tríada menor"]] },
  half7: { text: "viiø7/V: F♯ A C E, una tercera mayor arriba. Los acordes semidisminuidos aplicados solo tonicizan tríadas mayores.", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "séptima semidisminuida"], ['tonicizes', "solo tríadas mayores"]] },
  satb74: { text: "IV, vii°7/V, V, I a cuatro voces. Cada voz del acorde aplicado se mueve por grados conjuntos.", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["errores (vlErrors)", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "F♯, en el bajo, sube un semitono hasta G: la sensible temporal a la fundamental de V.", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭, la séptima de vii°7/V, baja un semitono hasta D, la quinta de V.", facts: () => [['from', "E♭4 (tenor)"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "Correcto: F♯ sube a G, E♭ baja a D, C baja a B, A baja a G.", facts: () => [["sensible", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "Incorrecto: la sensible temporal F♯ baja una tercera hasta D, y la séptima E♭ salta hacia arriba hasta G. Ambas notas de tendencia quedan sin resolver.", facts: () => [["sensible", "F♯ → D (debería subir a G)"], ['seventh', "E♭ → G (debería bajar a D)"]] },
};

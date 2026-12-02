// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Melodía, armonía y textura", sub: "la melodía, lo que va debajo y cómo se apilan las capas",
    body: `
      <p class="lede">Una <b>melodía</b> es una línea de notas sueltas que se oyen una tras otra como una tonada: la parte que tarareas.</p>
      <p>Este es el tema de “Oda a la alegría” de la Novena Sinfonía de Beethoven (1824). Si trazas una línea por sus notas ves su <b>contorno</b>, su forma: sube, baja, vuelve a subir y se asienta.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "Oda a la alegría, en C mayor" })}
      <p>Una melodía se agrupa en <b>frases</b>, oraciones musicales. Esta es una sola frase de ${M.beats(M.ODE) / 4} compases; termina descansando en ${sh(M.ODE.at(-1)[0])}, como para respirar.</p>
      <p>Este capítulo trata de la melodía y de lo que la acompaña: la <b>armonía</b> (los acordes debajo), la <b>textura</b> (cuántas capas suenan a la vez) y el <b>timbre</b> (el color de cada sonido).</p>`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "El contorno de “Oda a la alegría”",
  },
  {
    kicker: '7.1', title: "Pasos y saltos", sub: "cómo se mueve una melodía",
    body: `
      <p class="lede">De una nota a la siguiente, una melodía puede <b>repetir</b>, moverse por <b>grados</b> (al siguiente nombre de letra) o dar un <b>salto</b> (saltarse una o más).</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["“Oda a la alegría”", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["“Twinkle, Twinkle”", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>Una melodía que se mueve sobre todo por grados se llama <b>conjunta</b>: suave y fácil de cantar. Una con muchos saltos es <b>disjunta</b>: saltona y dramática.</p>
      <p>“Twinkle, Twinkle” empieza con un salto de una ${M.biggestLeap(M.TWINKLE)}.ª, de ${sh(M.TWINKLE[1][0])} hacia arriba hasta ${sh(M.TWINKLE[2][0])}, y luego baja caminando por grados. Un salto suele ir seguido de un paso en sentido contrario, lo que equilibra la línea.</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "“Twinkle, Twinkle”" })}`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "Pasos y saltos",
  },
  {
    kicker: '7.2', title: "Armonía", sub: "acordes bajo una melodía",
    body: `
      <p class="lede">La <b>armonía</b> es el sonido de dos o más notas al mismo tiempo, y cómo se mueven los acordes debajo de una melodía.</p>
      <p>“Twinkle, Twinkle” se puede armonizar solo con los tres acordes principales del capítulo 6, I, IV y V. Cada nota de la melodía pertenece al acorde que tiene debajo:</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>Las notas que se mezclan con suavidad son <b>consonantes</b>. Las notas que chocan y piden avanzar son <b>disonantes</b>. La disonancia no es mala: crea tensión, y su <b>resolución</b> en una consonancia se siente como una llegada.</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "Melodía y acordes juntos" })}`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "Acordes bajo “Twinkle”",
  },
  {
    kicker: '7.3', title: "Textura", sub: "cuántas capas hay y cómo se relacionan",
    body: `
      <p class="lede">En la música, la <b>textura</b> es cómo encajan las capas de sonido. Hay tres tipos principales:</p>
      ${tbl(['texture', "lo que oyes", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["una persona que canta sola", "un cantante con una guitarra que rasguea acordes", "un canon, cada voz con su propia línea"][i]]))}
      <p>En el canon “Row, Row, Row Your Boat”, ${M.ROUND_VOICES} grupos cantan la misma melodía, cada uno empezando ${M.ROUND_WAIT} compases después del anterior. Cada voz es una melodía completa, así que la textura es polifónica.</p>
      ${listen(M.ROW, { bpm: 150, text: "Una voz" })} ${listen(M.round(), { bpm: 150, text: `Un canon a ${M.ROUND_VOICES} voces` })}
      <p>Las texturas delgadas suenan claras y sencillas; las gruesas suenan ricas y ocupadas. Los compositores suelen cambiar de textura para marcar una sección nueva.</p>`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "Una, dos y tres capas",
  },
  {
    kicker: '7.4', title: "Timbre", sub: "el color de un sonido",
    body: `
      <p class="lede">El <b>timbre</b> es lo que hace que una flauta y una trompeta suenen distinto aunque toquen la misma nota con la misma fuerza.</p>
      <p>Los instrumentos de la orquesta se dividen en cuatro familias, según cómo producen el sonido:</p>
      ${tbl(['family', "produce sonido con", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["un arco o un dedo hace vibrar las cuerdas", "aire soplado sobre un orificio o a través de una lengüeta", "los labios del músico zumbando en una boquilla en forma de copa", "se golpean, se sacuden o se raspan"][i], eg]))}
      <p>La figura dibuja una onda simplificada para cada una. Una onda suave suena pura y suave; una onda con muchas ondulaciones agudas suena brillante y zumbona.</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "Flauta" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "Trompeta" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "Cuerdas" })}`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Cuatro familias, cuatro ondas",
  },
];

export const PLATES = {
  staff7: { text: "Un pentagrama de clave de sol.", facts: () => [['lines', '5']] },
  ode: { text: "El tema de “Oda a la alegría”, en do mayor.", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "El contorno: una línea que pasa por las notas y muestra la forma de la melodía.", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "“Oda a la alegría” como altura contra tiempo.", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "“Twinkle, Twinkle” como altura contra tiempo.", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["el salto más grande", `una ${M.biggestLeap(M.TWINKLE)}.ª`]] },
  tune: { text: "La melodía, un bloque por nota; los bloques más altos son más agudos.", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "Los acordes bajo la melodía: I, IV y V.", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["capas en la figura", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}.`, facts: () => [['includes', eg]] }])),
  wave: { text: "Una onda simplificada del sonido de la familia: suave en la flauta, más aguda y brillante en los metales.", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};

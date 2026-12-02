// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Scales, steps, altered degrees, cadences and letters come from model.js (and ../theory.js); every score is
// drawn by ../score.js and plays. The examples are written for this book.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen, parseVoice } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const N = M.NAME;
// a scale with its altered degrees marked red (the ! mark)
const marked = (tonic, m) => { const alt = new Set(M.altered(m).map(a => a.deg)); return T.scale(tonic, m).map((n, i) => `${n}w${alt.has(i % 7 + 1) ? '!' : ''}`).join(' '); };
const altWords = m => M.altered(m).map(a => `${a.dir > 0 ? 'raised' : 'lowered'} ${deg(a.deg)}`).join(' and ');
// phrases on a grand staff: melody over bass, the chords under each half-note onset, letters and cadences over the phrase
function phrases(ks, label, { bpm = 100 } = {}) {
  const mel = ks.map(k => M.PHRASES[k].mel).join(' | '), bass = ks.map(k => M.PHRASES[k].bass).join(' | '), ls = M.letters(ks);
  const on = src => { let t = 0; return parseVoice(src).filter(e => !e.bar).map(e => { const o = t; t += e.dur; return o; }); };
  const cols = [...new Set([...on(mel), ...on(bass)])].sort((a, b) => a - b), P = M.PHRASE_LEN;
  const chords = ks.flatMap(k => M.PHRASES[k].chords);
  const under = cols.map(t => t % 2 === 0 ? chords[t / 2] : '');
  const over = cols.map((t, i) => t % P === 0 ? ls[t / P] : (cols[i + 1] ?? Infinity) % P === 0 || i === cols.length - 1 ? M.cadence(ks[Math.floor(t / P)]) : '');
  return score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: mel }] }, { clef: 'bass', voices: [{ notes: bass }] }], under, over, play: true, bpm, label });
}

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Modos y forma", sub: "los siete modos; frases, períodos y secciones de una pieza",
    body: `
      <p class="lede">Toca las teclas blancas de C a C y oirás una escala mayor. Toca las mismas teclas de D a D y oirás algo distinto: los semitonos se han movido, así que la escala tiene otra forma y otro sonido.</p>
      <p>Esas siete escalas, una por cada tecla blanca, son los <b>modos</b>. La figura recorre la tónica por las teclas blancas: los semitonos (azul) permanecen entre E–F y B–C, pero caen entre grados distintos de cada modo.</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "De C a C en las teclas blancas: C jónico, la escala mayor" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "De D a D en las teclas blancas: D dórico" })}
      <p>La segunda mitad del capítulo trata de la <b>forma</b>: cómo se relacionan las frases entre sí (las letras a, a′, b), cómo dos frases forman un <b>período</b> y los nombres de las secciones de una pieza entera, desde la introducción hasta la coda.</p>
      <p>El examen pregunta por ambas cosas en música oída y escrita. Pulsa <b>Reproducir</b> en cada ejemplo y abre un desglose en la figura para oírlo.</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "Siete tónicas, un mismo conjunto de teclas",
  },
  {
    kicker: '8.1', title: "Los siete modos", sub: "jónico, dórico, frigio, lidio, mixolidio, eolio, locrio",
    body: `
      <p class="lede">Un <b>modo</b> es una escala de siete notas con su propio patrón de tonos y semitonos. Los siete modos son las siete maneras de empezar la escala de teclas blancas.</p>
      ${tbl(['mode', "teclas blancas", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>Dos son conocidos: el <b>jónico</b> es la escala mayor y el <b>eolio</b> el menor natural. Cada modo tiene exactamente dos semitonos; lo que cambia es entre qué grados caen.</p>
      <p>Escucha los modos de teclas blancas uno tras otro:</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>Cualquier modo puede empezar en cualquier altura. Un modo sobre otra tónica usa las notas de la escala mayor en la que es el mismo grado: el dórico es la escala desde ${deg(2)} de una tonalidad mayor, así que G dórico tiene las notas de ${sh(M.parentMajor('G4', 'dorian') + '4')} mayor (un bemol), y E mixolidio, la escala desde ${deg(5)}, las notas de ${sh(M.parentMajor('E4', 'mixolydian') + '4')} mayor.</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "G dórico: G A B bemol C D E F G" })}
      <p>Así que una armadura por sí sola no nombra un modo: un bemol puede ser F mayor, D menor, G dórico o cualquiera de los demás. La tónica decide.</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "La tónica sube; los semitonos se quedan",
  },
  {
    kicker: '8.1', title: "Modos con tercera mayor", sub: "jónico, lidio, mixolidio, frente a la escala mayor",
    body: `
      <p class="lede">Tres modos tienen una tercera mayor sobre la tónica, así que suenan mayores. Cada uno se aprende mejor como la escala mayor con, como máximo, un grado cambiado.</p>
      ${tbl(['mode', "comparado con el mayor", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "igual", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p>El <b>lidio</b> eleva ${deg(4)}: de la tónica a ${deg(4)} hay una cuarta aumentada, un sonido brillante y flotante.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "C lidio con su cuarto grado elevado, F sostenido, en rojo" })}
      <p>El <b>mixolidio</b> baja ${deg(7)}: no hay sensible, y el acorde sobre la séptima bajada (♭VII) a menudo pasa directamente a I, un sonido común en el folk y el rock.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "C mixolidio con su séptimo grado bajado, B bemol, en rojo" })}
      <p>Una melodía en G mixolidio: escucha el F♮ donde G mayor tendría F♯.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "Una melodía en G mixolidio; sus F becuadro en rojo" })}
      <p>En la figura, el pentagrama superior es C mayor y el inferior el modo; el grado que difiere va en rojo, y la nota a la que sustituye en azul.</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "Lidio y mixolidio frente al mayor",
  },
  {
    kicker: '8.1', title: "Modos con tercera menor", sub: "eolio, dórico, frigio, locrio, frente al menor natural",
    body: `
      <p class="lede">Cuatro modos tienen una tercera menor sobre la tónica y suenan menores. Compara cada uno con la escala menor natural (eolio) sobre la misma tónica.</p>
      ${tbl(['mode', "comparado con el menor natural", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "igual", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p>El <b>dórico</b> eleva ${deg(6)}: una escala menor con una sexta mayor, más brillante que el menor natural.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "A dórico con su sexto grado elevado, F sostenido, en rojo" })}
      <p>El <b>frigio</b> baja ${deg(2)}: un semitono justo encima de la tónica, un sonido oscuro que se oye en mucha música española y flamenca.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "A frigio con su segundo grado bajado, B bemol, en rojo" })}
      <p>El <b>locrio</b> baja tanto ${deg(2)} como ${deg(5)}. Su tríada de tónica es disminuida, así que es el modo menos estable y el más raro en la música real.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "A locrio con sus grados segundo y quinto bajados, B bemol y E bemol, en rojo" })}
      <p>Ordenados del más brillante al más oscuro, cada modo baja un grado más: ${M.BY_BRIGHT.map(N).join(', ')}.</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "Dórico, frigio y locrio frente al menor",
  },
  {
    kicker: '8.1', title: "Nombrar el modo de una melodía", sub: "la tónica, la tercera, el grado revelador",
    body: `
      <p class="lede">Para nombrar el modo de un pasaje, oído o escrito, encuentra tres cosas por orden.</p>
      <ol>
        <li><b>La tónica.</b> La altura en la que reposa la melodía: normalmente su última nota, a menudo la primera, y aquella a la que vuelve una y otra vez.</li>
        <li><b>La tercera.</b> Una tercera mayor sobre la tónica significa jónico, lidio o mixolidio; una tercera menor, eolio, dórico, frigio o locrio.</li>
        <li><b>El grado revelador.</b> Compara con el mayor paralelo o el menor natural: un ${deg(4)} elevado es lidio, un ${deg(7)} bajado mixolidio, un ${deg(6)} elevado dórico, un ${deg(2)} bajado frigio.</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "Una melodía sobre D con B becuadro en rojo" })}
      <p>Esta melodía empieza y termina en D, y D–F es una tercera menor: un modo menor. D menor natural tendría B♭; aquí cada B es becuadro (rojo), un ${deg(6)} elevado. El modo es D ${N(M.FIND_MODE[0])}.</p>
      <p>Cuidado con la armadura: la música modal suele escribirse con la armadura de la escala mayor cuyas notas usa, o con la armadura mayor o menor habitual de la tónica y alteraciones accidentales. En cualquier caso, deciden la tónica y los grados, no la armadura.</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "Una melodía con un bemol que se centra en G: G dórico" })}
      <p>Un bemol, pero la melodía se centra en G y termina allí, con B♭ (una tercera menor) y E♮ (${deg(6)} elevado frente a G menor): G dórico.</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "Encuentra la final y luego la nota reveladora",
  },
  {
    kicker: '8.2', title: "Las frases y sus letras", sub: "a a, a a′, a b",
    body: `
      <p class="lede">Una <b>frase</b> es un pensamiento musical que termina con una cadencia. Las frases que suenan parecido dan a la música unidad y la hacen fácil de recordar; las frases que difieren le dan variedad y contraste.</p>
      <p>Las frases se comparan por sus melodías y se rotulan con letras minúsculas:</p>
      <ul>
        <li><b>a a</b>: una frase y su repetición literal.</li>
        <li><b>a a′</b> (“a prima”): una frase y una repetición variada, normalmente con el mismo comienzo y un final distinto.</li>
        <li><b>a b</b>: dos frases con melodías contrastantes.</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "Frase a y luego a prima: el mismo primer compás, un final nuevo")}
      ${phrases(M.ROW.slice(2), "Frase b y luego a otra vez")}
      <p>Las cuatro frases de la figura se rotulan ${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}. La frase 2 empieza como la frase 1 pero termina distinto, así que es <i>a′</i>; la frase 3 tiene una melodía nueva, <i>b</i>; la frase 4 repite exactamente la frase 1, así que es <i>a</i> otra vez.</p>
      <p>Las letras describen la melodía. Dos frases pueden compartir melodía pero terminar con cadencias distintas (a a′), o compartir cadencia y aun así ser a b.</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a, a′, b, a",
  },
  {
    kicker: '8.2', title: "El período", sub: "antecedente y consecuente",
    body: `
      <p class="lede">Dos frases pueden combinarse en un <b>período</b>: la primera, el <b>antecedente</b>, termina con una cadencia inconclusa; la segunda, el <b>consecuente</b>, le responde con una cadencia conclusiva.</p>
      <p>Como una pregunta y su respuesta, el antecedente se detiene en un sonido inacabado, casi siempre una <b>semicadencia</b> sobre V, y el consecuente llega al reposo con una cadencia auténtica, casi siempre una <b>cadencia auténtica perfecta</b>.</p>
      ${phrases(M.PARALLEL, "Un período en C mayor: el antecedente termina en V, una semicadencia; el consecuente termina con V7 a I, una cadencia auténtica perfecta")}
      <p>Aquí el antecedente termina en V (${M.PHRASES.a.chords.slice(-2).join('–')}): una ${M.CAD_NAME[M.cadence('a')]}. El consecuente termina ${M.PHRASES.a2.chords.slice(-2).join('–')} con ${deg(1)} en la melodía: una ${M.CAD_NAME[M.cadence('a2')]}. La segunda cadencia es más fuerte que la primera, así que las dos frases forman un solo período.</p>
      <p>La prueba son las cadencias. Si ambas frases terminan de forma conclusiva, o la segunda termina más débilmente que la primera, las dos frases no forman un período.</p>
      <p>En la figura cada frase lleva su cadencia: azul para la inconclusa, rojo para la conclusiva.</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "Pregunta y luego respuesta",
  },
  {
    kicker: '8.2', title: "Períodos paralelos y contrastantes", sub: "compara los comienzos",
    body: `
      <p class="lede">Un período es <b>paralelo</b> cuando sus dos frases son melódicamente parecidas y <b>contrastante</b> cuando son melódicamente distintas.</p>
      <ul>
        <li>En un <b>período paralelo</b> el consecuente empieza como el antecedente y luego cambia para alcanzar su cadencia más fuerte: <i>a a′</i>.</li>
        <li>En un <b>período contrastante</b> el consecuente tiene una melodía distinta: <i>a b</i>.</li>
      </ul>
      ${phrases(M.CONTRAST, "Un período contrastante: el consecuente empieza con una melodía nueva y termina con una cadencia auténtica perfecta")}
      <p>Este consecuente empieza en A y desciende, mientras que el antecedente subía de E a C: una melodía nueva, así que el período es ${M.periodKind(M.CONTRAST)}. Sus cadencias son las mismas que las del período paralelo: ${M.cadence('a')}, y luego ${M.cadence('b')}.</p>
      <p>Escucha el primer compás o los dos primeros de cada frase: si el consecuente empieza con la melodía del antecedente, el período es paralelo. Los finales serán distintos en cualquier caso, porque las cadencias deben serlo.</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "Paralelo arriba, contrastante abajo",
  },
  {
    kicker: '8.2', title: "Grupos de frases y períodos dobles", sub: "cuando las frases van juntas pero no forman un solo período",
    body: `
      <p class="lede">No todo par o conjunto de frases es un período. Las agrupaciones mayores se nombran con la misma prueba, la fuerza de las cadencias.</p>
      <ul>
        <li>Un <b>grupo de frases</b> son tres o más frases que van juntas pero no se emparejan como antecedente y consecuente: a menudo varias cadencias inconclusas antes de una cadencia conclusiva al final.</li>
        <li>Un <b>período doble</b> son cuatro frases en dos pares, donde la cadencia que termina la segunda frase es más débil que la que termina la cuarta: el conjunto es un período formado por mitades de dos frases.</li>
        <li>Dos frases que terminan ambas de forma conclusiva son un <b>par de frases</b>, no un período: la primera no plantea una pregunta.</li>
      </ul>
      ${phrases(M.GROUP, "Tres frases: semicadencia, semicadencia, cadencia auténtica perfecta")}
      <p>Estas tres frases terminan con ${M.GROUP.map(k => M.cadence(k)).join(', ')}: dos finales inconclusos y luego la única cadencia conclusiva. Se rotulan ${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')} y juntas forman un grupo de frases.</p>
      <p>Los libros de texto difieren en algunos de estos nombres; el examen te pide reconocer períodos (paralelos y contrastantes) y las letras a, a′, b.</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "Tres frases, una conclusión",
  },
  {
    kicker: '8.3', title: "Secciones de una canción", sub: "introducción, estrofa, estribillo, refrán, interludio, puente",
    body: `
      <p class="lede">Las piezas más largas se construyen con secciones, y las habituales tienen nombre. En el examen estos nombres te señalan un lugar de un fragmento (“en el puente…”); no se te pedirá rotular secciones tú mismo.</p>
      <ul>
        <li><b>Introducción</b>: el pasaje inicial antes del material principal, que fija la tonalidad, el tempo y el ambiente.</li>
        <li><b>Estrofa</b>: una sección cuya música vuelve con palabras nuevas cada vez.</li>
        <li><b>Estribillo</b>: una sección que vuelve con la misma música y las mismas palabras, normalmente la idea principal de la canción.</li>
        <li><b>Refrán</b>: una o dos líneas de texto y música que regresan al final de cada estrofa; la palabra también se usa para un estribillo entero.</li>
        <li><b>Interludio</b>: un pasaje entre secciones principales, a menudo instrumental.</li>
        <li><b>Puente</b>: una sección contrastante, normalmente oída una vez, que conduce de vuelta al material conocido.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "Una estrofa que termina con un refrán de dos compases" })}
      <p>La canción de la figura tiene ${M.count(M.SONG, 'verse')} estrofas, ${M.count(M.SONG, 'chorus')} estribillos (azul: la sección que vuelve), un interludio, un puente y una coda, ${M.bars(M.SONG)} compases en total; el bloque rojo es la sección que suena.</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "Una canción, sección por sección",
  },
  {
    kicker: '8.3', title: "Coda y codetta", sub: "finales de una sección y de una pieza",
    body: `
      <p class="lede">Dos secciones cierran las cosas. Una <b>coda</b> (italiano, “cola”) termina una pieza o un movimiento entero; una <b>codetta</b> (“cola pequeña”) termina una sección dentro de él.</p>
      <ul>
        <li>Una <b>codetta</b> viene después de la cadencia final de una sección y la confirma, a menudo repitiendo la cadencia o sosteniendo la tónica, antes de la sección siguiente o de una repetición.</li>
        <li>Una <b>coda</b> viene después de la última sección principal y de la cadencia estructural final de la pieza. Puede ser unos pocos acordes o un pasaje largo, pero no añade ninguna sección principal nueva.</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "Una frase que termina con una cadencia auténtica perfecta y luego una codetta que repite V a I" })}
      <p>La frase se cierra con una cadencia auténtica perfecta; los tres compases siguientes no añaden nada nuevo, solo repiten V–I y se asientan en la tónica: una codetta.</p>
      <p>La línea de tiempo inferior de la figura es una pieza en dos secciones, ${M.PIECE.map(([n]) => n).join(', ')}: su primera sección A termina con una codetta, y el regreso de A va seguido de una coda, ${M.bars(M.PIECE)} compases en total.</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "Una codetta termina una sección; una coda, la pieza",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["comparado con", M.refName(a.m)], ["difiere en", M.altText(a.m) || "ningún grado"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`frase ${i + 1} (${ls[i]})`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "Las teclas blancas tienen sus dos semitonos en lugares fijos, E–F y B–C. Llames tónica a la tecla que llames, esos semitonos se quedan donde están, así que cada tecla de inicio da un patrón de grados distinto: un modo distinto.", facts: () => [["semitonos", "E–F, B–C"], ["teclas blancas por octava", '7']] },
  ladder: { text: "Ocho teclas blancas desde cada tónica: C jónico, D dórico, E frigio, F lidio, G mixolidio, A eolio, B locrio. Los grados cambian porque los semitonos caen en grados distintos.", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "C mayor, la referencia para los modos con tercera mayor: el jónico es idéntico, el lidio eleva 4̂, el mixolidio baja 7̂.", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "Un modo de tercera mayor sobre C, con el grado que difiere de C mayor en rojo.", facts: cmp('bright') },
  darkRef: { text: "A menor natural (eolio), la referencia para los modos con tercera menor: el dórico eleva 6̂, el frigio baja 2̂, el locrio baja 2̂ y 5̂.", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "Un modo de tercera menor sobre A, con los grados que difieren de A menor natural en rojo.", facts: cmp('dark') },
  melody: { text: "La melodía empieza y termina en D (azul), su tercera es F (menor) y su B es becuadro (rojo), un 6̂ elevado respecto a D menor: D dórico.", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["grado revelador", "B♮, 6̂ elevado"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "Una frase, con su melodía dibujada como una línea (más arriba es más agudo) y su cadencia como la etiqueta del final. Su letra compara su melodía con las otras.", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "Un período paralelo: el antecedente termina con una semicadencia, el consecuente empieza igual y termina con una cadencia auténtica perfecta.", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "Un período contrastante: las mismas cadencias, pero el consecuente tiene una melodía nueva.", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "Tres frases que van juntas, con solo la última cadencia conclusiva: un grupo de frases, no un período.", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "Una forma de canción: introducción, estrofa y estribillo dos veces (con un interludio entre medias), un puente, un último estribillo y una coda. Los estribillos (azul) vuelven con las mismas palabras y la misma música.", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "Una pieza en dos secciones: A, cerrada por una codetta; una B contrastante; A otra vez, cerrada por una coda que termina la pieza.", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};

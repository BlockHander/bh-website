// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Leer música", sub: "altura y ritmo en el papel",
    body: `
      <p class="lede">La música escrita es una gráfica: <b>hacia arriba</b> en la página es más agudo, y <b>de izquierda a derecha</b> es el tiempo.</p>
      <p>La figura toca la escala de C mayor. Cada nota está un paso más arriba en el pentagrama, y su tecla es la siguiente tecla blanca a la derecha en el teclado.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "La escala de C mayor, de C4 a C5, en negras" })}
      <p>La música usa solo siete nombres de letras, ${T.LETTERS.split('').join(' ')}, y luego empieza de nuevo. La octava nota de la escala es otra vez C, una <b>octava</b> más arriba.</p>
      <p>Este capítulo trata el pentagrama y las claves, cuánto duran las notas, el compás, los sostenidos y bemoles, y las palabras para la velocidad y la intensidad. Pulsa <b>Reproducir</b> para escuchar cualquier ejemplo, o abre una parte de la figura.</p>`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "Sube por el pentagrama, sube por el teclado",
  },
  {
    kicker: '5.1', title: "El pentagrama y las claves", sub: "líneas, espacios, clave de sol y clave de fa",
    body: `
      <p class="lede">El <b>pentagrama</b> tiene cinco líneas y cuatro espacios. Cada línea o espacio es una letra. Una <b>clave</b> al principio dice cuál.</p>
      ${tbl(['clef', "líneas (de abajo hacia arriba)", "espacios (de abajo hacia arriba)"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p>La <b>clave de sol</b> es para los sonidos más agudos: la flauta, el violín, la melodía de un cantante, la mano derecha de un pianista. La <b>clave de fa</b> es para los más graves: la tuba, el violonchelo, la mano izquierda de un pianista. Juntas forman el <b>pentagrama doble</b>.</p>
      <p>El <b>C central</b> está en una línea corta adicional, una <b>línea adicional</b>, justo debajo del pentagrama de clave de sol y justo encima del de clave de fa.</p>`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Líneas y espacios de las dos claves",
  },
  {
    kicker: '5.2', title: "Valores de las notas", sub: "cuánto dura cada nota",
    body: `
      <p class="lede">La forma de una nota dice cuánto dura, contado en <b>pulsos</b>. Cuando una negra vale un pulso:</p>
      ${tbl(['note', 'beats', "cuántas llenan una redonda"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>Cada valor es la mitad del anterior. Un <b>puntillo</b> después de una nota le suma la mitad de su valor: una blanca con puntillo dura ${M.dotted(2)} pulsos.</p>
      <p>Cada valor de nota tiene un <b>silencio</b> que le corresponde, una pausa de la misma duración.</p>
      ${listen('C5w', { bpm: 90, text: "Una redonda" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "Cuatro negras" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "Ocho corcheas" })}`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "Una redonda, dividida",
  },
  {
    kicker: '5.3', title: "Compás e indicaciones de compás", sub: "pulsos agrupados en compases",
    body: `
      <p class="lede">Los pulsos vienen en grupos llamados <b>compases</b>, separados por barras de compás. El <b>indicador de compás</b> al principio dice cómo se agrupan.</p>
      <ul class="rules"><li><b>Número de arriba:</b> cuántos pulsos hay en cada compás.</li><li><b>Número de abajo:</b> qué nota vale un pulso (4 significa la negra).</li></ul>
      ${tbl(["indicación de compás", "pulsos en un compás", "se siente como"], [['2/4', '2', "una marcha: FUERTE débil"], ['3/4', '3', "un vals: FUERTE débil débil"], ['4/4', '4', "la mayoría de las canciones pop: FUERTE débil medio débil"]])}
      <p>El primer pulso de cada compás, el <b>tiempo fuerte</b>, es el más marcado. En la figura, ${M.BEATS_RUN} pulsos forman ${M.MEASURES.join(', ')} compases de 2/4, 3/4 y 4/4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "Dos compases de 3/4, con el tiempo fuerte acentuado" })}`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "Compases de 2, 3 y 4 pulsos",
  },
  {
    kicker: '5.4', title: "Sostenidos, bemoles y armaduras", sub: "mover una nota un semitono",
    body: `
      <p class="lede">Un <b>semitono</b> es la distancia de una tecla a la tecla siguiente en un teclado, negra o blanca.</p>
      <ul class="rules"><li><b>Sostenido (♯):</b> sube una nota un semitono. F♯ es la tecla negra justo a la derecha de F.</li><li><b>Bemol (♭):</b> baja una nota un semitono. B♭ es la tecla negra justo a la izquierda de B.</li><li><b>Becuadro (♮):</b> cancela un sostenido o un bemol.</li></ul>
      <p>Un sostenido o un bemol escrito junto a una nota es una <b>alteración accidental</b>; dura hasta el final del compás.</p>
      <p>Una <b>armadura</b> pone los sostenidos o bemoles al principio de cada línea, así que valen para toda la pieza:</p>
      ${tbl(['key', "armadura"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "Alteraciones accidentales y armaduras",
  },
  {
    kicker: '5.5', title: "Tempo y dinámica", sub: "qué tan rápido y qué tan fuerte",
    body: `
      <p class="lede">El <b>tempo</b> es la velocidad del pulso. Los compositores lo escriben con palabras en italiano o en pulsos por minuto.</p>
      ${tbl(['word', 'means', "por ejemplo"], M.TEMPOS.map(([w, d, b]) => [w, d, `${b} pulsos por minuto`]))}
      <p>La <b>dinámica</b> es qué tan fuerte o suave se toca:</p>
      ${tbl(['sign', "Italiano", 'means'], M.DYN)}
      <p>Un <b>crescendo</b> significa ir poco a poco más fuerte; un <b>decrescendo</b> (o diminuendo) significa ir poco a poco más suave.</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "Un crescendo, y luego un decrescendo" })}`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "Tempo y dinámica",
  },
];

export const PLATES = {
  keyboard: { text: "Siete teclas blancas por octava, llamadas de A a G, con cinco teclas negras entre ellas.", facts: () => [["teclas blancas por octava", '7'], ["teclas negras por octava", '5']] },
  staff0: { text: "El pentagrama de clave de sol.", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "La escala de C mayor, de C a C.", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "La clave de sol, para notas más agudas.", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "La clave de fa, para notas más graves.", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "Una nota en el pentagrama: su línea o espacio da su letra.", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}s: ${M.count(v)} llenan una redonda.`, facts: () => [["pulsos cada una", `${v.beats}`], ["por redonda", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}: ${m.beats} pulsos en cada compás, el primero fuerte.`, facts: s => [['now', `pulso ${M.beatAt(s).b % m.beats + 1} de ${m.beats}`], ["compases en la figura", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "Un pentagrama de clave de sol.", facts: () => [['clef', 'treble']] },
  kb4: { text: "Una octava de teclas, de C a C. Cada tecla está a un semitono de la siguiente.", facts: () => [["semitonos en una octava", '12']] },
  changed: { text: "La nota, cambiada por una alteración accidental.", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `La armadura de ${T.keyName(k)}.`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "Tres pulsos en tres tempos.", facts: () => M.TEMPOS.map(([w, , b]) => [w, `${b} por minuto`]) },
  dynamics: { text: "Ocho notas, cada vez más fuertes, y luego más suaves.", facts: () => [['from', 'p'], ['to', 'f'], ["regresa a", 'p']] },
};

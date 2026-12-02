// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Altura y melodía", sub: "agudo y grave, arriba y abajo, paso y salto",
    body: `
      <p class="lede">Todo sonido musical tiene una <b>altura</b>: qué tan agudo o grave es.</p>
      <p>Una <b>melodía</b> es una línea de alturas, una tras otra: la parte de una canción que cantas o tarareas.</p>
      <p>La figura dibuja “Twinkle, Twinkle, Little Star” con puntos. Los puntos más altos son notas más agudas. La línea roja los une.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star: C C G G A A G, F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "Una melodía, en puntos",
  },
  {
    kicker: "6.1 · Grados K–1", title: "Agudo y grave", sub: 'pitch',
    body: `
      <p class="lede">La <b>altura</b> es qué tan agudo o grave es un sonido.</p>
      <p>El pío de un pájaro es agudo. El retumbar de un tambor grande es grave.</p>
      <p>En un xilófono, las barras <b>cortas</b> suenan <b>agudo</b> y las barras <b>largas</b> suenan <b>grave</b>. Aquí hay ${M.BARS.length} barras, de ${sh(M.BARS[0])} hasta la siguiente ${sh(M.BARS.at(-1))}.</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "Subir por las barras y bajar de regreso" })}
      <p>Los instrumentos grandes suelen sonar más grave que los pequeños: una tuba más grave que una trompeta, un violonchelo más grave que un violín.</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "Barras más cortas, sonidos más agudos",
  },
  {
    kicker: "6.2 · Grados 1–2", title: "La melodía se mueve", sub: "sube, baja o se queda igual",
    body: `
      <p class="lede">De una nota a la siguiente, una melodía <b>sube</b>, <b>baja</b> o se queda <b>igual</b>.</p>
      <p>Canta “Mary Had a Little Lamb”. Empieza bajando: ${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}. Luego vuelve a subir. Luego repite una nota: ${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb: E D C D E E E, D D D, E G G" })}
      <p>La forma que hacen las notas, hacia arriba y hacia abajo, es el <b>contorno</b> de la melodía. La línea roja lo dibuja.</p>
      <p>Puedes mostrar el contorno con la mano: arriba para las notas agudas, abajo para las graves.</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "El contorno de una melodía",
  },
  {
    kicker: "6.3 · Grados 2–3", title: "El pentagrama", sub: "cinco líneas, cuatro espacios",
    body: `
      <p class="lede">La música se escribe en un <b>pentagrama</b>: ${M.LINES.length} líneas y ${M.SPACES.length} espacios.</p>
      <p>Una nota puede estar <b>en una línea</b> (la línea la atraviesa) o <b>en un espacio</b> (entre dos líneas). Entre más arriba en el pentagrama, más aguda es la altura.</p>
      <p>La <b>clave de sol</b> del principio nos dice los nombres. De abajo hacia arriba:</p>
      <ul class="rules">
        <li>Líneas: <b>${M.LINES.map(sh).join(' ')}</b>, “Every Good Boy Does Fine” (una frase en inglés para recordarlas).</li>
        <li>Espacios: <b>${M.SPACES.map(sh).join(' ')}</b>, que forman la palabra FACE.</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "Las notas en las líneas E G B D F, luego las notas en los espacios F A C E" })}
      <p>La música usa siete letras, de la A a la G, y luego empieza otra vez.</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Líneas y espacios",
  },
  {
    kicker: "6.4 · Grados 2–4", title: "Pasos, saltos cortos y saltos grandes", sub: "cuánto se mueve una melodía",
    body: `
      <p class="lede">Una melodía puede moverse poco o mucho.</p>
      <ul class="rules">
        <li>Un <b>paso</b> va a la nota que sigue: de línea a espacio, o de espacio a línea. De ${sh(M.MOVES[0][1])} a ${sh(M.MOVES[0][2])} es un paso.</li>
        <li>Un <b>salto corto</b> se salta una nota: de línea a línea, o de espacio a espacio. De ${sh(M.MOVES[1][1])} a ${sh(M.MOVES[1][2])} es un salto corto.</li>
        <li>Un <b>salto grande</b> llega más lejos. De ${sh(M.MOVES[2][1])} hasta ${sh(M.MOVES[2][2])} es un salto grande.</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "Un paso de E a F, un salto corto de E a G, un salto grande de E a C" })}
      <p>Muchas melodías se mueven sobre todo por pasos, con algunos saltos cortos y grandes para dar sorpresa.</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "Un paso, un salto corto, un salto grande",
  },
  {
    kicker: "6.5 · Grados 3–5", title: "La escala", sub: "do, re, mi",
    body: `
      <p class="lede">Una <b>escala</b> es un conjunto de notas en orden, como una escalera.</p>
      <p>Esta es la escala de do mayor: ${M.SCALE.map(sh).join(' ')}. Al cantarla, a sus notas se les dice <b>${M.SOLFA.join(' ')}</b>.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "La escala de do mayor con do re mi fa sol la si do" })}
      <p>La primera nota, <b>do</b>, se siente como el hogar. Muchas melodías terminan ahí. Cantadas completas, “Twinkle” y “Mary Had a Little Lamb” terminan en ${sh(M.SCALE[0])}, que es do.</p>
      <p>La última nota de la escala es otra vez do, ${M.SOLFA.length - 1} pasos más arriba: la misma letra, una <b>octava</b> más alta.</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "De do a do",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "Una melodía: una nota tras otra.", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "La línea une las notas: sube, baja, sube.", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "Las barras cortas suenan agudo; las barras largas suenan grave.", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "Un golpe en cada pulso.", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "Más arriba en el pentagrama es más agudo.", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "“Mary Had a Little Lamb”: baja, sube y luego repite la misma nota.", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "El contorno: la forma que hace la melodía.", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "Cinco líneas y cuatro espacios.", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "Una nota, subiendo por las líneas y luego por los espacios.", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "una línea" : "un espacio"]]; } },
  staff64: { text: "Cada movimiento empieza en E, la línea de abajo.", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `Un ${k}: de ${sh(a)} a ${sh(b)}.`, facts: () => [["letras que avanza", `${M.move(a, b)}`]] }])),
  keys: { text: "Las teclas blancas de C a C.", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "La escala: una escalera de notas.", facts: () => [["pasos hacia arriba", `${M.SCALE.length - 1}`]] },
  climber: { text: "Sube de do a do, y regresa a casa.", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};

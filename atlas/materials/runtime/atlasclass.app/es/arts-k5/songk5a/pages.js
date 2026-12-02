// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every song and section comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
// a melody written as measures of four beats: barlines put back between the model's notes
const bars = src => { const out = []; let t = 0; for (const tok of src.split(' ')) { if (t && t % 4 === 0) out.push('|'); out.push(tok); t += { w: 4, h: 2, q: 1, e: 0.5 }[tok.at(-1)]; } return out.join(' '); };
const TW = M.PHRASES.map(p => p.play).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Forma musical", sub: "igual y diferente: repetición, AB, ABA, cánones",
    body: `
      <p class="lede">La <b>forma</b> es el plan de una pieza de música: qué partes son iguales y cuáles son diferentes.</p>
      <p>Nombramos las partes con letras. La primera parte es <b>A</b>. Algo nuevo es <b>B</b>. Cuando vuelve la primera parte, es <b>A</b> otra vez.</p>
      <p>Escucha lo que regresa. Oír una parte que ya conoces es como volver a ver a un amigo.</p>
      <p>${listen(TW, { bpm: 140, text: "“Twinkle, Twinkle, Little Star”: A, B, A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A, B, A",
  },
  {
    kicker: "8.1 · Grados K–2", title: "Igual y diferente", sub: "frases: oraciones musicales",
    body: `
      <p class="lede">Una <b>frase</b> es una oración musical. Termina donde tomarías aire.</p>
      <p>“Twinkle, Twinkle, Little Star” tiene ${M.PHRASES.length} frases. Algunas son <b>iguales</b>. Otras son <b>diferentes</b>.</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `Frases ${i + 1} y ${i + 2}, marcadas ${M.PHRASES[i].kind} y ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>Las frases ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} y ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} son iguales entre sí. Las dos últimas frases son iguales a las dos primeras.</p>
      <p>En la figura, las frases que coinciden tienen cuentas del mismo color. Las cuentas más altas son notas más agudas.</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "Seis frases de “Twinkle, Twinkle”",
  },
  {
    kicker: "8.2 · Grados 2–3", title: "Signos de repetición", sub: "tócalo otra vez",
    body: `
      <p class="lede">Un <b>signo de repetición</b> te dice que toques una parte otra vez.</p>
      <p>Es una barra gruesa y una delgada con dos puntos. Los puntos miran hacia la música que se repite. Toca hasta el signo de repetición final, regresa al signo de repetición inicial y toca esa parte una vez más.</p>
      <p>En la figura, el primer compás de “Hot Cross Buns” está entre signos de repetición. Se escriben tres compases, pero se tocan cuatro.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "Hot Cross Buns escrita completa: el primer compás dos veces, luego otros dos" })}
      <p>Un signo de repetición ahorra escribir la misma música dos veces.</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "Compás 1, dos veces",
  },
  {
    kicker: "8.3 · Grados 2–4", title: "Forma AB", sub: "dos partes diferentes",
    body: `
      <p class="lede">Una pieza en <b>forma AB</b> tiene dos partes, y son diferentes. También se llama forma <b>binaria</b>, por la palabra que significa dos.</p>
      <p>Aquí hay una melodía corta hecha para esta página.</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "A y luego B" })}</p>
      <p>La parte A se mueve suavemente en pulsos parejos, subiendo y bajando por las mismas tres notas. La parte B es diferente: notas más rápidas que suben más alto.</p>
      <p>Escucha el cambio. Una parte nueva puede tener notas nuevas, un ritmo nuevo o un sentimiento nuevo.</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A, luego B",
  },
  {
    kicker: "8.4 · Grados 2–4", title: "Forma ABA", sub: "lejos, y de regreso a casa",
    body: `
      <p class="lede">En la <b>forma ABA</b>, la primera parte regresa al final. También se llama forma <b>ternaria</b>, por la palabra que significa tres.</p>
      <p>“Twinkle, Twinkle, Little Star” está en forma ABA.</p>
      <ul class="rules">
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>: “Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA es como un viaje: sales de casa, vas a un lugar nuevo y regresas a casa.</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle: A, B, A",
  },
  {
    kicker: "8.5 · Grados 3–5", title: "Cánones", sub: "una melodía, que empieza en momentos distintos",
    body: `
      <p class="lede">En un <b>canon</b>, todos cantan la misma melodía, pero empiezan en momentos distintos.</p>
      <p>En “Frère Jacques” (“Are You Sleeping?”), una voz nueva empieza cada ${M.ENTRY} compases. Mientras un grupo canta “Brother John,” el siguiente empieza “Are you sleeping?”</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "Los primeros cuatro compases de Frère Jacques como canon: la segunda voz descansa dos compases y luego empieza" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "Una voz" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "Dos voces, como un canon" })}</p>
      <p>La melodía está escrita de modo que sus partes encajan cuando se traslapan. Con ${M.VOICES} voces, la canción dura ${M.MEASURES} compases en lugar de ${M.FRERE.length}.</p>
      <p>“Row, Row, Row Your Boat” también es un canon.</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "“Frère Jacques” a tres voces",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "La primera parte.", facts: () => [['letter', 'A']] },
  openB: { text: "Algo nuevo.", facts: () => [['letter', 'B']] },
  openA2: { text: "La primera parte regresa.", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["igual a", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "“Hot Cross Buns”, con su primer compás entre signos de repetición.", facts: () => [['written', "3 compases"], ['played', "4 compases"]] },
  notes: { text: "Cada nota se pone roja mientras suena.", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "Signos de repetición inicial y final: los puntos miran hacia la música que se repite.", facts: () => [['repeat', "compás 1"]] },
  playhead: { text: "Dónde va quien toca ahora.", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["vez", `${w.pass}`]]; } },
  sectionA: { text: "La primera idea.", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "Una idea diferente.", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "Dónde va la música ahora.", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A: la primera parte.", facts: () => [['phrases', "1 y 2"]] },
  abaB: { text: "B: la parte de en medio, diferente.", facts: () => [['phrases', "3 y 4"]] },
  abaA2: { text: "A otra vez: igual que la primera parte.", facts: () => [['phrases', "5 y 6"]] },
  home: { text: "La primera parte regresa al final.", facts: () => [['form', 'ABA'], ["también llamado", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `Voz ${v + 1}.`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["empieza en el compás", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "aún no" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "Palabras diferentes al mismo tiempo, y encajan.", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};

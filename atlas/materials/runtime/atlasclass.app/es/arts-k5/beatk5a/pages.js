// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["Caliente", 'cross', 'buns,', 'hot', 'cross', 'buns,', "Uno", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Pulso y ritmo", sub: "el pulso constante y los sonidos largos y cortos sobre él",
    body: `
      <p class="lede">La música se mueve en el tiempo. Debajo de casi todas las canciones hay un <b>pulso</b> constante.</p>
      <p>Escucha. El tambor suena una vez en cada pulso: ${M.BPM} golpes en un minuto. Marca el pulso con las palmas sobre las rodillas.</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "Toca el pulso" })}
      <p>En este capítulo: el pulso, el ritmo, cómo leer notas y silencios, los pulsos en grupos, y rápido y lento.</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "Un pulso constante",
  },
  {
    kicker: "5.1 · Grados K–2", title: "El compás", sub: "constante, como un latido",
    body: `
      <p class="lede">El <b>pulso</b> es el latido constante que sientes en la música.</p>
      <p>Sigue y sigue, siempre a la misma distancia, como el latido de tu corazón o el tic de un reloj. Puedes aplaudirlo, golpearlo o marchar con él.</p>
      <p>Un <b>metrónomo</b> mantiene un pulso constante. Se balancea una vez en cada pulso. Aquí está puesto a ${M.BPM} pulsos por minuto.</p>
      <p>Muchas veces contamos los pulsos de cuatro en cuatro: 1, 2, 3, 4, 1, 2, 3, 4.</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "Un metrónomo y el pulso",
  },
  {
    kicker: "5.2 · Grados K–2", title: "Ritmo", sub: "sonidos largos y cortos sobre el pulso",
    body: `
      <p class="lede">El <b>ritmo</b> es el patrón de sonidos largos y cortos en la música.</p>
      <p>Di “Hot cross buns” al compás del pulso. “Hot” y “cross” duran un pulso cada una. “Buns” es más larga: dura ${beats(M.VAL.h)}.</p>
      <p>El pulso se mantiene constante (azul). El ritmo cambia (rojo). Juntas, las palabras duran ${M.total(M.BUNS)} pulsos.</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns: E D C, E D C, luego ocho notas rápidas, luego E D C" })}
      <p>Las palabras de una canción casi siempre siguen su ritmo. Aplaude las palabras y estarás aplaudiendo el ritmo.</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "Hot cross buns, sobre el pulso",
  },
  {
    kicker: "5.3 · Grados 1–3", title: "Notas y silencios", sub: "cuánto dura cada sonido",
    body: `
      <p class="lede">La forma de una nota dice cuánto dura.</p>
      <ul class="rules">
        <li>Una <b>negra</b> dura ${beats(M.VAL.q)}. Di “ta”.</li>
        <li>Dos <b>corcheas</b> comparten un pulso: cada una dura medio pulso. Di “ti-ti”.</li>
        <li>Una <b>blanca</b> dura ${beats(M.VAL.h)}.</li>
        <li>Una <b>redonda</b> dura ${beats(M.VAL.w)}.</li>
        <li>Un <b>silencio de negra</b> es ${beats(1)} de silencio.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "Negra, dos corcheas, blanca; negra, silencio de negra, blanca; redonda" })}
      <p>Un silencio también es parte del ritmo: el pulso sigue aunque nadie toque.</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "Cinco valores, cada uno sobre sus pulsos",
  },
  {
    kicker: "5.4 · Grados 2–4", title: "Pulsos en grupos", sub: "compases, barras de compás y métrica",
    body: `
      <p class="lede">Los pulsos vienen en grupos. El primer pulso de cada grupo es el <b>fuerte</b>.</p>
      <p>En la partitura, las <b>barras de compás</b> dividen la música en <b>compases</b>. Cada compás contiene un grupo.</p>
      <p>En el compás de <b>4/4</b> hay ${M.METERS[0][0]} pulsos: FUERTE, débil, débil, débil. Las marchas suelen ir en 4.</p>
      <p>En el compás de <b>3/4</b> hay ${M.METERS[1][0]}: FUERTE, débil, débil. Un vals va en 3.</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Toca 4/4" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Toca 3/4" })}
      <p>El número de arriba de la indicación de compás dice cuántos pulsos hay en cada compás.</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "Grupos de 4 y grupos de 3",
  },
  {
    kicker: "5.5 · Grados K–3", title: "Rápido y lento", sub: 'tempo',
    body: `
      <p class="lede">El <b>tempo</b> es qué tan rápido o lento va el pulso.</p>
      <p>Los músicos cuentan el tempo en pulsos por minuto. Entre más grande es el número, más rápido es el pulso.</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>: ${m}, unos ${b} pulsos por minuto</li>`).join('')}</ul>
      <p>En ${M.RUN} segundos, el metrónomo lento se balancea ${M.beatsIn(M.TEMPI[0][2], M.RUN)} veces y el rápido ${M.beatsIn(M.TEMPI[2][2], M.RUN)} veces.</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot cross buns, lento" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot cross buns, rápido" })}
      <p>La misma canción puede ir rápida o lenta. Un tempo rápido puede sentirse alegre o agitado; uno lento, tranquilo o triste.</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo, andante, allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "medio pulso cada una" : v === 'r' ? "1 pulso de silencio" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "Un golpe por cada pulso.", facts: () => [["pulsos por minuto", `${M.BPM}`]] },
  beats: { text: "Cada bloque es un pulso. El rojo es el de ahora.", facts: s => [['beat', `${M.beatAt(s.c).b % 8 + 1} de 8`]] },
  metronome: { text: "Se balancea una vez en cada pulso.", facts: () => [["pulsos por minuto", `${M.BPM}`], ["un pulso", `${M.BEAT} s`]] },
  steady: { text: "Constante: todos los pulsos a la misma distancia.", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "El pulso sigue, constante, debajo de las palabras.", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "Sonidos largos y cortos: el ritmo de las palabras.", facts: () => [["corto (1 pulso)", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["largo (2 pulsos)", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "Dónde va la canción ahora.", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "Una negra: “ta”."),
  eighths: val('e', "Dos corcheas en un pulso: “ti-ti”."),
  half: val('h', "Una blanca: se sostiene dos pulsos."),
  rest: val('r', "Un silencio de negra: un pulso de silencio."),
  whole: val('w', "Una redonda: se sostiene cuatro pulsos."),
  playhead2: { text: "Contando, un pulso a la vez.", facts: () => [["pulsos en total", `${M.READ_BEATS}`]] },
  four: { text: "4/4: cuatro pulsos en un compás.", facts: () => [['strong', "pulso 1"], ['weak', "pulsos 2, 3, 4"]] },
  three: { text: "3/4: tres pulsos en un compás.", facts: () => [['strong', "pulso 1"], ['weak', "pulsos 2, 3"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["pulsos por minuto", `${b}`], [`pulsos en ${M.RUN} s`, `${M.beatsIn(b, M.RUN)}`]] }])),
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = 'E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h';
const BUNS_WORDS = ['Hot', 'cross', 'buns,', 'hot', 'cross', 'buns,', 'One', 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Beat and rhythm', sub: 'the steady pulse, and the long and short sounds over it',
    body: `
      <p class="lede">Music moves in time. Under almost every song there is a steady <b>beat</b>.</p>
      <p>Listen. The drum taps once for each beat: ${M.BPM} taps in a minute. Pat your knees along with it.</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: 'Play the beat' })}
      <p>In this chapter: the beat, rhythm, how to read notes and rests, beats in groups, and fast and slow.</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: 'A steady beat',
  },
  {
    kicker: '5.1 · Grades K–2', title: 'The beat', sub: 'steady, like a heartbeat',
    body: `
      <p class="lede">The <b>beat</b> is the steady pulse you feel in music.</p>
      <p>It goes on and on, the same distance apart, like your heartbeat or a clock’s tick. You can clap it, tap it or march to it.</p>
      <p>A <b>metronome</b> keeps a steady beat. It swings once for each beat. Here it is set to ${M.BPM} beats a minute.</p>
      <p>We often count beats in fours: 1, 2, 3, 4, 1, 2, 3, 4.</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: 'A metronome and the beat',
  },
  {
    kicker: '5.2 · Grades K–2', title: 'Rhythm', sub: 'long and short sounds over the beat',
    body: `
      <p class="lede"><b>Rhythm</b> is the pattern of long and short sounds in music.</p>
      <p>Say “Hot cross buns” in time with the beat. “Hot” and “cross” each take one beat. “Buns” is longer: it lasts ${beats(M.VAL.h)}.</p>
      <p>The beat stays steady (blue). The rhythm changes (red). Together the words take ${M.total(M.BUNS)} beats.</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: 'Hot Cross Buns: E D C, E D C, then eight quick notes, then E D C' })}
      <p>The words of a song usually follow its rhythm. Clap the words and you are clapping the rhythm.</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: 'Hot cross buns, over the beat',
  },
  {
    kicker: '5.3 · Grades 1–3', title: 'Notes and rests', sub: 'how long each sound lasts',
    body: `
      <p class="lede">A note’s shape tells how long it lasts.</p>
      <ul class="rules">
        <li>A <b>quarter note</b> lasts ${beats(M.VAL.q)}. Say “ta.”</li>
        <li>Two <b>eighth notes</b> share one beat: each lasts half a beat. Say “ti-ti.”</li>
        <li>A <b>half note</b> lasts ${beats(M.VAL.h)}.</li>
        <li>A <b>whole note</b> lasts ${beats(M.VAL.w)}.</li>
        <li>A <b>quarter rest</b> is ${beats(1)} of silence.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: 'C5q C5e C5e C5h | C5q rq C5h | C5w', play: true, bpm: M.BPM, label: 'Quarter, two eighths, half; quarter, quarter rest, half; whole' })}
      <p>A rest is part of the rhythm too: the beat keeps going even when no one plays.</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: 'Five values, each over its beats',
  },
  {
    kicker: '5.4 · Grades 2–4', title: 'Beats in groups', sub: 'measures, bar lines and meter',
    body: `
      <p class="lede">Beats come in groups. The first beat of each group is the <b>strong</b> one.</p>
      <p>On paper, <b>bar lines</b> split the music into <b>measures</b>. Each measure holds one group.</p>
      <p>In <b>4/4</b> time there are ${M.METERS[0][0]} beats in a measure: STRONG, weak, weak, weak. Marches often go in 4.</p>
      <p>In <b>3/4</b> time there are ${M.METERS[1][0]}: STRONG, weak, weak. A waltz is in 3.</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : 'C5q>').join(' '), { bpm: 120, text: 'Play 4/4' })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : 'C5q>').join(' '), { bpm: 120, text: 'Play 3/4' })}
      <p>The top number of the time signature says how many beats are in each measure.</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: 'Groups of 4 and groups of 3',
  },
  {
    kicker: '5.5 · Grades K–3', title: 'Fast and slow', sub: 'tempo',
    body: `
      <p class="lede"><b>Tempo</b> is how fast or slow the beat goes.</p>
      <p>Musicians count tempo in beats a minute. The bigger the number, the faster the beat.</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>: ${m}, about ${b} beats a minute</li>`).join('')}</ul>
      <p>In ${M.RUN} seconds, the slow metronome swings ${M.beatsIn(M.TEMPI[0][2], M.RUN)} times and the fast one ${M.beatsIn(M.TEMPI[2][2], M.RUN)} times.</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: 'Hot cross buns, slow' })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: 'Hot cross buns, fast' })}
      <p>The same song can be fast or slow. A fast tempo can feel happy or busy; a slow one, calm or sad.</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: 'Largo, andante, allegro',
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? 'half a beat each' : v === 'r' ? '1 beat of silence' : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: 'One tap for each beat.', facts: () => [['beats a minute', `${M.BPM}`]] },
  beats: { text: 'Each block is one beat. The red one is now.', facts: s => [['beat', `${M.beatAt(s.c).b % 8 + 1} of 8`]] },
  metronome: { text: 'It swings once for each beat.', facts: () => [['beats a minute', `${M.BPM}`], ['one beat', `${M.BEAT} s`]] },
  steady: { text: 'Steady: every beat the same distance apart.', facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: 'The beat goes on, steady, under the words.', facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: 'Long and short sounds: the rhythm of the words.', facts: () => [['short (1 beat)', `${M.BUNS.filter(b => b[1] === 'q').length}`], ['long (2 beats)', `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: 'Where the song is now.', facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', 'A quarter note: “ta.”'),
  eighths: val('e', 'Two eighth notes in one beat: “ti-ti.”'),
  half: val('h', 'A half note: held for two beats.'),
  rest: val('r', 'A quarter rest: one beat of quiet.'),
  whole: val('w', 'A whole note: held for four beats.'),
  playhead2: { text: 'Counting along, one beat at a time.', facts: () => [['beats in all', `${M.READ_BEATS}`]] },
  four: { text: '4/4: four beats in a measure.', facts: () => [['strong', 'beat 1'], ['weak', 'beats 2, 3, 4']] },
  three: { text: '3/4: three beats in a measure.', facts: () => [['strong', 'beat 1'], ['weak', 'beats 2, 3']] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [['beats a minute', `${b}`], [`beats in ${M.RUN} s`, `${M.beatsIn(b, M.RUN)}`]] }])),
};

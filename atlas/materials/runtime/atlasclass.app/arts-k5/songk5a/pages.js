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
    kicker: 'Chapter 8', title: 'Musical form', sub: 'same and different: repeat, AB, ABA, rounds',
    body: `
      <p class="lede"><b>Form</b> is the plan of a piece of music: which parts are the same, and which are different.</p>
      <p>We name the parts with letters. The first part is <b>A</b>. Something new is <b>B</b>. When the first part comes back, it is <b>A</b> again.</p>
      <p>Listen for what comes back. Hearing a part you know is like seeing a friend again.</p>
      <p>${listen(TW, { bpm: 140, text: '“Twinkle, Twinkle, Little Star”: A, B, A' })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: 'A, B, A',
  },
  {
    kicker: '8.1 · Grades K–2', title: 'Same and different', sub: 'phrases: musical sentences',
    body: `
      <p class="lede">A <b>phrase</b> is a musical sentence. It ends where you would take a breath.</p>
      <p>“Twinkle, Twinkle, Little Star” has ${M.PHRASES.length} phrases. Some are the <b>same</b>. Some are <b>different</b>.</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `Phrases ${i + 1} and ${i + 2}, lettered ${M.PHRASES[i].kind} and ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>Phrases ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} and ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} are the same as each other. The last two phrases are the same as the first two.</p>
      <p>In the figure, phrases that match have beads of the same color. Higher beads are higher notes.</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: 'Six phrases of “Twinkle, Twinkle”',
  },
  {
    kicker: '8.2 · Grades 2–3', title: 'Repeat signs', sub: 'play it again',
    body: `
      <p class="lede">A <b>repeat sign</b> tells you to play a part again.</p>
      <p>It is a thick and a thin barline with two dots. The dots face the music to repeat. Play to the end repeat sign, go back to the start repeat sign, and play that part one more time.</p>
      <p>In the figure, the first measure of “Hot Cross Buns” sits between repeat signs. Three measures are written, but four are played.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: 'Hot Cross Buns written out in full: the first measure twice, then two more' })}
      <p>A repeat sign saves writing the same music twice.</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: 'Measure 1, twice',
  },
  {
    kicker: '8.3 · Grades 2–4', title: 'AB form', sub: 'two different parts',
    body: `
      <p class="lede">A piece in <b>AB form</b> has two parts, and they are different. It is also called <b>binary</b> form, from the word for two.</p>
      <p>Here is a short tune made for this page.</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: 'A then B' })}</p>
      <p>Part A moves smoothly in even beats, up and down the same three notes. Part B is different: quicker notes that climb higher.</p>
      <p>Listen for the change. A new part can have new notes, a new rhythm, or a new feeling.</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: 'A, then B',
  },
  {
    kicker: '8.4 · Grades 2–4', title: 'ABA form', sub: 'away, and back home',
    body: `
      <p class="lede">In <b>ABA form</b>, the first part comes back at the end. It is also called <b>ternary</b> form, from the word for three.</p>
      <p>“Twinkle, Twinkle, Little Star” is in ABA form.</p>
      <ul class="rules">
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>: “Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA is like a trip: leave home, go somewhere new, and come back home.</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: 'Twinkle, Twinkle: A, B, A',
  },
  {
    kicker: '8.5 · Grades 3–5', title: 'Rounds', sub: 'one melody, starting at different times',
    body: `
      <p class="lede">In a <b>round</b>, everyone sings the same melody, but they start at different times.</p>
      <p>In “Frère Jacques” (“Are You Sleeping?”), a new voice starts every ${M.ENTRY} measures. While one group sings “Brother John,” the next is starting “Are you sleeping?”</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: 'The first four measures of Frère Jacques as a round: the second voice rests two measures, then starts' })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: 'One voice' })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: 'Two voices, as a round' })}</p>
      <p>The melody is written so that its parts fit together when they overlap. With ${M.VOICES} voices, the song lasts ${M.MEASURES} measures instead of ${M.FRERE.length}.</p>
      <p>“Row, Row, Row Your Boat” is a round too.</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: '“Frère Jacques” in three voices',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: 'The first part.', facts: () => [['letter', 'A']] },
  openB: { text: 'Something new.', facts: () => [['letter', 'B']] },
  openA2: { text: 'The first part comes back.', facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ['same as', M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: '“Hot Cross Buns”, with its first measure inside repeat signs.', facts: () => [['written', '3 measures'], ['played', '4 measures']] },
  notes: { text: 'Each note turns red as it sounds.', facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: 'Start and end repeat signs: the dots face the music to repeat.', facts: () => [['repeat', 'measure 1']] },
  playhead: { text: 'Where the player is now.', facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ['time through', `${w.pass}`]]; } },
  sectionA: { text: 'The first idea.', facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: 'A different idea.', facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: 'Where the music is now.', facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: 'A: the first part.', facts: () => [['phrases', '1 and 2']] },
  abaB: { text: 'B: the middle part, different.', facts: () => [['phrases', '3 and 4']] },
  abaA2: { text: 'A again: the same as the first part.', facts: () => [['phrases', '5 and 6']] },
  home: { text: 'The first part comes back at the end.', facts: () => [['form', 'ABA'], ['also called', 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `Voice ${v + 1}.`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [['starts at measure', `${M.ENTRY * v + 1}`], ['singing', m < 0 ? 'not yet' : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: 'Different words at the same time, and they fit.', facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};

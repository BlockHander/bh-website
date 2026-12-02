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
    kicker: 'Chapter 7', title: 'Secondary function', sub: 'applied dominants and leading-tone chords, and how to write them',
    body: `
      <p class="lede">A chord other than the tonic can be made to sound, for a moment, like a tonic. You do it by putting its own dominant in front of it, borrowed from the key of that chord.</p>
      <p>The figure plays a phrase in C major. Its third chord, D–F♯–A–C, is not in the key: F♯ is chromatic. It is the dominant seventh chord of G, so it pulls to G the way V7 pulls to I, and for that moment G sounds like home. Then the phrase returns to C.</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: 'C major: I, IV, V six-five of V, V, I in four voices, the bass rising F, F sharp, G' })}
      <p>This is <b>tonicization</b>, and the chord that does it has a <b>secondary function</b>: a <b>secondary dominant</b> (applied dominant, V/x or V7/x) or a <b>secondary leading-tone chord</b> (vii°/x, vii°7/x or viiø7/x). The numeral after the slash names the chord being tonicized: V<sup>6</sup><sub>5</sub>/V reads “five-six-five of five”.</p>
      <p>This chapter covers spelling secondary chords in any key, hearing and finding them in music, telling a tonicization from a change of key, and part writing them in four voices.</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: 'An applied dominant and its target',
  },
  {
    kicker: '7.1', title: 'Tonicization', sub: 'a temporary tonic, made with an altered scale degree',
    body: `
      <p class="lede">The key that starts and ends a work is its <b>tonic</b> (primary) key. Other chords can be made to sound as if they were temporary tonics: that process is <b>tonicization</b>.</p>
      <p>To make G sound like a tonic while in C major, the music needs G’s leading tone, F♯, in place of F. That altered scale degree (${deg(4)} raised to ♯${deg(4)}) is shown with an accidental in the score, and it is what you see and hear first. In the figure, F slides to F♯ and G rises as the temporary tonic.</p>
      <p>Tonicization is <b>local and brief</b>: it lasts a chord or two, there is no clear cadence in the new key, and the primary key does not change. The music is still in C major, and the analysis stays in C, with the slash numerals marking the borrowed chords.</p>
      <p>Compare two phrases in ${kn('G')}. The first is diatonic: I, IV, ii, V. In the second, one note changes, C to C♯, and ii becomes V/V: the half cadence on V now sounds like a little arrival on a tonic.</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: 'Diatonic: I IV ii V' })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: 'G major: I, IV, V of V, V in four voices, the soprano rising B, C, C sharp, D' })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: 'F becomes F♯; G becomes a tonic',
  },
  {
    kicker: '7.1', title: 'Secondary dominants', sub: 'V/x and V7/x: the dominant of a major or minor triad',
    body: `
      <p class="lede">The most common way to tonicize a chord is to precede it with its own dominant: a <b>secondary</b> (or <b>applied</b>) <b>dominant</b>. V/V (“five of five”) is the dominant of the dominant.</p>
      <p>In C major, V is G–B–D. Its own dominant is D–F♯–A (V/V), or with a seventh D–F♯–A–C (V7/V). It resolves to V exactly as V resolves to I, using the strength of a dominant-to-tonic progression to assert a new, temporary tonic.</p>
      <p>V is the chord most often tonicized, but <b>any major or minor triad</b> can be: V/ii resolves to ii, V/IV to IV, V/vi to vi. A diminished triad cannot be a tonic, even for a moment, so vii° in major (and ii° in minor) is never tonicized. The figure walks through the five targets in C major, with each one’s V7 above it.</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: 'C major: each applied dominant seventh followed by its target, ii, iii, IV, V, vi' })}
      <p>V/IV in major is the tonic triad itself; only the seventh (B♭ in C) makes it sound applied. Secondary dominants nearly always need accidentals, and they appear as triads or dominant seventh chords, in any inversion that suits the context: V<sup>6</sup>/V, V<sup>6</sup><sub>5</sub>/V, V<sup>4</sup><sub>2</sub>/IV.</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: 'Each target and its dominant',
  },
  {
    kicker: '7.1', title: 'Spelling secondary dominants', sub: 'up a fifth, a major triad, a minor seventh',
    body: `
      <p class="lede">To spell V7/x: find the root of the target chord x, go up a perfect fifth, and build a dominant seventh chord there (a major triad and a minor seventh). Let the accidentals fall where they must.</p>
      <ol>
        <li>Find the target: in ${kn('Eb')}, V is ${spell('Eb', 'V')}.</li>
        <li>Go up a perfect fifth from its root: ${sh(T.roman('Eb', 'V').notes[0])} → ${sh(T.roman('Eb', 'V7/V').notes[0])}.</li>
        <li>Build a major triad and a minor seventh: ${spell('Eb', 'V7/V')}.</li>
      </ol>
      <p>Two kinds of alteration appear:</p>
      <ul>
        <li>The chord’s third is the <b>temporary leading tone</b>, a half step below the target’s root. It is usually a raised note: a sharp, or a <b>natural</b> in a flat key (A♮ in V7/V of E♭ major, B♮ in V7/vi).</li>
        <li>The seventh sometimes needs a lowered note: V7/IV in C is ${spell('C', 'V7/IV')}, with B♭ (a flat, or a natural in a sharp key).</li>
      </ul>
      ${pairs('Eb', ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: 'E flat major: V7 of V to V, V7 of vi to vi, V7 of ii to ii, with naturals and flats' })}
      <p>In minor, the targets are the major and minor triads III, iv, V, VI and VII (ii° is diminished). In ${kn('g')}: ${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}.</p>
      <p>Inversions follow the bass: with the temporary leading tone in the bass it is V<sup>6</sup>/x or V<sup>6</sup><sub>5</sub>/x; with the seventh in the bass, V<sup>4</sup><sub>2</sub>/x.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: 'V7/x, spelled over each target',
  },
  {
    kicker: '7.1', title: 'Tonicization or modulation?', sub: 'hearing and finding secondary dominants',
    body: `
      <p class="lede">A tonicization is fleeting: a chord or two, and no clear cadence in the new key. When a new key is confirmed by a cadence and the music stays there, the key has changed: that is a <b>modulation</b>.</p>
      <p>The figure’s two rows begin alike. In the first, G is tonicized for two chords and the phrase closes with a cadence in C: the key never changed. In the second, the music settles in G and confirms it with a perfect authentic cadence in G.</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: 'Tonicization: back to C' })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: 'Modulation: a cadence in G' })}
      <p>Finding a secondary dominant:</p>
      <ul>
        <li><b>In a score</b>, look for accidentals that are not in the key signature (and not the raised ${deg(6)} and ${deg(7)} of minor). A sharp or natural that rises by half step is usually a temporary leading tone; find the chord it leads to.</li>
        <li><b>By ear</b>, listen for a chromatic note that pulls upward by half step, often in the bass (♯${deg(4)} → ${deg(5)} under V<sup>6</sup>/V → V), and for a major chord where a minor one is expected (ii becoming V/V, iii becoming V/vi).</li>
        <li>Then name the target: the chord the applied chord resolves to. The secondary chord is V or V7 of it.</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: 'Two chords in G, or the rest of the piece',
  },
  {
    kicker: '7.2', title: 'Part writing secondary dominants', sub: 'the temporary leading tone rises; the seventh falls',
    body: `
      <p class="lede">A secondary dominant is part-written like any dominant: every doubling and voice-leading rule for V and V7 applies, measured from the chord it tonicizes.</p>
      <ul>
        <li>The <b>temporary leading tone</b> (the third of V/x) resolves <b>up by half step</b> to the target’s root, and is <b>never doubled</b>.</li>
        <li>The <b>chordal seventh</b> of V7/x resolves <b>down by step</b>.</li>
        <li>As with V7 → I, a complete V7/x resolves to an incomplete target (root tripled, fifth omitted), and an incomplete V7/x (fifth omitted, root doubled) to a complete one.</li>
        <li>Avoid parallel fifths and octaves, as always. Keep the chromatic note in the voice that had the natural form (F in one voice, F♯ in the same voice next), rather than letting F and F♯ fall in different voices of neighboring chords (a cross relation).</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: 'C major: I, V7 of V, V, I in four voices; F sharp rises to G, C falls to B', marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>In the figure, each voice is a line through pitch. The alto’s F♯ (red) rises a half step to G; the soprano’s C, the seventh (blue), falls to B. The other voices take the nearest notes.</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: 'V7/V → V in four voices',
  },
  {
    kicker: '7.2', title: 'Implying a secondary dominant', sub: 'a bass line under ♯4̂ → 5̂',
    body: `
      <p class="lede">When you write a bass line under a given melody, the two lines imply chords. A chromatic pitch in the melody can imply a tonicization.</p>
      <p>The most common: ♯${deg(4)} rising to ${deg(5)}. F♯ to G in C major is the leading tone of G going to its tonic, so it implies V/V (or V7/V) going to V. Harmonize the F♯ with a bass on D (V/V in root position), never with F♯ in the bass as well: that would double the temporary leading tone.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: 'C major, soprano E D C A F sharp G over the bass C B C F D G: I, V6, I, IV, V of V, V' })}
      <p>The same idea works in the bass: a bass line ${deg(4)}, ♯${deg(4)}, ${deg(5)} (F, F♯, G) puts the temporary leading tone in the bass, V<sup>6</sup>/V or V<sup>6</sup><sub>5</sub>/V, as in this chapter’s opening phrase. Other chromatic notes point to other targets: ♯${deg(1)} → ${deg(2)} implies V/ii, ♯${deg(5)} → ${deg(6)} implies V/vi, and ♭${deg(7)} → ${deg(6)} the seventh of V7/IV.</p>
      <p>Label the implied harmonies with Roman and Arabic numerals, writing the slash for the applied chord (V/V, V<sup>6</sup>/V).</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: '♯4̂ → 5̂ over the bass',
  },
  {
    kicker: '7.3', title: 'Secondary leading-tone chords', sub: 'vii°/x, vii°7/x and viiø7/x',
    body: `
      <p class="lede">A chord can also be tonicized by its own leading-tone chord: a <b>secondary</b> (applied) <b>leading-tone chord</b>, also called a secondary diminished seventh chord. Its root is the leading tone of the chord being tonicized.</p>
      <p>vii°7/V in C major tonicizes G: its root is G’s leading tone F♯ (♯${deg(4)} of C), and it stacks three minor thirds, ${spell(M.KEY, 'viio7/V')}. vii°7/ii tonicizes ii (D minor) and is built on C♯, ♯${deg(1)}.</p>
      <ul>
        <li><b>Fully diminished</b> (vii°7/x, three minor thirds) can tonicize <b>any</b> major or minor triad.</li>
        <li><b>Half-diminished</b> (viiø7/x, a major third on top) occurs naturally only in the major mode, so it may tonicize only <b>major</b> triads: viiø7/V (${spell(M.KEY, 'viiø7/V')}) and viiø7/IV, never viiø7/ii.</li>
        <li>The triad, vii°/x, is used as with the diatonic vii°: in <b>first inversion</b> only, vii°<sup>6</sup>/x. The seventh chords may be in any inversion the context needs.</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: 'C major: vii fully diminished seven of V to V, vii half-diminished seven of V to V, vii diminished six of ii to ii' })}
      <p>By ear, a diminished seventh chord has a tense, symmetrical sound: every third the same size. Listen for that tension resolving to a major or minor triad whose root is a half step above the chord’s root.</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: 'Three minor thirds on F♯',
  },
  {
    kicker: '7.3', title: 'Spelling secondary leading-tone chords', sub: 'down a half step, then stack thirds',
    body: `
      <p class="lede">To spell vii°7/x: find the root of the target, go down a minor second to its leading tone, and stack three minor thirds. For viiø7/x make the last third major.</p>
      <p>The leading tone is always a half step below the target’s root, written with the next letter down: for E♭ the leading tone is D (not C♯). The diminished seventh above it is then a minor third above the fifth, often a flat: E♭ in vii°7/V of C, D♭ in vii°7/IV.</p>
      ${tbl(['target', 'vii°7/x', 'viiø7/x (major targets only)'], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>In ${kn(M.MINOR)}, the fully diminished form serves every target: ${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}.</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: 'A minor: vii diminished seven of iv to iv, vii diminished seven of V to V', oct: 4 })}
      <p>The figure now carries vii°7/x over each target. It shares three notes with V7/x: vii°7/V (F♯ A C E♭) is V7/V (D F♯ A C) without its root, with E♭ added on top. Both lead to the same target through the same temporary leading tone.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: 'vii°7/x, spelled over each target',
  },
  {
    kicker: '7.4', title: 'Part writing secondary leading-tone chords', sub: 'every voice moves by step',
    body: `
      <p class="lede">Part-write secondary leading-tone chords as you would the diatonic vii° and vii°7, measured from the target: the same doublings and resolutions apply.</p>
      <ul>
        <li>The root, the <b>temporary leading tone</b>, rises by half step to the target’s root. Do not double it.</li>
        <li>The <b>seventh</b> resolves <b>down by step</b> (in vii°7/V of C, E♭ to D).</li>
        <li>The fifth usually falls by step; the third may rise or fall (here A falls to G, so the leading tone of C, B, is not doubled in V).</li>
        <li>vii°<sup>6</sup>/x, the triad, doubles its third (the bass), as vii°<sup>6</sup> does.</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: 'C major: IV, vii fully diminished seven of V, V, I in four voices; F sharp rises to G, E flat falls to D', marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>In the figure, every voice of vii°7/V moves by step to V: F♯ (bass) up to G, E♭ (tenor) down to D, C (soprano) down to B, A (alto) down to G.</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: 'vii°7/V → V in four voices',
  },
  {
    kicker: '7.4', title: 'Errors with secondary chords', sub: 'unresolved tendency tones, doublings, parallels',
    body: `
      <p class="lede">Most errors with applied chords come from forgetting that their altered notes are tendency tones.</p>
      <ul>
        <li><b>The temporary leading tone does not rise</b> (here F♯ falls to D), or it is doubled.</li>
        <li><b>The seventh does not fall</b>: it leaps or rises (here E♭ leaps up to G).</li>
        <li><b>Parallel fifths or octaves</b>, especially when V/x and its target are both in root position, their roots a fifth apart.</li>
        <li><b>A wrong spelling</b>: the leading tone written enharmonically (G♭ for F♯) or the chord built on the wrong note.</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: 'Incorrect: vii fully diminished seven of V to V with the seventh leaping up and the leading tone falling', marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: 'Correct: the seventh falls to D and the leading tone rises to G', marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>The two versions above use the same chords. On the exam, check each applied chord: is its leading tone a half step below the next chord’s root, and does it go there? Does its seventh step down?</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: 'Right and wrong',
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: 'A phrase in C major that tonicizes V for a moment: IV, then V⁶₅/V with F♯ in the bass, then V. The bass climbs F, F♯, G by half steps.', facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', 'C major'], ['now', n ? rn(n) : 'rest'], ['chromatic note', 'F♯']]; } },
  applied: { text: 'V⁶₅/V is the dominant seventh chord of G in first inversion. Its third, F♯, is the leading tone of G; its seventh, C, falls to B.', facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', 'F♯ (the third)'], ['resolves to', `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: 'V, the chord being tonicized. Preceded by its own dominant, it sounds for a moment like a tonic; the next chord, I, puts C back.', facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: 'Each chord of the phrase on the keyboard. The applied chord’s keys are red, its target’s blue.', facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: 'C major uses only the white keys. A black key in C major is a chromatic note: an altered scale degree.', facts: () => [['C major', T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: 'The primary key: the tonic the piece starts and ends on. Tonicization does not change it.', facts: () => [['tonic', 'C'], ['signature', 'no sharps or flats']] },
  tmp: { text: 'With F raised to F♯, the notes around G are G major’s, and G sounds like a tonic. The F♯ is ♯4̂ in C and the leading tone in G.', facts: s => [['altered degree', `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ['temporary tonic', M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? 'G tonicized' : 'C major']] },
  diatonic: { text: 'The seven triads of C major. Five of them, the major and minor ones, can be tonicized; I is already the tonic, and vii° is diminished and cannot.', facts: s => [['target now', rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', 'vii° (diminished)']] },
  vx: { text: 'V7/x: a dominant seventh chord whose root is a perfect fifth above the target’s root. Its third is the temporary leading tone (red when it needs an accidental).', facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ['resolves to', `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: 'vii°7/x: a diminished seventh chord whose root is the target’s leading tone, a half step below its root.', facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ['resolves to', `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: 'Tonicization: V7/V and V in C. G sounds like a tonic for two chords, but there is no cadence in G; the phrase ends with V7–I in C.', facts: () => [['key', 'C major throughout'], ['tonicized', 'V (G)'], ['cadence', 'in C']] },
  modrow: { text: 'Modulation: after V7/V, the music stays in G and confirms it with a perfect authentic cadence in G. The key has changed.', facts: () => [['from', 'C major'], ['to', 'G major'], ['cadence', 'V7–I in G']] },
  satb72: { text: 'I, V7/V, V, I in four voices. The complete V7/V resolves to an incomplete V (root tripled), as a complete V7 resolves to I.', facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ['errors (vlErrors)', `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: 'F♯, the temporary leading tone, rises a half step to G, the root of V. Never double it.', facts: () => [['from', 'F♯4 (alto)'], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: 'C, the seventh of V7/V, falls by step to B, the third of V.', facts: () => [['from', 'C5 (soprano)'], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: 'A soprano and a bass line implying I, V⁶, I, IV, V/V, V: a half cadence on a tonicized V.', facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: '♯4̂ → 5̂: in C major, F♯ to G. The melody borrows G’s leading tone, which implies V/V → V.', facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', 'V/V → V']] },
  kblt: { text: 'The applied leading-tone chord on the keyboard, then V. F♯ and E♭ are both outside C major.', facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: 'The lower three notes, F♯ A C, are a diminished triad: two minor thirds on the leading tone of G.', facts: () => [['root', 'F♯'], ['thirds', 'm3 + m3'], ['outer interval', 'diminished fifth']] },
  dim7: { text: 'vii°7/V: three minor thirds, F♯ A C E♭. The seventh, E♭, is a diminished seventh above the root.', facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', 'fully diminished seventh'], ['tonicizes', 'V (major) or any minor triad']] },
  half7: { text: 'viiø7/V: F♯ A C E, a major third on top. Half-diminished applied chords tonicize only major triads.', facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', 'half-diminished seventh'], ['tonicizes', 'major triads only']] },
  satb74: { text: 'IV, vii°7/V, V, I in four voices. Every voice of the applied chord moves by step.', facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ['errors (vlErrors)', `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: 'F♯, in the bass, rises a half step to G: the temporary leading tone to the root of V.', facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: 'E♭, the seventh of vii°7/V, falls a half step to D, the fifth of V.', facts: () => [['from', 'E♭4 (tenor)'], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: 'Correct: F♯ rises to G, E♭ falls to D, C falls to B, A falls to G.', facts: () => [['leading tone', 'F♯ → G'], ['seventh', 'E♭ → D']] },
  wrong: { text: 'Incorrect: the temporary leading tone F♯ falls a third to D, and the seventh E♭ leaps up to G. Both tendency tones are left unresolved.', facts: () => [['leading tone', 'F♯ → D (should rise to G)'], ['seventh', 'E♭ → G (should fall to D)']] },
};

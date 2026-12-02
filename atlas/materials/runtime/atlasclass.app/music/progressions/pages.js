// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every chord and numeral comes from model.js (and ../theory.js); every four-part example is one model.js
// progression (checked with T.vlErrors), drawn by ../score.js on a grand staff and played.
import * as M from './model.js';
import { ST, rnHtml } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const sh = n => T.show(n, false);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const KEY = k => T.keyName(k);
const spell = (k, rn) => T.roman(k, rn).names.map(n => sh(n + '4')).join('–');
const R = rnHtml;
const prog = p => p.chords.map(c => R(c.rn)).join(' – ');
// a progression on a grand staff (S and A in the treble, T and B in the bass), each chord one value of `durs`,
// barlines where the meter's measures end
function satb(p, { durs = p.chords.map(() => 'w'), time = null, under = p.chords.map(c => c.rn), label, bpm = 72 } = {}) {
  const bar = time ? T.meter(time).bar : 4, len = d => T.DUR[d[0]] * (d.endsWith('.') ? 1.5 : 1);
  const line = v => { let t = 0; return p.chords.map((c, i) => { t += len(durs[i]); const end = i < p.chords.length - 1 && Math.abs(t % bar) < 1e-6; return `${c.n[v]}${durs[i]}${end ? ' |' : ''}`; }).join(' '); };
  return score({ key: p.key, time, staves: [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }],
    under, play: true, bpm, label: label ?? `${KEY(p.key)}: ${p.chords.map(c => c.rn).join(', ')}, in four parts` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: 'tonic or predominant', VI: 'tonic or predominant', iii: 'tonic (rare)', III: 'the relative major', IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Chord progressions', sub: 'predominant function, vi and iii, cadences, and six-four chords',
    body: `
      <p class="lede">Chords in a key have jobs. The tonic is home; the dominant pulls back to it; the <b>predominant</b> leads to the dominant. Phrases move through them in that order: tonic, predominant, dominant, tonic (T–PD–D–T).</p>
      <p>The figure maps the chords of ${KEY(M.MAP_KEY)} by function, in four columns, and walks four phrases across it: ${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}. Each move goes rightward, or stays within its column: progressions in 18th-century style rarely go backward from dominant to predominant.</p>
      ${tbl(['function', 'chords (major)', 'chords (minor)'], [['tonic (T)', `${R('I')}; ${R('vi')} as a substitute; ${R('iii')} (rare)`, `${R('i')}; ${R('VI')}; ${R('III')}`], ['predominant (PD)', `${R('IV')}, ${R('ii')} (and their sevenths); ${R('vi')} (weak)`, `${R('iv')}, ${R('iio6')}`], ['dominant (D)', `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: 'Play the four phrases' })}
      <p>This chapter adds the predominant chords to the tonic–dominant phrases of the last chapter: IV and ii, their seventh chords, the submediant and mediant, the cadences that use a predominant, and the four ways a second-inversion triad, a <b>six-four chord</b>, may appear.</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: 'Tonic, predominant, dominant, tonic',
  },
  {
    kicker: '5.1', title: 'Predominant function', sub: 'IV and ii lead to the dominant',
    body: `
      <p class="lede">A phrase can go straight from tonic to dominant and back (T–D–T). Inserting a <b>predominant</b> before the dominant (T–PD–D–T) moves further from the tonic first, so the return through the dominant establishes the key more strongly.</p>
      <p>The two predominant chords are the <b>subdominant</b>, ${R('IV')} (${spell('C', 'IV')} in C major), and the <b>supertonic</b>, ${R('ii')} (${spell('C', 'ii')}). They share ${deg(4)} and ${deg(6)}, and both usually put ${deg(4)} in the bass, which then steps up to ${deg(5)} under the dominant: ${R('IV')} in root position, ${R('ii')} in first inversion as ${R('ii6')}.</p>
      ${satb(M.PREDOM, { label: 'C major: I, IV, ii6, V, I in four parts' })}
      <p>Here the predominant area holds two chords: ${R('IV')} moves to ${R('ii6')} over the same bass F, only the soprano changing (C to D). That is how composers work: the T–PD–D–T <b>background</b> is filled out on the <b>surface</b> (the foreground) by more chords, each area expanded in many combinations that follow the conventions of tonal music.</p>
      <ul>
        <li>${R('IV')}–${R('V')} has no common tone: move the upper voices down, against the rising bass, to avoid parallel fifths and octaves.</li>
        <li>In ${R('ii6')}, double the bass (${deg(4)}), the chord's third.</li>
        <li>The order is the point: a dominant does not normally move back to a predominant (${R('V')}–${R('IV')} is a <b>retrogression</b>, avoided in 18th-century style).</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: 'Predominants in C major',
  },
  {
    kicker: '5.1', title: 'Predominants in minor, and under a melody', sub: 'iv and ii°⁶; choosing a predominant for a soprano note',
    body: `
      <p class="lede">In minor the predominants are <b>${R('iv')}</b>, a minor triad, and <b>${R('iio')}</b>, a diminished triad. ${R('iio')} is almost always used in first inversion, ${R('iio6')}, which keeps its diminished fifth out of the bass.</p>
      ${satb(M.IV_MINOR, { label: 'A minor: i, iv, V, i in four parts' })}
      ${satb(M.PREDOM_MINOR, { label: 'A minor: i, ii°6, V, i in four parts' })}
      <p>In ${KEY('a')}, ${R('iv')} is ${spell('a', 'iv')} and ${R('iio6')} is ${spell('a', 'iio')} over D. Both hold ${deg(6)}, F, which falls a half step to ${deg(5)}, E, in the dominant (blue in the figure). Never take ${deg(6)} up to the raised leading tone, G♯: that melodic augmented second is a voice-leading error.</p>
      <p><b>Harmonizing a melody.</b> Choose a predominant that contains the soprano note. In a major key:</p>
      ${tbl(['soprano', 'predominants that hold it', 'other triads'], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>A soprano ${deg(4)} or ${deg(6)} before the dominant takes ${R('IV')} or ${R('ii')} naturally; ${deg(2)} takes ${R('ii')}; ${deg(1)} takes ${R('IV')}. Then the bass, usually ${deg(4)}, rises to ${deg(5)} for V.</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: 'ii°⁶ in A minor',
  },
  {
    kicker: '5.2', title: 'The submediant', sub: 'vi: a tonic substitute or a weak predominant',
    body: `
      <p class="lede">The submediant triad, ${R('vi')} (${R('VI')} in minor), shares two notes with the tonic and two with the subdominant. It can stand in for the tonic, or lead on to a predominant as a weaker predominant itself.</p>
      ${tbl(['chord', `in ${KEY('G')}`, 'shared with vi'], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>Its usual place is between the tonic and a predominant, with the bass falling in thirds, ${deg(1)}–${deg(6)}–${deg(4)}: ${prog(M.VI)}.</p>
      ${satb(M.VI, { label: 'G major: I, vi, IV, V, I in four parts' })}
      <p>From ${R('I')} to ${R('vi')}, two upper voices keep their common tones and one steps up; from ${R('vi')} to ${R('IV')}, two again hold. In minor, ${R('VI')} is a major triad on the lowered ${deg(6)} (${spell('a', 'VI')} in A minor) and works the same way.</p>
      <p>Because ${R('vi')} can be heard as a tonic, a dominant that goes to it instead of ${R('I')} sounds like a surprise: the next page.</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: 'I – vi – IV – V – I',
  },
  {
    kicker: '5.2', title: 'The deceptive progression', sub: 'V to vi instead of V to I',
    body: `
      <p class="lede">Some progressions are distinctive enough to be named. In the <b>deceptive progression</b> the dominant goes to a chord other than the tonic, almost always the submediant: ${R('V')}–${R('vi')} in major, ${R('V')}–${R('VI')} in minor.</p>
      ${satb(M.DECEPTIVE, { label: 'D major: I, IV, V, vi in four parts' })}
      <p>The bass, which would fall from ${deg(5)} to ${deg(1)}, steps up to ${deg(6)} (red in the figure); the ghost chord is the ${R('I')} the ear expected. The upper voices behave as if the tonic had come:</p>
      <ul>
        <li>the leading tone rises to ${deg(1)} (blue), and ${deg(2)} falls to ${deg(1)};</li>
        <li>the remaining voice moves down, so the <b>third</b> of ${R('vi')} (the tonic note) is doubled;</li>
        <li>the upper voices move against the rising bass, which avoids parallel fifths and octaves.</li>
      </ul>
      <p>In minor the doubled third matters more: taking the leading tone anywhere but up to the tonic would make an augmented second.</p>
      ${satb(M.DECEPTIVE_MINOR, { label: 'A minor: i, iv, V, VI in four parts' })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: 'V – vi, and the I that did not come',
  },
  {
    kicker: '5.3', title: 'Predominant seventh chords', sub: 'ii⁷ and IV⁷: sevenths that are prepared and fall',
    body: `
      <p class="lede">A seventh added to a predominant triad leaves its function unchanged. ${R('ii7')} and its first inversion ${R('ii65')} (with ${deg(4)} in the bass, like ${R('IV')} and ${R('ii6')}) are the most common; ${R('IV7')} also occurs.</p>
      ${tbl(['chord', 'in a major key', 'in a minor key'], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}: ${spell('F', maj)} in F`, `${Q7('a', min)}: ${spell('a', min)} in A minor`]))}
      <p>As with most seventh chords, the <b>chordal seventh resolves down by step</b>. It is usually <b>prepared</b> too: the same pitch sounds in the same voice in the chord before. In the example the tenor's F is held from ${R('I')} and falls to E in ${R('V')}.</p>
      ${satb(M.SEVENTH, { label: 'F major: I, ii65, V, I in four parts; the tenor F holds, then falls to E' })}
      <p>The seventh may also be <b>retained</b>: held in the same voice into the next chord before it resolves. This happens when ${R('ii7')} or ${R('ii65')} moves to a cadential six-four, where the seventh becomes the fourth above the bass and then falls (5.6):</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: 'C major: I, ii65, V six-four five-three, I; the soprano C holds, then falls to B' })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: 'ii⁶₅: the seventh held, then falling',
  },
  {
    kicker: '5.4', title: 'The mediant', sub: 'iii, rare in major; III, the relative major in minor',
    body: `
      <p class="lede">The mediant triad is rarely used in 18th-century progressions. In major, ${R('iii')} (${spell('C', 'iii')} in C) shares two notes with the tonic and two with the dominant, so it neither leaves home clearly nor drives toward it.</p>
      <p>When ${R('iii')} does appear, it usually harmonizes ${deg(7)} as the soprano descends from ${deg(1)} toward ${deg(6)}, and moves on to ${R('IV')} or ${R('vi')} (blue in the figure):</p>
      ${satb(M.MEDIANT, { label: 'C major: I, iii, IV, V, I in four parts' })}
      <p>In minor the mediant is more common. ${R('III')} is a major triad on the lowered ${deg(3)}, built with the natural ${deg(7)} (${spell('a', 'III')} in A minor, G natural, not G♯), and it is the tonic triad of the <b>relative major</b>. A minor-key phrase that moves to ${R('III')} leans toward that key.</p>
      ${satb(M.MEDIANT_MINOR, { label: 'A minor: i, III, iv, V, i in four parts' })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: 'iii in C major; III in A minor',
  },
  {
    kicker: '5.5', title: 'Cadences and predominant function', sub: 'plagal, Phrygian half, and deceptive cadences',
    body: `
      <p class="lede">The authentic cadence (${R('V')}–${R('I')}) and the half cadence (ending on ${R('V')}) close phrases with the dominant. Three more cadences involve the predominant or replace the tonic.</p>
      <ul>
        <li><b>Plagal cadence</b>: ${R('IV')}–${R('I')} (${R('iv')}–${R('i')} in minor). The predominant goes straight to the tonic; it often follows an authentic cadence as a short extension.</li>
        <li><b>Phrygian half cadence</b>: ${R('iv6')}–${R('V')}, <b>minor keys only</b>. The bass falls a half step, ${deg(6)} to ${deg(5)}, while the soprano often rises to ${deg(5)}, the outer voices moving out from a sixth to an octave. The half-step descent in the bass recalls the Phrygian mode, hence the name.</li>
        <li><b>Deceptive cadence</b>: ${R('V')}–${R('vi')} (${R('V')}–${R('VI')}) at a phrase ending. It avoids the ${R('V')}–${R('I')} of an authentic cadence by putting a non-tonic chord where the tonic should be, so the phrase must continue.</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `${c.name} cadence in ${KEY(c.p.key)}: ${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>On the exam, name a cadence from its last two chords: listen for the bass. Down a fifth (or up a fourth) to the tonic is authentic; ${deg(4)} to ${deg(1)} is plagal; a half step down to ${deg(5)} in minor is Phrygian; up a step from ${deg(5)} to ${deg(6)} is deceptive.</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: 'Plagal, Phrygian half, deceptive',
  },
  {
    kicker: '5.6', title: 'The cadential six-four', sub: 'V⁶₄–⁵₃: a double suspension over the dominant',
    body: `
      <p class="lede">A triad in second inversion, a <b>six-four chord</b>, has its fifth in the bass and a fourth above it. Because that fourth is a dissonance against the bass, six-four chords appear in only four contexts: <b>cadential</b>, <b>pedal</b> (neighboring), <b>passing</b> and <b>arpeggiated</b>.</p>
      <p>The <b>cadential six-four</b> comes just before the dominant, often at a cadence. Its notes are those of the tonic triad, but it does not act as a tonic: over the dominant's own bass note, its sixth and fourth fall by step to the fifth and third of ${R('V')}. It is an embellishment of the dominant, a double suspension.</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: 'G major: I, IV, V six-four five-three, I; the bass D holds while B falls to A and G to F sharp' })}
      <p>In ${KEY('G')}, over the held bass D: the sixth, ${sh(M.SUSP[0].from)}, falls to ${sh(M.SUSP[0].to)}; the fourth, ${sh(M.SUSP[1].from)}, falls to ${sh(M.SUSP[1].to)}. Hence its label, ${R('V')} with figures <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>: one dominant whose upper voices move.</p>
      <p>It sits on a <b>stronger beat</b> than the ${R('V')} it resolves to: here on beat 1, with ${R('V')} on beat 3.</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: 'Six to five, four to three',
  },
  {
    kicker: '5.6', title: 'Writing the cadential six-four', sub: 'approach, doubling, resolution, figured bass',
    body: `
      <p class="lede">The cadential six-four follows a predominant (${R('IV')}, ${R('ii6')}, ${R('ii65')}) and resolves to ${R('V')} or ${R('V7')} over the same bass note.</p>
      <ul>
        <li><b>Double the bass</b>, ${deg(5)}, the note that holds into ${R('V')}.</li>
        <li><b>The sixth and fourth above the bass always resolve down by step</b>, to the fifth and third; the voice doubling the bass usually holds.</li>
        <li>Place it on a stronger beat than ${R('V')}.</li>
        <li>In <b>figured bass</b>, <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> under one bass note says exactly this: the 6 moves to 5 and the 4 to 3.</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: 'C major: I, ii65, V six-four five-three, I in four parts' })}
      <p>From ${R('ii65')} the chordal seventh, C, can be held into the six-four, where it is the fourth above G, and then fall to B with the rest of the resolution (red in the figure). The seventh still resolves down by step; it is only delayed.</p>
      <p>Common errors: a six-four on a weak beat followed by ${R('V')} on a strong one; the fourth moving up instead of down; and treating the six-four as a tonic, moving on to ${R('IV')} or ${R('vi')} instead of to ${R('V')}.</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: 'ii⁶₅ into V⁶₄–⁵₃',
  },
  {
    kicker: '5.7', title: 'The passing six-four', sub: 'harmonizing a passing tone in the bass',
    body: `
      <p class="lede">A <b>passing six-four</b> harmonizes the middle note of a three-note scale fragment in the bass, ascending or descending: the bass note is a passing tone, and the six-four chord is built on it.</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: 'C major: I, V six-four, I6; the bass rises C, D, E' })}
      <p>In ${prog(M.PASSING)} the bass climbs ${M.PASSING.chords.map(c => sh(c.n[3])).join('–')} under a tonic that changes inversion; ${R('V64')} (${spell('C', 'V')}) fills the gap. The reverse, ${R('I6')}–${R('V64')}–${R('I')}, descends.</p>
      <ul>
        <li>It falls on a <b>weak beat</b>.</li>
        <li><b>Double the fifth</b> of the chord: the bass.</li>
        <li><b>All voices move by step</b> (or hold a common tone).</li>
      </ul>
      <p>The same bass passing tone can be harmonized by ${R('viio6')} instead: ${R('I')}–${R('viio6')}–${R('I6')}.</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: 'A six-four over a passing bass',
  },
  {
    kicker: '5.7', title: 'The pedal six-four', sub: 'neighbor motion over a held bass',
    body: `
      <p class="lede">In a <b>pedal</b> (or <b>neighboring</b>) <b>six-four</b>, the bass stays put while the third and fifth of a root-position triad step up to their upper neighbors and back.</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: 'C major: I, IV six-four, I over a held C' })}
      <p>Over the tonic C, E rises to F and G to A, making ${R('IV64')} (${spell('C', 'IV')} with C in the bass), then both fall back. Over a dominant bass the same motion gives ${R('V')}–${R('I64')}–${R('V')}.</p>
      <ul>
        <li>The six-four usually falls on a <b>weak beat</b>, between two statements of the same chord.</li>
        <li>The bass is held (a pedal point), and is doubled in the six-four.</li>
        <li>Only the two neighbor voices move; the other upper voice holds.</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: 'Neighbors over a pedal',
  },
  {
    kicker: '5.7', title: 'The arpeggiated six-four', sub: 'the bass arpeggiates one chord',
    body: `
      <p class="lede">An <b>arpeggiated six-four</b> is a by-product of the bass outlining a triad while the upper voices hold: when the bass reaches the fifth, the chord is in second inversion for a moment, but no new harmony has arrived.</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: 'C major: I, I6, I six-four, I; the bass arpeggiates C, E, G' })}
      <p>The bass may arpeggiate the whole triad, as above, or alternate root and fifth, as in a waltz or march accompaniment:</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: 'rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h' }] }, { clef: 'bass', voices: [{ notes: 'C3q rq rq | G2q rq rq | G2q rq rq | C3q rh' }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: 'A waltz: the bass alternates C and G under a C major chord, then V7 to I' })}
      <p>The four six-four chords, side by side:</p>
      ${tbl(['type', 'bass', 'beat', 'upper voices'], [['cadential', 'holds into V (5̂)', 'strong', '6 and 4 fall to 5 and 3'], ['passing', 'a passing tone (step, step)', 'weak', 'by step; fifth doubled'], ['pedal (neighboring)', 'held', 'weak', 'upper neighbors and back'], ['arpeggiated', 'leaps within one chord', 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: 'One chord, its bass arpeggiated',
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ['notes (S A T B)', c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? 'a six-four: embellishing' : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ['voice-leading errors', `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: 'The chords of C major by function. Tonic chords are home; predominant chords lead away and toward the dominant; dominant chords lead back to the tonic. vi sits in the tonic column but can lead on as a weak predominant; iii is rarely used. A phrase moves left to right, ending on I, or on vi in a deceptive progression.', facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: 'The usual order of functions: tonic, predominant, dominant, tonic. Moving within a column is fine; moving back from dominant to predominant (a retrogression) is avoided in 18th-century style.', facts: () => [['order', 'T → PD → D → T'], ['avoided', 'D → PD']] },
  pdMajor: { text: 'Two predominants in a row: IV, then ii⁶ over the same bass F (only the soprano moves, C to D), then V and I. In ii⁶ the bass, the chord’s third, is doubled.', facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: 'ii°⁶ in A minor: B D F over D, its third doubled. The alto’s F, 6̂, falls a half step to E in V.', facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: 'I – vi – IV – V – I in G major. The bass falls in thirds from G to E to C; at each step two upper voices hold their common tones.', facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: 'The deceptive progression. V goes to vi: the bass rises a step instead of falling a fifth; the leading tone still rises to the tonic, and vi’s third, D, is doubled. The ghost is the expected I.', facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ['doubled in vi', sh(M.DECEPTIVE.chords[3].n[0]) + ' (the third)']] },
  sevProg: { text: 'ii⁶₅ in F major: G B♭ D F over B♭. The seventh, F, is prepared in the tenor (held from I) and resolves down by step to E in V.', facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: 'iii harmonizes the leading tone as the soprano descends C, B, A; it moves on to IV. Rare in 18th-century style.', facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: 'III in A minor is C major: the tonic of the relative major, built with the natural 7̂ (G, not G♯).', facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ['relative major', KEY(T.relative('a'))]] },
  cadences: { text: 'Three cadences: plagal IV–I in C major; Phrygian half iv⁶–V in A minor (bass F to E, a half step, in red); deceptive V–vi in C major (bass G up to A, in blue).', facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: 'I – IV – V⁶₄–⁵₃ – I in G major. The six-four’s notes are G, B and D, the tonic triad, but over D it acts as an embellished dominant.', facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: 'The double suspension: over the held bass D, the sixth (B) falls to the fifth (A) and the fourth (G) to the third (F♯). Both resolve down by step.', facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}, held and doubled`]] },
  retained: { text: 'ii⁶₅ into the cadential six-four in C major: the soprano’s C, the seventh of ii⁶₅, is held as the fourth above G and then falls to B.', facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: 'The passing six-four: I – V⁶₄ – I⁶. The bass passes C–D–E; the six-four is on the passing tone, its fifth (D) doubled, every voice by step or held.', facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: 'The pedal six-four: I – IV⁶₄ – I over a held C. E and G step up to F and A and back.', facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}, held`]] },
  arpeggiated: { text: 'The arpeggiated six-four: one tonic chord, its bass leaping C–E–G while the upper voices hold. The six-four is only the moment the bass reaches G.', facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};

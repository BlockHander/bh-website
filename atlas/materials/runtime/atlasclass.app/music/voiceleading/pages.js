// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every voicing, numeral, interval and error comes from model.js (computed with ../theory.js); every score is
// drawn by ../score.js and plays. The voice-leading rules are the CED's (PIT-4, PIT-2, PIT-3, FOR-1) and the AP scoring
// guidelines' Definitions of Common Voice-Leading Errors (DCVLE).
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n);
const rn = M.rnHTML;
const prog = e => e.nums.map(rn).join('–');
// a four-voice (or soprano–bass) example on a grand staff: soprano and alto on the treble staff, tenor and bass on the
// bass staff; mark(v, i) → '!' (red) or '~' (blue) for voice v's note in chord i
function satb(e, { d = 'h', mark = () => '', under = e.nums, label, bpm = 60, time, over } = {}) {
  const n = e.chords[0].length, dur = i => e.durs?.[i] ?? d, bar = i => e.bars?.includes(i) ? ' |' : '';
  const line = v => e.chords.map((c, i) => c[v] + dur(i) + mark(v, i) + bar(i)).join(' ');
  const staves = n === 4 ? [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }]
    : [{ clef: 'treble', voices: [{ notes: line(0) }] }, { clef: 'bass', voices: [{ notes: line(1) }] }];
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${prog(e).replace(/<[^>]+>/g, '')} in ${e.keyName}, ${n === 4 ? 'four voices' : 'soprano and bass'}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: 'C major', chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Chord function, cadence and phrase', sub: 'counterpoint and four-part voice leading',
    body: `
      <p class="lede">A chord in a chorale is four melodies sounding at once: soprano, alto, tenor and bass. <b>Voice leading</b> is how each of those melodies moves to its next note as the harmony changes.</p>
      <p>The figure plays a phrase in ${P.keyName}: ${prog(P)}. Each voice glides to its next pitch and leaves its note behind; the rods join each voice's notes into a line, and the soprano's line, the melody, is blue.</p>
      ${satb(P, { label: `A four-voice phrase in ${P.keyName}: ${P.nums.join(', ')}` })}
      <p>The chords have jobs. ${rn('I')} is the <b>tonic</b>, home; ${rn('IV')} is a <b>predominant</b>, leading away; ${rn('V')} is the <b>dominant</b>, which pulls back to the tonic. The phrase ends with V–I in root position and ${deg(1)} in the soprano: a <b>perfect authentic cadence</b>, the strongest way to end.</p>
      <p>This chapter follows the conventions of 18th-century part writing (the style of Bach's chorales): first two voices, soprano against bass; then four, with the rules for spacing, doubling and moving them; then harmonic function and the cadences that close phrases; and finally seventh chords, whose tendency tones must resolve.</p>
      <p>On the exam these skills are tested directly: you write four voices from a figured bass and from Roman numerals, add a bass line to a melody, notate the soprano and bass of a progression you hear, and spot voice-leading errors. Each error has a published cost, and this chapter flags each one in red.</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: 'Four voices, one phrase',
  },
  {
    kicker: '4.1', title: 'Voice leading and motion', sub: 'parallel, similar, oblique, contrary',
    body: `
      <p class="lede">Voice leading describes how each voice moves from one chord to the next. It should spell, space and double every chord correctly, keep each line smooth, keep the voices independent, and resolve tendency tones the way the style expects (a chordal seventh falls by step).</p>
      <p>Between any two voices, the step from one chord to the next is one of four kinds of motion:</p>
      <ul>
        <li><b>Parallel</b>: both voices move the same direction by the same melodic interval.</li>
        <li><b>Similar</b>: both move the same direction, by different intervals.</li>
        <li><b>Oblique</b>: one voice holds its note while the other moves.</li>
        <li><b>Contrary</b>: the voices move in opposite directions.</li>
      </ul>
      ${satb(motE, { label: 'Soprano and bass from C major: parallel, similar, oblique and contrary motion' })}
      <p>The figure starts each from the same C major sound (${sh(M.MOTIONS[0].s[0])} over ${sh(M.MOTIONS[0].b[0])}, a tenth) and moves both voices; the arrows show which way each went.</p>
      <p>Contrary and oblique motion make voices sound most independent. Parallel motion is fine in thirds, sixths and tenths, but the motion between the outer voices should vary: never more than three parallel thirds or three parallel sixths in a row. Parallel <i>perfect</i> intervals, fifths and octaves, are errors (4.2): the two voices fuse into one.</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: 'Four kinds of motion',
  },
  {
    kicker: '4.1', title: 'Soprano–bass counterpoint', sub: 'two good outer voices first',
    body: `
      <p class="lede">The soprano and the bass are the voices a listener hears best: the melody on top, the harmony's foundation below. Part writing starts with a strong pair of outer voices.</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `A soprano and bass in ${T.keyName(M.CP_KEY)}, with the interval above the bass on each beat`, bpm: 72 })}
      <p>Above the staff is the interval between the two voices on each beat, a compound interval reduced to a simple one (a tenth counts as a 3). The conventions:</p>
      <ul>
        <li><b>Melody.</b> Upper voices move mostly by step. Their melodic intervals are major and minor seconds and thirds, perfect fourths and perfect fifths: no augmented or diminished interval, nothing larger than a fifth.</li>
        <li><b>Harmony.</b> Note against note, the outer voices form consonances: thirds, sixths and tenths, with perfect fifths and octaves for variety. A fourth against the bass works only in a six-four pattern (cadential, neighboring or passing).</li>
        <li><b>Independence.</b> Vary the motion, with plenty of contrary motion. A perfect fifth or octave must not move to another of the same between the same voices, in parallel or contrary motion.</li>
        <li><b>The leading tone</b> in the soprano or bass is never doubled and resolves up by step to the tonic.</li>
        <li><b>Chromatic notes</b> are fine in context, but avoid a <b>cross relation</b>: the uninflected note (F) in one voice directly before its inflected form (F♯) in another.</li>
      </ul>
      <p>This pair has the intervals ${CP.ivs.map(i => i.gen).join(', ')}, and its motions are ${[...new Set(CP.motions)].join(', ')}. It ends with ${deg(2)}–${deg(1)} over ${deg(5)}–${deg(1)}: a ${CP.cad.name} cadence.</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: 'Two voices, interval by interval',
  },
  {
    kicker: '4.1', title: 'Bass lines, implied harmony and phrase', sub: 'what a bass line says about the chords; where phrases end',
    body: `
      <p class="lede">A bass line, especially under a melody, implies whole chords. Roman numerals name them, with Arabic figures for the inversion; an analysis is right only if every note can be explained by the chords it names.</p>
      ${satb(cpE, { d: 'q', label: `The same soprano and bass, with the harmony they imply`, bpm: 72 })}
      <p>Under the pair above, ${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}: the soprano note on each beat belongs to the chord the bass implies. To keep the implied progression strong:</p>
      <ul>
        <li>Tonic, supertonic, subdominant and dominant triads (${rn('I')}, ${rn('ii')}, ${rn('IV')}, ${rn('V')}) are enough for an acceptable progression.</li>
        <li>Repeat a chord in the same position only from a strong beat to a weak one (a phrase may begin with a weak-beat repetition).</li>
        <li>The bass leaps more than the upper voices. Allowed leaps: thirds, perfect fourths and fifths, sixths and octaves, and a descending diminished fifth if it resolves. After an octave leap, change direction; two leaps the same way must outline a triad. Balance steps and leaps, rising and falling.</li>
        <li>Repeated bass notes start on a strong beat (unless at the phrase's start, or for a suspension).</li>
        <li>Rhythm: in a chorale the bass moves mostly in quarter notes, with some halves and eighths. A 4/4 bass in nothing but half notes is atypical.</li>
      </ul>
      <p>Music is made of <b>phrases</b>, complete musical thoughts that end with a <b>cadence</b>, a point of rest that punctuates the music. Four- and eight-measure phrases are the norm. A bass line implies a cadence at every phrase ending, and the last must be a perfect authentic cadence (4.3).</p>
      <p>When you take harmonic dictation, write the soprano in its exact octave; a bass written an octave off is accepted. Every note you write must be accounted for in your Roman numerals.</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: 'Play the bass line alone' })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: 'The bass implies the chords',
  },
  {
    kicker: '4.2', title: 'Four voices: SATB', sub: 'ranges, spacing, close and open position',
    body: `
      <p class="lede">Lines are named by where they sit: <b>soprano, alto, tenor and bass</b> (SATB), high to low. Chorale harmonizations and figured-bass exercises are written in this four-voice texture.</p>
      <p>On a grand staff, soprano and alto share the treble staff (soprano stems up, alto down) and tenor and bass share the bass staff (tenor up, bass down). Each voice keeps to its range:</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>Within those ranges a composer is free to distribute the chord tones, which gives the same chord many <b>voicings</b>. Two rules govern them:</p>
      <ul>
        <li><b>Spacing.</b> Adjacent upper voices (soprano–alto, alto–tenor) are at most an octave apart. Tenor and bass may be further apart.</li>
        <li><b>Order.</b> Keep soprano above alto above tenor above bass: no <b>crossed voices</b>.</li>
      </ul>
      <p>In <b>close position</b>, the three upper voices are as close together as the chord tones allow: no chord tone would fit between neighbors. Any other spacing is <b>open position</b>. The figure shows ${rn('I')} in C both ways, with the gap between neighboring upper voices in blue.</p>
      ${satb({ key: 'C', keyName: 'C major', chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: 'C major in close position, then open position' })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: 'Four ranges, two spacings',
  },
  {
    kicker: '4.2', title: 'Spelling and doubling', sub: 'four voices, three chord tones',
    body: `
      <p class="lede">A triad has three notes and a chorale has four voices, so one chord member is <b>doubled</b>. Which one is a matter of convention, and the leading tone and the chordal seventh are never it.</p>
      <p>Spell every chord correctly first, with any accidentals it needs: in minor, ${rn('V')} and ${rn('viio')} need the raised leading tone, which the key signature does not give. Then double:</p>
      <ul>
        <li>In a triad, double the <b>root</b> whenever the voice leading allows. The third or fifth may be doubled when that leads better.</li>
        <li>Always double a <b>non-tendency tone</b>: never the leading tone, never the chordal seventh.</li>
        <li>In a <b>six-four</b> chord, double the bass.</li>
        <li>If the fifth is left out of a root-position seventh chord, double the root.</li>
        <li>After a complete root-position V7, the tonic may have three roots and a third, and no fifth.</li>
      </ul>
      <p>The fifth (never the third) may be left out of a root-position triad. Every inverted chord is spelled complete.</p>
      ${satb({ key: 'C', keyName: 'C major', chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: 'Six chords in C major, doubled notes red, tendency tones blue' })}
      <p>In the figure each voice drops into the bin of the chord member it sings. A bin holding two voices (red) is the doubled member; blue tokens are tendency tones, always alone in their bin.</p>
      ${tbl(['chord', 'voicing (S A T B)', 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: 'Voices into chord members',
  },
  {
    kicker: '4.2', title: 'Parallel fifths and octaves', sub: 'perfect intervals must not repeat between the same voices',
    body: `
      <p class="lede">If two voices form a perfect fifth, they must move to some interval other than another perfect fifth; the same for an octave or unison. Two perfect consonances in a row make the voices sound like one, and the line is lost.</p>
      <p>The rule covers three cases, each a 0-point connection on the exam:</p>
      <ul>
        <li><b>Parallel fifths and octaves</b>: the same perfect interval, chord after chord, the voices moving the same way.</li>
        <li><b>Fifths and octaves by contrary motion</b>: the same interval reached by moving in opposite directions (a fifth to a twelfth, an octave to a fifteenth).</li>
        <li><b>Beat-to-beat</b> fifths and octaves: on successive beats, even with a chord between them.</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `${EA0.nums.join(' to ')} with parallel fifths between tenor and bass` })}
      <p>Above, ${prog(EA0)} has the tenor and bass in fifths twice, ${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}. The fix (last in the figure) keeps the common tone ${T.show(EA4.chords[0][0], false)} in the soprano and moves the alto and tenor by step to the nearest notes of the new chord, so the tenor arrives a third above the bass instead of a fifth:</p>
      ${satb(EA4, { label: `${EA4.nums.join(' to ')} with no parallels` })}
      <p>Three habits prevent most parallels: keep common tones in the same voice; move the upper voices by step to the nearest chord tone; and move them against (contrary to) the bass. A perfect fifth may move to a diminished fifth, and a fifth held with neither voice moving is not a parallel.</p>
      <p>The figure checks each example the way the theory code checks every voicing in this book: compare every pair of voices in both chords. ${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}.</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: 'Parallels, flagged',
  },
  {
    kicker: '4.2', title: 'Hidden fifths, overlap, crossing and spacing', sub: 'the other checks on every connection',
    body: `
      <p class="lede">Beyond parallels, a handful of other errors cost points on the exam (each 1 of 2 points for the connection, unless otherwise noted).</p>
      <ul>
        <li><b>Hidden (direct) fifths and octaves.</b> The outer voices move in similar motion into a perfect fifth or octave. Acceptable when the soprano moves by step; an error when the soprano leaps.</li>
        <li><b>Unequal fifths.</b> A diminished fifth moving to a perfect fifth. Rising, it is allowed only between upper voices passing from I to I<sup>6</sup> (I–V<sup>4</sup><sub style="margin-left:-.55em">3</sub>–I<sup>6</sup>, I–vii°<sup>6</sup>–I<sup>6</sup>); falling, it is allowed between upper voices; with the bass, never. A perfect fifth may always move to a diminished one. The diminished fifth's natural resolution is inward, to a third.</li>
        <li><b>Overlapping voices.</b> A voice moves past where its neighbour just was: the lower voice above the upper voice's previous note, or the upper below the lower's.</li>
        <li><b>Crossed voices</b>, within one chord: a lower voice above a higher one.</li>
        <li><b>Spacing</b>: more than an octave between adjacent upper voices.</li>
        <li><b>Melodic leaps</b> that are augmented (an augmented second), a tritone, or larger than a fifth in an upper voice: 0 points.</li>
      </ul>
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}: hidden octaves, the soprano leaping up to an octave with the bass` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}: the alto overlaps the soprano` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: 'Hidden fifths, overlaps, crossings',
  },
  {
    kicker: '4.3', title: 'Harmonic progression and function', sub: 'tonic, predominant, dominant; harmonic rhythm',
    body: `
      <p class="lede">Music is <b>tonal</b> when its pitches are organized around a central pitch, the tonic, and every other pitch relates to it in a set hierarchy. This is the system of Western music from about 1650 to 1900, the <b>common practice</b>, and much popular, folk and jazz music since.</p>
      <p>A <b>harmonic progression</b> is the sequence of chords under a passage, written as Roman numerals (with Arabic figures for inversions). In tonal music each chord has a <b>function</b>, its role in the progression:</p>
      ${tbl(['function', 'chords (major)', 'role'], [['tonic (T)', M.FN_TILES.T.map(rn).join(', '), 'stability, home'], ['predominant (PD)', M.FN_TILES.PD.map(rn).join(', '), 'leads to the dominant'], ['dominant (D)', M.FN_TILES.D.map(rn).join(', '), 'tension that resolves to tonic']])}
      <p>The most basic progression, the one that establishes a key, is <b>tonic–dominant–tonic</b>. Adding a predominant gives the phrase model T–PD–D–T. The figure's token hops through ${M.FN_PATH.map(rn).join('–')}.</p>
      <p>Common-practice progressions follow these norms. Going against them, as V to IV does (common in some popular music), is called a <b>retrogression</b>, and is avoided.</p>
      <p><b>Harmonic rhythm</b> is the rate at which the chords change. Below, the chords change once a measure, then twice in the third measure: the harmonic rhythm speeds up toward the cadence, as it often does.</p>
      ${satb(M.HR, { time: '4/4', label: `${M.HR.nums.join(', ')} in C major: one chord a measure, then two` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: 'Tonic, predominant, dominant',
  },
  {
    kicker: '4.3', title: 'Authentic cadences', sub: 'V to I: perfect and imperfect',
    body: `
      <p class="lede">A <b>cadence</b> is the point of rest that ends a phrase, made by a few standard chord formulas. A cadence is <b>conclusive</b> (perfect authentic, plagal) or <b>inconclusive</b> (half, imperfect authentic, deceptive).</p>
      <ul>
        <li><b>Perfect authentic cadence</b> (PAC): V (or V7) to I, both in root position, with ${deg(1)} in the soprano at the end. The strongest close; a piece's final cadence must be one.</li>
        <li><b>Imperfect authentic cadence</b> (IAC): also V to I, but a chord is inverted or the soprano ends on ${deg(3)} or ${deg(5)}.</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `A perfect authentic cadence in ${PAC.keyName}` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `An imperfect authentic cadence in ${IAC.keyName}, the soprano ending on scale degree ${IAC.sopDeg}` })}
      <p>The second ends with ${deg(IAC.sopDeg)} on top, and the third in the figure, ${prog(IAC6)}, puts the dominant in first inversion: both imperfect. Listen for how much less final they sound.</p>
      <p>A minor-key piece may end with a major tonic: a <b>Picardy third</b>, the raised third (${T.show(PIC.chords[1][1], false)} in ${PIC.keyName}) lifting the last chord.</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `A Picardy third in ${PIC.keyName}: V to a major I` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: 'V to I',
  },
  {
    kicker: '4.3', title: 'Half, plagal and deceptive cadences', sub: 'ending on V; IV to I; V to vi',
    body: `
      <p class="lede">The other cadences either stop short of the tonic or reach it another way.</p>
      <ul>
        <li><b>Half cadence</b> (HC): the phrase ends on V, approached from any chord (${rn('I')}, ${rn('IV')}, ${rn('ii6')}…). It sounds like a question.</li>
        <li><b>Phrygian half cadence</b>: in minor, ${rn('iv6')}–${rn('V')}. The bass falls a half step, ${deg(6)} to ${deg(5)}, while the soprano rises.</li>
        <li><b>Plagal cadence</b> (PC): ${rn('IV')}–${rn('I')} (${rn('iv')}–${rn('i')} in minor), often added after a perfect authentic cadence: the “amen” ending of a hymn. It is conclusive.</li>
        <li><b>Deceptive cadence</b> (DC): ${rn('V')} goes to ${rn('vi')} (${rn('VI')} in minor) instead of ${rn('I')}. The leading tone still rises to the tonic, which here is the third of ${rn('vi')}, so that third is doubled; the other upper voices fall.</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `A half cadence in ${HC.keyName}` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `A Phrygian half cadence in ${PHC.keyName}` })}
      ${satb(PC, { label: `A plagal cadence in ${PC.keyName}` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `A deceptive cadence in ${DC.keyName}` })}
      <p>Of all six, only the perfect authentic and plagal cadences are conclusive. Cadences mark the ends of phrases, and the way phrases end shapes the form of a piece.</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: 'Half, plagal, deceptive',
  },
  {
    kicker: '4.4', title: 'Seventh chords in four voices', sub: 'V7: spelling, doubling, the omitted fifth',
    body: `
      <p class="lede">A seventh chord has four notes for four voices, so nothing needs doubling, except when the fifth is left out.</p>
      <ul>
        <li>The <b>fifth</b> of a root-position dominant seventh may be omitted if it helps the voice leading; then the root is doubled. Never omit the third or the seventh.</li>
        <li>Inverted seventh chords are always complete (4.5).</li>
        <li>Never double a tendency tone: the leading tone or the chordal seventh.</li>
      </ul>
      <p>V7 to I in root position has a built-in trade-off. When the seventh falls to ${deg(3)} and the leading tone rises to ${deg(1)}, a <b>complete</b> V7 leads to an <b>incomplete</b> I (three roots and a third), and an <b>incomplete</b> V7 (root doubled, no fifth) leads to a complete I.</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.nums.join(', ')} in ${S0.keyName}: incomplete V7 to complete I` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.nums.join(', ')} in ${S1.keyName}: complete V7 to incomplete I` })}
      <p>In these scores and in the figure, the seventh and its resolution are red and the leading tone and its resolution blue. ${S0.tend.map(t => `The ${t.kind} ${T.show(t.from, false)} goes to ${T.show(t.to, false)}`).join('; ')}.</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: 'V7 to I',
  },
  {
    kicker: '4.4', title: 'Approaching and resolving the seventh', sub: 'in by common tone or step; out down a step',
    body: `
      <p class="lede">The chordal seventh is a dissonance, and the style handles it carefully on both sides: how the voice gets to it, and where it goes next.</p>
      <ul>
        <li><b>Approach</b> it by common tone (the note is held over from the chord before, a prepared seventh) or by step. If neither works, an ascending leap is possible, or rarely a descending leap of a third. A descending leap of a fourth or more into a seventh costs a point.</li>
        <li><b>Resolve</b> it down by step. An unresolved seventh, or one resolved any other way, is a 0-point connection.</li>
        <li>Two exceptions: in ${rn('I')}–${rn('V43')}–${rn('I6')} the seventh may rise by step, in parallel tenths with the bass; and the seventh may be held into the next chord before it falls (as from ${rn('ii7')} to a cadential six-four).</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.nums.join(', ')} in ${S2.keyName}: the seventh prepared as a common tone` })}
      <p>Above, the seventh of ${rn('V7')}, ${T.show(S2.sevenths[0].from, false)}, is already sounding in ${rn('IV')} (in the ${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}), and falls to ${T.show(S2.sevenths[0].to, false)}.</p>
      <p>The leading tone in an outer voice must rise to the tonic. In an inner voice it may instead drop to ${deg(5)} so that the tonic chord is complete.</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.nums.join(', ')} in ${M.V43_UP.keyName}: the seventh rises in the soprano` })}
      <p>The exception: ${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')} in the soprano over ${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')} in the bass, the seventh rising between two tonic chords.</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: 'The seventh falls',
  },
  {
    kicker: '4.5', title: 'Inverted dominant sevenths', sub: 'V65, V43, V42: a bass that moves by step',
    body: `
      <p class="lede">Inverted seventh chords let the bass move by step between chords, so they turn up in longer progressions. Voice leading into and out of them is smooth, with few or no leaps.</p>
      ${tbl(['figure', 'bass', 'usual resolution'], [[rn('V65'), `the third, ${deg(7)} (the leading tone)`, `up to ${deg(1)}: ${rn('I')}`], [rn('V43'), `the fifth, ${deg(2)}`, `to ${deg(1)} or ${deg(3)}: ${rn('I')} or ${rn('I6')}`], [rn('V42'), `the seventh, ${deg(4)}`, `down to ${deg(3)}: ${rn('I6')}`]])}
      <p>Inverted seventh chords are spelled complete, all four notes. Their tendency tones appear once each, never doubled, and resolve as they tend: the seventh down a step, the leading tone up.</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.nums.join(', ')} in ${I65.keyName}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.nums.join(', ')} in ${I43.keyName}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.nums.join(', ')} in ${I42.keyName}` })}
      <p>In ${rn('V42')} the seventh is in the bass, so the bass must fall: ${T.show(I42.chords[1][3], false)} to ${T.show(I42.chords[2][3], false)}, which is why ${rn('V42')} goes to ${rn('I6')}. In ${rn('V65')} the leading tone is in the bass, an outer voice, so the bass must rise to the tonic.</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: 'Three inversions of V7',
  },
  {
    kicker: '4.5', title: 'Leading-tone seventh chords', sub: 'vii°7 and viiø7',
    body: `
      <p class="lede">The seventh chord built on the leading tone has two forms: <b>fully diminished</b> (${rn('viio7')}) and <b>half-diminished</b> (${rn('viiø7')}). In minor, with the raised leading tone, it is fully diminished; in major it is half-diminished (a fully diminished one in major borrows ${tex.inline('\\flat\\hat{6}')} from minor).</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>It has two functions:</p>
      <ul>
        <li><b>Dominant</b>: it stands in for V or V7. It is V7 without its root: in ${LT7.keyName}, ${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')} shares three notes with V7 (${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}).</li>
        <li><b>Tonic prolongation</b>: between two tonic chords, in stepwise voice leading, as ${rn('i')}–${rn('viio43')}–${rn('i6')}.</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.nums.join(', ')} in ${LT7.keyName}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.nums.join(', ')} in ${LT43.keyName}` })}
      <p>Resolve it like a dominant: the root (the leading tone) up to the tonic, the seventh down by step, and its diminished fifths inward to thirds. All inversions are spelled complete, tendency tones not doubled.</p>
      <p>In ${rn('viiø7')}–${rn('I')}, watch ${deg(2)} and ${deg(6)}: if ${deg(6)} sits a fifth above ${deg(2)} and both fall, to ${deg(5)} and ${deg(1)}, they make parallel fifths. Move ${deg(2)} up to ${deg(3)} instead.</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.nums.join(', ')} in ${LTH.keyName}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: 'The leading-tone seventh',
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `Four voices through ${prog(P)} in ${P.keyName}. Each voice moves to the nearest note of the next chord; the soprano rises ${P.chords.map(c => T.show(c[0], false)).join('–')} to the tonic.`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: 'Two voices moving from one chord to the next: parallel (same direction, same interval), similar (same direction), oblique (one holds), contrary (opposite directions).', facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: 'The soprano: mostly steps, a few leaps of a third or fourth, ending 2̂–1̂.', facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ['intervals above the bass', CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: 'The bass line: more leaps than the soprano (fourths here), and each note the root or bass of an implied chord.', facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: 'The same tonic chord in close position (upper voices as close as possible) and open position.', facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: 'Each voice keeps to its own range; the upper voices stay within an octave of their neighbors.', facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: 'The chord on the staff, its doubled member red and any tendency tone blue.', facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `${e.nums[0]} in C`], ['S A T B', e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: 'Each voice drops into the bin of the member it sings. Two in a bin is a doubling; tendency tones (blue) are never doubled.', facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: 'Every pair of voices is compared in both chords. The same perfect fifth or octave twice, the voices having moved, in the same or opposite directions, is an error.', facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: 'The other checks: hidden fifths and octaves in the outer voices, overlap, crossing, spacing.', facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: 'Tonic function: I, and the chords that share its notes (vi, iii). Stability.', facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: 'Predominant function: IV and ii, which lead to the dominant.', facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: 'Dominant function: V, V7 and vii°, all holding the leading tone, which pulls to the tonic.', facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: 'A phrase through the functions: tonic, predominant, dominant, tonic. Going back from D to PD (V to IV) is a retrogression.', facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: 'Authentic cadences: V to I. Perfect when both are in root position and the soprano ends on 1̂; otherwise imperfect.', facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['soprano ends on', `${e.sopDeg}̂`]]; } },
  cadB: { text: 'Half (ending on V), Phrygian half (iv6–V in minor), plagal (IV–I) and deceptive (V–vi) cadences.', facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: 'The dominant seventh resolving: its seventh down a step, its leading tone up to the tonic.', facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: 'V65, V43 and V42: complete, each with the bass moving by step.', facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: 'Leading-tone sevenths: dominant substitutes (or tonic prolongations). Root up, seventh down.', facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, chords and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST, cellAt } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const rnHtml = r => r.replace(/o/, '°').replace(/(\d)(\d)$/, '<sup>$1</sup><sub>$2</sub>').replace(/(\d)$/, '<sup>$1</sup>');
// a grand-staff score from an upper voice, a bass and [onset, numeral] pairs (numerals under the columns they start on)
function grand({ up, lo, rn = [] }, label, o = {}) {
  const on = new Set([...M.voice(up), ...M.voice(lo)].map(e => e.t)), cols = [...on].sort((a, b) => a - b);
  const under = cols.map(t => rn.find(([t0]) => Math.abs(t0 - t) < 1e-6)?.[1] ?? '');
  return score({ staves: [{ clef: 'treble', voices: [{ notes: up }] }, { clef: 'bass', voices: [{ notes: lo }] }], time: o.time ?? '4/4', key: o.key, under: o.under ?? under, play: true, bpm: o.bpm ?? 66, label });
}
const ex = k => grand(M.G[k], `${M.G[k].title} in C major: ${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || 'a held C under I, IV, V, I'}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `${M.moveWord(n.in)} in, ${M.moveWord(n.out)} out`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `A ${S.fig} suspension: figures ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Embellishments and motives', sub: 'nonchord tones, suspensions, motives and sequences',
    body: `
      <p class="lede">A melody that sang only chord tones would sound like a hymn tune with its corners sanded off. Composers decorate the chord tones with notes that do not belong to the chord: <b>embellishing tones</b>.</p>
      <p>Here is a plain melody, one chord tone a beat over I–IV–V–I:</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, 'A plain melody of chord tones over I, IV, V, I in C major')}
      <p>And the same melody embellished, as the figure plays it. The red notes are not in the chord they sound against:</p>
      ${grand(M.OPEN, `The melody embellished: ${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>The ${sh(M.OPEN.ncts[0].n)} arrives early, before its chord (an <b>anticipation</b>); the ${sh(M.OPEN.ncts[1].n)} fills the gap between two chord tones (a <b>passing tone</b>); the ${sh(M.OPEN.ncts[2].n)} is held over into the final tonic and clashes with it before settling (a <b>${M.OPEN.ncts[2].fig} suspension</b>).</p>
      <p>This chapter names every common embellishing tone by how it is approached and left, then turns to the patterns melodies are built from: <b>motives</b> and their transformations, and <b>melodic</b> and <b>harmonic sequences</b>.</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: 'One melody, three embellishments',
  },
  {
    kicker: '6.1', title: 'Passing tones', sub: 'nonchord tones; a step between two chord tones',
    body: `
      <p class="lede">A <b>nonchord tone</b> (or nonharmonic tone) is a note outside the chord sounding with it. Most are classified by how they are <b>approached</b> (from the note before) and <b>resolved</b> (to the note after), and by where they fall in the beat.</p>
      <p>A <b>passing tone</b> (P) fills the space between two different chord tones a third apart: approached by step and left by step <b>in the same direction</b>. It can pass up or down.</p>
      ${ex('pt')}
      <p>The ${sh(n0('pt').n)} above falls on the second half of the beat, between the beats: it is <b>unaccented</b>, the common kind. Move it onto the beat, where the ${n0('apt').chord} chord starts, and it becomes an <b>accented passing tone</b>: the dissonance sounds with the new chord and resolves into it a half beat later.</p>
      ${ex('apt')}
      <p>Some related words: an <b>embellishment</b> or <b>ornament</b> decorates a note (a <b>trill</b> rapidly alternates a note with the one above it); the <b>preparation</b> is the note before a nonchord tone and the <b>resolution</b> the chord tone it moves to.</p>
      <p>To find nonchord tones in a score, first name the chord, then check each melody note against it. A note outside the chord is a nonchord tone; name it from the notes on either side.</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: 'Passing tones, unaccented and accented',
  },
  {
    kicker: '6.1', title: 'Neighbor tones', sub: 'step away and step back',
    body: `
      <p class="lede">A <b>neighbor tone</b> (N) leaves a chord tone by step and comes straight back to it: approached by step, left by step <b>in the opposite direction</b>, so it begins and ends on the same pitch.</p>
      <ul>
        <li><b>Upper neighbor</b> (UN): a step above the chord tone. Here ${sh(n0('nt').n)} decorates ${sh(M.voice(M.G.nt.up)[0].notes[0])}.</li>
        <li><b>Lower neighbor</b> (LN): a step below. Here ${sh(M.G.nt.ncts[1].n)}.</li>
      </ul>
      ${ex('nt')}
      <p>Both are unaccented above (on the second half of the beat), which is usual. An <b>accented neighbor</b> sounds on the beat and resolves after it.</p>
      <p>In minor, a lower neighbor to the tonic is usually the raised leading tone (in A minor, G♯ rather than G), a half step below.</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: 'G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.', play: true, bpm: 80, label: 'G major: upper and lower neighbors around G4, an upper neighbor around B4' })}
      <p>Passing and neighbor tones are the two you will meet most, and the only two the exam asks you to write in a bass line of your own.</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: 'Upper and lower neighbors',
  },
  {
    kicker: '6.2', title: 'Writing passing and neighbor tones', sub: 'enlivening a chorale bass line with eighth notes',
    body: `
      <p class="lede">When you compose a bass line in 18th-century chorale style, the frame is quarter notes, one chord a beat. A few eighth notes, used as <b>unaccented passing or neighbor tones</b>, keep it moving.</p>
      <p>They sound best in three places:</p>
      <ul>
        <li>Against a <b>held soprano</b>: two bass eighths under one soprano quarter, so one voice moves while the other holds.</li>
        <li>In <b>parallel thirds or sixths</b> (tenths) with the soprano, both voices passing together.</li>
        <li>In a <b>voice exchange</b>: the soprano and bass swap two chord tones (I<sup>6</sup> to I), each filling the third with a passing tone.</li>
      </ul>
      ${grand(M.BASSLINE, 'A bass line with passing tones: under a held E, then in voice exchange with the soprano', { bpm: 72 })}
      <p>In the figure, measure 1's bass climbs ${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')} under a held soprano ${sh(M.voice(M.BASSLINE.up)[0].notes[0])}; in measure 2 the bass falls ${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')} while the soprano rises ${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}: a voice exchange.</p>
      <p>Parallel tenths: the passing tones move together, a tenth apart.</p>
      ${grand({ up: 'C5e B4e! A4q G4q G4q', lo: 'A2e G2e! F2q E2q G2q', rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, 'Passing tones in parallel tenths in soprano and bass', { bpm: 72 })}
      <p>Keep them unaccented (off the beat) and check the eighths for parallel fifths and octaves with the soprano, counting the note on the beat and the passing tone.</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: 'A bass line that passes',
  },
  {
    kicker: '6.3', title: 'Appoggiaturas and escape tones', sub: 'one leap and one step, in opposite orders',
    body: `
      <p class="lede">Two nonchord tones combine a leap and a step. Which comes first tells them apart.</p>
      <p>An <b>appoggiatura</b> (APP) is approached by <b>leap</b> and resolved by <b>step</b>, usually in the opposite direction. It is normally accented: it lands on the beat, against the chord, and leans into its resolution.</p>
      ${ex('app')}
      <p>Here ${sh(n0('app').n)} leaps in over the ${n0('app').chord} chord and steps down to ${sh(M.voice(M.G.app.up)[2].notes[0])}.</p>
      <p>An <b>escape tone</b> (ET, or échappée) is the reverse: approached by <b>step</b> and left by <b>leap</b>, usually in the opposite direction. It is normally unaccented, a little flick away from the line.</p>
      ${ex('et')}
      <p>Here ${sh(n0('et').n)} steps up from ${sh(M.voice(M.G.et.up)[0].notes[0])} and leaps down to ${sh(M.voice(M.G.et.up)[2].notes[0])}, a common way to decorate ${deg(2)}–${deg(1)} at a cadence.</p>
      <p>Listen for the leap: into the dissonance (appoggiatura) or out of it (escape tone).</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: 'Leap in or leap out',
  },
  {
    kicker: '6.3', title: 'Anticipations and pedal points', sub: 'arriving early; staying put',
    body: `
      <p class="lede">An <b>anticipation</b> (ANT) sounds a note of the next chord early, just before that chord arrives. It is approached by step (usually) and left by <b>repeating the same pitch</b> when the chord catches up.</p>
      ${ex('ant')}
      <p>The ${sh(n0('ant').n)} sounds over ${n0('ant').chord} (where it is dissonant), then is repeated as the tonic chord arrives. Anticipations are unaccented and very common at cadences, often on the tonic.</p>
      <p>A <b>pedal point</b> (PED) is a note held (or repeated) while the harmonies above it change, some of which do not contain it. It is consonant where it begins and ends and dissonant in between. Pedals are most often in the bass, on the tonic or the dominant.</p>
      ${ex('ped')}
      <p>The held ${sh(M.PEDAL.n)} belongs to I and to IV (F A C over C), but clashes with ${M.PEDAL.against.join(' and ')}. A pedal in an upper voice is an <b>inverted pedal</b>.</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: 'Early, and held',
  },
  {
    kicker: '6.3', title: 'Classifying nonchord tones', sub: 'approach, resolution, accent',
    body: `
      <p class="lede">Every nonchord tone in this chapter can be named from three questions: how is it approached, how is it left, and does it fall on the beat?</p>
      ${tbl(['nonchord tone', 'approached by', 'left by', 'usually'], [
        ['passing tone (P)', 'step', 'step, same direction', 'unaccented (accented possible)'],
        ['neighbor tone (UN, LN)', 'step', 'step, back to the same note', 'unaccented'],
        ['appoggiatura (APP)', 'leap', 'step, usually opposite', 'accented'],
        ['escape tone (ET)', 'step', 'leap, usually opposite', 'unaccented'],
        ['anticipation (ANT)', 'step (or leap)', 'same note', 'unaccented'],
        ['suspension (SUS)', 'same note (held)', 'step down', 'accented'],
        ['retardation (RET)', 'same note (held)', 'step up', 'accented'],
        ['pedal point (PED)', 'same note (held)', 'same note', 'held through several chords'],
      ])}
      <p>The figure lays them out side by side; in each, the blue arcs are the approach and the resolution. In C major over these chords:</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>On the exam, check the chord first: a note in the chord is not a nonchord tone, however it moves. Then read the motion on either side, then the beat.</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: 'Nine embellishments',
  },
  {
    kicker: '6.4', title: 'Suspensions', sub: 'preparation, suspension, resolution; 4–3, 7–6, 9–8, 2–3',
    body: `
      <p class="lede">A <b>suspension</b> holds a note over from one chord into the next, where it is dissonant, then resolves it down by step. The dissonance comes from the other voice moving while this one stays.</p>
      <ol>
        <li><b>Preparation</b>: the note sounds as a consonance (a chord tone) in the first chord.</li>
        <li><b>Suspension</b>: it is tied or held as the chord changes; now it is a dissonance, on a strong beat.</li>
        <li><b>Resolution</b>: it falls a step to a chord tone of the new chord.</li>
      </ol>
      <p>Suspensions are named by two interval numbers above the bass: the dissonance, then its resolution. The four common ones:</p>
      ${tbl(['suspension', 'figures (prep, sus, res)', 'voice suspended'], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? 'an upper voice' : 'the bass']))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p>In the <b>2–3</b>, the bass is the voice suspended: it holds while the upper voice moves to make a second, then the bass falls a step to make a third. The 9–8 counts as a ninth (not a second) and resolves to an octave above the bass; the figure turns the four in turn.</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: 'Held, clashing, resolving',
  },
  {
    kicker: '6.4', title: 'Writing suspensions', sub: 'figured bass, four voices, rearticulation and chains',
    body: `
      <p class="lede">In a figured bass or a Roman-numeral progression, Arabic numerals can call for a suspension: <b>4–3</b> under a bass note means a fourth above it moving to a third, a 4–3 suspension.</p>
      ${score({ clef: 'bass', time: '4/4', notes: 'C3h G2q G2q | C3w', under: ['', '4', '3', ''], play: true, bpm: 66, label: 'A figured bass: under G, 4 then 3' })}
      <p>Realized in four voices, the soprano prepares C over I, holds it as the bass moves to G, and resolves to B over V:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', 'V  4', '3', 'I'], play: true, bpm: 66, label: 'Four voices: I, V with a 4–3 suspension in the soprano, I' })}
      <p>When you write one:</p>
      <ul>
        <li>Prepare it as a consonance, at least as long as the suspension, on a weaker beat.</li>
        <li>Put the suspension on the stronger beat; resolve it <b>down by step</b>.</li>
        <li>Do not double the note of resolution in another voice (except the bass in a 9–8), so it is not heard before the suspension resolves.</li>
      </ul>
      <p>A <b>rearticulated suspension</b> strikes the held note again instead of tying it. It is still a suspension: same preparation, same pitch, same resolution.</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, 'A chain of rearticulated 7–6 suspensions', { bpm: 72 })}
      <p>In a <b>chain of suspensions</b>, each resolution becomes the preparation of the next. The figure plays three 7–6 suspensions in a row over a bass falling by step: ${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}.</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: 'A chain of 7–6 suspensions',
  },
  {
    kicker: '6.4', title: 'Retardations', sub: 'upward-resolving suspensions',
    body: `
      <p class="lede">A <b>retardation</b> (RET), also called an <b>upward-resolving suspension</b>, is prepared and held like a suspension but resolves <b>up</b> by step.</p>
      ${ex('ret')}
      <p>Here the leading tone ${sh(n0('ret').n)} is held from V into I, a ${n0('ret').fig.split('–')[0]}th above the new bass, and only then rises to ${sh(M.voice(M.G.ret.up)[2].notes[0])}: a ${n0('ret').fig} retardation. In the figure it sits under the 4–3 suspension: the same three steps, the last one going the other way.</p>
      <p>The most common retardation is exactly this one, the leading tone delayed on its way to the tonic (7–8), or the third of a chord delayed from below (2–3 in an upper voice).</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: 'Suspension (resolves down)' })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: 'Retardation (resolves up)' })}
      <p>On the AP exam you write suspensions, but only identify retardations.</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: 'Resolving down, resolving up',
  },
  {
    kicker: '6.5', title: 'Motives', sub: 'repetition, transposition, inversion, retrograde',
    body: `
      <p class="lede">A <b>motive</b> is a short melodic or rhythmic idea that recurs and is developed through a piece. Phrases are built from motives; composers vary them by procedures called <b>motivic</b> (or thematic) <b>transformation</b>.</p>
      <p>The figure's motive, two steps up and a leap down:</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: 'The motive: C D E, down to G' })}
      <p>Some procedures change only the pitches; some change both pitch and rhythm:</p>
      ${tbl(['procedure', 'what changes', 'the motive becomes'], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: 'Repetition, transposition, inversion and retrograde of the motive' })}
      <p><b>Repetition</b> is literal. <b>Transposition</b> moves every note by the same interval (here within the key; repeated immediately, it makes a sequence, 6.6). <b>Melodic inversion</b> turns each interval upside down: up a step becomes down a step. <b>Retrograde</b> plays the motive backward, pitch and rhythm both.</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: 'A motive transformed',
  },
  {
    kicker: '6.5', title: 'Rhythmic transformation', sub: 'augmentation, diminution, fragmentation, extension',
    body: `
      <p class="lede">Two procedures change only the rhythm. <b>Augmentation</b> lengthens every duration, usually doubling it; <b>diminution</b> shortens every duration, usually halving it. The pitches stay.</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: 'The motive in augmentation, then in diminution' })}
      <p>Two more change its length. <b>Fragmentation</b> takes part of the motive (a fragment) and develops that alone, often repeating it; <b>extension</b> lengthens the motive by adding notes, often at the end.</p>
      ${tbl(['procedure', 'what changes', 'the motive becomes'], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: 'Fragmentation, then extension of the motive' })}
      <p>Durations above: <sub>s</sub> sixteenth, <sub>e</sub> eighth, <sub>q</sub> quarter, <sub>h</sub> half. On the exam you hear or see a motive and a later passage and name the procedure. Check the pitches first (same, moved, upside down, backward), then the rhythm (longer, shorter), then the length (cut, lengthened).</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: 'Longer, shorter, cut, extended',
  },
  {
    kicker: '6.6', title: 'Melodic sequence', sub: 'a segment repeated at another pitch level',
    body: `
      <p class="lede">A <b>melodic sequence</b> is a melodic segment followed immediately by one or more transpositions of it. The interval of transposition usually stays the same: a sequence down a step continues down a step.</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: 'A segment G F E C, then the same a step lower twice, then a cadence' })}
      <p>Here the segment ${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')} is followed by ${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}: each statement a step lower.</p>
      <ul>
        <li>Usually a sequence has two or three statements, rarely more: after that it starts to sound mechanical.</li>
        <li>Inside a key, the intervals adjust to the scale (a <b>diatonic</b> or tonal sequence: a major third may become a minor one). If every interval is kept exactly, accidentals and all, it is a <b>real</b> sequence.</li>
        <li>A sequence is not repetition: the segment must move to a new pitch level.</li>
      </ul>
      <p>A melodic sequence often rides on a harmonic sequence, the next page.</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: 'A step lower, twice',
  },
  {
    kicker: '6.7', title: 'Harmonic sequence', sub: 'a chord pattern repeated at another pitch level; descending fifths',
    body: `
      <p class="lede">A <b>harmonic sequence</b> is a segment of chords followed immediately by one or more transpositions of it, again usually by a constant interval.</p>
      <p>The most common is the <b>descending-fifths sequence</b> (the circle progression): each root falls a fifth (or rises a fourth) to the next. In C major the pair I–IV is moved down a step, three times:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `The descending-fifths sequence: ${M.HSEQ_RN.join(' ')}` })}
      <p>Roots: ${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}. The pattern of the first two chords, voices and all, repeats a step lower each time.</p>
      <p>Inside a sequence the pattern overrides some usual habits: here vii° stands in root position, and the strict voicing doubles its root, the leading tone. Both are accepted because the sequence's logic carries the ear.</p>
      <p>Other harmonic sequences move the pattern up a step (e.g., by alternating root position and first inversion, the ascending 5–6) or down a third. Listen for a short chord pattern that keeps restarting a step higher or lower; the soprano often makes a melodic sequence at the same time.</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: 'Descending fifths',
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? 'on the beat (accented)' : 'between beats (unaccented)'], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: 'A melody of chord tones, embellished: each red note sounds against a chord it does not belong to, and is named by how it arrives and leaves.', facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: 'A passing tone fills a third between two chord tones: step in, step on in the same direction. Between beats it is unaccented.', facts: nfacts('pt') },
  apt: { text: 'An accented passing tone falls on the beat, sounding with the new chord before stepping into it.', facts: nfacts('apt') },
  nt: { text: 'Neighbor tones step away from a chord tone and straight back: above it (upper) or below it (lower).', facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: 'An appoggiatura leaps into a dissonance on the beat and resolves by step, usually the other way.', facts: nfacts('app') },
  et: { text: 'An escape tone steps away from a chord tone, off the beat, then leaps the other way to the next chord.', facts: nfacts('et') },
  sus: { text: 'A suspension: prepared as a chord tone, held as the bass changes (now dissonant), resolved down by step.', facts: nfacts('sus') },
  ant: { text: 'An anticipation sounds a note of the next chord early; when the chord arrives, the note is repeated.', facts: nfacts('ant') },
  ped: { text: 'A pedal point: one note held under changing harmony. It belongs to some of the chords above it and clashes with others.', facts: () => [['held', T.show(M.PEDAL.n)], ['chords above', M.G.ped.rn.map(([, r]) => r).join(' – ')], ['dissonant against', M.PEDAL.against.join(', ')]] },
  ret: { text: 'A retardation is a suspension that resolves up: here the leading tone held into the tonic chord.', facts: nfacts('ret') },
  bassline: { text: 'Quarter notes enlivened by eighth-note passing tones: under a held soprano in measure 1, in voice exchange in measure 2.', facts: () => [['bass passing tones', M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ['soprano passing tone', M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', 'unaccented, step–step']] },
  susstaff: { text: 'The suspension is measured against the bass: its numbers are the intervals above the bass, compound intervals reduced (except the 9 of a 9–8).', facts: () => [['upper staff', 'treble'], ['lower staff', 'bass']] },
  suspension: { text: 'Preparation (a consonance), suspension (the held note, now dissonant against a new bass), resolution (down a step). Four kinds turn in the figure.', facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ['held voice', a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: 'A chain of suspensions: each resolution is held over to become the next preparation, over a bass falling by step.', facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: 'The motive: a short idea that recurs and is developed. Two steps up, then a leap down a sixth.', facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', 'eighth, eighth, quarter, quarter']] },
  transformed: { text: 'The motive transformed. Each note slides from where it was in the motive to where the procedure puts it.', facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ['what changes', a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: 'A melodic sequence: the segment, then the same a step lower, then again.', facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', 'down a step each time']]; } },
  statements: { text: 'Three statements of one segment, each a diatonic step lower.', facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: 'The descending-fifths sequence: the pair I–IV and its transpositions down a step.', facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `${Math.floor(k / 2) + 1} of 4`]]; } },
  roots: { text: 'The roots fall a fifth and rise a fourth by turns, so every chord’s root is a fifth above the next one’s.', facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals and counts come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = s => s.split(' ').map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const SIG = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : 'none'; };

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Music fundamentals I', sub: 'pitch, major scales and keys, rhythm, meter, and expression',
    body: `
      <p class="lede">Music is sound organized in two dimensions: pitch (how high or low) and time (when, and for how long). Notation writes both down at once.</p>
      <p>The figure plays the C major scale. Each note climbs one step up the staff as its key goes down on the keyboard: higher on the page is higher in pitch, further right is later in time.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: 'The C major scale, C4 to C5, in quarter notes' })}
      <p>This chapter covers the fundamentals the rest of the course builds on: reading pitch on the staff, half and whole steps, major scales and key signatures, note values, meter and time signatures, rhythmic patterns, and the expressive markings for tempo, dynamics and articulation.</p>
      <p>The AP exam is about half listening: you hear music and identify or write down what you hear. Every example in this book plays. Press <b>Play</b>, and open a breakdown in the figure to hear it.</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: 'Up the staff, up the keyboard',
  },
  {
    kicker: '1.1', title: 'Pitch and the staff', sub: 'letter names, clefs, the grand staff',
    body: `
      <p class="lede">A pitch is a tone with a specific frequency. On a staff, its position on the lines and spaces shows it, and the clef says which letter each line stands for.</p>
      <p>Pitches use seven letter names, <b>A B C D E F G</b>, then repeat. The distance from one pitch to the next with the same letter is an <b>octave</b>; the higher one has twice the frequency (A4 is ${M.A4_HZ} Hz, A5 ${2 * M.A4_HZ} Hz).</p>
      <ul>
        <li><b>Treble clef</b> (G clef): its curl circles the second line, G4. Lines from the bottom: ${M.LINES.treble.map(sh).join(' ')}; spaces: ${M.SPACES.treble.map(sh).join(' ')}.</li>
        <li><b>Bass clef</b> (F clef): its two dots straddle the fourth line, F3. Lines: ${M.LINES.bass.map(sh).join(' ')}; spaces: ${M.SPACES.bass.map(sh).join(' ')}.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: 'The five lines of the treble staff: E G B D F' })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: 'The five lines of the bass staff: G B D F A' })}
      <p>Notes beyond the staff sit on short <b>ledger lines</b>. Middle C, C4, takes one ledger line below the treble staff or one above the bass staff: it is the same pitch, the same key. The two staves braced together are the <b>grand staff</b> of piano music.</p>
      <p>The figure walks one note up the treble staff and down the bass. Its label gives its name in scientific pitch notation: the letter, any accidental, and the octave number, which goes up at each C (B3 is just below C4).</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: 'One pitch, two clefs',
  },
  {
    kicker: '1.1', title: 'Accidentals and the C clefs', sub: 'sharps, flats, naturals, enharmonics; alto and tenor clef',
    body: `
      <p class="lede">An accidental raises or lowers a letter's pitch: a <b>sharp</b> (♯) raises it a half step, a <b>flat</b> (♭) lowers it a half step, and a <b>natural</b> (♮) cancels either.</p>
      <p>The accidental is written to the <b>left</b> of the notehead, on the same line or space, though we say it after the letter (F♯, B♭). It holds for that line or space until the barline.</p>
      ${score({ clef: 'treble', time: '4/4', notes: 'F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h', play: true, label: 'F, F sharp, F sharp, F natural; B flat, B natural, B flat' })}
      <p><b>Enharmonic equivalents</b> are one pitch spelled two ways: C♯ and D♭, F♯ and G♭, E♯ and F. Which spelling is right depends on the context (the key, the scale, the chord).</p>
      <p>The <b>C clefs</b> center on middle C. The <b>alto clef</b> puts C4 on the middle line (viola music); the <b>tenor clef</b> puts it on the fourth line (high cello, bassoon and trombone parts). In the figure, the blue whole note on the alto staff is middle C, the same pitch as the ledger-line C between the treble and bass staves.</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: 'The five lines of the alto staff: F A C E G' })}
      <p>On the exam, notes are named by letter (and accidental) and placed in the right octave: writing a melody an octave too high is a different pitch.</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: 'Middle C, in three clefs',
  },
  {
    kicker: '1.2', title: 'Rhythmic values', sub: 'notes and rests, dots and ties',
    body: `
      <p class="lede">A note's shape gives its duration. Each value is half the one before: one whole note lasts as long as two halves, four quarters, eight eighths or sixteen sixteenths.</p>
      ${tbl(['note', 'relative to a whole note', 'beats in 4/4'], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>A whole note is an open head; a half note adds a stem; a quarter fills the head; an eighth adds a flag, a sixteenth two. Flags on neighboring notes join as <b>beams</b>. Every value has a matching <b>rest</b>, a silence of the same length.</p>
      ${score({ clef: 'treble', time: '4/4', notes: 'C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e', play: true, bpm: 72, label: 'One measure each of whole, half, quarter and eighth notes' })}
      <p>Two ways to make a note longer:</p>
      <ul>
        <li>A <b>dot</b> adds half the note's own value: a dotted half is 2 + 1 = ${M.dotted('h')} beats; a dotted quarter is ${M.dotted('q')}. A <b>double dot</b> adds half and then a quarter: a double-dotted half is ${M.doubleDotted('h')} beats.</li>
        <li>A <b>tie</b> joins two notes of the same pitch into one sound as long as both, and can cross a barline, which a dot cannot.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: 'G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ', play: true, bpm: 88, label: 'A dotted half, a dotted quarter and eighth, and a tie' })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: 'One whole note, divided',
  },
  {
    kicker: '1.3', title: 'Half steps and whole steps', sub: 'the smallest distances in Western music',
    body: `
      <p class="lede">A <b>half step</b> (semitone) is the smallest distance between two pitches: from any key on the keyboard to the very next one, black or white. A <b>whole step</b> (whole tone) is two half steps.</p>
      <p>Most neighboring white keys have a black key between them, so they are a whole step apart: C–D, F–G. Two pairs do not: <b>E–F</b> and <b>B–C</b> are half steps, with no black key between. Every black key is a half step from the white keys on either side.</p>
      ${score({ clef: 'treble', notes: 'E4h F4h | B4h C5h | C4h D4h | F#4h G#4h', play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: 'Half steps E–F and B–C; whole steps C–D and F sharp–G sharp' })}
      <p>The figure shows each step in turn: a red arc for a half step, blue for a whole step. Notice E to F♯ is a whole step even though it uses a black key, because there are two half steps (E–F, F–F♯) inside it.</p>
      <p>A half step can be written with two letters (E–F, called <b>diatonic</b>) or with one letter and an accidental (F–F♯, <b>chromatic</b>). Both sound the same.</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: 'Half step, whole step',
  },
  {
    kicker: '1.4', title: 'Major scales', sub: 'whole, whole, half, whole, whole, whole, half',
    body: `
      <p class="lede">A major scale is eight notes from a tonic up to its octave, each letter used once, with whole steps everywhere except between the 3rd and 4th notes and the 7th and 8th.</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>On C, the pattern falls on the white keys alone. Started on any other note, it needs sharps or flats to keep the half steps in place. The figure builds D major: D–E is whole, E–F♯ whole (so F must be raised), F♯–G half, then G–A, A–B, B–C♯ whole (so C must be raised), and C♯–D half.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: 'The D major scale with its whole and half steps' })}
      <p>To spell a major scale on any tonic: write the seven letters in order, then add sharps or flats until every step fits the pattern. Each letter appears once, so you never mix a G♭ and a G in one scale.</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: 'D major, step by step',
  },
  {
    kicker: '1.4', title: 'Scale degrees', sub: 'tonic, supertonic, mediant, subdominant, dominant, submediant, leading tone',
    body: `
      <p class="lede">Every note of a scale has a number and a name for its place above the <b>tonic</b>, the central pitch the music comes home to.</p>
      ${tbl(['degree', 'name', 'in D major'], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>The names describe where each degree sits. The <b>dominant</b> (${deg(5)}) is a fifth above the tonic, the <b>subdominant</b> (${deg(4)}) a fifth below it; the <b>mediant</b> (${deg(3)}) is halfway from tonic up to dominant and the <b>submediant</b> (${deg(6)}) halfway from tonic down to subdominant. The <b>leading tone</b> (${deg(7)}) is a half step below the tonic and pulls up to it.</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: 'D major with scale degree numbers' })}
      <p>When ${deg(7)} is a whole step below the tonic, as in natural minor (next chapter), it is called the <b>subtonic</b> instead.</p>
      <p>Hear the pull: play the scale and stop on ${deg(7)}. The leading tone sounds unfinished until the tonic follows.</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: 'Play, stopping on the leading tone' })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: 'Seven degrees, one tonic',
  },
  {
    kicker: '1.5', title: 'Major keys and key signatures', sub: 'the order of sharps and flats; the circle of fifths',
    body: `
      <p class="lede">Music built on a major scale is <b>in that key</b>. Rather than write every sharp or flat each time, the score sets them once, at the start of every staff, as a <b>key signature</b>.</p>
      <p>Sharps are always added in the order <b>${T.SHARPS.join(' ')}</b>, and flats in the reverse, <b>${T.FLATS.join(' ')}</b>. A key with three sharps has the first three: F♯, C♯, G♯.</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: 'E major: four sharps in the signature, and its scale' })}
      <p>Reading a signature:</p>
      <ul>
        <li><b>Sharps</b>: the major key is a half step above the last sharp. Last sharp G♯ → A major (${SIG('A')}).</li>
        <li><b>Flats</b>: the major key is the second-to-last flat. Flats B♭ E♭ A♭ → E♭ major. One flat is F major.</li>
      </ul>
      <p>Notes in the key are <b>diatonic</b>; notes outside it, which need an accidental in the music, are <b>chromatic</b>.</p>
      <p>The <b>circle of fifths</b> arranges the keys so each one clockwise is a fifth higher and has one more sharp (or one fewer flat). Keys next to each other share all but one note; that is how closely related they are. At the bottom, F♯ and G♭ (six sharps, six flats) are enharmonic: the same keys on the piano.</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [['major key', ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [['major key', ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: 'The circle of fifths',
  },
  {
    kicker: '1.6', title: 'Simple and compound beat division', sub: 'a beat in two, a beat in three',
    body: `
      <p class="lede">The <b>beat</b> is the pulse you tap your foot to. Faster pulses divide it; slower ones group it. Together they are the <b>meter</b>: three pulse speeds at once, the division, the beat and the measure.</p>
      <ul>
        <li><b>Simple</b> meter: each beat divides into <b>two</b>. In 2/4 the beat is a quarter note, divided into two eighths.</li>
        <li><b>Compound</b> meter: each beat divides into <b>three</b>. In 6/8 the beat is a dotted quarter, divided into three eighths.</li>
      </ul>
      <p>Both rows of the figure have the same beat (red); only the divisions differ (blue). Count them aloud: "one-and, two-and" against "one-and-a, two-and-a".</p>
      ${score({ clef: 'treble', time: '2/4', notes: 'C5e C5e G4e G4e | C5q G4q', play: true, bpm: 72, label: 'Simple duple: beats divided in two' })}
      ${score({ clef: 'treble', time: '6/8', notes: 'C5e C5e C5e G4e G4e G4e | C5q. G4q.', play: true, bpm: 72, label: 'Compound duple: beats divided in three' })}
      <p>On the exam you hear an excerpt and say whether its beat divides in two or three. Listen past the melody's rhythm for the steady division underneath.</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: 'Two to a beat, three to a beat',
  },
  {
    kicker: '1.7', title: 'Meter and time signatures', sub: 'duple, triple, quadruple; what the two numbers mean',
    body: `
      <p class="lede">Beats group into measures, and the first beat of each, the <b>downbeat</b>, is the strongest. Two beats to a measure is <b>duple</b>, three is <b>triple</b>, four is <b>quadruple</b>.</p>
      <p>A meter has two names: simple or compound (how the beat divides) and duple, triple or quadruple (how beats group). 3/4 is simple triple; 6/8 is compound duple.</p>
      <p>The <b>time signature</b> encodes both:</p>
      <ul>
        <li>Upper number <b>2, 3 or 4</b>: simple meter, and it counts the beats. The lower number is the note that gets the beat (4 a quarter, 8 an eighth, 2 a half).</li>
        <li>Upper number <b>6, 9 or 12</b>: compound meter. Divide by three for the beats (2, 3, 4). The lower number is the <i>division</i>; the beat is three of them, a dotted note.</li>
      </ul>
      ${tbl(['time signature', 'meter', 'beats per measure', 'the beat'], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? 'dotted quarter' : m.d === 4 ? 'dotted half' : 'dotted eighth') : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b> (common time) means 4/4; <b>cut time</b>, a C with a line through it, means 2/2.</p>
      <p>In the figure, block height is how strong each beat is: the downbeat strongest, and in 4/4 beat 3 a little stronger than 2 and 4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: 'C5q> G4q G4q | C5q> G4q G4q', play: true, bpm: 100, label: 'Three-four: strong, weak, weak' })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: 'Strong and weak beats',
  },
  {
    kicker: '1.8', title: 'Rhythmic patterns', sub: 'filling a beat; beaming that shows the beat; swing',
    body: `
      <p class="lede">A beat can be filled only a few ways. Learn them by sight and sound, and reading and writing rhythm becomes recognizing patterns.</p>
      <p>In simple meter, with a quarter-note beat: one quarter; two eighths; four sixteenths; an eighth and two sixteenths (or two sixteenths and an eighth); and the <b>dotted rhythm</b>, a dotted eighth and a sixteenth (long, short).</p>
      ${score({ clef: 'treble', time: '4/4', notes: 'C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q', play: true, bpm: 72, label: 'Simple-meter beat patterns' })}
      <p>In compound meter, with a dotted-quarter beat: a dotted quarter; quarter and eighth; eighth and quarter; three eighths; and a dotted eighth, sixteenth and eighth.</p>
      ${score({ clef: 'treble', time: '6/8', notes: 'C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.', play: true, bpm: 66, label: 'Compound-meter beat patterns' })}
      <p>When you write rhythm, beam and group so every beat can be seen: beam within a beat, not across it, and never across the middle of a 4/4 measure (beats 2 and 3).</p>
      <p><b>Swing</b> is a performance style that departs from the notation: two eighths written even are played long-short, the second one late. In the figure's lower rows, the written pair is even and the swung pair is closer to two-thirds and one-third of the beat.</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: 'Even eighths' })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: 'Swung eighths' })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: 'Ways to fill a beat',
  },
  {
    kicker: '1.9', title: 'Tempo', sub: 'Italian terms, metronome markings, changing speed',
    body: `
      <p class="lede">Tempo is the speed of the beat. It is marked with a word, a metronome number, or both, usually at the start of a piece or section.</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p>A <b>metronome marking</b> names the beat note and how many beats per minute: “quarter note = 88” is 88 beats a minute. The figure ticks three markings over the same ${M.RUN.tempo} seconds: ${M.TEMPO_SHOW.map(t => `${M.tempoBeats(t.bpm)} beats at ${t.bpm}`).join(', ')}.</p>
      <p>Changes in tempo:</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: 'C5q D5q E5q F5q | G5h G5h', play: true, bpm: 52, label: 'A melody at a slow tempo' })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: 'The same at allegro' })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: 'Three tempos, twelve seconds',
  },
  {
    kicker: '1.10', title: 'Dynamics and articulation', sub: 'how loud; how each note starts and ends',
    body: `
      <p class="lede"><b>Dynamics</b> say how loud or soft, always relative to the music around them.</p>
      ${tbl(['mark', 'Italian', 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>Gradual change: <i>crescendo</i> (louder) and <i>decrescendo</i> or <i>diminuendo</i> (softer), written as words, abbreviations (<i>cresc.</i>, <i>dim.</i>) or hairpins (&lt; &gt;).</li>
        <li>Sudden change: <i>subito</i> ("suddenly"), as in <i>subito p</i>. <b>Terraced dynamics</b> jump between loud and soft passages without a gradual change, as in much Baroque music.</li>
        <li>A <b>dynamic accent</b> on one note: <i>sf</i> or <i>sfz</i> (<i>sforzando</i>).</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: '{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w', play: true, bpm: 96, label: 'A phrase marked pianissimo, then forte, then piano' })}
      <p><b>Articulation</b> is how a note starts (its attack) and ends, and how connected neighboring notes are: a <b>slur</b> or <b>legato</b> joins them smoothly; a <b>staccato</b> dot makes them short and detached; a <b>tenuto</b> line holds each its full value; an <b>accent</b> (&gt;) and the stronger <b>marcato</b> (^) start them harder. A <b>tremolo</b> is a rapid repetition of one pitch.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: 'Staccato, accented and tenuto quarter notes' })}
      <p>In the figure, each block's width is how long the note sounds and its height how hard it starts.</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: 'Loud, soft, and how notes start',
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: 'Every key is a pitch. White keys are the seven letter names; each black key sits between two whites a whole step apart and is named for both (C♯ or D♭). The pattern of two black keys and three repeats every octave.', facts: () => [['keys per octave', '12 (7 white, 5 black)'], ['shown', 'C3 to C6']] },
  staff: { text: 'Five lines and four spaces. Each line and space is a step of the scale; the clef fixes which letter is where.', facts: () => [['lines', '5'], ['spaces', '4'], ['clef', 'treble (G clef)']] },
  cscale: { text: 'C major uses only the white keys. Its half steps fall where the white keys have no black key between them: E–F and B–C.', facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: 'The treble or G clef is a stylized G whose curl circles the line it names: G4, the G above middle C. Used for higher voices and instruments (soprano, violin, flute, the piano’s right hand).', facts: () => [['names', 'G4 (second line)'], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: 'The bass or F clef is a stylized F whose two dots straddle F3, the F below middle C. Used for lower voices and instruments (bass, cello, tuba, the piano’s left hand).', facts: () => [['names', 'F3 (fourth line)'], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: 'A C clef marks middle C where its two curves meet. As the alto clef it sits on the middle line, the viola’s clef; moved to the fourth line it is the tenor clef.', facts: () => [['alto: middle line', 'C4'], ['tenor: fourth line', 'C4'], ['alto lines', M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: 'A pitch, read three ways: its place on the staff, its name in scientific pitch notation (letter, accidental, octave), and its frequency. The octave number goes up at each C.', facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: 'The same pitch as a key. Middle C sits near the middle of a piano keyboard; it is C4.', facts: () => [['middle C', `C4, ${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `A ${v.name} lasts ${v.n === 1 ? 'four quarter-note beats' : `1/${v.n} of a whole note`}. Its rest is a silence of the same length.`, facts: () => [['in a whole note', `${v.n}`], ['beats (quarter-note beat)', `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: 'Twelve half steps make an octave. Between E and F, and between B and C, there is no black key: those white keys are a half step apart.', facts: () => [['half steps per octave', '12'], ['white-key half steps', 'E–F, B–C']] },
  step: { text: 'A half step: one key to the very next. A whole step: two half steps, skipping one key.', facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ['half steps', `${M.semis(p.a, p.b)}`], ['so', `a ${p.kind} step`]]; } },
  kb14: { text: 'D major needs two black keys, F♯ and C♯, to keep its half steps between degrees 3–4 and 7–8.', facts: () => [['sharps', 'F♯, C♯']] },
  dscale: { text: 'D major: each letter once, from D to D, with the major pattern of steps. Its two sharps are its key signature.', facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: 'The major scale’s steps: W W H W W W H. Half steps between 3 and 4, and between 7 and 8.', facts: () => [['pattern', M.PATTERN.join(' ')], ['half steps', `${M.PATTERN.filter(x => x === 'H').length}`], ['whole steps', `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: 'Clockwise, each key is a perfect fifth above the last and gains a sharp; anticlockwise, a fifth below, gaining a flat. Neighbors differ by one accidental.', facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ['a fifth up', T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: 'A key signature lists its sharps in the order F C G D A E B, or its flats in the order B E A D G C F, on the lines and spaces where they fall in the clef.', facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: 'Simple meter: the beat divides into two equal parts. 2/4, 3/4, 4/4.', facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', 'two eighths']] },
  compound: { text: 'Compound meter: the beat divides into three. The beat is a dotted note. 6/8, 9/8, 12/8.', facts: () => [['example', '6/8'], ['beat', 'dotted quarter'], ['division', 'three eighths']] },
  meter: { text: 'Meter: division, beat and measure pulsing together. The downbeat is strongest.', facts: s => { const m = M.meterAt(s).m; return [['time signature', m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: 'Four common fillings of a quarter-note beat. Each adds up to one beat.', facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: 'Swing: eighths written even, played long-short. The exact ratio depends on the style and tempo.', facts: () => [['written', '½ + ½ of the beat'], ['swung (about)', '⅔ + ⅓ of the beat']] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)} at quarter note = ${t.bpm}: ${t.bpm} beats a minute, one every ${(60 / t.bpm).toFixed(2)} seconds.`, facts: () => [['beats per minute', `${t.bpm}`], [`beats in ${M.RUN.tempo} s`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: 'Loudness over time: pianissimo, a crescendo to fortissimo, a sudden (subito) piano, and a diminuendo back to pianissimo. Heights are relative, not decibels.', facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: 'Articulation shapes each note: legato connects, tenuto holds full length, staccato shortens, accent and marcato strike harder.', facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? 'full length' : a.len < 0.5 ? 'short' : 'slightly separated']) },
};

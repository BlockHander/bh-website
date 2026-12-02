// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Scales, steps, altered degrees, cadences and letters come from model.js (and ../theory.js); every score is
// drawn by ../score.js and plays. The examples are written for this book.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen, parseVoice } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const N = M.NAME;
// a scale with its altered degrees marked red (the ! mark)
const marked = (tonic, m) => { const alt = new Set(M.altered(m).map(a => a.deg)); return T.scale(tonic, m).map((n, i) => `${n}w${alt.has(i % 7 + 1) ? '!' : ''}`).join(' '); };
const altWords = m => M.altered(m).map(a => `${a.dir > 0 ? 'raised' : 'lowered'} ${deg(a.deg)}`).join(' and ');
// phrases on a grand staff: melody over bass, the chords under each half-note onset, letters and cadences over the phrase
function phrases(ks, label, { bpm = 100 } = {}) {
  const mel = ks.map(k => M.PHRASES[k].mel).join(' | '), bass = ks.map(k => M.PHRASES[k].bass).join(' | '), ls = M.letters(ks);
  const on = src => { let t = 0; return parseVoice(src).filter(e => !e.bar).map(e => { const o = t; t += e.dur; return o; }); };
  const cols = [...new Set([...on(mel), ...on(bass)])].sort((a, b) => a - b), P = M.PHRASE_LEN;
  const chords = ks.flatMap(k => M.PHRASES[k].chords);
  const under = cols.map(t => t % 2 === 0 ? chords[t / 2] : '');
  const over = cols.map((t, i) => t % P === 0 ? ls[t / P] : (cols[i + 1] ?? Infinity) % P === 0 || i === cols.length - 1 ? M.cadence(ks[Math.floor(t / P)]) : '');
  return score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: mel }] }, { clef: 'bass', voices: [{ notes: bass }] }], under, over, play: true, bpm, label });
}

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Modes and form', sub: 'the seven modes; phrases, periods and the sections of a piece',
    body: `
      <p class="lede">Play the white keys from C to C and you hear a major scale. Play the same keys from D to D and you hear something else: the half steps have moved, so the scale has a different shape and a different sound.</p>
      <p>Those seven scales, one from each white key, are the <b>modes</b>. The figure walks the tonic up the white keys: the half steps (blue) stay between E–F and B–C, but they fall between different degrees of each mode.</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: 'C to C on the white keys: C Ionian, the major scale' })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: 'D to D on the white keys: D Dorian' })}
      <p>The second half of the chapter is about <b>form</b>: how phrases relate to each other (the letters a, a′, b), how two phrases make a <b>period</b>, and the names of the sections of a whole piece, from introduction to coda.</p>
      <p>The exam asks about both in heard and in written music. Press <b>Play</b> on every example, and open a breakdown in the figure to hear it.</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: 'Seven tonics, one set of keys',
  },
  {
    kicker: '8.1', title: 'The seven modes', sub: 'Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian',
    body: `
      <p class="lede">A <b>mode</b> is a seven-note scale with its own pattern of whole and half steps. The seven modes are the seven ways to start the white-key scale.</p>
      ${tbl(['mode', 'white keys', 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>Two are familiar: <b>Ionian</b> is the major scale and <b>Aeolian</b> the natural minor. Every mode has exactly two half steps; what changes is which degrees they fall between.</p>
      <p>Hear the white-key modes one after another:</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>Any mode can start on any pitch. A mode on another tonic uses the notes of the major scale on which it is the same degree: Dorian is the scale from ${deg(2)} of a major key, so G Dorian has the notes of ${sh(M.parentMajor('G4', 'dorian') + '4')} major (one flat), and E Mixolydian, the scale from ${deg(5)}, the notes of ${sh(M.parentMajor('E4', 'mixolydian') + '4')} major.</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: 'G Dorian: G A B flat C D E F G' })}
      <p>So a key signature alone does not name a mode: one flat can be F major, D minor, G Dorian or any of the others. The tonic decides.</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: 'The tonic climbs; the half steps stay',
  },
  {
    kicker: '8.1', title: 'Modes with a major third', sub: 'Ionian, Lydian, Mixolydian, against the major scale',
    body: `
      <p class="lede">Three modes have a major third above the tonic, so they sound major. Each is easiest to learn as the major scale with at most one degree changed.</p>
      ${tbl(['mode', 'compared with major', `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : 'the same', T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>Lydian</b> raises ${deg(4)}: from the tonic up to ${deg(4)} is an augmented fourth, a bright, floating sound.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: 'C Lydian with its raised fourth degree, F sharp, in red' })}
      <p><b>Mixolydian</b> lowers ${deg(7)}: there is no leading tone, and the chord on the lowered seventh (♭VII) often moves straight to I, a common sound in folk and rock.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: 'C Mixolydian with its lowered seventh degree, B flat, in red' })}
      <p>A melody in G Mixolydian: listen for F♮ where G major would have F♯.</p>
      ${score({ clef: 'treble', time: '4/4', notes: 'G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h', play: true, bpm: 104, label: 'A melody in G Mixolydian; its F naturals in red' })}
      <p>In the figure, the top staff is C major and the lower one the mode; the degree that differs is red, and the note it replaces blue.</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: 'Lydian and Mixolydian against major',
  },
  {
    kicker: '8.1', title: 'Modes with a minor third', sub: 'Aeolian, Dorian, Phrygian, Locrian, against natural minor',
    body: `
      <p class="lede">Four modes have a minor third above the tonic and sound minor. Compare each with the natural minor scale (Aeolian) on the same tonic.</p>
      ${tbl(['mode', 'compared with natural minor', `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : 'the same', T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>Dorian</b> raises ${deg(6)}: a minor scale with a major sixth, brighter than natural minor.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: 'A Dorian with its raised sixth degree, F sharp, in red' })}
      <p><b>Phrygian</b> lowers ${deg(2)}: a half step just above the tonic, a dark sound heard in much Spanish and flamenco music.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: 'A Phrygian with its lowered second degree, B flat, in red' })}
      <p><b>Locrian</b> lowers both ${deg(2)} and ${deg(5)}. Its tonic triad is diminished, so it is the least stable mode and the rarest in real music.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: 'A Locrian with its lowered second and fifth degrees, B flat and E flat, in red' })}
      <p>Ordered from brightest to darkest, each mode lowers one more degree: ${M.BY_BRIGHT.map(N).join(', ')}.</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: 'Dorian, Phrygian, Locrian against minor',
  },
  {
    kicker: '8.1', title: 'Naming the mode of a melody', sub: 'the tonic, the third, the telling degree',
    body: `
      <p class="lede">To name the mode of a passage, heard or written, find three things in order.</p>
      <ol>
        <li><b>The tonic.</b> The pitch the melody settles on: usually its last note, often its first, and the one it keeps returning to.</li>
        <li><b>The third.</b> A major third above the tonic means Ionian, Lydian or Mixolydian; a minor third, Aeolian, Dorian, Phrygian or Locrian.</li>
        <li><b>The telling degree.</b> Compare with the parallel major or natural minor: a raised ${deg(4)} is Lydian, a lowered ${deg(7)} Mixolydian, a raised ${deg(6)} Dorian, a lowered ${deg(2)} Phrygian.</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: 'A melody on D with B naturals in red' })}
      <p>This melody begins and ends on D, and D–F is a minor third: a minor mode. D natural minor would have B♭; here every B is natural (red), a raised ${deg(6)}. The mode is D ${N(M.FIND_MODE[0])}.</p>
      <p>Watch the key signature: modal music is often written with the signature of the major scale whose notes it uses, or with the tonic's usual major or minor signature and accidentals. Either way, the tonic and the degrees decide, not the signature.</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: 'G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.', play: true, bpm: 96, label: 'A melody with one flat that centers on G: G Dorian' })}
      <p>One flat, but the melody centers on G and ends there, with B♭ (a minor third) and E♮ (a raised ${deg(6)} against G minor): G Dorian.</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: 'Find the final, then the telling note',
  },
  {
    kicker: '8.2', title: 'Phrases and their letters', sub: 'a a, a a′, a b',
    body: `
      <p class="lede">A <b>phrase</b> is a musical thought that ends with a cadence. Phrases that sound alike make music unified and easy to remember; phrases that differ give it variety and contrast.</p>
      <p>Phrases are compared by their melodies and labeled with lowercase letters:</p>
      <ul>
        <li><b>a a</b>: a phrase and its literal repetition.</li>
        <li><b>a a′</b> (“a prime”): a phrase and a varied repetition, usually the same beginning with a changed ending.</li>
        <li><b>a b</b>: two melodically contrasting phrases.</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), 'Phrase a, then a prime: the same first measure, a new ending')}
      ${phrases(M.ROW.slice(2), 'Phrase b, then a again')}
      <p>The four phrases in the figure are lettered ${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}. Phrase 2 begins like phrase 1 but ends differently, so it is <i>a′</i>; phrase 3 has a new melody, <i>b</i>; phrase 4 repeats phrase 1 exactly, so it is <i>a</i> again.</p>
      <p>Letters describe the melody. Two phrases can share a melody but end with different cadences (a a′), or share a cadence and still be a b.</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: 'a, a′, b, a',
  },
  {
    kicker: '8.2', title: 'The period', sub: 'antecedent and consequent',
    body: `
      <p class="lede">Two phrases can combine into a <b>period</b>: the first, the <b>antecedent</b>, ends with an inconclusive cadence; the second, the <b>consequent</b>, answers it with a conclusive one.</p>
      <p>Like a question and its answer, the antecedent stops on an unfinished sound, most often a <b>half cadence</b> on V, and the consequent comes to rest with an authentic cadence, most often a <b>perfect authentic cadence</b>.</p>
      ${phrases(M.PARALLEL, 'A period in C major: the antecedent ends on V, a half cadence; the consequent ends V7 to I, a perfect authentic cadence')}
      <p>Here the antecedent ends on V (${M.PHRASES.a.chords.slice(-2).join('–')}): an ${M.CAD_NAME[M.cadence('a')]}. The consequent ends ${M.PHRASES.a2.chords.slice(-2).join('–')} with ${deg(1)} in the melody: a ${M.CAD_NAME[M.cadence('a2')]}. The second cadence is stronger than the first, so the two phrases form one period.</p>
      <p>The test is the cadences. If both phrases end conclusively, or the second ends more weakly than the first, the two phrases are not a period.</p>
      <p>In the figure each phrase carries its cadence: blue for inconclusive, red for conclusive.</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: 'Question, then answer',
  },
  {
    kicker: '8.2', title: 'Parallel and contrasting periods', sub: 'compare the beginnings',
    body: `
      <p class="lede">A period is <b>parallel</b> when its two phrases are melodically similar, and <b>contrasting</b> when they are melodically different.</p>
      <ul>
        <li>In a <b>parallel period</b> the consequent begins like the antecedent, then changes to reach its stronger cadence: <i>a a′</i>.</li>
        <li>In a <b>contrasting period</b> the consequent has a different melody: <i>a b</i>.</li>
      </ul>
      ${phrases(M.CONTRAST, 'A contrasting period: the consequent begins with a new melody and ends with a perfect authentic cadence')}
      <p>This consequent begins on A and falls, where the antecedent rose from E to C: a new melody, so the period is ${M.periodKind(M.CONTRAST)}. Its cadences are the same as the parallel period's: ${M.cadence('a')}, then ${M.cadence('b')}.</p>
      <p>Listen to the first measure or two of each phrase: if the consequent starts with the antecedent's tune, the period is parallel. The endings will differ either way, because the cadences must.</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: 'Parallel above, contrasting below',
  },
  {
    kicker: '8.2', title: 'Phrase groups and double periods', sub: 'when phrases belong together but are not one period',
    body: `
      <p class="lede">Not every pair or set of phrases is a period. Larger groupings are named by the same test, the strength of the cadences.</p>
      <ul>
        <li>A <b>phrase group</b> is three or more phrases that belong together but do not pair off as antecedent and consequent: often several inconclusive cadences before one conclusive cadence at the end.</li>
        <li>A <b>double period</b> is four phrases in two pairs, where the cadence ending the second phrase is weaker than the one ending the fourth: the whole is a period made of two-phrase halves.</li>
        <li>Two phrases that both end conclusively are a <b>phrase pair</b>, not a period: the first does not ask a question.</li>
      </ul>
      ${phrases(M.GROUP, 'Three phrases: half cadence, half cadence, perfect authentic cadence')}
      <p>These three phrases end with ${M.GROUP.map(k => M.cadence(k)).join(', ')}: two inconclusive endings, then the one conclusive cadence. They are lettered ${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')}, and together they make a phrase group.</p>
      <p>Textbooks differ on some of these names; the exam asks you to recognize periods (parallel and contrasting) and the letters a, a′, b.</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: 'Three phrases, one conclusion',
  },
  {
    kicker: '8.3', title: 'Sections of a song', sub: 'introduction, verse, chorus, refrain, interlude, bridge',
    body: `
      <p class="lede">Longer pieces are built from sections, and the common ones have names. On the exam these names point you to a place in an excerpt (“in the bridge…”); you will not be asked to label sections yourself.</p>
      <ul>
        <li><b>Introduction</b>: the opening passage before the main material, setting the key, tempo and mood.</li>
        <li><b>Verse</b>: a section whose music returns with new words each time.</li>
        <li><b>Chorus</b>: a section that returns with the same music and the same words, usually the song's main idea.</li>
        <li><b>Refrain</b>: a line or two of text and music that comes back at the end of each verse; the word is also used for a whole chorus.</li>
        <li><b>Interlude</b>: a passage between main sections, often instrumental.</li>
        <li><b>Bridge</b>: a contrasting section, usually heard once, that leads back to familiar material.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: 'D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w', over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: 'A verse ending with a two-measure refrain' })}
      <p>The figure's song has ${M.count(M.SONG, 'verse')} verses, ${M.count(M.SONG, 'chorus')} choruses (blue: the section that comes back), an interlude, a bridge and a coda, ${M.bars(M.SONG)} measures in all; the red block is the section playing.</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: 'A song, section by section',
  },
  {
    kicker: '8.3', title: 'Coda and codetta', sub: 'endings of a section and of a piece',
    body: `
      <p class="lede">Two sections close things off. A <b>coda</b> (Italian, “tail”) ends a whole piece or movement; a <b>codetta</b> (“little tail”) ends one section within it.</p>
      <ul>
        <li>A <b>codetta</b> comes after a section's final cadence and confirms it, often by repeating the cadence or holding the tonic, before the next section or a repeat.</li>
        <li>A <b>coda</b> comes after the last main section and the piece's final structural cadence. It can be a few chords or a long passage, but it adds no new main section.</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: 'A phrase ending with a perfect authentic cadence, then a codetta that repeats V to I' })}
      <p>The phrase closes with a perfect authentic cadence; the three measures after it add nothing new, they only repeat V–I and settle on the tonic: a codetta.</p>
      <p>The lower timeline in the figure is a piece in two sections, ${M.PIECE.map(([n]) => n).join(', ')}: its first A section ends with a codetta, and the return of A is followed by a coda, ${M.bars(M.PIECE)} measures in all.</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: 'A codetta ends a section; a coda, the piece',
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ['compared with', M.refName(a.m)], ['differs at', M.altText(a.m) || 'no degree'], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`phrase ${i + 1} (${ls[i]})`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: 'The white keys have their two half steps at fixed places, E–F and B–C. Whichever key you call the tonic, those half steps stay put, so each starting key gives a different pattern of steps: a different mode.', facts: () => [['half steps', 'E–F, B–C'], ['white keys per octave', '7']] },
  ladder: { text: 'Eight white keys from each tonic: C Ionian, D Dorian, E Phrygian, F Lydian, G Mixolydian, A Aeolian, B Locrian. The steps change because the half steps fall at different degrees.', facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: 'C major, the reference for the modes with a major third: Ionian is identical, Lydian raises 4̂, Mixolydian lowers 7̂.', facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: 'A major-third mode on C, with the degree that differs from C major in red.', facts: cmp('bright') },
  darkRef: { text: 'A natural minor (Aeolian), the reference for the modes with a minor third: Dorian raises 6̂, Phrygian lowers 2̂, Locrian lowers 2̂ and 5̂.', facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: 'A minor-third mode on A, with the degrees that differ from A natural minor in red.', facts: cmp('dark') },
  melody: { text: 'The melody starts and ends on D (blue), its third is F (minor), and its B is natural (red), a raised 6̂ against D minor: D Dorian.', facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ['telling degree', 'B♮, raised 6̂'], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: 'A phrase, its melody drawn as a line (higher is higher in pitch) and its cadence as the tag at the end. Its letter compares its melody with the others.', facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: 'A parallel period: the antecedent ends with a half cadence, the consequent begins the same way and ends with a perfect authentic cadence.', facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: 'A contrasting period: the same cadences, but the consequent has a new melody.', facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: 'Three phrases that belong together, with only the last cadence conclusive: a phrase group, not a period.', facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: 'A song form: introduction, verse and chorus twice (an interlude between), a bridge, a last chorus and a coda. The choruses (blue) return with the same words and music.', facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: 'A piece in two sections: A, closed by a codetta; a contrasting B; A again, closed by a coda that ends the piece.', facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};

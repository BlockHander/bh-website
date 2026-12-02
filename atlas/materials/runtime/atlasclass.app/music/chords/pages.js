// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords, numerals and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, sh } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ch = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const names = ns => ns.map(n => sh(n)).join(' ');
// a Roman numeral for reading: 'V65' → V⁶₅, 'viio7' → vii°⁷
export const rn = num => { const m = /^(.*?)(7|65|43|42|64|6)?$/.exec(num), base = m[1].replace(/o/g, '°'), f = T.figParts(m[2] ?? '');
  return base + (f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''); };
const QN = T.QUALITY_NAMES;
const fig = f => f.join('/');

// the examples the pages play
const G7 = M.STACK, CTRI = T.chord('C4', 'M');
const INV = M.positions(M.INV_TRIAD), INV_NUM = ['i', 'i6', 'i64'];             // E minor as i in E minor
const SEVPOS = M.sevPos;
const DIM43 = { bass: 'F3', q: 'ø7', inv: 2 };                                // spell: a half-diminished 4/3 chord over F
const DIM43_ROOT = T.transpose(DIM43.bass, '-d5'), DIM43_NOTES = T.chord(DIM43_ROOT, DIM43.q);   // F is the fifth: root a d5 below
const DIM43_NUM = T.analyze('C', [DIM43.bass, ...DIM43_NOTES.filter(n => T.name(n) !== T.name(DIM43.bass)).map(n => T.transpose(n, 'P8'))]);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Triads and seventh chords', sub: 'chord qualities, Roman numerals, inversions and figured bass',
    body: `
      <p class="lede">A chord is three or more pitches heard together. In the music this course studies, chords are built by stacking thirds, and four symbols name any of them: its root, its quality, its scale degree in the key, and which note is in the bass.</p>
      <p>The figure plays four chords in C major. Each is a stack on the staff (every note a line or space above the last) and a set of keys on the keyboard, with the root red.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: 'I, vi, IV, V7 and I in C major, as stacked whole and half notes with Roman numerals' })}
      <p>This chapter names chords three ways. A <b>quality</b> (major, minor, diminished, augmented; five kinds of seventh chord) describes the intervals in the stack. A <b>Roman numeral</b> gives the scale degree of the root and, by its case and symbols, the quality. <b>Arabic figures</b>, from the Baroque shorthand called figured bass, show which chord member is in the bass.</p>
      <p>The exam asks for all three, in notation and by ear: about half its multiple-choice questions are heard, and the harmonic dictation and figured-bass questions are answered in Roman numerals and figures.</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: 'Four chords, stacked in thirds',
  },
  {
    kicker: '3.1', title: 'What a chord is', sub: 'stacked thirds; root, third, fifth and seventh',
    body: `
      <p class="lede">A <b>chord</b> is three or more pitches sounding together. The term also covers pitches heard one after another that the ear groups as one, most often an <b>arpeggio</b> (a chord played a note at a time).</p>
      <p>Western music uses two basic kinds, both built from <b>stacked thirds</b>: notes on adjacent lines, or adjacent spaces, of the staff.</p>
      <ul>
        <li>A <b>triad</b> has three distinct pitches: a third and a third.</li>
        <li>A <b>seventh chord</b> has four: one more third on top.</li>
      </ul>
      <p>Stacked this way, each <b>chord member</b> has a name. The bottom note, on which the chord is built, is the <b>root</b>; above it come the <b>third</b>, the <b>fifth</b> and, in a seventh chord, the <b>seventh</b>, named for their intervals above the root. In the figure, ${names(G7)} build up from ${sh(G7[0])}: ${M.STACK_IVL.slice(1).map((iv, i) => `the ${M.ROLES[i + 1]} ${sh(G7[i + 1])} is a ${iv.long} above it`).join(', ')}.</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', 'seventh chord'], play: true, bpm: 88, label: 'A C major triad and a G seventh chord, each arpeggiated and then sounded together' })}
      <p>The member names stay with the notes however the chord is spread out or rearranged: ${sh(G7[0])} is the root of this chord in any octave and any voice. A doubled note (the same letter twice) does not add a member.</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: 'Root, third, fifth, seventh',
  },
  {
    kicker: '3.1', title: 'Triad qualities', sub: 'major, minor, diminished, augmented',
    body: `
      <p class="lede">A triad's two thirds can each be major (four half steps) or minor (three). The four combinations are the four <b>qualities</b> of triad, and each has its own sound.</p>
      ${tbl(['quality', 'symbol', 'lower third', 'upper third', 'fifth', 'on C'], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: 'd or °', A: 'A or +' }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>Major and minor triads share a perfect fifth and differ in the third: major has the major third below, minor the minor third. The diminished triad stacks two minor thirds, so its fifth is diminished; the augmented triad stacks two major thirds, so its fifth is augmented. The figure keeps the root on C and changes only the thirds, which grow and shrink as blocks beside the staff.</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: 'Major, minor, diminished and augmented triads on C' })}
      <p>By ear: major sounds bright and stable; minor darker but still stable; diminished tense, from its dissonant fifth; augmented unsettled, as if it could go in several directions.</p>
      <p>Lead sheets name a triad by its root's letter and an abbreviation for its quality: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b> (C ${t.name})`).join(', ')}. A diminished triad is also written C°, an augmented one Caug.</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: 'The same four, in reverse order' })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: 'Two thirds, four qualities',
  },
  {
    kicker: '3.2', title: 'Diatonic triads in major', sub: 'a triad on every scale degree; Roman numerals',
    body: `
      <p class="lede">A triad built on each degree of a key's scale, using only the key's notes, is a <b>diatonic</b> triad. A key has seven of them, and a <b>Roman numeral</b> names each by the degree of its root.</p>
      <p>The case shows the quality: <b>uppercase</b> for a major triad, <b>lowercase</b> for minor; a lowercase numeral with ° is diminished, an uppercase one with + augmented. In every major key the pattern is the same:</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ['in D major', ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: 'The seven diatonic triads of D major with their Roman numerals' })}
      <p>Three major (I, IV, V), three minor (ii, iii, vi), one diminished (vii°). The qualities come from where the scale's half steps fall, not from the key: C major gets the same pattern on white keys alone.</p>
      <p>Chords are also named for the scale degree of their root: the <b>tonic</b> triad (I), <b>supertonic</b> (ii), <b>mediant</b> (iii), <b>subdominant</b> (IV), <b>dominant</b> (V), <b>submediant</b> (vi) and <b>leading-tone</b> triad (vii°).</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: 'The triads of D major',
  },
  {
    kicker: '3.2', title: 'Diatonic triads in minor', sub: 'the raised leading tone makes V major and vii° diminished',
    body: `
      <p class="lede">Minor keys use more than one form of the scale. The chords on ${deg(5)} and ${deg(7)} normally take the <b>raised leading tone</b> of harmonic minor; the rest come from natural minor.</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ['in D minor', ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: 'The seven diatonic triads of D minor, with C sharp in V and vii diminished' })}
      <p>In D minor the leading tone is ${sh(M.LT_MINOR)}, written as an accidental since it is not in the key signature. It makes the dominant <b>major</b> (${names(T.roman(M.MIN_KEY, 'V').notes)}), so it pulls to the tonic as V does in major, and the triad on ${deg(7)} <b>diminished</b> (${names(T.roman(M.MIN_KEY, 'viio').notes)}), the leading-tone triad.</p>
      <p>Without the raised note, natural minor gives a minor <b>v</b> (${names(M.NATURAL_V.notes)}) and a major <b>VII</b> on the subtonic ${sh(M.SUBTONIC)} (${names(M.NATURAL_VII.notes)}). Both occur, but less often: a minor v has no leading tone, and VII usually leads to III.</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: 'v–i, then V–i' })}
      <p>The mediant stays major (III) because it normally uses the natural ${deg(7)}; with the raised one it would be augmented (${names(M.III_AUG)}), which is rare. So in minor: i, ii°, III, iv, V, VI, vii°.</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: 'The triads of D minor',
  },
  {
    kicker: '3.3', title: 'Inversions', sub: 'root position, first inversion, second inversion',
    body: `
      <p class="lede">A chord's notes can be arranged in any order and spacing. What matters is the <b>bass</b>, the lowest note: it decides the chord's <b>position</b>.</p>
      <ul>
        <li><b>Root position</b>: the root is in the bass.</li>
        <li><b>First inversion</b>: the third is in the bass.</li>
        <li><b>Second inversion</b>: the fifth is in the bass.</li>
      </ul>
      <p>The figure inverts an E minor triad by moving its lowest note up an octave: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}. The chord is the same, E minor, every time; only the bass changes.</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: 'An E minor triad in root position, first inversion and second inversion' })}
      <p>Only the bass counts. The upper notes can be in any order or octave, and the chord keeps its position:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: 'G2h G3h' }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: 'E minor with G in the bass, voiced two ways: both first inversion' })}
      <p>Inversions sound lighter than root position, and the second inversion the least stable of all. To find the position, spell the chord in thirds to find its root, then ask which member is lowest.</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: 'One triad, three basses',
  },
  {
    kicker: '3.3', title: 'Figured bass', sub: 'Arabic numerals: intervals above the bass',
    body: `
      <p class="lede">Baroque composers wrote just a bass line with numbers under it, and the keyboard player filled in the chords. Those numbers, the <b>figures</b>, are intervals above the bass, and we still use them to label inversions.</p>
      <p>Each figure counts the interval from the bass up to a chord member, by letter. Octaves don't matter: a tenth counts as a 3, a twelfth as a 5 (any octave equivalent will do). In the figure, three notes, ${names(M.FIG_UP)}, stay put while the bass moves, and their intervals above it become the figures:</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `up to ${sh(n)}`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: 'D, G and B above a bass of G, then B, then D: figures 5/3, 6/3 and 6/4' })}
      <p>The full figures are shortened to their essentials, written after the Roman numeral:</p>
      ${tbl(['position', 'full figure', 'written', 'G major in G'], [['root position', '5/3', 'none', rn('I')], ['first inversion', '6/3', '6', rn('I6')], ['second inversion', '6/4', '6/4', rn('I64')]])}
      <p>So a numeral carries everything: V<sup>6</sup> in C is the G major triad (V) with its third, B, in the bass. The numerals and figures together name the root's scale degree, the quality and the bass note.</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: 'Intervals above the bass',
  },
  {
    kicker: '3.3', title: 'Realizing a figured bass', sub: 'accidentals in the figures; lead-sheet symbols',
    body: `
      <p class="lede">To <b>realize</b> a figured bass is to build each chord it implies: read the figures as intervals above each bass note, spelled in the key, and give the chord a Roman numeral.</p>
      <p>Two signs change a note from the key signature:</p>
      <ul>
        <li>A figure with a <b>slash</b> or a <b>plus</b> (6+) raises that note a half step.</li>
        <li>An <b>accidental alone</b>, with no number, applies to the <b>third</b> above the bass: ♯ under A means C♯.</li>
      </ul>
      <p>The figure realizes this bass line in D minor (one flat), chord by chord:</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: 'A figured bass in D minor: D, E with a raised 6, F with 6, G, A with a sharp, D' })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || 'none (5/3)', c.fig === '6+' ? 'a 3rd and a raised 6th' : c.fig === '♯' ? 'a raised 3rd and a 5th' : c.fig === '6' ? 'a 3rd and a 6th' : 'a 3rd and a 5th', names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: 'The realization in D minor: i, vii diminished 6, i6, iv, V, i, with lead-sheet symbols above' })}
      <p>The raised notes are the leading tone, ${sh(M.LT_MINOR)}: the figures supply what harmonic minor needs and the signature lacks.</p>
      <p><b>Lead-sheet symbols</b>, printed above the melody in popular music and jazz, name a chord by its root's letter and its quality, without reference to the key: Dm is D minor, A is A major. A slash adds the bass when it is not the root: Dm/F is a D minor triad over F, the same chord as i<sup>6</sup> in D minor.</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: 'A figured bass, realized',
  },
  {
    kicker: '3.4', title: 'Seventh chord qualities', sub: 'major, dominant, minor, half-diminished and fully diminished sevenths',
    body: `
      <p class="lede">A seventh chord is a triad with one more third on top, a seventh above the root. Its quality depends on both: the quality of the triad and the size of the seventh.</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', 'on E'], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>The two-letter names read the same way: the first letter is the triad, the second the seventh. <b>Major-major</b> (MM7, or M7): a major triad and a major seventh. <b>Major-minor</b> (Mm7): a major triad and a minor seventh, called the <b>dominant seventh</b> when it is built on ${deg(5)} and acts as a dominant. <b>Minor-minor</b> (mm7, or m7). <b>Half-diminished</b> (ø7, diminished-minor): a diminished triad with a minor seventh. <b>Fully diminished</b> (°7, diminished-diminished): a diminished triad with a diminished seventh, three minor thirds stacked.</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: 'The five seventh-chord qualities on E' })}
      <p>By ear, listen for the seventh first: a major seventh is a sharp, close dissonance a half step below the octave, a minor seventh is softer. Then hear the triad underneath. The fully diminished seventh, built of equal minor thirds, is the most tense and symmetrical of all.</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: 'Three thirds, five qualities',
  },
  {
    kicker: '3.4', title: 'Diatonic seventh chords', sub: 'the dominant seventh; the seventh as a dissonance',
    body: `
      <p class="lede">A seventh chord on every degree of the scale gives the key's diatonic seventh chords. They are named like triads, with a 7 after the numeral.</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: 'The diatonic seventh chords of C major' })}
      <p>In both major and minor (with the raised leading tone), the chord on ${deg(5)} is a major-minor seventh: the <b>dominant seventh</b>, V<sup>7</sup>. The leading-tone seventh is half-diminished in major (vii<sup>ø7</sup>) and fully diminished in minor (vii<sup>°7</sup>). The supertonic seventh is minor in major (ii<sup>7</sup>) and half-diminished in minor (ii<sup>ø7</sup>).</p>
      <p>A seventh above the root is a dissonance, so the chordal seventh is a <b>chordal dissonance</b>: a member with a natural pull to <b>resolve</b>, normally down by step. In V<sup>7</sup>–I in C (the figure), the seventh ${sh(M.RES_SEVENTH)} falls to ${sh(T.transpose(M.RES_SEVENTH, '-m2'))} while the leading tone ${sh(M.RES_LT)} rises to C.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: 'V7 to I in C major: F falls to E, B rises to C' })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: 'The seventh falls',
  },
  {
    kicker: '3.5', title: 'Seventh-chord inversions and figures', sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">With four members, a seventh chord has one more position than a triad: a <b>third inversion</b>, with the seventh in the bass.</p>
      ${tbl(['bass', 'position', 'full figure', 'written', 'G7 in C'], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>The written figures keep the intervals that locate the root and seventh. In first inversion the seventh is a <b>5</b> above the bass and the root a <b>6</b>; in second, the seventh is a <b>3</b> and the root a <b>4</b>; in third, the root is a <b>2</b> above the bass (the seventh itself) and the third a <b>4</b>.</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: 'G7 in root position, first, second and third inversion on the bass staff' })}
      <p>The figure turns G7 through its four positions, the bass in red. Notice the second (F against G) that appears in every inversion: a seventh, turned upside down, is a second.</p>
      <p>Because its seventh must fall, V<sup>4</sup><sub>2</sub> (seventh in the bass) resolves to I<sup>6</sup>, the bass stepping down to the tonic triad's third:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: 'F2h E2h' }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: 'V4/2 resolving to I6 in C: F in the bass falls to E' })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: 'G7, four basses',
  },
  {
    kicker: '3.5', title: 'Naming any chord', sub: 'root, quality, scale degree and bass, on paper and by ear',
    body: `
      <p class="lede">Every label in this chapter answers the same questions: what is the root, what is the quality, which degree of the key is the root on, and which member is in the bass?</p>
      <p>From notes to a label:</p>
      <ol>
        <li>Rearrange the notes into stacked thirds (letters a line or space apart). The bottom of the stack is the <b>root</b>.</li>
        <li>Measure the thirds (and the seventh) for the <b>quality</b>.</li>
        <li>Find the root's degree in the key for the <b>Roman numeral</b>, cased for the quality.</li>
        <li>See which member is lowest for the <b>figure</b>.</li>
      </ol>
      <p>From a label to notes, work backward. A half-diminished seventh in 4/3 position over ${sh(DIM43.bass)}: in 4/3 the bass is the fifth, so the root is a diminished fifth below, ${sh(DIM43_ROOT)}. Stack ${names(DIM43_NOTES)} and put ${sh(DIM43.bass)} at the bottom: in C major this is ${rn(DIM43_NUM)}.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: 'F3h E3h' }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: 'vii half-diminished 4/3 in C, over F, moving to I6' })}
      <p>By ear, the bass is the line to follow: sing the lowest note of each chord, and decide whether it is the root. Then the quality: major or minor, with or without a seventh. In a progression, the context narrows the choices: in a major key, a major triad is I, IV or V.</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: 'Play: I, ii⁶₅, V⁷, I in C' })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: 'Root, quality, bass',
  },
];

export const PLATES = {
  progression: { text: 'Four chords of C major, each written as a stack of thirds. Root position: the root is the lowest note, so each chord’s name is at the bottom of its stack.', facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: 'The chord sounding, pressed: its root red. Stacked thirds skip a key letter each time: C, E, G leaves out D and F.', facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: 'A chord’s members, stacked in thirds from the root. Each is named for its interval above the root, whatever octave or voice it is in.', facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: 'On the keyboard, a stack of thirds uses every other letter: G, B, D, F skip A, C and E.', facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: 'One root, C; only the third and fifth move. Each quality is a different pair of thirds.', facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ['lead sheet', M.leadSym('C', c.q)]]; } },
  thirds: { text: 'The triad’s two thirds as blocks, their heights the half steps in each: a major third is 4, a minor third 3. Together they make the fifth: 7 half steps for a perfect fifth, 6 diminished, 8 augmented.', facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['lower third', `${c.thirds[0].name} (${c.thirds[0].semis})`], ['upper third', `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: 'A major and a minor triad differ by one key: the third, a half step apart.', facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: 'The seven triads of D major, on degrees 1 to 7, every note from the key. Uppercase numerals are major, lowercase minor, ° diminished.', facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: 'D major’s triads on the keyboard: F♯ and C♯ come from the key signature.', facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: 'The seven triads of D minor. V and vii° take the raised leading tone, C♯ (blue), from harmonic minor; the rest use natural minor.', facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: 'D minor: B♭ from the signature, C♯ added as an accidental in V and vii°.', facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: 'The same E minor triad in three positions. The member in the bass, red, names the position.', facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (the ${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: 'The bass, the lowest key pressed, in red; the rest of the chord in blue.', facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: 'Three notes of a G major triad that stay where they are while the bass changes under them.', facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: 'The bass takes each member of the G major triad in turn: root, third, fifth.', facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: 'Each upper note measured up from the bass, by letter; octaves are dropped, so a tenth is a 3 and a twelfth a 5. The figure lists what is left.', facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} up to ${sh(e.n)}`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: 'The given: a bass line in D minor with figures under it. No figure means a 5/3 chord; 6+ raises the sixth; ♯ alone raises the third.', facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: 'Each chord built from its bass and figure, in three upper voices. The raised notes (blue) are the leading tone, C♯.', facts: s => { const c = M.REAL[M.realAt(s).k]; return [['bass, figure', `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ['lead sheet', c.sym]]; } },
  seventh: { text: 'A seventh chord on E: a triad and a seventh above the root. Five qualities, one root.', facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: 'The chord’s three thirds as blocks: red major (4 half steps), blue minor (3). The rod beside them is the seventh, 11, 10 or 9 half steps.', facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name} (${c.seventh.semis} half steps)`]]; } },
  keysS: { text: 'The five qualities on the keys: the upper notes slide down a half step at a time.', facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: 'V7 to I in C major. The seventh (red) falls a step, the leading tone (blue) rises to the tonic, the bass leaps from G to C.', facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: 'A chordal seventh is a dissonance that belongs to the chord. It is expected to resolve, almost always down by step.', facts: () => [['seventh of V7', sh(M.RES_SEVENTH)], ['resolves to', sh(T.transpose(M.RES_SEVENTH, '-m2'))], ['interval above G', T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: 'G7 in its four positions. Each inversion moves the lowest note up an octave; the bass (red) names the position and the figure.', facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (the ${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: 'The bass key in red: G, B, D, then F, the chord’s seventh, for V⁴₂.', facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};

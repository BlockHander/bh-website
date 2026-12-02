// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals, keys and rhythms come from model.js (and ../theory.js); every score is drawn by ../score.js
// and plays. Melodies are our own unless named.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const degs = ns => ns.map(deg).join(', ');
const q = (ns, d = 'q') => ns.map(n => n + d).join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
const ws = ns => M.steps(ns).map(x => x === 1 ? 'H' : x === 2 ? 'W' : 'W+H');
const nat = T.scale(M.MINOR_TONIC, 'natural'), harm = T.scale(M.MINOR_TONIC, 'harmonic'), mel = T.scale(M.MINOR_TONIC, 'melodic');
const dMaj = T.scale('D4', 'major');
const lowered = dMaj.map((n, i) => n !== nat[i] ? i + 1 : 0).filter(Boolean);       // 3, 6, 7
const IV = M.IVL_SHOW;
const ivRow = v => [`${sh(M.IVL_LOW)}–${sh(v.hi)}`, `<b>${v.iv}</b>`, M.longIv(v.iv), `${M.letters(M.IVL_LOW, v.hi)}`, `${M.halfSteps(M.IVL_LOW, v.hi)}`];
const cl = M.TRANSPOSERS[0];

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Music fundamentals II', sub: 'minor keys, intervals, melody, timbre, texture and rhythmic devices',
    body: `
      <p class="lede">Chapter 1 built major scales from whole and half steps. This chapter adds the minor mode, measures the distance between any two pitches exactly, and then listens to how music is made: its melodies, its instruments, its layers, and the rhythms that pull against the meter.</p>
      <p>The figure plays a short melody in D minor. Each move from one note to the next is an <b>interval</b>, named by its size and its quality: ${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')} and so on.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: 'A melody in D minor with the interval between each pair of notes written above' })}
      <p>The chapter covers minor scales and keys, how keys relate, other scales, intervals and their inversions, transposing instruments, timbre, melody, texture, and rhythmic devices such as syncopation and hemiola. The exam asks you to hear all of these as well as read them, so every example plays.</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: 'A melody, interval by interval',
  },
  {
    kicker: '2.1', title: 'The natural minor scale', sub: 'W H W W H W W; the minor key signature',
    body: `
      <p class="lede">A minor scale is eight notes from a tonic to its octave, each letter used once, like a major scale, but with a different pattern of steps. Its basic form is the <b>natural minor</b> scale.</p>
      ${tex(ws(nat).join('\\;'))}
      <p>Its half steps fall between ${deg(2)} and ${deg(3)}, and between ${deg(5)} and ${deg(6)}. Compared with the major scale on the same tonic, natural minor lowers ${degs(lowered)} a half step: D major has ${dMaj.map(sh).join(' ')}; D minor has ${nat.map(sh).join(' ')}.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: 'The D natural minor scale, one flat in the key signature' })}
      <p>The scale degrees keep their names (tonic, supertonic, mediant …), with one change: in natural minor ${deg(7)} lies a whole step below the tonic, so it is the <b>subtonic</b>, not a leading tone.</p>
      <p>Each minor key uses the signature its natural minor scale needs: D minor has ${M.sigText('d')} (B♭), C minor ${M.sigText('c')}, E minor ${M.sigText('e')}. Hear the difference the lowered ${deg(3)} makes:</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: 'D major: 1 2 3 4 5 1' })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: 'D minor: 1 2 3 4 5 1' })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: 'D minor, three forms',
  },
  {
    kicker: '2.1', title: 'Harmonic and melodic minor', sub: 'raising 7̂, and 6̂ and 7̂, for a leading tone',
    body: `
      <p class="lede">Music in minor keys often borrows the major scale's leading tone. The two altered forms of natural minor do this, and melodies use all three forms.</p>
      <ul>
        <li><b>Harmonic minor</b> raises ${deg(7)} a half step (in D minor, C to C♯). The raised ${deg(7)} is a leading tone, ${M.longIv(M.LT('harmonic'))} below the tonic. Between ${deg(6)} and ${deg(7)} it leaves an <b>augmented second</b> (B♭–C♯, ${M.halfSteps('Bb4', 'C#5')} half steps), the scale's characteristic sound.</li>
        <li><b>Melodic minor</b> raises both ${deg(6)} and ${deg(7)} going up (B♮ and C♯), smoothing out the augmented second; coming down it returns to natural minor (C♮, B♭), since a descending line has no need of a leading tone.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: 'D harmonic minor with its steps; an augmented second between B flat and C sharp' })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: 'D melodic minor ascending with B natural and C sharp, descending with C natural and B flat' })}
      <p>The raised notes are written as accidentals in the music; the key signature stays that of natural minor. The figure plays D minor in each form, up and down, with the raised notes in blue.</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), 'the same'], ['harmonic', harm.map(sh).join(' '), 'the same'], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: 'Natural, harmonic, melodic',
  },
  {
    kicker: '2.2', title: 'Relative keys', sub: 'one key signature, a major key and a minor key',
    body: `
      <p class="lede">Every key signature serves two keys: a major key and its <b>relative minor</b>. They share all seven notes but have different tonics. D major and B minor both have two sharps; their tonics are D and B.</p>
      <p>The relative minor's tonic is ${deg(6)} of the major scale, a minor third below the major tonic. The figure plays G major and then E minor: the same seven keys, one sharp, but a different home note.</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: 'G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq', play: true, bpm: 100, label: 'A phrase in G major: one sharp, ending on G' })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: 'E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq', play: true, bpm: 100, label: 'A phrase in E minor: the same one sharp, a raised D sharp, ending on E' })}
      <p>So a signature alone does not name the key. Look at where the music settles, especially its first and last notes and chords, and for the minor key's raised ${deg(7)}: a D♯ in a one-sharp piece points to E minor.</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ['relative minor', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>The minor key signature is written exactly like its relative major's: C minor with three flats, F♯ minor with three sharps.</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: 'C minor in the bass clef: three flats' })}
      <p>Major and minor are the two <b>modes</b> of a key. Going from G major to G minor is a <b>change of mode</b>; going to the relative minor is a change of key. On the listening part of the exam you may be asked whether music moves from major to its relative minor, but never to name the key.</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: 'Two keys, one signature',
  },
  {
    kicker: '2.3', title: 'Key relationships', sub: 'parallel, closely related, distantly related',
    body: `
      <p class="lede">When music moves to a new key, the new key's relationship to the old one shapes how far it seems to travel. The signatures tell you.</p>
      <ul>
        <li><b>Parallel keys</b> share a tonic but not a signature: D major (${M.sigText('D')}) and D minor (${M.sigText('d')}).</li>
        <li><b>Closely related keys</b> have signatures within one accidental of the original. For D major: ${M.closeOf('D').map(kn).join(', ')}. These are the keys music moves to most often. The relative key is always one of them.</li>
        <li><b>Distantly related keys</b> differ by more than one accidental. Parallel keys are always distantly related: D major to D minor is three accidentals.</li>
      </ul>
      <p>A second way to find the closely related keys: they are the keys whose tonic triads are the major and minor triads of the original key. In D major, those are on ${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}.</p>
      ${tbl(['from D major to', 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>In the figure, majors run along the top in order of their signatures, relative minors beneath; D major is blue, and the shaded band holds every key within one accidental of it. A minor key works the same way: A minor's closely related keys are ${M.closeOf('a').map(kn).join(', ')}.</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: 'D major, then D minor: a change of mode' })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: 'Keys round D major',
  },
  {
    kicker: '2.4', title: 'Other scales', sub: 'chromatic, whole-tone, pentatonic',
    body: `
      <p class="lede">Besides major and minor, three other scales often supply melodies.</p>
      <ul>
        <li>The <b>chromatic scale</b> has all twelve pitches, each a half step from the next. It is usually spelled with sharps going up and flats coming down.</li>
        <li>The <b>whole-tone scale</b> has six notes, each a whole step from the next. With no half steps, no note sounds like a tonic, so the music seems to float.</li>
        <li>A <b>pentatonic scale</b> has five pitches taken from a major or minor scale. <b>Major pentatonic</b> is ${degs([1, 2, 3, 5, 6])} of the major scale; <b>minor pentatonic</b> is ${degs([1, 3, 4, 5, 7])} of natural minor. With no half steps, it is the scale of many folk tunes. The black keys of the piano are one: ${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}.</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `The ${o.title.toLowerCase()} scale on C` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: 'Four more scales on C',
  },
  {
    kicker: '2.5', title: 'Interval size and quality', sub: 'count the letters; count the half steps',
    body: `
      <p class="lede">An <b>interval</b> is the distance between two pitches, named by its <b>size</b> (second, third, fifth …) and its <b>quality</b> (perfect, major, minor, augmented or diminished): a major second, a diminished seventh.</p>
      <p><b>Size</b>: count the letter names from the lower note to the upper, both included. C up to E is C, D, E: a third, whatever the accidentals. In the figure, the blue dots count the lines and spaces.</p>
      <p><b>Quality</b>: count the half steps. Unisons, fourths, fifths and octaves are <b>perfect</b>; seconds, thirds, sixths and sevenths are <b>major</b> or <b>minor</b> (a half step smaller). One half step larger than perfect or major is <b>augmented</b>; one smaller than perfect or minor is <b>diminished</b>.</p>
      ${tbl(['notes', 'interval', 'name', 'letters', 'half steps'], IV.map(ivRow))}
      <p>A shortcut: every note of the major scale above the lower note is a major or perfect interval above it (C to ${T.scale('C4').slice(1).map(sh).join(', ')}: ${M.MAJOR_ABOVE.slice(1).join(', ')}). Compare the upper note with the scale, and adjust.</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: 'Thirteen intervals above middle C, from minor second to octave' })}
      <p>Some intervals have names of their own: the <b>unison</b> (or prime), two notes on the same pitch, and the <b>tritone</b>, six half steps, the augmented fourth or diminished fifth. Those two are <b>enharmonic equivalents</b>: they sound the same but are spelled differently. D up to G♯ is an ${M.longIv(M.ivName('D4', 'G#4'))}; D up to A♭ a ${M.longIv(M.ivName('D4', 'Ab4'))}.</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: 'Size and quality above C',
  },
  {
    kicker: '2.5', title: 'Harmonic and melodic intervals; consonance', sub: 'together or in turn; steps and leaps; stable and unstable',
    body: `
      <p class="lede">A <b>harmonic interval</b> sounds its two notes together; a <b>melodic interval</b> sounds them one after the other.</p>
      ${score({ clef: 'treble', notes: 'C4h E4h [C4 E4]w', under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: 'A major third, melodic then harmonic' })}
      <p>Melodic intervals come in two kinds: a <b>step</b> moves to the next letter name (C up to D), and a <b>leap</b> is anything larger (C up to E).</p>
      <p><b>Consonant</b> intervals are stable: they have no natural tendency to move. <b>Dissonant</b> intervals are unstable and tend to move, or <b>resolve</b>, to a more stable sound.</p>
      ${tbl(['', 'intervals'], [['perfect consonances', 'unison, perfect fifth, octave'], ['imperfect consonances', 'major and minor thirds and sixths'], ['dissonances', 'seconds, sevenths, augmented and diminished intervals (the tritone)'], ['depends', 'the perfect fourth: dissonant above the bass, consonant between upper voices']])}
      <p>The tritone shows a dissonance's pull. In the figure, a diminished fifth (${M.RESOLVE[0].from.map(sh).join('–')}) resolves <b>inward</b>, each note by a half step, to a third (${M.RESOLVE[0].to.map(sh).join('–')}); its inversion, the augmented fourth (${M.RESOLVE[1].from.map(sh).join('–')}), resolves <b>outward</b> to a sixth (${M.RESOLVE[1].to.map(sh).join('–')}).</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: 'A diminished fifth resolving inward to a major third; an augmented fourth resolving outward to a minor sixth' })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: 'The tritone resolves',
  },
  {
    kicker: '2.6', title: 'Inversion and compound intervals', sub: 'sizes that add to nine; intervals beyond the octave',
    body: `
      <p class="lede">To <b>invert</b> an interval, move its lower note up an octave (or its upper note down one). The interval and its inversion together make a perfect octave.</p>
      <ul>
        <li>The sizes always add to <b>nine</b>: a second inverts to a seventh, a third to a sixth, a fourth to a fifth.</li>
        <li>The qualities swap: ${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b> stays ${b}` : `<b>${a}</b> becomes ${b}`).join(', ')}.</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: 'Four intervals above middle C and their inversions' })}
      <p>Inversion is a quick way to name a large interval: C up to A is hard to count, but its inversion A up to C is a minor third, so C–A is a major sixth.</p>
      <p>Intervals up to an octave are <b>simple</b>. Add an octave and the interval becomes <b>compound</b>: its size grows by seven and its quality stays. A major third plus an octave is a <b>${M.longIv(M.INV_STAGES[4].inv)}</b>; a perfect fifth plus an octave a ${M.longIv(T.interval('C4', 'G5').name)}; a major second plus an octave a ${M.longIv(T.interval('C4', 'D5').name)}. A compound interval contains the same pitch classes as its simple form, in different octaves, so the two sound alike.</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: 'A major third and a major tenth above middle C' })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: 'Up an octave',
  },
  {
    kicker: '2.7', title: 'Transposing instruments', sub: 'written pitch and sounding (concert) pitch',
    body: `
      <p class="lede">A <b>transposing instrument</b> sounds a different pitch from the one written in its part. Scores for band and orchestra often contain several, so their notes must be converted to <b>concert pitch</b> before you analyze the harmony.</p>
      <p>A ${cl.name.replace('Clarinet', 'clarinet')} sounds a ${M.longIv(cl.iv)} below the written note: written ${T.show(M.WRITTEN)} sounds ${T.show(cl.sounds)}. To find concert pitch, move each written note down by the transposition; to write a part from concert pitch, move each note up. The key signature moves too.</p>
      ${tbl(['instrument', 'sounds', 'written C5 sounds'], [...M.TRANSPOSERS.map(t => [`${t.name} (also ${t.also})`, `a ${M.longIv(t.iv)} lower`, T.show(t.sounds)])])}
      <p>The instrument's name is the concert pitch of its written C. Some instruments transpose by octaves only: the ${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')} than written.</p>
      <p>A B♭ clarinet playing this concert-pitch C major melody reads it a major second higher, in ${kn(T.name(M.toWrite('C4', cl.iv)))}:</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: 'A melody at concert pitch in C major' })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: 'The same melody written for clarinet in B flat, a major second higher, in D major' })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: 'The clarinet part, as it sounds' })}
      <p>The written part and the concert-pitch melody sound the same. On the exam the transposition is always stated (for example, “Clarinet in B♭, sounding a major second below notated pitch”); you need not memorize it, only apply it, though instruments that transpose by an octave (like the double bass) may not be marked.</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: 'Written C, three sounds',
  },
  {
    kicker: '2.8', title: 'Timbre', sub: 'the color of a sound; instrument families and ensembles',
    body: `
      <p class="lede"><b>Timbre</b> is the quality that makes a flute and a trumpet sound different on the same pitch. It comes from how the sound is produced: a bowed string, a vibrating reed, buzzing lips, a struck string.</p>
      <p>Every pitched sound is a mix of a fundamental and higher <b>partials</b>; the mix, and how the sound starts and decays, make the timbre. The figure shows the recipes this book's synthesizer uses for its six timbres. They are <b>synthesized approximations</b>, not recordings: close enough to hear that timbres differ, not what a real orchestra sounds like.</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p><b>Winds</b> are woodwinds and brass together. A <b>rhythm section</b> (the core of a jazz ensemble) is a harmony instrument such as piano or guitar, a bass instrument (usually double bass) and usually a drum set. In the Baroque <b>basso continuo</b>, a harmony instrument (often harpsichord) and a bass instrument (such as cello) provide the core of the sound. Voices too have timbres: soprano, alto, tenor and bass, from high to low.</p>
      <p>Some standard <b>performance media</b>: string orchestra, string quartet (two violins, viola, cello), SATB choir, brass quintet, jazz trio, solo piano.</p>
      <p>Timbre also changes with <b>register</b>, the part of an instrument's range in use. Its most comfortable register is its <b>tessitura</b>; composers sometimes go to the extremes for effect.</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: 'Clarinet, low register' })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: 'Clarinet, middle register' })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: 'Six timbres, partial by partial',
  },
  {
    kicker: '2.9', title: 'Melodic features', sub: 'contour, conjunct and disjunct, register and range, motive, text setting',
    body: `
      <p class="lede">A <b>melody</b> is pitch and rhythm together: a succession of pitches in time that makes a musical statement. Melodies come from scales and modes and are usually built from motives and phrases.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: 'A melody of our own in G major, measures 1 to 4' })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: 'Measures 5 to 7; Play sounds the whole melody' }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li><b>Contour</b> is its shape: the rise and fall of the pitches. This one climbs to its high point, ${T.show(M.MEL_HI)}, in measure 3, then falls back.</li>
        <li><b>Conjunct</b> motion moves by step; <b>disjunct</b> by leap. This melody is mostly conjunct: ${M.STEPS_N} steps and ${M.LEAPS_N} leaps (blue and red in the figure).</li>
        <li><b>Register</b> is how high or low a melody, or part of it, lies; <b>range</b> is its span from lowest to highest note: here ${T.show(M.MEL_LO)} to ${T.show(M.MEL_HI)}, a ${M.longIv(M.MEL_RANGE)}.</li>
        <li>A <b>motive</b> is a short idea that recurs and is developed. Measure 1 (${M.MOTIVE.map(sh).join(' ')}) returns a fourth higher in measure 3 (${M.MOTIVE_UP.map(sh).join(' ')}) and again in measure 5. A motive can be developed in its pitches alone, its rhythm alone, or both.</li>
      </ul>
      <p>In vocal music the text is set to the melody. One note to each syllable is <b>syllabic</b>; several notes on one syllable is <b>melismatic</b>, and each such passage is a <b>melisma</b>.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: 'G4q A4q B4q G4q | D5h B4h', under: ['Sing', 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: 'Syllabic: one note per syllable' })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: 'G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h', under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: 'Melismatic: eight notes on the syllable Glo' })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: 'Contour, steps and leaps',
  },
  {
    kicker: '2.10', title: 'Melodic transposition', sub: 'the same tune at a new pitch level',
    body: `
      <p class="lede">To <b>transpose</b> a melody is to move it to a new pitch level while keeping its intervals and rhythm. It is the same tune, higher or lower, and usually in a new key.</p>
      <p>A C major melody transposed up a whole step (a major second) is in D major:</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: 'A melody in C major' })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: 'The same melody transposed up a major second into D major' })}
      <p>Every interval between neighboring notes is unchanged (${M.MT_IVS.join(', ')}), so the tune is recognizably the same.</p>
      <p>A sure method:</p>
      <ol>
        <li>Write the new key signature (up a major second from C: ${kn(M.MT_KEY2)}, ${M.sigText(M.MT_KEY2)}).</li>
        <li>Move every note by the same number of letter names (a second: up one letter), keeping the rhythm.</li>
        <li>Check any accidental: a note raised in the original is raised in the copy. ${sh('F#4')} in C becomes ${sh(T.transpose('F#4', M.MT_IV))} in D.</li>
      </ol>
      <p>The same melody down a minor third is in ${kn(T.name(T.transpose('C4', '-m3')))}:</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: 'The melody transposed down a minor third into A major' })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: 'Up a whole step',
  },
  {
    kicker: '2.11', title: 'Texture types', sub: 'monophony, homophony, polyphony, heterophony',
    body: `
      <p class="lede"><b>Texture</b> is how the layers of music combine into one sound. It depends on how many lines there are, what kind of lines they are, and how they fit together; timbre, the density and spacing of the notes, and the range they cover shape it too.</p>
      <ul>
        <li><b>Monophony</b>: a single melodic line, alone or doubled in unison or octaves.</li>
        <li><b>Homophony</b>: one melody supported by chords. In <b>chordal homophony</b> every voice moves in the same rhythm, as in a hymn; in <b>melody with accompaniment</b> the chords move in their own patterns under the tune.</li>
        <li><b>Polyphony</b>: two or more independent melodic lines at once. It is <b>imitative</b> when the lines take up the same idea in turn, <b>nonimitative</b> when they do not. Composing polyphonic music, and the texture that results, is <b>counterpoint</b> (contrapuntal).</li>
        <li><b>Heterophony</b>: two or more performers play versions of the same melody at the same time, one perhaps ornamented.</li>
      </ul>
      <p>The terms are nouns and adjectives: homophony, a homophonic passage. A <b>canon</b> is strict imitation throughout; <b>call and response</b> alternates a leader's phrase with a group's answer.</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: 'One tune, four textures',
  },
  {
    kicker: '2.12', title: 'Texture devices', sub: 'Alberti bass, walking bass, ostinato, imitation and more',
    body: `
      <p class="lede">Beyond its type, a texture is described by the devices that build it.</p>
      <ul>
        <li><b>Alberti bass</b>: an accompaniment that breaks each chord into the pattern low, high, middle, high, common in Classical keyboard music.</li>
        <li><b>Walking bass</b>: a bass line of steady, even notes (usually quarter notes), mostly by step, typical of jazz and of much Baroque music.</li>
        <li><b>Ostinato</b>: a short pattern repeated over and over, often in the bass.</li>
        <li><b>Imitation</b>: one voice repeats an idea just stated by another; a <b>canon</b> keeps it up throughout. A <b>countermelody</b> is a second melody set against the main one.</li>
        <li><b>Doubling</b>: two parts play the same line, in unison or octaves. <b>Solo</b> is one performer; <b>soli</b> a section playing together as a featured group; <b>tutti</b> everyone. The <b>accompaniment</b> is the material supporting the melody.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: 'Alberti bass: C G E G under a melody' })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: 'A walking bass in quarter notes under sustained chords' })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: 'An ostinato: the same one-measure bass figure twice' })}
      <p><i>Frère Jacques</i>, a French folk round, is a canon: the second voice enters a measure later with the same tune.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: 'Frère Jacques as a canon: the second voice enters one measure later, an octave lower' })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: 'Four texture devices',
  },
  {
    kicker: '2.13', title: 'Syncopation, hemiola and polyrhythm', sub: 'rhythms that pull against the meter',
    body: `
      <p class="lede">Some rhythmic devices enliven music by challenging the regularity of its meter.</p>
      <p><b>Syncopation</b> puts the accent on a weak beat or a weak part of a beat.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: 'Syncopation: accented notes starting off the beat' })}
      <p><b>Hemiola</b> is any arrangement of rhythm and meter in a 3 to 2 ratio: three equal notes in the time of two, or two in the time of three. It commonly appears as</p>
      <ul>
        <li>two measures of triple meter accented strong-weak, strong-weak, strong-weak instead of strong-weak-weak, strong-weak-weak (three half notes across two measures of 3/4: the figure's second row), often just before a cadence; or</li>
        <li>measures of compound duple (6/8) next to measures that sound like simple triple (3/4), the eighth-note pulse staying the same.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: 'C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.', play: true, bpm: 100, label: 'Two measures of 3/4, then a hemiola: three half notes across two measures' })}
      ${score({ clef: 'treble', time: '6/8', notes: 'C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e', play: true, bpm: 180, label: 'Six eighths grouped in two threes, then in three twos' })}
      <p>Heard together instead of one after the other, the two groupings make a <b>polyrhythm</b> (or <b>cross-rhythm</b>): two or more rhythms at once that do not come from one another and are not rooted in the same meter. Three against two is the most common.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: 'C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3' }] }, { clef: 'bass', voices: [{ notes: 'C3q C3q | C3q C3q' }] }], time: '2/4', play: true, bpm: 72, label: 'Three against two: quarter-note triplets over quarter notes' })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: 'Accents against the meter',
  },
  {
    kicker: '2.13', title: 'Accents, pickups, fermatas; irregular rhythm', sub: 'agogic accent, anacrusis, fermata, borrowed divisions, asymmetrical and changing meter',
    body: `
      <p class="lede">Three more devices shape how a rhythm is felt.</p>
      <ul>
        <li>An <b>agogic accent</b> is the emphasis a note gets simply from being longer than those around it.</li>
        <li>An <b>anacrusis</b> (pickup) is a note or notes before the first downbeat of a phrase.</li>
        <li>A <b>fermata</b> (𝄐) over a note or rest means hold it longer than its value.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: 'D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^', play: true, bpm: 100, label: 'A melody beginning with a one-beat pickup, with long notes as agogic accents, ending on a fermata' })}
      <p>The beat itself can be divided or grouped irregularly:</p>
      <ul>
        <li><b>Borrowed divisions</b>: a compound division in simple meter, three in the time of two (a <b>triplet</b>), or a simple division in compound meter, two in the time of three (a <b>duplet</b>). Whole beats can be borrowed too: three quarter-note triplets in the time of two quarters. Beats divided into fives, sevens and so on are <b>irregular divisions</b>.</li>
        <li>In a <b>symmetrical meter</b>, accents recur regularly at every level of pulse. An <b>asymmetrical</b> (irregular) meter has beats of unequal length: 5/8 groups its eighths 3 + 2 or 2 + 3.</li>
        <li>Time signatures that change often, such as a measure of 3/4 then one of 4/4, make <b>changing</b> (mixed) meter.</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: 'C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q', play: true, bpm: 72, label: 'Triplets borrowed into 2/4' })}
      ${score({ clef: 'treble', time: '6/8', notes: 'C5e G4e G4e C5e. G4e. | C5q. C5q.', play: true, bpm: 150, label: 'A duplet borrowed into 6/8: two dotted eighths in the time of three eighths' })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: 'Five-eight, grouped three plus two' })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: 'Irregular beats',
  },
];

export const PLATES = {
  okb: { text: 'Twelve keys to the octave: every key is a half step from its neighbor, so an interval’s half steps can be counted key by key.', facts: () => [['range shown', 'C4 to E5'], ['half steps per octave', '12']] },
  omel: { text: 'A melody of our own in D minor, using the raised leading tone (C♯) of harmonic minor.', facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: 'An interval names the distance from one note to the next: its size by letter names, its quality by half steps.', facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ['half steps', `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: 'D minor in its three forms. Natural minor keeps the signature’s notes; harmonic raises 7̂ (C♯); melodic raises 6̂ and 7̂ (B♮, C♯) going up and is natural coming down.', facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ['6̂ and 7̂ going up', M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ['7̂ to 1̂', M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: 'The raised notes of harmonic and melodic minor are blue: B♮ and C♯. A raised 7̂ is a leading tone, a half step below the tonic.', facts: () => [['natural 6̂, 7̂', M.sixSeven('natural').map(sh).join(', ')], ['raised 6̂, 7̂', M.sixSeven('melodic').map(sh).join(', ')], ['B♭ to C♯', M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: 'G major: one sharp, F♯; its tonic is G.', facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: 'E minor, G major’s relative minor: the same one sharp, its tonic E, a minor third below G.', facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ['G down to E', M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: 'Both scales use the same seven keys; only the tonic, where the music comes to rest, differs.', facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: 'Every key whose signature is within one accidental of D major (one, two or three sharps), the keys a passage in D major most often moves to.', facts: () => [['closely related', M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: 'Keys in order of their signatures: majors on top, relative minors beneath. Distance along the row is distance in accidentals.', facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ['apart from D major', `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: 'D major, the home key: two sharps. Its parallel minor, D minor, has one flat; its relative minor, B minor, two sharps.', facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: 'Chromatic: every half step. Whole-tone: every whole step. Pentatonic: five notes of a major or minor scale, no half steps.', facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: 'One octave, C to C: twelve half steps.', facts: () => [['half steps', '12'], ['whole steps', '6']] },
  istaff: { text: 'The size of an interval is its count of letter names, both notes included: the blue dots. The accidentals do not change the size.', facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: 'The quality depends on the half steps: count the keys from the lower note to the upper.', facts: s => { const v = IV[M.ivlAt(s).k]; return [['half steps', `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: 'The tritone (augmented fourth or diminished fifth) is dissonant: unstable, inclined to resolve. Each note moves a half step.', facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: 'Thirds and sixths are imperfect consonances: stable sounds that need not move.', facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: 'Each voice resolves by half step: inward from a diminished fifth, outward from an augmented fourth.', facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: 'Inverting: the lower note up an octave. Perfect stays perfect, major and minor swap, augmented and diminished swap, and the sizes add to nine. Compound: add an octave, add seven to the size.', facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : 'plus an octave', M.longIv(g.inv)], ['half steps', `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: 'The part shows written pitch: what the player reads and fingers.', facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: 'Concert pitch is what sounds: the written note moved down by the instrument’s transposition.', facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: 'The written key is red; the sounding key is blue, below it by the transposition.', facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['half steps down', `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `This book’s synthesized ${tb.name.toLowerCase()}: ${tb.p.length} partials with these relative strengths, ${tb.decay ? 'a fast attack and a decay, like a struck string' : 'held at full strength while the note lasts'}. An approximation, not a recording.`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: 'The melody drawn as pitch against time: its contour. Blue links are steps (conjunct), red ones leaps (disjunct).', facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: 'Range: the span from the lowest note to the highest.', facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: 'The motive (a leap up a fourth, then steps up) is stated, repeated a fourth higher, and stated again.', facts: () => [['measure 1', M.MOTIVE.map(sh).join(' ')], ['measure 3', M.MOTIVE_UP.map(sh).join(' ')], ['moved by', M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: 'The tune in C major.', facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: 'Transposed up a major second: every note one letter higher, the key now D major, every interval and rhythm unchanged.', facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}: ${x.sub}. Red is the melody now sounding, blue the other voices.`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}: ${h.sub}. Taller blocks are accented.`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', 'two measures of 3/4']] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}: ${g.sub}. Top: the beats; below: their divisions.`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};

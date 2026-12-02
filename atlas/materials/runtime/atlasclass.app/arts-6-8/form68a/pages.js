// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Musical styles and form', sub: 'how a piece is built, and where its style comes from',
    body: `
      <p class="lede"><b>Form</b> is the plan of a piece of music: its sections, and the order they come in.</p>
      <p>Musicians label sections with letters. The same music gets the same letter; new music gets the next letter. “Twinkle, Twinkle” has three sections:</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>So its form is <b>${M.TW_FORM.join(' ')}</b>. The return of A at the end makes it feel complete.</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: 'A B A' })}
      <p>Listening for form means listening for <b>repetition</b> (something comes back) and <b>contrast</b> (something new). This chapter goes from short forms to whole songs, then to the styles of music across history.</p>`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: '“Twinkle” as A B A',
  },
  {
    kicker: '8.1', title: 'Binary and ternary form', sub: 'A B, and A B A',
    body: `
      <p class="lede">The two simplest forms have two or three sections.</p>
      ${tbl(['form', 'letters', 'what happens'], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>Binary</b> form feels like a question and an answer. Each section is often repeated: A A B B.</p>
      <p><b>Ternary</b> form is like a sandwich: the contrasting B sits between two slices of A. Many lullabies, minuets and pop ballads are ternary.</p>
      <p>To tell them apart, listen at the end: does the opening music come back?</p>`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: 'Binary and ternary',
  },
  {
    kicker: '8.2', title: 'Rondo, and theme and variations', sub: 'a theme that returns, a theme that changes',
    body: `
      <p class="lede">Two longer forms are built around one main theme.</p>
      ${tbl(['form', 'letters', 'what happens'], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>In a <b>rondo</b>, A is the chorus-like theme you keep coming home to; B and C are side trips.</p>
      <p>In <b>theme and variations</b>, the theme is stated, then repeated with changes: new rhythms, decorations, a minor key, a new instrument. You can still recognize the tune underneath. Mozart wrote twelve variations on the tune of “Twinkle, Twinkle” (K. 265, about 1781–82).</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: 'The theme, first line' })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: 'A variation in eighth notes (written for this book)' })}`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: 'A rondo and a set of variations',
  },
  {
    kicker: '8.3', title: 'Verse and chorus', sub: 'the form of most popular songs',
    body: `
      <p class="lede">Most pop, rock, country and hip-hop songs use <b>verse–chorus form</b>.</p>
      ${tbl(['section', 'what it is'], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>A typical order: ${M.SONG.map(s => s[0]).join(', ')}. The chorus comes ${M.choruses} times, so it is the part everyone remembers and sings along to.</p>
      <p>Verses share their music but tell the story with new words. The bridge gives contrast, so the last chorus feels fresh. In letters, this song is ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}, not counting the intro and outro.</p>`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: 'A verse–chorus song',
  },
  {
    kicker: '8.4', title: 'The 12-bar blues', sub: 'one chord pattern behind thousands of songs',
    body: `
      <p class="lede">The <b>blues</b> grew from African American work songs and spirituals in the American South in the late 1800s and early 1900s. Its most famous form is the <b>12-bar blues</b>: twelve measures (bars) on just three chords.</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>Out of ${M.BLUES.length} bars, I takes ${M.bars('I')}, IV takes ${M.bars('IV')} and V takes ${M.bars('V')}. The words often follow the lines too: a line is sung, repeated, then answered.</p>
      <p>Jazz, rock and roll and rhythm and blues all grew from it; early rock and roll songs used the 12-bar pattern again and again.</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: 'The 12-bar blues in C' })}`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: 'Twelve bars, three chords',
  },
  {
    kicker: '8.5', title: 'Styles across time', sub: 'eras and genres',
    body: `
      <p class="lede">A <b>style</b> or <b>genre</b> is a family of music that shares features: its instruments, rhythms, forms and the people it was made for.</p>
      ${tbl(['era of Western classical music', 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(['popular style', 'took shape', 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? 'late 1800s–early 1900s' : n === 'jazz' ? 'early 1900s' : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>Every culture has its own traditions too: gamelan orchestras of gongs in Indonesia, mariachi in Mexico, the talking drums of West Africa. When you meet unfamiliar music, ask: who made it, for what occasion, and what instruments, rhythms and forms does it use?</p>`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: 'Eras and genres',
  },
];

export const PLATES = {
  twinkleForm: { text: '“Twinkle, Twinkle” in sections.', facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} form: ${d}.`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: 'Rondo form: the A theme returns between new sections.', facts: () => [['letters', M.RONDO.join(' ')], ['times A is heard', `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: 'Theme and variations: the theme, then changed versions of it.', facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: 'A verse–chorus song, its sections drawn as long as they last.', facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: 'The 12-bar blues: three lines of four bars.', facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: 'The eras of Western classical music, with rounded dates.', facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: 'Four popular styles, at about when each took shape.', facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};

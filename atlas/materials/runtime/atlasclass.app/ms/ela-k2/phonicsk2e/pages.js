// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Fonik", sub: "mengeja bunyi perkataan",
    body: `
      <p class="lede">Untuk membaca perkataan baharu, sebut bunyi setiap huruf.</p>
      <p>Kemudian satukan bunyi itu. Ini dipanggil <b>menggabungkan bunyi</b>.</p>
      <p>${M.BLEND0.join(', ')}. Sebutnya lebih cepat dan lebih cepat: <b>${M.BLEND0.join('')}</b>!</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "Menggabungkan c, a, t",
  },
  {
    kicker: "2.1 · Tadika", title: "Vokal pendek", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)} ialah <b>vokal</b>. Huruf lain ialah konsonan.</p>
      <p>Di sini huruf pertama ialah ${M.FRAME1[0]} dan yang terakhir ialah ${M.FRAME1[1]}. Hanya vokal di tengah yang berubah.</p>
      <p>Setiap vokal baharu membentuk perkataan baharu: ${list(M.WORDS1)}.</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "Satu bingkai, lima vokal",
  },
  {
    kicker: "2.2 · Tahun 1", title: "Dua huruf, satu bunyi", sub: "sh, ch, ck",
    body: `
      <p class="lede">Kadangkala dua huruf membentuk <b>satu bunyi</b>.</p>
      <p><b>sh</b> dalam ship, <b>ch</b> dalam chin dan <b>ck</b> dalam duck masing-masing membentuk satu bunyi.</p>
      <p>Jadi ${M.DIG2[0].w} mempunyai ${M.DIG2[0].w.length} huruf tetapi hanya ${M.DIG2[0].pieces.length} bunyi. Kira cip, bukan huruf.</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "Dua huruf dalam satu kotak",
  },
  {
    kicker: "2.3 · Tahun 1", title: "e yang senyap", sub: "cap dan cape",
    body: `
      <p class="lede">Tambah <b>e</b> pada hujung ${M.PAIRS3[0][0]}, dan ia disebut <b>${M.PAIRS3[0][1]}</b>.</p>
      <p>Anda tidak mendengar e itu. Tetapi ia menjadikan vokal sebelumnya menyebut <b>namanya</b> sendiri. Itulah <b>vokal panjang</b>.</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "Satu e di hujung",
  },
  {
    kicker: "2.4 · Tahun 1 dan 2", title: "Pasukan vokal", sub: "dua vokal, satu bunyi panjang",
    body: `
      <p class="lede">Dua vokal boleh bekerja sebagai satu <b>pasukan</b>.</p>
      <p>Bersama-sama mereka membentuk satu bunyi vokal panjang.</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li><b>${t.team}</b> dalam ${t.w} menyebut ${t.says} panjang</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "Pasukan vokal",
  },
  {
    kicker: "2.5 · Tahun 1 dan 2", title: "Perkataan panjang dalam bahagian", sub: "satu bunyi vokal dalam setiap bahagian",
    body: `
      <p class="lede">Perkataan panjang lebih mudah dibaca dalam bahagian.</p>
      <p>Setiap bahagian mempunyai <b>vokal</b>. Apabila dua konsonan berada di tengah, pisahkan perkataan itu di antara kedua-duanya.</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}. Baca setiap bahagian, kemudian satukan.</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "Memisahkan perkataan panjang",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "Sebut setiap bunyi sendiri-sendiri.", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "Bunyi, digabungkan menjadi satu perkataan.", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "Dua huruf ini kekal sama.", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "Vokal pendek di tengah.", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "Lima vokal.", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "Satu bingkai, lima perkataan.", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}: dua huruf membentuk satu bunyi.`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "Satu cip untuk setiap bunyi.", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} mempunyai vokal pendek. ${b} mempunyai vokal panjang.`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "e itu senyap. Ia menjadikan vokal menyebut namanya.", facts: () => [['vowel', a[1]], ['says', `namanya, ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} ialah pasukan vokal.`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}: satu vokal dalam setiap bahagian.`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};

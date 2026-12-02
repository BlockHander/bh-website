// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Fonik", sub: "mengeja bunyi kata",
    body: `
      <p class="lede">Untuk membaca kata baru, ucapkan bunyi setiap huruf.</p>
      <p>Lalu gabungkan bunyi-bunyi itu. Ini disebut <b>menggabungkan bunyi</b> (blending).</p>
      <p>${M.BLEND0.join(', ')}. Ucapkan makin lama makin cepat: <b>${M.BLEND0.join('')}</b>!</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "Menggabungkan c, a, t",
  },
  {
    kicker: "2.1 · Taman Kanak-kanak", title: "Vokal pendek", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)} adalah <b>huruf vokal</b>. Huruf lainnya adalah konsonan.</p>
      <p>Di sini huruf pertama adalah ${M.FRAME1[0]} dan yang terakhir adalah ${M.FRAME1[1]}. Hanya vokal di tengah yang berubah.</p>
      <p>Setiap vokal baru membuat kata baru: ${list(M.WORDS1)}.</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "Satu kerangka, lima vokal",
  },
  {
    kicker: "2.2 · Kelas 1", title: "Dua huruf, satu bunyi", sub: "sh, ch, ck",
    body: `
      <p class="lede">Kadang dua huruf membentuk <b>satu bunyi</b>.</p>
      <p><b>sh</b> pada ship, <b>ch</b> pada chin, dan <b>ck</b> pada duck masing-masing membentuk satu bunyi.</p>
      <p>Jadi ${M.DIG2[0].w} punya ${M.DIG2[0].w.length} huruf tetapi hanya ${M.DIG2[0].pieces.length} bunyi. Hitung kepingnya, bukan hurufnya.</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "Dua huruf dalam satu kotak",
  },
  {
    kicker: "2.3 · Kelas 1", title: "E senyap", sub: "cap and cape",
    body: `
      <p class="lede">Tambahkan <b>e</b> di akhir ${M.PAIRS3[0][0]}, dan kata itu dibaca <b>${M.PAIRS3[0][1]}</b>.</p>
      <p>Kamu tidak mendengar bunyi e. Tetapi e membuat vokal sebelumnya berbunyi sesuai <b>namanya</b>. Itu disebut <b>vokal panjang</b>.</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "Huruf e di akhir",
  },
  {
    kicker: "2.4 · Kelas 1 dan 2", title: "Pasangan vokal", sub: "dua vokal, satu bunyi panjang",
    body: `
      <p class="lede">Dua vokal bisa bekerja sebagai satu <b>tim</b>.</p>
      <p>Bersama-sama mereka membentuk satu bunyi vokal panjang.</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li><b>${t.team}</b> pada ${t.w} berbunyi ${t.says} panjang</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "Pasangan vokal",
  },
  {
    kicker: "2.5 · Kelas 1 dan 2", title: "Kata panjang dalam bagian", sub: "satu bunyi vokal di setiap bagian",
    body: `
      <p class="lede">Kata yang panjang lebih mudah dibaca dalam bagian-bagian.</p>
      <p>Setiap bagian punya <b>vokal</b>. Kalau dua konsonan berada di tengah, pisahkan kata itu di antara keduanya.</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}. Baca setiap bagian, lalu gabungkan.</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "Memecah kata panjang",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "Ucapkan setiap bunyi sendiri-sendiri.", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "Bunyi-bunyi itu, digabung menjadi sebuah kata.", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "Dua huruf ini tetap sama.", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "Vokal pendek di tengah.", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "Kelima vokal.", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "Satu kerangka, lima kata.", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}: dua huruf membentuk satu bunyi.`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "Satu keping untuk setiap bunyi.", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} punya vokal pendek. ${b} punya vokal panjang.`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "E itu senyap. E membuat vokal berbunyi sesuai namanya.", facts: () => [['vowel', a[1]], ['says', `namanya, ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} adalah pasangan vokal.`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}: satu vokal di setiap bagian.`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};

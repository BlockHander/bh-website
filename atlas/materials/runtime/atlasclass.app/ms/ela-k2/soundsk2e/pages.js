// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Huruf dan bunyi", sub: "abjad, cetakan, dan bunyi dalam perkataan",
    body: `
      <p class="lede">Ada ${M.ABC.length} huruf dalam abjad.</p>
      <p>Setiap huruf ada <b>nama</b>. Setiap huruf juga mewakili satu <b>bunyi</b>. Kita menggabungkan bunyi untuk membentuk perkataan.</p>
      <p>Sebut huruf-huruf itu bersama jubin merah: a, b, c, sehingga z.</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "Abjad",
  },
  {
    kicker: "1.1 · Tadika", title: "Cara kita membaca sehelai halaman", sub: "dari kiri ke kanan, dari atas ke bawah",
    body: `
      <p class="lede">Kita membaca dari <b>kiri ke kanan</b>.</p>
      <p>Di hujung baris, kita turun <b>ke bawah</b> ke baris seterusnya. Kemudian kita mula dari kiri semula.</p>
      <p>Ada <b>ruang</b> di antara dua perkataan. Halaman ini ada ${M.LINES1.length} baris dan ${M.WORDS1} perkataan.</p>
      <p>Garis merah menunjukkan perkataan yang sedang kita baca.</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "Membaca sehelai halaman",
  },
  {
    kicker: "1.2 · Tadika", title: "Huruf besar dan kecil", sub: "huruf besar dan huruf kecil",
    body: `
      <p class="lede">Setiap huruf ada dua bentuk: huruf <b>besar</b> dan huruf <b>kecil</b>.</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} ialah pasangan. Setiap pasangan ada nama yang sama dan bunyi yang sama.</p>
      <p>Lihat setiap huruf kecil bergerak ke bawah huruf besarnya.</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "Memadankan huruf besar dan kecil",
  },
  {
    kicker: "1.3 · Tadika", title: "Perkataan berima", sub: "bunyi hujung yang sama",
    body: `
      <p class="lede">Perkataan <b>berima</b> apabila berakhir dengan bunyi yang sama.</p>
      <p>Jubin biru menyebut -at. Ia kekal. Hanya huruf pertama yang berubah.</p>
      <p>${list(M.RHYMES3)}: semuanya berima.</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "Perkataan yang berakhir dengan -at",
  },
  {
    kicker: "1.4 · Tadika", title: "Tepuk bahagiannya", sub: 'syllables',
    body: `
      <p class="lede">Sesetengah perkataan ada satu bahagian. Ada yang lebih. Bahagian itu dipanggil <b>suku kata</b>.</p>
      <p>Tepuk sekali bagi setiap bahagian.</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "Menepuk suku kata",
  },
  {
    kicker: "1.5 · Tadika dan Tahun 1", title: "Bunyi dalam sesuatu perkataan", sub: "satu cip bagi setiap bunyi",
    body: `
      <p class="lede">Sebut perkataan dengan perlahan. Dengar setiap bunyi.</p>
      <p>Tolak satu cip ke dalam kotak bagi setiap bunyi yang anda dengar.</p>
      <p><b>${M.WORDS5[0].w}</b> ada ${M.WORDS5[0].sounds.length} bunyi: ${snd(M.WORDS5[0].sounds)}.</p>
      <p><b>${M.WORDS5[1].w}</b> ada ${M.WORDS5[1].sounds.length} bunyi: ${snd(M.WORDS5[1].sounds)}.</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "Kotak bunyi",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "26 huruf abjad, mengikut urutan.", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "Huruf yang sedang kita sebut.", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "Sehelai halaman dengan tiga baris perkataan.", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "Perkataan yang sedang kita baca sekarang.", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "Huruf besar, di baris atas.", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "Huruf kecil, bergerak ke atas menuju huruf besarnya.", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "Sebuah huruf besar dan huruf kecilnya.", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "Hujung -at kekal sama.", facts: () => [['ending', '-at']] },
  onset3: { text: "Huruf pertama mengubah perkataan itu.", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "Semua perkataan ini berima.", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: satu huruf bagi setiap bunyi.`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "Satu cip untuk setiap bunyi.", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: satu huruf bagi setiap bunyi.`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "Satu cip untuk setiap bunyi.", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};

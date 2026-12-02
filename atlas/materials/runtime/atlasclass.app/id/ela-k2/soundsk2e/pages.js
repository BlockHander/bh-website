// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Huruf dan bunyi", sub: "alfabet, tulisan cetak, dan bunyi dalam kata",
    body: `
      <p class="lede">Ada ${M.ABC.length} huruf dalam alfabet.</p>
      <p>Setiap huruf punya <b>nama</b>. Setiap huruf juga melambangkan sebuah <b>bunyi</b>. Kita menggabungkan bunyi-bunyi itu untuk membuat kata.</p>
      <p>Ucapkan huruf-hurufnya bersama ubin merah: a, b, c, terus sampai z.</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "Alfabet",
  },
  {
    kicker: "1.1 · Taman Kanak-kanak", title: "Cara kita membaca satu halaman", sub: "dari kiri ke kanan, dari atas ke bawah",
    body: `
      <p class="lede">Kita membaca dari <b>kiri ke kanan</b>.</p>
      <p>Di ujung baris, kita <b>turun</b> ke baris berikutnya. Lalu kita mulai lagi dari kiri.</p>
      <p>Ada <b>spasi</b> di antara dua kata. Halaman ini punya ${M.LINES1.length} baris dan ${M.WORDS1} kata.</p>
      <p>Garis merah menunjukkan kata yang sedang kita baca.</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "Membaca satu halaman",
  },
  {
    kicker: "1.2 · Taman Kanak-kanak", title: "Huruf besar dan huruf kecil", sub: "huruf kapital dan huruf kecil",
    body: `
      <p class="lede">Setiap huruf punya dua bentuk: huruf <b>kapital</b> dan huruf <b>kecil</b>.</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} adalah pasangan. Setiap pasangan punya nama dan bunyi yang sama.</p>
      <p>Lihat setiap huruf kecil bergerak ke bawah huruf kapitalnya.</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "Mencocokkan huruf kapital dan huruf kecil",
  },
  {
    kicker: "1.3 · Taman Kanak-kanak", title: "Kata-kata berima", sub: "bunyi akhir yang sama",
    body: `
      <p class="lede">Kata-kata <b>berima</b> jika berakhir dengan bunyi yang sama.</p>
      <p>Ubin biru berbunyi -at. Ubin itu tetap. Hanya huruf pertama yang berubah.</p>
      <p>${list(M.RHYMES3)}: semuanya berima.</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "Kata yang berakhiran -at",
  },
  {
    kicker: "1.4 · Taman Kanak-kanak", title: "Tepuk tiap bagian", sub: 'syllables',
    body: `
      <p class="lede">Ada kata yang punya satu bagian. Ada yang punya lebih banyak. Bagian-bagian itu disebut <b>suku kata</b>.</p>
      <p>Tepuk tangan satu kali untuk setiap bagian.</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "Menepuk suku kata",
  },
  {
    kicker: "1.5 · Taman Kanak-kanak dan kelas 1", title: "Bunyi dalam sebuah kata", sub: "satu keping untuk setiap bunyi",
    body: `
      <p class="lede">Ucapkan sebuah kata pelan-pelan. Dengarkan setiap bunyinya.</p>
      <p>Dorong satu keping ke dalam kotak untuk setiap bunyi yang kamu dengar.</p>
      <p><b>${M.WORDS5[0].w}</b> punya ${M.WORDS5[0].sounds.length} bunyi: ${snd(M.WORDS5[0].sounds)}.</p>
      <p><b>${M.WORDS5[1].w}</b> punya ${M.WORDS5[1].sounds.length} bunyi: ${snd(M.WORDS5[1].sounds)}.</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "Kotak bunyi",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "Ke-26 huruf alfabet, berurutan.", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "Huruf yang sedang kita ucapkan.", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "Satu halaman dengan tiga baris kata.", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "Kata yang sedang kita baca sekarang.", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "Huruf kapital, di baris atas.", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "Huruf kecil, bergerak naik ke huruf kapitalnya.", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "Sebuah huruf kapital dan huruf kecilnya.", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "Akhiran -at tetap sama.", facts: () => [['ending', '-at']] },
  onset3: { text: "Huruf pertama mengubah kata.", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "Semua kata ini berima.", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: satu huruf untuk setiap bunyi.`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "Satu keping untuk setiap bunyi.", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: satu huruf untuk setiap bunyi.`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "Satu keping untuk setiap bunyi.", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};

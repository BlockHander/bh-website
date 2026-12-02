// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Keperluan, kehendak, barangan dan perkhidmatan", sub: "wang, pilihan dan menyimpan",
    body: `
      <p class="lede">Orang membeli barang dengan <b>wang</b>.</p>
      <p>Di sini sebiji epal berharga ${$(M.PRICE0)}. Pembeli memberi penjual satu quarter. Penjual memberi pembeli sebiji epal.</p>
      <p>Harga ialah jumlah wang yang diperlukan untuk sesuatu. (Harga dalam bab ini hanyalah rekaan.)</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `Sebiji epal dengan harga ${$(M.PRICE0)}`,
  },
  {
    kicker: '5.1', title: "Keperluan dan kehendak", sub: "apa yang mesti kita ada, dan apa yang kita mahu",
    body: `
      <p class="lede"><b>Keperluan</b> ialah benda yang mesti kita ada untuk hidup.</p>
      <p>Makanan, air, pakaian dan rumah ialah keperluan.</p>
      <p class="lede"><b>Kehendak</b> ialah benda yang kita mahu ada. Kita boleh hidup tanpanya.</p>
      <p>Mainan dan permainan video ialah kehendak.</p>
      <p>Uruskan keperluan dahulu. Kemudian fikirkan tentang kehendak.</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "Mengasingkan keperluan dan kehendak",
  },
  {
    kicker: '5.2', title: "Barangan dan perkhidmatan", sub: "benda yang kita beli, dan kerja yang dilakukan untuk kita",
    body: `
      <p class="lede"><b>Barangan</b> ialah benda yang boleh anda sentuh dan gunakan. Roti, epal dan kasut ialah barangan.</p>
      <p class="lede"><b>Perkhidmatan</b> ialah kerja yang dilakukan oleh orang untuk anda. Mengecat pagar, memotong rambut dan mengajar ialah perkhidmatan.</p>
      <p><b>Pengeluar</b> membuat barangan atau memberi perkhidmatan. <b>Pengguna</b> membeli dan menggunakannya. Anda ialah pengguna!</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "Pembuat roti dan pelukis",
  },
  {
    kicker: '5.3', title: "Membuat pilihan", sub: "wang tidak cukup untuk semua benda",
    body: `
      <p class="lede">Kita tidak boleh mendapat semua yang kita mahu. Jadi kita mesti <b>memilih</b>.</p>
      <p>Saya ada ${$(M.HAVE3)}. Bola berharga ${$(M.BALL3)}. Buku berharga ${$(M.BOOK3)}.</p>
      <p>${$(M.HAVE3)} cukup untuk satu, bukan kedua-duanya. Jika saya membeli bola, saya melepaskan buku.</p>
      <p>Setiap pilihan bermakna melepaskan sesuatu.</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "Bola atau buku",
  },
  {
    kicker: '5.4', title: "Mendapat wang", sub: "orang bekerja untuk mendapat pendapatan",
    body: `
      <p class="lede">Orang <b>bekerja</b> untuk mendapat wang. Wang yang mereka dapat dipanggil <b>pendapatan</b>.</p>
      <p>Pekerja ini mengalihkan kotak ke dalam sebuah kedai. Bayarannya ialah ${$(M.PAY4)} bagi setiap kotak. Selepas ${M.BOXES4} kotak, pekerja itu telah mendapat ${$(M.BOXES4 * M.PAY4)}.</p>
      <p>Orang menggunakan pendapatan mereka untuk membeli keperluan dan kehendak.</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} kotak, ${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "Menyimpan", sub: "menyimpan wang untuk digunakan kemudian",
    body: `
      <p class="lede"><b>Menyimpan</b> ialah menyimpan wang untuk digunakan kemudian.</p>
      <p>Sebuah layang-layang berharga ${$(M.KITE5)}. Masukkan ${$(M.SAVE5)} ke dalam balang setiap minggu. Selepas ${M.WEEKS5} minggu ada ${$(M.KITE5)}: cukup untuk layang-layang itu.</p>
      <p>Orang juga menyimpan wang di <b>bank</b>. Bank menyimpan wang dengan selamat.</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "Menyimpan untuk layang-layang",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "Seorang penjual menjual epal.", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "Seorang pembeli membayar wang untuk barangan.", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "Epal ialah barangan.", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "Satu quarter.", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "Keperluan: kita mesti ada untuk hidup.", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "Kehendak: baik jika ada.", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "Pembuat roti ialah pengeluar barangan.", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "Roti ialah barangan.", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "Pelukis memberi perkhidmatan.", facts: s => [["papan dicat", `${M.painted2(s.c)}`]] },
  fence2: { text: "Mengecat pagar ialah perkhidmatan.", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "Dua benda yang saya mahu.", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "Pilihan saya.", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "Apa yang saya lepaskan.", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "Cukup untuk satu benda.", facts: () => [["Saya ada", $(M.HAVE3)], ["kedua-duanya berharga", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "Satu pekerjaan: mengalihkan kotak.", facts: s => [["kotak dialihkan", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "Pekerja itu mendapat pendapatan.", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `${$(M.PAY4)} bagi setiap kotak.`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "Sebuah balang untuk menyimpan.", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "Satu quarter setiap minggu.", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "Matlamat.", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "Bank menyimpan wang dengan selamat.", facts: () => [['money', "disimpan dengan selamat"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs

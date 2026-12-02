// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kebutuhan, keinginan, barang, dan jasa", sub: "uang, pilihan, dan menabung",
    body: `
      <p class="lede">Orang membeli barang dengan <b>uang</b>.</p>
      <p>Di sini sebuah apel harganya ${$(M.PRICE0)}. Pembeli memberi penjual satu koin quarter. Penjual memberi pembeli sebuah apel.</p>
      <p>Harga adalah berapa uang yang dibutuhkan untuk membeli sesuatu. (Harga dalam bab ini hanya rekaan.)</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `Sebuah apel seharga ${$(M.PRICE0)}`,
  },
  {
    kicker: '5.1', title: "Kebutuhan dan keinginan", sub: "apa yang harus kita miliki, dan apa yang kita inginkan",
    body: `
      <p class="lede"><b>Kebutuhan</b> adalah hal-hal yang harus kita miliki untuk hidup.</p>
      <p>Makanan, air, pakaian, dan rumah adalah kebutuhan.</p>
      <p class="lede"><b>Keinginan</b> adalah hal-hal yang ingin kita miliki. Kita bisa hidup tanpanya.</p>
      <p>Mainan dan video game adalah keinginan.</p>
      <p>Penuhi kebutuhan lebih dulu. Baru pikirkan keinginan.</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "Memilah kebutuhan dan keinginan",
  },
  {
    kicker: '5.2', title: "Barang dan jasa", sub: "hal-hal yang kita beli, dan pekerjaan yang dilakukan untuk kita",
    body: `
      <p class="lede"><b>Barang</b> adalah benda yang bisa kamu sentuh dan pakai. Roti, apel, dan sepatu adalah barang.</p>
      <p class="lede"><b>Jasa</b> adalah pekerjaan yang dilakukan orang untukmu. Mengecat pagar, memotong rambut, dan mengajar adalah jasa.</p>
      <p><b>Produsen</b> membuat barang atau memberi jasa. <b>Konsumen</b> membeli dan memakainya. Kamu adalah konsumen!</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "Pembuat roti dan pelukis",
  },
  {
    kicker: '5.3', title: "Membuat pilihan", sub: "uang tidak cukup untuk semuanya",
    body: `
      <p class="lede">Kita tidak bisa memiliki semua yang kita inginkan. Jadi kita harus <b>memilih</b>.</p>
      <p>Aku punya ${$(M.HAVE3)}. Bola harganya ${$(M.BALL3)}. Buku harganya ${$(M.BOOK3)}.</p>
      <p>${$(M.HAVE3)} cukup untuk satu, bukan keduanya. Kalau aku membeli bola, aku melepaskan buku.</p>
      <p>Setiap pilihan berarti melepaskan sesuatu.</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "Bola atau buku",
  },
  {
    kicker: '5.4', title: "Mendapatkan uang", sub: "orang bekerja untuk mendapatkan penghasilan",
    body: `
      <p class="lede">Orang <b>bekerja</b> untuk mendapatkan uang. Uang yang mereka dapatkan disebut <b>penghasilan</b>.</p>
      <p>Pekerja ini memindahkan kotak ke dalam toko. Bayarannya ${$(M.PAY4)} untuk setiap kotak. Setelah ${M.BOXES4} kotak, pekerja itu sudah mendapat ${$(M.BOXES4 * M.PAY4)}.</p>
      <p>Orang memakai penghasilannya untuk membeli kebutuhan dan keinginan.</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} kotak, ${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "Menabung", sub: "menyimpan uang untuk dipakai nanti",
    body: `
      <p class="lede">Untuk <b>menabung</b> berarti menyimpan uang untuk dipakai nanti.</p>
      <p>Sebuah layang-layang harganya ${$(M.KITE5)}. Masukkan ${$(M.SAVE5)} ke dalam toples setiap minggu. Setelah ${M.WEEKS5} minggu ada ${$(M.KITE5)}: cukup untuk membeli layang-layang.</p>
      <p>Orang juga menabung uang di <b>bank</b>. Bank menyimpan uang dengan aman.</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "Menabung untuk layang-layang",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "Seorang penjual menjual apel.", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "Seorang pembeli membayar uang untuk barang.", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "Apel adalah barang.", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "Satu koin quarter.", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "Kebutuhan: kita harus memilikinya untuk hidup.", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "Keinginan: menyenangkan untuk dimiliki.", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "Pembuat roti adalah produsen barang.", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "Roti adalah barang.", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "Pelukis memberi jasa.", facts: s => [["papan yang dicat", `${M.painted2(s.c)}`]] },
  fence2: { text: "Mengecat pagar adalah jasa.", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "Dua hal yang kuinginkan.", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "Pilihanku.", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "Apa yang kulepaskan.", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "Cukup untuk satu hal.", facts: () => [["Aku punya", $(M.HAVE3)], ["harga keduanya", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "Sebuah pekerjaan: memindahkan kotak.", facts: s => [["kotak yang dipindahkan", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "Pekerja itu mendapat penghasilan.", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `${$(M.PAY4)} untuk setiap kotak.`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "Sebuah toples untuk menabung.", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "Satu koin quarter setiap minggu.", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "Tujuannya.", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "Bank menyimpan uang dengan aman.", facts: () => [['money', "disimpan dengan aman"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs

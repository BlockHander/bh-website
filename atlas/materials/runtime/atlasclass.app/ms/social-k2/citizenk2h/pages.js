// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Menjadi warganegara yang baik", sub: "mengundi, pemimpin dan lambang",
    body: `
      <p class="lede"><b>Warganegara</b> ialah ahli sesebuah masyarakat atau negara.</p>
      <p>Warganegara yang baik mematuhi peraturan, membantu orang lain dan menjaga masyarakat mereka.</p>
      <p>Di banyak sekolah, bendera dinaikkan setiap pagi.</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "Bendera dinaikkan",
  },
  {
    kicker: '6.1', title: "Warganegara yang baik", sub: "jujur, adil, baik hati dan suka membantu",
    body: `
      <p class="lede">Warganegara yang baik mengambil berat tentang orang lain.</p>
      <ul class="rules">
        <li><b>Jujur:</b> bercakap benar.</li>
        <li><b>Adil:</b> bergilir-gilir dan berkongsi.</li>
        <li><b>Baik hati:</b> bantu orang yang memerlukan.</li>
        <li><b>Bertanggungjawab:</b> lakukan tugas anda, dan jaga barang.</li>
      </ul>
      <p>Seorang rakan sekelas menjatuhkan ${M.BOOKS1} buah buku. Seorang pembantu mengutipnya dan memulangkannya.</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "Menghulurkan bantuan",
  },
  {
    kicker: '6.2', title: "Mengundi", sub: "seorang satu undi",
    body: `
      <p class="lede">Apabila sekumpulan orang perlu memilih, mereka boleh <b>mengundi</b>.</p>
      <p>Setiap orang mendapat <b>satu</b> undi. Setiap undi bernilai sama.</p>
      <p>Kelas ini mengundi untuk haiwan peliharaan kelas: ${A} atau ${B}. ${M.VOTERS2} orang kanak-kanak mengundi. ${A} mendapat ${M.VOTES2[0]} undi. ${B} mendapat ${M.VOTES2[1]}.</p>
      <p>Pilihan yang mendapat undi paling banyak menang: ${M.CHOICES2[M.WINNER2]}.</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A} atau ${B}?`,
  },
  {
    kicker: '6.3', title: "Pemimpin dan kerajaan", sub: "bandar, negeri dan negara",
    body: `
      <p class="lede"><b>Kerajaan</b> ialah sekumpulan orang yang membuat undang-undang dan mentadbir sebuah bandar, negeri atau negara.</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b> mengetuai ${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}.</li>`).join('')}</ul>
      <p>Kerajaan juga memberi perkhidmatan: jalan, sekolah, taman dan bomba.</p>
      <p>Warganegara dewasa mengundi untuk memilih pemimpin ini.</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "Siapa memimpin di mana",
  },
  {
    kicker: '6.4', title: "Lambang negara kita", sub: "bendera, dan lain-lain",
    body: `
      <p class="lede"><b>Lambang</b> ialah sesuatu yang mewakili sesuatu yang lain.</p>
      <p>Bendera Amerika Syarikat mempunyai ${M.STRIPES4} jalur: ${M.RED4} merah dan ${M.WHITE4} putih. Jalur itu mewakili ${M.STRIPES4} tanah jajahan yang menjadi negeri pertama.</p>
      <p>Ia mempunyai ${M.STARS4} bintang putih pada latar biru: satu bintang untuk setiap satu daripada ${M.STARS4} negeri.</p>
      <p>Lambang lain: helang botak, Patung Liberty dan Liberty Bell.</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} jalur, ${M.STARS4} bintang`,
  },
  {
    kicker: '6.5', title: "Hari Kemerdekaan", sub: "hari lahir negara kita",
    body: `
      <p class="lede">Amerika Syarikat mempunyai hari lahir: <b>4 Julai</b>.</p>
      <p>Pada 4 Julai ${M.Y0}, pemimpin ${M.STRIPES4} tanah jajahan berkata mereka bebas daripada Great Britain. Mereka menulisnya dalam <b>Deklarasi Kemerdekaan</b>.</p>
      <p>Dari ${M.Y0} hingga ${M.Y1} ialah ${M.YEARS5} tahun. Pada ${M.Y1}, negara ini berusia ${M.YEARS5} tahun.</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} ke ${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "Sekolah kita.", facts: () => [['flag', "berkibar setiap hari"]] },
  pole0: { text: "Bendera dinaikkan pada tiang.", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "di titik tertinggi" : "menaik"]] },
  flag0: { text: "Bendera Amerika Syarikat.", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "Seorang rakan sekelas yang memerlukan bantuan.", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "Buku yang terjatuh.", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "dalam tangan" : "di atas lantai"]] },
  helper1: { text: "Warganegara yang baik membantu.", facts: () => [['is', "baik hati dan suka membantu"]] },
  votes2: { text: "Seorang satu undi.", facts: s => [["undi yang dibuang", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `Undi untuk ${A}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `Undi untuk ${B}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "Datuk bandar mengetuai sebuah pekan atau bandar raya.", facts: () => [["bekerja di", M.LEVELS3[0][2]]] },
  state3: { text: "Gabenor mengetuai sebuah negeri.", facts: () => [["bekerja di", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "Presiden mengetuai negara.", facts: () => [["bekerja di", "White House"]] },
  pin3: { text: "Pemimpin yang disebut sekarang.", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "Jalur untuk 13 tanah jajahan; bintang untuk 50 negeri.", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `Dari ${M.Y0} hingga ${M.Y1}.`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "Deklarasi Kemerdekaan.", facts: () => [['adopted', `4 Julai ${M.Y0}`]] },
  now5: { text: "Tahun sejak 1776.", facts: s => [['year', `${M.year5(s.c)}`], ["tahun sejak", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs

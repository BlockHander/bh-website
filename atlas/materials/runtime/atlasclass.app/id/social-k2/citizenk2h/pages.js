// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Menjadi warga negara yang baik", sub: "memilih, pemimpin, dan lambang",
    body: `
      <p class="lede"><b>Warga negara</b> adalah anggota sebuah masyarakat atau sebuah negara.</p>
      <p>Warga negara yang baik menaati aturan, membantu orang lain, dan menjaga lingkungannya.</p>
      <p>Di banyak sekolah, bendera dikibarkan setiap pagi.</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "Bendera dikibarkan",
  },
  {
    kicker: '6.1', title: "Warga negara yang baik", sub: "jujur, adil, baik hati, dan suka menolong",
    body: `
      <p class="lede">Warga negara yang baik peduli pada orang lain.</p>
      <ul class="rules">
        <li><b>Jujur:</b> berkata yang sebenarnya.</li>
        <li><b>Adil:</b> bergiliran dan berbagi.</li>
        <li><b>Baik hati:</b> menolong orang yang membutuhkan.</li>
        <li><b>Bertanggung jawab:</b> mengerjakan tugasmu, dan merawat barang-barang.</li>
      </ul>
      <p>Seorang teman sekelas menjatuhkan ${M.BOOKS1} buku. Seorang penolong memungutnya dan mengembalikannya.</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "Mengulurkan tangan",
  },
  {
    kicker: '6.2', title: "Memilih", sub: "satu orang, satu suara",
    body: `
      <p class="lede">Ketika sebuah kelompok harus memilih, orang bisa <b>memberi suara</b>.</p>
      <p>Setiap orang mendapat <b>satu</b> suara. Setiap suara bernilai sama.</p>
      <p>Kelas ini memilih hewan peliharaan kelas: ${A} atau ${B}. ${M.VOTERS2} anak memberi suara. ${A} mendapat ${M.VOTES2[0]} suara. ${B} mendapat ${M.VOTES2[1]}.</p>
      <p>Pilihan dengan suara terbanyak menang: ${M.CHOICES2[M.WINNER2]}.</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A} atau ${B}?`,
  },
  {
    kicker: '6.3', title: "Pemimpin dan pemerintah", sub: "kota, negara bagian, dan negara",
    body: `
      <p class="lede"><b>Pemerintah</b> adalah sekelompok orang yang membuat hukum dan mengatur sebuah kota, negara bagian, atau negara.</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b> memimpin ${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}.</li>`).join('')}</ul>
      <p>Pemerintah juga memberi layanan: jalan, sekolah, taman, dan pemadam kebakaran.</p>
      <p>Warga negara dewasa memberi suara untuk memilih para pemimpin ini.</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "Siapa memimpin di mana",
  },
  {
    kicker: '6.4', title: "Lambang negara kita", sub: "bendera, dan lainnya",
    body: `
      <p class="lede"><b>Lambang</b> adalah sesuatu yang mewakili hal lain.</p>
      <p>Bendera Amerika Serikat memiliki ${M.STRIPES4} garis: ${M.RED4} merah dan ${M.WHITE4} putih. Garis-garis itu mewakili ${M.STRIPES4} koloni yang menjadi negara bagian pertama.</p>
      <p>Bendera itu memiliki ${M.STARS4} bintang putih di atas warna biru: satu untuk setiap ${M.STARS4} negara bagian.</p>
      <p>Lambang lainnya: elang botak, Patung Liberty, dan Liberty Bell.</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} garis, ${M.STARS4} bintang`,
  },
  {
    kicker: '6.5', title: "Hari Kemerdekaan", sub: "hari ulang tahun negara kita",
    body: `
      <p class="lede">Amerika Serikat punya hari ulang tahun: <b>4 Juli</b>.</p>
      <p>Pada 4 Juli ${M.Y0}, para pemimpin ${M.STRIPES4} koloni menyatakan bahwa mereka bebas dari Inggris Raya. Mereka menuliskannya dalam <b>Deklarasi Kemerdekaan</b>.</p>
      <p>Dari ${M.Y0} sampai ${M.Y1} adalah ${M.YEARS5} tahun. Pada ${M.Y1}, negara ini berusia ${M.YEARS5} tahun.</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} ke ${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "Sekolah kita.", facts: () => [['flag', "berkibar setiap hari"]] },
  pole0: { text: "Bendera naik ke tiang.", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "di puncak" : "naik"]] },
  flag0: { text: "Bendera Amerika Serikat.", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "Teman sekelas yang butuh bantuan.", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "Buku-buku yang jatuh.", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "di tangan" : "di lantai"]] },
  helper1: { text: "Warga negara yang baik menolong.", facts: () => [['is', "baik hati dan suka menolong"]] },
  votes2: { text: "Satu suara untuk setiap orang.", facts: s => [["suara yang diberikan", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `Suara untuk ${A}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `Suara untuk ${B}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "Wali kota memimpin sebuah kota kecil atau kota besar.", facts: () => [["bekerja di", M.LEVELS3[0][2]]] },
  state3: { text: "Gubernur memimpin sebuah negara bagian.", facts: () => [["bekerja di", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "Presiden memimpin negara.", facts: () => [["bekerja di", "White House"]] },
  pin3: { text: "Pemimpin yang disebut sekarang.", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "Garis untuk 13 koloni; bintang untuk 50 negara bagian.", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `Dari ${M.Y0} sampai ${M.Y1}.`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "Deklarasi Kemerdekaan.", facts: () => [['adopted', `4 Juli ${M.Y0}`]] },
  now5: { text: "Tahun-tahun sejak 1776.", facts: s => [['year', `${M.year5(s.c)}`], ["tahun sejak", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Gelombang dan informasi", sub: "riak, pola, dan sandi",
    body: `
      <p class="lede"><b>Gelombang</b> adalah pola yang bergerak. Gelombang membawa energi dari satu tempat ke tempat lain, dan pola dapat membawa pesan.</p>
      <p>Pada gambar, gelombang berjalan di atas air dari kiri ke kanan. Pelampung merah mengikutinya: naik melewati setiap puncak, turun ke dalam setiap lembah.</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "Gelombang di atas air",
  },
  {
    kicker: "5.1 · Kelas 4", title: "Bagian-bagian gelombang", sub: "puncak, lembah, amplitudo, dan panjang gelombang",
    body: `
      <p class="lede">Gelombang air memiliki pola teratur berupa tempat tinggi dan tempat rendah.</p>
      <ul class="rules">
        <li><b>Puncak</b> adalah titik tertinggi. <b>Lembah</b> adalah titik terendah.</li>
        <li><b>Amplitudo</b> adalah setinggi apa puncak naik di atas permukaan air yang tenang. Di sini besarnya ${M.AMP} m (ukuran rekaan).</li>
        <li><b>Panjang gelombang</b> adalah jarak dari satu puncak ke puncak berikutnya. Di sini besarnya ${M.LAMBDA} m.</li>
      </ul>
      <p>Sebuah puncak baru sampai ke pelampung setiap ${M.PERIOD} detik. Dalam ${M.RUN} detik, ${M.CRESTS} puncak lewat.</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "Amplitudo dan panjang gelombang",
  },
  {
    kicker: "5.2 · Kelas 4", title: "Gelombang menggerakkan benda", sub: "energinya yang merambat; airnya tetap",
    body: `
      <p class="lede">Perhatikan pelampung merah. Pelampung itu naik turun, tetapi tetap berada di tempat yang sama.</p>
      <p>Gelombang bergerak melintasi air, tetapi air itu sendiri tidak ikut berpindah. Yang dibawa gelombang adalah <b>energi</b>. Energi itu mengangkat pelampung ke atas dan membiarkannya jatuh kembali.</p>
      <p>Gelombang yang mencapai pantai dapat memindahkan pasir dan menjatuhkan benda. Itulah energi yang dibawanya dari tempat yang jauh.</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "Pelampung yang naik turun di tempat",
  },
  {
    kicker: '5.3 · Grade 4', title: "Gelombang lebih besar, energi lebih banyak", sub: "amplitudo, dan bunyi sebagai gelombang",
    body: `
      <p class="lede">Gelombang dengan amplitudo lebih besar membawa lebih banyak energi.</p>
      <p>Dua gelombang pada gambar memiliki panjang gelombang yang sama. Amplitudo gelombang besar adalah ${M.BIG} m, ${M.TIMES} kali amplitudo gelombang kecil yang ${M.SMALL} m (ukuran rekaan). Gelombang besar mengangkat pelampungnya ${M.TIMES} kali lebih tinggi.</p>
      <p><b>Bunyi</b> juga gelombang. Kulit gendang <b>bergetar</b>, bergerak maju mundur sangat cepat. Kulit gendang mendorong udara, dan gelombangnya merambat melalui udara sampai ke telingamu. Pukul gendang lebih keras, dan getaran yang lebih besar menghasilkan bunyi yang lebih keras.</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "Gelombang kecil dan gelombang besar",
  },
  {
    kicker: '5.4 · Grade 4', title: "Pola membawa pesan", sub: "Sandi Morse",
    body: `
      <p class="lede">Sebuah pola dapat membawa pesan. Dalam <b>sandi Morse</b>, setiap huruf adalah pola isyarat pendek (titik) dan isyarat panjang (garis).</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>Lampu berkedip <b>${M.WORD}</b>, seruan minta tolong: ${M.marks.map(code).join('  ')}. Satu garis berlangsung ${M.DASH} kali selama satu titik, dan jeda yang lebih panjang ada di antara huruf.</p>
      <p>Pola yang sama dapat dikirim dengan bunyi, seperti bunyi bip atau tabuhan gendang, atau dengan cahaya, seperti kedipan dari sebuah kapal.</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "SOS dalam kedipan",
  },
  {
    kicker: '5.5 · Grade 4', title: "Sandi angka 1 dan 0", sub: "bagaimana komputer mengirim gambar",
    body: `
      <p class="lede">Komputer dan telepon pintar mengirim kata, bunyi, dan gambar sebagai pola dari hanya dua isyarat: hidup dan mati, ditulis <b>1</b> dan <b>0</b>. Ini adalah sandi <b>digital</b>.</p>
      <p>Gambar itu berupa kisi dengan ${M.COLS} kali ${M.ROWS} kotak. Setiap kotak dikirim sebagai satu angka: 1 berarti berwarna, 0 berarti kosong. Kotak-kotak itu tiba satu per satu, baris demi baris, dan gambar hati pun muncul.</p>
      <p>Sandi itu memiliki ${M.CELLS} angka, dan ${M.ONES} di antaranya adalah angka 1. Foto sungguhan bekerja dengan cara yang sama, dengan jutaan kotak.</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "Sebuah hati, kotak demi kotak",
  },
];

export const PLATES = {
  water1: { text: "Permukaan air. Pola puncak dan lembah bergerak ke kanan.", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "Permukaan tenang: tempat air berada ketika tidak ada gelombang.", facts: () => [] },
  float1: { text: "Sebuah pelampung. Pelampung naik turun di satu tempat saat gelombang lewat.", facts: s => [["tinggi saat ini", `${M.height(0, s.c).toFixed(1)} m`], ["puncak yang lewat", String(M.passed(s.c))]] },
  amp1: { text: "Amplitudo: dari permukaan tenang naik ke sebuah puncak.", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "Panjang gelombang: dari satu puncak ke puncak berikutnya.", facts: () => [['wavelength', `${M.LAMBDA} m`], ["sebuah puncak lewat setiap", `${M.PERIOD} s`]] },
  small3: { text: "Gelombang kecil. Gelombang ini hanya mengangkat pelampungnya sedikit.", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "Gelombang besar, dengan panjang gelombang yang sama. Gelombang ini membawa lebih banyak energi.", facts: () => [['amplitude', `${M.BIG} m`], ["kali gelombang kecil", String(M.TIMES)]] },
  lamp4: { text: "Lampu isyarat. Kedipan pendek adalah titik dan kedipan panjang adalah garis.", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `Pesan ${M.WORD}, satu tanda untuk setiap kedipan. Tanda merah sedang dikirim.`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "Gambar: kisi kotak-kotak, dikirim satu per satu.", facts: s => [["kotak yang diterima", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "Angka 1: kotak berwarna yang membentuk hati.", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "Angka 0: kotak kosong di sekeliling hati.", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};

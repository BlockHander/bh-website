// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Corak, imbangan dan melihat seni", sub: "bagaimana artis menyusun sesebuah gambar, dan bagaimana kita membincangkannya",
    body: `
      <p class="lede">Artis memilih tempat setiap benda. Mereka mengulang sesetengah benda, mengimbangi yang lain, dan menjadikan satu benda menonjol.</p>
      <p>Di sini sebuah <b>corak</b> membesar: bulatan, segi empat sama, bulatan, segi empat sama. Bahagian yang terbaharu berwarna merah.</p>
      <p>Bab ini tentang corak, imbangan dan penekanan, kemudian tentang cara melihat sesebuah karya seni dan membincangkannya.</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "Sebuah corak, bahagian demi bahagian",
  },
  {
    kicker: "4.1 · Gred K–2", title: "Corak", sub: "sesuatu yang berulang",
    body: `
      <p class="lede">Sesebuah <b>corak</b> ialah sesuatu yang berulang: satu rupa, satu warna atau satu garis, berulang kali.</p>
      <p>Bahagian yang berulang ialah <b>unit</b>. Kurungan biru menunjukkannya.</p>
      <ul class="rules">
        <li><b>AB:</b> ${shapes('AB')}, kemudian sekali lagi.</li>
        <li><b>ABB:</b> ${shapes('ABB')}, kemudian sekali lagi.</li>
        <li><b>ABC:</b> ${shapes('ABC')}, kemudian sekali lagi.</li>
      </ul>
      <p>Untuk mencari apa yang seterusnya, cari unitnya. Apabila ia tamat, ia bermula semula. Maka setiap baris diteruskan dengan ${M.SHAPE_OF.A}.</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "Tiga corak dan apa yang seterusnya",
  },
  {
    kicker: "4.2 · Gred 1–3", title: "Simetri", sub: "dua separuh yang sepadan",
    body: `
      <p class="lede">Sesuatu mempunyai <b>simetri</b> apabila satu separuh ialah cermin bagi separuh yang lain.</p>
      <p>Lipat pada <b>garis simetri</b> dan kedua-dua separuh itu muat dengan tepat. Rama-rama, muka dan daun hampir simetri.</p>
      <p>Perhatikan sayap merah itu terbuka. Ia mempunyai bentuk dan bintik yang sama seperti sayap biru, tetapi diterbalikkan.</p>
      <p>Sebuah gambar dengan separuh yang sepadan mempunyai <b>imbangan simetri</b>. Ia terasa tenang dan mantap.</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "Sebuah sayap terbuka untuk sepadan",
  },
  {
    kicker: "4.3 · Gred 3–5", title: "Imbangan tak simetri dan imbangan jejari", sub: "imbangan tanpa separuh yang sepadan",
    body: `
      <p class="lede">Sebuah gambar boleh terasa seimbang walaupun kedua-dua separuhnya berbeza.</p>
      <p><b>Imbangan tak simetri</b> berfungsi seperti jungkat-jungkit. Sesuatu yang besar berhampiran tengah boleh mengimbangi sesuatu yang kecil yang jauh. Di sini blok besar itu berat ${M.BIG.w} dan terletak ${M.BIG.d} langkah dari tengah. Blok kecil itu berat ${M.SMALL.w}. Ia seimbang apabila ia meluncur ${M.BALANCE_D} langkah keluar.</p>
      <p><b>Imbangan jejari</b> merebak keluar dari pusat, seperti jejari roda atau kelopak bunga. Di sini ${M.PETALS} kelopak yang sepadan mengelilingi satu pusat.</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "Sebuah jungkat-jungkit dan sekuntum bunga",
  },
  {
    kicker: "4.4 · Gred 3–5", title: "Penekanan", sub: "tempat mata anda pergi dahulu",
    body: `
      <p class="lede"><b>Penekanan</b> menjadikan satu bahagian karya seni menonjol. Bahagian itu ialah <b>titik fokus</b>.</p>
      <p>Di sini ${M.GRID[0] * M.GRID[1]} cakera sama. Kemudian satu bertukar warna dan membesar. Mata anda terus menuju kepadanya.</p>
      <p>Artis membuat titik fokus dengan menjadikan satu benda <b>berbeza</b>: warna yang lebih terang, saiz yang lebih besar, rupa yang berbeza, atau tempat yang dituju oleh garis.</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "Satu yang berbeza",
  },
  {
    kicker: "4.5 · Gred K–5", title: "Melihat seni", sub: "memerihal, menganalisis, mentafsir, menilai",
    body: `
      <p class="lede">Membincangkan seni memerlukan ${M.STEPS.length} langkah, satu demi satu.</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>Perihalkan</b> hanya apa yang boleh dilihat oleh sesiapa sahaja: bulatan merah, dua bukit biru, sebuah rumah kecil. <b>Analisis</b> bagaimana bahagian-bahagian disusun: matahari tinggi di sebelah kanan, bukit-bukit itu bertindih. <b>Tafsirkan</b> maksudnya atau perasaannya: pagi yang tenang di kampung.</p>
      <p>Akhir sekali, <b>nilaikan</b>, dan berikan sebab daripada karya itu sendiri: “Ia terasa tenang kerana rupanya mudah dan garisnya kebanyakannya mendatar.”</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "Empat langkah melihat",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "Sebuah corak: unit yang sama berulang-ulang.", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "bulatan, segi empat sama"]] },
  units: { text: "Unit berulang bagi setiap baris.", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "Apabila unit tamat, ia bermula semula.", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `Corak ${u}, ditunjukkan ${M.REPEATS} kali.`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "Satu separuh daripada rupa yang simetri.", facts: () => [['spots', '2']] },
  mirror: { text: "Separuh yang sama, diterbalikkan melintasi garis.", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "Garis simetri: lipat di sini.", facts: () => [['halves', '2']] },
  seesaw: { text: "Mendatar apabila kedua-dua sisi seimbang.", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "condong ke kiri"]] },
  big: { text: "Berat, dekat dengan tengah.", facts: () => [['weight', `${M.BIG.w}`], ["langkah keluar", `${M.BIG.d}`]] },
  small: { text: "Ringan, lebih jauh.", facts: s => [['weight', `${M.SMALL.w}`], ["langkah keluar", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "Bahagian disusun mengelilingi pusat.", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "Banyak yang serupa: tiada yang menonjol.", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "Berbeza warna dan saiz: titik fokus.", facts: () => [["berbeza oleh", "warna, saiz"]] },
  artwork: { text: "Sebuah landskap untuk dilihat.", facts: () => [['parts', "bukit, rumah, matahari"]] },
  steps: { text: "Perihal, analisis, tafsir, nilai.", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};

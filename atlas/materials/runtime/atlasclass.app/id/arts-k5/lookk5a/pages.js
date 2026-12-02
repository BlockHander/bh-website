// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Pola, keseimbangan, dan mengamati karya seni", sub: "bagaimana seniman menata sebuah gambar, dan bagaimana kita membicarakannya",
    body: `
      <p class="lede">Seniman memilih di mana benda-benda diletakkan. Mereka mengulang sebagian, menyeimbangkan sebagian lain, dan membuat satu benda menonjol.</p>
      <p>Di sini sebuah <b>pola</b> bertambah: lingkaran, persegi, lingkaran, persegi. Bagian yang terbaru berwarna merah.</p>
      <p>Bab ini membahas pola, keseimbangan, dan penekanan, lalu cara memandang sebuah karya seni dan membicarakannya.</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "Sebuah pola, bagian demi bagian",
  },
  {
    kicker: "4.1 · Kelas K–2", title: "Pola", sub: "sesuatu yang berulang",
    body: `
      <p class="lede"><b>Pola</b> adalah sesuatu yang berulang: sebuah bentuk, warna, atau garis, berulang-ulang.</p>
      <p>Bagian yang berulang disebut <b>unit</b>. Kurung biru menunjukkannya.</p>
      <ul class="rules">
        <li><b>AB:</b> ${shapes('AB')}, lalu diulang.</li>
        <li><b>ABB:</b> ${shapes('ABB')}, lalu diulang.</li>
        <li><b>ABC:</b> ${shapes('ABC')}, lalu diulang.</li>
      </ul>
      <p>Untuk mencari apa yang berikutnya, temukan unitnya. Ketika unit berakhir, ia mulai lagi. Jadi setiap baris dilanjutkan dengan ${M.SHAPE_OF.A}.</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "Tiga pola dan apa yang berikutnya",
  },
  {
    kicker: "4.2 · Kelas 1–3", title: "Simetri", sub: "dua belahan yang sama",
    body: `
      <p class="lede">Sesuatu punya <b>simetri</b> ketika satu belahannya adalah bayangan cermin dari belahan lainnya.</p>
      <p>Lipat pada <b>garis simetri</b> dan kedua belahannya pas tepat. Kupu-kupu, wajah, dan daun mendekati simetris.</p>
      <p>Perhatikan sayap merah itu terbuka. Bentuknya sama dan bintik-bintiknya sama dengan sayap biru, hanya dibalik.</p>
      <p>Gambar dengan belahan yang sama punya <b>keseimbangan simetris</b>. Kesannya tenang dan mantap.</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "Sebuah sayap terbuka untuk menyamai",
  },
  {
    kicker: "4.3 · Kelas 3–5", title: "Keseimbangan asimetris dan radial", sub: "keseimbangan tanpa belahan yang sama",
    body: `
      <p class="lede">Sebuah gambar bisa terasa seimbang meskipun kedua belahannya berbeda.</p>
      <p><b>Keseimbangan asimetris</b> bekerja seperti jungkat-jungkit. Benda besar yang dekat tengah bisa menyeimbangkan benda kecil yang jauh. Di sini balok besar berbobot ${M.BIG.w} dan berada ${M.BIG.d} langkah dari tengah. Balok kecil berbobot ${M.SMALL.w}. Ia seimbang ketika bergeser ${M.BALANCE_D} langkah keluar.</p>
      <p><b>Keseimbangan radial</b> menyebar dari sebuah pusat, seperti jari-jari roda atau kelopak bunga. Di sini ${M.PETALS} kelopak yang sama mengelilingi satu pusat.</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "Sebuah jungkat-jungkit dan sekuntum bunga",
  },
  {
    kicker: "4.4 · Kelas 3–5", title: "Penekanan", sub: "tempat yang pertama kali dilihat matamu",
    body: `
      <p class="lede"><b>Penekanan</b> membuat satu bagian karya seni menonjol. Bagian itu disebut <b>titik fokus</b>.</p>
      <p>Di sini ${M.GRID[0] * M.GRID[1]} cakram tampak sama. Lalu satu berubah warna dan membesar. Matamu langsung tertuju padanya.</p>
      <p>Seniman membuat titik fokus dengan membuat satu benda <b>berbeda</b>: warna yang lebih cerah, ukuran yang lebih besar, bentuk yang berbeda, atau tempat yang dituju oleh garis-garis.</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "Satu yang berbeda",
  },
  {
    kicker: "4.5 · Kelas K–5", title: "Melihat seni", sub: "menggambarkan, menganalisis, menafsirkan, menilai",
    body: `
      <p class="lede">Membicarakan seni membutuhkan ${M.STEPS.length} langkah, satu per satu.</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>Gambarkan</b> hanya apa yang bisa dilihat siapa pun: lingkaran merah, dua bukit biru, sebuah rumah kecil. <b>Analisis</b> bagaimana bagian-bagiannya ditata: matahari berada tinggi di kanan, bukit-bukitnya saling menutupi. <b>Tafsirkan</b> apa artinya atau bagaimana rasanya: pagi yang tenang di pedesaan.</p>
      <p>Terakhir, <b>nilai</b>, dan berikan alasan dari karya itu sendiri: “Karya ini terasa tenang karena bentuknya sederhana dan garisnya kebanyakan mendatar.”</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "Empat langkah melihat",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "Sebuah pola: unit yang sama berulang-ulang.", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "lingkaran, persegi"]] },
  units: { text: "Unit berulang pada setiap baris.", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "Ketika unit berakhir, ia mulai lagi.", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `Pola ${u}, ditampilkan ${M.REPEATS} kali.`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "Satu belahan dari sebuah bangun simetris.", facts: () => [['spots', '2']] },
  mirror: { text: "Belahan yang sama, dibalik melewati garis.", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "Garis simetri: lipat di sini.", facts: () => [['halves', '2']] },
  seesaw: { text: "Mendatar ketika kedua sisi seimbang.", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "condong ke kiri"]] },
  big: { text: "Berat, dekat tengah.", facts: () => [['weight', `${M.BIG.w}`], ["langkah-langkah keluar", `${M.BIG.d}`]] },
  small: { text: "Ringan, lebih jauh dari tengah.", facts: s => [['weight', `${M.SMALL.w}`], ["langkah-langkah keluar", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "Bagian-bagian ditata mengelilingi sebuah pusat.", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "Banyak yang sama: tidak ada yang menonjol.", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "Berbeda warna dan ukuran: titik fokus.", facts: () => [["berbeda oleh", "warna, ukuran"]] },
  artwork: { text: "Sebuah lanskap untuk dilihat.", facts: () => [['parts', "bukit, rumah, matahari"]] },
  steps: { text: "Gambarkan, analisis, tafsirkan, nilai.", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};

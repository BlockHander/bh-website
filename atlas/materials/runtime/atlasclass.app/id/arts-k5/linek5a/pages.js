// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Garis dan bangun", sub: "goresan pertama yang dibuat seorang seniman",
    body: `
      <p class="lede"><b>Garis</b> adalah jejak yang ditinggalkan sebuah titik yang bergerak.</p>
      <p>Letakkan pensilmu di atas kertas lalu gerakkan. Ujung pensil itu berjalan-jalan. Tempat yang dilaluinya adalah sebuah garis.</p>
      <p>Seniman memakai garis untuk menggambar tepi, membuat bangun, dan menunjukkan perasaan. Setiap gambar dimulai dari sini.</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "Sebuah titik berjalan-jalan",
  },
  {
    kicker: "1.1 · Kelas K–2", title: "Jenis-jenis garis", sub: "lurus, lengkung, zigzag, bergelombang, spiral, putus-putus",
    body: `
      <p class="lede">Garis bisa berbagai jenis. Ini ada ${M.KINDS.length}.</p>
      <ul class="rules">
        <li>Garis <b>lurus</b> tidak pernah membelok.</li>
        <li>Garis <b>lengkung</b> membelok dengan mulus.</li>
        <li>Garis <b>zigzag</b> punya sudut-sudut tajam.</li>
        <li>Garis <b>bergelombang</b> melengkung naik dan turun, berulang-ulang.</li>
        <li><b>Spiral</b> menggulung mengelilingi sebuah pusat.</li>
        <li>Garis <b>putus-putus</b> berhenti lalu mulai lagi.</li>
      </ul>
      <p>Garis juga bisa tebal atau tipis, panjang atau pendek. Cobalah menggambar setiap jenisnya.</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "Enam jenis garis",
  },
  {
    kicker: "1.2 · Kelas 1–3", title: "Garis yang punya perasaan", sub: "arah sebuah garis mengubah kesan yang ditimbulkannya",
    body: `
      <p class="lede">Arah sebuah garis bisa memberi perasaan pada sebuah gambar.</p>
      <p>Garis <b>mendatar</b> berbaring, seperti tanah atau danau yang tenang. Kesannya tenang dan beristirahat.</p>
      <p>Garis <b>tegak</b> berdiri, seperti pohon dan gedung tinggi. Kesannya tinggi dan kuat.</p>
      <p>Garis <b>miring</b> condong. Tampaknya ia bisa terguling atau berlari, jadi kesannya bergerak dan sibuk.</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "Mendatar, tegak, miring",
  },
  {
    kicker: "1.3 · Kelas K–2", title: "Garis membentuk bangun", sub: "garis yang menutup membentuk sebuah bangun",
    body: `
      <p class="lede">Ketika sebuah garis kembali ke tempat ia mulai, ia membentuk sebuah <b>bangun</b>.</p>
      <p>Bangun itu datar. Ia punya tinggi dan lebar. Ia punya bagian dalam dan bagian luar.</p>
      <p>Di sini sebuah garis menutup ${M.SHAPES.length} kali: sebuah ${list(M.SHAPES.map(s => s[0]))}.</p>
      <p>Lingkaran tidak punya sisi lurus. Segitiga punya ${M.SHAPES[2][1]}. Persegi dan persegi panjang masing-masing punya ${M.SHAPES[1][1]}.</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "Empat garis yang menutup",
  },
  {
    kicker: "1.4 · Kelas 2–4", title: "Bangun geometris dan bangun organik", sub: "bangun yang terukur dan bangun yang bebas",
    body: `
      <p class="lede">Bangun terbagi menjadi dua keluarga besar.</p>
      <p>Bangun <b>geometris</b> itu tepat dan teratur, seperti ${list(M.GEOMETRIC)}. Kamu bisa membuatnya dengan penggaris atau jangka.</p>
      <p>Bangun <b>organik</b> itu bebas dan tidak teratur, seperti ${list(M.ORGANIC)}. Inilah bangun yang kita temukan di alam.</p>
      <p>Banyak karya seni memakai keduanya. Gambar kota mungkin penuh bangun geometris; gambar kebun, penuh bangun organik.</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "Dua keluarga bangun",
  },
  {
    kicker: "1.5 · Kelas 3–5", title: "Garis kontur", sub: "menggambar tepi sebuah benda",
    body: `
      <p class="lede"><b>Garis kontur</b> mengikuti tepi sebuah benda.</p>
      <p>Untuk menggambar kontur, lihatlah tepi bendanya. Gerakkan matamu perlahan menyusurinya. Biarkan pensilmu bergerak dengan cara yang sama, dengan kecepatan yang sama.</p>
      <p>Lihatlah bendanya lebih banyak daripada kertasnya. Garisnya mungkin bergoyang. Tidak apa-apa: gambar kontur menunjukkan seberapa teliti kamu melihat.</p>
      <p>Garis di bagian dalam, seperti lipatan lengan baju, juga bisa menjadi kontur.</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "Mengikuti tepi sebuah vas",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `Sebuah garis ${k}.`, facts: () => [['kind', k], ["salah satu dari", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "Kertas: ruang tempat sebuah gambar dibuat.", facts: () => [['shape', 'rectangle']] },
  walk: { text: "Jalur yang sudah dilalui titik sejauh ini.", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "Sebuah titik yang bergerak. Tempat yang dilaluinya adalah garis.", facts: () => [['makes', "sebuah garis"]] },
  page1: { text: "Enam garis, satu di bawah yang lain.", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "Berbaring, seperti tanah.", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "Berdiri, seperti pohon.", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "Condong, seolah hampir terguling atau berlari.", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "Empat garis yang menutup.", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `Sebuah ${k}: garis yang menutup.`, facts: () => [["sisi lurus", `${n}`]] }])),
  geometric: { text: "Bangun yang tepat, dibuat dengan mengukur.", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "Bangun yang bebas, seperti yang ada di alam.", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "Tepi bangun organik melengkung dan membelok.", facts: () => [["sisi lurus", '0']] },
  vase: { text: "Benda yang sedang digambar.", facts: () => [['form', "sebuah benda tiga dimensi"]] },
  eye: { text: "Lihat tepinya, perlahan-lahan.", facts: () => [["lihat", "objek"]] },
  drawing: { text: "Satu garis yang mengikuti tepi.", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Bentuk, ruang, dan tekstur", sub: "bentuk yang memenuhi ruang, dan bagaimana benda terasa",
    body: `
      <p class="lede">Bangun datar itu pipih. <b>Bentuk</b> tiga dimensi memenuhi ruang.</p>
      <p>Perhatikan lingkaran itu. Ia menjadi tebal dan bulat lalu menjadi <b>bola</b>, seperti bola mainan. Persegi tumbuh menjadi <b>kubus</b>, seperti sebuah balok.</p>
      <p>Dalam bab ini: bentuk tiga dimensi, patung, ruang di sekitar benda, cara menunjukkan dekat dan jauh pada kertas datar, dan tekstur, yaitu bagaimana permukaan terasa.</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "Dari bangun datar ke bangun ruang",
  },
  {
    kicker: "3.1 · Kelas K–2", title: "Bangun datar dan bangun ruang", sub: "pipih, atau memenuhi ruang",
    body: `
      <p class="lede"><b>Bangun datar</b> punya ${M.SHAPE_DIMS} dimensi: tinggi dan lebar. <b>Bangun ruang</b> punya ${M.FORM_DIMS}: tinggi, lebar, dan <b>kedalaman</b>.</p>
      <p>Kamu bisa menggambar bangun datar di kertas. Kamu bisa memegang bangun ruang di tanganmu dan memutarnya.</p>
      <p>Setiap bangun datar di atas cocok dengan bangun ruang di bawahnya: ${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}.</p>
      <p>Lihat sebuah kerucut dari samping dan kamu melihat segitiga. Lihat sebuah kaleng dari samping dan kamu melihat persegi panjang.</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "Bangun datar dan bangun ruangnya",
  },
  {
    kicker: "3.2 · Kelas 1–3", title: "Patung", sub: "karya seni yang dibuat dari bentuk tiga dimensi",
    body: `
      <p class="lede"><b>Patung</b> adalah karya seni yang dibuat dari bentuk tiga dimensi. Patung bisa dipahat, dirakit, atau dibentuk dari tanah liat.</p>
      <p>Patung <b>bulat</b> berdiri bebas. Kamu bisa berjalan mengelilinginya, dan ia tampak berbeda dari setiap sisi. Patung ini menumpuk ${list(M.ROUND)}.</p>
      <p><b>Relief</b> menonjol dari latar yang datar, seperti gambar pada uang logam. Kamu kebanyakan melihatnya dari depan.</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "Patung bulat dan relief",
  },
  {
    kicker: "3.3 · Kelas 2–4", title: "Ruang positif dan negatif", sub: "bentuknya, dan ruang di sekitarnya",
    body: `
      <p class="lede"><b>Ruang positif</b> adalah bentuk atau benda itu sendiri. <b>Ruang negatif</b> adalah ruang di sekitarnya dan di antara bagian-bagiannya.</p>
      <p>Di sini sebuah bintang dipotong dari kartu. Bintang itu adalah ruang positif. Lubang yang ditinggalkannya, bersama kartu di sekelilingnya, adalah ruang negatif.</p>
      <p>Seniman memperhatikan keduanya. Kadang-kadang ruang di antara benda membentuk bentuknya sendiri, seperti celah antara cangkir dan pegangannya.</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "Sebuah bintang dan lubang yang ditinggalkannya",
  },
  {
    kicker: "3.4 · Kelas 3–5", title: "Menunjukkan ruang pada kertas datar", sub: "tumpang tindih, ukuran, dan penempatan",
    body: `
      <p class="lede">Kertas itu datar, tetapi gambar bisa terlihat dalam. Seniman memakai ${M.CUES.length} trik.</p>
      <ul class="rules">
        <li><b>Tumpang tindih:</b> benda di depan menutupi sebagian benda di belakangnya.</li>
        <li><b>Ukuran:</b> benda yang jauh digambar lebih kecil.</li>
        <li><b>Penempatan:</b> benda yang jauh digambar lebih tinggi di halaman, lebih dekat ke garis cakrawala.</li>
      </ul>
      <p>Perhatikan pohon merah itu bergerak mundur. Ia menjadi lebih kecil dan lebih tinggi, dan pohon yang jauh menutupi sebagian darinya.</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "Sebuah pohon bergerak mundur",
  },
  {
    kicker: "3.5 · Kelas K–5", title: "Tekstur", sub: "bagaimana permukaan terasa, atau tampak terasa",
    body: `
      <p class="lede"><b>Tekstur</b> adalah bagaimana permukaan terasa: berbenjol, halus, kasar, lembut.</p>
      <p><b>Tekstur nyata</b> memang ada. Kamu bisa merasakannya dengan jarimu, seperti kulit pohon, spons, atau tonjolan pada patung.</p>
      <p><b>Tekstur semu</b> digambar atau dilukis. Ia hanya tampak kasar atau berbulu. Sentuhlah, dan kertasnya halus.</p>
      <p>Di sini dua ubin punya tekstur nyata. Yang ketiga punya garis-garis yang digambar di atasnya: tekstur semu.</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "Tekstur nyata dan tekstur semu",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "Sebuah lingkaran dengan kedalaman ditambahkan: sebuah bola.", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "Sebuah persegi dengan kedalaman ditambahkan: sebuah kubus.", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `Sebuah ${s}: datar.`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `Sebuah ${f}: memenuhi ruang.`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "Berdiri bebas: kamu bisa berjalan mengelilinginya.", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "Bentuk yang timbul dari panel datar.", facts: () => [["dilihat dari", "depan"]] },
  positive: { text: "Bintang itu sendiri.", facts: () => [['space', 'positive']] },
  negative: { text: "Lubang dan kartu di sekelilingnya.", facts: () => [['space', 'negative']] },
  picture: { text: "Lembaran datar yang menunjukkan dekat dan jauh.", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "Yang dekat besar dan rendah; yang jauh kecil dan tinggi.", facts: () => [["ukuran saat jauh", `${Math.round(M.FAR_SCALE * 100)}% dari ukuran saat dekat`]] },
  moving: { text: "Pohon yang sama, bergerak mundur.", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "Tonjolan yang bisa kamu rasakan.", facts: () => [['texture', 'actual'], ["tonjolan melintang", `${M.BUMPS}`]] },
  ridged: { text: "Rusuk yang bisa kamu rasakan.", facts: () => [['texture', 'actual']] },
  drawn: { text: "Garis yang hanya tampak kasar.", facts: () => [['texture', 'implied']] },
  touch: { text: "Ujung jari yang bergerak di atas tonjolan.", facts: () => [['feels', 'bumpy']] },
};

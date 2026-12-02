// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Bentuk, ruang dan tekstur", sub: "rupa yang memerlukan ruang, dan bagaimana sesuatu terasa",
    body: `
      <p class="lede">Sesuatu rupa itu rata. Sesuatu <b>bentuk</b> memerlukan ruang.</p>
      <p>Perhatikan bulatan itu. Ia menjadi tebal dan bulat lalu menjadi <b>sfera</b>, seperti bola. Segi empat sama itu menjadi <b>kubus</b>, seperti sebuah blok.</p>
      <p>Dalam bab ini: bentuk, arca, ruang di sekeliling sesuatu, cara menunjukkan dekat dan jauh pada kertas rata, dan tekstur, iaitu cara sesuatu permukaan terasa.</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "Daripada rupa kepada bentuk",
  },
  {
    kicker: "3.1 · Gred K–2", title: "Rupa dan bentuk", sub: "rata, atau memerlukan ruang",
    body: `
      <p class="lede">Sesuatu <b>rupa</b> mempunyai ${M.SHAPE_DIMS} dimensi: tinggi dan lebar. Sesuatu <b>bentuk</b> mempunyai ${M.FORM_DIMS}: tinggi, lebar dan <b>kedalaman</b>.</p>
      <p>Anda boleh melukis rupa pada kertas. Anda boleh memegang bentuk di tangan dan memusingkannya.</p>
      <p>Setiap rupa rata di atas sepadan dengan bentuk di bawahnya: ${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}.</p>
      <p>Lihat sebuah kon dari sisi dan anda nampak segi tiga. Lihat sebuah tin dari sisi dan anda nampak segi empat tepat.</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "Rupa dan bentuknya",
  },
  {
    kicker: "3.2 · Gred 1–3", title: "Arca", sub: "seni yang dibuat daripada bentuk",
    body: `
      <p class="lede">Sebuah <b>arca</b> ialah seni yang dibuat daripada bentuk. Ia boleh diukir, dibina, atau dibentuk daripada tanah liat.</p>
      <p>Sebuah arca <b>bebas</b> berdiri sendiri. Anda boleh berjalan mengelilinginya sepenuhnya, dan ia kelihatan berbeza dari setiap sisi. Yang ini menyusun ${list(M.ROUND)}.</p>
      <p>Sebuah <b>relief</b> timbul daripada latar belakang yang rata, seperti gambar pada syiling. Anda kebanyakannya melihatnya dari hadapan.</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "Dalam bentuk bulat, dan dalam relief",
  },
  {
    kicker: "3.3 · Gred 2–4", title: "Ruang positif dan negatif", sub: "rupa itu, dan ruang di sekelilingnya",
    body: `
      <p class="lede"><b>Ruang positif</b> ialah rupa atau objek itu sendiri. <b>Ruang negatif</b> ialah ruang di sekelilingnya dan di antara bahagian-bahagiannya.</p>
      <p>Di sini sebuah bintang dipotong daripada kad. Bintang itu ialah ruang positif. Lubang yang ditinggalkannya, bersama kad di sekelilingnya, ialah ruang negatif.</p>
      <p>Artis melihat kedua-duanya. Kadangkala ruang di antara benda membentuk rupa tersendiri, seperti ruang antara cawan dengan pemegangnya.</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "Sebuah bintang dan lubang yang ditinggalkannya",
  },
  {
    kicker: "3.4 · Gred 3–5", title: "Menunjukkan ruang pada kertas rata", sub: "bertindih, saiz dan kedudukan",
    body: `
      <p class="lede">Kertas itu rata, tetapi sebuah gambar boleh kelihatan dalam. Artis menggunakan ${M.CUES.length} helah.</p>
      <ul class="rules">
        <li><b>Bertindih:</b> benda di hadapan menutup sebahagian benda di belakangnya.</li>
        <li><b>Saiz:</b> benda yang jauh dilukis lebih kecil.</li>
        <li><b>Kedudukan:</b> benda yang jauh dilukis lebih tinggi pada halaman, lebih dekat dengan garis ufuk.</li>
      </ul>
      <p>Perhatikan pokok merah itu bergerak ke belakang. Ia menjadi lebih kecil dan lebih tinggi, dan pokok yang jauh bertindih dengannya.</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "Sebatang pokok bergerak ke belakang",
  },
  {
    kicker: "3.5 · Gred K–5", title: "Tekstur", sub: "bagaimana sesuatu permukaan terasa, atau kelihatan seperti terasa",
    body: `
      <p class="lede"><b>Tekstur</b> ialah bagaimana sesuatu permukaan terasa: berbonjol, licin, kasar, lembut.</p>
      <p><b>Tekstur sebenar</b> ialah yang nyata. Anda boleh merasanya dengan jari, seperti kulit pokok, span atau bonjolan pada sebuah arca.</p>
      <p><b>Tekstur tersirat</b> ialah yang dilukis atau dicat. Ia hanya kelihatan kasar atau berbulu. Sentuhlah, dan kertas itu licin.</p>
      <p>Di sini dua jubin mempunyai tekstur sebenar. Yang ketiga mempunyai garisan yang dilukis padanya: tekstur tersirat.</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "Tekstur sebenar dan tekstur tersirat",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "Bulatan dengan kedalaman ditambah: sebuah sfera.", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "Segi empat sama dengan kedalaman ditambah: sebuah kubus.", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `Sebuah ${s}: rata.`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `Sebuah ${f}: ia memerlukan ruang.`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "Berdiri bebas: berjalan mengelilinginya.", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "Bentuk yang timbul daripada panel rata.", facts: () => [["dilihat dari", "hadapan"]] },
  positive: { text: "Bintang itu sendiri.", facts: () => [['space', 'positive']] },
  negative: { text: "Lubang itu dan kad di sekelilingnya.", facts: () => [['space', 'negative']] },
  picture: { text: "Helaian rata yang menunjukkan dekat dan jauh.", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "Yang dekat besar dan rendah; yang jauh kecil dan tinggi.", facts: () => [["saiz yang jauh", `${Math.round(M.FAR_SCALE * 100)}% daripada yang dekat`]] },
  moving: { text: "Pokok yang sama, bergerak ke belakang.", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "Bonjolan yang boleh anda rasa.", facts: () => [['texture', 'actual'], ["bonjolan merentasi", `${M.BUMPS}`]] },
  ridged: { text: "Rabung yang boleh anda rasa.", facts: () => [['texture', 'actual']] },
  drawn: { text: "Garisan yang hanya kelihatan kasar.", facts: () => [['texture', 'implied']] },
  touch: { text: "Hujung jari bergerak di atas bonjolan.", facts: () => [['feels', 'bumpy']] },
};

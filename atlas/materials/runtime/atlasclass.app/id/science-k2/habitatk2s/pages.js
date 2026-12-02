// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Habitat, biji, dan penyerbuk", sub: "tumbuhan dan hewan saling membantu",
    body: `
      <p class="lede">Seekor lebah mengunjungi sebuah bunga untuk meminum nektar yang manis.</p>
      <p>Serbuk halus yang disebut <b>serbuk sari</b> menempel pada lebah. Lebah membawanya ke bunga berikutnya.</p>
      <p>Lebah mendapat makanan. Bunga-bunga mendapat serbuk sari, sehingga mereka dapat menghasilkan biji. Tumbuhan dan hewan saling membantu.</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "Seekor lebah mengunjungi tiga bunga",
  },
  {
    kicker: "8.1 · Kelas 2", title: "Yang dibutuhkan tumbuhan untuk tumbuh", sub: "sebuah uji yang adil",
    body: `
      <p class="lede">Apakah tumbuhan membutuhkan air dan cahaya? Sebuah kelas menguji ${M.TEST1.length} tanaman selama ${M.DAYS1} hari.</p>
      <p>Ketiganya mulai dengan tinggi ${M.START_CM} cm. Hanya satu hal yang berbeda untuk masing-masing.</p>
      <table class="data"><tr><th>tanaman</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>hari ${M.DAYS1} (cm)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>Tanaman yang mendapat air dan cahaya tumbuh sampai ${ok.cm} cm. Yang ${dry.name.toLowerCase()} menjadi layu. Yang ${dark.name.toLowerCase()} tumbuh kurus dan lemah.</p>
      <p>Tumbuhan membutuhkan <b>air</b> dan <b>cahaya</b> untuk tumbuh dengan baik.</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "Tiga tanaman, dua minggu",
  },
  {
    kicker: "8.2 · Kelas 2", title: "Bagaimana biji berpindah", sub: "angin, bulu, dan air",
    body: `
      <p class="lede">Tumbuhan tidak bisa berjalan. Tetapi bijinya bisa berpindah.</p>
      <ul class="rules">${M.WAYS2.map(w => `<li>Beberapa biji, seperti <b>${w.seed}</b>, ${w.how}.</li>`).join('')}</ul>
      <p>Hewan juga membantu. Ada yang memakan buah dan menjatuhkan bijinya jauh dari sana.</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "Biji berpindah dengan tiga cara",
  },
  {
    kicker: "8.3 · Kelas 2", title: "Serbuk sari menghasilkan biji", sub: "pekerjaan para penyerbuk",
    body: `
      <p class="lede">Banyak bunga membutuhkan serbuk sari dari bunga lain untuk menghasilkan biji.</p>
      <p>Seekor lebah mengambil serbuk sari di bunga pertama. Lebah membawa serbuk sari itu ke bunga kedua. Lalu bunga kedua dapat menghasilkan biji.</p>
      <p>Hewan yang membawa serbuk sari disebut <b>penyerbuk</b>. Lebah, kupu-kupu, ngengat, dan beberapa burung dan kelelawar adalah penyerbuk.</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "Serbuk sari dari satu bunga ke bunga lain",
  },
  {
    kicker: "8.4 · Kelas 2", title: "Habitat", sub: "banyak jenis kehidupan di satu tempat",
    body: `
      <p class="lede"><b>Habitat</b> adalah tempat tumbuhan atau hewan hidup.</p>
      <p>Sebuah kelas menghitung jenis makhluk hidup yang mereka lihat. Di kolam: ${M.POND4.join(', ')}. Itu ada ${M.POND4.length} jenis.</p>
      <p>Di padang: ${M.FIELD4.join(', ')}. Itu ada ${M.FIELD4.length} jenis.</p>
      <p>Setiap habitat memiliki banyak jenis makhluk hidup. Masing-masing mendapat apa yang dibutuhkannya di sana.</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "Sebuah kolam dan sebuah padang",
  },
  {
    kicker: "8.5 · TK sampai kelas 2", title: "Buat lebah model", sub: "uji cara kerjanya",
    body: `
      <p class="lede">Kamu bisa membuat <b>model</b> penyerbuk.</p>
      <p>Taruh ${M.DOTS5} titik serbuk di atas bunga kertas. Sentuh dengan tongkat berbulu. Lalu sentuh bunga kedua.</p>
      <p>Dalam satu percobaan, tongkat mengambil ${M.STUCK5} titik. Tongkat meninggalkan ${M.LEFT5} titik di bunga kedua. Cara kerjanya seperti lebah!</p>
      <p>Cobalah juga dengan tongkat yang licin. Tongkat mana yang memindahkan lebih banyak serbuk?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "Tongkat berbulu sebagai lebah model",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "Bunga menghasilkan nektar yang manis. Lebah datang untuk meminumnya.", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "Lebah membawa serbuk sari dari bunga ke bunga.", facts: s => [["sekarang di", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "Hanya satu hal yang berbeda untuk setiap tanaman.", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "Penutup ini menjauhkan cahaya dari satu tanaman.", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "Dua tanaman mendapat air.", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "Biji yang ringan dan berbulu halus tertiup pergi.", facts: () => [["dibawa oleh", "angin"]] },
  fur2: { text: "Kait menyangkut pada bulu. Bijinya ikut terbawa.", facts: () => [["dibawa oleh", "seekor hewan"]] },
  water2: { text: "Sebutir kelapa mengapung jauh melintasi laut.", facts: () => [["dibawa oleh", "air"]] },
  flower3: { text: "Bunga kedua membutuhkan serbuk sari dari bunga pertama.", facts: () => [] },
  seeds3: { text: "Biji terbentuk setelah serbuk sari tiba.", facts: () => [['seeds', '6']] },
  bee3: { text: "Seorang penyerbuk.", facts: s => [["membawa serbuk sari", M.U(s.c) < 0.5 ? 'yes' : "sebagian tersisa"]] },
  pond4: { text: "Habitat air.", facts: () => [['kinds', `${M.POND4.length}`], ["makhluk hidup", M.POND4.join(', ')]] },
  field4: { text: "Habitat darat.", facts: () => [['kinds', `${M.FIELD4.length}`], ["makhluk hidup", M.FIELD4.join(', ')]] },
  flowers5: { text: "Bunga kertas. Serbuk dipakai sebagai pengganti serbuk sari.", facts: () => [["titik pada awalnya", `${M.DOTS5}`]] },
  stick5: { text: "Berbulu, seperti lebah. Serbuk menempel padanya.", facts: () => [["terambil", `${M.STUCK5}`], ["tertinggal di bunga 2", `${M.LEFT5}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Habitat, biji benih dan pendebunga", sub: "tumbuhan dan haiwan saling membantu",
    body: `
      <p class="lede">Seekor lebah melawat bunga untuk menghisap madu yang manis.</p>
      <p>Debu halus yang dipanggil <b>debunga</b> melekat pada lebah itu. Lebah membawanya ke bunga seterusnya.</p>
      <p>Lebah mendapat makanan. Bunga mendapat debunga, supaya ia dapat menghasilkan biji benih. Tumbuhan dan haiwan saling membantu.</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "Seekor lebah melawat tiga kuntum bunga",
  },
  {
    kicker: "8.1 · Gred 2", title: "Apa yang tumbuhan perlukan untuk membesar", sub: "ujian yang adil",
    body: `
      <p class="lede">Adakah tumbuhan memerlukan air dan cahaya? Sebuah kelas menguji ${M.TEST1.length} pokok selama ${M.DAYS1} hari.</p>
      <p>Ketiga-tiganya bermula dengan tinggi ${M.START_CM} cm. Hanya satu perkara yang berbeza bagi setiap satu.</p>
      <table class="data"><tr><th>pokok</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>hari ${M.DAYS1} (cm)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>Pokok yang mendapat air dan cahaya tumbuh sehingga ${ok.cm} cm. Yang tanpa ${dry.name.toLowerCase()} layu. Yang tanpa ${dark.name.toLowerCase()} tumbuh kurus dan lemah.</p>
      <p>Tumbuhan memerlukan <b>air</b> dan <b>cahaya</b> untuk membesar dengan baik.</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "Tiga pokok, dua minggu",
  },
  {
    kicker: "8.2 · Gred 2", title: "Bagaimana biji benih bergerak", sub: "angin, bulu dan air",
    body: `
      <p class="lede">Tumbuhan tidak boleh berjalan. Tetapi biji benihnya boleh bergerak.</p>
      <ul class="rules">${M.WAYS2.map(w => `<li>Sesetengah biji benih, seperti <b>${w.seed}</b>, ${w.how}.</li>`).join('')}</ul>
      <p>Haiwan juga membantu. Ada yang memakan buah dan menjatuhkan biji benih jauh dari situ.</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "Biji benih bergerak dengan tiga cara",
  },
  {
    kicker: "8.3 · Gred 2", title: "Debunga menghasilkan biji benih", sub: "kerja pendebunga",
    body: `
      <p class="lede">Banyak bunga memerlukan debunga daripada bunga lain untuk menghasilkan biji benih.</p>
      <p>Seekor lebah mengutip debunga pada bunga pertama. Ia membawa debunga itu ke bunga kedua. Kemudian bunga kedua dapat menghasilkan biji benih.</p>
      <p>Haiwan yang membawa debunga dipanggil <b>pendebunga</b>. Lebah, rama-rama, ama-ama dan sesetengah burung serta kelawar ialah pendebunga.</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "Debunga dari satu bunga ke bunga lain",
  },
  {
    kicker: "8.4 · Gred 2", title: "Habitat", sub: "banyak jenis hidupan di satu tempat",
    body: `
      <p class="lede"><b>Habitat</b> ialah tempat tinggal sesuatu tumbuhan atau haiwan.</p>
      <p>Sebuah kelas mengira jenis benda hidup yang mereka lihat. Di kolam: ${M.POND4.join(', ')}. Itu ialah ${M.POND4.length} jenis.</p>
      <p>Di padang: ${M.FIELD4.join(', ')}. Itu ialah ${M.FIELD4.length} jenis.</p>
      <p>Setiap habitat mempunyai banyak jenis benda hidup. Setiap satu mendapat apa yang diperlukannya di situ.</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "Sebuah kolam dan sebuah padang",
  },
  {
    kicker: "8.5 · Tadika hingga Gred 2", title: "Buat model lebah", sub: "uji cara ia berfungsi",
    body: `
      <p class="lede">Anda boleh membuat <b>model</b> pendebunga.</p>
      <p>Letakkan ${M.DOTS5} titik serbuk pada sekuntum bunga kertas. Sentuh dengan kayu berbulu. Kemudian sentuh bunga kedua.</p>
      <p>Dalam satu cubaan, kayu itu mengutip ${M.STUCK5} titik. Ia meninggalkan ${M.LEFT5} pada bunga kedua. Ia berfungsi seperti lebah!</p>
      <p>Cuba juga kayu yang licin. Yang mana memindahkan lebih banyak serbuk?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "Kayu berbulu sebagai model lebah",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "Bunga menghasilkan madu yang manis. Lebah datang untuk meminumnya.", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "Ia membawa debunga dari bunga ke bunga.", facts: s => [["kini di", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "Hanya satu perkara yang berbeza bagi setiap pokok.", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "Ia menghalang cahaya daripada sampai kepada satu pokok.", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "Dua pokok mendapat air.", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "Biji benih yang ringan dan gebu terbang pergi.", facts: () => [["dibawa oleh", "angin"]] },
  fur2: { text: "Cangkuk tersangkut pada bulu. Biji benih ikut menumpang.", facts: () => [["dibawa oleh", "haiwan"]] },
  water2: { text: "Kelapa terapung jauh merentasi laut.", facts: () => [["dibawa oleh", "air"]] },
  flower3: { text: "Bunga kedua memerlukan debunga daripada bunga pertama.", facts: () => [] },
  seeds3: { text: "Biji benih terbentuk selepas debunga tiba.", facts: () => [['seeds', '6']] },
  bee3: { text: "Seekor pendebunga.", facts: s => [["membawa debunga", M.U(s.c) < 0.5 ? 'yes' : "ada yang tinggal"]] },
  pond4: { text: "Habitat air.", facts: () => [['kinds', `${M.POND4.length}`], ["benda hidup", M.POND4.join(', ')]] },
  field4: { text: "Habitat darat.", facts: () => [['kinds', `${M.FIELD4.length}`], ["benda hidup", M.FIELD4.join(', ')]] },
  flowers5: { text: "Bunga kertas. Serbuk menggantikan debunga.", facts: () => [["titik pada permulaan", `${M.DOTS5}`]] },
  stick5: { text: "Berbulu, seperti lebah. Serbuk melekat padanya.", facts: () => [["dikutip", `${M.STUCK5}`], ["ditinggalkan pada bunga 2", `${M.LEFT5}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Sinar Matahari, kehangatan, dan cuaca", sub: "Matahari menghangatkan tanah",
    body: `
      <p class="lede">Sinar matahari membuat benda menjadi hangat.</p>
      <p>Sebuah kelas menaruh dua termometer di luar. Satu di bawah sinar matahari. Satu di tempat teduh.</p>
      <p>Di pagi hari keduanya menunjukkan ${M.START0}°. Saat siang, yang di bawah matahari menunjukkan ${M.SUN0}°. Yang di tempat teduh menunjukkan ${M.SHADE0}°.</p>
      <p>Garis merah naik saat suhu menjadi lebih <b>hangat</b>.</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "Di bawah matahari dan di tempat teduh",
  },
  {
    kicker: "2.1 · Taman Kanak-kanak", title: "Matahari menghangatkan benda", sub: "pasir, batu, dan air",
    body: `
      <p class="lede">Matahari menyinari pasir, batu, dan air.</p>
      <p>Sebuah kelas memeriksanya di pagi hari. Ketiganya ${M.START1}°.</p>
      <p>Saat siang mereka memeriksa lagi:</p>
      <table class="data"><tr><th>benda</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>saat siang</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>Ketiganya menjadi lebih hangat di bawah sinar matahari. Ada yang menjadi lebih hangat daripada yang lain.</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "Pasir, batu, dan air di bawah Matahari",
  },
  {
    kicker: '2.2 · Kindergarten', title: "Buat tempat teduh", sub: "halangi sinar matahari agar tetap sejuk",
    body: `
      <p class="lede">Sebuah tempat di halaman bermain menjadi panas.</p>
      <p>Kelas itu membuat <b>peneduh</b>. Peneduh menghalangi sinar matahari.</p>
      <p>Di bawah matahari, tempat itu ${M.OPEN2}°. Di bawah peneduh, ${M.UNDER2}°.</p>
      <p>Pohon, payung, atau atap semuanya bisa membuat tempat teduh.</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "Peneduh di atas bagian yang panas",
  },
  {
    kicker: "2.3 · Taman Kanak-kanak", title: "Bagaimana cuacanya?", sub: "lihat ke atas dan lihat termometer",
    body: `
      <p class="lede"><b>Cuaca</b> adalah keadaan langit dan udara hari ini.</p>
      <p>Cuaca bisa ${M.KINDS3.slice(0, -1).join(", ")} atau ${M.KINDS3.at(-1)}. Bisa juga berangin.</p>
      <p>Kita melihat langit. Kita membaca termometer untuk tahu seberapa hangat.</p>
      <p>Cuaca bisa berubah dari hari ke hari.</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "Empat jenis cuaca",
  },
  {
    kicker: "2.4 · Taman Kanak-kanak", title: "Cuaca punya pola", sub: "hitung harinya",
    body: `
      <p class="lede">Sebuah kelas mencatat cuaca setiap hari pada bulan ${M.MONTH4}.</p>
      <table class="data"><tr><th>cuaca</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>hari</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>Hari ${cap(M.most4)} paling banyak. Hari ${cap(M.least4)} paling sedikit.</p>
      <p>Ada pola yang kembali setiap tahun. Musim panas hangat. Musim dingin dingin.</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `Cuaca kita pada bulan ${M.MONTH4}`,
  },
  {
    kicker: "2.5 · Taman Kanak-kanak", title: "Bersiap menghadapi badai", sub: "ramalan cuaca memberi tahu apa yang akan datang",
    body: `
      <p class="lede"><b>Ramalan cuaca</b> memberi tahu kita cuaca yang akan datang.</p>
      <p>Ramalan ini mengatakan badai akan datang. Keluarga itu masuk ke dalam rumah sebelum badai tiba.</p>
      <p>Badai bisa membawa angin kencang, hujan deras, dan petir. Saat kamu mendengar guntur, masuklah ke dalam.</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "Badai datang",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "Cahaya Matahari menghangatkan tanah.", facts: () => [["menyinari", "tanah terbuka"]] },
  inSun0: { text: "Yang ini berada di bawah sinar matahari.", facts: s => [['now', `${M.sun0(s.c)}°`], ["saat siang", `${M.SUN0}°`]] },
  inShade0: { text: "Yang ini berada di bawah peneduh.", facts: s => [['now', `${M.shade0(s.c)}°`], ["saat siang", `${M.SHADE0}°`]] },
  sun1: { text: "Matahari menyinari ketiganya.", facts: () => [['morning', `masing-masing ${M.START1}°`]] },
  sand1: { text: "Pasir di bawah Matahari.", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["saat siang", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "Batu di bawah Matahari.", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["saat siang", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "Air di bawah Matahari.", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["saat siang", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "Matahari tengah hari bersinar ke bawah.", facts: () => [["di tanah terbuka", `${M.OPEN2}°`]] },
  shade2: { text: "Peneduh menghalangi sinar matahari.", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "di bawah matahari"]] },
  spot2: { text: "Tempat di bawah peneduh tetap lebih sejuk.", facts: s => [['now', `${M.ground2(s.c)}°`], ["di bawah matahari", `${M.OPEN2}°`], ["ternaungi", `${M.UNDER2}°`]] },
  sky3: { text: "Langit berubah dari hari ke hari.", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "Termometer menunjukkan seberapa hangat udaranya.", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `Satu tanda untuk setiap hari pada bulan ${M.MONTH4}.`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `Hari ${cap(M.most4)} paling banyak.`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "Di dalam rumah adalah tempat aman saat badai.", facts: () => [["masuklah", "sebelum badai"]] },
  family5: { text: "Mereka mendengar ramalan cuaca dan bersiap.", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "masuk ke dalam"]] },
  storm5: { text: "Awan gelap, hujan, dan petir.", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "Ramalan cuaca memberi tahu kita cuaca yang akan datang.", facts: s => [['says', M.stage5(s.c)]] },
};

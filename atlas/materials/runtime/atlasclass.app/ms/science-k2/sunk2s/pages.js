// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Cahaya matahari, kehangatan dan cuaca", sub: "Matahari memanaskan tanah",
    body: `
      <p class="lede">Cahaya matahari membuat benda menjadi panas.</p>
      <p>Sebuah kelas meletakkan dua termometer di luar. Satu di bawah cahaya matahari. Satu di tempat teduh.</p>
      <p>Pada waktu pagi kedua-duanya membaca ${M.START0}°. Pada tengah hari yang di bawah matahari membaca ${M.SUN0}°. Yang di tempat teduh membaca ${M.SHADE0}°.</p>
      <p>Garisan merah naik apabila menjadi lebih <b>panas</b>.</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "Di bawah matahari dan di tempat teduh",
  },
  {
    kicker: "2.1 · Tadika", title: "Matahari memanaskan benda", sub: "pasir, batu dan air",
    body: `
      <p class="lede">Matahari menyinari pasir, sebiji batu dan air.</p>
      <p>Sebuah kelas memeriksanya pada waktu pagi. Ketiga-tiganya ${M.START1}°.</p>
      <p>Pada tengah hari mereka memeriksa semula:</p>
      <table class="data"><tr><th>benda</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>pada tengah hari</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>Ketiga-tiganya menjadi lebih panas di bawah cahaya matahari. Ada yang menjadi lebih panas daripada yang lain.</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "Pasir, batu dan air di bawah Matahari",
  },
  {
    kicker: '2.2 · Kindergarten', title: "Buat sedikit teduhan", sub: "halang cahaya matahari untuk kekal sejuk",
    body: `
      <p class="lede">Satu tempat di padang permainan menjadi panas.</p>
      <p>Kelas itu membina sebuah <b>teduhan</b>. Ia menghalang cahaya matahari.</p>
      <p>Di bawah matahari tempat itu ${M.OPEN2}°. Di bawah teduhan ia ${M.UNDER2}°.</p>
      <p>Pokok, payung atau bumbung semuanya boleh membuat teduhan.</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "Teduhan di atas tempat panas",
  },
  {
    kicker: "2.3 · Tadika", title: "Bagaimanakah cuaca?", sub: "lihat ke atas dan lihat termometer",
    body: `
      <p class="lede"><b>Cuaca</b> ialah keadaan langit dan udara pada hari ini.</p>
      <p>Ia boleh ${M.KINDS3.slice(0, -1).join(", ")} atau ${M.KINDS3.at(-1)}. Ia juga boleh berangin.</p>
      <p>Kita melihat langit. Kita membaca termometer untuk tahu betapa panasnya.</p>
      <p>Cuaca boleh berubah dari hari ke hari.</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "Empat jenis cuaca",
  },
  {
    kicker: "2.4 · Tadika", title: "Cuaca mempunyai corak", sub: "kira hari",
    body: `
      <p class="lede">Sebuah kelas menanda cuaca setiap hari pada bulan ${M.MONTH4}.</p>
      <table class="data"><tr><th>cuaca</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>hari</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>Hari ${cap(M.most4)} paling banyak. Hari ${cap(M.least4)} paling sedikit.</p>
      <p>Ada corak yang kembali setiap tahun. Musim panas hangat. Musim sejuk dingin.</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `Cuaca kita pada bulan ${M.MONTH4}`,
  },
  {
    kicker: "2.5 · Tadika", title: "Bersedia untuk ribut", sub: "ramalan memberitahu kita apa yang akan datang",
    body: `
      <p class="lede"><b>Ramalan</b> memberitahu kita bagaimana cuaca nanti.</p>
      <p>Yang ini mengatakan ribut akan datang. Keluarga itu masuk ke dalam rumah sebelum ia tiba.</p>
      <p>Ribut boleh membawa angin kencang, hujan lebat dan kilat. Apabila anda mendengar guruh, masuklah ke dalam.</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "Ribut bergolek masuk",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "Cahaya Matahari memanaskan tanah.", facts: () => [["menyinari", "tanah lapang"]] },
  inSun0: { text: "Yang ini berada di bawah cahaya matahari.", facts: s => [['now', `${M.sun0(s.c)}°`], ["pada tengah hari", `${M.SUN0}°`]] },
  inShade0: { text: "Yang ini berada di bawah teduhan.", facts: s => [['now', `${M.shade0(s.c)}°`], ["pada tengah hari", `${M.SHADE0}°`]] },
  sun1: { text: "Matahari menyinari ketiga-tiganya.", facts: () => [['morning', `${M.START1}° setiap satu`]] },
  sand1: { text: "Pasir di bawah Matahari.", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["pada tengah hari", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "Sebiji batu di bawah Matahari.", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["pada tengah hari", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "Air di bawah Matahari.", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["pada tengah hari", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "Matahari tengah hari menyinar ke bawah.", facts: () => [["di tanah lapang", `${M.OPEN2}°`]] },
  shade2: { text: "Teduhan menghalang cahaya matahari.", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "di bawah matahari"]] },
  spot2: { text: "Tempat di bawah teduhan kekal lebih sejuk.", facts: s => [['now', `${M.ground2(s.c)}°`], ["di bawah matahari", `${M.OPEN2}°`], ["dalam teduhan", `${M.UNDER2}°`]] },
  sky3: { text: "Langit berubah dari hari ke hari.", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "Termometer memberitahu betapa panasnya.", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `Satu tanda untuk setiap hari pada bulan ${M.MONTH4}.`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `Hari ${cap(M.most4)} paling banyak.`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "Di dalam ialah tempat selamat semasa ribut.", facts: () => [["masuk", "sebelum ribut"]] },
  family5: { text: "Mereka mendengar ramalan dan bersiap sedia.", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "masuk ke dalam"]] },
  storm5: { text: "Awan gelap, hujan dan kilat.", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "Ramalan memberitahu kita cuaca yang akan datang.", facts: s => [['says', M.stage5(s.c)]] },
};

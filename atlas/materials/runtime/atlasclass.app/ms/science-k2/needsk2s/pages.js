// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Apa yang diperlukan benda hidup", sub: "untuk terus hidup dan membesar",
    body: `
      <p class="lede">Tumbuhan dan haiwan ialah <b>benda hidup</b>. Mereka memerlukan sesuatu untuk hidup.</p>
      <p>Sebatang tumbuhan memerlukan ${list(M.PLANT_NEEDS)}.</p>
      <p>Seekor haiwan memerlukan ${list(M.ANIMAL_NEEDS)}.</p>
      <p>Di sini arnab pergi ke kolam untuk minum.</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Sebatang tumbuhan dan seekor arnab",
  },
  {
    kicker: "3.1 · Tadika", title: "Apa yang diperlukan tumbuhan", sub: "air dan cahaya",
    body: `
      <p class="lede">Sebuah kelas menguji dua batang tumbuhan selama ${M.DAYS1} hari.</p>
      <p>Kedua-duanya mendapat cahaya. Kedua-duanya bermula setinggi ${M.START1} cm. Hanya satu yang disiram.</p>
      <table class="data"><tr><th>tumbuhan</th><td>air</td><td>tiada air</td></tr><tr><th>selepas ${M.DAYS1} hari</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm, layu</td></tr></table>
      <p>Tumbuhan memerlukan <b>air</b> dan <b>cahaya</b> untuk membesar. Mereka tidak makan makanan seperti kita. Mereka menggunakan cahaya untuk membuat makanan sendiri.</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "Disiram dan tidak disiram",
  },
  {
    kicker: "3.2 · Tadika", title: "Apa yang diperlukan haiwan", sub: "makanan, air, udara dan tempat berlindung",
    body: `
      <p class="lede">Haiwan memerlukan <b>makanan</b>. Ada yang makan tumbuhan. Ada yang makan haiwan lain.</p>
      <p>Mereka memerlukan <b>air</b> untuk diminum dan <b>udara</b> untuk bernafas.</p>
      <p>Ramai yang memerlukan <b>tempat berlindung</b>, tempat selamat untuk berehat. Arnab ini berehat dalam lubang tempat tinggalnya.</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "Makanan, air dan tempat berlindung",
  },
  {
    kicker: "3.3 · Tadika", title: "Benda hidup mengubah tempat", sub: "akar menolak, haiwan menggali",
    body: `
      <p class="lede">Tumbuhan dan haiwan boleh mengubah tanah di sekeliling mereka.</p>
      <p>Akar pokok tumbuh tebal di bawah kaki lima. Ia menolaknya ke atas dan memecahkannya.</p>
      <p>Seekor tupai menggali lubang untuk menyorokkan kacang. Memerang menebang pokok dan membina empangan merentasi anak sungai.</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "Akar dan seekor tupai yang menggali",
  },
  {
    kicker: "3.4 · Tadika", title: "Tempat tinggal", sub: "tempat keperluan dipenuhi",
    body: `
      <p class="lede">Haiwan tinggal di tempat mereka boleh mendapat apa yang mereka perlukan.</p>
      <p>Di sini Matahari memberi cahaya kepada rumput. Kolam memberi air. Rumput ialah makanan untuk arnab.</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a} memberi ${b} ${w}</li>`).join('')}</ul>
      <p>Tumbuhan, haiwan dan tempat itu semuanya saling berkaitan.</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "Matahari, rumput, kolam dan arnab",
  },
  {
    kicker: "3.5 · Tadika", title: "Manusia boleh membantu", sub: "menjaga tanah, air dan udara",
    body: `
      <p class="lede">Manusia juga mengubah tanah. Kita boleh membuat perubahan yang membantu.</p>
      <p><b>Kitar semula</b> tin, botol dan kotak. Ia dijadikan benda baharu.</p>
      <p>Tanam pokok. Sebuah kelas menanam ${M.TREES5}. Pokok memberi haiwan rumah dan makanan.</p>
      <p>Gunakan kurang. Tutup air semasa anda memberus gigi.</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "Mengitar semula dan menanam pokok",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "Cahaya untuk tumbuhan.", facts: () => [['gives', 'light']] },
  plant0: { text: "Tumbuhan memerlukan air, cahaya, udara dan ruang untuk membesar.", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "Air untuk benda hidup.", facts: () => [['gives', 'water']] },
  rabbit0: { text: "Seekor arnab memerlukan makanan, air, udara dan tempat berlindung.", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "Kedua-dua tumbuhan mendapat cahaya yang sama.", facts: () => [['light', 'both']] },
  wet1: { text: "Tumbuhan ini mendapat air dan cahaya.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "Tumbuhan ini mendapat cahaya tetapi tiada air.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "Rumput ialah makanan untuk arnab.", facts: () => [['need', 'food']] },
  pond2: { text: "Arnab minum di sini.", facts: () => [['need', 'water']] },
  burrow2: { text: "Tempat selamat untuk berehat.", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "Arnab pergi ke tempat keperluannya ada.", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "Pokok itu tumbuh di sebelah kaki lima.", facts: () => [['changes', "kaki lima"]] },
  roots3: { text: "Akar yang membesar menolak kaki lima ke atas.", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "sedikit"]] },
  squirrel3: { text: "Tupai menggali untuk menyorokkan kacang.", facts: () => [['changes', "tanah"]] },
  sun4: { text: "Matahari memberi cahaya kepada rumput.", facts: () => [['gives', 'light']] },
  grass4: { text: "Rumput memerlukan cahaya dan air. Ia ialah makanan.", facts: () => [['gets', "cahaya, air"], ['gives', 'food']] },
  pond4: { text: "Air untuk rumput dan arnab.", facts: () => [['gives', 'water']] },
  rabbit4: { text: "Arnab tinggal di tempat ia menemui apa yang diperlukannya.", facts: () => [['gets', "makanan, air"]] },
  links4: { text: "Setiap anak panah menunjukkan apa yang pergi ke mana.", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}: ${a} ke ${b}`]]; } },
  bin5: { text: "Tin, botol dan kotak dijadikan benda baharu.", facts: s => [["dalam tong", `${M.inBin5(s.c)}`]] },
  trees5: { text: "Pokok baharu: rumah dan makanan untuk haiwan.", facts: () => [['planted', `${M.TREES5}`]] },
};

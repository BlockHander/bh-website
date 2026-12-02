// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Apa yang dibutuhkan makhluk hidup", sub: "untuk tetap hidup dan tumbuh",
    body: `
      <p class="lede">Tumbuhan dan hewan adalah <b>makhluk hidup</b>. Mereka butuh berbagai hal untuk hidup.</p>
      <p>Tumbuhan butuh ${list(M.PLANT_NEEDS)}.</p>
      <p>Hewan butuh ${list(M.ANIMAL_NEEDS)}.</p>
      <p>Di sini kelinci pergi ke kolam untuk minum.</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Sebuah tumbuhan dan seekor kelinci",
  },
  {
    kicker: "3.1 · Taman Kanak-kanak", title: "Yang dibutuhkan tumbuhan", sub: "air dan cahaya",
    body: `
      <p class="lede">Sebuah kelas menguji dua tanaman selama ${M.DAYS1} hari.</p>
      <p>Keduanya mendapat cahaya. Keduanya mulai dengan tinggi ${M.START1} cm. Hanya satu yang disiram.</p>
      <table class="data"><tr><th>tanaman</th><td>air</td><td>tanpa air</td></tr><tr><th>setelah ${M.DAYS1} hari</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm, layu</td></tr></table>
      <p>Tumbuhan butuh <b>air</b> dan <b>cahaya</b> untuk tumbuh. Tumbuhan tidak makan makanan seperti kita. Tumbuhan memakai cahaya untuk membuat makanannya sendiri.</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "Disiram dan tidak disiram",
  },
  {
    kicker: "3.2 · Taman Kanak-kanak", title: "Yang dibutuhkan hewan", sub: "makanan, air, udara, dan tempat berlindung",
    body: `
      <p class="lede">Hewan butuh <b>makanan</b>. Ada yang makan tumbuhan. Ada yang makan hewan lain.</p>
      <p>Mereka butuh <b>air</b> untuk diminum dan <b>udara</b> untuk bernapas.</p>
      <p>Banyak hewan butuh <b>tempat berlindung</b>, tempat aman untuk beristirahat. Kelinci ini beristirahat di dalam liang.</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "Makanan, air, dan tempat berlindung",
  },
  {
    kicker: "3.3 · Taman Kanak-kanak", title: "Makhluk hidup mengubah tempat", sub: "akar mendorong, hewan menggali",
    body: `
      <p class="lede">Tumbuhan dan hewan bisa mengubah daratan di sekitar mereka.</p>
      <p>Akar pohon tumbuh tebal di bawah trotoar. Akar itu mendorong trotoar ke atas dan membuatnya retak.</p>
      <p>Seekor tupai menggali lubang untuk menyembunyikan kacang. Berang-berang menebang pohon dan membangun bendungan di sungai kecil.</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "Akar dan tupai yang menggali",
  },
  {
    kicker: "3.4 · Taman Kanak-kanak", title: "Tempat untuk tinggal", sub: "tempat kebutuhan terpenuhi",
    body: `
      <p class="lede">Hewan tinggal di tempat mereka bisa menemukan apa yang mereka butuhkan.</p>
      <p>Di sini Matahari memberi cahaya pada rumput. Kolam memberi air. Rumput adalah makanan bagi kelinci.</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a} memberi ${b} ${w}</li>`).join('')}</ul>
      <p>Tumbuhan, hewan, dan tempatnya saling berhubungan.</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "Matahari, rumput, kolam, dan kelinci",
  },
  {
    kicker: "3.5 · Taman Kanak-kanak", title: "Manusia bisa membantu", sub: "merawat tanah, air, dan udara",
    body: `
      <p class="lede">Manusia juga mengubah daratan. Kita bisa membuat perubahan yang menolong.</p>
      <p><b>Daur ulang</b> kaleng, botol, dan kotak. Semuanya dibuat menjadi benda baru.</p>
      <p>Tanamlah pohon. Sebuah kelas menanam ${M.TREES5}. Pohon memberi hewan rumah dan makanan.</p>
      <p>Pakailah lebih sedikit. Matikan air saat kamu menyikat gigi.</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "Mendaur ulang dan menanam pohon",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "Cahaya untuk tumbuhan.", facts: () => [['gives', 'light']] },
  plant0: { text: "Tumbuhan butuh air, cahaya, udara, dan ruang untuk tumbuh.", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "Air untuk makhluk hidup.", facts: () => [['gives', 'water']] },
  rabbit0: { text: "Kelinci butuh makanan, air, udara, dan tempat berlindung.", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "Kedua tanaman mendapat cahaya yang sama.", facts: () => [['light', 'both']] },
  wet1: { text: "Tanaman ini mendapat air dan cahaya.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "Tanaman ini mendapat cahaya tetapi tidak mendapat air.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "Rumput adalah makanan bagi kelinci.", facts: () => [['need', 'food']] },
  pond2: { text: "Kelinci minum di sini.", facts: () => [['need', 'water']] },
  burrow2: { text: "Tempat aman untuk beristirahat.", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "Kelinci pergi ke tempat kebutuhannya ada.", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "Pohon tumbuh di samping trotoar.", facts: () => [['changes', "trotoar"]] },
  roots3: { text: "Akar yang tumbuh mendorong trotoar ke atas.", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "sedikit"]] },
  squirrel3: { text: "Tupai menggali untuk menyembunyikan kacang.", facts: () => [['changes', "tanah"]] },
  sun4: { text: "Matahari memberi cahaya pada rumput.", facts: () => [['gives', 'light']] },
  grass4: { text: "Rumput butuh cahaya dan air. Rumput adalah makanan.", facts: () => [['gets', "cahaya, air"], ['gives', 'food']] },
  pond4: { text: "Air untuk rumput dan kelinci.", facts: () => [['gives', 'water']] },
  rabbit4: { text: "Kelinci tinggal di tempat ia menemukan apa yang dibutuhkannya.", facts: () => [['gets', "makanan, air"]] },
  links4: { text: "Setiap anak panah menunjukkan apa yang pergi ke mana.", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}: ${a} ke ${b}`]]; } },
  bin5: { text: "Kaleng, botol, dan kotak dibuat menjadi benda baru.", facts: s => [["di tempat sampah", `${M.inBin5(s.c)}`]] },
  trees5: { text: "Pohon baru: rumah dan makanan bagi hewan.", facts: () => [['planted', `${M.TREES5}`]] },
};

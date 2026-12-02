// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "Bab 7", title: "Bahan", sub: "benda terbuat dari apa",
    body: `
      <p class="lede">Segala benda terbuat dari sesuatu. Bahan pembuatnya disebut <b>bahan</b>.</p>
      <p>Ini ada ${M.MATS.length} bahan: ${M.MATS.map(m => m.name.toLowerCase()).join(', ')}.</p>
      <p>Setiap bahan punya <b>sifat</b> sendiri. Keras atau lunak? Bisa dibengkokkan? Bisakah kamu melihat tembus?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "Lima bahan",
  },
  {
    kicker: "7.1 · Kelas 2", title: "Pilah menurut sifat", sub: "satu uji pada satu waktu",
    body: `
      <p class="lede">Ilmuwan memilah benda menurut sifatnya.</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} Ya: ${yesOf(t.key).join(', ')}.</li>`).join('')}</ul>
      <p>Setiap uji memilah balok yang sama dengan cara baru.</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "Memilah lima balok",
  },
  {
    kicker: "7.2 · Kelas 2", title: "Padat dan cair", sub: "tetap berbentuk, atau mengikuti bentuk",
    body: `
      <p class="lede">Sebuah balok adalah <b>zat padat</b>. Balok tetap berbentuk sama, di mana pun kamu menaruhnya.</p>
      <p>Air adalah <b>zat cair</b>. Air mengikuti bentuk wadahnya.</p>
      <p>Tuang ${M.WATER_ML} mL air dari gelas tinggi ke mangkuk lebar. Sekarang air tampak rendah dan lebar. Tetapi air itu tetap sama, dan jumlahnya sama.</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "Air yang sama, dua bentuk",
  },
  {
    kicker: "7.3 · Kelas 2", title: "Bahan terbaik untuk tugasnya", sub: "ujilah",
    body: `
      <p class="lede">Bahan apa yang membuat bola pantul terbaik? Sebuah kelas menguji tiga bola.</p>
      <p>Mereka menjatuhkan setiap bola dari ketinggian ${M.DROP_CM} cm. Mereka melihat setinggi apa bola memantul kembali.</p>
      <table class="data"><tr><th>bola</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>memantul (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>Karet memantul paling tinggi. Karet adalah bahan terbaik untuk bola pantul.</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "Tiga bola dijatuhkan",
  },
  {
    kicker: "7.4 · Kelas 2", title: "Potongan kecil, benda baru", sub: "bongkar, lalu susun lagi",
    body: `
      <p class="lede">Ini ada ${M.BLOCKS4} balok yang tersusun menjadi menara.</p>
      <p>Bongkar menara itu. Pakai ${M.BLOCKS4} balok yang sama untuk membangun jembatan.</p>
      <p>Banyak benda besar terbuat dari potongan-potongan kecil. Potongan yang sama bisa disusun menjadi sesuatu yang baru.</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "Menara menjadi jembatan",
  },
  {
    kicker: "7.5 · Kelas 2", title: "Memanaskan dan mendinginkan", sub: "ada perubahan yang bisa kembali, ada yang tidak",
    body: `
      <p class="lede">Panas bisa mengubah sebuah bahan. Dingin juga bisa.</p>
      <p>Hangatkan es batu, dan es itu mencair menjadi air. Dinginkan air itu, dan air membeku menjadi es lagi. Perubahan itu bisa <b>kembali</b>.</p>
      <p>Masak sebuah telur, dan telur itu menjadi putih dan padat. Dinginkan, dan telur tetap matang. Perubahan itu tidak bisa kembali.</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "Es dan telur, dipanaskan dan didinginkan",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "Setiap bahan punya sifatnya sendiri.", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "Ya di sebelah kiri. Tidak di sebelah kanan.", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "Balok yang sama, dipilah dengan cara baru setiap kali.", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "Zat padat tetap berbentuk sama.", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "Zat cair mengikuti bentuk wadahnya.", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "mangkuk" : "gelas"]] },
  stick3: { text: "Setiap bola dijatuhkan dari ketinggian yang sama.", facts: () => [["dijatuhkan dari", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `Sebuah bola ${b.name.toLowerCase()}.`, facts: () => [["dijatuhkan dari", `${M.DROP_CM} cm`], ["memantul kembali", `${b.cm} cm`]] }])),
  blocks4: { text: "Potongan yang sama, bentuk baru.", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "sebuah jembatan" : "sebuah menara"]] },
  ice5: { text: "Mencair saat hangat. Membeku saat dingin. Bisa kembali.", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["es mencair", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "Matang untuk selamanya. Tidak bisa kembali.", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "mentah atau sedang dimasak"]] },
};

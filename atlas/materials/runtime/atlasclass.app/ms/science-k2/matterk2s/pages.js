// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "Bab 7", title: "Bahan", sub: "benda diperbuat daripada apa",
    body: `
      <p class="lede">Segala-galanya diperbuat daripada sesuatu. Apa yang membentuknya ialah <b>bahan</b>nya.</p>
      <p>Ini ${M.MATS.length} bahan: ${M.MATS.map(m => m.name.toLowerCase()).join(', ')}.</p>
      <p>Setiap satu mempunyai <b>sifat</b>nya sendiri. Adakah ia keras atau lembut? Adakah ia boleh dibengkokkan? Bolehkah anda melihat menembusinya?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "Lima bahan",
  },
  {
    kicker: "7.1 · Tahun 2", title: "Asingkan mengikut sifat", sub: "satu ujian pada satu masa",
    body: `
      <p class="lede">Ahli sains mengasingkan benda mengikut sifatnya.</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} Ya: ${yesOf(t.key).join(', ')}.</li>`).join('')}</ul>
      <p>Setiap ujian mengasingkan bongkah yang sama dengan cara baharu.</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "Mengasingkan lima bongkah",
  },
  {
    kicker: "7.2 · Tahun 2", title: "Pepejal dan cecair", sub: "mengekalkan bentuk, atau mengambil bentuk",
    body: `
      <p class="lede">Sebuah bongkah ialah <b>pepejal</b>. Ia mengekalkan bentuknya sendiri, di mana-mana sahaja anda letakkannya.</p>
      <p>Air ialah <b>cecair</b>. Ia mengambil bentuk bekas yang mengisinya.</p>
      <p>Tuangkan ${M.WATER_ML} mL air daripada gelas tinggi ke dalam mangkuk lebar. Sekarang ia kelihatan rendah dan lebar. Tetapi ia air yang sama, dan jumlah yang sama.</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "Air yang sama, dua bentuk",
  },
  {
    kicker: "7.3 · Tahun 2", title: "Bahan terbaik untuk sesuatu kerja", sub: "ujilah",
    body: `
      <p class="lede">Bahan manakah yang menghasilkan bola melantun yang terbaik? Sebuah kelas menguji tiga biji bola.</p>
      <p>Mereka menjatuhkan setiap satu dari ketinggian ${M.DROP_CM} cm. Mereka melihat setinggi mana ia melantun kembali.</p>
      <table class="data"><tr><th>bola</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>melantun (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>Getah melantun paling tinggi. Ia bahan terbaik untuk bola melantun.</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "Tiga bola dijatuhkan",
  },
  {
    kicker: "7.4 · Tahun 2", title: "Kepingan kecil, benda baharu", sub: "bongkar, bina semula",
    body: `
      <p class="lede">Ini ${M.BLOCKS4} bongkah dalam sebuah menara.</p>
      <p>Bongkar menara itu. Gunakan ${M.BLOCKS4} bongkah yang sama untuk membina sebuah jambatan.</p>
      <p>Banyak benda besar diperbuat daripada kepingan kecil. Kepingan yang sama boleh dibina menjadi sesuatu yang baharu.</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "Menara menjadi jambatan",
  },
  {
    kicker: "7.5 · Tahun 2", title: "Memanaskan dan menyejukkan", sub: "ada perubahan yang boleh berbalik, ada yang tidak",
    body: `
      <p class="lede">Haba boleh mengubah sesuatu bahan. Penyejukan juga boleh.</p>
      <p>Panaskan seketul ais, dan ia cair menjadi air. Sejukkan air itu, dan ia membeku menjadi ais semula. Perubahan itu boleh <b>berbalik</b>.</p>
      <p>Masak sebiji telur, dan ia menjadi putih dan pejal. Sejukkannya, dan ia tetap masak. Perubahan itu tidak boleh berbalik.</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "Ais dan telur, dipanaskan dan disejukkan",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "Setiap bahan mempunyai sifatnya sendiri.", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "Ya di sebelah kiri. Tidak di sebelah kanan.", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "Bongkah yang sama, diasingkan dengan cara baharu setiap kali.", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "Pepejal mengekalkan bentuknya sendiri.", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "Cecair mengambil bentuk bekas yang mengisinya.", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "mangkuk" : "gelas"]] },
  stick3: { text: "Setiap bola dijatuhkan dari ketinggian yang sama.", facts: () => [["dijatuhkan dari", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `Sebiji bola ${b.name.toLowerCase()}.`, facts: () => [["dijatuhkan dari", `${M.DROP_CM} cm`], ["melantun kembali", `${b.cm} cm`]] }])),
  blocks4: { text: "Kepingan yang sama, bentuk baharu.", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "sebuah jambatan" : "sebuah menara"]] },
  ice5: { text: "Cair apabila panas. Membeku apabila sejuk. Ia boleh berbalik.", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["ais mencair", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "Masak untuk selama-lamanya. Ia tidak boleh berbalik.", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "mentah atau sedang dimasak"]] },
};

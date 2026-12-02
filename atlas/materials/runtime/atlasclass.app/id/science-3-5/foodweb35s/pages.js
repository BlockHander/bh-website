// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 9", title: "Jaring-jaring makanan dan siklus materi", sub: "tumbuhan, hewan, dan pengurai",
    body: `
      <p class="lede">Setiap makhluk hidup membutuhkan <b>materi</b> untuk membangun tubuhnya dan <b>energi</b> untuk hidup.</p>
      <p>Tumbuhan membuat makanan dari udara, air, dan sinar matahari. Hewan mendapat materi dan energi dengan memakan tumbuhan atau hewan lain. Ketika makhluk hidup mati, pengurai menguraikannya, dan materinya kembali ke tanah dan udara untuk dipakai lagi.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "Sebuah jaring-jaring makanan",
  },
  {
    kicker: "9.1 · Kelas 5", title: "Tumbuhan dibangun dari udara dan air", sub: "bukan dari tanah",
    body: `
      <p class="lede">Dari mana kayu sebuah pohon berasal? Sebagian besar dari <b>udara</b> dan <b>air</b>, bukan dari tanah.</p>
      <p>Sekitar 400 tahun lalu, Jan Baptist van Helmont menanam pohon dedalu seberat ${M.WILLOW.start} lb dalam pot berisi ${M.WILLOW.soil} lb tanah kering. Ia hanya memberinya air hujan. Setelah ${M.WILLOW.years} tahun pohon itu beratnya sekitar ${M.WILLOW.end} lb. Tanahnya hanya berkurang sekitar ${M.WILLOW.lostOz} ons.</p>
      ${rows(['', "di awal", `setelah ${M.WILLOW.years} tahun`], [['willow', `${M.WILLOW.start} lb`, `sekitar ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `kurang ${M.WILLOW.lostOz} oz`]])}
      <p>Van Helmont mengira semuanya berasal dari air. Sekarang kita tahu daun juga menyerap gas dari udara, yaitu <b>karbon dioksida</b>. Dengan sinar matahari, tumbuhan membangun tubuhnya dari karbon dioksida dan air.</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "Pohon dedalu van Helmont",
  },
  {
    kicker: "9.2 · Kelas 5", title: "Energi dari Matahari", sub: "energi dalam makanan dulunya adalah sinar matahari",
    body: `
      <p class="lede">Tumbuhan menangkap energi dari sinar matahari dan menyimpannya dalam makanan yang dibuatnya. Energi dalam makanan setiap hewan dulunya adalah energi dari Matahari.</p>
      <p><b>Rantai makanan</b> menunjukkan siapa memakan siapa: ${M.CHAIN.join(' → ')}. Anak panah menunjuk arah perjalanan energi, dari makanan ke pemakannya.</p>
      <p>Hewan memakai sebagian besar energi yang dimakannya untuk bergerak, tumbuh, dan tetap hangat. Hanya sekitar sepersepuluh yang diteruskan ke pemakan berikutnya (kira-kira saja; jumlahnya rekaan):</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "Sebuah rantai makanan",
  },
  {
    kicker: "9.3 · Kelas 5", title: "Jaring-jaring makanan", sub: "banyak rantai yang saling terhubung",
    body: `
      <p class="lede">Sebagian besar hewan memakan lebih dari satu jenis makanan. Banyak rantai makanan yang saling terhubung membentuk <b>jaring-jaring makanan</b>.</p>
      <ul class="rules">
        <li><b>Produsen</b> membuat makanannya sendiri: di sini, ${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}.</li>
        <li><b>Konsumen</b> memakan makhluk hidup lain: kelinci memakan tumbuhan, dan rubah serta burung hantu memakan hewan lain.</li>
      </ul>
      <p>Dalam jaring-jaring ini, tikus dimakan oleh ${M.eatenBy('mouse').join(', the ')}. Jika tikus menghilang, hewan-hewan itu akan kekurangan makanan.</p>
      <p>Titik merah mengikuti satu jalur: ${M.PATH3.join(' → ')}.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "Siapa memakan siapa",
  },
  {
    kicker: "9.4 · Kelas 5", title: "Pengurai dan daur materi", sub: "tidak ada yang terbuang",
    body: `
      <p class="lede"><b>Pengurai</b>, seperti cacing, jamur, dan bakteri, memakan tumbuhan mati, hewan mati, dan kotoran.</p>
      <p>Mereka menguraikannya menjadi potongan-potongan kecil. Mineralnya kembali ke tanah, dan gasnya kembali ke udara. Tumbuhan menyerapnya lagi.</p>
      <p>Jadi materi berputar dalam sebuah lingkaran: ${M.CYCLE.join(' → ')} → tumbuhan lagi.</p>
      <p>Tanpa pengurai, daun-daun mati akan menumpuk, dan tanah akan kehabisan hal yang dibutuhkan tumbuhan.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "Lingkaran materi",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}: seorang produsen. Ia membuat makanannya sendiri dari udara, air, dan sinar matahari.` : `${cap(n)}: seorang konsumen.`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "tidak ada: ia membuat makanan"], ["dimakan oleh", M.eatenBy(n).join(', ') || "tidak ada di sini"]] });
export const PLATES = {
  pot1: { text: "Pot berisi tanah kering, ditimbang sebelum dan sesudahnya.", facts: () => [["tanah pada awalnya", `${M.WILLOW.soil} lb`], ['lost', `sekitar ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "Pohon dedalu. Ia tumbuh dari bibit kecil menjadi pohon muda.", facts: s => [['year', String(M.year(s.c))], ["ditanam pada", `${M.WILLOW.start} lb`], [`setelah ${M.WILLOW.years} tahun`, `sekitar ${M.WILLOW.end} lb`]] },
  air1: { text: "Karbon dioksida dari udara, diserap oleh daun. Sebagian besar materi baru pohon itu berasal darinya.", facts: () => [["pohon bertambah", `sekitar ${M.GAIN} lb`]] },
  water1: { text: "Hujan meresap ke dalam tanah, dan akar menariknya naik ke dalam pohon.", facts: () => [] },
  bars1: { text: "Hasil penimbangan: pohon bertambah banyak, dan tanah hampir tidak berubah.", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → kurang ${M.WILLOW.lostOz} oz`]] },
  ground2: { text: "Sebuah padang rumput.", facts: () => [] },
  sun2: { text: "Matahari: sumber energi dalam setiap rantai makanan.", facts: () => [] },
  grass2: { text: "Rumput menangkap sinar matahari dan menyimpan energinya dalam makanan yang dibuatnya.", facts: () => [['energy', `${M.ENERGY[0]} satuan (rekaan)`]] },
  rabbit2: { text: "Kelinci memakan rumput dan mendapat sebagian energinya.", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "Rubah memakan kelinci dan mendapat sebagian energinya.", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "Setiap anak panah menunjuk dari makanan ke pemakannya: arah perjalanan energi.", facts: () => [] },
  energy2: { text: "Energi dari Matahari, diteruskan sepanjang rantai. Makin sedikit yang diteruskan pada setiap langkah.", facts: () => [["diteruskan pada setiap langkah", `sekitar 1/${M.TENTH}`]] },
  board3: { text: "Sebuah jaring-jaring makanan: banyak rantai makanan yang saling terhubung.", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "Setiap anak panah menuju dari makanan ke pemakannya.", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "Makanan bergerak melalui jaring-jaring, membawa materi dan energi.", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "Lantai hutan, tempat daun-daun mati jatuh dan membusuk.", facts: () => [] },
  plant4: { text: "Tumbuhan membangun tubuhnya dari udara, air, dan mineral dalam tanah.", facts: () => [] },
  animal4: { text: "Hewan memakan tumbuhan, dan materi tumbuhan menjadi tubuhnya.", facts: () => [] },
  waste4: { text: "Daun gugur, kotoran, dan tubuh yang mati: makanan bagi pengurai.", facts: () => [] },
  decomp4: { text: "Pengurai (cacing, jamur, bakteri) menguraikan sisa-sisa dan mengembalikannya ke tanah dan udara.", facts: () => [] },
  soil4: { text: "Tanah, yang menyimpan mineral yang dikembalikan pengurai.", facts: () => [] },
  loop4: { text: "Lingkaran yang dilalui materi.", facts: s => [["sekarang di", M.stage4(s.c)]] },
  matter4: { text: "Materi berputar: materi yang sama dipakai berulang kali.", facts: s => [["sekarang di", M.stage4(s.c)]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 9", title: "Siratan makanan dan kitaran jirim", sub: "tumbuhan, haiwan dan pengurai",
    body: `
      <p class="lede">Setiap benda hidup memerlukan <b>jirim</b> untuk membina badannya dan <b>tenaga</b> untuk hidup.</p>
      <p>Tumbuhan membuat makanan daripada udara, air dan cahaya matahari. Haiwan mendapat jirim dan tenaga dengan memakan tumbuhan atau haiwan lain. Apabila benda hidup mati, pengurai menguraikannya, dan jirim itu kembali ke tanah dan udara untuk digunakan semula.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "Siratan makanan",
  },
  {
    kicker: "9.1 · Tahun 5", title: "Tumbuhan dibina daripada udara dan air", sub: "bukan daripada tanah",
    body: `
      <p class="lede">Dari manakah kayu pokok datang? Kebanyakannya daripada <b>udara</b> dan <b>air</b>, bukan tanah.</p>
      <p>Kira-kira 400 tahun lalu, Jan Baptist van Helmont menanam pokok willow seberat ${M.WILLOW.start} lb dalam pasu berisi ${M.WILLOW.soil} lb tanah kering. Dia hanya memberinya air hujan. Selepas ${M.WILLOW.years} tahun pokok itu seberat kira-kira ${M.WILLOW.end} lb. Tanah itu hanya kehilangan kira-kira ${M.WILLOW.lostOz} auns.</p>
      ${rows(['', "pada permulaan", `selepas ${M.WILLOW.years} tahun`], [['willow', `${M.WILLOW.start} lb`, `kira-kira ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `${M.WILLOW.lostOz} oz kurang`]])}
      <p>Van Helmont menyangka semuanya air. Hari ini kita tahu daun juga menyerap gas daripada udara, iaitu <b>karbon dioksida</b>. Dengan menggunakan cahaya matahari, tumbuhan membina badannya daripada karbon dioksida dan air.</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "Pokok willow van Helmont",
  },
  {
    kicker: "9.2 · Tahun 5", title: "Tenaga daripada Matahari", sub: "tenaga dalam makanan dahulunya cahaya matahari",
    body: `
      <p class="lede">Tumbuhan menangkap tenaga daripada cahaya matahari dan menyimpannya dalam makanan yang dibuatnya. Tenaga dalam makanan setiap haiwan dahulunya tenaga daripada Matahari.</p>
      <p><b>Rantai makanan</b> menunjukkan siapa memakan siapa: ${M.CHAIN.join(' → ')}. Anak panah menunjuk ke arah tenaga bergerak, dari makanan kepada pemakan.</p>
      <p>Haiwan menggunakan kebanyakan tenaga yang dimakannya untuk bergerak, membesar dan kekal hangat. Hanya kira-kira satu persepuluh disalurkan kepada pemakan seterusnya (petua kasar; jumlah rekaan):</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "Rantai makanan",
  },
  {
    kicker: "9.3 · Tahun 5", title: "Siratan makanan", sub: "banyak rantai yang bersambung",
    body: `
      <p class="lede">Kebanyakan haiwan memakan lebih daripada satu jenis makanan. Menyambung banyak rantai makanan menghasilkan <b>siratan makanan</b>.</p>
      <ul class="rules">
        <li><b>Pengeluar</b> membuat makanan sendiri: di sini, ${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}.</li>
        <li><b>Pengguna</b> memakan benda hidup lain: arnab memakan tumbuhan, dan musang serta burung hantu memakan haiwan lain.</li>
      </ul>
      <p>Dalam siratan ini, tikus dimakan oleh ${M.eatenBy('mouse').join(', the ')}. Jika tikus lenyap, haiwan-haiwan itu akan mempunyai kurang makanan.</p>
      <p>Titik merah mengikuti satu laluan: ${M.PATH3.join(' → ')}.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "Siapa memakan siapa",
  },
  {
    kicker: "9.4 · Tahun 5", title: "Pengurai dan kitar jirim", sub: "tiada yang dibazirkan",
    body: `
      <p class="lede"><b>Pengurai</b>, seperti cacing, cendawan dan bakteria, memakan tumbuhan mati, haiwan mati dan najis.</p>
      <p>Mereka menguraikannya menjadi kepingan kecil. Mineral kembali ke dalam tanah, dan gas kembali ke udara. Tumbuhan menyerapnya semula.</p>
      <p>Jadi jirim bergerak dalam satu gelung: ${M.CYCLE.join(' → ')} → tumbuhan sekali lagi.</p>
      <p>Tanpa pengurai, daun mati akan bertimbun, dan tanah akan kehabisan apa yang diperlukan tumbuhan.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "Gelung jirim",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}: pengeluar. Ia membuat makanan sendiri daripada udara, air dan cahaya matahari.` : `${cap(n)}: pengguna.`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "tiada: ia membuat makanan"], ["dimakan oleh", M.eatenBy(n).join(', ') || "tiada di sini"]] });
export const PLATES = {
  pot1: { text: "Pasu tanah kering, ditimbang sebelum dan selepas.", facts: () => [["tanah pada permulaan", `${M.WILLOW.soil} lb`], ['lost', `kira-kira ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "Pokok willow. Ia membesar daripada anak pokok kecil menjadi pokok muda.", facts: s => [['year', String(M.year(s.c))], ["ditanam pada", `${M.WILLOW.start} lb`], [`selepas ${M.WILLOW.years} tahun`, `kira-kira ${M.WILLOW.end} lb`]] },
  air1: { text: "Karbon dioksida daripada udara, diserap oleh daun. Kebanyakan jirim baharu pokok itu datang daripadanya.", facts: () => [["pokok bertambah", `kira-kira ${M.GAIN} lb`]] },
  water1: { text: "Hujan meresap ke dalam tanah, dan akar menyedutnya ke atas ke dalam pokok.", facts: () => [] },
  bars1: { text: "Penimbangan: pokok bertambah banyak, dan tanah hampir tidak berubah.", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → ${M.WILLOW.lostOz} oz kurang`]] },
  ground2: { text: "Sebuah padang rumput.", facts: () => [] },
  sun2: { text: "Matahari: sumber tenaga dalam setiap rantai makanan.", facts: () => [] },
  grass2: { text: "Rumput menangkap cahaya matahari dan menyimpan tenaganya dalam makanan yang dibuatnya.", facts: () => [['energy', `${M.ENERGY[0]} unit (rekaan)`]] },
  rabbit2: { text: "Seekor arnab memakan rumput dan mendapat sebahagian tenaganya.", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "Seekor musang memakan arnab dan mendapat sebahagian tenaganya.", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "Setiap anak panah menunjuk dari makanan kepada pemakan: arah tenaga bergerak.", facts: () => [] },
  energy2: { text: "Tenaga daripada Matahari, disalurkan sepanjang rantai. Semakin sedikit disalurkan pada setiap langkah.", facts: () => [["disalurkan pada setiap langkah", `kira-kira 1/${M.TENTH}`]] },
  board3: { text: "Siratan makanan: banyak rantai makanan yang bersambung.", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "Setiap anak panah pergi dari makanan kepada pemakan.", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "Makanan bergerak melalui siratan, membawa jirim dan tenaga.", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "Lantai hutan, tempat daun mati gugur dan reput.", facts: () => [] },
  plant4: { text: "Tumbuhan membina badannya daripada udara, air dan mineral dalam tanah.", facts: () => [] },
  animal4: { text: "Haiwan memakan tumbuhan, dan jirimnya menjadi badannya.", facts: () => [] },
  waste4: { text: "Daun gugur, najis dan bangkai: makanan untuk pengurai.", facts: () => [] },
  decomp4: { text: "Pengurai (cacing, cendawan, bakteria) menguraikan sisa dan mengembalikannya ke tanah dan udara.", facts: () => [] },
  soil4: { text: "Tanah, yang menyimpan mineral yang dikembalikan oleh pengurai.", facts: () => [] },
  loop4: { text: "Gelung yang dilalui jirim.", facts: s => [["kini di", M.stage4(s.c)]] },
  matter4: { text: "Jirim berputar: jirim yang sama digunakan berulang kali.", facts: s => [["kini di", M.stage4(s.c)]] },
};

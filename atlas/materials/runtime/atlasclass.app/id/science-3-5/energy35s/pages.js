// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Energi", sub: "gerak, tabrakan, rangkaian listrik, dan sumber daya",
    body: `
      <p class="lede"><b>Energi</b> membuat benda bergerak, menyala, menjadi panas, dan mengeluarkan bunyi. Energi tidak pernah habis: energi berpindah dari satu tempat ke tempat lain dan berubah bentuk.</p>
      <p>Pada gambar, dua bola menggelinding menuruni dua papan miring dan menabrak dua gelas kertas. Bola yang dilepas dari tempat lebih tinggi bergerak lebih cepat di bawah, sehingga mendorong gelasnya lebih jauh.</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "Dua bola, dua papan miring",
  },
  {
    kicker: "4.1 · Kelas 4", title: "Kecepatan dan energi", sub: "makin cepat bergerak, makin banyak energinya",
    body: `
      <p class="lede">Benda yang bergerak memiliki <b>energi gerak</b>. Makin cepat benda bergerak, makin banyak energinya.</p>
      <p>Bola yang dilepas dari tempat yang lebih tinggi pada papan miring bergerak lebih cepat saat sampai di bawah. Bola itu punya lebih banyak energi untuk diberikan, sehingga mendorong gelas lebih jauh. Sebuah kelas mengujinya (hasil rekaan):</p>
      ${rows(["dilepas dari", "gelas bergeser"], M.RAMP_TEST.map(([h, d]) => [`tinggi ${h} cm`, `${d} cm`]))}
      <p>Lihat polanya: setiap ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} cm lebih tinggi, gelas bergeser ${M.PER10} cm lebih jauh.</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "Dilepas dari 30 cm dan dari 10 cm",
  },
  {
    kicker: "4.2 · Kelas 4", title: "Energi dalam tabrakan", sub: "saat benda bertabrakan, energi berpindah dan berubah",
    body: `
      <p class="lede">Ketika dua benda <b>bertabrakan</b>, energi berpindah dari satu benda ke benda yang lain.</p>
      <p>Bola merah menggelinding dan menabrak bola biru. Bola merah berhenti. Bola biru menggelinding pergi: energinya berpindah ke bola biru.</p>
      <p>Kamu juga mendengar bunyi tak. Sebagian energi berubah menjadi <b>bunyi</b>, dan sedikit menjadi <b>panas</b>. Batang-batang menghitungnya dalam satuan rekaan: bola merah punya ${M.E_BEFORE}. Setelah tabrakan, bola biru punya ${M.E_AFTER}, dan ${M.E_LOST} menjadi bunyi dan panas. Tidak ada yang hilang.</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "Sebuah bola menabrak bola yang diam",
  },
  {
    kicker: "4.3 · Kelas 4", title: "Energi yang berpindah", sub: "bunyi, cahaya, panas, dan arus listrik",
    body: `
      <p class="lede">Energi berpindah dari satu tempat ke tempat lain. Energi dapat merambat sebagai <b>bunyi</b>, <b>cahaya</b>, <b>panas</b>, dan <b>arus listrik</b>.</p>
      <p>Gambar ini adalah sebuah <b>rangkaian listrik</b>: baterai, kabel, saklar, dan lampu dalam satu lingkaran. Ketika saklar tertutup, lingkarannya utuh. Arus membawa energi dari baterai ke lampu, dan lampu mengeluarkan cahaya dan panas.</p>
      <p>Ketika saklar terbuka, lingkarannya terputus. Arus berhenti, dan lampu menjadi gelap.</p>
      <p>Kabel membawa energi dari pembangkit listrik ke rumah-rumah dengan cara yang sama.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "Sebuah baterai, saklar, dan lampu",
  },
  {
    kicker: "4.4 · Kelas 4", title: "Mengubah energi", sub: "merancang alat yang mengubah energi",
    body: `
      <p class="lede">Banyak alat mengubah energi dari satu bentuk ke bentuk lain. Kipas mengubah energi listrik menjadi gerak. Lampu mengubahnya menjadi cahaya.</p>
      <p>Sebuah kelas merancang kipas yang bekerja dengan sinar matahari. <b>Panel surya</b> mengubah cahaya menjadi energi listrik, dan <b>motor</b> mengubahnya menjadi gerak. Kriteria dan batasan mereka (angka rekaan):</p>
      <ul class="rules">
        <li>Kriteria: kipas berputar paling sedikit ${M.NEED.turns} kali per menit di bawah sinar matahari.</li>
        <li>Batasan: harga panel tidak lebih dari $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'panel', "putaran per menit", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>Hanya rancangan ${M.BEST} yang memenuhi kriteria dan batasan itu.</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "Sebuah panel surya memutar kipas",
  },
  {
    kicker: '4.5 · Grade 4', title: "Sumber energi", sub: "terbarukan dan tak terbarukan",
    body: `
      <p class="lede">Energi yang kita pakai berasal dari <b>sumber daya alam</b>.</p>
      <ul class="rules">
        <li>Sumber daya <b>tak terbarukan</b> bisa habis. Minyak, gas alam, dan batu bara adalah <b>bahan bakar fosil</b>: terbentuk dari tumbuhan dan hewan purba selama jutaan tahun. Bahan bakar pembangkit nuklir ditambang dari batuan.</li>
        <li>Sumber daya <b>terbarukan</b> tergantikan secara alami: sinar matahari, angin, air yang mengalir, serta kayu dan tumbuhan lainnya.</li>
      </ul>
      ${rows(['source', "bagian dari energi AS, 2023"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>Bahan bakar fosil menyumbang sekitar ${M.FOSSIL}% energi yang dipakai negara itu. Membakarnya mengeluarkan asap dan gas ke udara, dan menggalinya mengubah daratan. Energi terbarukan menimbulkan lebih sedikit polusi, tetapi juga mengubah lahan tempat ia dibangun.</p>
      <p class="small">Angka dari Badan Informasi Energi AS (U.S. Energy Information Administration), dibulatkan, sehingga jumlahnya tidak tepat 100%.</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "Dari mana energi AS berasal, 2023",
  },
];

export const PLATES = {
  floor1: { text: "Lantai datar. Gelas-gelas bergeser di atasnya setelah ditabrak.", facts: () => [] },
  high1: { text: `Bola yang dilepas dari ketinggian ${M.HIGH[0]} cm. Bola itu bergerak lebih cepat di bawah.`, facts: s => [["kecepatan sekarang", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)} (satuan gambar)`]] },
  low1: { text: `Bola yang dilepas dari ketinggian ${M.LOW[0]} cm. Bola itu bergerak lebih lambat di bawah.`, facts: s => [["kecepatan sekarang", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)} (satuan gambar)`]] },
  cupHigh1: { text: "Gelas yang ditabrak bola yang lebih cepat. Energi yang lebih besar mendorongnya lebih jauh.", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "Gelas yang ditabrak bola yang lebih lambat. Gelas itu bergeser lebih dekat.", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "Lantai yang licin. Bola-bola menggelinding lurus.", facts: () => [] },
  ballA2: { text: "Bola yang menggelinding. Bola ini punya energi gerak sampai menabrak.", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "Bola yang ditabrak. Energi berpindah ke bola ini, dan bola ini menggelinding pergi.", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "Bunyi tak. Sebagian energi menjadi bunyi, dan sedikit menjadi panas.", facts: () => [["bunyi dan panas", `${M.E_LOST} unit`]] },
  bars2: { text: "Energi dalam satuan rekaan. Totalnya tetap sama sebelum dan sesudah.", facts: s => { const [a, b, l] = M.bars2(s.c); return [["bola yang menggelinding", String(a)], ["bola yang ditabrak", String(b)], ["bunyi dan panas", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "Papan yang menahan rangkaian.", facts: () => [] },
  battery3: { text: "Baterai menyimpan energi dan mendorong arus mengelilingi lingkaran.", facts: () => [] },
  wires3: { text: "Kabel: jalur bagi arus, mengelilingi seluruh lingkaran.", facts: () => [] },
  switch3: { text: "Saklar menutup lingkaran atau memutuskannya.", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "Lampu. Arus memanaskan kawat tipisnya sampai berpijar.", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "Cahaya dan panas: energi yang keluar dari lampu.", facts: () => [] },
  current3: { text: "Arus mengalir hanya ketika lingkarannya tertutup.", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "Meja tempat kelas menguji kipasnya.", facts: () => [] },
  sun4: { text: "Matahari, sumber energi cahaya.", facts: () => [] },
  rays4: { text: "Sinar matahari membawa energi ke panel.", facts: () => [] },
  panel4: { text: "Panel surya mengubah energi cahaya menjadi energi listrik.", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "Kabel membawa arus ke motor.", facts: () => [] },
  motor4: { text: "Motor mengubah energi listrik menjadi gerak.", facts: () => [] },
  fan4: { text: `Kipas yang berputar. Rancangan ${M.BEST} berputar ${best[2]} kali per menit.`, facts: () => [["putaran per menit", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "Setiap batang adalah bagian satu sumber dari seluruh energi yang dipakai AS pada 2023.", facts: () => [["dari bahan bakar fosil", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};

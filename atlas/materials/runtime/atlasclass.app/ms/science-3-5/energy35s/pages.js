// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Tenaga", sub: "gerakan, perlanggaran, litar dan sumber",
    body: `
      <p class="lede"><b>Tenaga</b> ialah apa yang membuat benda bergerak, menyala, menjadi panas dan mengeluarkan bunyi. Ia tidak pernah habis: ia berpindah dari satu tempat ke tempat lain dan bertukar bentuk.</p>
      <p>Dalam rajah, dua biji bola bergolek menuruni dua lereng dan melanggar dua cawan kertas. Bola yang dilepaskan dari tempat yang lebih tinggi bergerak lebih laju di bawah, jadi ia menolak cawannya lebih jauh.</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "Dua biji bola, dua lereng",
  },
  {
    kicker: "4.1 · Tahun 4", title: "Laju dan tenaga", sub: "semakin laju ia bergerak, semakin banyak tenaga yang dimilikinya",
    body: `
      <p class="lede">Benda yang bergerak mempunyai <b>tenaga gerakan</b>. Semakin laju ia bergerak, semakin banyak tenaga yang dimilikinya.</p>
      <p>Bola yang dilepaskan dari bahagian lereng yang lebih tinggi bergerak lebih laju apabila sampai di bawah. Ia mempunyai lebih banyak tenaga untuk diberikan, jadi ia menolak cawan lebih jauh. Sebuah kelas menguji perkara ini (keputusan rekaan):</p>
      ${rows(["dilepaskan dari", "cawan menggelongsor"], M.RAMP_TEST.map(([h, d]) => [`${h} cm tinggi`, `${d} cm`]))}
      <p>Lihat coraknya: setiap ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} cm lebih tinggi, cawan menggelongsor ${M.PER10} cm lebih jauh.</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "Dilepaskan dari 30 cm dan dari 10 cm",
  },
  {
    kicker: "4.2 · Tahun 4", title: "Tenaga dalam perlanggaran", sub: "apabila benda berlanggar, tenaga berpindah dan berubah",
    body: `
      <p class="lede">Apabila dua benda <b>berlanggar</b>, tenaga berpindah daripada satu kepada yang lain.</p>
      <p>Bola merah bergolek dan melanggar bola biru. Bola merah berhenti. Bola biru bergolek pergi: tenaga telah berpindah kepadanya.</p>
      <p>Anda juga mendengar bunyi “klak”. Sebahagian tenaga bertukar menjadi <b>bunyi</b>, dan sedikit menjadi <b>haba</b>. Bar mengira dalam unit rekaan: bola merah mempunyai ${M.E_BEFORE}. Selepas perlanggaran, bola biru mempunyai ${M.E_AFTER}, dan ${M.E_LOST} menjadi bunyi dan haba. Tiada satu pun yang hilang.</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "Sebiji bola melanggar bola yang diam",
  },
  {
    kicker: "4.3 · Tahun 4", title: "Tenaga yang bergerak", sub: "bunyi, cahaya, haba dan arus elektrik",
    body: `
      <p class="lede">Tenaga berpindah dari satu tempat ke tempat lain. Ia boleh bergerak sebagai <b>bunyi</b>, <b>cahaya</b>, <b>haba</b> dan <b>arus elektrik</b>.</p>
      <p>Rajah ini ialah sebuah <b>litar</b>: bateri, wayar, suis dan mentol dalam satu gelung. Apabila suis ditutup, gelung lengkap. Arus membawa tenaga dari bateri ke mentol, dan mentol mengeluarkan cahaya dan haba.</p>
      <p>Apabila suis dibuka, gelung terputus. Arus berhenti, dan mentol menjadi gelap.</p>
      <p>Wayar membawa tenaga dari loji kuasa ke rumah dengan cara yang sama.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "Sebuah bateri, suis dan mentol",
  },
  {
    kicker: "4.4 · Tahun 4", title: "Menukar tenaga", sub: "mereka bentuk peranti yang menukar tenaga",
    body: `
      <p class="lede">Banyak peranti menukar tenaga daripada satu bentuk kepada bentuk yang lain. Kipas menukar tenaga elektrik menjadi gerakan. Lampu menukarnya menjadi cahaya.</p>
      <p>Sebuah kelas mereka bentuk kipas yang berjalan dengan cahaya matahari. <b>Panel suria</b> menukar cahaya menjadi tenaga elektrik, dan <b>motor</b> menukarnya menjadi gerakan. Kriteria dan kekangannya (nombor rekaan):</p>
      <ul class="rules">
        <li>Kriteria: kipas berputar sekurang-kurangnya ${M.NEED.turns} kali seminit di bawah cahaya matahari.</li>
        <li>Kekangan: panel tidak melebihi harga $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'panel', "putaran seminit", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>Hanya reka bentuk ${M.BEST} yang memenuhi kriteria dan kekangan itu.</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "Panel suria memutarkan kipas",
  },
  {
    kicker: '4.5 · Grade 4', title: "Sumber tenaga", sub: "boleh diperbaharui dan tidak boleh diperbaharui",
    body: `
      <p class="lede">Tenaga yang kita gunakan datang daripada <b>sumber asli</b>.</p>
      <ul class="rules">
        <li>Sumber <b>tidak boleh diperbaharui</b> akan habis. Minyak, gas asli dan arang batu ialah <b>bahan api fosil</b>: ia terbentuk daripada tumbuhan dan haiwan purba selama berjuta-juta tahun. Bahan api untuk loji kuasa nuklear dilombong daripada batuan.</li>
        <li>Sumber <b>boleh diperbaharui</b> diganti secara semula jadi: cahaya matahari, angin, air yang bergerak, serta kayu dan tumbuhan lain.</li>
      </ul>
      ${rows(['source', "bahagian tenaga AS, 2023"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>Bahan api fosil menyumbang kira-kira ${M.FOSSIL}% daripada tenaga yang digunakan negara itu. Membakarnya melepaskan asap dan gas ke udara, dan menggalinya mengubah tanah. Tenaga boleh diperbaharui menyebabkan kurang pencemaran, tetapi ia juga mengubah tanah tempat ia dibina.</p>
      <p class="small">Bahagian daripada U.S. Energy Information Administration, dibundarkan, jadi jumlahnya tidak tepat 100%.</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "Dari mana tenaga AS datang, 2023",
  },
];

export const PLATES = {
  floor1: { text: "Lantai yang rata. Cawan menggelongsor di atasnya selepas dilanggar.", facts: () => [] },
  high1: { text: `Bola dilepaskan dari ${M.HIGH[0]} cm ke atas. Ia bergerak lebih laju di bawah.`, facts: s => [["laju sekarang", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)} (unit rajah)`]] },
  low1: { text: `Bola dilepaskan dari ${M.LOW[0]} cm ke atas. Ia bergerak lebih perlahan di bawah.`, facts: s => [["laju sekarang", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)} (unit rajah)`]] },
  cupHigh1: { text: "Cawan yang dilanggar oleh bola yang lebih laju. Lebih banyak tenaga menolaknya lebih jauh.", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "Cawan yang dilanggar oleh bola yang lebih perlahan. Ia menggelongsor lebih dekat.", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "Lantai yang licin. Bola bergolek dalam garis lurus.", facts: () => [] },
  ballA2: { text: "Bola yang bergolek. Ia mempunyai tenaga gerakan sehingga ia melanggar.", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "Bola yang dilanggar. Tenaga berpindah kepadanya, dan ia bergolek pergi.", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "Bunyi klak. Sebahagian tenaga menjadi bunyi, dan sedikit menjadi haba.", facts: () => [["bunyi dan haba", `${M.E_LOST} unit`]] },
  bars2: { text: "Tenaga dalam unit rekaan. Jumlahnya kekal sama sebelum dan selepas.", facts: s => { const [a, b, l] = M.bars2(s.c); return [["bola yang bergolek", String(a)], ["bola yang dilanggar", String(b)], ["bunyi dan haba", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "Papan yang memegang litar.", facts: () => [] },
  battery3: { text: "Bateri menyimpan tenaga dan menolak arus mengelilingi gelung.", facts: () => [] },
  wires3: { text: "Wayar: laluan untuk arus, mengelilingi sepenuhnya.", facts: () => [] },
  switch3: { text: "Suis menutup gelung atau memutuskannya.", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "Mentol. Arus memanaskan wayar nipisnya sehingga ia berpijar.", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "Cahaya dan haba: tenaga yang keluar dari mentol.", facts: () => [] },
  current3: { text: "Arus mengalir hanya apabila gelung ditutup.", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "Meja tempat kelas menguji kipasnya.", facts: () => [] },
  sun4: { text: "Matahari, sumber tenaga cahaya.", facts: () => [] },
  rays4: { text: "Cahaya matahari membawa tenaga ke panel.", facts: () => [] },
  panel4: { text: "Panel suria menukar tenaga cahaya menjadi tenaga elektrik.", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "Wayar membawa arus ke motor.", facts: () => [] },
  motor4: { text: "Motor menukar tenaga elektrik menjadi gerakan.", facts: () => [] },
  fan4: { text: `Kipas, berputar. Reka bentuk ${M.BEST} berputar ${best[2]} kali seminit.`, facts: () => [["putaran seminit", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "Setiap bar ialah bahagian satu sumber daripada semua tenaga yang digunakan AS pada 2023.", facts: () => [["daripada bahan api fosil", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};

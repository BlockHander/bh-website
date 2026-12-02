// Chapter 2 of Statics, page by page: equilibrium of a particle (the free-body diagram, springs, cables and pulleys,
// coplanar force systems, a design load, and three-dimensional systems). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const R = M.RING, S = M.SPR, P = M.PUL, D = M.D3;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Keseimbangan suatu zarah", sub: "ΣF = 0",
    body: `
      <p class="lede">Jasad berada dalam <b>keseimbangan</b> apabila ia pegun, atau bergerak dengan halaju malar. Menurut hukum pertama Newton, itu berlaku tepat apabila hasil tambah daya padanya ialah sifar: <b>ΣF</b> = <b>0</b>.</p>
      <p>Apabila semua daya bertemu pada satu titik, jasad boleh dianggap sebagai <b>zarah</b>. Di sini peti ${R.m} kg tergantung pada gelang yang dipegang oleh dua kabel. Tiga daya bertindak pada gelang: dua tegangan kabel dan berat peti, <i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N.</p>
      <p>Langkah pertama dalam setiap masalah statik ialah <b>gambar rajah jasad bebas</b>: lukis jasad itu sahaja, dibebaskan daripada segala yang menyentuhnya, dan lukis setiap daya yang dikenakan oleh benda-benda itu padanya. Tiada yang lain. Dalam rajah, tiga daya pada gelang tumbuh daripadanya.</p>
      <p>Kabel hanya boleh menarik, sepanjang panjangnya sendiri. Jadi arah setiap tegangan diketahui sebelum sebarang pengiraan; hanya saiznya yang tidak diketahui. Dua anu, dan dalam satah, dua persamaan: ΣF<sub>x</sub> = 0 dan ΣF<sub>y</sub> = 0.</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: "Gelang dan gambar rajah jasad bebasnya",
  },
  {
    kicker: '2.1', title: "Spring", sub: "F = ks",
    body: `
      <p class="lede">Spring kenyal linear menarik balik dengan daya berkadar dengan sejauh mana ia diregangkan (atau menolak, jika dimampatkan): <i>F</i> = <i>ks</i>.</p>
      <p><i>k</i> ialah <b>kekukuhan</b> dalam N/m, dan <i>s</i> = <i>l</i> − <i>l</i><sub>0</sub> ialah <b>canggaan</b>: panjang spring sekarang tolak panjangnya yang tidak diregang.</p>
      <p>Beban ${S.m} kg digantung pada spring dengan <i>k</i> = ${S.k} N/m dan <i>l</i><sub>0</sub> = ${S.l0} m. Ketika pegun, spring menanggung seluruh berat:</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>jadi panjangnya ${f(S.l, 3)} m apabila tergantung. Dalam rajah, beban diturunkan dengan tangan: selagi tangan masih menanggung sebahagiannya (biru), spring kurang diregangkan. Regangan spring mengukur dayanya, begitulah cara penimbang spring berfungsi.</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: "Spring menanggung beban",
  },
  {
    kicker: '2.2', title: "Kabel dan takal", sub: "takal mengalihkan arah daya, ia tidak mengubah daya itu",
    body: `
      <p class="lede">Statik menganggap kabel tidak berjisim dan tidak boleh dipanjangkan, dan takal tanpa geseran. Maka kabel membawa <b>tegangan yang sama</b> di mana-mana sepanjangnya, walaupun ia membengkok pada takal.</p>
      <p>Blok ${P.m} kg tergantung pada kabel melalui takal, jadi tegangannya ialah <i>T</i> = ${f(P.W)} N pada kedua-dua sisi, walau pada sudut mana hujung bebas meninggalkannya.</p>
      <p>Namun gandar takal merasai kedua-dua tegangan. Dengan hujung bebas pada θ daripada garis mencancang, kedua-duanya berjumlah</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', "beban pada gandar"], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>Takal yang memusingkan tali terus ke belakang pada dirinya sendiri menanggung beban dua kali ganda. Itulah yang mesti direka untuk pendakapnya.</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: "Kabel melalui takal tanpa geseran",
  },
  {
    kicker: '2.3', title: "Sistem daya sesatah", sub: "dua persamaan, dua anu",
    body: `
      <p class="lede">Kembali kepada gelang. Dengan <i>x</i> ke kanan dan <i>y</i> ke atas, tulis komponen setiap daya dan sifarkan kedua-dua hasil tambah.</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>Persamaan pertama memberikan <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub>; gantikan ke dalam persamaan kedua:</p>
      ${tbl(['', 'tension'], [["<i>T</i><sub>1</sub> (kabel 30°)", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub> (kabel 45°)", `${f(R.T2)} N`]])}
      <p>Kedua-dua tegangan positif, jadi kedua-dua kabel benar-benar menarik: arah yang dianggarkan betul. Jawapan negatif bermakna kabel mesti menolak, yang mustahil.</p>
      <p>Dilukis hujung ke pangkal, tiga daya dalam keseimbangan menutup sebuah segi tiga (di sebelah kanan rig). Setiap tegangan kurang daripada berat di sini, tetapi ratakan kabel dan ia akan melebihinya.</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: "Segi tiga daya bagi gelang",
  },
  {
    kicker: '2.4', title: "Beban selamat terbesar", sub: "kabel mana yang gagal dahulu",
    body: `
      <p class="lede">Reka bentuk memutarbalikkan soalan: diberi apa yang boleh ditanggung oleh setiap kabel, seberat mana peti yang boleh digantung?</p>
      <p>Persamaan dalam 2.3 adalah linear, jadi setiap tegangan ialah pecahan tetap daripada berat: <i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i> dan <i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i>. Jika sama ada kabel putus pada ${M.CAP} N, kabel 45° mencapainya dahulu:</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>Pada beban itu, kabel 1 hanya menanggung ${f(M.K1 * M.WMAX, 0)} N. Dalam rajah, peti membesar daripada 100 kg kepada 260 kg; melepasi ${f(M.MMAX, 0)} kg kabel 45° bertukar merah.</p>
      <p>Sentiasa semak setiap anggota terhadap hadnya sendiri: yang menentukan tidak selalunya yang kelihatan paling curam.</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: "Rig dibebani sehingga kabel gagal",
  },
  {
    kicker: '2.5', title: "Sistem tiga dimensi", sub: "tiga persamaan, tiga anu",
    body: `
      <p class="lede">Dalam ruang ΣF = 0 memberikan tiga persamaan, ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0, cukup untuk tiga tegangan yang tidak diketahui.</p>
      <p>Peti ${D.m} kg (<i>W</i> = ${f(D.W, 0)} N) tergantung pada gelang O pada kabel ke A (${D.A.join(', ')}) m, B (${D.B.join(', ')}) m dan C (${D.C.join(', ')}) m. Tulis setiap tegangan sebagai <i>T</i> didarab vektor unitnya (bab 1.5): OA dan OB panjangnya 3 m, OC 5 m.</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>Jadi <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub>, kemudian <i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>, dan (20/9)<i>T</i><sub>A</sub> = 981 N:</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: "Peti yang digantung pada tiga kabel",
  },
];

export const PLATES = {
  ring: { text: "Gelang, dibebaskan: dua tegangan kabel sepanjang kabel dan berat yang tergantung di bawah. Hasil tambahnya ialah sifar.",
    facts: () => [["<i>W</i> = <i>mg</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  spring: { text: "Daya spring ialah k didarab regangan. Selagi tangan membantu menahan beban, spring kurang meregang.",
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [["regangan <i>s</i>", `${f(p.s, 3)} m`], ["daya spring <i>ks</i>", `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: "Tegangan sama pada kedua-dua sisi. Gandar menanggung hasil tambah vektornya.",
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [["<i>T</i>", `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ["beban pada gandar", `${f(M.axleOf(th))} N`]]; } },
  solve: { text: "Tiga daya dalam keseimbangan, digelongsorkan hujung ke pangkal, membentuk segi tiga tertutup.",
    facts: () => [["<i>W</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  maxload: { text: `Setiap tegangan bertambah selaras dengan beban. Kabel 45° mencapai ${M.CAP} N dahulu.`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ["<i>T</i><sub>1</sub>", `${f(M.K1 * W, 0)} N`], ["<i>T</i><sub>2</sub>", `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: "Tiga kabel dalam ruang menahan gelang. Setiap tegangan bertindak sepanjang kabelnya sendiri.",
    facts: () => [["<i>T</i><sub>A</sub>", `${f(D.TA, 2)} N`], ["<i>T</i><sub>B</sub>", `${f(D.TB, 2)} N`], ["<i>T</i><sub>C</sub>", `${f(D.TC, 2)} N`]] },
};

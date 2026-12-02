// Chapter 4 of Statics, page by page: equilibrium of a rigid body (conditions, supports and their reactions, free-body
// diagrams and the three equations in 2D, two- and three-force members, equilibrium in 3D, and constraints and
// statical determinacy). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const SB = M.SB, BR = M.BR, PT = M.PLT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 15 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Kesetimbangan benda tegar", sub: "gaya dan momen sama-sama setimbang",
    body: `
      <p class="lede">Partikel hanya perlu gaya-gayanya setimbang. Benda nyata juga dapat berputar, sehingga perlu satu syarat lagi: momen-momennya juga harus setimbang.</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>Pada bidang itu berarti tiga persamaan: Σ<i>F</i><sub>x</sub> = 0, Σ<i>F</i><sub>y</sub> = 0, dan Σ<i>M</i><sub>O</sub> = 0 terhadap titik O mana pun yang kamu suka.</p>
      <p>Beban ${M.BM.P} kN berada pada balok ${M.BM.L} m dengan sendi di A dan rol di B. Ambil momen terhadap A, sehingga bilangan tak diketahui di A hilang sendiri:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>Dengan beban berjarak ${M.A_TEXT} m dari A, <i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN dan Σ<i>F</i><sub>y</sub> = 0 menyisakan <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN. Gelindingkan beban sepanjang balok, seperti pada gambar, dan tumpuan yang lebih dekat selalu menanggung lebih besar.</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "Beban yang menggelinding sepanjang balok",
  },
  {
    kicker: '4.1', title: "Tumpuan dan reaksi", sub: "tumpuan mendorong balik dengan cara-cara yang menghentikan gerak",
    body: `
      <p class="lede">Tumpuan memberikan gaya pada setiap arah yang dicegahnya agar benda tidak bergerak, dan momen bila ia mencegah berputar. Itulah <b>reaksi</b>, bilangan tak diketahui pada diagram benda bebas.</p>
      ${tbl(['support', 'unknowns', "yang dapat diberikannya"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p><b>Rol</b> hanya menghentikan gerak masuk ke permukaannya, sehingga memberikan satu gaya tegak lurus permukaan. <b>Sendi</b> menghentikan geseran ke segala arah tetapi membiarkan batang berputar: dua komponen gaya. <b>Tumpuan jepit</b> menghentikan rotasi juga, sehingga menambah satu momen. <b>Kabel</b> atau penghubung berujung sendi menarik sepanjang garisnya sendiri.</p>
      <p>Arah yang kamu gambar untuk bilangan tak diketahui tidak penting: jawaban negatif hanya berarti ia bekerja ke arah sebaliknya. Yang penting adalah menggambar setiap reaksi yang dapat diberikan tumpuan, dan tidak satu pun yang tidak dapat diberikannya.</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "Empat tumpuan dan reaksinya",
  },
  {
    kicker: '4.2', title: "Menyelesaikan dalam dua dimensi", sub: "benda bebas, lalu tiga persamaan",
    body: `
      <p class="lede">Resepnya: lepaskan benda, ganti setiap tumpuan dengan reaksinya, uraikan setiap beban, lalu tulis tiga persamaan, dengan memilih titik momen yang menghilangkan bilangan tak diketahui sebanyak mungkin.</p>
      <p>Balok ini membawa beban ${SB.P} kN pada kemiringan 3-4-5 di ${SB.xP} m (<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN, <i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN) dan ${SB.w} kN/m sepanjang 3 m terakhirnya, yang bekerja sebagai ${f(SB.W, 0)} kN pada ${SB.xW} m (3.6).</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN ke atas`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN ke atas`], ["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN ke kanan`]])}
      <p>Periksa dengan persamaan keempat, momen terhadap B: −11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0. Setimbang.</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "Balok yang dilepaskan dan reaksinya",
  },
  {
    kicker: '4.3', title: "Batang dua gaya", sub: "sama besar, berlawanan, sepanjang batang",
    body: `
      <p class="lede">Batang yang dibebani hanya di dua titik, tanpa beban di antaranya, adalah <b>batang dua gaya</b>. Agar setimbang, kedua gaya harus sama besar, berlawanan arah, dan sepanjang garis yang melalui kedua titik itu.</p>
      <p>Jadi arahnya diketahui tanpa menghitung, dan hanya satu bilangan tak diketahui yang tersisa: besarnya. Batang tekan, penghubung, dan batang rangka adalah batang dua gaya.</p>
      <p>Batang tekan CD menopang balok braket ${BR.L} m yang menanggung ${BR.P} kN di ujungnya. Batang tekan itu miring 45°, sehingga mendorong balok di D sepanjang garis itu. Momen terhadap pin A pada balok:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>memberikan <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN, tekan. Batang tekan menanggung lebih dari dua kali beban karena dipasang lebih dekat ke dinding daripada beban.</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "Braket yang ditopang batang tekan dua gaya",
  },
  {
    kicker: '4.4', title: "Batang tiga gaya", sub: "tiga gaya bertemu di satu titik",
    body: `
      <p class="lede">Bila benda setimbang di bawah tepat tiga gaya, garis kerja ketiganya harus melalui satu titik (atau semuanya sejajar). Jika tidak, gaya ketiga akan memiliki momen terhadap titik temu kedua gaya lainnya.</p>
      <p>Balok braket AB adalah batang tiga gaya: beban ${BR.P} kN, gaya batang tekan di D, dan gaya pin di A. Garis beban (<i>x</i> = 3 m) dan garis batang tekan (<i>y</i> = <i>x</i> − 2) bertemu di K (${BR.K.map(v => f(v, 0)).join(', ')}) m. Jadi gaya pin di A harus mengarah sepanjang AK, kemiringan 1 banding 3.</p>
      <p>Persamaannya sepakat: pada balok, Σ<i>F</i><sub>x</sub> = 0 memberikan <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN dan Σ<i>F</i><sub>y</sub> = 0 memberikan <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN. Itu ${f(BR.A, 2)} kN, menarik A ke dalam dan ke bawah, sepanjang garis 3 banding 1 melalui K.</p>
      <p>Pin menarik ke bawah karena batang tekan mendorong ke atas lebih kuat daripada beban mendorong ke bawah.</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "Tiga garis kerja yang bertemu di K",
  },
  {
    kicker: '4.5', title: "Kesetimbangan dalam tiga dimensi", sub: "enam persamaan",
    body: `
      <p class="lede">Dalam ruang, ΣF = 0 dan ΣM = 0 masing-masing adalah tiga persamaan: enam semuanya. Benda yang ditumpu tumpuan yang lebih umum (sambungan bola-dan-soket, bantalan jurnal, engsel) dapat membutuhkan keenamnya.</p>
      <p>Pelat ${PT.a} m × ${PT.b} m bertumpu pada kolom di A (0, 0), B (${PT.a}, 0), dan C (0, ${PT.b}) m, dan menanggung ${PT.P} kN di (${PT.x}, ${PT.y}) m. Semua gaya vertikal, jadi hanya tiga persamaan yang berguna: Σ<i>F</i><sub>z</sub>, dan momen terhadap sumbu <i>x</i> dan <i>y</i>, yang melalui A.</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>Pindahkan beban melewati garis BC dan <i>A</i><sub>z</sub> akan bernilai negatif: kolom A harus menarik pelat ke bawah, dan kolom yang hanya mendorong akan membiarkan pelat terguling.</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "Pelat di atas tiga kolom",
  },
  {
    kicker: '4.6', title: "Kekangan dan ketentuan statis", sub: "tumpuan yang cukup, dan yang tepat",
    body: `
      <p class="lede">Tiga persamaan dapat mencari tiga bilangan tak diketahui. Apakah reaksi dapat dicari dengan statika saja bergantung pada berapa banyak reaksi itu, dan bagaimana susunannya.</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>Statis tak tentu</b>: reaksi lebih banyak daripada persamaan. Tumpuan tambahan itu <b>berlebih</b>; menemukan bagiannya membutuhkan kekakuan balok (mekanika bahan), bukan statika.</p>
      <p><b>Kekangan tidak memadai</b>: reaksinya cukup banyak, tetapi semuanya sejajar (atau semuanya melalui satu titik), sehingga tidak dapat menahan setiap gerakan. Tiga rol pada permukaan datar menghasilkan tiga gaya vertikal dan tidak ada yang mencegah balok menggelinding ke samping, seperti ditunjukkan sentuhan pada gambar.</p>
      <p>Sebelum menyelesaikan, hitung bilangan tak diketahui dan periksa apakah garis-garisnya dapat menahan geseran ke kedua arah dan putaran.</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "Tiga balok, tiga jenis tumpuan",
  },
];

export const PLATES = {
  beam: { text: "Balok yang dilepaskan: beban dan kedua reaksi tumpuan. Gaya dan momennya sama-sama setimbang.",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["beban pada", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "Rol, sendi, tumpuan jepit, dan kabel, masing-masing dengan reaksi yang dapat diberikannya.",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "Tumpuan diganti dengan reaksinya: tiga bilangan tak diketahui, tiga persamaan.",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "Batang tekan ditarik keluar: satu gaya di tiap pin, sama besar dan berlawanan, sepanjang CD.",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN (tekan)`], ['angle', '45°']] },
  threeforce: { text: "Tiga gaya pada balok: beban, dorongan batang tekan, dan tarikan pin semuanya melalui K.",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "Pelat dengan satu beban dan tiga reaksi kolom, semuanya vertikal.",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "Tiga balok: tiga reaksi yang tersusun baik, lima reaksi, dan tiga reaksi yang semuanya sejajar.",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};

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
    kicker: "Bab 4", title: "Keseimbangan jasad tegar", sub: "daya dan momen kedua-duanya seimbang",
    body: `
      <p class="lede">Zarah hanya memerlukan dayanya seimbang. Jasad sebenar juga boleh berputar, jadi ia memerlukan satu syarat lagi: momen mestilah seimbang juga.</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>Dalam satah, itu tiga persamaan: Σ<i>F</i><sub>x</sub> = 0, Σ<i>F</i><sub>y</sub> = 0 dan Σ<i>M</i><sub>O</sub> = 0 pada mana-mana titik O yang anda suka.</p>
      <p>Beban ${M.BM.P} kN terletak pada rasuk ${M.BM.L} m dengan pin di A dan penggelek di B. Ambil momen pada A, supaya anu A sendiri tersingkir:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>Dengan beban ${M.A_TEXT} m dari A, <i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN dan Σ<i>F</i><sub>y</sub> = 0 menyisakan <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN. Golekkan beban itu, seperti dalam rajah, dan penyokong yang lebih dekat dengannya sentiasa menanggung lebih banyak.</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "Beban yang bergolek sepanjang rasuk",
  },
  {
    kicker: '4.1', title: "Penyokong dan tindak balas", sub: "penyokong menolak balik dengan cara ia menghalang gerakan",
    body: `
      <p class="lede">Penyokong mengenakan daya pada setiap arah yang dihalangnya jasad bergerak, dan momen jika ia menghalang pemutaran. Itulah <b>tindak balas</b>, anu dalam gambar rajah jasad bebas.</p>
      ${tbl(['support', 'unknowns', "apa yang boleh dikenakannya"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p><b>Penggelek</b> hanya menghalang gerakan ke dalam permukaannya, jadi ia memberikan satu daya normal padanya. <b>Pin</b> menghalang gelongsor ke semua arah tetapi membenarkan anggota berputar: dua komponen daya. <b>Penyokong tetap</b> menghalang putaran juga, jadi ia menambah momen. <b>Kabel</b> atau penyambung berpin di hujung menarik sepanjang garisnya sendiri.</p>
      <p>Arah anda melukis anu tidak penting: jawapan negatif hanya bermakna ia bertindak ke arah lain. Yang penting ialah melukis setiap tindak balas yang boleh diberikan oleh penyokong, dan tiada yang tidak boleh.</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "Empat penyokong dan tindak balasnya",
  },
  {
    kicker: '4.2', title: "Menyelesaikan dalam dua dimensi", sub: "jasad bebas, kemudian tiga persamaan",
    body: `
      <p class="lede">Langkahnya: bebaskan jasad, gantikan setiap penyokong dengan tindak balasnya, uraikan setiap beban, kemudian tulis tiga persamaan, memilih titik momen yang menyingkirkan seberapa banyak anu yang boleh.</p>
      <p>Rasuk ini menanggung beban ${SB.P} kN pada cerun 3-4-5 di ${SB.xP} m (<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN, <i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN) dan ${SB.w} kN/m sepanjang 3 m terakhirnya, yang bertindak sebagai ${f(SB.W, 0)} kN di ${SB.xW} m (3.6).</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN ke atas`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN ke atas`], ["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN ke kanan`]])}
      <p>Semak dengan persamaan keempat, momen pada B: −11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0. Ia seimbang.</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "Rasuk dibebaskan dan tindak balasnya",
  },
  {
    kicker: '4.3', title: "Anggota dua daya", sub: "sama, bertentangan, sepanjang anggota",
    body: `
      <p class="lede">Anggota yang dibebani hanya pada dua titik, tanpa beban di antaranya, ialah <b>anggota dua daya</b>. Supaya ia seimbang, kedua-dua daya mestilah sama, bertentangan dan sepanjang garis yang melalui kedua-dua titik itu.</p>
      <p>Jadi arahnya diketahui tanpa sebarang pengiraan, dan hanya satu anu yang tinggal: saiznya. Topang, penyambung dan bar kekuda ialah anggota dua daya.</p>
      <p>Topang CD menyokong rasuk pendakap ${BR.L} m yang menanggung ${BR.P} kN di hujungnya. Topang itu condong pada 45°, jadi ia menolak rasuk di D sepanjang garis itu. Momen pada pin A di rasuk:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>memberikan <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN, dalam mampatan. Topang menanggung lebih daripada dua kali ganda beban kerana ia dipasang lebih dekat dengan dinding daripada beban.</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "Pendakap yang disokong oleh topang dua daya",
  },
  {
    kicker: '4.4', title: "Anggota tiga daya", sub: "tiga daya bertemu pada satu titik",
    body: `
      <p class="lede">Jika jasad seimbang di bawah tepat tiga daya, garis tindakan ketiga-tiganya mestilah melalui satu titik (atau semuanya selari). Jika tidak, daya ketiga akan mempunyai momen pada titik pertemuan dua daya yang lain.</p>
      <p>Rasuk pendakap AB ialah anggota tiga daya: beban ${BR.P} kN, daya topang di D, dan daya pin di A. Garis beban (<i>x</i> = 3 m) dan garis topang (<i>y</i> = <i>x</i> − 2) bertemu di K (${BR.K.map(v => f(v, 0)).join(', ')}) m. Jadi daya pin di A mestilah menuju sepanjang AK, cerun 1 dalam 3.</p>
      <p>Persamaan bersetuju: pada rasuk, Σ<i>F</i><sub>x</sub> = 0 memberikan <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN dan Σ<i>F</i><sub>y</sub> = 0 memberikan <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN. Itu ialah ${f(BR.A, 2)} kN, menarik A ke dalam dan ke bawah, sepanjang garis 3 kepada 1 melalui K.</p>
      <p>Pin menarik ke bawah kerana topang menolak ke atas lebih kuat daripada beban menolak ke bawah.</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "Tiga garis tindakan bertemu di K",
  },
  {
    kicker: '4.5', title: "Keseimbangan dalam tiga dimensi", sub: "enam persamaan",
    body: `
      <p class="lede">Dalam ruang, ΣF = 0 dan ΣM = 0 masing-masing ialah tiga persamaan: enam kesemuanya. Jasad yang disokong oleh penyokong yang lebih umum (sendi bebola dan soket, bearing jurnal, engsel) mungkin memerlukan kesemua enam.</p>
      <p>Papak ${PT.a} m × ${PT.b} m terletak pada tiang di A (0, 0), B (${PT.a}, 0) dan C (0, ${PT.b}) m, dan menanggung ${PT.P} kN di (${PT.x}, ${PT.y}) m. Semua daya adalah mencancang, jadi hanya tiga persamaan yang berguna: Σ<i>F</i><sub>z</sub>, dan momen pada paksi <i>x</i> dan <i>y</i>, yang melalui A.</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>Alihkan beban melepasi garis BC dan <i>A</i><sub>z</sub> akan menjadi negatif: tiang A terpaksa menarik papak ke bawah, dan tiang yang hanya menolak akan membiarkannya terguling.</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "Papak pada tiga tiang",
  },
  {
    kicker: '4.6', title: "Kekangan dan ketentuan", sub: "penyokong yang cukup, dan yang betul",
    body: `
      <p class="lede">Tiga persamaan boleh mencari tiga anu. Sama ada tindak balas boleh dicari dengan statik sahaja bergantung pada bilangannya, dan bagaimana ia disusun.</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>Tak tertentu secara statik</b>: tindak balas lebih banyak daripada persamaan. Penyokong tambahan ialah <b>lebihan</b>; mencari bahagiannya memerlukan kekukuhan rasuk (mekanik bahan), bukan statik.</p>
      <p><b>Kekangan tidak sempurna</b>: tindak balas cukup, tetapi semuanya selari (atau semuanya melalui satu titik), jadi ia tidak dapat menahan setiap gerakan. Tiga penggelek pada permukaan rata memberikan tiga daya mencancang dan tiada apa-apa untuk menghalang rasuk bergolek ke sisi, seperti yang ditunjukkan oleh tolakan dalam rajah.</p>
      <p>Sebelum menyelesaikan, kira anu dan semak sama ada garis-garisnya dapat menahan gelongsor pada kedua-dua arah dan pemutaran.</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "Tiga rasuk, tiga jenis penyokong",
  },
];

export const PLATES = {
  beam: { text: "Rasuk dibebaskan: beban dan dua tindak balas penyokong. Daya dan momennya kedua-duanya seimbang.",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["beban pada", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "Penggelek, pin, penyokong tetap dan kabel, masing-masing dengan tindak balas yang boleh diberikannya.",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "Penyokong digantikan dengan tindak balasnya: tiga anu, tiga persamaan.",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "Topang ditarik keluar: satu daya pada setiap pin, sama dan bertentangan, sepanjang CD.",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN (mampatan)`], ['angle', '45°']] },
  threeforce: { text: "Tiga daya pada rasuk: beban, tolakan topang dan tarikan pin semuanya melalui K.",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "Papak dengan satu beban dan tiga tindak balas tiang, semuanya mencancang.",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "Tiga rasuk: tiga tindak balas yang tersusun baik, lima tindak balas, dan tiga tindak balas yang semuanya selari.",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};

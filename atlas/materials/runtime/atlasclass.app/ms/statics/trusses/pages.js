// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN (T)` : `${f(-v, 2)} kN (M)`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kekuda", sub: "segi tiga yang menanggung jambatan",
    body: `
      <p class="lede"><b>Kekuda</b> ialah rangka anggota lurus yang disambung pada hujungnya. Dibina daripada segi tiga, ia tidak dapat berubah bentuk tanpa sesuatu anggota meregang atau memendek, jadi ia ringan dan sangat kukuh.</p>
      <p>Statik menganalisisnya dengan dua andaian: sambungan ialah pin tanpa geseran, dan beban bertindak hanya pada sambungan. Maka setiap anggota ialah anggota dua daya (4.3): ia sama ada ditarik, dalam <b>tegangan</b> (merah), atau ditolak, dalam <b>mampatan</b> (biru).</p>
      <p>Kekuda Pratt ini merentangi ${M.SPAN} m dalam empat panel ${M.PANEL} m, sedalam ${M.DEPTH} m, dan menanggung ${M.CASE_A.L1} kN pada setiap sambungan dek dalam. Secara simetri, setiap penyokong menanggung ${f(A.R0, 0)} kN.</p>
      <p>Ia mempunyai <i>m</i> = ${M.MEMBERS.length} anggota dan <i>j</i> = ${Object.keys(M.JOINTS).length} sambungan. Setiap sambungan memberikan dua persamaan, dan <i>m</i> + 3 = 2<i>j</i> (${M.MEMBERS.length} + 3 = 16), jadi daya anggota dan tiga tindak balas boleh dicari dengan statik: kekuda itu tertentu.</p>
      <p>Kord bawah dalam tegangan, kord atas dalam mampatan: kekuda berfungsi seperti rasuk dalam (bab 6).</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "Kekuda Pratt di bawah beban deknya",
  },
  {
    kicker: '5.1', title: "Kaedah sambungan", sub: "satu pin pada satu masa",
    body: `
      <p class="lede">Bebaskan satu sambungan. Daya-dayanya bertemu pada pin, jadi ia ialah zarah (bab 2): dua persamaan, jadi paling banyak dua anggota yang tidak diketahui bagi setiap sambungan. Mulakan di tempat itu berlaku.</p>
      <p>Di L<sub>0</sub>, penyokong menolak ke atas ${f(M.J0.R, 0)} kN, dan dua anggota bertemu: tiang hujung 45° L<sub>0</sub>U<sub>1</sub> dan kord bawah L<sub>0</sub>L<sub>1</sub>. Andaikan kedua-duanya dalam tegangan (menarik menjauhi pin):</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>Jadi <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN: negatif, maka tiang hujung berada dalam <b>mampatan</b>, ${f(-M.J0.L0U1, 2)} kN. Kemudian <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN, <b>tegangan</b>.</p>
      <p>Beralih ke sambungan yang hanya tinggal dua anu, dan ulangi. Semua daya:</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "Sambungan L₀ dan tiga dayanya",
  },
  {
    kicker: '5.2', title: "Anggota daya sifar", sub: "kenal pasti sebelum mengira",
    body: `
      <p class="lede">Sesetengah anggota tidak menanggung apa-apa di bawah beban tertentu. Dua peraturan mencarinya melalui pemeriksaan:</p>
      <p><b>1.</b> Pada sambungan tanpa beban dengan hanya dua anggota yang tidak segaris, kedua-duanya ialah anggota daya sifar.</p>
      <p><b>2.</b> Pada sambungan tanpa beban dengan tiga anggota, dua daripadanya segaris, anggota ketiga ialah anggota daya sifar.</p>
      <p>Letakkan satu beban ${M.CASE_B.L2} kN di tengah rentang. Pada L<sub>1</sub>, kedua-dua kord segaris dan tiada apa-apa dikenakan, jadi tegak U<sub>1</sub>L<sub>1</sub> menanggung sifar (peraturan 2). Perkara yang sama berlaku pada L<sub>3</sub>, dan pada U<sub>2</sub>, di mana dua kord atas segaris: ${M.ZEROS_B.map(nm).join(', ')} semuanya tidak menanggung apa-apa.</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>Ia tidak sia-sia: ia menopang kord daripada melengkung, dan menanggung beban sebaik sahaja beban itu berpindah. Di bawah beban dek pada halaman pembukaan, U<sub>1</sub>L<sub>1</sub> menanggung ${f(M.kN(A, 'U1L1'), 0)} kN.</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "Anggota daya sifar di bawah satu beban",
  },
  {
    kicker: '5.3', title: "Kaedah keratan", sub: "potong, ambil momen",
    body: `
      <p class="lede">Untuk mencari daya satu anggota jauh di dalam kekuda, jangan berjalan sambungan demi sambungan. Potong kekuda melalui anggota itu (dan paling banyak dua yang lain), dan anggap mana-mana bahagian sebagai jasad tegar: tiga persamaan (bab 4).</p>
      <p>Potong melalui panel kedua. Bahagian kiri menanggung tindak balas ${f(A.R0, 0)} kN dan beban ${M.CASE_A.L1} kN pada L<sub>1</sub>. Pilih titik momen di mana dua daripada tiga garis anu bertemu:</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>Setiap persamaan memberikan satu jawapan terus, nilai yang sama seperti yang diberikan oleh sambungan. Pepenjuru menanggung <b>daya ricih</b> panel, 30 − 20 = 10 kN, jadi ia memerlukan 10/sin 45° = ${f(M.SEC.U1L2, 2)} kN.</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "Kekuda dipotong melalui satu panel",
  },
  {
    kicker: '5.4', title: "Rangka dan mesin", sub: "anggota dengan tiga daya atau lebih",
    body: `
      <p class="lede"><b>Rangka</b> atau <b>mesin</b> mengandungi sekurang-kurangnya satu anggota dengan daya pada tiga titik atau lebih, atau dengan beban di antara hujungnya. Anggotanya bukan anggota dua daya, jadi uraikan dan gunakan ketiga-tiga persamaan pada setiap bahagian.</p>
      <p>Rangka kekal pegun dan menanggung beban; mesin bergerak dan menukar daya input kepada daya output yang berbeza. Playar ialah mesin.</p>
      <p>Picit setiap pemegang dengan ${PL.F} N, <i>a</i> = ${PL.a * 1000} mm dari pin. Bolt terletak <i>b</i> = ${PL.b * 1000} mm dari pin di sebelah yang lain. Ambil satu separuh sahaja dan momennya pada pin:</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>Jadi cengkaman ialah ${f(PL.grip, 0)} N, kelebihan mekanikal <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}. ΣF<sub>y</sub> = 0 pada separuh yang sama menunjukkan pin menanggung ${f(PL.pin, 0)} N, daya tangan dan daya bolt bersama-sama.</p>
      <p>Daya antara dua separuh itu, pada pin dan pada bolt, sama dan bertentangan pada setiap satu: lukis begitu pada kedua-dua gambar rajah jasad bebas.</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "Playar mengepit bolt",
  },
];

export const PLATES = {
  truss: { text: "Setiap anggota menanggung tarikan (merah, tegangan) atau tolakan (biru, mampatan) sepanjang panjangnya.",
    facts: () => [["kord atas U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["kord bawah L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["tiang hujung L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `${f(A.R0, 0)} kN setiap satu`]] },
  joints: { text: "Satu pin dan tiga daya padanya: tindak balas dan daya dua anggota, yang seimbang.",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "Di bawah satu beban di tengah rentang, ketiga-tiga tegak tidak menanggung apa-apa.",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "Bahagian kiri, dibebaskan, seimbang di bawah tindak balas, satu beban dan daya tiga anggota yang dipotong.",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "Setiap separuh ialah tuas pada pin: daya kecil pada pemegang panjang, daya besar pada rahang pendek.",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};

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
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN (tarik)` : `${f(-v, 2)} kN (tekan)`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Rangka batang", sub: "segitiga yang menopang jembatan",
    body: `
      <p class="lede"><b>Rangka batang</b> adalah kerangka batang-batang lurus yang disambung pada ujungnya. Disusun dari segitiga, rangka tidak dapat berubah bentuk tanpa ada batang yang memanjang atau memendek, sehingga ringan dan sangat kaku.</p>
      <p>Statika menganalisisnya dengan dua anggapan: sambungannya adalah pin tanpa gesekan, dan beban hanya bekerja di titik buhul. Maka setiap batang adalah batang dua gaya (4.3): ia ditarik, dalam <b>tarik</b> (merah), atau ditekan, dalam <b>tekan</b> (biru).</p>
      <p>Rangka Pratt ini membentang ${M.SPAN} m dalam empat panel ${M.PANEL} m, tinggi ${M.DEPTH} m, dan menanggung ${M.CASE_A.L1} kN di tiap titik buhul lantai bagian dalam. Karena simetri, tiap tumpuan menanggung ${f(A.R0, 0)} kN.</p>
      <p>Rangka ini memiliki <i>m</i> = ${M.MEMBERS.length} batang dan <i>j</i> = ${Object.keys(M.JOINTS).length} titik buhul. Tiap titik buhul memberikan dua persamaan, dan <i>m</i> + 3 = 2<i>j</i> (${M.MEMBERS.length} + 3 = 16), sehingga semua gaya batang dan tiga reaksi dapat dicari dengan statika: rangka ini statis tertentu.</p>
      <p>Batang tepi bawah mengalami tarik, batang tepi atas mengalami tekan: rangka bekerja seperti balok tinggi (bab 6).</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "Rangka Pratt di bawah beban lantainya",
  },
  {
    kicker: '5.1', title: "Metode titik buhul", sub: "satu pin sekali waktu",
    body: `
      <p class="lede">Lepaskan satu titik buhul. Gaya-gayanya bertemu di pin, jadi titik itu adalah partikel (bab 2): dua persamaan, sehingga paling banyak dua batang tak diketahui per titik buhul. Mulailah dari tempat yang memenuhi syarat itu.</p>
      <p>Di L<sub>0</sub> tumpuan mendorong ke atas ${f(M.J0.R, 0)} kN, dan dua batang bertemu: batang ujung miring 45° L<sub>0</sub>U<sub>1</sub> dan batang tepi bawah L<sub>0</sub>L<sub>1</sub>. Anggap keduanya tarik (menarik menjauhi pin):</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>Jadi <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN: negatif, sehingga batang ujung mengalami <b>tekan</b>, ${f(-M.J0.L0U1, 2)} kN. Lalu <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN, <b>tarik</b>.</p>
      <p>Lanjutkan ke titik buhul yang hanya menyisakan dua bilangan tak diketahui, dan ulangi. Semua gayanya:</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "Titik buhul L₀ dan ketiga gayanya",
  },
  {
    kicker: '5.2', title: "Batang bergaya nol", sub: "kenali sebelum menghitung",
    body: `
      <p class="lede">Beberapa batang tidak menanggung apa-apa pada beban tertentu. Dua aturan menemukannya dengan pemeriksaan:</p>
      <p><b>1.</b> Pada titik buhul tanpa beban dengan hanya dua batang yang tidak segaris, keduanya adalah batang bergaya nol.</p>
      <p><b>2.</b> Pada titik buhul tanpa beban dengan tiga batang, dua di antaranya segaris, batang ketiga adalah batang bergaya nol.</p>
      <p>Letakkan satu beban ${M.CASE_B.L2} kN di tengah bentang. Di L<sub>1</sub>, kedua batang tepi segaris dan tidak ada yang bekerja, sehingga batang vertikal U<sub>1</sub>L<sub>1</sub> bergaya nol (aturan 2). Hal yang sama berlaku di L<sub>3</sub>, dan di U<sub>2</sub>, tempat dua batang tepi atas segaris: ${M.ZEROS_B.map(nm).join(', ')} semuanya tidak menanggung apa-apa.</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>Batang-batang itu tidak sia-sia: mereka menahan batang tepi dari tekuk, dan menanggung beban begitu beban itu berpindah. Di bawah beban lantai pada halaman pembuka, U<sub>1</sub>L<sub>1</sub> menanggung ${f(M.kN(A, 'U1L1'), 0)} kN.</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "Batang bergaya nol di bawah satu beban",
  },
  {
    kicker: '5.3', title: "Metode potongan", sub: "potong, lalu ambil momen",
    body: `
      <p class="lede">Untuk mencari gaya satu batang di dalam rangka, jangan berjalan dari satu titik buhul ke titik buhul lain. Potong rangka melalui batang itu (dan paling banyak dua batang lain), dan perlakukan salah satu bagiannya sebagai benda tegar: tiga persamaan (bab 4).</p>
      <p>Potong melalui panel kedua. Bagian kiri menanggung reaksi ${f(A.R0, 0)} kN dan beban ${M.CASE_A.L1} kN di L<sub>1</sub>. Pilih titik momen tempat dua dari tiga garis tak diketahui bertemu:</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>Setiap persamaan langsung memberikan satu jawaban, nilai yang sama dengan yang diberikan metode titik buhul. Batang diagonal menanggung <b>gaya geser</b> panel, 30 − 20 = 10 kN, sehingga membutuhkan 10/sin 45° = ${f(M.SEC.U1L2, 2)} kN.</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "Rangka batang yang dipotong melalui satu panel",
  },
  {
    kicker: '5.4', title: "Portal dan mesin", sub: "batang dengan tiga gaya atau lebih",
    body: `
      <p class="lede"><b>Portal</b> atau <b>mesin</b> memuat setidaknya satu batang dengan gaya di tiga titik atau lebih, atau dengan beban di antara ujung-ujungnya. Batang-batangnya bukan batang dua gaya, jadi bongkar dan terapkan ketiga persamaan pada setiap bagian.</p>
      <p>Portal diam dan menanggung beban; mesin bergerak dan mengubah gaya masukan menjadi gaya keluaran yang berbeda. Tang adalah sebuah mesin.</p>
      <p>Tekan setiap gagang dengan ${PL.F} N, sejauh <i>a</i> = ${PL.a * 1000} mm dari pin. Baut berada <i>b</i> = ${PL.b * 1000} mm dari pin di sisi lain. Ambil satu bagian saja dan momennya terhadap pin:</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>Jadi cengkeramannya ${f(PL.grip, 0)} N, dengan keuntungan mekanik <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}. ΣF<sub>y</sub> = 0 pada bagian yang sama menunjukkan bahwa pin menanggung ${f(PL.pin, 0)} N, gaya tangan dan gaya baut digabungkan.</p>
      <p>Gaya-gaya antara kedua bagian, di pin dan pada baut, sama besar dan berlawanan arah pada masing-masing: gambarkan demikian pada kedua diagram benda bebas.</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "Tang yang menjepit baut",
  },
];

export const PLATES = {
  truss: { text: "Setiap batang menanggung tarikan (merah, tarik) atau dorongan (biru, tekan) sepanjang batangnya.",
    facts: () => [["batang tepi atas U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["batang tepi bawah L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["batang ujung L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `${f(A.R0, 0)} kN masing-masing`]] },
  joints: { text: "Satu pin dan tiga gaya padanya: reaksi dan gaya dua batang, yang saling menyeimbangkan.",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "Di bawah satu beban di tengah bentang, ketiga batang vertikal tidak menanggung apa-apa.",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "Bagian kiri, dilepaskan, setimbang di bawah reaksi, satu beban, dan gaya ketiga batang yang terpotong.",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "Tiap bagian adalah tuas terhadap pin: gaya kecil pada gagang panjang, gaya besar pada rahang pendek.",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};

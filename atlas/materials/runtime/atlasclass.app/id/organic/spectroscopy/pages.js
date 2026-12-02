// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "Bab 7", title: "Spektroskopi", sub: "cara ahli kimia melihat suatu struktur",
    body: `
      <p class="lede">Tak seorang pun pernah memandang etil asetat dan melihat atom-atomnya. Strukturnya diketahui karena ia menjawab cahaya, magnet, dan berkas elektron dengan cara yang hanya dimiliki struktur itu.</p>
      <p>Gambar adalah spektrum NMR proton-nya: tiga sinyal, satu untuk setiap jenis hidrogen, dengan tinggi pada perbandingan 3 : 2 : 3 dan bentuk yang melaporkan tetangga setiap kelompok.</p>
      <p>Bab ini membahas empat alat baku: <b>spektrometri massa</b> (massa molekul dan serpihannya), <b>inframerah</b> (ikatan apa yang dimilikinya), serta <b>NMR ¹H</b> dan <b>¹³C</b> (bagaimana hidrogen dan karbonnya terhubung).</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "Spektrum ¹H NMR etil asetat",
  },
  {
    kicker: '7.1', title: "Spektrometri massa", sub: "massa, dan isotop",
    body: `
      <p class="lede">Spektrometer massa melepaskan satu elektron dari setiap molekul, membentuk kation radikal, yaitu <b>ion molekul</b> M<sup>+</sup>. Ion-ion disortir menurut rasio massa terhadap muatan, <i>m/z</i>; dengan muatan 1, itulah massanya.</p>
      <p>Banyak ion molekul terpecah, dan serpihannya juga dicatat. Puncak tertinggi adalah <b>puncak dasar</b>, ditetapkan 100. 2,2-Dimetilpropana tidak menunjukkan M<sup>+</sup> sama sekali: ia langsung pecah menjadi kation tert-butil, <i>m/z</i> 57.</p>
      <p><b>Isotop meninggalkan sidik jari.</b> Klorin adalah ${M.ISO.Cl[0][1]}% ³⁵Cl dan ${M.ISO.Cl[1][1]}% ³⁷Cl, sehingga senyawa dengan satu Cl menunjukkan M dan M+2 sekitar 3 : 1 (CH<sub>3</sub>Cl: 50 dan 52). Bromin sekitar setengah ⁷⁹Br dan setengah ⁸¹Br: M dan M+2 hampir 1 : 1 (CH<sub>3</sub>Br: 94 dan 96). Karbon adalah 1.1% ¹³C, yang menambahkan M+1 kecil.</p>
      <p>Instrumen <b>beresolusi tinggi</b> mengukur massa hingga empat angka desimal, cukup untuk membedakan rumus-rumus yang memiliki massa bilangan bulat yang sama.</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "Ion molekul CH₃Cl dan CH₃Br",
  },
  {
    kicker: '7.2', title: "Spektroskopi inframerah", sub: "ikatan apa yang ada",
    body: `
      <p class="lede">Ikatan bergetar, dan masing-masing meregang pada frekuensi yang ditentukan oleh kekuatan ikatan dan massa yang dihubungkannya, seperti pegas di antara dua beban. Cahaya inframerah pada frekuensi itu diserap.</p>
      <p>Spektrum IR digambar terhadap <b>bilangan gelombang</b>, 1/λ dalam cm<sup>−1</sup>, yang sebanding dengan frekuensi. Ikatan yang lebih kuat dan atom yang lebih ringan bergetar lebih cepat: bilangan gelombang lebih tinggi.</p>
      <ul>
        <li><b>${ir('O–H').name}</b>: ${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>, lebar karena ikatan hidrogen.</li>
        <li><b>${ir('C–H').name}</b>: ${ir('C–H').lo}–${ir('C–H').hi}, pada hampir setiap senyawa organik.</li>
        <li><b>C=O</b>: pita kuat dan tajam dari 1670 sampai 1780; keton mendekati ${ir('C=O').at}, ester mendekati 1735, aldehida jenuh mendekati 1730.</li>
        <li><b>C≡C</b>: 2100–2260; <b>N–H</b>: 3300–3500, lebih tajam daripada O–H.</li>
      </ul>
      <p>Jadi satu pandangan menjawab: adakah C=O? adakah O–H? Di bawah 1500 cm<sup>−1</sup> terdapat <b>daerah sidik jari</b> yang padat, unik untuk setiap senyawa tetapi sulit dibaca pita demi pita.</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "Ikatan yang meregang dan pitanya",
  },
  {
    kicker: '7.3', title: "¹H NMR: pergeseran kimia", sub: "di mana setiap jenis H muncul",
    body: `
      <p class="lede">Dalam medan magnet kuat, setiap inti ¹H dapat sejajar dengan atau berlawanan arah medan, dan gelombang radio dengan frekuensi yang tepat membaliknya. Elektron di sekitar setiap H memerisainya sedikit, sehingga H dalam lingkungan berbeda menyerap pada frekuensi yang sedikit berbeda.</p>
      <p><b>Pergeseran kimia</b> δ, dalam ppm dari rujukan tetrametilsilana (δ 0), menyatakan letaknya. Atom elektronegatif dan ikatan π di dekatnya menarik rapatan elektron: H itu <b>kurang terperisai</b>, dan muncul lebih ke kiri (δ lebih tinggi).</p>
      <p>Etil asetat memiliki tiga jenis H:</p>
      <ul>
        <li>${sC.name}: δ ${sC.d}, ${sC.why} (CH<sub>3</sub> alkil, 0.7–1.3).</li>
        <li>${sA.name}: δ ${sA.d}, ${sA.why} (2.0–2.4).</li>
        <li>${sB.name}: δ ${sB.d}, ${sB.why} (3.3–4.5).</li>
      </ul>
      <p><b>H yang ekuivalen</b> menghasilkan satu sinyal. <b>Luas</b> di bawah setiap sinyal sebanding dengan banyaknya H: di sini 3 : 2 : 3. Lebih jauh: H vinilik 4.5–6.5, aromatik 6.5–8.0, aldehida 9.7–10.0, asam karboksilat 11–12.</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "Tiga jenis H, tiga sinyal",
  },
  {
    kicker: '7.4', title: "¹H NMR: pemecahan sinyal", sub: "menghitung tetangga",
    body: `
      <p class="lede">Setiap H juga merasakan magnet-magnet kecil dari H pada karbon di sebelahnya, yang dapat searah atau berlawanan arah dengan medan. Sinyalnya terpecah menjadi garis-garis.</p>
      <p><b>Aturan n + 1.</b> Kelompok H dengan <i>n</i> tetangga ekuivalen pada karbon yang bersebelahan menghasilkan <i>n</i> + 1 garis, dengan intensitas dari segitiga Pascal:</p>
      <table class="data"><tr><th>tetangga <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>garis</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>nama</td><td>singlet</td><td>doublet</td><td>triplet</td><td>kuartet</td></tr></table>
      <p>O–CH<sub>2</sub> pada etil asetat memiliki tiga tetangga (CH<sub>3</sub>): sebuah <b>kuartet</b>. CH<sub>3</sub> itu memiliki dua tetangga (CH<sub>2</sub>): sebuah <b>triplet</b>. CH<sub>3</sub> asetil tidak memiliki H pada karbon di sebelahnya: sebuah <b>singlet</b>. Kuartet ditambah triplet dengan luas 2 : 3 adalah ciri khas gugus etil.</p>
      <p>Jarak antargaris adalah <b>tetapan kopling</b> <i>J</i>, di sini ${M.J} Hz, dan kedua kelompok yang saling memecah memiliki <i>J</i> yang sama. Nilainya sama pada kekuatan medan berapa pun, sehingga dalam ppm garis-garis merapat pada magnet yang lebih kuat: ${M.J} Hz adalah ${(M.J / M.MHZ).toFixed(2)} ppm pada ${M.MHZ} MHz.</p>
      <p>H pada O atau N biasanya bertukar dengan cepat dan tidak memecah maupun dipecah.</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "Kuartet dan triplet",
  },
  {
    kicker: '7.5', title: "¹³C NMR", sub: "satu garis per jenis karbon",
    body: `
      <p class="lede">Hanya 1.1% karbon adalah ¹³C, yang memiliki spin inti seperti ¹H. Spektrum biasanya dijalankan agar setiap jenis karbon menghasilkan satu garis, tanpa pemecahan.</p>
      <p>Rentangnya lebih lebar, 0 sampai 220 ppm. Karbon sp³ berada dari 0 sampai 90; karbon sp² dari 110 sampai 220; karbon karbonil di paling kiri, 160 sampai 220. Etil asetat: ${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}.</p>
      <p><b>Menghitung garis berarti menghitung jenis karbon.</b> Simetri membuat karbon ekuivalen: benzena menghasilkan satu garis, dan rantai enam karbon heksana hanya tiga.</p>
      <p>Tinggi garis tidak sebanding dengan jumlah karbon, seperti luas ¹H; karbon tanpa H, seperti C=O, biasanya lemah.</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "Spektrum ¹³C etil asetat",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "Klorometana. Cl-nya (merah) adalah ³⁵Cl atau ³⁷Cl.", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "Bromometana. Br-nya (merah) adalah ⁷⁹Br atau ⁸¹Br, hampir sama banyak.", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "Ion molekul CH₃Cl: 50 dengan ³⁵Cl, 52 dengan ³⁷Cl, sekitar 3 : 1.", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "Ion molekul CH₃Br: 94 dan 96, hampir sama.", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "Etanol: O–H-nya meregang, menyerap mendekati 3400 cm⁻¹.", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "Aseton: regangan C=O-nya menyerap kuat pada 1715 cm⁻¹; C–H-nya mendekati 2900.", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "Tempat ikatan umum menyerap, bilangan gelombang menurun ke kanan seperti pada spektrum.", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "Pita ikatan yang sedang meregang.", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "Etil asetat. H pada sinyal yang menyala berwarna merah.", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "Spektrum ¹H lengkap: triplet pada 1.26, singlet pada 2.04, kuartet pada 4.12.", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d}, ${x.n}H`]) },
  signal: { text: "Sinyal yang menyala dan H yang membentuknya.", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "Gugus etil: H yang menyala (merah) dipecah oleh tetangganya (biru).", facts: () => [['CH₂', "3 tetangga: kuartet"], ['CH₃', "2 tetangga: triplet"]] },
  quartet: { text: "Sinyal O–CH₂ dari dekat: empat garis, 1 : 3 : 3 : 1, berjarak 7.2 Hz.", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "Sinyal CH₃ dari dekat: tiga garis, 1 : 2 : 1.", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "Keempat karbon etil asetat yang berbeda; yang menyala berwarna merah.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "Spektrum ¹³C: satu garis per jenis karbon.", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "Garis karbon yang menyala pada molekul.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};

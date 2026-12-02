// Chapter 8 of Statics, page by page: centroids and area moments of inertia (center of gravity, centroids by
// integration, composite areas, the second moment of area, the parallel-axis theorem, the radius of gyration).
// Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = (x, n = 2) => `${f(x / 1e6, n)} × 10<sup>6</sup>`;
const LP = M.LP, TS = M.TS, PK = M.PLK, IB = M.IB, SQ = M.SQ;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 6, dist: o.dist ?? 11 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const [WEB, FL] = TS.parts;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Sentroid", sub: "tempat benda seimbang",
    body: `
      <p class="lede">Setiap bagian benda memiliki berat, tetapi untuk kesetimbangan kita bisa menggantikan semuanya dengan satu gaya: berat total, yang bekerja di <b>titik berat</b> <i>G</i>.</p>
      <p>Untuk pelat datar dengan tebal dan bahan yang merata, <i>G</i> adalah <b>sentroid</b> luasnya, yaitu posisi rata-rata luas tersebut:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>Gantung pelat pada sebuah pin dan pelat akan berputar sampai <i>G</i> tepat di bawah pin, karena di posisi lain beratnya akan menimbulkan momen terhadap pin. Goreskan garis vertikalnya, gantung pelat dari lubang kedua, dan kedua garis akan berpotongan di <i>G</i>.</p>
      <p>Pelat berbentuk L ini memiliki kaki sepanjang ${LP.a} m dan lebar ${LP.t} m. Bagi menjadi bagian tegak (${f(LP.parts[0].A, 2)} m²) dan bagian alas (${f(LP.parts[1].A, 2)} m²):</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>dan <i>ȳ</i> = ${f(LP.y, 3)} m karena simetri. Titik itu berada di celah sudut, di luar logam: sentroid tidak harus terletak di dalam benda.</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "Pelat L yang digantung dari dua lubang",
  },
  {
    kicker: '8.1', title: "Sentroid dengan integral", sub: "menjumlahkan jalur-jalur tipis",
    body: `
      <p class="lede">Untuk tepi yang melengkung atau miring, potong luasnya menjadi jalur-jalur tipis dan biarkan jumlahnya menjadi integral:</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>Untuk segitiga dengan alas <i>b</i> dan tinggi <i>h</i>, jalur pada ketinggian <i>y</i> memiliki lebar <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i>, sehingga d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>Sepertiga dari alas ke atas, apa pun bentuk segitiganya: jalur-jalur lebar di dekat alas menarik rata-rata ke bawah.</p>
      <p>Integral yang sama untuk setengah lingkaran berjari-jari <i>r</i> memberikan <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> di atas diameternya. Para insinyur jarang mengintegralkan dua kali: tabel mencantumkan sentroid bentuk-bentuk baku, dan luas gabungan disusun dari tabel itu.</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "Segitiga yang disapu oleh satu jalur tipis",
  },
  {
    kicker: '8.2', title: "Luas gabungan", sub: "bentuk-bentuk yang sudah kamu kenal",
    body: `
      <p class="lede">Kebanyakan penampang tersusun dari persegi panjang, segitiga, dan lingkaran. Cari luas dan sentroid masing-masing, lalu hitung rata-rata terbobotnya. Lubang dihitung sebagai <b>luas negatif</b>.</p>
      <p>Penampang T ini terdiri atas flens ${TS.fw} × ${TS.ft} mm di atas badan ${TS.ww} × ${TS.wh} mm. Ukur <i>ỹ</i> dari bawah:</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>Simetri menempatkan <i>x̄</i> pada garis tengah badan. Kedua bagian memiliki luas yang sama, sehingga sentroid berada di tengah-tengah antara sentroid keduanya.</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "Penampang T yang diurai",
  },
  {
    kicker: '8.3', title: "Momen inersia luas", sub: "seberapa jauh luas tersebar dari suatu sumbu",
    body: `
      <p class="lede">Balok melawan lenturan dengan meregangkan dan menekan bahannya, dan bahan yang jauh dari sumbu lentur berperan jauh lebih besar. Ukurannya adalah <b>momen kedua luas</b>, atau momen inersia luas:</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>Setiap jalur dihitung menurut kuadrat jaraknya <i>y</i> dari sumbu. Untuk persegi panjang selebar <i>b</i> dan setinggi <i>h</i>, terhadap sumbu yang melalui sentroidnya:</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>Letakkan papan ${PK.b} × ${PK.h} mm secara rebah dan <i>Ī</i> = ${e6(PK.flat)} mm⁴. Berdirikan pada sisi tegaknya dan <i>Ī</i> = ${e6(PK.edge)} mm⁴: ${f(PK.edge / PK.flat, 0)} kali lebih besar, yaitu kuadrat dari 200/50. Itulah sebabnya balok lantai dipasang berdiri pada sisi tegaknya.</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "Papan yang diputar dari rebah ke sisi tegak",
  },
  {
    kicker: '8.4', title: "Teorema sumbu sejajar", sub: "memindahkan momen inersia",
    body: `
      <p class="lede">Tabel memberikan <i>Ī</i> tiap bentuk terhadap sumbu sentroidnya sendiri. Untuk memindahkannya ke sumbu sejajar yang berjarak <i>d</i>:</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p>Suku <i>Ad</i>² tidak pernah negatif, sehingga <i>I</i> paling kecil terhadap sumbu sentroid.</p>
      <p>Penampang T dari 8.2, terhadap sumbu sentroidnya sendiri pada ketinggian 80 mm: tiap bagian berjarak ${f(Math.abs(WEB.d), 0)} mm darinya.</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p><i>Ī</i> flens itu sendiri kecil, tetapi flens berada jauh dari sumbu: suku <i>Ad</i>² memberikan hampir seluruh sumbangannya.</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "Penampang T, bagian demi bagian",
  },
  {
    kicker: '8.5', title: "Jari-jari girasi", sub: "dan mengapa balok berbentuk I",
    body: `
      <p class="lede"><b>Jari-jari girasi</b> meringkas suatu penampang menjadi satu angka: jarak tempat seluruh luasnya, bila dikumpulkan dalam satu jalur tipis, akan memiliki <i>I</i> yang sama.</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>Ambil ${IB.A} mm² baja. Sebagai batang persegi pejal (sisi ${f(SQ.s)} mm), <i>I</i> = ${e6(SQ.I)} mm⁴ dan <i>k</i> = ${f(SQ.k)} mm. Dibentuk ulang menjadi balok I setinggi ${IB.hw + 2 * IB.tf} mm, dengan flens ${IB.bf} × ${IB.tf} mm dan badan ${IB.tw} mm:</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>Baja yang sama menjadi ${f(IB.ratio)} kali lebih sulit dilenturkan, dengan <i>k</i> = ${f(IB.k)} mm. Flens berada di tempat tegangan lentur paling besar; badan hanya menjaga keduanya tetap terpisah.</p>
      <p>Dalam mekanika bahan, <i>k</i> juga menentukan seberapa langsing sebuah kolom, dan karena itu seberapa mudah kolom itu menekuk (tekuk).</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "Batang persegi yang dibentuk ulang menjadi balok I",
  },
];

export const PLATES = {
  cg: { text: "Digantung dari lubang mana pun, pelat berputar sampai sentroid G berada di bawah pin.",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "Satu jalur dA pada ketinggian y; dijumlahkan dari alas sampai ujung, tinggi rata-ratanya adalah h/3.",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["lebar jalur", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "T sebagai badan dan flens, masing-masing dengan sentroidnya sendiri; bersama-sama, 80 mm di atas.",
    facts: () => [['web', `${WEB.A} mm² pada ${WEB.y} mm`], ['flange', `${FL.A} mm² pada ${FL.y} mm`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "Sumbu tetap di tempatnya; memutar papan menggeser luasnya menjauhi sumbu.",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["pada sisi tegak", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "Sumbu sentroid tiap bagian, dan jaraknya d dari sumbu sentroid T.",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "Luas baja yang sama, flensnya dipindahkan jauh dari sumbu.",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};

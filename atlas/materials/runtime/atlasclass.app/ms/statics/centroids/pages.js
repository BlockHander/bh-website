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
    kicker: "Bab 8", title: "Sentroid", sub: "tempat jasad seimbang",
    body: `
      <p class="lede">Setiap bahagian jasad mempunyai berat, tetapi untuk keseimbangan kita boleh menggantikan semuanya dengan satu daya: jumlah berat, yang bertindak pada <b>pusat graviti</b> <i>G</i>.</p>
      <p>Bagi plat rata yang tebal dan bahannya seragam, <i>G</i> ialah <b>sentroid</b> luasnya, iaitu kedudukan purata luas itu:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>Gantungkan plat pada sebuah pin dan ia berputar sehingga <i>G</i> tepat di bawah pin, kerana di tempat lain beratnya akan mempunyai momen pada pin. Lukis garis mencancang, gantungkan plat pada lubang kedua, dan kedua-dua garis bersilang di <i>G</i>.</p>
      <p>Plat L ini mempunyai kaki sepanjang ${LP.a} m dan lebar ${LP.t} m. Bahagikan kepada bahagian tegak (${f(LP.parts[0].A, 2)} m²) dan tapak (${f(LP.parts[1].A, 2)} m²):</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>dan <i>ȳ</i> = ${f(LP.y, 3)} m secara simetri. Titik itu berada dalam ruang di penjuru, bukan pada logam: sentroid tidak semestinya terletak di dalam jasad.</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "Plat L yang digantung pada dua lubang",
  },
  {
    kicker: '8.1', title: "Sentroid melalui pengamiran", sub: "jumlahkan jalur-jalur nipis",
    body: `
      <p class="lede">Bagi tepi yang melengkung atau condong, potong luas itu kepada jalur-jalur nipis dan biarkan hasil tambah menjadi kamiran:</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>Bagi segi tiga dengan tapak <i>b</i> dan tinggi <i>h</i>, jalur pada ketinggian <i>y</i> berlebar <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i>, maka d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>Satu pertiga ke atas, walau apa pun bentuk segi tiga itu: jalur lebar berhampiran tapak menarik purata ke bawah.</p>
      <p>Kamiran yang sama bagi separuh cakera berjejari <i>r</i> memberikan <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> di atas diameternya. Jurutera jarang mengamir dua kali: jadual menyenaraikan sentroid bentuk piawai, dan luas gubahan dibina daripadanya.</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "Segi tiga yang disapu oleh jalur nipis",
  },
  {
    kicker: '8.2', title: "Luas gubahan", sub: "bentuk yang anda sudah kenali",
    body: `
      <p class="lede">Kebanyakan keratan dibina daripada segi empat tepat, segi tiga dan bulatan. Cari luas dan sentroid setiap satu, kemudian ambil purata berwajaran. Lubang dikira sebagai <b>luas negatif</b>.</p>
      <p>Keratan T ini ialah bebibir ${TS.fw} × ${TS.ft} mm di atas web ${TS.ww} × ${TS.wh} mm. Ukur <i>ỹ</i> dari bawah:</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>Simetri meletakkan <i>x̄</i> pada garis tengah web. Kedua-dua bahagian mempunyai luas yang sama, jadi sentroid berada di tengah-tengah antara sentroid kedua-duanya.</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "Keratan T dibongkar",
  },
  {
    kicker: '8.3', title: "Momen inersia suatu luas", sub: "sejauh mana luas itu tersebar daripada paksi",
    body: `
      <p class="lede">Rasuk menentang lenturan dengan meregang dan memampatkan bahannya, dan bahan yang jauh daripada paksi lentur memberi kesan yang jauh lebih besar. Ukuran bagi hal ini ialah <b>momen luas kedua</b>, atau momen inersia luas:</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>Setiap jalur dikira mengikut kuasa dua jaraknya <i>y</i> daripada paksi. Bagi segi empat tepat berlebar <i>b</i> dan berdalam <i>h</i>, pada paksi yang melalui sentroidnya:</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>Baringkan papan ${PK.b} × ${PK.h} mm secara rata dan <i>Ī</i> = ${e6(PK.flat)} mm⁴. Dirikan papan pada tepinya dan <i>Ī</i> = ${e6(PK.edge)} mm⁴: ${f(PK.edge / PK.flat, 0)} kali ganda, iaitu kuasa dua 200/50. Itulah sebabnya alang lantai didirikan pada tepinya.</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "Papan yang diputar daripada rata kepada pada tepinya",
  },
  {
    kicker: '8.4', title: "Teorem paksi selari", sub: "menganjakkan momen inersia",
    body: `
      <p class="lede">Jadual memberikan <i>Ī</i> setiap bentuk pada paksi sentroidnya sendiri. Untuk memindahkannya ke paksi selari pada jarak <i>d</i>:</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p>Sebutan <i>Ad</i>² tidak pernah negatif, maka <i>I</i> paling kecil pada paksi sentroid.</p>
      <p>Keratan T daripada 8.2, pada paksi sentroidnya sendiri 80 mm ke atas: setiap bahagian berjarak ${f(Math.abs(WEB.d), 0)} mm daripadanya.</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p><i>Ī</i> bebibir itu sendiri sangat kecil, tetapi ia terletak jauh daripada paksi: sebutan <i>Ad</i>² melakukan hampir semua kerja.</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "Keratan T, bahagian demi bahagian",
  },
  {
    kicker: '8.5', title: "Jejari legaran", sub: "dan sebab rasuk dibentuk seperti I",
    body: `
      <p class="lede"><b>Jejari legaran</b> merumuskan sesuatu keratan kepada satu nombor: jarak di mana seluruh luasnya, jika dikumpulkan dalam satu jalur nipis, akan mempunyai <i>I</i> yang sama.</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>Ambil ${IB.A} mm² keluli. Sebagai bar segi empat sama pepejal (${f(SQ.s)} mm sesisi), <i>I</i> = ${e6(SQ.I)} mm⁴ dan <i>k</i> = ${f(SQ.k)} mm. Dibentuk semula sebagai rasuk I sedalam ${IB.hw + 2 * IB.tf} mm, dengan bebibir ${IB.bf} × ${IB.tf} mm dan web ${IB.tw} mm:</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>Keluli yang sama menjadi ${f(IB.ratio)} kali lebih sukar dilenturkan, dengan <i>k</i> = ${f(IB.k)} mm. Bebibir terletak di tempat tegasan lentur paling tinggi; web hanya memisahkan kedua-duanya.</p>
      <p>Dalam mekanik bahan, <i>k</i> juga menentukan betapa langsingnya sebatang tiang, dan sebab itu betapa mudahnya ia melengkung.</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "Bar segi empat sama dibentuk semula menjadi rasuk I",
  },
];

export const PLATES = {
  cg: { text: "Apabila digantung pada mana-mana lubang, plat berputar sehingga sentroid G berada di bawah pin.",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "Satu jalur dA pada ketinggian y; apabila dijumlahkan dari tapak ke puncak, purata ketinggiannya ialah h/3.",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["lebar jalur", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "T sebagai web dan bebibir, masing-masing dengan sentroidnya sendiri; bersama, 80 mm ke atas.",
    facts: () => [['web', `${WEB.A} mm² pada ${WEB.y} mm`], ['flange', `${FL.A} mm² pada ${FL.y} mm`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "Paksi kekal di tempatnya; memutar papan menjauhkan luasnya daripada paksi.",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["pada tepi", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "Paksi sentroid setiap bahagian, dan jaraknya d daripada paksi T.",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "Luas keluli yang sama, bebibirnya dianjakkan jauh daripada paksi.",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};

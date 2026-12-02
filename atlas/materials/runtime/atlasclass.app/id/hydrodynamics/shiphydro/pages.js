// Chapter 3, page by page: bodies moving through water (ship waves, resistance, model tests, cavitation). Every
// number comes from model.js; the boundary layer and drag themselves are Fluids' and are only used here.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const deg = r => f(r * 180 / Math.PI, 2);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Benda di dalam air", sub: "kapal, model, dan baling-baling",
    body: `
      <p class="lede">Benda yang bergerak melalui air membayar dua kali. Seperti benda di udara, ia menyeret lapisan batas sepanjang kulitnya (Fluida). Namun di permukaan ia juga membuat <b>gelombang</b>, dan setiap gelombang yang ditinggalkannya membawa energi yang harus dipasok mesin.</p>
      <p>Gambar ini melihat ke bawah pada perahu yang melaju ${K.V} m/s, dalam kerangka acuan perahu itu sendiri: air mengalir melewatinya, dan jejak gelombang diam. Puncak-puncaknya berjarak ${f(K.L, 1)} m dan semuanya berada di dalam baji dengan setengah sudut ${deg(K.half)}°, berapa pun kecepatan perahu.</p>
      <p>Bab ini menjelaskan baji itu, mengapa lambung displasemen menabrak "tembok" pada "kecepatan lambung", bagaimana model sepanjang 40 cm di kolam uji dapat memprediksi hambatan kapal, dan mengapa baling-baling cepat berdesis.</p>`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: "Jejak gelombang perahu, dilihat dari atas",
  },
  {
    kicker: '3.1', title: "Jejak gelombang Kelvin", sub: "satu sudut untuk setiap perahu",
    body: `
      <p class="lede">Perahu mengganggu air secara terus-menerus, meluncurkan gelombang air dalam ke segala arah. Hanya gelombang yang mampu mengikuti lajunya yang bertahan sebagai pola tetap: gelombang yang merambat pada sudut θ terhadap arah gerak harus memiliki kecepatan fase <i>V</i> cos θ.</p>
      <p>Lurus di belakang (θ = 0) itu adalah gelombang <b>transversal</b>, dengan <i>c</i> = <i>V</i>, sehingga dari Bab 2</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>Gelombang yang merambat pada θ lebih besar lebih pendek dan membentuk gelombang <b>divergen</b> di samping. Karena energi bergerak dengan kecepatan grup, setengah kecepatan fase di air dalam, pola itu mengisi baji dengan setengah sudut</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>Lord Kelvin menemukannya pada 1887. Seekor bebek dan sebuah kapal kargo membuat sudut yang sama; hanya panjang gelombangnya yang berubah, sebanding dengan <i>V</i>².</p>`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: "Puncak transversal dan divergen di dalam baji",
  },
  {
    kicker: '3.2', title: "Kecepatan lambung", sub: "terperangkap dalam gelombangnya sendiri",
    body: `
      <p class="lede">Lambung displasemen membuat puncak gelombang di haluan dan gelombang transversal di belakangnya. Saat melaju lebih cepat, gelombang itu memanjang, sebanding dengan <i>V</i>². Ketika gelombang sepanjang lambung, buritan berada di puncak berikutnya dan lambung menunggangi lembah di antaranya: kecepatan itu adalah <b>kecepatan lambung</b>,</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>Untuk garis air sepanjang ${HL.L} m, <i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} knot (aturan pelaut 1.34√<i>L</i><sub>ft</sub> memberi ${f(HL.rule, 1)}). Melaju lebih cepat berarti mendaki gelombang haluan: hambatan pembentukan gelombang naik tajam, itulah sebabnya perahu semacam itu jarang melampauinya, dan mengapa lambung peluncur terangkat dari air.</p>
      <p>Rasio <i>V</i>/√(<i>gL</i>) adalah <b>bilangan Froude</b> lagi, kini dengan panjang lambung.</p>`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: "Lambung dan gelombangnya sendiri",
  },
  {
    kicker: '3.3', title: "Hambatan", sub: "gesekan dan pembentukan gelombang",
    body: `
      <p class="lede">Hambatan kapal dibagi, mengikuti William Froude, menjadi <b>gesekan kulit</b>, yang bergantung pada bilangan Reynolds, dan bagian <b>residu</b> (kebanyakan pembentukan gelombang), yang bergantung pada bilangan Froude:</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i> adalah permukaan basah. Untuk <i>C</i><sub>F</sub>, para insinyur perkapalan memakai garis korelasi ITTC 1957, hukum pelat datar dengan margin:</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>Untuk lambung ${SP.L} m ini pada ${SP.V} m/s di air laut, Re = ${sci(SP.Re)}, <i>C</i><sub>F</sub> = ${f(SP.CF, 5)} dan, dengan <i>S</i> = ${SP.S} m², gesekannya ${f(SP.RF, 0)} N, sekitar ${f(SP.PF / 1000, 2)} kW daya dorong. Gesekan bertambah sedikit lebih lambat daripada <i>V</i>²; bagian pembentukan gelombang, yang kecil pada kecepatan rendah, menyalipnya di dekat kecepatan lambung.</p>`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: "Gesekan kulit terhadap kecepatan",
  },
  {
    kicker: '3.4', title: "Uji model", sub: "Penskalaan Froude di kolam uji tarik",
    body: `
      <p class="lede">Untuk memprediksi gelombang kapal, tarik model pada bilangan Froude yang sama: gelombangnya lalu memiliki bentuk yang sama, hanya lebih kecil. Pada 1 : ${MD.scale}, kapal ${SP.L} m menjadi model ${f(MD.L * 100, 0)} cm, dan</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>Gelombang kapal panjangnya ${f(MD.Lw, 2)} m, gelombang model ${f(MD.Lwm * 100, 1)} cm: tepat 1/${MD.scale}. Gaya pembentukan gelombang berskala dengan displasemen, ${MD.scale}³ = ${MD.force.toLocaleString('en-US')} kali.</p>
      <p>Masalahnya: bilangan Reynolds tidak bisa sama pada saat yang bersamaan. Milik model ${sci(MD.Re)}, sekitar ${f(MD.reRatio, 0)} kali lebih kecil daripada milik kapal, sehingga koefisien gesekan kulitnya lebih besar (${f(MD.CFm, 5)} dibandingkan ${f(SP.CF, 5)}). <b>Metode Froude</b> mengatasinya: ukur hambatan total model, kurangi gesekannya dari garis ITTC, skalakan sisanya menurut Froude, lalu tambahkan kembali gesekan kapal sendiri.</p>`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: "Kapal dan modelnya 1 : 25, gelombang yang sama",
  },
  {
    kicker: '3.5', title: "Kavitasi", sub: "saat air mendidih pada suhu dingin",
    body: `
      <p class="lede">Di tempat air dipercepat di atas bilah baling-baling, tekanannya turun, seperti kata Bernoulli. Jika tekanan turun sampai <b>tekanan uap</b> (${f(M.P_VAP / 1000, 2)} kPa pada 20 °C), air mendidih pada suhu laut: gelembung uap terbentuk, lalu runtuh dengan dahsyat lebih jauh di sepanjang bilah, mengikis logam dan menimbulkan deru.</p>
      <p><b>Bilangan kavitasi</b> membandingkan margin di atas tekanan uap dengan tekanan dinamis:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>Kavitasi mulai terjadi di tempat koefisien tekanan pada bilah turun di bawah −σ. Untuk ujung bilah sedalam ${PR.depth} m (<i>p</i> = ${f(PR.p / 1000, 1)} kPa) yang bertemu air dengan kecepatan ${PR.V} m/s, σ = ${f(PR.sigma, 3)}. Pada kurva tekanan ilustratif penampang ini, puncak hisapnya ${f(M.CP_PEAK, 2)}, sehingga berkavitasi di atas sekitar ${f(PR.Vi, 1)} m/s.</p>
      <p>Air yang lebih dalam (<i>p</i> lebih tinggi) atau ujung yang lebih lambat (<i>V</i> lebih rendah) menaikkan σ: baling-baling besar yang lambat, dan baling-baling jauh di bawah permukaan, tetap tenang.</p>`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: "Puncak hisap dan σ yang menurun",
  },
];

export const PLATES = {
  crests: { text: `Pola ini tetap dalam kerangka acuan perahu. Setiap garis puncak digambar dari solusi Kelvin: busur transversal lurus di belakang, puncak divergen yang menjangkau ujung-ujung runcing pada baji.`,
    facts: () => [['V', `${K.V} m/s`], ["transversal λ = 2πV²/g", `${f(K.L, 2)} m`], ["gelombang di sepanjang ujung runcing merambat pada", `${deg(K.cusp)}° terhadap arah gerak`]] },
  wedge: { text: `Setengah sudut baji berasal dari kecepatan grup di air dalam yang setengah kecepatan fase. Nilainya sama untuk setiap kecepatan.`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ["sudut jejak penuh", `${deg(2 * K.half)}°`]] },
  boat: { text: `Perahu digambar dari atas. Dalam kerangka acuannya, air mengalir melewatinya dengan kecepatan perahu.`,
    facts: () => [['V', `${K.V} m/s`], ["k₀ = g/V²", `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `Lambung displasemen ${HL.L} m. Haluannya mendorong naik sebuah puncak gelombang; gelombang transversal mengikuti di belakangnya.`,
    facts: () => [['L', `${HL.L} m`], ["kecepatan lambung √(gL/2π)", `${f(HL.Vh, 2)} m/s`], ["dalam knot", f(HL.kn, 2)], ["Fn pada kecepatan lambung", f(HL.Fn, 3)]] },
  ownwave: { text: `Rentang merah adalah satu panjang gelombang dari gelombang lambung, 2πV²/g. Panjangnya sama dengan lambung pada kecepatan lambung.`,
    facts: () => [["λ pada 0.6 V_h", `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ["λ pada V_h", `${f(M.waveLen(HL.Vh), 2)} m`], ["λ pada 1.25 V_h", `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `Gesekan kulit dari garis ITTC. C_F turun perlahan seiring Re bertambah, sehingga R_F bertambah sedikit lebih lambat daripada V².`,
    facts: () => [["pada 1 m/s", `${f(M.friction(1), 0)} N`], ["pada 3 m/s", `${f(M.friction(3), 0)} N`], ["pada 6 m/s", `${f(M.friction(6), 0)} N`], ["C_F pada 3 m/s", f(SP.CF, 5)]] },
  hullspeed: { text: `Kecepatan lambung untuk lambung ${HL.L} m. Di bawahnya, gesekan merupakan sebagian besar hambatan; di atasnya, pembentukan gelombang mendominasi.`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ["Fn", f(HL.Fn, 3)]] },
  ship: { text: `Kapal ukuran penuh. Gelombangnya bergantung pada Fn; gesekannya pada Re.`,
    facts: () => [["L, V", `${SP.L} m, ${SP.V} m/s`], ["Fn", f(MD.FnShip, 4)], ["Re ", `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `Model pada bilangan Froude yang sama. Pola gelombangnya adalah milik kapal, diperkecil 25 kali.`,
    facts: () => [["L, V", `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ["Fn", f(MD.Fn, 4)], ["Re ", `${f(MD.Re / 1e5, 3)} × 10⁵`], ["C_F (model, kapal)", `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `Penampang bilah (digambar dua kali lebih tebal dari aslinya). Air dipercepat di atas sisi hisapnya yang melengkung.`,
    facts: () => [["kedalaman ujung", `${PR.depth} m`], ["tekanan di sana", `${f(PR.p / 1000, 1)} kPa`], ["tekanan uap", `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `Seberapa jauh di bawah tekanan aliran bebas permukaan bilah itu turun, dalam satuan ½ρV². Bersifat ilustratif, memuncak di dekat tepi depan seperti pada penampang sungguhan.`,
    facts: () => [["puncak −C_p", f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ adalah margin tekanan yang dimiliki air sebelum mendidih, dalam satuan ½ρV². Di tempat hisapan melampauinya, terbentuk rongga.`,
    facts: () => [["σ pada 25 m/s, 3 m", f(PR.sigma, 3)], ["kecepatan awal kavitasi", `${f(PR.Vi, 1)} m/s`]] },
};

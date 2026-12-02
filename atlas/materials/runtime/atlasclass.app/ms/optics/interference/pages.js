// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Gangguan", sub: "dua gelombang, pinggir dan filem",
    body: `
      <p class="lede">Pancarkan satu laser melalui dua celah sempit dan cahaya pada skrin di sebelah sana bukannya dua garis terang tetapi satu baris jalur terang dan gelap. Di tempat gelombang daripada kedua-dua celah tiba sefasa, ia saling menguatkan; di tempat ia tiba berbeza setengah panjang gelombang, ia saling membatalkan.</p>
      <p>Dalam rajah, puncak merebak daripada setiap celah sebagai separuh bulatan, merah daripada satu dan biru daripada yang lain. Satu titik bergerak sepanjang skrin sementara dua panjang lintasannya dibandingkan: terang di mana kedua-duanya berbeza dengan bilangan penuh panjang gelombang, gelap di tengah-tengahnya.</p>
      <p>Sinar tidak dapat menerangkan perkara ini; ia memerlukan cahaya sebagai gelombang. Bab ini menerangkan bila gelombang bertambah dan membatalkan, kemudian mengikuti satu peraturan itu melalui celah Young, filem nipis dan salutan, interferometer Michelson, dan gelang Newton.</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "Dua celah",
  },
  {
    kicker: '5.1', title: "Superposisi dan koheren", sub: "gelombang bertambah; keamatan tidak semestinya",
    body: `
      <p class="lede">Di tempat dua gelombang cahaya bertindih, medan elektrik kedua-duanya bertambah. Itulah <b>prinsip superposisi</b>, dan ia benar kerana persamaan Maxwell bersifat linear.</p>
      <p>Dua gelombang dengan amplitud <i>A</i> yang sama dan frekuensi yang sama, tidak sefasa dengan fasa δ, bertambah menjadi gelombang dengan amplitud 2<i>A</i>|cos(δ/2)|. Keamatan berkadar dengan amplitud kuasa dua, maka</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>dengan <i>I</i><sub>0</sub> ialah satu gelombang sahaja. Apabila sefasa (δ = 0, 2π, …) keamatannya 4<i>I</i><sub>0</sub>, bukan 2<i>I</i><sub>0</sub>: interferens <b>membina</b>. Berbeza setengah kitaran (δ = π, 3π, …) ia sifar: <b>memusnah</b>. Tenaga tidak hilang tetapi dipindahkan: puratanya merentasi δ, keamatan ialah 2<i>I</i><sub>0</sub>. Dalam rajah, δ berputar satu pusingan dan hasil tambah itu membengkak dan lenyap.</p>
      <p>Perbezaan lintasan Δ antara kedua-dua gelombang memberikan beza fasa</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>maka terang memerlukan Δ = <i>m</i>λ dan gelap Δ = (<i>m</i> + ½)λ. Ini hanya kelihatan jika fasa antara gelombang kekal stabil: gelombang mesti <b>koheren</b>. Dua lampu yang berasingan tidak koheren; fasanya berubah banyak kali dalam satu nanosaat dan pinggir menjadi kabur. Eksperimen interferens membahagikan satu alur kepada dua. Walaupun begitu, beza lintasan mesti kekal dalam <b>panjang koheren</b> cahaya: kira-kira satu mikrometer untuk cahaya putih, itulah sebabnya filem sabun menunjukkan warna hanya apabila nipis, dan sehingga ratusan meter untuk laser yang distabilkan.</p>
    `,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "Dua gelombang dan hasil tambahnya",
  },
  {
    kicker: '5.2', title: "Celah ganda Young", sub: "terang di mana lintasan berbeza dengan panjang gelombang yang penuh",
    body: `
      <p class="lede">Eksperimen Thomas Young, dari tahun-tahun awal 1800-an, ialah bukti meyakinkan pertama bahawa cahaya ialah gelombang. Cahaya daripada satu sumber melalui dua celah yang berjarak <i>d</i>; kedua-dua celah bertindak sebagai dua sumber koheren.</p>
      <p>Bagi satu titik pada skrin yang jauh pada sudut θ, lintasan daripada satu celah lebih panjang sebanyak <i>d</i> sin θ. Pinggir terang dan gelap jatuh pada</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>Pada skrin sejauh <i>L</i>, pada sudut kecil (sin θ ≈ tan θ = <i>y</i>/<i>L</i>), pinggir terang berjarak sama:</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>Laser helium-neon (λ = ${Y.lam} nm) melalui celah yang berjarak ${Y.d} mm ke skrin sejauh ${Y.L.toFixed(2)} m memberikan pinggir berjarak ${M.Y_DY.toFixed(2)} mm; pinggir terang pertama hanya ${M.Y_TH1.toFixed(3)}° daripada pusat. Mengukur Δ<i>y</i>, <i>L</i> dan <i>d</i> mengukur λ, begitulah cara Young mula-mula mendapat panjang gelombang cahaya.</p>
      <p>Dalam rajah, yang dilukis dalam panjang gelombang, celah berjarak ${M.YF.d}λ dan skrin sejauh ${M.YF.L}λ, maka pinggir berjarak kira-kira ${M.YF_DY}λ. Lengkung di sebelah skrin ialah keamatan, cos²(πΔ/λ). (Celah sebenar juga mempunyai lebar; Bab 6 menunjukkan bagaimana ini memalapkan pinggir luar.)</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "Celah ganda Young",
  },
  {
    kicker: '5.3', title: "Filem nipis", sub: "gelembung sabun dan kanta bersalut",
    body: `
      <p class="lede">Filem nipis memantulkan cahaya daripada kedua-dua permukaannya. Kedua-dua pantulan itu bertindih, dan ketebalan filem menentukan beza lintasan di antara keduanya.</p>
      <p>Pantulan kedua bergerak 2<i>t</i> lebih jauh, melalui filem berindeks <i>n</i>, maka lintasan optik tambahan ialah 2<i>nt</i> (hampir tuju normal). Satu lagi peraturan: pantulan daripada medium berindeks <b>lebih tinggi</b> membalikkan fasa gelombang sebanyak π (setengah panjang gelombang); pantulan daripada indeks yang lebih rendah tidak berbuat demikian.</p>
      <p><b>Salutan anti-pantulan</b> MgF<sub>2</sub> (<i>n</i> = ${M.N_MGF2}) pada kaca (<i>n</i> = ${M.N_GLASS}): kedua-dua pantulan berlaku daripada indeks yang lebih tinggi, maka kedua-duanya terbalik, dan hanya 2<i>nt</i> yang penting. Kedua-duanya saling membatalkan apabila 2<i>nt</i> = λ/2, lapisan suku gelombang:</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>Kaca tanpa salutan memantulkan ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} cahaya pada setiap permukaan; salutan ini menurunkannya kepada kira-kira ${pct(M.R_COATED)} pada ${M.AR.lam} nm. Pembatalan itu tidak lengkap kerana kedua-dua pantulan tidak sama, dan ia pudar ke arah hujung spektrum, itulah sebabnya kanta bersalut kelihatan agak ungu. Dalam rajah, salutan menebal daripada ${M.FILM.lo} kepada ${M.FILM.hi} nm dan lekuk pantulan bergeser merentasi spektrum, terletak pada λ = 4<i>nt</i>.</p>
      <p><b>Filem sabun</b> di udara hanya mempunyai satu pembalikan (pada permukaan hadapannya), maka ia memantulkan sesuatu panjang gelombang paling kuat apabila 2<i>nt</i> = (<i>m</i> + ½)λ. Filem paling nipis yang memantulkan ${M.AR.lam} nm dengan kuat setebal ${M.SOAP_T.toFixed(0)} nm. Apabila filem mengalir menjadi lebih nipis daripada kira-kira suku panjang gelombang boleh nampak yang terpendek, semua warna saling membatalkan dan filem menjadi hitam sebelum pecah.</p>
    `,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "Salutan anti-pantulan",
  },
  {
    kicker: '5.4', title: "Interferometer Michelson", sub: "mengukur dengan panjang gelombang",
    body: `
      <p class="lede">Interferometer Albert Michelson (1881) membahagikan satu alur kepada dua dengan cermin separuh bersalut perak, menghantar kedua-dua separuh itu melalui dua lengan ke cermin, dan membawanya kembali bersama pada pengesan.</p>
      <p>Menggerakkan satu cermin sejauh <i>d</i> memanjangkan perjalanan pergi balik alur itu sebanyak 2<i>d</i>. Setiap kali 2<i>d</i> bertambah satu panjang gelombang, pengesan melalui satu kitaran terang-gelap, satu pinggir:</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>Mengira ${M.MICH.N} pinggir cahaya helium-neon (${M.MICH.lam} nm) bermakna cermin bergerak</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>Dalam rajah, cermin bergerak ${M.MF.hi} panjang gelombang (dilukis dibesarkan jauh) dan kembali, dan kecerahan pengesan naik dan turun ${2 * M.MF.hi} kali setiap arah.</p>
      <p>Michelson dan Morley menggunakannya pada 1887 untuk mencari gerakan Bumi melalui eter pembawa cahaya, dan tidak menjumpainya. Susunan yang sama, dengan lengan sepanjang ${M.LIGO.arm} km, ialah LIGO, yang mula-mula mengesan gelombang graviti pada 2015: gelombang terikan yang lalu sebanyak kira-kira 10<sup>−21</sup> mengubah panjang lengan sebanyak kira-kira ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m, kira-kira 1/400 lebar sebiji proton.</p>
    `,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "Interferometer Michelson",
  },
  {
    kicker: '5.5', title: "Gelang Newton", sub: "menguji kanta dengan pantulannya sendiri",
    body: `
      <p class="lede">Letakkan kanta yang sedikit melengkung di atas plat kaca rata. Di antara kedua-duanya terdapat baji udara, setebal sifar di tengah dan menebal ke luar sebagai <i>t</i> = <i>r</i>²/2<i>R</i> bagi permukaan kanta berjejari <i>R</i>.</p>
      <p>Cahaya memantul daripada bahagian bawah kanta dan bahagian atas plat. Pantulan kedua (daripada kaca, dari udara) terbalik; yang pertama tidak. Maka kedua-duanya saling membatalkan di mana lintasan tambahan 2<i>t</i> ialah bilangan penuh panjang gelombang, termasuk di tengah, yang gelap. Gelang gelap jatuh pada</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>Untuk cahaya natrium (${M.NR.lam} nm) dan <i>R</i> = ${M.NR.R.toFixed(2)} m, tiga gelang gelap pertama mempunyai jejari ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm. Gelang-gelang itu merapat ke arah luar, kerana <i>r</i> hanya bertambah sebagai √<i>m</i>, dan ia bertambah dengan √λ: dalam rajah, panjang gelombang bergerak daripada ${M.NR.lo} kepada ${M.NR.hi} nm dan gelang berdenyut.</p>
      <p>Newton menerangkan gelang ini dalam <i>Opticks</i> (1704) tanpa menerima bahawa cahaya ialah gelombang. Ahli optik masih menggunakan kesan ini: kanta yang diletakkan pada permukaan induk yang berbentuk betul menunjukkan beberapa gelang sekata, atau tiada, apabila ia baik, dan gelang yang senget di tempat yang tidak baik.</p>
    `,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "Gelang Newton",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "Satu gelombang, amplitud 1.", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "Gelombang kedua dengan frekuensi dan amplitud yang sama, teranjak mengikut fasa δ.", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "Kedua-duanya ditambah titik demi titik. Amplitudnya 2|cos(δ/2)|, keamatannya 4 cos²(δ/2) kali keamatan satu gelombang.", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "Penghalang dengan dua celah sempit. Cahaya daripada satu sumber melalui kedua-duanya, maka kedua-duanya bertindak sebagai sumber koheren.", facts: () => [["d (dilukis)", `${M.YF.d} λ`]] },
  screen: { text: "Skrin, dengan keamatan dilukis di sebelahnya: terang di mana dua lintasan berbeza dengan bilangan penuh panjang gelombang.", facts: () => [["L (dilukis)", `${M.YF.L} λ`], ["jarak ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "Puncak, berjarak satu panjang gelombang: gelombang satah tiba dari kiri, separuh bulatan merebak daripada setiap celah. Di tempat puncak bertemu puncak, cahaya terang.", facts: () => [] },
  paths: { text: "Dua lintasan ke satu titik pada skrin. Beza Δ-nya, dalam panjang gelombang, menentukan seterang mana titik itu.", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `Kaca, indeks ${M.N_GLASS}. Tanpa salutan, ia memantulkan ${pct(M.R_BARE)} cahaya pada tuju normal.`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `Salutan magnesium fluorida, indeks ${M.N_MGF2}, di antara udara dan kaca.`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["suku gelombang pada 550 nm", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "Cahaya tiba hampir tegak ke bawah (dilukis condong supaya sinar terpantul dapat dibezakan).", facts: () => [] },
  coatRefl: { text: "Pantulan daripada bahagian atas salutan (merah) dan daripada kaca di bawahnya (biru). Kedua-duanya membalikkan fasa; yang biru bergerak 2nt lebih jauh.", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["membatalkan paling baik pada", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "Pantulan permukaan bersalut merentasi spektrum nampak, berbanding kaca tanpa salutan (garis kelabu).", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["paling rendah pada", `${lm.toFixed(0)} nm`], ["R pada 550 nm", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "Cermin separuh bersalut perak pada 45°: ia melalukan separuh cahaya dan memantulkan separuh.", facts: () => [] },
  mirror1: { text: "Cermin tetap, di hujung satu lengan.", facts: () => [] },
  mirror2: { text: "Cermin bergerak. Setiap λ/2 yang digerakkannya menambah λ pada perjalanan pergi balik dan melalukan satu pinggir merentasi pengesan.", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["pinggir yang melalui", (2 * d).toFixed(2)]]; }) },
  laser: { text: `Laser helium-neon, ${M.MICH.lam} nm: koheren jauh melebihi beza antara lengan.`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "Pengesan, tempat kedua-dua alur bergabung semula. Kecerahannya ialah cos²(2πd/λ).", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "Alur laser, dibahagikan kepada dua lengan dan digabungkan semula.", facts: () => [] },
  ringsTop: { text: "Gelang dilihat dari atas, dalam cahaya terpantul. Gelap di tengah, tempat kanta menyentuh plat.", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "Kecerahan terpantul merentasi garis pusat: sin²(2πt/λ), sifar di mana jurang ialah gandaan λ/2.", facts: () => [] },
  gapPlot: { text: `Ketebalan jurang udara di bawah permukaan kanta berjejari ${M.NR.R.toFixed(2)} m: t = r²/2R, beberapa ratus nanometer pada gelang.`, facts: () => [["t pada r = 1 mm", `${M.gap(1).toFixed(0)} nm`]] },
};

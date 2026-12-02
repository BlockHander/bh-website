// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Pemboleh ubah rawak selanjar", sub: "ketumpatan, luas dan penukaran pemboleh ubah",
    body: `
      <p class="lede">Pada 1733 Abraham de Moivre mendapati bahawa binomial, bagi banyak percubaan, hampir sama dengan lengkung berbentuk loceng yang licin. Gauss kemudian menggunakan lengkung yang sama untuk ralat dalam pengukuran astronomi, dan ia menjadi <b>taburan normal</b>.</p>
      <p>Pemboleh ubah rawak selanjar boleh mengambil sebarang nilai dalam suatu selang: ketinggian, masa menunggu, ralat. Peluang bagi mana-mana satu nilai tepat ialah 0, jadi ia diperihalkan dengan <b>ketumpatan</b>, dan kebarangkalian ialah <b>luas</b> di bawahnya.</p>
      <p>Rajah itu ialah ketumpatan normal piawai. Jalur merah ialah luas dalam lingkungan 1, 2 dan 3 sisihan piawai daripada min: ${f(100 * M.WITHIN[0], 1)}%, ${f(100 * M.WITHIN[1], 1)}% dan ${f(100 * M.WITHIN[2], 1)}% daripada keseluruhan.</p>
      <p>Bab ini membina PDF dan CDF, jangkaan melalui pengamiran, taburan seragam dan sebab ia boleh menjana sebarang taburan lain, eksponen dan sifat tanpa ingatannya, normal, fungsi pemboleh ubah rawak, dan proses Poisson yang mengaitkan eksponen dengan bilangan Poisson.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Lengkung loceng",
  },
  {
    kicker: '4.1', title: "PDF dan CDF", sub: "kebarangkalian sebagai luas di bawah lengkung",
    body: `
      <p class="lede">Pemboleh ubah rawak X adalah <b>selanjar</b> jika ia mempunyai <b>fungsi ketumpatan kebarangkalian</b> (PDF) <i>f</i>: fungsi dengan <i>f</i>(<i>x</i>) ≥ 0 dan jumlah luas 1, supaya</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>Ketumpatan bukan kebarangkalian. Ia boleh lebih besar daripada 1; hanya luas di bawahnya ialah kebarangkalian. Mana-mana satu titik mempunyai luas 0, jadi P(X = <i>a</i>) = 0, dan &lt; serta ≤ memberikan jawapan yang sama.</p>
      <p>Ambil <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>) pada [0, 2]. Luasnya ialah ¾ (4 − 8/3) = 1. <b>CDF</b> F(<i>x</i>) = P(X ≤ <i>x</i>) ialah luas dari kiri hingga <i>x</i>:</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>Dalam rajah, luas merah menyapu merentasi PDF dan titik di sebelah kanan mendaki CDF ke nombor yang sama. Pergi ke arah sebaliknya, PDF ialah kecerunan CDF: <i>f</i> = F′. Jadi P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}.</p>
      <p>Jangkaan ialah hasil tambah yang diubah menjadi kamiran, dan LOTUS berfungsi dengan cara yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "Luas di bawah PDF, ketinggian pada CDF",
  },
  {
    kicker: '4.2', title: "Taburan seragam dan keuniversalan", sub: "satu taburan seragam menjana sebarang taburan",
    body: `
      <p class="lede">X adalah <b>seragam</b> pada (<i>a</i>, <i>b</i>) jika ketumpatannya rata: <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>) pada selang itu. Kebarangkalian berkadar dengan panjang. Mininya ialah titik tengah, (<i>a</i> + <i>b</i>)/2, dan variansnya (<i>b</i> − <i>a</i>)²/12.</p>
      <p>Taburan seragam pada (0, 1) ialah bahan mentah bagi setiap taburan lain. <b>Keuniversalan taburan seragam:</b> jika F ialah CDF yang selanjar dan menaik, dan U ~ Unif(0, 1), maka</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>Arah sebaliknya juga benar: jika X mempunyai CDF F, maka F(X) ialah Unif(0, 1).</p>
      <p>Rajah itu melakukan ini bagi eksponen dengan CDF F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup>. Menyelesaikan <i>u</i> = 1 − e<sup>−<i>x</i></sup> memberikan <i>x</i> = −ln(1 − <i>u</i>). Setiap bola merah bermula pada ketinggian seragam <i>u</i> di kiri, bergerak merentas ke lengkung dan jatuh ke <i>x</i> di bawah. ${M.UNI.n} cabutan seragam bertimbun menjadi histogram berbentuk e<sup>−<i>x</i></sup>.</p>
      <p>Beginilah komputer membuat simulasi: penjana nombor rawak memberikan taburan seragam, dan songsangan CDF menukarnya menjadi apa-apa yang lain. Median Expo(1) ialah F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}.</p>`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "Ketinggian seragam melalui songsangan CDF",
  },
  {
    kicker: '4.3', title: "Taburan eksponen", sub: "masa menunggu tanpa ingatan",
    body: `
      <p class="lede">X ~ Expo(λ) mempunyai ketumpatan λe<sup>−λ<i>x</i></sup> untuk <i>x</i> &gt; 0, jadi P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>. Minnya ialah 1/λ dan variansnya 1/λ². Ia memodelkan masa menunggu: untuk panggilan, satu reputan, satu kegagalan.</p>
      <p>Ambil sebuah bas yang masa menunggunya eksponen dengan min ${B.mean} minit, λ = 1/${B.mean}. Peluang menunggu lebih daripada ${B.s} minit ialah e<sup>−1</sup> = ${f(M.P_GT10, 4)}, dan median masa menunggu ialah ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} minit, lebih pendek daripada min.</p>
      <p>Sekarang katakan anda telah menunggu ${B.s} minit. Taburan eksponen adalah <b>tanpa ingatan</b>:</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>Masa yang telah ditunggu tidak membuat perbezaan. Rajah menunjukkan sebabnya: ambil ekor merah ketumpatan selepas ${B.s}, gelongsorkannya ke belakang ${B.s} minit dan regangkannya dengan 1/P(X &gt; ${B.s}) = e. Ia mendarat tepat pada keseluruhan lengkung. Diberi anda telah menunggu, baki masa menunggu ialah Expo(1/${B.mean}) yang baharu.</p>
      <p>Taburan eksponen ialah satu-satunya taburan selanjar dengan sifat ini. Hayat mentol lampu dan manusia tidak tanpa ingatan (ia haus), tetapi masa sehingga reputan radioaktif seterusnya adalah begitu.</p>`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "Ekor itu ialah keseluruhan lengkung sekali lagi",
  },
  {
    kicker: '4.4', title: "Taburan normal", sub: "lengkung loceng dan petua 68–95–99.7",
    body: `
      <p class="lede"><b>Normal piawai</b> Z ~ N(0, 1) mempunyai ketumpatan φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π). CDF Φ-nya tidak mempunyai rumus dalam fungsi asas; ia dijadualkan, atau dikira.</p>
      <p>Taburan normal dengan min μ dan sisihan piawai σ ialah X = μ + σZ, ditulis N(μ, σ²). Untuk mencari kebarangkalian, <b>piawaikan</b>: tolak min dan bahagi dengan σ.</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>Skor IQ diskalakan kepada N(${IQ.mu}, ${IQ.sd}²). Skor melebihi ${IQ.cut} ialah <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} sisihan piawai ke atas, jadi P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}: kira-kira 1 orang dalam ${Math.round(1 / M.P_IQ)}.</p>
      <p>Jalur dalam rajah melangkah melalui ±1σ, ±2σ dan ±3σ: ${f(100 * M.WITHIN[0], 2)}%, ${f(100 * M.WITHIN[1], 2)}% dan ${f(100 * M.WITHIN[2], 2)}%. Titik 95% yang tepat ialah Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}.</p>
      <p>Taburan normal adalah simetri, jadi Φ(−<i>z</i>) = 1 − Φ(<i>z</i>). Hasil tambah normal yang bebas ialah normal, dengan min dan varians dijumlahkan. Dan menurut teorem had pusat (Bab 6), hasil tambah banyak bahagian bebas yang hampir apa-apa bentuk adalah hampir normal, itulah sebabnya lengkung loceng ada di mana-mana.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Dalam lingkungan 1, 2 dan 3 sisihan piawai",
  },
  {
    kicker: '4.5', title: "Fungsi pemboleh ubah rawak", sub: "kaedah CDF dan penukaran pemboleh ubah",
    body: `
      <p class="lede">Jika X selanjar dan Y = <i>g</i>(X), ketumpatan Y bukan <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>)). Cara yang selamat untuk mencarinya ialah melalui CDF.</p>
      <p>Biar X ~ Unif(0, 1) dan Y = X². Untuk 0 &lt; <i>y</i> &lt; 1,</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>Jadi P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}: separuh daripada kuasa dua jatuh dalam suku bawah. Menguasaduakan nombor di bawah 1 menjadikannya lebih kecil, dan lebih lagi di dekat 0, jadi cabutan bertimbun di situ. Dalam rajah setiap bola merah naik daripada <i>x</i> seragam ke lengkung dan berpusing ke kiri ke <i>y</i> = <i>x</i>²nya; palang biru di sebelah kiri ialah histogram Y, di bawah lengkung 1/(2√<i>y</i>).</p>
      <p>Bagi <i>g</i> yang menaik (atau menurun) dengan songsangan <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>), ini memberikan rumus <b>penukaran pemboleh ubah</b>:</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>Di sini <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>). Untuk min sahaja, tiada ketumpatan diperlukan: LOTUS memberikan E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}. Itu bukan (EX)² = 1/4: secara amnya E(<i>g</i>(X)) ≠ <i>g</i>(E X).</p>`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "Menguasaduakan cabutan seragam",
  },
  {
    kicker: '4.6', title: "Proses Poisson", sub: "sela eksponen dan bilangan Poisson",
    body: `
      <p class="lede"><b>Proses Poisson</b> dengan kadar λ ialah aliran ketibaan dalam masa yang bilangannya dalam sebarang selang panjang <i>t</i> ialah Pois(λ<i>t</i>), dan bilangan dalam selang yang saling eksklusif adalah bebas.</p>
      <p>Proses yang sama boleh diperihalkan melalui sela-selanya. Masa ke ketibaan pertama lebih panjang daripada <i>t</i> tepat apabila tiada ketibaan dalam [0, <i>t</i>], jadi</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>Masa menunggu pertama ialah Expo(λ), dan dengan sifat tanpa ingatan setiap sela kemudian ialah Expo(λ) yang baharu dan bebas. Masa ketibaan ke-<i>n</i> ialah hasil tambah <i>n</i> daripadanya, iaitu Gamma(<i>n</i>, λ).</p>
      <p>Rajah itu mensimulasikan sejam pada λ = ${PP.rate} seminit: ${M.ARRIVALS.length} ketibaan (bilangan jangkaan ialah ${PP.rate * PP.minutes}), dengan min sela ${f(M.MEAN_GAP, 3)} minit berbanding 1/${PP.rate} = ${f(1 / PP.rate, 3)}. Di sebelah kanan, palang biru mengira minit dengan 0, 1, 2, … ketibaan, dan tanda merah ialah apa yang dijangka diberikan oleh 60 bilangan Pois(${PP.rate}) yang bebas.</p>
      <p>P(tiada ketibaan dalam satu minit tertentu) = e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}, dan P(sela lebih panjang daripada setengah minit) = e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}. Panggilan ke talian bantuan, klik pada pembilang Geiger dan gol dalam perlawanan sering dimodelkan dengan cara ini.</p>`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "Sejam ketibaan",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "PDF f(x) = ¾ x(2 − x) pada [0, 2]. Jumlah luasnya 1; tingginya ialah ketumpatan, bukan kebarangkalian.", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "Luas di bawah f sehingga x: P(X ≤ x).", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "CDF, F(x) = (3x² − x³)/4. Ia naik daripada 0 ke 1, dan kecerunannya pada setiap x ialah f(x).", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "CDF bagi Expo(1), F(x) = 1 − e^(−x). Dibaca ke belakang, ia menukar ketinggian u kepada x = −ln(1 − u).", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "Histogram x = −ln(1 − u) bagi cabutan setakat ini, diskalakan sebagai ketumpatan, berbanding e^(−x).", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["min setakat ini", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "Cabutan seragam u pada (0, 1): setiap satu bergerak merentas ke CDF pada ketinggian u, kemudian jatuh ke x-nya.", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `Ketumpatan masa menunggu dengan min ${B.mean} minit: λe^(−λx), λ = 1/${B.mean}.`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `Bahagian ketumpatan selepas ${B.s} minit. Digelongsor ke belakang dan diregangkan dengan e, ia ialah keseluruhan lengkung: masa menunggu tiada ingatan.`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "Ketumpatan normal piawai, φ(z) = e^(−z²/2)/√(2π). Di bawah paksi, titik yang sama pada skala IQ N(100, 15²).", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "Luas dalam lingkungan k sisihan piawai daripada min.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["julat IQ", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²: setiap x dalam (0, 1) pergi ke y yang lebih kecil.", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "Histogram Y = X² bagi cabutan setakat ini, sebagai ketumpatan, berbanding 1/(2√y).", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["min setakat ini", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "Cabutan seragam X pada (0, 1).", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "Sejam, dalam baris sepuluh minit, dengan satu tanda setiap minit.", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `Ketibaan pada kadar ${PP.rate} seminit. Sela antara ketibaan adalah Expo(${PP.rate}) yang bebas.`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["ketibaan setakat ini", `${M.ARRIVALS.filter(t => t < T).length}`], ["min sela", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "Bilangan minit dengan 0, 1, 2, … ketibaan, daripada minit setakat ini.", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `Apa yang dijangka diberikan oleh 60 bilangan Pois(${PP.rate}) yang bebas.`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};

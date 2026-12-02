// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Variabel acak kontinu", sub: "kepadatan, luas, dan perubahan peubah",
    body: `
      <p class="lede">Pada 1733 Abraham de Moivre menemukan bahwa binomial, untuk banyak percobaan, mendekati kurva mulus berbentuk lonceng. Gauss kemudian memakai kurva yang sama untuk galat dalam pengukuran astronomi, dan kurva itu menjadi <b>distribusi normal</b>.</p>
      <p>Peubah acak kontinu dapat bernilai apa saja dalam sebuah selang: tinggi badan, waktu tunggu, galat. Peluang satu nilai eksak mana pun adalah 0, sehingga ia dijelaskan dengan <b>kepadatan</b>, dan peluang adalah <b>luas</b> di bawahnya.</p>
      <p>Gambar ini adalah kepadatan normal baku. Pita merah adalah luas dalam 1, 2, dan 3 simpangan baku dari rataan: ${f(100 * M.WITHIN[0], 1)}%, ${f(100 * M.WITHIN[1], 1)}%, dan ${f(100 * M.WITHIN[2], 1)}% dari keseluruhan.</p>
      <p>Bab ini membangun PDF dan CDF, nilai harapan melalui integral, distribusi seragam dan alasan ia bisa membuat distribusi lain mana pun, eksponensial dan sifat tanpa ingatannya, normal, fungsi dari peubah acak, dan proses Poisson yang menghubungkan eksponensial dengan cacahan Poisson.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Kurva lonceng",
  },
  {
    kicker: '4.1', title: "PDF dan CDF", sub: "peluang sebagai luas di bawah kurva",
    body: `
      <p class="lede">Peubah acak X bersifat <b>kontinu</b> jika ia memiliki <b>fungsi kepadatan peluang</b> (PDF) <i>f</i>: fungsi dengan <i>f</i>(<i>x</i>) ≥ 0 dan luas total 1, sehingga</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>Kepadatan bukan peluang. Nilainya bisa lebih besar dari 1; hanya luas di bawahnya yang merupakan peluang. Satu titik mana pun memiliki luas 0, sehingga P(X = <i>a</i>) = 0, dan &lt; serta ≤ memberi jawaban yang sama.</p>
      <p>Ambil <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>) pada [0, 2]. Luasnya ¾ (4 − 8/3) = 1. <b>CDF</b> F(<i>x</i>) = P(X ≤ <i>x</i>) adalah luas dari kiri sampai <i>x</i>:</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>Pada gambar, luas merah menyapu PDF dan titik di kanan menaiki CDF sampai bilangan yang sama. Kembali ke arah sebaliknya, PDF adalah kemiringan CDF: <i>f</i> = F′. Jadi P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}.</p>
      <p>Nilai harapan adalah jumlah yang diubah menjadi integral, dan LOTUS bekerja dengan cara yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "Luas di bawah PDF, tinggi pada CDF",
  },
  {
    kicker: '4.2', title: "Distribusi seragam dan universalitas", sub: "satu bilangan seragam dapat membuat distribusi apa pun",
    body: `
      <p class="lede">X <b>seragam</b> pada (<i>a</i>, <i>b</i>) jika kepadatannya datar: <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>) pada selang itu. Peluang sebanding dengan panjang. Rataannya adalah titik tengah, (<i>a</i> + <i>b</i>)/2, dan ragamnya (<i>b</i> − <i>a</i>)²/12.</p>
      <p>Distribusi seragam pada (0, 1) adalah bahan mentah bagi setiap distribusi lain. <b>Universalitas distribusi seragam:</b> jika F adalah CDF kontinu yang naik dan U ~ Unif(0, 1), maka</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>Arah sebaliknya juga berlaku: jika X memiliki CDF F, maka F(X) adalah Unif(0, 1).</p>
      <p>Gambar ini melakukannya untuk eksponensial dengan CDF F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup>. Menyelesaikan <i>u</i> = 1 − e<sup>−<i>x</i></sup> memberi <i>x</i> = −ln(1 − <i>u</i>). Setiap bola merah mulai dari tinggi seragam <i>u</i> di kiri, berjalan ke kurva dan jatuh ke <i>x</i> di bawahnya. ${M.UNI.n} undian seragam menumpuk menjadi histogram berbentuk e<sup>−<i>x</i></sup>.</p>
      <p>Beginilah komputer melakukan simulasi: pembangkit bilangan acak menghasilkan bilangan seragam, dan CDF invers mengubahnya menjadi apa pun yang lain. Median Expo(1) adalah F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}.</p>`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "Tinggi seragam melalui CDF invers",
  },
  {
    kicker: '4.3', title: "Distribusi eksponensial", sub: "waktu tunggu tanpa ingatan",
    body: `
      <p class="lede">X ~ Expo(λ) memiliki kepadatan λe<sup>−λ<i>x</i></sup> untuk <i>x</i> &gt; 0, sehingga P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>. Rataannya 1/λ dan ragamnya 1/λ². Ia memodelkan waktu tunggu: untuk sebuah panggilan, peluruhan, atau kerusakan.</p>
      <p>Ambil sebuah bus dengan waktu tunggu eksponensial berrataan ${B.mean} menit, λ = 1/${B.mean}. Peluang menunggu lebih dari ${B.s} menit adalah e<sup>−1</sup> = ${f(M.P_GT10, 4)}, dan median waktu tunggu adalah ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} menit, lebih pendek daripada rataan.</p>
      <p>Sekarang misalkan kamu sudah menunggu ${B.s} menit. Distribusi eksponensial bersifat <b>tanpa ingatan</b>:</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>Waktu yang sudah ditunggu tidak membuat perbedaan. Gambar ini menunjukkan alasannya: ambil ekor merah kepadatan setelah ${B.s}, geser mundur ${B.s} menit dan regangkan dengan faktor 1/P(X &gt; ${B.s}) = e. Ia jatuh tepat pada seluruh kurva. Jika diketahui kamu sudah menunggu, sisa waktu tunggu adalah Expo(1/${B.mean}) yang baru.</p>
      <p>Eksponensial adalah satu-satunya distribusi kontinu dengan sifat ini. Umur bola lampu dan manusia tidak tanpa ingatan (mereka aus), tetapi waktu sampai peluruhan radioaktif berikutnya demikian.</p>`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "Ekornya adalah seluruh kurva lagi",
  },
  {
    kicker: '4.4', title: "Distribusi normal", sub: "kurva lonceng dan aturan 68–95–99.7",
    body: `
      <p class="lede"><b>Normal baku</b> Z ~ N(0, 1) memiliki kepadatan φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π). CDF-nya Φ tidak punya rumus dalam fungsi elementer; nilainya ditabulasikan, atau dihitung.</p>
      <p>Normal dengan rataan μ dan simpangan baku σ adalah X = μ + σZ, ditulis N(μ, σ²). Untuk mencari peluang, <b>bakukan</b>: kurangi rataan lalu bagi dengan σ.</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>Skor IQ diskalakan ke N(${IQ.mu}, ${IQ.sd}²). Skor di atas ${IQ.cut} berarti <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} simpangan baku di atas rataan, sehingga P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}: sekitar 1 orang dari ${Math.round(1 / M.P_IQ)}.</p>
      <p>Pita pada gambar melangkah melalui ±1σ, ±2σ, dan ±3σ: ${f(100 * M.WITHIN[0], 2)}%, ${f(100 * M.WITHIN[1], 2)}%, dan ${f(100 * M.WITHIN[2], 2)}%. Titik 95% yang eksak adalah Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}.</p>
      <p>Distribusi normal simetris, sehingga Φ(−<i>z</i>) = 1 − Φ(<i>z</i>). Jumlah dari peubah normal yang saling bebas adalah normal, dengan rataan dan ragam dijumlahkan. Dan menurut teorema limit pusat (Bab 6), jumlah banyak bagian saling bebas dengan bentuk hampir apa pun mendekati normal, itulah sebabnya kurva lonceng ada di mana-mana.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Dalam 1, 2, dan 3 simpangan baku",
  },
  {
    kicker: '4.5', title: "Fungsi dari peubah acak", sub: "metode CDF dan perubahan peubah",
    body: `
      <p class="lede">Jika X kontinu dan Y = <i>g</i>(X), kepadatan Y bukan <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>)). Cara yang aman untuk mencarinya adalah melalui CDF.</p>
      <p>Misalkan X ~ Unif(0, 1) dan Y = X². Untuk 0 &lt; <i>y</i> &lt; 1,</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>Jadi P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}: setengah dari kuadrat jatuh di seperempat bawah. Mengkuadratkan bilangan di bawah 1 membuatnya lebih kecil, dan lebih lagi di dekat 0, sehingga undian menumpuk di sana. Pada gambar, setiap bola merah naik dari <i>x</i> seragam ke kurva lalu berbelok ke kiri menuju <i>y</i> = <i>x</i>²; batang biru di kiri adalah histogram Y, di bawah kurva 1/(2√<i>y</i>).</p>
      <p>Untuk <i>g</i> yang naik (atau turun) dengan invers <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>), ini memberi rumus <b>perubahan peubah</b>:</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>Di sini <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>). Untuk rataan saja, kepadatan tidak diperlukan: LOTUS memberi E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}. Itu bukan (EX)² = 1/4: secara umum E(<i>g</i>(X)) ≠ <i>g</i>(E X).</p>`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "Mengkuadratkan undian seragam",
  },
  {
    kicker: '4.6', title: "Proses Poisson", sub: "jeda eksponensial dan cacahan Poisson",
    body: `
      <p class="lede"><b>Proses Poisson</b> dengan laju λ adalah aliran kedatangan dalam waktu di mana banyaknya dalam sembarang selang sepanjang <i>t</i> adalah Pois(λ<i>t</i>), dan cacahan pada selang yang saling lepas saling bebas.</p>
      <p>Proses yang sama dapat dijelaskan melalui jeda-jedanya. Waktu sampai kedatangan pertama lebih lama dari <i>t</i> tepat ketika tidak ada kedatangan dalam [0, <i>t</i>], sehingga</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>Waktu tunggu pertama adalah Expo(λ), dan karena sifat tanpa ingatan, setiap jeda berikutnya adalah Expo(λ) yang baru dan saling bebas. Waktu kedatangan ke-<i>n</i> adalah jumlah <i>n</i> di antaranya, yaitu Gamma(<i>n</i>, λ).</p>
      <p>Gambar ini mensimulasikan satu jam dengan λ = ${PP.rate} per menit: ${M.ARRIVALS.length} kedatangan (cacahan yang diharapkan adalah ${PP.rate * PP.minutes}), dengan rataan jeda ${f(M.MEAN_GAP, 3)} menit dibandingkan 1/${PP.rate} = ${f(1 / PP.rate, 3)}. Di kanan, batang biru menghitung menit dengan 0, 1, 2, … kedatangan, dan tanda merah adalah hasil yang diharapkan dari 60 cacahan Pois(${PP.rate}) yang saling bebas.</p>
      <p>P(tidak ada kedatangan dalam semenit tertentu) = e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}, dan P(jeda lebih lama dari setengah menit) = e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}. Panggilan ke layanan bantuan, klik pada pencacah Geiger, dan gol dalam pertandingan sering dimodelkan dengan cara ini.</p>`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "Satu jam kedatangan",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "PDF f(x) = ¾ x(2 − x) pada [0, 2]. Luas totalnya 1; tingginya adalah kepadatan, bukan peluang.", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "Luas di bawah f sampai x: P(X ≤ x).", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "CDF, F(x) = (3x² − x³)/4. Ia naik dari 0 ke 1, dan kemiringannya pada tiap x adalah f(x).", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "CDF dari Expo(1), F(x) = 1 − e^(−x). Dibaca mundur, ia mengubah tinggi u menjadi x = −ln(1 − u).", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "Histogram x = −ln(1 − u) dari undian sejauh ini, diskalakan sebagai kepadatan, dibandingkan dengan e^(−x).", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["rata-rata sejauh ini", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "Undian seragam u pada (0, 1): masing-masing berjalan ke CDF pada tinggi u, lalu jatuh ke x-nya.", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `Kepadatan waktu tunggu dengan rataan ${B.mean} menit: λe^(−λx), λ = 1/${B.mean}.`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `Bagian kepadatan setelah ${B.s} menit. Digeser mundur dan diregangkan dengan faktor e, ia menjadi seluruh kurva: waktu tunggu tidak punya ingatan.`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "Kepadatan normal baku, φ(z) = e^(−z²/2)/√(2π). Di bawah sumbu, titik-titik yang sama pada skala IQ N(100, 15²).", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "Luas dalam k simpangan baku dari rataan.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["rentang IQ", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²: setiap x di (0, 1) menuju y yang lebih kecil.", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "Histogram Y = X² dari undian sejauh ini, sebagai kepadatan, dibandingkan dengan 1/(2√y).", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["rata-rata sejauh ini", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "Undian seragam X pada (0, 1).", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "Satu jam, dalam baris sepuluh menit, dengan satu tanda tiap menit.", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `Kedatangan dengan laju ${PP.rate} per menit. Jeda di antaranya saling bebas Expo(${PP.rate}).`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["kedatangan sejauh ini", `${M.ARRIVALS.filter(t => t < T).length}`], ["rataan jeda", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "Banyaknya menit dengan 0, 1, 2, … kedatangan, dari menit-menit sejauh ini.", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `Hasil yang diharapkan dari 60 cacahan Pois(${PP.rate}) yang saling bebas.`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};

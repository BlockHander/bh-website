// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kamiran berganda", sub: "isi padu, satu lajur demi satu lajur",
    body: `
      <p class="lede">Satu kamiran tunggal menjumlahkan jalur nipis untuk mendapatkan luas. <b>Kamiran berganda dua</b> menjumlahkan lajur nipis untuk mendapatkan isi padu, dan <b>kamiran berganda tiga</b> menjumlahkan kotak-kotak kecil yang memenuhi sebuah pepejal.</p>
      <p>Rajah ini mendirikan lajur pada grid segi empat sama di bawah bumbung melengkung, setiap satu setinggi bumbung di pusatnya. Apabila grid menjadi lebih halus, jumlah isi padunya menghampiri isi padu di bawah permukaan.</p>
      <p>Bab ini menunjukkan cara mengira hasil tambah ini dengan tepat. Lelarkan satu kamiran tunggal di dalam kamiran yang lain. Tukar kepada koordinat kutub, silinder atau sfera apabila rantau itu bulat. Tukar pemboleh ubah secara umum dengan Jacobian. Sepanjang jalan, kamiran yang sama memberikan jisim dan pusat jisim.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "Lajur di bawah satu permukaan",
  },
  {
    kicker: '5.1', title: "Kamiran berganda dua ke atas segi empat tepat", sub: "Hasil tambah Riemann dan teorem Fubini",
    body: `
      <p class="lede">Potong segi empat tepat <i>R</i> kepada segi empat sama kecil berluas Δ<i>A</i>, dirikan satu lajur berketinggian <i>f</i>(<i>x</i>, <i>y</i>) pada setiap satu, dan jumlahkan. Hadnya ialah <b>kamiran berganda dua</b>, iaitu isi padu di bawah permukaan:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>Bagi <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4 pada [0, 2] × [0, 2], dengan setiap lajur diukur pada pusatnya:</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p><b>Teorem Fubini</b> memberikan nilai tepat. Kamirkan terhadap <i>y</i> dengan <i>x</i> dikekalkan, kemudian kamirkan hasilnya terhadap <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>Pada segi empat tepat, kedua-dua susunan memberikan jawapan yang sama.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n lajur, menghampiri 12",
  },
  {
    kicker: '5.2', title: "Kamiran berganda dua ke atas rantau am", sub: "had mengikut sempadan",
    body: `
      <p class="lede">Apabila rantau <i>D</i> bukan segi empat tepat, had dalam menjadi fungsi. Di sini <i>D</i> terletak antara parabola <i>y</i> = <i>x</i>²/2 dan garis <i>y</i> = <i>x</i>, yang bertemu pada <i>x</i> = 0 dan <i>x</i> = 2.</p>
      <p>Tetapkan <i>x</i>. Hirisan merentasi <i>D</i> bermula dari <i>y</i> = <i>x</i>²/2 sehingga <i>y</i> = <i>x</i>, dan luasnya di bawah bumbung <i>z</i> = 1 + <i>y</i> ialah</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>Menyapu hirisan merah merentasi <i>D</i> menjumlahkan isi padu:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>Rantau yang sama dibaca dengan cara lain ialah 0 ≤ <i>y</i> ≤ 2 dengan <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>). Membalikkan tertib pengamiran bermaksud melukis semula had daripada gambar. Menyalinnya tidak akan berjaya. Dengan <i>f</i> = 1 kamiran itu hanyalah luas <i>D</i>, di sini 2/3.</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "Hirisan menyapu merentasi D",
  },
  {
    kicker: '5.3', title: "Kamiran berganda dua dalam koordinat kutub", sub: "dA = r dr dθ",
    body: `
      <p class="lede">Rantau bulat lebih mudah dipotong sepanjang bulatan dan sinar. Kotak kutub dari <i>r</i> ke <i>r</i> + Δ<i>r</i> dan θ ke θ + Δθ mempunyai luas hampir <i>r</i> Δ<i>r</i> Δθ. Ia lebih lebar di tempat yang lebih jauh, dan dari situlah <i>r</i> tambahan itu datang:</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>Isi padu di bawah <i>z</i> = 2 − <i>r</i>²/2 di atas cakera <i>r</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["kotak kutub", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>Nilai tepatnya ialah 4π ≈ ${f(M.V3, 3)}. Koordinat kutub juga menyelesaikan sebuah kamiran yang terkenal. ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> ke atas seluruh satah ialah π, jadi ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> ke atas seluruh garis ialah √π.</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "Kotak kutub di bawah paraboloid",
  },
  {
    kicker: '5.4', title: "Jisim dan pusat jisim", sub: "kamiran dengan ketumpatan",
    body: `
      <p class="lede">Plat nipis dengan ketumpatan ρ(<i>x</i>, <i>y</i>) (jisim per unit luas) mempunyai jisim ∬ ρ <i>dA</i>. <b>Pusat jisim</b>nya, titik tempat ia seimbang, ialah purata <i>x</i> dan <i>y</i> yang dibebankan oleh ketumpatan:</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>Segi tiga 0 ≤ <i>y</i> ≤ 2 − <i>x</i>, dengan ρ = 1 + <i>x</i>, menjadi lebih tumpat ke arah kanan. Dalam rajah, itu ditunjukkan sebagai ketebalan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>Jadi (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR}). Dengan ketumpatan seragam, ia akan seimbang pada sentroid (2/3, 2/3). Jisim tambahan di sebelah kanan menarik titik imbangan ke kanan dan, kerana bahagian kanan sempit, sedikit ke bawah.</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "Plat pada sebatang pin",
  },
  {
    kicker: '5.5', title: "Kamiran berganda tiga", sub: "menjumlahkan sebuah pepejal",
    body: `
      <p class="lede"><b>Kamiran berganda tiga</b> menjumlahkan <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> ke atas kotak-kotak kecil yang memenuhi pepejal <i>E</i>. Dengan <i>f</i> = 1 ia ialah isi padu <i>E</i>, dan dengan ketumpatan ia ialah jisim. Ia dikira sebagai tiga kamiran tunggal bersarang, dengan had dibaca daripada pepejal itu.</p>
      <p>Tetrahedron yang dipotong daripada oktan pertama oleh <i>x</i> + <i>y</i> + <i>z</i> = 2:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>Rajah ini mengambil tertib <i>dz</i> yang terakhir. Pada ketinggian <i>z</i>, keratan rentasnya ialah segi tiga <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>, dengan luas (2 − <i>z</i>)²/2. Menyusun hirisan memberikan</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>Terdapat enam tertib bagi kamiran berganda tiga, dan kesemuanya memberikan jawapan yang sama. Pilih yang hadnya paling mudah.</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "Satu hirisan menerusi tetrahedron",
  },
  {
    kicker: '5.6', title: "Koordinat silinder dan sfera", sub: "pepejal bulat, kotak bulat",
    body: `
      <p class="lede">Koordinat <b>silinder</b> ialah koordinat kutub ditambah ketinggian: (<i>r</i>, θ, <i>z</i>), dengan <i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ. Koordinat <b>sfera</b> menggunakan jarak ρ dari asalan, sudut φ ke bawah daripada paksi-<i>z</i> positif, dan θ yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>Kotak sfera merah menunjukkan dari mana ρ² sin φ datang. Panjang sisinya kira-kira Δρ, ρ Δφ dan ρ sin φ Δθ.</p>
      <p>Kon aiskrim di dalam sfera ρ = 2 dan di atas kon φ = π/4 ialah sebuah kotak dalam koordinat sfera:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>Itu kira-kira ${f(M.V6, 3)}. Dengan φ berjalan hingga π sebaliknya, kamiran yang sama memberikan seluruh bola, 32π/3 ≈ ${f(M.BALL, 2)}.</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "Kon aiskrim, dan sebuah kotak sfera",
  },
  {
    kicker: '5.7', title: "Perubahan pemboleh ubah", sub: "Jacobian",
    body: `
      <p class="lede">Penukargantian <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>), <i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) meregangkan luas kecil dengan nilai mutlak <b>Jacobian</b>:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p>Bagi <i>x</i> = 2<i>u</i> + <i>v</i>, <i>y</i> = <i>u</i> − <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p>Segi empat sama unit pada satah <i>u</i>, <i>v</i> dipetakan ke atas segi empat selari dengan bucu (0, 0), (2, 1), (3, 0) dan (1, −1). Luasnya ialah 3, dan setiap sel biru berluas 1/16 mendarat pada sel merah berluas 3/16. Jadi</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>Koordinat kutub juga merupakan perubahan pemboleh ubah. Bagi <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ, Jacobiannya ialah <i>r</i>, iaitu <i>r</i> dalam <i>r</i> <i>dr</i> <i>d</i>θ.</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "Segi empat sama unit, diregangkan tiga kali",
  },
];

export const PLATES = {
  bSurf: { text: "Bumbung z = 4 − x²/2 − y²/4 di atas segi empat sama [0, 2] × [0, 2]. Isi padu di bawahnya ialah 12.", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "Satu lajur bagi setiap segi empat sama, setinggi bumbung di pusat segi empat sama itu. Jumlahnya ialah hasil tambah Riemann.", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D: antara parabola y = x²/2 di bawah dan garis y = x di atas, bagi 0 ≤ x ≤ 2.", facts: () => [['area', '2/3']] },
  iSurf: { text: "Bumbung z = 1 + y, berdiri di atas D sahaja.", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "Hirisan pada x tetap: y berjalan dari x²/2 ke x. Luasnya A(x) ialah kamiran dalam, dan isi padunya ialah ∫ A(x) dx.", facts: s => [['x', f(s.iter)], ["y daripada ", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2, penutup paraboloid yang bertemu lantai pada r = 2.", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "Kotak kutub: gelang dipotong menjadi baji. Setiap satu berluas r Δr Δθ pada jejari tengahnya, jadi yang luar lebih besar.", facts: s => { const w = M.WEDGES[s.polar]; return [["baji × gelang", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "Plat segi tiga, dilukis setebal 0.25 per unit ketumpatan: ketumpatan 1 pada tepi kiri, 3 pada hujung kanan.", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "Pusat jisim, tempat sebatang pin menahan plat itu mendatar. Ia bergoyang sedikit dan kekal di atas.", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "Sentroid, titik imbangan dengan ketumpatan seragam: purata bucu, (2/3, 2/3).", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "Tetrahedron dengan bucu (0, 0, 0), (2, 0, 0), (0, 2, 0) dan (0, 0, 2).", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "Hirisan pada ketinggian z: segi tiga x + y ≤ 2 − z dalam sukuan pertama.", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "Kon aiskrim: kon φ = π/4 di bawah, bertudung sfera ρ = 2.", facts: () => [['volume', f(M.V6, 4)], ["pecahan bola", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "Kotak yang dibatasi oleh dua sfera, dua kon dan dua separuh satah. Isi padunya kira-kira ρ² sin φ Δρ Δφ Δθ.", facts: () => [["ρ daripada ", "1.3 hingga 1.7"], ["φ daripada ", "0.42 hingga 0.67"]] },
  sRho: { text: "Garis dari asalan ke bucu jauh kotak: panjangnya ialah ρ, sudutnya ke bawah daripada +z ialah φ, dan sudut bayangannya di lantai ialah θ.", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "Segi empat sama unit pada satah u, v, dilukis di atas satah x, y supaya kedua-duanya dapat dibezakan.", facts: () => [['area', '1']] },
  jImage: { text: "Imej segi empat sama itu di bawah x = 2u + v, y = u − v: segi empat selari berluas 3 = |J| kali luas segi empat sama.", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "Satu sel kecil dan imejnya. Pemetaan linear meregangkan setiap sel dengan faktor yang sama, |J| = 3.", facts: s => [['cell', `${s.jac + 1} daripada 16`], ['area', '1/16 → 3/16']] },
};

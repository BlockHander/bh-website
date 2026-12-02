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
    kicker: "Bab 5", title: "Integral ganda", sub: "volume, satu kolom demi satu kolom",
    body: `
      <p class="lede">Integral tunggal menjumlahkan potongan tipis untuk mendapatkan luas. <b>Integral lipat dua</b> menjumlahkan kolom tipis untuk mendapatkan volume, dan <b>integral lipat tiga</b> menjumlahkan kotak-kotak kecil yang mengisi sebuah benda pejal.</p>
      <p>Gambar menegakkan kolom-kolom pada kisi persegi di bawah atap melengkung, masing-masing setinggi atap di pusatnya. Saat kisi makin halus, volume total kolom mendekati volume di bawah permukaan.</p>
      <p>Bab ini menunjukkan cara menghitung jumlah-jumlah ini secara eksak. Susun satu integral tunggal di dalam integral lainnya. Beralih ke koordinat kutub, tabung, atau bola ketika daerahnya bulat. Ubah peubah secara umum dengan Jacobian. Sepanjang jalan, integral yang sama memberikan massa dan pusat massa.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "Kolom di bawah permukaan",
  },
  {
    kicker: '5.1', title: "Integral lipat dua pada persegi panjang", sub: "Jumlah Riemann dan teorema Fubini",
    body: `
      <p class="lede">Potong persegi panjang <i>R</i> menjadi persegi kecil seluas Δ<i>A</i>, tegakkan kolom setinggi <i>f</i>(<i>x</i>, <i>y</i>) pada masing-masing, lalu jumlahkan. Limitnya adalah <b>integral lipat dua</b>, volume di bawah permukaan:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>Untuk <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4 pada [0, 2] × [0, 2], dengan setiap kolom diukur di pusatnya:</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p><b>Teorema Fubini</b> memberikan nilai eksak. Integralkan terhadap <i>y</i> dengan <i>x</i> tetap, lalu integralkan hasilnya terhadap <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>Pada persegi panjang, urutan mana pun memberikan jawaban yang sama.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n kolom, mendekati 12",
  },
  {
    kicker: '5.2', title: "Integral lipat dua pada daerah umum", sub: "batas-batasnya mengikuti tepi",
    body: `
      <p class="lede">Ketika daerah <i>D</i> bukan persegi panjang, batas dalam menjadi fungsi. Di sini <i>D</i> terletak di antara parabola <i>y</i> = <i>x</i>²/2 dan garis <i>y</i> = <i>x</i>, yang bertemu di <i>x</i> = 0 dan <i>x</i> = 2.</p>
      <p>Tetapkan <i>x</i>. Irisan melintasi <i>D</i> membentang dari <i>y</i> = <i>x</i>²/2 sampai <i>y</i> = <i>x</i>, dan luasnya di bawah atap <i>z</i> = 1 + <i>y</i> adalah</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>Menyapukan irisan merah melintasi <i>D</i> menjumlahkan volume:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>Daerah yang sama dibaca dari arah lain adalah 0 ≤ <i>y</i> ≤ 2 dengan <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>). Membalik urutan integrasi berarti menggambar ulang batas-batasnya dari gambar. Menyalinnya tidak akan berhasil. Dengan <i>f</i> = 1 integralnya hanyalah luas <i>D</i>, di sini 2/3.</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "Irisan yang menyapu D",
  },
  {
    kicker: '5.3', title: "Integral lipat dua dalam koordinat kutub", sub: "dA = r dr dθ",
    body: `
      <p class="lede">Daerah bulat lebih mudah dipotong sepanjang lingkaran dan sinar. Kotak kutub dari <i>r</i> sampai <i>r</i> + Δ<i>r</i> dan θ sampai θ + Δθ memiliki luas mendekati <i>r</i> Δ<i>r</i> Δθ. Kotak itu makin lebar ke arah luar, dan dari situlah <i>r</i> tambahan itu berasal:</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>Volume di bawah <i>z</i> = 2 − <i>r</i>²/2 di atas cakram <i>r</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["kotak kutub", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>Nilai eksaknya 4π ≈ ${f(M.V3, 3)}. Koordinat kutub juga menyelesaikan sebuah integral terkenal. ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> pada seluruh bidang adalah π, sehingga ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> pada seluruh garis adalah √π.</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "Kotak kutub di bawah paraboloid",
  },
  {
    kicker: '5.4', title: "Massa dan pusat massa", sub: "integral dengan kerapatan",
    body: `
      <p class="lede">Pelat tipis dengan kerapatan ρ(<i>x</i>, <i>y</i>) (massa per satuan luas) bermassa ∬ ρ <i>dA</i>. <b>Pusat massanya</b>, titik tempat pelat seimbang, merata-ratakan <i>x</i> dan <i>y</i> dengan bobot kerapatan:</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>Segitiga 0 ≤ <i>y</i> ≤ 2 − <i>x</i>, dengan ρ = 1 + <i>x</i>, makin rapat ke arah kanan. Pada gambar hal itu tampak sebagai ketebalan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>Jadi (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR}). Dengan kerapatan merata, titik seimbangnya ada di sentroid (2/3, 2/3). Massa tambahan di sebelah kanan menarik titik seimbang ke kanan dan, karena sisi kanan sempit, sedikit ke bawah.</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "Pelat di atas paku",
  },
  {
    kicker: '5.5', title: "Integral lipat tiga", sub: "menjumlahkan sebuah benda pejal",
    body: `
      <p class="lede"><b>Integral lipat tiga</b> menjumlahkan <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> pada kotak-kotak kecil yang mengisi benda pejal <i>E</i>. Dengan <i>f</i> = 1 hasilnya adalah volume <i>E</i>, dan dengan kerapatan hasilnya adalah massa. Integral ini dihitung sebagai tiga integral tunggal bersarang, dengan batas-batas yang dibaca dari benda pejal itu.</p>
      <p>Tetrahedron yang dipotong dari oktan pertama oleh <i>x</i> + <i>y</i> + <i>z</i> = 2:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>Gambar memakai urutan dengan <i>dz</i> terakhir. Pada ketinggian <i>z</i>, penampangnya adalah segitiga <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>, dengan luas (2 − <i>z</i>)²/2. Menumpuk irisan-irisan itu memberikan</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>Ada enam urutan untuk integral lipat tiga, dan semuanya memberikan jawaban yang sama. Pilih yang batas-batasnya paling sederhana.</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "Irisan melalui tetrahedron",
  },
  {
    kicker: '5.6', title: "Koordinat tabung dan koordinat bola", sub: "benda pejal bulat, kotak bulat",
    body: `
      <p class="lede">Koordinat <b>tabung</b> adalah koordinat kutub ditambah tinggi: (<i>r</i>, θ, <i>z</i>), dengan <i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ. Koordinat <b>bola</b> memakai jarak ρ dari titik asal, sudut φ turun dari sumbu-<i>z</i> positif, dan θ yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>Kotak bola merah memperlihatkan dari mana ρ² sin φ berasal. Panjang sisi-sisinya sekitar Δρ, ρ Δφ, dan ρ sin φ Δθ.</p>
      <p>Kerucut es krim di dalam bola ρ = 2 dan di atas kerucut φ = π/4 adalah sebuah kotak dalam koordinat bola:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>Itu kira-kira ${f(M.V6, 3)}. Dengan φ berjalan sampai π, integral yang sama memberikan seluruh bola pejal, 32π/3 ≈ ${f(M.BALL, 2)}.</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "Kerucut es krim, dan sebuah kotak bola",
  },
  {
    kicker: '5.7', title: "Perubahan peubah", sub: "Jacobian",
    body: `
      <p class="lede">Substitusi <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>), <i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) meregangkan luas kecil sebesar nilai mutlak <b>Jacobian</b>:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p>Untuk <i>x</i> = 2<i>u</i> + <i>v</i>, <i>y</i> = <i>u</i> − <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p>Persegi satuan pada bidang <i>u</i>, <i>v</i> terpetakan ke jajar genjang dengan titik sudut (0, 0), (2, 1), (3, 0), dan (1, −1). Luasnya 3, dan setiap sel biru seluas 1/16 jatuh pada sel merah seluas 3/16. Jadi</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>Koordinat kutub juga merupakan perubahan peubah. Untuk <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ, Jacobiannya adalah <i>r</i>, yaitu <i>r</i> pada <i>r</i> <i>dr</i> <i>d</i>θ.</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "Persegi satuan, diregangkan tiga kali",
  },
];

export const PLATES = {
  bSurf: { text: "Atap z = 4 − x²/2 − y²/4 di atas persegi [0, 2] × [0, 2]. Volume di bawahnya 12.", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "Satu kolom per persegi, setinggi atap di pusat persegi. Totalnya adalah jumlah Riemann.", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D: di antara parabola y = x²/2 di bawah dan garis y = x di atas, untuk 0 ≤ x ≤ 2.", facts: () => [['area', '2/3']] },
  iSurf: { text: "Atap z = 1 + y, berdiri hanya di atas D.", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "Irisan pada x tetap: y berjalan dari x²/2 sampai x. Luasnya A(x) adalah integral dalam, dan volumenya adalah ∫ A(x) dx.", facts: s => [['x', f(s.iter)], ["y dari", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2, tutup paraboloid yang bertemu lantai di r = 2.", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "Kotak kutub: cincin yang dipotong menjadi juring. Masing-masing berluas r Δr Δθ pada jari-jari tengahnya, sehingga yang di luar lebih besar.", facts: s => { const w = M.WEDGES[s.polar]; return [["juring × cincin", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "Pelat segitiga, digambar setebal 0.25 per satuan kerapatan: kerapatan 1 di tepi kiri, 3 di ujung kanan.", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "Pusat massa, tempat sebuah paku menahan pelat tetap datar. Pelat bergoyang sedikit dan tetap bertahan.", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "Sentroid, titik seimbang dengan kerapatan merata: rata-rata titik-titik sudut, (2/3, 2/3).", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "Tetrahedron dengan titik sudut (0, 0, 0), (2, 0, 0), (0, 2, 0), dan (0, 0, 2).", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "Irisan pada ketinggian z: segitiga x + y ≤ 2 − z di kuadran pertama.", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "Kerucut es krim: kerucut φ = π/4 di bawah, ditutup oleh bola ρ = 2.", facts: () => [['volume', f(M.V6, 4)], ["bagian dari bola pejal", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "Kotak yang dibatasi dua bola, dua kerucut, dan dua setengah-bidang. Volumenya sekitar ρ² sin φ Δρ Δφ Δθ.", facts: () => [["ρ dari", "1.3 sampai 1.7"], ["φ dari", "0.42 sampai 0.67"]] },
  sRho: { text: "Garis dari titik asal ke sudut terjauh kotak: panjangnya ρ, sudutnya turun dari +z adalah φ, dan sudut bayangannya di lantai adalah θ.", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "Persegi satuan pada bidang u, v, digambar di atas bidang x, y agar keduanya dapat dibedakan.", facts: () => [['area', '1']] },
  jImage: { text: "Bayangan persegi di bawah x = 2u + v, y = u − v: jajar genjang dengan luas 3 = |J| kali luas persegi.", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "Sebuah sel kecil dan bayangannya. Pemetaan linear meregangkan setiap sel dengan faktor yang sama, |J| = 3.", facts: s => [['cell', `${s.jac + 1} dari 16`], ['area', '1/16 → 3/16']] },
};

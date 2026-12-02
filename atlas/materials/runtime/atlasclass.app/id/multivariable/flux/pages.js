// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 7", title: "Fluks, Stokes, dan divergensi", sub: "apa yang mengalir melalui permukaan",
    body: `
      <p class="lede">Bab 6 menjumlahkan sebuah medan <i>sepanjang</i> kurva. Bab ini menjumlahkannya <i>melalui</i> permukaan: berapa banyak air yang melewati jaring setiap detik, berapa banyak medan listrik yang keluar dari kotak tertutup. Jumlah itu disebut <b>fluks</b>.</p>
      <p>Gambar memperlihatkan <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ keluar dari bola berjari-jari 2. Di setiap titik, medan menembus permukaan secara tegak lurus.</p>
      <p>Dua turunan baru dari sebuah medan, <b>divergensi</b> dan <b>curl</b>, mengarah ke dua teorema besar terakhir. <b>Teorema Stokes</b> menghubungkan curl melalui permukaan dengan sirkulasi mengelilingi tepinya. <b>Teorema divergensi</b> menghubungkan fluks keluar dari permukaan tertutup dengan divergensi di dalamnya.</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "F = ⟨x, y, z⟩ keluar dari bola",
  },
  {
    kicker: '7.1', title: "Curl dan divergensi", sub: "bagaimana medan berputar dan menyebar",
    body: `
      <p class="lede">Untuk <b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩, perlakukan ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ sebagai vektor. Hasil kali titiknya dengan <b>F</b> adalah <b>divergensi</b>, dan hasil kali silangnya adalah <b>curl</b>:</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>Divergensi adalah sebuah bilangan: seberapa cepat aliran menyebar dari suatu titik. Curl adalah sebuah vektor: arahnya adalah sumbu tempat kincir kecil berputar, dan panjangnya dua kali laju putar kincir.</p>
      <p>Spiral <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ memiliki div <b>S</b> = 1 + 1 = 2 dan curl <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩. Partikelnya berspiral ke luar, dan kincir berputar 1 radian per detik.</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>Dua identitas berlaku untuk sembarang <i>f</i> dan <b>F</b> yang mulus: curl(∇<i>f</i>) = <b>0</b>, sehingga medan gradien tidak pernah berputar, dan div(curl <b>F</b>) = 0.</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "Menyebar dan berputar sekaligus",
  },
  {
    kicker: '7.2', title: "Permukaan parametrik dan luas", sub: "permukaan dari sebuah persegi panjang",
    body: `
      <p class="lede">Kurva memerlukan satu parameter; permukaan memerlukan dua. <b>r</b>(<i>u</i>, <i>v</i>) memetakan suatu daerah pada bidang-<i>uv</i> ke sebuah permukaan di ruang. Paraboloid <i>z</i> = <i>x</i>² + <i>y</i>² untuk <i>x</i>² + <i>y</i>² ≤ 1 adalah</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>dengan 0 ≤ <i>u</i> ≤ 1 dan 0 ≤ θ ≤ 2π. Persegi panjang kecil Δ<i>u</i> kali Δθ terpetakan menjadi keping yang hampir berupa jajar genjang dengan sisi <b>r</b><sub><i>u</i></sub>Δ<i>u</i> dan <b>r</b><sub>θ</sub>Δθ. Luasnya |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ, sehingga</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>Di sini <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sin θ, <i>u</i>⟩, dengan panjang <i>u</i>√(1 + 4<i>u</i>²):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>Vektor <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> juga <b>normal</b> terhadap permukaan, yang diperlukan oleh 7.3. Untuk grafik <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>) rumusnya menjadi ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>.</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "Satu keping: |r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "Fluks melalui permukaan", sub: "integral permukaan dari F · n",
    body: `
      <p class="lede">Jika <b>F</b> adalah kecepatan fluida, banyaknya yang melewati keping kecil per detik adalah bagian <b>F</b> searah vektor normal satuan <b>n</b>, dikali luas keping. Menjumlahkan semuanya menghasilkan <b>fluks</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>Bentuk kedua tidak memerlukan vektor satuan: <b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> membawa arah sekaligus luas. Permukaan harus <b>berorientasi</b>, dengan sisi yang dipilih; untuk permukaan tertutup, sisi yang dipilih adalah sisi luar. Membalik <b>n</b> membalik tanda.</p>
      <p><b>Keluar dari bola.</b> Pada bola berjari-jari 2, <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ mengarah lurus ke luar dengan panjang 2, sehingga <b>F</b> · <b>n</b> = 2. Fluksnya adalah 2 dikali luas 16π:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>Ke atas melalui paraboloid.</b> Untuk <b>F</b> = ⟨0, 0, 1⟩, <b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>, dan ∬ <i>u du d</i>θ = π. Aliran vertikal tunak menembus mangkuk sebanyak yang menembus cakram datar di bawahnya.</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "Fluks = 2 × 16π",
  },
  {
    kicker: '7.4', title: "Teorema Stokes", sub: "curl melalui permukaan, dari tepinya",
    body: `
      <p class="lede">Misalkan <i>S</i> permukaan berorientasi dengan tepi berupa kurva tertutup <i>C</i>, yang dilukis sedemikian rupa sehingga <i>S</i> berada di sebelah kirimu saat kamu berjalan sepanjang <i>C</i> dengan kepala searah <b>n</b>. Maka</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>Ini adalah teorema Green dengan daerah datar yang diangkat ke ruang. Putaran setiap keping kecil meniadakan putaran tetangganya di sepanjang sisi bersama, hanya menyisakan tepi luar.</p>
      <p>Ambil pusaran <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩ dan <i>C</i> lingkaran berjari-jari 2 pada bidang-<i>xy</i>, berlawanan arah jarum jam dilihat dari atas. Pada <i>C</i>, <b>F</b> · <b>r</b>′ = 4, sehingga sirkulasinya 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}.</p>
      <p>Di sebelah kanan, curl <b>F</b> = ⟨0, 0, 2⟩ menembus permukaan yang menggembung dari cakram datar menjadi belahan bola penuh. Setiap keping meloloskan 2 kali bayangannya di lantai. Bayangan-bayangan itu selalu berjumlah 4π, sehingga fluks curl selalu 8π.</p>
      <p>Jadi dua permukaan mana pun dengan tepi yang sama mendapat fluks curl yang sama. Medan tanpa curl pada daerah tanpa lubang memiliki sirkulasi nol mengelilingi setiap kurva tertutup, yang merupakan uji konservatif dari 6.4 sekali lagi.</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "Tutup mana pun, tetap 8π",
  },
  {
    kicker: '7.5', title: "Teorema divergensi", sub: "fluks keluar sama dengan yang dihasilkan di dalam",
    body: `
      <p class="lede">Misalkan <i>E</i> benda pejal dengan batas <i>S</i> berupa permukaan tertutup, dengan <b>n</b> mengarah ke luar. Maka</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>Divergensi adalah laju fluida dihasilkan di suatu titik. Semua yang dihasilkan di dalam harus keluar melalui permukaan.</p>
      <p><b>Bola pejal.</b> Untuk <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩, div <b>F</b> = 3. Pada bola pejal berjari-jari 2, 3 kali volume 32π/3 adalah 32π, fluks yang ditemukan di 7.3 tanpa menyentuh bola itu.</p>
      <p><b>Kubus.</b> Untuk <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩ pada [0, 1]³, ∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}. Bidang demi bidang: bidang-bidang di <i>x</i>, <i>y</i>, <i>z</i> = 1 masing-masing meloloskan 1, dan bidang-bidang di 0 tidak meloloskan apa-apa.</p>
      <p>Setiap teorema dalam buku ini berbentuk sama: integral dari suatu turunan pada suatu daerah sama dengan fungsinya pada batas daerah itu.</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["integral garis", "∫ ∇φ · <i>d</i><b>r</b>", "φ(akhir) − φ(awal)"], ["Green, Stokes", "∬ curl <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "Dihasilkan di dalam, mengalir ke luar",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩, digambar dengan 0.15 panjangnya. Setiap panah mengarah sebagian menjauhi titik asal dan sebagian mengelilinginya.", facts: () => [["div S", '2'], ["curl S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "Partikel bergerak dengan kecepatan S. Masing-masing berspiral ke luar sebagai r = r₀eᵗ sambil berputar 1 radian per detik. Sekumpulan partikel bertambah luasnya dengan laju div S = 2 per satuan luas.", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "Kincir dalam aliran berputar dengan setengah curl, 1 radian per detik, mengelilingi vektor curl.", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["curl S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "Paraboloid z = x² + y² untuk x² + y² ≤ 1, sebagai r(u, θ). Garis-garis kisi adalah u = konstan dan θ = konstan.", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "Bayangan persegi panjang kecil pada bidang-uθ, 1/5 kali π/6. Bentuknya hampir berupa jajar genjang.", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["luas ≈", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u dan r_θ (tinta) merentang keping. Hasil kali silangnya (merah) normal terhadap permukaan, dan panjangnya adalah luas per satuan u θ.", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "Bola berjari-jari 2, berorientasi ke luar.", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "F = ⟨x, y, z⟩ pada titik-titik bola. Nilainya sama dengan 2n di situ, sehingga F · n = 2 di setiap titik.", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "Sebuah keping bola dan normalnya. Fluks melaluinya adalah F · n = 2 kali luasnya.", facts: s => [["luas keping", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "Permukaan dengan tepi berupa lingkaran berjari-jari 2. Tingginya berubah dari 0 (cakram) menjadi 2 (belahan bola).", facts: s => [['top', f(M.RC * s.stokes)], ["∬ curl F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "curl F = ⟨0, 0, 2⟩ pada titik-titik permukaan. Melalui setiap keping, ia membawa 2 kali bayangan keping itu di lantai.", facts: () => [["luas bayangan", '4π']] },
  kEdge: { text: "Tepi, berlawanan arah jarum jam dilihat dari atas. F · r′ = 4 sepanjang satu putaran penuh.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "Bola pejal berjari-jari 2 dan bola permukaan yang membatasinya.", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "Partikel yang dibawa oleh F = ⟨x, y, z⟩ mengalir keluar dari pusat. div F = 3 di mana-mana, sehingga bola pejal menghasilkan 3 × 32π/3 = 32π per detik, yang seluruhnya melewati bola permukaan.", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};

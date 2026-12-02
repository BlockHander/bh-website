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
    kicker: "Bab 7", title: "Fluks, Stokes dan pencapahan", sub: "apa yang mengalir menerusi satu permukaan",
    body: `
      <p class="lede">Bab 6 menjumlahkan suatu medan <i>di sepanjang</i> lengkung. Bab ini menjumlahkannya <i>menerusi</i> permukaan: berapa banyak air melintasi sebuah jaring setiap saat, berapa banyak medan elektrik keluar daripada sebuah kotak tertutup. Jumlah itu ialah <b>fluks</b>.</p>
      <p>Rajah ini menunjukkan <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ keluar daripada sebuah sfera berjejari 2. Pada setiap titik ia melintasi permukaan secara tegak.</p>
      <p>Dua terbitan baharu bagi suatu medan, <b>divergens</b> dan <b>curl</b>, membawa kepada dua teorem besar yang terakhir. <b>Teorem Stokes</b> mengaitkan curl menerusi satu permukaan dengan edaran mengelilingi tepinya. <b>Teorem divergens</b> mengaitkan fluks keluar daripada permukaan tertutup dengan divergens di dalamnya.</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "F = ⟨x, y, z⟩ keluar daripada sebuah sfera",
  },
  {
    kicker: '7.1', title: "Curl dan divergens", sub: "bagaimana suatu medan berputar dan merebak",
    body: `
      <p class="lede">Bagi <b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩, anggap ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ sebagai vektor. Hasil darab titiknya dengan <b>F</b> ialah <b>divergens</b>, dan hasil darab silangnya ialah <b>curl</b>:</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>Divergens ialah satu nombor: seberapa laju aliran merebak keluar dari satu titik. Curl ialah satu vektor: arahnya ialah paksi yang menjadi pusat putaran roda dayung kecil, dan panjangnya ialah dua kali ganda kadar putaran roda itu.</p>
      <p>Lingkaran <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ mempunyai div <b>S</b> = 1 + 1 = 2 dan curl <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩. Zarahnya berlingkar ke luar, dan roda berputar pada 1 radian sesaat.</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>Dua identiti benar bagi sebarang <i>f</i> dan <b>F</b> yang licin: curl(∇<i>f</i>) = <b>0</b>, jadi medan kecerunan tidak pernah berputar, dan div(curl <b>F</b>) = 0.</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "Merebak dan berputar serentak",
  },
  {
    kicker: '7.2', title: "Permukaan berparameter dan luas", sub: "satu permukaan daripada sebuah segi empat tepat",
    body: `
      <p class="lede">Lengkung memerlukan satu parameter; permukaan memerlukan dua. <b>r</b>(<i>u</i>, <i>v</i>) memetakan suatu rantau pada satah-<i>uv</i> ke atas satu permukaan dalam ruang. Paraboloid <i>z</i> = <i>x</i>² + <i>y</i>² bagi <i>x</i>² + <i>y</i>² ≤ 1 ialah</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>dengan 0 ≤ <i>u</i> ≤ 1 dan 0 ≤ θ ≤ 2π. Segi empat tepat kecil Δ<i>u</i> kali Δθ dipetakan kepada tompok yang hampir menjadi segi empat selari dengan sisi <b>r</b><sub><i>u</i></sub>Δ<i>u</i> dan <b>r</b><sub>θ</sub>Δθ. Luasnya ialah |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ, jadi</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>Di sini <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sin θ, <i>u</i>⟩, dengan panjang <i>u</i>√(1 + 4<i>u</i>²):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>Vektor <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> juga ialah <b>normal</b> kepada permukaan, yang diperlukan oleh 7.3. Bagi graf <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>) rumus itu menjadi ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>.</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "Satu tompok: |r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "Fluks menerusi satu permukaan", sub: "kamiran permukaan bagi F · n",
    body: `
      <p class="lede">Jika <b>F</b> ialah halaju suatu bendalir, jumlah yang melintasi tompok kecil setiap saat ialah bahagian <b>F</b> di sepanjang normal unit <b>n</b>, didarab dengan luas tompok itu. Menjumlahkan semuanya memberikan <b>fluks</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>Bentuk kedua tidak memerlukan vektor unit: <b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> membawa arah dan luas sekali gus. Permukaan mesti <b>berorientasi</b>, dengan satu sisi dipilih; bagi permukaan tertutup, ia ialah sisi luar. Membalikkan <b>n</b> menukar tanda.</p>
      <p><b>Keluar daripada sebuah sfera.</b> Pada sfera berjejari 2, <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ menghala lurus ke luar dengan panjang 2, jadi <b>F</b> · <b>n</b> = 2. Fluksnya ialah 2 kali luas 16π:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>Ke atas menerusi paraboloid.</b> Bagi <b>F</b> = ⟨0, 0, 1⟩, <b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>, dan ∬ <i>u du d</i>θ = π. Aliran menegak yang mantap melintasi mangkuk itu tepat sebanyak melintasi cakera rata di bawahnya.</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "Fluks = 2 × 16π",
  },
  {
    kicker: '7.4', title: "Teorem Stokes", sub: "curl menerusi satu permukaan, daripada tepinya",
    body: `
      <p class="lede">Biar <i>S</i> ialah permukaan berorientasi yang tepinya ialah lengkung tertutup <i>C</i>, dilakar supaya <i>S</i> berada di sebelah kiri anda apabila anda berjalan di sepanjang <i>C</i> dengan kepala anda mengikut arah <b>n</b>. Maka</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>Ini ialah teorem Green dengan rantau rata yang diangkat ke dalam ruang. Putaran setiap tompok kecil membatalkan putaran jirannya di sepanjang tepi yang dikongsi, dan hanya tepi luar yang tinggal.</p>
      <p>Ambil pusaran <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩ dan <i>C</i> ialah bulatan berjejari 2 pada satah-<i>xy</i>, lawan arah jam dilihat dari atas. Pada <i>C</i>, <b>F</b> · <b>r</b>′ = 4, jadi edarannya ialah 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}.</p>
      <p>Di sebelah kanan, curl <b>F</b> = ⟨0, 0, 2⟩ menerusi permukaan yang menggelembung daripada cakera rata kepada hemisfera penuh. Setiap tompok membenarkan 2 kali bayangannya di lantai melaluinya. Bayangan itu sentiasa berjumlah 4π, jadi fluks curl ialah 8π setiap kali.</p>
      <p>Jadi mana-mana dua permukaan yang mempunyai tepi yang sama mendapat fluks curl yang sama. Medan tanpa curl dalam rantau tanpa lubang mempunyai edaran sifar mengelilingi setiap gelung, iaitu ujian konservatif 6.4 sekali lagi.</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "Mana-mana penutup, 8π yang sama",
  },
  {
    kicker: '7.5', title: "Teorem divergens", sub: "fluks keluar sama dengan apa yang dihasilkan di dalam",
    body: `
      <p class="lede">Biar <i>E</i> ialah pepejal yang sempadannya <i>S</i> ialah permukaan tertutup, dengan <b>n</b> menghala ke luar. Maka</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>Divergens ialah kadar bendalir dihasilkan pada satu titik. Segala yang dihasilkan di dalam mesti keluar menerusi permukaan.</p>
      <p><b>Bola.</b> Bagi <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩, div <b>F</b> = 3. Pada bola berjejari 2, 3 kali isi padu 32π/3 ialah 32π, fluks yang diperoleh dalam 7.3 tanpa menyentuh sfera.</p>
      <p><b>Kubus.</b> Bagi <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩ pada [0, 1]³, ∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}. Muka demi muka: muka pada <i>x</i>, <i>y</i>, <i>z</i> = 1 masing-masing membenarkan 1 keluar, dan muka pada 0 tidak membenarkan apa-apa keluar.</p>
      <p>Setiap teorem dalam buku ini mempunyai satu bentuk: kamiran suatu terbitan ke atas satu rantau sama dengan fungsi pada sempadannya.</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["kamiran garis", "∫ ∇φ · <i>d</i><b>r</b>", "φ(hujung) − φ(mula)"], ["Green, Stokes", "∬ curl <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "Dihasilkan di dalam, mengalir keluar",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩, dilukis pada 0.15 daripada panjangnya. Setiap anak panah menghala sebahagiannya menjauhi asalan dan sebahagiannya mengelilinginya.", facts: () => [["div S", '2'], ["curl S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "Zarah yang bergerak dengan halaju S. Setiap satu berlingkar keluar sebagai r = r₀eᵗ sambil berputar pada 1 radian sesaat. Satu tompok zarah itu membesar luasnya pada kadar div S = 2 per unit luas.", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "Roda dayung dalam aliran berputar pada separuh curl, 1 radian sesaat, mengelilingi vektor curl.", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["curl S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "Paraboloid z = x² + y² bagi x² + y² ≤ 1, sebagai r(u, θ). Garis grid ialah u = pemalar dan θ = pemalar.", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "Imej suatu segi empat tepat kecil pada satah-uθ, 1/5 kali π/6. Ia hampir menjadi segi empat selari.", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["luas ≈ ", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u dan r_θ (dakwat) merentangi tompok itu. Hasil darab silangnya (merah) ialah normal kepada permukaan, dan panjangnya ialah luas per unit u θ.", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "Sfera berjejari 2, berorientasi ke luar.", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "F = ⟨x, y, z⟩ pada titik-titik sfera. Ia sama dengan 2n di situ, jadi F · n = 2 pada setiap titik.", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "Satu tompok sfera dan normalnya. Fluks menerusinya ialah F · n = 2 kali luasnya.", facts: s => [["luas tompok", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "Permukaan yang tepinya ialah bulatan berjejari 2. Ketinggiannya berubah daripada 0 (cakera) kepada 2 (hemisfera).", facts: s => [['top', f(M.RC * s.stokes)], ["∬ curl F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "curl F = ⟨0, 0, 2⟩ pada titik-titik permukaan. Menerusi setiap tompok ia membawa 2 kali bayangan tompok itu di lantai.", facts: () => [["luas bayangan", '4π']] },
  kEdge: { text: "Tepi, lawan arah jam dilihat dari atas. F · r′ = 4 sepanjang pusingan.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "Bola berjejari 2 dan sfera sempadannya.", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "Zarah yang dibawa oleh F = ⟨x, y, z⟩ memancar keluar dari pusat. div F = 3 di mana-mana, jadi bola menghasilkan 3 × 32π/3 = 32π sesaat, kesemuanya melintasi sfera.", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};

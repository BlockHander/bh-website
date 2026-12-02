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
    kicker: "第7章", title: "フラックス、ストークスの定理、発散", sub: "曲面を通り抜ける流れ",
    body: `
      <p class="lede">第6章では、場を曲線に<i>沿って</i>足し合わせた。この章では、曲面を<i>通って</i>足し合わせる。網を毎秒どれだけの水が通るか、閉じた箱からどれだけの電場が出ていくか。その合計が<b>流束</b>(フラックス)である。</p>
      <p>図は、<b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ が半径 2 の球から出ていくところを示している。どの点でも、曲面を正面から突き抜ける。</p>
      <p>場の新しい2つの微分、<b>発散</b>と<b>回転</b>から、最後の2つの大きな定理が導かれる。<b>ストークスの定理</b>は、曲面を通る回転と、その縁に沿った循環を結びつける。<b>発散定理</b>は、閉曲面から出る流束と、その内側の発散を結びつける。</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "球から出ていく F = ⟨x, y, z⟩",
  },
  {
    kicker: '7.1', title: "回転と発散", sub: "場はどう回り、どう広がるか",
    body: `
      <p class="lede"><b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩ に対し、∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ をベクトルとみなす。<b>F</b> との内積が<b>発散</b>、外積が<b>回転</b>(カール)である。</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>発散は数で、流れが1点からどれだけ速く広がるかを表す。回転はベクトルで、向きは小さな水車が回る軸、長さは水車の回転の速さの2倍である。</p>
      <p>らせん <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ では、div <b>S</b> = 1 + 1 = 2、curl <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩ となる。粒子は外へらせんを描き、水車は毎秒 1 ラジアンで回る。</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>なめらかな <i>f</i> と <b>F</b> について、2つの恒等式が成り立つ。curl(∇<i>f</i>) = <b>0</b> なので勾配場は決して回らない。また div(curl <b>F</b>) = 0 である。</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "広がりと回転が同時に",
  },
  {
    kicker: '7.2', title: "パラメータ曲面と面積", sub: "長方形から作る曲面",
    body: `
      <p class="lede">曲線に必要なパラメータは1つ、曲面には2つ必要である。<b>r</b>(<i>u</i>, <i>v</i>) は、<i>uv</i> 平面の領域を空間の曲面に写す。<i>x</i>² + <i>y</i>² ≤ 1 での放物面 <i>z</i> = <i>x</i>² + <i>y</i>² は次のように表せる。</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>ただし 0 ≤ <i>u</i> ≤ 1、0 ≤ θ ≤ 2π とする。小さな Δ<i>u</i> × Δθ の長方形は、辺が <b>r</b><sub><i>u</i></sub>Δ<i>u</i> と <b>r</b><sub>θ</sub>Δθ のほぼ平行四辺形の小片に写る。その面積は |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ なので、次のようになる。</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>ここでは <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sin θ, <i>u</i>⟩ で、長さは <i>u</i>√(1 + 4<i>u</i>²) である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>ベクトル <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> は曲面の<b>法線</b>でもあり、7.3 で必要になる。グラフ <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>) の場合、公式は ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i> となる。</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "1つの小片: |r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "曲面を通る流束", sub: "F · n の面積分",
    body: `
      <p class="lede"><b>F</b> を流体の速度とすると、小さな小片を毎秒通り抜ける量は、単位法線ベクトル <b>n</b> に沿った <b>F</b> の成分に、小片の面積をかけたものである。これらを足し合わせたものが<b>流束</b>である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>2つ目の形では単位ベクトルがいらない。<b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> が向きと面積の両方をもっているからである。曲面には<b>向き</b>、つまり選んだ側が必要である。閉曲面では外側をとる。<b>n</b> を逆にすると符号が変わる。</p>
      <p><b>球から出る流束。</b>半径 2 の球では、<b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ は長さ 2 で真っすぐ外を向くので、<b>F</b> · <b>n</b> = 2 である。流束は、2 に面積 16π をかけたものになる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>放物面を上へ通り抜ける流束。</b><b>F</b> = ⟨0, 0, 1⟩ では、<b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i> で、∬ <i>u du d</i>θ = π となる。一定の鉛直な流れがこのお椀を通る量は、その下の平らな円板を通る量とちょうど等しい。</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "流束 = 2 × 16π",
  },
  {
    kicker: '7.4', title: "ストークスの定理", sub: "曲面を通る回転を、その縁から",
    body: `
      <p class="lede"><i>S</i> を向きのついた曲面とし、その縁を閉曲線 <i>C</i> とする。<i>C</i> は、頭を <b>n</b> の向きにして歩いたとき左側に <i>S</i> が来るようにたどる。このとき次が成り立つ。</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>これは、平らな領域を空間に持ち上げたグリーンの定理である。小さな小片の回転は、共有する辺で隣の小片の回転と打ち消し合い、いちばん外側の縁だけが残る。</p>
      <p>渦 <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩ と、<i>xy</i> 平面上の半径 2 の円 <i>C</i>(上から見て反時計回り)を考える。<i>C</i> 上で <b>F</b> · <b>r</b>′ = 4 なので、循環は 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)} である。</p>
      <p>右側では、rot <b>F</b> = ⟨0, 0, 2⟩ が、平らな円板から半球まで膨らむ曲面を通り抜ける。各小片は、床への影の 2 倍を通す。影の合計はいつも 4π なので、回転の流束はどの場合も 8π である。</p>
      <p>したがって、縁が同じ曲面なら、どれでも回転の流束は等しい。穴のない領域で回転が 0 の場は、どの閉じた経路に沿っても循環が 0 になる。これは 6.4 の保存場の判定法と同じことである。</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "どのキャップでも同じ 8π",
  },
  {
    kicker: '7.5', title: "発散定理", sub: "出ていく流束は、内側で生まれる量に等しい",
    body: `
      <p class="lede"><i>E</i> を、境界 <i>S</i> が閉曲面であるような立体とし、<b>n</b> は外向きとする。このとき次が成り立つ。</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>発散は、ある点で流体が生まれる割合である。内側で生まれたものは、すべて曲面を通って出ていかなければならない。</p>
      <p><b>球体。</b><b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ では div <b>F</b> = 3 である。半径 2 の球体では、3 に体積 32π/3 をかけると 32π になる。これは 7.3 で、球面に触れずに求めた流束と同じである。</p>
      <p><b>立方体。</b>[0, 1]³ 上の <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩ では、∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE} である。面ごとに見ると、<i>x</i>, <i>y</i>, <i>z</i> = 1 の面はそれぞれ 1 を出し、0 の面は何も出さない。</p>
      <p>この本のどの定理も同じ形をしている。領域の上での導関数の積分は、その境界での関数の値に等しい。</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["線積分", "∫ ∇φ · <i>d</i><b>r</b>", "φ(終点) − φ(始点)"], ["グリーン、ストークス", "∬ curl <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "内側で生まれ、外へ流れ出る",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩ を長さ 0.15 倍で描いた。どの矢印も、原点から離れる向きと原点の周りを回る向きの両方をもつ。", facts: () => [["div S", '2'], ["curl S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "速度 S で動く粒子。どれも、毎秒 1 ラジアンで回りながら r = r₀eᵗ で外へらせんを描く。粒子の小片は、単位面積あたり div S = 2 の割合で面積が増える。", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "流れの中の水車は、回転の半分、毎秒 1 ラジアンで、回転ベクトルの周りに回る。", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["curl S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "x² + y² ≤ 1 での放物面 z = x² + y²。r(u, θ) で表す。格子線は u = 一定 と θ = 一定。", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "uθ 平面の小さな長方形(1/5 × π/6)の像。ほぼ平行四辺形である。", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["面積 ≈", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u と r_θ(インク色)が小片を張る。その外積(赤)は曲面に垂直で、長さは単位 u θ あたりの面積である。", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "向きを外向きにした半径 2 の球面。", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "球面上の点での F = ⟨x, y, z⟩。そこでは 2n に等しいので、どの点でも F · n = 2 である。", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "球面の小片とその法線。これを通る流束は、F · n = 2 に小片の面積をかけたもの。", facts: s => [["小片の面積", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "縁が半径 2 の円である曲面。高さは 0(円板)から 2(半球)まで変わる。", facts: s => [['top', f(M.RC * s.stokes)], ["∬ curl F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "曲面上の点での rot F = ⟨0, 0, 2⟩。各小片を通る量は、床への小片の影の 2 倍である。", facts: () => [["影の面積", '4π']] },
  kEdge: { text: "縁を、上から見て反時計回りに。ずっと F · r′ = 4。", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "半径 2 の球体と、その境界の球面。", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "F = ⟨x, y, z⟩ に運ばれる粒子が中心から流れ出る。どこでも div F = 3 なので、球体は毎秒 3 × 32π/3 = 32π を生み出し、そのすべてが球面を通り抜ける。", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};

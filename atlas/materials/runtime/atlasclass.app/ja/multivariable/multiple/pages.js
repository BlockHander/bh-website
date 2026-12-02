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
    kicker: "第5章", title: "重積分", sub: "体積を、1本の柱ずつ",
    body: `
      <p class="lede">単積分は、細い短冊を足し合わせて面積を求める。<b>二重積分</b>は、細い柱を足し合わせて体積を求め、<b>三重積分</b>は、立体を埋める小さな箱を足し合わせる。</p>
      <p>図では、正方形の格子の上に柱を立て、曲面の屋根の下に収める。各柱の高さは、その中心での屋根の高さである。格子が細かくなるほど、柱の体積の合計は曲面の下の体積に近づく。</p>
      <p>この章では、これらの和を正確に計算する方法を示す。ある単積分の中にもう1つの単積分を入れ子にする。領域が丸いときは、極座標、円柱座標、球座標に変える。一般にはヤコビアンで変数変換する。その途中で、同じ積分から質量と重心も求まる。</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "曲面の下の柱",
  },
  {
    kicker: '5.1', title: "長方形上の二重積分", sub: "リーマン和とフビニの定理",
    body: `
      <p class="lede">長方形 <i>R</i> を面積 Δ<i>A</i> の小さな正方形に分け、それぞれの上に高さ <i>f</i>(<i>x</i>, <i>y</i>) の柱を立てて足し合わせる。その極限が<b>二重積分</b>、つまり曲面の下の体積である。</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>[0, 2] × [0, 2] 上で <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4 とし、各柱の高さを中心で測ると、次のようになる。</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p><b>フビニの定理</b>は正確な値を与える。<i>x</i> を固定して <i>y</i> で積分し、その結果を <i>x</i> で積分する。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>長方形上では、どちらの順序でも同じ答えになる。</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n 本の柱が 12 に近づく",
  },
  {
    kicker: '5.2', title: "一般の領域上の二重積分", sub: "積分の範囲は境界に従う",
    body: `
      <p class="lede">領域 <i>D</i> が長方形でないとき、内側の積分範囲は関数になる。ここでは <i>D</i> は放物線 <i>y</i> = <i>x</i>²/2 と直線 <i>y</i> = <i>x</i> の間にあり、2つは <i>x</i> = 0 と <i>x</i> = 2 で交わる。</p>
      <p><i>x</i> を固定する。<i>D</i> を横切る断面は <i>y</i> = <i>x</i>²/2 から <i>y</i> = <i>x</i> までで、屋根 <i>z</i> = 1 + <i>y</i> の下の断面積は次のとおりである。</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>赤い断面を <i>D</i> の上で動かして足し合わせると、体積が得られる。</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>同じ領域を逆向きに読むと、0 ≤ <i>y</i> ≤ 2 で <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>) となる。積分の順序を入れ替えるとは、図から範囲を描き直すことである。写すだけではうまくいかない。<i>f</i> = 1 なら、積分は <i>D</i> の面積そのもので、ここでは 2/3 である。</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "D を横切って動く断面",
  },
  {
    kicker: '5.3', title: "極座標での二重積分", sub: "dA = r dr dθ",
    body: `
      <p class="lede">丸い領域は、円と半直線で切るほうが簡単である。<i>r</i> から <i>r</i> + Δ<i>r</i>、θ から θ + Δθ までの極座標の箱の面積は、<i>r</i> Δ<i>r</i> Δθ に近い。外側ほど幅が広く、それが余分な <i>r</i> の出どころである。</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>円板 <i>r</i> ≤ 2 の上で <i>z</i> = 2 − <i>r</i>²/2 の下の体積は次のとおりである。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["極座標の箱", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>正確な値は 4π ≈ ${f(M.V3, 3)} である。極座標は、有名な積分も片づける。平面全体での ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> は π なので、直線全体での ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> は √π になる。</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "放物面の下の極座標の箱",
  },
  {
    kicker: '5.4', title: "質量と重心", sub: "密度つきの積分",
    body: `
      <p class="lede">密度 ρ(<i>x</i>, <i>y</i>)(単位面積あたりの質量)をもつ薄い板の質量は ∬ ρ <i>dA</i> である。板がつり合う点である<b>重心</b>は、密度で重みをつけた <i>x</i> と <i>y</i> の平均である。</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>三角形 0 ≤ <i>y</i> ≤ 2 − <i>x</i>(ρ = 1 + <i>x</i>)は、右へいくほど密度が高い。図では、それが厚みとして表れている。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>よって (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR}) である。密度が一様なら、図形の重心 (2/3, 2/3) でつり合う。右側の余分な質量が、つり合う点を右へ引き寄せ、右側は細いので、少し下へも引き寄せる。</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "ピンの上の板",
  },
  {
    kicker: '5.5', title: "三重積分", sub: "立体を足し合わせる",
    body: `
      <p class="lede"><b>三重積分</b>は、立体 <i>E</i> を埋める小さな箱の上で <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> を足し合わせる。<i>f</i> = 1 なら <i>E</i> の体積、密度なら質量になる。3つの単積分を入れ子にして計算し、積分の範囲は立体から読み取る。</p>
      <p>第1八分空間を <i>x</i> + <i>y</i> + <i>z</i> = 2 で切り取った四面体は次のとおりである。</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>図では、<i>dz</i> を最後にする順序をとっている。高さ <i>z</i> での断面は三角形 <i>x</i> + <i>y</i> ≤ 2 − <i>z</i> で、面積は (2 − <i>z</i>)²/2 である。断面を積み重ねると、次のようになる。</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>三重積分の順序は6通りあり、どれでも答えは同じになる。範囲がいちばん簡単になるものを選ぶ。</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "四面体の断面",
  },
  {
    kicker: '5.6', title: "円柱座標と球座標", sub: "丸い立体には、丸い箱",
    body: `
      <p class="lede"><b>円柱座標</b>は、極座標に高さを加えたもので、(<i>r</i>, θ, <i>z</i>) と書き、<i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ である。<b>球座標</b>は、原点からの距離 ρ、<i>z</i> 軸の正の向きから測った角 φ、同じ θ を使う。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>赤い球座標の箱は、ρ² sin φ がどこから来るかを示している。辺の長さは、およそ Δρ、ρ Δφ、ρ sin φ Δθ である。</p>
      <p>球 ρ = 2 の内側で、円錐 φ = π/4 の上にあるアイスクリームコーンは、球座標では箱になる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>これはおよそ ${f(M.V6, 3)} である。φ を π まで動かせば、同じ積分が球全体の 32π/3 ≈ ${f(M.BALL, 2)} を与える。</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "アイスクリームコーンと、球座標の箱",
  },
  {
    kicker: '5.7', title: "変数変換", sub: "ヤコビアン",
    body: `
      <p class="lede">置き換え <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>)、<i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) は、小さな面積を<b>ヤコビアン</b>の絶対値の倍率で引き伸ばす。</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p><i>x</i> = 2<i>u</i> + <i>v</i>、<i>y</i> = <i>u</i> − <i>v</i> の場合は次のようになる。</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p><i>u</i>, <i>v</i> 平面の単位正方形は、頂点が (0, 0)、(2, 1)、(3, 0)、(1, −1) の平行四辺形に写る。その面積は 3 で、面積 1/16 の青いセルは、どれも面積 3/16 の赤いセルに写る。したがって次が成り立つ。</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>極座標も変数変換の1つである。<i>x</i> = <i>r</i> cos θ、<i>y</i> = <i>r</i> sin θ のとき、ヤコビアンは <i>r</i> で、これが <i>r</i> <i>dr</i> <i>d</i>θ の <i>r</i> である。</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "単位正方形が3倍に引き伸ばされる",
  },
];

export const PLATES = {
  bSurf: { text: "正方形 [0, 2] × [0, 2] の上の屋根 z = 4 − x²/2 − y²/4。その下の体積は 12。", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "正方形ごとに柱が1本。高さはその正方形の中心での屋根の高さ。合計がリーマン和である。", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D: 0 ≤ x ≤ 2 で、下の放物線 y = x²/2 と上の直線 y = x の間。", facts: () => [['area', '2/3']] },
  iSurf: { text: "D の上だけに立つ屋根 z = 1 + y。", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "x を固定した断面: y は x²/2 から x まで。その面積 A(x) が内側の積分で、体積は ∫ A(x) dx。", facts: s => [['x', f(s.iter)], ["y の範囲", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2、r = 2 で床に接する放物面のキャップ。", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "極座標の箱: 輪を扇形に切ったもの。それぞれの面積は中間の半径で r Δr Δθ なので、外側ほど大きい。", facts: s => { const w = M.WEDGES[s.polar]; return [["扇形 × 輪", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "三角形の板。密度 1 あたり 0.25 の厚みで描いた。密度は左の縁で 1、右の先端で 3。", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "重心。ピンが板を水平に支える場所。少し揺れるが、落ちない。", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "図形の重心。密度が一様なときのつり合う点で、頂点の平均 (2/3, 2/3)。", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "頂点が (0, 0, 0)、(2, 0, 0)、(0, 2, 0)、(0, 0, 2) の四面体。", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "高さ z での断面: 第1象限の三角形 x + y ≤ 2 − z。", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "アイスクリームコーン: 下は円錐 φ = π/4、上は球 ρ = 2 でふたをする。", facts: () => [['volume', f(M.V6, 4)], ["球に対する割合", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "2つの球、2つの円錐、2つの半平面で囲まれた箱。その体積はおよそ ρ² sin φ Δρ Δφ Δθ。", facts: () => [["ρ の範囲", "1.3 から 1.7"], ["φ の範囲", "0.42 から 0.67"]] },
  sRho: { text: "原点から箱の遠い角までの線: 長さが ρ、+z からの角が φ、その床への影の角が θ。", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "u, v 平面の単位正方形。2つを区別できるよう、x, y 平面の上に描いた。", facts: () => [['area', '1']] },
  jImage: { text: "x = 2u + v、y = u − v による正方形の像: 面積 3 の平行四辺形で、正方形の面積の |J| 倍。", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "小さなセルとその像。線形写像は、どのセルも同じ倍率 |J| = 3 で引き伸ばす。", facts: s => [['cell', `16 のうち ${s.jac + 1}`], ['area', '1/16 → 3/16']] },
};

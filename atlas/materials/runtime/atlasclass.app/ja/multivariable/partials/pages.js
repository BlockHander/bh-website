// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 4) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第3章", title: "偏微分", sub: "複数の向きの傾き",
    body: `
      <p class="lede">部屋の温度は、立つ場所によって変わる。丘の高さは、どれだけ東か、どれだけ北かの両方で決まる。たいていの量は、1つ以上のものに依存する。</p>
      <p>2変数の関数 <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>) のグラフは<b>曲面</b>である。図では、点が床の上を動き回り、床からの高さが <i>f</i>(<i>x</i>, <i>y</i>) である。</p>
      <p>1変数の微積分の考え方は、1つずつ引き継がれる。まず極限、次に各方向の傾き(<b>偏微分</b>)、接線に代わる<b>接平面</b>、そして曲面上の経路に対する<b>連鎖律</b>である。</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "丘: 場所の関数としての高さ",
  },
  {
    kicker: '3.1', title: "2変数の関数", sub: "床のどの点にも高さがある",
    body: `
      <p class="lede">2変数の関数は、その<b>定義域</b>の各点 (<i>x</i>, <i>y</i>) に1つの数を対応させる。図の丘は次の関数である。</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>点 (1, 1) では 3 − 1/4 − 1/2 + 1/4 = ${M.Z0} である。丘の頂上は原点で <i>f</i> = 3 であり、原点から離れると負の2乗の項が勝つので、どの向きにも丘は下っていく。</p>
      <p>関数そのものが定義域を制限することもある。<i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) には <i>x</i>² + <i>y</i>² ≤ 9、つまり半径 3 の円板が必要で、グラフは球の上半分になる。</p>
      <p>部屋の各点の温度 <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) のような3変数の関数は、グラフにするのに4次元が必要になる。代わりに<b>等位面</b>、つまり <i>T</i> が1つの決まった値をとる曲面で思い描く。</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "等高線", sub: "丘の地図",
    body: `
      <p class="lede">水平な平面 <i>z</i> = <i>c</i> は、曲面を1本の曲線に沿って切る。その曲線を床に落としたものが<b>等高線</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i> である。<i>c</i> を等間隔にとった等高線をまとめて描くと、登山地図の線のような<b>等高線図</b>になる。</p>
      <p>この丘では、どの等高線も楕円で、<i>xy</i> の項によって傾いている。</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>図は、平面 <i>z</i> = <i>c</i> を丘の上へ動かしていく。<i>c</i> が上がるにつれて楕円は小さくなり、<i>c</i> = 3 で頂上に縮む。それより高いところには、等高線はまったくない。</p>
      <p>地図は傾斜の急さも示す。等間隔の等高線が詰まっているところでは、曲面は急である。広がっているところでは、ほぼ平らである。ここでは <i>y</i> 方向に詰まっている。<i>y</i>²/2 の項が <i>x</i>²/4 の項より速く増えるからである。</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "丘の上と床の上の等高線",
  },
  {
    kicker: '3.3', title: "極限と連続性", sub: "あらゆる向きから近づく",
    body: `
      <p class="lede">1変数では、<i>x</i> が <i>a</i> に近づく側は2つしかない。平面では、(<i>x</i>, <i>y</i>) は無数の経路に沿って (<i>a</i>, <i>b</i>) に近づける。極限が存在するには、そのすべてで同じ値にならなければならない。</p>
      <p>原点の近くで <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²) を考える。<i>x</i> 軸上(<i>y</i> = 0)では 0 である。直線 <i>y</i> = <i>x</i> 上では 2<i>x</i>²/2<i>x</i>² = 1 である。2つの経路が2つの答えを与えるので、次のようになる。</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>極座標では <i>g</i> = sin 2θ である。これは角だけに依存するので、どの半直線に沿っても、原点に近づくまで高さは同じままである。赤い点は6本の半直線に沿って近づくが、決して1点に集まらない。</p>
      <p>極限が<i>存在する</i>ことを示すには、はさみうちを使う。<i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²) では、分数 <i>x</i>²/(<i>x</i>² + <i>y</i>²) が 0 と 1 の間にあるので、|<i>h</i>| ≤ |<i>y</i>| → 0 となり、極限は 0 である。</p>
      <p>(<i>a</i>, <i>b</i>) での極限が <i>f</i>(<i>a</i>, <i>b</i>) に等しいとき、<i>f</i> はそこで<b>連続</b>である。多項式はどこでも連続で、有理関数は分母が 0 でないところで連続である。</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sin 2θ: 半直線ごとに高さが違う",
  },
  {
    kicker: '3.4', title: "偏微分", sub: "1つの変数を止める",
    body: `
      <p class="lede"><i>y</i> を固定すると、<i>f</i> は <i>x</i> だけの関数になる。その傾きが<b>偏微分</b> ∂<i>f</i>/∂<i>x</i>、つまり <i>x</i> 方向の曲面の傾きである。<i>x</i> を固定すれば、同じようにして ∂<i>f</i>/∂<i>y</i> が得られる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>図では、平面 <i>y</i> = 1 が、赤い曲線 <i>z</i> = <i>f</i>(<i>x</i>, 1) に沿って丘を切る。(1, 1) での傾きは <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)} である。インク色の曲線は断面 <i>x</i> = 1 で、傾きは <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)} である。丘は、北向き(+<i>y</i>)に進むと、東向き(+<i>x</i>)の3倍の速さで下る。</p>
      <p>もう一度微分すると<b>2階偏微分</b>が得られる。<i>f<sub>xx</sub></i> = −1/2、<i>f<sub>yy</sub></i> = −1 と、混合偏微分 <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4 である。<b>クレローの定理</b>により、混合偏微分が連続なら、微分する順序は結果に影響しない。</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "断面 y = 1 とその傾き",
  },
  {
    kicker: '3.5', title: "接平面と線形近似", sub: "曲面を、近くで見る",
    body: `
      <p class="lede">なめらかな曲面を拡大すると、平らに見える。その平らなものが<b>接平面</b>で、3.4 の2つの断面の接線をどちらも含む。</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>(1, 1, 2.5) では <i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1) である。これを関数とみなしたものが<b>線形化</b> <i>L</i>(<i>x</i>, <i>y</i>) で、その点の近くでの <i>f</i> の最良の1次近似である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>図の青い線分は、平面と丘の間の隔たりである。それは点からの距離の<i>2乗</i>のように縮むので、距離そのものよりずっと速く消える。これが<b>微分可能</b>の意味である。</p>
      <p>同じ考えを微分で書くと、<i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)} が、本当の変化 Δ<i>z</i> = ${g(M.FA - M.Z0)} を見積もる。</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "(1, 1) での接平面",
  },
  {
    kicker: '3.6', title: "連鎖律", sub: "経路に沿った変化率",
    body: `
      <p class="lede">床の上の経路 (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) に沿って歩くと、丘の上での高さは <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) になる。それぞれの向きは、その向きの傾きに、その向きへ進む速さをかけたものを寄与する。</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>歩く人は <i>x</i> = 1.5 cos <i>t</i>、<i>y</i> = 1.5 sin <i>t</i> で円を描く。<i>t</i> = π/2 では (0, 1.5) にいて、そこでは <i>f<sub>x</sub></i> = 0.375、<i>f<sub>y</sub></i> = −1.5 であり、<i>dx</i>/<i>dt</i> = −1.5、<i>dy</i>/<i>dt</i> = 0 で動いている。</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>歩く人は、そこでは下っている。変数が増えれば項も増え、<i>z</i> から <i>t</i> までの経路1本につき1項になる。</p>
      <p>連鎖律は<b>陰関数の微分</b>も与える。<i>F</i>(<i>x</i>, <i>y</i>) = 0 が <i>y</i> を <i>x</i> の関数として定めるなら、<i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0 なので、<i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i> となる。</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "丘をめぐる散歩",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "f のグラフ: −2 ≤ x, y ≤ 2 のすべての点 (x, y, f(x, y))。その上の格子線は、x = 一定 と y = 一定 の断面である。", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "床の上の入力 (x, y) と、高さとしての出力 f(x, y)。入力が動くと、赤い点が曲面の上を動く。", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "丘。等高線が透けて見えるよう、薄く描いている。", facts: () => [['top', "(0, 0) で z = 3"]] },
  lCurves: { text: "丘の高さが 0.5、1、1.5、2、2.5 になる曲線。どれも傾いた楕円である。", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "同じ曲線を床の上に描いたもの: 等高線図。高さが等間隔なので、曲線が詰まっているところで丘は急である。", facts: () => [["高さの間隔", '0.5']] },
  lPlane: { text: "上下に動く平面 z = c。丘とは等高線 f(x, y) = c に沿って交わり、c > 3 になると丘とまったく交わらない。", facts: s => [['c', f(s.level)], ["丘と交わる", s.level < 3 ? "楕円に沿って" : "頂上だけで"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sin 2θ。原点からの各半直線に沿って一定なので、曲面はねじれた斜面になり、−1 から 1 までのすべての高さが原点に集まる。", facts: () => [["y = x 上で", '1'], ["y = −x 上で", '−1'], ["軸上で", '0']] },
  mRays: { text: "θ = 0、π/8、π/4、3π/8、π/2、3π/4 の半直線に沿って原点へ向かう6つの点。それぞれ自分の高さ sin 2θ を、最後まで保つ。", facts: s => [["原点からの距離", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "−1 から 1 までのどの高さも、ある経路に沿った極限になる。したがって、原点での値を1つ決めても g をそこで連続にはできない。", facts: () => [['limit', "存在しない"]] },
  pSurf: { text: "丘。傾きは向く方向によって変わるので、「微分」は1つに決まらない。変数ごとに1つずつ偏微分がある。", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "平面 y = 1 は、丘を z = f(x, 1) = 2.5 − x²/4 + x/4 に沿って切る。この曲線の接線の傾きが、各点での ∂f/∂x である。", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "平面 x = 1 は、丘を z = f(1, y) に沿って切る。y = 1 での接線の傾きは ∂f/∂y = −3/4 である。", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "丘は、どちら側でも接平面から離れるように曲がる: 上に凸である。", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "(1, 1, 2.5) での接平面。2つの断面の接線をどちらも含むので、その傾きは f_x と f_y である。", facts: () => [["x 方向の傾き", '−1/4'], ["y 方向の傾き", '−3/4']] },
  tGap: { text: "(1, 1) の周りを回る点の上での、平面と丘の鉛直方向の隔たり。距離を半分にすると、隔たりはおよそ4分の1に縮む。", facts: s => { const [x, y] = s.tplane; return [["(1, 1) からの距離", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "丘(薄く描画)と、その上の歩く人の経路。", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "床の上の経路: 半径 1.5 の円。t が 0 から 2π まで動くと1周する。", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "同じ経路を丘の上に持ち上げたもの。丘は丸くないので、上がり下がりする。急な y 方向を横切るところで最も低い。", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "歩く人の速度を、長さ 0.7 倍で描いた。上昇の速さ dz/dt は連鎖律から来る: f_x dx/dt + f_y dy/dt。", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};

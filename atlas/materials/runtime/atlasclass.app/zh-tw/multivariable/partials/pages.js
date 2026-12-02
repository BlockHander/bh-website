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
    kicker: "第 3 章", title: "偏導數", sub: "不只一個方向上的斜率",
    body: `
      <p class="lede">房間裡的溫度取決於你站在哪裡。山丘的高度取決於你往東走多遠，也取決於往北走多遠。大多數的量都取決於不只一件事。</p>
      <p>兩個變數的函數 <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>)，它的圖形是一個<b>曲面</b>。圖中有一個點在地面上漫遊，它在地面上方的高度就是 <i>f</i>(<i>x</i>, <i>y</i>)。</p>
      <p>單變數微積分的想法會一個接一個地延伸過來。先是極限，接著是每個方向上的斜率（<b>偏導數</b>），取代切線的<b>切平面</b>，以及適用於曲面上一條路徑的<b>連鎖律</b>。</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "山丘：高度是位置的函數",
  },
  {
    kicker: '3.1', title: "兩個變數的函數", sub: "地面的每個點都有一個高度",
    body: `
      <p class="lede">兩個變數的函數為它的<b>定義域</b>中的每個點 (<i>x</i>, <i>y</i>) 給出一個數。圖中的山丘是</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>在點 (1, 1)，它是 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}。山頂在原點，那裡 <i>f</i> = 3，離開原點後，負的平方項占上風，所以山丘朝每個方向下降。</p>
      <p>有些函數自己就限制了定義域。<i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) 需要 <i>x</i>² + <i>y</i>² ≤ 9，也就是半徑為 3 的圓盤，它的圖形是球面的上半部。</p>
      <p>三個變數的函數，例如房間裡每個點的溫度 <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>)，要畫圖形需要四個維度。我們改用它的<b>等值面</b>來想像，也就是 <i>T</i> 取某個固定值的曲面。</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "等值線", sub: "山丘的地圖",
    body: `
      <p class="lede">水平面 <i>z</i> = <i>c</i> 沿著一條曲線切開曲面。把那條曲線投到地面上，就是<b>等值線</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>。對等間隔的 <i>c</i> 值把它們畫在一起，等值線就成了<b>等高線圖</b>，就像登山地圖上的線。</p>
      <p>對這座山丘來說，每條等值線都是橢圓，被 <i>xy</i> 項傾斜：</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>圖中讓平面 <i>z</i> = <i>c</i> 沿著山丘往上掃。橢圓隨著 <i>c</i> 升高而縮小，並在 <i>c</i> = 3 時縮成山頂。比那更高的地方，根本沒有等值線。</p>
      <p>地圖也顯示陡峭程度。等差的等值線擠在一起的地方，曲面很陡。它們分得很開的地方，曲面近乎平坦。這裡它們沿 <i>y</i> 方向擠在一起，因為 <i>y</i>²/2 項比 <i>x</i>²/4 項增長得快。</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "等值線，在山丘上與在地面上",
  },
  {
    kicker: '3.3', title: "極限與連續", sub: "從每個方向逼近",
    body: `
      <p class="lede">在單變數中，<i>x</i> 只能從兩側逼近 <i>a</i>。在平面上，(<i>x</i>, <i>y</i>) 可以沿無限多條路徑逼近 (<i>a</i>, <i>b</i>)，而極限必須沿所有路徑給出相同的值。</p>
      <p>取原點附近的 <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²)。在 <i>x</i> 軸上（<i>y</i> = 0）它是 0。在直線 <i>y</i> = <i>x</i> 上它是 2<i>x</i>²/2<i>x</i>² = 1。兩條路徑給出兩個答案，所以</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>用極座標寫成 <i>g</i> = sin 2θ。它只取決於角度，所以沿著每條射線，它一路向內都保持同樣的高度。紅色的點沿 6 條射線向內跑，永遠不會碰在一起。</p>
      <p>要證明極限<i>確實</i>存在，就用夾擠。對 <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²)，分數 <i>x</i>²/(<i>x</i>² + <i>y</i>²) 介於 0 與 1 之間，所以 |<i>h</i>| ≤ |<i>y</i>| → 0，極限是 0。</p>
      <p><i>f</i> 在 (<i>a</i>, <i>b</i>) 處<b>連續</b>，指的是它在那裡的極限等於 <i>f</i>(<i>a</i>, <i>b</i>)。多項式處處連續，有理函數在分母不為 0 的地方連續。</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sin 2θ：每條射線上的高度都不同",
  },
  {
    kicker: '3.4', title: "偏導數", sub: "固定一個變數",
    body: `
      <p class="lede">固定 <i>y</i>，<i>f</i> 就變成只與 <i>x</i> 有關的函數。它的斜率就是<b>偏導數</b> ∂<i>f</i>/∂<i>x</i>，也就是曲面在 <i>x</i> 方向上的斜率。固定 <i>x</i> 則同樣得到 ∂<i>f</i>/∂<i>y</i>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>圖中，平面 <i>y</i> = 1 沿著紅色曲線 <i>z</i> = <i>f</i>(<i>x</i>, 1) 切開山丘。在 (1, 1) 處它的斜率是 <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}。墨色曲線是切片 <i>x</i> = 1，斜率為 <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}。往北（+<i>y</i>）走時，山丘下降的速度是往東（+<i>x</i>）走時的 3 倍。</p>
      <p>再微分一次就得到<b>二階偏導數</b>：<i>f<sub>xx</sub></i> = −1/2，<i>f<sub>yy</sub></i> = −1，混合的 <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4。依<b>克萊羅定理</b>，當混合偏導數連續時，微分的順序永遠不影響結果。</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "切片 y = 1 與它的斜率",
  },
  {
    kicker: '3.5', title: "切平面與線性近似", sub: "近看曲面",
    body: `
      <p class="lede">把光滑曲面放大，它看起來是平的。它看起來像的那個平面就是<b>切平面</b>，它同時包含 3.4 中兩條切片的切線：</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>在 (1, 1, 2.5)：<i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1)。把它看成函數，就是<b>線性化</b> <i>L</i>(<i>x</i>, <i>y</i>)，也就是 <i>f</i> 在該點附近最好的線性估計：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>圖中的藍色線段是平面與山丘之間的差距。它隨著到該點的距離的<i>平方</i>縮小，所以消失得比距離本身快得多。這就是<b>可微</b>的意思。</p>
      <p>用微分表示同樣的想法：<i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)}，估計真正的變化 Δ<i>z</i> = ${g(M.FA - M.Z0)}。</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "在 (1, 1) 的切平面",
  },
  {
    kicker: '3.6', title: "連鎖律", sub: "沿著路徑的變化率",
    body: `
      <p class="lede">沿著地面上的路徑 (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) 行走，你在山丘上的高度是 <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>))。每個方向的貢獻，是它的斜率乘上你朝那個方向移動的速度：</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>行走者繞著 <i>x</i> = 1.5 cos <i>t</i>、<i>y</i> = 1.5 sin <i>t</i> 走圈。在 <i>t</i> = π/2 時，行走者在 (0, 1.5)，那裡 <i>f<sub>x</sub></i> = 0.375，<i>f<sub>y</sub></i> = −1.5，並以 <i>dx</i>/<i>dt</i> = −1.5 與 <i>dy</i>/<i>dt</i> = 0 移動：</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>行走者在那裡正在下降。變數更多時就有更多項，從 <i>z</i> 到 <i>t</i> 的每一條路徑各有一項。</p>
      <p>連鎖律也給出<b>隱函數微分</b>。若 <i>F</i>(<i>x</i>, <i>y</i>) = 0 把 <i>y</i> 定義成 <i>x</i> 的函數，則 <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0，所以 <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>。</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "繞著山丘走一圈",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "f 的圖形：−2 ≤ x, y ≤ 2 時的每個點 (x, y, f(x, y))。上面的格線是 x = 常數 與 y = 常數 的切片。", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "地面上的輸入 (x, y) 與作為高度的輸出 f(x, y)。輸入游移時，紅色的點在曲面上移動。", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "山丘，畫得淡一些，好讓等值線透出來。", facts: () => [['top', "(0, 0) 處 z = 3"]] },
  lCurves: { text: "山丘在高度 0.5、1、1.5、2 與 2.5 的曲線。每條都是傾斜的橢圓。", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "同樣的曲線在地面上：等高線圖。高度的間隔相等，所以曲線擠在一起的地方，山丘就很陡。", facts: () => [["高度間隔", '0.5']] },
  lPlane: { text: "平面 z = c 上下掃動。它沿著等值線 f(x, y) = c 與山丘相交，一旦 c > 3 就完全碰不到山丘。", facts: s => [['c', f(s.level)], ["與山丘相交", s.level < 3 ? "沿著橢圓" : "只在山頂"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sin 2θ。沿著從原點出發的每條射線它都是常數，所以曲面是一道扭曲的斜坡，從 −1 到 1 的每個高度都擠在原點。", facts: () => [["在 y = x 上", '1'], ["在 y = −x 上", '−1'], ["在座標軸上", '0']] },
  mRays: { text: "6 個點沿著 θ = 0、π/8、π/4、3π/8、π/2 與 3π/4 的射線向原點跑去。每個點一路向內，都保持自己的高度 sin 2θ。", facts: s => [["與原點的距離", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "從 −1 到 1 的每個高度，都是沿某條路徑的極限，所以原點處沒有任何單一的值能讓 g 在那裡連續。", facts: () => [['limit', "不存在"]] },
  pSurf: { text: "山丘。它的斜率取決於你面對的方向，所以它沒有單一的「導數」：每個變數各有一個偏導數。", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "平面 y = 1 沿著 z = f(x, 1) = 2.5 − x²/4 + x/4 切開山丘。這條曲線的切線，在每一點的斜率是 ∂f/∂x。", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "平面 x = 1 沿著 z = f(1, y) 切開山丘。在 y = 1 處，它的切線斜率為 ∂f/∂y = −3/4。", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "山丘在每一側都從切平面彎開：它是向下凹的。", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "在 (1, 1, 2.5) 的切平面。它包含兩條切片的切線，所以它的斜率是 f_x 與 f_y。", facts: () => [["x 方向的斜率", '−1/4'], ["y 方向的斜率", '−3/4']] },
  tGap: { text: "在繞著 (1, 1) 轉圈的一點上方，平面與山丘之間的垂直差距。把距離減半，差距就縮小到約四分之一。", facts: s => { const [x, y] = s.tplane; return [["到 (1, 1) 的距離", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "山丘，畫得淡一些，上面有行走者的路徑。", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "地面上的路徑：半徑為 1.5 的圓，t 從 0 到 2π 繞一圈。", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "同一條路徑被抬到山丘上。它時升時降，因為山丘不是圓的：路徑穿過陡峭的 y 方向時最低。", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "行走者的速度，畫成原長的 0.7。它的上升 dz/dt 來自連鎖律：f_x dx/dt + f_y dy/dt。", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};

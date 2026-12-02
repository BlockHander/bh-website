// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "第4章", title: "パラメータ、ベクトル、行列", sub: "運動、向き、変換",
    body: `
      <p class="lede">ここまでの関数は、どれも1つの入力から1つの出力を出すものでした。この章では、動くものと動かされるものを扱います。道すじをたどる点、長さと向きをもつ矢印、平面全体を回したり伸ばしたりする数の表です。</p>
      <p>Unit 4 は AP Precalculus のコースの一部ですが、AP 試験では出題されません。</p>
      <p>図の点は8の字を描いて動きます。その位置は時間の2つの関数 ${tex.inline(String.raw`x = 3\sin t`)} と ${tex.inline(String.raw`y = 2\sin 2t`)} で表され、青い矢印はそれぞれの瞬間にどちらへ向かっているかを示します。<i>x</i> に対する <i>y</i> のグラフでは、この曲線は決して描けません。原点で自分自身と交わるからです。</p>
      <p>この章は3つの道具で進みます。<b>媒介変数表示された関数</b>（点の座標を、それぞれ媒介変数 <i>t</i> の関数で表す）、<b>ベクトル</b>（大きさと向きをもつ量）、<b>行列</b>（ベクトルに作用する数の配列）です。途中で、<i>x</i> と <i>y</i> の方程式が、どちらについても解かずに描く曲線も出てきます。円、楕円、放物線、双曲線です。</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "道すじと、その進む向き",
  },
  {
    kicker: '4.1', title: "媒介変数表示された関数", sub: "t の値ごとに、点が1つ",
    body: `
      <p class="lede"><b>媒介変数表示された関数</b>は、点の2つの座標を、3つ目の変数である媒介変数 <i>t</i> で表します：${tex.inline(String.raw`f(t) = (x(t), y(t))`)}。<i>t</i> がある区間を動くと、点は向きをもった曲線を描きます。</p>
      <p>${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)} で ${tex.inline(String.raw`x(t) = t^2 - 1`)}、${tex.inline(String.raw`y(t) = 2t`)} とします。値の表から点が得られ、<i>t</i> の順につなぐと曲線になります：</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>点は (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}) から出発し、左上へ動いて <i>t</i> = 0 で (${g(M.px(0))}, 0) に来て、そのあと右上へ (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))}) まで動きます。曲線上の円錐はその向きを記録していて、曲線だけではわからない情報です。</p>
      <p>この曲線は <i>x</i> の関数のグラフではありません。<i>x</i> = ${g(M.px(2))} には2つの点 ${g(M.py(-2))} と ${g(M.py(2))} があります。媒介変数表示の曲線は、そうなってもかまいません。<b>媒介変数を消去</b>すると、<i>x</i> と <i>y</i> の方程式に戻れます。${tex.inline(String.raw`t = y/2`)} から、</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>この方程式は点を残しますが、タイミングは失います。<i>t</i> = 1 で点がどこにあるのか、どちらへ進むのかは、もうわかりません。</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "媒介変数表示された関数による平面上の運動", sub: "x(t) から左右を、y(t) から上下を読む",
    body: `
      <p class="lede"><i>t</i> が時間のとき、媒介変数表示された関数は平面上の粒子の運動です。座標はそれぞれ別々に読めます。<i>x</i>(<i>t</i>) が左右の位置、<i>y</i>(<i>t</i>) が上下の位置です。</p>
      <p>ここでの粒子は、${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)} で ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)}、${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)} です：</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>道すじの下の2つのグラフで、運動を分けて見られます：</p>
      <ul>
        <li><i>x</i>(<i>t</i>) は ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} で減少し、${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1} で増加します：粒子は<b>左</b>へ、そのあと<b>右</b>へ動きます。いちばん左の点は (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}) で、<i>x</i>(<i>t</i>) が最小のところです。</li>
        <li><i>y</i>(<i>t</i>) は ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]} で増加し、${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} で減少し、${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1} でまた増加します：<b>上</b>、<b>下</b>、<b>上</b>。いちばん高い ${g(M.my(1))} には、<i>t</i> = 1 と <i>t</i> = 4 の2回届きます。</li>
      </ul>
      <p>合わせると、${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1} では両方の座標が増加するので、粒子は右上へ動きます。1 &lt; <i>t</i> &lt; 2 では左下へ動きます。一方の座標の向きが変わっても、止まるわけではありません。<i>t</i> = ${M.TURN_X} では、粒子は左右の向きを逆にしながら、まだ下へ動いています。</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "粒子と、その2つの座標",
  },
  {
    kicker: '4.3', title: "媒介変数表示された関数と変化率", sub: "Δx/Δt、Δy/Δt、そしてその比",
    body: `
      <p class="lede">時間の区間では、それぞれの座標が自分の<b>平均変化率</b>をもちます。その比が、<i>x</i> に対する <i>y</i> の平均変化率で、2つの位置を結ぶ弦の傾きです。</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>4.2 の粒子を ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)} で見ると、(${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) から (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}) へ動くので、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>平均すると、粒子は1秒あたり右へ ${g(DXR)}、上へ ${g(DYR)} 動き、右へ1進むごとに上へ ${g(DYR / DXR)} 動きました。${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)} では変化率は ${g(DXR2)} と ${g(DYR2)}、つまり左上へ動き、弦の傾きは ${tex.inline(String.raw`-\tfrac{4}{3}`)} です。</p>
      <p>符号は向きを表します。Δ<i>x</i>/Δ<i>t</i> が正なら右向き、Δ<i>y</i>/Δ<i>t</i> が正なら上向きです。Δ<i>x</i> = 0 のとき、比は定義されず、弦は垂直になります。[1, 3] がそうで、<i>x</i> の始まりと終わりがどちらも ${g(M.mx(1))} だからです。</p>
      <p>図は、1秒の区間 [<i>t</i>, <i>t</i> + 1] を道すじに沿ってスライドさせます。区間が短いほど、その弦は、その瞬間に粒子が向かっている向きに近づきます。</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "1秒間隔の弦",
  },
  {
    kicker: '4.4', title: "媒介変数表示された円と直線", sub: "回り続けるものと、まっすぐ進むもの",
    body: `
      <p class="lede">(<i>h</i>, <i>k</i>) を中心とする半径 <i>r</i> の円上の、角 <i>t</i> の点は ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)} です。<i>t</i> が 0 から 2π まで動くと、いちばん右の点から出発して、<b>反時計回り</b>に1周します。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>これは円 ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)} です。${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)} だからです。正弦の項の符号を変えた ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)} は、同じ円を<b>時計回り</b>に描きます。<i>t</i> を [0, π] に動かすと、半分だけ描かれます。</p>
      <p>(<i>x</i>₁, <i>y</i>₁) から (<i>x</i>₂, <i>y</i>₂) への<b>線分</b>は、<i>t</i> が 0 から 1 まで動くとき、一定の速さで描かれます：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p><i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) から <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}) へは、${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}、${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)} です。<i>t</i> = ½ では点は中点 (${g(M.sx(0.5))}, ${g(M.sy(0.5))}) にあります。代わりに時間の区間 [<i>t</i>₁, <i>t</i>₂] で動かすなら、<i>t</i> を ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)} に置き換えます。</p>
      <p><i>t</i> にすべての実数をとらせると、線分は<b>直線</b>全体に広がります。その傾きは変化率の比 ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])} で、どの <i>t</i> でも同じです。だから直線になるのです。</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "媒介変数表示された円と線分",
  },
  {
    kicker: '4.5', title: "陰関数で定義された関数", sub: "x と y の方程式で、どちらについても解いていない",
    body: `
      <p class="lede"><i>x</i> と <i>y</i> の方程式は、曲線を<b>陰関数</b>として定義します。曲線とは、座標が方程式を成り立たせるすべての点です。どちらの変数も、他方の関数として書く必要はありません。</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>点を調べるには、代入します。(1, 2) は 1 − 2 + 4 = 3 になるので曲線上にあります。(1, 1) は 1 になるので曲線上にありません。曲線は、座標が整数の6つの点を通り、図に印がついています。</p>
      <p>与えられた <i>x</i> の上にある点を求めるには、<i>y</i> について解きます。<i>y</i> の2次式として ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)} なので、</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p><i>x</i> = 1 では ${tex.inline(String.raw`(1 \pm 3)/2`)} で、<i>y</i> = ${g(M.yUp(1))} または ${g(M.yDn(1))} です。図の垂直な直線 <i>x</i> = <i>a</i> は、−${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X} で曲線と2回交わるので、<i>y</i> は <i>x</i> の関数ではありません。上半分と下半分は、それぞれ関数です。2つは平方根が 0 になる <i>x</i> = ±${M.IMP_X} でつながります。いちばん右の点は (${M.IMP_X}, ${g(M.yUp(M.IMP_X))})、いちばん左の点は (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))}) です。その先では ${tex.inline(String.raw`12 - 3x^2 < 0`)} となり、点はまったくありません。</p>
      <p><i>x</i> と <i>y</i> を入れ替えても方程式は変わらないので、曲線は直線 <i>y</i> = <i>x</i> に関して対称です。いちばん上の点 (1, 2) は (2, 1) の鏡像です。曲線は楕円で、45° 傾いています。</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x = a で切った x² − xy + y² = 3",
  },
  {
    kicker: '4.6', title: "円錐曲線", sub: "放物線、楕円、双曲線",
    body: `
      <p class="lede">二重円錐を平面で切ると、切り口の縁は<b>円錐曲線</b>になります。平面が水平なら楕円（円）、平面が円錐の母線に平行なら放物線、円錐の両方の部分を切るなら双曲線です。どれも <i>x</i> と <i>y</i> の2次の方程式で表されます。</p>
      <p>頂点または中心を (<i>h</i>, <i>k</i>) とする標準形では、放物線、楕円、双曲線は</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `頂点 (0, 0)、焦点 (0, ${M.PARA.p})、準線 <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `中心 (0, 0)、軸 ${2 * M.ELL.a} と ${2 * M.ELL.b}、焦点 (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `頂点 (±${M.HYP.a}, 0)、漸近線 <i>y</i> = ±½<i>x</i>`]])}
      <p>円錐曲線はどれも、距離の性質をもつ点の集合でもあり、図は <i>P</i> を動かしながらそれを測ります。放物線では、<i>P</i> は焦点からも準線からも同じ距離にあります。楕円では、2つの焦点までの距離の和が、長軸の長さ ${2 * M.ELL.a} になります。双曲線では、距離の差が ${2 * M.HYP.a} になります。どちらも、焦点は中心から距離 <i>c</i> のところにあり、楕円では ${tex.inline(String.raw`c^2 = a^2 - b^2`)}、双曲線では ${tex.inline(String.raw`c^2 = a^2 + b^2`)} です。</p>
      <p>双曲線の枝は、中心から遠いところで直線 ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)} に近づきます。標準形でない方程式は、<b>平方完成</b>で標準形にします：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>これは (1, 1) を中心とする楕円です。両方の変数に同じ符号の2乗の項があれば楕円、符号が逆なら双曲線、片方の変数だけに2乗の項があれば放物線です。</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "3つの円錐曲線と、それを定める距離",
  },
  {
    kicker: '4.7', title: "陰関数で定義された関数の媒介変数表示", sub: "媒介変数をもたない曲線に、媒介変数を与える",
    body: `
      <p class="lede">方程式で与えられた曲線も、たいてい媒介変数表示された関数で描けて、向きと出発点が加わります。コツは、方程式がすでに含んでいる恒等式です。</p>
      <p>楕円 ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)} で ${tex.inline(String.raw`\frac{x}{3} = \cos t`)}、${tex.inline(String.raw`\frac{y}{2} = \sin t`)} とおくと、方程式は ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)} となり、すべての <i>t</i> で成り立ちます：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>図は各点を2つの円からつくります。角 <i>t</i> の動径が、半径 ${M.ELL.a} の円と交わる点が <i>x</i> を、半径 ${M.ELL.b} の円と交わる点が <i>y</i> を与えます。点は (${M.ELL.a}, 0) から出発し、反時計回りに進みます。</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>双曲線では ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)} を使います。媒介変数表示は一通りではありません。${tex.inline(String.raw`-4 \le t \le 4`)} での ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} は、4.1 の ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)} と同じ曲線を、半分の速さで上りながら描きます。4.5 の傾いた楕円にも ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)} という表示があり、代入すると ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)} になります。</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "2つの円からつくる楕円",
  },
  {
    kicker: '4.8', title: "ベクトル", sub: "長さと、向き",
    body: `
      <p class="lede"><b>ベクトル</b>は大きさと向きをもち、それ以外には何ももちません。どこに描くかは関係ありません。平面では、成分 ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}、つまり横への変化と上への変化で書きます。</p>
      <p><i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) から <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) へのベクトルは、終点から始点を引いた ${vec(PQ)} です。その<b>大きさ</b>は ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)} で、それで割ると、その向きの<b>単位ベクトル</b> ${vec(M.scale(1 / M.len(PQ), PQ))} になります。向きの角が θ で大きさが <i>r</i> のベクトルは ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)} です。</p>
      <p><b>u</b> = ${vec(M.VU)}、<b>v</b> = ${vec(M.VV)} のとき：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>足し算は<b>頭と尾をつなぐ</b>ことです。<b>v</b> を、<b>u</b> が終わるところから始まるようにずらすと、和は一方の始点から他方の終点に向かいます。<i>k</i> 倍すると長さが |<i>k</i>| 倍になり、<i>k</i> &lt; 0 なら向きが逆になります。</p>
      <p><b>内積</b>は、対応する成分どうしを掛けて足します：${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}。2つのベクトルのなす角を与えます：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>内積が 0 なら、2つのベクトルは垂直です。⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0 がそうです。</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "頭と尾をつないだ u + v",
  },
  {
    kicker: '4.9', title: "ベクトル値関数", sub: "動いていく位置ベクトル",
    body: `
      <p class="lede"><b>ベクトル値関数</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} は、ベクトルとして書いた媒介変数表示の関数で、原点から時刻 <i>t</i> の粒子へ向かう矢印です。</p>
      <p>ここでは ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)} で ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)} です。<i>x</i> 成分はつねに増加するので、粒子はつねに右へ動きます。<i>y</i> 成分は <i>t</i> = 2 で ${g(M.vy(2))} まで上がり、そのあと下がります。<i>t</i> = 2 では、粒子は原点から ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)} のところにいます。</p>
      <p>2つの時刻のあいだの位置の変化もベクトルで、<b>変位</b>といいます：${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}。<i>t</i> = ${M.V_A} から <i>t</i> = ${M.V_B} まででは：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>かかった ${M.V_B - M.V_A} 秒で割ると、<b>p</b> の<b>平均変化率</b> 1秒あたり ${vec(AVV)} になります。平均すると右へ ${g(AVV[0])} 動き、高さの正味の変化はありません。ただし、そのあいだに粒子は上がって下がっています。</p>
      <p>図の赤い矢印は、次の1秒間の変位 ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)} です。その <i>x</i> 成分はつねに 2 で、<i>y</i> 成分 ${tex.inline(String.raw`3 - 2t`)} は、道すじが頂点に達すると小さくなって負になります。</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t) と、1秒間のその変化",
  },
  {
    kicker: '4.10', title: "行列", sub: "行と列を掛ける",
    body: `
      <p class="lede"><b>行列</b>は数を長方形に並べたものです。<i>m</i> × <i>n</i> 行列には <i>m</i> 個の行と <i>n</i> 個の列があります。最初の行列の列の数が2番目の行列の行の数に等しいとき、2つの行列は掛けられます。(<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) は <i>m</i> × <i>p</i> です。</p>
      <p>積の各成分は内積です。最初の行列の第 <i>i</i> 行と、2番目の行列の第 <i>j</i> 列の内積です。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p>のとき、<i>AB</i> の左上の成分は ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)} です。順序は大切です。<i>AB</i> ≠ <i>BA</i> です。</p>
      <p>2 × 2 行列の<b>行列式</b>は1つの数です：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>その絶対値は、2つの列がつくる<b>平行四辺形の面積</b>で、ここでは ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ と ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩ から ${DA} 平方単位です。図の下にある方眼の正方形が、それを確かめます。第2列を第1列に沿ってずらすと、形は変わりますが底辺も高さも変わらないので、面積は ${DA} のままで、ad − bc も同じです。行列式は掛け算になります：${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}。</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "面積としての行列式",
  },
  {
    kicker: '4.11', title: "行列の逆行列と行列式", sub: "行列を元に戻す、戻せるとき",
    body: `
      <p class="lede"><b>単位行列</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} は、掛けても何も変えません。<i>A</i> の<b>逆行列</b>は、${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)} を満たす行列 ${tex.inline(String.raw`A^{-1}`)} です。2 × 2 行列では、対角成分を入れ替え、ほかの2つの成分の符号を変え、行列式で割ります：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>逆行列が存在するのは、<b>det <i>A</i> ≠ 0</b> のときちょうどです。図では、<i>A</i> が単位正方形を面積 ${DA} の平行四辺形に運び、${tex.inline(String.raw`A^{-1}`)} がそれを元に戻して、面積を同じ倍率で縮めます：${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}。行列 ${tex.inline(mt(M.MS))} の行列式は ${M.det(M.MS)} です。2つの列が同じ向きを向いているので、正方形を1本の直線につぶしてしまい、どんな行列もそれを元に戻せません。</p>
      <p>逆行列は連立方程式を解きます。${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} と ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} は <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩ なので、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>確かめ：3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]}、${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}。det = 0 のとき、連立方程式の解はないか無数にあり、ちょうど1つになることはありません。</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A、次に A⁻¹。そして、逆行列のない行列",
  },
  {
    kicker: '4.12', title: "線形変換と行列", sub: "列は、i と j が行き着く先",
    body: `
      <p class="lede">平面の<b>線形変換</b>は、各ベクトル ⟨<i>x</i>, <i>y</i>⟩ を ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩ に送ります。これは行列 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} を掛けることで、2つのベクトルに何をするかで決まります。第1列が ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)} の行き先、第2列が ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)} の行き先です。</p>
      <p>線形変換は、原点を動かさず、直線を直線のまま、平行な直線を平行なままにし、和と定数倍を保ちます：${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}、${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}。</p>
      <p>平面を反時計回りに θ だけ回すと、<b>i</b> は ⟨cos θ, sin θ⟩ に、<b>j</b> は ⟨−sin θ, cos θ⟩ に行くので、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`${M.ROT}° の回転`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["<i>x</i> 軸に関する折り返し", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`${M.DIL} 倍の拡大`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["水平方向に 2 倍の拡大", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>行列式は、変換がすべての面積を何倍にするかを表します。回転と折り返しは面積を保ちます（|det| = 1）。${M.DIL} 倍の拡大は面積を ${M.DIL ** 2} 倍にします。行列式が負なら、平面が裏返されたということで、<b>i</b> と <b>j</b> の原点まわりの順序が入れ替わります。</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "列で見る回転",
  },
  {
    kicker: '4.13', title: "関数としての行列", sub: "合成は、掛け算",
    body: `
      <p class="lede">行列は関数です。ベクトルが入り、ベクトルが出ます。1つの変換のあとにもう1つの変換を行うことが<b>合成</b>で、その行列は積です。先に適用するほうを<b>右</b>に書きます。</p>
      <p><i>A</i> は平面を 90° 回し、<i>B</i> は水平方向に 2 倍に伸ばすとします。先に <i>A</i>、次に <i>B</i> を適用するのは ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)} です：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>⟨${M.CP[0]}, ${M.CP[1]}⟩ をたどると、<i>A</i> がそれを ${vec(M.app(M.CA, M.CP))} に回し、次に <i>B</i> がそれを ${vec(M.app(M.CBA, M.CP))} に伸ばします。${tex.inline(String.raw`BA${cv(M.CP)}`)} と同じです。逆の順序では、<i>AB</i> はそれを ${vec(M.app(M.CAB, M.CP))} に送ります。先に伸ばして次に回すのは、別の関数です。</p>
      <p><b>逆行列</b>は逆関数です。変換を元に戻し、det ≠ 0 のときだけ存在します。合成は逆の順序で戻します。${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}：まず伸びを戻し、次に回転を戻す。同じ変換を <i>n</i> 回適用するのは冪 ${tex.inline(String.raw`A^n`)} です。4分の1回転を4回で1回転になるので、${tex.inline(String.raw`A^4 = I`)} です。</p>
      <p>行列は、位置ではないものにも作用します。ベクトルがいくつかの状態それぞれの量を持ち、行列が一歩ごとにそれらの状態のあいだで量を移すこともできます。それが次のページです。</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "回転してから伸ばす：BA",
  },
  {
    kicker: '4.14', title: "行列を使った場面のモデル化", sub: "推移行列を、一歩ずつ",
    body: `
      <p class="lede"><b>推移行列</b>は、状態のあいだで量を移します。各列は、1つの状態の中身が1歩でどこへ行くかを表すので、各列の和は 1 です。<b>状態ベクトル</b>にこの行列を掛けると、次の状態になります。</p>
      <p>シェアサイクルに2つの駅があります（架空の数）。毎晩、<i>A</i> の自転車の ${g(M.TM[0][0] * 100)}% はそこに残り、${g(M.TM[1][0] * 100)}% が <i>B</i> へ移されます。<i>B</i> の ${g(M.TM[1][1] * 100)}% は残り、${g(M.TM[0][1] * 100)}% が <i>A</i> へ移ります。それぞれの駅に ${M.S0[0]} 台あるとき：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>3晩目は ${vec(S3)} です。<i>n</i> 晩後の状態は ${tex.inline(String.raw`T^n\mathbf{s}_0`)} です。どの列の和も 1 なので、合計は ${M.TOTAL} のままです。1晩戻るには、逆行列を掛けます：${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}、そして ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}。</p>
      <p>図の棒は<b>定常状態</b>、つまり <i>T</i> が変えない状態 ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)} に近づいていきます。その状態では、毎晩 <i>A</i> から出ていく自転車と到着する自転車が等しくなければなりません：${tex.inline(String.raw`0.2a = 0.3b`)}、${tex.inline(String.raw`a + b = ${M.TOTAL}`)} なので、${vec(M.STEADY)}。ここでは、定常状態との差が毎晩半分になります：${M.STEADY[0]} − <i>a</i> は ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')} と続きます。</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "2つの駅の自転車、夜ごと",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "0 ≤ t ≤ 2π のすべての点 (3 sin t, 2 sin 2t)。原点は t = 0 と t = π の2回通り、そのたびに違う向きへ進む。円錐が進む向きを示す。", facts: () => [["x の範囲", `−${M.OPEN.a} から ${M.OPEN.a}`], ["y の範囲", `−${M.OPEN.b} から ${M.OPEN.b}`]] },
  oPoint: { text: "時刻 t の点。x は1周に1往復、y は1周に2往復するので、道すじは8の字に折りたたまれる。", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `点が向かっている向き：次の ${M.OPEN.dt} 秒間の位置の変化を ${M.OPEN.dt} で割ったもの。区間を短くしても、ほぼ同じ矢印になる。`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "−2 ≤ t ≤ 2 での曲線 x = t² − 1、y = 2t。t を消去すると x = y²/4 − 1 となり、右に開く放物線。", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "表の5行、t = −2 から 2。t の順につなぐと、曲線とその向きの略図になる。", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "t が増えるときの点 (x(t), y(t))。y = 2t は増加するので、ずっと上へ動く。t = 0 まで左へ、そのあと右へ動く。", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "0 ≤ t ≤ 4 での粒子の道すじと、整数秒ごとの位置。", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "粒子。左右の動きは x(t) から、上下の動きは y(t) から、別々に読む。", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "t に対する x(t) = t² − 4t + 5。t = 2 まで減少し、そのあと増加：粒子は左へ、そのあと右へ動く。最小値 x = 1 がいちばん左の点。", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "t に対する y(t) = t³ − 6t² + 9t。t = 1 まで増加、t = 3 まで減少、またそのあと増加：上、下、上。", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "4.2 の粒子、x = t² − 4t + 5、y = t³ − 6t² + 9t。", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `t = ${M.R_A} から t = ${M.R_B} までの弦。Δx/Δt = ${g(DXR)}、Δy/Δt = ${g(DYR)} なので、傾きは ${g(DYR / DXR)}。`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "p(t) から p(t + 1) への弦。その傾きは、その1秒間での x に対する y の平均変化率：(Δy/Δt)/(Δx/Δt)。", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "定義されない（垂直）" : g(dy / dx, 2)]]; } },
  rLegs: { text: "横の変化 Δx と上への変化 Δy、1秒間の。1秒間では、平均変化率 Δx/Δt と Δy/Δt にも等しい。", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `(${M.CIRC.h}, ${M.CIRC.k}) を中心とする半径 ${M.CIRC.r} の円：(x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}。円錐は反時計回りの向きを示す。`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "点 (h + r cos t, k + r sin t) とその半径。角 t は右向きの方向から反時計回りに測る。", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `A から B への線分：0 ≤ t ≤ 1 で x = −3 + 8t、y = −2 + 4t。傾きは ${SEGD[1]}/${SEGD[0]}。`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "点 A + t(B − A)。A（t = 0）から B（t = 1）まで一定の速さで動く。", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "x² − xy + y² = 3 を満たすすべての点：45° 傾いた楕円で、y = x に関して対称。", facts: () => [["x の範囲", `−${M.IMP_X} から ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "座標が整数の6つの点。どれも方程式をちょうど満たす。", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "直線 x = a は、y = (a ± √(12 − 3a²))/2 で曲線と交わる：1つの x に y が2つ、上（赤）と下（青）。", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["上側の y", g(M.yUp(a), 2)], ["下側の y", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4、つまり x² = 4y。どの点 P も、焦点 (0, 1) と準線 y = −1 から等しい距離にある。", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["焦点まで", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["準線まで", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1。どの点 P でも、焦点 (±√5, 0) までの距離の和は ${2 * M.ELL.a}、長軸の長さになる。`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1、漸近線 y = ±x/2 のあいだの2つの枝。どの点 P でも、焦点 (±√5, 0) までの距離の差は ${2 * M.HYP.a}。`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "楕円 x²/9 + y²/4 = 1 を、x = 3 cos t、y = 2 sin t で (3, 0) から反時計回りに描く。", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "半径3と2の円と、角 t の動径。大きい円が点の x を、小さい円が y を与える。", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "点 (3 cos t, 2 sin t)：動径が大きい円と交わる点の真下か真上で、小さい円と交わる点と同じ高さ。", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩：横に 3、上に 1。向きの角は約 18.4°。", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩。動かしても変わらない：どこに描いても、長さと向きは同じ。", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩。v を u が終わるところから始めると、u の始点から v の先端まで。", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "u と v のなす角を内積から求める：cos θ = 5/(√10 · √5) = 1/√2。", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "粒子の道すじ p(t) = ⟨2t, 4t − t²⟩ と、整数秒ごとの位置。", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "位置ベクトル p(t)：その成分が粒子の座標。", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "次の1秒間の変位 p(t + 1) − p(t) = ⟨2, 3 − 2t⟩：つねに右へ 2。3 − 2t > 0 の間は上へ、そのあとは下へ。", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `行列の列がつくる平行四辺形。その面積は |ad − bc|：一方の辺を他方に沿ってずらしても底辺と高さが変わらないので、いつも ${DA}。`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "原点から引いたベクトルとして描いた、行列の2つの列。赤は ⟨3, 1⟩ のまま、青はそれに沿ってずれる。", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["第1列", vec([A[0][0], A[1][0]])], ["第2列", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `I から A へ、そして戻る単位正方形と、その中の紙。A はすべての面積を ${DA} 倍し、A⁻¹ は ${DA} で割る。`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "i と j の行き着く先：運んでいる行列の列。", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "行列 [[2, 1], [4, 2]]：2つの列 ⟨2, 4⟩ と ⟨1, 2⟩ は1本の直線上にあるので、正方形は面積 0 の線分につぶれる。多くの点が同じ点に落ちるので、元に送り返すものはない。", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "平面とともに回した単位正方形とまわりの方眼。長さ、角、面積は保たれる。", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "i と j の像。これが行列の列：⟨cos θ, sin θ⟩ と ⟨−sin θ, cos θ⟩。", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j なので、その像は 3L(i) + L(j)。${M.ROT}° では 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩。`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "単位正方形を A（4分の1回転）に通し、次に B（x を2倍）に通す。結果は、1つの行列 BA による正方形。", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "i と j の像：ここまでの行列の列。BA では ⟨0, 1⟩ と ⟨−2, 0⟩。", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ は A で ⟨−2, 1⟩ に回り、次に B で ⟨−4, 1⟩ に伸びる。逆の順序の AB なら ⟨−2, 2⟩ に行き着く。", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `毎朝の A の自転車。A の自転車の ${g(M.TM[0][0] * 100)}% が残り、B の ${g(M.TM[0][1] * 100)}% が届く。`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["A で", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `毎朝の B の自転車。B の自転車の ${g(M.TM[1][1] * 100)}% が残り、A の ${g(M.TM[1][0] * 100)}% が届く。`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["B で", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `定常状態 ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩：${M.STEADY[0]} の ${g(M.TM[1][0] * 100)}% が A を出て、${M.STEADY[1]} の ${g(M.TM[0][1] * 100)}% が届く。どちら向きも ${g(M.TM[1][0] * M.STEADY[0])}。`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: "第6章", title: "線形システム", sub: "位相図と固有値",
    body: `
      <p class="lede">一緒に変化する2つの量が、それぞれ両方で決まる変化率で動くとき、システムをなします。行列で書くと、線形システムは1つの方程式です。</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>平面の各点は状態 (<i>x</i>₁, <i>x</i>₂) で、システムはそこに速度を与えます。灰色の矢印です。解はそれに従う道、つまり<b>軌道</b>で、そのすべてをあわせたものが<b>位相図</b>です。</p>
      <p>ここでは、どの軌道も渦を巻いて原点に入っていきます。この章では、<i>A</i> の固有値が図をどう決めるかを示します：鞍点（6.2）、結節点（6.3）、渦または中心（6.4）、そしてそれらすべての地図（6.5）です。</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "渦状の沈点",
  },
  {
    kicker: '6.1', title: "連立方程式", sub: "と位相平面",
    body: `
      <p class="lede">高階の方程式は、どれも1階のシステムとして書けます。第3章のばね ${t(String.raw`y'' + 0.5y' + 4y = 0`)} で、${t(String.raw`x_1 = y`)}、${t(String.raw`x_2 = y'`)} とおくと、</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>状態 (<i>y</i>, <i>y</i>′)、つまり位置と速度の組は、<b>位相平面</b>（左）の1点です。ばねが揺れると、点は渦を巻いて内へ回り、質量が揺れの頂点か底にあるとき（<i>y</i>′ = 0）に <i>y</i> 軸を横切ります。右のシートは、その第1座標を時間に対してプロットします。第3章と同じ減衰波です。</p>
      <p>位相平面は時間を省いていますが、どの出発状態がどこへ行くかが一目でわかります。システムは直接現れることもあります。つながった2つのタンク、競争する2つの種、2つのループをもつ回路の電流などです。</p>
      <p>第3章の理論はそのまま引き継がれます。${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} の解は足したり何倍かしたりでき、独立な2つの解がすべての解をつくります。</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "位相平面での y″ + 0.5y′ + 4y = 0",
  },
  {
    kicker: '6.2', title: "固有値と鞍点", sub: "直線上を動く解",
    body: `
      <p class="lede">固定された直線に沿って動く解を探します：${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}。代入すると ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)} となるので、</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ は<b>固有値</b>、<b>v</b> は<b>固有ベクトル</b>です。${t(String.raw`A = ${mat(M.A_SA)}`)} では ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)} となり、λ = 3 のとき ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}、λ = −1 のとき ${t(String.raw`\mathbf{v}_2 = (1, -2)`)} です。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>${t(String.raw`\mathbf{v}_2`)} を通る青い直線上では、解は原点に向かって縮みます。${t(String.raw`\mathbf{v}_1`)} を通る直線上では、原点から遠ざかります。ほかのどの解も両方を行います。${t('e^{-t}')} の項が続くあいだは ${t(String.raw`\mathbf{v}_2`)} に沿って近づき、そのあと ${t(String.raw`\mathbf{v}_1`)} に沿って離れていきます。符号が反対の実固有値は<b>鞍点</b>をつくり、いつも不安定です。</p>
      <p>赤い解は (−1.2, 2.6) から始まります：${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}、${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}。</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "鞍点：λ = 3, −1",
  },
  {
    kicker: '6.3', title: "結節点", sub: "同じ符号の2つの固有値",
    body: `
      <p class="lede">${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)} では ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)} となるので、λ = −1 のとき ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)}、λ = −4 のとき ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)} です。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>どちらの項も減衰するので、どの解も原点に行き着きます。<b>安定結節点</b>、つまり沈点です。${t('e^{-4t}')} の項のほうがずっと速く消えるので、原点の近くに残るのは ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)} で、軌道は<b>遅い</b>固有ベクトル ${t(String.raw`\mathbf{v}_1`)} に接して到達します。遠くでは、時間をさかのぼると、速いほうの固有ベクトルに平行に走ります。</p>
      <p>(−2.6, 1.2) からの赤い解は、まず ${t(String.raw`\mathbf{v}_1`)} の直線に向かって素早く落ち、そのあとそれに沿ってすべり込みます。</p>
      <p>両方の固有値が正なら、矢印は逆向きになります。<b>不安定結節点</b>、つまり湧点です。重複した固有値は、独立な固有ベクトルが2つあれば星形結節点、1つだけなら退化結節点になり、結節点と渦の境界です。</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "安定結節点：λ = −1, −4",
  },
  {
    kicker: '6.4', title: "複素固有値", sub: "渦と中心",
    body: `
      <p class="lede">${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)} では ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)} となるので、${t(String.raw`\lambda = -\tfrac12 \pm i`)} です。それに沿って動く実数の直線はありません。</p>
      <p>複素数の解 ${t(String.raw`e^{\lambda t}\mathbf{v}`)} はやはり使え、その実部と虚部が2つの実数の解です。${t(String.raw`\lambda = \alpha \pm i\beta`)} とすると、それらは ${t(String.raw`\cos\beta t`)} と ${t(String.raw`\sin\beta t`)} の組み合わせの ${t(String.raw`e^{\alpha t}`)} 倍です。距離が ${t(String.raw`e^{\alpha t}`)} で変わりながら、率 β で回転します。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>ここでは α = −½ &lt; 0 で、<b>渦状の沈点</b>です。1回転は 2π かかり、1回転ごとに距離が ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)} に縮みます。回る向きは矢印1本からわかります。(1, 0) で ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} は下を向くので、渦は時計回りです。</p>
      <p>α &gt; 0 なら渦はほどけます（湧点）。${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)} のように α = 0 なら、軌道は<b>中心</b>のまわりの閉じた楕円になります。減衰のないばねです。</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "トレース・行列式平面", sub: "すべての位相図を1枚の地図に",
    body: `
      <p class="lede">2 × 2 行列の固有値は、<b>トレース</b> <i>T</i> = <i>a</i> + <i>d</i> と<b>行列式</b> <i>D</i> = <i>ad</i> − <i>bc</i> だけで決まります。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>したがって、1点 (<i>T</i>, <i>D</i>) が位相図を決めます。</p>
      <ul>
        <li><i>D</i> &lt; 0：符号が反対の実固有値で、<b>鞍点</b>。</li>
        <li>放物線 ${t("T^2 = 4D")} の下で <i>D</i> &gt; 0：実数で同じ符号の<b>結節点</b>。<i>T</i> &lt; 0 なら沈点、<i>T</i> &gt; 0 なら湧点。</li>
        <li>放物線の上：複素数で<b>渦</b>。<i>T</i> &lt; 0 なら沈点、<i>T</i> &gt; 0 なら湧点、<i>T</i> = 0 の上は<b>中心</b>。</li>
      </ul>
      <p>原点が安定なのは、<i>T</i> &lt; 0 かつ <i>D</i> &gt; 0 のとき、つまり左上のときちょうどです。赤い点はすべての領域を通るループを回り、右のシートはその行列の位相図を描き直します。点が放物線を横切ると結節点が渦に変わり、<i>T</i> = 0 を横切ると沈点が湧点に変わるのを見てください。</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "トレース、行列式、位相図",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "各点で状態が動く向き：(−½x₁ + x₂, −x₁ − ½x₂)。", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "6つの出発点からの軌道。どれも時計回りに渦を巻いて原点に入ります。", facts: () => [["1回転ごとの縮み", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "(2.6, 0) からの1つの解と、その軌跡。", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "システムとして見たばねの方向場：y′ > 0 のとき、状態は右へ動きます。", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "ばねの状態 (y, y′)。揺れが消えるにつれ、渦を巻いて入っていきます。", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "その第1座標 y を時間に対して：第3章の揺れです。", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "A = [[1, 1], [4, 1]] の場。", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "軌道は v₂ に沿って入り、v₁ に沿って出ていきます：双曲線のような曲線です。", facts: () => [['type', "鞍点、不安定"]] },
  saEigen: { text: "固有ベクトルの直線。その上では解はまっすぐ動きます：v₁ = (1, 2) に沿って出ていき、v₂ = (1, −2) に沿って入ります。", facts: () => [["v₁、λ = 3", '(1, 2)'], ["v₂、λ = −1", '(1, −2)']] },
  saRun: { text: "(−1.2, 2.6) からの解：0.05e^(3t)v₁ − 1.25e^(−t)v₂。", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "A = [[−3, √2], [√2, −2]] の場。", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "どの軌道も原点に行き着き、v₁ に接して到達します。", facts: () => [['type', "安定結節点"]] },
  noEigen: { text: "λ = −1 の v₁ = (1, √2) は遅い向き、λ = −4 の v₂ = (−√2, 1) は速い向きです。A が対称なので、2つは垂直です。", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "(−2.6, 1.2) からの解：v₂ の成分を素早く失い、そのあと v₁ に沿ってすべり込みます。", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D：固有値が等しくなる所。その下では実数、上では複素数です。", facts: () => [["その上に", "λ = T/2（重根）"]] },
  tdAxes: { text: "D = 0 は鞍点とそれ以外を分け、T = 0（D = 0 より上）は沈点と湧点を分けて中心を含みます。", facts: () => [['stable', "T < 0、D > 0"]] },
  tdNow: { text: "動く行列 [[T/2, 1], [T²/4 − D, T/2]]。このトレースと行列式をもつように作られています。",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "動く行列の位相図を、フレームごとに描き直したもの。赤い点は時間とともに進み、青い線は固有ベクトルです（実数のとき）。",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};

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
    kicker: "第 6 章", title: "線性系統", sub: "相圖與特徵值",
    body: `
      <p class="lede">兩個一起變化的量,各自的變化率都由兩者共同決定,就構成一個系統。用矩陣寫出來,線性系統就是一個方程式:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>平面上的每個點都是一個狀態 (<i>x</i>₁, <i>x</i>₂),而系統給它一個速度:灰色箭頭。解是沿著箭頭走的路徑,稱為<b>軌跡</b>,所有軌跡合在一起就是<b>相圖</b>。</p>
      <p>這裡每條軌跡都盤旋進入原點。本章說明 <i>A</i> 的特徵值如何決定圖形:鞍點(6.2)、節點(6.3)、螺旋或中心(6.4),以及涵蓋它們全部的地圖(6.5)。</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "螺旋匯",
  },
  {
    kicker: '6.1', title: "方程組", sub: "以及相平面",
    body: `
      <p class="lede">任何高階方程式都可以寫成一階方程組。對於第 3 章的彈簧 ${t(String.raw`y'' + 0.5y' + 4y = 0`)},令 ${t(String.raw`x_1 = y`)} 與 ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>狀態 (<i>y</i>, <i>y</i>′),也就是位置與速度合在一起,是<b>相平面</b>(左圖)上的一個點。隨著彈簧擺動,這個點向內繞圈,每當質量位於擺動的頂端或底端(<i>y</i>′ = 0)時,就穿過 <i>y</i> 軸。右邊的圖表畫出它的第一個座標對時間的關係:與第 3 章相同的阻尼波。</p>
      <p>相平面省略了時間,但一眼就能看出每個起始狀態會去哪裡。方程組也會直接出現:兩個相連的水槽、兩個競爭的物種、雙迴路電路中的電流。</p>
      <p>第 3 章的理論可以沿用。${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} 的解可以相加與縮放,而兩個獨立的解就能產生所有的解。</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "相平面中的 y″ + 0.5y′ + 4y = 0",
  },
  {
    kicker: '6.2', title: "特徵值與鞍點", sub: "直線解",
    body: `
      <p class="lede">尋找沿著固定直線移動的解:${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}。代入後得到 ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)},所以</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ 是<b>特徵值</b>,<b>v</b> 是<b>特徵向量</b>。對於 ${t(String.raw`A = ${mat(M.A_SA)}`)}:${t(String.raw`(1 - \lambda)^2 - 4 = 0`)},所以 λ = 3 對應 ${t(String.raw`\mathbf{v}_1 = (1, 2)`)},λ = −1 對應 ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>在通過 ${t(String.raw`\mathbf{v}_2`)} 的藍線上,解向原點縮小;在通過 ${t(String.raw`\mathbf{v}_1`)} 的線上,解遠離原點增大。其他每個解兩者兼有:在 ${t('e^{-t}')} 這一項持續期間,它沿著 ${t(String.raw`\mathbf{v}_2`)} 進來,然後沿著 ${t(String.raw`\mathbf{v}_1`)} 離開。符號相反的實特徵值構成<b>鞍點</b>,永遠不穩定。</p>
      <p>紅色的解從 (−1.2, 2.6) 出發:${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)},${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}。</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "鞍點:λ = 3、−1",
  },
  {
    kicker: '6.3', title: "節點", sub: "兩個符號相同的特徵值",
    body: `
      <p class="lede">對於 ${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}:${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)},所以 λ = −1 對應 ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)},λ = −4 對應 ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>兩項都衰減,所以每個解都趨向原點:<b>穩定節點</b>,或稱匯。${t('e^{-4t}')} 這一項消失得快得多,所以在原點附近剩下的是 ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}:軌跡與<b>慢</b>特徵向量 ${t(String.raw`\mathbf{v}_1`)} 相切地到達。在遠處往回走,它們與快的那個平行。</p>
      <p>從 (−2.6, 1.2) 出發的紅色解,先迅速向 ${t(String.raw`\mathbf{v}_1`)} 這條線落下,然後沿著它滑進去。</p>
      <p>當兩個特徵值都為正時,箭頭反向:<b>不穩定節點</b>,或稱源。重複的特徵值給出星形節點(如果有兩個獨立的特徵向量)或退化節點(如果只有一個),它們是節點與螺旋之間的邊界。</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "穩定節點:λ = −1、−4",
  },
  {
    kicker: '6.4', title: "複特徵值", sub: "螺旋與中心",
    body: `
      <p class="lede">對於 ${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}:${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)},所以 ${t(String.raw`\lambda = -\tfrac12 \pm i`)}。沒有可以沿著移動的實直線。</p>
      <p>複數解 ${t(String.raw`e^{\lambda t}\mathbf{v}`)} 仍然成立,而它的實部與虛部是兩個實數解。當 ${t(String.raw`\lambda = \alpha \pm i\beta`)} 時,它們是 ${t(String.raw`e^{\alpha t}`)} 乘以 ${t(String.raw`\cos\beta t`)} 與 ${t(String.raw`\sin\beta t`)} 的組合:以速率 β 旋轉,同時距離以 ${t(String.raw`e^{\alpha t}`)} 變化。</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>這裡 α = −½ &lt; 0:<b>螺旋匯</b>。轉一圈需要 2π,每轉一圈,距離就縮小 ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}。轉動的方向可由一個箭頭得知:在 (1, 0),${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} 指向下,所以螺旋是順時針轉。</p>
      <p>如果 α &gt; 0,螺旋就向外展開(源)。如果 α = 0,例如 ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)},軌跡就是繞著<b>中心</b>的封閉橢圓:無阻尼彈簧。</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "跡–行列式平面", sub: "每一種相圖都在同一張地圖上",
    body: `
      <p class="lede">2 × 2 矩陣的特徵值只取決於它的<b>跡</b> <i>T</i> = <i>a</i> + <i>d</i> 與<b>行列式</b> <i>D</i> = <i>ad</i> − <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>所以一個點 (<i>T</i>, <i>D</i>) 就決定相圖:</p>
      <ul>
        <li><i>D</i> &lt; 0:符號相反的實特徵值,<b>鞍點</b>。</li>
        <li><i>D</i> &gt; 0 且在拋物線 ${t("T^2 = 4D")} 之下:實數、符號相同,<b>節點</b>;<i>T</i> &lt; 0 時是匯,<i>T</i> &gt; 0 時是源。</li>
        <li>在拋物線之上:複數,<b>螺旋</b>;<i>T</i> &lt; 0 時是匯,<i>T</i> &gt; 0 時是源,在 <i>T</i> = 0 上是<b>中心</b>。</li>
      </ul>
      <p>原點恰好在 <i>T</i> &lt; 0 且 <i>D</i> &gt; 0,也就是左上方時是穩定的。紅點繞著一個迴圈經過每個區域,右邊的圖表重新畫出它的矩陣的相圖:看著節點在點穿過拋物線時變成螺旋,匯在穿過 <i>T</i> = 0 時變成源。</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "跡、行列式與相圖",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "在每個點上,狀態移動的方向:(−½x₁ + x₂, −x₁ − ½x₂)。", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "從六個起點出發的軌跡,每條都順時針盤旋進入原點。", facts: () => [["每轉一圈縮小", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "一個解,從 (2.6, 0) 出發,並帶有它的軌跡。", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "把彈簧寫成方程組的方向場:當 y′ > 0 時,狀態向右移動。", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "彈簧的狀態 (y, y′),隨著擺動消失而盤旋向內。", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "它的第一個座標 y 對時間的關係:第 3 章的擺動。", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "A = [[1, 1], [4, 1]] 的斜率場。", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "軌跡沿著 v₂ 進來,沿著 v₁ 離開:類似雙曲線的曲線。", facts: () => [['type', "鞍點,不穩定"]] },
  saEigen: { text: "特徵向量線。在它們上面,解沿直線移動:沿 v₁ = (1, 2) 向外,沿 v₂ = (1, −2) 向內。", facts: () => [["v₁,λ = 3", '(1, 2)'], ["v₂,λ = −1", '(1, −2)']] },
  saRun: { text: "從 (−1.2, 2.6) 出發的解:0.05e^(3t)v₁ − 1.25e^(−t)v₂。", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "A = [[−3, √2], [√2, −2]] 的斜率場。", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "每條軌跡最後都到達原點,並與 v₁ 相切地到達。", facts: () => [['type', "穩定節點"]] },
  noEigen: { text: "v₁ = (1, √2) 對應 λ = −1,是慢方向;v₂ = (−√2, 1) 對應 λ = −4,是快方向。它們互相垂直,因為 A 是對稱矩陣。", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "從 (−2.6, 1.2) 出發的解:它的 v₂ 部分很快消失,然後沿著 v₁ 滑進去。", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D:特徵值相等的地方。在它之下是實數,在它之上是複數。", facts: () => [["在上面", "λ = T/2,重根"]] },
  tdAxes: { text: "D = 0 把鞍點與其他情形分開;T = 0(在 D = 0 之上)把匯與源分開,並包含中心。", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "移動的矩陣 [[T/2, 1], [T²/4 − D, T/2]],其構造使它具有這個跡與行列式。",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "移動矩陣的相圖,每一幀都重新繪製。紅點隨時間向前移動;藍線是特徵向量,在它們為實數時才有。",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};

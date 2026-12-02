// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: "第 5 章", title: "特徵值與特徵向量", sub: "矩陣只會拉伸的那些方向",
    body: `
      <p class="lede">讓向量 <b>x</b> 繞單位圓走一圈，觀察 ${tex.inline(String.raw`A = ${mt(A)}`)} 的 ${tex.inline(String.raw`A\mathbf{x}`)}。像會繞著一個橢圓跑，而且幾乎總是和 <b>x</b> 指向不同的方向：矩陣把它轉了方向。</p>
      <p>只是幾乎。沿著 ${tex.inline(String.raw`\langle 1, 1\rangle`)}，${tex.inline(String.raw`A\mathbf{x}`)} 和 <b>x</b> 指向同一個方向，長度是 5 倍；沿著 ${tex.inline(String.raw`\langle 1, -2\rangle`)}，長度是 2 倍。這些方向就是矩陣的<b>特徵向量</b>（德文 <i>eigen</i>，意為「自己的」），而 5 和 2 是它的<b>特徵值</b>。</p>
      <p>在這些方向上，複雜的矩陣就像單純乘上一個數。這讓次方變得容易計算，所以特徵值決定了反覆進行的過程最後會到哪裡：人口、振動、天氣、網頁的排名。</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "只有在藍色直線上，Ax 才會與 x 對齊",
  },
  {
    kicker: '5.1', title: "特徵向量與特徵值", sub: "Ax = λx",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> 矩陣 <i>A</i> 的<b>特徵向量</b>，是滿足 ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)}（某個純量 λ）的<b>非零</b>向量 <b>x</b>，而這個 λ 就是 <i>A</i> 的<b>特徵值</b>。（零向量被排除，因為對每個 λ 都有 ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)}。）</p>
      <p>檢驗只需要一次乘法：</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>對已知的 λ 求特徵向量，就是解 ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}。對於 λ = 5，${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}，它的兩列都說 ${tex.inline("x_1 = x_2")}。解形成 ${tex.inline("A - \\lambda I")} 的零空間，這是一個稱為 λ 的<b>特徵空間</b>的子空間：這裡就是通過 ${tex.inline(String.raw`\langle 1, 1\rangle`)} 的那條直線。</p>
      <p>圖形帶著 12 個向量，從 <b>x</b> 走向 <i>A</i><b>x</b>。其中 10 個在變長的同時轉了方向；在藍色直線上的 4 個只有伸長。而 λ = 0 是特徵值，若且唯若 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 有非零解，也就是 <i>A</i> 不可逆的時候。</p>
      <p>屬於不同特徵值的特徵向量永遠線性獨立。對於<b>三角</b>矩陣，特徵值就是對角線上的元素。</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "大多數向量會轉向；特徵向量只會伸長",
  },
  {
    kicker: '5.2', title: "特徵方程式", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ 是特徵值，若且唯若 ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} 有非零解，這恰好發生在 ${tex.inline("A - \\lambda I")} 不可逆的時候：</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>這就是<b>特徵方程式</b>。對我們的矩陣，</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>所以特徵值是 ${M.L2} 與 ${M.L1}。圖形讓 λ 從 0 滑動到 ${M.LMAX}。左邊，${tex.inline("A - \\lambda I")} 的各行張成一個有向面積為 ${tex.inline('p(\\lambda)')} 的平行四邊形；右邊畫出 ${tex.inline('p(\\lambda)')} 的圖形。在 λ = ${M.L2} 與 λ = ${M.L1} 時，平行四邊形塌成一條線段，圖形穿過零。</p>
      <p>對於 2 × 2 矩陣，${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}，其中<b>跡數</b> tr <i>A</i> 是對角線元素的和：特徵值的和等於跡數（${M.L2} + ${M.L1} = ${M.TR}），特徵值的積等於行列式（${M.L2} × ${M.L1} = ${M.DET}）。<i>n</i> × <i>n</i> 矩陣的特徵多項式為 <i>n</i> 次，所以最多有 <i>n</i> 個特徵值；重複的根按它的<b>重數</b>計算。</p>
      <p>若對某個可逆矩陣 <i>P</i> 有 ${tex.inline("B = P^{-1}AP")}，則稱兩個矩陣<b>相似</b>。相似矩陣有相同的特徵多項式，因此有相同的特徵值。</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "面積 det(A − λI) 在 λ = 2 與 5 時為 0",
  },
  {
    kicker: '5.3', title: "對角化", sub: "A = PDP⁻¹",
    body: `
      <p class="lede">若 <i>n</i> × <i>n</i> 矩陣有 <i>n</i> 個獨立的特徵向量，就把它們放在 <i>P</i> 的各行，並把特徵值依相同順序放在 <i>D</i> 的對角線上。那麼逐行來看，${tex.inline("AP = PD")}，所以</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>由右往左讀：${tex.inline('P^{-1}')} 求出向量在特徵向量基底下的座標，<i>D</i> 把每個座標乘上它的特徵值，<i>P</i> 再把結果轉回標準座標。圖形中，以 ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} 與 ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} 為邊的方格，在一個方向被拉伸 ${M.L1} 倍，在另一個方向被拉伸 ${M.L2} 倍，而且從不被推斜：在特徵向量基底下，<i>A</i> 是對角的。</p>
      <p>好處是次方。${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")}，一般而言</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>所以 ${tex.inline('A^{10}')} 只需要兩次矩陣乘法，而不是九次。<i>n</i> × <i>n</i> 矩陣若有 <i>n</i> 個相異的特徵值，一定可對角化。有重複特徵值的矩陣則未必：${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} 有兩個 λ = 1，但只有一個獨立的特徵向量，所以不能對角化。</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "在特徵向量基底下，A 只是伸長：一個方向 5 倍，一個方向 2 倍",
  },
  {
    kicker: '5.4', title: "複特徵值", sub: "偽裝的旋轉",
    body: `
      <p class="lede">平面上的旋轉不會讓任何方向保持不動，所以它沒有實特徵向量。它的特徵方程式反而有複根。典型的例子是</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>因為 ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}，當 ${tex.inline(String.raw`a - \lambda = \pm bi`)} 時為 0。寫成 ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)}，並讓 φ 為點 (<i>a</i>, <i>b</i>) 的角度：那麼 <i>C</i> 就是先旋轉 φ，再縮放 <i>r</i> 倍。</p>
      <p>圖形取 ${tex.inline(String.raw`C = ${mt(M.C)}`)}，其中 ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}、${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)} 與 ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}。從 ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)} 出發，每一步轉 ${M.CPHI.toFixed(0)}° 並縮小 ${M.CR.toFixed(3)}：各點呈螺旋狀向原點靠近。經過 ${M.STEPS} 步後，長度是 ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}。</p>
      <p>這就是具有複特徵值的實 2 × 2 矩陣的一般圖像：在適當的基底下，它是一個旋轉加縮放。當 ${tex.inline("|\\lambda| < 1")} 時，它的次方向內螺旋；當 ${tex.inline("|\\lambda| > 1")} 時，向外螺旋；當 ${tex.inline("|\\lambda| = 1")} 時，則沿著一條封閉曲線永遠轉下去。實矩陣的複特徵值一定成共軛對出現。</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "轉 32°，縮小到 0.943：一個螺旋",
  },
  {
    kicker: '5.5', title: "離散動力系統", sub: "反覆的步驟最後停在哪裡",
    body: `
      <p class="lede"><b>離散動力系統</b>就是 ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}：每一步之後的狀態，是矩陣乘上之前的狀態。若在特徵向量基底下 ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)}，則</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>所以長期來看，最大的特徵值勝出，而它的特徵向量就是系統最終趨向的方向。</p>
      <p><b>馬可夫鏈</b>是機率的版本。假設晴天之後仍是晴天的機率為 0.9，雨天之後轉為晴天的機率為 0.5（假設的數字）。以狀態 ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)} 來看，</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p>像 <i>P</i> 這樣的<b>隨機矩陣</b>，每一行都是機率向量，所以 λ = 1 一定是特徵值。它的特徵向量，縮放到總和為 1，就是<b>穩態</b>：${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} 給出 ${tex.inline("0.1q_1 = 0.5q_2")}，所以 ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}。另一個特徵值是 ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)}，所以從雨天開始，與 <b>q</b> 的差距每天縮小為原來的 0.4 倍：${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}。長期來看，不論今天如何，每 6 天有 5 天是晴天。</p>
      <p>Google 最初的網頁排名方法 <b>PageRank</b>（Brin 與 Page，1998）就是馬可夫鏈的穩態：想像一位瀏覽者，通常會從目前的頁面隨機點一個連結，偶爾則跳到隨機的某一頁。一個網頁的排名，就是瀏覽者長期停留在該頁的時間比例。</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "從雨天開始，預報最後穩定在 ⟨5/6, 1/6⟩",
  },
];

export const PLATES = {
  oCircle: { text: "單位圓（灰色）與它在 A 作用下的像（紅色）：一個橢圓。它的長軸不在任何一個特徵向量的方向上。", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "通過 ⟨1, 1⟩ 與 ⟨1, −2⟩ 的直線。當 x 在其中一條線上時，Ax 也在那條線上。", facts: () => [["沿 ⟨1, 1⟩", "Ax = 5x"], ["沿 ⟨1, −2⟩", "Ax = 2x"]] },
  oX: { text: "單位圓上的 x（黑色）與 Ax（紅色）。只有在特徵方向上，兩者的夾角才是 0。", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "特徵空間：Nul(A − 5I)，即通過 ⟨1, 1⟩ 的直線，以及 Nul(A − 2I)，即通過 ⟨1, −2⟩ 的直線。", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "12 個單位向量，彼此相隔 30°，被帶往 Av 的途中再帶回來。不在特徵直線上的，每一個都會轉向。", facts: s => [["目前的矩陣", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "4 個單位特徵向量，±⟨1, 1⟩/√2 與 ±⟨1, −2⟩/√5。它們留在各自的直線上，分別被拉伸 5 倍與 2 倍。", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "以 A − λI = [[4 − λ, 1], [2, 3 − λ]] 的各行為邊的平行四邊形。它的有向面積是 (4 − λ)(3 − λ) − 2。", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5)。它的根就是特徵值。", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "點 (λ, p(λ))，根以藍色標出。", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "通過 v₁ = ⟨1, 1⟩ 與 v₂ = ⟨1, −2⟩ 的直線：P 的各行。", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "以 ½v₁ 與 ½v₂ 為邊的方格（灰色）與它在當下矩陣作用後的像（紅色）。它沿著這些直線伸縮，從不被推斜。", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["沿 v₁ 伸縮", g(r1)], ["沿 v₂ 伸縮", g(r2)]]; } },
  dVecs: { text: "v₁ 與 v₂ 各取一半，被 A 帶走：Av₁ = 5v₁，Av₂ = 2v₂。", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "x₀ = ⟨3, 0⟩ 在 C = [[0.8, −0.5], [0.5, 0.8]] 作用下的軌跡：向原點的螺旋。", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀。每一步把它的長度乘以 |λ| = √0.89 ≈ 0.943，並轉約 32°。", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "每一個機率向量 ⟨晴天, 雨天⟩，各分量 ≥ 0，總和為 1。P 讓狀態一直留在這條線段上。", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩：P 對應 λ = 1 的特徵向量，縮放到總和為 1。Pq = q。", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩（今天下雨）與接下來的預報 xₖ = Pᵏx₀。", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "今天的預報 xₖ。它與 q 的距離是第一天的 0.4ᵏ 倍。", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["與 q 的差距", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: "第2章", title: "矩陣與變換", sub: "每個矩陣都是空間上的函數",
    body: `
      <p class="lede">第 1 章用矩陣來儲存方程組。這一章反過來看：矩陣是一部機器，輸入一個向量，輸出另一個向量，${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}。把平面上所有向量同時送進去，整個平面就被移動了。</p>
      <p>圖形讓方格紙依序經過三個矩陣：推移、拉伸，然後旋轉。不論紙被怎麼推動，它上面的直線仍是直線，平行線仍然平行，等距的線仍然等距，而原點永遠不動。這些就是<b>線性變換</b>的特徵。</p>
      <p>紅色與藍色箭頭是兩個單位向量 ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} 與 ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)} 落下的位置。它們是矩陣的各行，並決定其他的一切：方格上每一點，就是走這個向量幾步再加上走另一個向量幾步。</p>
      <p>電腦在 2D 或 3D 中畫出的一切，從字型到電影畫面，都是這樣擺放的，也就是把座標乘上矩陣。</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "平面被推移、拉伸與旋轉",
  },
  {
    kicker: '2.1', title: "線性變換", sub: "和與倍數都能通過",
    body: `
      <p class="lede">從 ${tex.inline(String.raw`\mathbb{R}^n`)} 到 ${tex.inline(String.raw`\mathbb{R}^m`)} 的<b>變換</b> <i>T</i>，把 ${tex.inline(String.raw`\mathbb{R}^n`)} 中的每個向量 <b>x</b> 對應到 ${tex.inline(String.raw`\mathbb{R}^m`)} 中的<b>像</b> ${tex.inline(String.raw`T(\mathbf{x})`)}。若對所有向量與純量，</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>都成立，這個變換就是<b>線性</b>的。每個矩陣變換 ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} 都是線性的，因為 ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} 且 ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}。線性映射一定把 <b>0</b> 送到 <b>0</b>，所以 ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}（平移）不是線性的。</p>
      <p>圖形把 ${tex.inline(String.raw`A = ${mt(M.AL)}`)} 作用在 ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}、${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} 與它們的和 ${tex.inline(cv(M.LW))} 上：</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p>以 <b>u</b> 與 <b>v</b> 為邊的平行四邊形被帶成以 <i>A</i><b>u</b> 與 <i>A</i><b>v</b> 為邊的平行四邊形，對角線也對應到對角線。這就是線性所說的一切，畫出來的樣子：<b>線性映射把平行四邊形帶成平行四邊形</b>。把兩條規則合起來，${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}：線性映射保持每一個線性組合。工程師把這稱為<b>疊加原理</b>。</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "線性變換的矩陣", sub: "它的各行是 e₁ 與 e₂ 的像",
    body: `
      <p class="lede">每個向量都是單位向量的組合，${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}，所以由線性可得 ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}。知道單位向量送到哪裡，就知道一切送到哪裡。</p>
      <p>因此，每個從 ${tex.inline(String.raw`\mathbb{R}^n`)} 到 ${tex.inline(String.raw`\mathbb{R}^m`)} 的線性變換，都是由它的<b>標準矩陣</b>所表示的矩陣變換</p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>要求矩陣，就問每個單位向量落在哪裡，再把答案寫成各行。圖形中的四個：</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>旋轉的各行是 ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} 與 ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)}，所以它的精確元素是 ${tex.inline(String.raw`\tfrac12`)} 與 ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}。</p>
      <p>若沒有兩個向量有相同的像，變換就是<b>一對一</b>的，對矩陣而言，就是它的各行線性獨立。若 ${tex.inline(String.raw`\mathbb{R}^m`)} 的每個向量都是某個像，變換就是<b>映成</b>的，也就是它的各行張成 ${tex.inline(String.raw`\mathbb{R}^m`)}。投影兩者皆非：它把平面壓扁到 <i>x</i> 軸上，把 ⟨1, 0⟩ 與 ⟨1, 1⟩ 送到同一處，而且軸外的點都沒有對應。</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "四個標準矩陣，由它們的各行表示",
  },
  {
    kicker: '2.3', title: "矩陣運算", sub: "相乘就是先做一個，再做另一個",
    body: `
      <p class="lede">同階的矩陣可以逐項相加，也可以逐項乘以純量。有意思的運算是乘積。先作用 <i>B</i>，再作用 <i>A</i>，會把 <b>x</b> 送到 ${tex.inline(String.raw`A(B\mathbf{x})`)}；一次完成這兩步的單一矩陣就是<b>乘積</b> <i>AB</i>，它的各行是 <i>A</i> 乘上 <i>B</i> 的各行：</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>逐項來看，這就是<b>列乘行規則</b>：<i>AB</i> 的 (<i>i</i>, <i>j</i>) 元素，是 <i>A</i> 的第 <i>i</i> 列與 <i>B</i> 的第 <i>j</i> 行的內積。當 <i>A</i> 的行數等於 <i>B</i> 的列數時，<i>AB</i> 才存在：<i>m</i> × <i>n</i> 乘上 <i>n</i> × <i>p</i> 得到 <i>m</i> × <i>p</i>。</p>
      <p>順序很重要。設 <i>A</i> 把平面轉 90°，<i>B</i> 把平面推斜：</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>先推斜再旋轉（<i>AB</i>，左）與先旋轉再推斜（<i>BA</i>，右），會讓旗子停在不同的位置。一般而言 ${tex.inline(String.raw`AB \ne BA`)}，而 ${tex.inline(String.raw`AB = AC`)} 並不表示 ${tex.inline(String.raw`B = C`)}。成立的是：${tex.inline(String.raw`A(BC) = (AB)C`)}、${tex.inline(String.raw`A(B + C) = AB + AC`)}，而單位矩陣 <i>I</i> 不會改變任何東西。</p>
      <p><b>轉置</b> ${tex.inline(String.raw`A^T`)} 把列與行互換，並反轉乘積的順序：${tex.inline(String.raw`(AB)^T = B^TA^T`)}。次方就是重複的乘積：${tex.inline(String.raw`A^k = A \cdots A`)}。</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB 與 BA：同樣兩個動作，兩種順序",
  },
  {
    kicker: '2.4', title: "矩陣的反矩陣", sub: "還原一個變換",
    body: `
      <p class="lede">若有某個矩陣 ${tex.inline('A^{-1}')} 能還原方陣 <i>A</i>：${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}，則稱 <b>可逆</b>。這時 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 對每個 <b>b</b> 恰有一個解，${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}。</p>
      <p>對於 ${tex.inline(String.raw`ad - bc \ne 0`)} 的 2 × 2 矩陣 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}，把對角線元素互換，其餘元素變號，再除以 ${tex.inline("ad - bc")}。圖形中的矩陣有 ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}：</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>圖形中 <i>A</i> 帶動旗子，並把點 <b>x</b> = ${vec(M.IX)} 帶到 <b>b</b> = ${vec(M.IB)}；接著 ${tex.inline('A^{-1}')} 把兩者都帶回原處。</p>
      <p>對於較大的矩陣，把 <i>A</i> 與 <i>I</i> 並排做列簡化：若 <i>A</i> 化簡成 <i>I</i>，同樣的步驟會把 <i>I</i> 變成 ${tex.inline('A^{-1}')}；若做不到，<i>A</i> 就沒有反矩陣。</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>反矩陣會反轉乘積的順序，就像先脫鞋再脫襪的相反：${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}。另外還有 ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} 與 ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}。</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "先經 A，再經 A⁻¹ 就回到原處",
  },
  {
    kicker: '2.5', title: "可逆矩陣定理", sub: "許多問題，一個答案",
    body: `
      <p class="lede">對於 <i>n</i> × <i>n</i> 方陣 <i>A</i>，下列敘述<b>全部為真，或全部為假</b>：</p>
      <ul>
        <li><i>A</i> 可逆。</li>
        <li><i>A</i> 經列簡化可化為 <i>I</i>；它有 <i>n</i> 個樞軸。</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} 只有零解；各行線性獨立；${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} 是一對一的。</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 對每個 <b>b</b> 都有解；各行張成 ${tex.inline(String.raw`\mathbb{R}^n`)}；${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} 是映成的。</li>
        <li>${tex.inline('A^T')} 可逆；${tex.inline(String.raw`\det A \ne 0`)}（第 3 章）。</li>
      </ul>
      <p>所以，對方陣而言，一對一與映成是同時成立的。圖形展示了不成立時的樣子。${tex.inline(String.raw`S = ${mt(M.SG)}`)} 的各行落在同一條直線上，因為 ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}。它把整個平面壓到那條直線上（藍色）：每個輸出都是 ⟨2, 1⟩ 的倍數，所以對任何不在這條線上的 <b>b</b>，${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} 都無解。</p>
      <p>而且它不是一對一的：${vec(M.SG_NULL)} 的每個倍數（紅色）都落在 <b>0</b>，因為 ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}。整條直線上的點都塌縮成單一的點。沒有任何東西能把平面重新攤開：<i>S</i> 沒有反矩陣。</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "奇異矩陣把平面壓扁",
  },
  {
    kicker: '2.6', title: "LU 分解", sub: "把消去法存起來重複使用",
    body: `
      <p class="lede">不做列交換的列簡化，會把 <i>A</i> 寫成 <i>LU</i>：<i>U</i> 是階梯形，為上三角矩陣；<i>L</i> 是下三角矩陣，對角線全是 1，裡面存放消去法所用的乘數。</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>這裡的消去法是從第 2 列減去 ${M.LL[1][0]} × 第 1 列，而那個 ${M.LL[1][0]} 就放在 <i>L</i> 裡。以變換來看，<i>A</i> = <i>LU</i> 表示先作用 <i>U</i>（沿 <i>x</i> 軸的伸縮與推移），再作用 <i>L</i>（沿 <i>y</i> 軸的推移），如圖形所示。</p>
      <p>要解 ${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)} 的 ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)}，就解兩個三角方程組，各用代入法：</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>檢驗：${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}。何必這麼麻煩？分解一個 <i>n</i> × <i>n</i> 矩陣約需 ${tex.inline(String.raw`\tfrac23 n^3`)} 次算術運算，只做一次；之後每一個新的 <b>b</b> 只需約 ${tex.inline('2n^2')} 次。工程軟體要對成千上萬個右側向量（橋上的載重、電路的輸入）解同一個方程組時，只分解一次，再重複使用 <i>L</i> 與 <i>U</i>。</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "先 U，再 L：合起來就是 A",
  },
  {
    kicker: '2.7', title: "電腦圖學中的矩陣", sub: "多一個座標，移動就變成乘積",
    body: `
      <p class="lede">2 × 2 矩陣可以旋轉、鏡射、推移與拉伸，但永遠不能平移：它總是固定原點。圖學也需要平移，所以給每個點加上第三個座標 1。在這種<b>齊次座標</b>中，(<i>x</i>, <i>y</i>) 是 ${tex.inline(String.raw`(x, y, 1)`)}，而平移 (<i>h</i>, <i>k</i>) 就是一個矩陣：</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>現在每個動作都是 3 × 3 矩陣，而一連串的動作就是一個乘積。要把旗子繞點 (${M.HC.join(', ')}) 而不是繞原點旋轉 ${M.HDEG}°：先把 (${M.HC.join(', ')}) 平移到原點，旋轉，再平移回去。由右往左讀，</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>檢驗一個角落：旗子在 (3, 1) 的角落被送到 ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)}，也就是繞 (2, 1) 轉四分之一圈。</p>
      <p>3D 圖學以同樣的方式使用 4 × 4 矩陣，多一個第四座標；圖形晶片每一個畫面都要把數百萬個點乘上它們。本書中的圖形就是這樣畫出來的。</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "繞某一點的旋轉，表示成一個 3 × 3 乘積",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "被當下矩陣帶動的方格紙。直線仍是直線，保持平行且等距；原點不動。", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "e₁（紅色）與 e₂（藍色）的像：矩陣的第 1 行與第 2 行。", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["第 1 行", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["第 2 行", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "被 A = [[2, −1], [1, 1]] 帶動的方格，從 I 逐漸變過去再變回來。", facts: s => [["目前的矩陣", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "A 作用之前的 u = ⟨1, 1⟩、v = ⟨1, −1⟩ 與 u + v = ⟨2, 0⟩。", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "u 的像：A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩。", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "v 的像：A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩。", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "u + v 的像。它是以 Au 與 Av 為邊的平行四邊形的對角線：A(u + v) = Au + Av。", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "紅色是 T(e₁)，藍色是 T(e₂)：把它們當成各行讀出來。", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB：先推移（B），再旋轉（A）。乘積要由右往左讀。", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "到目前為止乘積的各行。", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["目前的矩陣", mstr(A)]]; } },
  pBA: { text: "BA：先旋轉（A），再推移（B）。這是不同的矩陣，所以到達不同的位置。", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "到目前為止乘積的各行。", facts: s => [["目前的矩陣", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "A = [[2, 1], [1, 1]] 作用下的方格紙，再經 A⁻¹ = [[1, −1], [−1, 2]] 帶回原處。", facts: s => [["目前的矩陣", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "當下這個矩陣的各行。", facts: s => [["目前的矩陣", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ 是唯一滿足 Ax = b = ⟨3, 2⟩ 的向量；A⁻¹ 由 b 求出它。", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "一個 5 × 5 的格點，被 S = [[1, 2], [½, 1]] 帶動。每一點都落在通過 ⟨2, 1⟩ 的直線上。", facts: s => [["目前的矩陣", cur('imt', s, M.imtAt)], ["目前的 det", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "⟨−2, 1⟩ 的倍數。S 把它們全部送到 0：⟨−2 + 2, −1 + 1⟩。", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "⟨2, 1⟩ 的倍數所形成的直線，S 的每個輸出都落在這裡。不在線上的向量永遠到不了。", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "方格紙先經 U，再經 L。它們的乘積是 A = [[2, 1], [4, 5]]。", facts: s => [["目前的矩陣", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "當下這個矩陣的各行；最後是 A 的各行 ⟨2, 4⟩ 與 ⟨1, 5⟩。", facts: s => [["目前的矩陣", cur('lu', s, M.luAt)]] },
  hFlag: { text: "旗子被單一的 3 × 3 矩陣 T(2, 1) R T(−2, −1) 繞 (2, 1) 旋轉。", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "旋轉所繞的那一點。它留在原處：平移到 0，旋轉（0 仍是 0），再平移回去。", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "原點。2 × 2 矩陣只能繞它旋轉；齊次座標可以繞任何一點旋轉。", facts: () => [["(0, 0) 被送到", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};

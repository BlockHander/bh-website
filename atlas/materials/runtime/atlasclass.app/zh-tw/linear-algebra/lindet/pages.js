// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "第 3 章", title: "行列式", sub: "矩陣把空間拉伸多少",
    body: `
      <p class="lede">方陣有一個數字，說明它把空間拉伸了多少：它的<b>行列式</b>。把 ${tex.inline(String.raw`A = ${mt(A)}`)} 作用在單位立方體上，立方體就變成一個傾斜的方盒，即<b>平行六面體</b>，以 <i>A</i> 的各行向量為稜邊。它的體積是 ${tex.inline(String.raw`|\det A| = ${M.D3}`)}。</p>
      <p>不只是立方體，每一個區域的體積都會乘上同樣的倍數：體積為 2 的球會變成體積為 ${2 * M.D3} 的歪斜球體。在平面上，2 × 2 行列式則是把面積乘上同樣的倍數。</p>
      <p>正負號說明矩陣是保持空間的方向性（正），還是把它變成鏡像（負）。而行列式為 0，表示矩陣把空間壓成扁平，這正是它無法還原的時候。這個判準 ${tex.inline(String.raw`\det A \ne 0`)}，列入可逆矩陣定理的清單。</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "單位立方體變成體積為 5 的方盒",
  },
  {
    kicker: '3.1', title: "以面積表示的 2 × 2 行列式", sub: "ad − bc，從矩形中裁出來",
    body: `
      <p class="lede">對於 ${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}，${tex.inline(String.raw`\det A = ad - bc`)}，而 ${tex.inline(String.raw`|\det A|`)} 就是以行向量 ${tex.inline(String.raw`\langle a, c\rangle`)} 與 ${tex.inline(String.raw`\langle b, d\rangle`)} 為邊的平行四邊形的面積。</p>
      <p>圖形以 ${tex.inline(String.raw`A = ${mt(M.AR)}`)} 來驗證。包住平行四邊形的矩形面積是 ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}。平行四邊形外面有兩個面積為 ${tex.inline(String.raw`\tfrac12 ac`)} 的三角形、兩個面積為 ${tex.inline(String.raw`\tfrac12 bd`)} 的三角形，以及兩個面積為 <i>bc</i> 的小矩形：</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>用這些數字，${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}。把左邊展開，就能證明這個公式對這個位置的任何平行四邊形都成立。</p>
      <p>記號：行列式也可以用直線括號寫成 ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}。矩陣變換 ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} 把每個面積都乘上 ${tex.inline(String.raw`|\det A|`)}：它把單位正方形送成這個平行四邊形，而任何圖形都可以由許多微小的正方形拼成。</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc：矩形減去它的角落",
  },
  {
    kicker: '3.2', title: "餘因子展開", sub: "任意階的行列式",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> 行列式是由 (<i>n</i> − 1) × (<i>n</i> − 1) 的行列式建構出來的。劃掉 <i>A</i> 的第 <i>i</i> 列與第 <i>j</i> 行，得到<b>子行列式</b> ${tex.inline('A_{ij}')}；<b>餘因子</b>是 ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)}，正負號呈棋盤狀交錯。然後沿著第一列展開，</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>對開頭的那個矩陣：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>沿著任何一列或任何一行展開，得到的數字都相同，所以選零最多的那一個。對於<b>三角</b>矩陣，沿著第一行一次又一次地展開，最後只剩下對角線元素的乘積：${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}。</p>
      <p>餘因子展開是一種定義，不是一種計算方法：25 × 25 的行列式有 ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} 項。列簡化（下一頁）大約只需要 ${tex.inline(String.raw`\tfrac23 n^3`)} 次運算，當 <i>n</i> = 25 時約為一萬次。</p>
      <p>圖形中，方盒的第三條邊平行於第一條邊滑動。方盒傾斜了，但體積仍是 ${M.D3}：把某一行的倍數加到另一行，永遠不會改變行列式。</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "方盒傾斜了；體積仍是 5",
  },
  {
    kicker: '3.3', title: "行列式的性質", sub: "列運算會造成什麼影響",
    body: `
      <p class="lede">每一種列運算都以固定的方式改變行列式：</p>
      <ul>
        <li><b>取代</b>（把某一列的倍數加到另一列）：不變。</li>
        <li><b>互換</b>（交換兩列）：正負號反轉。</li>
        <li>把某一列<b>倍縮</b> <i>k</i> 倍：行列式乘以 <i>k</i>。</li>
      </ul>
      <p>因為 ${tex.inline(String.raw`\det A^T = \det A`)}，行運算也有同樣的結果，圖形展示的就是這個。從 ${tex.inline(String.raw`${mt(M.PR)}`)} 出發，它把第二行換成它自己減去第一行的 ⅓。平行四邊形被推正了，而面積仍是 ${M.det2(M.PR)}。接著它把第二行加倍，面積就加倍為 ${g(M.det2(M.PR_SCALED))}。</p>
      <p>這給出實際的計算方法：只用取代與互換，把矩陣列簡化成階梯形 <i>U</i>，然後 ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}，其中 <i>r</i> 是互換的次數。</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>它也解釋了關鍵事實：列簡化永遠不會把非零的行列式變成 0，也不會把 0 變回非零，所以<b>A 可逆若且唯若 det A ≠ 0</b>。有兩列相同、有一列全為零，或各行線性相依的矩陣，其行列式為 0。另外也要注意，對 <i>n</i> × <i>n</i> 矩陣有 ${tex.inline(String.raw`\det(kA) = k^n \det A`)}：每一列都被倍縮。</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "取代保持面積；倍縮使面積加倍",
  },
  {
    kicker: '3.4', title: "乘積的行列式", sub: "拉伸倍數相乘",
    body: `
      <p class="lede">對於同階的方陣，</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>從拉伸的角度來看，這並不意外。<i>AB</i> 是先作用 <i>B</i>，再作用 <i>A</i>。<i>B</i> 把每個面積乘以 ${tex.inline(String.raw`|\det B|`)}，接著 <i>A</i> 再乘以 ${tex.inline(String.raw`|\det A|`)}。在圖形中，</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>單位正方形先變成面積為 ${M.det2(M.PB)} 的平行四邊形，再變成面積為 ${M.det2(M.PAB)} 的平行四邊形。</p>
      <p>推論：${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}，因為 ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}；以及 ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}。但是和就不是這樣：${tex.inline(String.raw`\det(A + B)`)} 通常不等於 ${tex.inline(String.raw`\det A + \det B`)}。例如 ${tex.inline(String.raw`\det I + \det I = 2`)}，而對於 2 × 2 矩陣，${tex.inline(String.raw`\det(2I) = 4`)}。</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "面積先 ×2，再 ×3：總共 ×6",
  },
  {
    kicker: '3.5', title: "方向：負的行列式", sub: "鏡像",
    body: `
      <p class="lede">面積永遠不為負，但行列式可以為負。正負號記錄的是<b>方向</b>。若從第一行逆時針轉到第二行，如同從 <b>e</b>₁ 到 <b>e</b>₂，行列式為正；順時針則為負。</p>
      <p>圖形把單位矩陣經由矩陣 ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)} 朝反射矩陣 ${tex.inline(String.raw`${mt(M.REF)}`)} 推移。行列式從 1 降到 0，此時旗子被壓成一條垂直線，再降到 −1，旗子重新出現，但字是反的。從一種方向連續變到另一種方向的矩陣路徑，必定經過行列式為 0：光靠拉伸與旋轉，沒辦法把左手變成右手。</p>
      <p>交換兩行就是交換邊的順序，所以正負號會反轉。在三維中，正負號說明各行是否構成右手系，如 ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}，或左手系。物理中的<b>外積</b>就出自於此：${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}，一個有正負號的體積。</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "經過 det 0 變成鏡像",
  },
  {
    kicker: '3.6', title: "克拉瑪法則", sub: "解是行列式之比",
    body: `
      <p class="lede">對於可逆的 <i>n</i> × <i>n</i> 矩陣 <i>A</i>，${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} 的解，其各分量為</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>其中 ${tex.inline(String.raw`A_i(\mathbf{b})`)} 是把 <i>A</i> 的第 <i>i</i> 行換成 <b>b</b> 後的矩陣。對於 ${tex.inline(String.raw`A = ${mt(M.CA)}`)} 與 ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}：</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>圖形以 ${tex.inline('x_1')} 說明原因。以 ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} 為邊的藍色平行四邊形，面積是 det <i>A</i>。把它的第一條邊拉伸成 ${tex.inline(String.raw`x_1\mathbf{a}_1`)}，面積就乘以 ${tex.inline('x_1')}。接著讓這條邊沿著 ${tex.inline(String.raw`\mathbf{a}_2`)} 滑動，直到碰到 ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}：這是推移，面積不變。所以以 <b>b</b> 與 ${tex.inline(String.raw`\mathbf{a}_2`)} 為邊、面積為 ${tex.inline(String.raw`\det A_1(\mathbf{b})`)} 的平行四邊形，是藍色那個的 ${tex.inline('x_1')} 倍。</p>
      <p>克拉瑪法則是處理 2 × 2 與 3 × 3 方程組以及做證明的好工具：它顯示當各項改變時，解會如何改變。對於大型方程組，它太慢了；電腦用列簡化。把它用在 <i>I</i> 的各行上，會得到<b>伴隨矩陣公式</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)}，對 2 × 2 而言，就是大家熟悉的「對調再變號」。</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "x₁ 作為面積之比",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "被 A 帶走的單位立方體：以 A 的三個行向量為邊的方盒。它的體積從 1 增加到 |det A| = 5。", facts: s => { const X = M.openAt(P('open', s)); return [["目前體積", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "e₁、e₂、e₃ 的像：A 的各行 ⟨2, 0, 1⟩、⟨1, 2, 0⟩、⟨0, 1, 1⟩，完整呈現。", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "以 ⟨3, 1⟩ 與 ⟨1, 2⟩ 為邊的平行四邊形。它的面積是 3·2 − 1·1 = 5。", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "A 的兩個行向量：⟨a, c⟩ 與 ⟨b, d⟩。", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "包住這個平行四邊形的矩形，(a + b) 乘 (c + d)。", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "平行四邊形外面的部分：四個三角形與兩個正方形，合計 7 平方單位。", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "以 A 的各行為邊的方盒，第三行換成 a₃ + s·a₁。沿著一條邊傾斜，底面與高都不變，所以體積也不變。", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "各行向量；第三個沿著與第一個平行的方向滑動。", facts: s => { const X = M.cofAt(P('cof', s)); return [["第三行", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "尚未做任何行運算時，[[3, 1], [1, 2]] 的平行四邊形。", facts: () => [['area', '5']] },
  pPar: { text: "當下這個矩陣的平行四邊形。", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "第一行 ⟨3, 1⟩ 固定；第二行先被推正，再加倍。", facts: s => { const X = M.propsAt(P('props', s)); return [["第 2 行", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "單位正方形，面積 1。", facts: () => [['area', '1']] },
  mSq: { text: "單位正方形先經 B，再經 A。它的面積是兩個拉伸倍數的乘積。", facts: s => [["目前的面積", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "原先的旗子：從左讀到右，旗桿在左邊。", facts: () => [['det', '1']] },
  rFlag: { text: "在 [[1 − 2t, 0], [0, 1]] 作用下的旗子。t = ½ 時它是一條線（det 0）；t = 1 時它是鏡像（det −1）。", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "第一行從 ⟨1, 0⟩ 經過 ⟨0, 0⟩ 走到 ⟨−1, 0⟩：從它轉向第二行的方向，由逆時針變成順時針。", facts: s => [["第 1 行", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "以 A 的各行為邊的平行四邊形，面積 det A = 5。", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "它的第一邊被拉伸成 x₁a₁ = 2a₁，再沿著 a₂ 滑到 b。拉伸使面積加倍；滑動則保持面積。", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["第一邊", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂：方程組的右側。", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂，兩個平行四邊形共有的邊。", facts: () => [['a₂', '⟨1, 3⟩']] },
};

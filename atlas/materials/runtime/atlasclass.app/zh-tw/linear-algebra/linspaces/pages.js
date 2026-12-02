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
const fr = x => { for (const d of [1, 2, 3, 4, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.NA;

export const PAGES = [
  {
    kicker: "第 4 章", title: "向量空間", sub: "生成空間、基底與維度",
    body: `
      <p class="lede">取空間中的兩個向量 ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} 與 ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)}，作出每一個組合 ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}。這些組合填滿一個通過原點的平面，${tex.inline("x_1 - 2x_2 + x_3 = 0")}。圖形中權重到處游走，而紅色箭頭從不離開這個平面。</p>
      <p>這個平面本身就是一個<b>向量空間</b>：把其中兩個向量相加，或把其中一個向量縮放，仍然在這個平面內。它是 ${tex.inline('\\mathbb{R}^3')} 的<b>子空間</b>，以 <b>a</b> 與 <b>b</b> 為<b>基底</b>，也就是恰好張成它、沒有多餘的兩個向量。所以它的<b>維度</b>是 2。</p>
      <p>這一章把這些詞說得更精確，並找出每個矩陣都帶有的兩個子空間：被它送到零的向量，以及它能到達的向量。它們的維度加起來，永遠等於行數。</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "每個 s·a + t·b 都落在同一個平面內",
  },
  {
    kicker: '4.1', title: "向量空間與子空間", sub: "對加法與倍數封閉",
    body: `
      <p class="lede"><b>向量空間</b>是一個集合 <i>V</i>，其中的物件可以相加與縮放，並遵守 10 條規則（公理）：和與倍數仍在 <i>V</i> 內；加法滿足交換律與結合律；有零向量，而且每個 <b>u</b> 都有負向量；縮放對加法有分配性，並且像數一樣運作。${tex.inline('\\mathbb{R}^n')} 是典範，但物件可以是任何遵守這些規則的東西：次數至多為 <i>n</i> 的多項式（${tex.inline('\\mathbb{P}_n')}）、<i>m</i> × <i>n</i> 矩陣、區間上的連續函數。</p>
      <p><i>V</i> 的<b>子空間</b>是具有三個性質的子集 <i>H</i>：</p>
      <ul>
        <li><i>V</i> 的零向量在 <i>H</i> 中；</li>
        <li><i>H</i> 對加法封閉：<b>u</b>、<b>v</b> 在 <i>H</i> 中，表示 <b>u</b> + <b>v</b> 也在 <i>H</i> 中；</li>
        <li><i>H</i> 對純量乘法封閉：<b>u</b> 在 <i>H</i> 中，表示對每個純量 <i>c</i>，<i>c</i><b>u</b> 都在 <i>H</i> 中。</li>
      </ul>
      <p>圖形檢驗了 ${tex.inline('\\mathbb{R}^2')} 中的兩條直線。在通過原點的 ${tex.inline("y = x/2")} 上，兩點之和仍落回這條直線。在 ${tex.inline("y = x/2 + 1")} 上則永遠不會：和會落在 ${tex.inline("y = x/2 + 2")} 上。那條直線也不通過原點，光是這一點就足以讓它失格。</p>
      <p>最常用的例子：對 <i>V</i> 中任何 ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")}，<b>生成空間</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} 是子空間，因為線性組合的和或倍數仍是另一個線性組合。${tex.inline('\\mathbb{R}^2')} 的子空間只有：單獨一個原點、通過原點的直線，以及 ${tex.inline('\\mathbb{R}^2')} 本身。</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "和會留在通過 0 的直線上，並離開沒有通過 0 的直線",
  },
  {
    kicker: '4.2', title: "零空間與行空間", sub: "矩陣消去的是什麼，到達的是什麼",
    body: `
      <p class="lede"><i>m</i> × <i>n</i> 矩陣 <i>A</i> 帶有兩個子空間。<b>零空間</b> ${tex.inline("\\operatorname{Nul} A")} 是 ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} 的解的集合，是 ${tex.inline('\\mathbb{R}^n')} 的子空間。<b>行空間</b> ${tex.inline("\\operatorname{Col} A")} 是各行的生成空間，也就是使 ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} 有解的所有 <b>b</b> 的集合，是 ${tex.inline('\\mathbb{R}^m')} 的子空間。</p>
      <p>取 ${tex.inline(String.raw`A = ${mt(A)}`)}，它的第三行是前兩行之和。列簡化得到</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>所以 ${tex.inline("x_1 = -x_3")}，${tex.inline("x_2 = -x_3")}，其中 ${tex.inline('x_3')} 是自由變數，且 ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}：就是紅色的直線。樞軸位於第 1 行與第 2 行，所以 <i>A</i> 的這兩行張成 ${tex.inline("\\operatorname{Col} A")}：即藍色平面 ${tex.inline("x_3 = x_1 + x_2")}。</p>
      <p>圖形中，點 <b>x</b> 在整個空間裡游走，而 <i>A</i><b>x</b>（以一半的比例繪出）跟著它，從不離開這個平面。不在平面上的向量 <b>b</b>，例如 ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}，會讓 ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} 不一致。</p>
      <p>同樣的詞也適用於任何<b>線性變換</b> <i>T</i>：它的<b>核</b>是被送到 <b>0</b> 的一切，它的<b>值域</b>是它所能到達的一切。對於 ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")}，它們就是 Nul <i>A</i> 與 Col <i>A</i>。因為這個 <i>A</i> 等於它的轉置，所以紅色直線剛好與平面垂直；第 6 章會解釋原因。</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A 是一條直線，Col A 是一個平面",
  },
  {
    kicker: '4.3', title: "基底", sub: "足以張成，沒有多餘",
    body: `
      <p class="lede">子空間 <i>H</i> 的<b>基底</b>，是線性獨立且張成 <i>H</i> 的一組向量。向量太少無法張成；太多則無法獨立。基底就是兩者的平衡點。</p>
      <p>${tex.inline('\\mathbb{R}^n')} 的<b>標準基底</b>是單位矩陣的各行 ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")}。但 ${tex.inline('\\mathbb{R}^n')} 中任何 <i>n</i> 個獨立的向量也構成基底（又是可逆矩陣定理）。圖形把 ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} 的方形格線，變成 ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} 與 ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)} 的斜格線。它們是獨立的，因為 ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}，所以它們的格線仍然覆蓋整個平面。</p>
      <p><b>生成集定理。</b>若生成集中某個向量是其他向量的組合，把它刪掉，生成空間不變。一直刪下去，就會剩下一個基底。對於 4.2 節的矩陣，第 3 行 = 第 1 行 + 第 2 行，所以</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>一般而言，<b><i>A</i> 的樞軸行構成 Col <i>A</i> 的基底</b>。要從 <i>A</i> 本身取，而不是從它的階梯形取：列運算保持各行之間的相依關係，卻會改變行空間。</p>
      <p>對於 Nul <i>A</i>，把 ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} 解成參數式，每個自由變數對應一個向量，而這些向量自動獨立：就是一個基底。</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "基底的格線仍然覆蓋整個平面",
  },
  {
    kicker: '4.4', title: "座標系", sub: "同一個向量，換個說法",
    body: `
      <p class="lede">若 ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} 是 <i>V</i> 的基底，則每個 <b>x</b>（<i>V</i> 中的向量）都恰好對應一組權重，使 ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} 成立（兩組不同的權重會在各 <b>b</b> 之間造成相依關係）。這些權重就是<b>以 ${tex.inline('\\mathcal{B}')} 為基底時 x 的座標</b>：</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>圖形用 4.3 節的基底走了一遍：走 ${M.XC[0]} 步 ${tex.inline('\\mathbf{b}_1')}，再走 ${M.XC[1]} 步 ${tex.inline('\\mathbf{b}_2')}，落在</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>所以 ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)}，而同一點的標準座標是 ${tex.inline(String.raw`${cv(M.XV)}`)}。在 b 格線上，<b>x</b> 位於一個交點：橫過 3 條線，向上 2 條線。</p>
      <p><b>座標變換矩陣</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} 把 ${tex.inline('\\mathcal{B}')} 座標轉成標準座標，${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}。要換回來，就需要它的反矩陣：</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>座標讓任何 <i>n</i> 維空間看起來都像 ${tex.inline('\\mathbb{R}^n')}。在以 ${tex.inline("\\{1, t, t^2\\}")} 為基底的 ${tex.inline('\\mathbb{P}_2')} 中，多項式 ${tex.inline("3 - t + 4t^2")} 的座標是 ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)}，而多項式相加就是座標向量相加。映射 ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} 是<b>同構</b>：一對一、映成且線性。</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂：座標 ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "維度與秩", sub: "秩 + 零度 = 行數",
    body: `
      <p class="lede">向量空間 <i>V</i> 的每個基底都含有相同個數的向量（向量個數比基底多的集合必定相依）。這個個數就是 <i>V</i> 的<b>維度</b>：${tex.inline("\\dim \\mathbb{R}^n = n")}、${tex.inline("\\dim \\mathbb{P}_n = n + 1")}，通過原點的平面維度為 2，而 ${tex.inline('\\{\\mathbf{0}\\}')} 的維度為 0。</p>
      <p>對矩陣而言，<b>秩</b>是 ${tex.inline("\\dim \\operatorname{Col} A")}，即樞軸行的個數；<b>零度</b>是 ${tex.inline("\\dim \\operatorname{Nul} A")}，即自由變數的個數。每一行不是樞軸行，就是自由變數所在的行，所以對 <i>m</i> × <i>n</i> 矩陣：</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>這就是<b>秩定理</b>（也稱為秩–零度定理）。對 4.2 節的矩陣，${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}。圖形把 <i>A</i> 作用在填滿一個立方體的 ${M.LATTICE.length} 個格點上。空間被壓扁了：整個格點落在 2 維的行空間上，而零直線上的紅點落在原點。損失了一個維度，而它恰好就是零空間。</p>
      <p>秩也計算獨立的<b>列</b>數：${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")}，因為階梯形的非零列就是列空間的基底，每個樞軸各有一列。所以 ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}。</p>
      <p>兩個快速的應用。5 × 7 矩陣的秩至多為 5，所以它的零空間維度至少為 2：${tex.inline("A\\mathbf{x} = \\mathbf{0}")} 有非零解。而 <i>n</i> × <i>n</i> 矩陣可逆，若且唯若它的秩為 <i>n</i>，或它的零空間是 ${tex.inline('\\{\\mathbf{0}\\}')}：這是可逆矩陣定理的另外兩項。</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "整個 R³ 落在一個平面上：2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "由 a 與 b 張成、通過原點的平面：每個點都滿足 x₁ − 2x₂ + x₃ = 0。它的法向量是 a × b = ⟨2, −4, 2⟩。", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ 與 b = ⟨0, 1, 2⟩。兩者都不是對方的倍數，所以它們獨立：是這個平面的基底。", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "權重游走的組合 s·a + t·b。不論 s 與 t 是多少，它都滿足 x₁ − 2x₂ + x₃ = 0。", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2，⟨2, 1⟩ 的倍數：通過原點的直線，所以是子空間。", facts: () => [["包含 0", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1：方向相同，但向上平移。它不通過原點，所以不是子空間。", facts: () => [["包含 0", 'no'], ['closed', 'no']] },
  sSums: { text: "每條直線上的兩個點與它們的和。在 y = x/2 上，和仍留在直線上；在 y = x/2 + 1 上，平移量會相加，和落在 y = x/2 + 2 上。", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["在平移後的直線上的和", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "Col A，由樞軸行 ⟨1, 0, 1⟩ 與 ⟨0, 1, 1⟩ 張成：平面 x₃ = x₁ + x₂。Ax = b 有解，若且唯若 b 在這個平面上。", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["維度（秩）", `${M.RANK}`]] },
  nNul: { text: "Nul A，Ax = 0 的解：⟨−1, −1, 1⟩ 的每個倍數。紅點沿著它滑動，A 把其上每一點都送到 0。", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["維度（零度）", `${M.NULLITY}`]]; } },
  nX: { text: "點 x 在整個空間中游走（黑色），Ax 以一半的比例表示（藍色）。Ax 一直留在平面 x₃ = x₁ + x₂ 上。", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["Ax 的 x₃ − x₁ − x₂", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "當下這組基底的直線 c₁ = 常數 與 c₂ = 常數。R² 的基底所形成的格線，永遠覆蓋整個平面。", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "基底向量，從 e₁、e₂ 被帶到 b₁ = ⟨2, 1⟩、b₂ = ⟨−1, 1⟩。", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "基底 {b₁, b₂} 的格線。它的交點是 B 座標為整數的點。", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ 與 b₂ = ⟨−1, 1⟩，是這段路徑的步伐。", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "從 0 走到 x：走 3 步 b₁（紅色），再走 2 步 b₂（藍色）。步數就是 [x]_B。", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "x 的標準座標是 ⟨4, 5⟩；[x]_B = ⟨3, 2⟩。同一個點，兩種描述。", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A，平面 x₃ = x₁ + x₂。它的維度 2 就是 A 的秩。", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "座標為 −1、0 或 1 的 27 個點，被 A 帶動（以 ¾ 的比例繪出）。完整呈現時，每一個都落在 Col A 上。", facts: s => { const X = M.rankAt(P('rank', s)); return [["不在平面上", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "通過 ⟨−1, −1, 1⟩ 的零直線。它的點 ±⟨−1, −1, 1⟩（紅色）落在 0：A 損失的維度，就是零度。", facts: () => [['nullity', `${M.NULLITY}`], ["秩 + 零度", `${M.RANK + M.NULLITY}`]] },
};

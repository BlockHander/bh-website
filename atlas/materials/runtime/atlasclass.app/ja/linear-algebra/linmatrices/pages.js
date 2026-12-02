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
    kicker: "第2章", title: "行列と線形変換", sub: "すべての行列は空間の関数",
    body: `
      <p class="lede">第1章では、連立方程式を記憶しておく入れ物として行列を使った。この章では逆に読む。行列とは、ベクトルを1つ受け取って別のベクトル ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} を出す機械である。平面のすべてのベクトルを一度に入れると、平面全体が動く。</p>
      <p>図では、方眼紙を3つの行列に順に通す。せん断、伸び、そして回転である。紙がどう押されても、線はまっすぐなまま、平行線は平行なまま、等間隔の線は等間隔のままで、原点は決して動かない。これらが<b>線形変換</b>のしるしである。</p>
      <p>赤と青の矢印は、2つの単位ベクトル ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} と ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)} が移る先である。それらが行列の列であり、他のすべてを決める。格子の各点は、一方の何歩分かと他方の何歩分かである。</p>
      <p>フォントから映画のコマまで、コンピュータが2Dや3Dで描くものはすべて、座標に行列を掛けることでこのように配置される。</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "ずらされ、伸ばされ、回された平面",
  },
  {
    kicker: '2.1', title: "線形変換", sub: "和と定数倍はそのまま通る",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathbb{R}^n`)} から ${tex.inline(String.raw`\mathbb{R}^m`)} への<b>変換</b><i>T</i>は、${tex.inline(String.raw`\mathbb{R}^n`)} の各ベクトル<b>x</b>に、${tex.inline(String.raw`\mathbb{R}^m`)} の<b>像</b> ${tex.inline(String.raw`T(\mathbf{x})`)} を対応させる。すべてのベクトルとスカラーについて、</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>が成り立つとき、<b>線形</b>であるという。行列による変換 ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} はすべて線形である。${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} かつ ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)} だからである。線形写像は常に<b>0</b>を<b>0</b>に移すので、平行移動 ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)} は線形ではない。</p>
      <p>図では ${tex.inline(String.raw`A = ${mt(M.AL)}`)} を ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}、${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} とその和 ${tex.inline(cv(M.LW))} に施す。</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p><b>u</b>と<b>v</b>を2辺とする平行四辺形は、<i>A</i><b>u</b>と<i>A</i><b>v</b>を2辺とする平行四辺形に、その対角線は対角線に運ばれる。線形性が言っているのはそれだけで、<b>線形写像は平行四辺形を平行四辺形に運ぶ</b>ということを図にしたものである。2つの規則を組み合わせると ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)} となり、線形写像はすべての一次結合を保つ。工学ではこれを<b>重ね合わせの原理</b>という。</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "線形変換の行列", sub: "その列は e₁ と e₂ の像",
    body: `
      <p class="lede">どのベクトルも単位ベクトルの一次結合 ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)} なので、線形性により ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)} となる。単位ベクトルがどこへ移るかがわかれば、すべてがどこへ移るかがわかる。</p>
      <p>したがって、${tex.inline(String.raw`\mathbb{R}^n`)} から ${tex.inline(String.raw`\mathbb{R}^m`)} へのすべての線形変換は、その<b>標準行列</b>による行列変換である。</p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>行列を求めるには、各単位ベクトルがどこに移るかを調べ、その答えを列として書く。図の4つは次のとおり。</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>回転の列は ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} と ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)} なので、その正確な成分は ${tex.inline(String.raw`\tfrac12`)} と ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)} である。</p>
      <p>どの2つのベクトルも像が等しくならないとき、変換は<b>1対1</b>であるという。行列では、その列が一次独立であることを意味する。${tex.inline(String.raw`\mathbb{R}^m`)} のすべてのベクトルが像になるとき、<b>全射</b>（上への写像）であるという。行列では、その列が ${tex.inline(String.raw`\mathbb{R}^m`)} を張ることを意味する。射影はどちらでもない。平面を<i>x</i>軸の上へ押しつぶし、⟨1, 0⟩ と ⟨1, 1⟩ を同じ場所に移し、軸から外れたものは何も像にならない。</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "4つの標準行列、その列で表す",
  },
  {
    kicker: '2.3', title: "行列の演算", sub: "掛け算とは、一方をしてから、もう一方をすること",
    body: `
      <p class="lede">同じ大きさの行列は、成分ごとに足し算でき、成分ごとにスカラー倍できる。おもしろい演算は積である。<i>B</i>を施してから<i>A</i>を施すと、<b>x</b>は ${tex.inline(String.raw`A(B\mathbf{x})`)} に移る。この2つを一度に行う1つの行列が<b>積</b><i>AB</i>で、その列は<i>B</i>の各列に<i>A</i>を掛けたものである。</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>成分ごとに見ると、これは<b>行と列の規則</b>である。<i>AB</i>の (<i>i</i>, <i>j</i>) 成分は、<i>A</i>の第<i>i</i>行と<i>B</i>の第<i>j</i>列の内積である。<i>AB</i>が定義できるのは、<i>A</i>の列の数が<i>B</i>の行の数と等しいときである。<i>m</i> × <i>n</i>に<i>n</i> × <i>p</i>を掛けると<i>m</i> × <i>p</i>になる。</p>
      <p>順序は重要である。<i>A</i>は平面を90°回転させ、<i>B</i>は平面をせん断するとする。</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>せん断してから回転する場合（<i>AB</i>、左）と、回転してからせん断する場合（<i>BA</i>、右）では、旗の位置が違う。一般に ${tex.inline(String.raw`AB \ne BA`)} であり、${tex.inline(String.raw`AB = AC`)} だからといって ${tex.inline(String.raw`B = C`)} とは限らない。成り立つのは ${tex.inline(String.raw`A(BC) = (AB)C`)}、${tex.inline(String.raw`A(B + C) = AB + AC`)} であり、単位行列<i>I</i>は何も変えない。</p>
      <p><b>転置</b> ${tex.inline(String.raw`A^T`)} は行と列を入れ替え、積の順序を逆にする：${tex.inline(String.raw`(AB)^T = B^TA^T`)}。べき乗は積の繰り返しである：${tex.inline(String.raw`A^k = A \cdots A`)}。</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "ABとBA：同じ2つの動き、2通りの順序",
  },
  {
    kicker: '2.4', title: "行列の逆行列", sub: "変換を元に戻す",
    body: `
      <p class="lede">正方行列<i>A</i>が<b>可逆</b>であるとは、それを元に戻す行列 ${tex.inline('A^{-1}')} があること、すなわち ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)} である。このとき、各<b>b</b>について ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} の解がただ1つ存在し、${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)} となる。</p>
      <p>${tex.inline(String.raw`ad - bc \ne 0`)} である2 × 2行列 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} では、対角成分を入れ替え、残りの符号を変え、${tex.inline("ad - bc")} で割る。図の行列では ${tex.inline(`ad - bc = ${M.det(M.AI)}`)} なので：</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>図では、<i>A</i>は旗と、点<b>x</b> = ${vec(M.IX)} を<b>b</b> = ${vec(M.IB)} に運ぶ。次に ${tex.inline('A^{-1}')} が両方を元に戻す。</p>
      <p>大きな行列では、<i>A</i>を<i>I</i>と並べて行を簡約する。<i>A</i>が<i>I</i>に簡約できるなら、同じ手順で<i>I</i>が ${tex.inline('A^{-1}')} になる。できないなら、<i>A</i>に逆行列はない。</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>逆行列は積の順序を逆にする。靴下と靴を脱ぐ順番が逆になるのと同じである：${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}。また ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} と ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}。</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "A を施し、次に A⁻¹ で元に戻る",
  },
  {
    kicker: '2.5', title: "可逆行列の定理", sub: "多くの問い、1つの答え",
    body: `
      <p class="lede"><i>n</i> × <i>n</i>の正方行列<i>A</i>について、次の条件は<b>すべて真か、すべて偽か</b>のどちらかである。</p>
      <ul>
        <li><i>A</i>は可逆である。</li>
        <li><i>A</i>は行の簡約で<i>I</i>になる。ピボットが<i>n</i>個ある。</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} は自明な解しかもたない。列は一次独立である。${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} は1対1である。</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} はすべての<b>b</b>について解をもつ。列は ${tex.inline(String.raw`\mathbb{R}^n`)} を張る。${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} は全射である。</li>
        <li>${tex.inline('A^T')} は可逆である。${tex.inline(String.raw`\det A \ne 0`)}（第3章）。</li>
      </ul>
      <p>つまり正方行列では、1対1と全射は同時に成り立つ。図は、成り立たないとどうなるかを示す。${tex.inline(String.raw`S = ${mt(M.SG)}`)} は ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)} なので、列が1つの直線上にある。この行列は平面全体をその直線（青）の上へつぶす。すべての出力は ⟨2, 1⟩ の定数倍なので、直線から外れたどの<b>b</b>についても ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} には解がない。</p>
      <p>また1対1でもない。${vec(M.SG_NULL)} の定数倍（赤）はすべて<b>0</b>に移る。${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)} だからである。直線全体の点が1点につぶれる。平面を元に戻せるものは何もない。<i>S</i>に逆行列はない。</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "特異行列は平面を平らにつぶす",
  },
  {
    kicker: '2.6', title: "LU分解", sub: "掃き出しを、再利用のために保存する",
    body: `
      <p class="lede">行の入れ替えなしの行の簡約は、<i>A</i>を<i>LU</i>と書く。<i>U</i>は階段形の上三角行列で、<i>L</i>は対角成分が1の下三角行列であり、掃き出しで使った倍率を保持している。</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>ここでは、掃き出しで第2行から第1行の ${M.LL[1][0]} 倍を引き、その ${M.LL[1][0]} が<i>L</i>に入っている。変換として見ると、<i>A</i> = <i>LU</i> は、まず<i>U</i>（<i>x</i>軸方向の伸びとせん断）、次に<i>L</i>（<i>y</i>軸方向のせん断）が働くことを意味し、図に示すとおりである。</p>
      <p>${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)} のとき ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} を解くには、2つの三角行列の連立方程式を、それぞれ代入で解く。</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>確かめ：${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}。なぜこんな手間をかけるのか。<i>n</i> × <i>n</i>行列の分解には約 ${tex.inline(String.raw`\tfrac23 n^3`)} 回の算術演算がかかるが、それは1回だけである。その後は新しい<b>b</b>ごとに約 ${tex.inline('2n^2')} 回で済む。橋にかかる荷重や回路への入力のように、同じ連立方程式を何千もの右辺について解く工学ソフトウェアは、1度分解して<i>L</i>と<i>U</i>を再利用する。</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "まずU、次にL：合わせてA",
  },
  {
    kicker: '2.7', title: "コンピュータグラフィックスにおける行列", sub: "座標をもう1つ足すと、移動が積になる",
    body: `
      <p class="lede">2 × 2行列は、回転、反転、せん断、伸ばしができるが、平行移動はできない。原点を必ず固定するからである。グラフィックスには平行移動も必要なので、各点に第3の座標1を与える。この<b>同次座標</b>では (<i>x</i>, <i>y</i>) は ${tex.inline(String.raw`(x, y, 1)`)} となり、(<i>h</i>, <i>k</i>) だけの平行移動は行列になる。</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>これで、あらゆる動きが3 × 3行列になり、一連の動きが1つの積になる。旗を原点ではなく点 (${M.HC.join(', ')}) のまわりに ${M.HDEG}° 回すには、(${M.HC.join(', ')}) を原点へ平行移動し、回転し、元へ平行移動する。右から左へ読むと、</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>旗の角の1つで確かめる。(3, 1) にある角は ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)} に移る。(2, 1) のまわりの4分の1回転である。</p>
      <p>3Dグラフィックスでは、同様に第4の座標をもつ4 × 4行列を使う。グラフィックス用チップは、フレームごとに何百万もの点にそれらを掛ける。この本の図もそのように描かれている。</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "1つの3 × 3の積としての、点のまわりの回転",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "その時点の行列で運ばれた方眼紙。線はまっすぐで平行、等間隔のまま。原点は動かない。", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "e₁（赤）とe₂（青）の像：行列の第1列と第2列。", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["第1列", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["第2列", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "A = [[2, −1], [1, 1]] で運ばれた格子。Iから変化し、そして戻る。", facts: s => [["現在の行列", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "Aが働く前の u = ⟨1, 1⟩、v = ⟨1, −1⟩、u + v = ⟨2, 0⟩。", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "uの像：A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩。", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "vの像：A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩。", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "u + v の像。AuとAvを2辺とする平行四辺形の対角線：A(u + v) = Au + Av。", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "赤のT(e₁)と青のT(e₂)：これらを列として読み取る。", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB：まずせん断（B）、次に回転（A）。積は右から左へ読む。", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "ここまでの積の列。", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["現在の行列", mstr(A)]]; } },
  pBA: { text: "BA：まず回転（A）、次にせん断（B）。別の行列なので、別の場所になる。", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "ここまでの積の列。", facts: s => [["現在の行列", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "A = [[2, 1], [1, 1]] による紙、続いて元に戻す A⁻¹ = [[1, −1], [−1, 2]] による紙。", facts: s => [["現在の行列", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "その時点の行列の列。", facts: s => [["現在の行列", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ は Ax = b = ⟨3, 2⟩ を満たす唯一のベクトル。A⁻¹はbからそれを求める。", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "S = [[1, 2], [½, 1]] で運ばれた5 × 5の格子点。どの点も ⟨2, 1⟩ を通る直線上に移る。", facts: s => [["現在の行列", cur('imt', s, M.imtAt)], ["現在の det", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "⟨−2, 1⟩ の定数倍。Sはそのすべてを0に移す：⟨−2 + 2, −1 + 1⟩。", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "⟨2, 1⟩ の定数倍の直線。Sのすべての出力がここに入る。直線から外れたベクトルには決して届かない。", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "Uを通り、次にLを通った紙。その積が A = [[2, 1], [4, 5]]。", facts: s => [["現在の行列", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "その時点の行列の列。最後はAの列 ⟨2, 4⟩ と ⟨1, 5⟩。", facts: s => [["現在の行列", cur('lu', s, M.luAt)]] },
  hFlag: { text: "1つの3 × 3行列 T(2, 1) R T(−2, −1) により (2, 1) のまわりに回された旗。", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "回転の中心の点。動かずにそのまま残る：0へ平行移動し、回転し（0は0のまま）、元へ平行移動する。", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "原点。2 × 2行列はこのまわりの回転しかできないが、同次座標ならどの点のまわりでも回せる。", facts: () => [["(0, 0) の行き先", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};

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
    kicker: "第4章", title: "ベクトル空間", sub: "張る空間、基底、次元",
    body: `
      <p class="lede">空間内の2つのベクトル ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} と ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)} をとり、すべての一次結合 ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)} を作る。一次結合は、原点を通る平面 ${tex.inline("x_1 - 2x_2 + x_3 = 0")} を埋め尽くす。図では係数が動き回るが、赤い矢印は平面から出ることはない。</p>
      <p>この平面はそれ自体が<b>ベクトル空間</b>である。平面のベクトルを2つ足しても、1つをスカラー倍しても、平面の中にとどまる。これは ${tex.inline('\\mathbb{R}^3')} の<b>部分空間</b>で、<b>a</b>と<b>b</b>がその<b>基底</b>である。つまり、それを張る2つのベクトルで、余分なものはない。したがってその<b>次元</b>は2である。</p>
      <p>この章ではこれらの言葉を正確にし、すべての行列がもつ2つの部分空間を見つける。行列が0に移すベクトルの集まりと、行列が到達できるベクトルの集まりである。それらの次元の和は、いつも列の数になる。</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "s·a + t·b はすべて1つの平面上にある",
  },
  {
    kicker: '4.1', title: "ベクトル空間と部分空間", sub: "和と定数倍について閉じている",
    body: `
      <p class="lede"><b>ベクトル空間</b>とは、足し算とスカラー倍ができる対象の集合<i>V</i>で、10個の規則（公理）に従うものである。和と定数倍は<i>V</i>の中にとどまる。加法は交換法則と結合法則を満たす。零ベクトルがあり、すべての<b>u</b>に負のベクトルがある。スカラー倍は分配法則を満たし、数と同じようにふるまう。${tex.inline('\\mathbb{R}^n')} がそのモデルだが、規則に従うものなら何でも対象にできる。たとえば、次数が<i>n</i>以下の多項式（${tex.inline('\\mathbb{P}_n')}）、<i>m</i> × <i>n</i>行列、区間上の連続関数である。</p>
      <p><i>V</i>の<b>部分空間</b>とは、次の3つの性質をもつ部分集合<i>H</i>である。</p>
      <ul>
        <li><i>V</i>の零ベクトルが<i>H</i>に含まれる。</li>
        <li><i>H</i>は加法について閉じている。<i>H</i>の<b>u</b>、<b>v</b>について、<b>u</b> + <b>v</b>が<i>H</i>に含まれる。</li>
        <li><i>H</i>はスカラー倍について閉じている。<i>H</i>の<b>u</b>とすべてのスカラー<i>c</i>について、<i>c</i><b>u</b>が<i>H</i>に含まれる。</li>
      </ul>
      <p>図では ${tex.inline('\\mathbb{R}^2')} の2本の直線を調べる。原点を通る ${tex.inline("y = x/2")} の上では、2点の和は直線の上に戻る。${tex.inline("y = x/2 + 1")} の上では決してそうならない。和は ${tex.inline("y = x/2 + 2")} の上に来る。この直線は原点も通らないので、それだけで部分空間の資格を失う。</p>
      <p>最もよく使う例：<i>V</i>のどんな ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")} についても、<b>張る空間</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} は部分空間である。一次結合の和や定数倍は、また一次結合だからである。${tex.inline('\\mathbb{R}^2')} の部分空間は、原点だけ、原点を通る直線、そして ${tex.inline('\\mathbb{R}^2')} 自身しかない。</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "和は、0を通る直線の上にとどまり、0を通らない直線からは外れる",
  },
  {
    kicker: '4.2', title: "零空間と列空間", sub: "行列が消すものと、行列が届くもの",
    body: `
      <p class="lede"><i>m</i> × <i>n</i>行列<i>A</i>は2つの部分空間をもつ。<b>零空間</b> ${tex.inline("\\operatorname{Nul} A")} は ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} の解の集合で、${tex.inline('\\mathbb{R}^n')} の部分空間である。<b>列空間</b> ${tex.inline("\\operatorname{Col} A")} は列の張る空間で、${tex.inline("A\\mathbf{x} = \\mathbf{b}")} が解をもつようなすべての<b>b</b>の集合であり、${tex.inline('\\mathbb{R}^m')} の部分空間である。</p>
      <p>第3列が第1列と第2列の和である ${tex.inline(String.raw`A = ${mt(A)}`)} を考える。行の簡約により</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>したがって ${tex.inline("x_1 = -x_3")}、${tex.inline("x_2 = -x_3")}（${tex.inline('x_3')} は自由）、${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}：赤い直線である。ピボットは第1列と第2列にあるので、<i>A</i>のこれらの列が ${tex.inline("\\operatorname{Col} A")} を張る。青い平面 ${tex.inline("x_3 = x_1 + x_2")} である。</p>
      <p>図では、点<b>x</b>が空間全体を動き回り、<i>A</i><b>x</b>（半分の縮尺で描いている）がそれを追うが、平面から出ることはない。平面から外れたベクトル<b>b</b>、たとえば ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)} では、${tex.inline("A\\mathbf{x} = \\mathbf{b}")} は解をもたない。</p>
      <p>同じ言葉は、任意の<b>線形変換</b><i>T</i>にもあてはまる。その<b>核</b>は<b>0</b>に移されるすべてのもの、その<b>値域</b>は到達できるすべてのものである。${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")} では、それらはNul <i>A</i>とCol <i>A</i>である。この<i>A</i>は転置に等しいので、赤い直線はたまたま平面に垂直になっている。その理由は第6章で説明する。</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul Aは直線、Col Aは平面",
  },
  {
    kicker: '4.3', title: "基底", sub: "張るのに十分で、余分のないベクトル",
    body: `
      <p class="lede">部分空間<i>H</i>の<b>基底</b>とは、一次独立で<i>H</i>を張るベクトルの集合である。ベクトルが少なすぎると張れず、多すぎると一次独立になれない。基底は、そのつり合いの点である。</p>
      <p>${tex.inline('\\mathbb{R}^n')} の<b>標準基底</b>は、単位行列の列 ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")} である。しかし、${tex.inline('\\mathbb{R}^n')} の一次独立な<i>n</i>個のベクトルは、どれも基底になる（ここでも可逆行列の定理）。図は、${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} の正方形の格子を、${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} と ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)} の斜めの格子に変える。これらは一次独立（${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}）なので、その格子も平面全体を覆う。</p>
      <p><b>張る集合の定理。</b>張る集合の1つのベクトルが他のベクトルの一次結合なら、それを取り除いても張る空間は変わらない。取り除き続ければ基底が残る。4.2の行列では、第3列 = 第1列 + 第2列なので、</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>一般に、<b><i>A</i>のピボット列はCol <i>A</i>の基底をなす</b>。ピボット列は階段形ではなく、<i>A</i>自身から取る。行の操作は列どうしの従属関係を保つが、列空間は変えてしまうからである。</p>
      <p>Nul <i>A</i>については、${tex.inline("A\\mathbf{x} = \\mathbf{0}")} をパラメータ表示で解くと、自由変数ごとに1つのベクトルが得られ、それらは自動的に一次独立になる。基底である。</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "基底の格子も平面を覆う",
  },
  {
    kicker: '4.4', title: "座標系", sub: "同じベクトルを、別の言葉で",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} が<i>V</i>の基底なら、<i>V</i>のどの<b>x</b>も、ちょうど1通りの係数の組によって ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} と表せる（2通りの組があれば、<b>b</b>どうしの従属関係が生じてしまう）。その係数が、${tex.inline('\\mathcal{B}')} に関する<b>xの座標</b>である。</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>図は、4.3の基底で歩いてみせる。${tex.inline('\\mathbf{b}_1')} を ${M.XC[0]} 歩、続いて ${tex.inline('\\mathbf{b}_2')} を ${M.XC[1]} 歩進むと、</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>に着く。したがって ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)} で、同じ点の標準座標は ${tex.inline(String.raw`${cv(M.XV)}`)} である。b格子の上では、<b>x</b>は交点にあり、横に3本、縦に2本の位置である。</p>
      <p><b>座標変換行列</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} は、${tex.inline('\\mathcal{B}')} 座標を標準座標に変える：${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}。戻すにはその逆行列が必要である。</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>座標を使えば、どんな<i>n</i>次元の空間も ${tex.inline('\\mathbb{R}^n')} のように見える。基底 ${tex.inline("\\{1, t, t^2\\}")} をもつ ${tex.inline('\\mathbb{P}_2')} では、多項式 ${tex.inline("3 - t + 4t^2")} の座標は ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)} で、多項式を足すことは、その座標ベクトルを足すことである。写像 ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} は<b>同型写像</b>であり、1対1で、全射で、線形である。</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂：座標 ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "次元と階数", sub: "階数 + 零次元 = 列の数",
    body: `
      <p class="lede">ベクトル空間<i>V</i>のどの基底も、同じ個数のベクトルからなる（基底より多くのベクトルをもつ集合は、必ず一次従属である）。この個数が<i>V</i>の<b>次元</b>である。${tex.inline("\\dim \\mathbb{R}^n = n")}、${tex.inline("\\dim \\mathbb{P}_n = n + 1")}、原点を通る平面の次元は2、${tex.inline('\\{\\mathbf{0}\\}')} の次元は0である。</p>
      <p>行列では、<b>階数</b>は ${tex.inline("\\dim \\operatorname{Col} A")}、すなわちピボット列の数であり、<b>零次元</b>は ${tex.inline("\\dim \\operatorname{Nul} A")}、すなわち自由変数の数である。どの列もどちらか一方なので、<i>m</i> × <i>n</i>行列では次が成り立つ。</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>これが<b>階数・退化次数の定理</b>（ランク・ヌリティ定理）である。4.2の行列では ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)} である。図では、<i>A</i>を立方体を満たす ${M.LATTICE.length} 個の格子点に施す。空間はつぶされ、格子全体が2次元の列空間に移り、零直線上の赤い点は原点に移る。1次元分が失われ、それはちょうど零空間である。</p>
      <p>階数は、一次独立な<b>行</b>の数も表す。${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")} である。階段形の零でない行は行空間の基底であり、ピボットごとに1つあるからである。したがって ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")} となる。</p>
      <p>手早い使い道が2つある。5 × 7行列の階数は高々5なので、零空間の次元は少なくとも2であり、${tex.inline("A\\mathbf{x} = \\mathbf{0}")} には自明でない解がある。また、<i>n</i> × <i>n</i>行列が可逆であるのは、階数が<i>n</i>であるとき、すなわち零空間が ${tex.inline('\\{\\mathbf{0}\\}')} であるときに限る。可逆行列の定理の条件が、さらに2つ増える。</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "R³全体が平面に移る：2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "aとbが張る原点を通る平面：すべての点が x₁ − 2x₂ + x₃ = 0 を満たす。その法線は a × b = ⟨2, −4, 2⟩。", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ と b = ⟨0, 1, 2⟩。どちらも他方の定数倍ではないので一次独立で、平面の基底になる。", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "動く係数による一次結合 s·a + t·b。sとtがどんな値でも、x₁ − 2x₂ + x₃ = 0 を満たす。", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s、t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2、⟨2, 1⟩ の定数倍：原点を通る直線なので部分空間。", facts: () => [["0を含む", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1：同じ向きで、上にずれている。原点を通らないので部分空間ではない。", facts: () => [["0を含む", 'no'], ['closed', 'no']] },
  sSums: { text: "それぞれの直線上の2点とその和。y = x/2 では和は直線上にとどまるが、y = x/2 + 1 ではずれが足し合わされ、和は y = x/2 + 2 に来る。", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["ずれた直線上の和", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "ピボット列 ⟨1, 0, 1⟩ と ⟨0, 1, 1⟩ が張るCol A：平面 x₃ = x₁ + x₂。Ax = b が解をもつのは、bがその上にあるときに限る。", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["次元（階数）", `${M.RANK}`]] },
  nNul: { text: "Ax = 0 の解であるNul A：⟨−1, −1, 1⟩ のすべての定数倍。赤い点はその上を滑り、Aはその上のすべての点を0に移す。", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["次元（零次元）", `${M.NULLITY}`]]; } },
  nX: { text: "空間全体を動き回る点x（黒）と、半分の縮尺のAx（青）。Axは平面 x₃ = x₁ + x₂ の上にとどまる。", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["Axの x₃ − x₁ − x₂", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "その時点の基底の、c₁ = 一定の直線とc₂ = 一定の直線。R²の基底は、必ず平面を覆う格子を作る。", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "e₁、e₂から b₁ = ⟨2, 1⟩、b₂ = ⟨−1, 1⟩ へ運ばれる基底ベクトル。", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "基底 {b₁, b₂} の格子。その交点は、B座標が整数である点。", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ と b₂ = ⟨−1, 1⟩：歩く歩幅。", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "0からxへの道のり：b₁を3歩（赤）、次にb₂を2歩（青）。歩数が [x]_B。", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "標準座標では x = ⟨4, 5⟩、[x]_B = ⟨3, 2⟩。1つの点に2通りの記述。", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A、平面 x₃ = x₁ + x₂。その次元2が、Aの階数。", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "座標が −1、0、1である27個の点を、Aで運んだもの（4分の3の縮尺で描いている）。最大の強さでは、すべてがCol A上に載る。", facts: s => { const X = M.rankAt(P('rank', s)); return [["平面から外れる", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "⟨−1, −1, 1⟩ を通る零直線。その上の点 ±⟨−1, −1, 1⟩（赤）は0に移る：Aが失う次元、すなわち零次元。", facts: () => [['nullity', `${M.NULLITY}`], ["階数 + 零次元", `${M.RANK + M.NULLITY}`]] },
};

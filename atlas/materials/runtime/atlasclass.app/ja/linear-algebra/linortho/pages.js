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
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const XS = M.DATA.map(p => p[0]), YS = M.DATA.map(p => p[1]);
const DA = XS.map(x => [1, x]);

export const PAGES = [
  {
    kicker: "第6章", title: "直交性と最小二乗法", sub: "最も近い点は、垂直に下ろした点",
    body: `
      <p class="lede">5つの測定値 ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')} があり、そのすべてを通る直線はない。行列の形では、すべての点を通る直線 ${tex.inline("y = \\beta_0 + \\beta_1 x")} の連立方程式に解がない。では、<i>最もよい</i>直線とは何だろうか。</p>
      <p>図では、データの中心を通る試行の直線を振り、各点で外れている分、すなわち<b>残差</b>を描く。標準的な答えである<b>最小二乗法</b>は、残差の二乗和が最小になる直線を選ぶ。ここでは ${tex.inline(`y = ${M.B0} + ${M.B1}x`)} で、二乗誤差の合計は ${n(M.SSE)} である。</p>
      <p>その背後には1つの幾何学的な事実がある。ある点に最も近い直線や平面上の点は、<b>垂線</b>を下ろして見つかり、線形代数はどんな次元でも垂線を下ろせる。ルジャンドルはこの方法を1805年に発表した。ガウスはこれを使って、見失った準惑星ケレスが再び現れる場所を予測し、ケレスは1801年の末に再発見された。</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "試行の直線と、外れている分",
  },
  {
    kicker: '6.1', title: "内積、長さ、直交性", sub: "u · v と、そのなす角",
    body: `
      <p class="lede">${tex.inline('\\mathbb{R}^n')} のベクトル<b>u</b>と<b>v</b>の<b>内積</b>（ドット積）は ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)} である。これから<b>長さ</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}、<b>距離</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)}、そして角が得られる。</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>図では ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)}、${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)} で、長さ ${M.VLEN} の<b>v</b>が回る。内積は、θが鋭角のあいだは正、直角で0、それを過ぎると負になる。${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)} のとき、<b>u</b>と<b>v</b>は<b>直交</b>する。たとえば ${tex.inline(String.raw`\langle -1, 3\rangle`)}：${tex.inline('3(-1) + 1(3) = 0')}。このとき三平方の定理が成り立つ：${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}。</p>
      <p>角の公式から2つの不等式が導かれる：${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)}（コーシー・シュワルツの不等式）と ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)}（三角不等式）。</p>
      <p>部分空間<i>W</i>に直交するすべてのベクトルの集合は、その<b>直交補空間</b> ${tex.inline('W^\\perp')} で、これも部分空間である。図では、灰色の直線がSpan{<b>u</b>}の補空間である。${tex.inline("A\\mathbf{x} = \\mathbf{0}")} の各方程式は、<i>A</i>の1つの行が<b>x</b>に直交することを述べているので、</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>だからこそ、第4章では、対称行列の零直線がその列空間に垂直であった。</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v は直角で符号が変わる",
  },
  {
    kicker: '6.2', title: "直線への正射影", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">零でない<b>u</b>が与えられると、どの<b>y</b>も、<b>u</b>に沿う部分とそれに直交する部分に分けられる：${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}。${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)} を要求すると、定数倍が決まる。</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)}、${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)} のとき：${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} と ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)} なので、${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} と ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}。確かめ：${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}。<b>y</b>から直線までの距離は ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)} である。</p>
      <p>図では<b>y</b>が動き回り、ŷは破線の<b>z</b>がいつも直角に交わるように直線上を動く。</p>
      <p>射影が最も簡単になるのは、<b>直交基底</b>、すなわちどの2つのベクトルも互いに直交する基底を使うときである。このとき、任意の<b>y</b>の係数は内積からすぐに得られ、${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}、行の簡約は不要である。ベクトルの長さがすべて1ならその基底は<b>正規直交</b>であり、正規直交な列をもつ行列<i>U</i>では ${tex.inline("U^TU = I")} となる。長さと角を保つ：${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}。正方行列であれば<b>直交行列</b>で、${tex.inline("U^{-1} = U^T")} となる。</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ は yから下ろした垂線の足",
  },
  {
    kicker: '6.3', title: "正射影", sub: "部分空間での最良近似",
    body: `
      <p class="lede">直交基底 ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)} をもつ任意の部分空間<i>W</i>でも同様である。各基底ベクトルへ射影して足し合わせる。</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>図の平面は ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} と ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)} で張られ、これらは直交している（${tex.inline('-4 + 5 - 1 = 0')}）。${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)} について、</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>であり、<b>z</b>は ${tex.inline('\\mathbf{u}_1')} と ${tex.inline('\\mathbf{u}_2')} の両方に直交するので、平面全体に直交する。</p>
      <p><b>最良近似定理。</b>ŷは<i>W</i>の中で<b>y</b>に最も近い点である。<i>W</i>の他のどの<b>v</b>についても ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)} である。理由はピタゴラスの定理による。${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)} は直交する2つの部分の和なので、その長さの二乗は、2つの二乗の和になる。ここでは、<b>y</b>から平面までの距離は ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)} である。</p>
      <p>正規直交基底を<i>U</i>の列にすると、公式は ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)} となる。</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y、平面上のその影ŷ、まっすぐ立つz",
  },
  {
    kicker: '6.4', title: "グラム・シュミットの直交化", sub: "基底を直交にする",
    body: `
      <p class="lede">どんな基底も直交にできる。最初のベクトルはそのままにし、それ以降の各ベクトルから、すでに作ったベクトルへの射影を取り除く。${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} と ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)} について：</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>確かめ：${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}。図では、${tex.inline('\\mathbf{x}_2')} が ${tex.inline('\\mathbf{x}_1')} の上に影を落とし、直角に立ち上がる。張る空間は変わらない。${tex.inline('\\mathbf{v}_2')} は ${tex.inline('\\mathbf{x}_1')} と ${tex.inline('\\mathbf{x}_2')} の一次結合だからである。</p>
      <p>ベクトルがもっと多いときは、新しい ${tex.inline('\\mathbf{v}_k')} ごとに、それ以前のすべての ${tex.inline('\\mathbf{v}_j')} への射影を引く。それぞれを長さで割ると正規直交基底になる。ここでは ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} と ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)} である。</p>
      <p><b>QR分解。</b>この過程を行列で記録すると ${tex.inline("A = QR")} となる。<i>Q</i>の列は正規直交、<i>R</i>は上三角行列で、${tex.inline("R = Q^TA")}：</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>コンピュータは、最小二乗問題を解くときや固有値を求めるときにQR分解を使う。</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂は x₁ の上の影を失い、直角に立つ",
  },
  {
    kicker: '6.5', title: "最小二乗法", sub: "正規方程式 A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">${tex.inline("A\\mathbf{x} = \\mathbf{b}")} に解がないとき、次善の策は、${tex.inline('A\\hat{\\mathbf{x}}')} をできるだけ<b>b</b>に近づける ${tex.inline('\\hat{\\mathbf{x}}')} を求めることである。これが<b>最小二乗解</b>である。${tex.inline('A\\hat{\\mathbf{x}}')} は Col <i>A</i> 全体を動くので、6.3により最も近いものは<b>b</b>の射影であり、誤差 ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} は<i>A</i>のすべての列に直交する。これは ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)} を意味する。</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>これが<b>正規方程式</b>である。冒頭の（仮の）データを通る直線 ${tex.inline("y = \\beta_0 + \\beta_1x")} では、<i>A</i>は、1ばかりの列と<i>x</i>の値の列をもつ。</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} を解くと ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)} が得られ、直線は ${tex.inline(`y = ${M.B0} + ${M.B1}x`)} である。その残差は −0.4、0.8、−1、1.2、−0.6 で、二乗の和は ${n(M.SSE)} になる。</p>
      <p>図は各残差の二乗を、本物の正方形として描く。試行の直線を振ると、青い直線の両側で面積の合計が増え、青い直線の上で最小になる。同じ正規方程式で、放物線、平面、未知の係数について線形であるあらゆるモデルがあてはまる。</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "正方形の面積は、最小二乗の直線で最小になる",
  },
  {
    kicker: '6.6', title: "対称行列と特異値分解", sub: "どんな行列も、回転、伸び、回転",
    body: `
      <p class="lede"><b>対称</b>行列（${tex.inline("A^T = A")}）は、可能なかぎり最良の固有ベクトルをもつ。<b>スペクトル定理</b>：固有値はすべて実数で、異なる固有値に対する固有ベクトルは直交し、直交行列<i>P</i>を用いて ${tex.inline("A = PDP^T")} と書ける。空間を互いに垂直な軸に沿って伸ばす行列である。</p>
      <p>正方であってもなくても、どんな行列も、対称行列 ${tex.inline('A^TA')} を通して同じ扱いができる。${tex.inline(String.raw`A = ${mt(M.SA)}`)} について、</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p><b>特異値</b>はその平方根 ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} と ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)} である。互いに垂直な ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} は、互いに垂直なベクトル ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)} に移り、${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)}、${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)} となる。これが図の楕円の軸である。これが<b>特異値分解</b>である。</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>右から左へ読む。${tex.inline('V^T')} が回し、Σが軸に沿って伸ばし、<i>U</i>がもう一度回す。すべての<i>m</i> × <i>n</i>行列に特異値分解がある。最大の特異値だけを残すと、行列の最良の低ランク近似が得られる。特異値分解が画像を圧縮し、データの主な方向を見つける（主成分分析）のは、こうしてである。</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "円上の垂直な v₁、v₂ は、楕円の軸に移る",
  },
];

export const PLATES = {
  oData: { text: "5つの点、仮のデータ。すべてを通る直線があれば、解のない連立方程式が解けたことになる。", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "(2, 3) を通る試行の直線。傾きは、最小二乗の傾き0.8のまわりで振れる。", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["平方和", g(M.sse(b0, b1))]]; } },
  oRes: { text: "残差 yᵢ − ŷᵢ。最小二乗法は、その二乗和を最小にし、最良で3.6になる。", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["平方和", g(M.sse(b0, b1))], ["最小値", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥：u · v = 0 を満たすすべてのv。⟨−1, 3⟩ を通る直線。", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩。", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "長さ2で回転する v。u · v = ‖u‖‖v‖cos θ：θが鋭角なら正、90°で0、それを過ぎると負。", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "u = ⟨2, 1⟩ が張る直線 L。", facts: () => [["u · u", '5']] },
  pY: { text: "⟨1, 3⟩ のまわりを動き回る y。", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u：Lの上でyに最も近い点。", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ、yのLに直交する部分。その長さは、yからLまでの距離。", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "直交するベクトル u₁ = ⟨2, 5, −1⟩ と u₂ = ⟨−2, 1, 1⟩ が張る平面 W（短くして描いている）。", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "平面に垂直に、⟨1, 2, 3⟩ を通って上下に動く y。その影 ŷ は動かない。", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩、Wの上でyに最も近い点。", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ、u₁にもu₂にも直交する。y = ⟨1, 2, 3⟩ のとき ⟨1.4, 0, 2.8⟩ で、長さは √9.8。", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩（v₁として残す）と、それが張る直線。", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩、x₁と約37°をなす。", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "x₂のx₁への射影：(4/5)x₁ = ⟨1.6, 0.8⟩。", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂からその影の一部を引いたもの。全部を引くと、v₂ = ⟨−0.6, 1.2⟩ となり、v₁に直交する。", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "5つのデータ点。", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x、A<sup>T</sup>Aβ = A<sup>T</sup>y から。", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["平方和", g(M.SSE)]] },
  lTrial: { text: "(2, 3) を通る試行の直線。", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "各残差を正方形として描いたもの。その面積の合計が、残差の二乗和。", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["面積の合計", g(M.sse(b0, b1))], ["最小値", g(M.SSE)]]; } },
  vCircle: { text: "単位円（灰色）と、その時点の行列による像（赤）。IからA = [[3, 0], [4, 5]] まで。", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "v₁ = ⟨1, 1⟩/√2 と v₂ = ⟨1, −1⟩/√2 の像。最大の強さでは σ₁u₁ と σ₂u₂ で、互いに垂直、楕円の軸になる。", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};

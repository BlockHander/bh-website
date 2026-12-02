// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "第6章", title: "不等式と極限定理", sub: "平均はなぜ落ち着き、和はなぜ正規分布に近づくのか",
    body: `
      <p class="lede">サイコロを一つ振ると、どの面も同様に確からしく、分布は平らです。二つ足すとテントの形になります。五つ、十、三十と足していくと、形ははっきりします。それは釣鐘曲線です。サイコロには釣鐘の形をしたものなど何もないのに。</p>
      <p>図は、<i>n</i> 個のサイコロの和の正確な分布を、平均 0、SD 1 になるようにずらして尺度を合わせ、赤い標準正規密度と重ねて描いています。<i>n</i> = 5 になると、二つはほとんど見分けがつきません。</p>
      <p>これが<b>中心極限定理</b>で、小さな独立の部分が多数足し合わされるところなら、どこにでも正規分布が現れる理由です。その相棒が<b>大数の法則</b>です。独立な多数の抽出の平均は、平均値に落ち着きます。</p>
      <p>この章では、単純な不等式であるマルコフの不等式とチェビシェフの不等式から、この両方を証明します。これらは、平均や分散だけを使って確率に上界を与えます。その途中で、CLT の背後にある道具であるモーメント母関数と、二項分布の確率を手早く見積もれる正規近似に出会います。</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "正規分布に近づくサイコロの和",
  },
  {
    kicker: '6.1', title: "マルコフとチェビシェフ", sub: "平均と分散から得られる上界",
    body: `
      <p class="lede">X が負にならず <i>a</i> &gt; 0 のとき、<b>マルコフの不等式</b>は次のように述べます。</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>理由：X ≥ <i>a</i> · 1(X ≥ <i>a</i>) がつねに成り立ち、期待値をとると E(X) ≥ <i>a</i> P(X ≥ <i>a</i>) です。したがって、分布がどんな形でも、平均収入の 5 倍を超える人は、母集団の多くても 1/5 です。</p>
      <p>この上界は粗いものです。平均 1 の X ~ Expo(1) では、マルコフの不等式は P(X ≥ 3) ≤ 1/3 を与えますが、実際は e<sup>−3</sup> = ${f(M.P_GE3, 4)} です。図では、青い曲線 1/<i>a</i> が、当然のことながら、赤い裾 e<sup>−<i>a</i></sup> の上にいつもあります。</p>
      <p>マルコフの不等式を (X − μ)² に適用し、分散を使います。これが<b>チェビシェフの不等式</b>です。</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>どんな分布でも、確率のうち平均から 2 SD 以上離れた部分は多くても 1/4、3 SD 以上離れた部分は多くても 1/9 です。正規分布では、2 での実際の割合は ${f(M.NORM2, 4)} で、Expo(1) では P(X ≥ 3) = ${f(M.P_GE3, 4)} です。チェビシェフの不等式は、どの分布についても緩いものですが、すべての分布について成り立ちます。証明に役立つのはそのためです。</p>`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "真の裾の上にあるマルコフの上界",
  },
  {
    kicker: '6.2', title: "大数の法則", sub: "平均は平均値に落ち着く",
    body: `
      <p class="lede">X<sub>1</sub>, X<sub>2</sub>, … は、同じ分布、平均 μ、分散 σ² をもつ独立な確率変数とします。それらの移動平均は X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i> です。</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ で、独立な項の分散は足せるので、Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i> です。すると、チェビシェフの不等式から<b>大数の弱法則</b>が得られます。任意の ε &gt; 0 について、</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>サイコロでは σ² = 35/12 です。100 回振ったあと、P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)} です。<b>強法則</b>はさらに強い主張で、確率 1 で、数列 X̄<sub><i>n</i></sub> は μ に収束します。</p>
      <p>図は、${M.LLN.n} 回ずつ振った五本の列を示します。はじめは大きく揺れますが、終わりには、どれも 3.5 の近くにあります：${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}。</p>
      <p>この法則は、高い目が続いたあとで、のちに低い目が出て「帳尻が合う」と言っているわけではありません。サイコロには記憶がありません。早いうちの偏りは打ち消されるのではなく、そのあとの多数の振りで薄められるだけです。そうでないと信じるのが<b>ギャンブラーの誤謬</b>です。</p>`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "五本の移動平均",
  },
  {
    kicker: '6.3', title: "モーメント母関数", sub: "分布を一つの関数にまとめたもの",
    body: `
      <p class="lede">X の<b>モーメント母関数</b>（MGF）は <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>) で、0 のまわりのある区間の <i>t</i> で有限であるときに定義されます。</p>
      <p>e<sup><i>tX</i></sup> をべき級数に展開して期待値をとると、係数がモーメントになります。</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>X ~ Expo(1) では、<i>t</i> &lt; 1 で <i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>) です。これは等比級数 1 + <i>t</i> + <i>t</i>² + ⋯ なので、E(X<sup><i>n</i></sup>) = <i>n</i>! です。図では、赤い接線が曲線に沿って動き、<i>t</i> = 0 での傾きは E(X) = 1 です。青い曲線は N(0, 1) の MGF である e<sup><i>t</i>²/2</sup> で、平均が 0 なので 0 で平らです。</p>
      <p>MGF が強力な理由は二つあります。X と Y が独立なら、X + Y の MGF は積 <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>) になります。そして、MGF は分布を決定します。0 の近くで同じ MGF をもつ二つの変数は、同じ分布をもちます。</p>
      <p>この二つで、和の問題が片づきます。N(μ<sub>1</sub>, σ<sub>1</sub>²) の MGF は e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup> で、二つを掛けると指数が足されるので、独立な正規分布の和は正規分布です。CLT も同じ方法で証明されます。標準化した和の MGF は e<sup><i>t</i>²/2</sup> に近づきます。</p>`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "Expo(1) の MGF",
  },
  {
    kicker: '6.4', title: "中心極限定理", sub: "多数の部分の和は、ほぼ正規分布になる",
    body: `
      <p class="lede">X<sub>1</sub>, X<sub>2</sub>, … は、同じ分布、平均 μ、有限の分散 σ² をもつ独立な確率変数とします。<b>中心極限定理</b>は、標準化した和が標準正規分布に近づくことを述べます。</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>同じことですが、<i>n</i> が大きいとき、和 S<sub><i>n</i></sub> はほぼ N(<i>n</i>μ, <i>n</i>σ²) に従い、平均 X̄<sub><i>n</i></sub> はほぼ N(μ, σ²/<i>n</i>) に従います。もとの分布の形は関係なく、平均と分散だけが効きます。</p>
      <p>図は <i>n</i> を ${M.CLT.ns.join(', ')} 個のサイコロまで動かします。各棒は P(S<sub><i>n</i></sub> = <i>s</i>) で、畳み込みで正確に計算し、標準化した尺度の密度として描いています。</p>
      <p><b>例。</b>サイコロを 30 個振ります。和の平均は 105、SD は √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)} です。CLT から P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)} で、正確な答えは ${f(M.P30_EXACT, 4)} です。</p>
      <p>この定理には有限の分散が必要です。分散をもたないコーシー分布の平均は、決して落ち着きません。コーシー分布から引いた <i>n</i> 個の平均は、ふたたびコーシー分布に従い、1 個を引いたときと同じだけ広がります。</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "n 個のサイコロの和と正規分布",
  },
  {
    kicker: '6.5', title: "正規近似", sub: "二項分布の確率を手早く求める",
    body: `
      <p class="lede">Bin(<i>n</i>, <i>p</i>) は独立な <i>n</i> 個の Bernoulli(<i>p</i>) の和なので、CLT により、<i>n</i> が大きいときは N(<i>np</i>, <i>np</i>(1 − <i>p</i>)) に近くなります。よく使われる目安は、<i>np</i> と <i>n</i>(1 − <i>p</i>) がどちらも 10 以上であることです。</p>
      <p>公正なコインを ${A.n} 回投げます。X ~ Bin(${A.n}, 1/2) で、平均は ${M.A_MU}、SD は ${M.A_SD} です。P(X ≥ ${A.cut}) はいくつでしょうか。</p>
      <p>X の各値 <i>k</i> は、<i>k</i> − ½ から <i>k</i> + ½ までの棒です。${A.cut} 以上の棒に合わせるには、正規分布の面積は ${A.cut - 0.5} から始めるべきです。これが<b>連続性の補正</b>です。</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>正確な二項分布の和は ${f(M.P60.exact, 4)} です。補正をしないと、P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)} で、目立って小さすぎます。図は境界を ${A.lo} から ${A.hi} まで動かし、三つすべてを比べます。</p>
      <p><i>p</i> が小さく <i>n</i> が大きく、<i>np</i> がほどほどのときは、第3章のポアソン近似のほうが、正規近似よりよく合います。</p>`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½) と正規分布",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "Expo(1) の密度 e^(−x)：非負で、平均は 1。", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "真の裾 P(X ≥ a) = e^(−a)。", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "マルコフの上界 E(X)/a = 1/a：平均 1 のすべての非負の X で成り立つ。", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "比較のための、Expo(1) の真の裾 e^(−a)。", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["3 でのマルコフの上界", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "サイコロを振った一つの列の移動平均。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["ここまでの平均", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "ほかの独立な 4 本の列。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "一回振ったときの平均 3.5。", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "Expo(1) の MGF：t < 1 で 1/(1 − t)。t = 1 を超えると無限大。", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "N(0, 1) の MGF：e^(t²/2)。", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "t での M の接線。t = 0 での傾きが平均。", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "n 個のサイコロの和の正確な PMF を標準化したもの：各棒の面積が P(Sₙ = s)。", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "標準正規密度。", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "境界より下の、Bin(100, 1/2) の PMF。", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "境界以上の棒。その和が正確な P(X ≥ 境界)。", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "平均 50、SD 5 の正規密度。", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "境界 − ½ からの正規分布の面積：連続性の補正をした推定値。", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: "第5章", title: "同時分布", sub: "二つの変数を同時に",
    body: `
      <p class="lede">1888年、フランシス・ゴルトンは、前腕の長さと身長を測り、二つの測定値がどれほど一緒に動くかを一つの数で表しました。彼はそれを「co-relation」と呼びました。私たちはそれを<b>相関</b>と呼びます。</p>
      <p>図の赤い点は、どれも組 (X, Y) の一回分の抽出です。X と Y はどちらも標準正規分布に従います。変わるのは、両者がどう結びついているかです。ρ = 0.9 では雲は細く右上がりに伸び、0 では丸く、−0.9 では右下がりになります。</p>
      <p>一つずつの変数では、これらの違いは分かりません。X だけ、Y だけの分布は、どのコマでも同じです。違うのは<b>同時分布</b>です。</p>
      <p>この章では、確率変数の組を同時分布、周辺分布、条件付き分布で記述し、共分散と相関で二つがどう一緒に動くかを測り、畳み込みで足し合わせ、一方で先に条件付けて平均と分散を計算します。</p>`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "相関、−0.9 から 0.9 まで",
  },
  {
    kicker: '5.1', title: "同時分布と周辺分布", sub: "すべての組の表",
    body: `
      <p class="lede">二つの離散確率変数の<b>同時 PMF</b> は、すべての値の組について <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>) です。負になることはなく、すべての組で足すと 1 になります。</p>
      <p>サイコロを二つ振ります。L を小さいほうの数、H を大きいほうの数とします。(3, 3) のように L = H になる組は、結果が一通りだけなので、確率は 1/36 です。(2, 5) のように L &lt; H になる組は、(2, 5) と (5, 2) の二通りから生じるので、2/36 です。L &gt; H になる組は不可能です。図では、この表の各マスの上に棒を立てています。</p>
      <p>一方の変数の<b>周辺</b> PMF は、他方について同時 PMF を足して求めます。</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>各列を下向きに足すと、奥にある青い棒になります。各行に沿って足すと、横にある青い棒になります。大きいほうのサイコロは高めに寄り、E(H) = 161/36 = ${f(M.EH, 3)} です。小さいほうは低めに寄り、E(L) = 91/36 = ${f(M.EL, 3)} です。L + H はサイコロの和なので、両者を足すと 7 になります。</p>
      <p>連続な X と Y では、同時 PDF <i>f</i>(<i>x</i>, <i>y</i>) は、曲面の下の体積として確率を与え、周辺 PDF は他方の変数を積分して消します。<i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i> です。</p>`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "二つのサイコロの小さいほうと大きいほう",
  },
  {
    kicker: '5.2', title: "条件付き分布と独立", sub: "一方の変数を、他方が与えられたもとで",
    body: `
      <p class="lede">一方の変数の値を固定して、他方を見ます。L = <i>i</i> が与えられたときの H の<b>条件付き PMF</b> は、同時分布の表の一つの断面を、合計が 1 になるように尺度を合わせたものです。</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>図の赤い断面は L = 1 から 6 まで順に動き、右の板には、それを P(L = <i>i</i>) で割った様子が示されます。L = 2 のとき、H が 2 になる確率は 1/9、3 から 6 の各値になる確率は 2/9 ずつで、E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)} です。L = 6 のとき、H は 6 でなければなりません。</p>
      <p>すべての組で、同時 PMF が周辺分布の積になるとき、X と Y は<b>独立</b>です。</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>同じことですが、X が与えられたときの Y の条件付き分布は、どれも Y の周辺分布と同じです。X を知っても Y について何も分かりません。L と H はこれを満たしません。P(L = 6, H = 1) = 0 ですが、P(L = 6) P(H = 1) = (1/36)(1/36) は 0 ではありません。二つのサイコロ自体は独立ですが、その小さいほうと大きいほうは独立ではありません。</p>
      <p>独立かどうかを調べるには、積の規則が成り立たない値の組が一つあれば、独立でないと結論できます。独立であることを証明するには、規則がすべての組で成り立つか、変数の作り方、たとえば別々のサイコロや別々の人から導かれなければなりません。</p>`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "同時 PMF の断面を、尺度を合わせたもの",
  },
  {
    kicker: '5.3', title: "共分散と相関", sub: "二つの変数が一緒にどう動くか",
    body: `
      <p class="lede">X と Y の<b>共分散</b>は、二つがそろって平均より大きくなる傾向があるかどうかを測ります。</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>その大きさは単位に依存するので、<b>相関</b> Corr(X, Y) = Cov(X, Y)/(SD(X) SD(Y)) に尺度を合わせます。これは必ず −1 と 1 のあいだにあります。±1 になるのは、Y が X の厳密な一次関数のときだけです。</p>
      <p>二つのサイコロの小さいほうと大きいほうでは、L·H は二つのサイコロの積なので、E(LH) = 3.5² = ${f(M.ELH, 2)} です。したがって Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)} で、Var(L) = Var(H) = ${f(M.VL, 4)} なので、Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)} です。</p>
      <p>和の分散には共分散が必要です。</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>図の標準正規分布の組では、それは 2 + 2ρ で、右にある直線です。二人のきょうだいの身長が、それぞれ標準偏差 ${HT.sx} インチで、相関が ${HT.r} （仮の数値）なら、Var(X + Y) = ${M.VAR_SUM_HT}、Var(X − Y) = ${M.VAR_DIFF_HT} です。差のほうがばらつきが小さいのは、二人が一緒に動くからです。</p>
      <p>独立な変数の共分散は 0 ですが、逆は成り立ちません。Z ~ N(0, 1) なら、Cov(Z, Z²) = E(Z³) = 0 ですが、Z² は Z の関数です。</p>`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "点の雲と、和の分散",
  },
  {
    kicker: '5.4', title: "和と畳み込み", sub: "X + Y の分布",
    body: `
      <p class="lede">X と Y が独立なら、和 T = X + Y の分布は<b>畳み込み</b>です。<i>t</i> を <i>x</i> + (<i>t</i> − <i>x</i>) に分けるそれぞれの方法について、二つの確率を掛けて、足します。</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>独立な二つの Unif(0, 1) を考えます。組 (U<sub>1</sub>, U<sub>2</sub>) は単位正方形の上に一様に広がるので、P(T ≤ <i>t</i>) は、直線 <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i> より下にある正方形の面積です。<i>t</i> ≤ 1 のときは面積 <i>t</i>²/2 の三角形で、<i>t</i> ≥ 1 のときは角の一つを除いた全部で、1 − (2 − <i>t</i>)²/2 です。</p>
      <p>その導関数は<b>三角形</b>の密度で、1 で頂点に達します。平らな密度を二つ足すと、テントの形になります。P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)}、P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)} です。図では、直線が正方形の上を動き、その下にある赤い組が、右の面積に加わっていきます。</p>
      <p>独立なものどうしを足しても同じ族にとどまるものがあります。Pois(λ) + Pois(μ) は Pois(λ + μ)、Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) は Bin(<i>n</i> + <i>m</i>, <i>p</i>)、N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) は N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²) です。三つ目の一様乱数を足すと、テントは三つの二次式の部分でなめらかになり、足し続けると、形は正規分布に近づきます（第6章）。</p>`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "二つの一様乱数が三角形を作る",
  },
  {
    kicker: '5.5', title: "条件付き期待値", sub: "アダムの法則とイブの法則",
    body: `
      <p class="lede">E(Y | X) は、X が分かったときの Y の平均です。それ自体が確率変数で、X の関数です。それを X について平均すると、全体の平均に戻ります。<b>アダムの法則</b>、E(Y) = E(E(Y | X)) です。</p>
      <p>サイコロを一つ振って X とし、X 枚の公正なコインを投げます。Y を表の枚数とします。X = <i>x</i> が与えられると、Y は Bin(<i>x</i>, 1/2) なので、E(Y | X) = X/2 で、これが図の赤い印です。すると、</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>分散は二つに分かれます。<b>イブの法則</b>です。X の各値の中でのばらつきの平均と、値どうしのあいだの平均のばらつきを足したものです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 は二項分布の分散 <i>np</i>(1 − <i>p</i>) で、Var(X/2) = (35/12)/4 です。青い点はここまでの試行で、青い線はその平均で、点線の水準 ${f(M.E_Y, 2)} に向かって落ち着きます。</p>
      <p>全確率の公式で Y の PMF を求めても同じ答えになりますが、六項からなる和を七つ計算しなければなりません。いちばん知りたいことで条件付けるのが、平均への近道になることはよくあります。</p>`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "サイコロ一個、そしてその目の数のコイン",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "二つのサイコロの同様に確からしい 36 通りの結果を、小さいほうと大きいほうの数で分けたもの。", facts: () => [["L = H のマス", '6'], ["L < H のマス", '15']] },
  joint: { text: "L と H の同時 PMF。棒の合計は 1。", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "同時 PMF の一行：L = i の組。", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "H（大きいほうのサイコロ）の周辺 PMF：各列を足したもの。", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "L（小さいほうのサイコロ）の周辺 PMF：各行を足したもの。", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "L = i が与えられたときの H の条件付き PMF：断面を P(L = i) で割ったもの。合計は 1。", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "標準的な二変量正規分布の組の抽出：X = Z₁、Y = ρZ₁ + √(1 − ρ²) Z₂。", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["標本 r", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "直線 y = ρx。この組では E(Y | X = x) = ρx：回帰直線。", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ。正の相関は分散を増やし、負の相関は減らす。", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "独立な Unif(0, 1) の 400 組：U₁ + U₂ ≤ t なら赤。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["直線より下の割合", f(M.belowShare(t), 3)]]; } },
  tline: { text: "直線 u₁ + u₂ = t。その下にある正方形の面積が P(T ≤ t)。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["下側の面積", f(M.triCdf(t), 3)]]; } },
  tri: { text: "T = U₁ + U₂ の密度：t ≤ 1 では t、そのあとは 2 − t。", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "t までの三角形の下の面積：P(T ≤ t)。", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "各試行：サイコロを振り、その目の数だけコインを投げ、表を数える。", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["Y の平均", f(M.meanY(k), 3)]]; } },
  condmean: { text: "X = x が与えられると、Y は Bin(x, 1/2) で、平均は x/2。", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "E(Y) = E(X/2) = 1.75（アダムの法則による）。", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "ここまでの試行での、表の枚数の平均。", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "この試行：サイコロと、その目の数のコイン。赤いコインは表が出た。", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};

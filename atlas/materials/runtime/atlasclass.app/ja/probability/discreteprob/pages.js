// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: "第3章", title: "離散型確率変数", sub: "回数と、その期待値",
    body: `
      <p class="lede">1898年、統計学者ラディスラウス・フォン・ボルトキエヴィチは、プロイセン騎兵隊の兵士が馬に蹴られて死亡した数の表を発表しました。これは、稀な事象の法則のもっとも有名な例になりました。</p>
      <p>10 の軍団で 20 年間なので、軍団・年は ${M.CY} 個あります。そのうち ${K.years[0]} 個では誰も死亡せず、${K.years[1]} 個では 1 人、${K.years[2]} 個では 2 人、${K.years[3]} 個では 3 人、${K.years[4]} 個では 4 人が死亡しました。合計で ${M.TOTAL} 人の死亡で、1 軍団・年あたり ${f(M.LAMBDA)} 人です。</p>
      <p>図の赤い印は、平均 ${f(M.LAMBDA)} の<b>ポアソン分布</b>による予測です。平均という一つの数だけから計算したのに、青い棒とほぼ完全に一致します。${M.EXPECT.map(e => f(e, 1)).join(', ')} に対して ${K.years.join(', ')} です。</p>
      <p><b>確率変数</b>は、実験の各結果を数に変えます。たとえば、ある軍団・年の死者の数です。この章では、離散確率変数を PMF と CDF で記述し、繰り返し現れる名前の付いた分布（ベルヌーイ分布、二項分布、超幾何分布、幾何分布、負の二項分布、ポアソン分布）を学び、確率変数を要約する二つの数、<b>期待値</b>と<b>分散</b>を作ります。</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "馬に蹴られて死亡",
  },
  {
    kicker: '3.1', title: "確率変数、PMF、CDF", sub: "結果を数に変える",
    body: `
      <p class="lede"><b>確率変数</b> X は、標本空間から実数への関数です。取りうる値を <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, … と並べられるとき、<b>離散</b>であるといいます。</p>
      <p>サイコロを二つ振り、X をその和とします。結果 (3, 5) では X = 8 で、(2, 6)、(4, 4)、(5, 3)、(6, 2) もそうです。</p>
      <p>X の<b>確率質量関数</b>（PMF）は <i>p</i>(<i>x</i>) = P(X = <i>x</i>) です。負になることはなく、取りうる値すべてで足すと 1 になります。二つのサイコロの和では、同様に確からしい 36 通りの結果を数えると、</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p><b>累積分布関数</b>（CDF）は F(<i>x</i>) = P(X ≤ <i>x</i>) です。離散的な X では階段状になります。値と値の間は平らで、各値で <i>p</i>(<i>x</i>) だけ跳ね上がります。0 から 1 まで増え、減ることはありません。F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)} です。</p>
      <p>赤い点は、ここまでの振りで各和になった割合です。振りが積み重なると、棒に落ち着きます。PMF は、確率変数の値の長期的なパターンです。</p>
      <p>二つの確率変数が、等しくなくても同じ分布をもつことがあります。X を一つ目のサイコロ、Y を二つ目とすると、X と Y は同じ PMF をもちますが、X = Y になるのは 1/6 の確率だけです。</p>`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "二つのサイコロの和",
  },
  {
    kicker: '3.2', title: "ベルヌーイ分布と二項分布", sub: "n回の試行での成功回数を数える",
    body: `
      <p class="lede"><b>ベルヌーイ</b>確率変数は、確率 <i>p</i> で 1（成功）、そうでなければ 0 です。独立な Bernoulli(<i>p</i>) の試行を <i>n</i> 回足し合わせると、成功の回数は<b>二項分布</b>、X ~ Bin(<i>n</i>, <i>p</i>) に従います。</p>
      <p><i>k</i> 回の成功をもつ特定の列の確率は <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup> で、そのような列は C(<i>n</i>, <i>k</i>) 通りあります。</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>図は <i>n</i> = ${M.BIN.n} に固定し、<i>p</i> を ${M.BIN.pLo} から ${M.BIN.pHi} まで動かします。<i>p</i> が小さいと棒は 0 の近くに積み上がって右に偏り、<i>p</i> = 1/2 では左右対称になり、<i>p</i> が大きいと鏡像になります。赤いくさびは平均 <i>np</i> です（3.6 で証明）。</p>
      <p><b>例：当てずっぽう。</b>テストに、4 択の問題が ${G.n} 問あります。生徒がすべて当てずっぽうで答えると、X ~ Bin(${G.n}, ${G.p}) です。もっとも起こりやすい得点は ${G.n * G.p} で、P(X = 5) = ${f(M.GUESS_5, 3)} です。合格には ${G.pass} が必要です。</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>約 ${Math.round(1 / M.GUESS_PASS)} 回に 1 回です。X ~ Bin(<i>n</i>, <i>p</i>) なら、<i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>) です。失敗のほうを数えるのです。また、独立な Bin(<i>n</i>, <i>p</i>) と Bin(<i>m</i>, <i>p</i>) の和は Bin(<i>n</i> + <i>m</i>, <i>p</i>) になります。</p>`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "二十回の試行、p を動かす",
  },
  {
    kicker: '3.3', title: "超幾何分布", sub: "非復元抽出",
    body: `
      <p class="lede">壺に、<i>w</i> 個の白（ここでは赤）と <i>b</i> 個の黒の玉が入っています。元に戻さずに <i>n</i> 個を引き、すべての部分集合は同様に確からしいとします。引いた赤玉の個数 X は<b>超幾何分布</b>、X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>) に従います。</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>赤から <i>k</i> 個、黒から <i>n</i> − <i>k</i> 個を選び、<i>n</i> 個を選ぶすべての方法で割ります。図は、赤 ${U.w} 個と黒 ${U.b} 個から ${U.n} 個を、何度も引きます。</p>
      <p>引く操作は独立ではありません。赤玉を引くたびに、次も赤になる可能性は低くなります。したがって X は二項分布ではありませんが、平均は同じで、<i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)} です。非復元のほうがばらつきは小さく、分散は Bin(${U.n}, 0.4) の ${f(M.B_VAR, 3)} に対して ${f(M.H_VAR, 3)} です。</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["階級", ...M.BPMF.map(p => f(p, 3))]])}
      <p>壺が標本に比べて大きいとき、非復元抽出は復元抽出とほぼ同じになり、超幾何分布は二項分布に近づきます。数百万人から 1000 人を調べる世論調査を二項分布として扱えるのはそのためです。</p>
      <p><b>エース。</b>5 枚のポーカーの手札に含まれるエースの枚数は HGeom(4, 48, 5) に従います。P(エースなし) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)} なので、P(少なくとも一枚) = ${f(1 - M.ACES[0], 4)} です。同じ式は、再捕獲調査で標識のついた魚の数や、検査したロットの不良品の数も表します。</p>`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "壺から六個",
  },
  {
    kicker: '3.4', title: "幾何分布と負の二項分布", sub: "成功を待つ",
    body: `
      <p class="lede">独立な Bernoulli(<i>p</i>) の試行を続けます。<b>最初の成功の前の失敗の回数</b>は<b>幾何分布</b>、X ~ Geom(<i>p</i>) に従い、<i>k</i> = 0, 1, 2, … について P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i> です。</p>
      <p>本によっては、最初の成功までの試行の回数（成功の回を含む）を数えます。それは X + 1 で、平均は 1/<i>p</i> です。公式を使う前に、定義を確認してください。</p>
      <p><i>r</i> 回目の成功の前の失敗の回数は<b>負の二項分布</b>、X ~ NBin(<i>r</i>, <i>p</i>) に従います。最後の試行は <i>r</i> 回目の成功でなければならず、残りの <i>r</i> − 1 回の成功は、最初の <i>k</i> + <i>r</i> − 1 回の試行のどこにあってもかまいません。</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>図は <i>r</i> = ${NB.r}、<i>p</i> = ${NB.p} の場合です。各回は、三回目の成功までの試行を並べ、その X の値のところに玉を落とします。</p>
      <p>負の二項分布は、<i>r</i> 個の独立な幾何分布の和です。最初の成功の前の失敗、次に二回目の成功の前の失敗、というように続きます。それぞれの平均は (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)} なので、</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>無記憶性。</b>幾何分布では P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>) が成り立ちます。<i>j</i> 回失敗したあとに待つ時間は、最初と同じ分布をもちます。0, 1, 2, … 上の離散分布のなかで、この性質をもつのは幾何分布だけです。</p>`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "三回目の成功まで",
  },
  {
    kicker: '3.5', title: "ポアソン分布", sub: "多くの機会における稀な事象",
    body: `
      <p class="lede">次のとき X ~ Pois(λ) です。</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup> なので、これらの和は 1 になります。ポアソン分布の平均も分散も λ です。</p>
      <p><b>ポアソンの枠組み。</b>ある事象の機会が多く、それぞれは起こりにくく、互いにほぼ独立なとき、起こる回数は、λ を期待回数とするポアソン分布にほぼ従います。一時間に届くメール、1 ページの誤字、馬に蹴られた死者などです。</p>
      <p>図では、λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)} 人／軍団・年で、<i>k</i> 人が死亡する期待回数は ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>! です。</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["ポアソン", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>ポアソン分布であることの確認：データの分散は ${f(M.K_VAR, 3)} で、平均 ${f(M.LAMBDA)} に近くなっています。</p>
      <p><b>二項分布の近似。</b><i>n</i> が大きく <i>p</i> が小さいとき、Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>) です。<i>n</i> = ${M.APPROX.n}、<i>p</i> = ${M.APPROX.p} では、P(X = ${M.APPROX.k}) は、正確には ${f(M.APPROX_BIN, 4)}、ポアソン分布では ${f(M.APPROX_POIS, 4)} です。</p>
      <p><b>ふたたび誕生日。</b>23 人からは C(23, 2) = 253 組のペアができ、それぞれが確率 1/365 で一致するので、一致するペアの期待数は 253/365 = ${f(M.BDAY_L, 3)} です。ペアどうしは完全には独立ではありませんが、ポアソン分布からは P(一致なし) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup> となり、P(一致) ≈ ${f(M.BDAY_APPROX, 3)} になります。1.4 の正確な答えは ${f(M.BDAY_EXACT, 3)} です。</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "少数の法則",
  },
  {
    kicker: '3.6', title: "期待値と線形性", sub: "平均と、和が簡単な理由",
    body: `
      <p class="lede">離散確率変数 X の<b>期待値</b>は、その値を、それぞれの確率で重みを付けて平均したものです。</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>それは PMF のつり合いの点であり、X の独立なコピーを多数とったときの長期的な平均です。</p>
      <p><b>線形性。</b>任意の確率変数 X、Y と定数 <i>c</i> について、</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>これは X と Y が従属していても成り立ち、期待値についてもっとも役に立つ事実です。</p>
      <p><b>指示変数。</b>指示変数 I<sub>A</sub> は、A が起これば 1、起こらなければ 0 なので、E(I<sub>A</sub>) = P(A) です。個数の平均を求めるには、それを指示変数の和として書き、確率を足します。二項分布は <i>n</i> 個の Bernoulli(<i>p</i>) の指示変数の和なので、E(X) = <i>np</i> です。超幾何分布は、引くたびに一つある <i>n</i> 個の指示変数の和で、それぞれが赤になる確率は <i>w</i>/(<i>w</i> + <i>b</i>) です。したがって、平均は同じです。</p>
      <p><b>帽子預かり問題。</b>${M.HATS.n} 人が帽子を預け、帽子はランダムな順に返されます。I<sub><i>j</i></sub> を、<i>j</i> 番目の人が自分の帽子を受け取ることを表す指示変数とします。P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n} です。一致の数は ${M.HATS.n} 個の指示変数の和なので、</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>人数がいくつでも成り立ちます。指示変数は従属していますが（9 人が一致すれば、10 人目も一致する必要があります）、線形性はそれを気にしません。図の ${M.HATS.rounds} ラウンドの平均は ${f(M.meanSoFar(M.HATS.rounds - 1), 3)} です。</p>
      <p>23 人のなかの異なる誕生日の数の期待値は、一年の各日についての指示変数を使って、365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)} です。</p>`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "返される帽子",
  },
  {
    kicker: '3.7', title: "分散と LOTUS", sub: "平均から、平均してどれだけ離れているか",
    body: `
      <p class="lede">X の<b>分散</b>は、平均 μ = E(X) からの距離の二乗の期待値です。その平方根が<b>標準偏差</b>で、X と同じ単位をもちます。</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p><b>LOTUS</b>（無意識の統計学者の法則）は、<i>g</i>(X) の分布を求めずに E(<i>g</i>(X)) を求めます。それぞれの <i>g</i>(<i>x</i>) を P(X = <i>x</i>) で重み付けします。</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>サイコロ一個。</b>μ = 3.5 で、LOTUS により E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 です。したがって Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)}、σ ≈ ${f(M.D_SD, 3)} です。図では、各面が面積 (<i>x</i> − 3.5)<sup>2</sup> の正方形をもち、分散はそれらの面積の平均です。</p>
      <p><b>規則。</b>Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X)：平行移動では何も変わらず、<i>a</i> 倍すると距離は |<i>a</i>| 倍になります。期待値と違って、分散が足し算になるのは<b>独立</b>な変数だけで、Var(X + Y) = Var(X) + Var(Y) です。二つのサイコロの和の分散は 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)} です。</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>二項分布の分散は、<i>n</i> 個の独立なベルヌーイ分布の分散の和です。幾何分布の分散は、LOTUS と、微分した等比級数から求まります。</p>`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "二乗距離",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "二つのサイコロの和の PMF：各和になる 36 通りの結果の数を 36 で割ったもの。", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "ここまでの、各和になった振りの割合。", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["7 の割合", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "CDF、F(x) = P(X ≤ x)：0 から 1 まで上がる階段。", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "現在の p での、n = 20 の二項分布の PMF。", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["平均 np", f(20 * p, 2)]]; } },
  binmean: { text: "Bin(n, p) の平均は np。", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["分散 np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p、各試行で成功する確率。", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `赤玉 ${U.w} 個と黒玉 ${U.b} 個。一回引くごとに一個取り出すので、あとの引きは前の引きに左右される。`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["ここまでの赤玉", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "超幾何分布の PMF：元に戻さずに 6 個引いたうちの赤が k 個。", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "同じ平均をもつ二項分布：同じ引きを元に戻しながら行う場合。ばらつきはより大きい。", facts: () => [['mean', f(M.H_MU, 2)], ["分散、二項分布", f(M.B_VAR, 3)], ["分散、超幾何分布", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "負の二項分布の PMF：p = 0.4 で、3 回目の成功までの失敗の回数。", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "平均 r(1 − p)/p：(1 − p)/p ずつの三つの幾何分布の待ち時間。", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "三回目の成功までの試行の一回分。", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["ここまでの試行回数", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "ボルトキエヴィチのデータ：死者が 0、1、2、3、4 人だった軍団・年を、一つずつ明らかにする。", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "λ = 0.61 のポアソンモデルが、200 軍団・年について期待する値。", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "200 軍団・年、一つにつき一枚のタイル。", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "十人。それぞれが自分の帽子を待っている。", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "帽子がランダムな順に返される。赤：持ち主に戻った。", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "ここまでのラウンドでの、一致の平均個数。期待値は 1。", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "公正なサイコロ一個：各面の確率は 1/6。", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "平均 3.5：サイコロが出せない値。", facts: () => [['μ', '3.5']] },
  dsd: { text: "平均の両側に、標準偏差1つ分です。", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "各面に、一辺 |x − 3.5| の正方形。それぞれ 1/6 の重みで、その面積の平均が分散。", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};

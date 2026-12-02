// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, GB } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = seq => seq.map(v => v ? 'H' : 'T').join('');
const G = M.GAL, D = M.CARS, W = M.WHEEL, T = M.TXT, TS = M.TEST, P = M.PRIZE, FT = M.FT;
const MID = [4, 5, 6], P_MID = MID.reduce((s, k) => s + M.PMF[k], 0), N_MID = MID.reduce((s, k) => s + M.COUNTS[k], 0);
const L10 = M.LLN_AT;
const S4 = M.SIM4_TRIALS.slice(0, M.SIM4.show);

export const PAGES = [
  {
    kicker: "第4章", title: "確率と確率変数", sub: "偶然を数える",
    body: `
      <p class="lede">偶然は1回ごとには予測できませんが、長い目で見れば予測できます。確率は、その長期的な振る舞いを扱う数学です。</p>
      <p>図では、各ボールが ${G.n} 段のピンの間を落ちていきます。ピンごとに、左へ行くか右へ行くかは同じ確率です。だから、次のボールがどこに落ちるかは誰にも言えません。</p>
      <p>それでも ${G.balls} 個のボールは、予測できる形に積み重なります。赤い印は、ボールが落ちる前に計算した各ビンの期待される高さです。中央の3つのビンには、ボールの ${f(100 * P_MID, 1)}% が入るはずです。実際には ${G.balls} 個中 ${N_MID} 個、つまり ${f(100 * N_MID / G.balls, 1)}% が入りました。</p>
      <p>この章では、あるパターンがただの偶然かどうかを考え、シミュレーションで確率を推定し、確率を組み合わせる規則（余事象、「または」、「かつ」、条件付き確率、独立性）を作ります。続いて、結果を数に変えます。<b>確率変数</b>には、平均と標準偏差をもつ分布があり、これらは決まった方法で組み合わせられます。何度も出てくる分布は2つあります。<b>二項分布</b>（図の盤）と<b>幾何分布</b>です。</p>`,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "ガルトンボード",
  },
  {
    kicker: '4.1', title: "ランダムなパターンとそうでないパターン", sub: "ただの偶然？",
    body: `
      <p class="lede"><b>ランダムな過程</b>は、偶然によって結果を生み出します。連なりや固まりもその一部なので、ランダムなデータにパターンがあっても、意味があるとは限りません。</p>
      <p>図の一方の格子は、公正なコインを ${M.RUNS.n} 回投げた結果です。もう一方は、ランダムに見せようとして人が書いたものです。人は連なりを避けるので、それで見破られます。</p>
      ${tbl(['', "実際の試行", "作り物"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["H ↔ T の切り替え", M.REAL_SW, M.INV_SW], ["最長の連", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>公正なコインでは、1回投げるごとに、次が切り替わる確率は 1/2 です。だから切り替わりはおよそ ${(M.RUNS.n - 1) / 2} 回が普通です。作り物の列は ${M.INV_SW} 回、本物は ${M.REAL_SW} 回切り替わっています。</p>
      <p><b>偶然だけで、どのくらいの頻度でこうなるのでしょうか。</b>公正なコインを ${M.RUNS.n} 回投げるセットを ${M.RUNS.sims.toLocaleString('en-US')} 回シミュレーションしたところ（棒グラフ）、${f(100 * M.P_GE5, 0)}% で5回以上の連がありました。最長の連が ${M.INV_RUN.len} 以下だったのは ${f(100 * M.P_LE_INV, 1)}% だけです。裏が ${M.REAL_RUN.len} 回続くのは普通のことです。珍しいのは、作り物の列のほうです。</p>
      <p>つまり、バスケットボール選手の連続成功や、ある町での病気の集中は、それだけでは何の証拠にもなりません。まず、偶然だけでそのようなパターンがどのくらいの頻度で起こるかを考えましょう。この問いは、このコースの残りの部分にも通じています。</p>`,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "どれがランダム？",
  },
  {
    kicker: '4.2', title: "シミュレーションによる確率の推定", sub: "長期的な相対度数",
    body: `
      <p class="lede">ある結果の<b>確率</b>とは、非常に長い反復の中でその結果が起こる割合のことです。</p>
      <p><b>大数の法則。</b>偶然の過程を何度も繰り返すほど、ある結果の相対度数はその確率に近づきます。図の1回目の試行では、最初の ${L10[0].n} 回のうち6の目が ${L10[0].sixes} 回（${f(L10[0].prop, 3)}）、${L10[1].n} 回のうち ${L10[1].sixes} 回（${f(L10[1].prop, 3)}）、${L10[2].n} 回のうち ${L10[2].sixes} 回（${f(L10[2].prop, 3)}）でした。どの試行も初めはふらつきますが、やがて 1/6 ≈ ${f(1 / 6, 3)} の近くに落ち着きます。</p>
      <p>これは長期的な振る舞いについてだけの話です。サイコロには記憶がありません。6が出なかった後でも、6が出やすくなるわけではありません。初めのずれは修正されるのではなく、その後の多くの試行に埋もれていくのです。</p>
      <p><b>シミュレーション</b>は、偶然の過程を模倣して確率を推定します。</p>
      <p>1. 乱数を使って1回の試行をどう模倣するかを説明する。2. 何を記録するかを決める。3. 多数の試行を行う。4. 相対度数を推定値とする。</p>
      <p><b>例。</b>サイコロを4回振って、少なくとも1回6が出る確率はいくらでしょうか。1回の試行：1から6までの乱整数を4つ作り、それぞれを1回の目とします。どれかが6かどうかを記録します。最初の ${M.SIM4.show} 回の試行：</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["6の目？", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>${M.SIM4.trials} 回の試行のうち ${M.SIM4_HITS} 回で6が出たので、推定値は ${f(M.SIM4_HITS / M.SIM4.trials, 3)} です。正確な値（4.3）は 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)} です。試行を増やせば、平均して推定値はこの値に近づきます。乱数表を使うときは、1–6 を目に対応させ、0、7、8、9 は飛ばします。</p>`,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "割合は落ち着く",
  },
  {
    kicker: '4.3', title: "確率入門", sub: "標本空間、事象、余事象",
    body: `
      <p class="lede">偶然の過程の<b>標本空間</b> S は、起こりうるすべての結果の集合です。<b>事象</b>は結果の集合で、その確率は0から1までの数です。</p>
      <p>サイコロを2つ振ります。標本空間には 6 × 6 = 36 通りの結果があり、図ではタイル1枚ずつに対応します。どれも<b>同様に確からしい</b>結果です。結果が同様に確からしいとき、</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>事象 A「和が7」には、${M.SEVENS.length} 通りの結果（赤）があります：(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)。よって P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)} です。順序は重要で、(1, 6) と (6, 1) は別の結果です。</p>
      <p>どの事象でも 0 ≤ P(A) ≤ 1 で、P(S) = 1 です。S の中の何かは必ず起こります。確率0の事象は決して起こらず、確率1の事象は必ず起こります。</p>
      <p><b>余事象</b> A<sup>C</sup> は、A が起こらない事象です。A と A<sup>C</sup> は共通の結果をもたず、合わせると S を埋めるので、</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>「少なくとも1つ」は、余事象を使うと手早く求められます。P(少なくとも1つ6) = 1 − P(6が1つもない) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36 です。一番上の行と右端の列のタイルを数えると、${M.AT_LEAST_ONE6} 枚あります。</p>`,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "すべての結果",
  },
  {
    kicker: '4.4', title: "排反事象", sub: "同時に起こらない事象",
    body: `
      <p class="lede">2つの事象が同時には起こらないとき、それらは<b>互いに排反</b>（背反）であるといいます。P(A ∩ B) = 0 です。</p>
      <p>記号について：A ∩ B（「A かつ B」）は両方が起こる事象、A ∪ B（「A または B」）は少なくとも一方が起こる事象です。<b>ベン図</b>では、長方形が標本空間で、ここでは面積を縮尺どおりに描いています。各領域の面積がその確率です。</p>
      <p>献血者の ABO 式血液型は、次の4つのどれかです。</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>「A型」と「B型」は互いに排反です。両方である人はいません（AB型は独立した別の型です）。2つの円は重ならないので、面積はそのまま足し算になります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>図のダーツはランダムに落ちるので、ある領域に落ちる割合はその面積に近づきます。A または B に入る割合は ${f(M.P_A_OR_B)} に近づきます。残りの O または AB の確率は ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)} です。</p>
      <p>このように確率を足せるのは、事象が互いに排反のときだけです。重なる場合は、重なりが2回数えられてしまいます（4.6）。</p>`,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "重なりなし",
  },
  {
    kicker: '4.5', title: "条件付き確率", sub: "Bが起きたときのAの確率",
    body: `
      <p class="lede"><b>条件付き確率</b> P(A | B) は、B が起こったという条件のもとで A が起こる確率です。B がわかると、標本空間は B に縮みます。</p>
      <p>ある調査で、${M.TOT} 人のドライバーに、過去1か月に運転中にメッセージを送ったことがあるかを尋ねました。</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>ドライバーを1人ランダムに選びます。T を「送った」、Y を「16–24歳」とします。P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)} です。ところが、そのドライバーが16–24歳だとわかっているなら、その行だけを数えます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>右の図は、それぞれの行を別々に示しています。若いドライバーでは ${f(M.P_T_GIVEN_Y)} が送っていて、年上のドライバーでは ${f(M.P_T_GIVEN_O)} です。</p>
      <p><b>順序が大切です。</b>P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)} です。送ったドライバーのうち、${f(100 * M.P_Y_GIVEN_T, 1)}% が若者でした。分子は同じで、分母は「条件として与えられたもの」になります。</p>
      <p>定義を変形すると<b>乗法定理</b> P(A ∩ B) = P(B) · P(A | B) になります。P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT} です。</p>`,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "行を条件として",
  },
  {
    kicker: '4.5', title: "樹形図", sub: "枝に沿って掛け、枝をまたいで足す",
    body: `
      <p class="lede">偶然の過程がいくつかの段階で起こるとき、<b>樹形図</b>は各段階の結果を枝として表します。ある経路の確率は、それに沿った確率の積です。</p>
      <p>集団の ${f(100 * TS.prev, 0)}% がある病気をもっています。スクリーニング検査は、病気のある人の ${f(100 * TS.sens, 0)}% で陽性になり、病気のない人の ${f(100 * TS.fpr, 0)}% でも陽性になります。2段目の枝は条件付き確率で、${TS.sens} は P(+ | 病気) です。</p>
      ${tbl(['path', 'probability', "1000人あたり"], [["疾患あり、+", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["疾患あり、−", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["疾患なし、+", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["疾患なし、−", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>陽性になる経路は2つあります。これらは互いに排反なので、確率は足せます。P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)} です。</p>
      <p>ある人が陽性でした。その人が病気（C）である確率はいくらでしょうか。</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>約 ${f(100 * M.P_D_POS, 0)}% にすぎません。1000人のうち、真の陽性は ${M.NAT[0]} 人、偽の陽性は ${M.NAT[2]} 人です。病気はまれなので、多数の健康な人の中の少数の誤りが、患者の数を上回るのです。図では ${M.TREE.tokens} 人をランダムに樹形図へ送ります。赤と青の葉に注目してください。</p>`,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "スクリーニング検査",
  },
  {
    kicker: '4.6', title: "独立事象と和事象", sub: "加法定理と、一方がわかっても他方について何もわからないとき",
    body: `
      <p class="lede">一方が起こったと知っても、もう一方の確率が変わらないとき、事象 A と B は<b>独立</b>であるといいます：P(A | B) = P(A)。</p>
      <p>ある学校では、生徒の ${f(100 * M.COURSE.S, 0)}% が AP Statistics (S) を、${f(100 * M.COURSE.B, 0)}% が AP Biology (B) を履修し、${f(100 * M.COURSE.SB, 0)}% が両方を履修しています。2つの円は重なっています。</p>
      <p><b>加法定理。</b> P(S) と P(B) を足すと、重なり（赤）を2回数えてしまうので、1回分を引きます：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>したがって、どちらも履修していない生徒は ${f(M.P_NEITHER)} です。互いに排反な事象では P(A ∩ B) = 0 となり、この定理は 4.4 の式になります。</p>
      <p><b>独立性の確認。</b> P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)} ですが、P(S) = ${f(M.COURSE.S)} です。生物を履修していると分かると、統計を履修している確率は上がるので、S と B は独立ではありません。別の形でも確かめられます。独立なら P(S ∩ B) は P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)} に等しいはずですが、実際は ${f(M.COURSE.SB)} です。</p>
      <p>独立な事象に限り、乗法定理は P(A ∩ B) = P(A) · P(B) となります。2つの別々のさいころは独立です：P(両方とも6) = 1/6 × 1/6 = 1/36。</p>
      <p>この2つの考え方を混同しないでください。確率が正の排反事象は、決して独立ではありません。一方が起これば、もう一方の確率は 0 になるからです。4.5 では、P(メールした | 16–24) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(メールした) = ${f(M.P_T, 3)} なので、メールの利用と年齢層は独立ではありません。</p>`,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "二重に数えた",
  },
  {
    kicker: '4.7', title: "確率変数と確率分布", sub: "結果を数で表す",
    body: `
      <p class="lede"><b>確率変数</b>は、偶然に左右される試行の結果に応じて数値をとります。その<b>確率分布</b>は、とりうる値とその確率を表します。</p>
      <p>X を、ある町で無作為に選んだ世帯が所有する車の台数とします。X は<b>離散型</b>で、とびとびの値をとります。</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>正しい分布では、どの確率も 0 以上 1 以下で、合計は 1 になります。図の棒は P(X = <i>x</i>) です。黒い階段は<b>累積</b>確率 P(X ≤ <i>x</i>) で、左から棒を足したものです。</p>
      <p>言葉づかいに注意して読みましょう：</p>
      <p>P(X ≥ 2)、「2台以上」：${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)}、または 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}。<br>P(X > 2)、「2台より多い」：${f(1 - M.CUM[2])}、2 は含みません。<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}。</p>
      <p>赤い点は無作為に選んだ世帯で、これまでの各値の割合を示します。抽出が増えるにつれ、棒に近づいていきます。これも大数の法則です。確率分布とは、値が長期的に示すパターンなのです。</p>`,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X：1世帯あたりの車の台数",
  },
  {
    kicker: '4.8', title: "確率変数の平均と標準偏差", sub: "つり合いの点と、そこからの典型的な距離",
    body: `
      <p class="lede">確率変数の<b>平均</b>（期待値）μ<sub>X</sub> は、長期的な平均の値です。<b>標準偏差</b> σ<sub>X</sub> は、その値が平均から離れる典型的な距離です。</p>
      <p>各値に、その確率で重みをつけます：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>平均はヒストグラムの<b>つり合いの点</b>（赤いくさび）です。X がとりうる値である必要はありません。車を ${f(M.MU_X)} 台もつ世帯はありません。</p>
      <p><b>文脈の中で。</b>「多くの世帯を無作為に選ぶと、1世帯あたりの車の台数の平均はおよそ ${f(M.MU_X)} 台になる。」「無作為に選んだ世帯の車の台数は、平均 ${f(M.MU_X)} から、典型的には約 ${f(M.SD_X)} 台ばらつく。」</p>
      <p>分散は σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)} です。近道の式でも同じ値になります：Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}。</p>
      <p>軸の下の黒いボールは、これまでに選んだすべての世帯の平均です。ふらふら動いたあと、μ に落ち着きます。平均についての大数の法則です。</p>`,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "つり合いの点",
  },
  {
    kicker: '4.9', title: "確率変数の組み合わせ", sub: "一次変換：Y = a + bX",
    body: `
      <p class="lede">確率変数に定数を足すと、平均だけがずれ、ばらつきは変わりません。定数を掛けると、平均もばらつきも定数倍になります。</p>
      <p>ルーレットを1回まわします。止まった数 X の分布は次のとおりです：</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W}、σ<sub>X</sub> = ${M.SD_W} です。参加費は $${-W.a} で、賞金は出た数の $${W.b} 倍です。純利得は Y = ${W.b}X − ${-W.a} ドルです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>図では2段階で考えます。${W.b} を掛けると、棒の間隔が ${W.b} 倍に広がり、平均も標準偏差も3倍になります。${-W.a} を引くと、すべての棒が ${-W.a} だけ下にずれ、平均は動きますが、ばらつきは変わりません。どちらの操作でも棒の高さは変わらないので、形は同じままです。</p>
      <p><b>文脈の中で。</b> 何回も遊ぶと、1回あたり平均 $${f(-M.MU_G, 0)} の損になります。お金が増えるのは X ≥ 3 のときだけで、P(Y > 0) = ${f(M.P_WIN, 1)} です。</p>
      <p>分散は <i>b</i><sup>2</sup> 倍になります：σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}。定数を足すと中心（平均、中央値、四分位数）が変わり、定数を掛けると中心とすべてのばらつきの指標（標準偏差、四分位範囲、範囲）が変わります。</p>`,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "拡大してから平行移動",
  },
  {
    kicker: '4.9', title: "確率変数の和と差", sub: "平均は足せる。独立なら分散も足せる",
    body: `
      <p class="lede">和の平均は、平均の和です。変数が独立なら、和の分散も差の分散も、分散の和になります。</p>
      <p>ルーレット（前のページの X）をまわし、公正なさいころ（Y、平均 ${M.MU_D}、標準偏差 ${f(M.SD_D, 3)}）を振ります。まわすことと振ることは独立です。合計 T = X + Y の分布は赤で示され、すべての結果の組を足して求めます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>標準偏差は足せません：${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)} は大きすぎます。標準偏差は直角三角形の辺のように組み合わさります（図の右側）。</p>
      <p><b>差。</b> D = Y − X の平均は ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)} で、分散はやはり σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub> なので、σ<sub>D</sub> = ${f(M.SD_DF, 3)} です。ランダムな量を引くと、ばらつきは増えます。減ることはありません。</p>
      <p>平均の規則は、どんな確率変数でも成り立ちます。分散の規則には<b>独立性</b>が必要です。また、2回のルーレット X<sub>1</sub> + X<sub>2</sub> は 2X と同じではありません。その標準偏差は √2 σ<sub>X</sub> ですが、2X の標準偏差は 2σ<sub>X</sub> です。</p>
      <p><b>正規分布する変数。</b> 独立な正規確率変数の和や差は正規分布に従います。リレーの2区間にかかる時間（分）が N(${M.RUNW.mu1}, ${M.RUNW.sd1}) と N(${M.RUNW.mu2}, ${M.RUNW.sd2}) とします。合計は N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)}) で、√(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)} です。P(合計 < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}。</p>`,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "ルーレットとサイコロ",
  },
  {
    kicker: '4.10', title: "二項分布の入門", sub: "n回の試行での成功回数を数える",
    body: `
      <p class="lede"><b>二項確率変数</b>は、決まった回数の独立な試行のうち、成功の回数を数えます。各試行の成功確率は同じです。</p>
      <p>4つの条件（<b>BINS</b>）を確かめます：<b>B</b>inary（二値）：各試行は成功か失敗。<b>I</b>ndependent（独立）：試行は独立。決まった試行回数 <b>N</b>umber：<i>n</i>。<b>S</b>ame（同一）：どの試行でも成功確率 <i>p</i> が同じ。</p>
      <p>ボードでは、各くぎが1回の試行で、「右」が成功です：<i>n</i> = ${G.n}、<i>p</i> = ${G.p}。X は右に進んだ回数で、ボールが入る箱の番号です。箱 ${M.GK} に入るには、${G.n} 本のくぎのうち ${M.GK} 本で右に進む必要があります。そのような経路の確率はそれぞれ (1/2)<sup>${G.n}</sup> で、経路は C(${G.n}, ${M.GK}) = ${M.PATHS_K} 通りあります：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>箱 ${M.GK} には、ボールの ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)} が入るはずですが、実際は ${M.COUNTS[M.GK]} でした。</p>
      <p><b>文脈の中で。</b> ある選手はフリースローを ${f(100 * FT.p, 0)}% の確率で決め、${FT.n} 本打ちます。これらは独立とみなします。決めた本数 X は、<i>n</i> = ${FT.n}、<i>p</i> = ${FT.p} の二項分布に従います。</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}。<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}：「少なくとも」は余事象の累積確率を使います。</p>
      <p>二項分布ではない例：カードを戻さずに引く場合（試行が独立でない）、最初に表が出るまでの投げた回数を数える場合（<i>n</i> が決まっていない。これは 4.12）。</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "ボール1個につき10回の試行",
  },
  {
    kicker: '4.11', title: "二項分布のパラメータ", sub: "μ = np, σ = √(np(1 − p))",
    body: `      <p class="lede">二項分布は、2つのパラメータ <i>n</i> と <i>p</i> で決まります。平均と標準偏差は、この2つから求められます。</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>このボードでは、μ = ${G.n}(${G.p}) = ${M.MU_B}、σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)} です。平均から 1σ 以内にある階級 ${MID.join(', ')} に、確率の ${f(M.IN_1SD, 3)} が入ります。</p>
      <p>これは 4.9 の規則がそのままはたらいた結果です。X は ${G.n} 回の独立な試行の和で、各試行は確率 <i>p</i> で 1、それ以外は 0 をとります。1回の試行の平均は <i>p</i>、分散は <i>p</i>(1 − <i>p</i>) です。平均は足し算でき、分散も足し算できます。</p>
      <p><b>文脈の中で。</b>フリースローでは、μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)}、σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)} です。「${FT.n} 本のフリースローを何セットも繰り返すと、平均して ${f(M.FT_MU, 0)} 本成功する。成功数は ${f(M.FT_MU, 0)} から、おおよそ ${f(M.FT_SD, 2)} 程度ばらつく。」</p>
      <p><b>分布の形。</b><i>p</i> = 0.5 のとき、分布は左右対称です。<i>p</i> が 0 や 1 に近いと分布は歪みますが、<i>n</i> が大きくなるほど歪みは小さくなります。<i>np</i> ≥ 10 かつ <i>n</i>(1 − <i>p</i>) ≥ 10 のとき、分布は正規分布に近くなります。これは単元5で使います。</p>
      <p><b>10%条件。</b>非復元抽出では、試行が従属になります。標本が母集団の 10% 以下なら、従属性はわずかで、二項モデルはそのまま使えます。</p>`,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "中心と散らばり",
  },
  {
    kicker: '4.12', title: "幾何分布", sub: "最初の成功までの試行",
    body: `      <p class="lede"><b>幾何確率変数</b>は、成功確率が毎回同じ独立な試行で、最初の成功までの試行回数（成功した回を含む）を数えます。</p>
      <p>あるシリアルのブランドは、箱の ${f(100 * P.p, 0)}% に景品を入れています。景品が出るまで箱を1つずつ開け、開けた箱の数を X とします。試行回数は決まっていないので、X は二項分布に従いません。<i>x</i> 回目で初めて成功する（<i>x</i> = 1, 2, 3, …）には、最初の <i>x</i> − 1 回がすべて失敗でなければなりません。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>棒の高さは前の棒の ${f(1 - P.p, 1)} 倍になるので、分布は常に右に裾を引き、最も起こりやすい値は常に 1 です。</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(最初の ${M.G_K} 個に景品なし) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}。<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}：最初の5個の箱がすべて外れの場合です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>文脈の中で。</b>「これを何度も繰り返すと、景品を見つけるのに平均して ${f(M.MU_GE, 0)} 個の箱を開けることになる。」図では試行を次々に再生します。赤い箱が出るまで箱が開き、そのあとボールがその回の X を示します。</p>`,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "最初の賞品が出るまで",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `公正なコインを投げた結果を、各行に沿って読みます。黒は表、白は裏です。`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `実際の投げ方で最も長い連続は、裏が ${M.REAL_RUN.len} 回続いたものです。シミュレーションでは、公正なコインを50回投げるセットの ${f(100 * M.P_GE_REAL, 0)}% で、これ以上長い連続が出ます。`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `人が書いた「コイン投げ」。切り替わりが多すぎて、連続は${M.INV_RUN.len}（青）より長くなりません。本物のコインはこんなにきれいではありません。`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["最長の連", `${M.INV_RUN.len}`]] },
  simruns: { text: `公正なコインを50回投げるシミュレーション ${M.RUNS.sims.toLocaleString('en-US')} セットそれぞれの最長連続です。線は、実際の列（赤）と作った列（青）を示します。`, facts: () => [["最長の連 ≥ 5", f(M.P_GE5, 3)], [`最長連続 ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "1回目の試行で、各回のサイコロを振った後の6の出た割合です。初めは1回で大きく動きますが、後になるとほとんど動きません。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "ほかの3回分のサイコロの試行です。初めはそれぞれ別々にふらつきますが、どれも 1/6 に近づきます。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "6が出る確率、1/6 です。長期的な割合はここに落ち着きますが、短い試行がそうなるとは限りません。", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "1回目の試行で、ここまでに各目が出た割合（振った回数に対する割合）です。6つとも 1/6 に向かいます。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "和が 7 になる6つの結果です。36通りはどれも同様に確からしいので、P(和が 7) = 6/36 です。", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "余事象：和が 7 にならないすべての結果です。", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "2つのサイコロを1回振ると、36通りの結果のどれかにランダムに落ちます。何回も振ると、そのうち 1/6 が 7 になります。", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["これまでの7の回数", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "1人の献血者の標本空間です。その面積が確率 1 を表し、ダーツはその中のどこにでもランダムに当たります。", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["Aに含まれる", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["Bに含まれる", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "A型とB型です。2つの円は面積を共有しません。献血者は両方にはなれないので、P(A ∩ B) = 0、P(A ∪ B) = P(A) + P(B) です。", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "1人の生徒の標本空間です。ダーツは当たった場所で色分けされています。青は S のみ、黒は B のみ、赤は両方です。", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["両方に含まれる", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics（青）と AP Biology（灰色）です。面積は縮尺どおりに描かれています。", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "両方を履修している生徒です。P(S) + P(B) では二重に数えるので、加法定理では P(S ∩ B) を1回引きます。", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `分割表の度数です。${M.TOT} 人のドライバーを、年齢層（軸に沿って）と、メッセージを打ったか（青）打っていないか（灰色）で分けています。`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "16～24歳の行だけを、割合で表したものです。ドライバーが16～24歳であると分かっているとき、標本空間はこの120人だけです。", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "もう一方の行だけを表したものです。ドライバーが25歳以上であると分かっている場合です。", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "各枝には確率があり、第2段階の枝の確率は、その前の枝を条件とする条件付き確率です。経路に沿って掛け算します。", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "検査が陽性で終わる2つの葉です。真陽性（赤）と偽陽性（青）です。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["真陽性", `${c[0]}`], ["偽陽性", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "検査が陰性で終わる2つの葉です。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["疾患あり、−", `${c[1]}`], ["疾患なし、−", `${c[3]}`]]; } },
  people: { text: "人を1人ずつ樹形図に送り、各枝をその確率でランダムに選びます。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "X の確率分布です。値ごとに棒が1本あり、高さがその確率です。高さの合計は 1 です。", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "累積確率 P(X ≤ x) です。各棒の高さずつ上がって、最後に 1 になる階段状のグラフです。", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "無作為に選んだ世帯で、ここまでの車の台数ごとの割合です。抽出が重なるにつれて、点は棒に近づきます。", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`${D.x[i]} の割合`, f(v, 3)])]; } },
  balance: { text: "平均は釣り合いの点です。ヒストグラムはくさびの上で釣り合います。ボールは、ここまでの抽出の平均です。", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["抽出値の平均", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "平均の両側に、標準偏差1つ分です。", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "変換前の X、回した数です。値は 1 から 4 です。", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "変換後の同じ棒です。3倍すると広がり、7を引くとずれます。棒の高さは変わりません。", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["現在の平均", f(M.morph(M.MU_W, ph))], ["現在のSD", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X：ルーレット", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y：公正なサイコロ。各面の確率は1/6。", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "X + Y の分布です。24通りの（ルーレット、サイコロ）の組すべてから、各合計になる組の確率を足して求めます。", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "分散は足し算できるので、標準偏差は直角三角形の2辺と斜辺になります。", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "1回のプレイです。ルーレット、サイコロ、その合計を、それぞれの分布の上に示します。", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `${G.n} 段のピンです。各段でボールは確率 ${G.p} で右に進み、それまでの動きとは無関係です。つまり ${G.n} 回の独立な試行です。`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "各ボールの入るビンが X、つまり右に進んだ回数です。1個のボールは予測できませんが、積み重なった全体は予測できます。", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `各ビンの期待個数：${G.balls} × P(X = k) です。積み重なった玉は、これらのまわりに散らばります。`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `n = ${G.n}、p = ${G.p} の二項分布：P(X = k) = C(${G.n}, k)(0.5)¹⁰ です。`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK})：ピンを通る同様に確からしい ${2 ** G.n} 通りの経路のうち、${M.PATHS_K} 通りがビン ${M.GK} に終わります。`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "平均 np（赤）と、その両側に標準偏差1つ分です。", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `p = ${P.p} のとき P(X = x) = (1 − p)^(x−1) p です。各棒は前の棒の ${1 - P.p} 倍で、小さくなりながら限りなく続きます。`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "平均 1/p：何度も繰り返したときの、最初の景品が出るまでに開ける箱の平均の数です。", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "1回分の試行：最初の景品が出るまで、箱を順に開けます。（15個を超える試行は図から省いています。）", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["開けた箱の数", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};

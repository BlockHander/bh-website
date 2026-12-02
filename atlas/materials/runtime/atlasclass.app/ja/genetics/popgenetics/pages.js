// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "第7章", title: "集団遺伝学と量的遺伝学", sub: "集団の中の遺伝子と、連続的に変化する形質",
    body: `
      <p class="lede">メンデルは、1回に1つの交配を追いました。集団遺伝学は、集団の中にある遺伝子のコピーすべてを追い、その頻度が世代から世代へ変わる原因を問います。</p>
      <p>頻度を変える力は4つあります。突然変異、移住、自然選択、遺伝的浮動です。ハーディとワインベルグは、これらがなければ頻度は変わらないことを示しました。この章では、対立遺伝子を数え、この釣り合いを検定し、続いて近親交配、選択、浮動を1つずつ加え、最後に、多数の遺伝子と環境が一緒に決める身長のような形質を扱います。</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "遺伝子型から対立遺伝子へ",
  },
  {
    kicker: '7.1', title: "対立遺伝子頻度", sub: "コピーを数える",
    body: `
      <p class="lede">遺伝学でいう<b>集団</b>は、互いに交配する個体の集まりです。その<b>遺伝子プール</b>は、集団がもつすべての対立遺伝子です。MN式血液型は数えるのに向いています。<i>M</i> と <i>N</i> の対立遺伝子は共優性なので、すべての遺伝子型を直接読み取れるからです。</p>
      <table class="data">
        <tr><th>遺伝子型</th><th>人数</th><th>遺伝子型頻度</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>この仮想の標本には ${M.N_PEOPLE.toLocaleString('en-US')} 人がいて、対立遺伝子は ${(2 * M.N_PEOPLE).toLocaleString('en-US')} 個あります。<i>MM</i> の人は <i>M</i> を2つ、<i>MN</i> の人は1つもちます：</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>言い換えると、p は <i>MM</i> の頻度に <i>MN</i> の頻度の半分を足したものです。図では、1人ずつが2つの半分をもつ棒で、半分は対立遺伝子1つに対応します。そのあと、半分を対立遺伝子ごとに並べ替えます。配偶子は対立遺伝子を1つずつ運ぶので、次の世代に伝わるのは対立遺伝子頻度です。</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "対立遺伝子を数える",
  },
  {
    kicker: '7.2', title: "ハーディ・ワインベルグの法則", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">1908年、G. H. ハーディとヴィルヘルム・ワインベルグは、それぞれ、任意交配のもとでは対立遺伝子頻度はひとりでには変わらず、遺伝子型頻度は1世代のうちに一定の割合に落ち着くことを示しました。</p>
      <p>配偶子がランダムに出会うなら、<i>A</i> の卵が <i>A</i> の精子と出会う確率は p × p です。したがって遺伝子型は、<b>p²</b> の <i>AA</i>、<b>2pq</b> の <i>Aa</i>、<b>q²</b> の <i>aa</i> となり、これらがつくる <i>A</i> をもつ配偶子は p² + pq = p で、もとに戻ります。これは、集団が大きく、交配が任意で、突然変異、移住、選択がない場合に成り立ちます。仮定が1つ崩れるごとに頻度を変える力がはたらくので、この法則は基準になるのです。</p>
      <p>図は、3つの割合を p に対してプロットしています。ヘテロ接合体は p = ½ のとき最も多くなります。対立遺伝子がまれなとき、そのコピーのほとんどはヘテロ接合体の中にあります。嚢胞性線維症は、北ヨーロッパ系の人の出生約 ${M.CF.births.toLocaleString('en-US')} 人に1人に見られ、q² = 1/${M.CF.births.toLocaleString('en-US')}、q = ${M.CF_Q} なので、保因者は 2pq = ${pct(M.CF_CARRIER)}、約 ${Math.round(1 / M.CF_CARRIER)} 人に1人です。保因者は発症者の約 ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} 倍です。</p>
      <p><b>X連鎖遺伝子。</b>男性はXを1本しかもたないので、発症する男性の割合は q そのものです。赤緑色覚異常は、ヨーロッパ系の男性の約 ${pct(M.XL.q, 0)} に見られます。女性は2コピー必要なので、発症するのは約 q² = ${pct(M.XL.q ** 2, 2)} です。</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "p に対する遺伝子型頻度",
  },
  {
    kicker: '7.3', title: "ハーディ・ワインベルグの検定", sub: "χ²検定、自由度1",
    body: `
      <p class="lede">標本はハーディ・ワインベルグの割合に合っているでしょうか。標本から p を推定し、期待数を計算して、χ² で比べます。</p>
      <table class="data">
        <tr><th>遺伝子型</th><th>観察値</th><th>期待値</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)} です。クラスは3つですが、自由度は 3 − 1 − 1 = ${M.DF} です。1つは、数の合計が N にならなければならないために、もう1つは、同じデータから p を推定したために失われます。自由度1の5%臨界値は ${M.CRIT} なので、標本は適合しています。</p>
      <p>適合が悪いのは、仮定が崩れていることを示します。ヘテロ接合体が少なすぎるのは、近親交配か、頻度の異なる集団を混ぜた標本（<b>ワールンド効果</b>）を示唆します。一方のホモ接合体が少なすぎるのは、標本を取る前にそれに対する選択がはたらいたことを意味する場合があります。</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "観察値と期待値",
  },
  {
    kicker: '7.4', title: "近親交配", sub: "血縁者どうしの交配",
    body: `
      <p class="lede">血縁者は共通の祖先から受け継いだ対立遺伝子を共有しているので、その子はホモ接合になりやすくなります。<b>近交係数</b> F は、ある遺伝子座で個体の2つの対立遺伝子が、同祖である、つまり1つの祖先の対立遺伝子のコピーである確率です。</p>
      <p>F を求めるには、一方の親から共通の祖先までさかのぼり、他方の親へ下る輪を、それぞれたどります。輪の上にいる人（子は数えない）が n 人なら、1つの対立遺伝子が輪をぐるりと伝わる確率は (½)<sup>n</sup> です。いとこどうしでは、各輪に ${M.LOOP} 人がいて、祖父母が2人います：</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>（共通の祖先自身が近親交配の産物なら、各項に 1 + F<sub>A</sub> を掛けます。）近親交配は、対立遺伝子頻度を変えずに、遺伝子型をヘテロ接合体からホモ接合体へ移します：</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>q = ${M.INB.q} の劣性対立遺伝子では、無作為な夫婦の子が <i>aa</i> である確率は ${M.pAA(M.INB.q, 0).toFixed(4)}、いとこ婚の子では ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)} で、約 ${M.INB_RATIO.toFixed(1)} 倍です。対立遺伝子がまれなほど、この比は大きくなります。そのため、まれな劣性の疾患は、血縁者の子に不釣り合いに多く現れます。それに伴う適応度の低下が<b>近交弱勢</b>です。自家受精では、ヘテロ接合体が世代ごとに半分になります。</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "2つの輪、F = 1/16",
  },
  {
    kicker: '7.5', title: "自然選択", sub: "適応度と q の変化",
    body: `
      <p class="lede">遺伝子型の<b>適応度</b> w は、次の世代への相対的な貢献です。<i>AA</i>、<i>Aa</i>、<i>aa</i> の適応度が w<sub>AA</sub>、w<sub>Aa</sub>、w<sub>aa</sub> のとき、1世代の選択で次のようになります。</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>劣性致死</b>（w<sub>aa</sub> = 0）は、q<sub>t</sub> = q₀/(1 + tq₀) で減少します。${M.LETHAL.q0} から始めると、10世代後には ${M.qLethal(10).toFixed(3)} ですが、q が半分になるには 1/q 世代かかるので、まれな対立遺伝子はヘテロ接合体の中に隠れ、非常にゆっくり減ります。対照的に、優性致死は1世代で消えます。まれな有害対立遺伝子は、新しい突然変異と選択の釣り合いで残り、劣性ではおよそ q̂ = √(μ/s) です。μ = 10<sup>−6</sup> で致死なら ${M.Q_MUTSEL} です。</p>
      <p><b>ヘテロ接合体優位</b>（超優性）は、両方の対立遺伝子を保ちます。適応度が 1 − s、1、1 − t のとき、q は q̂ = s/(s + t) に落ち着きます。図では s = ${M.HETADV.s}、t = ${M.HETADV.t}、q̂ = ${M.Q_HAT} です。教科書に載る例は鎌状赤血球です。マラリアのある地域では、<i>Hb<sup>A</sup>Hb<sup>S</sup></i> の保因者は重いマラリアから守られ、<i>Hb<sup>S</sup>Hb<sup>S</sup></i> の人は鎌状赤血球症になるので、<i>Hb<sup>S</sup></i> 対立遺伝子は高い頻度で残ります。</p>
      <p><b>移住</b>（遺伝子流動）は、集団を混ぜ合わせます。各世代の割合 m が、頻度 Q の集団から来るなら、q′ = (1 − m)q + mQ で、差は世代ごとに 1 − m 倍に縮みます。</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "2種類の選択",
  },
  {
    kicker: '7.6', title: "遺伝的浮動", sub: "小さな集団での偶然",
    body: `
      <p class="lede">各世代の対立遺伝子は、前の世代の標本です。小さな集団では、標本が大きくずれることがあり、頻度はランダムにさまよいます。これが<b>遺伝的浮動</b>です。</p>
      <p>図では、${M.DRIFT.N} 個体（それぞれ対立遺伝子 ${2 * M.DRIFT.N} 個）からなる ${M.DRIFT.pops} 個の集団を、すべて p = ${M.DRIFT.p0} から始めて、${M.DRIFT.gens} 世代走らせます。それぞれは、対立遺伝子が<b>固定</b>（p = 1）されるか<b>消失</b>（p = 0）するまで浮動し、そのあとは何も変わりません。最後には、${M.FIXED} 個が固定、${M.LOST} 個が消失、${M.DRIFT.pops - M.FIXED - M.LOST} 個がまだ分離しています。集団どうしは分かれていき、それぞれが変異を失いますが、それらの平均は ${M.DRIFT.p0} 付近にとどまります。対立遺伝子が最終的に固定される確率は、現在の頻度に等しいのです。新しい中立の突然変異は 1/(2N) から始まるので、ほぼ確実に失われます。まれに固定されるものは、約 4N 世代かかります。</p>
      <p>重要なのは<b>有効集団サイズ</b> N<sub>e</sub> で、頭数より小さいのが普通です。繁殖する雄と雌の数が等しくないとき、N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>) です。雄 ${M.NE_EX.m} 個体と雌 ${M.NE_EX.f} 個体なら N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)} で、${M.NE_EX.m + M.NE_EX.f} ではありません。</p>
      <p><b>創始者効果</b>は、少数の個体が新しい集団を始めるときの浮動です。まれな劣性の小人症であるエリス・ファン・クレフェルド症候群は、少数の創始者の子孫であるペンシルベニア州ランカスター郡のオールド・オーダー・アーミッシュで、はるかに多く見られます。<b>ボトルネック</b>は個体数の激減です。キタゾウアザラシは、1890年代に狩猟で約20頭にまで減り、今日の大きな集団には遺伝的変異がほとんどありません。</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "浮動する10個の集団",
  },
  {
    kicker: '7.7', title: "量的形質", sub: "多数の遺伝子、遺伝率、選択への反応",
    body: `
      <p class="lede">身長、収量、血圧は連続的に変化します。これらは<b>量的</b>（多遺伝子）形質で、効果の小さな多数の遺伝子と環境が関わります。</p>
      <p>1909年、ヘルマン・ニルソン＝エーレは、赤と白のコムギを交配しました。粒の色は、対立遺伝子が加算的にはたらく3つの遺伝子に従いました。そうした遺伝子が n 個あると、F₂ には ${M.classes(3)} = 2n + 1 の色のクラスができ、両端はそれぞれ (¼)<sup>n</sup> = 1/${1 / M.extreme(3)} です。遺伝子が増え、環境によるばらつきが加わると、クラスはぼやけて釣り鐘形の曲線になります。</p>
      <p>形質の分散は、V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub> と分かれ、V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub>（相加、優性、相互作用）です。<b>広義の遺伝率</b>は H² = V<sub>G</sub>/V<sub>P</sub>、<b>狭義の遺伝率</b> h² = V<sub>A</sub>/V<sub>P</sub> は、子を親に似させる部分です。これは血縁者の類似から、たとえば双子では h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>) と推定されます。遺伝率は、ある環境にあるひとつの集団についての値です。2つの集団がなぜ違うのかについては、何も語りません。</p>
      <p>育種家は、次の式で<b>選択への反応</b>を予測します。</p>
      <p class="eq">R = h²S</p>
      <p>S は選択差で、選ばれた親の平均が集団の平均をどれだけ上回るかを表します。図（仮想）では、集団の平均が ${M.QT.mean}、上位 ${Math.round(M.SHARE * 100)}% を交配させて、その平均が ${M.QT.sel} なので、S = ${M.S_DIFF} です。h² = ${M.QT.h2} なら、子の平均は ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP} になります。こうした形質の背後にある遺伝子は、連鎖地図づくりによる<b>QTL</b>（量的形質遺伝子座）として、またヒトではゲノムワイド関連解析（8.5）によって見つけられます。</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "標本の人々を、数に応じた大きさの棒で表したもの：MM、MN、NN。棒の2つの半分が2つの対立遺伝子。", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "同じ対立遺伝子を並べ替えたもの：M（赤）とN（青）。", facts: () => [['M', `${2 * M.N_PEOPLE} 中 ${2 * M.MN.MM + M.MN.MN}、p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}、q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "ハーディ・ワインベルグ平衡でのホモ接合体：p² と q²。", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "ヘテロ接合体 2pq：p = ½ のとき最大の ½。", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "標本の遺伝子型の観察数。", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "標本自身の p からハーディ・ワインベルグが予測する数。", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)}（df ${M.DF}）`]] },
  family: { text: "いとこ婚：いとこの親どうしが兄と妹（または姉と弟）。", facts: () => [["その子の F", '1/16']] },
  loopA: { text: "祖父を通っていとこからいとこへの1本の経路：5人なので (½)⁵。", facts: () => [["輪の上の人数", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "祖母を通る2つ目の経路：同じく (½)⁵。", facts: () => [["輪の上の人数", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "劣性致死の対立遺伝子：aa は繁殖しないが、保因者が隠し持つ。", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "ヘテロ接合体優位で保たれる対立遺伝子。まれな状態から平衡点まで上がる。", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "各線は1つの集団の対立遺伝子頻度：固定で終われば赤、消失なら青、まだ分離しているなら灰色。", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["まだ分離している", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "10個の集団の平均。浮動は平均を動かさない。", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "集団の形質：釣り鐘形の曲線。", facts: () => [['mean', `${M.QT.mean}`], ["標準偏差", `${M.QT.sd}`]] },
  selected: { text: "交配のために選ばれた親：しきい値より上のすべて。", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["それらの平均", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "その子：親の有利さの h² 分だけずれる。", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};

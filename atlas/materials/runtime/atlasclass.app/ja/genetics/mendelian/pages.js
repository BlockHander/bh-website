// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: "第1章", title: "メンデル遺伝", sub: "分離、独立、確率",
    body: `
      <p class="lede">遺伝子は対になって存在し、親は対の一方をランダムに子へ渡します。この章のほとんどは、この一文と確率の法則から導かれます。</p>
      <p>グレゴール・メンデルは、庭のエンドウを使ってこのしくみを解き明かしました。結果は1866年に発表されましたが、1900年にユーゴー・ド・フリース、カール・コレンス、エーリヒ・フォン・チェルマクの3人の植物学者が同じ規則性を見いだすまで、注目されませんでした。</p>
      <p>この章は、1つの遺伝子、2つの遺伝子、そして任意の数の遺伝子の順に進み、交配の結果を予測する方法と、予測を計数値と照らして検定する方法を示します。続いて、対立遺伝子が混ざり合ったり、個体を死なせたり、互いを隠したりする遺伝子と、家系図から遺伝を読み取る方法を扱います。</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "分離の法則", sub: "両親から1つずつ対立遺伝子を受け継ぐ",
    body: `
      <p class="lede">メンデルは、丸い種子の純系のエンドウとしわのある種子の純系のエンドウを交配しました。F<sub>1</sub>の種子はすべて丸でした。F<sub>1</sub>を自家受精させると、F<sub>2</sub>はおよそ 3 丸 : 1 しわになりました。彼が調べた7つの形質すべてで、同じ結果が得られました：</p>
      <table class="data">
        <tr><th>形質</th><th>優性</th><th>劣性</th><th>比</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>7つ全体</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>彼の説明はこうです。各個体は、現在<b>遺伝子</b>と呼ばれる遺伝的な因子を2コピーもち、2つのコピーは異なることがあります。その異なる型が<b>対立遺伝子</b>で、<i>R</i>（丸）と <i>r</i>（しわ）がその例です。1個体がもつ2つの対立遺伝子は、別々の配偶子へ<b>分離</b>するので、<i>Rr</i> の個体は <i>R</i> と <i>r</i> の配偶子を同数つくります。配偶子はランダムに組み合わさります。</p>
      <p>図の升目は<b>パネットスクエア</b>です。側面に卵、上部に精子を並べ、各マスが等しい確率で起こる受精を表します。遺伝子型は 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i> になります。<i>R</i> は<b>優性</b>なので、<i>RR</i> と <i>Rr</i> は見た目が同じで、表現型は 3 : 1 になります。</p>
      <p>丸い種子は <i>RR</i> か <i>Rr</i> のどちらかです。劣性ホモの <i>rr</i> との<b>検定交雑</b>で、両者を区別できます。<i>RR</i> × <i>rr</i> ではすべて丸、<i>Rr</i> × <i>rr</i> では 1 丸 : 1 しわになります。</p>
      <p>物理的な基盤は減数分裂です。2つの対立遺伝子は相同染色体の対の2本にそれぞれ乗っていて、減数分裂Iで別々の配偶子へ移ります。</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "一遺伝子雑種の交配",
  },
  {
    kicker: '1.2', title: "独立の法則", sub: "枝分かれ法",
    body: `
      <p class="lede">別々の染色体上にある遺伝子は、独立に分配されます。配偶子が一方の遺伝子のどの対立遺伝子を受け取るかは、もう一方のどの対立遺伝子を受け取るかについて何も語りません。</p>
      <p>したがって、2つの遺伝子の交配は、1つの遺伝子の交配が2つ同時に起こっているのと同じで、確率は掛け算になります。<i>Aa Bb</i> × <i>Aa Bb</i> では、P(<i>A</i>_) = 3/4、P(<i>B</i>_) = 3/4 なので、</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>となり、4つの表現型は 9 : 3 : 3 : 1 の比で現れます。図はこれを<b>枝分かれ図</b>で描いています。遺伝子ごとに1回分かれ、各枝にその確率を割り当て、先端の確率は経路に沿った積になります。</p>
      <p>この方法は、パネットスクエアでは扱いきれない場合にも使えます。3つの遺伝子 <i>Aa Bb Cc</i> × <i>Aa Bb Cc</i> では：</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>両親ともヘテロ接合の遺伝子の数</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>配偶子の種類</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>子の遺伝子型</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>表現型（完全優性）</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>パネットスクエアのマス</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>必要なのは2つの規則だけです。<b>積の法則</b>：独立な事象では、P(A and B) = P(A) P(B)。<b>和の法則</b>：互いに排反な事象では、P(A or B) = P(A) + P(B)。<i>Aa</i> × <i>Aa</i> からヘテロ接合体が生まれる確率は 1/4 + 1/4 = 1/2 です。卵から <i>A</i>、精子から <i>a</i>、またはその逆だからです。</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "確率は枝に沿って掛け合わされる",
  },
  {
    kicker: '1.3', title: "二項分布", sub: "家族の中の何人か",
    body: `
      <p class="lede">劣性の病気の保因者である2人の親では、子が発症する確率は1人あたり 1/4 で、子ごとに独立です。4人の子のうちちょうど2人が発症する確率はいくらでしょうか。</p>
      <p>ある1つの順序、たとえば発症、発症、非発症、非発症となる確率は (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256 です。ただし、発症する2人は4人のうちのどの2人でもよく、そうした順序は C(4, 2) = 6 通りあり、互いに排反です：</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>一般に、独立な <i>n</i> 回の試行がそれぞれ確率 <i>p</i> で成功するとき、</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>4人中の発症者数</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>確率（/256）</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>5つの確率の合計は1です。最も起こりやすい家族は、「期待される」4 × 1/4 = 1 の発症者が1人の家族ではありません：比は多数の場合を表すもので、4人家族は小さな数だからです。</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "4人家族の発症者数別の確率",
  },
  {
    kicker: '1.4', title: "比を検定する", sub: "カイ二乗適合度検定",
    body: `
      <p class="lede">計数値が比とぴったり一致することはありません。<b>カイ二乗検定</b>は、そのずれが偶然と見なせるほど小さいかどうかを調べます。</p>
      <p>メンデルの二遺伝子雑種のF<sub>2</sub>は ${M.NTOT} 個の種子でした。帰無仮説は、遺伝子が独立に分配されるというもので、各クラスは 9 : 3 : 3 : 1 になるはずです。クラスの期待値は、${M.NTOT} にその割合を掛けたものです：</p>
      <table class="data">
        <tr><th>クラス</th><th>観察値 <i>o</i></th><th>期待値 <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>クラスは4つなので、<b>自由度</b> = 4 − 1 = ${M.DF} です。<i>p</i> = 0.05 における df = 3 の臨界値は ${M.CRIT[3]} です。ここでは χ² がそれをはるかに下回り（<i>p</i> ≈ ${f(M.P_VALUE)}）、独立の法則は棄却されません。</p>
      <p>注意点が2つあります。検定で使うのは<b>計数値</b>で、百分率は使いません。同じ百分率でも、種子の数が多いほうが強い証拠になるからです。また、すべての期待値がおよそ5以上であることが必要です。</p>
      <p>χ² が大きければデータが合っていないことを意味しますが、その理由まではわかりません。連鎖した遺伝子（第2章）、致死対立遺伝子、種子の死に方の偏りなどが、どれも値を押し上げます。</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "観察値と期待値",
  },
  {
    kicker: '1.5', title: "優性とその例外", sub: "混ざる、両方が現れる、死ぬ",
    body: `
      <p class="lede">優性は、2つの対立遺伝子が表現型に及ぼす効果の関係であって、対立遺伝子そのものの性質ではありません。メンデルの7つの形質は、たまたま完全優性を示すものでした。</p>
      <p><b>不完全優性：</b>ヘテロ接合体は中間になります。赤いキンギョソウ（<i>C</i><sup>R</sup><i>C</i><sup>R</sup>）と白いもの（<i>C</i><sup>W</sup><i>C</i><sup>W</sup>）を交配するとピンクになり、ピンク × ピンクでは 1 赤 : 2 ピンク : 1 白になります。すべての遺伝子型で見た目が異なるので、表現型の比は遺伝子型の比と同じです。<i>C</i><sup>R</sup> が1つだと、2つの場合の半分の色素しかつくられません。</p>
      <p><b>共優性：</b>ヘテロ接合体は両方の形質を示します。ABO式血液型では、<i>I</i><sup>A</sup> と <i>I</i><sup>B</sup> がそれぞれ独自の糖を赤血球につけるので、<i>I</i><sup>A</sup><i>I</i><sup>B</sup> はAB型となり、どちらも <i>i</i> に対して優性です。3つの対立遺伝子から遺伝子型は ${M.genotypeCount(3)} 通り、表現型は ${M.ABO.phenotypes} 通り（A、B、AB、O）できます。1つの遺伝子に <i>n</i> 個の対立遺伝子があれば、遺伝子型は <i>n</i>(<i>n</i> + 1)/2 通りです。</p>
      <p><b>致死対立遺伝子：</b>1905年、リュシアン・キュエノは、黄色いマウスどうしを交配すると、黄色とそれ以外の子が 2 : 1 で生まれ、3 : 1 にはならず、黄色の純系もできないことを発見しました。黄色の対立遺伝子 <i>A</i><sup>Y</sup>（図では <i>Y</i> と表記）は、毛色については優性ですが、致死については劣性です。<i>YY</i> の胚は死ぬので、<i>YY</i> になるはずだった 1/4 が失われます。</p>
      <p>これらはどれも比を変えますが、いずれもメンデル遺伝の範囲内です。対立遺伝子はこれまでどおり分離し、現れる表現型だけが違うのです。</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "ピンクのキンギョソウと、いなくなったマウス",
  },
  {
    kicker: '1.6', title: "上位性", sub: "ある遺伝子が別の遺伝子を隠す",
    body: `
      <p class="lede">2つの遺伝子が1つの経路ではたらくとき、一方がもう一方の効果を隠すことがあります。これが<b>上位性</b>で、二遺伝子雑種の16個の升目を、より少ないクラスに振り分けます。</p>
      <p>図では、<i>Aa Bb</i> × <i>Aa Bb</i> の16個の升目は変わりません。変わるのは、遺伝子型を表現型に変える規則だけです。</p>
      <table class="data">
        <tr><th>相互作用</th><th>例</th><th>比</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>劣性上位：</b>ラブラドール・レトリーバーでは、<i>B</i>（黒）は <i>b</i>（チョコレート）に対して優性ですが、<i>ee</i> の犬は毛に濃い色素を入れられず、<i>B</i> 遺伝子が何であっても黄色になります。3の <i>B</i>_<i>ee</i> と1の <i>bbee</i> が合わさって 9 : 3 : 4 になります。</p>
      <p><b>重複劣性上位：</b>2つの遺伝子がそれぞれ、紫色の色素へ至る1つの経路の酵素をつくります。どちらか一方が劣性ホモになると経路が断たれるので、紫になるのは <i>C</i>_<i>P</i>_ だけで、9 : 7 になります。ベイトソンとパネットは、白いスイートピー2株を交配して、紫色のF<sub>1</sub>を得ました。親ごとに壊れている段階が違っていたからです。</p>
      <p><b>優性上位：</b>ペポカボチャでは、優性の <i>W</i> があれば、もう一方の遺伝子に関係なく果実は白になります。<i>ww</i> の個体では、<i>Y</i>_ は黄、<i>yy</i> は緑で、12 : 3 : 1 になります。</p>
      <p>変形した比は、経路を探る手がかりです。9 : 7 は、一列に並んだ2つの段階のどちらが失敗してもよいことを示しています。</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "16個の升目と4つの比",
  },
  {
    kicker: '1.7', title: "家系図", sub: "家族から遺伝を読み取る",
    body: `
      <p class="lede">ヒトでは交配を計画できないので、遺伝学者は家族の<b>家系図</b>を読み取ります。男性は四角、女性は丸、発症者は塗りつぶした記号で表し、世代はローマ数字で表します。</p>
      <table class="data">
        <tr><th>様式</th><th>特徴</th></tr>
        <tr><td>常染色体劣性</td><td>発症していない両親から発症した子が生まれる。世代をとばす。男女で同じ</td></tr>
        <tr><td>常染色体優性</td><td>発症者には必ず発症した親がいる。発症した親の子の約半数が発症する</td></tr>
        <tr><td>X連鎖劣性</td><td>ほとんどが男性で、発症していない母親を介してつながる。父から息子へは伝わらない</td></tr>
        <tr><td>X連鎖優性</td><td>発症した父は、すべての娘に伝え、息子には伝えない</td></tr>
      </table>
      <p>図では、II-1 は両親が発症していないのに発症しています。この形質は劣性で、両親はともに <i>Aa</i> です。姉妹のII-2 は発症していないので、<i>aa</i> ではありません。残る等確率の3つの場合 <i>AA</i>、<i>Aa</i>、<i>aA</i> のうち、2つは保因者です：</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>彼女のパートナーは保因者であることがわかっています。2人の子が発症するには、彼女が保因者で、2人とも <i>a</i> を伝える必要があります：</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>実際の家系では、さらに2つの点が重要です。<b>浸透度</b>は、ある遺伝子型をもつ人のうち、そもそも表現型を示す人の割合です。浸透度80%の優性対立遺伝子は、世代をとばしたように見えることがあります。<b>発現度</b>は、表現型を示す人での現れ方の強さです。</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "常染色体劣性遺伝の系図",
  },
];

export const PLATES = {
  monoGametes: { text: "Rr の植物がつくる配偶子。側面に卵、上部に精子を並べ、半分は R（赤、優性）、半分は r（白）をもつ。", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "各マスは等しい確率で起こる1回の受精：卵から1つ、精子から1つの対立遺伝子。", facts: s => [['filled', `${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} / 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "子：RR と Rr の種子は丸、rr はしわ。", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["メンデル", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "遺伝子ごとに1回分かれる。A の分岐は 3/4 A_ と 1/4 aa に分かれ、それぞれの枝がさらに B について、独立に同じように分かれる。", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "別々の染色体上の遺伝子"]] },
  leaves: { text: "各先端の確率は、経路に沿った積（16分の1単位）。", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "子4人のうち k 人が発症する確率（各自が確率 1/4 で発症する場合）。", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "4人中ちょうど2人：どの順序でも確率は (1/4)²(3/4)² = 9/256 で、6通りの順序がグラフの上で次々に切り替わる。", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "メンデルが数えた4つの種子クラスの計数値。図の進行に合わせて数え上げる。", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "同じ数の種子について、9 : 3 : 3 : 1 が予測する値。", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "χ² は計数値とともに大きくなる。p = 0.05、df = 3 の臨界値と同じ縮尺で描かれている。", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["これまでの χ²", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["最終的な χ²", f(M.CHI2, 3)], ["棄却限界値", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "赤 × 白のキンギョソウのF₂。ピンクのヘテロ接合体は色素が半分で、遺伝子型ごとに色が異なる。", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Yy × Yy のマウス。4分の1の YY は胚で死ぬので、生まれる子は 2 黄 : 1 黄以外になる。", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["生まれた黄色", '2/3'], ["生まれた黄色以外", '1/3']] },
  epiGrid: { text: "二遺伝子雑種の16通りの遺伝子型。これは変わらず、それを表現型に振り分ける規則が変わる。", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "現在の規則で、16個の升目のうち各表現型に入る数。", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "発症していない両親から発症した息子：両親とも保因者でなければならないので、この形質は劣性。", facts: () => [["I-1, I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA または Aa"]] },
  pedRisk: { text: "その子が aa である確率：II-2 が保因者（2/3）で、両親がともに a を伝える（1/4）必要がある。", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};

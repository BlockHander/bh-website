// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.POP, O = M.OUT, I95 = M.CI95, I99 = M.CI99;
const ts = I95.ts.toFixed(3), ts99 = I99.ts.toFixed(3);
const R = Math.sqrt(O.r2 / 100);
const iv = I => `(${f(I.lo, 3)}, ${f(I.hi, 3)})`;
const maxRes = Math.max(...M.RES.map(Math.abs));

export const PAGES = [
  {
    kicker: "第9章", title: "傾きの推測", sub: "その傾向は本物か？",
    body: `
      <p class="lede">最小二乗直線は1つの標本を表します。推測では、その直線が母集団全体の直線について何を語るかを考えます。</p>
      <p>先生が生徒 ${P.n} 人を無作為に選び、テストのための勉強時間と得点を記録します。全体としては、時間が長いほど得点は高くなっています。でも、この傾向は本物でしょうか。それともこれほど小さな標本でも偶然に現れるのでしょうか。</p>
      <p>この図では、答えがわかっている母集団をつくります。黒い線は<b>母回帰直線</b>で、各勉強時間での平均得点を表します。各 <i>x</i> で、得点は直線のまわりに正規分布します（青い曲線）。各生徒の得点は、その勉強時間での曲線から抽出されます。</p>
      <p>赤い線は標本にあてはめた直線で、傾きは <i>b</i> = ${f(O.b, 3)}、母集団の傾きは β = ${P.beta} です。実際には β はわからず、手もとにあるのは <i>b</i> だけです。</p>
      <p>この章では、モデルを示し、<i>b</i> が標本ごとにどうばらつくかを見て、条件を確認し、β の<b>信頼区間</b>をつくり、β = 0 かどうかを<b>検定</b>し、コンピューター出力から読み取り、最後にこの科目のすべての手法から適切なものを選びます。</p>`,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "母集団の直線と1つの標本",
  },
  {
    kicker: '9.1', title: "母集団の回帰モデル", sub: "どの x でも y は正規分布",
    body: `
      <p class="lede">傾きの推測では、次のモデルを仮定します。各 <i>x</i> の値で、応答 <i>y</i> は正規分布し、中心は一本の直線上にあり、ばらつきは同じです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>、<b>β</b>、<b>σ</b> は母数です。母回帰直線の切片と傾き、そしてその直線のまわりの <i>y</i> の標準偏差で、どの <i>x</i> でも同じです。標本からは、それぞれを統計量で推定します。</p>
      <table class="data">
        <tr><th>母数</th><th>統計量</th><th>図の中では</th></tr>
        <tr><td>α（切片）</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β（傾き）</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ（直線まわりの標準偏差）</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub>（<i>x</i> での <i>y</i> の平均）</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β は、学校全体の生徒について、勉強時間が1時間増えるごとの得点の<b>平均</b>の変化です。ここでは β = ${P.beta} で、${M.BELLS[1]} 時間の平均は ${M.mu(M.BELLS[1])}、${M.BELLS[2]} 時間では ${M.mu(M.BELLS[2])} です。</p>
      <p><i>s</i> は残差から σ を推定したものです。先に2つの数（<i>a</i> と <i>b</i>）を推定したので、<i>n</i> − 2 で割ります。</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>この章のどの検定にも共通する問いは、点は本当に直線上に並んでいるのか、それとも β が 0 でも <i>b</i> のような傾きが偶然現れるのか、ということです。</p>`,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "どの x でも正規分布で、σ は同じ",
  },
  {
    kicker: '9.1', title: "標本の傾きはばらつく", sub: "b の標本分布",
    body: `
      <p class="lede">同じ母集団から別の標本をとると、別の直線、別の傾きになります。起こりうるすべての標本の傾きが作る分布が <b><i>b</i> の標本分布</b>です。</p>
      <p>この図では、同じ ${P.n} 個の勉強時間はそのままに、新しい得点を ${M.NFAN} 回抽出します。あてはめた各直線（赤、のち灰色）は真の直線のまわりで少しずつ違う傾きになり、各傾きがドットプロットに落ちます。</p>
      <p>モデルが成り立つとき、<i>b</i> の標本分布は正規分布で、中心は β（<i>b</i> は<b>不偏</b>推定量）、標準偏差は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>ここで σ<sub><i>x</i></sub> は <i>x</i> の値の標準偏差（<i>n</i> で割ったもの）です。${M.NFAN} 個の傾きの平均は ${f(M.FAN_MEAN, 2)}、標準偏差は ${f(M.FAN_SD, 2)} で、${P.beta} と ${f(M.SIGMA_B, 2)} に近い値です。</p>
      <p><b><i>b</i> のばらつきが小さくなる条件：</b>直線まわりの散らばりが小さい（σ が小さい）、<i>x</i> の広がりが大きい（σ<sub><i>x</i></sub> が大きい）、標本が大きい、の3つです。<i>x</i> の値を広げるほうが、集めるより直線をしっかり定められます。</p>
      <p>σ はわからないので <i>s</i> で置き換え、σ<sub><i>x</i></sub>√<i>n</i> を <i>s<sub>x</sub></i>√(<i>n</i> − 1) で置き換えます。これが傾きの<b>標準誤差</b>で、これで標準化すると自由度 <i>n</i> − 2 の <i>t</i> 分布になります。</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>`,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "標本ごとに傾きがある",
  },
  {
    kicker: '9.2', title: "推測の条件", sub: "LINER：線形・独立・正規・等分散・無作為",
    body: `
      <p class="lede">区間も検定も、モデルがあてはまるときにだけ信頼できます。計算の前に、データで5つの条件を確認します。</p>
      <table class="data">
        <tr><th>条件</th><th>確認方法</th></tr>
        <tr><td><b>L</b>inear（線形）</td><td>散布図がおおよそ直線的で、残差プロットに曲がりがない</td></tr>
        <tr><td><b>I</b>ndependent（独立）</td><td>非復元抽出なら <i>n</i> ≤ 母集団の 10%</td></tr>
        <tr><td><b>N</b>ormal（正規）</td><td>残差のヒストグラムまたはドットプロットに、強い歪みや外れ値がない</td></tr>
        <tr><td><b>E</b>qual SD（等分散）</td><td>残差プロットが扇形でなく、どの <i>x</i> でも散らばりが同じ</td></tr>
        <tr><td><b>R</b>andom（無作為）</td><td>無作為標本、または無作為化実験</td></tr>
      </table>
      <p>${P.n} 人の生徒について見ると、残差プロット（中央）は 0 のまわりの模様のない帯で、曲がりも扇形もないので、線形と等分散の条件は満たされています。残差のヒストグラム（右）は山が1つで強い歪みはなく、最大の残差は ${f(maxRes, 1)}、約 ${f(maxRes / O.s, 1)} <i>s</i> で、極端な外れ値ではありません。生徒は無作為標本で、${P.n} ≤ 学校の生徒 ${M.SCHOOL} 人の 10% です。</p>
      <p><b>よくある間違い。</b>正規性は <i>x</i> や <i>y</i> ではなく<b>残差</b>で確認します。ここでは、歪んだ残差プロットを許す「<i>n</i> ≥ 30」の規則はありません。残差プロットが曲がっていれば、傾きは適切な要約ではありません。どんな区間でも直せません。</p>`,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "残差：曲がりも扇形もなし",
  },
  {
    kicker: '9.2', title: "回帰の出力を読む", sub: "Coef、SE Coef、T、P、S、R-Sq",
    body: `
      <p class="lede">ソフトウェアは回帰の結果を標準的な表で出力します。この章で必要な数はすべてその中にあります。</p>
      ${M.OUTPUT}
      <p><b>Coef（係数）。</b>Constant の行が切片 <i>a</i>、説明変数の名前の行が傾き <i>b</i> です。</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p>Hours の <b>SE Coef</b> は <i>SE<sub>b</sub></i> = ${f(O.seB, 3)} です。<b>T</b> = Coef/SE Coef = ${O.t} は、H<sub>0</sub>: β = 0 の検定統計量です。<b>P</b> = ${O.p.toFixed(3)} はその両側P値です。</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}：実際の得点は、予測得点から typically 約 ${f(O.s, 1)} 点ずれます。<b>R-Sq</b> = <i>r</i><sup>2</sup>：得点の変動の ${O.r2}% は、勉強時間による線形モデルで説明されます。したがって <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)} で、傾きと同じく正です。</p>
      <p><b>傾きの解釈：</b>勉強時間が1時間増えるごとに、予測得点は約 ${f(O.b, 3)} 点上がります。</p>
      <p><b>よくある間違い。</b>Constant の行の T と P は α = 0 の検定で、調べる価値がほとんどありません。S は <i>SE<sub>b</sub></i> ではありません。R-Sq(adj) はこの科目では必要ありません。</p>`,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "出力から求める回帰直線",
  },
  {
    kicker: '9.2', title: "傾きの信頼区間", sub: "<i>b</i> ± <i>t</i>*·<i>SE<sub>b</sub></i>、自由度 <i>n</i> − 2",
    body: `
      <p class="lede">β の信頼区間は、標本の傾きに誤差の範囲（許容誤差）を加減したものです。</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>計算する。</b><i>n</i> = ${P.n}、df = ${M.DF}、信頼度95%のとき <i>t</i>* = ${ts} です。出力から：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>結論。</b>この学校の生徒について、テストの得点と勉強時間の関係を表す母集団の回帰直線の傾きは、${f(I95.lo, 3)} から ${f(I95.hi, 3)} までの区間に含まれると95%の確信をもって言えます。つまり、勉強時間が1時間増えるごとに、平均点は ${f(I95.lo, 2)} 点から ${f(I95.hi, 2)} 点の間で上がります。</p>
      <p><b>信頼度</b>は手法についてのものです。標本を繰り返し取ると、この方法で作った区間のうち約95%が β を含みます。右の図では、${M.NSTACK} 個の標本のうち ${M.NSTACK} 個中 ${M.NSTACK - M.MISSES} 個の区間が含んでいます。ある1つの区間は、β を含むか含まないかのどちらかです。</p>
      <p>図では信頼度を80%から99%まで動かします。信頼度が高いほど <i>t</i>* は大きくなり、区間は広くなります。99%では <i>t</i>* = ${ts99} で、区間は ${iv(I99)} です。</p>
      <p>完全な解答では、手順（傾きの <i>t</i> 区間）を示し、条件を確認し、計算を行い、文脈に沿って結論を述べます。</p>`,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "β の区間",
  },
  {
    kicker: '9.3', title: "区間で主張を正当化する", sub: "主張された傾きは、もっともらしい値に含まれるか",
    body: `
      <p class="lede">信頼区間の内側の値は、β のもっともらしい値です。区間の外にある主張値は、その主張に反する証拠になります。</p>
      <p><b>関係はあるか。</b>β = 0 なら、勉強時間が変わっても平均点は変わりません。つまり直線的な関係はありません。0 は95%区間 ${iv(I95)} に含まれず、区間内の値はすべて正です。したがって、β > 0 という説得力のある証拠があります。母集団では、勉強時間が長いほど平均点が高くなります。</p>
      <p>99%では区間は ${iv(I99)} です。0 を含むので、この水準では 0 がもっともらしく、関係がないとは言い切れません。</p>
      <p><b>ある主張。</b>ある塾は、勉強を1時間増やすごとに平均 ${M.CLAIM} 点上がると言っています。${M.CLAIM} は両方の区間より上にあるので、この主張に反する説得力のある証拠があります。真の傾きはもっと小さいようです。</p>
      <p><i>C</i>% 区間と、有意水準 α = 1 − <i>C</i> の両側検定は一致します。β<sub>0</sub> が区間の外にあるときに限り、検定は β = β<sub>0</sub> を棄却します。区間はさらに、傾きがどのくらい大きいかももっともらしい範囲で示します。</p>
      <p><b>よくある間違い。</b>区間の内側の値は、もっともらしいだけで、証明されたわけではありません。「0 が区間に入っているから関係はない」は誤りです。また、「β が区間に入っている確率は95%」も誤りです。β は固定された値で、95%は手法が β を捉える割合です。</p>`,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "0 はありうるか？主張はどうか？",
  },
  {
    kicker: '9.4', title: "傾きの検定を設定する", sub: "H<sub>0</sub>: β = 0。対立仮説は、示したい内容で立てる",
    body: `
      <p class="lede">傾きの有意性検定は、標本の傾きが仮説の値（通常は 0）から離れすぎていて、偶然とは言えないかどうかを調べます。</p>
      <p><b>仮説</b>は母集団の傾き β についてのもので、<i>b</i> についてではありません：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>: β = 0 は、直線的な関係がないこと、つまり <i>y</i> の平均がどの <i>x</i> でも同じであることを表します。β は文脈の中で定義します。「この学校の全生徒について、テストの得点と勉強時間の関係を表す母集団の回帰直線の傾き」のようにします。H<sub>a</sub> は、データを見る前に、問題文から選びます。</p>
      <p>先生は、得点と勉強時間に直線的な関係が少しでもあるかを知りたいので、H<sub>a</sub>: β ≠ 0、α = 0.05 とします。手順は<b>傾きの <i>t</i> 検定</b>で、LINER 条件は同じです（9.2 で確認します）。</p>
      <p><b>なぜ検定が必要か。</b>右は H<sub>0</sub> の世界です。真の直線は水平で、標本は私たちと同じ勉強時間、同じばらつきでそこから取られます。それでも、当てはめた直線は偶然に傾きます。そのような標本 ${M.NNULL} 個のうち、${M.NULL_STEEP} 個が私たちの傾きと同じくらい急でした（どちら向きでも）。割合は ${f(O.b, 3)} です。H<sub>0</sub> が正しければ、私たちの傾きはめずらしいものです。</p>
      <p>H<sub>0</sub> は、主張された傾きなど、別の値 β = β<sub>0</sub> でもかまいません。検定は、0 の代わりに β<sub>0</sub> を使うだけで同じです。</p>`,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "β = 0 の世界",
  },
  {
    kicker: '9.5', title: "傾きの検定を実行する", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>、<i>P</i> 値は <i>t</i> 分布から求める",
    body: `
      <p class="lede">検定統計量は、標本の傾きが仮説の傾きから標準誤差何個分離れているかを表します。</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>ここで df = <i>n</i> − 2 = ${M.DF} です。出力では T = ${O.t} と表示されます。これは丸める前の <i>b</i> と <i>SE<sub>b</sub></i> から求めたもので、どちらを使ってもかまいません。</p>
      <p><b>P 値</b>は、H<sub>0</sub> が正しいとき、これと同じかそれ以上に外れた <i>t</i> が得られる確率です。H<sub>a</sub> は両側なので、両方の裾を数えます。<i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)} で、出力の表示と一致します。図では、9.4 の帰無標本の <i>t</i> 値が <i>t</i> 曲線の上に落ちていきます。${M.NNULL} 個のうち ${M.NULL_EXTREME} 個、つまり ${(M.NULL_EXTREME / M.NNULL).toFixed(3)} が赤い裾に入ります。</p>
      <p><b>解釈。</b>母集団で勉強時間と得点に直線的な関係がないと仮定すると、偶然だけで、標本の傾きが 0 から ${f(O.b, 3)} 以上離れる確率は ${O.p.toFixed(3)} です。</p>
      <p><b>結論。</b><i>P</i> = ${O.p.toFixed(3)} < α = 0.05 なので、H<sub>0</sub> を棄却します。この学校の生徒について、勉強時間とテストの得点には直線的な関係があるという説得力のある証拠があります。</p>
      <p><b>よくある間違い。</b>「H<sub>0</sub> を受け入れる」とは言いません。「棄却できない」と言います。P 値は H<sub>0</sub> が正しい確率ではありません。また、この生徒たちは自分で勉強時間を決めました。これは観察研究なので、関連は示せても、たくさん勉強すると得点が高くなる（<i>原因</i>になる）とは言えません。原因を支持できるのは、無作為化実験だけです。</p>`,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "t はどれくらい外れているか？",
  },
  {
    kicker: '9.5', title: "片側検定、ほかの主張、誤り", sub: "出力の P が答えでないとき",
    body: `
      <p class="lede">出力の T と P は、β = 0 の両側検定という1つの問いに答えています。ほかの問いには、もう少し手順が必要です。</p>
      <p><b>片側検定。</b>H<sub>a</sub>: β > 0 のとき、P 値は片側の裾です。<i>b</i> が H<sub>a</sub> の予想する側にあれば、表示された P を半分にします：${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}。<i>b</i> が反対側にあるときは、P 値はその値を 1 から引いたもので、H<sub>a</sub> を支持する証拠はありません。</p>
      <p><b>別の β<sub>0</sub>。</b>塾の主張を検定するには、H<sub>0</sub>: β = ${M.CLAIM}、H<sub>a</sub>: β < ${M.CLAIM} として、<i>t</i> を手計算します：</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>df = ${M.DF} で、真の傾きは ${M.CLAIM} より小さいという強い証拠があります。9.3 の区間が示したとおりです。</p>
      <p><b>検定と区間は一致する。</b><i>P</i> = ${O.p.toFixed(3)} < 0.05 で、95%区間は 0 を含みません。<i>P</i> = ${O.p.toFixed(3)} > 0.01 で、99%区間は 0 を含みます。</p>
      <p><b>誤り。</b>ここでの<b>第一種の誤り</b>は、母集団では関係がないのに、勉強時間と得点に直線的な関係があると結論することです。その確率は α です。<b>第二種の誤り</b>は、実際にある関係を見逃すことです。標本が大きいほど、<i>x</i> のばらつきが大きいほど、α が大きいほど、第二種の誤りは起こりにくくなります。</p>`,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "t より外側の裾",
  },
  {
    kicker: '9.6', title: "推測の手法を選ぶ", sub: "問いに合う手法を選ぼう",
    body: `
      <p class="lede">この科目のどの手順も、1種類の問いに答えます。データについての3つの問いで、使う手順が決まります。</p>
      <p><b>1. 何を測ったか。</b>個体ごとのカテゴリー（比率、度数）、1つの数値（平均）、または個体ごとの2つの数値（傾き）。<b>2. 標本や群はいくつか。</b>対応はあるか。<b>3. 推定か検定か。</b>「どのくらい大きい…」や「推定せよ…」は区間を、「説得力のある証拠はあるか…」は検定を求めています。</p>
      <table class="data">
        <tr><th>手順</th><th>使う場面</th></tr>
        <tr><td>1標本比率 <i>z</i></td><td>カテゴリー変数1つ、標本1つ：<i>p</i></td></tr>
        <tr><td>2標本比率 <i>z</i></td><td>カテゴリー変数1つ、2つの群：<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² 適合度検定</td><td>カテゴリー変数1つ、その分布全体を主張と比べる</td></tr>
        <tr><td>1標本 <i>t</i></td><td>量的変数1つ、標本1つ：μ</td></tr>
        <tr><td>対応のある <i>t</i></td><td>各個体に2つの測定：μ<sub>diff</sub></td></tr>
        <tr><td>2標本 <i>t</i></td><td>量的変数1つ、独立な2つの群：μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² 同質性検定</td><td>カテゴリー変数1つ、複数の別々の標本または処理</td></tr>
        <tr><td>χ² 独立性検定</td><td>1つの標本で、カテゴリー変数2つ</td></tr>
        <tr><td>傾きの <i>t</i></td><td>量的変数2つ、直線的な関係：β</td></tr>
      </table>
      <p><b>問題文の手がかり：</b>「比率」「パーセント」→ <i>z</i>、「平均」→ <i>t</i>、カテゴリー変数どうしの「関係」→ χ²、量的変数どうしの「関係」→ 傾き。</p>
      <p><b>よくある間違い。</b>対応のあるデータを2標本として分析すること（同じ人を2回測ったものは対応があります）。同質性と独立性を混同すること。これは、標本が複数か1つかという設計で決まります。相関の問いには、χ² 検定ではなく傾きの検定が必要です。</p>`,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "どの手法？",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "母集団の回帰直線 μ<sub>y</sub> = α + βx：x 時間勉強した、この学校の生徒全員の平均点。ここでは見えるように作っているが、実際には未知である。", facts: () => [['α', `${P.alpha}`], ['β', `1時間あたり ${P.beta} 点`]] },
  bells: { text: "各勉強時間での得点の分布：正規分布で、直線を中心とし、どの x でも標準偏差 σ は同じ。これが傾きの推測が前提とするモデルである。", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`${x} 時間での平均`, `${M.mu(x)}`])] },
  sample: { text: `無作為に選んだ ${P.n} 人の標本。各点は直線上に現れ、その得点まで滑っていく。勉強時間に対応する正規曲線からの1回の抽出である。`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄（時間）", f(M.FIT.mx, 2)], ["ȳ（得点）", f(M.FIT.my, 2)]]; } },
  fit0: { text: "この標本の最小二乗直線。その傾き b は β を推定する。別の標本なら別の直線になる。", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `同じ勉強時間で得点を取り直した ${P.n} 人の新しい標本。それぞれに当てはめた直線（赤）を示し、直近のいくつかは灰色で示す。真の直線のまわりで傾きが揺れる。`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["その傾き b", f(c.b, 3)], ["その SE_b", f(c.se, 3)]]; } },
  dotplot: { text: "各球は1つの標本の傾き。合わせると b の標本分布になる：β を中心とする正規分布で、標準偏差は σ_b = σ/(σ_x√n)。",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["ここまでの b の平均", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `${P.n} 人の生徒：勉強時間とテストの得点。`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "出力に表示される最小二乗直線：score-hat = a + b(hours)。", facts: () => [["a（Constant の Coef）", f(O.a, 3)], ["b（Hours の Coef）", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "青い棒は残差 y − ŷ で、点が直線より上（+）か下（−）にどれだけ離れているかを表す。", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "x に対する残差。0 を中心とするパターンのない帯なら、直線がよく当てはまり（線形）、ばらつきがどの x でも同じ（等しい標準偏差）といえる。曲線や扇形なら条件が崩れている。", facts: () => [["|残差| の最大値", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "残差のヒストグラム：山は1つで、ほぼ左右対称、極端な外れ値はない。よって正規性の条件は妥当である。", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "b を中心とし、広がりが SE_b、df = n − 2 の t 曲線：この標本から見て β がとりうる値。赤い中央部分の面積が信頼水準である。", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b。信頼水準を高くすると t* が大きくなり、区間は広くなる。", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `判断する β の2つの値：0（線形の関係なし）と ${M.CLAIM}（学習塾の主張）。区間がその値を含むあいだだけ、その値はもっともらしい。`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "区間内：ありうる" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `同じ母集団からの ${M.NSTACK} 個の異なる標本による区間。そのような区間の約 95% が β を含み、赤い区間は外れている。`, facts: () => [["β を含む", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `β = 0 の母集団：ȳ を通る水平な直線で、ばらつきは s。そこから同じ勉強時間で標本をとっても、偶然によって傾いた直線が得られる。`, facts: () => [["帰無標本", `${M.NNULL}`], ["同じくらい急な傾き", `${M.NULL_STEEP}`]] },
  ours: { text: "私たちの標本と当てはめた直線。H₀: β = 0 が正しいなら、この傾きは珍しい。", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `df = n − 2 = ${M.DF} の t 分布：β = 0 のときの t = b/SE_b の標本分布。ここでは ${M.NNULL} 個の帰無標本に合わせて尺度を調整している。`, facts: () => [['df', `${M.DF}`], ["95% の t*", ts]] },
  pvalue: { text: "P値：Hₐ が β ≠ 0 なので、±t の外側の両側の裾。小さい：β が 0 なら、私たちのようなデータはめったに起こらない。", facts: () => [['t', `${O.t}`], ["P（両側）", O.p.toFixed(3)], ["P（片側）", M.P_ONE.toFixed(4)]] },
  tstat: { text: "私たちの t 統計量：標本の傾きが 0 より標準誤差いくつ分上にあるか。", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T（出力）", `${O.t}`]] },
  nullts: { text: "9.4 の各帰無標本の t 値を t 曲線の上に落としたもの。赤は私たちの値と同じかそれ以上に外れており、その割合が P値の推定値になる。", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["帰無標本", `${k}`], ["同じくらい極端", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "試験で出るような問題。何を測定したか、いくつのグループか、推定を求めているか検定を求めているかを読み取ろう。", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "この科目の9つの手法：カテゴリカルデータには比率と χ²、平均には t、2つの量的変数には傾きの検定。", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};

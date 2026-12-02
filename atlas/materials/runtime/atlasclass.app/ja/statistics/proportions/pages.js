// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), f4 = x => x.toFixed(4), pc = (x, d = 1) => `${(100 * x).toFixed(d)}%`;
const big = n => n.toLocaleString('en-US');
const ph = "<i>p̂</i>", p0 = "<i>p</i><sub>0</sub>", H0 = "H<sub>0</sub>", Ha = "H<sub>a</sub>";
const S = M.SIM, W = M.WHY, Bk = M.BIKE, T = M.TEST, Z = M.SIZE, P = M.POWER, D = M.DIFF, F = M.FLU;
const BI = M.BIG_CI, SM = M.SMALL_CI;
const zs = f3(M.ZS), zs90 = f3(M.zStar(0.90)), zs99 = f3(M.zStar(0.99));
const ci = (lo, hi) => `(${f3(lo)}, ${f3(hi)})`;
const NBIG = Bk.n * M.WIDTH.big, ME4 = M.meAt(0.95, NBIG);
const PW = P.ns.map(n => M.powerOf(n)), PW10 = M.powerOf(P.n0, P.alpha2), PWN = M.powerOf(P.n0);
const zLow = M.zCrit(T.alphaLow), zA = M.zCrit(T.alpha);

export const PAGES = [
  {
    kicker: "第6章", title: "比率の推測", sub: "p の区間推定と検定",
    body: `
      <p class="lede">標本比率は母比率を推定します。推測は、それをどこまで信頼できるかを教えてくれます。</p>
      <p>図では、ある都市から無作為に${S.reps}個の標本、各${S.n}人の成人を取り出します。この都市では、割合 <i>p</i> = ${f2(S.p)} の人が新しい自転車レーンに賛成です。図は <i>p</i> を知っていますが、実際の調査では決してわかりません。</p>
      <p>各標本から、それぞれの${ph}（点）と、そのまわりの 95% <b>信頼区間</b>（棒）が得られます。縦線が <i>p</i> です。${S.reps}個の区間のうち${S.reps - M.MISSES}個がそれをまたいでいて、${M.MISSES}個が赤で示され、はずれています。</p>
      <p>この章では、これらの区間を作り、「95% 信頼できる」が何を意味し、何を意味しないかを説明します。次に問いを逆にします。<b>有意性検定</b>は、<i>p</i> の主張値が正しいとしたとき、標本が意外なものかどうかを問い、その判断がどんな誤りを生みうるかを考えます。最後に、2つの比率の差について、同じ2つの道具を使います。</p>`,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "標本ごとに、区間ごとに",
  },
  {
    kicker: '6.1', title: "なぜ正規分布なのか", sub: "p̂ の標本分布",
    body: `
      <p class="lede">標本比率は標本ごとに変わります。標本が十分大きければ、その分布はほぼ正規分布になるので、正規モデルでどの結果が珍しいかが分かります。</p>
      <p>図では、<i>p</i> = ${W.p} の母集団から無作為標本を抽出し、各標本の ${ph} をヒストグラムに入れていきます。左は${W.ns[0]}の標本、右は${W.ns[1]}の標本です。赤い曲線が正規モデルです。</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph} は <i>p</i> を中心にしています。つまり<b>不偏</b>推定量です。<i>n</i> が大きくなるとばらつきは小さくなります。σ は <i>n</i> = ${W.ns[0]} で ${f3(M.whySd[0])}、<i>n</i> = ${W.ns[1]} で ${f3(M.whySd[1])} です。標本が${W.ns[1] / W.ns[0]}倍になると、ばらつきは √${W.ns[1] / W.ns[0]} 分の1になります。</p>
      <p><b>大きな数の条件。</b><i>np</i> ≥ 10 かつ <i>n</i>(1 − <i>p</i>) ≥ 10 のとき、形はほぼ正規分布になります。<i>n</i> = ${W.ns[0]} では <i>np</i> = ${M.whyCounts[0][0].toFixed(0)} で、ヒストグラムは右に歪んで0に寄り、正規曲線は面積の${pc(M.whyBelow0[0])}を0未満に置いてしまいますが、${ph} はそこに行けません。<i>n</i> = ${W.ns[1]} では <i>np</i> = ${M.whyCounts[1][0].toFixed(0)}、<i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)} で、曲線はよく合います。</p>
      <p><b>10%条件。</b>σ の式は観測が独立であることを前提にしています。非復元抽出では、標本が母集団の10%以下なら、ほぼ成り立ちます。</p>
      <p><b>例。</b><i>n</i> = ${W.ns[1]} のとき、${ph} ≥ ${M.FAR.at} となる確率はどれくらいでしょう。<i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)}、P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)} です。${W.p} をこれほど上回る標本は、偶然だけではきわめて珍しいといえます。</p>`,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "大きさ20の標本と大きさ200の標本",
  },
  {
    kicker: '6.2', title: "信頼区間の作り方", sub: "統計量 ± (臨界値)(標準誤差)",
    body: `
      <p class="lede"><b>信頼区間</b>は、<i>p</i> のもっともらしい値の範囲を示します。標本の ${ph} に<b>誤差の範囲</b>を足し引きしたものです。</p>
      <p>ある都市の大人${Bk.n}人の無作為標本で、${Bk.x}人が新しい自転車レーンに賛成なので、${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)} です。<i>p</i> の1標本 <i>z</i> 区間は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p>95%では <i>z</i>* = ${zs} です。標準正規分布の中央95%は −${zs} と ${zs} の間にあります。<b>標準誤差</b>では、未知の <i>p</i> の代わりに ${ph} を使います。誤差の範囲は <i>z</i>* × SE = ${f3(M.bikeME)} です。</p>
      <table class="data">
        <tr><th>条件</th><th>確認</th></tr>
        <tr><td>無作為</td><td>大人の無作為標本</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ この都市の大人${big(Bk.N)}人の10%</td></tr>
        <tr><td>大きな数</td><td><i>n</i>${ph} = ${Bk.x} かつ <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x}、どちらも10以上</td></tr>
      </table>
      <p><b>なぜうまくいくのか。</b>標本の95%では、${ph} は <i>p</i> から ${f2(M.ZS)}σ 以内に入ります（青い帯）。入っているときは、${ph} の両側に SE の${f2(M.ZS)}倍だけ広げた区間が <i>p</i> を含みます。図では、標本${M.SAMPLES.findIndex(s => !s.hit) + 1}が帯の外にあり、その区間は外れています。</p>
      <p>試験では、手順の名前を書き、条件を確認し、計算し、区間を文脈に沿って述べます。</p>`,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "1つの標本、1つの区間",
  },
  {
    kicker: '6.2', title: "誤差の限界と標本の大きさ", sub: "標本抽出の前に n を決める",
    body: `
      <p class="lede">誤差の範囲は <i>n</i> が大きくなると小さくなりますが、ゆっくりで、1/√<i>n</i> のように減ります。調査を計画するときは、先に誤差の範囲を決め、<i>n</i> について解きます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>* は <i>p</i> の推測値です。手がかりがなければ <i>p</i>* = 0.5 を使います。<i>p</i>*(1 − <i>p</i>*) = 0.25 と最大になるので、<i>p</i> がどんな値でも、求めた <i>n</i> で足ります。</p>
      <p><b>例。</b>95%信頼で、誤差の範囲を${Z.ME}以下にするには：</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>よって <i>n</i> = ${M.N_NEED} です。必ず<b>切り上げ</b>ます。${M.N_NEED - 1} では、誤差の範囲が${Z.ME}をわずかに超えてしまいます。予備調査の推定値 <i>p</i>* = ${Z.pilot} を使うと、${M.N_PILOT}で足ります（青い曲線）。</p>
      <p>誤差の範囲を半分にするには、標本が4倍必要です。<i>n</i> は平方根の中にあるからです。</p>
      <p>誤差の範囲が扱うのは、無作為抽出による偶然のばらつきだけです。カバレッジ不足、無回答、誘導的な質問によるかたよりについては何も語りません。</p>`,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "何個抽出するか",
  },
  {
    kicker: '6.3', title: "信頼区間の解釈", sub: "「95%信頼できる」が意味することと、意味しないこと",
    body: `
      <p class="lede">区間は <i>p</i> についての主張です。信頼水準は、その区間をつくった方法についての主張です。</p>
      <p><b>区間。</b>「${f3(M.BIKE_CI[0])}から${f3(M.BIKE_CI[1])}までの区間は、自転車レーンに賛成するこの都市の全大人の真の比率を捉えていると、95%の信頼をもって言える。」母数を、文脈に沿って示します。</p>
      <p><b>信頼水準。</b>「${Bk.n}人の無作為標本を何度も取り、それぞれから95%区間をつくれば、区間の約95%が真の比率を捉える。」図では${S.reps}個中${S.reps - M.MISSES}個が捉えています。赤い${M.MISSES}個は外れていて、それを知らせるものは何もありませんでした。</p>
      <p><b>誤り：</b>「<i>p</i> が${f3(M.BIKE_CI[0])}と${f3(M.BIKE_CI[1])}の間にある確率は95%である。」<i>p</i> は固定された値で、この区間はそれを捉えているか、いないかのどちらかです。また、大人の95%や標本比率の95%についての主張でもありません。</p>
      <p><b>主張の根拠づけ。</b>区間の中のどの値も、<i>p</i> の<b>もっともらしい</b>値です。</p>
      <table class="data">
        <tr><th>主張</th><th>${ci(...M.BIKE_CI)}から</th></tr>
        <tr><td>過半数が賛成、<i>p</i> &gt; ${Bk.claim}</td><td>説得力あり：もっともらしい値はすべて${Bk.claim}より上</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>もっともらしい：区間の中にある</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>もっともらしくない：区間がそれより下にある</td></tr>
      </table>
      <p>もっともらしいことは、証明されたことではありません。区間は <i>p</i> = ${f2(Bk.guess)} を示すわけではなく、${f2(Bk.guess)} を否定できないことを示すだけです。</p>`,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "ほとんどの区間が p を含む",
  },
  {
    kicker: '6.3', title: "信頼水準と幅", sub: "信頼度を上げると幅が広がり、データを増やすと幅が戻る",
    body: `
      <p class="lede">信頼水準が高いほど大きな <i>z</i>* が必要になり、区間は広くなります。標本が大きいと標準誤差が小さくなり、区間も狭くなります。</p>
      <table class="data">
        <tr><th>水準</th><th><i>z</i>*</th><th>誤差の範囲</th><th>区間</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%、<i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>すべて同じ ${ph} = ${f2(M.bikeP)} からつくっています。図では、赤い区間が${pc(M.WIDTH.lo)}から${pc(M.WIDTH.hi)}まで水準を変えながら動きます。青い区間は標本が4倍で、誤差の範囲は半分です。</p>
      <p>99%区間は <i>p</i> をより高い頻度で捉えますが、言えることは少なくなります。高い信頼度と狭い区間を両方ほしいなら、標本を大きくします。</p>
      <p>信頼水準はデータを見る前に決めます。ある1つの区間が正しい確率ではありません。水準も <i>n</i> も、区間の中心は変えません。中心は ${ph} です。</p>`,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "信頼度を上げると幅は広くなる",
  },
  {
    kicker: '6.4', title: "検定の設定", sub: "仮説と条件、<i>p</i><sub>0</sub> を使って",
    body: `
      <p class="lede"><b>有意性検定</b>は、<i>p</i> についての主張に反する説得力のある証拠が標本から得られるかどうかを調べる。</p>
      <p>ある携帯電話メーカーは、製品の ${pc(T.p0, 0)} が2年以内に修理を必要とすると言っている。消費者団体は、それより多いのではないかと疑っている。このメーカーの携帯電話から無作為に抽出した ${T.n} 台のうち、${T.x} 台が修理を必要とした：${ph} = ${f3(M.testP)}。</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>ここで <i>p</i> は、このメーカーの<b>すべての</b>携帯電話のうち、2年以内に修理を必要とするものの母比率である。<b>帰無仮説</b> ${H0} は「${T.p0} と違いはない」という主張であり、<b>対立仮説</b> ${Ha} は、団体が証拠を見つけたいと考えていることである。仮説は母数 <i>p</i> についてのものであり、${ph} についてのものではない。また、データを見る前に設定する。</p>
      <p>${Ha} は、問いに方向があるときは<b>片側</b>（&gt; または &lt;）、どんな違いでも問題になるときは<b>両側</b>（≠）にする。</p>
      <table class="data">
        <tr><th>条件</th><th>確認</th></tr>
        <tr><td>無作為性</td><td>このメーカーの携帯電話からの無作為標本</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ そのメーカーの全携帯電話の 10%</td></tr>
        <tr><td>大きな度数</td><td><i>n</i>${p0} = ${M.testCounts[0]} かつ <i>n</i>(1 − ${p0}) = ${M.testCounts[1]}、どちらも 10 以上</td></tr>
      </table>
      <p>大きな度数の確認には ${p0} を使い、${ph} は使わない。検定は、${H0} が真だと仮定したときに何が起こるかを調べるからである。図は <i>p</i> = ${T.p0} から大きさ ${T.n} の標本を ${T.sims} 個抽出したものである。標本は、中心が ${T.p0}、標準偏差が ${f4(M.sd0)} の正規曲線のまわりに積み上がる。</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "偶然だけで得られるもの",
  },
  {
    kicker: '6.5', title: "p値の解釈", sub: "H<sub>0</sub> が真だとしたら、どれほど意外か",
    body: `
      <p class="lede"><b>p値</b>とは、${H0} が真であると仮定したとき、観測された統計量と同じか、それより ${Ha} の方向に極端な統計量が得られる確率である。</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>図では、<i>p</i> = ${T.p0} で抽出した ${T.sims} 個の標本のうち ${M.NULL_BEYOND} 個が ${f3(M.testP)} 以上になった。その割合は ${f3(M.NULL_BEYOND / T.sims)} で、正規モデルの ${f3(M.testPV)} に近い。</p>
      <p><b>文脈で述べると：</b>「このメーカーの全携帯電話の ${pc(T.p0, 0)} が修理を必要とすると仮定すると、携帯電話 ${T.n} 台の無作為標本で、偶然だけで標本比率が ${f3(M.testP)} 以上になる確率は ${f3(M.testPV)} である。」</p>
      <p>p値が小さいということは、${H0} が真ならそのデータはめったに起こらないということであり、${H0} に反する証拠になる。p値が大きいときは、${H0} のもとでよく起こるデータであり、それに反する証拠はない。</p>
      <p><b>誤り：</b>${H0} が真である確率でも、結果が偶然起きた確率でもない。p値は ${H0} を<i>仮定して</i>計算する。</p>
      <p>両側の ${Ha} では、両方の裾を数える。p値は |<i>z</i>| より外側の面積の2倍になる。</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "p値は裾の確率",
  },
  {
    kicker: '6.6', title: "検定の結論", sub: "p値を α と比べる",
    body: `
      <p class="lede">データを見る前に、<b>有意水準</b> α を決める。p値が α より小さければ ${H0} を棄却し、そうでなければ ${H0} を棄却しない。</p>
      <p><b>α = ${T.alpha} のとき：</b>${f3(M.testPV)} &lt; ${T.alpha} なので、${H0} を棄却する。「p値 ${f3(M.testPV)} は α = ${T.alpha} より小さいので、${H0} を棄却する。このメーカーの全携帯電話の ${pc(T.p0, 0)} より多くが2年以内に修理を必要とするという、説得力のある証拠がある。」</p>
      <p><b>α = ${T.alphaLow} のとき：</b>${f3(M.testPV)} &gt; ${T.alphaLow} なので、${H0} を棄却しない。「${pc(T.p0, 0)} より多くが修理を必要とするという、説得力のある証拠はない。」</p>
      <p>「${H0} を受け入れる」とは決して言わない。主張に反する証拠が見つからなくても、それが真であることを示したことにはならない。</p>
      <p>検定統計量でも同じ判断ができる。<i>z</i> が臨界値を超えたら棄却する。α = ${T.alpha} の片側では <i>z</i>* = ${f3(zA)}、${T.alphaLow} では ${f3(zLow)} である。図では α を ${M.DECIDE.amin} から ${M.DECIDE.amax} まで動かす。青い領域は <i>z</i>* より外側で、<i>z</i> = ${f2(M.testZ)} を通過するところで判断が切り替わる。</p>
      <p>p値が α を下回る結果を、その水準で<b>統計的に有意</b>という。有意であることは、大きいことや重要であることと同じではない。</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "棄却するか、しないか",
  },
  {
    kicker: '6.7', title: "誤りと検出力", sub: "第1種の過誤、第2種の過誤、そして検出力",
    body: `
      <p class="lede">検定には2通りの誤りがある。<b>検出力</b>とは、偽の ${H0} を正しく見抜く確率である。</p>
      <table class="data">
        <tr><th></th><th>${H0} が真</th><th>${H0} が偽</th></tr>
        <tr><td>${H0} を棄却</td><td><b>第1種の過誤</b>、確率 α</td><td>正しい判断：検出力</td></tr>
        <tr><td>棄却しない</td><td>正しい判断</td><td><b>第2種の過誤</b>、確率 β</td></tr>
      </table>
      <p>文脈で言うと、第1種の過誤とは、実際は ${pc(T.p0, 0)} なのに携帯電話の ${pc(T.p0, 0)} より多くが修理を必要とすると結論することである。メーカーは不当に非難される。第2種の過誤とは、実際にある超過を見逃すことである。所有者は修理代を払い続ける。</p>
      <p>真の値が <i>p</i> = ${P.pa} だとする。α = ${T.alpha} のとき、検定は ${ph} &gt; ${f4(PWN.crit)} で棄却する。<i>n</i> = ${P.n0} では：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>検出力</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>検出力は高くなる</b>のは、標本が大きいとき（図のように曲線が細くなる）、α が大きいとき（α = ${P.alpha2}、<i>n</i> = ${P.n0} では ${f3(PW10.power)}）、真の <i>p</i> が ${p0} から遠いときである。α を下げると第1種の過誤は減るが β は増える。<i>n</i> が一定なら、この2つはトレードオフになる。</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α、β と検出力",
  },
  {
    kicker: '6.8', title: "差の区間推定", sub: "独立な2つの標本による p̂<sub>1</sub> − p̂<sub>2</sub>",
    body: `
      <p class="lede">2つの比率を比べるには、その差を推定する：(${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE。</p>
      <p>10代 ${D.n1} 人と成人 ${D.n2} 人の独立な無作為標本で、主にソーシャルメディアからニュースを得ていると答えたのは、10代が ${D.x1} 人、成人が ${D.x2} 人だった。${ph}<sub>1</sub> = ${f2(BI.p1)}、${ph}<sub>2</sub> = ${f2(BI.p2)}で、差は ${f2(BI.d)} である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>足し合わせるのは分散であり、標準誤差ではない。独立な2つの推定値の差は、どちらの推定値よりもばらつきが大きい。</p>
      <table class="data">
        <tr><th>条件</th><th>確認</th></tr>
        <tr><td>無作為性</td><td>独立な2つの無作為標本（または無作為化実験の2つの群）</td></tr>
        <tr><td>10%</td><td>各標本 ≤ その母集団の 10%</td></tr>
        <tr><td>大きな度数</td><td>${D.x1}、${D.n1 - D.x1}、${D.x2}、${D.n2 - D.x2}：4つすべて 10 以上</td></tr>
      </table>
      <p>どちらを群1にするか明示すること。順序で符号が決まる。成人から10代を引くと ${ci(-BI.hi, -BI.lo)} になる。</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "差と誤差の限界",
  },
  {
    kicker: '6.9', title: "差についての主張の根拠づけ", sub: "0 は p<sub>1</sub> − p<sub>2</sub> のもっともらしい値か？",
    body: `
      <p class="lede">区間に 0 が含まれなければ、2つの比率が異なるという説得力のある証拠がある。0 が含まれれば、そうした証拠はない。</p>
      <p><b>文脈で述べると：</b>「${f3(BI.lo)} から ${f3(BI.hi)} までの区間が、主にソーシャルメディアからニュースを得ている人の割合の真の差（10代から成人を引いたもの）を含むと、95% の信頼度で言える。」</p>
      <p>区間のどの値も 0 より大きいので、成人よりも10代の方がその割合が大きいという説得力のある証拠がある。その差は ${(100 * BI.lo).toFixed(1)} から ${(100 * BI.hi).toFixed(1)} パーセントポイントの間である。</p>
      <p><b>より小さな研究。</b>10代 ${M.SMALL.n1} 人と成人 ${M.SMALL.n2} 人で同じ ${ph} を使うと、${ci(SM.lo, SM.hi)}（青）になる。0 が区間に含まれる。差が 0 であることもありうるので、このデータは差があるという説得力のある証拠にはならない。</p>
      <p>これは差が<i>ない</i>という証拠ではない。この区間は、${f2(SM.hi)} ほどの大きな差も許容している。標本を大きくすると区間は狭くなる。</p>
      <p>区間がすべて負なら、<i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub> の証拠になる。0 を含む区間は、α = 1 − <i>C</i> の両側検定で棄却しないという結論と同じである。</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "区間に 0 は含まれるか",
  },
  {
    kicker: '6.10', title: "2標本検定の設定", sub: "H<sub>0</sub>：差なし、そしてプールした比率",
    body: `
      <p class="lede">2標本 <i>z</i> 検定は、2つの標本比率の差が、偶然で生じる差より大きいかどうかを調べる。</p>
      <p>ある実験で、${F.n1 + F.n2} 人のボランティアを無作為に割り当てた。${F.n1} 人はテキストメッセージのリマインダーを受け取り、${F.n2} 人は受け取らなかった。リマインダーを受けた群では ${F.x1} 人がインフルエンザの予防接種を受け（${f2(M.fluP1)}）、そうでない群では ${F.x2} 人が受けた（${f2(M.fluP2)}）。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>ここで <i>p</i><sub>1</sub> と <i>p</i><sub>2</sub> は、リマインダーがある場合とない場合に予防接種を受ける真の比率である。</p>
      <p><b>プール。</b>${H0} は2つの比率が等しいと述べている。そこで検定は、両群をまとめて、その共通の値を1つ推定する。これが<b>プールした</b>（合わせた）比率である。図では2つの群が合わさり、接種した人が両群にならされる：</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>条件</th><th>確認</th></tr>
        <tr><td>無作為性</td><td>2つの処置への無作為割り当て</td></tr>
        <tr><td>10%</td><td>不要：母集団からの標本抽出ではない</td></tr>
        <tr><td>大きな度数</td><td>${ph}<sub>c</sub> を使って：${M.fluCounts.map(v => v.toFixed(1)).join(', ')}、すべて 10 以上</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "帰無仮説のもとでは、1つにプールする",
  },
  {
    kicker: '6.11', title: "2標本検定の実行", sub: "z、p値、そして文脈での結論",
    body: `<p class="lede">検定統計量は、観測された差が標準誤差の何個分にあたるかを表す。標準誤差は ${ph}<sub>c</sub> から計算する。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>p値 = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)}。図の赤い裾の部分である。</p>
      <p><b>結論。</b>「p値 ${f4(M.fluPV)} は α = ${F.alpha} より小さいので、${H0} を棄却する。テキストメッセージのリマインダーによって、この志願者たちのような人々のインフルエンザ予防接種を受ける比率が高まるという、説得力のある証拠が得られた。」</p>
      <p>無作為割り付けにより、結論は因果について述べることができる。ただし志願者は無作為標本ではないので、結論が及ぶのは彼らと似た人々だけである。</p>
      <p>検定では、${H0} が <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub> と述べているので、合併する。区間ではそのような仮定をしないので、合併しない。</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "0.14 はどれだけ離れているか",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `灰色の棒は、それぞれ1つの標本の95%区間 ${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>) で、点がその ${ph} である。どの区間も <i>p</i> の線をまたいでいる。`,
    facts: s => { const m = shownRods(s); return [["ここまでの標本数", `${m}`], ["p を含む", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `<i>p</i> をはずれる区間：その ${ph} が <i>p</i> から標準誤差の ${f2(M.ZS)} 倍より離れた。95%区間の約5%がそうなり、1つの標本だけでは自分の区間がそれかどうかは分からない。`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "母比率は固定された数である。区間は標本ごとに変わるが、p は変わらない。", facts: () => [['p', f2(S.p)], ["標本あたりの n", `${S.n}`]] },
  small: { text: `大きさ ${W.ns[0]} の標本から得た ${ph} を、得られた順に示す。取りうる値は 0, 0.05, 0.10, …。<i>np</i> = ${M.whyCounts[0][0]} なので、ヒストグラムは右に歪む。`,
    facts: s => [["ここまでの標本数", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `大きさ ${W.ns[1]} の標本から得た ${ph}。<i>np</i> = ${M.whyCounts[1][0]}、<i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]} でどちらも10以上なので、ヒストグラムは正規分布の形になる。`,
    facts: s => [["ここまでの標本数", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np, n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `平均 ${W.p}、σ = ${f3(M.whySd[0])} の正規曲線。当てはまらない。0 より下に面積があり、歪みも捉えられていない。`, facts: () => [["0 より下の面積", pc(M.whyBelow0[0])]] },
  fit200: { text: `平均 ${W.p}、σ = ${f3(M.whySd[1])} の正規曲線。ここでは ${ph} の良いモデルである。`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `大きさ ${S.n} のすべての標本について、${ph} がどこに来るか。中心は <i>p</i>、標準偏差は √(<i>p</i>(1 − <i>p</i>)/<i>n</i>)。`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `標本分布の中央95%で、<i>p</i> から ${f2(M.ZS)}σ 以内。ここに入る ${ph} をもつ区間は <i>p</i> を含む。`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "1つの無作為標本の比率が、標本分布のどこかに落ちる。", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `現在の標本についての ${ph} ± <i>z</i>*·SE。<i>p</i> をはずれると赤になる。`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["p を含む", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "各 n における95%の誤差の限界。p* = ${Z.pstar} のときで、これが最大値である。1/√n に比例して小さくなる。", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `推定値 p* = ${Z.pilot} を使うと p*(1 − p*) は小さくなり、同じ誤差の限界に必要な標本が少なくて済む。`, facts: () => [["許容誤差に必要な n " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `目標の誤差の限界と、それを満たす標本の大きさ：(z*/ME)² × p*(1 − p*)、小数点以下を切り上げる。`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "曲線に沿って動く標本の大きさと、それが与える誤差の限界。", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `同じ標本を3つの信頼水準で見る。水準が高いほど区間は広くなる。`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `同じ95%で、${Bk.n} ではなく ${big(NBIG)} 人の成人にすると、標準誤差は半分になり、誤差の限界も半分になる。`, facts: () => [["誤差の範囲", f3(ME4)]] },
  live: { text: "信頼水準が ${pc(M.WIDTH.lo)} から ${pc(M.WIDTH.hi)} まで動くときの、区間の変化。", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `${H0} が真のときの ${ph} の標本分布：中心 ${T.p0}、標準偏差 √(${T.p0} × ${1 - T.p0}/${T.n})。`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `<i>p</i> = ${T.p0} から取り出した大きさ ${T.n} の標本：偶然だけで生じる結果。赤は ${f3(M.testP)} 以上に達したもの。`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["0.295 以上", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `p値：${H0} を仮定した分布のもとで、観測された ${f3(M.testP)} 以上に極端な部分の面積。`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "標準正規分布：H₀ が真のときの検定統計量 z の分布。", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "棄却域：z* より外側で、面積は α。ここに入る z は H₀ を棄却することを意味する。α はデータを見る前に決める。", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "H₀ を棄却する" : "H₀ を棄却しない"]]; } },
  zstat: { text: `観測された z と、その外側の面積であるp値。`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `${H0} が真のときの ${ph} の分布。n が大きいほど狭くなる。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `真の値が p = ${P.pa} のときの ${ph} の分布。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "H₀ のもとでの限界値より外側：真の H₀ を誤って棄却する標本。面積は α。", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `p = ${P.pa} のもとでの限界値より内側：H₀ を誤って棄却しない標本。面積は β。`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `p = ${P.pa} のもとでの限界値より外側：H₀ を正しく棄却する標本。面積は検出力 1 − β。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "2つの標本比率と、その差（赤）。", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE。2つの標本の標準誤差を合わせたもの。0 は区間の外にある。`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "同じ比率で標本の大きさが100の場合：標準誤差は大きく、区間は広く、0 がその中に入る。", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "差が 0 とは、2つの母比率が等しいということ。区間の内側ならありうる値で、外側ならありえない値である。", facts: () => [["赤の区間", BI.lo > 0 ? "0 は外" : "0 は内"], ["青の区間", SM.lo > 0 ? "0 は外" : "0 は内"]] },
  groups: { text: `each ball は志願者1人で、濃い球は予防接種を受けた人。${H0} のもとでは2つの群は同じ比率なので合併する：${F.n1 + F.n2} 人中 ${F.x1 + F.x2} 人。`, facts: () => [['reminder', f3(M.fluP1)], ["注意書きなし", f3(M.fluP2)], ["合併した p̂c", f3(M.fluPc)]] },
  nul2: { text: `${H0} が真のときの ${ph}₁ − ${ph}₂ の分布：中心 0、標準誤差は ${ph}c から求める。`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `p値：観測された差 ${f2(M.fluD)} より外側の面積。`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), e1 = x => `${+x.toFixed(1)}`, pct = p => `${+(100 * p).toFixed(1)}%`;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(1).replace(/\.0$/, '');
const G = M.GOF, cats = G.cats, T = M.TAB;
const big = cats[M.BIG], bigT = `${T.rows[M.BIG_T[0]]}, ${T.cols[M.BIG_T[1]]}`;
const flatTC = M.TC.flat(), second = flatTC.indexOf([...flatTC].sort((a, b) => b - a)[1]), sec = [Math.floor(second / M.C), second % M.C];
const [w0, w1] = [0, 0];                                       // the worked cell of 8.4: first row, first column
const simP = M.SIM_BEYOND / M.SIM.n;
const CRITS = [1, 2, 3, 4, 5, 10].map(df => [df, M.chiStar(0.05, df), M.chiStar(0.01, df)]);
// a two-way table: observed with expected in brackets, and the margins
const twoWay = (withE = true) => `<table class="data">
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>合計</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>合計</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "第8章", title: "カイ二乗検定", sub: "度数と期待度数の比較",
    body: `      <p class="lede">カイ二乗検定では、各カテゴリーの度数が、仮説の予測から偶然だけでは説明できないほど離れていないかを調べます。</p>
      <p>あるキャンディー会社は、袋の中身が ${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')} だと言っています。${G.n} 個入りの袋を1つ数えます（黒い棒）。主張が正しければ、青はおよそ ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])} 個のはずです（青い影）。他の色も同様です。</p>
      <p>ぴったり一致する袋はありません。赤い棒がそのずれ、つまり観測 − 期待です。各ずれを2乗して期待度数で割り、それらを積み上げて1つの数にしたものが<b>カイ二乗統計量</b> χ² = ${f2(M.CHI)} です。</p>
      <p>χ² が小さければ度数は主張に近く、大きければ離れています。この章では、どこからが大きすぎるのかを調べます。1つの変数を主張された分布と比べる場合（<b>適合度検定</b>）と、二元表の場合（<b>同質性</b>と<b>独立性</b>）を扱います。</p>`,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "主張に対するキャンディーの袋",
  },
  {
    kicker: '8.1', title: "結果は予想外か？", sub: "偶然だけで起こること",
    body: `      <p class="lede">無作為標本はばらつきます。結果を判断するには、主張が正しいときに偶然だけで生じる結果と比べます。</p>
      <p>この図では、主張どおりの配合から、${G.n} 個入りの袋を無作為に ${M.SIM.n} 袋分つくります。シミュレーションした各袋（左）は期待度数から少しずれ、その χ² がドットプロットの1つの点になります。</p>
      <p>主張が正しくても χ² が 0 になることはなく、たいてい数単位の値になります。この ${M.SIM.n} 個の値の平均は ${f2(M.SIM_MEAN)} です。${M.SIM.n} 個のうち ${M.SIM_BEYOND} 個（赤）だけが実際の袋の ${f2(M.CHI)} に達し、その割合は ${f3(simP)} です。</p>
      <p>これがあらゆる検定の考え方です。<b>主張が正しいとしたら、少なくともこれくらい極端な結果はどれくらいの頻度で起こるか。</b>めったに起こらないなら、その結果は主張に反する<b>統計的に有意な</b>証拠です。よく起こるなら、データは主張を疑う理由にならず、それは主張が正しいという証明ではありません。</p>
      <p>灰色の曲線は、点が近づいていく χ² 分布です。これを使えば、シミュレーションせずに確率を求められます（8.3）。</p>`,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "主張のもとで引いた袋の χ²",
  },
  {
    kicker: '8.2', title: "適合度検定の設定", sub: "仮説、期待度数、条件",
    body: `      <p class="lede"><b>カイ二乗適合度検定</b>は、1つのカテゴリカル変数の分布が、主張された分布と一致するかどうかを検定します。</p>
      <p><b>仮説</b>は母集団の比率についてのもので、標本の度数についてではありません。</p>
      <p>H<sub>0</sub>：<i>p</i><sub>青</sub> = ${G.claim[0]}、<i>p</i><sub>オレンジ</sub> = ${G.claim[1]}、… 、<i>p</i><sub>茶</sub> = ${G.claim[5]}（主張された分布は正しい）。<br>H<sub>a</sub>：少なくとも1つの比率が主張と異なる。</p>
      <p>H<sub>a</sub> は「すべてが異なる」ではなく、方向も示しません。</p>
      <p><b>期待度数</b>は <i>n</i> × <i>p</i><sub><i>i</i></sub> で、H<sub>0</sub> から求めます。</p>
      <table class="data"><tr><th>色</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th>主張された <i>p</i></th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>期待度数</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>合計は <i>n</i> = ${G.n} になります。整数でなくてもかまいません。丸めないでください。</p>
      <p><b>条件。</b><b>無作為性：</b>無作為標本（または無作為化実験）であること。<b>10%：</b>非復元抽出では <i>n</i> ≤ 母集団の 10%（${G.n} 個は、この会社の全キャンディーの 10% よりはるかに少ない）。<b>大きな度数：</b>すべての<i>期待</i>度数が 5 以上であること。ここでは最小で ${e1(Math.min(...M.EXP))} です。確認するのは観測度数ではなく、期待度数です。</p>`,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "主張が予測すること",
  },
  {
    kicker: '8.3', title: "カイ二乗統計量", sub: "2乗したずれを、期待度数で割って調整したもの",
    body: `      <p class="lede">χ² 統計量は、すべてのカテゴリーについて、観測と期待のずれの2乗を期待度数で割ったものを合計します。</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>色</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>合計</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>ずれの合計は常に 0 になるので、そのままでは足せません。2乗すればどのずれも効いてきます。E で割ると、期待が小さいほどずれが重く扱われます。期待 20 のうち 10 外れるほうが、期待 200 のうち 10 外れるより重大です。</p>
      <p><b>自由度</b>はカテゴリー数 − 1 です。df = ${M.K} − 1 = ${M.DF}。5つの度数がわかれば、6つ目は合計から決まります。</p>
      <p><b>最大の寄与</b>は、データと主張がもっとも食い違う所を示します。${f2(M.CHI)}のうち ${big}、${f2(M.CON[M.BIG])}で、観測 ${M.OBS[M.BIG]} に対し期待 ${e1(M.EXP[M.BIG])} です。主張より ${big} のキャンディーが少ないことになります。</p>`,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "χ² の各要素",
  },
  {
    kicker: '8.3', title: "p値と結論", sub: "裾の奥へどれだけ入ったか",
    body: `      <p class="lede">p値は、その検定の df の χ² 曲線のもとで、観測された χ² 以上の部分の面積です。大きな値が H<sub>0</sub> に反する証拠なので、検定では常に右側の裾を見ます。</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>8.1 のシミュレーションでは ${f3(simP)} となり、ほぼ同じ答えでした。</p>
      <p><b>解釈。</b>この会社の主張する分布が正しいと仮定すると、${G.n} 個のキャンディーの無作為標本で、偶然だけで χ² が ${f2(M.CHI)} 以上になる確率は ${f3(M.P)} です。</p>
      <p><b>結論。</b><i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha} なので、H<sub>0</sub> を棄却します。この会社のキャンディーの色の分布が主張と異なるという、説得力のある証拠があります。</p>
      <p>技術を使わず表を使う場合：df = ${M.DF}、裾の確率 ${G.alpha} の臨界値は χ²* = ${f2(M.CRIT)}（青）です。${f2(M.CHI)} &gt; ${f2(M.CRIT)} なので、<i>p</i> &lt; ${G.alpha} です。</p>
      <p><i>p</i> が α より大きければ、結論は「分布が異なるという説得力のある証拠はない」となります。「主張は正しい」や「H<sub>0</sub> を受け入れる」とは言いません。また、χ² 検定では分布がどちら向きにずれているかはわかりません。それには最大の寄与を見ます。</p>`,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "χ² より右側の裾",
  },
  {
    kicker: '8.3', title: "カイ二乗分布", sub: "自由度ごとに1つある分布族",
    body: `      <p class="lede">χ² 分布は、自由度ごとに1つある確率密度曲線の族です。</p>
      <p>χ² は2乗の和なので、どの分布も 0 以上の値だけをとります。どれも<b>右に裾が長い</b>形です。<b>平均は df</b> で、df ≥ 2 のときピークは df − 2 にあります。</p>
      <p>df が大きくなると、曲線は右へ動き、広がり、歪みも小さくなります（赤い曲線は df = ${M.FAM.lo} から ${M.FAM.hi} まで変化します）。カテゴリーが多いほど和の項が増えるので、H<sub>0</sub> が真でも、より大きな χ² が期待されます。</p>
      <p>したがって、同じ χ² でも、ある df では強い証拠になり、別の df ではまったく証拠にならないことがあります。上側の臨界値は次のとおりです。</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>裾 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>裾 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>大まかな目安：df に近い χ² は普通の値です。このキャンディーの ${f2(M.CHI)} は、df の ${M.DF} の2倍を超えています。</p>
      <p>χ² 分布は、この統計量の真の標本分布の近似にすぎません。すべての期待度数が 5 以上のときに精度が高く、そのためこの条件が重要です。</p>`,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "右に歪み、中心は df",
  },
  {
    kicker: '8.4', title: "分割表の期待度数", sub: "周辺度数から",
    body: `      <p class="lede">二元表（分割表）では、各期待度数は「行の合計×列の合計÷表全体の合計」で求めます。</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>成人 ${M.NT} 人を無作為に抽出し、年齢層と主なニュース源で分類しました。観測度数と、括弧内の期待度数です。</p>
      ${twoWay()}
      <p><b>なぜこうなるのか。</b>全体では、成人 ${M.NT} 人のうち ${M.COLT[w1]} 人（${pct(M.COLT[w1] / M.NT)}）が ${T.cols[w1]} でニュースを得ています。年齢層が関係ないなら、${T.rows[w0]} の成人 ${M.ROWT[w0]} 人でも同じ割合になるはずです。${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}。</p>
      <p>期待度数の周辺度数（合計）は、観測度数のものと同じです。図では1マスずつ求めます。赤いふたが期待度数、青いタイルがその元になる2つの合計です。</p>
      <p>小数はそのまま残しましょう。期待度数は多数の標本にわたる平均であり、実際に観測される度数ではありません。</p>`,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "各セルを行と列から求める",
  },
  {
    kicker: '8.5', title: "同質性か、独立性か？", sub: "調査の設計で決まる",
    body: `      <p class="lede">同じ二元表でも、2通りの設計から得られることがあります。どちらの設計かによって、使う検定が決まります。</p>
      <p><b>等質性</b>（左）：複数の母集団（または実験の群）から<i>別々に</i>無作為標本を取り、1つのカテゴリー変数を記録します。ここでは年齢層ごとに標本を取り、それぞれの人にニュース源をたずねます。行の合計は設計で決まります。</p>
      <p>H<sub>0</sub>：ニュース源の分布は3つの年齢層すべてで同じ。H<sub>a</sub>：ニュース源の分布は3つの年齢層で同じではない。</p>
      <p><b>独立性</b>（右）：1つの母集団から<i>1つ</i>の無作為標本を取り、各個人について2つのカテゴリー変数を記録します。固定されているのは表全体の合計だけで、各年齢層に何人入るかは偶然に左右されます。</p>
      <p>H<sub>0</sub>：成人において、年齢層とニュース源に関連はない（独立である）。H<sub>a</sub>：関連がある（独立ではない）。</p>
      <table class="data"><tr><th></th><th>等質性</th><th>独立性</th></tr>
        <tr><td>標本</td><td>母集団または群ごとに1つ</td><td>1つ</td></tr><tr><td>変数</td><td>1つ</td><td>2つ</td></tr>
        <tr><td>問い</td><td>各群で分布は同じか</td><td>関連があるか</td></tr></table>
      <p>計算は同じです。期待度数、χ²、df、p値を求めます。どちらも<b>条件</b>は同じで、無作為標本（または無作為割り当て）であること、各標本が母集団の10%以下であること、すべての期待度数が5以上であることです。</p>`,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "3つの標本か、1つか",
  },
  {
    kicker: '8.6', title: "分割表の検定を実行する", sub: "χ² と df = (r − 1)(c − 1)",
    body: `      <p class="lede">二元表では、χ² はすべてのマスについて (O − E)²/E を足し合わせたもので、df = (行数 − 1)(列数 − 1) です。</p>
      <p>ニュース源の標本は、2つの変数をもつ1つの標本です。そこで、α = ${T.alpha} で独立性の検定を行います。</p>
      <p>H<sub>0</sub>：成人において、年齢層と主なニュース源は独立である。H<sub>a</sub>：両者には関連がある。</p>
      <p><b>条件。</b>無作為標本であること。${M.NT} は全成人の10%未満であること。最小の期待度数は ${M.MIN_TE.toFixed(1)} で、5以上であること。</p>
      <p>各マスの寄与（赤い柱）：</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>なぜ (<i>r</i> − 1)(<i>c</i> − 1) なのか：周辺度数が固定されていると、表の 2 × 2 の部分を埋めれば、ほかのすべてのマスは合計から決まるからです。</p>
      <p>寄与が最も大きいのは、${bigT}（${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}：観測 ${M.TO[M.BIG_T[0]][M.BIG_T[1]]}、期待 ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)}）と、${T.rows[sec[0]]}、${T.cols[sec[1]]}（${f2(M.TC[sec[0]][sec[1]])}：観測 ${M.TO[sec[0]][sec[1]]}、期待 ${M.TE[sec[0]][sec[1]].toFixed(1)}）です。若い成人はオンラインに偏り、紙媒体から離れています。</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "9つの寄与",
  },
  {
    kicker: '8.6', title: "文脈に沿った結論", sub: "関連の証拠であり、原因ではない",
    body: `
      <p class="lede">p値は、自由度 df = (<i>r</i> − 1)(<i>c</i> − 1) のカイ二乗分布の曲線の下で、χ² より外側の面積である。結論は、母集団について、文脈に沿って述べる。</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>結論。</b><i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha} なので、H<sub>0</sub> を棄却する。成人において、年齢層と主なニュース源の間に関連があるという説得力のある証拠がある。</p>
      <p>棄却値による方法では：df = ${M.DF_T} のとき χ²* = ${f2(M.CRIT_T)} で、${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)} である。</p>
      <p><b>原因ではない。</b>これは観察研究である。検定でわかるのは関連であり、年齢がニュース源の選択を引き起こすかどうかはわからない。原因を示せるのは、処理群間の同質性を検定した無作為化実験だけである。</p>
      <p>同じ度数が3つの別々の標本から得られたのであれば、結論は次のようになる：ニュース源の分布は3つの年齢層で異なるという説得力のある証拠がある。</p>
      <p><b>よくある間違い。</b>仮説を標本について書く。度数の代わりに百分率を使う。期待度数ではなく観測度数を確認する。df = <i>rc</i> − 1 とする。<i>p</i> が大きいときに H<sub>0</sub> が真だと結論する。</p>
    `,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "df = 4 と裾",
  },
  {
    kicker: '8.7', title: "方法の選び方", sub: "比率の z か、χ² か",
    body: `      <p class="lede">カテゴリーデータでは、標本がいくつか、変数がいくつか、カテゴリーがいくつかで手法を選びます。</p>
      <table class="data"><tr><th>データ</th><th>手法</th></tr>
        <tr><td>1標本、2カテゴリーの変数、<i>p</i> についての主張</td><td><i>p</i> の1標本 <i>z</i> 検定（または区間）</td></tr>
        <tr><td>2標本または2群、2カテゴリーの変数</td><td><i>p</i><sub>1</sub> − <i>p</i><sub>2</sub> の2標本 <i>z</i></td></tr>
        <tr><td>1標本、複数カテゴリーの1変数、主張との比較</td><td>χ² 適合度検定、df = <i>k</i> − 1</td></tr>
        <tr><td>複数の標本または群、1変数</td><td>χ² 等質性検定、df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>1標本、2変数</td><td>χ² 独立性検定、df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>z の手法は推定ができ、信頼区間を与え、片側の H<sub>a</sub>（「より大きい」）も使えます。χ² 検定は検定だけで、H<sub>a</sub> に方向はありません。</p>
      <p>2群・2カテゴリーでは、両側 H<sub>a</sub> の2標本 <i>z</i> 検定と、χ² 等質性検定は同じp値になります（χ² = <i>z</i><sup>2</sup>）。</p>
      <p>まず設計を読みましょう。標本はどう取られ、各個人について何が記録されたのか。図では、各設計がデータに残す形を示し、問いごとに1つ選びます。</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "どの検定？",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `袋の中身を、1粒ずつ数えました。これが観測度数で、合計は ${G.n} になります。`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "主張から予測される度数：n に、主張された各割合を掛けたものです。袋を開ける前に、H₀ だけから求めます。", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "色ごとの観測度数 − 期待度数です。正のものも負のものもあり、合計は 0 になります。そのため、足す前にそれぞれを2乗します。", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `寄与 (O − E)²/E を色ごとに1ブロックとして積み重ねました。積み上げた高さが χ² です。破線は、α = ${G.alpha}、df = ${M.DF} の臨界値です。`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `主張どおりの混合比（黒）から、無作為に ${G.n} 個の袋を1つ抽出し、期待度数（青）と比べます。H₀ が真でも、度数はずれます。`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "まだなし"]]; } },
  simDots: { text: `点1つが、シミュレーションした袋1つの χ² です。赤い点は、実際の袋の ${f2(M.CHI)} 以上のものです。その割合が p値の推定になります。`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ 観測値", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `df = ${M.DF} の χ² 密度で、${M.SIM.n} 袋分に合わせてスケールしています。点がその下を埋めていきます。`, facts: () => [["曲線の平均", `${M.DF}`], ["点の平均", f2(M.SIM_MEAN)]] },
  simObs: { text: "実際の袋の χ² です。問いは、偶然だけでここまで右に行く頻度はどれくらいか、です。", facts: () => [['χ²', f2(M.CHI)], ["シミュレーションの p", f3(simP)]] },
  pdf: { text: `df = ${M.DF} の χ² 分布です。主張が真なら、統計量が袋ごとにどうばらつくかを表します。`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "p値：観測された χ² 以上の部分の面積です。数えるのは右の裾だけです。χ² が大きいことは H₀ に反する証拠ですが、小さいことはそうではありません。", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "袋から得た観測された χ²。", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `臨界値：その外側に面積の5%があります。これを超える χ² では p < ${G.alpha} です。`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "χ² 分布族から4つ。どれも右に歪み、負にはなりません。df が大きいほど曲線は右へ移り、より対称になります。", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "1つの χ² 曲線とその平均で、平均は df に等しくなります。曲線は 0 から始まり、裾に引かれて右へ伸びます。",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²* (0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `観測度数を1マスにつき1ブロックで表しています。成人 ${M.NT} 人の無作為標本1つです。`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "2つの変数が独立だったときの期待度数（青い影）：行の合計 × 列の合計 / 表全体の合計。赤いふたが、いま求めているマスです。",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["行の合計", `${M.ROWT[i]}`], ["列の合計", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "各行と各列の合計です。期待度数は、これだけから作られます。", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "各マスの (O − E)²/E です。いちばん高いところが、表が独立から最も離れている場所を示します。", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "9つの寄与を積み重ねたもの：表の χ² です。", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `df = ${M.DF_T} の χ² 分布です。`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "表のp値：その χ² より外側の面積です。", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "この表の χ²。", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `α = ${T.alpha}、df = ${M.DF_T} の臨界値です。`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "3つの母集団から、それぞれ別々に無作為標本を取り、1つの変数を記録します。各行に何人入るかはあらかじめ決まっています。検定：分布は同じか。", facts: () => [['samples', '3'], ['variables', "1（ニュースの情報源）"], ['test', "χ² 同質性検定"]] },
  indep: { text: "1つの母集団から無作為標本を1つ取り、各人について2つの変数を記録します。固定されているのは合計だけです。検定：変数どうしに関連はあるか。", facts: () => [['samples', '1'], ['variables', "2（年齢、ニュースの情報源）"], ['test', "χ² 独立性検定"]] },
  c1p: { text: "1標本、2つの結果をもつ1変数を、主張された p と比べます。", facts: () => [['procedure', "p の1標本 z"]] },
  c2p: { text: "独立な2標本（または2つの処置群）、2つの結果をもつ1変数です。", facts: () => [['procedure', "p₁ − p₂ の2標本 z"]] },
  cGof: { text: "1標本、複数カテゴリーの1変数を、主張された分布と比べます。", facts: () => [['procedure', "χ² 適合度検定"], ['df', "k − 1"]] },
  cHom: { text: "複数の標本または群、1つのカテゴリー変数：分布は一致するか。", facts: () => [['procedure', "χ² 同質性検定"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "1標本、2つのカテゴリー変数：両者に関連はあるか。", facts: () => [['procedure', "χ² 独立性検定"], ['df', "(r − 1)(c − 1)"]] },
};

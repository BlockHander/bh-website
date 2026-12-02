// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "第4章", title: "連続型確率変数", sub: "密度、面積、変数変換",
    body: `
      <p class="lede">1733年、アブラーム・ド・モアブルは、試行回数が多いときの二項分布が、なめらかな釣鐘形の曲線に近いことを見つけました。のちにガウスが天体観測の誤差に同じ曲線を使い、これが<b>正規分布</b>になりました。</p>
      <p>連続確率変数は、区間内のどんな値でもとることができます。身長、待ち時間、誤差などがそうです。正確にある1つの値をとる確率は 0 なので、代わりに<b>密度</b>で表し、確率はその下の<b>面積</b>になります。</p>
      <p>図は標準正規分布の密度です。赤い帯は、平均から標準偏差 1つ分、2つ分、3つ分以内の面積で、全体の ${f(100 * M.WITHIN[0], 1)}%、${f(100 * M.WITHIN[1], 1)}%、${f(100 * M.WITHIN[2], 1)}% を占めます。</p>
      <p>この章では、PDF と CDF、積分による期待値、一様分布とそれがほかのどんな分布も作れる理由、指数分布とその無記憶性、正規分布、確率変数の関数、そして指数分布とポアソン分布の個数を結びつけるポアソン過程を扱います。</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "釣鐘曲線",
  },
  {
    kicker: '4.1', title: "PDF と CDF", sub: "曲線の下の面積としての確率",
    body: `
      <p class="lede">確率変数 X が<b>連続</b>であるとは、<b>確率密度関数</b>（PDF）<i>f</i> をもつことです。この関数は <i>f</i>(<i>x</i>) ≥ 0 で、全体の面積が 1 であり、次を満たします。</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>密度は確率ではありません。1 より大きくなることもあり、確率になるのはその下の面積だけです。1点の面積は 0 なので P(X = <i>a</i>) = 0 であり、&lt; と ≤ のどちらを使っても答えは同じです。</p>
      <p><i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>)（[0, 2] 上）を考えます。その面積は ¾ (4 − 8/3) = 1 です。<b>CDF</b> F(<i>x</i>) = P(X ≤ <i>x</i>) は、左端から <i>x</i> までの面積です。</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>図では、赤い面積が PDF の上を掃き広がり、右の点が CDF を上って同じ数に達します。逆にたどると、PDF は CDF の傾きで、<i>f</i> = F′ です。したがって P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)} です。</p>
      <p>期待値は和を積分に変えたもので、LOTUS も同じように働きます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "PDF の下の面積、CDF の高さ",
  },
  {
    kicker: '4.2', title: "一様分布と普遍性", sub: "1つの一様乱数から、どんな分布も作れる",
    body: `
      <p class="lede">X が (<i>a</i>, <i>b</i>) 上で<b>一様</b>であるとは、密度が平らで、区間上で <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>) であることです。確率は長さに比例します。平均は中点の (<i>a</i> + <i>b</i>)/2、分散は (<i>b</i> − <i>a</i>)²/12 です。</p>
      <p>(0, 1) 上の一様分布は、ほかのあらゆる分布の素材です。<b>一様分布の普遍性：</b>F が連続で増加する CDF で、U ~ Unif(0, 1) のとき、</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>逆も成り立ちます。X の CDF が F なら、F(X) は Unif(0, 1) に従います。</p>
      <p>図では、CDF が F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup> の指数分布でこれを行います。<i>u</i> = 1 − e<sup>−<i>x</i></sup> を解くと <i>x</i> = −ln(1 − <i>u</i>) になります。各赤い球は左の一様な高さ <i>u</i> から出発し、曲線まで横に進んで、その下の <i>x</i> に落ちます。${M.UNI.n} 個の一様乱数が、e<sup>−<i>x</i></sup> の形をしたヒストグラムに積み上がります。</p>
      <p>コンピュータはこうやってシミュレーションします。乱数生成器が一様乱数を出し、逆CDFがそれをほかのあらゆる分布に変えます。Expo(1) の中央値は F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)} です。</p>`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "一様な高さを逆CDFに通す",
  },
  {
    kicker: '4.3', title: "指数分布", sub: "記憶のない待ち時間",
    body: `
      <p class="lede">X ~ Expo(λ) の密度は <i>x</i> &gt; 0 で λe<sup>−λ<i>x</i></sup> なので、P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup> です。平均は 1/λ、分散は 1/λ² です。電話、崩壊、故障などの待ち時間のモデルになります。</p>
      <p>待ち時間が平均 ${B.mean} 分の指数分布に従うバスを考えます（λ = 1/${B.mean}）。${B.s} 分より長く待つ確率は e<sup>−1</sup> = ${f(M.P_GT10, 4)} で、待ち時間の中央値は ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} 分と、平均より短くなります。</p>
      <p>では、すでに ${B.s} 分待ったとします。指数分布は<b>無記憶</b>です。</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>すでに待った時間は何の影響も与えません。図がその理由を示します。密度の ${B.s} より先の赤い裾を取り、${B.s} 分だけ左にずらして、1/P(X &gt; ${B.s}) = e 倍に引き伸ばします。すると、曲線全体にぴったり重なります。ここまで待ったと分かっていても、残りの待ち時間は新しい Expo(1/${B.mean}) です。</p>
      <p>この性質をもつ連続分布は指数分布だけです。電球や人の寿命は無記憶ではありません（すり減っていくからです）が、次の放射性崩壊までの時間は無記憶です。</p>`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "裾がふたたび曲線全体になる",
  },
  {
    kicker: '4.4', title: "正規分布", sub: "釣鐘曲線と 68–95–99.7 の法則",
    body: `
      <p class="lede"><b>標準正規分布</b> Z ~ N(0, 1) の密度は φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π) です。その CDF Φ は初等関数の式では表せず、表で引くか、計算して求めます。</p>
      <p>平均 μ、標準偏差 σ の正規分布は X = μ + σZ で、N(μ, σ²) と書きます。確率を求めるには<b>標準化</b>します。平均を引いて σ で割ります。</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>IQ は N(${IQ.mu}, ${IQ.sd}²) になるように調整されています。${IQ.cut} を超える得点は <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} 標準偏差だけ上なので、P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)} で、約 ${Math.round(1 / M.P_IQ)} 人に1人です。</p>
      <p>図の帯は ±1σ、±2σ、±3σ と順に広がり、${f(100 * M.WITHIN[0], 2)}%、${f(100 * M.WITHIN[1], 2)}%、${f(100 * M.WITHIN[2], 2)}% になります。正確な 95% 点は Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)} です。</p>
      <p>正規分布は対称なので、Φ(−<i>z</i>) = 1 − Φ(<i>z</i>) です。独立な正規分布に従う変数の和は正規分布に従い、平均どうし、分散どうしが足されます。そして中心極限定理（第6章）により、ほとんどどんな形でも、独立な多数の部分の和はほぼ正規分布になります。釣鐘曲線がいたるところに現れるのはそのためです。</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "標準偏差 1つ分、2つ分、3つ分以内",
  },
  {
    kicker: '4.5', title: "確率変数の関数", sub: "CDF 法と変数変換",
    body: `
      <p class="lede">X が連続で Y = <i>g</i>(X) のとき、Y の密度は <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>)) ではありません。確実な求め方は CDF を経由する方法です。</p>
      <p>X ~ Unif(0, 1)、Y = X² とします。0 &lt; <i>y</i> &lt; 1 のとき、</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>したがって P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)} で、2乗した値の半分が下側の4分の1に入ります。1より小さい数を2乗すると小さくなり、0 に近いほどその度合いが大きいので、引いた値はそこに積み上がります。図では、各赤い球が一様な <i>x</i> から曲線まで上がり、左に曲がって <i>y</i> = <i>x</i>² へ進みます。左の青い棒は Y のヒストグラムで、曲線 1/(2√<i>y</i>) の下にあります。</p>
      <p>逆関数 <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>) をもつ増加（または減少）関数 <i>g</i> では、これが<b>変数変換</b>の公式になります。</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>ここで <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>) です。平均だけなら密度は要りません。LOTUS から E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)} です。これは (EX)² = 1/4 ではありません。一般に E(<i>g</i>(X)) ≠ <i>g</i>(E X) です。</p>`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "一様乱数を2乗する",
  },
  {
    kicker: '4.6', title: "ポアソン過程", sub: "指数分布の間隔とポアソン分布の個数",
    body: `
      <p class="lede">率 λ の<b>ポアソン過程</b>とは、時間の中で起こる到着の流れで、長さ <i>t</i> のどの区間の到着数も Pois(λ<i>t</i>) に従い、重ならない区間の個数が独立であるものです。</p>
      <p>同じ過程を、間隔で表すこともできます。最初の到着までの時間が <i>t</i> より長いのは、[0, <i>t</i>] に到着がまったくないときちょうどなので、</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>最初の待ち時間は Expo(λ) に従い、無記憶性により、以降の間隔もすべて新しい独立な Expo(λ) です。<i>n</i> 番目の到着時刻はそのうち <i>n</i> 個の和で、Gamma(<i>n</i>, λ) です。</p>
      <p>図は λ = 毎分 ${PP.rate} で一時間をシミュレーションします。到着は ${M.ARRIVALS.length} 回（期待値は ${PP.rate * PP.minutes}）で、平均の間隔は ${f(M.MEAN_GAP, 3)} 分、1/${PP.rate} = ${f(1 / PP.rate, 3)} と比べられます。右側では、青い棒が到着数 0、1、2、… の分を数え、赤い印は、独立な 60 個の Pois(${PP.rate}) の個数から期待される値です。</p>
      <p>ある一分間に到着がない確率は e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}、間隔が三十秒より長い確率は e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)} です。電話相談窓口への着信、ガイガーカウンターのクリック音、試合のゴールは、よくこのようにモデル化されます。</p>`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "一時間の到着",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "PDF f(x) = ¾ x(2 − x)（[0, 2] 上）。全体の面積は 1。高さは確率ではなく密度。", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "x までの f の下の面積：P(X ≤ x)。", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "CDF、F(x) = (3x² − x³)/4。0 から 1 まで増加し、各 x での傾きは f(x)。", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "Expo(1) の CDF、F(x) = 1 − e^(−x)。逆向きに読むと、高さ u を x = −ln(1 − u) に変える。", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "ここまでの引いた数について、x = −ln(1 − u) のヒストグラムを密度として尺度を合わせ、e^(−x) と比べる。", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["ここまでの平均", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "(0, 1) 上の一様乱数 u：それぞれ高さ u で CDF まで横に進み、その x まで落ちる。", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `平均 ${B.mean} 分の待ち時間の密度：λe^(−λx)、λ = 1/${B.mean}。`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `${B.s} 分より先の密度の部分。左にずらして e 倍に引き伸ばすと曲線全体になる：待ち時間に記憶はない。`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "標準正規密度、φ(z) = e^(−z²/2)/√(2π)。軸の下には、同じ点を IQ の目盛り N(100, 15²) で示す。", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "平均から標準偏差 k 個分以内の面積。", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["IQ の範囲", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²：(0, 1) の各 x は、より小さい y に移る。", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "ここまでの引いた数について、Y = X² のヒストグラムを密度として示し、1/(2√y) と比べる。", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["ここまでの平均", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "(0, 1) 上の X の一様乱数。", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "1時間を10分ごとの行に分け、1分ごとに目盛りを付ける。", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `毎分 ${PP.rate} の率での到着。到着の間隔は独立な Expo(${PP.rate})。`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["ここまでの到着数", `${M.ARRIVALS.filter(t => t < T).length}`], ["平均の間隔", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "ここまでの分のうち、到着が 0、1、2、… 回だった分の数。", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `独立な 60 個の Pois(${PP.rate}) の個数から期待される値。`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};

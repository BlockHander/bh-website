// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${+(100 * x).toFixed(1)}%`;
const D = M.DRAW, S = M.SIM, A = M.APPLE, P = M.PROP, PD = M.PD, X = M.XB, MD = M.MD;
const xbar = "<i>x̄</i>", phat = "<i>p̂</i>";
const lastSum = M.CLT_SUM[2], firstSum = M.CLT_SUM[0];

export const PAGES = [
  {
    kicker: "第5章", title: "標本分布", sub: "統計量がどうばらつくか",
    body: `      <p class="lede">無作為標本から計算した統計量は、標本ごとに変わります。その<b>標本分布</b>は、どれだけ、どのようなパターンで変わるかを表します。</p>
      <p>上の盤は母集団で、大規模な学校の全生徒が去年の夏に読んだ本の冊数です。右に歪んでおり、平均は μ = ${M.MU.toFixed(2)} 冊、標準偏差は σ = ${M.SIGMA.toFixed(2)} 冊です。</p>
      <p>一度に10人の生徒を無作為に選びます（赤）。その平均 ${xbar} は円錐がつり合う位置で、下のドットプロットに落ちます。${D.k} 個の標本を取ると、平均の中心は ${M.DRAW_SUM.mean.toFixed(2)} で μ に近く、標準偏差はわずか ${M.DRAW_SUM.sd.toFixed(2)} です。平均の山は母集団よりずっと対称に近い形です。</p>
      <p>この章では、標本がなぜ異なるのか、正規モデルがそれらについて何を表すのか、そして ${phat} と ${xbar} の標本分布の中心・ばらつき・形を、単独の場合も差の場合も扱います。これらは、この先の単元のすべての信頼区間と検定の土台になります。</p>`,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "標本を何度も取る",
  },
  {
    kicker: '5.1', title: "なぜ私の標本はあなたの標本と違うのか？", sub: "標本変動",
    body: `      <p class="lede">同じ母集団から無作為標本を取っても、統計量の値は標本ごとに異なります。これが<b>標本変動</b>で、誤りではありません。</p>
      <p>冒頭の例から、${D.n} 人の生徒の最初の ${M.FIRST} 個の標本と、その平均です。</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>標本</th><th>読んだ本の冊数</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>母平均 μ = ${M.MU.toFixed(2)} とぴったり一致する標本はありません。どれも偶然だけでずれています。誰が選ばれるかは無作為なので、統計量も無作為に決まります。</p>
      <p>この変動にはパターンがあります。多くの標本では、${xbar} の値は μ の周りに集まり、標本が大きいほどより密に集まります。このパターンがわかれば、標本の結果が真の値からどれくらい離れていそうかが言えて、結果が意外かどうかも判断できます。</p>
      <p>無作為抽出があるからこそ、このパターンは予測できます。1つのクラスの生徒のような便宜的標本は、毎回同じ方向にずれる可能性があり、どれだけずれるかを示す公式はありません。</p>`,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "一度に10人の生徒",
  },
  {
    kicker: '5.1', title: "ただの偶然か？", sub: "シミュレーションで確率を推定する",
    body: `      <p class="lede"><b>シミュレーション</b>は、偶然に左右される過程を何度も模倣します。何かが起こった繰り返しの割合が、その確率の推定値になります。</p>
      <p>ある町議会は、有権者の半分、<i>p</i> = ${S.p} が新しい公園に賛成だと主張しています。${S.n} 人の有権者の無作為標本で、${S.obs} 人が賛成と答えました：${phat} = ${M.SIM_OBS.toFixed(3)}。主張が正しいとき、これは偶然で簡単に起こる範囲を超えているでしょうか？</p>
      <p><b>モデル。</b>各有権者は確率 ${S.p} で賛成と答えます（コイン投げ、またはランダムな数字：0〜4 が賛成、5〜9 が反対）。1回の試行は ${S.n} 人で、${phat} を記録します。これを ${S.k} 回繰り返します。図がそれを実行します。赤い球は賛成です。</p>
      <p><b>結果。</b>${S.k} 個のシミュレーション標本のうち ${M.SIM_TAIL} 個が ${phat} ≥ ${M.SIM_OBS.toFixed(3)} となったので、推定確率は ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)} です。（二項分布の正確な値は ${M.SIM_EXACT.toFixed(3)} です。）</p>
      <p><b>結論。</b>有権者の半分が公園に賛成なら、これ以上高い結果が出るのは約 ${Math.round(100 * M.SIM_EST)}% にすぎません。これは珍しいので、この標本は半数より多くが賛成であるという証拠になります。ただし主張が誤りだと証明するものではありません。起こりにくい結果も実際に起こります。</p>
      <p>${S.k} をもう一度実行すると、数はわずかに変わります。繰り返しを増やすほど、確率の推定は良くなります。</p>`,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "主張が正しいとすると",
  },
  {
    kicker: '5.2', title: "正規分布を見直す", sub: "面積と境界値",
    body: `      <p class="lede">正規分布では、確率は曲線の下の面積です。標準化してから、面積を求めます。</p>
      <p>ある果樹園のリンゴの重さは、μ = ${A.mu} g、σ = ${A.sigma} g のほぼ正規分布です。<b>z 値</b>は、ある値が平均から標準偏差いくつ分離れているかを表します。</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>面積。</b>重さが ${A.a} g から ${A.b} g の間のリンゴは、全体のどれだけの割合でしょうか？</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>リンゴの約 ${pct(M.P_AB)} です（赤）。${A.b} g より重いものは、その ${M.P_OVER_B.toFixed(3)} です。</p>
      <p><b>境界値。</b>重い方から10%に入るには、リンゴはどれだけ重い必要があるでしょうか？ 下側の面積が 0.90 になる z は ${f(M.Z_TOP)} なので、<i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g です（青）。</p>
      <p>試験では、解答の過程を示します。分布とそのパラメータ、境界値と求める面積、またはラベル付きの図を書いてください。normalcdf(…) のような電卓の構文だけでは点がもらえません。</p>`,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "面積としての確率",
  },
  {
    kicker: '5.2', title: "母数と統計量", sub: "固定された数と確率的に変わる数",
    body: `      <p class="lede"><b>母数</b>は母集団を表し、<b>統計量</b>は標本を表します。統計量は母数を推定するために使います。</p>
      <table class="data">
        <tr><th></th><th>母数</th><th>統計量</th></tr>
        <tr><td>平均</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>標準偏差</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>比率</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>この果樹園のすべてのリンゴの平均の重さ μ = ${A.mu} g（青）は母数で、固定された1つの値であり、たいていは未知です。${M.APS.n} 個のリンゴの無作為標本では ${xbar} = ${M.APS_M[0].toFixed(1)} g、<i>s</i> = ${M.APS_S[0].toFixed(1)} g となりました。これらは統計量です。次の標本では ${xbar} = ${M.APS_M[1].toFixed(1)} g でした。</p>
      <p>標本は無作為なので、統計量は確率変数です。同じ大きさのすべての可能な標本について、統計量がとる値の確率分布を、その<b>標本分布</b>といいます。</p>
      <p>見分け方：その数が母集団全体から得られたもの（母数）か、手元のデータから得られたもの（統計量）かを考えます。母数にはギリシャ文字か <i>p</i> を使い、統計量にはローマ字かハット記号を使います。</p>`,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ は変わらず、x̄ は動く",
  },
  {
    kicker: '5.3', title: "中心極限定理", sub: "平均は正規分布に近づく",
    body: `      <p class="lede"><b>中心極限定理</b>（CLT）：<i>n</i> が十分大きいとき、母集団の形に関係なく、${xbar} の標本分布はほぼ正規分布になります。</p>
      <p>図では、冒頭の右に歪んだ母集団から、各サイズで ${M.CLT.k} 個の無作為標本を取り、その平均をプロットします。</p>
      <table class="data">
        <tr><th><i>n</i></th><th>${xbar} の平均</th><th>${xbar} の SD</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>3つのことが同時に成り立ちます。中心は μ = ${M.MU.toFixed(2)} のままです。ばらつきは σ/√<i>n</i> のように小さくなります。そして形が変わります。<i>n</i> = ${firstSum.n} では平均はまだ右に歪んでいますが、<i>n</i> = ${lastSum.n} では赤い正規曲線がよく当てはまります。</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>どれだけ大きければ十分かは母集団によります。歪みが大きいほど、<i>n</i> を大きくする必要があります。AP の目安は <i>n</i> ≥ 30 です。</p>
      <p>よくある間違い：CLT は ${xbar} の分布についての定理で、データの分布についてのものではありません。歪んだ母集団からの大きな標本は、やはり歪んで見えます。正規の形に積み上がるのは、そうした標本を多数取ったときの平均です。</p>`,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "歪んだ分布から正規分布へ",
  },
  {
    kicker: '5.4', title: "偏りのある点推定と偏りのない点推定", sub: "ねらいと精度",
    body: `      <p class="lede">母数を推定するために使う統計量が<b>点推定量</b>です。その標本分布の平均が母数に等しいとき、<b>不偏</b>であるといいます。</p>
      <p>それぞれの的が1つの推定量です。青い的の中心が母数で、各ダーツは1つの無作為標本からの推定値です。</p>
      <p><b>偏り</b>は中心についてのものです。上の2つの推定量は的の中心に集まるので、不偏です。下の2つは標本ごとに一方にずれて当たるので、偏りがあります。</p>
      <p><b>ばらつき</b>は広がりについてのものです。推定値が標本ごとにどれだけ散らばるかを表します。左の2つはばらつきが小さく、右の2つは大きいです。最良の推定量（赤）は、偏りもばらつきも小さいものです。</p>
      <p>${xbar} は μ の不偏推定量で、${phat} は <i>p</i> の不偏推定量です。5.3 では、どの <i>n</i> でも ${xbar} は μ を中心にしていました。標本の最大値は母集団の最大値に対して偏りがあります。それより大きくなることはなく、たいていは小さくなるからです。</p>
      <p><b>標本を大きくするとばらつきは減りますが、偏りは減りません。</b>5.3 では、${xbar} の SD は <i>n</i> = ${M.N_SMALL.n} の ${M.N_SMALL.sd.toFixed(2)} から <i>n</i> = ${M.N_LARGE.n} の ${M.N_LARGE.sd.toFixed(2)} に下がりました。しかし自発的回答調査のような偏りのある方法は、何人が答えても偏ったままです。外れ方がより正確になるだけです。</p>`,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "ねらいとばらつき",
  },
  {
    kicker: '5.5', title: "p̂ の標本分布", sub: "中心 p、ばらつき √(p(1 − p)/n)",
    body: `      <p class="lede">標本比率 ${phat} の標本分布は、平均が <i>p</i> で、標準偏差は <i>n</i> が大きくなるにつれて小さくなります。</p>
      <p>${P.N.toLocaleString('en-US')} 人の生徒がいる学区で、${P.p * 100}% が徒歩通学です（赤いビーズ）。図では ${P.n} 人の生徒の無作為標本を取り、各標本の ${phat} をドットプロットに落とします。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>${phat} の平均</th><th>${phat} の SD</th></tr>
        <tr><td>${P.k} 個のシミュレーション標本</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>公式</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>SD の解釈。</b>この学区から ${P.n} 人の生徒を無作為に選ぶと、徒歩通学の標本比率は、真の比率 ${P.p} から、ふつう約 ${M.PROP_SD.toFixed(3)} ずれます。</p>
      <p><i>n</i> は平方根の中にあるため、標本の大きさを4倍にすると SD は半分になります。${4 * P.n} 人の標本なら ${(M.PROP_SD / 2).toFixed(4)} になります。</p>`,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "何度もすくう",
  },
  {
    kicker: '5.5', title: "p̂ がほぼ正規分布になるとき", sub: "10%条件と大きな度数の条件",
    body: `      <p class="lede">${phat} について公式と正規モデルを使うには、2つの条件が必要です。計算の前に、文脈に沿って両方を確認しましょう。</p>
      <p><b>10%条件。</b>非復元抽出では、<i>n</i> ≤ 母集団の10% のとき、抽出は独立とみなせるほど近くなります。ここでは ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N} なので、σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)} を使えます。</p>
      <p><b>大きな度数の条件。</b><i>np</i> ≥ 10 かつ <i>n</i>(1 − <i>p</i>) ≥ 10 のとき、標本分布はほぼ正規分布になります。ここでは ${P.n}(${P.p}) = ${M.PROP_NP}、${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ} で、どちらも10以上です。度数が小さいと、分布は近いほうの端（0 または 1）から離れる向きにゆがみます。</p>
      <p><b>確率。</b>${P.n} の標本で、徒歩通学者が少なくとも ${P.cut * 100}% である確率はどのくらいでしょうか。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>色をつけた裾の部分です。シミュレーションした ${P.k} 個の標本のうち、${Math.round(M.PROP_SIMTAIL * P.k)} 個が ${phat} ≥ ${P.cut} でした：${M.PROP_SIMTAIL.toFixed(2)}。モデルに近い値です。</p>
      <p>この条件の確認では、${phat} ではなく母数 <i>p</i> を使います。標本分布は真の比率に属しているからです。</p>`,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "p̂ の正規モデル",
  },
  {
    kicker: '5.6', title: "標本比率の差", sub: "比率で2つの群を比べる",
    body: `      <p class="lede">独立な2つの無作為標本では、差 ${phat}<sub>1</sub> − ${phat}<sub>2</sub> に固有の標本分布があり、その中心は <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub> です。</p>
      <p>地区1は5.5の地区です：${P.p * 100}% が徒歩通学で、標本の大きさは ${PD.n1}。地区2では ${PD.p2 * 100}% が徒歩通学で、標本の大きさは ${PD.n2}。標本の組ごとに差（赤いバー）が得られ、ドットプロットに落ちます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>差であっても、分散は足し算します。偶然の要因が独立に2つあるので、差はどちらか1つだけの場合よりばらつきます。足せるのは標準偏差ではなく分散です。</p>
      <p><b>条件。</b>独立な無作為標本であること。それぞれが母集団の10%未満であること。4つの度数がすべて10以上であること：${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}。このとき標本分布はほぼ正規分布になります。</p>
      <p><b>確率。</b>地区2の標本のほうが比率が高くなるのは、どのくらいの頻度でしょうか。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>地区1のほうが実際には徒歩通学者が多いのに、約 ${Math.round(100 * M.PD_LESS0)}% の確率でそうなります。図では、${Math.round(M.PD_SIMLESS * PD.k)} 個 / ${PD.k} 個の差が0を下回りました。</p>`,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "2つの標本、1つの差",
  },
  {
    kicker: '5.7', title: "x̄ の標本分布", sub: "中心 μ、ばらつき σ/√n",
    body: `      <p class="lede">標本平均 ${xbar} の標本分布は、平均が μ、標準偏差が σ/√<i>n</i> です。</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>果樹園のリンゴが N(${X.mu}, ${X.sigma}) に従うとき、無作為に選んだ ${X.n} 個の平均重量の標準偏差は ${M.XB_SE} g です。赤い曲線で、母集団の3分の1の幅です。</p>
      <p><b>形。</b>母集団が正規分布なら、${xbar} はどんな <i>n</i> でも正規分布です。そうでなければ、<i>n</i> ≥ 30 のとき中心極限定理により ${xbar} はほぼ正規分布になります。ゆがんだ母集団や不明な母集団から小さい標本をとる場合は、どちらも成り立たず、正規分布での計算は正当化できません。標準偏差の公式にも10%条件が必要です。</p>
      <p><b>確率。</b>${X.cut} g を超えるリンゴ1個は <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)} です。${X.n} 個の平均が ${X.cut} g を超える場合は <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)} です：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>重いリンゴ1個はよくありますが、${X.n} 個の平均が重いことはまれです。標本の中で軽いリンゴと重いリンゴが打ち消し合うからです。よくある間違いは、${xbar} についての問いなのに σ で割ってしまうことです。</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "√n 分だけ狭くなる",
  },
  {
    kicker: '5.8', title: "標本平均の差", sub: "平均で2つの群を比べる",
    body: `      <p class="lede">2つの母集団からの独立な無作為標本では、${xbar}<sub>1</sub> − ${xbar}<sub>2</sub> の平均は μ<sub>1</sub> − μ<sub>2</sub>、分散は2つの分散の和です。</p>
      <p>品種Aのリンゴの重さは N(${MD.A.mu}, ${MD.A.sigma}) g、品種Bは N(${MD.B.mu}, ${MD.B.sigma}) です。Aを ${MD.A.n} 個、Bを ${MD.B.n} 個無作為に選び、平均を比べます（上の板の赤いバー）。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>形。</b>どちらの母集団も正規分布なので、差も正規分布です。そうでなければ、中心極限定理のために各標本で <i>n</i> ≥ 30 が必要です。各標本は母集団の10%未満で、標本どうしは独立でなければなりません。</p>
      <p><b>確率。</b>Bの標本の平均のほうが重くなる確率はどのくらいでしょうか。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>まれです。この標本の大きさでは、重いほうの品種のほうがほぼ必ず平均も重くなります。標本が小さければ、赤い曲線は広がり、色をつけた面積は大きくなります。</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "2つの平均、1つの差",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `学校の全生徒を、昨年の夏に読んだ本の冊数で表したもの。ほとんどの生徒は少なく、少数が多く読みます：右に裾が長い分布です。平均 μ（青）は、長い裾のためにピークより右に引かれます。`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["読み取りなし", `${M.POP.pct[0]}%`]] },
  tray: { text: `無作為に選んだ ${D.n} 人の生徒。各ボールは、その生徒が読んだ本の冊数の位置にあります。円錐は標本平均 x̄ で、標本がつり合う位置です。`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `${D.k} 人すべてを選択済み`]]; } },
  xbars: { text: `1つの点が1つの標本の平均です。点は μ（青）を中心に集まり、母集団よりずっと小さくばらつきます。これが x̄ の標本分布で、標本を1つずつ重ねてつくります。`,
    facts: s => { const { i } = drawNow(s); return [["ここまでの平均", `${i}`], ["それらの平均", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["それらの標準偏差", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `${S.n} 人の有権者からなるシミュレーション標本1つ。主張を組み込んであり、各人は確率 ${S.p} で「はい」（赤）と答えます。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `シミュレーションした各標本の p̂。p = ${S.p} のとき、偶然だけで得られる結果です。点は ${S.p} 付近を中心に集まります。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["ここまでの試行回数", `${i}`], ["p̂ の平均", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `実際の結果と同じかそれ以上に極端なシミュレーション標本（p̂ ≥ ${M.SIM_OBS.toFixed(3)}）。その割合は、主張が正しいときにこのような結果が出る確率の推定値です。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["それ以上", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["厳密（二項分布）", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `無作為に選んだリンゴ1個の重さ：ほぼ正規分布です。曲線の下の全面積は1です。`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `${A.a} g から ${A.b} g の間のリンゴ。その割合がこの面積です。両端を標準化して、間の面積を求めます。`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `最も重い10%のリンゴは、この線より上にあります。逆向きに求めます：下側の面積0.90から z を求め、x = μ + zσ とします。`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `無作為に選んだ ${M.APS.n} 個のリンゴ。各ボールはその重さの位置にあります。数秒ごとに新しい標本になります。`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["重さ (g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `標本平均：統計量です。標本ごとに変わり、μ を推定します。`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `母平均：母数です。どの標本をとっても同じ、固定された1つの数です。`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `冒頭の母集団：右に裾が長い分布です。下のヒストグラムはすべて、この母集団からの標本でつくられています。`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `大きさ ${c.n} の無作為標本 ${M.CLT.k} 個。その平均のヒストグラムと、平均 μ、標準偏差 σ/√${c.n} の正規曲線です。${j === 0 ? "まだ歪んでいる：n が小さすぎる。" : j === 1 ? "すでにほぼ左右対称。" : "正規曲線が当てはまる：中心極限定理のはたらき。"}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["ここまでの標本数", `${L}`], ["x̄ の平均", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["x̄ の標準偏差", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "ダーツは母数から離れた位置に集まっています。どの標本も同じ向きにずれています。" : "ダーツは母数を中心に集まる。"} ${t.sd > 0.4 ? "ダーツは大きく散らばっています。どの推定値も大きくはずれる可能性があります。" : "密集している。"}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `母集団をビーズの入った瓶で表したもの：徒歩通学の生徒は赤です。瓶は生徒 ${P.N.toLocaleString('en-US')} 人全員を表します。`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `生徒 ${P.n} 人の無作為標本1つ。赤の割合が p̂ です。`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `これまでのすべての標本の p̂：p（青）を中心とし、標準偏差は √(p(1 − p)/n) に近い値です。`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["ここまでの標本数", `${i}`], ["p̂ の平均", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["p̂ の標準偏差", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `正規モデル N(p, √(p(1 − p)/n))。大きな度数の条件で正当化されます。色をつけた裾は P(p̂ ≥ ${P.cut}) です。`, facts: () => [["np, n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `独立に標本をとった2つの地区。真の比率の差は ${f(M.PD_MU)} です。`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `標本の組1つ：同じ目盛り上の p̂₁（黒）と p̂₂（青）。両者の間の赤いバーが p̂₁ − p̂₂ です。`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `これまでのすべての標本の組の差：p̂₁ − p̂₂ の標本分布です。`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["ここまでのペア数", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["公式による標準偏差", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `p̂₁ − p̂₂ の正規モデル。0より左の色をつけた面積は、地区2の標本のほうが高くなる確率です。`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `リンゴ1個の重さ。色つき：${X.cut} g を超えるリンゴ。`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `${X.n} 個のリンゴの平均重量：中心は同じで、ばらつきは3分の1です。色つき：平均が ${X.cut} g を超える標本。`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `リンゴ ${X.n} 個の無作為標本1つ（黒）とその平均（赤）。値は母集団と同じようにばらつきますが、平均はほとんど動きません。`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["最も軽い値、最も重い値", `${Math.min(...X.samples[i]).toFixed(1)}、${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `品種Aのリンゴ ${MD.A.n} 個の標本の平均。`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["この A 標本の x̄", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `品種Bのリンゴ ${MD.B.n} 個の標本の平均。`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["この B 標本の x̄", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>：どちらの母集団も正規分布なので、正規分布です。点はこれまでに得られた差で、色をつけた面積は P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0) です。`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["この差", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};

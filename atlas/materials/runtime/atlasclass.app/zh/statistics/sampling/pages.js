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
    kicker: "第 5 章", title: "抽样分布", sub: "统计量如何变化",
    body: `
      <p class="lede">由随机样本计算出的统计量会因样本而异。它的<b>抽样分布</b>说明变化有多大、呈现什么规律。</p>
      <p>上方的板子表示总体:一所大型学校里每位学生去年暑假读的书的数量。它呈右偏分布,均值 μ = ${M.MU.toFixed(2)} 本,标准差 σ = ${M.SIGMA.toFixed(2)} 本。</p>
      <p>每次随机抽取 10 名学生(红色)。他们的均值 ${xbar} 就是圆锥平衡他们的位置,并落入下方的点图中。抽取 ${D.k} 个样本后,这些均值的中心为 ${M.DRAW_SUM.mean.toFixed(2)},接近 μ,标准差只有 ${M.DRAW_SUM.sd.toFixed(2)}。它们堆成的形状比总体对称得多。</p>
      <p>本章就讲这堆均值:样本为什么会不同,正态模型能告诉我们什么,以及 ${phat} 和 ${xbar} 的抽样分布的中心、离散程度和形状,包括单个统计量和它们的差。它们是后面各单元中每个置信区间和检验的基础。</p>`,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "一个又一个样本",
  },
  {
    kicker: '5.1', title: "为什么我的样本和你的不一样?", sub: "抽样变异性",
    body: `
      <p class="lede">来自同一总体的不同随机样本,统计量的取值也不同。这称为<b>抽样变异</b>,它不是错误。</p>
      <p>开篇中前 ${M.FIRST} 个样本(每个样本 ${D.n} 名学生)及其均值:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>样本</th><th>读书数量</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>没有哪个样本恰好等于总体均值 μ = ${M.MU.toFixed(2)};每个样本的偏差都只是偶然造成的。抽到哪些学生是随机的,所以统计量也是随机的。</p>
      <p>这种变化有规律。在许多样本中,${xbar} 的取值聚集在 μ 周围,样本越大,聚集得越紧。了解这一规律,就能说明样本结果可能偏离真值多远,从而判断某个结果是否出人意料。</p>
      <p>随机选取使这一规律可以预测。方便样本,例如一个班的学生,可能每次都朝同一方向偏离,而且没有公式能说明偏离多少。</p>`,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "每次抽十名学生",
  },
  {
    kicker: '5.1', title: "只是偶然吗?", sub: "用模拟估计概率",
    body: `
      <p class="lede"><b>模拟</b>是多次重复模仿一个随机过程。某事件发生的重复次数所占的比例,可以估计它的概率。</p>
      <p>某镇议会声称,一半选民支持新建公园,即 <i>p</i> = ${S.p}。在 ${S.n} 名选民的随机样本中,有 ${S.obs} 人回答支持:${phat} = ${M.SIM_OBS.toFixed(3)}。如果这一说法成立,这个结果是否超出了偶然容易产生的范围?</p>
      <p><b>模型。</b>每位选民以概率 ${S.p} 回答支持(用抛硬币或随机数字:0–4 表示支持,5–9 表示不支持)。一次试验是 ${S.n} 位选民;记录 ${phat}。重复 ${S.k} 次。图中演示了这一过程:红球表示支持。</p>
      <p><b>结果。</b>在 ${S.k} 个模拟样本中,有 ${M.SIM_TAIL} 个满足 ${phat} ≥ ${M.SIM_OBS.toFixed(3)},所以估计的概率为 ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)}。(二项分布的精确值为 ${M.SIM_EXACT.toFixed(3)}。)</p>
      <p><b>结论。</b>如果一半选民支持公园,出现至少这么高的结果只有约 ${Math.round(100 * M.SIM_EST)}% 的可能。这是不寻常的,所以样本提供了一些证据,说明支持的人超过一半。但这并不能证明该说法是错的:小概率事件也会发生。</p>
      <p>再运行一次 ${S.k},得到的计数会略有不同。重复次数越多,对概率的估计越好。</p>`,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "如果该说法为真",
  },
  {
    kicker: '5.2', title: "再谈正态分布", sub: "面积与分位点",
    body: `
      <p class="lede">对于正态分布,概率就是曲线下的面积。先标准化,再求面积。</p>
      <p>某果园苹果的重量近似服从正态分布,μ = ${A.mu} g,σ = ${A.sigma} g。<b>z 分数</b>表示一个值与均值相差多少个标准差:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>求面积。</b>重量在 ${A.a} g 到 ${A.b} g 之间的苹果占多大比例?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>约有 ${pct(M.P_AB)} 的苹果(红色)。重量超过 ${A.b} g 的占 ${M.P_OVER_B.toFixed(3)}。</p>
      <p><b>求临界值。</b>苹果要多重才能进入最重的 10%?下方面积为 0.90 的 z 是 ${f(M.Z_TOP)},所以 <i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g(蓝色)。</p>
      <p>在考试中,要写出解题过程:说明分布及其参数、边界和所求的面积,或画出带标注的示意图。只写计算器指令,例如 normalcdf(…),不能得分。</p>`,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "概率即面积",
  },
  {
    kicker: '5.2', title: "参数与统计量", sub: "一个固定的数和一个随机的数",
    body: `
      <p class="lede"><b>参数</b>描述总体;<b>统计量</b>描述样本。统计量用来估计参数。</p>
      <table class="data">
        <tr><th></th><th>参数</th><th>统计量</th></tr>
        <tr><td>均值</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>标准差</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>比例</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>果园所有苹果的平均重量 μ = ${A.mu} g(蓝色)是参数:一个固定的数,通常未知。${M.APS.n} 个苹果的随机样本得到 ${xbar} = ${M.APS_M[0].toFixed(1)} g,<i>s</i> = ${M.APS_S[0].toFixed(1)} g:这些是统计量。下一个样本得到 ${xbar} = ${M.APS_M[1].toFixed(1)} g。</p>
      <p>因为样本是随机的,所以统计量是随机变量。它的概率分布,即在所有相同大小的可能样本中所取的值,就是它的<b>抽样分布</b>。</p>
      <p>如何区分:看这个数来自整个总体(参数)还是来自手头的数据(统计量)。参数用希腊字母或 <i>p</i>;统计量用拉丁字母或带帽的符号。</p>`,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ 不变,x̄ 变动",
  },
  {
    kicker: '5.3', title: "中心极限定理", sub: "均值趋于正态",
    body: `
      <p class="lede"><b>中心极限定理</b>(CLT):当 <i>n</i> 足够大时,无论总体的形状如何,${xbar} 的抽样分布都近似正态。</p>
      <p>图中从开篇的右偏总体中,对每种样本量各抽取 ${M.CLT.k} 个随机样本,并画出它们的均值:</p>
      <table class="data">
        <tr><th><i>n</i></th><th>各 ${xbar} 的均值</th><th>各 ${xbar} 的标准差</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>三件事同时成立。中心保持在 μ = ${M.MU.toFixed(2)}。离散程度按 σ/√<i>n</i> 缩小。形状也在变化:<i>n</i> = ${firstSum.n} 时,均值仍然右偏;<i>n</i> = ${lastSum.n} 时,红色的正态曲线与它们非常吻合。</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>多大才算足够大取决于总体:总体越偏斜,所需的 <i>n</i> 越大。AP 的经验法则是 <i>n</i> ≥ 30。</p>
      <p>常见错误:CLT 说的是 ${xbar} 的分布,而不是数据的分布。来自偏斜总体的大样本看起来也是偏斜的;是许多这样的样本的均值堆成了正态的形状。</p>`,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "从偏态到正态",
  },
  {
    kicker: '5.4', title: "有偏与无偏的点估计", sub: "准确度与精确度",
    body: `
      <p class="lede">用来估计参数的统计量称为<b>点估计量</b>。当它的抽样分布的均值等于参数时,它是<b>无偏</b>的。</p>
      <p>每个靶子代表一个估计量。蓝色靶心是参数;每支飞镖是一个随机样本给出的估计值。</p>
      <p><b>偏差</b>看的是中心。上面两个估计量以靶心为中心:无偏。下面两个样本接连落在一侧:有偏。</p>
      <p><b>变异性</b>看的是离散程度:各样本的估计值散开多远。左边两个变化很小,右边两个变化很大。最好的估计量(红色)偏差小、变异性也小。</p>
      <p>${xbar} 是 μ 的无偏估计量,${phat} 是 <i>p</i> 的无偏估计量:在 5.3 中,无论 <i>n</i> 取何值,各 ${xbar} 都以 μ 为中心。样本最大值是总体最大值的有偏估计量:它不可能更大,而且通常更小。</p>
      <p><b>增大样本能降低变异性,但不能降低偏差。</b>在 5.3 中,${xbar} 的标准差从 <i>n</i> = ${M.N_SMALL.n} 时的 ${M.N_SMALL.sd.toFixed(2)} 降到 <i>n</i> = ${M.N_LARGE.n} 时的 ${M.N_LARGE.sd.toFixed(2)}。但有偏的方法,例如自愿回答式调查,无论多少人回答,仍然有偏:只是错得更精确。</p>`,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "瞄准与离散",
  },
  {
    kicker: '5.5', title: "p̂ 的抽样分布", sub: "中心为 p,离散程度为 √(p(1 − p)/n)",
    body: `
      <p class="lede">样本比例 ${phat} 的抽样分布均值为 <i>p</i>,标准差随 <i>n</i> 增大而缩小。</p>
      <p>在一个有 ${P.N.toLocaleString('en-US')} 名学生的学区里,${P.p * 100}% 的学生步行上学(红色珠子)。图中抽取 ${P.n} 名学生的随机样本,并把每个样本的 ${phat} 放进点图。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>${phat} 的均值</th><th>${phat} 的标准差</th></tr>
        <tr><td>${P.k} 个模拟样本</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>公式值</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>解释标准差。</b>在该学区 ${P.n} 名学生的随机样本中,步行上学的样本比例与真实比例 ${P.p} 的偏差通常约为 ${M.PROP_SD.toFixed(3)}。</p>
      <p>因为 <i>n</i> 在根号下,样本量变为四倍,标准差减半:${4 * P.n} 的样本,标准差为 ${(M.PROP_SD / 2).toFixed(4)}。</p>`,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "一勺又一勺",
  },
  {
    kicker: '5.5', title: "p̂ 何时近似正态", sub: "10% 条件与大计数条件",
    body: `      <p class="lede">满足两个条件,我们才能对${phat}使用这些公式和正态模型。进行任何计算之前,先结合情境检验这两个条件。</p>
      <p><b>10% 条件。</b>不放回抽样时,若 <i>n</i> ≤ 总体的 10%,各次抽取就近似独立。这里 ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N},所以可以使用 σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)}。</p>
      <p><b>大计数条件。</b>当 <i>np</i> ≥ 10 且 <i>n</i>(1 − <i>p</i>) ≥ 10 时,抽样分布近似正态。这里 ${P.n}(${P.p}) = ${M.PROP_NP},${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ}:都至少为 10。计数较小时,分布会偏斜,拖尾偏离较近的一端(0 或 1)。</p>
      <p><b>求概率。</b>样本量为 ${P.n} 的样本中,步行者至少占 ${P.cut * 100}% 的可能性有多大?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>阴影部分是尾部。在 ${P.k} 个模拟样本中,有 ${Math.round(M.PROP_SIMTAIL * P.k)} 个满足 ${phat} ≥ ${P.cut}:${M.PROP_SIMTAIL.toFixed(2)},与模型很接近。</p>
      <p>在这些条件中要用参数 <i>p</i>,而不是 ${phat}:抽样分布属于真实的比例。</p>`,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "p̂ 的正态模型",
  },
  {
    kicker: '5.6', title: "样本比例之差", sub: "用比例比较两组",
    body: `      <p class="lede">对于两个独立的随机样本,差 ${phat}<sub>1</sub> − ${phat}<sub>2</sub> 有自己的抽样分布,中心在 <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>。</p>
      <p>第 1 区是 5.5 所在的区:${P.p * 100}% 的学生步行;样本量为 ${PD.n1}。第 2 区有 ${PD.p2 * 100}% 步行;样本量为 ${PD.n2}。每对样本给出一个差(红色条),落入点图中。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>方差是相加的,即使是求差:两个独立的随机来源使差的波动比任何一个单独的都大。标准差不能相加,方差才可以。</p>
      <p><b>条件。</b>独立随机样本;每个样本都不到其总体的 10%;并且四个计数都至少为 10:${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}。这时抽样分布近似正态。</p>
      <p><b>求概率。</b>第 2 区的样本显示更高比例的情形有多常见?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>约有 ${Math.round(100 * M.PD_LESS0)}% 的时候,尽管第 1 区实际上步行者更多。图中,${PD.k} 个差中有 ${Math.round(M.PD_SIMLESS * PD.k)} 个小于 0。</p>`,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "两个样本,一个差值",
  },
  {
    kicker: '5.7', title: "x̄ 的抽样分布", sub: "中心为 μ,离散程度为 σ/√n",
    body: `      <p class="lede">样本均值 ${xbar} 有抽样分布,其均值为 μ,标准差为 σ/√<i>n</i>。</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>对于果园的苹果,N(${X.mu}, ${X.sigma}),随机抽取 ${X.n} 个苹果的平均质量,标准差为 ${M.XB_SE} g:红色曲线,宽度只有总体的三分之一。</p>
      <p><b>形状。</b>若总体为正态,则无论 <i>n</i> 多大,${xbar} 都服从正态分布。若不是,当 <i>n</i> ≥ 30 时,中心极限定理使 ${xbar} 近似正态。若样本较小而总体偏斜或未知,两者都不成立,不能做正态计算。标准差公式还需要满足 10% 条件。</p>
      <p><b>求概率。</b>一个苹果超过 ${X.cut} g 的 <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)}。${X.n} 个苹果的均值超过 ${X.cut} g 的 <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>一个苹果偏重很常见;${X.n} 个苹果的平均值偏重却不常见,因为样本中轻的和重的苹果会相互抵消。最常见的错误是,题目问的是 ${xbar},却除以了 σ。</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "变窄为原来的 1/√n",
  },
  {
    kicker: '5.8', title: "样本均值之差", sub: "用均值比较两组",
    body: `      <p class="lede">对于来自两个总体的独立随机样本,${xbar}<sub>1</sub> − ${xbar}<sub>2</sub> 的均值为 μ<sub>1</sub> − μ<sub>2</sub>,方差等于两个方差之和。</p>
      <p>A 品种苹果的质量服从 N(${MD.A.mu}, ${MD.A.sigma}) 克,B 品种服从 N(${MD.B.mu}, ${MD.B.sigma})。随机取 ${MD.A.n} 个 A 和 ${MD.B.n} 个 B,比较它们的均值(上方板上的红色条)。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>形状。</b>两个总体都是正态,所以差也是正态。否则每个样本都需要 <i>n</i> ≥ 30,以便使用中心极限定理。每个样本还必须不到其总体的 10%,且两个样本相互独立。</p>
      <p><b>求概率。</b>B 样本的平均质量更大的可能性有多大?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>很少见:在这样的样本量下,较重的品种几乎总是均值也更大。样本更小会使红色曲线更宽,阴影面积更大。</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "两个均值,一个差",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `学校的每一名学生,按上个暑假读书的数量统计。多数人读得少,少数人读得多:右偏。长尾把均值 μ(蓝色)拉到峰值右侧。`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["未读取", `${M.POP.pct[0]}%`]] },
  tray: { text: `随机选出 ${D.n} 名学生,每个球位于该学生读书的数量处。圆锥是样本均值 x̄:样本的平衡点。`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `已取全部 ${D.k} 个`]]; } },
  xbars: { text: `每个点代表一个样本的均值。这些点以 μ(蓝色)为中心,散布远小于总体:这就是 x̄ 的抽样分布,由一个个样本逐步构成。`,
    facts: s => { const { i } = drawNow(s); return [["目前的均值", `${i}`], ["它们的均值", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["它们的标准差", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `一个由 ${S.n} 名选民组成的模拟样本,按声明的设定生成:每人以概率 ${S.p} 回答“是”(红色)。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `每个模拟样本的 p̂。这是当 p = ${S.p} 时仅由随机性产生的结果:这些点以接近 ${S.p} 的值为中心。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["目前的试验次数", `${i}`], ["p̂ 的均值", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `与真实样本一样极端或更极端的模拟样本(p̂ ≥ ${M.SIM_OBS.toFixed(3)})。它们所占的比例估计了声明为真时出现这种结果的概率。`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["大于或等于", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["精确值(二项分布)", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `随机选取的一个苹果的质量:近似正态。曲线下的总面积为 1。`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `质量在 ${A.a} g 和 ${A.b} g 之间的苹果。它们的比例就是这块面积:把两端标准化,再求之间的面积。`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `最重的 10% 的苹果在这条线之外。反向求解:下方面积 0.90 对应 z,再由 x = μ + zσ 得到。`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `随机取出 ${M.APS.n} 个苹果,每个球位于其质量处。每隔几秒换一个新样本。`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["质量 (g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `样本均值:一个统计量。它随每个样本而变化,用来估计 μ。`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `总体均值:一个参数。它是固定的一个数,无论取哪个样本都一样。`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `开头的那个总体:右偏。下面每个直方图都由它的样本构成。`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `${M.CLT.k} 个容量为 ${c.n} 的随机样本,其均值构成直方图,并配有均值为 μ、标准差为 σ/√${c.n} 的正态曲线。${j === 0 ? "仍然偏斜:n 太小。" : j === 1 ? "已经接近对称。" : "正态曲线拟合良好:这就是中心极限定理在起作用。"}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["已抽取的样本数", `${L}`], ["x̄ 的均值", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["x̄ 的标准差", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "飞镖的中心偏离参数:每个样本都以同样的方式出错。" : "飞镖以参数为中心。"} ${t.sd > 0.4 ? "它们分布很分散:任何一个估计值都可能偏差很大。" : "它们紧紧聚在一起。"}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `总体就像一罐珠子:红色代表步行上学的学生。这罐珠子代表全部 ${P.N.toLocaleString('en-US')} 名学生。`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `一个由 ${P.n} 名学生组成的随机样本。其中红色的比例是 p̂。`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `到目前为止每个样本的 p̂:以 p(蓝色)为中心,标准差接近 √(p(1 − p)/n)。`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["已抽取的样本数", `${i}`], ["p̂ 的均值", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["p̂ 的标准差", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `正态模型 N(p, √(p(1 − p)/n)),由大计数条件保证。阴影尾部是 P(p̂ ≥ ${P.cut})。`, facts: () => [["np, n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `两个区,独立抽样。它们的真实比例相差 ${f(M.PD_MU)}。`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `一对样本:p̂₁(黑色)和 p̂₂(蓝色)在同一刻度上。它们之间的红色条是 p̂₁ − p̂₂。`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `到目前为止每对样本的差:p̂₁ − p̂₂ 的抽样分布。`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["目前的配对数", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["公式算得的标准差", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `p̂₁ − p̂₂ 的正态模型。0 左侧的阴影面积,是第 2 区的样本结果更高的概率。`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `一个苹果的质量。阴影:超过 ${X.cut} g 的苹果。`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `${X.n} 个苹果的平均质量:中心相同,散布只有三分之一。阴影:均值超过 ${X.cut} g 的样本。`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `一个由 ${X.n} 个苹果组成的随机样本(黑色)及其均值(红色)。各值的散布与总体相似;均值几乎不动。`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["最轻、最重", `${Math.min(...X.samples[i]).toFixed(1)},${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `${MD.A.n} 个 A 品种苹果的样本均值。`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["此 A 样本的 x̄", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `${MD.B.n} 个 B 品种苹果的样本均值。`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["此 B 样本的 x̄", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>:因为两个总体都是正态,所以服从正态分布。圆点是目前所见的差;阴影面积是 P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0)。`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["此差值", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};

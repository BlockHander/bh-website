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
    kicker: "第 6 章", title: "比例的推断", sub: "p 的区间估计与检验",
    body: `
      <p class="lede">样本比例用来估计总体比例。推断则说明我们能在多大程度上信任它。</p>
      <p>图中,从一座城市中随机抽取 ${S.reps} 个样本,每个样本含 ${S.n} 名成年人,该市支持新建自行车道的比例为 <i>p</i> = ${f2(S.p)}。图中已知 <i>p</i>,而真实的调查永远无从得知。</p>
      <p>每个样本给出自己的 ${ph}(圆点),以及围绕它的 95% <b>置信区间</b>(线段)。竖线表示 <i>p</i>。${S.reps} 个区间中有 ${S.reps - M.MISSES} 个覆盖了它;${M.MISSES} 个以红色标出,没有覆盖。</p>
      <p>本章先构建这些区间,并说明“95% 的置信度”指什么、不指什么。然后换个角度:<b>显著性检验</b>要问的是,如果所声称的 <i>p</i> 值成立,这个样本是否令人意外,以及这一决策可能犯哪些错误。最后,把同样两种工具用于两个比例之差。</p>
      `,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "五十个样本,五十个区间",
  },
  {
    kicker: '6.1', title: "为什么是正态?", sub: "p̂ 的抽样分布",
    body: `
      <p class="lede">样本比例随样本不同而变化。当样本足够大时,它们的分布近似正态,因此可以用正态模型判断哪些结果不寻常。</p>
      <p>图中,从 <i>p</i> = ${W.p} 的总体中随机抽样,每个样本的 ${ph} 落入直方图:左边样本量为 ${W.ns[0]},右边为 ${W.ns[1]}。红色曲线是正态模型。</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph} 以 <i>p</i> 为中心:它是<b>无偏</b>估计量。其离散程度随 <i>n</i> 增大而缩小:<i>n</i> = ${W.ns[0]} 时 σ 为 ${f3(M.whySd[0])},<i>n</i> = ${W.ns[1]} 时为 ${f3(M.whySd[1])}。样本量变为 ${W.ns[1] / W.ns[0]} 倍,离散程度缩小为原来的 1/√${W.ns[1] / W.ns[0]}。</p>
      <p><b>大计数条件。</b>当 <i>np</i> ≥ 10 且 <i>n</i>(1 − <i>p</i>) ≥ 10 时,分布形状近似正态。<i>n</i> = ${W.ns[0]} 时,<i>np</i> = ${M.whyCounts[0][0].toFixed(0)}:直方图右偏并堆积在 0 附近,正态曲线有 ${pc(M.whyBelow0[0])} 的面积落在 0 以下,而 ${ph} 不可能取到那里。<i>n</i> = ${W.ns[1]} 时,<i>np</i> = ${M.whyCounts[1][0].toFixed(0)},<i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)}:曲线拟合良好。</p>
      <p><b>10% 条件。</b>σ 的公式假定各观测相互独立。不放回抽样时,只要样本不超过总体的 10%,这一点就近似成立。</p>
      <p><b>例。</b><i>n</i> = ${W.ns[1]} 时,${ph} ≥ ${M.FAR.at} 的可能性有多大?<i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)},P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)}。样本比例比 ${W.p} 高出这么多,仅凭偶然是非常罕见的。</p>
      `,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "样本量 20 与样本量 200",
  },
  {
    kicker: '6.2', title: "构建置信区间", sub: "统计量 ± (临界值)(标准误)",
    body: `
      <p class="lede"><b>置信区间</b>给出 <i>p</i> 的一个合理取值范围:样本的 ${ph},加减一个<b>误差范围</b>。</p>
      <p>在某城市随机抽取 ${Bk.n} 名成年人:${Bk.x} 人支持新建自行车道,所以 ${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)}。<i>p</i> 的单样本 <i>z</i> 区间为:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p>95% 对应 <i>z</i>* = ${zs}:标准正态分布中间 95% 的部分位于 −${zs} 与 ${zs} 之间。<b>标准误</b>用 ${ph} 代替未知的 <i>p</i>。误差范围为 <i>z</i>* × SE = ${f3(M.bikeME)}。</p>
      <table class="data">
        <tr><th>条件</th><th>检查</th></tr>
        <tr><td>随机</td><td>成年人的随机样本</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ 该市 ${big(Bk.N)} 名成年人的 10%</td></tr>
        <tr><td>大计数</td><td><i>n</i>${ph} = ${Bk.x} 且 <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x},均 ≥ 10</td></tr>
      </table>
      <p><b>为什么有效。</b>在 95% 的样本中,${ph} 落在 <i>p</i> 的 ${f2(M.ZS)}σ 之内(蓝色带)。只要如此,以 ${ph} 为中心、两侧各 ${f2(M.ZS)} 个 SE 的区间就会覆盖 <i>p</i>。图中,样本 ${M.SAMPLES.findIndex(s => !s.hit) + 1} 落在带外,它的区间没有覆盖。</p>
      <p>在考试中,要写出所用方法,检验条件,完成计算,并结合情境写出区间。</p>
      `,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "一个样本,一个区间",
  },
  {
    kicker: '6.2', title: "误差范围与样本量", sub: "抽样前确定 n",
    body: `
      <p class="lede">误差范围随 <i>n</i> 增大而缩小,但很慢:按 1/√<i>n</i> 缩小。设计调查时,先确定误差范围,再解出 <i>n</i>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>* 是对 <i>p</i> 的猜测值。若没有任何信息,取 <i>p</i>* = 0.5:此时 <i>p</i>*(1 − <i>p</i>*) = 0.25,为最大值,所以无论 <i>p</i> 实际是多少,求得的 <i>n</i> 都足够。</p>
      <p><b>例。</b>要使 95% 置信度下的误差范围至多为 ${Z.ME}:</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>所以 <i>n</i> = ${M.N_NEED}。一律<b>向上</b>取整:取 ${M.N_NEED - 1} 时误差范围会略大于 ${Z.ME}。若预调查的估计值为 <i>p</i>* = ${Z.pilot},则 ${M.N_PILOT} 就够了(蓝色曲线)。</p>
      <p>误差范围减半需要四倍的样本量:<i>n</i> 在平方根之下。</p>
      <p>误差范围只包含随机抽样的偶然变异,不反映覆盖不全、无回答或诱导性问题造成的偏差。</p>
      `,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "需要抽取多少",
  },
  {
    kicker: '6.3', title: "解释置信区间", sub: "95% 的置信度是什么意思,又不是什么意思",
    body: `
      <p class="lede">区间是对 <i>p</i> 的陈述。置信水平是对生成该区间的方法的陈述。</p>
      <p><b>区间。</b>“我们有 95% 的把握认为,从 ${f3(M.BIKE_CI[0])} 到 ${f3(M.BIKE_CI[1])} 的区间覆盖了该市支持自行车道的全体成年人的真实比例。”要结合情境指明参数。</p>
      <p><b>置信水平。</b>“如果我们多次随机抽取 ${Bk.n} 人的样本,并由每个样本构建 95% 区间,那么约 95% 的区间会覆盖真实比例。”图中,${S.reps} 个里有 ${S.reps - M.MISSES} 个覆盖;${M.MISSES} 个红色的没有覆盖,而且没有任何迹象预先提醒我们。</p>
      <p><b>不是:</b>“<i>p</i> 介于 ${f3(M.BIKE_CI[0])} 和 ${f3(M.BIKE_CI[1])} 之间的概率为 95%。”<i>p</i> 是固定的,这个区间要么覆盖它,要么不覆盖。它也不是指 95% 的成年人,或 95% 的样本比例。</p>
      <p><b>论证一个结论。</b>区间内的每个值都是 <i>p</i> 的<b>合理</b>取值。</p>
      <table class="data">
        <tr><th>结论</th><th>据 ${ci(...M.BIKE_CI)}</th></tr>
        <tr><td>多数人支持,<i>p</i> &gt; ${Bk.claim}</td><td>有说服力:所有合理取值都大于 ${Bk.claim}</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>合理:它在区间之内</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>不合理:区间整体在它之下</td></tr>
      </table>
      <p>合理不等于得到证明:区间并不能表明 <i>p</i> = ${f2(Bk.guess)},只是说明不能排除 ${f2(Bk.guess)}。</p>
      `,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "多数区间包含 p",
  },
  {
    kicker: '6.3', title: "置信水平与区间宽度", sub: "置信度越高,区间越宽;数据越多,区间越窄",
    body: `
      <p class="lede">置信水平越高,需要的 <i>z</i>* 越大,区间也就越宽。样本越大,标准误越小,区间也就越窄。</p>
      <table class="data">
        <tr><th>水平</th><th><i>z</i>*</th><th>误差范围</th><th>区间</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%,<i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>都来自同一个 ${ph} = ${f2(M.bikeP)}。图中红色区间依次经过从 ${pc(M.WIDTH.lo)} 到 ${pc(M.WIDTH.hi)} 的各个水平;蓝色区间的样本量是前者的四倍,误差范围为其一半。</p>
      <p>99% 的区间更常覆盖 <i>p</i>,但提供的信息更少。既要高置信度又要窄区间,就需要更大的样本。</p>
      <p>置信水平在收集数据之前选定;它不是某个具体区间正确的概率。水平和 <i>n</i> 都不会改变区间的中心:${ph}。</p>
      `,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "置信度越高,区间越宽",
  },
  {
    kicker: '6.4', title: "设立检验", sub: "假设与条件,含 <i>p</i><sub>0</sub>",
    body: `
      <p class="lede"><b>显著性检验</b>用来判断样本是否给出了令人信服的证据,来反驳关于 <i>p</i> 的某个声明。</p>
      <p>一家手机厂商声称,其手机在两年内需要维修的比例为 ${pc(T.p0, 0)}。一个消费者团体怀疑实际比例更高。在厂商手机的一个随机样本中,共 ${T.n} 部,其中 ${T.x} 部需要维修:${ph} = ${f3(M.testP)}。</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>其中 <i>p</i> 是该厂商<b>所有</b>手机在两年内需要维修的比例。<b>原假设</b> ${H0} 是“与 ${T.p0} 没有差异”这一声明;<b>备择假设</b> ${Ha} 是该团体希望找到证据支持的结论。假设针对的是参数 <i>p</i>,绝不是 ${ph},并且要在看到数据之前确定。</p>
      <p>当问题带有方向时,${Ha} 是<b>单侧</b>的(&gt; 或 &lt;);只要有差异就算数时,则是<b>双侧</b>的(≠)。</p>
      <table class="data">
        <tr><th>条件</th><th>检查</th></tr>
        <tr><td>随机性</td><td>厂商手机的随机样本</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ 其全部手机的 10%</td></tr>
        <tr><td>大计数</td><td><i>n</i>${p0} = ${M.testCounts[0]} 且 <i>n</i>(1 − ${p0}) = ${M.testCounts[1]},均 ≥ 10</td></tr>
      </table>
      <p>大计数条件用的是 ${p0},而不是 ${ph}:检验计算的是 ${H0} 成立时会发生什么。图中从 <i>p</i> = ${T.p0} 抽取了 ${T.sims} 个容量为 ${T.n} 的样本;它们聚集在正态曲线周围,曲线的中心为 ${T.p0},标准差为 ${f4(M.sd0)}。</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "仅凭偶然会得到什么",
  },
  {
    kicker: '6.5', title: "解释 p 值", sub: "如果 H<sub>0</sub> 成立,结果有多出人意料",
    body: `
      <p class="lede"><b>p 值</b>是在假设 ${H0} 成立时,得到至少与观测统计量一样极端(方向与 ${Ha} 一致)的统计量的概率。</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>图中,以 <i>p</i> = ${T.p0} 抽取的 ${T.sims} 个样本中,有 ${M.NULL_BEYOND} 个达到或超过 ${f3(M.testP)}:比例为 ${f3(M.NULL_BEYOND / T.sims)},与正态模型给出的 ${f3(M.testPV)} 很接近。</p>
      <p><b>结合情境:</b>“假设该厂商所有手机中有 ${pc(T.p0, 0)} 需要维修,那么在 ${T.n} 部手机的随机样本中,仅凭偶然得到样本比例为 ${f3(M.testP)} 或更高的概率是 ${f3(M.testPV)}。”</p>
      <p>p 值小,说明如果 ${H0} 成立,这样的数据很少见:这是反对 ${H0} 的证据。p 值大,说明这样的数据是 ${H0} 常常产生的:没有反对它的证据。</p>
      <p><b>不是:</b>${H0} 为真的概率,也不是结果由偶然产生的概率。p 值是在<i>假设</i> ${H0} 成立的前提下计算的。</p>
      <p>对于双侧的 ${Ha},要计算两侧尾部:p 值是 |<i>z</i>| 之外面积的两倍。</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "p 值是一个尾部概率",
  },
  {
    kicker: '6.6', title: "得出检验结论", sub: "把 p 值与 α 比较",
    body: `
      <p class="lede">在看数据之前,先选定<b>显著性水平</b> α。如果 p 值小于 α,就拒绝 ${H0};否则,不能拒绝 ${H0}。</p>
      <p><b>在 α = ${T.alpha} 时:</b>${f3(M.testPV)} &lt; ${T.alpha},所以拒绝 ${H0}。“因为 p 值 ${f3(M.testPV)} 小于 α = ${T.alpha},我们拒绝 ${H0}。我们有令人信服的证据表明,该厂商所有手机中有超过 ${pc(T.p0, 0)} 在两年内需要维修。”</p>
      <p><b>在 α = ${T.alphaLow} 时:</b>${f3(M.testPV)} &gt; ${T.alphaLow},所以不能拒绝 ${H0}。“我们没有令人信服的证据表明需要维修的手机超过 ${pc(T.p0, 0)}。”</p>
      <p>切勿说“接受 ${H0}”:没有找到反对某个声明的证据,并不能证明它是真的。</p>
      <p>用检验统计量也能得到同样的结论:当 <i>z</i> 超出临界值时拒绝。α = ${T.alpha} 单侧时 <i>z</i>* = ${f3(zA)},${T.alphaLow} 时为 ${f3(zLow)}。图中 α 从 ${M.DECIDE.amin} 变到 ${M.DECIDE.amax};蓝色区域在 <i>z</i>* 之外,当它越过 <i>z</i> = ${f2(M.testZ)} 时,结论就会翻转。</p>
      <p>p 值低于 α 的结果,称为在该水平上<b>统计显著</b>。显著不等于大,也不等于重要。</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "拒绝,或不拒绝",
  },
  {
    kicker: '6.7', title: "错误与功效", sub: "第一类错误、第二类错误与检验功效",
    body: `
      <p class="lede">检验可能以两种方式出错。它的<b>功效</b>是正确拒绝一个错误的 ${H0} 的概率。</p>
      <table class="data">
        <tr><th></th><th>${H0} 为真</th><th>${H0} 为假</th></tr>
        <tr><td>拒绝 ${H0}</td><td><b>第一类错误</b>,概率为 α</td><td>正确:功效</td></tr>
        <tr><td>不能拒绝</td><td>正确</td><td><b>第二类错误</b>,概率为 β</td></tr>
      </table>
      <p>结合情境:第一类错误是断定超过 ${pc(T.p0, 0)} 的手机需要维修,而实际上是 ${pc(T.p0, 0)};厂商被冤枉。第二类错误是漏掉了真实存在的超出部分;用户继续为维修付费。</p>
      <p>假设真实情况是 <i>p</i> = ${P.pa}。在 α = ${T.alpha} 时,当 ${ph} &gt; ${f4(PWN.crit)} 时检验拒绝原假设。取 <i>n</i> = ${P.n0}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>功效</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>功效会提高</b>,如果样本更大(曲线变窄,如图所示)、α 更大(在 α = ${P.alpha2} 且 <i>n</i> = ${P.n0} 时,${f3(PW10.power)}),或者真实的 <i>p</i> 离 ${p0} 更远。降低 α 会减少第一类错误,但会增大 β:在固定的 <i>n</i> 下,两者此消彼长。</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α、β 与功效",
  },
  {
    kicker: '6.8', title: "差值的区间估计", sub: "p̂<sub>1</sub> − p̂<sub>2</sub>,来自两个独立样本",
    body: `
      <p class="lede">要比较两个比例,先估计它们的差:(${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE。</p>
      <p>独立随机样本:${D.n1} 名青少年和 ${D.n2} 名成年人,其中 ${D.x1} 名青少年和 ${D.x2} 名成年人说自己主要通过社交媒体获取新闻。${ph}<sub>1</sub> = ${f2(BI.p1)},${ph}<sub>2</sub> = ${f2(BI.p2)},差为 ${f2(BI.d)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>相加的是方差,而不是标准误:两个独立估计量之差的波动比其中任何一个都大。</p>
      <table class="data">
        <tr><th>条件</th><th>检查</th></tr>
        <tr><td>随机性</td><td>两个独立的随机样本(或随机化实验中的两个组)</td></tr>
        <tr><td>10%</td><td>每个样本 ≤ 其总体的 10%</td></tr>
        <tr><td>大计数</td><td>${D.x1}、${D.n1 - D.x1}、${D.x2}、${D.n2 - D.x2}:四个都 ≥ 10</td></tr>
      </table>
      <p>要说明哪个是第 1 组。顺序决定符号:成年人减去青少年会得到 ${ci(-BI.hi, -BI.lo)}。</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "差值及其误差范围",
  },
  {
    kicker: '6.9', title: "论证关于差值的结论", sub: "0 是 p<sub>1</sub> − p<sub>2</sub> 的一个合理取值吗?",
    body: `
      <p class="lede">如果 0 在区间之外,数据就给出了令人信服的证据,表明两个比例不同。如果 0 在区间之内,则没有。</p>
      <p><b>结合情境:</b>“我们有 95% 的把握认为,从 ${f3(BI.lo)} 到 ${f3(BI.hi)} 的区间包含了主要通过社交媒体获取新闻的比例的真实差(青少年减成年人)。”</p>
      <p>区间内每个值都大于 0,所以有令人信服的证据表明,青少年中这样做的比例高于成年人:高出大约 ${(100 * BI.lo).toFixed(1)} 到 ${(100 * BI.hi).toFixed(1)} 个百分点。</p>
      <p><b>一项较小的研究。</b>同样的 ${ph},来自 ${M.SMALL.n1} 名青少年和 ${M.SMALL.n2} 名成年人,得到 ${ci(SM.lo, SM.hi)}(蓝色)。0 在区间之内:差为 0 是合理的,所以这些数据没有给出令人信服的证据表明存在差异。</p>
      <p>这并不是说<i>没有</i>差异的证据:该区间也允许差异大到 ${f2(SM.hi)}。更大的样本会使区间变窄。</p>
      <p>完全为负的区间,是 <i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub> 的证据。包含 0 的区间,与在 α = 1 − <i>C</i> 下的双侧检验不能拒绝原假设,结论相同。</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "区间中包含 0 吗?",
  },
  {
    kicker: '6.10', title: "设立双样本检验", sub: "H<sub>0</sub>:没有差异,以及合并比例",
    body: `
      <p class="lede">双样本 <i>z</i> 检验用来判断两个样本比例之间的差是否大于偶然所能产生的差。</p>
      <p>在一项实验中,${F.n1 + F.n2} 名志愿者被随机分组:${F.n1} 人收到短信提醒,${F.n2} 人没有。提醒组中有 ${F.x1} 人接种了流感疫苗(${f2(M.fluP1)}),其他人中有 ${F.x2} 人接种(${f2(M.fluP2)})。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>其中 <i>p</i><sub>1</sub> 和 <i>p</i><sub>2</sub> 分别是有提醒和没有提醒时接种流感疫苗的真实比例。</p>
      <p><b>合并。</b>${H0} 说两个比例相同,所以检验用两组合在一起来估计这个共同的值,即<b>合并</b>(联合)比例。图中两组合并,接种的人数在两组之间被拉平:</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>条件</th><th>检查</th></tr>
        <tr><td>随机性</td><td>两种处理的随机分配</td></tr>
        <tr><td>10%</td><td>不需要:没有从总体中抽样</td></tr>
        <tr><td>大计数</td><td>用 ${ph}<sub>c</sub>:${M.fluCounts.map(v => v.toFixed(1)).join(', ')},均 ≥ 10</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "在零假设下,合并为一个总体",
  },
  {
    kicker: '6.11', title: "进行双样本检验", sub: "z、p 值,以及结合情境的结论",
    body: `<p class="lede">检验统计量用标准误来衡量观测到的差异,其中标准误由 ${ph}<sub>c</sub> 计算。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>p 值 = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)},即图中的红色尾部。</p>
      <p><b>结论。</b>“因为 p 值 ${f4(M.fluPV)} 小于 α = ${F.alpha},所以我们拒绝 ${H0}。我们有令人信服的证据表明,短信提醒会提高像这些志愿者一样的人接种流感疫苗的比例。”</p>
      <p>随机分配使结论可以说明因果关系。志愿者不是随机样本,所以结论只适用于与他们相似的人。</p>
      <p>检验时要合并样本,因为 ${H0} 假设 <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub>。区间估计不要合并,因为它没有这样的假设。</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "0.14 离中心有多远?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `每根灰色线段是一个样本的 95% 置信区间,${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>),圆点是它的 ${ph}。每个区间都横跨 <i>p</i> 所在的线。`,
    facts: s => { const m = shownRods(s); return [["已抽取的样本数", `${m}`], ["包含 p", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `未覆盖 <i>p</i> 的区间:它们的 ${ph} 落在距 <i>p</i> 超过 ${f2(M.ZS)} 个标准误的位置。95% 的区间中约有 5% 是这样,而只凭一个样本,你无法判断自己的区间是否属于其中。`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "总体比例,是一个固定的数。区间会随样本而变化,p 不会。", facts: () => [['p', f2(S.p)], ["每个样本的 n", `${S.n}`]] },
  small: { text: `来自容量为 ${W.ns[0]} 的样本的 ${ph},按抽取顺序陆续加入。可能的取值为 0、0.05、0.10、……;当 <i>np</i> = ${M.whyCounts[0][0]} 时,直方图呈右偏。`,
    facts: s => [["已抽取的样本数", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `来自容量为 ${W.ns[1]} 的样本的 ${ph}。当 <i>np</i> = ${M.whyCounts[1][0]} 且 <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]},两者都至少为 10 时,直方图呈正态形状。`,
    facts: s => [["已抽取的样本数", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np, n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `均值为 ${W.p}、σ = ${f3(M.whySd[0])} 的正态曲线。它拟合得不好:曲线在 0 以下有面积,也没有体现偏态。`, facts: () => [["0 以下的面积", pc(M.whyBelow0[0])]] },
  fit200: { text: `均值为 ${W.p}、σ = ${f3(M.whySd[1])} 的正态曲线:对这里的 ${ph} 是一个很好的模型。`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `在容量为 ${S.n} 的所有样本中,${ph} 的取值分布:以 <i>p</i> 为中心,标准差为 √(<i>p</i>(1 − <i>p</i>)/<i>n</i>)。`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `抽样分布中间的 95%,即与 <i>p</i> 相差在 ${f2(M.ZS)}σ 以内。落在这里的 ${ph} 所对应的区间会覆盖 <i>p</i>。`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "一个随机样本的比例,落在抽样分布中的某处。", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `当前样本的 ${ph} ± <i>z</i>*·SE。未覆盖 <i>p</i> 时显示为红色。`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["包含 p", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "取 p* = ${Z.pstar} 时,各个 n 对应的 95% 误差范围:这是它能达到的最大值。它按 1/√n 的规律减小。", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `若猜测 p* = ${Z.pilot},则 p*(1 − p*) 更小,所以要达到同样的误差范围,所需样本量更少。`, facts: () => [["达到误差限所需的 n " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `目标误差范围,以及达到它所需的样本量:(z*/ME)² × p*(1 − p*),向上取整。`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "样本量沿曲线变化,以及它对应的误差范围。", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `同一个样本在三个置信水平下的区间:置信水平越高,区间越宽。`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `同样是 95%,但成年人为 ${big(NBIG)} 人而不是 ${Bk.n} 人:标准误减半,误差范围也减半。`, facts: () => [["误差限", f3(ME4)]] },
  live: { text: "置信水平从 ${pc(M.WIDTH.lo)} 变化到 ${pc(M.WIDTH.hi)},以及它对应的区间。", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `若 ${H0} 成立,${ph} 的抽样分布:中心为 ${T.p0},标准差为 √(${T.p0} × ${1 - T.p0}/${T.n})。`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `容量为 ${T.n}、取 <i>p</i> = ${T.p0} 抽出的样本:仅凭偶然会得到什么。红色的达到或超过 ${f3(M.testP)}。`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["大于或等于 0.295", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `p 值:在假设 ${H0} 成立的分布下,观测到的 ${f3(M.testP)} 及更极端值所对应的面积。`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "标准正态分布:H₀ 成立时检验统计量 z 的分布。", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "拒绝域:z 超过 z* 的部分,面积为 α。z 落在这里就拒绝 H₀。α 要在取得数据之前确定。", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "拒绝 H₀" : "不能拒绝 H₀"]]; } },
  zstat: { text: `观测到的 z,以及它的 p 值,即其外侧的面积。`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `若 ${H0} 成立,${ph} 的分布。它随 n 增大而变窄。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `若真实值为 p = ${P.pa},${ph} 的分布。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "H₀ 下临界值之外:会错误地拒绝真实 H₀ 的样本。其面积为 α。", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `p = ${P.pa} 下临界值之内:会错误地保留 H₀ 的样本。其面积为 β。`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `p = ${P.pa} 下临界值之外:会正确地拒绝 H₀ 的样本。其面积为检验功效 1 − β。`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "两个样本比例,以及它们的差(红色)。", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE,其中标准误由两个样本合并得到。0 不在区间内。`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "同样的比例,但样本容量为 100:标准误更大,区间更宽,0 落在区间内。", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "差为 0:两个总体比例相等。在区间内,说明它是可能的;在区间外,则不可能。", facts: () => [["红色区间", BI.lo > 0 ? "0 在区间外" : "0 在区间内"], ["蓝色区间", SM.lo > 0 ? "0 在区间外" : "0 在区间内"]] },
  groups: { text: `每个小球是一名志愿者;深色的接种了流感疫苗。在 ${H0} 下两组共享同一个比例,所以要合并:${F.n1 + F.n2} 人中有 ${F.x1 + F.x2} 人。`, facts: () => [['reminder', f3(M.fluP1)], ["无提醒", f3(M.fluP2)], ["合并比例 p̂c", f3(M.fluPc)]] },
  nul2: { text: `若 ${H0} 成立,${ph}₁ − ${ph}₂ 的分布:中心为 0,标准误由 ${ph}c 计算。`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `p 值:观测到的差 ${f2(M.fluD)} 外侧的面积。`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};

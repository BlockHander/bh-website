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
    kicker: "第 9 章", title: "斜率的推断", sub: "这个趋势是真实的吗?",
    body: `
      <p class="lede">最小二乘直线描述的是一个样本。推断要问的是:这条直线能说明整个总体的直线是什么样。</p>
      <p>一位老师随机选出 ${P.n} 名学生,记录每人为一次考试学习的小时数和所得成绩。总体来看,学习时间越长,成绩越高。但这一趋势是真实的,还是这么小的样本也可能偶然出现?</p>
      <p>这幅图构建了一个答案已知的总体。黑线是它的<b>总体回归直线</b>:每个学习小时数对应的平均成绩。在每个 <i>x</i> 处,成绩围绕这条直线呈正态分布(蓝色曲线)。每位学生的成绩都取自其学习小时数处的那条曲线。</p>
      <p>红线是由样本拟合出的直线:斜率 <i>b</i> = ${f(O.b, 3)},而总体的斜率为 β = ${P.beta}。实际中 β 永远未知,我们只有 <i>b</i>。</p>
      <p>本章先给出模型,说明 <i>b</i> 如何随样本而变,检验各项条件,构建 β 的<b>置信区间</b>,<b>检验</b> β = 0 是否成立,再从计算机输出中读出这些结果,最后学习如何在本课程的所有方法中选出合适的一种。</p>
    `,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "总体回归线与一个样本",
  },
  {
    kicker: '9.1', title: "总体回归模型", sub: "每个 x 处的 y 都服从正态分布",
    body: `
      <p class="lede">斜率的推断基于一个模型:在每个 <i>x</i> 值处,响应变量 <i>y</i> 服从正态分布,以一条直线为中心,且离散程度相同。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>、<b>β</b> 和 <b>σ</b> 是参数:分别是总体回归直线的截距和斜率,以及 <i>y</i> 围绕该直线的标准差,对每个 <i>x</i> 都相同。样本用统计量来估计它们:</p>
      <table class="data">
        <tr><th>参数</th><th>统计量</th><th>图中</th></tr>
        <tr><td>α(截距)</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β(斜率)</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ(围绕直线的标准差)</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub>(<i>x</i> 处 <i>y</i> 的均值)</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β 是全校学生中,每多学习一小时,<b>平均</b>成绩的变化量。这里 β = ${P.beta}:学习 ${M.BELLS[1]} 小时时均值为 ${M.mu(M.BELLS[1])},学习 ${M.BELLS[2]} 小时时为 ${M.mu(M.BELLS[2])}。</p>
      <p><i>s</i> 由残差估计 σ,除以 <i>n</i> − 2,因为先估计了两个数(<i>a</i> 和 <i>b</i>):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>本章每个检验背后的问题是:这些点是否真的呈直线排列,还是即使 β 为 0,也会偶然出现像 <i>b</i> 这样的斜率?</p>
    `,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "每个 x 处都服从正态分布,且 σ 相同",
  },
  {
    kicker: '9.1', title: "样本斜率各不相同", sub: "b 的抽样分布",
    body: `
      <p class="lede">同一总体的另一个样本会给出另一条直线、另一个斜率。所有可能样本的斜率构成 <b><i>b</i> 的抽样分布</b>。</p>
      <p>图中保持同样的 ${P.n} 个学习小时数,重新抽取成绩,共 ${M.NFAN} 次。每条拟合直线(先红后灰)围绕真实直线的倾斜略有不同,每个斜率都落入点图中。</p>
      <p>当模型成立时,<i>b</i> 的抽样分布为正态分布,以 β 为中心(<i>b</i> 是<b>无偏</b>估计量),标准差为</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>其中 σ<sub><i>x</i></sub> 是 <i>x</i> 值的标准差(除以 <i>n</i>)。这 ${M.NFAN} 个斜率的均值为 ${f(M.FAN_MEAN, 2)},标准差为 ${f(M.FAN_SD, 2)},与 ${P.beta} 和 ${f(M.SIGMA_B, 2)} 很接近。</p>
      <p><b>什么会使 <i>b</i> 的变异更小:</b>围绕直线的散布更小(σ 更小)、<i>x</i> 的分布更分散(σ<sub><i>x</i></sub> 更大)以及样本更大。让 <i>x</i> 值分散开,比让它们挤在一起更能确定一条直线。</p>
      <p>σ 未知,因此用 <i>s</i> 代替,并用 <i>s<sub>x</sub></i>√(<i>n</i> − 1) 代替 σ<sub><i>x</i></sub>√<i>n</i>。这样就得到斜率的<b>标准误</b>,用它标准化后得到自由度为 <i>n</i> − 2 的 <i>t</i> 分布:</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>
    `,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "每个样本都有一个斜率",
  },
  {
    kicker: '9.2', title: "推断的条件", sub: "LINER:线性、独立、正态、等标准差、随机",
    body: `
      <p class="lede">只有模型拟合良好,区间和检验才可信。在做任何计算之前,先用数据检验五个条件。</p>
      <table class="data">
        <tr><th>条件</th><th>检验方法</th></tr>
        <tr><td><b>L</b>(线性)</td><td>散点图大致呈直线;残差图没有曲线形态</td></tr>
        <tr><td><b>I</b>(独立)</td><td>不放回抽样:<i>n</i> ≤ 总体的 10%</td></tr>
        <tr><td><b>N</b>(正态)</td><td>残差的直方图或点图:没有明显偏态或离群点</td></tr>
        <tr><td><b>E</b>(等标准差)</td><td>残差图:没有扇形,每个 <i>x</i> 处的散布相同</td></tr>
        <tr><td><b>R</b>(随机)</td><td>随机样本或随机化实验</td></tr>
      </table>
      <p>对这 ${P.n} 名学生:残差图(中)是围绕 0 的无规律带状,既无曲线也无扇形,所以满足线性和等标准差条件。残差直方图(右)只有一个峰,没有明显偏态;最大残差为 ${f(maxRes, 1)},约为 ${f(maxRes / O.s, 1)} <i>s</i>,不算极端离群点。学生是随机样本,且 ${P.n} ≤ 该校 ${M.SCHOOL} 名学生的 10%。</p>
      <p><b>常见错误。</b>正态性要检验<b>残差</b>,而不是 <i>x</i> 或 <i>y</i>。这里没有“<i>n</i> ≥ 30”这样的规则,可以让偏态的残差图过关。残差图呈曲线,说明斜率不是合适的概括:任何区间都无法补救。</p>
    `,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "残差:无曲线,无扇形",
  },
  {
    kicker: '9.2', title: "读懂回归输出", sub: "Coef、SE Coef、T、P、S 和 R-Sq",
    body: `
      <p class="lede">软件会把回归结果打印成标准表格。本章需要的每个数都在其中。</p>
      ${M.OUTPUT}
      <p><b>Coef(系数)。</b>Constant(常数项)行给出截距 <i>a</i>;以解释变量命名的那一行给出斜率 <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p>Hours 的 <b>SE Coef</b> 为 <i>SE<sub>b</sub></i> = ${f(O.seB, 3)}。<b>T</b> = Coef/SE Coef = ${O.t}:这是检验 H<sub>0</sub>: β = 0 的检验统计量。<b>P</b> = ${O.p.toFixed(3)} 是它的双侧 P 值。</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}:实际成绩与预测成绩通常相差约 ${f(O.s, 1)} 分。<b>R-Sq</b> = <i>r</i><sup>2</sup>:成绩变异中有 ${O.r2}% 可由小时数的线性模型解释。于是 <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)},与斜率一样为正。</p>
      <p><b>解释斜率:</b>每多学习一小时,预测成绩平均增加约 ${f(O.b, 3)} 分。</p>
      <p><b>常见错误。</b>Constant 行的 T 和 P 检验的是 α = 0,这很少是值得问的问题。S 不是 <i>SE<sub>b</sub></i>。本课程不需要 R-Sq(adj)。</p>
    `,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "由输出结果得到的拟合直线",
  },
  {
    kicker: '9.2', title: "斜率的置信区间", sub: "<i>b</i> ± <i>t</i>*·<i>SE<sub>b</sub></i>,自由度为 <i>n</i> − 2",
    body: `
      <p class="lede">β 的置信区间,就是样本斜率加减误差范围。</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>计算。</b>当 <i>n</i> = ${P.n} 时,df = ${M.DF},置信水平为 95% 的 <i>t</i>* = ${ts}。由输出结果:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>结论。</b>我们有 95% 的把握认为,从 ${f(I95.lo, 3)} 到 ${f(I95.hi, 3)} 的区间包含了该校学生考试成绩与学习时间的总体回归直线的斜率。也就是说,学习时间每多一小时,平均成绩提高 ${f(I95.lo, 2)} 到 ${f(I95.hi, 2)} 分。</p>
      <p><b>置信水平</b>描述的是方法:在重复抽样中,用这种方法得到的区间约有 95% 包含 β。右图中,${M.NSTACK} 个样本得到的 ${M.NSTACK} 个区间里有 ${M.NSTACK - M.MISSES} 个包含 β。而某一个具体的区间,要么包含 β,要么不包含。</p>
      <p>图中置信水平从 80% 变到 99%:水平越高,所需的 <i>t</i>* 越大,区间越宽。在 99% 时,<i>t</i>* = ${ts99},区间为 ${iv(I99)}。</p>
      <p>完整的答案要写出所用的方法(斜率的 <i>t</i> 区间),检验条件,完成计算,并结合情境得出结论。</p>`,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "β 的区间",
  },
  {
    kicker: '9.3', title: "用区间来论证结论", sub: "所声称的斜率在合理取值范围内吗?",
    body: `
      <p class="lede">置信区间内的值都是 β 的合理取值。区间之外的声称值,则是反对该声称的证据。</p>
      <p><b>存在线性关系吗?</b>如果 β = 0,平均成绩不随学习时间变化:不存在线性关系。0 不在 95% 区间 ${iv(I95)} 内,而且区间内的每个值都是正数。所以数据提供了令人信服的证据表明 β > 0:在总体中,学习时间越长,平均成绩越高。</p>
      <p>在 99% 水平下,区间为 ${iv(I99)}。它包含 0,所以在该水平下 0 是合理的:证据还不足以排除不存在关系的可能。</p>
      <p><b>一个声称。</b>一家辅导机构称,每多学习一小时平均可提高 ${M.CLAIM} 分。${M.CLAIM} 高于两个区间,所以数据提供了令人信服的证据反对这一声称:真实斜率看起来更小。</p>
      <p><i>C</i>% 的区间与显著性水平 α = 1 − <i>C</i> 的双侧检验是一致的:当且仅当 β<sub>0</sub> 在区间之外时,检验拒绝 β = β<sub>0</sub>。区间说明得更多:斜率合理的大小是多少。</p>
      <p><b>常见错误。</b>区间内的值只是合理的,并没有被证明:“0 在区间内,所以没有关系”是错的。“β 在区间内的概率是 95%”也是错的:β 是固定的;95% 是该方法的捕获率。</p>`,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "0 是否合理?那个声称呢?",
  },
  {
    kicker: '9.4', title: "建立斜率的检验", sub: "H<sub>0</sub>: β = 0,备择假设是你想要证明的结论",
    body: `
      <p class="lede">斜率的显著性检验要问:样本斜率与假设值(通常是 0)相差是否太大,不能归因于偶然。</p>
      <p><b>假设</b>针对的是总体斜率 β,而不是 <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>: β = 0 表示不存在线性关系:在每个 <i>x</i> 处,<i>y</i> 的均值都相同。要结合情境定义 β:“该校所有学生考试成绩与学习时间的总体回归直线的斜率”。H<sub>a</sub> 要根据题意在看数据之前选定。</p>
      <p>老师想知道成绩与学习时间是否存在线性关系,所以 H<sub>a</sub>: β ≠ 0,α = 0.05。所用方法是<b>斜率的 <i>t</i> 检验</b>,条件与 LINER 相同,已在 9.2 中检验。</p>
      <p><b>为什么需要检验。</b>右图是 H<sub>0</sub> 成立的世界:真实直线是水平的,样本取自这条直线,学习时间和散布程度都与我们的数据相同。它们拟合出的直线依然会因偶然而倾斜。在 ${M.NNULL} 个这样的样本中,有 ${M.NULL_STEEP} 个的斜率和我们的一样陡,即 ${f(O.b, 3)},方向不限。如果 H<sub>0</sub> 成立,我们的斜率就是少见的。</p>
      <p>H<sub>0</sub> 也可以是其他值 β = β<sub>0</sub>,例如某个声称的斜率;此时检验方法相同,只需用 β<sub>0</sub> 代替 0。</p>`,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "β = 0 的世界",
  },
  {
    kicker: '9.5', title: "进行斜率的检验", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>,<i>P</i> 值由 <i>t</i> 分布得出",
    body: `
      <p class="lede">检验统计量表示样本斜率与假设斜率相差多少个标准误。</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>其中 df = <i>n</i> − 2 = ${M.DF}。输出结果给出 T = ${O.t},它由未经舍入的 <i>b</i> 和 <i>SE<sub>b</sub></i> 算出;用哪个都可以。</p>
      <p><b>P 值</b>是在 H<sub>0</sub> 成立时,得到至少这样极端的 <i>t</i> 的概率。H<sub>a</sub> 是双侧的,所以两侧尾部都要计入:<i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)},与输出结果一致。图中,9.4 的零假设样本把它们的 <i>t</i> 值落在 <i>t</i> 曲线上;${M.NNULL} 个中有 ${M.NULL_EXTREME} 个,即 ${(M.NULL_EXTREME / M.NNULL).toFixed(3)},落在红色尾部。</p>
      <p><b>解释。</b>假设总体中学习时间与成绩之间不存在线性关系,仅凭偶然得到样本斜率与 0 的距离至少像 ${f(O.b, 3)} 这样远的概率为 ${O.p.toFixed(3)}。</p>
      <p><b>结论。</b>因为 <i>P</i> = ${O.p.toFixed(3)} < α = 0.05,拒绝 H<sub>0</sub>。有令人信服的证据表明,该校学生的学习时间与考试成绩之间存在线性关系。</p>
      <p><b>常见错误。</b>绝不能说“接受 H<sub>0</sub>”:只能说不拒绝它。P 值不是 H<sub>0</sub> 为真的概率。此外,这些学生是自己选择学习时间的:这是观察性研究,只能说明存在关联,不能说明多学习<i>导致</i>成绩更高。只有随机化实验才能支持因果关系。</p>`,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "我们的 t 离中心有多远?",
  },
  {
    kicker: '9.5', title: "单侧检验、其他声称与错误", sub: "输出的 P 值不是答案时",
    body: `
      <p class="lede">输出结果中的 T 和 P 回答的是一个问题:对 β = 0 的双侧检验。其他问题还需要多做一小步。</p>
      <p><b>单侧检验。</b>对于 H<sub>a</sub>: β > 0,P 值只取一侧尾部。当 <i>b</i> 在 H<sub>a</sub> 预测的那一侧时,把输出的 P 值减半:${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}。当 <i>b</i> 在另一侧时,P 值是 1 减去该值,没有支持 H<sub>a</sub> 的证据。</p>
      <p><b>另一个 β<sub>0</sub>。</b>要检验辅导机构的声称,即 H<sub>0</sub>: β = ${M.CLAIM},H<sub>a</sub>: β < ${M.CLAIM},需要手算 <i>t</i>:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>当 df = ${M.DF} 时:有很强的证据表明真实斜率小于 ${M.CLAIM},这与 9.3 中的区间一致。</p>
      <p><b>检验与区间一致。</b><i>P</i> = ${O.p.toFixed(3)} < 0.05,且 95% 区间不含 0。<i>P</i> = ${O.p.toFixed(3)} > 0.01,且 99% 区间包含 0。</p>
      <p><b>错误。</b>这里的<b>第一类错误</b>是:总体中并无线性关系,却断定学习时间与成绩线性相关;其概率为 α。<b>第二类错误</b>是:错过了确实存在的关系。样本量更大、<i>x</i> 的分布更分散、α 更大,都会使第二类错误更不容易发生。</p>`,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "t 之外的尾部",
  },
  {
    kicker: '9.6', title: "选择推断方法", sub: "让方法与问题相匹配",
    body: `
      <p class="lede">课程中的每一种方法都回答一类问题。关于数据的三个问题可以帮你选出它。</p>
      <p><b>1. 测量了什么?</b>每个个体的一个类别(比例、计数)、一个数(均值),或每个个体的两个数(斜率)。<b>2. 有多少个样本或组,</b>它们是否配对?<b>3. 是估计还是检验?</b>“多大……”或“估计……”要求给出区间;“是否有令人信服的证据……”要求做检验。</p>
      <table class="data">
        <tr><th>方法</th><th>适用情形</th></tr>
        <tr><td>1-prop <i>z</i></td><td>一个分类变量,一个样本:<i>p</i></td></tr>
        <tr><td>2-prop <i>z</i></td><td>一个分类变量,两组:<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² 拟合优度</td><td>一个分类变量,用其整个分布与某个声明比较</td></tr>
        <tr><td>1-sample <i>t</i></td><td>一个定量变量,一个样本:μ</td></tr>
        <tr><td>配对 <i>t</i></td><td>每个个体有两次测量:μ<sub>diff</sub></td></tr>
        <tr><td>2-sample <i>t</i></td><td>一个定量变量,两个独立的组:μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² 齐性检验</td><td>一个分类变量,多个独立的样本或处理</td></tr>
        <tr><td>χ² 独立性检验</td><td>一个样本中的两个分类变量</td></tr>
        <tr><td>斜率的 <i>t</i> 检验</td><td>两个定量变量,线性关系:β</td></tr>
      </table>
      <p><b>措辞中的线索:</b>“比例”“百分比” → <i>z</i>;“均值”“平均” → <i>t</i>;分类变量之间的“关系” → χ²;定量变量之间的关系 → 斜率。</p>
      <p><b>常见错误。</b>把配对数据当作两个样本分析(同一批人被测量两次就是配对)。混淆齐性检验和独立性检验:这取决于设计,是多个样本还是一个样本。相关性问题需要斜率检验,而不是 χ² 检验。</p>`,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "该用哪种方法?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "总体回归直线 μ<sub>y</sub> = α + βx:学习 x 小时的全校学生的平均成绩。这里把它构造出来以便观察;实际中它是未知的。", facts: () => [['α', `${P.alpha}`], ['β', `每小时 ${P.beta} 分`]] },
  bells: { text: "各学习时数下成绩的分布:服从正态分布,以直线为中心,且每个 x 处的标准差 σ 相同。这就是斜率推断所假定的模型。", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`${x} 小时时的均值`, `${M.mu(x)}`])] },
  sample: { text: `随机抽取的一个含 ${P.n} 名学生的样本。每个点先出现在直线上,再滑到它的成绩处:即从该学习时数对应的正态曲线中抽取一个值。`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄(小时)", f(M.FIT.mx, 2)], ["ȳ(成绩)", f(M.FIT.my, 2)]]; } },
  fit0: { text: "这个样本的最小二乘直线。它的斜率 b 用来估计 β;换一个样本会得到另一条直线。", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `在相同学习时数下,新抽取的含 ${P.n} 个成绩的样本,每个样本有各自的拟合直线(红色),最近几条为灰色。它们围绕真实直线上下摆动。`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["它的斜率 b", f(c.b, 3)], ["它的 SE_b", f(c.se, 3)]]; } },
  dotplot: { text: "每个小球代表一个样本的斜率。它们合起来就是 b 的抽样分布:以 β 为中心,呈正态分布,标准差 σ_b = σ/(σ_x√n)。",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["目前 b 的均值", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `这 ${P.n} 名学生:学习时数与测试成绩。`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "最小二乘直线,如计算机输出所示:成绩估计值 = a + b(学习时数)。", facts: () => [["a(常数项 Coef)", f(O.a, 3)], ["b(小时数 Coef)", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "每根蓝色线段是一个残差 y − ŷ:表示该点在直线上方(+)或下方(−)多远。", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "残差对 x 的图。以 0 为中心、无规律的带状分布,说明直线拟合合适(线性),且各处散布相同(等标准差)。出现曲线或扇形则不满足条件。", facts: () => [["最大的 |残差|", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "残差的直方图:单峰,大致对称,没有明显的离群值。所以正态条件是合理的。", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "一条以 b 为中心、标准误为 SE_b、df = n − 2 的 t 曲线:表示根据这个样本,β 可能在哪里。红色的中间面积就是置信水平。", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b。置信水平越高,所需的 t* 越大,区间也越宽。", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `要判断的两个 β 值:0(无线性关系)和 ${M.CLAIM}(辅导公司的说法)。只有区间包含某个值时,它才是可信的。`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "区间内:合理" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `来自同一总体的 ${M.NSTACK} 个不同样本的区间。这类区间约有 95% 包含 β;红色的没有包含。`, facts: () => [["包含 β", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `一个 β = 0 的总体:在 ȳ 处的一条水平线,散布为 s。在相同学习时数下从中抽样,由于偶然性,仍会得到倾斜的直线。`, facts: () => [["零假设下的样本", `${M.NNULL}`], ["与我们的一样陡的斜率", `${M.NULL_STEEP}`]] },
  ours: { text: "我们的样本及其拟合直线。若 H₀:β = 0 成立,这样的斜率会很少见。", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `df = n − 2 = ${M.DF} 的 t 分布:当 β = 0 时 t = b/SE_b 的抽样分布。这里已按 ${M.NNULL} 个零假设样本缩放。`, facts: () => [['df', `${M.DF}`], ["95% 的 t*", ts]] },
  pvalue: { text: "P 值:±t 之外的两侧尾部,因为 Hₐ 是 β ≠ 0。P 值很小:若 β 为 0,像我们这样的数据很少出现。", facts: () => [['t', `${O.t}`], ["P(双侧)", O.p.toFixed(3)], ["P(单侧)", M.P_ONE.toFixed(4)]] },
  tstat: { text: "我们的 t 统计量:样本斜率比 0 高出这么多个标准误。", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T(输出)", `${O.t}`]] },
  nullts: { text: "9.4 中每个零假设样本的 t 值,落在 t 曲线上。红色的点至少与我们的一样偏远:它们所占的比例可估计 P 值。", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["零假设下的样本", `${k}`], ["同样极端", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "一道考试风格的题目。读清楚测量了什么、有几组,以及要求的是估计还是检验。", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "本课程的九种方法:比例检验和 χ² 用于分类数据,t 用于均值,斜率检验用于两个定量变量。", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};

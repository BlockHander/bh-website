// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => x < 0.01 ? x.toFixed(4) : x.toFixed(3);
const O = M.ONE, F = M.FILL, PD = M.PD, W = M.WRONG, TT = M.TT, A = TT.A, B = TT.B;
const xb = String.raw`\bar{x}`;
const row = (vals, n = 1) => vals.map(v => `<td>${f(v, n)}</td>`).join('');
const FILL_ROWS = [M.FILLD.slice(0, 8), M.FILLD.slice(8)];
const nOut = M.COND_OUT.length;

export const PAGES = [
  {
    kicker: "第 7 章", title: "均值的推断", sub: "关于 μ 的 t 方法",
    body: `
      <p class="lede">样本均值是总体均值的良好估计,但也只是估计。均值的推断只用样本本身,说明这个估计有多好。</p>
      <p>这个图形是模拟,所以这一次真相是已知的:总体均值 <i>μ</i> = ${M.CAP.mu},标准差为 ${M.CAP.sigma}。每次随机抽取一个容量为 ${M.CAP.n} 的样本,仅凭各个样本构造区间 <i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i>。</p>
      <p>区间随样本而变动。这 ${M.CAP.reps} 个区间中有 ${M.CAP_HITS} 个覆盖了 <i>μ</i>;没有覆盖的那个显示为红色。长期来看,有 ${M.CAP.C * 100}% 的区间会覆盖它,这就是“95% 置信”的含义。</p>
      <p>本章内容:为什么用 <i>t</i> 而不用 <i>z</i>(7.1);一个均值的置信区间与显著性检验(7.2–7.5),包括配对数据;两个均值之差的同类方法(7.6–7.9);以及如何选择方法(7.10)。</p>`,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "二十个样本,二十个区间",
  },
  {
    kicker: '7.1', title: "t 分布", sub: "该担心误差吗?",
    body: `
      <p class="lede">要将 <i>x̄</i> 标准化,需要 <i>σ</i>,但我们几乎从不知道它。用样本的 <i>s</i> 代替后,得到的统计量比 <i>z</i> 的波动更大:它服从 <b><i>t</i> 分布</b>。</p>
      <p>对于随机样本,<i>x̄</i> 的均值为 <i>μ</i>,标准差为 <i>σ</i>/√<i>n</i>。用 <i>s</i> 代替 <i>σ</i>,则 <i>x̄</i> 的<b>标准误</b>为 <i>s</i>/√<i>n</i>,并且</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i> 也会随样本而变,在小样本中它往往偏小,所以 <i>t</i> 比 <i>z</i> 更常落在远离 0 的位置。<i>t</i> 分布以 0 为中心,对称,呈钟形,但<b>尾部比标准正态分布更厚</b>。它的形状由<b>自由度</b>决定:随着 <i>df</i> 增大,<i>s</i> 对 <i>σ</i> 的估计更准,曲线也越来越接近正态分布。</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th>95% 对应的 <i>t</i>*</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>图中:<i>df</i> = 4 时,P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)},而 <i>z</i> 对应的是 ${M.normBeyond(M.TD.beyond).toFixed(3)}。小样本时若使用 <i>z</i>* = ${M.Z95.toFixed(2)},区间会过窄:它们包含 <i>μ</i> 的频率低于所声称的水平。<i>t</i>* 可以修正这一点。</p>
      <p><b>总有可能出错。</b>区间可能没有包含 <i>μ</i>;检验可能拒绝一个真的原假设(第一类错误),也可能没有拒绝一个假的原假设(第二类错误)。这些方法能说明出错的频率,却不能说明这一次是否出错。</p>`,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "尾部比正态分布更厚",
  },
  {
    kicker: '7.2', title: "μ 的置信区间", sub: "统计量 ± (临界值)(标准误)",
    body: `
      <p class="lede"><b>单样本 <i>t</i> 区间</b>根据一个随机样本估计总体均值 <i>μ</i>。</p>
      <p>一台咖啡机设定每杯倒出 ${F.mu0} mL。随机抽取 ${F.n} 杯,容量(mL)如下:</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL,<i>s</i> = ${f(O.s)} mL。<i>df</i> = ${O.df} 时,95% 置信水平对应的 <i>t</i>* = ${O.ts.toFixed(3)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>图中蓝色小球是 <i>x̄</i>,深色杆向两侧各延伸一个标准误,红色杆表示整个区间:向两侧各延伸 <i>t</i>* 个标准误。</p>
      <p><b>结合情境解释:</b>我们有 95% 的把握认为,从 ${f(O.lo)} 到 ${f(O.hi)} mL 的区间包含这台机器倒出的所有杯子的真实平均容量。</p>
      <p><b>误差范围</b> <i>t</i>*·<i>s</i>/√<i>n</i> 随置信水平提高而增大(90%:±${f(M.ONE90.me)};99%:±${f(M.ONE99.me)}),并随 <i>n</i> 增大按 1/√<i>n</i> 缩小:样本量变为四倍,误差范围减半。</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* 个标准误",
  },
  {
    kicker: '7.2', title: "检验条件", sub: "随机、10% 条件,以及正态或大样本",
    body: `
      <p class="lede"><i>t</i> 区间或检验只有在三个条件成立时才可信。计算之前,要结合情境逐一说明。</p>
      <p><b>随机。</b>数据来自随机样本或随机化实验。</p>
      <p><b>10%。</b>不放回抽样时,<i>n</i> ≤ 总体的 10%,这样各观测值才近似独立。</p>
      <p><b>正态/大样本。</b>总体近似正态,或 <i>n</i> ≥ 30。若 <i>n</i> < 30 且总体形状未知,就画出样本图形:不能有明显的偏态,也不能有离群值。</p>
      <p>图中在同一刻度上有三个样本。</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>样本</th><th>正态/大样本?</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>大致对称,无离群值</td><td>是</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>明显右偏,${nOut} 个离群值</td><td>否</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>右偏</td><td>是,<i>n</i> ≥ 30</td></tr>
      </table>
      <p>在 B 中,<i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)},<i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)},所以高于 ${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)} 的值都是离群值:${M.COND_OUT.map(v => f(v, 1)).join(', ')} 就是。只有 ${M.COND.B.length} 个数据时,<i>x̄</i> 和 <i>s</i> 会被它拉偏,<i>t</i> 方法不可靠。C 也是偏态,但有 ${M.COND.C.length} 个数据,由中心极限定理,<i>x̄</i> 的抽样分布接近正态。</p>
      <p>对咖啡杯的数据,${F.n} < 30,但点图没有明显的偏态或离群值,所以 7.2 的区间成立。</p>`,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "哪个样本适用 t 方法?",
  },
  {
    kicker: '7.3', title: "用区间来论证结论", sub: "μ 的合理取值",
    body: `
      <p class="lede">置信区间给出 <i>μ</i> 的合理取值。区间之外的声称值不合理;区间之内的值合理,但并未得到证明。</p>
      <p>机器的制造商声称平均每杯倒出 ${F.mu0} mL。95% 区间 ${f(O.lo)} 到 ${f(O.hi)} mL 不包含 ${F.mu0}(蓝线)。所有合理的取值都低于它:该区间提供了令人信服的证据,表明这台机器平均每杯倒出的量少于 ${F.mu0} mL。</p>
      <p>在 99% 置信水平下,区间为 ${f(M.ONE99.lo)} 到 ${f(M.ONE99.hi)} mL,它确实包含 ${F.mu0},所以在这个水平上该声称是合理的。置信水平越高,区间越宽,被排除的值越少。</p>
      <p><b>“95% 的把握”是什么意思。</b>在所有可能的随机样本中,该方法有 95% 的样本能包含 <i>μ</i>,如开头的图所示。而这一个区间要么包含 <i>μ</i>,要么不包含,我们不知道是哪一种。</p>
      <p><b>常见错误。</b></p>
      <ul>
        <li>“<i>μ</i> 在 ${f(O.lo)} 与 ${f(O.hi)} 之间的概率是 95%。”不对:<i>μ</i> 是固定的,概率属于这个方法。</li>
        <li>“95% 的杯子容量在 ${f(O.lo)} 到 ${f(O.hi)} mL 之间。”不对:区间针对的是<i>均值</i>,而不是单个杯子,单个杯子的差异要大得多。</li>
        <li>“250 在 99% 区间内,所以均值就是 250。”不对:它只是众多合理取值中的一个。</li>
      </ul>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "250 是合理的均值吗?",
  },
  {
    kicker: '7.4', title: "建立关于 μ 的检验", sub: "关于总体均值的假设",
    body: `
      <p class="lede"><b>单样本 <i>t</i> 检验</b>要问的是:样本是否提供了令人信服的证据,来否定总体均值的某个声称值 <i>μ</i><sub>0</sub>。</p>
      <p>质检员要检查机器是否偏离目标,无论偏高还是偏低:</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>其中 <i>μ</i> 是这台机器倒出的所有杯子的真实平均容量(mL)。假设针对的是参数 <i>μ</i>,绝不是 <i>x̄</i>,并且要在看数据之前确定。如果只关心少倒,<i>H</i><sub>a</sub>:<i>μ</i> < ${F.mu0} 就是单侧检验。</p>
      <p>显著性水平 <i>α</i> = 0.05 也要事先确定:它是犯第一类错误的概率,即在 <i>H</i><sub>0</sub> 为真时拒绝它。</p>
      <p>条件与区间相同:随机样本;${F.n} 杯少于所倒出全部杯子的 10%;样本中没有明显偏态或离群值,因为 ${F.n} < 30。</p>
      <p>检验要回答的问题:样本均值 ${f(O.xbar)} mL(蓝色)低于 ${F.mu0}。以标准误为单位,它低得足够远,使得仅凭偶然很难解释吗?</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "x̄ 与 250 相差多远?",
  },
  {
    kicker: '7.5', title: "进行关于 μ 的检验", sub: "t 统计量及其 p 值",
    body: `
      <p class="lede">检验统计量表示 <i>x̄</i> 与 <i>μ</i><sub>0</sub> 相差多少个标准误。<b>p 值</b>是在 <i>H</i><sub>0</sub> 为真时,出现至少同样极端结果的概率。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p>对于 <i>H</i><sub>a</sub>:<i>μ</i> ≠ ${F.mu0},两侧尾部都要计入(红色):p 值 = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)}。</p>
      <p><b>结合情境得出结论。</b>因为 ${p3(M.P1)} < <i>α</i> = 0.05,所以拒绝 <i>H</i><sub>0</sub>。有令人信服的证据表明,这台机器倒出的所有杯子的真实平均容量不是 ${F.mu0} mL。</p>
      <p><b>解释 p 值:</b>假设真实均值为 ${F.mu0} mL,在 ${F.n} 杯的随机样本中,仅凭偶然得到与 ${F.mu0} 至少相差 ${f(O.xbar)} mL 的样本均值(无论偏高还是偏低)的概率为 ${p3(M.P1)}。</p>
      <p>该检验与 7.3 中的 95% 区间一致,该区间把 ${F.mu0} 排除在外:<i>α</i> = 0.05 的双侧检验恰好拒绝 95% 区间之外的那些值。在 <i>α</i> = 0.01 时我们不会拒绝,因为 ${F.mu0} 落在 99% 区间内。</p>
      <p>未能拒绝并不能说明 <i>H</i><sub>0</sub> 为真,只说明证据不够有说服力。</p>`,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "p 值:双尾",
  },
  {
    kicker: '7.5', title: "配对数据", sub: "由差值组成的一个样本",
    body: `
      <p class="lede">当每个个体被测量两次,或个体构成配对时,就分析<b>差值</b>:它们构成一个样本,单样本 <i>t</i> 程序适用于它们。</p>
      <p>随机抽取 ${M.PAIR.n} 名学生,在一门短期课程前后各做一次阅读速度测试(每分钟字数)。图中每名学生是一根连接课前(灰色)与课后(黑色)的杆。这些杆滑动到从 0 开始,它们的长度就是差值 <i>d</i> = 课后 − 课前:</p>
      <table class="data">
        <tr><th>课前</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>课后</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)},<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}。检验 <i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0,备择假设 <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0,其中 <i>μ</i><sub><i>d</i></sub> 是这类学生真实的平均提高量。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>p 值 = ${p3(M.P_PAIR)}:有确凿证据表明该课程能提高平均阅读速度。<i>μ</i><sub><i>d</i></sub> 的 95% 置信区间为 ${f(PD.lo)} 到 ${f(PD.hi)} 字/分钟(红色)。</p>
      <p>条件要在差值上检查:随机样本,${PD.n} < 此类学生总数的 10%,并且由于 ${PD.n} < 30,差值的点图没有明显偏斜或离群值。</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "配对变为差值",
  },
  {
    kicker: '7.6', title: "μ₁ − μ₂ 的置信区间", sub: "两个独立样本",
    body: `
      <p class="lede">要比较两个总体(或两种处理)的均值,用 <i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub> 的<b>两样本 <i>t</i> 区间</b>。</p>
      <p>一位评测人员在同一只手电筒中测试两个品牌电池的随机样本(发光小时数):</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i>(h)</th><th><i>s</i>(h)</th></tr>
        <tr><td>品牌 A</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>品牌 B</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>自由度。</b>技术工具用公式算得此处 <i>df</i> = ${TT.df.toFixed(1)},所以 <i>t</i>* = ${TT.ts.toFixed(3)}。不用工具时,保守的做法是取较小的 <i>n</i> − 1 = ${TT.dfc},<i>t</i>* = ${TT.tsc.toFixed(3)}:区间稍宽,为 (${f(M.CI_C[0])}, ${f(M.CI_C[1])})。要说明你用的是哪一种。</p>
      <p><b>条件:</b>两个独立的随机样本(或通过随机分配形成的两组);每个 <i>n</i> ≤ 其总体的 10%;每个 <i>n</i> ≥ 30,或两个样本都没有明显偏斜或离群值。</p>
      <p><b>解释:</b>我们有 95% 的把握认为,从 ${f(TT.lo)} 到 ${f(TT.hi)} 小时的区间包含了平均电池寿命的真实差值(品牌 A 减品牌 B)。</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "两个样本,一个差值",
  },
  {
    kicker: '7.7', title: "论证关于 μ₁ − μ₂ 的结论", sub: "0 落在哪里?",
    body: `
      <p class="lede">对于均值之差,要看的值通常是 0:没有差异。如果 0 在区间之外,该区间就给出了存在差异的确凿证据。</p>
      <p><b>说法 1:品牌 A 平均持续时间更长。</b>从 ${f(TT.lo)} 到 ${f(TT.hi)} 小时的每个值都是正数,所以 0 不是可信的值:有确凿证据表明 <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0,即品牌 A 平均持续时间更长。</p>
      <p><b>说法 2:品牌 A 平均至少长 ${M.TWO.claim} 小时。</b>${M.TWO.claim} 在区间内,所以是可信的,但远低于它的值也是可信的,一直低到 ${f(TT.lo)}。该区间没有为这一说法提供确凿证据(也没有反对它)。</p>
      <p>读符号时要看减法的顺序。A − B 从 ${f(TT.lo)} 到 ${f(TT.hi)},与 B − A 从 ${f(-TT.hi)} 到 ${f(-TT.lo)} 是同一个结论。</p>
      <p>结论针对的是所抽样总体的均值。如果数据来自随机化实验,结论还涉及因果关系;来自随机抽样则不然。</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "0 不在区间内;2 在区间内",
  },
  {
    kicker: '7.8', title: "建立关于 μ₁ − μ₂ 的检验", sub: "配对还是双样本?",
    body: `
      <p class="lede">先判断数据是怎么得到的。每个个体测量两次,或配对数据,用对差值的<b>配对 <i>t</i> 检验</b>;两个独立的组,用<b>两样本 <i>t</i> 检验</b>。</p>
      <p>对于两个独立的组:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>要结合情境定义 <i>μ</i><sub>1</sub> 和 <i>μ</i><sub>2</sub>,并说明谁减去谁。对于配对数据,参数是单个均值差 <i>μ</i><sub><i>d</i></sub>。</p>
      <p><b>为什么重要。</b>7.5 中的阅读速度,被错误地当作两个独立样本处理:</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>p 值</th></tr>
        <tr><td>配对(正确)</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>两样本(错误)</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>均值相同,差值也相同:${f(W.d)}。但学生彼此之间的差异(<i>s</i> ≈ ${f(W.B.s, 0)} 字/分钟)远大于单个学生自身的变化(<i>s</i><sub><i>d</i></sub> = ${f(PD.s)})。两样本分析把这些学生间的差异全当作噪声;配对则消除了它。图中蓝色区间是错误的分析,红色区间是正确的。</p>
      <p>两样本程序还要求各组相互独立,而同一名学生的课前和课后成绩并不独立。</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "同一组数据,两种分析",
  },
  {
    kicker: '7.9', title: "进行关于 μ₁ − μ₂ 的检验", sub: "双样本 t 检验",
    body: `
      <p class="lede">检验统计量是样本均值之差减去 <i>H</i><sub>0</sub> 下的值,再用标准误来度量。</p>
      <p>7.6 中的评测人员事先就想知道品牌 A 是否更持久。<i>H</i><sub>0</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0,<i>H</i><sub>a</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0,其中每个 <i>μ</i> 是该品牌电池在这只手电筒中的真实平均寿命,<i>α</i> = 0.05。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p>取 <i>df</i> = ${TT.df.toFixed(1)}(技术工具),p 值为 P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)},即红色尾部(在角落中放大显示);用保守的 <i>df</i> = ${TT.dfc} 则为 ${p3(M.P2C)}。无论哪种,都小于 0.05。</p>
      <p><b>结论:</b>拒绝 <i>H</i><sub>0</sub>。有确凿证据表明,在这只手电筒中,品牌 A 电池平均比品牌 B 更持久。</p>
      <p>不要合并两个标准差:AP 课程使用上面的非合并标准误。也不要分别做两个单样本检验再比较:问题是关于差值的,所以程序也必须针对差值。</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "A 的寿命更长吗?",
  },
  {
    kicker: '7.10', title: "选择方法", sub: "选择、实施与表达",
    body: `
      <p class="lede">大部分工作在于选择。按顺序问:是什么类型的参数、有几个样本、是估计还是检验?</p>
      <p><b>均值还是比例?</b>定量数据(每个个体一个测量值)对应均值 <i>μ</i> 和 <i>t</i>。分类数据(是或否)对应比例 <i>p</i> 和 <i>z</i>(第 6 章)。均值用 <i>t</i>,是因为 <i>σ</i> 用 <i>s</i> 来估计。</p>
      <p><b>单样本、配对还是两样本?</b>配对数据是差值构成的一个样本。两个独立样本或两个处理组,用两样本程序。</p>
      <p><b>区间还是检验?</b>“估计”或“多少”要用区间;“是否有确凿证据”要用检验。</p>
      <table class="data">
        <tr><th>程序</th><th>标准误</th><th><i>df</i></th></tr>
        <tr><td>单样本 <i>t</i></td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td>配对 <i>t</i></td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1(对数)</td></tr>
        <tr><td>两样本 <i>t</i></td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>技术工具,或取较小的 <i>n</i> − 1</td></tr>
      </table>
      <p><b>然后表达</b>,分四步:<b>陈述</b>:结合情境写出参数和假设(或置信水平);<b>计划</b>:写出程序名称,并检查随机性、10% 条件和正态/大样本条件;<b>执行</b>:统计量、<i>df</i> 以及 p 值或区间;<b>结论</b>:结合情境,与 <i>α</i> 联系起来,不要超出研究设计所允许的范围。</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "该用哪种方法?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `总体,因为这是模拟,所以我们才知道它:正态分布,均值 ${M.CAP.mu},标准差 ${M.CAP.sigma}。在现实中,这正是我们看不到的东西。`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `从总体中随机抽取的 ${M.CAP.n} 个样本,及其均值 x̄(蓝色)。每个新样本的 x̄ 和 s 都不同。`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `每个样本一个 95% t 区间,x̄ ± t*·s/√n,其中 t* = ${M.CAPS[0].ts.toFixed(3)}(df = ${M.CAP.n - 1})。黑色的包含 μ,红色的未包含。抽取很多样本时,95% 的区间会包含它。`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["覆盖 μ", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "总体均值 μ,是每个区间都想包含的参数。它不会动;动的是区间。", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "标准正态曲线:当 σ 已知时,z = (x̄ − μ)/(σ/√n) 的分布。", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z*(95%)", M.Z95.toFixed(3)]] },
  tcurve: { text: "当前自由度下的 t 分布:以 0 为中心,对称,尾部比正态分布更厚。随着 df 增大,它逐渐接近正态分布。",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "外侧的 5%:在 ±t* 之外。自由度小时 t* 很大;随着 df 增大,它逐渐接近 z* = 1.96。",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t*(95%)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `样本 A:${M.COND.A.length} 个值,大致对称,没有离群值。样本虽小,但 t 程序是安全的。`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `样本 B:只有 ${M.COND.B.length} 个数据,严重右偏,并有一个超出 Q₃ + 1.5·IQR 的离群值(红色)。正态/大样本条件不满足:不要使用 t。`,
    facts: () => [["Q₁、Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["上围栏", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `样本 C:同样右偏,但 n = ${M.COND.C.length} ≥ 30,所以 x̄ 的抽样分布近似正态(中心极限定理)。`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `从机器中随机抽取的 ${F.n} 杯:容量(单位 mL)。`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "样本均值 x̄:μ 的点估计,也是区间的中心。", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `95% 置信区间:x̄ ± t*·SE。深色杆向两侧各延伸 1 个 SE;红色杆向两侧各延伸 t* = ${O.ts.toFixed(3)} 个 SE。`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `声称的均值 ${F.mu0} mL。它落在 95% 区间之外,所以不是 μ 的合理取值。`, facts: () => [['μ₀', `${F.mu0} mL`], ["95% 置信区间", `${f(O.lo)} to ${f(O.hi)}`], ["99% 置信区间", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `自由度 df = ${O.df} 的 t 分布:如果 μ 真的是 ${F.mu0},t = (x̄ − ${F.mu0})/SE 在不同样本之间会如何变化。`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "本样本的 t 值所在位置,以及 p 值:因为 Hₐ 是双侧的,所以是它两侧尾部的面积之和。", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "每根杆代表一名学生:前测(灰色)和后测(黑色)。学生之间差异很大;每个人只变化一点点。", facts: () => [['students', `${PD.n}`], ["之前的标准差", f(W.B.s)], ["之后的标准差", f(W.A.s)]] },
  diffs: { text: "同样的杆,每根都平移到从 0 开始:其长度就是该学生的差值,后测 − 前测。这些差值就是要分析的那一个样本。", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "平均差 μ_d 的配对 95% 置信区间。0 远在区间之外。", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "错误的分析:把同样的数据当作两个独立样本。它的标准误包含了学生之间的全部差异,所以区间很宽,并且包含 0。", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `${A.n} 个 A 品牌电池的使用寿命,以及它们的均值(蓝色杆)。`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `${B.n} 个 B 品牌电池的使用寿命,以及它们的均值(蓝色杆)。`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "μ_A − μ_B 的 95% 两样本 t 区间:样本均值之差 ± t*·SE。", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `用区间检验两个说法:0(无差异)在区间之外,所以不合理;${M.TWO.claim} 小时在区间之内,所以是合理的,但并未得到证实。`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `由两样本公式得到的、自由度 df = ${TT.df.toFixed(1)} 的 t 分布。`, facts: () => [['df', TT.df.toFixed(1)], ["保守自由度", `${TT.dfc}`]] },
  pval2: { text: "两样本 t 值所在位置,以及 p 值:因为 Hₐ 是 μ_A − μ_B > 0,所以是它右侧的面积。", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["自由度 df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "用来选择方法的问题:先看数据的类型(也就是参数),再看数据是如何产生的。", facts: () => [['quantitative', "均值,t"], ['categorical', "比例,z"]] },
  path: { text: "本例在这些问题中走过的路径,最终得到所用的方法。", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = "N<sub>2</sub>O<sub>5</sub>", NO2 = "NO<sub>2</sub>", O2 = "O<sub>2</sub>", NO3 = "NO<sub>3</sub>", CO2 = "CO<sub>2</sub>";
const N2O2 = "N<sub>2</sub>O<sub>2</sub>", H2O2 = "H<sub>2</sub>O<sub>2</sub>", H2O = "H<sub>2</sub>O";
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: "第 5 章", title: "化学动力学", sub: "反应有多快,走哪条路径",
    body: `
      <p class="lede">热力学说明一个反应能否发生。化学动力学说明它进行得多快,以及经过哪些步骤。</p>
      <p>容器中,${N2O5} 个分子(黑色)正在分解:2 ${N2O5} → 4 ${NO2} + ${O2}。每分解一个,就生成两个 ${NO2}(蓝色)和半个 ${O2}(灰色)。图像显示浓度随反应进行的变化。</p>
      <p>反应在开始时最快,随着 ${N2O5} 耗尽而变慢。经过 ${D.half} s,一半已经消耗;再过 ${D.half} s,剩下的又减少一半。</p>
      <p>本章先测量速率,找出把速率与浓度联系起来的<b>速率定律</b>,再研究浓度随时间的变化,然后深入内部:分子的碰撞、必须越过的能垒、反应所经历的一系列步骤,以及催化剂如何开辟更快的路径。</p>`,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "N₂O₅ 的分解",
  },
  {
    kicker: '5.1', title: "反应速率", sub: "单位时间内浓度的变化",
    body: `
      <p class="lede">反应的<b>速率</b>,是反应物浓度下降或产物浓度上升的快慢,单位为 M/s。</p>
      <p>系数决定各速率之间的比例。对于 2 ${N2O5} → 4 ${NO2} + ${O2},${NO2} 的生成速率是 ${N2O5} 消耗速率的两倍,${O2} 的生成速率是其一半。把每个速率除以各自的系数,结果相同:这就是<b>反应速率</b>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>平均速率。</b>从 0 到 ${tA} s,Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s。所以 ${N2O5} 的消耗速率为 ${sci(-M.AVG)} M/s,${NO2} 的生成速率为 ${sci(-2 * M.AVG)} M/s,${O2} 为 ${sci(-M.AVG / 2)} M/s。</p>
      <p><b>瞬时速率。</b>即红色切线的斜率:在 <i>t</i> = ${D.at} s 时,${N2O5} 的消耗速率为 ${sci(RAT)} M/s,小于平均速率,因为随着 ${N2O5} 被消耗,速率在下降。</p>
      <p>速率取决于反应物浓度、温度、固体反应物的表面积和催化剂。任何随浓度变化的性质(吸光度对应的颜色、气体压强、电导率)都可以用来测量速率。</p>`,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "速率就是斜率",
  },
  {
    kicker: '5.2', title: "速率方程", sub: "由实验得出,用初始速率法",
    body: `
      <p class="lede"><b>速率定律</b>用反应物浓度表示速率:速率 = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>。</p>
      <p><i>m</i> 和 <i>n</i> 是各反应物的<b>级数</b>,它们之和是总级数。<i>k</i> 是<b>速率常数</b>:在一定温度下为定值,温度越高越大。级数必须由实验测定:对于总反应,它们不一定等于系数。</p>
      <p><b>初始速率法。</b>对于 2 NO + ${O2} → 2 ${NO2},速率 = −Δ[${O2}]/Δ<i>t</i>,在反应刚开始时测量(即 <i>t</i> = 0 处的切线):</p>
      <table class="data">
        <tr><th>实验</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>初始速率 (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>实验 1 → 2:[NO] 加倍,[${O2}] 不变,速率增大为 ${(R0[1] / R0[0]).toFixed(0)} 倍 = 2<sup>${M.ORDER_M}</sup>。所以该反应对 NO 是二级。实验 1 → 3:[${O2}] 加倍,速率也加倍:对 ${O2} 是一级。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p><i>k</i> 的单位使速率的单位为 M/s。它们能说明总级数:零级为 M/s,一级为 s<sup>−1</sup>,二级为 M<sup>−1</sup> s<sup>−1</sup>,三级为 M<sup>−2</sup> s<sup>−1</sup>。图中的柱表示各实验当前的速率:随着反应物被消耗,速率都在下降。</p>`,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "三次实验,三个初始速率",
  },
  {
    kicker: '5.3', title: "浓度随时间的变化", sub: "积分速率方程、半衰期与直线检验",
    body: `
      <p class="lede">每种简单级数都给出 [A] 随时间变化的函数。有一种作图方式会得到直线,由此可以判断级数。</p>
      <table class="data">
        <tr><th></th><th>零级</th><th>一级</th><th>二级</th></tr>
        <tr><td>速率</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td><i>t</i> 时的 [A]</td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>直线图</td><td>[A] 对 <i>t</i></td><td>ln[A] 对 <i>t</i></td><td>1/[A] 对 <i>t</i></td></tr>
        <tr><td>斜率</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>5.1 中的 ${N2O5} 数据用三种方式作图:只有 ln[A] 对 <i>t</i> 是直线,所以该分解是一级反应,斜率为 −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>。</p>
      <p><b>半衰期。</b>对于一级反应,浓度减半所需的时间在任何浓度下都相同:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s 是 ${D.tmax / D.half} 个半衰期,所以 ${D.A0.toFixed(3)} M 降至 ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M。放射性衰变也是一级。对于零级和二级反应,半衰期会随 [A] 下降而改变。</p>
      <p><b>例题。</b>${D.later} s 后的 [${N2O5}]:ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)},所以 [A] = ${LATER.toFixed(4)} M。</p>`,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "哪个图是直线?",
  },
  {
    kicker: '5.4', title: "基元反应", sub: "一次碰撞,一个可以写出的速率定律",
    body: `
      <p class="lede"><b>基元反应</b>是单一的分子事件:一个分子分解,或两个分子碰撞。它的速率方程可由其反应方程式直接写出。</p>
      <p>两个分子只有相遇才能反应,而每秒 A–B 相遇的次数与 [A] × [B] 成正比。图中每一对 A–B 都用一条线相连,两者靠近时线为红色:A 加倍,则分子对数从 ${M.PAIRS.left[0] * M.PAIRS.left[1]} 增加到 ${M.PAIRS.right[0] * M.PAIRS.right[1]},平均而言相遇次数也随之加倍。</p>
      <table class="data">
        <tr><th>基元步骤</th><th>反应分子数</th><th>速率方程</th></tr>
        <tr><td>A → 产物</td><td>单分子</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → 产物</td><td>双分子</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → 产物</td><td>双分子</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → 产物</td><td>三分子</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>只有对基元步骤而言,指数才等于化学计量数。三个粒子同时相遇的情形很少见,所以三分子步骤很少;四分子步骤则从未发现过。</p>
      <p>单分子步骤不需要其他分子参与:每个分子在每秒内发生反应的机会相同,所以反应掉的分子数与现有分子数成正比。这就是 5.1 中的 ${N2O5} 盒子按一级反应衰减的原因。</p>`,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "每一对 A–B 都可能碰撞",
  },
  {
    kicker: '5.5', title: "碰撞模型", sub: "碰撞要足够猛烈,且方向正确",
    body: `
      <p class="lede">只有当分子以正确的<b>取向</b>相遇,且两者具有至少等于<b>活化能</b> <i>E</i><sub>a</sub> 的能量时,碰撞才会生成产物。</p>
      <p>在 NO + O<sub>3</sub> → ${NO2} + ${O2} 中,NO 的 N 原子必须撞上臭氧末端的 O 原子。图中尝试了三次:O 端先碰,分子弹开;N 端先碰但速度慢,分子弹开;N 端先碰且速度快,一个 O 原子转移过去。气体中大多数碰撞都不成功。</p>
      <p><b>能量分布很宽。</b>在任何温度下,分子的动能都有一定范围,这就是<b>麦克斯韦–玻尔兹曼分布</b>(见下)。只有 <i>E</i><sub>a</sub> 及以上的尾部(红色)才能发生反应。</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th><i>E</i> ≥ ${M.MB.Ea} kJ/mol 的分子所占比例</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>升温使曲线变平并向右移动;曲线下的面积仍为 1。温度升高 ${M.MB.T2 - M.MB.T1} K,这里越过能垒的分子数是原来的 ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} 倍:温度的小幅变化可以使速率发生很大变化。碰撞也会更频繁,但这一影响要小得多。</p>`,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "取向与高能尾部",
  },
  {
    kicker: '5.6', title: "反应能量曲线", sub: "翻过能垒,下到生成物",
    body: `
      <p class="lede"><b>能量曲线图</b>表示反应物分子转变为产物的过程中,体系能量的变化。</p>
      <p>顶点是<b>过渡态</b>(或称活化络合物,‡):键已断开一半,也已形成一半。它存在的时间不超过一次振动,无法分离得到。</p>
      <p>从反应物爬到顶点的能量是 <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol。从反应物到产物的下降量是 Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol:该反应是放热反应。逆反应必须爬升 ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol。</p>
      <p>大多数分子对只爬到一半就退回去,就像图中的小球在越过之前退回三次那样。加热使更多分子获得到达顶点的能量,因此 <i>k</i> 增大。<b>阿伦尼乌斯方程</b>说明了其中的关系:</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> 反映取向正确的碰撞次数;指数项是能量足够的分子所占的比例。<i>E</i><sub>a</sub> 越大,<i>k</i> 越小,而且 <i>k</i> 对温度的依赖越强。ln <i>k</i> 对 1/<i>T</i> 作图是一条直线,斜率为 −<i>E</i><sub>a</sub>/<i>R</i>。</p>`,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "翻越能垒",
  },
  {
    kicker: '5.7', title: "反应机理", sub: "反应实际经历的各个步骤",
    body: `
      <p class="lede">大多数反应分几个基元步骤进行。这一系列步骤称为<b>反应机理</b>;各步骤相加必须得到总反应方程式。</p>
      <p>在约 500 K 以下,NO<sub>2</sub> + CO → NO + ${CO2} 分两步进行,图中有演示:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>把两步相加,并消去两边都有的物质:得到 ${NO3},以及一个 ${NO2}。</p>
      <p>${NO3} 是<b>中间体</b>:在一步中生成,在后面一步中被消耗(图中为红色)。它不出现在总反应方程式中。</p>
      <p><b>催化剂</b>则相反:在前面的步骤中被消耗,在后面的步骤中又重新生成。它同样不出现在总反应方程式中,但一开始就存在。</p>
      <p>反应机理只是一种假说。它必须加起来等于正确的方程式,并与实测的速率方程(5.8)一致;检测到中间体可以为其提供支持。一致只能说明机理合理,不能证明它正确。</p>`,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO,一步一步来",
  },
  {
    kicker: '5.8', title: "机理与速率方程", sub: "慢步骤决定速率",
    body: `
      <p class="lede">反应进行的快慢不会超过其最慢的一步,即<b>决速步骤</b>。当第一步是决速步骤时,速率方程就是这一慢步的速率方程。</p>
      <p>对于 NO<sub>2</sub> + CO,第 1 步是慢的基元步骤,所以速率方程由它写出:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>CO 不出现在其中:它只参与快的第 2 步,而第 2 步消耗 ${NO3} 的速度与第 1 步生成它的速度一样快。该反应对 ${NO2} 是二级,对 CO 是零级,与实验结果一致。如果只看总反应方程式,你可能会猜成 <i>k</i>[${NO2}][CO],这是错的。</p>
      <p><b>例题。</b>当 <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup>、[${NO2}] = ${MR.no2.toFixed(2)} M 时,速率 = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s,无论 [CO] 是 ${MR.co.toFixed(2)} M 还是它的两倍。将 [${NO2}] 加倍,速率变为 ${(4 * MECH_RATE).toFixed(3)} M/s。</p>
      <p>用中间体表示的速率方程还不是最终形式:实验室里无法设定中间体的浓度。当慢步在后面并且用到中间体时,见 5.9。</p>`,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "步骤 1 是瓶颈",
  },
  {
    kicker: '5.9', title: "预平衡近似", sub: "慢步骤之前先有一个快速平衡",
    body: `
      <p class="lede">当一个快速的可逆步骤在慢步之前时,第一步会达到平衡,这个平衡决定中间体的浓度。</p>
      <p>2 NO + ${O2} → 2 ${NO2} 的一种反应机理:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>由慢步得到速率 = <i>k</i><sub>2</sub>[${N2O2}][${O2}],但 ${N2O2} 是中间体。第 1 步每有一次越过第 2 步(小球),就要来回进行许多次,所以正反应速率与逆反应速率相等:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>这就是 5.2 中测得的速率方程,其中 <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>。当 <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup>、<i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup> 时,<i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>。</p>
      <p>单一的三分子步骤 2 NO + ${O2} → 2 ${NO2} 也会给出同样的速率方程。仅凭速率方程无法在两者之间做出判断。</p>`,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "来回往复,然后越过",
  },
  {
    kicker: '5.10', title: "多步反应的能量曲线", sub: "每一步一个能垒,每个中间体一个能谷",
    body: `
      <p class="lede">反应机理的能量曲线中,每个基元步骤对应一个能垒,每个中间体对应一个谷。</p>
      <p>以 NO<sub>2</sub> + CO 为例:第一个峰是步骤 1,其峰顶是第一个过渡态。谷底是 ${NO3} + NO + CO,即中间阶段。第二个峰是步骤 2。</p>
      <p>每一步的 <i>E</i><sub>a</sub> 从它前面的谷底算起。步骤 1 的更大,所以步骤 1 更慢:<b>决速步骤的活化能最大</b>。</p>
      <p>无论经过什么途径,总 Δ<i>H</i> 都等于生成物减去反应物。由生成焓可得:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>读曲线的方法:数峰的个数得到步骤数;峰之间的谷是中间体;最高的能垒标出慢步骤;两端的能量高低决定 Δ<i>H</i> 的正负。</p>`,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "两个步骤,两个能垒",
  },
  {
    kicker: '5.11', title: "催化", sub: "能垒更低的新路径",
    body: `
      <p class="lede"><b>催化剂</b>通过为反应提供活化能更低的新机理来加快反应。它在某一步中被消耗,又在后面的步骤中重新生成,所以不会被用完。</p>
      <p>过氧化氢分解得很慢,2 ${H2O2} → 2 ${H2O} + ${O2}。碘离子能使它加快:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>I<sup>−</sup> 先参与反应,随后又重新生成;IO<sup>−</sup> 是中间体。由慢步得到的速率方程是 <i>k</i>[${H2O2}][I<sup>−</sup>]:催化剂可以出现在速率方程中,尽管它不出现在总反应方程式中。</p>
      <p><i>E</i><sub>a</sub> 从约 ${M.CAT.Ea} 降到约 ${M.CAT.EaCat} kJ/mol。在 ${M.CAT.T} K 下,其他条件不变时,<i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> 使 <i>k</i> 增大到约 ${sci(M.SPEEDUP, 0)} 倍。起点和终点的能量不变,所以 Δ<i>H</i>(${M.CAT.dH} kJ)不变,反应所达到的平衡也不变。正反应和逆反应被同等地加快。</p>
      <p><b>催化的种类。</b><b>酸碱</b>催化中,反应物得到或失去一个质子,从而反应更快。<b>表面</b>催化中(例如金属),反应物吸附在表面上,形成新的中间体,或使它们以正确的取向靠在一起。<b>酶</b>将反应物结合在活性位点上,其作用方式与上述相同。</p>`,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "更低的路径",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `每个黑色小球代表一个 ${N2O5} 分子。每个分解的分子生成两个 ${NO2}(蓝色),并且每生成两个,同时生成一个 ${O2}(灰色)。每个分子在每秒内分解的机会相同,所以分解的数量与剩余的数量成正比:一级反应。`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] 随时间变化:每隔 ${D.half} s 减半,而且下降得越来越慢。`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}](蓝色)上升的速率是 [${N2O5}] 下降速率的两倍;[${O2}](灰色)则是一半。三者合起来体现了方程式中的 4 : 1 关系。`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `[${N2O5}] 曲线在此刻的切线。它的斜率为负数,即此刻的 Δ[${N2O5}]/Δt:${N2O5} 被消耗的瞬时速率。`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`${NO2} 的生成速率`, `${sci(2 * M.useRate(t))} M/s`], ["反应速率", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `NO 与 ${O2} 三种混合物中的 [${O2}]。实验 2 的初始 NO 是实验 1 的两倍;实验 3 的初始 ${O2} 是实验 1 的两倍。`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`实验 ${i + 1},[${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "t = 0 时的切线。其斜率是初始速率的相反数,此时浓度尚未改变,所以各实验的起始浓度是准确已知的。", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `反应进行时各实验的速率 k[NO]²[${O2}];直线标出其初始速率。随着反应物被消耗,各速率都会下降,所以要比较初始速率。`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] 随 t 变化:曲线。每隔 ${D.half} s 减半,这是一级衰减的特征。`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A] 随 t 变化:一条直线,所以反应是一级反应。斜率为 −k。", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A] 随 t 变化:向上弯曲的曲线。二级反应在这里会得到一条直线。", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `${M.PAIRS.left[0]} 个 A 和 ${M.PAIRS.left[1]} 个 B:${M.PAIRS.left[0] * M.PAIRS.left[1]} 个 A–B 粒子对。当一对粒子靠得足够近、可能碰撞时,连线变红。`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `A 增至两倍:${M.PAIRS.right[0] * M.PAIRS.right[1]} 个粒子对,平均碰撞次数也是两倍。速率 = k[A][B]。`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["与左侧方框之比", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "臭氧,呈弯曲形。两端的氧原子结合较弱:如果 NO 以 N 端且足够用力地撞上来,就能夺走一个氧原子。", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "一氧化氮。箭头表示它的速度:短则慢。只有第三次尝试既有合适的取向,又有足够的能量。", facts: s => [["本次尝试", { wrong: "取向错误", slow: "能量不足", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "各动能下的分子数。淡色曲线是 300 K(较高)和 400 K(较平、偏右);深色曲线在两者之间移动。每条曲线下的面积为 1。", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["最可几能量", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "能量至少为 Eₐ 的分子。温度略有升高,这一尾部就会大得多。", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["能量 ≥ Eₐ 的比例", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "活化能:一次碰撞要发生反应所需的最小能量。它不随温度改变。", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "反应过程中反应粒子对的能量。峰值是过渡态。", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "活化能:从反应物的能量水平到过渡态。它越大,反应越慢。", facts: () => [["Eₐ(正反应)", `${M.PROF.Ea} kJ/mol`], ["Eₐ(逆反应)", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH:产物的能量水平减去反应物的。为负:放热。它对速率没有影响。", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "一对反应粒子。大多数爬到半途就退回;能量足够的那一对越过顶点。", facts: () => [["至少需要", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `两个 ${NO2} 分子。第 1 步中,一个 O 从一个分子转移到另一个:${NO3} + NO。`, facts: () => [["步骤 1", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `CO 在第 1 步中等待。第 2 步中,它从 ${NO3} 夺走一个 O,变成 ${CO2},并留下 ${NO2}。`, facts: () => [["步骤 2", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3},中间体:在第 1 步生成,在第 2 步消耗,不出现在总方程式中。`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "步骤 1" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "存在 NO₃"]] },
  step1: { text: "慢步骤。它的速率方程 k₁[NO₂]² 就是整个反应的速率方程。", facts: () => [["速率方程", 'k₁[NO₂]²'], ["对 CO 的反应级数", '0']] },
  step2: { text: "快步骤:第 1 步一生成 NO₃ 它就被消耗,所以对速率没有影响。", facts: () => [["该步骤的速率方程", 'k₂[NO₃][CO]']] },
  preCurve: { text: "第一个势垒低(快速可逆步骤),中间有一个浅谷(N₂O₂ + O₂),第二个势垒高(慢步骤)。", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "体系来回越过第一个势垒很多次,才越过第二个势垒一次:第 1 步保持平衡。", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["步骤 1,正向", `${a}`], ["步骤 1,逆向", `${b}`], ["步骤 2", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "两个峰:两个基元步骤。中间的谷是中间阶段,NO₃ + NO + CO。", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "第 1 步的活化能,从反应物算起:较大的一个,所以第 1 步是决速步骤。", facts: () => [["速率方程", 'k[NO₂]²']] },
  ea2: { text: "第 2 步的活化能,从中间体的谷底向上算起:较小,所以第 2 步很快。", facts: () => [["步骤 2", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "总 ΔH,由生成焓得出。无论经由哪条途径,它都相同。", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "体系依次越过两个势垒,各一次。", facts: () => [] },
  uncat: { text: "无催化剂的途径:一个高势垒。黑球不断尝试,又退回来。", facts: () => [['Eₐ', `约 ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "有 I⁻:两个较低的势垒,对应新机理的每一步。红球越过了势垒。", facts: () => [["Eₐ(慢步骤)", `约 ${M.CAT.EaCat} kJ/mol`], ["k 增大为原来的", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "有催化剂和无催化剂时的势垒。催化剂降低 Eₐ;起点和终点的能量水平保持不变。", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["加入 I⁻", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "ΔH 由起点和终点的能量水平决定:催化剂不会改变它。", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};

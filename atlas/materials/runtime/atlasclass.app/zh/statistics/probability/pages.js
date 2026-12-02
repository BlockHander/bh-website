// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, GB } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = seq => seq.map(v => v ? 'H' : 'T').join('');
const G = M.GAL, D = M.CARS, W = M.WHEEL, T = M.TXT, TS = M.TEST, P = M.PRIZE, FT = M.FT;
const MID = [4, 5, 6], P_MID = MID.reduce((s, k) => s + M.PMF[k], 0), N_MID = MID.reduce((s, k) => s + M.COUNTS[k], 0);
const L10 = M.LLN_AT;
const S4 = M.SIM4_TRIALS.slice(0, M.SIM4.show);

export const PAGES = [
  {
    kicker: "第 4 章", title: "概率与随机变量", sub: "机会,可数出来",
    body: `
      <p class="lede">随机现象无法逐次预测,但在大量重复中却有规律可循。概率就是研究这种长期规律的数学。</p>
      <p>图中每个小球穿过 ${G.n} 排钉子。在每个钉子处,小球向左或向右的机会均等,所以没人能说出下一个球会落在哪里。</p>
      <p>然而 ${G.balls} 个小球堆积出的形状是可以预测的。红色标记是每个格子的期望高度,在任何小球落下之前就已算出。中间三格应容纳 ${f(100 * P_MID, 1)}% 的小球;实际是 ${G.balls} 个中的 ${N_MID} 个,即 ${f(100 * N_MID / G.balls, 1)}%。</p>
      <p>本章先讨论一个规律何时只是偶然,再用模拟估计概率,然后建立组合概率的法则:补事件、“或”、“且”、条件概率与独立性。接着把结果变成数。<b>随机变量</b>有带均值和标准差的分布,它们按固定方式组合。有两种分布反复出现:<b>二项分布</b>(图中的钉板)和<b>几何分布</b>。</p>`,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "高尔顿板",
  },
  {
    kicker: '4.1', title: "随机与非随机的模式", sub: "这只是偶然吗?",
    body: `
      <p class="lede"><b>随机过程</b>靠偶然产生结果。连续出现和聚集是它的正常产物,所以随机数据中的规律不一定意味着什么。</p>
      <p>图中一个方格是公平硬币抛 ${M.RUNS.n} 次的结果,另一个是人为了显得随机而写下的。人们会回避连续出现,这反而暴露了它:</p>
      ${tbl(['', "真实抛掷", "编造的"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["H ↔ T 切换次数", M.REAL_SW, M.INV_SW], ["最长连续段", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>公平硬币每抛一次,下一次与之不同的概率为 1/2,所以典型的切换次数约为 ${(M.RUNS.n - 1) / 2}。编造的序列切换了 ${M.INV_SW} 次;真实的切换了 ${M.REAL_SW} 次。</p>
      <p><b>单靠偶然,这种情况有多常见?</b>在 ${M.RUNS.sims.toLocaleString('en-US')} 组模拟中,每组公平抛 ${M.RUNS.n} 次(柱形),有 ${f(100 * M.P_GE5, 0)}% 出现了 5 次或以上的连续。最长连续不超过 ${M.INV_RUN.len} 的只有 ${f(100 * M.P_LE_INV, 1)}%。连续 ${M.REAL_RUN.len} 次反面是很普通的。编造的序列才是不寻常的。</p>
      <p>所以篮球运动员的连续命中,或一个城镇里集中出现的病例,本身并不能说明什么。先问一问:随机偶然产生这样的规律有多常见?这个问题贯穿本课程的其余部分。</p>`,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "哪一个是随机的?",
  },
  {
    kicker: '4.2', title: "用模拟估计概率", sub: "长期相对频率",
    body: `
      <p class="lede">某个结果的<b>概率</b>,是它在极长的一系列重复中出现的比例。</p>
      <p><b>大数定律。</b>随着随机过程重复的次数越来越多,某个结果的相对频率会越来越接近它的概率。图中第 1 次实验在前 ${L10[0].n} 次掷骰中出现 ${L10[0].sixes} 个 6(${f(L10[0].prop, 3)}),在 ${L10[1].n} 次中出现 ${L10[1].sixes} 个(${f(L10[1].prop, 3)}),在 ${L10[2].n} 次中出现 ${L10[2].sixes} 个(${f(L10[2].prop, 3)})。每次实验开头都会上下波动,最后稳定在 1/6 ≈ ${f(1 / 6, 3)} 附近。</p>
      <p>这只是对长期而言的结论。骰子没有记忆:一连几次没掷出 6 之后,下一次掷出 6 的可能性也不会更大。早期的偏差不会被“补回来”,而是被后面大量的投掷淹没。</p>
      <p><b>模拟</b>是模仿随机过程来估计概率:</p>
      <p>1. 说明如何用随机数模仿一次试验。2. 说明记录什么。3. 进行大量试验。4. 取相对频率作为估计值。</p>
      <p><b>例。</b>掷骰子四次,至少出现一个 6 的概率是多少?一次试验:取四个 1 到 6 的随机整数,各代表一次掷骰。记录其中是否有 6。前 ${M.SIM4.show} 次试验:</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["掷出六点?", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>在 ${M.SIM4.trials} 次试验中,有 ${M.SIM4_HITS} 次出现 6:估计值为 ${f(M.SIM4_HITS / M.SIM4.trials, 3)}。精确值(4.3)是 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)}。试验次数越多,平均而言估计值越接近它。使用随机数表时,用 1–6 代表骰子的各面,跳过 0、7、8 和 9。</p>`,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "比例趋于稳定",
  },
  {
    kicker: '4.3', title: "概率初步", sub: "样本空间、事件与对立事件",
    body: `
      <p class="lede">随机过程的<b>样本空间</b> S 是其所有可能结果的集合。<b>事件</b>是一些结果组成的集合,它的概率是 0 到 1 之间的数。</p>
      <p>掷两个骰子。样本空间有 6 × 6 = 36 个结果,图中每个方块代表一个,它们<b>等可能</b>。当结果等可能时,</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>事件 A“点数之和为 7”含有 ${M.SEVENS.length} 个结果(红色):(1, 6)、(2, 5)、(3, 4)、(4, 3)、(5, 2)、(6, 1)。所以 P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)}。顺序很重要:(1, 6) 和 (6, 1) 是不同的结果。</p>
      <p>每个事件都满足 0 ≤ P(A) ≤ 1,且 P(S) = 1:S 中总有某个结果会发生。概率为 0 的事件绝不发生;概率为 1 的事件总会发生。</p>
      <p><b>补事件</b> A<sup>C</sup> 是 A 不发生的事件。A 与 A<sup>C</sup> 没有共同的结果,合起来恰好充满 S,所以</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>求“至少一个”时,补事件是捷径。P(至少一个 6) = 1 − P(没有 6) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36:数一数最上面一行和最右边一列的方块,共有 ${M.AT_LEAST_ONE6} 个。</p>`,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "三十六种结果",
  },
  {
    kicker: '4.4', title: "互斥事件", sub: "不能同时发生的事件",
    body: `
      <p class="lede">当两个事件不可能同时发生时,它们<b>互斥</b>(不相交):P(A ∩ B) = 0。</p>
      <p>记号:A ∩ B(“A 且 B”)表示两者都发生的事件;A ∪ B(“A 或 B”)表示至少一个发生的事件。在<b>维恩图</b>中,矩形是样本空间,这里的面积按比例绘制:每个区域的面积就是它的概率。</p>
      <p>献血者的 ABO 血型是四种之一:</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>“A 型”和“B 型”这两个事件互斥:没有人同时是两种(AB 型自成一类)。它们的圆盘不重叠,所以面积直接相加:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>图中的飞镖随机落点,所以落在某个区域的比例会趋近它的面积:落在 A 或 B 的比例趋近 ${f(M.P_A_OR_B)}。其余部分,即 O 型或 AB 型,概率为 ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)}。</p>
      <p>只有事件互斥时,才能这样直接把概率相加。如果它们可能重叠,重叠部分就会被算两次(4.6)。</p>`,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "没有重叠",
  },
  {
    kicker: '4.5', title: "条件概率", sub: "已知 B 时 A 的概率",
    body: `
      <p class="lede"><b>条件概率</b> P(A | B) 是在 B 已经发生的条件下 A 发生的概率。知道 B 发生后,样本空间缩小为 B。</p>
      <p>一项调查询问了 ${M.TOT} 名驾驶员,过去一个月是否曾在驾驶时发过短信:</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>随机选一名驾驶员。设 T 为“发过短信”,Y 为“16–24 岁”。P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)}。但如果已知该驾驶员是 16–24 岁,就只看那一行:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>右边的图分别显示每一行:年轻驾驶员中有 ${f(M.P_T_GIVEN_Y)} 发过短信,年长驾驶员中则为 ${f(M.P_T_GIVEN_O)}。</p>
      <p><b>顺序很重要。</b>P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)}:在发过短信的驾驶员中,${f(100 * M.P_Y_GIVEN_T, 1)}% 是年轻人。分子相同;分母则是所给定的条件。</p>
      <p>把定义变形,就得到<b>乘法法则</b> P(A ∩ B) = P(B) · P(A | B):P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT}。</p>`,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "在给定行中",
  },
  {
    kicker: '4.5', title: "树状图", sub: "沿分支相乘,跨分支相加",
    body: `
      <p class="lede">当随机过程分阶段发生时,<b>树状图</b>用分支表示每个阶段的结果。一条路径的概率是沿途各概率的乘积。</p>
      <p>总体中有 ${f(100 * TS.prev, 0)}% 的人患有某种疾病。一项筛查检测对患者中 ${f(100 * TS.sens, 0)}% 的人呈阳性,对非患者中 ${f(100 * TS.fpr, 0)}% 的人也呈阳性。第二阶段的分支是条件概率:${TS.sens} 就是 P(+ | 患病)。</p>
      ${tbl(['path', 'probability', "每 1000 人"], [["有病,阳性", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["有病,阴性", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["无病,阳性", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["无病,阴性", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>有两条路径以阳性结果结束。它们互斥,所以概率相加:P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)}。</p>
      <p>某人检测呈阳性。他患病(C)的概率是多少?</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>只有约 ${f(100 * M.P_D_POS, 0)}%。在 1000 人中,有 ${M.NAT[0]} 个真阳性和 ${M.NAT[2]} 个假阳性:这种病很少见,所以众多健康人中的少数误判,比病例还多。图中随机让 ${M.TREE.tokens} 个人沿着树状图走下去;请观察红色和蓝色的叶节点。</p>`,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "一项筛查检测",
  },
  {
    kicker: '4.6', title: "独立事件与事件的并", sub: "加法法则,以及何时知道一个事件对另一个没有影响",
    body: `
      <p class="lede">如果得知其中一个事件已发生并不改变另一个事件的概率,即 P(A | B) = P(A),则事件 A 与 B <b>相互独立</b>。</p>
      <p>在某所学校,${f(100 * M.COURSE.S, 0)}% 的学生选修 AP Statistics(S),${f(100 * M.COURSE.B, 0)}% 选修 AP Biology(B),${f(100 * M.COURSE.SB, 0)}% 两门都选。两个圆盘有重叠部分。</p>
      <p><b>加法公式。</b>P(S) 与 P(B) 相加时,重叠部分(红色)被算了两次,所以要减去一次:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>所以两门都不选的占 ${f(M.P_NEITHER)}。对于互斥事件,P(A ∩ B) = 0,这条公式就变成 4.4 中的那一条。</p>
      <p><b>检验独立性。</b>P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)},但 P(S) = ${f(M.COURSE.S)}。得知一名学生选修生物,会使他选修统计的可能性变大,所以 S 与 B 不独立。换一种方式检验:若相互独立,P(S ∩ B) 应等于 P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)},而不是 ${f(M.COURSE.SB)}。</p>
      <p>只有当事件相互独立时,乘法公式才化为 P(A ∩ B) = P(A) · P(B)。两枚分别掷出的骰子相互独立:P(都是六点) = 1/6 × 1/6 = 1/36。</p>
      <p>不要混淆这两个概念。概率为正的互斥事件绝不独立:一个发生时,另一个的概率降为 0。在 4.5 中,P(发过短信 | 16–24 岁) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(发过短信) = ${f(M.P_T, 3)},所以发短信与年龄组不独立。</p>`,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "被算了两次",
  },
  {
    kicker: '4.7', title: "随机变量与概率分布", sub: "用数表示结果",
    body: `
      <p class="lede"><b>随机变量</b>的取值是数值,取决于随机过程的结果。它的<b>概率分布</b>给出它所有可能的取值及其概率。</p>
      <p>设 X 为某城镇中随机抽取的一户家庭拥有的汽车数。X 是<b>离散型</b>的:它取一列彼此分开的值。</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>有效的分布要求每个概率都在 0 和 1 之间,且总和为 1。图中,柱形表示 P(X = <i>x</i>)。黑色阶梯表示<b>累积</b>概率 P(X ≤ <i>x</i>),即从左向右把柱形逐个加起来。</p>
      <p>仔细读题中的措辞:</p>
      <p>P(X ≥ 2),“至少两辆”:${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)},或 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}。<br>P(X > 2),“多于两辆”:${f(1 - M.CUM[2])},不含 2。<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}。</p>
      <p>红点是随机抽取的家庭:表示到目前为止各个取值所占的比例。随着抽取次数增多,它们会趋近于柱形。这又是大数定律:概率分布就是取值的长期规律。</p>`,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X,每户家庭的汽车数",
  },
  {
    kicker: '4.8', title: "随机变量的均值与标准差", sub: "平衡点,以及与它的典型距离",
    body: `
      <p class="lede">随机变量的<b>均值</b>(期望)μ<sub>X</sub> 是它的长期平均值。<b>标准差</b> σ<sub>X</sub> 是各取值与该均值的典型距离。</p>
      <p>每个取值按其概率加权:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>均值是直方图的<b>平衡点</b>(红色楔形)。它不一定是 X 能取到的值:没有哪户家庭拥有 ${f(M.MU_X)} 辆汽车。</p>
      <p><b>结合情境。</b>“如果随机抽取许多家庭,每户家庭的平均汽车数约为 ${f(M.MU_X)}。”“随机抽取的一户家庭拥有的汽车数,通常与均值 ${f(M.MU_X)} 相差约 ${f(M.SD_X)} 辆。”</p>
      <p>方差为 σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)}。用简便公式可得相同结果:Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}。</p>
      <p>在坐标轴下方,黑色小球是到目前为止所抽取全部家庭的均值。它先来回摆动,然后稳定在 μ 附近:这就是关于均值的大数定律。</p>`,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "平衡点",
  },
  {
    kicker: '4.9', title: "随机变量的组合", sub: "线性变换:Y = a + bX",
    body: `
      <p class="lede">给随机变量加上一个常数,会平移它的均值,而不改变离散程度。乘以一个常数,则均值和离散程度都乘以该常数。</p>
      <p>转动一次转盘。X 是转盘停下时的数字,分布如下:</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W},σ<sub>X</sub> = ${M.SD_W}。玩一次要花 $${-W.a},奖金是该数字的 $${W.b} 倍。净收益为 Y = ${W.b}X − ${-W.a} 美元。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>图中分两步完成。乘以 ${W.b},使各柱之间的距离变为 ${W.b} 倍:均值和标准差都变为三倍。减去 ${-W.a},使每根柱下移 ${-W.a}:均值移动,离散程度不变。两步都不改变柱的高度,所以形状保持不变。</p>
      <p><b>结合情境。</b>玩很多次后,玩家平均每次亏 $${f(-M.MU_G, 0)}。只有当 X ≥ 3 时玩家才赢钱:P(Y > 0) = ${f(M.P_WIN, 1)}。</p>
      <p>方差乘以 <i>b</i><sup>2</sup>:σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}。加上常数只改变中心(均值、中位数、四分位数);乘以常数既改变中心,也改变所有离散程度的度量(标准差、四分位距、极差)。</p>`,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "先伸缩,再平移",
  },
  {
    kicker: '4.9', title: "随机变量的和与差", sub: "均值相加;对于独立变量,方差相加",
    body: `
      <p class="lede">和的均值等于均值之和。当变量相互独立时,和的方差与差的方差都等于方差之和。</p>
      <p>转动转盘(X,即上一页的变量),再掷一枚均匀的骰子(Y,均值 ${M.MU_D},标准差 ${f(M.SD_D, 3)})。转盘与骰子相互独立。它们的总和 T = X + Y 的分布用红色表示,由所有结果配对相加得到。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>标准差不能直接相加:${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)} 太大了。它们的合成方式像直角三角形的边(见图右侧)。</p>
      <p><b>差。</b>D = Y − X 的均值为 ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)},方差仍为 σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub>,所以 σ<sub>D</sub> = ${f(M.SD_DF, 3)}。减去一个随机量会增加变异性,而不会减少它。</p>
      <p>均值法则对任何随机变量都成立。方差法则需要<b>独立性</b>。另外,两次转盘之和 X<sub>1</sub> + X<sub>2</sub> 不等于 2X:它的标准差是 √2 σ<sub>X</sub>,而 2X 的标准差是 2σ<sub>X</sub>。</p>
      <p><b>正态变量。</b>独立正态随机变量的和或差仍服从正态分布。接力赛两段分别用时 N(${M.RUNW.mu1}, ${M.RUNW.sd1}) 和 N(${M.RUNW.mu2}, ${M.RUNW.sd2}) 分钟。总用时服从 N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)}),其中 √(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)}。P(总用时 < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}。</p>`,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "一次转盘加一次掷骰",
  },
  {
    kicker: '4.10', title: "二项分布简介", sub: "在 n 次试验中数成功次数",
    body: `
      <p class="lede"><b>二项随机变量</b>用于计数固定次数的独立试验中的成功次数,每次试验的成功概率相同。</p>
      <p>检查四个条件(<b>BINS</b>):<b>B</b>inary(二元),每次试验不是成功就是失败;<b>I</b>ndependent(独立),各次试验相互独立;试验次数 <b>N</b>umber 固定,为 <i>n</i>;<b>S</b>ame(相同),每次试验的成功概率 <i>p</i> 相同。</p>
      <p>在钉板上,每个钉子是一次试验,“向右”为成功:<i>n</i> = ${G.n},<i>p</i> = ${G.p}。X 是向右的次数,即小球落入的格子。要落入第 ${M.GK} 格,小球必须在 ${G.n} 个钉子中有 ${M.GK} 次向右。每条这样的路径的概率为 (1/2)<sup>${G.n}</sup>,这样的路径共有 C(${G.n}, ${M.GK}) = ${M.PATHS_K} 条:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>第 ${M.GK} 格应得到 ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)} 的小球;实际得到 ${M.COUNTS[M.GK]}。</p>
      <p><b>结合情境。</b>一名球员罚球命中率为 ${f(100 * FT.p, 0)}%,投了 ${FT.n} 次,我们视为相互独立。X 是命中次数,服从二项分布,<i>n</i> = ${FT.n},<i>p</i> = ${FT.p}。</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}。<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}:“至少”要用对立事件的累积概率。</p>
      <p>不是二项分布的情形:不放回地抽牌(各次试验不独立);数到第一次出现正面为止的抛掷次数(没有固定的 <i>n</i>:见 4.12)。</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "每个球十次试验",
  },
  {
    kicker: '4.11', title: "二项分布的参数", sub: "μ = np,σ = √(np(1 − p))",
    body: `      <p class="lede">二项分布由两个参数 <i>n</i> 和 <i>p</i> 决定。它的均值和标准差可由这两个参数得出。</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>对这块钉板,μ = ${G.n}(${G.p}) = ${M.MU_B},σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)}。距均值一个 σ 以内的柱,即 ${MID.join(', ')},占概率的 ${f(M.IN_1SD, 3)}。</p>
      <p>这就是 4.9 中的运算法则的应用。X 是 ${G.n} 次独立试验之和,每次试验以概率 <i>p</i> 取 1,否则取 0。一次试验的均值为 <i>p</i>,方差为 <i>p</i>(1 − <i>p</i>)。均值可以相加,方差也可以相加。</p>
      <p><b>结合情境。</b>对罚球而言,μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)},σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)}。“在许多组 ${FT.n} 次罚球中,她平均每组投进 ${f(M.FT_MU, 0)} 个;投进的个数通常与 ${f(M.FT_MU, 0)} 相差约 ${f(M.FT_SD, 2)}。”</p>
      <p><b>形状。</b>当 <i>p</i> = 0.5 时,分布是对称的。当 <i>p</i> 接近 0 或 1 时,分布是偏斜的,<i>n</i> 越大偏斜越小。当 <i>np</i> ≥ 10 且 <i>n</i>(1 − <i>p</i>) ≥ 10 时,分布接近正态分布,第 5 单元会用到这一点。</p>
      <p><b>10% 条件。</b>不放回抽样会使各次试验相互依赖。如果样本不超过总体的 10%,这种依赖很小,二项模型仍然适用。</p>`,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "中心与离散程度",
  },
  {
    kicker: '4.12', title: "几何分布", sub: "直到第一次成功的试验次数",
    body: `      <p class="lede"><b>几何随机变量</b>是在每次成功概率相同的独立试验中,数到第一次成功为止(含第一次成功)的试验次数。</p>
      <p>某麦片品牌在 ${f(100 * P.p, 0)}% 的盒子里放了奖品。一盒一盒地打开,直到找到奖品;X 是打开的盒数。试验次数不固定,所以 X 不是二项变量。要在第 <i>x</i> 次试验(<i>x</i> = 1, 2, 3, …)首次成功,前 <i>x</i> − 1 次试验必须都失败:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>每根柱是前一根的 ${f(1 - P.p, 1)} 倍,所以分布总是右偏,最可能的取值总是 1。</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(前 ${M.G_K} 盒都没有奖品) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}。<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}:前五盒全部失败。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>结合情境。</b>“如果这个过程重复很多次,平均需要打开 ${f(M.MU_GE, 0)} 盒才能找到奖品。”图中依次演示每一次试验:盒子一个个打开,直到出现红色的那一盒,然后小球标出这一次的 X。</p>`,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "直到抽中第一个奖",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `公平硬币抛五十次,按每一行读。黑色是正面,白色是反面。`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `真实抛掷中最长的连续段:连续 ${M.REAL_RUN.len} 次反面。在模拟中,50 次公平抛掷的组里有 ${f(100 * M.P_GE_REAL, 0)}% 的连续段至少这么长。`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `由人写出的五十次“抛掷”。它们切换得太频繁,连续出现从不超过 ${M.INV_RUN.len}(蓝色):真实的硬币没有这么整齐。`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["最长连续段", `${M.INV_RUN.len}`]] },
  simruns: { text: `${M.RUNS.sims.toLocaleString('en-US')} 组模拟的 50 次公平抛掷中,每组的最长连续段。线条标出真实序列(红色)和编造序列(蓝色)。`, facts: () => [["最长连续段 ≥ 5", f(M.P_GE5, 3)], [`最长连续段 ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "第 1 次试验中每掷一次后六点的比例。起初一次投掷会使它大幅变动;后来几乎不再变动。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "另外三次连续投掷。起初各自摇摆,最终都逼近 1/6。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "出现六点的概率 1/6。长期比例会稳定在这里;短期内则不必如此。", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "第 1 次试验中,到目前为止各点数出现的频率,以占投掷次数的比例表示。六个点数都趋向 1/6。", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "点数之和为 7 的六种结果。36 种结果等可能,所以 P(点数和为 7) = 6/36。", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "补集:点数之和不是 7 的所有结果。", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "两枚骰子掷一次,随机落在 36 种结果之一。多次投掷后,其中 1/6 是 7。", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["目前出现的七点次数", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "一位献血者的样本空间。它的面积代表概率 1;飞镖随机落在其中任何位置。", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["在 A 中", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["在 B 中", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "A 型和 B 型。两个圆盘没有公共面积:献血者不可能同时是两种血型,所以 P(A ∩ B) = 0,P(A ∪ B) = P(A) + P(B)。", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "一名学生的样本空间。飞镖按落点着色:蓝色只选 S,黑色只选 B,红色两者都选。", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["同时在 A 和 B 中", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics(蓝色)和 AP Biology(灰色),面积按比例绘制。", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "两门都选的学生。P(S) + P(B) 把他们算了两次,所以加法法则要减去一次 P(S ∩ B)。", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `双向表的频数:${M.TOT} 名驾驶员,按年龄组(沿坐标轴)和是否发过短信(蓝色为发过,灰色为没发)分类。`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "单独看 16–24 岁这一行,以比例表示。已知驾驶员为 16–24 岁时,样本空间就只有这 120 人。", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "单独看另一行:已知驾驶员为 25 岁及以上。", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "每个分支都带有一个概率;第二阶段的概率是以前一个分支为条件的。沿路径相乘。", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "检测结果为阳性的两个末端:真阳性(红色)和假阳性(蓝色)。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["真阳性", `${c[0]}`], ["假阳性", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "检测结果为阴性的两个末端。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["有病,阴性", `${c[1]}`], ["无病,阴性", `${c[3]}`]]; } },
  people: { text: "人们被逐个送下树形图,每个分支按其概率随机选取。", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "X 的概率分布:每个取值一根柱,柱高就是概率。各柱高之和为 1。", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "累积概率 P(X ≤ x):一级一级的阶梯,每级上升一根柱的高度,最终到 1。", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "随机抽取的家庭:到目前为止拥有各种车辆数的占比。随着抽取增多,圆点会稳定在柱上。", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`占比:${D.x[i]}`, f(v, 3)])]; } },
  balance: { text: "均值是平衡点:直方图可以在楔形支点上保持平衡。小球是到目前为止所抽数据的均值。", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["抽取结果的均值", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "均值两侧各一个标准差。", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "X,即转出的数,变换之前:取值 1 到 4。", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "变换之后的同一组柱。乘以 3 使它们分散;减去 7 使它们平移。柱高始终不变。", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["当前均值", f(M.morph(M.MU_W, ph))], ["当前标准差", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X,转盘。", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y,一颗均匀的骰子:每一面的概率为 1/6。", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "X + Y 的分布,来自全部 24 个(转盘,骰子)数对:把总和相同的各数对的概率相加。", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "方差可以相加,所以标准差是直角三角形的两条直角边和斜边。", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "玩一次:转盘、骰子及其总和,各自标在自己的分布上。", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `${G.n} 排钉子。每一排,小球都以概率 ${G.p} 向右,不管之前怎样:${G.n} 次独立试验。`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "每个小球所在的格是 X,即向右的次数。单个小球无法预测;但整堆小球可以。", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `每个格的期望个数:${G.balls} × P(X = k)。实际堆叠的个数在这些值附近波动。`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `n = ${G.n}、p = ${G.p} 的二项分布:P(X = k) = C(${G.n}, k)(0.5)¹⁰。`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK}):穿过钉板的 ${2 ** G.n} 条等可能路径中,有 ${M.PATHS_K} 条终止于第 ${M.GK} 格。`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "均值 np(红色)及两侧各一个标准差。", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `P(X = x) = (1 − p)^(x−1) p,p = ${P.p}。每根柱是前一根的 ${1 - P.p} 倍;它们无限延续,越来越小。`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "均值 1/p:多次试验中,找到第一个奖品所需的平均盒数。", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "一次试验:依次打开盒子,直到出现第一个奖品。(超过 15 盒的试验不在图中显示。)", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["已打开的盒子", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};

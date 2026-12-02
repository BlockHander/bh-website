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
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>合计</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>合计</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "第8章", title: "卡方检验", sub: "观测计数与期望计数的对比",
    body: `
      <p class="lede">卡方检验要回答的是:各类别的计数与假设所预测的相差这么大,能不能只归因于随机性。</p>
      <p>糖果厂声称它的每袋糖果是${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')}。数一袋${G.n}(黑色柱)。如果这一说法成立,这袋里应约有 ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])} 颗蓝色,其余类推(蓝色虚影)。</p>
      <p>没有哪一袋会完全吻合。红色杆就是差距,即观测值 − 期望值。每个差距先平方,再除以对应的期望计数,然后叠加成一个数,这就是<b>卡方统计量</b>,χ² = ${f2(M.CHI)}。</p>
      <p>χ² 小,说明计数与声称的情形很接近;χ² 大,则说明不接近。本章要问的是:多大才算太大。我们会讨论一个变量与声称分布的比较(<b>拟合优度</b>),以及双向表(<b>齐性</b>与<b>独立性</b>)。</p>`,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "一袋糖果与声称比例的对照",
  },
  {
    kicker: '8.1', title: "我的结果出人意料吗?", sub: "仅凭随机性会产生什么结果",
    body: `
      <p class="lede">随机样本会有波动。要判断一个结果,就把它与声称成立时仅由随机性产生的结果作比较。</p>
      <p>图中从恰好符合声称配比的总体里随机装了 ${M.SIM.n} 袋,每袋 ${G.n}。每个模拟的袋子(左)与期望计数都略有偏差,它的 χ² 在点图中落为一个点。</p>
      <p>即使声称成立,χ² 也不会是 0,通常是几个单位。这 ${M.SIM.n} 个值的平均数是 ${f2(M.SIM_MEAN)}。在这 ${M.SIM.n} 个中,只有 ${M.SIM_BEYOND} 个(红色)达到实际那袋的 ${f2(M.CHI)}:比例为 ${f3(simP)}。</p>
      <p>这就是所有检验的逻辑:<b>如果声称成立,我们看到至少这么极端的结果的频率有多高?</b>如果很少,这个结果就是反对该声称的<b>统计显著</b>证据。如果经常出现,数据就没有理由让我们怀疑它,但这并不证明它是真的。</p>
      <p>灰色曲线是这些点逐渐趋近的 χ² 分布。有了它,不用模拟就能求出概率(8.3)。</p>`,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "在该声称成立时抽取的各袋的 χ²",
  },
  {
    kicker: '8.2', title: "建立拟合优度检验", sub: "假设、期望计数、条件",
    body: `
      <p class="lede"><b>卡方拟合优度检验</b>用来检验一个分类变量的分布是否与声称的分布相符。</p>
      <p><b>假设</b>针对的是总体比例,绝不是样本计数:</p>
      <p>H<sub>0</sub>:<i>p</i><sub>蓝</sub> = ${G.claim[0]},<i>p</i><sub>橙</sub> = ${G.claim[1]},… ,<i>p</i><sub>棕</sub> = ${G.claim[5]}(声称的分布正确)。<br>H<sub>a</sub>:至少有一个比例与声称不同。</p>
      <p>H<sub>a</sub> 不是“所有比例都不同”,也不指明方向。</p>
      <p><b>期望计数</b>为 <i>n</i> × <i>p</i><sub><i>i</i></sub>,由 H<sub>0</sub> 算出:</p>
      <table class="data"><tr><th>颜色</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th>声称的 <i>p</i></th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>期望</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>它们的和为 <i>n</i> = ${G.n},而且不必是整数:不要四舍五入。</p>
      <p><b>条件。</b><b>随机:</b>随机样本(或随机化实验)。<b>10%:</b>不放回抽样时,<i>n</i> ≤ 总体的 10%(${G.n} 颗糖果远少于该厂全部糖果的 10%)。<b>大计数:</b>每个<i>期望</i>计数至少为 5;这里最小的是 ${e1(Math.min(...M.EXP))}。检查的是期望计数,不是观测计数。</p>`,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "该声称预测了什么",
  },
  {
    kicker: '8.3', title: "卡方统计量", sub: "平方后的差距,按期望值缩放",
    body: `
      <p class="lede">χ² 统计量对每个类别,把观测值与期望值之差的平方除以期望计数,再全部相加。</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>颜色</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>合计</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>差距之和总是 0,所以不能直接相加:平方后每个差距都会计入。除以 E,则使期望值小时的差距占更大权重:在期望 20 的情况下差 10,比在期望 200 的情况下差 10 更重要。</p>
      <p><b>自由度</b>是类别数减 1:df = ${M.K} − 1 = ${M.DF}。已知五个计数后,第六个就由总数确定了。</p>
      <p><b>最大贡献项</b>显示数据与声称分歧最大之处:${big},${f2(M.CON[M.BIG])},共 ${f2(M.CHI)},观测 ${M.OBS[M.BIG]} 而期望 ${e1(M.EXP[M.BIG])}:${big}糖果比声称的少。</p>`,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "χ² 的各个组成部分",
  },
  {
    kicker: '8.3', title: "p 值与结论", sub: "落在尾部多远",
    body: `
      <p class="lede">p 值是在自由度为检验 df 的 χ² 曲线下,观测 χ² 及其右侧的面积:大的值是反对 H<sub>0</sub> 的证据,所以这个检验总是看右尾。</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>8.1 中的模拟给出 ${f3(simP)},与此答案相近。</p>
      <p><b>解释。</b>假设厂家声称的分布正确,在 ${G.n} 颗糖果的随机样本中,仅凭随机性得到 ${f2(M.CHI)} 或更大的 χ² 的概率为 ${f3(M.P)}。</p>
      <p><b>结论。</b>因为 <i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha},拒绝 H<sub>0</sub>。有令人信服的证据表明,这家厂糖果的颜色分布与其声称不同。</p>
      <p>若用表而不用技术工具:df = ${M.DF}、尾部概率 ${G.alpha} 的临界值为 χ²* = ${f2(M.CRIT)}(蓝色)。${f2(M.CHI)} &gt; ${f2(M.CRIT)},所以 <i>p</i> &lt; ${G.alpha}。</p>
      <p>如果 <i>p</i> 大于 α,结论应是“没有令人信服的证据表明分布不同”:绝不能说“声称是正确的”,也不能说“接受 H<sub>0</sub>”。χ² 检验也无法说明分布偏向哪一边;要看这一点,就看最大贡献项。</p>`,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "χ² 之外的尾部",
  },
  {
    kicker: '8.3', title: "卡方分布", sub: "一个分布族,每个 df 对应一条",
    body: `
      <p class="lede">χ² 分布是一族密度曲线,每个自由度对应一条。</p>
      <p>每条曲线只取 0 或更大的值,因为 χ² 是平方和。每条都<b>右偏</b>。它的<b>均值是 df</b>,当 df ≥ 2 时峰值在 df − 2 处。</p>
      <p>随着 df 增大,曲线向右移动、变宽,偏斜减弱(红色曲线从 df = ${M.FAM.lo} 变到 ${M.FAM.hi})。类别越多,和中的项越多,所以即使 H<sub>0</sub> 成立,也预期会有更大的 χ²。</p>
      <p>因此同一个 χ²,在一个 df 下可能是有力的证据,在另一个 df 下却什么也说明不了。上侧临界值如下:</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>尾部 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>尾部 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>粗略检验:χ² 接近其 df 是正常的。这些糖果的 ${f2(M.CHI)} 已超过其 df ${M.DF} 的两倍。</p>
      <p>χ² 分布只是该统计量真实抽样分布的近似。当每个期望计数至少为 5 时近似良好:这就是该条件重要的原因。</p>`,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "右偏,中心在 df 附近",
  },
  {
    kicker: '8.4', title: "双向表中的期望计数", sub: "由边际总数得出",
    body: `
      <p class="lede">对于双向表,每个期望计数等于行合计乘以列合计,再除以表的总数。</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>随机抽取 ${M.NT} 名成年人,按年龄组和主要新闻来源分类。观测计数如下,括号中为期望计数:</p>
      ${twoWay()}
      <p><b>为什么这样可行。</b>总体上,${M.NT} 名成年人中有 ${M.COLT[w1]} 人(${pct(M.COLT[w1] / M.NT)})从${T.cols[w1]}获取新闻。如果年龄组没有影响,那么 ${M.ROWT[w0]} 名 ${T.rows[w0]} 的成年人中也应有同样的比例:${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}。</p>
      <p>期望计数与观测计数有相同的边际总数。图中一次算一个单元格:红色盖子是期望计数,蓝色方块是它所依据的两个合计。</p>
      <p>保留小数。期望计数是许多样本的平均值,不是可以观测到的计数。</p>`,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "每个单元格由其所在行和列得出",
  },
  {
    kicker: '8.5', title: "齐性还是独立性?", sub: "由研究设计决定",
    body: `      <p class="lede">同一张双向表可能来自两种不同的设计,而设计决定了用哪种检验。</p>
      <p><b>齐性</b>(左):从多个总体(或实验中的多个组)中分别抽取<i>独立的</i>随机样本,只记录一个分类变量。这里是从每个年龄组各抽一个样本,询问每个人的新闻来源。行合计由设计决定。</p>
      <p>H<sub>0</sub>:三个年龄组的新闻来源分布相同。H<sub>a</sub>:三个年龄组的新闻来源分布不全相同。</p>
      <p><b>独立性</b>(右):从一个总体中抽取<i>一个</i>随机样本,对每个个体记录两个分类变量。只有表的总数是固定的;每个年龄组有多少人则取决于随机性。</p>
      <p>H<sub>0</sub>:在成年人中,年龄组与新闻来源之间没有关联(二者独立)。H<sub>a</sub>:二者存在关联(不独立)。</p>
      <table class="data"><tr><th></th><th>齐性</th><th>独立性</th></tr>
        <tr><td>样本</td><td>每个总体或组一个</td><td>一个</td></tr><tr><td>变量</td><td>一个</td><td>两个</td></tr>
        <tr><td>问题</td><td>各组分布相同吗?</td><td>是否存在关联?</td></tr></table>
      <p>计算过程相同:期望频数、χ²、df 和 p 值。两种情形的<b>条件</b>都是:随机样本(或随机分配);每个样本不超过其总体的 10%;每个期望频数都至少为 5。</p>`,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "三个样本,还是一个",
  },
  {
    kicker: '8.6', title: "对双向表进行检验", sub: "χ² 与 df = (r − 1)(c − 1)",
    body: `      <p class="lede">对于双向表,χ² 是对每个单元格求 (O − E)²/E 之和,df = (行数 − 1)(列数 − 1)。</p>
      <p>新闻来源数据是一个含两个变量的样本:在 α = ${T.alpha} 下做独立性检验。</p>
      <p>H<sub>0</sub>:在成年人中,年龄组与主要新闻来源相互独立。H<sub>a</sub>:二者存在关联。</p>
      <p><b>条件。</b>随机样本;${M.NT} 不到全体成年人的 10%;最小的期望频数是 ${M.MIN_TE.toFixed(1)},至少为 5。</p>
      <p>每个单元格的贡献(红色柱):</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>为什么是 (<i>r</i> − 1)(<i>c</i> − 1):边际合计固定时,只要填好表中一个 2 × 2 的角,其余每个单元格都可由合计推出。</p>
      <p>贡献最大的是:${bigT}(${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}:观测 ${M.TO[M.BIG_T[0]][M.BIG_T[1]]},期望 ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)})以及 ${T.rows[sec[0]]}、${T.cols[sec[1]]}(${f2(M.TC[sec[0]][sec[1]])}:观测 ${M.TO[sec[0]][sec[1]]},期望 ${M.TE[sec[0]][sec[1]].toFixed(1)})。年轻人更倾向网络,较少选择纸媒。</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "九项贡献",
  },
  {
    kicker: '8.6', title: "结合情境写出结论", sub: "有关联的证据,而非因果",
    body: `
      <p class="lede">p 值是 χ² 右侧、自由度 df = (<i>r</i> − 1)(<i>c</i> − 1) 的曲线下的面积,结论要结合情境,针对总体来写。</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>结论。</b>由于 <i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha},拒绝 H<sub>0</sub>。有令人信服的证据表明,成年人的年龄组与主要新闻来源之间存在关联。</p>
      <p>用临界值判断:df = ${M.DF_T} 时 χ²* = ${f2(M.CRIT_T)},且 ${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)}。</p>
      <p><b>不代表因果。</b>这是观察性研究:检验只能发现关联,不能说明年龄导致人们选择某种新闻来源。只有随机化实验,并对各处理组做齐性检验,才能证明因果关系。</p>
      <p>如果同样的数据来自三个独立样本,结论应写成:有令人信服的证据表明,三个年龄组的新闻来源分布不同。</p>
      <p><b>常见错误。</b>把假设写成关于样本的;用百分比代替频数;检查观测频数而不是期望频数;df = <i>rc</i> − 1;<i>p</i> 值大就断定 H<sub>0</sub> 为真。</p>`,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "df = 4,与尾部",
  },
  {
    kicker: '8.7', title: "选择求导方法", sub: "比例的 z 检验,还是 χ²",
    body: `      <p class="lede">对于分类数据,选哪种方法取决于有几个样本、几个变量,以及有几个类别。</p>
      <table class="data"><tr><th>数据</th><th>方法</th></tr>
        <tr><td>一个样本,一个二类变量,针对 <i>p</i> 的声称</td><td>单样本 <i>z</i> 检验(或区间)估计 <i>p</i></td></tr>
        <tr><td>两个样本或两组,一个二类变量</td><td>针对 <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub> 的双样本 <i>z</i> 方法</td></tr>
        <tr><td>一个样本,一个多类别变量,与某个声称比较</td><td>χ² 拟合优度检验,df = <i>k</i> − 1</td></tr>
        <tr><td>多个样本或组,一个变量</td><td>χ² 齐性检验,df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>一个样本,两个变量</td><td>χ² 独立性检验,df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>z 方法可以估计:能给出置信区间,也允许单侧 H<sub>a</sub>(“大于”)。χ² 检验只做检验,其 H<sub>a</sub> 没有方向。</p>
      <p>当有两组、两个类别时,H<sub>a</sub> 为双侧的双样本 <i>z</i> 检验与 χ² 齐性检验给出相同的 p 值(χ² = <i>z</i><sup>2</sup>)。</p>
      <p>先看设计:样本是怎么抽取的,对每个个体记录了什么?图中展示了每种设计在数据中留下的形态,并为每个问题选出一种方法。</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "选哪种检验?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `按糖果逐颗数出的这一袋。这些是观测频数:总和必须是 ${G.n}。`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "声称所预测的频数:n 乘以每个声称的比例。只根据 H₀ 算出,在打开袋子之前就能得到。", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "每种颜色的观测值减期望值。有正有负,合起来等于 0:所以要先平方再相加。", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `贡献 (O − E)²/E,每种颜色一块,叠放起来:总高度就是 χ²。虚线是 df = ${M.DF}、α = ${G.alpha} 时的临界值。`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `从恰好符合声称配比的总体中随机抽出的一袋 ${G.n}(黑色),与期望频数(蓝色)对比。即使 H₀ 为真,频数也会有偏差。`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "暂无"]]; } },
  simDots: { text: `每个点是一袋模拟样本的 χ²。红点不小于真实这一袋的 ${f2(M.CHI)}:它们所占的比例可估计 p 值。`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ 观测值", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `df = ${M.DF} 的 χ² 密度曲线,按 ${M.SIM.n} 袋缩放。点逐渐填满曲线下方。`, facts: () => [["曲线的均值", `${M.DF}`], ["点的均值", f2(M.SIM_MEAN)]] },
  simObs: { text: "真实这一袋的 χ²。问题是:单靠随机性,有多大概率达到这么靠右。", facts: () => [['χ²', f2(M.CHI)], ["模拟 p 值", f3(simP)]] },
  pdf: { text: `df = ${M.DF} 的 χ² 分布:如果声称成立,统计量在各袋之间会如何变化。`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "p 值:观测 χ² 及其右侧的面积。只有右尾有意义:χ² 大是反对 H₀ 的证据,χ² 小则不是。", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "这袋数据的观测 χ²。", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `临界值:有 5% 的面积在它右侧。χ² 超过它时 p < ${G.alpha}。`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "χ² 分布族的四个成员。每条曲线都右偏且不取负值;df 越大,曲线越靠右,也越对称。", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "一条 χ² 曲线及其均值,均值等于 df。曲线从 0 开始,被尾部向右拉。",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²*(0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `观测频数,每个单元格一块。一个含 ${M.NT} 名成年人的随机样本。`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "如果两个变量独立,期望频数是多少(蓝色虚影):行合计 × 列合计 / 表总数。红色盖子是正在计算的单元格。",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["行合计", `${M.ROWT[i]}`], ["列合计", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "每行和每列的合计。期望频数仅由它们得出。", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "每个单元格的 (O − E)²/E。最高的几块显示表偏离独立性最多的地方。", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "九个贡献叠放起来:这张表的 χ²。", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `df = ${M.DF_T} 的 χ² 分布。`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "这张表的 p 值:其 χ² 右侧的面积。", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "该表的 χ²。", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `df = ${M.DF_T}、α = ${T.alpha} 时的临界值。`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "三个总体,从每个总体各抽一个独立的随机样本,记录一个变量。每行有多少人是事先固定的。检验:各分布相同吗?", facts: () => [['samples', '3'], ['variables', "1(新闻来源)"], ['test', "χ² 齐性检验"]] },
  indep: { text: "一个总体,一个随机样本,对每个人记录两个变量。只有总数是固定的。检验:这两个变量有关联吗?", facts: () => [['samples', '1'], ['variables', "2(年龄、新闻来源)"], ['test', "χ² 独立性检验"]] },
  c1p: { text: "一个样本,一个有两种结果的变量,与声称的 p 比较。", facts: () => [['procedure', "p 的单样本 z 检验"]] },
  c2p: { text: "两个独立样本(或两个处理组),一个有两种结果的变量。", facts: () => [['procedure', "p₁ − p₂ 的双样本 z 检验"]] },
  cGof: { text: "一个样本,一个多类别变量,与声称的分布比较。", facts: () => [['procedure', "χ² 拟合优度检验"], ['df', "k − 1"]] },
  cHom: { text: "多个样本或组,一个分类变量:各分布一致吗?", facts: () => [['procedure', "χ² 齐性检验"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "一个样本,两个分类变量:它们有关联吗?", facts: () => [['procedure', "χ² 独立性检验"], ['df', "(r − 1)(c − 1)"]] },
};

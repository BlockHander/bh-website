// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>股骨(cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>身高(cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>合计</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>合计</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>全部</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "第 2 章", title: "探索双变量数据", sub: "散点图与最小二乘直线",
    body: `
      <p class="lede">对每个个体测量两个量:其中一个能否说明另一个,又能说明多少?</p>
      <p>法医学家可以根据一块骨头估计一个人的身高。图中画出了 ${F.n} 名成年人的股骨(大腿骨)长度与身高的关系。个子越高的人股骨越长,各点都靠近一条直线。</p>
      <p>该选哪条直线?穿过这些点的一条试探直线与每个点之间都有一个<b>残差</b>,以红色表示。把每个残差平方(红色方块)并求出面积之和。随着试探直线转动,总面积也在变化;<b>最小二乘直线</b>就是使总面积最小的那一条:这里是 <i>ŷ</i> = ${A1} + ${B2}<i>x</i>,总面积为 ${M.SSE.toFixed(0)} cm²。</p>
      <p>本章先讲分类变量(双向表、条形图、条件百分比),再描述散点图,用<b>相关系数</b> <i>r</i> 度量线性相关,拟合并检验最小二乘直线,最后讨论一个异常点或一条曲线会对它产生什么影响。</p>`,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "最小二乘直线",
  },
  {
    kicker: '2.1', title: "这两个变量有关系吗?", sub: "是规律,还是偶然?",
    body: `
      <p class="lede">当知道其中一个变量的值就能对另一个变量的值有所了解时,这两个变量是<b>相关的</b>。</p>
      <p>统计学从关于变异的问题开始。股骨更长的成年人通常更高吗?学生上学的方式是否取决于住在哪里?每个问题都把在同一批个体上测得的两个变量配成一对。</p>
      <p>数据总会有变异,所以仅凭偶然也可能出现某种规律。这张图就是来检验这一点的。左边是真实的数据对,<i>r</i> = ${R2}。右边是把相同的 ${F.n} 个身高随机地在相同的 ${F.n} 个股骨长度之间反复重排。重排会破坏任何真实的联系,所以剩下的规律都是偶然产生的。</p>
      <p>下方是 ${M.SHUF.k} 次重排各自的相关系数。它们散布在 0 附近,最远的是 ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])}。而真实的 ${R2} 超出了所有这些:仅凭偶然,难以解释如此强的规律。</p>
      <p>这就是整门课程推理方式的缩影:问问仅凭偶然会产生什么结果,再看数据是否像它。后面的单元会把它变得精确。</p>`,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "真实的数据对与打乱后的数据对",
  },
  {
    kicker: '2.2', title: "两个分类变量", sub: "双向表与条形图",
    body: `
      <p class="lede"><b>双向表</b>统计两个分类变量各种组合中的个体数。</p>
      <p>${M.TOT} 名学生被问到住在哪里以及通常怎样上学:</p>
      ${twoWay}
      <p>边缘的合计是<b>边际</b>计数:每个变量单独的计数。无论住在哪里,${M.TOT} 名学生中有 ${M.COLT[2]} 名乘车上学。</p>
      <p><b>并列条形图</b>(左)画出计数。它们容易读,但当各组大小不同时难以比较:郊区学生有 ${M.ROWT[1]} 名,而农村学生只有 ${M.ROWT[2]} 名,所以计数会产生误导。</p>
      <p><b>分段条形图</b>(右)解决了这个问题:每组是一根高度为 100% 的条,按本组学生的占比分段。农村学生乘车的比例为 ${pc(M.COND[2][2])},城市学生为 ${pc(M.COND[0][2])}。<b>马赛克图</b>(2.3)还让每根条的宽度与该组的大小相匹配。</p>
      <p>根据问题选择用哪个变量来分条。要比较各地的出行方式,就为每个地区画一根条。</p>`,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "频数与占比",
  },
  {
    kicker: '2.3', title: "联合、边际与条件", sub: "三种相对频率",
    body: `
      <p class="lede">相对频率是用计数除以某个总数。除以哪个总数,决定了它的含义。</p>
      <ul>
        <li><b>联合频率</b>:一个单元格除以表的总数。${M.TOT} 名学生中有 ${C.n[2][2]} 名住在农村且乘车上学:${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}。</li>
        <li><b>边际频率</b>:一行或一列的合计除以表的总数。所有学生中乘车上学的占 ${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])}。</li>
        <li><b>条件频率</b>:一个单元格除以它所在行或列的合计。农村学生中,乘车上学的占 ${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])}。乘车上学的学生中,住在农村的占 ${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)}。</li>
      </ul>
      <p>后两者并不相同:“农村学生中乘车的比例”和“乘车学生中农村的比例”除以的总数不同。要看“<i>中</i>”字前面或“<i>给定</i>”之后所指的那一组:那一组的合计就是分母。</p>
      <p><b>马赛克图</b>能同时呈现这三种频率。每一列的宽度是该地区的边际占比;每一块的高度是该地区内的条件占比;所以每一块的面积就是联合占比。农村乘车这一块占整个马赛克图的 ${pc(M.JOINT[2][2], 1)}。</p>`,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "面积就是联合占比",
  },
  {
    kicker: '2.3', title: "分类变量之间的关联", sub: "比较条件分布",
    body: `
      <p class="lede">当一个变量的条件分布随另一个变量的类别不同而不同时,这两个分类变量就存在关联。</p>
      <p>每个地区以及全体学生的出行方式条件分布:</p>
      ${condTable}
      <p>如果出行方式与居住地无关,每一行都会与“全体”那一行一致,分段条形图的分割高度也会相同。但事实并非如此:乘车比例从城市的 ${pc(M.COND[0][2])} 升到郊区的 ${pc(M.COND[1][2])} 和农村的 ${pc(M.COND[2][2])},而步行或骑车的比例则从 ${pc(M.COND[0][0])} 降到 ${pc(M.COND[2][0])}。学生的居住地与上学方式之间存在关联。</p>
      <p>要比较<b>百分比</b>,而不是计数。郊区有 ${C.n[1][2]} 名学生乘车,多于农村的 ${C.n[2][2]} 名,但郊区学生乘车的比例反而更小。</p>
      <p>数据中的关联不等于因果。住在农村本身未必导致乘车:到学校的距离是表中没有的变量,可能解释了其中很大一部分。第 8 章将检验这样的差异是否可能由随机性造成(χ² 检验)。</p>`,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "各条形的切分相同吗?",
  },
  {
    kicker: '2.4', title: "散点图", sub: "方向、形状、强度与异常特征",
    body: `
      <p class="lede"><b>散点图</b>展示同一批个体上测得的两个定量变量,每个个体对应一个点。</p>
      <p><b>解释变量</b>放在 <i>x</i> 轴上:它可能用来解释或预测。<b>响应变量</b>放在 <i>y</i> 轴上:即结果。这里股骨长度用来解释身高。</p>
      ${femurTable}
      <p>从四个方面,结合情境描述散点图:</p>
      <ul>
        <li><b>方向</b>:正相关(<i>x</i> 越大,<i>y</i> 也越大)、负相关,或都不是。</li>
        <li><b>形状</b>:线性、曲线,或成簇。</li>
        <li><b>强度</b>:各点与该形状的贴近程度:强、中等或弱。</li>
        <li><b>异常特征</b>:离群点、间隙、聚簇。</li>
      </ul>
      <p>这里:这些成年人的股骨长度与身高之间存在强的、正的线性关联,没有明显的离群点。小图显示了其他模式:较弱的负相关、明显的曲线,以及无关联。</p>`,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "描述的四个特征",
  },
  {
    kicker: '2.5', title: "相关系数", sub: "用一个数表示线性关联的强度",
    body: `
      <p class="lede"><b>相关系数</b> <i>r</i> 衡量两个定量变量之间线性关联的方向和强度。</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>把每个变量标准化:<i>z<sub>x</sub></i> 和 <i>z<sub>y</sub></i> 表示一个值与均值相差多少个标准差。经过均值的两条直线把图分成四个象限。右上或左下的点,乘积 <i>z<sub>x</sub>z<sub>y</sub></i> 为正,对应红色矩形;左上或右下的点,乘积为负,对应蓝色矩形。</p>
      <p>把带符号的面积相加,再除以 <i>n</i> − 1。对于股骨数据,${F.n} 个乘积之和为 ${M.PROD_SUM.toFixed(3)},${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3}。几乎所有面积都是红色:强的正相关。</p>
      <p><i>r</i> 介于 −1 和 1 之间。符号表示方向,大小表示强度:接近 ±1 时各点接近一条直线,接近 0 时没有<i>线性</i>模式。要结合情境解释:<i>r</i> = ${R2} 说明股骨长度与身高之间存在强的、正的线性关联。</p>
      <p>考试时,用计算器求 <i>r</i>;要理解它的含义。</p>`,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "把乘积加起来",
  },
  {
    kicker: '2.5', title: "r 没有说明的事", sub: "只反映线性、对离群点敏感、不代表因果",
    body: `
      <p class="lede"><i>r</i> 只概括直线型的模式。一定要先看散点图。</p>
      <ul>
        <li><b>只反映线性。</b>红色的图呈很强的曲线关系,但 <i>r</i> = ${f(K.curved.r)}。<i>r</i> 接近 0 表示没有<i>线性</i>关联,而不是没有关联。<i>r</i> 很大也不能证明直线就是合适的形式。</li>
        <li><b>没有单位。</b>任一变量改变单位,<i>r</i> 都不变:股骨长度换成英寸,<i>r</i> 仍为 ${M.R_IN.toFixed(3)}。交换 <i>x</i> 和 <i>y</i> 也不会改变它。</li>
        <li><b>不具抗干扰性。</b>和均值一样,<i>r</i> 可能被一个离群点大幅改变(2.9)。</li>
        <li><b>不代表因果。</b>强相关并不意味着改变 <i>x</i> 会改变 <i>y</i>。可能有<b>潜在变量</b>同时影响两者(冰淇淋销量和溺水人数都在夏季高温时上升),也可能因果方向相反。只有设计良好的实验(第 3 章)才能说明因果。</li>
      </ul>
      <p>四幅小图:${K.pos.name},<i>r</i> = ${f(K.pos.r)};${K.neg.name},<i>r</i> = ${f(K.neg.r)};${K.curved.name},<i>r</i> = ${f(K.curved.r)};${K.none.name},<i>r</i> = ${f(K.none.r)}。</p>`,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "关系很强,r 却接近 0",
  },
  {
    kicker: '2.6', title: "线性回归模型", sub: "用 x 预测 y 的直线",
    body: `
      <p class="lede"><b>回归直线</b>用来建模响应变量 <i>y</i> 如何随解释变量 <i>x</i> 变化,并在给定 <i>x</i> 时预测 <i>y</i>。</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i>(y-hat)是<b>预测</b>值,不是观测值:要写上帽子。<i>b</i> 是斜率,<i>a</i> 是 <i>y</i> 轴截距。结合情境写出模型:预测身高 = ${A1} + ${B2}(股骨长度)。</p>
      <p><b>预测。</b>股骨长度为 ${M.PRED.x.toFixed(1)} cm 时,<i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm。这是模型给出的、该股骨长度的成年人的平均身高;其中任何一个人都可能更高或更矮。</p>
      <p><b>外推</b>是在数据的 <i>x</i> 范围之外做预测,这里的范围是 ${M.XR[0].toFixed(1)} 到 ${M.XR[1].toFixed(1)} cm。直线在那里没有依据:形式可能改变。儿童 ${M.PRED.far.toFixed(0)} cm 的股骨,得到 <i>ŷ</i> = ${FAR.toFixed(1)} cm,而模型只是用成年人建立的。在图中,只要点超出数据范围,就会变成灰色。</p>`,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "向上到直线,再向左右到 ŷ",
  },
  {
    kicker: '2.7', title: "残差", sub: "直线没能解释的部分与残差图",
    body: `
      <p class="lede"><b>残差</b>是观测值减去预测值:表示点在直线上方或下方多远。</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>股骨长度为 ${RX.toFixed(1)} cm 的那位成年人身高为 ${RY.toFixed(1)} cm。直线预测为 ${RYH.toFixed(1)} cm,所以残差为 ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm:比预测高 ${f(RY - RYH, 1)} cm。残差为负表示直线高估了。对于最小二乘直线,残差之和为 0。</p>
      <p><b>残差图</b>把每个残差对 <i>x</i>(或对 <i>ŷ</i>)作图。在图中,每个残差从散点图落到下方的图上:直线被放平成 0。</p>
      <ul>
        <li><b>没有模式</b>,围绕 0 均匀散布:线性模型是合适的。股骨数据就是这样。</li>
        <li>残差呈<b>曲线</b>:关系不是线性的;另一种形式会拟合得更好(2.9)。</li>
        <li>呈<b>扇形</b>,离散程度随 <i>x</i> 增大:<i>x</i> 较大时预测不够精确。</li>
      </ul>
      <p>残差图比散点图更清楚地显示剩余的模式,因为直线的趋势已被去除。</p>`,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "放平的直线",
  },
  {
    kicker: '2.8', title: "最小二乘回归", sub: "使残差平方和最小的直线",
    body: `
      <p class="lede"><b>最小二乘回归直线</b>是使残差平方和尽可能小的直线。</p>
      <p>右侧是每个斜率(每条过均值点的直线)对应的残差平方和:一条抛物线,在 <i>b</i> = ${B2} 处最低。任何其他斜率的总和都更大。</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>所以这条直线总是经过 (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)}),且斜率的符号与 <i>r</i> 相同。<i>x</i> 增加一个标准差,预测 <i>y</i> 增加 <i>r</i> 个标准差:小于一个,这就是“回归到均值”。</p>
      <p><b>解释。</b>斜率:股骨长度每增加 1 cm,预测身高约增加 ${B2} cm。截距:股骨长度为 0 cm 的成年人,预测身高为 ${A1} cm;这是外推,在这里没有意义,截距常常如此。</p>
      <p>用 <i>x</i> 对 <i>y</i> 回归会得到另一条直线。要用解释变量预测响应变量,而不是反过来。</p>`,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "在最小二乘斜率处最小",
  },
  {
    kicker: '2.8', title: "r² 与 s", sub: "直线拟合得多好,以及通常偏差多大",
    body: `
      <p class="lede">两个数可以说明这条直线的预测有多准:<b>决定系数</b> <i>r</i><sup>2</sup> 和<b>残差的标准差</b> <i>s</i>。</p>
      <p>统计软件会这样输出回归直线:</p>
      <table class="data"><tr><th>Predictor</th><th>Coef</th><th>SE Coef</th></tr><tr><td>Constant</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>Femur</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p>Constant 一行给出 <i>a</i>,解释变量一行给出 <i>b</i>:<i>ŷ</i> = ${A1} + ${B2}<i>x</i>。(SE Coef 在第 9 章讲。)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}:没有这条直线时,身高相对 <i>ȳ</i> 的偏差平方和为 ${M.SST.toFixed(0)} cm²;用直线拟合后为 ${M.SSE.toFixed(0)}。直线消除了其中的 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)}。放到情境中:身高变异中约有 ${pc(L.r2, 1)} 可以由股骨长度的线性模型解释。</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm,由残差算出(除以 <i>n</i> − 2):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>放到情境中:实际身高与直线预测的身高通常相差约 ${L.s.toFixed(1)} cm。蓝色带状区域是 <i>ŷ</i> ± <i>s</i>。</p>
    `,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "通常与直线相差在 s 以内",
  },
  {
    kicker: '2.9', title: "离群点、杠杆点与强影响点", sub: "一个点能对直线造成什么影响",
    body: `
      <p class="lede">一个异常点,可能让回归结果大变,也可能几乎没有影响。关键看它在哪里。</p>
      <ul>
        <li>回归中的<b>离群点</b>是残差很大的点:远高于或远低于直线。</li>
        <li><b>高杠杆点</b>的 <i>x</i> 值远离 <i>x̄</i>,有能力使直线倾斜。</li>
        <li><b>强影响点</b>是去掉后会明显改变斜率、截距或相关系数的点。高杠杆点往往是强影响点。</li>
      </ul>
      <p>红点被加到 ${F.n} 名成年人的数据中并可移动。灰线是不含该点时的直线:</p>
      <table class="data"><tr><th>第 15 个点</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>无</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>在最右侧且在直线上:高杠杆,但对斜率没有影响,甚至使 <i>r</i> 变大。在最右侧且在直线下方:它把斜率从 ${L.b.toFixed(2)} 拉到 ${XF[1].b.toFixed(2)},是强影响点。在 <i>x̄</i> 附近且远高于直线:它是离群点,使 <i>r</i> 降到 ${XF[2].r.toFixed(3)},但几乎不改变斜率。</p>
      <p>不要随意删除异常点。先检查是否有误;如果数据属实,就分别报告含该点和不含该点的拟合结果。</p>
    `,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "移动一个点",
  },
  {
    kicker: '2.9', title: "变换为直线", sub: "对数把指数增长变成直线",
    body: `
      <p class="lede">散点图呈曲线时,对变量做变换可以使它变成线性;这时就能用最小二乘直线来建模。</p>
      <p>每小时对一份细菌培养物计数,共 ${M.BACT.t.length - 1} 小时。计数向上弯曲:每小时是乘以一个倍数,而不是加上一个数。即使 <i>r</i> = ${M.FIT_RAW.r.toFixed(3)},直线拟合依然很差:残差图呈明显的曲线。</p>
      <p>对计数取对数。指数增长就变成线性:图在两者之间切换。以 <i>t</i> 为横轴,log<sub>10</sub>(计数) 是一条直线,<i>r</i> = ${LG.r.toFixed(3)},残差没有规律。</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>预测</b>时需要把变换还原。当 <i>t</i> = ${M.LOGT.at} 小时:log<sub>10</sub>(计数) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)},所以计数 ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}。斜率表明,预测计数每小时乘以 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)}。</p>
      <p>其他曲线需要其他变换:log <i>y</i> 对 log <i>x</i> 可使<b>幂函数</b>模型 <i>y</i> = <i>ax<sup>b</sup></i> 变直;平方根或倒数可能使另一些曲线变直。应选择残差图没有规律的那种变换。</p>
    `,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "从曲线到直线",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `${F.n} 名成年人:横轴为股骨长度(解释变量),纵轴为身高(响应变量)。呈强、正、线性的模式。`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "一条经过均值点 (x̄, ȳ) 的试验直线,正在旋转。经过该点的每条直线,其残差之和都为 0;最小二乘法依据残差平方和在其中做选择。", facts: s => [["当前斜率", f(slope(s), 3)], ["最小二乘斜率", L.b.toFixed(3)]] },
  squares: { text: "每个红色正方形的边长是残差,所以面积是残差的平方。最小二乘法使总面积最小。平方对待上方和下方的点一视同仁,并且对大的偏差惩罚最重。", facts: s => [["当前总面积", `${M.sse(slope(s)).toFixed(1)} cm²`], ["最小可能值", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "经过 (x̄, ȳ) 的直线在各个斜率下的残差平方和。它是一条抛物线;最低点就是最小二乘斜率,b = r·s_y/s_x。", facts: s => [["当前斜率", f(slope(s), 3)], ["当前总和", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `b = ${L.b.toFixed(3)} 时为 ${M.SSE.toFixed(1)} cm²`]] },
  real: { text: "真实的数据对:每位成年人的股骨与该成年人的身高。", facts: () => [['r', R3]] },
  shuffled: { text: "同样的身高,以随机顺序分给各个股骨。真实的关联被打破,所以剩下的任何模式都只是偶然。", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["这次打乱的 r", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "每次打乱后的相关系数,每个点代表一次。仅凭偶然,得到的值散布在 0 附近;红色的真实 r 落在它们全部之外。", facts: () => [['shuffles', `${M.SHUF.k}`], ["偶然出现的最大 |r|", M.SHUF_MAX.toFixed(2)], ["真实的 r", R3]] },
  sideby: { text: "各地的人数,每种出行方式一根柱。各组人数不同时,很难比较不同组的柱。", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "把每个地区看作 100%,分成步行或骑车(灰色)、乘公交(蓝色)和乘私家车(红色)的学生所占比例;最后一根柱是全体学生。各柱切分的高度不同:说明存在关联。", facts: () => [...C.rows.map((r, i) => [`${r},乘私家车`, pc(M.COND[i][2])]), ["全部,乘车", pc(M.MARG[2])]] },
  mosaic: { text: "每一列的宽度等于该地区学生占全体学生的比例;每个方块的高度等于该地区内的条件比例。所以每个方块的面积是占全部 300 人的联合比例。", facts: () => [["农村(宽)", pc(M.ROWT[2] / M.TOT, 1)], ["农村中乘车的(高)", pc(M.COND[2][2], 1)], ["农村且乘车(面积)", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "股骨长度(解释变量)与身高(响应变量):强、正、线性的关联,没有明显的离群点。", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "强、正、线性:各点紧靠一条上升的直线。", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "中等、负、线性:各点从左到右下降,散布很大。", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "很强的曲线关系,但 r 接近 0。r 只衡量线性关联:一定要看散点图。", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "没有关联:知道 x 对了解 y 没有帮助。", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "每位成年人用 z 分数表示:横向是 (x − x̄)/s_x,纵向是 (y − ȳ)/s_y。坐标轴现在就是均值。", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "对每个点,画出从 (0, 0) 到 (z_x, z_y) 的矩形:面积是乘积 z_x·z_y,为正时(右上、左下)为红色,为负时为蓝色。", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["已相加的乘积", `${n}`], ["它们的和", f(M.partSum(n), 3)], ["全部 14 个", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "到目前为止的乘积之和,除以 n − 1。全部加入后,柱的高度就是 r。", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["到目前为止", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "这 14 位成年人,放在更宽的坐标系中:有空间看出数据在哪里终止。", facts: () => [["股骨长度范围", `${M.XR[0].toFixed(1)} 到 ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "最小二乘直线。在数据的 x 范围内为实线;超出范围为虚线,那里的预测属于外推。", facts: lineFacts },
  band: { text: "直线上下各加减 s(残差的标准差):一般的预测偏差约为 s。", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "从 x 向上到直线,再向侧面:得到预测身高 ŷ。当 x 在数据范围之外时为灰色,此时的预测属于外推。", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "数据范围内" : 'extrapolation']]; } },
  rpoints: { text: "数据与最小二乘直线。每个点的残差是它到直线的竖直距离,y − ŷ。", facts: lineFacts },
  rods: { text: "每个残差画成一根红杆,从 ŷ 向上或向下到 y。直线上方和下方的红杆相互平衡:残差之和为 0。", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["残差之和", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "每个残差对 x 作图。围绕 0 均匀、无规律地散布:线性模型适合这些数据。", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "14 位成年人,数据不变。", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "仅由这 14 位成年人得到的最小二乘直线,用于对比。", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "全部 15 个点的最小二乘直线,随新点移动而重新拟合。它偏离灰线的幅度,衡量了该点的影响。", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "多出的一个点。在最右侧时它是高杠杆点;在那里的直线下方时它是强影响点;在 x̄ 附近且位置很高时它是离群点,对斜率的拉动很小。", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["含该点的 b", w.b.toFixed(3)], ["不含该点的 b", L.b.toFixed(3)]]; } },
  bact: { text: "每小时的计数:每小时增长一个倍数,所以曲线向上弯曲。它们的对数落在一条直线上。", facts: () => [['hours', `0 到 ${M.BACT.t.length - 1}`], ["第一个计数", `${M.BACT.y[0]}`], ["最后一个计数", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "对当前所绘内容拟合的最小二乘直线:计数、它们的对数,或图在两者间切换时的混合。", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["当前的 r", w.r.toFixed(3)], ["r,计数", M.FIT_RAW.r.toFixed(3)], ["r,对数计数", LG.r.toFixed(3)]]; } },
  bactres: { text: "该直线的残差。对计数而言是 U 形曲线:直线是错误的形式。对对数而言,没有规律。", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};

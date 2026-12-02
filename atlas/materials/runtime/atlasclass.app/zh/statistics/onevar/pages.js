// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FIVE, H = M.HEIGHT, S1 = M.STUDENTS[M.ONE];
const nine = M.NINE, nineS = [...nine].sort((a, b) => a - b), nOut = M.NINE_OUT, top = nine[M.NINE_TOP];
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const busF = M.BUS5, carF = M.CAR5;
const below2 = M.MEAN - 2 * M.SD;
const within = k => M.TIMES.filter(v => Math.abs(v - M.MEAN) <= k * M.SD).length / M.N;
const PEAK = M.BINS.reduce((a, b) => b.n > a.n ? b : a);
const zEx = M.zOf(M.Z_EX.x), zB = M.zOf(M.CALC.below), zA = M.zOf(M.CALC.between[0]), zP = M.normInv(M.CALC.pct);

export const PAGES = [
  {
    kicker: "第1章", title: "探索单变量数据", sub: "形状、中心与离散程度",
    body: `
      <p class="lede">统计学是从数据中学习的科学,而数据是会变化的。</p>
      <p>一个班的 ${M.N} 名学生回答了两个问题:你怎么去学校,以及路上要多少分钟?图中每个球代表一名学生,落在数轴上他们通勤时间的位置。</p>
      <p>没有哪两个早晨是一样的。时间从 ${F.min} 分钟到 ${F.max} 分钟不等,其中约四分之三不超过 ${F.q3} 分钟。这种规律,即哪些值会出现、出现得多频繁,就是该变量的<b>分布</b>。</p>
      <p>在这些点的下方,<b>直方图</b>把同样的时间按 ${M.BIN.w} 分钟一组来计数,再下面的<b>累积图</b>则把它们累加起来。</p>
      <p>本章先说明变量的种类,再用表格和图形把它们画出来,从<b>形状</b>、<b>中心</b>和<b>离散程度</b>来描述分布,并分别用数值来度量,最后介绍最有用的模型:<b>正态分布</b>。</p>
    `,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "四十次通勤",
  },
  {
    kicker: '1.1', title: "统计学简介", sub: "我们能从数据中学到什么?",
    body: `
      <p class="lede">数据是关于<b>个体</b>的信息;<b>变量</b>是个体之间会变化的某种特征。</p>
      <p>这里的个体是 ${M.N} 名学生。红色的球是第 ${M.ONE + 1} 名学生:乘 ${S1.mode} 出行,用时 ${S1.time} 分钟。一名学生是数据集中的一行;每个变量是一列。</p>
      ${tbl(['student', 'mode', "时间(min)"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p><b>统计问题</b>预期其答案会有变异。“学生 ${M.ONE + 1} 去学校要多久?”只有一个答案。“这个班的学生去学校要多久?”有 ${M.N} 个答案,问的是它们的分布。</p>
      <p>变异无处不在,所以数据中的规律可能是真实的,也可能只是偶然。统计学就是要把两者区分开。它提出的问题始终是一样的:测量了谁,测量了什么,如何测量,以及能对谁得出什么结论。</p>
      <p>这 ${M.N} 个答案描述的是这个班。若要得出关于全校学生的结论,需要从他们中抽取随机样本(第 3 章)。</p>
    `,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "一个学生,一行数据",
  },
  {
    kicker: '1.2', title: "变异的语言", sub: "分类变量与定量变量",
    body: `
      <p class="lede"><b>分类</b>变量把每个个体归入某个组。<b>数值</b>变量给每个个体一个可以计数或测量的数。</p>
      <p>学生怎么出行(步行、骑车、公交、汽车)是分类变量。通勤时间(分钟)是数值变量:可以对它做算术运算,它的取值落在数轴上。</p>
      <p>图中同样的 ${M.N} 个球在两种视图之间移动。在数轴上,每个球位于它的时间处;按出行方式排序后,它们分成四组。个体没有变,变的只是我们观察的变量。</p>
      <p>数值变量分为<b>离散</b>变量(可以一一列出的计数:兄弟姐妹的数量)和<b>连续</b>变量(区间上的测量值:时间、身高)。</p>
      <p><b>注意。</b>数字并不总是数值变量。邮政编码或球衣号码只是给组做标记;它们的平均数没有意义,所以是分类变量。数值变量可以通过分组变成分类变量:“超过 20 分钟,是或否。”</p>
    `,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "一个班级,两个变量",
  },
  {
    kicker: '1.3', title: "用表格表示分类变量", sub: "频数与相对频数",
    body: `
      <p class="lede"><b>频数表</b>列出每个类别及其计数。<b>相对频数表</b>把每个计数表示为占总数的比例。</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "相对频数", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>相对频数之和为 1(或 100%),四舍五入造成的误差除外。它们使大小不同的群体可以相互比较:25 人的班级和 2000 人的学校,乘公交的比例都可以是 ${pc(M.REL.bus)}。</p>
      <p><b>结合情境。</b>${M.N} 名学生中有 ${M.COUNT.bus} 名,即比例 ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)},乘公交上学:这是这个班最常见的上学方式。</p>
      <p>分类变量中最常见的类别是它的<b>众数</b>。两个分类变量合在一起的表,即双向表,在第 2 章介绍。</p>
    `,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "按类别计数",
  },
  {
    kicker: '1.4', title: "用图形表示分类变量", sub: "条形图与饼图",
    body: `
      <p class="lede"><b>条形图</b>用条形表示每个类别,条形的高度是频数或相对频率。<b>饼图</b>则按比例给每个类别分配圆的一个扇形。</p>
      <p>条形图中的条形彼此分开,因为类别之间没有刻度,它们的顺序可以自行选择。按高度排序,最大的类别就一目了然。</p>
      <p>饼图扇形的角度 = 相对频率 × 360°:乘公交车的扇形是 ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}°。只有当各类别构成一个整体、且每个个体恰好属于一个类别时,才能用饼图。</p>
      <p><b>描述分类变量的分布。</b>指出频率最高和最低的类别,用比例作比较,并结合情境:“${pc(M.REL.bus)}的学生乘公交车上学,多于其他任何方式;${pc(M.REL.walk, 1)}的学生步行。”</p>
      <p><b>误导性图表。</b>纵轴不从零开始的条形图会夸大差异。用图画表示,或同时改变面积和深度而不只是高度的 3D 饼图也会如此。先看刻度,再看形状。</p>`,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "条形与扇形",
  },
  {
    kicker: '1.5', title: "用图表示定量变量", sub: "点图、茎叶图、直方图与累积图",
    body: `
      <p class="lede">定量变量的图把它的分布画在数轴上:数值在哪里,如何聚集,如何分散。</p>
      <p><b>点图</b>在每个数值上方为每个个体画一个点。<b>茎叶图</b>把每个数值分成茎(这里是十位)和叶(个位):</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>图例:1 | 4 表示 14 分钟。两者都保留了每一个数值。</p>
      <p><b>直方图</b>统计落在等宽区间(即组)内的数值个数,这里每组宽 ${M.BIN.w} 分钟;条形相互紧贴,因为刻度是连续的。恰为 15 的时间归入 15 到 20 这一组。不同的组宽会改变图形,所以要选既能显示形状、又不掩盖细节的组宽。</p>
      <p><b>累积图</b>在每组的右端点处画出小于该点的数值所占的比例。它可以用来读百分位数:班里 ${pc(M.pctAt(M.PCT.t))} 的人用时少于 ${M.PCT.t} 分钟,图线在中位数处越过 0.5,约为 ${M.OGIVE_MED} 分钟。</p>`,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "四种画法",
  },
  {
    kicker: '1.6', title: "描述定量变量的分布", sub: "形状、中心、离散程度与异常特征",
    body: `
      <p class="lede">描述一个分布,要说明它的<b>形状</b>、<b>中心</b>、<b>离散程度</b>和任何<b>异常特征</b>,并始终结合数据的情境。</p>
      <p><b>形状。</b><b>对称</b>:两侧大致互为镜像。<b>右偏</b>:向较大的值有一条长尾。<b>左偏</b>:向较小的值有一条长尾。偏态按尾部命名,而不是按峰的位置。还要数一数峰的个数:<b>单峰</b>、<b>双峰</b>(两个聚集区,常是两个群体混在一起),或<b>均匀</b>(没有明显的峰)。</p>
      <p><b>异常特征。</b><b>间隙</b>(没有数值的一段)、<b>聚集</b>,以及<b>离群值</b>:远离其余数值的值。</p>
      <p><b>这个班的描述。</b>通勤时间的分布是单峰、右偏的,峰值在 ${PEAK.a} 到 ${PEAK.b} 分钟之间。中位数约为 ${F.med} 分钟,时间范围从 ${F.min} 到 ${F.max} 分钟。${M.WHISK.hi} 到 ${F.max} 分钟之间有一个间隙,${F.max} 分钟可能是离群值。</p>
      <p>这里要用“约”和“大致”这样的词:形状是目测判断的。1.7 和 1.8 会用数值刻画中心和离散程度,并给出判定离群值的规则。</p>`,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "四种形状",
  },
  {
    kicker: '1.7', title: "汇总统计量:中心", sub: "均值、中位数,以及哪个更稳健",
    body: `
      <p class="lede"><b>均值</b>是所有数值之和除以个数。<b>中位数</b>是把数值按大小排序后位于中间的那个值。</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>班里九人的时间按顺序排列:${nineS.join(', ')}。均值为 ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)} 分钟。中位数是 9 个值中的第 5 个,即 ${M.NINE_MED} 分钟。个数为偶数时,中位数是中间两个数的平均值。</p>
      <p><b>均值是平衡点。</b>把这些数值放在一根横梁上:它在 <i>x̄</i>(红色)处保持平衡,两侧的距离相互抵消。中位数(蓝色)只看个数:两侧各有一半的数值。</p>
      <p><b>抗干扰性。</b>在图中,${top} 分钟的通勤时间移到了 ${top + M.SLIDE.by}。均值随之变为 ${M.mean(nOut).toFixed(1)} 分钟;中位数仍是 ${M.median(nOut)}。中位数对极端值<b>具有抗干扰性</b>(稳健);均值则没有。</p>
      <p>所以在右偏的分布中,均值被拉向尾部,高于中位数:对全班来说,<i>x̄</i> = ${M.MEAN.toFixed(1)},中位数是 ${F.med}。左偏时,均值低于中位数。对于偏态分布或含有离群值的分布,应报告中位数。</p>`,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "平衡点",
  },
  {
    kicker: '1.7', title: "汇总统计量:离散程度", sub: "极差、IQR 与标准差",
    body: `
      <p class="lede"><b>标准差</b>衡量各数值与均值之间的典型距离。</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>离差(红色)之和为零;它们的平方和为 ${M.SS.toFixed(2)}。除以 <i>n</i> − 1 = ${nine.length - 1} 得到<b>方差</b> <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)},再开平方:<i>s</i> = ${M.NINE_SD.toFixed(2)} 分钟。</p>
      <p><b>结合情境解释:</b>这九个通勤时间与均值 ${M.NINE_MEAN.toFixed(1)} 分钟之间的典型差异约为 ${M.NINE_SD.toFixed(1)} 分钟。只有当所有数值都相同时,<i>s</i> 才为 0;和均值一样,它也不具有抗干扰性。</p>
      <p><b>极差</b>是最大值减最小值。<b>四分位数</b> Q<sub>1</sub> 和 Q<sub>3</sub> 分别是下半部分和上半部分数据的中位数(<i>n</i> 为奇数时不含中位数本身);<b>四分位距</b> IQR = Q<sub>3</sub> − Q<sub>1</sub>,是中间一半数据的离散程度,具有抗干扰性。第 <i>p</i> <b>百分位数</b>是有 <i>p</i>% 的数据低于它的那个值。</p>
      <p>对全班来说:极差 ${M.RANGE},IQR ${F.q3} − ${F.q1} = ${M.IQR},<i>s</i> = ${M.SD.toFixed(1)} 分钟。</p>`,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "与均值的偏差",
  },
  {
    kicker: '1.7', title: "单位变换", sub: "给每个值加上或乘以一个数",
    body: `
      <p class="lede">给每个数值加上同一个常数,会平移中心,但不改变离散程度。给每个数值乘以同一个常数,中心和离散程度都会乘以这个常数。</p>
      <p>十天的最高气温(°C),按 <i>F</i> = 1.8<i>C</i> + 32 换算成 °F。图中分两步完成:每个值 × 1.8(圆点彼此拉开),再 + 32(它们一起移动)。</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p>对于 <i>y</i> = <i>a</i> + <i>bx</i>(<i>b</i> > 0):中心和位置的度量(均值、中位数、四分位数、百分位数)变为 <i>a</i> + <i>b</i> × 原值。离散程度的度量(极差、IQR、标准差)乘以 <i>b</i>,与 <i>a</i> 无关。方差乘以 <i>b</i>²。形状不变。</p>
      <p><b>常见错误:</b>把标准差加上 32。给每个值加同一个数,是把它们一起平移;它们之间的距离,以及与均值的距离,都保持不变。</p>`,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C 转 °F",
  },
  {
    kicker: '1.8', title: "汇总统计量的图形表示", sub: "箱线图与 1.5 × IQR 规则",
    body: `
      <p class="lede"><b>箱线图</b>画出五数概括:一个从 Q<sub>1</sub> 到 Q<sub>3</sub> 的箱子,一条位于中位数的线,以及延伸到不是离群值的最小值和最大值的须。</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>1.5 × IQR 规则。</b>如果一个值比 Q<sub>1</sub> 低或比 Q<sub>3</sub> 高出 1.5 × IQR 以上,它就是<b>离群值</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>没有任何时间低于 ${f(M.FENCE.lo)};${M.OUTLIERS.join(', ')} 高于 ${f(M.FENCE.hi)},所以它是离群值,单独画出。右须止于 ${M.WHISK.hi},这是不属于离群值的最大时间。有些人用的另一条规则:与均值相差超过 2 个标准差,这里即高于 ${(M.MEAN + 2 * M.SD).toFixed(1)}。</p>
      <p>箱线图能显示偏态:这里右须更长,中位数更靠近 Q<sub>1</sub>,所以时间是右偏的。它看不出其余信息:间隙、峰的个数和 <i>n</i>。数据的每一个四分之一(而不是长度的每一个四分之一)大约包含四分之一的数值。</p>`,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "五个数与一道围栏",
  },
  {
    kicker: '1.9', title: "比较定量变量的分布", sub: "并排比较形状、中心、离散程度与离群值",
    body: `
      <p class="lede">比较分布时,把它们画在同一个刻度上,结合情境,用比较性的语言比较形状、中心、离散程度和异常特征。</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>形状。</b>乘公交车的通勤时间大致对称。开车的通勤时间右偏,有一个 ${M.CAR_OUT.join(', ')} 分钟的离群值(高于 Q<sub>3</sub> + 1.5 × IQR = ${M.CARF.hi})。</p>
      <p><b>中心。</b>公交车通勤时间的中位数 ${busF.med} 分钟,比开车通勤时间的中位数 ${carF.med} 分钟长 ${busF.med - carF.med} 分钟。</p>
      <p><b>离散程度。</b>开车通勤时间的差异更大:IQR 为 ${carF.q3 - carF.q1} 分钟,而公交车为 ${busF.q3 - busF.q1};极差为 ${carF.max - carF.min},而公交车为 ${busF.max - busF.min}。</p>
      <p>分布偏斜或有离群值时,比较中位数和 IQR。罗列一串数字不算比较:要说明哪个更大。用于比较的图有:并排点图、并列箱线图、背靠背茎叶图,以及在同一刻度上叠放的直方图。</p>`,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "公交与小汽车",
  },
  {
    kicker: '1.10', title: "正态分布", sub: "经验法则与 z 分数",
    body: `
      <p class="lede"><b>正态分布</b>是对称的、单峰的钟形分布。它由均值 μ 和标准差 σ 确定,记作 N(μ, σ)。</p>
      <p>成年女性的身高近似服从 N(${H.mu}, ${H.sigma}),单位为 cm。直方图表示其中 ${H.n},其面积画成 1,上面叠加了正态曲线。μ 和 σ 描述的是模型或总体;<i>x̄</i> 和 <i>s</i> 描述的是数据(这里分别为 ${M.H_MEAN.toFixed(1)} 和 ${M.H_SD.toFixed(1)} cm)。</p>
      <p><b>经验法则。</b>在任何正态分布中,约 68% 的值落在 μ 的 1σ 范围内,95% 落在 2σ 范围内,99.7% 落在 3σ 范围内。</p>
      ${tbl(['within', "1 个标准差", "2 个标准差", "3 个标准差"], [["正态模型", '68%', '95%', '99.7%'], [`${H.n} 个身高`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>z 分数。</b><b>标准化分数</b>表示一个值与均值相差多少个标准差,以及在哪个方向:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>身高 ${M.Z_EX.x} cm 的女性,比平均身高高 ${zEx.toFixed(2)} 个标准差。z 分数可以比较不同尺度上的值;标准化后得到均值为 0、标准差为 1 的分布,即<b>标准正态分布</b>。</p>
    `,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "正态分布的计算", sub: "面积、百分位数,以及由百分位数求值",
    body: `
      <p class="lede">在正态模型中,某个区间内值所占的比例,就是曲线下该区间上方的面积。</p>
      <p><b>低于某个值。</b>身高低于 ${M.CALC.below} cm 的女性占多大比例?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>约 ${pc(M.P_BELOW, 1)} 的女性身高低于 ${M.CALC.below} cm:${M.CALC.below} cm 大约处于第 ${Math.round(100 * M.P_BELOW)} 百分位数。高于它的比例为 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)}。</p>
      <p><b>在两个值之间。</b>P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}。</p>
      <p><b>由百分位数求值。</b>第 ${Math.round(M.CALC.pct * 100)} 百分位数的左侧面积为 ${M.CALC.pct.toFixed(2)},对应 <i>z</i> = ${zP.toFixed(3)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>按考试要求写出解题过程:说明分布及其参数,标出边界和所求面积(画草图),给出 z 分数或计算器命令并标明输入(normalcdf:下限 ${M.CALC.between[0]},上限 ${M.CALC.between[1]},μ = ${H.mu},σ = ${H.sigma}),并结合情境作答。</p>
    `,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "面积就是比例",
  },
  {
    kicker: '1.10', title: "正态模型合理吗?", sub: "检验数据是否近似正态",
    body: `
      <p class="lede">在对数据使用正态模型之前,先检查数据看起来是否正态。许多实际分布并不是正态的。</p>
      <p><b>画出数据。</b>正态模型要求点图或直方图大致对称、单峰,且没有离群值。</p>
      <p><b>检验经验法则。</b>数一数落在均值 1、2、3 个标准差内的值有多少。身高数据给出 ${M.WITHIN.map(w => pc(w, 1)).join(', ')},接近 68、95、99.7。</p>
      <p><b>看正态概率图。</b>每个值都与数据若恰好正态时它应有的 z 分数相对应作图。正态数据接近一条直线,身高数据就是如此。偏态数据会弯曲:通勤时间在右端向上弯曲,这是长长的右尾。</p>
      <p>只用经验法则可能会产生误导。通勤时间中有 ${pc(within(1), 1)} 落在均值的一个标准差之内,接近 68%。但 <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)} 分钟,这是不可能的时间:正态模型会认为约有 ${pc(M.normCdf(-2), 1)} 的通勤时间低于它。当均值与下限 0 的距离不足两个标准差时,要怀疑数据右偏。</p>
    `,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "是直线,还是弯曲?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `点图:每名学生一个点,取值相同时叠放。每个值都保留,没有信息损失;最适合小数据集。`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `一个个体:数据集中的一行。这名学生的各项回答,就是每个变量的一个取值。`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `直方图:通勤时间按每 ${M.BIN.w} 分钟一组计数。柱的高度就是频数;因为时间是连续的,所以柱子相互紧挨。右偏,有一个间隔和一个很长的通勤时间。`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b} 分钟`, `${b.n}`]) },
  ogive: { text: "累积相对频率:在每一组的右端点,低于它的学生所占的比例。曲线穿过 0.5 的位置就是中位数;任何一个高度都对应一个百分位数。",
    facts: () => [["中位数,在 0.5 处读取", `${M.OGIVE_MED} min`], [`低于 ${M.PCT.t} 分钟`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "还是这 40 名学生,按出行方式着色。在数轴上展示的是时间(数值型);按列分类后展示的是出行方式(分类型)。",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "频数表:每个类别的计数,以及该计数占全部 40 人的比例。", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "相对频率条形图。条形相互分开:各类别之间没有刻度。", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "饼图:每个扇形的角度等于其相对频率 × 360°。只适用于同一整体的各个部分。", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "大致对称:女性的身高。左右两半几乎互为镜像,所以均值和中位数很接近。", facts: shapeFacts('sym') },
  right: { text: "右偏:全班的通勤时间。多数较短;长长的尾部向右延伸,有一个间隔和一个离群值。均值被拉向尾部。", facts: shapeFacts('right') },
  left: { text: "左偏:一次简单测验的分数。多数很高;尾部向低分延伸,均值位于中位数之下。", facts: shapeFacts('left') },
  bi: { text: "双峰:间歇泉两次喷发之间的时间。有两个峰,通常说明混合了两类个体(短喷发和长喷发)。", facts: shapeFacts('bi') },
  nine: { text: "横梁上的九个通勤时间。红色的那个滑出去再滑回来,其余的保持不动。", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["移动的值", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "均值是横梁的平衡点。一个很远的值就能把它移动很远:均值不是抗干扰的。", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "中位数:九个数按顺序排列后居中的那个。移动最大的值不会改变它:它是抗干扰的。", facts: () => [['median', `${M.NINE_MED} min`], ["低于/高于该值的数据个数", '4 / 4']] },
  values: { text: "九个值,每行一个,以及它们的均值(黑线)。", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "每个离差 x − x̄。负的和正的恰好抵消,所以先把离差平方,再求平均(除以 n − 1)。",
    facts: () => [["偏差之和", '0'], ["平方和", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "均值两侧各一个标准差:一个值与均值之间的典型距离。", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "十天的日最高气温记录,单位 °C。", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "同样这十天换算成 °F 的过程:先把每个值 × 1.8,再 + 32。", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["当前 ×", U.k.toFixed(2)], ["当前 +", U.a.toFixed(1)]]; } },
  meanSd: { text: "均值(线)和两侧各一个标准差(条)。乘法会同时拉伸两者;加法会移动均值,而标准差不变。", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "全班的通勤时间,下方是它们的箱线图。", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')} 分钟:比 Q3 高出 1.5 × IQR 以上。它被单独画出,须线止于它之前。`, facts: () => [["上围栏", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "画出的五数概括:每一段大约包含四分之一的学生。右须线较长且中位数靠近 Q1:右偏。", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "围栏:在四分位数之外 1.5 × IQR 处。只有上围栏在刻度范围内;下围栏小于零。", facts: () => [["下围栏", f(M.FENCE.lo)], ["上围栏", f(M.FENCE.hi)]] },
  bus: { text: "乘公交者的通勤时间:大致对称,没有离群值。", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "乘小汽车者的通勤时间:右偏,有一个离群值。", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "同一刻度上的两个中位数:中心的比较,单位为分钟。", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `${H.n} 名女性的身高,经缩放使各柱的总面积为 1,以便放在密度曲线之下。`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `正态密度曲线 N(${H.mu}, ${H.sigma}):关于 μ 对称,拐点在 μ ± σ 处,总面积为 1。`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "均值 k 个标准差范围内的面积:在每个正态分布中都相同。", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["范围内的身高", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `同一个模型,N(${H.mu}, ${H.sigma})。`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "x 左侧的面积:身高低于 x 的女性所占的比例,也就是 x 的百分位数。", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "身高与其期望 z 分数的关系:接近一条直线,所以正态模型是合理的。", facts: () => [["在 1、2、3 个标准差内", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "通勤时间与其期望 z 分数的关系:点在右端向上弯曲。右偏;不是正态的。", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["最短时间", `${F.min} min`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
const tbl = (cols, rows) => `<table class="data"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.CLEAN, S = M.SCL, P = M.PCA, R = M.REG, K = M.KN, T = M.TREE, Km = M.KM, Cm = M.CM, Pe = M.PER, N = M.NET, G = M.GD, Cn = M.CNN, Q = M.QL, Ga = M.GA;
const money = v => `$${v.toLocaleString('en-US')}`, bits = b => b.join('');
const sp = T.splits;

export const PAGES = [
  {
    kicker: "第 13 章 · IB Computer Science HL", title: "机器学习模型", sub: "准备数据、选择模型、评判模型",
    body: `
      <p class="lede">模型的好坏，取决于它学习所用的数据和拟合它的方法。本章把两者都拆开来看：原始数据如何清洗和缩放，以及几大类模型到底是怎么算出答案的。</p>
      <p>图中是一个小小的神经网络：两个输入、两个隐藏神经元和一个输出。信号沿着带权重的连接向前传递；一个隐藏神经元被激活，另一个保持沉默。学完本章，你就能亲手算出这一次传递。</p>
      <p>本章对应 IB 计算机科学 A4.2 和 A4.3(HL):数据预处理，以及从回归到遗传算法的机器学习方法。每个数据集都是假想的，小到可以用计算器核对；代码用 Python,Java 的不同之处会另加说明。</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "信号向前传递",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "清洗数据", sub: "垃圾进，垃圾出",
    body: `
      <p class="lede">真实的数据总是带着错误。<b>数据清洗</b>在训练之前找出并修正这些错误，因为模型会学到数据里的一切，包括错误。</p>
      <p>图中的 ${M.RAW.length} 行调查数据有四种常见问题，按顺序用四条规则修正:</p>
      <ol><li><b>重复</b>:第 4 行与第 1 行完全相同，会把 Ana 算两次。已删除。</li>
        <li><b>单位不一致</b>:Ben 的身高是 1.72,单位是米；其他所有身高的单位都是厘米。已换算为 ${C.rows[1].h}。</li>
        <li><b>不可能的值(离群值)</b>:Dee 的年龄 160 是输入错误。这一行被移出等待核查；猜一个真实年龄等于编造数据。</li>
        <li><b>缺失值</b>:Cai 的年龄是空白。用有效年龄的平均数填补,(${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}) ÷ 3 = ${C.fill}。这叫<b>插补</b>;另一种办法是删掉这一行。</li></ol>
      <p>结果:${C.out.length} 行，删除 ${C.dropped} 行，修正 ${C.fixed} 处。其他清洗步骤：修正不一致的文本(“NY”、“New York”)、删除无关的字段，以及检查标签是否正确。</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "四条规则，六行数据",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "归一化与标准化", sub: "把特征放到同一尺度",
    body: `
      <p class="lede">用不同单位测量的特征，取值范围差别很大。许多算法(k-NN、k 均值、神经网络、梯度下降)会把大数当成大影响，所以要先对特征重新缩放。</p>
      <p><b>最小-最大归一化</b>把最小值映射到 0,最大值映射到 1:x′ = (x − min) ÷ (max − min)。清洗后的身高 ${S.h.join(', ')} cm 最小值为 ${S.min},最大值为 ${S.max},所以 Ana 的 165 变成 (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}。</p>
      <p><b>标准化</b>使每个特征的均值为 0、标准差为 1:z = (x − 均值) ÷ σ。这里均值是 ${f2(S.mean)},σ = ${f3(S.sd)}(总体标准差),所以 Ana 的 z 分数是 (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}。</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>最小-最大归一化的范围固定，但一个离群值就会把其余的值都挤在一起；标准化对离群值的应对更好。min、max、均值和 σ 只在<i>训练</i>数据上计算，然后把同样的数用到测试数据上。</p>
      ${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "同一组身高，三种尺度",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "特征选择与降维", sub: "更少、更好的输入",
    body: `
      <p class="lede">特征并不是越多越好。无关的特征会增加噪声，而且每多一个维度，就需要更多的数据来填充：这就是<b>维数灾难</b>。</p>
      <p><b>特征选择</b>保留原始特征中的一个子集：与标签相关的那些，或者删掉后对准确率损害最小的那些。保留下来的特征仍有原来的含义，所以模型依然可以解释。</p>
      <p><b>降维</b>用旧特征构造新特征。<b>主成分分析</b>(PCA)找出数据变化最大的方向。图中的 ${P.pts.length} 个点高度相关；第一主成分指向 ${f1(P.deg)}°,承载了总方差 ${f3(P.l1 + P.l2)} 中的 ${f3(P.l1)}:<b>${pc(P.kept)}</b>。把每个点换成它沿该轴的位置(从 ${mn(f2(P.score[0]))} 到 ${f2(P.score[P.score.length - 1])}),就把两个特征变成一个，只损失了用墨线画出的那些短距离。</p>
      <p>代价是：主成分是特征的混合，比“学习时数”更难解释。</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "把两个特征放到同一条轴上",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "线性回归", sub: "一条直线，以及它解释了多少",
    body: `
      <p class="lede"><b>线性回归</b>用一条直线 y = a + b·x 预测一个数，这条直线要使<b>残差</b>(实际值 − 预测值)的平方和尽可能小：最小二乘法。</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>对这组数据,b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)},a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}。每多一小时，大约多 ${f1(R.b)} 分。</p>
      <p>这条直线有多好？把它的平方误差与每次都只预测平均值的平方误差比较。<b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>:这条直线解释了分数变化的 ${pc(R.r2)}。<b>均方误差</b>是 ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}。</p>
      <p>训练数据上 r² 接近 1 还不够：要检查测试集上的误差，还要记住，无论数据有多少，直线也拟合不了弯曲的关系。</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "相对于均值的残差",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "k 近邻", sub: "以及为什么缩放会改变答案",
    body: `
      <p class="lede"><b>k-NN</b> 按离新样本最近的 k 个训练样本中占多数的标签，给新样本分类。它没有训练阶段(它是<b>惰性学习器</b>);所有的工作都在度量距离上，所以每个特征的尺度很重要。</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>一位新顾客 ${K.q[0]} 岁，收入为 ${money(K.q[1])}。取 k = 1 并使用原始特征时，收入起主导作用：最近的是 ${K.names[K.nRaw]},相差约 ${money(Math.round(K.raw[K.nRaw]))},尽管 ${K.names[K.nRaw]} 是 ${K.train[K.nRaw][0]} 岁。预测:${K.lab[K.train[K.nRaw][2]]}。</p>
      <p>对训练数据中的每个特征做最小-最大缩放之后，新顾客位于 (${f3(K.qs[0])}, ${f3(K.qs[1])}),距离是 ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}。现在最近的是 ${K.names[K.nSc]}:预测为 <b>${K.lab[K.train[K.nSc][2]]}</b>。</p>
      <p>通过测试来选 k:k = 1 会跟着噪声走;k 很大会模糊真实的边界。k 取奇数可以避免两类得票相同。</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "未缩放，然后缩放",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "决策树", sub: "按不纯度选择的问题",
    body: `
      <p class="lede"><b>决策树</b>通过对特征提出是/否问题来分类，每个节点一个问题，直到到达给出答案的叶节点。它容易阅读，也容易解释。</p>
      <p>为了选择问题，算法要度量每个分组有多混杂。<b>基尼不纯度</b> = 1 − Σ p²,其中 p 是每个类别所占的比例：纯净的组为 0,两个类别各占 50/50 时为 0.5。</p>
      <p>这 ${T.rows.length} 个学生中:${T.pass} 人通过,${T.rows.length - T.pass} 人未通过。根节点的基尼 = 1 − 0.6² − 0.4² = ${f2(T.root)}。</p>
      <ul><li><b>${T.feats[0]}?</b>是:${sp[0].y.length} 个学生，基尼 ${f3(sp[0].gy)};否:${sp[0].n.length} 个，基尼 ${f3(sp[0].gn)}。加权:${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>。</li>
        <li><b>${T.feats[1]}?</b>是:${sp[1].y.length} 个，基尼 ${f3(sp[1].gy)};否:${sp[1].n.length} 个，基尼 ${f3(sp[1].gn)}。加权:<b>${f3(sp[1].w)}</b>。</li></ul>
      <p>加权不纯度更低的胜出：根节点问“${T.feats[T.best]}?”。每个叶节点预测它里面占多数的类别，这样 ${T.rows.length} 个训练学生中有 ${T.right} 个被判对。把树一直长到每个叶节点都纯净，会拟合噪声(过拟合),所以要限制树的深度或进行剪枝。</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "十名学生，一个问题",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "k 均值聚类", sub: "分配、移动、重复",
    body: `
      <p class="lede"><b>k 均值</b>是无监督的：给定无标签的点和一个数 k,它找出 k 个分组。</p>
      <ol><li>放置 k 个质心(这里故意放得很差：在 (${Km.c0[0].join(', ')}) 和 (${Km.c0[1].join(', ')}))。</li>
        <li><b>分配</b>:把每个点分给离它最近的质心。</li>
        <li><b>更新</b>:把每个质心移到它所含各点的平均位置。</li>
        <li>重复，直到没有任何分配再发生变化。</li></ol>
      ${tbl(['iteration', "质心 1", "质心 2", "距离平方和"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>第一次更新后，质心 2 位于两组之间；再来一轮就把它们分开了，第三次分配没有任何变化，于是停止。每一轮，总的距离平方和都在减小。</p>
      <p>k 均值需要事先给定 k(多试几个，在误差曲线上找“拐点”),依赖于起始质心，并且需要对特征做缩放。</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "质心找出各个簇",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "评估分类器", sub: "只有准确率是不够的",
    body: `
      <p class="lede">对 ${Cm.n} 个人做一次筛查检测，其中 ${Cm.pos} 人患有该病症。<b>混淆矩阵</b>统计实际类别与预测类别的每一种组合:</p>
      ${tbl(['', "预测为 +", "预测为 −"], [["实际为 +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["实际为 −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>准确率</b> = (TP + TN) ÷ 总数 = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}。</li>
        <li><b>精确率</b> = TP ÷ (TP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}:在被标记出来的人里，有多少真的患病。</li>
        <li><b>召回率</b> = TP ÷ (TP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}:在患病的人里，有多少被找了出来。</li>
        <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)},一个兼顾两者的数。</li></ul>
      <p>陷阱在于：一个对每个人都说<i>否</i>的“模型”,准确率是 ${pc(Cm.lazy)},比这个检测还高，却一个人也没找出来。类别不平衡时，要看精确率和召回率。哪一个更重要，取决于每种错误的代价：漏诊(FN)还是误报(FP)。</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "一百个人被分类",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "感知机", sub: "一个从错误中学习的神经元",
    body: `
      <p class="lede"><b>感知机</b>计算输入的加权和再加偏置，如果和为正就输出 1,否则输出 0(阶跃<b>激活</b>)。它的决策边界 w₁x₁ + w₂x₂ + b = 0 是一条直线。</p>
      <p>它通过纠正错误来学习：对每个样本，如果输出 y 是错的，每个权重就改变 学习率 × (目标 − y) × 输入:</p>
      ${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
      <p>从零权重开始学习 AND,第一个错误是 (1, 1),它输出 0:每个权重都增加 0.1。经过 ${Pe.epochs} 轮共 ${Pe.updates} 次更新后,w = (${Pe.w.join(', ')}),b = ${mn(Pe.b)},四个输入全部分对：只有 (1, 1) 的和为正，为 ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}。</p>
      <p>单个感知机只能用一条直线分开类别。XOR(恰好有一个输入为 1 时取 1)不能这样分开；它需要一个隐藏层。</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "被错误推动的边界",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "神经网络", sub: "层、权重与激活",
    body: `
      <p class="lede"><b>神经网络</b>把神经元分层叠起来：一个<b>输入层</b>、一个或多个<b>隐藏层</b>和一个<b>输出层</b>。每个神经元计算 z = Σ wᵢxᵢ + b,再把它交给<b>激活函数</b>。</p>
      <p>激活函数带来了弯折，使网络能够拟合曲线：隐藏层中用 <b>ReLU</b>(z) = max(0, z);<b>sigmoid</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) 把输出压到 0–1 之间，可当作概率来读。没有它们，无论多少层都会塌缩成一条直线。</p>
      <p>输入为 (${N.x.join(', ')}) 时的前向传播:</p>
      <ul><li>隐藏 1:${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]};ReLU 得 ${N.h[0]}。</li>
        <li>隐藏 2:${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])};ReLU 得 ${N.h[1]}:它保持沉默。</li>
        <li>输出:${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2};σ(${N.z2}) = <b>${f3(N.y)}</b>。</li></ul>
      <p>这个网络有 ${2 * 2 + 2 + 2 + 1} 个参数(6 个权重,3 个偏置)。大型网络有几十亿个；“深度”学习指的是有很多隐藏层。</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "手算前向传播",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "梯度下降与反向传播", sub: "网络如何学习",
    body: `
      <p class="lede">训练就是选择权重，使<b>损失</b>(训练数据上的误差)变小。<b>梯度下降</b>一步一步地做到这一点：算出损失对每个权重的斜率，把权重朝下坡方向移动一点。</p>
      <p>一个权重，损失 L(w) = (w − 3)² + 1,斜率 2(w − 3),学习率 ${G.lr},从 w = ${mn(G.w0)} 出发:</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>第一步：斜率 2(−1 − 3) = −8,所以 w = −1 − ${G.lr} × (−8) = ${G.ws[1]}。靠近最小值时斜率变平，步子也越来越小。学习率太大就会冲过头：取 1.1 时,w 变成 ${G.big.map(mn).join(' → ')},发散了。</p>
      <p><b>反向传播</b>一次就求出网络中每个权重的斜率。前向传播之后，输出误差逐层向后传递；链式法则把它变成每个权重应分担的责任，然后每个权重走一步梯度下降。在训练数据上重复许多个<b>轮次</b>(epoch),损失就会降低。</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "沿损失曲线一步步下降",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "卷积神经网络", sub: "在图像中找出特征的滤波器",
    body: `
      <p class="lede">一张照片有几百万个像素；把每个像素都连到每个神经元，需要几十亿个权重。<b>卷积神经网络</b>(CNN)则让小的滤波器(<b>卷积核</b>)在图像上滑动，到处重复使用同样的少数几个权重。</p>
      <p>图中的 3 × 3 卷积核左列是 −1,右列是 +1:图像从左到右变亮的地方它就有响应，也就是竖直的边缘。在第一个窗口上，和是 ${Cn.fm[0][0]}(它唯一不为零的像素是 1,落在一个 +1 的下面);向右移一列，它跨在边缘上，得到 ${Cn.fm[0][1]}。</p>
      <ul><li><b>卷积</b>:16 个窗口位置得到一张 4 × 4 的<b>特征图</b>,然后做 ReLU。</li>
        <li><b>池化</b>:2 × 2 最大池化保留每个块中的最大值(${Cn.pool.flat().join(', ')}),把图缩小，并能容忍小的位移。</li>
        <li>最后的<b>全连接层</b>把最终的特征图变成各类别的得分。</li></ul>
      <p>卷积核不是手工设计的：它们是权重，由反向传播学出来。前面的层学到边缘，后面的层把边缘组合成形状和物体。CNN 是图像识别、医学扫描和自动驾驶感知的基础。</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "被卷积核找到的一条边缘",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "强化学习", sub: "智能体、奖励、策略",
    body: `
      <p class="lede">在<b>强化学习</b>中,<b>智能体</b>在<b>环境</b>中行动，在各个<b>状态</b>之间移动并获得<b>奖励</b>。没有人给出正确答案；智能体学习一个<b>策略</b>(在每个状态下采取哪个行动),使它长期获得的奖励最多。</p>
      <p><b>Q 学习</b>维护一张表 Q(s, a):在状态 s 下采取行动 a 的预期未来奖励。每走一步，它就把这个表项朝着“奖励加上下一状态折扣后的最佳值”微调:</p>
      ${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
      <p>这里 α = ${Q.a},γ = ${Q.g},到达格子 ${Q.goal} 得到 ${Q.r}。第 1 回合:Q(2, right) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}。第 2 回合:Q(1, right) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}。价值每个回合向后扩散一格；经过 ${Q.episodes} 个回合,Q(·, right) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}。</p>
      <p>贪心策略在每个状态选较大的 Q:处处向右。真实的智能体要在<b>探索</b>(尝试行动)与<b>利用</b>(使用已知的办法)之间取得平衡，例如有 ε 的时间随机行动。</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "价值从奖励向回传播",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "遗传算法", sub: "通过选择、交叉和变异来搜索",
    body: `
      <p class="lede"><b>遗传算法</b>通过模仿进化来搜索好的解。候选解被编码(这里是 ${Ga.bits} 位的比特串),并用<b>适应度函数</b>打分(这里就是 1 的个数，最佳为 ${Ga.bits})。</p>
      <ol><li><b>选择</b>:适应度更高的个体更有可能成为亲本(这里是随机挑两个，取适应度高的那个)。</li>
        <li><b>交叉</b>:子代取一个亲本的开头和另一个亲本的结尾。${bits(Ga.ex.p1)} 和 ${bits(Ga.ex.p2)} 在第 ${Ga.ex.cut} 位之后切开，得到 ${bits(Ga.ex.child)}。</li>
        <li><b>变异</b>:每一位以很小的概率(1/${Ga.bits})翻转，增加多样性。这里第 ${Ga.ex.flips.map(i => i + 1).join(' and ')} 位翻转:${bits(Ga.ex.mut)},适应度 ${Ga.fit(Ga.ex.mut)}。</li>
        <li>用新的<b>一代</b>重复；最佳个体被保留(精英策略)。</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>遗传算法适合搜索空间巨大、又没有斜率可循的问题(课表、路线、设计)。它们给出好的答案，但不保证是最佳的，而且依赖于选得好的适应度函数。</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "一个正在进化的种群",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "神经元：每个把加权输入求和，再应用激活函数。", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "连接：每条把它传递的值乘以它的权重。", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "录入时的调查数据行，清洗前后对比。", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "清洗规则，按顺序应用。", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "以厘米为单位的身高。", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "最小–最大:(x − min) ÷ (max − min)。", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "z 分数:(x − mean) ÷ σ。", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "八个点，有两个相关的特征。", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "第一主成分：方差最大的方向。", facts: () => [['angle', `${f1(P.deg)}°`], ["保留的方差", pc(P.kept)]] },
  pproj: { text: "每个点被换成一个数：它沿该轴的位置。", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "练习小时数与测试分数。", facts: () => [['students', R.x.length], ["平均分", f2(R.my)]] },
  rline: { text: "最小二乘直线。", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "残差(红色)与相对于平均值的偏差(蓝色)。", facts: () => [["SS res", f2(R.ssr)], ["SS tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "训练顾客，每个特征都缩放到 0–1。", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "要分类的顾客。", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "最近邻决定类别(k = 1)。", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "加权基尼不纯度最低的那个问题。", facts: () => [["根节点 Gini", f2(T.root)], ["划分后", f3(sp[T.best].w)]] },
  tleaves: { text: "叶节点：每个预测它里面占多数的类别。", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "被沿着树分流的训练学生。", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "无标签的点，按最近的质心着色。", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "质心：每个移到它所含各点的平均位置。", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "按预测类别划分的实际类别。", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "接受检测的人：红色的患有该病症。", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "四个 AND 例子。", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "w1·x1 + w2·x2 + b = 0 所在之处。", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "输入为 (1, 2) 时的神经元及其数值。", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "每个连接的权重。", facts: () => [["输入 → 隐藏层", N.W1.flat().map(mn).join(', ')], ["隐藏层 → 输出", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "权重每个取值对应的损失。", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "当前的权重，正在下坡。", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "一张 6 × 6 的灰度图像：低值暗，高值亮。", facts: () => [['pixels', 36]] },
  cker: { text: "卷积核：把它下面的 9 个像素乘以它的权重再相加。", facts: () => [['weights', "每行 −1 0 +1"]] },
  cfm: { text: "特征图：边缘所在之处数值大。", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "2 × 2 最大池化。", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "走廊：状态 0 到 3。", facts: () => [["目标处的奖励", Q.r]] },
  rlagent: { text: "智能体，通过向右移动来探索。", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "目前学到的 Q(s, right)。", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "种群：每一行是一个候选比特串。", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "适应度：值为 1 的位的个数。", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};

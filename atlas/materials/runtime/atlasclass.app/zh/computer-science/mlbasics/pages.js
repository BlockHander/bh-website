// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, n0 = v => Math.round(v).toLocaleString('en-US');
const K = M.KNN, R = M.REG, F = M.FIT, C = M.CLU, RL = M.RL, H = M.HW, Bi = M.BIAS, Co = M.COST;
const pt = p => `(${f1(p[0])}, ${f1(p[1])})`;

export const PAGES = [
  {
    kicker: "第 11 章 · IB Computer Science", title: "机器学习", sub: "从例子中学习的程序",
    body: `
      <p class="lede">机器学习模型并没有被告知规则。它看到的是一些例子，然后找到一条足够贴合这些例子的规则，用来处理它从没见过的例子。</p>
      <p>图中量了 ${M.ALL.length} 个假想水果：宽度和高度以厘米为单位，苹果为红色，梨为蓝色。一条线起初只是猜测，然后不断转动，直到把两类分开。这条线就是模型；新水果落在哪一侧，就被分到哪一类。</p>
      <p>本章对应 IB 计算机科学 A4.1,机器学习基础(学习的种类、模型如何训练和测试，以及它需要的硬件),和 A4.4,机器学习的伦理。接下来的 HL 章节会把这些算法拆开来讲。</p>`,
    cam: { target: [ST.title, 0.2, 0], az: -8, el: 6, dist: 28 }, lit: 'tbound', look: {}, scene: 'title',
    fig: "从例子中学到的边界",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "规则，还是例子？", sub: "什么是机器学习",
    body: `
      <p class="lede"><b>机器学习</b>(ML)是人工智能的一个分支，程序通过经验在某项任务上不断进步：它从数据中建立<b>模型</b>,而不是遵循程序员写好的规则。</p>
      <p>图中最上面一行是传统程序。人写下规则，比如“高度 &gt; ${M.RULE.h} cm → 梨”,程序把它应用到数据上得出答案。最下面一行把流向反过来：数据<i>以及</i>它对应的答案一起送入学习算法，出来的就是规则，也就是模型。</p>
      <p>当规则太复杂或变化太快、无法手工写出时，机器学习就很合适：识别人脸或语音、过滤垃圾邮件、推荐视频、发现欺诈、翻译文本。当规则已知且必须精确(计算税款)、数据稀少，或者每个决定都必须完全说清缘由时，它就不合适。</p>
      <p>模型学到的是<b>模式</b>,而不是理解。它的好坏取决于它学习时用的数据，遇到与例子不同的情况时，它可能信心十足地出错。</p>`,
    cam: { target: [ST.rules, 0.0, 0], az: -8, el: 6, dist: 33 }, lit: 'learning', look: {}, scene: 'rules',
    fig: "获得规则的两种方式",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "特征与标签", sub: "把事物变成数字",
    body: `
      <p class="lede">每个样本由<b>特征</b>(也叫属性或输入)来描述：即模型可以使用的可测量性质。这里有两个，宽度和高度，所以每个水果都是二维<b>特征空间</b>中的一个点。</p>
      <p><b>标签</b>(目标、输出)是要学会的答案：苹果或梨。样本带有标签的数据集叫作<b>有标签</b>数据。</p>
      <p>图中取表格的 ${M.SHOW.length} 行，把每一行画成一个点，按标签着色。规律已经显现：苹果更宽更矮，梨更窄更高。</p>
      <p>选择特征和选择算法一样重要。颜色有助于区分苹果和梨；水果被摘下的那一天则没有帮助。真实的系统有多得多的特征：一张 100 × 100 像素的彩色图像有 100 × 100 × 3 = ${n0(100 * 100 * 3)} 个特征，每个颜色值一个。</p>`,
    cam: { target: [ST.features - 0.7, 0.3, 0], az: -8, el: 6, dist: 34 }, lit: 'fpoints', look: {}, scene: 'features',
    fig: "行变成点",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "训练与测试", sub: "绝不要让模型批改自己的作业",
    body: `
      <p class="lede">数据要被拆分。<b>训练集</b>用来建立模型;<b>测试集</b>先留着，只在最后用一次，用来衡量模型在从未见过的数据上表现如何。</p>
      <p>图中留 ${M.SPLIT.train} 个水果用于训练，把 ${M.SPLIT.test}(${pc(M.SPLIT.share)})放到一边用于测试；训练集占 70–80% 的拆分很常见。模型，即平均苹果与平均梨正中间的那条线，只由训练集建立。</p>
      <p>在训练集上，它 ${M.TRAIN.length} 次里对了 ${M.TRAIN_OK} 次。在测试集上,${M.TEST.length} 个里对了 ${M.TEST_OK} 个，即 ${pc(M.TEST_OK / M.TEST.length)}:${pt(M.TEST[M.TEST_WRONG[0]])} ${M.LABEL[M.TEST[M.TEST_WRONG[0]][2]]} 落在了错误的一侧。测试得分才是诚实的，是对它实际使用时表现的估计。</p>
      <p>用训练数据去测试会高估模型：它可能只是记住了那些样本。许多项目还会另留第三份<b>验证集</b>,用来调整设置(比如下一页的 <i>k</i>),而不动用测试集。</p>`,
    cam: { target: [ST.split + 0.8, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'stest', look: {}, scene: 'split',
    fig: "留出的测试集",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "监督学习：分类", sub: "k 近邻",
    body: `
      <p class="lede">在<b>监督学习</b>中，模型从带标签的例子中学习。当标签是类别(苹果或梨，是不是垃圾邮件)时，这类任务叫<b>分类</b>。</p>
      <p>一种简单的分类器是 <b>k 近邻</b>(k-NN)。要给一个新样本分类，就在特征空间中找出离它最近的 <i>k</i> 个训练样本，然后投票。图中的新水果是 ${K.q[0]} × ${K.q[1]} cm。用勾股定理(√(Δ宽度² + Δ高度²))算出它到最近邻居的距离:</p>
      <table class="data"><tr><th>邻居</th><th>大小</th><th>标签</th><th>距离</th></tr>${K.d.slice(0, 5).map((n, j) => `<tr><td>${j + 1}</td><td>${pt(M.TRAIN[n.i])}</td><td>${M.LABEL[n.c]}</td><td>${f2(n.d)}</td></tr>`).join('')}</table>
      <p>当 <i>k</i> = ${K.k} 时，投票结果是 ${K.vote.v[0]} 个苹果对 ${K.vote.v[1]} 个梨:<b>${M.LABEL[K.vote.win]}</b>。答案取决于 <i>k</i>:<i>k</i> = 1 时是 ${M.LABEL[K.v1.win]},<i>k</i> = 5 时是 ${M.LABEL[K.v5.win]}(${K.v5.v[0]} 比 ${K.v5.v[1]})。<i>k</i> 取奇数可以避免两类得票相同；选好它是建立模型的一部分。</p>
      <p>k-NN 在训练时什么都不做，只是把数据存起来，所有的工作都在被询问时才做：每次预测都要计算到每个训练样本的距离。</p>`,
    cam: { target: [ST.knn, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'kneigh', look: {}, scene: 'knn',
    fig: "三个邻居投票",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "监督学习：预测一个数", sub: "线性回归",
    body: `
      <p class="lede">当标签是一个数(价格、温度、分数)时，这类任务叫<b>回归</b>。最简单的模型是一条直线,<i>ŷ</i> = <i>a</i> + <i>bx</i>。</p>
      <p>图中有 ${R.x.length} 个假想的学生：学习时数和测试分数。直线一开始是平的，然后转到某个斜率，使总平方误差，即每个点与直线之间竖直距离(残差)的平方和，尽可能小。这就是<b>最小二乘法</b>:</p>
      <p><i>b</i> = Σ(<i>x</i> − <i>x̄</i>)(<i>y</i> − <i>ȳ</i>) ÷ Σ(<i>x</i> − <i>x̄</i>)² = ${f3(R.b)},<i>a</i> = <i>ȳ</i> − <i>b</i><i>x̄</i> = ${f2(R.my)} − ${f3(R.b)} × ${f3(R.mx)} = ${f2(R.a)}。</p>
      <p>所以分数 ≈ ${f1(R.a)} + ${f2(R.b)} × 时数：每多学一小时，分数大约多 ${f1(R.b)} 分。平方误差从平直线的 ${f1(M.sseOf(0))} 降到 ${f1(R.sse)}。对于学习 ${R.at} 小时的学生，模型预测 ${f1(R.pred)}。</p>
      <p>相关系数是 <i>r</i> = ${f3(R.r)},所以 <i>r</i>² = ${f3(R.r2)}:分数变化中有 ${pc(R.r2)} 与学习时数有关。在数据范围之外很远的地方做预测(20 小时得出 ${f1(R.f(20))},超过 100)是<b>外推</b>,不可轻信。</p>`,
    cam: { target: [ST.regress, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'rline', look: {}, scene: 'regress',
    fig: "一条最佳拟合线",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "欠拟合与过拟合", sub: "太简单、太灵活、刚刚好",
    body: `
      <p class="lede">模型应当抓住数据中的规律，而不是其中的噪声。图中用三种灵活程度的曲线拟合同样的 ${F.train.length} 个训练点(蓝色),然后在它从没见过的 ${F.test.length} 个测试点(圆圈)上检验每一条。</p>
      <table class="data"><tr><th>模型</th><th>训练误差</th><th>测试误差</th><th></th></tr>${F.models.map((m, k) => `<tr><td>${m.d} 次</td><td>${f3(m.train)}</td><td>${f3(m.test)}</td><td>${F.names[k]}</td></tr>`).join('')}</table>
      <p>(误差指均方误差。)直线是<b>欠拟合</b>:对这条曲线来说太简单，所以在两个集合上都很差。${F.degs[2]} 次多项式穿过每一个训练点，训练误差为 ${f3(F.models[2].train)},但在点与点之间剧烈摆动：它把噪声记下来了，它的测试误差是 3 次曲线的 ${f1(F.models[2].test / F.models[1].test)} 倍。这就是<b>过拟合</b>。</p>
      <p>过拟合的特征是训练误差远低于测试误差。补救办法：更多的训练数据、更简单的模型或更少的特征、提前停止训练，或者正则化(对复杂度加以惩罚)。欠拟合则反过来解决：更多的特征，或更灵活的模型。</p>`,
    cam: { target: [ST.fit, 0.1, 0], az: -8, el: 6, dist: 30 }, lit: 'fcurve', look: {}, scene: 'fit',
    fig: "对同一批点的三种拟合",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "无监督学习", sub: "没有答案也能发现结构",
    body: `
      <p class="lede">在<b>无监督学习</b>中，数据没有标签。模型自己去寻找结构：相似样本的分组(<b>聚类</b>)、一起出现的项目(<b>关联</b>,如“买了这个的顾客也买那个”),或者不寻常的样本(<b>异常检测</b>)。</p>
      <p>图中取 ${M.TRAIN.length} 个训练水果，把标签藏起来，运行 <i>k</i> = 2 的 <b>k 均值聚类</b>。它找到两个簇，分别有 ${C.size[0]} 个和 ${C.size[1]} 个，中心在 ${pt(C.c[0])} 和 ${pt(C.c[1])}。它们与隐藏的标签在 ${M.TRAIN.length} 个水果中有 ${C.agree} 个一致：算法在没被告知苹果和梨存在的情况下，重新发现了它们。</p>
      <p>不过它不能给它们命名。“簇 1”只是一个分组；由人来判断它代表“苹果”。而且在真实数据中，分组很少这么干净：顾客、文档或基因可能形成没人预料到的簇，而这正是意义所在。</p>
      <p>无标签数据便宜又充足；打标签既慢又贵。许多系统两者兼用:<b>半监督</b>学习用少量有标签的样本和大量无标签的样本来训练。</p>`,
    cam: { target: [ST.cluster, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'cpoints', look: {}, scene: 'cluster',
    fig: "没有标签也能找出的分组",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "强化学习、深度学习和迁移学习", sub: "边做边学，分层而学，重复利用",
    body: `
      <p class="lede">在<b>强化学习</b>(RL)中,<b>智能体</b>在<b>环境</b>中行动。每次行动后，它得到新的<b>状态</b>和<b>奖励</b>,并学习一个<b>策略</b>,即在每个状态下采取什么行动，使它长期的总奖励最大。</p>
      <p>图中的智能体走过一条有 ${RL.cells} 个状态的走廊；只有终点有奖励，为 +${RL.reward}。每走一步，它就更新对刚离开的那个状态的价值估计:<i>V</i> ← 奖励 + ${RL.gamma} × <i>V</i>(下一个状态),其中 ${RL.gamma} 是<b>折扣因子</b>(晚一步得到的奖励只值原来的 ${pc(RL.gamma)})。每个回合，价值向后多扩散一个状态：经过 ${RL.episodes} 个回合后，价值为 ${RL.final.slice(0, -1).map(f2).join(', ')}。顺着上升的价值走，就是策略。</p>
      <p>强化学习用来训练下棋打游戏的程序、机器人和推荐系统。它的核心矛盾是<b>探索与利用</b>:是尝试新行动以多学一点，还是用已经管用的办法。</p>
      <p><b>深度学习</b>使用有很多层的神经网络，它们从原始数据(像素、声音采样)中自己学出特征，而不是由人手工挑选；它需要大数据集和大量计算。<b>迁移学习</b>从一个已经在大型通用任务上训练好的模型出发，在一个小的专门任务上微调它，例如把用数百万张照片训练的网络，用几千张照片调整后去识别皮肤病。</p>`,
    cam: { target: [ST.rl, 0.8, 0], az: -8, el: 8, dist: 26 }, lit: 'rlvalues', look: {}, scene: 'rl',
    fig: "价值从奖励向回传播",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "机器学习的硬件", sub: "同时进行许多小型计算",
    body: `
      <p class="lede">训练模型主要是对大数组的数做算术：把矩阵相乘，要做几百万甚至几十亿次。这项工作可以拆成许多相互独立的部分，所以适合一次做很多件事的硬件。</p>
      <p>图中算出一个 ${H.n} × ${H.n} 的输出，共 ${H.cells} 个值，每个值要做 ${H.n} 次乘加(总共 ${H.ops} 次)。一个有 ${H.cpu} 个核心的 CPU 每步算 ${H.cpu} 个值，需要 ${H.cpuSteps} 步；一个有 ${H.gpu} 个小核心的 GPU 把 ${H.cells} 个值在 ${H.gpuSteps} 内全部算完。(一个 CPU 核心在分支判断和处理各种不同任务上，比一个 GPU 核心强得多，但机器学习很少需要这些。)</p>
      <table class="data"><tr><th>硬件</th><th>特点</th><th>典型用途</th></tr>
        <tr><td>CPU</td><td>灵活，少数几个强大的核心</td><td>数据准备、小模型、运行系统的其余部分</td></tr>
        <tr><td>GPU</td><td>成千上万个简单核心并行工作</td><td>训练和运行神经网络</td></tr>
        <tr><td>TPU 及其他 AI 加速器</td><td>为矩阵运算打造的芯片</td><td>数据中心里的大规模训练</td></tr>
        <tr><td>FPGA</td><td>电路可以重新配置的芯片</td><td>针对某一模型调优的快速、低功耗推理</td></tr>
        <tr><td>ASIC</td><td>为单一任务定制的芯片</td><td>手机和设备中效率最高的推理</td></tr></table>
      <p>在哪里运行也很重要。笔记本电脑适合学习和小项目;<b>云</b>计算出租 GPU 和 TPU 集群，用于大型训练任务;<b>边缘</b>设备(手机、摄像头、汽车)在本地运行训练好的模型，速度快、可离线工作、数据留在设备上，但限制了模型的规模和用电量。</p>`,
    cam: { target: [ST.hw - 0.3, 0.1, 0], az: -8, el: 6, dist: 29 }, lit: 'hwgpu', look: {}, scene: 'hw',
    fig: "四个核心对六十四个核心",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "偏差与公平", sub: "模型学到的，就是数据教给它的",
    body: `
      <p class="lede">主要用某一个群体的数据训练的模型，可能在另一个群体上表现很差，而没有人是故意的。这就是<b>算法偏见</b>,它通常来自数据。</p>
      <p>图中是假想的。模型对一个分数设定一个阈值，选择的标准是让它在训练数据上尽可能多地判对。在 ${Bi.train.length} 个训练样本中，只有 ${Bi.B.length} 个(${pc(Bi.share)})来自群体 B,对于相同的结果,B 的分数大约低 ${Bi.shift}。对整个数据来说，最佳阈值是 ${f2(Bi.t)}。</p>
      <p>总体准确率看起来不错，为 ${pc(Bi.accAll)}。但群体 A 是 ${pc(Bi.accA)},群体 B 是 ${pc(Bi.accB)}:群体 B 的 ${Bi.posB} 个正例中有 ${Bi.missB} 个落在阈值以下。单一的总体得分把差距掩盖了，所以公平的评估要分别报告每个群体的准确率。</p>
      <p>偏见有这些来源：不具代表性的样本、记录了过去歧视的历史数据(招聘、贷款、治安)、反映某人判断的标签，以及替代受保护特征的特征(用邮政编码代指族裔)。补救办法包括更有代表性的数据、按群体测试，以及对影响人们生活的决定进行人工复核。</p>`,
    cam: { target: [ST.bias + 0.2, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'bgroupb', look: {}, scene: 'bias',
    fig: "一个阈值，两个群体",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "隐私、问责与成本", sub: "对任何机器学习系统都应提出的问题",
    body: `
      <p class="lede">除了偏见，围绕机器学习系统的伦理问题，从它的数据一直跟到它的决定。</p>
      <ul><li><b>隐私与同意。</b>训练数据常常来自从未同意这种用途的人。模型可能泄露它训练时用过的个人数据，还能从已给出的信息推断出从未给出的信息(健康、位置、信仰)。</li>
        <li><b>安全。</b>模型可能被刻意改动的输入欺骗，数据和模型本身也可能被窃取或被投毒。</li>
        <li><b>透明度。</b>深度网络的理由很难检查。受决定影响的人(贷款被拒、假释被否)可能有权要求解释。</li>
        <li><b>问责。</b>模型出错时，谁来负责：开发者、部署它的公司，还是使用者？责任不能推给软件。</li>
        <li><b>网络交流。</b>生成式模型能大规模地制造令人信服的假文字、假图像和假声音，从而传播虚假信息；推荐系统可能放大极端内容，让人们看到的东西越来越窄。</li>
        <li><b>社会与环境。</b>自动化改变着工作。训练和运行大型模型要耗费大量的电和水。</li></ul>
      <p>图中为最后一点给出了数字，全部是假想的。训练:${Co.gpus} 个 GPU × ${Co.kw} kW × ${Co.hours} h = ${n0(Co.train)} kWh,按每 kWh ${Co.co2} kg 计，约 ${n0(Co.trainCO2)} kg CO₂。每天回答 ${n0(Co.perDay)} 次查询，每次 ${Co.perQuery} kWh,一天用掉 ${n0(Co.day)} kWh,所以到第 ${f1(Co.cross)} 天，推理用掉的电就和整个训练过程一样多，而且它永远不会停。</p>`,
    cam: { target: [ST.cost + 0.2, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'cinfer', look: {}, scene: 'cost',
    fig: "训练一次，每天回答",
  },
];

export const PLATES = {
  tfruit: { text: "带标签的样本：每个水果都量了(宽度、高度)并命名。红色是苹果，蓝色是梨。", facts: () => [['examples', M.ALL.length], ['features', 2]] },
  tbound: { text: "模型：位于平均苹果与平均梨正中间的那条线，与连接它们的线段成直角。", facts: () => [["苹果均值", pt(M.CENT[0])], ["梨均值", pt(M.CENT[1])], ["训练准确率", `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  program: { text: "传统程序：由人写下规则；计算机应用规则。", facts: () => [['rule', `高度 > ${M.RULE.h} cm → 梨`], ["在训练数据上正确", `${M.RULE.ok}/${M.TRAIN.length}`]] },
  learning: { text: "机器学习：样本和它们的答案进去；模型，也就是规则，出来。", facts: () => [['input', "数据 + 标签"], ['output', "一个模型"]] },
  ftable: { text: "数据集：特征在列中，每行一个样本，标签在最后。", facts: () => [["显示的行", M.SHOW.length], ['features', "宽度、高度"], ['label', "苹果还是梨"]] },
  fpoints: { text: "每个样本是特征空间中的一个点；它的标签就是它的颜色。", facts: s => [['plotted', Math.min(M.SHOW.length, Math.floor(M.featAt(M.U(s, 'features')).k))]] },
  strain: { text: "训练集：建立模型所用的唯一数据。", facts: () => [['examples', M.SPLIT.train], ['right', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  stest: { text: "测试集：留出不用，只用一次，用来估计在新数据上的表现。", facts: () => [['examples', M.SPLIT.test], ['right', `${M.TEST_OK}/${M.TEST.length}`], ['accuracy', pc(M.TEST_OK / M.TEST.length)]] },
  ktrain: { text: "k-NN 保存每一个训练样本，并把每个新样本与它们逐一比较。", facts: () => [['examples', M.TRAIN.length]] },
  kquery: { text: "模型没见过的一个水果。它的标签来自它的邻居。", facts: () => [['size', `${K.q[0]} × ${K.q[1]} cm`], ["k = 1", M.LABEL[K.v1.win]], ["k = 3", M.LABEL[K.vote.win]], ["k = 5", M.LABEL[K.v5.win]]] },
  kneigh: { text: `离新水果最近的 ${K.k} 个训练样本。每个都为自己的标签投票。`, facts: () => K.d.slice(0, K.k).map((n, j) => [`${j + 1}: ${M.LABEL[n.c]}`, `${f2(n.d)} cm`]) },
  rpoints: { text: "训练数据：每个学生的学习时数和测试分数(假想)。", facts: () => [['students', R.x.length], ["平均小时数", f3(R.mx)], ["平均分", f2(R.my)]] },
  rline: { text: "最小二乘直线：残差平方和最小的那一条直线。", facts: s => { const b = M.regAt(M.U(s, 'regress')).b; return [["当前斜率", f3(b)], ["平方误差", f1(M.sseOf(b))], ["最佳斜率", f3(R.b)], ['intercept', f2(R.a)]]; } },
  rpred: { text: "预测：在新输入处读取这条直线。", facts: () => [['hours', R.at], ["预测分数", f1(R.pred)]] },
  ftrain: { text: "训练点：平滑的规律加上噪声。", facts: () => [['points', F.train.length]] },
  ftest: { text: "来自同一规律的新点，从未用来训练。它们会暴露过拟合。", facts: () => [['points', F.test.length]] },
  fcurve: { text: "拟合出的多项式。越灵活的曲线对训练点拟合得越好，但对测试点不一定。", facts: s => { const m = F.models[M.fitAt(M.U(s, 'fit')).k]; return [['degree', m.d], ["训练误差", f3(m.train)], ["测试误差", f3(m.test)]]; } },
  cpoints: { text: "同样的水果，标签被藏起来;k 均值只凭距离给它们分组。", facts: () => [["簇的大小", C.size.join(' and ')], ["与隐藏标签一致", `${C.agree}/${M.TRAIN.length}`]] },
  ccent: { text: "每个中心是它所在簇的平均位置；每个点属于离它最近的中心。", facts: () => C.c.map((c, k) => [`center ${k + 1}`, pt(c)]) },
  rlenv: { text: "环境：排成一行的状态。只有到达终点才有奖励。", facts: () => [['states', RL.cells], ["目标处的奖励", `+${RL.reward}`], ['discount', RL.gamma]] },
  rlagent: { text: "智能体行动，观察下一个状态和奖励，并更新它所知道的。", facts: s => [['episode', M.rlAt(M.U(s, 'rl')).e + 1]] },
  rlvalues: { text: "每个状态学到的价值：它通向的折扣后奖励。策略沿着价值上升的方向走。", facts: s => M.rlAt(M.U(s, 'rl')).V.slice(0, -1).map((v, i) => [`state ${i + 1}`, f2(v)]) },
  hwcpu: { text: "CPU:少数几个强大的通用核心，在这里每个核心每步算完一个输出值。", facts: s => [['cores', H.cpu], ['done', `${M.hwAt(M.U(s, 'hw')).cpu}/${H.cells}`], ["所需步数", H.cpuSteps]] },
  hwgpu: { text: "GPU:许多简单的核心，同时对不同的数据做同一种运算。", facts: s => [['cores', H.gpu], ['done', `${M.hwAt(M.U(s, 'hw')).gpu}/${H.cells}`], ["所需步数", H.gpuSteps]] },
  bscale: { text: "一个特征：一个分数。高于阈值，模型就判为正。", facts: () => [['threshold', f2(Bi.t)]] },
  bgroupa: { text: "大部分训练数据。阈值对这个群体拟合得很好。", facts: () => [['examples', Bi.A.length], ['accuracy', pc(Bi.accA)]] },
  bgroupb: { text: "训练样本很少，分数偏低。阈值对这个群体误判得多得多。", facts: () => [['examples', Bi.B.length], ['accuracy', pc(Bi.accB)], ["漏掉的正例", `${Bi.missB} of ${Bi.posB}`]] },
  bthresh: { text: "对整个训练数据准确率最高的阈值。圆圈标出它误判的样本。", facts: () => [['threshold', f2(Bi.t)], ["总体准确率", pc(Bi.accAll)]] },
  ctrain: { text: "训练一次所需的能量(假想数字)。", facts: () => [['energy', `${n0(Co.train)} kWh`], ['CO₂', `${n0(Co.trainCO2)} kg`]] },
  cinfer: { text: "回答查询所需的能量，模型使用的每一天都累加起来。", facts: s => [["每天", `${n0(Co.day)} kWh`], ["到目前为止", `${n0(Co.day * M.costAt(M.U(s, 'cost')).d)} kWh`], ["在……之后通过训练", `${f1(Co.cross)} days`]] },
};

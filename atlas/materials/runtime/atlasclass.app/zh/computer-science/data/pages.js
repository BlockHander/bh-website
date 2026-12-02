// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>位置</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>位值</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>位</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>位值</th><th>剩余</th><th>能放下吗？</th><th>位</th><th>放入后剩余</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "第 2 章", title: "数据", sub: "位、压缩与信息",
    body: `
      <p class="lede">计算机保存的一切，无论是数字、名字、照片还是歌曲，归根到底都是一串位的模式。</p>
      <p><b>位</b>（<b>二进制数字</b>的简称，bit）不是 0 就是 1。计算设备以<b>数字</b>形式表示数据：任何值最底层的组成部分都是位。</p>
      <p>图中是在用二进制计数。每个方块是一位，0 用纸面，1 用红面，位值标在下方：${M.PV(8).join(', ')}。每一步加 1：最右边的位翻转，凡是 1 变成 0 的地方，进位就向左传递一位，就像 ${M.toBin(7, 8)}（7）变成 ${M.toBin(8, 8)}（8）那样。</p>
      <p>程序把数据值保存在<b>变量</b>中、项目的<b>列表</b>中，或者作为独立的<b>常量</b>，并把它们作为输入传给过程，再以输出的形式取回。不管是哪种形式，这些值都是以位的形式存储的，程序再把它们转换成人能读懂的形式。</p>
      <p>本章是 AP Computer Science Principles 的大概念 2：数据，占选择题考试的 17–22%：二进制数（2.1）、数据压缩（2.2）、从数据中提取信息（2.3）以及用程序处理数据（2.4）。</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "用二进制计数",
  },
  {
    kicker: '2.1', title: "同一种模式，多种含义", sub: "位被归并成抽象",
    body: `
      <p class="lede"><b>字节</b>是 8 位。单独看，一个字节没有任何意义：它的含义取决于读取它的程序把它当作什么。</p>
      <p><b>抽象</b>是通过关注主要思想来降低复杂度的过程。抽象把与当前问题无关的细节隐藏起来，把相关而有用的细节集中在一起，让你思考的是这个想法，而不是一个个位。</p>
      <p>位可以归并起来表示各种抽象，包括（但不限于）<b>数</b>、<b>字符</b>和<b>颜色</b>。图中用三种方式读取同一个字节 <code>${M.BYTE.bits}</code>：</p>
      <table class="data"><tr><th>读作</th><th>含义</th></tr>
        <tr><td>二进制数</td><td>${M.BYTE.v}</td></tr>
        <tr><td>字符（ASCII 和 Unicode 编码 ${M.BYTE.v}）</td><td>字母 ${M.BYTE.char}</td></tr>
        <tr><td>像素的亮度，0（黑）到 255（白）</td><td>深灰色</td></tr></table>
      <p>所以<b>同一串位在不同的上下文中可以表示不同类型的数据</b>。彩色图像通常每个像素存三个这样的数，红、绿、蓝各一个：3 字节，24 位。</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "一个字节，三种读法",
  },
  {
    kicker: '2.1', title: "二进制转十进制", sub: "位值，从最右边的 0 起编号",
    body: `
      <p class="lede">包括二进制和十进制在内的各种进制，都被用来表示数据。<b>十进制</b>（基数为 10）只用数字 0–9；<b>二进制</b>（基数为 2）只用 0 和 1。</p>
      <p>和十进制一样，数字的<b>位置</b>决定它的值：数值等于该数字乘以其所在位置的<b>位值</b>。位值是基数的位置次幂，位置从<b>最右边的 0</b> 开始编号，向左每次增加 1。在十进制中，305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>。</p>
      <p>在二进制中，每一位的值是它右边一位的两倍。对于 <code>${B.bits}</code>：</p>
      ${b2dTable}
      <p>把位为 1 的位值加起来：${B.terms.join(' + ')} = <b>${B.v}</b>。位为 0 则什么也不加。图从左向右读取；每个 1 都把它的位值落入总和中。</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `${B.bits} 的十进制值`,
  },
  {
    kicker: '2.1', title: "十进制转二进制", sub: "取能放下的最大位值",
    body: `
      <p class="lede">要把一个正整数写成二进制，从最大的位值开始往下做：如果这个位值能放进剩下的数里，就写 1 并把它减去；放不下就写 0。</p>
      <p>用八位表示 ${D.v}：</p>
      ${d2bTable}
      <p>所以 ${D.v} = <code>${D.bits}</code>：${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}。前导零不改变数值，所以 <code>${D.bits}</code> 和 <code>${D.bits.replace(/^0+/, '')}</code> 是同一个数。</p>
      <p>第二种方法：不断除以 2，把余数从最后一个读到第一个。${D.div.map(d => `${d.n} ÷ 2 = ${d.q} 余 ${d.r}`).join('; ')}。从下往上读：<code>${D.div.map(d => d.r).reverse().join('')}</code>。</p>
      <p>图中的蓝色条是 ${D.v} 剩下的部分；每个 1 从条上截下它的位值，并使它的方块变红。</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `${D.v} 的二进制`,
  },
  {
    kicker: '2.1', title: "n 位，2ⁿ 个值", sub: "以及二进制数的比较",
    body: `
      <p class="lede">一位有 2 种模式。每多一位，数量翻倍：原来的每种模式，一次前面加 0，一次前面加 1。所以 <b><i>n</i> 位有 2<sup><i>n</i></sup> 种模式</b>。</p>
      <p>图中把它们构造出来：${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 位, ${M.VALUES(1)}`).join('; ')}。一个字节有 2<sup>8</sup> = ${M.VALUES(8)} 种模式，即整数 0 到 ${M.VALUES(8) - 1}。最大的 <i>n</i> 位数是全 1：2<sup><i>n</i></sup> − 1。</p>
      <p>要给 ${N26} 个字母各分配一个独一无二的模式，需要多少位？2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)} 不够；2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))} 够了：<b>${M.bitsFor(N26)} 位</b>。</p>
      <p><b>比较与排序。</b>让两个数有相同的位数（在前面补零），从左向右扫描。第一个不同的位置决定结果：那里是 1 的数更大，因为这一个位值比它右边所有位值加起来还大（2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1）。</p>
      <p><code>${M.CMP.a}</code> 和 <code>${M.CMP.b}</code> 在位置 ${cmpPos} 第一次不同，也就是 ${2 ** cmpPos} 的那一位，第一个数在那里是 1：${CA} &gt; ${CB}，不管其后的位是什么。</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "每多一位，模式数翻倍",
  },
  {
    kicker: '2.1', title: "固定位数的限制", sub: "溢出与舍入误差",
    body: `
      <p class="lede">在许多编程语言中，整数用固定的位数表示。这限制了整数值的范围和对它们所做的运算，并可能造成<b>溢出</b>或其他错误。</p>
      <p>图中的计数器（假设的）有 ${M.REG.bits} 位：能存 0 到 ${M.REG.max}。给 ${M.REG.max}（<code>${M.toBin(M.REG.max, 4)}</code>）加 1 需要第五位；进位无处可去，计数器显示 0。这就是溢出。</p>
      <p>其他语言提供了一种抽象，其中整数的大小只受计算机内存大小的限制。<b>考试参考表中的语言就属于这一类</b>：它的整数不会溢出。</p>
      <p>实数（带小数部分）同样存储在固定的位数中，这限制了它们的范围和对它们所做的运算，并可能造成<b>舍入误差</b>和其他错误：<b>有些实数只能以近似值存储</b>。有 ${M.FRAC.bits} 位小数位时（图中，假设的），只存在 1/${2 ** M.FRAC.bits} = ${M.FRAC.q} 的整数倍；${M.TENTH.x} 被存为 ${M.TENTH.st}，差了 ${M.TENTH.err.toFixed(3)}。</p>
      <p>真实的语言用的位数多得多，所以误差小得多，但并没有消失：在许多语言中，<code>0.1 + 0.2</code> 的结果是 <code>${M.POINT3}</code>。实数范围的具体限制不在本课程和考试的范围之内。</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "溢出与舍入误差",
  },
  {
    kicker: '2.1', title: "被采样的模拟数据", sub: "一种数字近似",
    body: `
      <p class="lede"><b>模拟数据</b>的值随时间平滑地变化，而不是按离散的间隔变化：音乐的音高和音量、一幅画的颜色、短跑运动员在比赛中的位置。</p>
      <p>计算机存储的是位，所以只能近似地表示模拟数据。用数字数据来近似真实世界的模拟数据，是<b>抽象</b>的一个例子。</p>
      <p>模拟数据可以通过<b>采样</b>很好地用数字近似：在固定的间隔测量模拟信号的值，这些测量称为<b>样本</b>。对每个样本进行测量，以确定存储它所需的确切位数。</p>
      <p>图对同一条光滑信号采样了两次。第一次是 ${PA.n} 个样本，每个舍入到 ${PA.levels} 个级别之一（${PA.b} 位）：${PA.n} × ${PA.b} = ${PA.total} 位，是一个粗糙的阶梯。然后是 ${PB.n} 个样本、${PB.levels} 个级别（${PB.b} 位）：${PB.n} × ${PB.b} = ${PB.total} 位，阶梯更贴近曲线（它与信号的平均距离减小了 ${pc(1 - PB.err / PA.err)}）。</p>
      <p>样本越多、每个样本的位数越多，近似就越接近，同时存储或发送所需的位也越多。再多的有限个样本也无法做到精确。</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "采样一条光滑的信号",
  },
  {
    kicker: '2.2', title: "无损压缩", sub: "变小了，还能精确还原",
    body: `
      <p class="lede"><b>数据压缩</b>可以减小传输或存储的数据的大小（位数）。<b>无损</b>算法通常能减小数据大小，同时保证完整地重建原始数据。</p>
      <p>图中的这一行有 ${R.before} 个像素，每个一字节：共 ${R.before} 字节（假设的）。<b>游程编码</b>把同一种颜色的每一段连续像素存为一个计数和一种颜色：<code>${R.code}</code>，${R.runs.length} 段 × 2 字节 = ${R.after} 字节。</p>
      <p>解码得到 ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}：与原来的一行完全相同，逐个像素一致。什么也没有丢失，所以<b>位数更少不一定意味着信息更少</b>。</p>
      <p>大小缩减的程度取决于原始数据中的<b>冗余量</b>和所用的<b>压缩算法</b>。长的连续段压缩效果好。如果一行每个像素都交替变色（<code>${R.alt.slice(0, 6)}…</code>），就有 ${R.alt.length} 段长度为 1 的连续段：编码后需要 ${R.altAfter} 字节，比最初的 ${R.alt.length} 字节还多。</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "游程编码",
  },
  {
    kicker: '2.2', title: "有损压缩", sub: "压得更小，但只是近似",
    body: `
      <p class="lede"><b>有损</b>算法可以显著减少存储或发送的位数，但只能重建原始数据的一个<b>近似</b>。</p>
      <p>图中的 ${L.v.length} 个像素（假设的亮度，每个一字节）只保留每两个像素的平均值：${L.kept.length} 字节，大小减半。解码时，每个像素取它所在一对的平均值：${L.v.length} 个中有 ${L.changed} 个与原来不同，最多相差 ${L.maxErr}。灰色虚影是原始数据，${L.kept.length} 字节中的任何内容都无法把它们找回来：${L.v[0]}、${L.v[1]} 这一对和 ${L.kept[0]}、${L.kept[0]} 这一对的平均值都是 ${L.kept[0]}。</p>
      <p>有损算法通常比无损算法能减少<b>更多</b>的位数。选哪一种取决于具体情况：</p>
      <table class="data"><tr><th>最看重什么</th><th>通常选择</th></tr>
        <tr><td>质量，或精确重建原始数据的能力（程序文件、文本文档）</td><td>无损</td></tr>
        <tr><td>尽量减小数据大小或传输时间（在慢速连接上播放流媒体视频）</td><td>有损</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "对像素两两求平均",
  },
  {
    kicker: '2.3', title: "从数据中获得信息", sub: "模式，以及它们不能证明的事",
    body: `
      <p class="lede"><b>信息</b>是从数据中提取出来的事实和模式的集合。数据提供了发现趋势、建立联系和解决问题的机会。</p>
      <p>图中画出了一个海滨小镇的 ${C.n} 个假设的日子：卖出的冰淇淋与晒伤病例。一个上升，另一个也随之上升：这是很强的<b>相关性</b>（相关系数 <i>r</i> = ${C.r.toFixed(2)}；1 表示完美的直线）。</p>
      <p>冰淇淋不会导致晒伤。按气温给这些日子上色，原因就显现了：这 ${C.hotN} 个炎热的日子（红色，${C.hot} °C 或更高）既带来更多冰淇淋销量，也带来更多阳光。<b>在数据中发现的相关性不一定表明存在因果关系</b>；需要进一步研究才能弄清这种关系的确切性质。</p>
      <p>在这里，仅凭销售记录是看不出来的。通常，单一来源并不包含得出结论所需的数据，必须把来自多个来源的数据（销售、诊所就诊、天气记录）<b>合并</b>起来。</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "相关，不是因果",
  },
  {
    kicker: '2.3', title: "元数据", sub: "关于数据的数据",
    body: `
      <p class="lede"><b>元数据</b>是关于数据的数据。照片是数据；它的元数据可能包括创建日期、文件大小、尺寸和标签。</p>
      <p><b>对元数据的修改和删除不会改变原始数据。</b>图中删除了标签“日落”；${Mt.w * Mt.h} 个像素没有一个发生变化。</p>
      <p>元数据用于<b>查找、组织和管理</b>信息：照片库可以列出在 ${Mt.date} 拍摄的所有照片，或所有带“海滩”标签的照片，而无需查看任何一个像素。元数据通过提供附加信息来提高数据的使用效率，并使数据能够被结构化和组织起来。</p>
      <p>在考试中，题目会给出收集到的数据和元数据，并问能查出什么。要问每个字段记录了什么。只有日期和标签的照片库可以回答“6 月拍了多少张照片？”，但回答不了“这张照片是在哪里拍的？”：没有任何字段记录地点。</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "一张照片及其元数据",
  },
  {
    kicker: '2.3', title: "清洗数据", sub: "使其统一，但不改变含义",
    body: `
      <p class="lede">无论规模大小，数据集都带来一些挑战：需要<b>清洗</b>数据、<b>不完整</b>的数据、<b>无效</b>的数据，以及需要<b>合并</b>数据来源。处理数据的能力取决于用户及其工具的能力。</p>
      <p>根据数据的收集方式，它们可能并不统一。当用户在开放字段中键入内容时，缩写、拼写或大小写的方式因人而异。图中的注册表单（假设的）里，${Cl.after} 个城市有 ${Cl.before} 种不同的拼写。</p>
      <p><b>清洗</b>通过把所有等价的缩写、拼写和大小写替换成同一个词，使数据统一而不改变其含义：${Cl.changed} 个条目被改写，${Cl.before} 种拼写变成 ${Cl.after}。现在，按城市统计注册人数的程序就能统计正确了。</p>
      <p>清洗无法凭空补出缺失的内容。有一行没有年龄（不完整），有一行年龄是 ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]}（无效）；它们被标记出来，等待核对或排除在分析之外，而不是靠猜。</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "清洗开放字段的表单",
  },
  {
    kicker: '2.3', title: "偏差与规模", sub: "更多的数据不等于更好的数据",
    body: `
      <p class="lede"><b>偏差</b>问题往往由所收集数据的类型或来源造成。<b>偏差不会因为简单地收集更多数据而消除。</b></p>
      <p>图中的民意调查（假设的）只能触及总体的左侧，比如说一个网站的读者。在整个总体中，${pc(Bi.pop)} 持红色观点。回答 ${half} 个后，调查给出 ${pc(M.biasShare(half))}；回答 ${Bi.max} 个后，是 ${pc(M.biasShare(Bi.max))}。回答数翻了一倍，错误的结果却没变，因为每个回答都来自同一个不具代表性的来源。</p>
      <p>规模仍然重要：数据集的大小影响能从中提取的信息量。但<b>大型数据集很难用单台计算机处理</b>，可能需要<b>并行系统</b>，即许多处理器同时处理数据的各个部分。</p>
      <p>处理数据集时，系统的<b>可扩展性</b>是一个重要的考虑因素，因为系统的计算能力会影响数据集如何被处理和存储。</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "只覆盖部分人群的民意调查",
  },
  {
    kicker: '2.4', title: "过滤与转换", sub: "处理列表的程序",
    body: `
      <p class="lede">可以用程序处理数据来获取信息。<b>搜索工具</b>对高效查找信息很有用，<b>数据过滤系统</b>则是查找信息和识别数据模式的重要工具。</p>
      <p><b>过滤</b>只保留满足某个条件的元素，例如只保留列表中的正数，或只保留报名参加乐队的学生：</p>
      ${code(M.FILTER_CODE)}
      <p>图中用红色标出正在运行的那一行。每个 <code>n</code> 都会被检验；只有满足 <code>n &gt; 0</code> 的才会被追加。最后 <code>positives</code> 是 ${list(F.out)}；0 不会保留，因为 <code>0 &gt; 0</code> 为 false。</p>
      <p><b>转换</b>会改变每个元素，例如把列表中的每个元素翻倍，或给每条学生记录加上家长的电子邮件。先有 <code>doubled ← []</code>：</p>
      ${code(M.DOUBLE_CODE)}
      <p>最后 <code>doubled</code> 是 ${list(F.doubled)}。把数据翻译和转换后可以产生新的见解，使用程序转换数据时，<b>模式可能会浮现出来</b>。程序员也用程序来过滤和清洗数据。</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "过滤一个列表",
  },
  {
    kicker: '2.4', title: "合并与可视化", sub: "由多个数得到一个数，以及一张图表",
    body: `
      <p class="lede"><b>合并或比较</b>数据，可以把许多值归结为一个答案：把一个列表中的数加起来，或找出 GPA 最高的学生。<b>可视化</b>则把数据集显示为图表、图形或其他视觉表示。</p>
      <p>一个社团记录了 ${Ch.weeks.length} 周的报名人数（假设的）：<code>signups ← ${list(Ch.weeks)}</code>。</p>
      ${code(M.CHART_CODE)}
      <p>它显示 <code>${Ch.total} ${Ch.most}</code>：${Ch.weeks.length} 周，一共 ${Ch.total} 人报名，最好的一周有 ${Ch.most} 人。<code>most</code> 从 <code>signups[1]</code>（第一个值）开始，而不是从 0 开始，所以即使所有的值都是负数，它也依然有效。程序运行时，图把每一周画成一根柱子：图表随着数据被读取而成形。</p>
      <p>表格、图示、文字和其他视觉工具，可以用来传达从数据中获得的见解和知识。<b>电子表格</b>这类程序有助于高效地组织信息并发现其中的趋势。</p>
      <p>程序是以<b>迭代和交互</b>的方式使用的：看图表，提出新的问题，再次过滤或转换。合并数据来源、对数据做<b>聚类</b>（把相似的项分组）和<b>分类</b>（把项归入不同类别），都是用程序从数据中获得见解和知识的组成部分。</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "总和、最大值与图表",
  },
];

export const PLATES = {
  rail: { text: "在二进制中，每个位置的值是它右边一位的两倍：最右边是 2<sup>0</sup> = 1，一个字节的最左边是 2<sup>7</sup> = 128。", facts: () => [['places', M.PV(8).join(', ')], ["全部八位之和", M.VALUES(8) - 1]] },
  tiles: { text: "八位，一个字节。向上计数时，最右边的位每一步都翻转；1 变成 0 时向下一位进位，所以进位会向左传递。", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["翻转的位", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "十进制值是位为 1 的各位值之和：同样的数据，翻译成人能读的形式。", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "八位。这串模式本身并不能说明它是数字、字母还是颜色：由读取它的程序决定。", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "按二进制位值来读，这个字节是一个整数。", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "字符编码给每个字符一个数。在 ASCII 以及扩展了它的 Unicode 中，大写字母 A 的编码是 65。", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "当作 0（黑）到 255（白）的亮度来读，这个字节就是一个灰色像素。彩色像素通常用三个字节：红、绿、蓝。", facts: () => [['brightness', `${M.BYTE.v} / 255`]] },
  b2dbits: { text: "正在转换的二进制数。位置从最右边的 0 起编号。", facts: () => [['bits', B.bits], ["值为 1 的位", B.terms.length]] },
  reader: { text: "一次一个位置：该位乘以它的位值。0 不贡献任何值。", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["位值", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "十进制值：值为 1 的各位的位值之和。", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["目前的和", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "正在写出的位，从最大的位值往下。", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["已写出的", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "还剩下要写的部分。每个放得下的位值都从中取走；降到 0 时，其余的位都是 0。", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["起始值", D.v]]; } },
  patterns: { text: "1 位、2 位、3 位和 4 位的每一种模式。每一列都是前一列的两倍：一次前面加 0，一次前面加 1，所以数量翻倍。", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 位", `${M.VALUES(n)} patterns`]) },
  reg: { text: `一个假设的计数器，固定为 ${M.REG.bits} 位：值是 0 到 ${M.REG.max}，不能更多。`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} 需要第五位。没有第五位，进位就丢失了，计数器读数为 0：溢出。`, facts: () => [[`${M.REG.max} + 1 需要`, `${M.toBin(M.REG.max + 1, 5)}（5 位）`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `有 ${M.FRAC.bits} 位小数位时，只能存储 ${M.FRAC.q} 的倍数，即这些刻度线。`, facts: () => [['step', M.FRAC.q], ["0 到 1 的值", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "我们想要存储的实数。", facts: s => [["真实值", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "位所能容纳的最接近的值。差距就是舍入误差。", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["舍入误差", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "模拟信号：它的值平滑变化，没有台阶。", facts: () => [['kind', 'analog']] },
  samples: { text: "样本：按固定间隔测量信号，每个值舍入到位数所允许的最接近的级别。阶梯就是数字近似。", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["每个样本的位数", P.b], ['levels', P.levels], ["总位数", P.total]]; } },
  scanner: { text: "采样器每隔一个间隔测量一次，步长固定。", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `信号的 1/${P.n}`]]; } },
  row: { text: `${R.before} 个像素，每个一字节（假设的）。同一种颜色的长连续段是冗余，压缩可以把它去掉。`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "每一段存为一个计数和一种颜色。解码时把每种颜色重复计数那么多次：与原来的一行完全相同。", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "一行中的像素；柱子的高度是该像素的亮度。", facts: () => [['pixels', L.v.length]] },
  orig: { text: "原始亮度，这里只作为灰色虚影留下来对比。压缩后的数据已经不再保存它们。", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "每一对只存一个平均值；解码时，一对中的两个像素都取这个平均值。", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["发生变化的像素", L.changed], ["最大的变化", L.maxErr]] },
  points: { text: `${C.n} 个假设的日子。红色的日子是 ${C.hot} °C 或更热，蓝色的日子更凉。`, facts: s => [["显示的天数", M.corrAt(M.U(s, 'corr')).k], ["炎热的日子", C.hotN]] },
  trend: { text: "趋势：冰淇淋越多，晒伤越多。这是相关，不是因果：高温同时推动了两者。", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "原始数据：照片的像素。", facts: () => [['pixels', Mt.w * Mt.h], ["像素数据", `${Mt.bytes} 字节（每个像素 3 字节）`]] },
  tag: { text: "关于这张照片的数据：它的名称、日期、大小和标签。编辑或删除它不会影响像素。", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["发生变化的像素", 0]] },
  table: { text: "在开放字段中键入的条目：同一个城市，拼写、缩写和大小写有好几种写法。", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["已清洗的行", `${n} of ${Cl.rows.length}`], ["清洗前的拼写", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "一个缺失的值（不完整）和一个不可能的值（无效）。清洗会标记它们，而不会编造一个值。", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `年龄“${r[1]}”：${Cl.flag(r)}`]) },
  sweep: { text: "清洗过程把每一种等价的拼写替换成一个标准的词。含义不变。", facts: () => [["被改写的条目", Cl.changed]] },
  pop: { text: "整个总体（假设的）。每个点是一个人；红色和蓝色是两种观点。", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "调查唯一能触及的人。不论其中有多少人回答，样本都来自同一个来源，所以偏差依然存在。", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["回答中红色的比例", n ? pc(M.biasShare(n)) : '—'], ["总体中红色的比例", pc(Bi.pop)]]; } },
  data: { text: "正在被过滤的列表。FOR EACH 按顺序访问其中的各项，从第一项到最后一项。", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "结果：只有使 n > 0 为 true 的那些项，保持原来的顺序。", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "循环变量：依次取 data 的每一项，是它的值的一个副本。", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "图表：每周一根柱子，随着程序读取每个值而画出。", facts: s => [["已画出的周数", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "目前见到的最大值。每个新值都与它比较，更大就取代它。", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total 累加每个值；most 保留最大的值。这是把许多值归结为一个值的两种方式。", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, F = M.FEA, P = M.PRINT, L = M.LASER;
const yes = b => (b ? "满足它" : "<b>不合格</b>");

export const PAGES = [
  {
    kicker: "第 2 章", title: "设计流程与原型制作", sub: "从设计任务书到经过测试的模型",
    body: `
      <p class="lede">没有哪位设计师第一次就能把产品做对。想法被画出来、做成模型、让真实的人测试、再修改，一遍又一遍，直到行得通。</p>
      <p>本章从头到尾跟着一件产品走：一个手机桌面支架。它的侧面轮廓是一个底座、一条倾斜的支臂和一道小小的挡边；手机斜靠在支臂上，底部抵着挡边。</p>
      <p>首先是设计师可以做的几种<b>原型</b>,从快速的草图到可工作的模型，再到计算机仿真。然后是把它们组织起来的<b>设计过程</b>:设计任务书、规格说明、构思、开发、测试和评价。最后是<b>建模</b>的技能：正投影图、等轴测图和爆炸图，以及能在几小时内把 CAD 文件变成实物的快速原型机(3D 打印机和激光切割机),可供<b>用户测试</b>。</p>`,
    cam: { target: [ST.stand, 2.6, 0], az: 30, el: 18, dist: 52 }, lit: 'stand', look: {}, scene: 'stand',
    fig: "一个手机支架",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "原型制作技术", sub: "从低保真到高保真",
    body: `
      <p class="lede"><b>原型</b>是设计的早期版本，在做出真正的产品之前，用来探索或检验一个想法。它的<b>保真度</b>是它与最终产品在外观、功能或两者上有多相像。</p>
      ${tbl(['technique', "它是什么", "适合"], [["<b>草图</b>", "手绘的 2D 或 3D 图，常带注释；用缩略图探索许多想法", "速度：几分钟就有想法，可以与任何人分享"], ["<b>CAD</b>", "计算机上的 2D 图纸和 3D 实体或曲面模型", "几何精确，容易修改，有可用于制造的文件"], ["<b>实物模型</b>", "卡纸、泡沫、黏土、木头或 3D 打印件，常按比例缩小", "手中的形状、尺寸和手感"], ["<b>实体模型(mock-up)</b>", "一个足尺模型，常常是一个空间或界面的，人们可以走进去或使用它", "与真实用户一起检查尺寸、够得着的范围和布局"]])}
      <p><b>低保真</b>原型(草图、卡纸)又快又便宜，所以许多想法都可以试了就扔，而且因为看起来没做完，用户会毫无顾忌地批评。<b>高保真</b>原型(做好的打印件、可工作的模型)花的时间和钱更多，但能测试细节：准确的角度、表面处理、铰链的咔嗒声。保真度通常随设计的发展而提高。</p>`,
    cam: { target: [ST.fidelity, 2.6, 0], az: 0, el: 16, dist: 80 }, lit: 'fidmark', look: {}, scene: 'fidelity',
    fig: "四个原型，保真度逐步提高",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "外观原型与功能原型", sub: "看起来像，用起来也像",
    body: `
      <p class="lede">原型通常一次回答一个问题:<i>它看起来会怎样?</i>或者<i>它能行吗?</i></p>
      <p><b>外观模型</b>(美学模型)看起来像产品，有它的颜色、表面处理、比例和品牌标识，但不能工作。它用来评判造型、收集用户的反应，以及在投产之前用于营销和拍照。<b>功能原型</b>(可工作的原型)像产品一样工作，常常看起来粗糙，用来测试机构、强度、人机工程和装配。一个只表明想法确实可行的早期功能模型叫<b>概念验证</b>。</p>
      <p>只有在开发快结束时，两者才合并为<b>预生产原型</b>,它既像产品又像产品一样工作，尽可能用真实的工艺制造。</p>
      <p>图中，一个涂了漆的支架模型放在一个卡纸原型旁边，卡纸原型的支臂在脚部用销钉固定。用户用自己的手机试 50° 到 80° 的角度；多数人偏好约 60° 到 70°,这成为规格说明中的一项要求。</p>`,
    cam: { target: [ST.looks, 2.4, 0], az: 18, el: 16, dist: 62 }, lit: 'hinge', look: {}, scene: 'looks',
    fig: "外观模型和功能原型",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "虚拟原型与有限元分析", sub: "测试一个尚不存在的设计",
    body: `
      <p class="lede"><b>虚拟原型</b>是经过模拟测试的 CAD 模型：零件能否装配、能否在运动中不发生干涉，数字人体模型如何够到控制装置，空气如何流过，以及零件在载荷下如何弯曲和受力。</p>
      <p><b>有限元分析</b>(FEA)把模型分成由小<b>单元</b>组成的网格，对每个单元求解它在设计者设定的载荷和支撑下如何变形。结果是应力和挠度的分布图，显示零件最先在哪里失效，这样就可以在那里增加材料，在没起作用的地方去掉材料。</p>
      <p><b>例子。</b>激光切割支架的支臂是两块 ${F.b / 2} mm 的亚克力板(合计 <i>b</i> = ${F.b} mm,深 <i>h</i> = ${F.h} mm),长 ${r0(F.L)} mm,固定在底座上。一次用力的敲击在它的顶部施加 ${F.F} N。弯曲应力在根部最大:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{M y}{I} = \frac{(${F.F})(${f(F.L, 1)})(${F.h / 2})}{${F.b}\times${F.h}^3/12} = ${f(F.sigma, 1)}\ \text{MPa}`)}</div>
      <p>与亚克力约 ${F.uts} MPa 的抗拉强度相比，安全系数是 ${f(F.fos, 1)}。末端的挠度为 <i>FL</i><sup>3</sup>/3<i>EI</i> = ${f(F.defl, 2)} mm(<i>E</i> = ${F.E / 1000} GPa)。图中的单元按应力着色：根部是红色，向末端逐渐消失。</p>
      <p>虚拟原型改起来又快又便宜，还能测试那些实际尝试起来太昂贵或太危险的事。但它们的好坏取决于输入的材料数据、载荷和支撑，所以结果要用实物测试来确认。</p>`,
    cam: { target: [ST.fea, -0.4, 0], az: 10, el: 14, dist: 40 }, lit: 'mesh', look: {}, scene: 'fea',
    fig: "一根划分了网格、受载的悬臂梁",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "设计流程", sub: "双钻石模型",
    body: `
      <p class="lede">设计过程有许多种画法，但大多在<b>发散</b>思维(向许多可能性展开)与<b>收敛</b>思维(收窄到最佳的一个)之间交替。<b>双钻石模型</b>(英国设计委员会,2005)把这一点画了两次。</p>
      ${tbl(['stage', 'thinking', "发生了什么"], [["<b>发现</b>", 'divergent', "研究问题和用户：观察、访谈、现有产品"], ["<b>定义</b>", 'convergent', "理清所得发现；写出设计任务书"], ["<b>开发</b>", 'divergent', "产生许多想法；画草图、做模型、做原型"], ["<b>交付</b>", 'convergent', "测试、改进并做出选择；做出最终方案"]])}
      <p>第一个钻石确保团队解决的是<i>正确的问题</i>;第二个确保它用<i>正确的方法</i>解决。</p>
      <p>这个过程是<b>迭代</b>的，不是单向的直线：最后阶段的测试常常把团队送回去重新开发，甚至发现问题并不是他们所想的那样。设计师经历的步骤(任务书 → 规格说明 → 构思 → 开发 → 测试 → 评价)都包含在其中，接下来的两页会逐一讲到。</p>`,
    cam: { target: [ST.diamond, 0, 0], az: 0, el: 4, dist: 60 }, lit: 'ideas', look: {}, scene: 'diamond',
    fig: "双钻石模型",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "设计任务书与规格", sub: "设计必须做到什么？",
    body: `
      <p class="lede"><b>设计任务书</b>是对问题的简短陈述：用户是谁、他们需要什么、使用情境，以及主要的限制。<b>设计规格说明</b>把它变成一份要求清单，每一项都<b>可测量</b>,这样任何设计都可以对照它来测试。</p>
      <p><b>任务书。</b>为在家学习的学生设计一个桌面支架，让手机以舒适的观看角度支撑着，用于视频通话。</p>
      ${tbl(['requirement', 'specification', "第一版设计", ''], M.SPEC.map(([a, b, c, ok]) => [a, b, c, yes(ok)]))}
      <p>“舒适的角度”无法测试；“与桌面成 60° 到 70°”就可以。好的规格说明涵盖功能、用户、人机工程、尺寸、材料、安全、成本、环境和制造。</p>
      <p><b>测试第一版设计。</b>厚度为 <i>t</i> 的手机靠在 θ = ${f(M.ARM.angle, 1)}° 的支臂上，需要底座上有 <i>t</i>/sin θ 的间隙，所以 ${M.GAP} mm 的间隙能放下的手机最厚为</p>
      <div class="eq">${tex(String.raw`t_{\max} = ${M.GAP}\sin ${f(M.ARM.angle, 1)}^\circ = ${f(M.MAXT, 1)}\ \text{mm}`)}</div>
      <p>这不满足 12 mm 的要求：带厚壳的手机会爬到挡边上去。把挡边向前移 ${M.GAP2 - M.GAP} mm,得到 ${M.GAP2} sin ${f(M.ARM.angle, 1)}° = ${f(M.MAXT2, 1)} mm,设计就改了。</p>`,
    cam: { target: [ST.spec, 2.6, 0], az: 12, el: 12, dist: 50 }, lit: 'testphone', look: {}, scene: 'spec',
    fig: "对照规格进行测试",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "创意、开发与评价", sub: "在多个概念之间做选择",
    body: `
      <p class="lede">写好规格说明后，团队尽可能多地产生想法，把有希望的想法加以开发，并依据证据而不是个人喜好在它们之间做出选择。</p>
      <p><b>构思</b>:头脑风暴、画缩略草图、SCAMPER(替代、合并、改造、修改、另作他用、去除、反转)、为每项功能列出各种选项的形态矩阵，以及研究现有产品。<b>开发</b>用更详细的图纸、模型和测试来完善选中的想法，确定材料、尺寸和如何制造。</p>
      <p><b>加权决策矩阵</b>把各个方案对照规格说明来比较。每项标准根据其重要性给一个权重；每个方案按满分 5 分打分；把加权后的分数相加:</p>
      ${tbl(['concept', ...M.CRIT.map(([c, w]) => `${c} (×${w})`), 'total'], M.CONCEPTS.map(([n, d, sc], j) => [`<b>${n}</b>: ${d}`, ...sc.map(String), `<b>${M.TOTALS[j]}</b>`]))}
      <p>以方案 A 为例:${M.CONCEPTS[0][2].map((s, i) => `${s}×${M.CRIT[i][1]}`).join(' + ')} = ${M.MAXTOTAL} 中的 ${M.TOTALS[0]}。${M.CONCEPTS[M.BEST][0]} 胜出，但优势很小：改变一个权重就可能改变答案，所以矩阵是支持决策，而不是替人做决定。</p>
      <p><b>评价</b>对照规格说明的每一点来评判最终设计，依据测试和用户的证据，并指出接下来应该改进什么。</p>`,
    cam: { target: [ST.matrix - 0.6, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'winner', look: {}, scene: 'matrix',
    fig: "加权决策矩阵",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "正投影与等轴测图", sub: "可以据此制作的图纸",
    body: `
      <p class="lede"><b>正投影</b>图把物体表示为一组平面视图，每个视图都正对着一个面，所以每个尺寸都能以真实长度表示出来。</p>
      <p>想象物体在一个玻璃盒子里。正对每个面看过去，就把它的轮廓投影到玻璃上:<b>正视图</b>(前立面)、<b>俯视图</b>(顶视图)和<b>侧视图</b>(侧立面)。盒子被展开到纸上。在<b>第一角投影</b>(欧洲和世界大部分地区使用)中，物体位于观察者与各投影面之间，所以俯视图放在正视图下方，从左边看的视图放在右边(图中把每个视图投影到物体后面的平面上);在<b>第三角投影</b>(美国)中，投影面在中间，所以俯视图放在上方。图纸上的一个符号会说明用的是哪一种。</p>
      <p>惯例：隐藏的边用虚线，中心线用点画线，尺寸以毫米为单位，图纸有带比例的标题栏。</p>
      <p><b>等轴测</b>图是单一的立体视图：竖直的棱保持竖直，另外两条轴与水平线成 30° 画出，三个方向上的长度都是真实的。它一眼就能显示形状，但会把圆画成椭圆，而且更难标注尺寸。<b>透视</b>图看起来更自然，线条相交于灭点，但没有一个长度是真实的。</p>`,
    cam: { target: [ST.ortho - 1, -0.5, 0], az: 34, el: 24, dist: 58 }, lit: 'views', look: {}, scene: 'ortho',
    fig: "投影到玻璃盒上的视图",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "爆炸图", sub: "零件如何装配在一起",
    body: `
      <p class="lede"><b>爆炸图</b>把一个装配体画成各零件沿着它们装配的方向被拉开，这样每个零件和它所在的位置一眼就能看到。</p>
      <p>零件沿着直的<b>中心线</b>(细点画线)移动，中心线显示回到原位的路径；每个零件通常用<b>气球标号</b>编号，与<b>零件清单</b>(物料清单)对应，清单给出名称、数量和材料。爆炸图出现在装配说明书、维修手册和平板包装家具上。</p>
      <p>图中把支架的平板包装版本炸开：两块激光切割的 ${M.LASER.sheet} mm 亚克力侧板、三根压入侧板孔中的铝横杆，以及四个橡胶脚。</p>
      ${tbl(['part', 'quantity', 'material'], [["侧板", 2, `${M.LASER.sheet} mm 亚克力`], ['crossbar', 3, "铝管"], ['foot', 4, 'rubber']])}
      <p>CAD 软件可以直接从装配模型生成爆炸图，还能为说明书制作装配顺序的动画，或检查每个零件是否真的能到达它的位置。</p>`,
    cam: { target: [ST.explode, 2.4, 0], az: 40, el: 22, dist: 50 }, lit: 'sideL', look: {}, scene: 'explode',
    fig: "一张爆炸图",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "3D 打印", sub: "通过添加材料进行快速原型制作",
    body: `
      <p class="lede"><b>快速原型</b>直接由 CAD 文件做出实物模型，只需几小时，而不是生产零件的工装所需的几周。<b>3D 打印</b>(增材制造)一层一层地把零件堆出来。</p>
      <p>CAD 模型被导出(例如成为 STL 网格),并被<b>切片</b>成薄薄的水平层。最常见的<b>熔融沉积成型</b>(FDM)用喷嘴熔化塑料丝(PLA、ABS、PETG),画出每一层的轮廓和填充；然后打印平台或喷嘴上移一层。<b>立体光固化</b>(SLA)用光固化液态树脂，细节精细;<b>选择性激光烧结</b>(SLS)熔合粉末，不需要支撑。</p>
      <p><b>例子。</b>用 PLA 实心打印支架，侧躺放置，使 ${M.WIDTH} mm 的宽度成为打印高度:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{layers} &= \frac{${M.WIDTH}\ \text{mm}}{${P.layer}\ \text{mm}} = ${P.layers}\\ V &= ${M.AREA}\ \text{mm}^2\times${M.WIDTH}\ \text{mm} = ${M.VOLUME}\ \text{mm}^3\\ t &= \frac{${M.VOLUME}}{${P.flow}\ \text{mm}^3/\text{s}} = ${P.time}\ \text{s} \approx ${f(P.time / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>它的质量是 ${M.VOLUME} mm<sup>3</sup> × ${M.PLA * 1000} g/cm<sup>3</sup> = ${f(M.MASS, 0)} g。改用稀疏填充而不是实心打印，时间和质量都能减少。平放时不需要支撑，但这样层就横穿支臂，而那里层间的结合最弱：打印方向是在时间、支撑、表面和强度之间的权衡。</p>
      <p>优点：形状复杂、不需要工装、单件便宜。局限：每个零件很慢、有可见的层纹、比模塑件弱。</p>`,
    cam: { target: [ST.print, 1.6, 0], az: 24, el: 64, dist: 40 }, lit: 'nozzle', look: {}, scene: 'print',
    fig: "逐层打印",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "激光切割", sub: "由板材进行快速原型制作",
    body: `
      <p class="lede"><b>激光切割机</b>按 2D 矢量图(例如 DXF 或 SVG 文件),用聚焦的光束沿一条窄线熔化、烧蚀或汽化板材：亚克力、胶合板、MDF、卡纸、织物。它是<b>减材</b>的：零件从板上被切下来。</p>
      <p>线条可以被<b>切</b>透、<b>划</b>痕，或者用较低的功率<b>雕刻</b>。平面零件用榫舌和槽口、指接榫或活动铰链(一种让板材能弯曲的切口图案)拼成 3D 形状。</p>
      <p>光束去掉一条窄带，即<b>切缝</b>,这里约 ${L.kerf} mm。对于必须紧密配合的零件，图中的线条要偏移切缝的一半，即 ${L.kerf / 2} mm,这样做出的零件才是真实尺寸。</p>
      <p><b>例子。</b>一块侧板的轮廓长 ${f(M.PERIM, 0)} mm。以 ${L.speed} mm/s 的速度切 ${L.sheet} mm 的亚克力:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(M.PERIM, 1)}\ \text{mm}}{${L.speed}\ \text{mm/s}} = ${f(L.time, 1)}\ \text{s}`)}</div>
      <p>优点：平面零件又快、又精确、又便宜；亚克力的边缘切出来是抛光的。局限：只能用平板材料，有些材料会产生有毒烟气(绝不能切 PVC),厚的或反光的金属需要工业机器。</p>`,
    cam: { target: [ST.laser, 0.8, 0], az: 20, el: 52, dist: 40 }, lit: 'laser', look: {}, scene: 'laser',
    fig: "切割一块侧板",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "用户测试与试用", sub: "真实的人，真实的任务",
    body: `
      <p class="lede">原型只有在它所面向的人使用之后才算得到验证。<b>用户测试</b>请有代表性的用户用原型完成设定的任务，设计师在旁观察和测量。</p>
      <p>典型的度量：每位用户是否完成任务(<b>成功率</b>)、花了多长时间、犯了多少错误，以及用户有多满意(事后用评分量表或访谈)。用户一边做一边“出声思考”,设计师就能听到原因。<b>用户试用</b>则更进一步：用户把产品带到它真实的使用情境中，用几天或几周，并报告它如何融入自己的生活。不带用户的<b>性能测试</b>(跌落测试、载荷测试)和<b>专家评估</b>检查用户无法检查的东西。</p>
      <p><b>例子。</b>六位用户(假想)把带厚壳的手机放到支架上。用时:${M.TRIAL.map(([n, t]) => `${n} ${t === null ? "放弃" : `${t} s`}`).join(', ')}。成功率 ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%;成功者的平均用时 (${M.DONE.map(t => t[1]).join(' + ')})/${M.DONE.length} = ${f(M.MEANT, 1)} s。P6 放弃了，因为厚壳放不过挡边：这和规格说明测试发现的是同一个缺陷，现在得到了用户的证实。</p>
      <p>在人身上做测试，只有在知情同意、有权随时停止、结果匿名、且没有伤害风险时才合乎伦理。</p>`,
    cam: { target: [ST.testing, 4.6, 0], az: 0, el: 6, dist: 56 }, lit: 'times', look: {}, scene: 'testing',
    fig: "六位用户测试支架",
  },
];

export const PLATES = {
  stand: { text: "手机支架：一个底座、一条倾斜的支臂和一道挡边，拉伸出 70 mm 宽。", facts: () => [["支臂角度", `${f(M.ARM.angle, 1)}°`], ['height', `${M.HEIGHT} mm`], ['footprint', `${M.SIDE[1][0]} × ${M.WIDTH} mm`]] },
  phone: { text: "一部手机，斜靠在支臂上，底部抵着挡边。", facts: () => [['size', `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm`]] },
  sketch: { text: "草图：用铅笔画的轮廓。保真度最低，也最快。", facts: () => [['fidelity', 'low']] },
  mockup: { text: "卡纸模型：两块卡纸侧板和三条卡纸条。可以用真实的手机来判断尺寸和比例。", facts: () => [['fidelity', 'low']] },
  foam: { text: "泡沫模型：真实的造型，雕刻而成，没有细节。", facts: () => [['fidelity', 'medium']] },
  printed: { text: "PLA 的 3D 打印件：真实的几何形状，材料也接近真实。", facts: () => [['fidelity', 'high']] },
  fidmark: { text: "聚焦的原型，从低保真到高保真。", facts: s => [['now', ['sketch', "纸板样模", "泡沫模型", "3D 打印件"][M.cycle(s, 'fidelity', 4).k]]] },
  appearance: { text: "外观模型：像产品一样涂漆和做表面处理，带一部假手机。它不能工作。", facts: () => [] },
  functional: { text: "卡纸的功能原型：粗糙，但它的支臂可以动，所以能测试角度。", facts: () => [] },
  hinge: { text: "支臂，在脚部用销钉固定，用户可以设定任意角度。", facts: s => [['angle', `${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°`]] },
  fixed: { text: "固定支承：支臂的根部，按刚性建模。", facts: () => [] },
  mesh: { text: `支臂被划分成 ${F.n} 个单元的网格，每个单元按它的弯曲应力着色。挠度放大到真实的 12 倍绘制。`, facts: () => [["最大 σ", `${f(F.sigma, 1)} MPa`], ["安全系数", f(F.fos, 1)], ["末端挠度", `${f(F.defl, 2)} mm`]] },
  load: { text: "载荷：对支臂顶部的一次用力敲击。", facts: () => [['F', `${F.F} N`], ["根部弯矩", `${r0(F.M)} N mm`]] },
  diamonds: { text: "双钻石模型：发现、定义、开发、交付。", facts: () => [] },
  ideas: { text: "团队的选项：发散时很多，收敛时很少。", facts: s => { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')); return [['stage', ["发现", "定义", "开发", "交付"][Math.min(3, Math.floor(x * 4))]]]; } },
  specstand: { text: "第一版设计，按规格制作。", facts: () => [['angle', `${f(M.ARM.angle, 1)}°`], ['gap', `${M.GAP} mm`]] },
  testphone: { text: "厚度从 6 mm 到 13 mm 的手机依次试用。超过间隙的极限，手机就爬到挡边上。", facts: s => { const t = M.phoneT(M.U(s, 'spec')); return [['thickness', `${f(t, 1)} mm`], ['fits', t <= M.MAXT ? 'yes' : 'no']]; } },
  gap: { text: "底座上支臂与挡边之间的间隙。", facts: () => [['gap', `${M.GAP} mm`], ["最厚的手机", `${f(M.MAXT, 1)} mm`]] },
  ...Object.fromEntries(M.CRIT.map(([c, w], i) => [`crit_${c}`, { text: `${c[0].toUpperCase() + c.slice(1)},权重 ×${w}:每个方案满分 5 分的得分乘以权重。`, facts: () => M.CONCEPTS.map(([n, , sc]) => [n, `${sc[i]} × ${w} = ${sc[i] * w}`]) }])),
  winner: { text: "加权总分最高的方案。", facts: () => M.CONCEPTS.map(([n], j) => [n, `${M.TOTALS[j]} / ${M.MAXTOTAL}`]) },
  solid: { text: "支架，在一个想象的玻璃盒子里。", facts: () => [] },
  planes: { text: "玻璃盒子的三个面：前面、水平面和端面。", facts: () => [] },
  views: { text: "每个视图是物体沿一个方向被压平的结果：正视图、俯视图和侧视图(第一角)。", facts: () => [] },
  sideL: { text: "一块侧板，由亚克力激光切割而成。", facts: () => [['material', `${M.LASER.sheet} mm 亚克力`], ['quantity', '2']] },
  sideR: { text: "另一块侧板。", facts: () => [] },
  bars: { text: "三根横杆，压入两块侧板的孔中。", facts: () => [['quantity', '3']] },
  feet: { text: "侧板下面的橡胶脚垫。", facts: () => [['quantity', '4']] },
  centre: { text: "中心线：零件回到原位所走的路径。", facts: () => [] },
  printer: { text: "FDM 打印机：一个打印平台，和一个带着打印头的龙门架。", facts: () => [["层高", `${P.layer} mm`]] },
  part: { text: `侧躺着打印的支架：共 ${P.layers} 层，已画出 ${M.SHOWN} 层。`, facts: s => [['progress', `${r0(100 * M.smooth(0.03, 0.85, M.U(s, 'print')))}%`], ['volume', `${M.VOLUME} mm³`], ["时间，实心", `${f(P.time / 3600, 1)} h`]] },
  nozzle: { text: "喷嘴描出每一层的轮廓，然后填充它。", facts: () => [['flow', `${P.flow} mm³/s`]] },
  sheet: { text: "切割机台面上的一张亚克力板。", facts: () => [['thickness', `${L.sheet} mm`]] },
  cut: { text: "切割线，以及从板材上切下来的侧板。", facts: s => [["已切割的部分", `${r0(M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')))} / ${r0(M.PERIM)} mm`], ['kerf', `${L.kerf} mm`]] },
  laser: { text: "激光头和它的光束，聚焦在板材表面。", facts: () => [['speed', `${L.speed} mm/s`], ['time', `${f(L.time, 1)} s`]] },
  users: { text: "六位测试用户(假设)。", facts: () => [] },
  times: { text: "每位用户安装支架的用时。红色：放弃了。", facts: () => [["成功率", `${f(M.SUCCESS, 0)}%`], ["平均用时", `${f(M.MEANT, 1)} s`]] },
};

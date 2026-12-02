// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>原则</th><th>是什么</th><th>在3D中如何体现</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>小样</th><th>×${K}</th><th>倍数</th></tr><tr><td>高</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>表面积</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>体积、重量</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "第 2 章", title: "3D设计原则", sub: "统一、节奏、平衡、尺度与层次",
    body: `
      <p class="lede">要素是雕塑的构成材料：线、面、形体、体块、空间。原则是这些部分的安排方式，而观者真正有反应的，正是这种安排。</p>
      <p>图中，同样的${M.COMPOSE.parts}个形体先散落在底座上，然后聚成一组构成：${M.COMPOSE.cubes}个立方体排成一排（重复），一块面板横搭其上，远端有一个球（平衡），还有一根最先吸引视线的红色高柱（强调）。什么都没有添加。变的只是安排。</p>
      <p>CED把要素和原则列在同一份清单里，作为3D作品集所展示的技能：</p>
      ${q(`3D技能：运用三维要素和原则——${M.CED_LIST}`, 'CED')}
      <p>分号后的十三项是原则，本章一项一项讲：统一与变化、节奏与重复、运动、比例、尺度、平衡（视觉的和物理的）、强调与对比、连接、并置和层次。</p>
      <p>它们是计分的。在Sustained Investigation中，D行（2D/3D/绘画技能）占该部分的${pc(M.ROW_D.weight)}，在Selected Works中，标准B要求3D技能的视觉佐证。没有关于词汇的笔试：证据在作品和作品的照片里。</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "同样的形体，经过安排",
  },
  {
    kicker: '2.1', title: "统一与变化", sub: "一个整体，因差异而生动",
    body: `
      <p class="lede"><b>统一</b>是各部分属于同一件作品的感觉。<b>变化</b>是让作品保持有趣的差异。它们互相拉扯，而强的作品能同时拥有两者。</p>
      <p>图中让网格上的${M.UNITY.n}个单元走一个循环，经过三种状态：</p>
      <ul>
        <li><b>有统一而无变化：</b>九个完全相同的方块。整齐，却乏味：眼睛一下子就看完，然后离开。</li>
        <li><b>统一中有变化：</b>高度变了，单元也转了，其中一个（红色）转得最远，但它们保持着网格、材料和共同的蓝色顶盖。是顶盖把它们系在一起。</li>
        <li><b>有变化而无统一：</b>单元散开，顶盖滑落。什么也不共有，所以没有什么能把它们聚在一起。</li>
      </ul>
      <p>在3D中建立统一的方法：全程用一种材料或表面处理、重复的形体或模块、一致的接合方式、共同的颜色、网格或轴线。增加变化的方法：改变其中之一的大小、角度、间距、形体、肌理或颜色，同时保持其他不变。</p>
      <p>在工作室里：如果作品感觉乏味，就改变部分单元的某一个属性。如果感觉混乱，就让各部分多共有一样东西。</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "九个单元：相同、有变化、散开",
  },
  {
    kicker: '2.2', title: "节奏与重复", sub: "单元、间隔，以及它们之间的节拍",
    body: `
      <p class="lede"><b>重复</b>是再次使用同一要素。<b>节奏</b>是重复对时间的作用：眼睛从一个单元移到下一个，会感到由间隔决定的一拍。</p>
      <p>图中，${M.FINS}片鳍板立在一块厚板上。红色鳍板是节拍，像你的眼睛那样沿着这一排移动；地上的蓝色条是间隔。同样的鳍板构成三种节奏：</p>
      <ul>
        <li><b>规则：</b>${M.RHYTHMS[0].text}。平静而稳定，像柱廊或栅栏。</li>
        <li><b>交替：</b>${M.RHYTHMS[1].text}：一片高的鳍板，接着一片矮的，间隔短，再来一片长的。</li>
        <li><b>渐进：</b>${M.RHYTHMS[2].text}，从${f1(M.RHYTHMS[2].h(0))}到${f1(M.RHYTHMS[2].h(M.FINS - 1))}个单位高，间隔也在变宽。节拍加快或层层推进，把视线引向一个方向。</li>
      </ul>
      <p>在3D中，间隔是真实的空空间，所以节奏不仅关乎单元，也同样关乎单元之间的虚空间。走过一排形体时，观者在时间中也感受到节奏。</p>
      <p>重复也是一种工作方法：用同一个模具翻出的模块、全程使用的同一种接合、一条弯出五十种样子的带材。它能低成本地建立统一，而其中的变化则成为趣味所在。</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "十二片鳍板，三种节奏",
  },
  {
    kicker: '2.3', title: "动势", sub: "实际肌理与暗示肌理",
    body: `
      <p class="lede">雕塑有两种运动方式：作品本身可以动，或者它可以让观者的眼睛动。</p>
      <ul>
        <li><b>实际运动：</b>各部分实际在动，由空气、水、马达、观者的触碰或重力驱动。会动的作品称为<b>动态</b>作品。图中，红色叶片在轴上转动，每${M.VANE_T}秒转一圈。</li>
        <li><b>暗示运动：</b>作品是静止的，但它的线、边和序列引导视线沿一条路径前进。图中，蓝色螺旋坡道绕着柱子盘旋${M.SPIRAL.turns}圈；蓝点是你的眼睛在爬升。</li>
      </ul>
      <p>暗示运动来自斜线和曲线（比垂直线和水平线更强），来自逐步变化的一系列形体（渐进节奏），来自倾斜或像是被定格在动作中途的形体，也来自螺旋或缠绕的路径，使观者必须绕着走才能跟随它。</p>
      <p>3D中的运动总是包括观者自己的运动：圆雕要靠走动来看，每一步都改变所见。这也是3D的Selected Works要求每件作品提供两个角度的原因之一。</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "会转的叶片，引导视线的螺旋",
  },
  {
    kicker: '2.4', title: "比例", sub: "各部分相互之间以及与整体的度量关系",
    body: `
      <p class="lede"><b>比例</b>是作品内部各尺寸之间的关系：一个部分的高与宽之比、头与身体之比、底座与其所承载之物之比。</p>
      <p>图中，一个红色方块保持宽度不变（记为1），而它的高度依次经过四种比值，旁边是一个同样宽的蓝色立方体：</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>：高是宽的${f2(r.r)}倍。</li>`).join('')}
      </ul>
      <p>同一个方块在每个比值下读起来都不同：立方体稳定而静止；高度是宽度两倍的方块挺立起来；三倍高就成了细长的柱子。<b>黄金比例</b>(1 + √5) ÷ 2 ≈ ${f2(M.PHI)}是设计师长期使用并争论的一种比例；它是一种选择，不是定律。</p>
      <p>在3D中，比例有三个维度：一个形体可以从正面看又高又细，从侧面看却很宽。要从不止一个角度检查比例。</p>
      <p>夸张或扭曲的比例也是一种手段：放大某一部分（手、把手、底座）就让它成为主角。</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "一个宽度，四种高度",
  },
  {
    kicker: '2.5', title: "秤", sub: "相对于人体的大小，以及平方-立方定律",
    body: `
      <p class="lede"><b>尺度</b>是相对于别的东西的大小，对雕塑来说，这个别的东西通常就是人体。比例在作品内部；尺度是作品与观者之间的关系。</p>
      <p>你握在手里的作品、你站在旁边的作品、你从下面走过的作品，即使比例相同，也是不同的体验。图中，一位${M.HUMAN} m高的观者站在作品旁边。</p>
      <p><b>从小样到纪念碑。</b><b>小样</b>（maquette）是计划中作品的小模型。放大它时，各尺寸被不等地放大：长度乘以放大倍数<i>k</i>，表面积乘以<i>k</i>²，体积（以及同样材料的重量）乘以<i>k</i>³。这就是<b>平方-立方定律</b>。图中把一个虚构的${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm、重${Q.kg} kg的实心小样放大×${K}：</p>
      ${scaleTable}
      <p>所以高${K}倍，要打磨、上色或做铜锈的表面积就多${K * K}倍，要承重的重量就是${n0(K ** 3)}倍。能撑住小样的细腿撑不住纪念碑：重量增加${n0(K ** 3)}倍，而起支撑作用的腿的横截面只增加${K * K}倍。大型作品要做成空心的、做在骨架上，或重新设计结构，而不是简单地放大。</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "放大×10的小样",
  },
  {
    kicker: '2.6', title: "视觉平衡", sub: "对称、不对称和放射",
    body: `
      <p class="lede"><b>平衡</b>是各部分之间均衡的感觉：没有哪一边看上去更重。在3D中它既是视觉的也是物理的；这一页讲视觉的一种。</p>
      <p>图中，同样的七个形体围绕一条蓝色轴线重新排列：</p>
      <ul>
        <li><b>对称</b>（规整）平衡：${M.BAL[0].text}。稳定、平静、规整。</li>
        <li><b>不对称</b>（不规整）平衡：${M.BAL[1].text}。这里，大的红色形体靠近一侧的轴线，几个小形体在另一侧离得更远：靠近中心的大重量与远离中心的小重量相平衡，就像跷跷板。</li>
        <li><b>放射</b>平衡：${M.BAL[2].text}，像辐条或花瓣。圆雕从许多面看都一样。</li>
      </ul>
      <p><b>视觉重量</b>不只取决于大小。一个部分如果更暗、色彩更饱和、更致密、肌理更多、更复杂或更孤立，就显得更重。一个小的红色形体可以平衡一个大的浅色形体。</p>
      <p>雕塑从每一面看都有平衡。转动作品（或绕着它走），检查每一个视角。</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "七个形体，三种平衡",
  },
  {
    kicker: '2.7', title: "物理平衡：活动雕塑", sub: "两侧的重量乘以距离",
    body: `
      <p class="lede">悬挂的雕塑在一侧重量的转动效果等于另一侧的转动效果时达到平衡。每个转动效果（<b>力矩</b>）等于重量 × 到悬挂点的距离。</p>
      <p>图中（虚构的重量），一个蓝色的${MB.m1} g重物挂在支点左边${MB.d1} cm处。红色的${MB.m2} g重物起初在右边${MB.from} cm处，然后向外滑动：</p>
      <ul>
        <li>左边：${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm；</li>
        <li>右边在${MB.from} cm处：${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm，太小，横梁向左倾；</li>
        <li>右边在${n0(M.MOB_BAL)} cm处：${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm，横梁挂平。</li>
      </ul>
      <p>规则：<i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂，所以平衡点是<i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂。轻的部分必须离得更远；轻三倍的部分要离得远三倍。有多层的活动雕塑要自下而上取得平衡：每根下面的横梁连同挂在它上面的一切，成为上一根横梁上的一个重物。</p>
      <p>物理平衡也是把不对称平衡变成现实：图中的活动雕塑是不对称的，却是平的。</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "力矩相等，横梁挂平",
  },
  {
    kicker: '2.8', title: "重心在底座之上", sub: "为什么站立的作品能立住，或会倾倒",
    body: `
      <p class="lede">独立站立的雕塑，只要它的<b>重心</b>（可以认为整个重量作用于此的那个点）在底座之上，就能立住。一旦越过底座的边缘，作品就会倾倒。</p>
      <p>图中（虚构的质量），一根${T.post} kg的立柱立在宽${2 * T.edge} cm的底座上，居于底座中央。一条红色的臂，每cm重${T.perCm} kg，从顶部向右生长。蓝点是重心，一条铅垂线垂到地面。它到中心线的距离是各部分位置按质量加权的平均值：</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>臂长${T.from} cm：<i>x</i> = ${comAt(T.from)} cm，远在${T.edge} cm的边缘以内；</li>
        <li>臂长${n0(MIDL)} cm：<i>x</i> = ${comAt(MIDL)} cm，仍然站得住；</li>
        <li>臂长${n0(M.TIP_L)} cm：<i>x</i> = ${comAt(M.TIP_L)} cm，正好在边缘上方。再长一点就倾倒。</li>
      </ul>
      <p>工作室里的补救办法，都是把重心移回底座上方，或加宽它下面的底座：更宽或更重的底座、对侧的配重、下重上轻的材料，或者拧在地面上的隐藏锚固件。</p>
      <p>看似不可能的悬臂是强烈的视觉效果，恰恰因为观者能感觉到重量在哪里。</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "重心到达边缘",
  },
  {
    kicker: '2.9', title: "强调与对比", sub: "焦点，以及什么造就了它",
    body: `
      <p class="lede"><b>强调</b>让某一部分居主导：即眼睛最先去看的焦点。<b>对比</b>是各部分之间强烈的差异，也是制造强调的常用方法。</p>
      <p>图中，${M.FIELD.n * M.FIELD.n}个完全相同的立方体让眼睛无处可停。然后一个立方体发生变化，一次一种对比：</p>
      <ul>
        <li><b>色彩</b>：它变红，立刻就成为焦点；</li>
        <li><b>大小</b>：它放大×${M.SIZE_K}；</li>
        <li><b>形体</b>：它在立方体中变成一个球。</li>
      </ul>
      <p>每增加一种对比，强调就更强。3D中的其他对比：明度（明与暗）、肌理（抛光与粗糙）、材料（玻璃与石头）、不透明度与透明度、体块与空洞、静与动。位置也能制造强调：最高、最居中或最孤立的部分会吸引眼睛。</p>
      <p>一个焦点是清楚的；几个相互竞争的焦点会相互抵消。先决定观者应该最先看到什么，再让其余一切为它服务。</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "二十五个立方体中的一个",
  },
  {
    kicker: '2.10', title: "连接", sub: "各部分如何接合与关联",
    body: `
      <p class="lede"><b>连接</b>是作品各部分如何相互接合或关联：物理上，是它们相遇的地方；视觉上，是眼睛把它们联系起来的地方。</p>
      <p>图中，一根杆和一个蓝色方块依次以四种方式相关；红色标出连接：</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>每一种说的都不一样。边缘对齐的空隙，紧张而轻盈；接触是一次相遇；相互穿插使两个形体合而为一；桥则增加了第三个要素，它本身就能承载意义。</p>
      <p>接合处是作品的一部分。看得见的焊缝、绑扎、销或槽，是观者能读到的决定；隐藏的接合则让各部分看起来像长在一起。评分标准给一个相关的概念打分，‘Visual Relationships: connections between the visual components included in a student’s works of art and design’（CED，评分标准术语），最强的情形他们称为综合。</p>
      <p>接合处实际如何做（插槽、榫舌、搭接、销、胶、焊接）见第3章。</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "对齐、接触、相互穿插、架桥",
  },
  {
    kicker: '2.11', title: "并置", sub: "不相似的东西，并排放着",
    body: `
      <p class="lede"><b>并置</b>是把不同的东西放在一起，让差异本身成为主题。每一个都让另一个更显眼。</p>
      <p>图中，一个红色立方体依次站在下列东西旁边：</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>两个立方体彼此没什么可说。一个立方体放在柔软的体块旁边，让立方体显得更硬，体块显得更软。把立方体变小，体块就比实际显得更大。</p>
      <p>3D作品中常见的并置：几何与有机、粗糙与抛光、重与轻、天然与人造、旧与新、现成物与自制物、硬形体里的软材料。并置与对比的区别在强调：对比让一个部分突出；并置让两样东西对话，意义来自这一配对。</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "什么站在什么旁边",
  },
  {
    kicker: '2.12', title: "层次", sub: "重要性的次序",
    body: `
      <p class="lede"><b>层次</b>给各部分排名：观者先看到哪个、第二个看哪个、最后看哪个。强调选出一个焦点；层次则给一切排序。</p>
      <p>图中，三个层级按眼睛读取的顺序升起：</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>层次的手段就是其他原则：尺度（越大排名越高）、位置（更高、居中、垫在台阶上、更靠前）、对比（红色形体）、孤立，以及细节（做得最细的部分排名最高）。主导形体下的台阶，作用就像一个小底座：把东西抬高，是在说它重要。</p>
      <p>检查作品的层次，可以问同学他们先看哪里、第二看哪里、第三看哪里。如果答案不是你预期的顺序，就改变各部分的大小、位置或对比。</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "主导、次主导、从属",
  },
  {
    kicker: '2.13', title: "十三条原则，作为佐证", sub: "D行和标准B看什么",
    body: `
      <p class="lede">原则是做决定用的词汇。作品集给这些决定评分，依据是作品中的视觉佐证。</p>
      ${sumTable}
      ${q("Making work that shows visual evidence of skills is a goal of the AP 2-D Art and Design, AP 3-D Art and Design, and AP Drawing portfolios.", 'CED')}
      <p>Sustained Investigation的D行占该部分的${pc(M.ROW_D.weight)}，使用以下判定规则：</p>
      ${q("Does the visual evidence include some works with good (proficient) skills? If no, award 1 point. If yes, move to criteria for score point 2. Does the visual evidence include some works with advanced (highly developed) skills? If no, award 2 points. If yes, move to criteria for score point 3. Does the visual evidence across all works include a range of good to advanced skills? If no, award 2 points. If yes, award 3 points.", "CED，Sustained Investigation评分标准，D行")}
      <p>图依次点亮每一条原则。在工作室里，挑几条有意在每件作品中加以强化，并拍摄作品，让证据能被看到。</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "十三条原则",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "底座：作品所立的地面，也是作品展示的一部分。", facts: () => [["底座上的形体", `${M.COMPOSE.parts}`]] },
  col: { text: "圆柱：最高，红色，在一端。同时靠大小、颜色和位置形成强调。", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "三个相等的立方体，间距相等：重复，规则节奏。", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "一块面板横搭在立方体上，托着球：构成的平衡。", facts: () => [['principle', 'balance']] },
  ball: { text: "球：直线形体中的一个圆形体，也是面板末端的一个重物。", facts: () => [['principle', "平衡，对比"]] },
  units: { text: "一个网格上的九个单元。它们的高度和角度各不相同；网格让它们聚在一起，直到网格被打破。", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "变化最大的单元：最高、转得最多。变化在这里最强。", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))}（底座${f1(M.UNITY.base)}）`]] },
  caps: { text: "共同的顶盖：每个单元都有的一个要素。只要它还在，有变化的单元仍然读作一件作品。", facts: s => [['now', unity(s)]] },
  fins: { text: "十二片鳍板：一个单元的重复。它们的高度和间隔决定节奏。", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "节拍：眼睛沿这一排移动时所在的位置。", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "间隔：单元之间的空空间，和鳍板一样是节奏的一部分。", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["第一个间隙", f2(l[1].x - l[0].x)], ["最后一个间隙", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `叶片：实际运动。动态作品实际在动，这里是每${M.VANE_T}秒转一圈。`, facts: () => [["转一圈", `${M.VANE_T} s`], ['kind', "实际（动态）"]] },
  spiral: { text: "螺旋坡道：暗示运动。没有东西在动，但曲线把眼睛带向上方并绕行。", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "方块：一个宽度，四种高度。比例是比值，不是大小。", facts: s => [["高 : 宽", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "同样宽度的立方体：1 : 1的参照。", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "放大后的小样。长度按k增长，表面积按k²，体积和重量按k³。", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `小样：一个虚构的实心习作，${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm。`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "一位观者：衡量每件作品的那个人体。", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "六个较小的形体，围绕轴线重新排列。", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "最大的形体：看上去最重的部分，其他部分与它平衡。", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "平衡轴线：视觉重量围绕它取得平衡的那条线。", facts: () => [['kinds', "对称、不对称、放射"]] },
  beam: { text: "横梁挂在一个支点上。两侧力矩相等时它是平的。", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `固定的重物，虚构的${MB.m1} g，在${MB.d1} cm处。`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "滑动的重物：更轻，所以必须挂得更远。", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["平衡在", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "立柱和它的底座。底座边缘是重心不得越过的界限。", facts: () => [['post', `${T.post} kg`], ["底座边缘", `离中心${T.edge} cm`]] },
  arm: { text: "臂，向外生长，带着重心一同移动。", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "重心及其铅垂线。在底座之上，作品站得住；越过边缘，它倾倒。", facts: s => [["离中心", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["越过而倾倒", `臂长${n0(M.TIP_L)} cm`]] },
  field: { text: "场景：相同的立方体，没有对比，没有焦点。", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "焦点：唯一不同的那个立方体，先是色彩，然后是大小，再是形体。", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "杆：向方块移动的部分。", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "方块：第二个部分。", facts: () => [["关联的方式", `${M.JOINS.length}`]] },
  joint: { text: "连接：部分接触或相互穿插处的接缝，架桥相连处的跨度。", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "立方体：几何形体。放在有机体块旁边，它显得更硬、更精确。", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "有机体块：不规则、圆润，是立方体的对立面。", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "主导形体：最大、被抬高、居中、红色。最先被看到。", facts: () => [['level', "第1层 / 共3层"]] },
  subdominant: { text: "次主导形体：中等大小，在主导形体旁边。第二个被看到。", facts: () => [['level', "3 层中的第 2 层"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "从属形体：小、低、在边缘。最后被看到。", facts: () => [['level', "第3层 / 共3层"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "CED顺序的十三条原则。", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "此刻被点亮的原则。", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["它是什么", p.gloss], ["在3D中", p.how]]; } },
};

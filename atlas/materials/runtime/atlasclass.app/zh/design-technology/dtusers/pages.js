// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.STAT, P = M.POP, R = M.RAMP, B = M.BODYMM;
const th = p => `${p}<sup>分位</sup>`;

export const PAGES = [
  {
    kicker: "第1章", title: "以人为本的设计", sub: "人机工程、调研与包容性设计",
    body: `
      <p class="lede">每件产品都由一个身体和一个头脑来使用。为“平均”的人设计一道门、一把椅子或一把水壶，几乎没有人会觉得合适：人有各种大小、力量、能力和品味。</p>
      <p>图中把来自一个假想人群的七位男士排成一行，身高从第 ${th(1)} 百分位到第 ${th(99)} 百分位:${r0(M.pct(1, S))} mm 到 ${r0(M.pct(99, S))} mm。红线标出第 ${th(5)} 和第 ${th(95)} 百分位，这是大多数设计所要适合的范围。</p>
      <p><b>人机工程学</b>(或人因工程)研究人如何与产品、系统和环境相互作用，并设计它们以适合人。它依据三类数据:<b>人体测量</b>(身体尺寸)、<b>生理</b>(身体如何工作：力量、疲劳、舒适)和<b>心理</b>(人如何感知、思考和感受)。</p>
      <p>本章讲人机工程，然后是设计师如何了解用户的需要(访谈、观察、调查、用户画像和共情图)、以用户为中心的设计过程、包容性设计，以及(HL 部分)是什么使产品不只是好用，而且带来愉悦。</p>`,
    cam: { target: [ST.crowd, 3.3, 0], az: 0, el: 6, dist: 44 }, lit: 'range', look: {}, scene: 'crowd',
    fig: "人的身材有大有小",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "人体测量学", sub: "静态数据与动态数据",
    body: `
      <p class="lede"><b>人体测量学</b>是测量人体的尺寸和比例，使产品的大小能适合使用它们的人。</p>
      <p><b>静态(结构)数据</b>是在身体静止、保持标准姿势时测量的：身高、眼高、肩高、肘高、坐高、腘窝高(地面到膝后大腿下侧的高度)、手长、头围。<b>动态(功能)数据</b>是在身体运动或工作时测量的：够取范围、握力、关节的活动范围、跪下或转身所需的空间。</p>
      ${tbl(['dimension', 'kind', "第 50 百分位男性(mm)"], [['stature', 'static', r0(B.stature)], ["眼睛的高度", 'static', r0(B.eye)], ["肩高", 'static', r0(B.shoulder)], ["肘高", 'static', r0(B.elbow)], ["垂直握持高度", 'dynamic', r0(B.reachUp)]])}
      <p>这些数值是根据身体的典型比例算出的(眼高约为身高的 0.936,肩高为 0.818),所以是估计值：真实的调查会直接测量每个尺寸。图中的红色弧线是<b>够取范围</b>:手臂伸直时手能到达的地方。在头顶上方，握点能到肩高加上臂长,${r0(B.shoulder)} + ${r0(B.arm)} = ${r0(B.reachUp)} mm。</p>
      <p><b>原始数据</b>是设计师在真实用户身上测量的;<b>二手数据</b>来自已发表的表格。无论哪种，数据都必须与<b>用户人群</b>相匹配：年龄、性别、国籍，甚至年代都很重要(上个世纪人们长高了),衣服、鞋子和姿势还要加上余量。</p>`,
    cam: { target: [ST.measure + 0.6, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'reach', look: {}, scene: 'measure',
    fig: "静态数据与动态数据",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "百分位数", sub: "一个值在总体中的位置",
    body: `
      <p class="lede">大多数身体尺寸接近<b>正态分布</b>:许多人靠近平均值，越往两端越少，形成对称的钟形曲线。</p>
      <p><b>第 <i>p</i> 百分位数</b>是人群中有 <i>p</i>% 的人低于它的那个值。第 ${th(50)} 百分位数是中位数，对正态分布来说就是平均值。任何百分位数都可以由平均值 μ 和标准差 σ 得出:</p>
      <div class="eq">${tex(String.raw`x_p = \mu + z\,\sigma`)}</div>
      <p>其中 <i>z</i> 从正态分布表读出：第 ${th(5)} 百分位数的 <i>z</i> = −${f(M.Z95, 3)},第 ${th(95)} 百分位数是 +${f(M.Z95, 3)},所以第 ${th(5)} 到第 ${th(95)} 百分位数的范围涵盖中间 90% 的人。</p>
      <p><b>例子。</b>一个假想的成年男性人群的身高：μ = ${S.mu} mm,σ = ${S.sd} mm。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_{5} &= ${S.mu} - ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P5, 0)}\ \text{mm}\\ x_{95} &= ${S.mu} + ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P95, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>反过来：一道 ${M.DOOR} mm 高的门，能让身高到 <i>z</i> = (${M.DOOR} − ${S.mu})/${S.sd} = ${f(M.DOOR_Z, 2)} 的男性通过，即第 ${f(M.DOOR_RANK, 1)} 百分位数，这还没有考虑鞋子、帽子或走路时起伏的余量。</p>
      <p>百分位数不能相加：身高处于第 ${th(95)} 百分位的男性，并不是每个尺寸都处于第 ${th(95)} 百分位，所以设计要逐个尺寸地检查，绝不能按某一个“第 ${th(95)} 百分位的人”来造。</p>`,
    cam: { target: [ST.curve - 1.6, 1, 0], az: 0, el: 4, dist: 50 }, lit: 'band', look: {}, scene: 'curve',
    fig: "身高的一条正态曲线",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "为一个范围而设计", sub: "间隙、够取范围与可调节性",
    body: `
      <p class="lede">设计师选哪个百分位，取决于在两端会出什么问题。</p>
      ${tbl(["设计必须……", "按……来设计", 'examples'], [["留出<b>间隙</b>", `取大的:${th(95)}(安全要紧时取 ${th(99)})`, "门洞、床的长度、逃生舱口、爬行空间"], ["在<b>够得着</b>的范围内", `取小的:${th(5)}(或 ${th(1)})`, "搁板高度、控制装置、紧急停止按钮"], ["<b>适合所有人</b>", `从 ${th(5)} 到 ${th(95)} 可调`, "办公椅、汽车座椅、自行车车座、书桌"]])}
      <p>一件必须适合男女混合人群的产品，第 ${th(5)} 百分位取自较小的群体，第 ${th(95)} 百分位取自较大的群体，所以范围比任何一个单独的群体都宽。</p>
      <p><b>例子。</b>一把给成年人用的办公椅，他们的腘窝高(假想)μ = ${P.mu} mm,σ = ${P.sd} mm。座面应当不高于腘窝高，再加上 ${M.SHOE} mm 的鞋子余量:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{lowest} &= ${P.mu} - ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_LO, 0)}\ \text{mm}\\ \text{highest} &= ${P.mu} + ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_HI, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>气压杆需要约 ${f(M.SEAT_RANGE, 0)} mm 的行程。一个固定的 ${M.FIXED} mm 高的座面，会使腘窝高低于 ${M.FIXED - M.SHOE} mm 的那 ${f(M.FIXED_SHORT, 0)}% 的用户双脚离地，座面的前缘压在他们的大腿上。</p>`,
    cam: { target: [ST.seat - 0.4, 3.3, 0], az: 12, el: 8, dist: 36 }, lit: 'seatpan', look: {}, scene: 'seat',
    fig: "适合第 5 到第 95 百分位的座椅",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "生理因素", sub: "舒适、疲劳与姿势",
    body: `
      <p class="lede"><b>生理因素</b>关乎身体如何工作：它的力量、耐力、姿势、体温、感官，以及它如何疲劳。忽视它们的设计会造成不适、疲劳，几个月下来还会造成损伤。</p>
      <p>保持一个姿势不动的肌肉(<b>静态</b>工作)比运动的肌肉(<b>动态</b>工作)更快疲劳，因为持续收缩的肌肉会压迫它自己的血液供应。所以好的设计避免长时间的静态负荷、别扭的关节角度和重复的动作，并使所需的力保持在较弱用户能发出的范围之内。</p>
      <p><b>例子。</b>一位坐着的用户，眼睛离地 ${r0(M.DESK.eye)} mm。看一块正对着、高 ${M.SCREENS[0].c} mm、距离 ${M.SCREENS[0].d} mm 的笔记本屏幕，视线下降</p>
      <div class="eq">${tex(String.raw`\theta = \tan^{-1}\frac{${r0(M.DESK.eye)} - ${M.SCREENS[0].c}}{${M.SCREENS[0].d}} = ${f(M.GAZE.laptop, 1)}^\circ`)}</div>
      <p>眼睛舒适地向下看约 ${M.EYE_ROLL}°;颈部为剩下的 ${f(M.bow(M.GAZE.laptop), 1)}° 低头。把 ${M.HEAD.m} kg 的头看作绕一个支点倾倒，质心在支点上方 ${M.HEAD.d} m,颈部肌肉必须整天承受 <i>mgd</i> sin θ = ${M.HEAD.m} × ${M.HEAD.g} × ${M.HEAD.d} × sin ${f(M.bow(M.GAZE.laptop), 1)}° = ${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m 的力矩。装在支臂上的显示器，正对着、高 ${M.SCREENS[1].c} mm、距离 ${M.SCREENS[1].d} mm,使视线降到 ${f(M.GAZE.monitor, 1)}°:完全不用低头。</p>
      <p>环境同样重要：一天 ${M.NOISE.hours} 小时长时间暴露在约 ${M.NOISE.limit} dB(A) 以上的噪声中，听力会受损，舒适度取决于温度、湿度和光线。</p>`,
    cam: { target: [ST.posture + 1.6, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'sight', look: {}, scene: 'posture',
    fig: "把屏幕抬高",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "心理因素与人的因素", sub: "感知、映射与错误",
    body: `
      <p class="lede"><b>心理因素</b>关乎人如何感知和反应：对光、声音、气味、味道、质感、温度和颜色，以及对压力、警觉和期望。</p>
      <p>不同的人和不同的情境，感知各不相同，所以心理数据常常是<b>定性</b>的，或者用量表收集:<b>名义</b>(类别：红、绿)、<b>顺序</b>(排序：更热、更冷)、<b>间隔</b>(等距，没有真正的零点：°C)和<b>比率</b>(有真正的零点：质量、以勒克斯为单位的照度)。报警声必须盖过背景噪声才能听到；暖色会读成“热”;杂乱的显示会拖慢有压力的用户。</p>
      <p><b>人因</b>关乎整个交互。人会犯<b>失误</b>(意图正确，动作错误)和<b>错误</b>(意图错误),好的设计使两者都不太可能发生：清晰的<b>反馈</b>(咔嗒声、指示灯)、<b>示能</b>(一个说“拉”的把手)、<b>约束</b>(只有一种插法的插头)和自然的<b>映射</b>。</p>
      <p>图中展示了映射。四个旋钮排成一排，左边两个控制左边的灶眼，但哪个管后面、哪个管前面？用户必须读标签或猜，而在压力下猜错就会点燃错的灶眼。如果像灶眼本身那样布置，旋钮就根本不需要标签。</p>`,
    cam: { target: [ST.mapping, 0, 0.7], az: 0, el: 50, dist: 26 }, lit: 'knobs', look: {}, scene: 'mapping',
    fig: "灶台上的自然映射",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "用户研究方法", sub: "访谈、观察与调查",
    body: `
      <p class="lede">以用户为中心的调研，在设计任何东西之前，先弄清用户是谁、需要什么，以及他们现在遇到什么问题。</p>
      ${tbl(['method', 'data', 'strengths', 'limitations'], [["<b>访谈</b>:一位用户，开放式或设定好的问题", "以定性为主", "有深度；可以追问答案", "用户少；耗时；访谈者可能引导回答"], ["<b>观察</b>:在情境中观察用户", "定性，有一些计数", "显示人们做了什么，而不是说了什么", "被观察会改变行为；给不出原因"], ["<b>调查</b>:向许多人发放的问卷", "以定量为主", "用户多、成本低、易于分析", "封闭式问题会漏掉意外的发现；回复率低"], ["<b>焦点小组</b>:有引导的讨论", 'qualitative', "想法相互启发", "声音大的人占主导"]])}
      <p>这些方法常常结合使用：先观察和访谈少数用户，找出问题，再调查许多用户，看每个问题有多普遍。<b>伦理</b>适用于所有方法：知情同意、匿名、有权退出。</p>
      <p><b>例子。</b>${M.N} 位用户对“这把水壶倒水很容易”从 1(非常不同意)到 5(非常同意)打分，这是<b>李克特量表</b>:${M.COUNTS.map((c, i) => `${c} chose ${i + 1}`).join(', ')}。平均数是 (${M.COUNTS.map((c, i) => `${c}×${i + 1}`).join(' + ')})/${M.N} = ${f(M.MEAN, 3)};中位数和众数都是 ${M.MEDIAN};${r0(M.AGREE)}% 的人同意。李克特的回答是顺序数据，所以用中位数来概括更稳妥：从 1 到 2 的差距不一定等于从 4 到 5 的差距。</p>`,
    cam: { target: [ST.survey - 0.6, 0.7, 0], az: 0, el: 4, dist: 38 }, lit: 'answers', look: {}, scene: 'survey',
    fig: "一份李克特量表调查",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "人物角色与共情图", sub: "把研究变成一个具体的人",
    body: `
      <p class="lede">调研会产生一大堆引语、计数和笔记。<b>用户画像</b>和<b>共情图</b>把它们变成团队可以据以设计的东西。</p>
      <p><b>用户画像</b>是一个虚构的、但以调研为基础的用户，代表一个群体：有姓名、年龄、照片、情境、目标和烦恼。这里是:${M.PERSONA.name},${M.PERSONA.age},${M.PERSONA.about},目标是 ${M.PERSONA.goal}。团队会问“${M.PERSONA.name} 能应付这个吗？”,而不是为自己设计。不以数据为基础的用户画像只是一种刻板印象。</p>
      <p><b>共情图</b>把关于一位用户(或用户画像)所了解到的内容，分到四个象限里:</p>
      ${tbl(['quadrant', "里面放什么", "来自水壶研究"], M.QUADS.map(q => [q, { says: "访谈中的引语", thinks: "信念和担忧，常常没有说出口", does: "观察中看到的行动", feels: 'emotions' }[q], M.NOTES.filter(n => n[0] === q).map(n => n[1]).join('; ')]))}
      <p>价值在于象限之间的差距:${M.PERSONA.name} 说她应付得来，但她是把水壶推过去而不是提起来，而且害怕烫伤。这个差距就是一个设计机会。</p>`,
    cam: { target: [ST.empathy, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'persona', look: {}, scene: 'empathy',
    fig: "一张共情图",
  },
  {
    kicker: "B1.1 · IB Design Technology", title: "以用户为中心的设计", sub: "每一步都有用户参与",
    body: `
      <p class="lede"><b>以用户为中心的设计</b>(UCD)是这样一种方法：用户的需要、能力和情境驱动每一个决定，用户从头到尾都参与，而不是只在最后。</p>
      <p>它的国际标准(ISO 9241-210)列出了四项活动，循环往复:</p>
      ${tbl(['activity', "发生了什么"], M.UCD.map(([a, b]) => [a, b]))}
      <p>它的原则：设计以对用户、任务和环境的明确理解为基础；用户全程参与；设计由与用户的评价来驱动和完善；过程是<b>迭代</b>的；它关注整个用户体验；团队汇集多个学科。</p>
      <p>目的是<b>可用性</b>:指定的用户使用产品达成指定目标的程度，体现在<b>有效性</b>(他们做得到吗?)、<b>效率</b>(花多少力气和时间?)和<b>满意度</b>(他们感觉如何?)上。</p>
      <p>图中，每转一圈，评价都发现握力弱的用户仍然吃力，于是水壶的手柄变得更粗。迭代在达到要求时停止，而不是在设计师喜欢这个结果时。</p>`,
    cam: { target: [ST.ucd, 0, 0], az: 0, el: 4, dist: 54 }, lit: 'token', look: {}, scene: 'ucd',
    fig: "以用户为中心的设计循环",
  },
  {
    kicker: "C1.2 · IB Design Technology", title: "包容性设计", sub: "让尽可能多的人能够使用",
    body: `
      <p class="lede"><b>包容性设计</b>使主流的产品和环境能被尽可能多的人合理地使用，无论他们的年龄、能力或处境如何，而不需要特别的改装。</p>
      <p>它不同于<i>为</i>残障而设计(为某一群体设计的专门产品，常常带有医疗的外观),也不同于事后再加上的<b>辅助技术</b>。残障可以是永久的(一只手臂)、暂时的(手臂骨折)或情境性的(抱着婴儿的家长),所以为两端的人设计会让每个人受益。<b>通用设计的七项原则</b>(梅斯等人,1997):</p>
      ${tbl(['principle', 'meaning'], M.UD.map(([a, b]) => [a, b]))}
      <p><b>无障碍</b>是可度量的部分：有特定损伤的人能不能使用这件产品，常由法律和标准规定。</p>
      <p><b>例子。</b>通向一个高 ${R.rise} mm 平台的坡道，取通常的最大坡度 1 : ${R.slope},需要水平长度 ${R.rise} × ${R.slope} = ${R.run} mm,坡度为 tan<sup>−1</sup>(1/${R.slope}) = ${f(R.angle, 2)}°,表面长 ${r0(R.length)} mm。旁边的 ${R.steps} 级台阶更短，但把轮椅使用者排除在外，而坡道也方便婴儿车、手推车和疲惫的双腿。</p>`,
    cam: { target: [ST.ramp, 1.2, 0], az: 22, el: 20, dist: 56 }, lit: 'ramp', look: {}, scene: 'ramp',
    fig: "一个坡道和台阶",
  },
  {
    kicker: "C1.3 · IB Design Technology HL", title: "超越可用性", sub: "愉悦与情感",
    body: `
      <p class="lede">一件产品可以好用、容易使用，却仍然不被喜爱。帕特里克·乔丹的<b>用户需求层次</b>(2000)把<b>功能性</b>放在底层,<b>可用性</b>在它之上,<b>愉悦</b>在顶端：一旦产品能用、好用，人们就希望它带来愉悦。</p>
      <p>乔丹描述了产品能给予的<b>四种愉悦</b>,这里以水壶为例:</p>
      ${tbl(['pleasure', 'from', "一个能带来愉悦的水壶"], M.PLEASURES.map(([a, b, c]) => [`<b>${a}愉悦</b>`, b, c]))}
      <p>唐纳德·诺曼的<b>情感化设计</b>(2004)描述了人们做出反应的三个层次:<b>本能层</b>(对外观、手感和声音的即时反应)、<b>行为层</b>(使用的体验)和<b>反思层</b>(意义、自我形象、记忆)。同一件产品可能在一个层次上令人欣喜，在另一个层次上令人恼火。</p>
      <p>愉悦是主观的，取决于文化、年龄和个性，所以要与用户一起研究：情感反应的评分量表、关于依恋的访谈，以及观察人们保留、修理和炫耀什么。人们依恋的产品会被用得更久，这就把愉悦与可持续性联系了起来。</p>`,
    cam: { target: [ST.pleasure, 3.0, 0], az: 0, el: 20, dist: 38 }, lit: 'pleasure', look: {}, scene: 'pleasure',
    fig: "乔丹的层次与四种愉悦",
  },
];

const pf = s => M.pct(M.seatP(M.U(s, 'seat')), P);
export const PLATES = {
  row: { text: "一个假想人群中的七位男士，身高处于第 1、5、25、50、75、95 和 99 百分位。淡色的两位在第 5–95 百分位范围之外。", facts: () => M.ROW.map(p => [`${p}th`, `${r0(M.pct(p, S))} mm`]) },
  range: { text: "第 5 到第 95 百分位：人群的中间 90%,是大多数产品设计所要适合的范围。", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`]] },
  stature: { text: "身高：赤脚、直立时，从地面到头顶的垂直距离。", facts: s => { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return [['percentile', `${p}th`], ['stature', `${r0(M.pct(p, S))} mm`]]; } },
  body: { text: "同一人群中第 50 百分位的男士，他的比例取自人体测量学的教材。", facts: () => [['stature', `${r0(B.stature)} mm`]] },
  static: { text: "静态数据：在身体静止、保持标准姿势时测量。", facts: () => [["眼睛的高度", `${r0(B.eye)} mm`], ["肩高", `${r0(B.shoulder)} mm`], ["肘高", `${r0(B.elbow)} mm`]] },
  reach: { text: "动态数据：伸直的手臂从肩部向前向上摆动的够取范围。", facts: s => [["当前握持高度", `${r0(M.gripAt(M.armAngle(M.U(s, 'measure'))))} mm`], ["垂直握持高度", `${r0(B.reachUp)} mm`]] },
  normal: { text: "人群身高的正态曲线：曲线的高度表示每个 10 mm 区间内的男性所占的比例。", facts: () => [['mean', `${S.mu} mm`], ["标准差", `${S.sd} mm`]] },
  band: { text: "第 5 到第 95 百分位，涂色：曲线下面积的 90%。", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`], ['z', `±${f(M.Z95, 3)}`]] },
  marker: { text: "一个扫过人群的百分位:p% 的男性比这个身高矮。", facts: s => { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, S); return [['percentile', `${f(p, 0)}th`], ['stature', `${r0(x)} mm`], ['z', f((x - S.mu) / S.sd, 2)]]; } },
  man: { text: "一位与标记等高的男士，大部分时间处于第 5 和第 95 百分位线之间。", facts: s => [['stature', `${r0(M.pct(M.sweep(M.U(s, 'curve'), 1.5, 98.5), S))} mm`]] },
  chair: { text: "底座和外层气柱，固定不动。", facts: () => [] },
  seatpan: { text: "座板和靠背，通过气压杆升降，以适合用户。", facts: s => [["座椅高度", `${r0(pf(s) + M.SHOE)} mm(穿鞋)`], ['range', `${r0(M.SEAT_LO)}–${r0(M.SEAT_HI)} mm`]] },
  user: { text: "腘窝高从第 5 到第 95 百分位的用户依次坐下。", facts: s => [['percentile', `${f(M.seatP(M.U(s, 'seat')), 0)}th`], ["腘窝高度", `${r0(pf(s))} mm`]] },
  limits: { text: "第 5 和第 95 百分位的腘窝高：调节范围的两端，尚未加鞋子余量。", facts: () => [['5th', `${r0(M.POP5)} mm`], ['95th', `${r0(M.POP95)} mm`], ['travel', `${r0(M.SEAT_RANGE)} mm`]] },
  workstation: { text: "常见高度的桌子和椅子。", facts: () => [['seat', `${M.DESK.seat} mm`], ['desk', `${M.DESK.desk} mm`]] },
  sitter: { text: "一位坐着的第 50 百分位男士。当屏幕太低、仅靠眼睛够不着时，他会低头。", facts: () => [["坐姿眼高", `${r0(M.DESK.eye)} mm`]] },
  screen: { text: "屏幕：先是桌上的笔记本电脑，然后是用支臂抬高的显示器。", facts: () => M.SCREENS.map(s => [s.name, `高 ${s.c} mm,距离 ${s.d} mm`]) },
  sight: { text: "视线，以及测量视线所依据的水平线。", facts: () => [['laptop', `低于水平 ${f(M.GAZE.laptop, 1)}°`], ['monitor', `低于水平 ${f(M.GAZE.monitor, 1)}°`], ["颈部力矩，笔记本电脑", `${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m`]] },
  hob: { text: "一个有四个灶眼、呈正方形排列的灶台。", facts: () => [] },
  knobs: { text: "四个旋钮：先排成一排，然后摆成与灶眼匹配的方形(自然映射)。", facts: s => [['layout', M.U(s, 'mapping') < 0.46 || M.U(s, 'mapping') > 0.96 ? "一排：需要标签" : "映射：一目了然"]] },
  link: { text: "旋钮控制哪个灶眼。", facts: () => [] },
  answers: { text: `对一个李克特题目的回答，逐个到来(假想的 ${M.N} 位用户的调查)。`, facts: s => { const c = M.countsAt(M.arrived(M.U(s, 'survey'))); return c.map((n, i) => [`${i + 1}: ${M.LIKERT[i]}`, `${n}`]); } },
  mean: { text: "到目前为止回答的平均值。对顺序数据，中位数更稳妥。", facts: () => [['mean', f(M.MEAN, 3)], ['median', `${M.MEDIAN}`], ['mode', `${M.MODE}`]] },
  map: { text: "一张共情图：围绕用户的“说”“想”“做”和“感受”。", facts: () => [] },
  persona: { text: `${M.PERSONA.name},用户画像：虚构的，但由调研构建。`, facts: () => [['age', `${M.PERSONA.age}`], ['about', M.PERSONA.about], ['goal', M.PERSONA.goal]] },
  notes: { text: "来自访谈和观察的笔记，每条分到一个象限。", facts: () => M.QUADS.map(q => [q, `${M.NOTES.filter(n => n[0] === q).length} notes`]) },
  loop: { text: "以用户为中心的设计的四项活动(ISO 9241-210),构成一个循环。", facts: () => M.UCD.map(([a], i) => [`${i + 1}`, a]) },
  token: { text: "设计团队在循环中所处的位置。", facts: s => { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return [['iteration', `${k + 1} of ${M.LAPS}`], ['activity', M.UCD[Math.min(3, Math.floor(u * 4))][0]]]; } },
  product: { text: "正在设计的水壶。每次评价之后，它的手柄就加粗(夸张绘制)。", facts: () => [] },
  ground: { text: "地面和它上方的平台。", facts: () => [['rise', `${R.rise} mm`]] },
  ramp: { text: `1 : ${R.slope} 的坡道，轮椅使用者通常的最大坡度。`, facts: () => [['run', `${R.run} mm`], ['angle', `${f(R.angle, 2)}°`], ['length', `${r0(R.length)} mm`]] },
  steps: { text: "通向同一平台的台阶：更短，但把轮椅使用者排除在外。", facts: () => [['risers', `${R.steps} × ${R.step} mm`]] },
  wheelchair: { text: "一位轮椅使用者，上坡道再下来。", facts: () => [] },
  need0: { text: "功能性：产品做它该做的事。", facts: () => [] },
  need1: { text: "可用性：使用有效、高效、令人满意。", facts: () => [] },
  pleasure: { text: "愉悦：乔丹层次的顶端，只有在下面两层都满足之后才能达到。", facts: () => [] },
  four: { text: "依次介绍乔丹的四种愉悦。", facts: s => { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return [[`${p[0]}-pleasure`, p[1]], ['example', p[2]]]; } },
};

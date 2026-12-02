// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "第1章", title: "人体的结构蓝图", sub: "结构层次、解剖学语言与稳态",
    body: `
      <p class="lede">解剖学研究身体的结构:有什么,在哪里。生理学研究身体的功能:每个部分如何工作。两者密不可分,因为一个部分的结构,解释了它能做什么。</p>
      <p>身体是分层次构建的,每一层都由前一层组成。这张图以心脏为例,一层一层向上:</p>
      <ul>
        <li><b>化学水平</b>:原子和它们构成的分子(水、蛋白质)。</li>
        <li><b>细胞水平</b>:细胞是有生命的最小单位。这里是一个心肌细胞。</li>
        <li><b>组织水平</b>:一群相似的细胞共同完成一项工作:心肌组织。</li>
        <li><b>器官水平</b>:两种或更多种组织构成一个有功能的结构:心脏。</li>
        <li><b>器官系统水平</b>:器官协同工作:心血管系统,即心脏和血管。</li>
        <li><b>个体水平</b>:完整的人,同时包含全部 ${M.SYSTEMS.length} 个器官系统。</li>
      </ul>
      <p>本章为全书打下基础:解剖学家用来说明位置的词语,身体如何划分为不同的区域和腔,四种基本组织,以及<b>稳态</b>,即各个系统努力维持的稳定的内部状态。</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "结构层次",
  },
  {
    kicker: '1.1', title: "解剖学姿势与方位术语", sub: "上、前、内侧、近端、浅及它们的反义词",
    body: `
      <p class="lede">当一个人躺下或转身时,“上方”和“前面”就变了。解剖学为避免这种情况,把每个身体都当作站在同一个固定姿势中来描述。</p>
      <p>在<b>解剖学姿势</b>中,身体直立,面向前方,双足并拢,手臂垂在身体两侧,手掌朝前。“右”和“左”始终指这个人自己的右和左,而不是观察者的:在图中,这个人的右侧在你的左边。</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>近端</b>和<b>远端</b>用于四肢(也用于一些管道,如肾小管的各个部分):肩在肘的近端,手指在腕的远端。在人体中,<b>前</b>与<b>腹侧</b>(肚子一侧)意思相同,<b>后</b>与<b>背侧</b>(背部一侧)意思相同。</p>
      <p>术语是在比较两个结构,所以句子里要有两者:“膝在髋的远端”是完整的说法;“膝是远端”则不完整。</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "方位术语",
  },
  {
    kicker: '1.2', title: "切面与断面", sub: "矢状面、冠状面和横断面",
    body: `
      <p class="lede">要看到身体内部,解剖学家和扫描仪会沿着叫作切面的平面把身体切开,可以是真切,也可以是在图像中切。沿某个切面切开得到的是一个断面。</p>
      ${tbl(['plane', "把身体分为"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li><b>矢状面</b>是从前到后的垂直平面。<b>正中矢状面</b>从正中穿过;其他的矢状面称为旁矢状面。</li>
        <li><b>冠状面</b>(也叫额状面)是从一侧到另一侧的垂直平面。</li>
        <li><b>横断面</b>是水平的平面。腹部的 CT 或 MRI“切片”通常是横断面。</li>
      </ul>
      <p>这张图让每个切面依次扫过身体。同一个器官在不同的断面上看起来不一样,所以放射科医生总要说明图像是在哪个切面上。</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "三个切面",
  },
  {
    kicker: '1.3', title: "体腔与分区", sub: "背侧腔与腹侧腔;象限与分区",
    body: `
      <p class="lede">器官位于封闭的空间中,叫作体腔。体腔保护器官,也让器官能够活动和改变大小,肺和胃就是这样。</p>
      <ul>
        <li><b>背侧腔</b>(蓝色)在背部:<b>颅腔</b>在颅骨内,容纳脑;<b>椎管</b>在脊柱内,容纳脊髓。两者的内面都有脑脊膜。</li>
        <li><b>腹侧腔</b>(红色)在前面,大得多。<b>膈</b>把它分为上方的<b>胸腔</b>(肺在各自的胸膜腔内,心脏在心包腔内,位于叫作纵隔的中间区域)和下方的<b>腹盆腔</b>:<b>腹腔</b>(胃、肠、肝、脾)在<b>盆腔</b>(膀胱、直肠、生殖器官)之上。</li>
      </ul>
      <p>薄薄的双层<b>浆膜</b>衬在腹侧腔的内面,并包裹其中的器官:肺外有胸膜,心脏外有心包,腹部有腹膜。两层之间的液体使器官可以无摩擦地滑动。</p>
      <p>为了说明疼痛或某个器官的位置,临床上把腹部分为 ${M.QUADRANTS.length} 个<b>象限</b>(${M.QUADRANTS.join(', ')}),或者更细致地分为 ${M.REGIONS} 个<b>区</b>,排成三乘三的方格。阑尾炎的疼痛典型地最终落在右下象限。</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "背侧腔与腹侧腔",
  },
  {
    kicker: '1.4', title: "四种基本组织", sub: "上皮组织、结缔组织、肌肉组织和神经组织",
    body: `
      <p class="lede">身体里的每个器官,都只由四种基本组织构成,只是数量和排列方式不同。</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li><b>上皮组织</b>由细胞边缘紧挨着排成片层,细胞之间几乎没有别的物质,它位于<b>基膜</b>上。上皮组织自身没有血管。上皮按层数(单层:一层;复层:多层)和细胞形状(扁平的叫鳞状;立方状;柱状:细高)来命名。</li>
        <li><b>结缔组织</b>正相反:少量细胞散布在大量<b>细胞外基质</b>中,基质由基质物质中的蛋白纤维(胶原纤维、弹性纤维、网状纤维)构成。基质决定了这种组织的性质:骨中坚硬,软骨中有弹性,血液中是液体。</li>
        <li><b>肌肉组织</b>由能够缩短的细胞构成。骨骼肌在意识控制下牵动骨;心肌使心脏泵血;平滑肌挤压中空的器官和血管。</li>
        <li><b>神经组织</b>由传导电信号的神经元和支持它们的神经胶质细胞构成。</li>
      </ul>
      <p>胃里四种组织都有:内衬上皮,结缔组织把它连接起来,平滑肌使它搅动,神经控制着它。</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "四种组织类型",
  },
  {
    kicker: '1.5', title: "稳态与负反馈", sub: "设定点、感受器、控制中枢、效应器",
    body: `
      <p class="lede">外面,气温起伏,饭有时吃有时不吃,你时而奔跑时而静坐。里面,体温、血糖、血压和血液 pH 都保持在很窄的范围内。把它们维持在这个范围里,就是<b>稳态</b>。</p>
      <p>大多数稳态靠<b>负反馈</b>实现:某个变量发生变化,会引发一种反应,把这个变量推回相反的方向。每个回路都有相同的组成部分:</p>
      <ul>
        <li><b>刺激</b>:被控制变量的变化。</li>
        <li><b>感受器</b>(传感器)检测到这个变化。</li>
        <li><b>控制中枢</b>把它与<b>设定点</b>比较,并决定做出什么反应。对体温来说,它是下丘脑,设定点接近 ${M.SET} °C。</li>
        <li><b>效应器</b>,即肌肉或腺体,执行这个反应。</li>
      </ul>
      <p>这张图演示了一个示意的小时。运动使体温升向 ${M.TEMP.hot.toFixed(1)} °C:汗腺分泌,皮肤血管扩张,散失热量,体温回落。之后,寒冷使体温降向 ${M.TEMP.cold.toFixed(1)} °C:骨骼肌寒战,皮肤血管收缩,保住热量。不论哪种情况,反应都<i>对抗</i>变化。</p>
      <p>因为纠正只在变化发生之后才开始,被控制的变量从不会恰好停在设定点上。它在设定点附近的一个小范围内上下波动,这就是化验报告中给出的正常范围。</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "体温保持在设定点",
  },
  {
    kicker: '1.5', title: "正反馈", sub: "使变化放大的反应,直到某个事件使它结束",
    body: `
      <p class="lede">在<b>正反馈</b>中,反应把变量朝同一方向推得更远。如果一直这样下去会很危险,所以身体只在必须迅速完成的事件中使用它,并且由回路之外的某个因素使它结束。</p>
      <p>分娩是典型的例子,这张图演示了它:</p>
      <ol>
        <li>胎儿的头压在子宫颈上,使它被牵张。</li>
        <li>牵张感受器把信号传给下丘脑。</li>
        <li>垂体后叶把<b>催产素</b>(蓝色)释放到血液中。</li>
        <li>催产素使子宫收缩得更强,于是胎头对子宫颈的压迫更强。</li>
      </ol>
      <p>图中每一次宫缩的强度都是前一次的 ${M.LABOR.grow} 倍。回路随着胎儿的娩出而结束:牵张消失,信号也随之消失。</p>
      <p>血液凝固是另一个例子:粘在破损血管上的血小板释放化学物质,吸引更多血小板,直到血栓封住破口。考试时,要问这个反应是减弱了变化(负反馈),还是加强了变化(正反馈)。</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "宫缩自我增强",
  },
  {
    kicker: '1.6', title: "器官系统", sub: "十一个系统,一个整体",
    body: `
      <p class="lede">本书接下来按系统逐个讲解身体。为了便于学习才把它们分开,但没有哪个系统是单独工作的。</p>
      ${tbl(['system', "主要器官", "主要功能"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>以一次呼吸为例:呼吸系统吸入氧,心血管系统把氧运到肌肉,肌肉用氧牵动骨骼系统的一块骨,而这个动作是神经系统下达的命令,泌尿系统和呼吸系统随后会清除废物。每一个稳态回路也都是这样跨越多个系统的。</p>
      <p>有两个系统负责身体的控制:<b>神经系统</b>,通过电信号,快速而精准;<b>内分泌系统</b>,通过血液中的激素,较慢而作用广泛。</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "十一个器官系统",
  },
];

const level = k => ({ text: `${M.LEVELS.find(l => l.key === k).name}水平:${M.LEVELS.find(l => l.key === k).ex}。`, facts: s => [["当前点亮", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()},属于${cav(k).side}腔。`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `${tis(k).name}组织:${tis(k).does}。`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "一个处于解剖学姿势的人:直立,面向前方,手臂垂在身体两侧,手掌朝前。左和右指这个人自己的左和右。", facts: () => [["用于", "所有方位术语"]] },
  pair: { text: "一对方位术语,两者互为反义。", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "一次用一个切面切开的身体。", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "一个切面。", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["分为", p.cuts]]; } },
  shell: { text: "透明显示的体壁。背侧腔为蓝色,腹侧腔为红色。", facts: () => [["把腹侧腔分隔开", "膈"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "膈:位于胸腔和腹盆腔之间的穹顶状骨骼肌,是主要的呼吸肌。", facts: () => [['above', "胸腔"], ['below', "腹盆腔"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "一小时内的体温(示意曲线):运动使体温升高,寒冷使体温降低,每次都被调回。", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "下丘脑用来比较的设定点。", facts: () => [['temperature', `约${M.SET} °C`]] },
  loop: { text: "一个负反馈回路:反应对抗刺激。", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "分娩时每次宫缩的强度(示意):一次比一次强,直到胎儿娩出。", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "一个正反馈回路:反应加强刺激。", facts: () => [["结束于", "胎儿娩出"]] },
  oxytocin: { text: "催产素,由下丘脑合成,从垂体后叶释放;它使子宫收缩。", facts: () => [['effect', "更强的宫缩"]] },
  personS: { text: "整个人体:所有系统协同工作。", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "一次一个器官系统。", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};

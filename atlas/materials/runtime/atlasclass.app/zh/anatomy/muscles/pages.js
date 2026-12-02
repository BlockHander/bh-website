// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "第 3 章", title: "肌肉与运动", sub: "三种肌肉;肌肉如何收缩并带动骨",
    body: `
      <p class="lede">身体做出的每一个动作,从心跳到冲刺,再到食物在肠道里移动,都是肌肉组织在缩短。肌肉有三种,因工作不同而结构各异。</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p><b>横纹</b>肌(骨骼肌和心肌)在显微镜下呈条纹状,因为它的收缩蛋白排成了重复的单位。<b>平滑</b>肌有同样的蛋白质,但排列得不那么规则,所以没有条纹;它收缩较慢,并且能长时间保持收缩。</p>
      <p>心肌细胞首尾由<b>闰盘</b>连接,闰盘把电信号直接从一个细胞传到下一个细胞,所以心脏作为一个整体收缩。肠道中的平滑肌自己就能一波一波地收缩。</p>
      <p>人体有超过 ${M.MUSCLES} 块骨骼肌。除了带动骨骼运动,它们还维持姿势,守卫各个开口(括约肌),并产生身体的大部分热量:寒战就是骨骼肌收缩使身体变暖。</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "三种肌肉",
  },
  {
    kicker: '3.1', title: "骨骼肌的内部", sub: "肌肉、肌束、肌纤维、肌原纤维、肌节",
    body: `
      <p class="lede">骨骼肌是一束套一束,每一束外面都包着自己的一层结缔组织,一直到完成牵拉的蛋白丝。</p>
      ${tbl(['level', "它是什么"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>结缔组织的包膜(每条肌纤维外的肌内膜、每个肌束外的肌束膜、整块肌肉外的肌外膜)在两端汇合成<b>肌腱</b>,把肌肉连到骨上。肌肉拉它的肌腱;它永远不能推。</p>
      <p><b>肌纤维</b>是一个极长的细胞,由许多胚胎细胞融合而成,所以有许多细胞核。它的细胞膜叫<b>肌膜</b>;肌膜的凹陷,即<b>横小管(T 小管)</b>,把电信号传入肌纤维深处。包绕在每条肌原纤维周围的是<b>肌质网</b>,它是钙离子的储存库。</p>
      <p>每条<b>肌原纤维</b>是由<b>肌节</b>首尾相连而成的链。收缩就发生在肌节中,下一页就把一个肌节打开来看。</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "从肌肉到肌节",
  },
  {
    kicker: '3.2', title: "滑动丝学说", sub: "肌动蛋白、肌球蛋白和肌节的各个带",
    body: `
      <p class="lede">肌节缩短时,它的任何一根丝都没有变短。细肌丝滑过粗肌丝,把肌节的两端拉拢。</p>
      <ul>
        <li><b>细肌丝</b>(红色)主要是<b>肌动蛋白</b>,固定在肌节两端的 <b>Z 盘</b>上。</li>
        <li><b>粗肌丝</b>(蓝色)是<b>肌球蛋白</b>,由中间的 <b>M 线</b>固定。每个肌球蛋白分子都有一个能抓住肌动蛋白的头部。</li>
      </ul>
      <p>重叠形成了条纹。<b>A 带</b>是粗肌丝的长度;<b>I 带</b>在 Z 盘两侧,只有细肌丝;<b>H 区</b>在 A 带中央,只有粗肌丝。</p>
      <p>在图中,当肌球蛋白头部把细肌丝拉向 M 线时,Z 盘相互靠拢。注意观察各个带:<b>A 带的长度不变</b>(粗肌丝没有变化),而 <b>I 带和 H 区缩短</b>,H 区在完全收缩时缩到消失。1954 年作出的这一观察,就是滑动丝学说的证据。</p>
      <p>每条肌原纤维上的每个肌节同时缩短,所以整条肌纤维缩短。</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "肌节缩短",
  },
  {
    kicker: '3.2', title: "从神经到横桥", sub: "神经肌肉接头、钙与横桥循环",
    body: `
      <p class="lede">骨骼肌只有在运动神经元发出指令时才会收缩,这个指令必须在肌丝处转变成一个化学事件。</p>
      <ol>
        <li>在<b>神经肌肉接头</b>处,运动神经元释放<b>乙酰胆碱(ACh)</b>,它与肌膜上的受体结合。</li>
        <li>这在肌纤维中引发一个动作电位,沿着肌膜和横小管传导。</li>
        <li>肌质网把<b>钙离子(Ca²⁺)</b>释放到肌丝之间。</li>
        <li>钙与<b>肌钙蛋白</b>结合,肌钙蛋白把<b>原肌球蛋白</b>从肌动蛋白的结合位点上移开。</li>
        <li>肌球蛋白头部与肌动蛋白结合并拉动,这个循环由这张图演示。</li>
      </ol>
      ${tbl(["横桥循环", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>ATP 不仅为头部提供动力,还是<i>释放</i>头部所必需的。死亡之后,ATP 耗尽,头部仍然锁在肌动蛋白上:这就是<b>尸僵</b>的僵硬。</p>
      <p>神经停止发放冲动时,收缩就结束:乙酰胆碱酯酶分解 ACh,钙被泵回肌质网(这也要用 ATP),原肌球蛋白再次盖住结合位点。</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "横桥循环",
  },
  {
    kicker: '3.3', title: "单收缩、总和与强直收缩", sub: "肌肉如何分级调节力量;运动单位",
    body: `
      <p class="lede">肌纤维中的一次动作电位会引起一次<b>颤搐</b>:一次短暂的收缩,在不到一秒内上升又回落。平稳而有力的动作来自颤搐的叠加,以及更多肌纤维的参与。</p>
      <p>图中给出了一段示意性的曲线,表示一秒内肌肉的张力,刺激(蓝色)到来得越来越快:</p>
      <ul>
        <li><b>单次颤搐</b>:每次都有一个短暂的<b>潜伏期</b>(上一页的各个步骤)、一个<b>收缩期</b>和一个<b>舒张期</b>。刺激间隔很远时,颤搐彼此分开。</li>
        <li><b>波的总和</b>:在肌纤维还没舒张时来了第二个刺激,就会叠加在第一次上,张力升得更高,因为钙还没有被清除。</li>
        <li><b>强直收缩</b>:刺激快到肌纤维根本来不及舒张;张力升到平稳、持续的最大值。几乎每个随意运动都是一次短暂的强直收缩。</li>
      </ul>
      <p><b>运动单位</b>是一个运动神经元和它所支配的全部肌纤维。负责精细动作的肌肉(眼、手指)运动单位很小,只有几条肌纤维;大的姿势肌运动单位则有数百甚至数千条。要用更大的力,神经系统就<b>募集</b>更多、更大的运动单位。</p>
      <p>即使在休息时,也总有少数运动单位在活动,使肌肉保持轻微的紧张度:<b>肌张力</b>。</p>`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "颤搐、总和、强直收缩",
  },
  {
    kicker: '3.4', title: "收缩所需的能量", sub: "磷酸肌酸、糖酵解、有氧呼吸;疲劳",
    body: `
      <p class="lede">工作中的肌肉消耗 ATP 很快,而一条肌纤维里储存的 ATP 只够用几秒。它靠在三种补充 ATP 的方式之间切换,才得以持续工作。</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li><b>磷酸肌酸</b>把自己的磷酸基团直接交给 ADP:这是最快的补充方式,在短距离冲刺中就会用完。</li>
        <li><b>无氧糖酵解</b>在没有氧的情况下分解葡萄糖,每个葡萄糖产生 ${M.ATP_PER_GLUCOSE.anaerobic} 个 ATP 和<b>乳酸</b>。它速度快,但很浪费。</li>
        <li>线粒体中的<b>有氧呼吸</b>利用氧把葡萄糖和脂肪酸彻底氧化,每个葡萄糖产生约 ${M.ATP_PER_GLUCOSE.aerobic} 个 ATP。它启动较慢,但为长时间的运动提供几乎全部的能量。</li>
      </ul>
      <p>图中显示了两分钟剧烈运动中示意性的变化规律:每种来源达到高峰后,就让位给下一种。运动结束后,身体仍会大口呼吸,以恢复氧和磷酸肌酸并清除乳酸(运动后过量氧耗,以前称为氧债)。</p>
      <p>肌纤维各不相同。<b>慢氧化型</b>肌纤维(红色,因含肌红蛋白和大量毛细血管)进行有氧代谢,不易疲劳:用于维持姿势、长跑。<b>快糖酵解型</b>肌纤维(颜色较浅)收缩有力而迅速,但很快疲劳:用于短跑冲刺、举重。</p>`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "ATP 从哪里来",
  },
  {
    kicker: '3.5', title: "肌肉带动骨骼运动", sub: "杠杆、起点与止点、拮抗肌",
    body: `
      <p class="lede">肌肉跨过关节拉动骨骼,使骨骼运动。骨骼是杠杆,关节是它的支点。</p>
      <p>每块肌肉都有<b>起点</b>,即它附着在保持不动的那块骨上的位置,以及<b>止点</b>,即附着在运动的那块骨上的位置。肱二头肌起于肩胛骨,止于肘下方的桡骨。</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>图中的前臂是一根<b>第三类杠杆</b>:用力点(肱二头肌,红色)位于支点(肘)和阻力点(蓝色)之间。取一组假设的数值,肱二头肌止于距肘 ${M.ARM.effort} cm 处,一个 ${M.ARM.kg} kg 的重物握在距肘 ${M.ARM.load} cm 处。根据力矩平衡,用力 × ${M.ARM.effort} = 阻力 × ${M.ARM.load},所以肱二头肌必须用相当于重物 ${M.ARM.load / M.ARM.effort} 倍的力来拉:${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N(手臂水平时)。</p>
      <p>这是一种机械上的劣势(${M.ARM.effort}/${M.ARM.load} = ${M.MA}),但换来了速度和活动范围:肌肉只缩短一点点,手就能摆动很远。</p>
      <p>肌肉成对地相反工作。完成某个动作的肌肉是<b>原动肌</b>(主动肌);做相反动作的是<b>拮抗肌</b>,它会放松。屈肘时,肱二头肌是原动肌,肱三头肌是拮抗肌;伸肘时,两者角色互换。<b>协同肌</b>帮助原动肌。</p>`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "作为杠杆的前臂",
  },
];

const tissue = k => ({ text: `${ty(k).name} 肌:${ty(k).cells}。`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["当前点亮", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}:持续 ${src(k).lasts}。`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["当前占比", `峰值的 ${Math.round(100 * src(k).f(t))}%`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Z 盘:肌节的边界。肌节缩短时,它们互相靠拢。", facts: s => [['sarcomere', `${len(s).toFixed(2)}(示意单位)`]] },
  thick: { text: "粗肌丝:肌球蛋白,由 M 线固定在原位。它们的长度就是暗带(A 带),这个长度永远不变。", facts: () => [["A 带", `${M.SARC.thick}(示意单位)`]] },
  thin: { text: "细肌丝:肌动蛋白,锚定在 Z 盘上,向 M 线滑动。", facts: s => { const b = M.bands(len(s)); return [["I 带", b.I.toFixed(2)], ["H 带", b.H.toFixed(2)]]; } },
  actin: { text: "细肌丝:肌动蛋白珠,带有供肌球蛋白结合的位点。", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "原肌球蛋白覆盖在结合位点上;与它相连的肌钙蛋白在钙结合时把它移开。", facts: () => [["移动了", "Ca²⁺ 与肌钙蛋白结合"]] },
  myosin: { text: "粗肌丝上的一个肌球蛋白头:它与肌动蛋白结合、摆动、松开,再重新“上膛”。", facts: s => [['now', step(s)]] },
  ions: { text: "来自肌质网的钙离子启动这个循环;ATP 让每个肌球蛋白头得以松开并重新“上膛”。", facts: () => [["没有 ATP 时", "肌球蛋白头一直结合:尸僵"]] },
  tension: { text: "肌肉中的张力(示意):先是颤搐,然后是总和,再是强直收缩。", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "每一个刻度表示一次动作电位到达肌肉。", facts: () => [['stimuli', `第 ${M.STIM.length} 秒`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "这次用力已经持续了多久。", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "上臂,肱二头肌的起点就在这里(在肩胛骨上,见上方)。", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "肘:前臂转动所绕的支点。", facts: () => [['joint', 'hinge']] },
  forearm: { text: "前臂:一根第三类杠杆。", facts: () => [["用力臂", `${M.ARM.effort} cm`], ["阻力臂", `${M.ARM.load} cm`], ["机械利益", `${M.MA}`]] },
  load: { text: `手中握着一个 ${M.ARM.kg} kg 的重物(假设)。`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "肱二头肌,屈肘的原动肌。它的止点靠近支点,所以它要用比重物的重量大得多的力来拉。", facts: () => [["所需的力", `${Math.round(M.EFFORT_N)} N,手臂水平`], ['antagonist', "肱三头肌"]] },
};

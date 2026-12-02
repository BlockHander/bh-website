// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: "第 4 章", title: "神经系统与感觉", sub: "神经元、信号、脑和脊髓、反射、自主神经系统和眼",
    body: `
      <p class="lede">神经系统是身体的快速控制系统。它感知变化,判断这些变化意味着什么,并发出指令做出反应,常常只需不到一秒。</p>
      <p>它分为两部分,图中用不同的颜色表示:</p>
      <ul>
        <li><b>中枢神经系统(CNS)</b>(红色):脑和脊髓。它负责整合:接收信息,把信息与已有的知识比较,并决定怎么做。</li>
        <li><b>周围神经系统(PNS)</b>(蓝色):中枢神经系统以外的所有神经,包括从脑发出的 ${M.NERVES.cranial} 对脑神经和从脊髓发出的 ${M.NERVES.spinal} 对脊神经。</li>
      </ul>
      <p>周围神经系统中的信号有两个方向。<b>传入</b>(感觉)信号从感受器<i>向内</i>传到中枢神经系统;<b>传出</b>(运动)信号从中枢神经系统<i>向外</i>传到效应器,即肌肉和腺体。传出部分又可再分:<b>躯体</b>神经系统控制骨骼肌(随意),<b>自主</b>神经系统控制心肌、平滑肌和腺体(不随意)。</p>
      <p>人脑约有 ${M.NEURONS} 十亿个神经元。本章跟随一个信号,从一个神经元走向整个系统:神经元如何放电和相互传递信息,脑和脊髓如何组织,反射如何工作,自主神经系统,以及作为特殊感觉例子的眼。</p>`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: "中枢与周围",
  },
  {
    kicker: '4.1', title: "神经元与神经胶质", sub: "神经元的各部分;支持细胞",
    body: `
      <p class="lede">神经组织有两类细胞:<b>神经元</b>负责传递信号,<b>神经胶质细胞</b>(神经胶质)负责支持、保护和绝缘。</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>信号总是单向传递:进入树突和细胞体,再沿轴突向外传到终末。有髓鞘包裹的轴突,信号从髓鞘上的一个缺口(<b>郎飞结</b>)跳到下一个。这种<b>跳跃式传导</b>(图中有展示)比沿裸露轴突的传导快得多。</p>
      ${tbl(["神经胶质细胞", 'where', 'does'], M.GLIA)}
      <p>神经元按功能分类:<b>感觉神经元</b>把信号从感受器向内传入,<b>运动神经元</b>把信号向外传到效应器,<b>中间神经元</b>完全位于中枢神经系统内,连接前两者。成熟的神经元寿命很长,但很少分裂,所以脑和脊髓的损伤很难愈合;在<b>多发性硬化</b>中,免疫系统破坏中枢神经系统的髓鞘,使信号变慢或被阻断。</p>`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "神经元的各个部分",
  },
  {
    kicker: '4.2', title: "动作电位", sub: "静息电位、阈值、去极化和复极化",
    body: `
      <p class="lede">神经元的信号是电信号:膜两侧电压的短暂反转,由离子流过通道所形成。</p>
      <ul>
        <li><b>静息膜电位</b>:静息时,膜内相对于膜外约为 ${mv(M.AP.rest)}。<b>钠钾泵</b>维持着这个电位,它消耗 ATP,每把 ${M.PUMP.na} 个 Na⁺ 泵出细胞,就把 ${M.PUMP.k} 个 K⁺ 泵入细胞,所以钠集中在膜外,钾集中在膜内,钾还会通过开放的通道漏出去。</li>
        <li><b>阈值</b>:刺激使膜去极化。如果达到约 ${mv(M.AP.thresh)}(蓝色),电压门控钠通道就会打开。</li>
        <li><b>去极化</b>:Na⁺ 涌入(红色),膜内电位升到约 ${mv(M.AP.peak)}。</li>
        <li><b>复极化</b>:钠通道关闭,电压门控钾通道打开;K⁺ 流出(蓝色),电压下降,先越过静息值,出现短暂的<b>超极化</b>,然后膜才回到静息状态。</li>
      </ul>
      <p>动作电位是<b>全或无</b>的:低于阈值时什么也不会发生;高于阈值时,峰的大小总是一样。更强的刺激带来的是更频繁的峰,而不是更大的峰。在<b>不应期</b>内,膜不能立刻再次放电,这使信号沿轴突向前传播。图中的时间轴是示意性的;真实的一个峰只持续几毫秒。</p>`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: "动作电位",
  },
  {
    kicker: '4.2', title: "突触", sub: "钙、神经递质的释放、受体",
    body: `
      <p class="lede">在大多数突触处,电信号无法跨越细胞之间的间隙。它先被转换成化学信号,再转换回电信号。</p>
      <ol>
        <li>动作电位到达<b>轴突终末</b>。</li>
        <li>电压门控<b>钙通道</b>打开,Ca²⁺ 流入。</li>
        <li>钙使<b>突触小泡</b>与膜融合,把<b>神经递质</b>释放到<b>突触间隙</b>中。</li>
        <li>神经递质扩散过去,与突触后细胞上的<b>受体</b>结合,使离子通道打开。根据离子的不同,下一个细胞会被兴奋(向阈值靠近)或被抑制(远离阈值)。</li>
        <li>当神经递质被酶分解(乙酰胆碱酯酶分解乙酰胆碱),或被重新摄入终末(重摄取)时,信号结束。</li>
      </ol>
      <p>一个神经元可能接收成千上万个突触。它是否放电,取决于到达其轴突丘的所有兴奋性和抑制性输入的总和。</p>
      <p>常见的神经递质:<b>乙酰胆碱</b>(在骨骼肌处,以及整个副交感神经系统)、<b>去甲肾上腺素</b>(大多数交感神经的靶器官)、<b>谷氨酸</b>(脑中主要的兴奋性递质)、<b>GABA</b>(主要的抑制性递质)、<b>多巴胺</b>和<b>5-羟色胺</b>。许多药物在这里起作用,模拟、阻断或延长某种神经递质的作用。</p>`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "穿过突触",
  },
  {
    kicker: '4.3', title: "脑和脊髓", sub: "大脑、间脑、脑干、小脑;脊髓",
    body: `
      <p class="lede">脑分成若干区域,每个区域主要负责某些工作,不过几乎所有活动都要用到好几个区域。图中把它们一个一个点亮,脑的前部在左边。</p>
      ${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
      <ul>
        <li><b>大脑</b>是最大的部分,由两个半球通过胼胝体连在一起。它的表面是<b>大脑皮层</b>,由灰质(细胞体)构成,折叠成隆起(脑回)和沟(脑沟);皮层下面是白质(有髓鞘的轴突)。每个半球大多感受和控制身体的另一侧。</li>
        <li><b>间脑</b>位于中间,包括丘脑和下丘脑。</li>
        <li><b>脑干</b>(中脑、脑桥、延髓)掌管生命活动;这里受损往往致命。</li>
        <li><b>小脑</b>把想要做的动作和实际做出的动作加以比较,并加以纠正。</li>
      </ul>
      <p>脑和脊髓受到多重保护:骨骼、三层膜(<b>脑膜</b>:硬脑膜、蛛网膜、软脑膜)、起缓冲作用的<b>脑脊液</b>,以及<b>血脑屏障</b>。<b>脊髓</b>把感觉信号向上传、把运动信号向下传,还能独立完成反射。在脊髓里,灰质在里面,呈蝴蝶形,白质在它的周围。</p>`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: "脑的各个区域",
  },
  {
    kicker: '4.4', title: "反射弧", sub: "感受器、感觉神经元、整合中枢、运动神经元、效应器",
    body: `
      <p class="lede"><b>反射</b>是对刺激做出的快速、自动、不需学习的反应。许多反射仅由脊髓处理,在大脑还没察觉之前就完成了。</p>
      <p>每个反射都沿着同样的五部分通路进行,这条通路叫<b>反射弧</b>,图中演示的是膝跳反射(髌腱反射):</p>
      ${tbl(['', 'part', "膝跳反射中"], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
      <p>膝跳反射是<b>单突触</b>反射:感觉神经元在脊髓中直接与运动神经元形成突触,所以它是身体最快的反应之一。大多数反射是<b>多突触</b>的,中间还有中间神经元:手从热炉上缩回时,要通过中间神经元使屈肌收缩,同时使与之相对的伸肌舒张。</p>
      <p>医生检查反射,是因为每个反射都能检查一整条回路:感受器、神经、脊髓的某个特定节段和肌肉。反射消失或过强,有助于判断损伤的位置。</p>`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: "膝跳反射",
  },
  {
    kicker: '4.5', title: "自主神经系统", sub: "交感神经和副交感神经",
    body: `
      <p class="lede">自主神经系统在不受意识控制的情况下调节各器官。它的两个部分大多支配相同的器官,却把它们推向相反的方向。</p>
      ${tbl(M.ANS[0], M.ANS.slice(1))}
      <p><b>交感</b>神经(红色)使身体为行动做好准备,即“战斗或逃跑”:心跳加快、收缩更有力,气道扩张,血液流向骨骼肌,消化变慢,肾上腺髓质释放肾上腺素。<b>副交感</b>神经(蓝色)负责恢复和储存,即“休息和消化”:它通过<b>迷走神经</b>使心跳变慢,并加快消化。</p>
      <p>躯体神经系统只用一个神经元就到达骨骼肌,自主神经的通路则不同,用的是<b>两个</b>神经元:一个节前神经元从中枢神经系统通向神经节,一个节后神经元从神经节通向器官。图中在心脏处让两部分交替作用,心率为示意值。</p>`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: "两个部分,一颗心脏",
  },
  {
    kicker: '4.6', title: "特殊感觉:眼", sub: "聚焦、视网膜和其他特殊感觉",
    body: `
      <p class="lede">特殊感觉的感受器集中在头部的特殊器官里。眼是感觉器官如何把能量转换为神经信号的最好例子。</p>
      ${tbl(['part', 'does'], M.EYE_PARTS)}
      <p>光先被角膜、再被晶状体折射,聚焦在视网膜上。成的像是上下颠倒、左右相反的;由脑来理解它。看<b>近</b>处的物体时,睫状肌收缩,晶状体变圆,使光弯折得更厉害:这叫<b>调节</b>。看<b>远</b>处的物体时,晶状体变扁。图中让一个物体忽近忽远。</p>
      <p>常见的聚焦问题:<b>近视</b>是眼球太长,远处的物体聚焦在视网膜前面;<b>远视</b>是眼球太短;随着年龄增长,晶状体变硬,看近处的调节能力下降(<b>老花眼</b>)。</p>
      ${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: "眼的聚焦",
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["当前点亮", M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [["当前点亮", region(s).name]] });
export const PLATES = {
  bodyN: { text: "透明的人体,用来显示神经系统。", facts: () => [["脑神经", `${M.NERVES.cranial} pairs`], ["脊神经", `${M.NERVES.spinal} pairs`]] },
  cns: { text: "中枢神经系统:脑和脊髓。", facts: () => [["脑中的神经元", `约 ${M.NEURONS} 十亿`]] },
  pns: { text: "周围神经系统:中枢神经系统以外的神经和神经节。", facts: () => [['divisions', "躯体神经和自主神经"]] },
  signalsN: { text: "周围神经系统中的信号:传入的(蓝色)从感觉器官进来,传出的(红色)通向肌肉和腺体。", facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: "动作电位沿有髓鞘的轴突在郎飞结之间跳跃:跳跃式传导。", facts: () => [["比……更快", "沿无髓鞘轴突的传导"]] },
  trace: { text: "动作电位经过时,轴突上某一点的膜电位(时间为示意)。", facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: "阈值:电压门控钠通道打开、峰必然产生时的电压。", facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: "一小片膜,上面有一个电压门控 Na⁺ 通道和一个 K⁺ 通道。", facts: () => [['pump', `每消耗一个 ATP,${M.PUMP.na} 个 Na⁺ 出、${M.PUMP.k} 个 K⁺ 进`]] },
  ionsAP: { text: "去极化时 Na⁺ 流入;复极化时 K⁺ 流出。", facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: "突触前的轴突终末。", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: "突触后细胞:另一个神经元、一条肌纤维或一个腺细胞。", facts: () => [['response', "被兴奋或抑制"]] },
  receptors: { text: "受体:神经递质结合时打开的配体门控离子通道。", facts: () => [['specific', "每个受体只结合一种神经递质"]] },
  nt: { text: "神经递质分子穿过突触间隙。", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: "钙离子进入终末:触发释放。", facts: () => [['through', "电压门控 Ca²⁺ 通道"]] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: "脊髓经枕骨大孔离开颅腔。", facts: () => [["脊神经", `${M.NERVES.spinal} pairs`]] },
  legR: { text: "腿,在膝盖骨下方被叩击。", facts: () => [['reflex', "髌腱(膝跳)"]] },
  quad: { text: "股四头肌:被叩击拉长,随即收缩作为反应。", facts: () => [['role', 'effector']] },
  cordR: { text: "脊髓的横切面:灰质在内,白质在外。", facts: () => [["膝跳反射", "一个突触(单突触)"]] },
  sensory: { text: "感觉神经元:它的细胞体位于脊髓旁的背根神经节中。", facts: () => [["进入脊髓", "经背根"]] },
  motor: { text: "运动神经元:它的细胞体在脊髓的灰质中。", facts: () => [["离开脊髓", "经腹根"]] },
  tap: { text: "叩击使髌腱和股四头肌被拉长。", facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: "自主神经通路的起点:脑干和骶段脊髓(副交感),胸段和腰段脊髓(交感)。", facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: "心脏,交感信号使它加快,副交感信号使它减慢(心率为示意值)。", facts: s => [['now', M.cycle(s, 'ans', 2).k ? "副交感:更慢" : "交感:更快"]] },
  symp: { text: "一条交感通路:短的节前纤维通向脊髓旁的交感神经节链,长的节后纤维通向心脏。", facts: () => [["节后纤维释放", 'norepinephrine']] },
  para: { text: "一条副交感通路:迷走神经中长的节前纤维通向心脏处的神经节,节后纤维很短。", facts: () => [["两种纤维都释放", 'acetylcholine']] },
  eyeball: { text: "眼的水平切面。", facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: "视网膜,视神经从这里离开。", facts: () => [['rods', "弱光,无色觉"], ['cones', "颜色和细节"]] },
  lens: { text: "晶状体通过改变形状来聚焦:看近处时更圆,看远处时更扁。", facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? "近:变圆" : "远:变扁"]] },
  objectE: { text: "一个物体忽近忽远。", facts: () => [["视网膜上的像", "倒立"]] },
  rays: { text: "来自物体顶端的光线,被晶状体折射后,在中心下方的视网膜上会聚。", facts: () => [['image', 'inverted']] },
};

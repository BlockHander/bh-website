// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "第8章", title: "共轭化合物与芳香化合物", sub: "苯及其反应",
    body: `
      <p class="lede">当 p 轨道沿着链或绕着环排成一列时,它们的 π 电子会分布到所有这些轨道上。这种分散叫<b>共轭</b>,它使能量降低。在苯中,这一点达到了极致:六个 p 轨道组成封闭的环,六个 π 电子被均匀共享。</p>
      <p>图中是苯的六个 p 轨道和它们形成的 π 电子云,即平面六边形上方和下方的一圈电子密度。六根 C–C 键一样长,都是 140 pm,介于单键和双键之间。</p>
      <p>本章讲共轭二烯与狄尔斯–阿尔德反应、苯为什么异常稳定、判断哪些环具有芳香性的规则,以及苯如何反应:发生取代而保留环,而不是加成。</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "苯的 π 体系",
  },
  {
    kicker: '8.1', title: "共轭二烯", sub: "与狄尔斯–阿尔德反应",
    body: `
      <p class="lede">在 1,3-丁二烯中,两个 C=C 键被一个单键隔开,所以四个 p 轨道全都重叠。这种二烯比两个孤立的双键更稳定,而且作为一个整体来反应。</p>
      <p><b>加成 HBr</b> 得到烯丙基碳正离子,它的正电荷由两个碳分担,所以溴离子可以连在任何一个上:<b>1,2-加成</b>或<b>1,4-加成</b>。低温时 1,2-产物生成得更快(动力学控制);温度较高时,加成是可逆的,更稳定的 1,4-产物(带有取代程度更高的 C=C)逐渐积累(热力学控制)。</p>
      <p><b>狄尔斯–阿尔德反应</b>一步把二烯和烯烃(<b>亲二烯体</b>)连接成环己烯:三个 π 键变成两个新的 σ 键和一个新的 π 键。</p>
      <ul>
        <li>二烯必须是 <b>s-顺式</b>,两端在同一侧,如图所示。</li>
        <li>亲二烯体缺电子时最快,即带有 C=O 或 C≡N 的亲二烯体。</li>
        <li>两个新键都在双方的同一个面上形成,所以亲二烯体上顺式的基团在环中仍是顺式。</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "一个狄尔斯–阿尔德反应",
  },
  {
    kicker: '8.2', title: "苯的稳定性", sub: "比三个双键更稳定",
    body: `
      <p class="lede">环己烯氢化成环己烷放出 ${M.HH.cyclohexene} kJ/mol。如果苯是 1,3,5-环己三烯,即三个孤立的 C=C,放出的热量会是它的三倍:${M.expected()} kJ/mol。</p>
      <p>实际只放出 ${M.HH.benzene} kJ/mol。苯的起点比预期低了 ${M.resonance()} kJ/mol(红色标出的差距):这就是它的<b>共振能</b>,也叫芳香稳定化能。</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>两个凯库勒结构并不是两种来回变换的分子:真实的苯是单一的结构,它的 π 电子均匀地分布在环上。</p>
      <p>这种稳定性体现在它的化学性质上。溴会立刻加到烯烃上,却不理会苯,除非有催化剂;即使有催化剂,它也是取代一个 H,而不是加成,因为加成会破坏芳香环。</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "氢化热",
  },
  {
    kicker: '8.3', title: "芳香性:休克尔规则", sub: "4n + 2 个 π 电子",
    body: `
      <p class="lede">如果一个环是环状的、平面的、整个环上都共轭(每个环原子上都有一个 p 轨道),并且含有</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>个 π 电子,其中 <i>n</i> = 0, 1, 2…为整数,也就是 2、6、10、14…个,它就是<b>芳香</b>的。如果有 4<i>n</i> 个 π 电子(4、8…),平面的环就是<b>反芳香</b>的,比开链更不稳定。</p>
      <p><b>原因。</b>弗罗斯特圆给出 π 能级:把环画成多边形,一个顶点朝下,放在圆内;每个顶点是一个能级。中线以下是成键,以上是反键。六元的苯有一个低能级和两个成对的能级:六个电子正好把它们填满。环丁二烯的四个电子,则有两个未成对,落在一对非键能级上。</p>
      <p><b>离子和杂环也算。</b>环戊二烯基负离子有 6 个 π 电子,是芳香的,这就是环戊二烯酸性异常强的原因(pKa 约 16)。在吡啶中,N 的孤对电子指向环外,不计入;在吡咯中,N 的孤对电子是这六个电子的一部分。</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "环及其弗罗斯特圆",
  },
  {
    kicker: '8.4', title: "亲电芳香取代", sub: "先加成,再放出 H",
    body: `
      <p class="lede">苯的 π 电子进攻强亲电试剂 E<sup>+</sup>。环暂时失去芳香性,然后通过失去 H<sup>+</sup> 再恢复。总的结果是:E 取代了 H。</p>
      <ol>
        <li><b>进攻</b>(慢):一对 π 电子与 E<sup>+</sup> 成键。那个碳变成 sp³,正电荷由其余五个碳共同分担:<b>σ 络合物</b>(芳基正离子)。</li>
        <li><b>失去 H<sup>+</sup></b>(快):碱夺走 sp³ 碳上的 H,芳香环恢复。</li>
      </ol>
      <p>亲电试剂由试剂生成:</p>
      <ul>
        <li><b>硝化</b>:HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>。</li>
        <li><b>卤代</b>:Br<sub>2</sub> 与 FeBr<sub>3</sub>,或 Cl<sub>2</sub> 与 FeCl<sub>3</sub>。</li>
        <li><b>磺化</b>:SO<sub>3</sub> 在 H<sub>2</sub>SO<sub>4</sub> 中。</li>
        <li><b>傅–克烷基化</b>(RCl,AlCl<sub>3</sub>):碳正离子可能重排,而且产物比苯更活泼,可以再次反应。</li>
        <li><b>傅–克酰基化</b>(RCOCl,AlCl<sub>3</sub>):生成酰基正离子,不会重排;生成的酮使环钝化,所以反应停在一次取代。</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "经 σ 络合物的硝化",
  },
  {
    kicker: '8.5', title: "取代基效应", sub: "更快还是更慢,以及在哪里",
    body: `
      <p class="lede">环上已有的基团会改变两件事:环反应的快慢,以及新基团进入的位置。</p>
      <p><b>活化,邻位/对位</b>:向环供电子的基团,通过孤对电子(–OH、–NH<sub>2</sub>、–OR)或诱导效应(烷基)。邻位或对位进攻时,σ 络合物的一种形式使正电荷紧挨着这个基团,从而得到稳定。苯酚硝化:邻位 ${D('phenol').o}%,对位 ${D('phenol').p}%。甲苯:邻 ${D('toluene').o}%,间 ${D('toluene').m}%,对 ${D('toluene').p}%。</p>
      <p><b>钝化,间位</b>:吸电子的基团(–NO<sub>2</sub>、–CHO、–COR、–CN、–CO<sub>2</sub>H、–SO<sub>3</sub>H)。邻位或对位进攻会使正电荷紧挨着已经缺电子的基团,所以间位因此占优。硝基苯:间位 ${D('nitrobenzene').m}%。</p>
      <p><b>卤素</b>是例外:它们通过诱导效应吸电子,所以使环钝化,但它们的孤对电子仍把取代导向邻位/对位。氯苯:邻 ${D('chlorobenzene').o}%,对 ${D('chlorobenzene').p}%。</p>
      <p>设计合成路线时,顺序很重要:要制备间溴硝基苯,先硝化,再溴化。</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "硝化发生在哪里",
  },
];

export const PLATES = {
  ring: { text: "苯:六个 sp² 碳,各带一个 H,排成平面六边形。", facts: () => [['C–C', "140 pm,六根都一样"], ["π 电子", '6']] },
  porb: { text: "六个 p 轨道,每个碳一个,全部平行。", facts: () => [] },
  pi: { text: "π 电子云:六个电子,分布在平面上方和下方的密度环中。", facts: () => [] },
  dienes: { text: "1,3-丁二烯(两端为红色)和乙烯(蓝色)闭合成环己烯。", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["新的 σ 键", '2']] },
  heats: { text: "各自加 H₂ 生成环己烷时放出的热量,以及三个孤立 C=C 应有的热量。", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `苯的氢化热:${M.HH.benzene} kJ/mol。`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "预期热量与实测热量之间的差距:苯的芳香稳定化能。", facts: () => [["共振能", `${M.resonance()} kJ/mol`]] },
  m0: { text: "环己烯:一个 C=C。", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "1,3-环己二烯:两个共轭的 C=C。", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "苯。", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "苯:六个 p 轨道,六个 π 电子。芳香。", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "环丁二烯:四个 π 电子。反芳香,太不稳定,无法保存。", facts: () => [["π 电子", '4']] },
  cp: { text: "环戊二烯基负离子:五个 p 轨道,六个 π 电子。芳香。", facts: () => [["π 电子", '6']] },
  pyridine: { text: "吡啶:像苯,只是一个 CH 换成了 N。它的孤对电子位于环平面内,在 π 体系之外。", facts: () => [["π 电子", '6']] },
  pyrrole: { text: "吡咯:N 的孤对电子是这六个 π 电子的一部分。", facts: () => [["π 电子", '6']] },
  frost: { text: "弗罗斯特圆:把环画成顶点朝下放在圆内;每个顶点是一个 π 能级。", facts: () => [] },
  electrons: { text: "这些能级中的 π 电子,每个能级两个,从最低的开始填。", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["π 电子", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "苯和硝鎓离子(N 为红色)。离去的 H 为蓝色。", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "σ 络合物:正电荷分布在五个碳上(红色),第六个碳是 sp³,连着 H 和 NO₂。", facts: () => [['aromatic', "否,只是暂时"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}:${d.kind}。NO₂ 主要进入的环碳为红色。`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "各硝化产物所占的比例,取自 OpenStax 表 16.1。", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["邻 / 间 / 对", `${d.o} / ${d.m} / ${d.p}`]]; } },
};

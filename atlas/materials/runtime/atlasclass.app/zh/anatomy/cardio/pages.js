// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "无:在两次心跳之间" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "第 6 章", title: "血液、心脏与血管", sub: "血液、作为泵的心脏、血管与血压、淋巴与免疫",
    body: `
      <p class="lede">血液是一种结缔组织,基质是液体。它运输氧、营养物质、激素、废物和热量,抵御病原体,还能通过凝固堵住自己的漏口。</p>
      <p>把一管血离心,它就会分层。这张图显示了结果:</p>
      <ul>
        <li><b>血浆</b>在最上面,约占体积的 ${M.SPUN.plasma}%。</li>
        <li>薄薄的一层<b>白细胞和血小板层</b>,不到 ${M.SPUN.buffy}%。</li>
        <li><b>红细胞</b>在最下面,约占 ${M.SPUN.rbc}%。这个比例就是<b>血细胞比容</b>。</li>
      </ul>
      ${tbl(["血浆部分", 'what', 'role'], M.PLASMA)}
      ${tbl(["有形成分", "多少人", 'role'], M.CELLS)}
      <p>所有血细胞和血小板都来自红骨髓中的干细胞(<b>造血</b>)。本章沿着血液展开:它的细胞、它的血型、泵送它的心脏、运输它的血管,以及把漏出的液体送回来的淋巴系统。</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "离心后的血液",
  },
  {
    kicker: '6.1', title: "红细胞与血红蛋白", sub: "血液如何运输氧",
    body: `
      <p class="lede">红细胞(erythrocyte)就是一个装满血红蛋白的袋子。成熟的红细胞没有细胞核,也没有线粒体,这样就能腾出空间容纳更多血红蛋白,也意味着它不消耗自己运载的任何 O₂。</p>
      <p>每个<b>血红蛋白</b>分子有 ${M.RBC.hemes} 条蛋白链,每条链都含有一个<b>血红素</b>基团,血红素中的一个铁原子能结合一个 O₂,所以一个血红蛋白最多能运载 ${M.RBC.hemes} 个 O₂。在肺中,O₂ 多,血红蛋白就载氧;在组织中,O₂ 少,它就释放。这张图让一个细胞来回穿梭。</p>
      <p>细胞的<b>双凹圆盘</b>形状提供了很大的气体交换表面,还能让它折叠着通过比自己还窄的毛细血管。红细胞最长能存活 ${M.RBC.life} 天;之后脾和肝中的巨噬细胞把它们分解,回收其中的铁,并把血红素转变成<b>胆红素</b>,由肝通过胆汁排出。</p>
      <p>红细胞的生成由<b>促红细胞生成素(EPO)</b>调控,这是肾在血液 O₂ 偏低时(比如在高海拔地区)释放的一种激素。红细胞或血红蛋白太少,就是<b>贫血</b>。</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "载氧与卸氧",
  },
  {
    kicker: '6.2', title: "血型", sub: "ABO 血型和 Rh 血型",
    body: `
      <p class="lede">红细胞表面有一些分子,叫<b>抗原</b>,不同的人各不相同。如果输血时输入的红细胞带有受血者所没有的抗原,受血者的抗体就会与它们结合,使它们凝集(agglutinate)并破裂。</p>
      ${tbl(['type', "红细胞上的抗原", "血浆中的抗体", "可以接受红细胞的来源"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>规则是:供血者的红细胞不能带有受血者所没有的抗原。所以 O 型(没有 A 抗原或 B 抗原)可以把红细胞给任何人,是<b>万能供血者</b>;AB 型(没有抗 A 或抗 B 抗体)可以接受任何人的血,是<b>万能受血者</b>。这张图依次点亮每一种血型。</p>
      <p><b>Rh</b> 血型多了一种抗原(D):Rh 阳性的人有它,Rh 阴性的人没有。与抗 A 和抗 B 不同,抗 Rh 抗体只在接触之后才产生,比如 Rh 阴性的母亲怀了 Rh 阳性的胎儿;之后再怀 Rh 阳性的胎儿时就可能受到攻击(新生儿溶血病),给母亲注射一种药物就能预防。</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A 型、B 型、AB 型和 O 型",
  },
  {
    kicker: '6.3', title: "心脏与血液的路径", sub: "四个腔、四个瓣膜、两条循环",
    body: `
      <p class="lede">心脏是并排的两个泵。右侧把血液泵向肺;左侧把血液泵向身体其他部分。</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>瓣膜使血流只朝一个方向:心房和心室之间有<b>三尖瓣</b>和<b>二尖瓣</b>(僧帽瓣),血液离开心室的地方有<b>肺动脉瓣</b>和<b>主动脉瓣</b>这两个半月瓣。它们关闭时产生心音,即“咚”(房室瓣)和“嗒”(半月瓣)。</p>
      <p><b>肺循环</b>短而压强低;<b>体循环</b>到达每个器官,所以左心室的壁厚得多。两侧每次心跳泵出的血量相同。心肌本身由<b>冠状动脉</b>供血;一条冠状动脉堵塞,就会使一部分心肌壁缺血:这就是心脏病发作(心肌梗死)。</p>
      <p>这张图追踪血液在两条循环中的流动,O₂ 少的地方是蓝色,O₂ 多的地方是红色,依次点亮每一站。图是从正面画的,所以心脏的右侧在你的左边。</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "两条循环",
  },
  {
    kicker: '6.4', title: "心跳与心电图", sub: "传导系统",
    body: `
      <p class="lede">心肌能自己跳动。特殊的细胞设定节律,并按顺序传播每个信号,所以心房先于心室收缩。</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>窦房结自己每分钟会发放 ${M.SA[0]}–${M.SA[1]} 次;静息时,副交感的迷走神经使它减慢到约 ${M.HR} 次。房室结约 ${M.AV_MS} ms 的延搁,给心房留出时间把血排空。</p>
      <p><b>心电图(ECG)</b>从皮肤上记录这些信号:</p>
      <ul>
        <li><b>P 波:</b>心房去极化(随后收缩)。</li>
        <li><b>QRS 波群:</b>心室去极化(随后收缩)。心房同时复极化,被掩盖在其中。</li>
        <li><b>T 波:</b>心室复极化。</li>
      </ul>
      <p>当曲线(形状为示意,每分钟 ${M.HR} 次心跳)画出相应的波时,这张图就点亮传导系统的相应部分。</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "信号与曲线",
  },
  {
    kicker: '6.5', title: "心动周期与心输出量", sub: "收缩期、舒张期,以及心脏泵出多少血",
    body: `
      <p class="lede">一次心跳,即收缩(<b>收缩期</b>)加舒张(<b>舒张期</b>),是一个心动周期。每分钟 ${M.HR} 次心跳时,它持续 60/${M.HR} s = ${M.CC_MS} ms。</p>
      <ul>
        <li><b>心房收缩期,</b>约 ${M.CC.atrial} ms:心房把血补满心室。</li>
        <li><b>心室收缩期,</b>约 ${M.CC.vsys} ms:心室收缩,房室瓣关闭,半月瓣打开,血液被射出。</li>
        <li><b>舒张期,</b>约 ${M.CC.diast} ms:各腔舒张并充盈。大部分充盈在这时被动完成。</li>
      </ul>
      <p>左心室充盈到约 ${M.EDV} mL(<b>舒张末期容积</b>),泵出约 ${M.SV} mL,这就是<b>每搏输出量</b>,剩下约 ${M.ESV} mL。这张图画出了一个周期中的容积变化(时间为示意)。</p>
      <p><b>心输出量</b>是每分钟泵出的血量:</p>
      <p class="eq">CO = HR × SV = ${M.HR} 次/min × ${M.SV} mL = ${M.HR * M.SV} mL/min ≈ ${M.CO} L/min</p>
      <p>大约相当于每分钟泵出全身的血量。运动可以使它增加好几倍,既靠提高心率(交感神经、肾上腺素),也靠增大每搏输出量(收缩更强;充盈更多,即<b>弗兰克-斯塔林</b>机制)。</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "充盈与排空",
  },
  {
    kicker: '6.6', title: "血管与血压", sub: "动脉、毛细血管、静脉;收缩压、舒张压和平均压",
    body: `
      <p class="lede">动脉把血液从心脏运走,静脉把血液运回,二者之间的毛细血管,是与组织进行物质交换的地方。</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p><b>血压</b>是血液对血管壁的作用力。在大动脉中,它随每次心跳而波动:成年人的正常值是 <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>,即收缩压/舒张压。推动血流的平均值是<b>平均动脉压</b>:</p>
      <p class="eq">MAP = 舒张压 + (收缩压 − 舒张压)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(舒张压所占的权重更大,因为心脏处于舒张期的时间更长。)压强沿着循环路径稳步下降,在<b>小动脉</b>处下降最陡,小动脉的肌肉壁决定每个器官得到多少血液。到了静脉,压强已经很低,所以静脉靠瓣膜和周围骨骼肌的挤压把血液送回心脏。这张图画出了沿体循环的压强(形状为示意),随每次心跳而搏动。</p>
      <p>长期的高血压(<b>高血压症</b>)会使心脏负担过重,并损伤血管;它常常没有症状。</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "沿途的压强",
  },
  {
    kicker: '6.7', title: "淋巴与免疫", sub: "淋巴系统;先天性防御与适应性防御",
    body: `
      <p class="lede">在毛细血管处,漏出的液体比回收的多一点。<b>淋巴系统</b>收集这些液体,此时它被称为<b>淋巴</b>,并通过心脏附近的静脉把它送回血液。</p>
      <p>在途中,淋巴流经<b>淋巴结</b>,被过滤。淋巴结中的淋巴细胞会遇到淋巴带来的任何病原体,所以感染时淋巴结会肿大。其他淋巴器官有<b>脾</b>(过滤血液,清除衰老的红细胞)、<b>胸腺</b>(T 细胞在此成熟)和红骨髓(所有血细胞在此生成)。</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>先天性防御在几分钟到几小时内作出反应,每次都一样。适应性反应第一次需要几天,但它有特异性,并留下<b>记忆细胞</b>,所以再次接触时,反应又快又强。<b>疫苗</b>就利用了这一点:无害形式的抗原提前训练适应性免疫系统。</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "液体回到血液",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["当前点亮", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["正在发放", condNow(s)]] });
const typ = t => ({ text: `${t.type} 型:抗原 ${t.antigens.join(' and ') || 'none'};血浆抗体 ${t.antibodies}。`, facts: () => [["可以接受来自", receives(t)]] });
export const PLATES = {
  tube: { text: "离心后的一管血。", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["白细胞和血小板层", `低于${M.SPUN.buffy}%`], ["红细胞", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "压实的红细胞:血细胞比容。", facts: () => [['hematocrit', `约 ${M.SPUN.rbc}%`]] },
  buffy: { text: "白细胞和血小板层:白细胞和血小板。", facts: () => [["白细胞", "5000–10,000 个/µL"]] },
  plasma: { text: "血浆:主要是水,含有蛋白质和溶解的溶质。", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "肺中的一个肺泡,那里 O₂ 多。", facts: () => [['hemoglobin', "载 O₂"]] },
  tissueSide: { text: "身体组织,那里 O₂ 少。", facts: () => [['hemoglobin', "释放 O₂"]] },
  rbcCell: { text: "一个红细胞:没有细胞核的双凹圆盘。", facts: () => [['lives', `最长 ${M.RBC.life} 天`], ["在……调控下生成", "促红细胞生成素(EPO)"]] },
  hb: { text: "血红蛋白的血红素基团,每个都含有一个铁原子。", facts: () => [["每个血红蛋白结合的 O₂", `上至 ${M.RBC.hemes}`]] },
  o2: { text: "与血红蛋白结合的氧。", facts: s => [["当前已结合的位点", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "每种血型在血浆中携带的抗体:针对它所没有的抗原。", facts: s => [["点亮的血型", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "血液在两条循环中流动:O₂ 少的地方是蓝色,O₂ 多的地方是红色。", facts: s => [["当前点亮", pathNow(s).name]] },
  heartC: { text: "心脏,透明显示。", facts: () => [["静息呼吸频率", `每分钟约 ${M.HR} 次心跳`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "心电图:P 波、QRS 波群、T 波(形状为示意)。", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "左心室在一个周期中的容积(时间为示意)。", facts: () => [['end-diastolic', `约 ${M.EDV} mL`], ["每搏输出量", `约 ${M.SV} mL`], ['end-systolic', `约 ${M.ESV} mL`]] },
  phases: { text: "一个 800 ms 周期的三个阶段。", facts: () => [["心房收缩期", `${M.CC.atrial} ms`], ["心室收缩期", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "心室随着容积的变化而膨胀和收缩。", facts: () => [["心输出量", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/min`]] },
  artery: { text: `动脉:${M.VESSELS[0][1]}。`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `毛细血管:${M.VESSELS[1][1]}。`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `静脉:${M.VESSELS[2][1]}。`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "沿体循环的压强(形状为示意):在动脉中搏动,在小动脉处下降最多。", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "平均动脉压。", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "一条毛细血管:漏出的液体比回流的多。", facts: () => [["漏出的液体", "被收集为淋巴"]] },
  lymphVessel: { text: "淋巴管,有瓣膜,把淋巴运向心脏。", facts: () => [["汇入", "心脏附近的静脉"]] },
  node: { text: "一个淋巴结,正在过滤淋巴。", facts: () => [['swells', "感染期间"]] },
  lymphocytes: { text: "淋巴结中的淋巴细胞:B 细胞和 T 细胞。", facts: () => [["B 细胞", 'antibodies'], ["T 细胞", "起协调作用;杀死被感染的细胞"]] },
  veinL: { text: "心脏附近的一条静脉,淋巴在此回到血液。", facts: () => [['vein', 'subclavian']] },
};

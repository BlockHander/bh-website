// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第8章", title: "制造与生产", sub: "设计如何变成产品",
    body: `
      <p class="lede">每件产品都是由三件事的某种组合制成的：切去材料、添加材料，或把材料成形，然后再把零件连接起来。</p>
      <p>本章讲这些<b>制造技术</b>:<b>去除</b>(车削、铣削、钻孔)、<b>增材</b>(3D 打印)、<b>成形</b>(铸造、注塑、真空成型、挤出)和<b>连接</b>,以及 <b>CNC</b> 机床和 <b>CAD/CAM</b> 如何把计算机模型与机器联系起来。</p>
      <p>然后转向<b>生产系统</b>:单件、批量、大量和连续生产；单件成本如何随产量下降，并算出<b>盈亏平衡点</b>;<b>精益</b>生产、<b>准时制</b>和<b>自动化</b>。最后是<b>面向制造的设计</b>:设计出容易、便宜地制造和装配的产品。</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "在车床上车削的棒料",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "切削加工", sub: "把材料切除",
    body: `
      <p class="lede"><b>去除</b>(减材)加工通过去掉材料来得到形状：锯、钻、在车床上<b>车削</b>、<b>铣削</b>、雕刻、激光切割。</p>
      ${tbl(['process', "如何切削", 'makes'], [["<b>车削</b>", "工件旋转；刀具沿它进给", "圆形零件：轴、销、旋钮"], ["<b>铣削</b>", "旋转的多齿刀具在固定的工件上移动", "平面、槽、凹腔"], ["<b>钻孔</b>", "旋转的钻头向下钻入", 'holes'], ["<b>激光切割</b>", "聚焦的光束熔化或烧出一条线", "由板材得到的平面轮廓"]])}
      <p>把一根 ${Tn.D0} mm 的铝棒沿 ${Tn.L} mm 长度车到 ${Tn.D1} mm,会损失</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>也就是这段棒料的 ${r0(Tn.frac * 100)}%,变成<b>切屑</b>。在 ${Tn.n} rpm 时，它的表面经过刀具的速度是 π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/min,即切削速度。</p>
      <p>去除加工精确，表面光洁，几乎适用于任何固体材料，而且毛坯容易买到。但对复杂形状来说它很慢，还浪费材料(金属切屑至少可以回收)。</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "把棒料车细",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "递进", sub: "一层一层地堆叠成形",
    body: `
      <p class="lede"><b>增材制造</b>(3D 打印)根据 CAD 模型，一次一薄层地造出零件，只把材料放在零件需要的地方。</p>
      ${tbl(['process', "作用方式", 'materials'], [["<b>FDM</b>", "加热的喷嘴挤出一根塑料丝", "PLA、ABS、PETG"], ["<b>SLA</b>", "激光或光使液态树脂固化", "光敏树脂"], ["<b>SLS</b>", "激光熔合一层粉末", "尼龙、金属粉末"]])}
      <p>打印时间主要取决于层数。一个高 ${P.h} mm 的零件，层厚 ${P.layer} mm,需要 ${P.h} ÷ ${P.layer} = ${P.layers} 层；每层约 ${P.perLayer} s,则</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>层厚减半，时间翻倍，但曲面上的台阶会更平滑。</p>
      <p>增材不需要工装，所以每个零件都可以不同：非常适合原型、单件和切削或模塑做不出的复杂内部形状。它每个零件都很慢，层间使零件在跨层方向上更弱，表面也比机加工或模塑粗糙。</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "一个逐层打印的零件",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "铸造与模塑", sub: "让液态材料凝固成形",
    body: `
      <p class="lede"><b>成形</b>加工不去除任何材料来塑造形状：把材料熔化后在模具中凝固，或者把它软化后压、吹或拉成形。</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>图中演示一个<b>注塑</b>周期：模具合紧，螺杆把熔融塑料推入，零件冷却定型，模具打开，顶针把零件顶出。${I.cycle} s 的周期、${I.cavities} 个型腔的模具，每小时做出</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>钢模精密而昂贵(几千到几十万美元),所以注塑只有在大批量时才划算；一旦达到，零件便宜、精确，出模即成品，卡扣和凸台之类的特征也不需要另外装配。</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "一个注塑成型循环",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "真空成型与挤出", sub: "板材与型材",
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p><b>真空成型</b>:把热塑性板材(HIPS、PETG、亚克力)夹紧，加热到变软,<b>成型模</b>升起顶入板材；下面的空气被抽走，把板材紧紧地吸附在上面。成型模需要<b>拔模斜度</b>(带锥度的侧面)和圆角，零件才能取下来，而深的形状会使板材变薄。模具很便宜(甚至可以用木头或 MDF),所以适合小批量的托盘、包装和罩壳。</p>
      <p><b>挤出</b>是把材料压过成形的<b>模口</b>,像从管子里挤牙膏，做出一根全长截面都相同的长件。塑料管、窗框、铝型材和橡胶密封条都是挤出的，然后再切成定长。它是连续的：每分钟 ${M.EXT.speed} m,一条生产线每小时做出 ${M.EXT.perHour} m。</p>
      <p><b>弯曲</b>和<b>冲压</b>也能不加热(金属)或加热(亚克力的线弯曲)地使板材成形。</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "真空成型与挤出",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "连接", sub: "永久连接与临时连接",
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p><b>永久性</b>接头不损坏就无法拆开;<b>临时性</b>接头可以拆开，用于维修、升级或产品寿命结束时的回收，这也是设计者越来越多地选择螺钉和卡扣而不是胶水的原因。</p>
      <p>胶接接头的设计要让胶水在大面积上受<b>剪切</b>。搭接 ${G.w} × ${G.l} mm、环氧胶剪切强度约 ${G.tau} MPa 的搭接接头，能承受</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>搭接面积加倍，承载也加倍。胶水抗<b>剥离</b>很弱，所以接头的形状要设计得避免剥离。</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "一个铆钉、一个螺栓和一处胶接",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "CNC 与 CAD/CAM", sub: "从模型到机器",
    body: `
      <p class="lede"><b>CAD</b>(计算机辅助设计)给零件建模。<b>CAM</b>(计算机辅助制造)软件把模型变成<b>刀具路径</b>,并写成 <b>G 代码</b>,即带编号的动作，供 <b>CNC</b>(计算机数控)机床执行：雕刻机、铣床、车床、激光切割机和 3D 打印机。</p>
      <p>像 <code>G01 X200 Y0 Z−2 F${C.feed}</code> 这样的一行，意思是：沿直线移动到 X = 200、Y = 0 mm,深度 2 mm,进给速度每分钟 ${C.feed} mm。</p>
      <p>图中雕刻一个 ${C.w} × ${C.h} mm 的矩形，深 ${C.depth} mm,每刀 ${C.step} mm。每一刀走完 ${C.per} mm 的周长:</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>CNC 精确而且<b>可重复</b>:第一百个零件与第一个一样。程序可以编辑并重复使用，一位操作员可以操作几台机床，复杂的形状也不需要额外的技能。机床昂贵，调试和编程也需要时间，所以简单零件的极小批量，可能仍然用手工制作。</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "CNC 雕刻机分多道切削",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "生产规模", sub: "单件、批量、大量、连续",
    body: `
      ${tbl(['scale', "它是什么", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>随着规模的扩大，每件产品的成本下降，因为工装、机器和调试的固定成本由更多的产品分担；但系统也变得没那么灵活。</p>
      <ul>
        <li><b>单件生产</b>:熟练的劳动力、通用工具、每件成本高，但正好是客户想要的。</li>
        <li><b>批量生产</b>:夹具、样板和模具使每一批更快；批次之间要调整生产线，这会造成停工时间。</li>
        <li><b>大量生产</b>:专用机器、生产线，以及半熟练或自动化的作业；投资巨大，每件成本极低。</li>
        <li><b>连续生产</b>:工厂不停歇地运转，因为让熔炉或造纸机停下再重启的代价太大。</li>
      </ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "四种生产规模",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "成本与产量", sub: "盈亏平衡图",
    body: `
      <p class="lede">每种工艺都有<b>固定成本</b>(工装、调试),只付一次；还有<b>可变成本</b>(材料、机时、人工),每个零件都要付。单件成本是</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>以一个塑料外壳为例(假想数字)。<b>3D 打印</b>:调试约 $${Co.fdm[0]},每个零件 $${Co.fdm[1]}。<b>注塑</b>:一副 $${k(Co.inj[0])} 的模具，之后每个零件 $${f(Co.inj[1], 2)}。做 100 个时，总成本分别是 $${f(M.perUnit(Co.fdm, 100), 2)} 和 $${f(M.perUnit(Co.inj, 100), 2)} 每个；做 5,000 个时，是 $${f(M.perUnit(Co.fdm, 5000), 2)} 和 $${f(M.perUnit(Co.inj, 5000), 2)}。两者在总成本相等处达到盈亏平衡:</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>此时每个零件约 $${f(Co.c, 2)}。低于约 ${k(Co.n)} 个零件时，打印更便宜；高于它，注塑胜出，而且模具成本被摊得越薄，就越便宜。这就是为什么原型和小批量用打印或机加工，批量生产的零件用注塑。</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "单件成本与产量的关系",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "精益、JIT 与自动化", sub: "让生产高效",
    body: `
      <p class="lede"><b>精益生产</b>源于丰田生产方式，它去除一切增加成本却不增加价值的东西。它列出了七种浪费:${M.WASTES.join(', ')}。</p>
      <p><b>准时制</b>(JIT)在需要零件的时候才送到，而不是送进仓库：很少资金被库存占用，故障也能立刻发现，但一次延误的送货就会让生产线停下来。<b>看板</b>卡片发信号说明何时需要更多零件。<b>节拍时间</b>让生产线按需求的节奏运转:</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p><b>自动化</b>用机器和<b>机器人</b>完成重复、精确、繁重或危险的工作：焊接车身、喷漆、码垛。机器人昼夜工作，质量稳定，但购买和编程的成本很高，还会取代一些工作;<b>协作机器人</b>则能安全地与人并肩工作。图中，机器人从传送带上取下每个零件，传送带正好在需要的时候送来一个，再把它放到托盘上。</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "一个机器人在拾取和放置",
  },
  {
    kicker: "C4.1 · IB Design Technology HL", title: "面向制造的设计", sub: "零件更少，装配更容易",
    body: `
      <p class="lede"><b>面向制造的设计</b>(DfM)使产品容易、便宜地制造;<b>面向装配的设计</b>(DfA)使它能快速地装在一起。产品的大部分成本，在设计阶段做出的决定中就已经确定了。</p>
      <ul>
        <li><b>减少零件数量</b>:合并零件；用模塑出的卡扣代替增加螺钉。</li>
        <li><b>为工艺而设计</b>:模塑要有拔模斜度和均匀的壁厚；钻孔用标准孔径；采用所选工艺能做出的形状。</li>
        <li><b>为材料而设计</b>:标准的坯料尺寸；更少的不同材料，这也使回收更容易。</li>
        <li><b>为装配而设计</b>:对称或有明显定位特征、只有一种装法的零件，自定位的特征，从一个方向(自上而下)装配。</li>
      </ul>
      <p>图中的外壳(时间为典型估计值)原有 ${D.nBefore} 个零件，装配要 ${D.tBefore} s。改用模塑的卡扣钩重新设计后，只有 ${D.nAfter} 个，装配要 ${D.tAfter} s。每年生产 ${k(D.units)} 件，可以节省</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>卡扣连接使模具更复杂，这笔成本只付一次。面向拆卸的设计还会问相反的问题：它能不能被拆开来维修和回收?</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "八个零件被重新设计成两个",
  },
];

export const PLATES = {
  lathe: { text: "车床：卡盘夹住并旋转工件。", facts: () => [['speed', `${Tn.n} rpm`], ["切削速度", `${r0(Tn.v)} m/min`]] },
  bar: { text: `一根 ${Tn.D0} mm 的铝棒。`, facts: s => [['turned', `${Tn.L} mm 的 ${r0(100 * M.cutAt(M.U(s, 'wasting')))}%`]] },
  tool: { text: "切削刀具，沿着旋转的棒料进给。", facts: () => [["切削深度", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "切屑：被切掉的材料，呈碎屑状。去除加工产生的废料。", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "一台 FDM 3D 打印机。", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "打印头描出每一层。", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "零件，逐层建成。", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["打印时间", `${f(P.time, 1)} h`]] },
  barrel: { text: "加热的料筒和螺杆：熔化并注射。", facts: () => [] },
  mold: { text: "钢模：两个半模。", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "模塑件：熔融塑料在型腔中凝固定型。", facts: () => [['cycle', `${I.cycle} s`], ["每小时零件数", k(I.perHour)]] },
  ejector: { text: "顶针把零件顶出。", facts: () => [] },
  former: { text: "成型模，侧面带拔模斜度。", facts: () => [] },
  sheet: { text: "热塑性板材：被加热，然后被真空吸到成型模上。", facts: () => [] },
  heater: { text: "加热器。", facts: () => [] },
  extrusion: { text: "挤出的 U 形槽：整条截面相同。", facts: () => [['speed', `${M.EXT.speed} m/min`], ["每小时", `${M.EXT.perHour} m`]] },
  rivet: { text: "铆钉：永久连接。", facts: () => [] },
  bolt: { text: "螺母和螺栓：临时连接。", facts: () => [] },
  glue: { text: "一处胶接搭接接头，受剪切。", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "毛坯，夹在工作台上。", facts: () => [] },
  groove: { text: "切削一道一道加深。", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "主轴和刀具，由 G 代码驱动移动。", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `${cap(n)}生产:${d}。`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "3D 打印：固定成本低，单件成本高。", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "注塑：固定成本高，单件成本低。", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "盈亏平衡：两者的单件成本相同。", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "正在考虑的产量。", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "一条工业机器人手臂。", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "准时送来零件的传送带。", facts: () => [] },
  pallet: { text: "机器人装载的托盘。", facts: () => [] },
  before: { text: "原来的外壳。", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "为装配重新设计：卡扣钩模塑在底座上。", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["节省一年", `${k(D.hours)} h`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 6 章", title: "机构", sub: "改变运动和力",
    body: `
      <p class="lede">机构接收输入的运动和力，把它们变成产品所需要的输出：更快或更慢，更强或更弱，圆周的或直线的，朝这个方向或那个方向。</p>
      <p>本章先讲四种<b>运动</b>,然后是最简单的机构<b>杠杆</b>,以及每个机构共有的概念:<b>机械利益</b>、<b>速比</b>和<b>效率</b>。</p>
      <p>接着讲<b>连杆机构</b>、<b>齿轮</b>(圆柱齿轮、惰轮、复合齿轮、蜗杆、齿条与小齿轮、锥齿轮)、<b>带和链</b>,以及<b>凸轮</b>,每种都有算例，最后为一件产品选择机构。</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "四种进行",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "运动的类型", sub: "直线、旋转、往复、摆动",
    body: `
      ${tbl(['motion', "它是什么", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>大多数机器输入一种运动，输出另一种运动。电动机给出<b>旋转</b>运动；机构可以把它变成线锯锯条的<b>往复</b>运动(曲柄滑块)、汽车车窗的<b>直线</b>运动(齿条与小齿轮),或雨刷的<b>摆动</b>扫动(曲柄摇杆)。</p>
      <p>每个机构还要在力和距离之间做交换。它可以使输出的力大于输入的力，但代价是输出移动的距离更短，所以输入的功，即力 × 距离，永远不会少于输出的功。</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "直线、旋转、往复和摆动",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "杠杆", sub: "机械利益与速度比",
    body: `
      <p class="lede"><b>杠杆</b>是绕着一个枢轴(<b>支点</b>)转动的刚性杆。在一点施加的<b>动力</b>使另一点的<b>负载</b>移动。</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>对支点取力矩，动力 × 它的距离 = 负载 × 它的距离。一根撬棒，支点动力一侧长 ${L.a} m,负载一侧长 ${L.b} m,要撬起 ${L.load} N 的负载，需要的动力是</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p><b>机械利益</b>(MA)是负载 ÷ 动力。<b>速比</b>(VR)是动力移动的距离 ÷ 负载移动的距离：这里动力端摆动的距离是负载端的 ${f(L.MA, 0)} 倍，所以 VR 也是 ${f(L.MA, 0)}。没有摩擦时 MA = VR;在真实的机构中 MA 更小。</p>
      <p>第 2 类杠杆的 MA 总是大于 1。第 3 类杠杆的 MA 小于 1:它们放弃力来换取距离和速度，你的前臂就是这样。</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "一个第 1 类杠杆，以及第 2 类和第 3 类",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "连杆机构", sub: "曲柄摇杆与平行运动",
    body: `
      <p class="lede"><b>连杆机构</b>是由枢轴连接起来的一组刚性连杆。它把运动传到需要的地方，并且可以改变运动的方向、大小或力。</p>
      ${tbl(['linkage', "作用", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>曲柄摇臂</b>是一根 L 形的杠杆，枢轴在拐角处。图中输入臂长 ${Bl.a} mm,输出臂长 ${Bl.b} mm。一个 ${Bl.F} N 的推力移动 ${Bl.x} mm,得到</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>方向与输入成直角。如果忽略摩擦，输入和输出的功相同,${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm。</p>
      <p>右边的<b>平行连杆机构</b>用两根等长的连杆，两端的枢轴间距相同：四个枢轴始终构成平行四边形，所以托盘从盒子里摆出来时保持水平。</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "一个曲柄摇杆和一个平行连杆",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "齿轮", sub: "速度比、惰轮与转矩",
    body: `
      <p class="lede"><b>圆柱齿轮</b>是装在平行轴上的带齿轮子。啮合的齿不会打滑，所以传动是精确的，两个齿轮的转向相反。</p>
      <p>主动轮的每个齿推动从动轮的一个齿，所以它们的转速与齿数成反比:</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>输出转得慢 ${f(S.VR, 0)} 倍，忽略摩擦时,<b>转矩</b>(转动的力)是原来的 ${f(S.VR, 0)} 倍：小齿轮带动大齿轮是减速增力；大齿轮带动小齿轮是增速。</p>
      <p>它们之间的 ${S.zi} 齿齿轮是<b>惰轮</b>。它以 ${r0(S.ni)} rpm 转动，但在比值中被约掉了(${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1})。它用来使从动轮与主动轮转向<b>相同</b>,或者跨越两根轴之间的空隙。</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "一个主动轮、一个惰轮和一个从动轮",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "复合轮系", sub: "小空间里的大传动比",
    body: `
      <p class="lede">一对圆柱齿轮很少能给出超过约 6:1 的比值，否则从动轮会变得巨大。<b>复合轮系</b>把两个齿轮装在一根轴上，使比值相乘。</p>
      <p>图中，电动机小齿轮 A(${C.A} 齿)带动 B(${C.B} 齿)。固定在 B 的轴上的是 C(${C.C} 齿),它带动 D(${C.D} 齿)。B 和 C 一起转动。</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>中间轴的转速是 ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm。单独一对齿轮要达到同样的比值，需要一个 ${C.A * C.VR} 齿的齿轮。每一对啮合都会使方向反转，所以经过两对之后,D 与电动机转向相同。时钟、食物搅拌器、电动螺丝刀和变速箱都是复合轮系。</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "一个两级复合轮系",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "蜗杆、齿条与锥齿轮", sub: "改变轴线或运动方式的齿轮",
    body: `
      ${tbl(['gear', "作用", "应用于"], [
        ["<b>蜗杆与蜗轮</b>", "像螺杆一样的蜗杆驱动轴线成 90° 的蜗轮；一步就得到很大的减速；通常不能反向驱动(自锁)", "吉他调弦钮、大门、起重机"],
        ["<b>齿条与小齿轮</b>", "小齿轮在带齿的杆上转动：旋转 ↔ 直线", "汽车转向、台钻、推拉门"],
        ["<b>锥齿轮</b>", "锥形的齿轮，装在成一定角度(通常是 90°)的轴上", "手摇钻、汽车差速器"],
      ])}
      <p>单头<b>蜗杆</b>每转一圈使蜗轮前进一个齿，所以配 ${W.z} 齿的蜗轮时</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>代价是效率：蜗杆在蜗轮的齿上滑动，所以大部分输入以热的形式损失掉了。</p>
      <p><b>齿条与小齿轮</b>在小齿轮每转一圈时，使齿条移动小齿轮分度圆的一个周长。一个 ${Rk.z} 齿、模数 ${Rk.m} mm 的小齿轮，分度圆直径为 ${Rk.z} × ${Rk.m} = ${Rk.d} mm:</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "蜗杆与蜗轮、齿条与小齿轮、一对锥齿轮",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "滑轮、皮带与链条", sub: "在相距较远的轴之间传动",
    body: `
      <p class="lede"><b>带</b>把相隔一定距离的两根轴上的带轮连起来。两个轮缘都以带的速度运动，所以它们的转速与直径成反比。</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>带传动安静、便宜、不需要润滑，还能吸收冲击；平带或 V 带在过载时会<b>打滑</b>,这保护了机器，但使比值不精确。齿形(同步)带不会打滑，所以用在轴必须保持同步的地方，如 3D 打印机。</p>
      <p><b>链条与链轮</b>用齿以同样方式工作，所以也不会打滑。在自行车上，一个 ${Bk.ring} 齿的链盘带动一个 ${Bk.sprocket} 齿的链轮，脚踏板每转一圈，后轮转 ${f(Bk.turns, 0)} 圈；一个 ${Bk.wheel} m 的车轮于是滚过</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>这里的比值是<i>增</i>速：用放弃的力换来速度。</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "皮带传动",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "凸轮与从动件", sub: "旋转运动变成定时的升降",
    body: `
      <p class="lede"><b>凸轮</b>是装在转轴上的异形圆盘。靠在它边缘上的<b>从动件</b>随着它的转动而升降，把旋转运动变成设计者所画定的任意时序的往复运动。</p>
      ${tbl(['cam', "从动件的运动"], [["<b>偏心轮</b>(偏离中心的圆)", "平滑、连续的上升与下降"], ["<b>梨形</b>", "一段长长的<b>停留</b>(不动),然后上升、下降"], ["<b>蜗牛形(落下)</b>", "缓慢上升，然后突然落下；只能朝一个方向转"], ["<b>心形</b>", "以恒定速度平稳地上升和下降"]])}
      <p>图中的梨形凸轮基圆为 ${M.CAM.R0} mm,凸起部分把一个<b>尖顶</b>从动件顶起 ${M.CAM.lift} mm。它的<b>位移图</b>显示从动件的升程与凸轮转角的关系：停留 180°,上升 90°,下降 90°。凸轮转一圈就是一个周期。</p>
      <p>从动件可以是<b>尖顶</b>(精确但磨损快)、<b>滚子</b>(摩擦小，用于高速凸轮)或<b>平底</b>。它们靠重力或弹簧压在凸轮上。凸轮控制汽车发动机气门的时序，也带动许多自动机械和玩具。</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "梨形凸轮及其位移图",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "效率", sub: "输出功除以输入功",
    body: `
      <p class="lede">摩擦、弯曲和打滑，使每个机构输入的功有一部分被浪费，大多变成了热。<b>效率</b>是以有用功的形式输出的比例:</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>图中的滑轮组有 ${Tk.n} 段绳子吊着动滑轮，所以 VR = ${Tk.VR}。它用 ${Tk.effort} N 的动力吊起 ${Tk.load} N:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>把负载吊高 ${Tk.h} m,就要拉 ${f(Tk.n * Tk.h, 1)} m 的绳子：输入功 ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J,输出的有用功 ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J。其余的 ${r0(Tk.win - Tk.wout)} J 使滑轮的轴承和绳子发热。</p>
      <p>功率也是如此：一个输入 ${Gb.pin} W、输出 ${Gb.pout} W 的变速箱，效率为 ${r0(Gb.eff * 100)}%。润滑、滚珠轴承和更少的级数能提高效率。</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "一个滑轮组及其做的功",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "选择机构", sub: "一个玩具车的变速箱",
    body: `
      <p class="lede">选择机构，要从产品需要的运动和现有的运动出发：运动的种类、速度和力、方向、空间、成本、噪声和效率。</p>
      <p>一辆玩具车的小电机转速为 ${Cr.motor} rpm;它的车轮应该以约 ${Cr.wheel} rpm 转动。它需要</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>蜗杆与蜗轮</b>,${f(Cr.VR, 0)} 齿`, "一级，结构紧凑，把传动转过 90° 传到车轴", `效率低(典型值约 ${r0(Cr.worm * 100)}%),耗电快`],
        [`<b>复合圆柱齿轮</b>,${Cr.p}→${Cr.g1} 和 ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)};效率约 ${r0(Cr.eff2 * 100)}%(典型值每级 ${r0(Cr.spur * 100)}%)`, "零件更多；需要平行轴"],
        ["<b>带</b>", "安静、便宜，靠打滑保护电机", `${f(Cr.VR, 0)}:1 的带轮会大得离谱`],
      ])}
      <p>对电池供电的玩具，复合轮系胜出：两个便宜的模塑级给出比值，浪费的能量很少。蜗杆则更适合缓慢、自锁的传动，例如车库门或千斤顶，在那里防止负载滑回比效率更重要。</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "一个驱动车轮的两级变速箱",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `${cap(n)}运动:${d}。`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "支点：枢轴。", facts: () => [] },
  crowbar: { text: "第 1 类杠杆：支点在动力和负载之间。", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["MA = VR", f(L.MA, 0)]] },
  lload: { text: "载荷，靠近支点。", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "动力，远离支点：力是六分之一，距离是六倍。", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "第 2 类(负载在中间)和第 3 类(动力在中间)。", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "曲柄摇臂：一根 L 形杠杆。它把运动转过 90°。", facts: () => [['arms', `${Bl.a} mm,${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "输入的推力。", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "输出的举升。", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "平行连杆机构：四个枢轴始终构成平行四边形，所以托盘保持水平。", facts: () => [] },
  driver: { text: "主动齿轮，装在电机轴上。", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "惰轮：它使从动轮反向，但不改变比值。", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "从动轮：齿数是三倍，转速是三分之一。", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "固定各轴的框架。", facts: () => [] },
  gA: { text: "齿轮 A,电机的小齿轮。", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "齿轮 B 和 C 共用一根轴，所以一起转动：比值相乘。", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "齿轮 D,输出齿轮。", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "轴和电机。", facts: () => [] },
  worm: { text: "蜗杆与蜗轮：单头蜗杆每转一圈，蜗轮前进一个齿。", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: "齿条与小齿轮：旋转运动变成直线运动。", facts: () => [["节圆直径", `${Rk.d} mm`], ["每转一圈的行程", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "一对锥齿轮：两个锥形齿轮把传动转过 90°。", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "电机上的小主动带轮。", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "大的从动带轮。", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "带：全程速度相同，所以两个轮缘移动得一样快。", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "梨形凸轮：先停留，然后上升和下降。", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "尖顶从动件，被导向只能上下直线运动。", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "位移图：从动件的升程与凸轮转角的关系。", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "定滑轮组：挂在横梁上的两个滑轮。", facts: () => [] },
  lower: { text: "动滑轮组和它的负载，由四段绳子吊着。", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "四段绳子分担负载，所以绳的自由端移动的距离是负载的四倍:VR = 4。", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "绳子自由端上的力。", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "输入功(动力 × 拉过的距离)与输出的有用功(负载 × 高度)对比。", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "一个小型直流电机，带一个 10 齿的小齿轮。", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "第一级，以及同一根轴上的小齿轮。", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "第二级带动车轴和车轮。", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};

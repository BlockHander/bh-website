// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "第 3 章", title: "材料", sub: "性质、类别与选材",
    body: `
      <p class="lede">每件产品都是一次材料的选择。自行车车架、马克杯、手机壳和衬衫，各自使用一种材料，选择的依据是它要做什么、多少钱，以及之后会怎样。</p>
      <p>设计者把材料分成少数几个<b>类别</b>:金属、聚合物、陶瓷、复合材料、木材、纺织品和智能材料。每一类中的成员结构相似，因此一族性质也相似。</p>
      <p>本章像材料实验室那样测量这些性质:<b>密度</b>、<b>强度</b>、<b>刚度</b>、<b>韧性</b>、<b>硬度</b>和<b>导热性</b>,每项都有一个算例。然后用它们为产品<b>选材</b>:用一张性质图把每个类别放在同一页上，再把结果与成本、可得性和可持续性放在一起权衡。</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "七类材料",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "材料的类别", sub: "金属、聚合物、陶瓷、复合材料、木材、纺织品",
    body: `
      ${tbl(['class', 'examples', "典型性质"], [
        ["<b>金属</b>", "黑色金属：低碳钢、不锈钢、铸铁；有色金属：铝、铜、钛；合金，如黄铜", "强、刚、韧、有延性；导热导电"],
        ["<b>聚合物</b>", "热塑性塑料:PP、PET、ABS、PLA、亚克力；热固性塑料：环氧树脂、三聚氰胺、聚酯树脂", "轻，模塑成本低，绝缘；刚度低"],
        ["<b>陶瓷</b>", "陶器、玻璃、氧化铝、混凝土", "硬、刚、耐热；脆；抗拉弱"],
        ["<b>复合材料</b>", "CFRP、GFRP、钢筋混凝土、胶合板", "量身定制：强的纤维承载，基体把它们固定"],
        ["<b>木材</b>", "硬木(橡木、山毛榉)、软木(松木)、人造板(MDF、胶合板)", "轻，可再生；性质取决于木纹"],
        ["<b>纺织品</b>", "天然纤维(棉、毛、丝)和合成纤维(涤纶、尼龙)", "柔软，轻；梭织或针织成片"],
      ])}
      <p>图中加热了两种聚合物。<b>热塑性塑料</b>由长链构成，链与链之间只靠微弱的力相连。从 ${M.TEMP.room} °C 加热到 ${M.TEMP.hot} °C 时，分子链相互滑过，塑料变软，可以一次又一次地重新模塑，所以能回收。<b>热固性塑料</b>在定型时，分子链被强的交联键连在一起；热量无法拆开它们，所以它保持刚硬(直到烧焦),也不能再次熔化。这就是为什么水壶手柄和电气配件用的是热固性塑料。</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "一块热塑性塑料和一块热固性塑料，受热",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "智能材料", sub: "对刺激作出响应的性质",
    body: `
      <p class="lede"><b>智能材料</b>会因周围环境的变化(如温度、光、应力或电场)而改变自身的某种性质，刺激消失后又变回来。</p>
      ${tbl(['material', 'stimulus', 'response', "应用于"], [
        ["<b>形状记忆合金</b>(镍钛诺)", 'temperature', "回到训练过的形状", "眼镜架、执行器、支架"],
        ["<b>热致变色颜料</b>", 'temperature', "会变色", "水壶、婴儿勺、马克杯"],
        ["<b>光致变色</b>", "紫外线", 'darkens', "在阳光下变色的镜片"],
        ["<b>压电</b>", 'stress', "产生电压(并在电压下弯曲)", "打火机、传感器、蜂鸣器"],
        ["<b>电流变液和磁流变液</b>", "电场或磁场", "变稠到几乎成为固体", "汽车悬架中的减震器"],
        ["<b>QTC</b>(量子隧穿复合材料)", 'pressure', "绝缘体变成导体", "触摸开关"],
      ])}
      <p>图中，一根镍钛诺弹簧在冷态下被压扁，卸去载荷后仍保持压扁。加热超过它的<b>奥氏体终了</b>温度(这里约 ${M.SMA.af} °C)后，它的晶体结构变回去，弹簧弹回到训练过的长度，并带着真实的力：足以在没有电机的情况下驱动一个小执行器。旁边的热致变色瓷砖在同样的升温过程中改变颜色。</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "一根形状记忆弹簧和一块热致变色瓷砖",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "密度与强度", sub: "单位体积的质量；材料所能承受的应力",
    body: `
      <p class="lede"><b>密度</b>是单位体积的质量。一块 ${D.a} × ${D.b} × ${D.c} mm、质量为 ${D.m} g 的铝块:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p><b>应力</b>是作用在横截面每个单位面积上的力，σ = <i>F</i>/<i>A</i>,单位 N/mm²(= MPa)。一根 ${R.d} mm 的铝杆受 ${R.F} N 的拉力:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p>材料的<b>强度</b>是它在失效之前所能承受的应力，而且可能取决于载荷的方向。<b>抗拉强度</b>抵抗拉伸;<b>抗压强度</b>抵抗压扁。混凝土是典型的例子：它在约 ${C.comp} MPa 时被压碎，但受拉时约 ${C.tens} MPa 就开裂。图中，两个 ${C.d} mm 的试样截面相同，都是 ${r0(C.A)} mm²;受拉的杆在 ${f(C.Ft, 1)} kN 时开裂，而圆柱体在被压碎之前能承受它的十倍，即 ${f(C.Fc, 1)} kN。所以混凝土梁在受拉的位置要用钢筋加固。</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "混凝土的受压与受拉",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "刚度", sub: "杨氏模量,E = σ/ε",
    body: `
      <p class="lede"><b>刚度</b>是在载荷下抵抗弯曲或拉伸的能力。它用<b>杨氏模量</b> <i>E</i> 来度量，即材料仍处于弹性(卸载后弹回)时，应力与<b>应变</b>之比。</p>
      <p>应变是长度的相对变化，ε = Δ<i>L</i>/<i>L</i>,没有单位。一根长 ${S.L} mm 的钢拉杆，在 ${S.sigma} MPa 的应力下伸长 ${S.dL} mm:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>图中三根杆承受相同的应力，逐渐升到 ${M.SIG} MPa。在 σ 对 ε 的图上，每种材料是一条直线，斜率就是 <i>E</i>:越陡，越刚。在 ${M.SIG} MPa 时，钢的应变为 ${strain(200)} × 10⁻³,CFRP 为 ${strain(110)} × 10⁻³,铝为 ${strain(70)} × 10⁻³,差不多是钢的三倍。(杆的伸长是放大后画出的。)<b>弹性</b>就是这种弹回的性质；超过弹性极限后，材料发生<b>塑性</b>变形，即永久变形。</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "三种材料受同一应力",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "韧性、延展性与硬度", sub: "材料如何失效",
    body: `
      <p class="lede"><b>韧性</b>是材料在断裂之前吸收的能量：即它应力-应变曲线下的面积。韧的材料抵抗裂纹和冲击;<b>脆</b>的材料几乎不给预兆就断了。</p>
      <p>图中画了两条曲线(示意值)。<b>延性</b>金属在 ${M.DUCT.sy} MPa 时屈服，加工硬化到 ${M.DUCT.su} MPa,拉伸到 ${M.PCT_EL}% 才断裂;<b>延性</b>就是这种能被拉长(例如拉成丝)而不断裂的能力，用伸长率的百分数表示。陶瓷在应变只有 ${f(M.BRIT.ef * 1000, 2)} × 10⁻³ 时，于 ${M.BRIT.sf} MPa 断裂。陶瓷几乎一样强，但两条曲线下的面积是</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>所以金属的韧性大约是它的 ${r0(M.TOUGH_D / M.TOUGH_B)} 倍。<b>展性</b>是对应的能力，即在压缩下被锤打或轧制成形。</p>
      <p><b>硬度</b>是抵抗划伤、磨损和压痕的能力。测试方法是在设定的载荷下压入一个硬的压头，然后测量压痕:</p>
      ${tbl(['test', "压头；测量的是什么"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "韧性即面积；一次硬度测试",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "导热性与导电性", sub: "热和电流通过得有多好",
    body: `
      <p class="lede"><b>导热系数</b> <i>k</i> 度量热量在材料中流动的难易;<b>电阻率</b> ρ 度量材料对电流的阻碍有多强(它的倒数是电导率)。</p>
      ${tbl(['material', "<i>k</i> (W/m K)", "电阻率(Ω m)"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `约 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>图中四根 200 mm 的杆立在同一个热块上。热量沿每根杆大约传到 2√(α<i>t</i>),其中 α 是热扩散率。过了 ${M.HEAT_T} s,它已经爬了 ${M.COND.map(([n, , a]) => `沿 ${n} 走了 ${r0(M.front(a, M.HEAT_T) * 1000)} mm`).join(', ')}。</p>
      <p>热量通过一个厚 ${P.L * 1000} mm、面积 ${P.A} m² 的锅底，锅底两侧温差 ${P.dT} °C:</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>再算 ${W.L} m 长、截面 ${f(W.A * 1e6, 1)} mm² 的铜线的电阻,<i>R</i> = ρ<i>L</i>/<i>A</i>:</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>所以锅是金属的，锅柄是聚合物或木头的；电线是外包 PVC 的铜线。</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "热量沿四根棒传播",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "性质图", sub: "所有材料都在一页上",
    body: `
      <p class="lede"><b>Ashby 图</b>把每种材料的一种性质对另一种性质同时画出来，用对数坐标，这样泡沫和钢都能放进去。每个材料族占据一个气泡，因为每个牌号各不相同。</p>
      <p>图中画的是杨氏模量对密度。金属在右上方(刚而重),聚合物在中间，弹性体和泡沫在左下方。木材有两个气泡：顺着纹理方向，它比垂直纹理方向刚十几倍。</p>
      <p>在对数坐标上，一条斜率为 1 的直线连接<b>比刚度</b> <i>E</i>/ρ 相等的材料。红色导线从 <i>E</i>/ρ = ${M.GUIDE.lo} 扫到 ${M.GUIDE.hi};每个在它上方变蓝的气泡，单位重量的刚度都比这条线更高。每个气泡中部的比刚度:</p>
      ${tbl(['material', "<i>E</i>/ρ (GPa per Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>钢、铝和钛都在 ${r0(M.specific(M.ASHBY[0]))} 附近：同样重量下，它们受拉时的刚度大致相同。CFRP 好两倍多，所以用在每一克都要计较的地方。强度、成本、隐含能量或导热性的图，读法也是一样的。</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "杨氏模量与密度",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "选择材料", sub: "一根自行车下管",
    body: `
      <p class="lede">选材从零件必须做什么开始。自行车的管必须<b>刚</b>(不能在骑行者的重压下弯曲)而且<b>轻</b>,而它的直径由车架的设计决定。</p>
      <p>对于直径为 <i>D</i>、壁厚为 <i>t</i> 的薄壁管，弯曲刚度与 <i>E t</i> 成正比。所以刚度相等时,<i>E</i> 越小，壁就必须越厚,<i>t</i> ∝ 1/<i>E</i>,质量 ρπ<i>DtL</i> 随 ρ/<i>E</i> 变化：最轻的管用的是 <i>E</i>/ρ 最高的材料，直接从图上就能读出来。</p>
      <p>以一根 ${M.TUBE.D} mm 长、${M.TUBE.L * 1000} mm 粗、钢壁 ${M.TUBE.t0} mm 的管作为参照:</p>
      ${tbl(['material', "<i>E</i> (GPa)", "壁厚(mm)", "质量(g)"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>这三根管在相同载荷下弯曲的程度完全相同。铝的壁厚是 ${f(AL_T.t, 2)} mm,但它的质量 ${f(AL_T.m * 1000, 0)} g 与钢几乎相同，正如它们相等的 <i>E</i>/ρ 所预示的。CFRP 管是 ${f(CF_T.m * 1000, 0)} g,轻了 ${r0(100 * (1 - CF_T.m / ST_T.m))}%。(实际中，铝管会做得更粗，这对它们有利。)</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "三根刚度相同的管",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "成本、可得性与可持续性", sub: "选择中的其余因素",
    body: `
      <p class="lede">性质缩小了选择的范围；最终的决定还要权衡<b>成本</b>、<b>可得性</b>和<b>可持续性</b>。</p>
      <p>按每千克算,CFRP 的价格约是钢的 ${CF_T.cost} 倍,<b>隐含能量</b>(开采和加工它所用的能量)是钢的 ${r0(CF_T.ee / ST_T.ee)} 倍。但设计用的是管，不是千克。乘上每根管的质量(粗略的典型值):</p>
      ${tbl(['tube', "质量(g)", "内含能(MJ)", "价格（$）"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>轻的 CFRP 管现在耗的能量比铝少，但仍然比钢多，而且价格依然高得多。城市自行车可能选钢；竞赛自行车则选 CFRP。</p>
      <ul>
        <li><b>成本</b>:原材料加上加工；一种便宜但难以成形的材料，最终可能花费更多。</li>
        <li><b>可得性</b>:坯料的形态和尺寸、由少数几个国家供应(有些金属是关键原材料)、交货周期、最小订货量。</li>
        <li><b>可持续性</b>:隐含能量和碳、是否可再生或可回收(钢和铝回收得很好；热固性塑料和 CFRP 几乎不能)、毒性，以及产品的寿命。</li>
        <li><b>美观与文化</b>:它看起来、摸起来如何，被人如何看待；用户信任什么。</li>
      </ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "每千克与每根管",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "一个圆环从一个类别移到下一个。", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "热塑性塑料：长链靠微弱的力相连。受热时它们相互滑过，试样变软下垂。", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "热固性塑料：同样的链，但有交联。受热时它们几乎不动。", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "交联：树脂固化时形成的强共价键。它们是热固性塑料不能重新熔化的原因。", facts: () => [] },
  hotplate: { text: "两个试样下面都有加热板。", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "镍钛诺弹簧：冷态下变形，加热超过相变点后恢复它被训练过的形状。", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "一个载荷压缩冷的弹簧。", facts: () => [] },
  heater: { text: "弹簧下面有一个加热器。", facts: () => [] },
  thermo: { text: "热致变色瓷砖：它的颜料随升温而变色。", facts: () => [] },
  compcyl: { text: `一个直径 ${C.d} mm 的混凝土圆柱体，受压。`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["压碎于", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "试验机的钢压板。", facts: () => [] },
  tensbar: { text: `一根相同截面的混凝土杆，受拉。它在十分之一的载荷下就开裂。`, facts: () => [["断裂于", `${f(C.Ft, 1)} kN`], ["抗拉强度", `${C.tens} MPa`]] },
  loads: { text: "载荷：推圆柱体，拉杆。", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "秤上的一块铝块。", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}:它的应力-应变线的斜率为 E = ${E} GPa。`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "一个刚性支座，固定住各杆的左端。", facts: () => [] },
  ductile: { text: "延性金属(示意):屈服、加工硬化、颈缩、断裂。", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["抗拉强度", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "曲线下的面积：单位体积吸收的能量。", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "脆性陶瓷：一条直线，直至断裂。", facts: () => [["断裂于", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "维氏硬度试验：压入一个金刚石棱锥；压痕的对角线给出硬度。", facts: () => [] },
  hot: { text: "一个热块，加热每根杆的一端。", facts: () => [] },
  fronts: { text: "热量沿每根杆传到了多远，大约是 2√(αt)。", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `一根 ${n} 杆，长 200 mm。`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "每个材料族是一个气泡，覆盖它的密度和模量的范围。", facts: () => [] },
  beats: { text: "导线上方的气泡：单位重量的刚度更高。", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["胜过 E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "导线 E/ρ = c,在对数坐标上斜率为 1。", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "每根管两端下面的支撑。", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "每根管中部的同一载荷；每根弯曲的量相同(放大后绘制)。", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `一根 ${T.n} 管，粗 ${M.TUBE.D} mm。`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "每根管的质量。", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "每千克的隐含能量和价格(粗略的典型值)。", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg,$${f(T.cost, 1)}/kg`]) },
  pertube: { text: "每根管：每千克的值乘以这根管的质量。", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ,$${f(T.price, 2)}`]) },
};

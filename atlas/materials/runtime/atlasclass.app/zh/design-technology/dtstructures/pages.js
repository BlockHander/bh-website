// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "第 5 章", title: "结构", sub: "产品如何承受载荷",
    body: `
      <p class="lede">搁板、椅子、自行车车架和瓶子都是结构：它们把载荷传到地面，而不断裂，也不过分弯曲。</p>
      <p>本章跟着载荷穿过一个结构。它把<b>载荷</b>分成静载和动载、恒载和活载，并说出它们在构件内部引起的五种<b>力</b>。它用<b>应力</b>、<b>应变</b>和<b>杨氏模量</b>来度量这些力的作用，并加入<b>安全系数</b>。</p>
      <p>然后看形状:<b>框架</b>、<b>壳体</b>和<b>重力</b>结构，为什么<b>三角形</b>使框架坚固，如何求出简单<b>桁架</b>中的力，为什么<b>工字形截面</b>的梁比同样重的木板更刚，以及设计师如何为产品选择结构。</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "受载的搁板",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "载荷", sub: "静载荷与动载荷，恒载荷与活载荷",
    body: `
      <p class="lede"><b>载荷</b>是结构必须承受的力。载荷有两种分法：按是否变化来分，和按来源来分。</p>
      ${tbl(['load', "它是什么", "在这块搁板上"], [
        ["<b>静载</b>", "稳定的，或变化得很慢，可以当作稳定的", "木板本身，以及立在上面的书"],
        ["<b>动载</b>", "变化很快：冲击、振动、阵风、移动的载荷", "一个掉落在上面的箱子"],
        ["<b>恒载</b>", "结构自身的重量，以及固定在它上面的一切：始终存在", `板,${S.m} kg`],
        ["<b>活载</b>", "时有时无的载荷：人、存放的物品、雪、车辆", `书,${S.books} kg`],
      ])}
      <p>这块 ${S.L} m 的搁板重 ${S.m} kg,恒载为 ${S.m} × ${M.G} = ${f(S.Wd, 1)} N。${S.books} kg 的书增加 ${f(S.Wl, 1)} N 的活载。书放在正中间时，每个托架向上顶的力是总数的一半:</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>突然施加的载荷是动载：一个 ${S.box} kg 的盒子(${f(S.Wb, 1)} N)在刚碰到搁板时松手，起初使搁板弯曲的程度是轻轻放下同一个盒子时的<b>两倍</b>,就像它重 ${f(S.peak, 1)} N,然后才振荡着稳定到静态值。从一定高度落下，冲击更大。所以设计师把活载乘以一个动力系数。</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "搁板上的恒载荷、活载荷与动载荷",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "杆件中的力", sub: "拉伸、压缩、剪切、扭转、弯曲",
    body: `
      <p class="lede">在结构内部，载荷在每根<b>构件</b>中引起内力。有五种。</p>
      ${tbl(['force', "作用", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>构件常常按它承受的力来命名:<b>拉杆</b>受拉,<b>压杆</b>受压。拉杆可以很细，甚至是缆索，因为受拉的构件不会屈曲；压杆必须粗短或有支撑，因为受压的细长构件会向侧面弯曲，在材料本身被压碎之前很久就<b>屈曲</b>了。</p>
      <p><b>弯曲</b>结合了前两种。图中的梁里，上表面受压缩短，下表面受拉伸长；两者正中间沿着<b>中性轴</b>,既不受压也不受拉。这就是离中性轴远的材料承担大部分工作的原因，本章后面的工字形截面就利用了这一点。</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "五种力",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "应力、应变与刚度", sub: "σ = F/A,ε = ΔL/L,E = σ/ε",
    body: `
      <p class="lede">用同样材料做的两根杆，一粗一细，承受同样的载荷，情形大不相同。<b>应力</b>去掉了尺寸的影响：它是截面上每平方毫米所受的力。</p>
      <p>一根 ${R.d} mm 的铝制吊杆，长 ${R.L / 1000} m,承受 ${R.F} N:</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>应变</b>是伸长量占长度的比例，ε = Δ<i>L</i>/<i>L</i>。材料处于弹性阶段时，应力与应变成正比，它们的比值就是<b>杨氏模量</b> <i>E</i>,即材料的刚度。对铝来说 <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>在图上，杆沿着斜率为 <i>E</i> 的直线往上爬。它的<b>屈服强度</b>约为 ${R.sy} MPa,就是这条直线的终点：载荷超过它，卸载后杆就会保持伸长。</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "一根吊杆及其应力–应变线",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "安全系数", sub: "设计时远低于破坏点",
    body: `
      <p class="lede">真实的载荷比预期的大，材料有缺陷，计算也做了简化。所以结构的设计要使它只在工作载荷的若干倍时才失效。这个比值就是<b>安全系数</b>:</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>对 ${R.d} mm 的吊杆，安全系数 = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>。如果任务书要求系数为 ${Fo.need},工作应力最多是 ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa,所以杆需要</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>下一个更大的标准尺寸是 ${Fo.d2} mm:应力 ${f(Fo.s2, 1)} MPa,安全系数 ${f(Fo.fos2, 2)}。</p>
      ${tbl(['use', "典型安全系数"], M.FOS_TYPICAL)}
      <p>更高的系数要花更多的材料、质量和钱；更低的系数则需要更好的数据、测试和质量控制。飞机可以用较低的系数，因为它们的载荷和材料都被严格地了解和检验。</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "工作应力与屈服强度的对比",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "框架、壳体与实体", sub: "承载的三种方式",
    body: `
      <p class="lede">无论是天然的还是人造的结构，都用三种方式之一来承载，许多产品把它们结合起来。</p>
      ${tbl(['structure', "如何承载", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
        <li><b>框架</b>用的材料少：载荷沿着细长的构件传到节点。它们很轻，用现成的管、杆和型材就容易做出来，但每个节点都必须设计。</li>
        <li><b>壳体</b>又薄又弯；曲面把载荷分散到整个外壳，所以一张薄板也变得很刚。它们适合模塑和冲压的产品(瓶子、头盔、车身),但怕尖锐的点载荷，可能屈曲或凹陷。</li>
        <li><b>重力</b>结构靠自身的重量抵抗倾覆和滑动。它们简单耐用，但很重，用的材料多。</li>
      </ul>
      <p>汽车把壳体车身与由门槛和立柱组成的框架结合起来；显示器支架是框架支臂下的重力底座。</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "一个框架、一个壳体和一个实体",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "三角形化", sub: "为什么框架由三角形构成",
    body: `
      <p class="lede">由销钉连接的矩形构件不是结构而是<b>机构</b>:被横向推动时，它会歪成平行四边形(<b>歪斜</b>),因为它的角度可以变化，而每根构件都保持长度不变。</p>
      <p><b>三角形</b>做不到这一点。三条定长的边固定了三个角，所以由销钉连接的构件组成的三角形是刚性的。加一根<b>对角</b>撑杆，就把方框变成了两个三角形，侧向载荷现在沿着对角线以推力或拉力传递，而不是使接头弯曲。</p>
      <p>图中两个框架承受同样的侧向载荷。方框最多歪斜 ${M.RACK}°;有支撑的框架纹丝不动。</p>
      <p>三角形结构无处不在：自行车车架的菱形(两个三角形)、货架或脚手架的交叉支撑、门的斜撑、屋架、起重机的格构。刚性接头(焊接或粘接)也能阻止歪斜，但那样它就必须抵抗弯曲，所以需要比撑杆更多的材料。</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "会歪斜的方框和不会歪斜的有支撑方框",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "一个简单的桁架", sub: "求出各杆件中的力",
    body: `
      <p class="lede"><b>桁架</b>是三角形化的框架，它的构件只承受拉力或压力。简单桁架中的力，可以由每个节点上力的平衡得出。</p>
      <p>两根 ${f(Tr.raft, 1)} m 长的椽在一根 ${Tr.L} m 长的拉杆之上 ${Tr.h} m 处相交，所以每根椽以 θ 角上升,tan θ = ${Tr.h} ÷ ${Tr.L / 2}(θ = ${f(thDeg, 1)}°,sin θ = ${f(Math.sin(Tr.th), 2)},cos θ = ${f(Math.cos(Tr.th), 2)})。一个载荷 <i>P</i> = ${Tr.P} kN 挂在顶点上。</p>
      <p>由对称性，每个支座向上顶的力为 <i>P</i>/2 = ${f(Tr.R, 1)} kN。在支座节点处，椽的竖直分量必须与这个反力平衡:</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>而它的水平分量由拉杆平衡:</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>椽推节点(箭头指向节点);拉杆拉节点(箭头背离节点)。每根构件的力都比载荷分到的份额大，这里是它的 ${f(Tr.Fr / Tr.R, 2)} 倍：屋顶越平,sin θ 越小，力就越大。拉杆可以是一根钢杆；受压的椽必须抵抗屈曲，要做得更深。</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "受载的两椽桁架",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "梁与工字形截面", sub: "同样的材料，做成更有刚度的形状",
    body: `
      <p class="lede">梁靠弯曲把载荷跨过一个缝隙传递。它弯曲多少，取决于它的材料(<i>E</i>)、跨度和<b>截面形状</b>,截面形状用<b>截面二次矩</b> <i>I</i> 来度量。</p>
      <p><i>I</i> 随每一小块材料到中性轴的距离的平方而增大。靠近上下表面的材料(那里弯曲应力最大)作用最大；靠近中间的材料几乎没有帮助。对宽 <i>b</i>、深 <i>h</i> 的矩形,<i>I</i> = <i>bh</i>³/12,所以深度加倍，梁就刚八倍。</p>
      <p>图中弯曲三根铝梁，每根的截面都是 ${FLAT.area} mm²(所以质量也相同),跨度 ${B.L} mm,承受 ${B.F} N:</p>
      ${tbl(['section', "<i>I</i> (mm⁴)", "比平板更有刚度", "挠度(mm)"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>用 δ = <i>FL</i>³/(48<i>EI</i>) 计算。把木板侧立起来，它就刚 ${r0(EDGE.ratio)} 倍；工字形截面把大部分面积放在远离轴线的两个<b>翼缘</b>里，用一条薄的<b>腹板</b>连接，不增加任何材料，就又刚了 ${r0(IB.ratio)} 倍。箱形截面和管子的原理相同，还能抵抗扭转，这就是框架用管的原因。</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "三根面积相同的梁",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "选择一种结构", sub: "一张露营凳",
    body: `
      <p class="lede">选择结构，就是把它承载载荷的方式与产品必须做的事相匹配：载荷(以及它们如何变化)、质量、尺寸、成本、可用的材料和工艺，以及用户如何使用它。</p>
      <p>露营凳必须能承受一个成年人、便于携带而且收起来体积小。<b>框架</b>适合它：三条铝管腿，由座面形成三角形，再配一块只承受拉力的<b>纺织品</b>座面。三条腿在不平的地面上总能站稳。</p>
      <p>检查一位 ${St.m} kg 的用户重重坐下时腿的受力，载荷瞬间加倍(动力系数为 ${St.dyn})。每条腿与竖直方向成 ${St.ang}° 倾斜:</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>管径为 ${St.D} mm、壁厚 ${St.t} mm。对照铝的 ${R.sy} MPa,压碎方面的安全系数约为 ${r0(St.fos)};真正的限制是细长腿的屈曲和接头的强度，这些要靠原型来测试。</p>
      <ul>
        <li><b>框架</b>:轻，能收平，用现成的管子便宜；接头需要设计。</li>
        <li><b>壳体</b>:模塑塑料凳，可以叠放，只有一个零件，但携带起来笨重。</li>
        <li><b>重力</b>:实心的原木座面：稳定而简单，但重得没法带着走。</li>
      </ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "一张有人坐着的三脚凳",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `搁板：长 ${S.L} m,重 ${S.m} kg。它的重量是恒载，沿着长度分布。`, facts: s => [["恒载荷", `${f(S.Wd, 1)} N`], ["当前总计", `${r0(load(s))} N`]] },
  brackets: { text: "两个托架把搁板连到墙上和地面上。", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "恒载：结构自身的重量。它从不改变。", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "活载：书。它们被放上去，也被拿下来。", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "落上去的盒子是动载：搁板冲过头，弯到静弯曲的两倍，然后振荡着稳定下来。", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "每个托架向上顶的力是总载荷的一半。", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `一根铝制吊杆，直径 ${R.d} mm。它的伸长被放大 200 倍绘制。`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "吊杆悬挂其上的梁。", facts: () => [] },
  weight: { text: "杆上的载荷。", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "应力对应变：一条斜率为 E 的直线，直到屈服强度。", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "在相同载荷下，每根杆的工作应力 F/A。", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "工作应力与屈服之间的余量。安全系数 = 屈服 ÷ 工作。", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "6061-T6 铝的屈服强度(典型值)。", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `能保持安全系数为 ${Fo.need} 的最大工作应力。`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["最细的杆", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "两根杆的端面。面积随直径的平方增大。", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `${n}结构:${d}。`, facts: () => [['examples', e]] }])),
  kload: { text: "依次压在每个结构上的一个载荷。", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "四根构件和四个销接点：不需要任何构件改变长度，它就能改变形状。", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "同一个方框，被分成两个三角形。它保持形状。", facts: () => [['lean', '0°']] },
  diagonal: { text: "对角撑杆：一根构件就使框架变得刚性。这样受推时它是压杆；反方向受推时，它是拉杆。", facts: () => [] },
  push: { text: "两个框架上施加相同的侧向载荷。", facts: () => [] },
  rafters: { text: "椽以受压的方式把载荷向下传到支座。", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN 压`], ["满载时", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "拉杆把椽的两脚拉在一起，受拉。", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN 拉`], ["满载时", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "一端是销，另一端是滚轮，这样桁架可以自由伸缩。", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "顶点处的载荷。", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}:截面 ${x.area} mm²。`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "每根梁两端下面的支座。", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "每根梁正中间受同样的载荷。", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `三条铝管腿,${St.D} mm × ${St.t} mm,受压。`, facts: s => [["当前每条腿", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "腿之间的纺织品座面，受拉。", facts: () => [] },
  sitter: { text: `一位 ${St.m} kg 的坐者。重重坐下会使载荷短暂地加倍。`, facts: s => [["当前载荷", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};

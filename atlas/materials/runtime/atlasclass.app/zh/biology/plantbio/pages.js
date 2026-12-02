// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const sg = (x, n = 1) => (x > 1e-9 ? '+' : '') + f(x, n);
const r0 = x => f(x, 0);
const { R, TK } = M;
const TAU = 2 * Math.PI;

export const PAGES = [
  {
    kicker: "第 10 章", title: "植物运输与水势", sub: "木质部、韧皮部与蒸发的拉力",
    body: `
      <p class="lede">植物没有心脏，却能把水从根部提升到几十米高的叶，并把糖输送到任何需要的地方。</p>
      <p>两种组织负责运送。<b>木质部</b>把水和矿质离子从根部向上运送(图中蓝色)。<b>韧皮部</b>把糖(以蔗糖形式)从制造或储存的地方运到使用的地方(红色),向上到生长的芽，向下到根。</p>
      <p>两者都不使用动物意义上的泵。水是从顶端被拉上去的，靠的是叶的蒸发。韧皮部中的汁液是从顶端被推出去的，靠的是糖装载处积聚的压力。</p>
      <p>本章依次追踪水经过木质部、叶以及茎和根的组织；然后是糖经过韧皮部；最后是<b>水势</b>,这个量决定了每一种情况下水往哪个方向移动。</p>`,
    cam: { target: [ST.plant, 0.6, 0], az: 14, el: 8, dist: 31 }, lit: 'water', look: {}, scene: 'plant',
    fig: "水向上，糖双向",
  },
  {
    kicker: "B3.2 · IB Biology", title: "木质部导管", sub: "在张力下输水的死亡管道",
    body: `
      <p class="lede">木质部导管是一列已经死亡并清空的细胞，只留下它们的细胞壁，形成一根长长的管道。</p>
      <table class="data">
        <tr><th>特征</th><th>有什么用</th></tr>
        <tr><td>端壁溶解</td><td>从根到叶是一根连续的管，所以水柱不会断</td></tr>
        <tr><td>没有细胞质或细胞核(已死亡)</td><td>没有东西阻碍水流；导管自身不消耗能量</td></tr>
        <tr><td>壁上有环状或螺旋状的<b>木质素</b>加厚</td><td>坚硬：水处于张力下时，壁不会向内塌陷；环和螺旋仍让幼茎能够伸长</td></tr>
        <tr><td><b>纹孔</b>:木质素中的缺口</td><td>水可以向侧面通到下一个导管，并通到叶细胞</td></tr>
        <tr><td>窄：直径约 ${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm</td><td>在窄管中，与管壁的附着力能支撑更多的水柱</td></tr>
      </table>
      <p>木质素是沉积在纤维素壁中的一种坚硬、防水的聚合物。它使木材成为木质。</p>
      <p>木质部中的流动是单向的：向上，从根到叶。在图中，水柱(蓝色)穿过 ${M.XYL.elements} 个导管分子上升，经过它们原来端壁所在的边缘。</p>
      <p>针叶树和蕨类植物则用<b>管胞</b>输水：较窄的死细胞，末端尖细并有纹孔，水通过纹孔从一个传到下一个。</p>`,
    cam: { target: [ST.xylem + 0.3, 0, 0], az: 10, el: 10, dist: 27 }, lit: 'lignin', look: {}, scene: 'xylem',
    fig: "剖开的木质部导管",
  },
  {
    kicker: "B3.2 · IB Biology", title: "蒸腾作用", sub: "叶为了获得二氧化碳而失去水",
    body: `
      <p class="lede"><b>蒸腾作用</b>是植物的叶和茎散失水蒸气。这是光合作用的代价：让 CO<sub>2</sub> 进入的气孔也让水出去。</p>
      <p>在叶内，水从海绵组织湿润的细胞壁<b>蒸发</b>到气室中。气室是饱和的，外面的空气通常不是，所以水蒸气通过张开的气孔向外<b>扩散</b>。从叶脉木质部穿过细胞壁抽取的水来补充它。</p>
      <p>蜡质的<b>角质层</b>阻止了其余表面的大部分蒸发。<b>保卫细胞</b>开启和关闭每个气孔，光照下开得更大，干旱时关闭(图中的气孔时而张开，时而变窄)。</p>
      <table class="data">
        <tr><th>因素</th><th>速率</th><th>原因</th></tr>
        ${M.FACTORS.map(([a, d, w]) => `<tr><td>${a} 增大</td><td>${d === 'up' ? 'rises' : 'falls'}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p><b>测量。</b><b>蒸腾计</b>测量被切下的枝条吸收的水量，这与它散失的水量接近。毛细管中的一个气泡随水被吸入而移动。</p>
      <p><b>例子。</b>气泡在半径为 ${M.POTO.r} mm 的毛细管中 ${M.POTO.min} 分钟内移动了 ${M.POTO.dist} mm。吸收的体积是一个圆柱体:</p>
      <div class="eq">${tex(String.raw`V = \pi r^2 L = \pi(${M.POTO.r})^2(${M.POTO.dist}) = ${M.POTO_VOL.toFixed(1)}\ \text{mm}^3`)}</div>
      <p>所以速率是 ${M.POTO_VOL.toFixed(1)} ÷ ${M.POTO.min} = 每分钟 ${f(M.POTO_RATE)} mm<sup>3</sup>(µL)。用风扇、灯或罩在枝条上的塑料袋重复实验，可以检验每个因素。</p>`,
    cam: { target: [ST.leaf + 0.3, -0.6, 0], az: 10, el: 12, dist: 41 }, lit: 'vapor', look: {}, scene: 'leaf',
    fig: "叶的剖面",
  },
  {
    kicker: "B3.2 · IB Biology", title: "内聚力与张力", sub: "水被从顶端拉上去",
    body: `
      <p class="lede">叶中的蒸发拉动木质部中的水，而且这个拉力一直传到根部，因为水是聚在一起的。</p>
      <p><b>张力。</b>随着水从叶细胞壁蒸发，更多的水从木质部被抽出来补充。木质部中的水处于<b>张力</b>之下：一种负压，一种拉力。</p>
      <p><b>内聚力。</b>水分子是极性的，彼此形成氢键，所以水柱聚在一起，拉力沿它传递下去。图中的分子链每 ${M.COH.run} s 被向上拉动一个间距。</p>
      <p><b>附着力。</b>水也与管壁亲水的纤维素和木质素形成氢键，这有助于撑住水柱，并把水拉过叶细胞的壁。</p>
      <p>植物在这上面不消耗 ATP:能量来自太阳，使水蒸发。木质化的壁在这里很重要，因为在张力下，软管会被吸扁。</p>
      <p>水势 Ψ(本章最后一页)从土壤到空气的每一步都下降，水沿着这个斜坡移动:</p>
      <table class="data">
        <tr>${M.PATH.map(([n]) => `<th>${n}</th>`).join('')}<th>空气,${Math.round(M.RH * 100)}% 湿度</th></tr>
        <tr>${M.PATH.map(([, v]) => `<td>${f(v, 1)} MPa</td>`).join('')}<td>${f(M.PSI_AIR, 0)} MPa</td></tr>
      </table>
      <p>最大的落差在叶到空气之间，这就是蒸发驱动水流的原因。(土壤到叶的数值是典型值；空气的数值是根据它的湿度算出的。)</p>
      <p><b>拉力要多大?</b>撑住一段水柱，每 100 m 需要 ${f(1 / M.MPA_HEIGHT * 100, 3)} MPa(1 MPa 能撑住 ${r0(M.MPA_HEIGHT)} m)。最高的活树约 ${M.TREE} m,仅为了对抗重力，在它顶端就需要至少 ${f(M.TREE_MPA)} MPa 的张力。</p>`,
    cam: { target: [ST.coh - 0.1, 0, 0], az: 4, el: 6, dist: 37 }, lit: 'chain', look: {}, scene: 'coh',
    fig: "由内聚力维持的水柱",
  },
  {
    kicker: "B3.2 · IB Biology", title: "茎的剖面", sub: "一圈维管束",
    body: `
      <p class="lede">横切一根双子叶植物(阔叶开花植物)的幼茎，木质部和韧皮部一起位于<b>维管束</b>中，排成一圈。</p>
      <table class="data">
        <tr><th>组织</th><th>位置</th><th>作用</th></tr>
        <tr><td>表皮</td><td>最外层，一个细胞厚</td><td>保护；蜡质角质层减少水分散失</td></tr>
        <tr><td>皮层</td><td>在表皮和维管束之间</td><td>填充、支持、贮藏</td></tr>
        <tr><td>韧皮部</td><td>每个维管束的外侧</td><td>运送汁液：蔗糖、氨基酸</td></tr>
        <tr><td>形成层</td><td>在韧皮部和木质部之间</td><td>分裂的细胞，产生新的木质部和韧皮部</td></tr>
        <tr><td>木质部</td><td>每个维管束的内侧</td><td>把水和离子向上运送；它的木质素还支撑茎</td></tr>
        <tr><td>髓</td><td>中心</td><td>填充和贮藏</td></tr>
      </table>
      <p>图中有 ${M.STEM.bundles} 个维管束：木质部为蓝色，韧皮部为红色。水从木质部向上升；韧皮部中的汁液双向移动。</p>
      <p>靠近外侧的一圈维管束能抵抗弯曲，就像空心管一样。在根中，排列方式不同：木质部在中间(下一页),这能抵抗拉力。</p>
      <p><b>画平面图。</b>只画出各组织的轮廓，不画单个细胞；保持比例；画清晰的单线，并用直尺画的线来标注。</p>`,
    cam: { target: [ST.stem, -0.8, 0], az: 16, el: 38, dist: 33 }, lit: 'sxylem', look: {}, scene: 'stem',
    fig: "双子叶植物茎的横切面",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "根与根压", sub: "泵入离子，把水推上去",
    body: `
      <p class="lede">根从土壤中吸收水和矿质离子。它还能从下方把水推上木质部：这就是<b>根压</b>。</p>
      <p><b>根的剖面。</b><b>表皮</b>长出<b>根毛</b>,即细长的延伸部分，使接触土壤水的表面积成倍增加。里面是宽阔的<b>皮层</b>。再往里是一圈<b>内皮层</b>,它防水的凯氏带迫使水和离子穿过它的细胞，由这些细胞控制什么能进入。在中心,<b>木质部</b>形成星形,<b>韧皮部</b>位于它的各臂之间。</p>
      <p><b>吸收。</b>硝酸盐和钾之类的矿质离子被主动运输进入根毛细胞，逆浓度梯度，消耗 ATP。这降低了内部的水势，所以水通过渗透作用跟着进入。</p>
      <p><b>根压。</b>木质部周围的细胞主动把矿质离子泵入其中。木质部汁液的水势现在比周围的细胞低，所以水通过渗透作用进入。水只有一个方向可去，即向上，所以产生了正压。</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        ${M.ROOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>当蒸腾缓慢时，根压很重要：在夜晚、在非常潮湿的空气中，以及在春天叶片展开之前。它能把水以水滴的形式从叶缘推出来(<b>吐水</b>)。</p>
      <p>在忽略摩擦的情况下，典型的 ${M.ROOT.pressure} MPa 根压只能撑住 ${r0(M.ROOT_H)} m 高的水柱。高大的树木依靠内聚力和张力。</p>`,
    cam: { target: [ST.root + 1.3, 0.8, 0], az: 0, el: 6, dist: 36 }, lit: 'ions', look: {}, scene: 'root',
    fig: "双子叶植物根的横切面",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "韧皮部", sub: "筛管和伴胞",
    body: `
      <p class="lede">韧皮部在一根活的管子里运送糖和其他有机化合物，这根管子由两种成对工作的细胞构成。</p>
      <p><b>筛管分子</b>首尾相连形成筛管。每个都是活的，但成熟时已失去细胞核、核糖体和大多数细胞器，只在壁边保留薄薄一层细胞质。这样管腔就畅通，汁液得以流动。</p>
      <p>它们的端壁是<b>筛板</b>,上面有大的孔。汁液通过这些孔从一个分子流到下一个。韧皮部受损时，这些孔会被迅速封住(用多糖胼胝质),所以汁液不会流失。</p>
      <p>每个筛管分子旁边都有一个<b>伴胞</b>。伴胞保留着细胞核、核糖体和许多线粒体，为筛管分子提供蛋白质和 ATP。它的线粒体为蔗糖的<b>主动装载</b>提供能量。</p>
      <p>两者通过许多<b>胞间连丝</b>相连，这些是穿过壁的通道，在那里它们的细胞质是连通的，所以蔗糖和蛋白质可以在两者之间传递。</p>
      <table class="data">
        <tr><th></th><th>木质部导管</th><th>筛管</th></tr>
        <tr><td>细胞</td><td>死</td><td>活，无细胞核</td></tr>
        <tr><td>端壁</td><td>消失</td><td>筛板</td></tr>
        <tr><td>运送</td><td>水、矿质离子</td><td>蔗糖、氨基酸、激素</td></tr>
        <tr><td>方向</td><td>只向上</td><td>向上或向下，从源到库</td></tr>
        <tr><td>驱动力</td><td>张力(和根压)</td><td>主动装载产生的压力</td></tr>
      </table>`,
    cam: { target: [ST.phloem + 0.6, 0, 0], az: 14, el: 10, dist: 28 }, lit: 'companion', look: {}, scene: 'phloem',
    fig: "筛管和伴胞",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "有机物运输", sub: "从源到库的集流",
    body: `
      <p class="lede"><b>有机物运输</b>是汁液经韧皮部从<b>源</b>(糖被制造或释放的地方)移动到<b>库</b>(糖被使用或储存的地方)。</p>
      <p>源：进行光合作用的叶，以及释放储存物时的贮藏器官(马铃薯块茎、甜菜根)。库：根、生长中的枝条、花、果实、种子，以及正在积累养料的贮藏器官。块茎在夏天是库，到第二年春天则是源。</p>
      <table class="data">
        <tr><th>步骤</th><th></th></tr>
        ${M.FLOW_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>在源处</b>,伴胞用 ATP 把 H<sup>+</sup> 泵出;H<sup>+</sup> 通过协同转运蛋白流回，同时带着蔗糖逆其梯度进入。蔗糖通过胞间连丝进入筛管。它的溶质势很低，所以水通过渗透作用从附近的木质部进入，使压力升高。</p>
      <p><b>在库处</b>,蔗糖被卸载，用于呼吸或转化成淀粉。那里的水势升高，水离开进入木质部，压力降低。</p>
      <p>汁液通过<b>集流</b>从高压处移向低压处，带着溶解在其中的一切。示意数值，单位 MPa:</p>
      <table class="data">
        <tr><th>韧皮部</th><th>Ψ<sub>s</sub></th><th>Ψ<sub>p</sub></th><th>Ψ</th><th>旁边的木质部</th></tr>
        <tr><td>源端</td><td>${f(M.SRC.psiS, 1)}</td><td>${sg(M.SRC.psiP)}</td><td>${f(M.SRC_PSI, 1)}</td><td>${f(M.SRC.xylem, 1)}</td></tr>
        <tr><td>库端</td><td>${f(M.SNK.psiS, 1)}</td><td>${sg(M.SNK.psiP)}</td><td>${f(M.SNK_PSI, 1)}</td><td>${f(M.SNK.xylem, 1)}</td></tr>
      </table>
      <p>在源处，韧皮部的 Ψ(${f(M.SRC_PSI, 1)})低于木质部的(${f(M.SRC.xylem, 1)}),所以水进入；在库处，它高于木质部(${f(M.SNK_PSI, 1)} 对 ${f(M.SNK.xylem, 1)}),所以水离开。驱动水流的压力差是 ${f(M.SRC.psiP, 1)} − ${f(M.SNK.psiP, 1)} = ${f(M.DRIVE, 1)} MPa。</p>
      <p><b>速率。</b>给一片叶提供 <sup>14</sup>CO<sub>2</sub>,它会制造出带标记的蔗糖;${M.TRACER.min} 分钟后，在茎下方 ${M.TRACER.dist} m 处检测到标记:${M.TRACER.dist} ÷ (${M.TRACER.min}/60) = 每小时 ${f(M.TRACER_RATE)} m。蚜虫的口器刺入单根筛管，表明汁液处于压力下：在取食的蚜虫身上切断口针后，口针仍会不断渗出汁液。</p>`,
    cam: { target: [ST.flow - 1.3, 0, 0], az: 6, el: 6, dist: 32 }, lit: 'sucrose', look: {}, scene: 'flow',
    fig: "源、韧皮部、库",
  },
  {
    kicker: "D2.3 · IB Biology", title: "渗透作用与张力", sub: "水向溶质更多的一侧移动",
    body: `
      <p class="lede">水是溶剂：极性的和带电的溶质溶解在其中，是因为水分子聚集在它们周围，通过氢键相连或被它们的电荷吸引(<b>溶剂化</b>)。</p>
      <p><b>渗透作用</b>是水穿过半透膜的净移动，从溶质浓度较低的区域移向较高的区域。不能穿过膜的溶质决定方向。</p>
      <p>与细胞相比，溶液可以是<b>低渗</b>的(溶质浓度较低：水进入细胞)、<b>等渗</b>的(相同：无净移动)或<b>高渗</b>的(较高：水离开)。图中浴液在细胞的 ${M.TON.C0} M 上下，在 ${M.TON.lo} M 和 ${M.TON.hi} M 之间变化。</p>
      <table class="data">
        <tr><th></th><th>低渗</th><th>高渗</th></tr>
        <tr><td>无壁的细胞(红细胞)</td><td>膨胀，可能涨破</td><td>皱缩，起皱</td></tr>
        <tr><td>有壁的细胞(植物细胞)</td><td>膨胀直到壁向回顶:<b>膨胀</b>(充盈)</td><td>原生质体脱离细胞壁:<b>质壁分离</b></td></tr>
      </table>
      <p>等渗溶液中的植物细胞是<b>松弛</b>的：没有水的增加，也没有对壁的推力。膨胀的细胞撑起叶和柔软的茎；当它们变松弛时，植物就萎蔫。</p>
      <p>动物细胞没有壁，所以它们的周围环境必须保持等渗：血浆和组织液受到调节，使细胞既不膨胀也不皱缩。淡水原生生物总是处在低渗的水中，用伸缩泡把多余的水排出。</p>
      <p><b>在医学中</b>,接触组织的液体是等渗的。生理盐水,${M.SALINE}% NaCl,浓度为 ${f(M.SALINE_M, 3)} mol/L;每个 NaCl 给出两个离子，即 ${f(M.SALINE_OSM, 2)} mol/L 的粒子，与血浆大致相同。它用于静脉输液、冲洗伤口和眼睛，移植用的器官也保存在冷的等渗溶液中。</p>`,
    cam: { target: [ST.ton, 0, 0], az: 6, el: 8, dist: 37 }, lit: 'proto', look: {}, scene: 'ton',
    fig: "两个处于变化浴液中的细胞",
  },
  {
    kicker: "D2.3 · IB Biology", title: "组织中的水分移动", sub: "蔗糖系列溶液中的马铃薯圆柱",
    body: `
      <p class="lede">一个经典实验可以找出与某种植物组织处于平衡的溶质浓度。</p>
      <p><b>方法。</b>用打孔器切出大小相同的马铃薯圆柱，吸干并称重。把每个放进不同浓度的蔗糖溶液，在相同温度下放置相同时间，然后吸干再称重。求质量变化的百分比:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{\text{final} - \text{initial}}{\text{initial}} \times 100`)}</div>
      <p>用百分比变化而不是克数，因为各圆柱起始质量略有不同。每个浓度用几个圆柱，取平均值。</p>
      <table class="data">
        <tr><th>蔗糖(M)</th>${M.POT.C.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>平均变化(%)</th>${M.POT.pct.map(p => `<td>${sg(p)}</td>`).join('')}</tr>
      </table>
      <p>(假设的全班数据。)在稀溶液中，组织通过渗透作用吸水；在浓溶液中，它失水。最佳拟合线是</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = ${f(M.POT_INT)} ${M.POT_SLOPE < 0 ? '-' : '+'} ${f(Math.abs(M.POT_SLOPE), 1)}\,C`)}</div>
      <p>它在 <i>C</i> = ${f(M.POT_INT)} ÷ ${f(Math.abs(M.POT_SLOPE), 1)} = <b>${f(M.POT_X0)} M</b> 处与零相交。这个浓度的溶液与马铃薯细胞等渗：没有水的净移动。</p>
      <p><b>例子。</b>一个 ${f(M.POT_MASS)} g 的圆柱在 ${M.POT.C[6]} M 蔗糖中损失其质量的 ${f(-M.POT.pct[6], 1)}%:${f(M.POT_MASS * -M.POT.pct[6] / 100)} g,剩下 ${f(M.POT_MASS * (1 + M.POT.pct[6] / 100))} g。</p>
      <p>控制变量：马铃薯、圆柱的大小、时间、温度和吸干的方法。吸得太用力或太轻，是最常见的误差来源。</p>`,
    cam: { target: [ST.potato - 0.4, 1.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pcross', look: {}, scene: 'potato',
    fig: "质量变化与浓度的关系",
  },
  {
    kicker: "D2.3 · IB Biology HL", title: "水势", sub: "Ψ = Ψs + Ψp",
    body: `
      <p class="lede"><b>水势</b> Ψ(psi)是每单位体积水的势能，以大气压下的纯水为参照，纯水的 Ψ = 0。它的单位是千帕(kPa)或兆帕(MPa)。</p>
      <p>水总是从较高的水势移向较低的水势。有两样东西决定 Ψ:</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p`)}</div>
      <p><b>溶质势</b> Ψ<sub>s</sub>:溶解的溶质束缚水并降低它的势能，所以纯水的 Ψ<sub>s</sub> 为零，任何溶液的都是负的；溶质越多，越负。<b>压力势</b> Ψ<sub>p</sub>:压力使它升高。在膨胀的细胞中，壁向回推内容物，它是正的；在松弛或质壁分离的细胞中为零；在处于张力下的木质部中为负。</p>
      <p>在图中，右臂盛有 ${M.OSM.C} M 的蔗糖，Ψ<sub>s</sub> = ${r0(M.OSM_PSIS)} kPa。在没有压力时，它的 Ψ 低于纯水的，水穿过膜进入它。压下活塞使它的 Ψ<sub>p</sub> 升高；超过 ${r0(-M.OSM_PSIS)} kPa 时，它的 Ψ 高于零，水被迫流出。</p>
      <p><b>例 1。</b>一个植物细胞的 Ψ<sub>s</sub> = ${M.EX1.psiS} kPa,Ψ<sub>p</sub> = +${M.EX1.psiP} kPa,所以 Ψ = ${M.EX1_PSI} kPa。在 Ψ = ${M.EX1.bath} kPa 的溶液中它会失水，因为 ${M.EX1_PSI} > ${M.EX1.bath};它不断失去膨压，直到它的 Ψ 降到与之相等。</p>
      <p><b>例 2。</b>细胞 A:Ψ<sub>s</sub> = ${M.EX2.A.psiS},Ψ<sub>p</sub> = +${M.EX2.A.psiP},所以 Ψ = ${M.EX2_A} kPa。细胞 B:Ψ<sub>s</sub> = ${M.EX2.B.psiS},Ψ<sub>p</sub> = +${M.EX2.B.psiP},所以 Ψ = ${M.EX2_B} kPa。水从 A 移向 B,尽管 A 含有更多溶质：它更高的压力势抵消了这一点。</p>
      <p><b>由浓度计算。</b>Ψ<sub>s</sub> 可以估算为 ${tex.inline(String.raw`\Psi_s = -iCRT`)}(蔗糖的 <i>i</i> = 1,<i>R</i> = ${R} L·kPa/(mol·K),<i>T</i> 的单位是开尔文)。在 ${TK - 273} °C 时，马铃薯的等渗浓度 ${f(M.POT_X0)} M 蔗糖给出</p>
      <div class="eq">${tex(String.raw`\Psi_s = -(1)(${t(M.POT_X0)})(${R})(${TK}) = ${t(M.POT_PSI, 0)}\ \text{kPa}`)}</div>
      <p>在该溶液中，细胞刚好处于质壁分离的临界点，Ψ<sub>p</sub> = 0,所以这个组织的水势约为 ${r0(M.POT_PSI)} kPa。</p>`,
    cam: { target: [ST.osm + 0.3, -0.8, 0], az: 4, el: 6, dist: 29 }, lit: 'piston', look: {}, scene: 'osm',
    fig: "溶质对压力",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cellFacts = s => [['bath', `${f(M.bathC(s.c))} M`], ["相对于细胞的正常值", M.tonicity(M.bathC(s.c))]];
export const PLATES = {
  stem: { text: "茎把木质部和韧皮部并排放在维管束中，位于根和叶之间。", facts: () => [['xylem', "水、离子：向上"], ['phloem', "蔗糖：从源到库"]] },
  leaves: { text: "叶是失去大部分水的地方(蒸腾作用),也是通过光合作用制造糖的地方：一个源。", facts: () => [['loses', "水蒸气"], ['exports', 'sucrose']] },
  bud: { text: "生长中的芽是一个库：它使用糖进行呼吸和生长，比它自己能制造的更快。", facts: () => [["从……获得糖", "叶，经由韧皮部"]] },
  roots: { text: "根从土壤中吸收水和矿质离子，并且是糖的库，它们使用或储存糖。", facts: () => [["吸收", "水、离子"], ['receives', 'sucrose']] },
  water: { text: "水进入根，在木质部中上升，并以水蒸气的形式离开叶。", facts: () => [["一个循环", `${M.PLANT.run} s`]] },
  sugar: { text: "叶中制造的蔗糖在韧皮部中运往各个库：这里是向下到根，向上到芽。", facts: () => [["移动了", "压力驱动的集流"]] },
  vessel: { text: "一条木质部导管：细胞死亡并失去内容物和端壁，留下一根由纤维素和木质素构成的长管。", facts: () => [['living?', 'no'], ['diameter', `${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm`]] },
  lignin: { text: "呈环状或螺旋状沉积的木质素使壁变硬，所以在张力下不会向内塌陷。", facts: () => [["每个分子的环数(图中)", `${M.XYL.rings - 1}`]] },
  endwall: { text: "一个导管分子与下一个相接的地方，端壁已经破裂，只留下一圈边缘。", facts: () => [["分子(图中)", `${M.XYL.elements}`]] },
  pits: { text: "纹孔：没有木质素的区域，水从这里在导管之间侧向通过，并流到其他细胞。", facts: () => [] },
  column: { text: "水柱：从根到叶连续不断，靠内聚力聚在一起，从顶端被拉上去。", facts: () => [["移动了", "蒸腾产生的张力"]] },
  flowup: { text: "木质部中的流动只有一个方向：向上。", facts: () => [] },
  epid: { text: "表皮及其蜡质角质层：几乎不透水，所以水主要通过气孔离开。", facts: () => [] },
  palisade: { text: "栅栏组织：挤满叶绿体的高细胞，是光合作用的主要场所。", facts: () => [] },
  spongy: { text: "海绵组织：疏松排列的细胞，壁湿润，围绕着大的气室。水从这些壁上蒸发。", facts: () => [] },
  vein: { text: "一条叶脉：木质部和韧皮部。木质部把水送来，补充蒸发掉的部分。", facts: () => [] },
  stoma: { text: "一个气孔：两个保卫细胞之间的小孔，光照下(为了 CO₂)它们把它打开，缺水时把它关闭。", facts: s => [['aperture', `最宽时的 ${Math.round((0.75 + 0.25 * Math.cos(TAU * s.c / M.LEAF.run)) * 100)}%`]] },
  vapor: { text: "水蒸气从饱和的气室通过气孔扩散到外面较干燥的空气中。", facts: s => [["分子流出(自开始)", `${M.vaporOut(s.c)}`]] },
  ctube: { text: "导管：木质素使它不会被内部的张力吸扁。", facts: () => [] },
  chain: { text: "内聚力：每个水分子与它的邻居以氢键相连，所以水柱聚在一起并传递拉力。", facts: () => [['bond', "氢键"]] },
  adhesion: { text: "附着力：水分子也与管壁亲水的纤维素和木质素形成氢键。", facts: () => [] },
  pull: { text: "张力，一种负压，由叶细胞的蒸发造成：蒸腾拉力。", facts: () => [["撑起 100 m", `${f(100 / M.MPA_HEIGHT, 2)} MPa`]] },
  gradient: { text: "水势从土壤到叶下降(到空气则陡得多),所以水朝那个方向移动。", facts: () => M.PATH.map(([n, v]) => [n, `${f(v, 1)} MPa`]).concat([['air', `${f(M.PSI_AIR, 0)} MPa`]]) },
  cortex: { text: "维管束外的皮层和维管束内的髓：用于填充和贮藏的薄壁细胞。", facts: () => [] },
  sepid: { text: "表皮：一层细胞，带有蜡质角质层。", facts: () => [] },
  sxylem: { text: "木质部：每个维管束的内侧。它向上运送水，并且因为木质化而支撑茎。", facts: () => [["维管束(图中)", `${M.STEM.bundles}`]] },
  sphloem: { text: "韧皮部：每个维管束的外侧。它双向运送汁液。", facts: () => [] },
  cambium: { text: "形成层：一层薄薄的分裂细胞。它们向内产生新的木质部，向外产生新的韧皮部，所以茎变粗。", facts: () => [] },
  srise: { text: "水从被切断的木质部中升起；蔗糖在韧皮部中双向移动。", facts: () => [] },
  hair: { text: "表皮及其根毛：细长的延伸部分，大大增加了与土壤水接触的面积。", facts: () => [] },
  rcortex: { text: "皮层：水和离子穿过细胞壁，并在细胞之间传递而穿过它。", facts: () => [] },
  endo: { text: "内皮层：它的凯氏带堵住了细胞壁，所以水和离子必须穿过它的膜。", facts: () => [] },
  stele: { text: "中柱：木质部位于中央，呈星形，韧皮部在它的各臂之间。", facts: () => [] },
  ions: { text: "矿质离子：被主动运输吸收并泵入木质部，降低木质部的水势。", facts: s => [['now', M.rootStep(s.c)]] },
  rwater: { text: "水跟着离子进入木质部，通过渗透作用，从较高的水势到较低的水势。", facts: () => [] },
  rpress: { text: "根压：进入木质部的水只有一个方向可去，即向上，所以产生了正压。", facts: () => [['typical', `${M.ROOT.pressure} MPa`], ["能够抬升", `${r0(M.ROOT_H)} m`]] },
  sieve: { text: "筛管分子：没有细胞核的活细胞，首尾相连成一根管，管腔畅通。", facts: () => [['nucleus', "成熟时没有"]] },
  plates: { text: "筛板：有孔的端壁。汁液通过这些孔流动；受损时孔被封住。", facts: () => [] },
  companion: { text: "伴胞：有细胞核、核糖体和许多线粒体。它们维持筛管的存活，并向筛管装载蔗糖。", facts: () => [['loading', "主动运输:H⁺–蔗糖协同转运"]] },
  plasmo: { text: "胞间连丝：穿过壁、连接伴胞和筛管分子的通道。", facts: () => [] },
  sap: { text: "韧皮部汁液：主要是水中的蔗糖，还含有氨基酸和激素，在压力下移动。", facts: () => [] },
  source: { text: "一个源：这里是一个通过光合作用制造蔗糖并把它装载进韧皮部的叶细胞。", facts: () => [["韧皮部 Ψp", `${sg(M.SRC.psiP)} MPa`], ["韧皮部 Ψ", `${f(M.SRC_PSI, 1)} MPa`]] },
  sink: { text: "一个库：这里是一个根细胞，在呼吸中使用蔗糖，或把它储存为淀粉。", facts: () => [["韧皮部 Ψp", `${sg(M.SNK.psiP)} MPa`], ["韧皮部 Ψ", `${f(M.SNK_PSI, 1)} MPa`]] },
  phl: { text: "它们之间的筛管：源端压力高，库端压力较低。", facts: () => [["压力差", `${f(M.DRIVE, 1)} MPa`]] },
  xyl: { text: "旁边的木质部：在源处水从它进入韧皮部，在库处又回到它里面。", facts: () => [] },
  sucrose: { text: "蔗糖：在源处装载，通过集流运送，在库处卸载。", facts: s => [['now', M.flowStep(s.c)]] },
  fwater: { text: "水：它通过渗透作用跟着蔗糖进入韧皮部，又在库处离开。", facts: () => [] },
  massflow: { text: "集流：整个汁液一起沿压力梯度向下移动。", facts: () => [["速率(示踪)", `${f(M.TRACER_RATE)} m/h`]] },
  tbath: { text: "浴液：墨点越多，它的溶质浓度越高。", facts: cellFacts },
  twall: { text: "细胞壁：纤维素，坚固得足以抵抗膨胀的原生质体的压力。", facts: s => [["施加其上的压力", `${r0(M.plantPsiP(s.c))} kPa`]] },
  proto: { text: "原生质体：膜、细胞质和液泡(蓝色)。膨胀时它充满细胞壁，质壁分离时它脱离细胞壁。", facts: s => [['state', M.plantState(s.c)], ['volume', `${f(M.plantVol(s.c))} × 满胀体积`], ["Ψp", `${r0(M.plantPsiP(s.c))} kPa`]] },
  rbc: { text: "红细胞没有壁：它在低渗浴液中膨胀，在高渗浴液中皱缩。", facts: s => [['volume', `${f(M.rbcVol(s.c))} × 正常体积`], ...cellFacts(s)] },
  tflow: { text: "水的净移动：通过渗透作用，朝向溶质浓度较高的一侧。", facts: s => [['now', M.cellC(s.c) > M.bathC(s.c) + 0.005 ? "进入细胞" : M.cellC(s.c) < M.bathC(s.c) - 0.005 ? "流出细胞" : 'none']] },
  pdata: { text: "每个点：一个浓度下各圆柱质量变化百分比的平均值(假设的全班数据)。", facts: () => M.POT.C.map((c, i) => [`${c} M`, `${sg(M.POT.pct[i])}%`]) },
  pfit: { text: "穿过各平均值的最小二乘线。", facts: () => [['intercept', `${sg(M.POT_INT)}%`], ['slope', `每 M ${f(M.POT_SLOPE, 1)}%`]] },
  pcross: { text: "直线与零相交之处：组织既不吸水也不失水。该溶液与它等渗。", facts: () => [['concentration', `${f(M.POT_X0)} M`], ["Ψ(HL)", `${r0(M.POT_PSI)} kPa`]] },
  cores: { text: "浸泡前后的圆柱(长度变化被夸大):在稀溶液中变长，在浓溶液中变短。", facts: () => [] },
  utube: { text: "一个渗透计：被一层膜隔开的纯水和蔗糖溶液。", facts: () => [] },
  membrane: { text: "一层半透膜：水能通过；蔗糖不能。", facts: () => [] },
  purewater: { text: "大气压下的纯水：按定义 Ψ = 0。", facts: () => [['Ψ', "0 kPa"]] },
  solution: { text: "蔗糖溶液：它的溶质降低 Ψs;活塞的压力升高 Ψp。", facts: s => [["Ψs", `${r0(M.OSM_PSIS)} kPa`], ["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`], ['Ψ', `${r0(M.osmPsi(s.c))} kPa`]] },
  piston: { text: "活塞：对溶液施加的压力，即正的压力势，就像细胞壁对膨胀的细胞所施加的那样。", facts: s => [["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`]] },
  omove: { text: "水从较高的 Ψ 流向较低的 Ψ:当溶液的 Ψ 低于零时流入溶液，当活塞把它推到零以上时流出。", facts: s => [['now', M.osmPsi(s.c) < -5 ? "进入溶液" : M.osmPsi(s.c) > 5 ? "流出溶液" : "无净移动"]] },
};

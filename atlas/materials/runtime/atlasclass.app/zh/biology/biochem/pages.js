// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const H2O = "H<sub>2</sub>O";
const capRows = M.CAP.radii.map(r => [r, M.capHeight(r)]);
const tEnd = M.HEAT.tEnd, TwEnd = M.temp(M.HEAT.cWater, tEnd), TeEnd = M.temp(M.HEAT.cEthanol, tEnd);
const qHeat = M.HEAT.P * tEnd;                                   // J delivered to each liquid
const maltose = M.polymerMass(2), hexa = M.polymerMass(M.POLY.n);
const fatG = M.STORE / M.ENERGY.fat, carbG = M.STORE / M.ENERGY.carb;
const CH = M.CHARGAFF;
const HB = M.HELIX.seq;
const elRow = el => M.CLASSES.map(C => `<td>${C.els.includes(el) ? (el === 'P' && C.key === 'lipid' ? '✓*' : '✓') : ''}</td>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "生命的化学", sub: "让生命运转的分子",
    body: `
      <p class="lede">生物体由少数几种原子构成,这些原子组成少数几类大分子,而这一切都浸润在水中。</p>
      <p>图中是液态水。每个分子由一个氧原子(红色)和两个氢原子(白色)组成。蓝色连线是<b>氢键</b>:一个分子的氢与另一个分子的氧之间的弱吸引力。分子翻滚时,氢键不断形成和断裂。</p>
      <p>这些氢键解释了水为什么会自相粘附、粘附在其他表面上,也解释了水为什么不易随温度变化。</p>
      <p>本章先讲水,再讲生命的元素,然后讲把小分子连接成大分子的反应,最后讲生物大分子的四大类:<b>糖类</b>、<b>脂质</b>、<b>核酸</b>和<b>蛋白质</b>。在每一类中,组成部分的顺序和形状决定了分子的功能。</p>`,
    cam: { target: [ST.water, 0, 0], az: 14, el: 10, dist: 24 }, lit: null, look: {}, scene: 'water',
    fig: "液态水",
  },
  {
    kicker: '1.1', title: "水是极性分子", sub: "氢键把水维系在一起",
    body: `
      <p class="lede">氧对共用电子的吸引力比氢更强。这种不均等的共用使水成为极性分子,而极性产生了氢键。</p>
      <p>水中的每个 O–H 键都是<b>共价键</b>:原子共用一对电子。氧的<b>电负性</b>更大(鲍林标度为 ${M.EN.O},氢为 ${M.EN.H}),所以共用电子更多地停留在氧附近。这种键是<b>极性共价键</b>。</p>
      <p>结果是氧带<b>部分负电荷</b>(δ−),每个氢带<b>部分正电荷</b>(δ+)。分子呈弯曲形,键角为 ${M.WATER.HOH}°,电荷不会相互抵消,所以水是<b>极性分子</b>。</p>
      <p><b>氢键</b>是 δ+ 的氢与另一个分子(或同一个大分子的另一部分)中带 δ− 的原子(氧或氮)之间的吸引力。它比共价键弱得多。每个水分子最多可与四个相邻分子形成氢键;在液态水中,氢键只持续不到一纳秒,随后重新形成。</p>
      <table class="data">
        <tr><th></th>${M.HYDRIDES.map(h => `<td>${h.f}</td>`).join('')}</tr>
        <tr><th>摩尔质量 (g/mol)</th>${M.HYDRIDES.map(h => `<td>${h.M}</td>`).join('')}</tr>
        <tr><th>沸点 (°C)</th>${M.HYDRIDES.map(h => `<td>${f1(h.bp)}</td>`).join('')}</tr>
      </table>
      <p>分子大小相近,沸点却相差很大。水的沸点比甲烷高 ${f1(M.HYDRIDES[0].bp - M.HYDRIDES[3].bp)} °C,因为沸腾必须破坏水的氢键。氢键还把 DNA 的两条链结合在一起,并帮助蛋白质折叠。</p>`,
    cam: { target: [ST.water, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'hbonds', look: {}, scene: 'water',
    fig: "氢键的形成与断裂",
  },
  {
    kicker: '1.1', title: "内聚与附着", sub: "水吸引水,也吸引其他表面",
    body: `
      <p class="lede">相邻水分子之间的氢键使水具有内聚力、附着力和表面张力。</p>
      <p><b>内聚</b>是水与水相互粘附:氢键把分子维系在一起。<b>附着</b>是水粘附在其他极性或带电的表面上,例如玻璃或植物细胞壁。<b>表面张力</b>是表面处的内聚:表层分子被向内和向侧面拉,所以表面像一层绷紧的薄膜,能托住水黾。</p>
      <p>图中有三根玻璃管插在水中。附着力把水沿玻璃向上拉,使液面弯曲(<b>弯月面</b>);内聚力把其余的水柱也拉着上升。管越细,每克水接触的管壁就越多,水升得越高:</p>
      <table class="data">
        <tr><th>管半径 (mm)</th>${capRows.map(([r]) => `<td>${r}</td>`).join('')}</tr>
        <tr><th>上升高度 (mm)</th>${capRows.map(([, h]) => `<td>${f1(h)}</td>`).join('')}</tr>
      </table>
      <p>半径减半,高度加倍。这种上升称为<b>毛细作用</b>。</p>
      <p><b>在植物中。</b>水从叶片蒸发,木质部中的水柱被拉着上升。水柱靠内聚力连成一体,靠附着力贴附在木质部管壁上,所以树木不用泵就能把水提升几十米。</p>`,
    cam: { target: [ST.cap, 0.5, 0], az: 10, el: 8, dist: 27 }, lit: 'columns', look: {}, scene: 'cap',
    fig: "三根细管中的毛细上升",
  },
  {
    kicker: '1.1', title: "水能储存热量", sub: "高比热容,高汽化热",
    body: `
      <p class="lede">热量必须先打破氢键,才能让水分子运动得更快。所以水升温缓慢,蒸发时也要带走大量热量。</p>
      <p><b>比热容</b>是使 1 g 物质升高 1 °C 所需的能量。水的比热容为 ${M.HEAT.cWater} J/(g·°C),对液体来说很高。图中,功率相同的 ${M.HEAT.P} W 加热器工作 ${tEnd} s,分别加热 ${M.HEAT.m} g 水和 ${M.HEAT.m} g 乙醇,起始温度均为 ${M.HEAT.T0} °C:</p>
      <table class="data">
        <tr><th></th><th>比热容(J/(g·°C))</th><th>${tEnd} s 后(°C)</th></tr>
        <tr><td>水</td><td>${M.HEAT.cWater}</td><td>${f1(TwEnd)}</td></tr>
        <tr><td>乙醇</td><td>${M.HEAT.cEthanol}</td><td>${f1(TeEnd)}</td></tr>
      </table>
      <p><b>例题。</b>每种液体获得的热量为 ${M.HEAT.P} W × ${tEnd} s = ${qHeat} J。对水,Δ<i>T</i> = <i>q</i>/(<i>mc</i>) = ${qHeat}/(${M.HEAT.m} × ${M.HEAT.cWater}) = ${f1(TwEnd - M.HEAT.T0)} °C。同样的热量使乙醇升温 ${f1(TeEnd - M.HEAT.T0)} °C。</p>
      <p>较高的比热容使生物体、湖泊或海岸在周围空气温度剧烈变化时仍能保持温度稳定,这是维持<b>稳态</b>的一部分。</p>
      <p><b>汽化热</b>是使 1 g 液体蒸发所需的能量。水在体温下的汽化热为 ${M.VAP.water37} kJ/g(乙醇为 ${M.VAP.ethanol} kJ/g)。逸出的分子会带走这些热量,这就是<b>蒸发散热</b>。如果一个 ${M.BODY.mass} kg 的人蒸发了 ${M.BODY.sweat} g 汗液,它带走 ${M.BODY.sweat} × ${M.VAP.water37} = ${Math.round(M.sweatHeat)} kJ 的热量,足以使身体降温约 ${f1(M.sweatCool)} °C。</p>`,
    cam: { target: [ST.heat - 0.2, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'heatWater', look: {}, scene: 'heat',
    fig: "相同的热量,两种液体",
  },
  {
    kicker: '1.2', title: "生命的元素", sub: "来自环境的原子,构建成新的分子",
    body: `
      <p class="lede">生物体用摄入的原子构建自身的分子。碳、氢、氧构成了每种生物分子的大部分;氮、磷、硫只存在于某些类别的分子中。</p>
      <table class="data">
        <tr><th></th>${M.CLASSES.map(C => `<th>${C.name.toLowerCase()}</th>`).join('')}</tr>
        ${M.ELEMS.map(el => `<tr><td>${el}</td>${elRow(el)}</tr>`).join('')}
      </table>
      <p>* 磷存在于<b>磷脂</b>中,即构成膜的脂质(其头部通常也含氮);脂肪和类固醇只含 C、H、O。</p>
      <ul>
        <li><b>氮</b>存在于蛋白质中(每个氨基酸都有氨基),也存在于核酸中(每个碱基都含氮)。</li>
        <li><b>磷</b>存在于核酸中(每个核苷酸都有磷酸)和磷脂中。蛋白质和糖类不含磷。</li>
        <li><b>硫</b>存在于蛋白质中(在两种氨基酸的 R 基中),核酸中则没有。</li>
      </ul>
      <p>这种差异可以当作工具使用。放射性硫示踪剂能标记细胞的蛋白质,而不标记 DNA;放射性磷能标记 DNA 和 RNA,而不标记蛋白质。</p>
      <p>这些原子来自环境:植物从 CO<sub>2</sub> 获得碳,从水获得氢和氧,从土壤中的离子获得氮、磷和硫。动物则通过食物摄入它们。按质量计算,人体中 ${M.BODY_PCT.slice(0, 4).map(([e, p]) => `${p}% ${e}`).join(', ')}。</p>`,
    cam: { target: [ST.elem, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'build', look: {}, scene: 'elem',
    fig: "各类分子的组成元素",
  },
  {
    kicker: '1.3', title: "聚合物的合成与分解", sub: "脱水缩合与水解",
    body: `
      <p class="lede">大型生物分子是<b>聚合物</b>:由小的亚基,即<b>单体</b>,通过共价键连成的长链。每个键的形成都要脱去一个水分子,每个键的断裂都要加入一个水分子。</p>
      <p><b>脱水缩合。</b>一个单体脱去羟基(–OH),另一个单体脱去一个氢。两个单体以共价键相连,OH 与 H 一起离开,形成一个${H2O}。以这种方式连接许多单体,称为<b>聚合</b>。</p>
      <p><b>水解</b>(“水的分解”)是其逆过程。水加到两个单体之间的键上:H 加到一个单体上,OH 加到另一个上,共价键随之断裂。消化就是水解。</p>
      <p>图中把同一段影片正向播放(脱去水)和反向播放(加入水)。由 <i>n</i> 个单体组成的链有 <i>n</i> − 1 个键,所以形成时释放 <i>n</i> − 1 个水分子,分解时要吸收 <i>n</i> − 1 个水分子。</p>
      <p><b>例题。</b>葡萄糖的摩尔质量为 ${M.MASS.glucose} g/mol;水为 ${M.MASS.water}。两个葡萄糖连接:2 × ${M.MASS.glucose} − ${M.MASS.water} = ${f2(maltose)} g/mol。图中含 ${M.POLY.n} 个单体的链:${M.POLY.n} × ${M.MASS.glucose} − ${M.POLY.n - 1} × ${M.MASS.water} = ${f2(hexa)} g/mol。</p>
      <p>细胞利用酶加快这两种反应。合成聚合物需要能量;水解则释放能量。</p>`,
    cam: { target: [ST.poly, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'released', look: {}, scene: 'poly',
    fig: "脱去水,加入水",
  },
  {
    kicker: '1.4', title: "糖类", sub: "单糖,以及由单糖连成的长链",
    body: `
      <p class="lede"><b>单糖</b>,即葡萄糖和果糖等简单的糖,是糖类的单体。共价键把它们连成<b>多糖</b>,即复杂的糖类,可以是直链,也可以有分支。</p>
      <p>两个单糖形成<b>二糖</b>(蔗糖、乳糖、麦芽糖);数百到数千个单糖形成多糖。糖类只由 C、H、O 组成。</p>
      <p>结构决定功能:</p>
      <table class="data">
        <tr><th>多糖</th><th>形状</th><th>功能</th></tr>
        <tr><td>纤维素</td><td>直链</td><td>植物细胞壁:链并排排列,以氢键相连,形成坚固的纤维</td></tr>
        <tr><td>淀粉</td><td>直链和支链</td><td>植物的储能物质</td></tr>
        <tr><td>糖原</td><td>高度分支</td><td>动物的储能物质(肝脏、肌肉)</td></tr>
        <tr><td>几丁质</td><td>直链</td><td>真菌细胞壁、昆虫外骨骼</td></tr>
      </table>
      <p>图中两条链每一步在每个生长末端各添加一个糖。直链只有一个末端。支链在每个分支上都有末端,所以在相同时间内获得的糖多得多,酶也能同样快地把它们取下来。这就是高度分支的糖原成为动物急需能量时动用的储备的原因。</p>
      <p>单体连接方式的细微变化也会改变分子:人能消化淀粉,但人体内没有能水解纤维素的酶。</p>`,
    cam: { target: [ST.carb - 0.1, -0.3, 0], az: 0, el: 5, dist: 29 }, lit: 'branched', look: {}, scene: 'carb',
    fig: "一个末端,或许多末端",
  },
  {
    kicker: '1.5', title: "饱和脂肪与不饱和脂肪", sub: "尾部的弯折如何使脂肪熔化",
    body: `
      <p class="lede"><b>脂质</b>大多是非极性的<b>疏水</b>分子:它们不与水混合。脂质的作用取决于各部分的组合方式。</p>
      <p>许多脂质由<b>脂肪酸</b>构成:一端带羧基的长烃链。脂肪(<b>甘油三酯</b>)是三个脂肪酸通过脱水缩合与甘油相连而成。</p>
      <p><b>饱和</b>脂肪酸的碳原子之间只有单键:它结合了尽可能多的氢,碳链是直的。<b>不饱和</b>脂肪酸至少有一个碳碳双键,使碳链出现弯折。双键越多,不饱和程度越高。</p>
      <p>直链堆积紧密,沿整个长度相互吸引,所以饱和脂肪在室温下是固态(黄油、猪油)。弯折的链无法紧密堆积,所以不饱和脂肪是液态(橄榄油)。四种含 18 个碳的脂肪酸:</p>
      <table class="data">
        <tr><th>脂肪酸</th><th>C=C 键</th><th>熔点(°C)</th></tr>
        ${M.FATTY.map(F => `<tr><td>${F.name}</td><td>${F.db}</td><td>${f1(F.mp)}</td></tr>`).join('')}
      </table>
      <p>脂质的不饱和程度越高,在给定温度下就越呈液态。富含不饱和尾部的膜在低温下仍能保持流动。</p>`,
    cam: { target: [ST.fat + 1.2, 0.5, 0], az: 0, el: 5, dist: 34 }, lit: 'double', look: {}, scene: 'fat',
    fig: "直尾能紧密堆积,弯尾则不能",
  },
  {
    kicker: '1.5', title: "脂质的作用", sub: "储存能量、传递信号、构建膜",
    body: `
      <p class="lede">脂肪、类固醇和磷脂都是脂质,各自的作用不同。</p>
      <p><b>脂肪</b>储存能量并支持细胞功能;在哺乳动物的皮下还起隔热作用。每克脂肪约产生 ${M.ENERGY.fat} kJ 能量,是每克糖类 ${M.ENERGY.carb} kJ 的两倍多。储存 ${M.STORE} kJ 需要 ${Math.round(fatG)} g 脂肪,但需要 ${Math.round(carbG)} g 糖类。</p>
      <p><b>类固醇</b>是由四个稠合碳环构成的脂质。许多类固醇是激素(睾酮、雌激素、皮质醇),调节生长发育、能量代谢和稳态。</p>
      <p><b>胆固醇</b>是一种类固醇,位于动物细胞膜的尾部之间(图中蓝色部分),使膜结构稳定。</p>
      <p><b>磷脂</b>有两条脂肪酸尾部和一个带磷酸基团的头部。头部是极性的,即<b>亲水</b>的;尾部是非极性的,即疏水的。两端性质不同的分子称为<b>两亲分子</b>。</p>
      <p>在水中,磷脂聚集成<b>脂质双分子层</b>:两层分子,头部朝向两侧的水,尾部藏在中间。每个细胞的质膜以及细胞器的膜都是这样的双分子层。小的非极性分子可以穿过其内部;离子和大的极性分子则不能。</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 8, el: 6, dist: 31 }, lit: 'heads', look: {}, scene: 'bilayer',
    fig: "磷脂双分子层",
  },
  {
    kicker: '1.6', title: "核酸", sub: "一条核苷酸链,两端各不相同",
    body: `      <p class="lede">DNA 和 RNA 以一连串称为<b>核苷酸</b>的单体序列来储存生物信息。</p>
      <p>每个核苷酸都有三个部分:</p>
      <ul>
        <li>一个五碳<b>糖</b>:DNA 中是<b>脱氧核糖</b>,RNA 中是<b>核糖</b>;</li>
        <li>一个<b>磷酸</b>基团;</li>
        <li>一个<b>含氮碱基</b>:DNA 中是腺嘌呤(A)、鸟嘌呤(G)、胞嘧啶(C)和胸腺嘧啶(T),RNA 中则是尿嘧啶(U)。</li>
      </ul>
      <p>共价键把一个核苷酸的磷酸与下一个核苷酸的糖连起来,形成<b>糖—磷酸骨架</b>,碱基伸在外侧。碱基沿骨架的排列顺序就是信息。</p>
      <p>核酸链是有方向的。糖上的碳原子有编号,链的两端并不相同:<b>5′ 端</b>(“five prime”)的糖 5′ 碳上带有游离的磷酸;<b>3′ 端</b>的糖 3′ 碳上带有游离的羟基。</p>
      <p>合成核酸时,每个新的核苷酸都连接到延伸中的链的 <b>3′ 端</b>,如图所示。所以链总是沿 5′ → 3′ 方向延伸,序列也按这个方向书写:5′-${M.STRAND.seq}-3′。</p>`,
    cam: { target: [ST.strand - 0.4, 0, 0], az: 10, el: 5, dist: 26 }, lit: 'incoming', look: {}, scene: 'strand',
    fig: "链从 3′ 端延伸",
  },
  {
    kicker: '1.6', title: "双螺旋", sub: "反向平行的两条链,配对的碱基",
    body: `      <p class="lede">DNA 由两条链缠绕成<b>双螺旋</b>,两条链方向相反,靠碱基之间的氢键结合在一起。</p>
      <p>两条链是<b>反向平行</b>的:一条沿螺旋向上按 5′ → 3′ 延伸,另一条沿螺旋向下按 5′ → 3′ 延伸。糖—磷酸骨架在外侧,碱基在中间配对。</p>
      <p>配对是特异的。<b>腺嘌呤与胸腺嘧啶配对</b>(A–T),形成两个氢键;<b>鸟嘌呤与胞嘧啶配对</b>(G–C),形成三个氢键。因此每条链决定了另一条链的序列:它们是<b>互补</b>的。在 RNA 中,腺嘌呤与尿嘧啶配对(A–U)。</p>
      <p>因为 A 总是与 T 配对、G 总是与 C 配对,双链 DNA 中 A 与 T 一样多,G 与 C 一样多。查加夫测定了人类 DNA:</p>
      <table class="data">
        <tr><th>碱基</th><td>A</td><td>T</td><td>G</td><td>C</td></tr>
        <tr><th>摩尔百分比</th><td>${CH.A}</td><td>${CH.T}</td><td>${CH.G}</td><td>${CH.C}</td></tr>
      </table>
      <p><b>例题。</b>如果一份 DNA 样品中 A 占 30%,那么 T 也占 30%;其余 40% 是 G 和 C,各占一半,即各 20%。</p>
      <p>图中的 ${HB.length} 个碱基对,${HB},其中 G–C 占 ${f1(M.gcPercent(HB))}%,共由 ${M.hbTotal(HB)} 个氢键维系。G–C 对越多,氢键越多,分开两条链所需的温度也越高。</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>糖</td><td>脱氧核糖</td><td>核糖</td></tr>
        <tr><td>碱基</td><td>A、T、G、C</td><td>A、U、G、C</td></tr>
        <tr><td>链</td><td>通常两条</td><td>通常一条</td></tr>
      </table>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 23 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "双螺旋",
  },
  {
    kicker: '1.7', title: "蛋白质:氨基酸长链", sub: "肽键与 R 基",
    body: `      <p class="lede">蛋白质是由一条或多条<b>氨基酸</b>线性长链组成的,氨基酸之间以共价的<b>肽键</b>相连。一条链称为<b>多肽</b>。</p>
      <p>每个氨基酸都有一个中心碳原子,连接着四样东西:一个氢原子、一个<b>氨基</b>(–NH<sub>2</sub>)、一个<b>羧基</b>(–COOH)和一个可变的 <b>R 基</b>(侧链)。20 种氨基酸的区别只在于 R 基。</p>
      <p>肽键由一个氨基酸的羧基与下一个氨基酸的氨基通过脱水缩合形成,同时释放一个${H2O}。肽链有一个 <b>N 端</b>(游离的氨基)和一个 <b>C 端</b>(游离的羧基),并在 C 端延伸,如图所示。</p>
      <p>按化学性质,R 基分为三类:</p>
      <table class="data">
        <tr><th>R 基</th><th>在水中的表现</th></tr>
        <tr><td>非极性(灰色)</td><td>疏水:聚集在一起,远离水</td></tr>
        <tr><td>极性(蓝色)</td><td>亲水:与水形成氢键</td></tr>
        <tr><td>带电,离子型(红色)</td><td>亲水:吸引相反的电荷</td></tr>
      </table>
      <p>R 基之间如何相互作用,决定了蛋白质各区域的形状,也就决定了它们的功能。</p>
      <p><b>例题。</b>一条含 300 个氨基酸的多肽有 299 个肽键;若氨基酸残基平均约为 ${M.RESIDUE.avg} 道尔顿,则其质量约为 300 × ${M.RESIDUE.avg} = ${300 * M.RESIDUE.avg / 1000} kDa。</p>`,
    cam: { target: [ST.peptide + 0.4, -0.2, 0], az: 0, el: 5, dist: 31 }, lit: 'rgroups', look: {}, scene: 'peptide',
    fig: "多肽链的延伸",
  },
  {
    kicker: '1.7', title: "蛋白质结构的四个层次", sub: "一级、二级、三级、四级",
    body: `      <p class="lede">氨基酸的序列决定肽链如何折叠,折叠后的形状决定蛋白质的功能。</p>
      <p><b>一级结构</b>是氨基酸的序列,由肽键维系。它决定了其上所有层次的结构。</p>
      <p><b>二级结构</b>是局部的折叠,由<b>骨架</b>原子(而非 R 基)之间的氢键维系:盘绕成的 <b>α 螺旋</b>和折叠成的 <b>β 折叠片</b>。</p>
      <p><b>三级结构</b>是整条链的三维形状,由 R 基之间的相互作用维系:氢键、<b>疏水相互作用</b>(非极性 R 基聚集在内部,远离水)、带电 R 基之间的离子键,以及两个半胱氨酸之间的共价<b>二硫键</b>(图中红色)。</p>
      <p><b>四级结构</b>是一个蛋白质中两条或多条多肽的排布。血红蛋白有四条:两条含 ${M.HEMOGLOBIN.alpha} 个氨基酸的 α 链和两条含 ${M.HEMOGLOBIN.beta} 个氨基酸的 β 链。</p>
      <p>四个层次共同赋予蛋白质功能。高温、极端 pH 或某些化学物质会破坏较高层次的弱键,蛋白质随之展开并失去活性:这就是<b>变性</b>。一级结构中的肽键则得以保留。</p>
      <p>改变一个氨基酸,折叠方式就可能改变。在镰状细胞血红蛋白中,一个带电的 R 基被非极性的 R 基取代,蛋白质便会与相邻分子粘在一起。</p>`,
    cam: { target: [ST.fold, 0.2, 0], az: 12, el: 8, dist: 30 }, lit: 'chainA', look: {}, scene: 'fold',
    fig: "蛋白质折叠,然后变性",
  },
];

const W = M.WATER;
export const PLATES = {
  waters: { text: "液态水:分子不断碰撞、翻滚,任一时刻每个分子都与周围的一些分子形成氢键。", facts: () => [["O–O 间距", `约 ${W.OO} Å`], ["每个分子的氢键数", "最多 4 个"]] },
  water: { text: "一个水分子。两个极性共价 O–H 键,夹角为 104.5°。氧原子把共用电子拉向自己,因此带部分负电荷,每个氢原子带部分正电荷。", facts: () => [["O–H 键", `${W.OH} Å`], ["H–O–H 键角", `${W.HOH}°`], ["O、H 的电负性", `${M.EN.O}, ${M.EN.H}`]] },
  hbonds: { text: "氢键:每个氢键把一个分子的 δ+ 氢与另一个分子的 δ− 氧连接起来。氢键弱而且寿命短,但数量极多,合起来就把液态水维系在一起。", facts: () => [["当前视野内", `${LIVE.hb}`], ["当 H···O 小于此值时绘出", `${W.hbMax} Å`]] },
  dish: { text: "储水槽。每根管中的水都与它相连。", facts: () => [] },
  tubes: { text: "玻璃是极性的,所以水会附着在上面。管越细,管内每克水对应的玻璃面积就越大。", facts: () => M.CAP.radii.map(r => [`半径 ${r} mm`, `上升 ${f1(M.capHeight(r))} mm`]) },
  columns: { text: "附着力把边缘的水沿玻璃向上拉;内聚力把其余的水柱跟着向上拉,直到水柱的重力与拉力平衡。", facts: s => M.CAP.radii.map(r => [`r = ${r} mm`, `${f1(M.capHeight(r) * M.capRise(s.c))} mm`]) },
  heatWater: { text: "水:4.18 焦耳的热量能使 1 克水升高 1 °C。大部分热量用于破坏氢键,而不是加快分子运动,所以温度上升得很慢。", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ["吸收的热量", `${Math.round(M.HEAT.P * t)} J`], ['temperature', `${f1(M.temp(M.HEAT.cWater, t))} °C`]]; } },
  heatEthanol: { text: "乙醇:每个分子的氢键较少,比热容较低。同样的热量使它升温约为水的 1.7 倍。", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['temperature', `${f1(M.temp(M.HEAT.cEthanol, t))} °C`]]; } },
  tiles: { text: "构成生物体大部分质量的六种元素。它们都来自环境:碳来自 CO₂,氮、磷和硫来自土壤或水中的离子,或来自食物。", facts: () => M.BODY_PCT.map(([e, p]) => [`${e},占体重的百分比`, `${p}`]) },
  build: { text: "每类大分子使用各自的一组元素。注意哪些方块会送出原子:P 只存在于核酸和磷脂中,S 只存在于蛋白质中。", facts: s => { const C = M.CLASSES[M.elemClass(s.c)]; return [["正在合成", C.name.toLowerCase()], ['elements', C.els.join(', ') + (C.note ? ` (${C.note})` : '')]]; } },
  monomers: { text: "单体:构成聚合物的亚基。这里的每个单体一端有一个 –OH,另一端的氧上有一个 –H。", facts: s => [["链中", `${M.polyJoined(s.c) + 1}`]] },
  released: { text: "水。脱水缩合从一个单体上取下 OH,从下一个单体上取下 H:每形成一个键就生成一个水。水解则每断开一个键就消耗一个水。", facts: s => [['reaction', M.polyBuilding(s.c) ? "脱水缩合" : 'hydrolysis'], ['bonds', `${M.polyJoined(s.c)}`], ["至今释放的水", `${M.polyJoined(s.c)}`]] },
  links: { text: "单体之间的共价键,每个都通过一个氧原子相连。脱去水而形成,加入水而断开。", facts: s => [['bonds', `${M.polyJoined(s.c)}`]] },
  linear: { text: "线性多糖,如纤维素。只有一个延伸末端:每一步添加一个糖。", facts: () => [['sugars', `${LIVE.lin}`], ['ends', '1']] },
  branched: { text: "分支多糖,如糖原。每个分支都有一个末端,每个末端都能立即增加或失去一个糖。", facts: () => [['sugars', `${LIVE.br}`], ['ends', `${LIVE.ends}`]] },
  saturated: { text: "饱和脂肪酸:只含单键,链是直的。它们能紧密堆积,所以由它们构成的脂肪在室温下是固态。", facts: () => [["C=C 键", '0'], ["硬脂酸的熔点", `${M.FATTY[0].mp} °C`]] },
  unsaturated: { text: "不饱和脂肪酸:每个都含有一个使链弯折的双键。它们无法紧密堆积,所以脂肪保持液态。", facts: () => [["C=C 键", "各 1 个"], ["油酸的熔点", `${M.FATTY[1].mp} °C`]] },
  double: { text: "一个顺式碳碳双键。它不能旋转,所以链在此处保持弯折。", facts: () => [["弯折(示意)", `${M.KINK}°`]] },
  heads: { text: "头部带有磷酸基团,具有极性,所以朝向膜两侧的水。", facts: () => [["每个磷脂分子", "一个头部,两条尾部"]] },
  tails: { text: "每个磷脂有两条脂肪酸尾部,为非极性。它们藏在双分子层中间,不与水接触。弯折的不饱和尾部使膜保持流动性。", facts: () => [] },
  chol: { text: "胆固醇,一种类固醇。它小小的羟基位于头部之间,刚性的环位于尾部之间,起稳定动物细胞膜的作用。", facts: () => [] },
  bwater: { text: "两侧都是水:细胞内的细胞质和细胞外的液体。", facts: () => [] },
  phosphates: { text: "磷酸把糖与糖连接起来:一个糖的 3′ 碳连到下一个糖的 5′ 碳。它们与糖一起构成骨架。", facts: s => [["已添加的核苷酸", `${M.strandCycle(s.c)}`]] },
  sugars: { text: "脱氧核糖,一种五碳糖。它的 5′ 碳连着磷酸;它的 3′ 碳带有羟基,下一个核苷酸就连在这里。", facts: () => [["在 RNA 中", 'ribose']] },
  bases: { text: "碱基携带信息:即沿链的序列。", facts: () => [["序列(重复)", `5′-${M.STRAND.seq}-3′`]] },
  incoming: { text: "下一个核苷酸。它连接到链顶端游离的 3′ 羟基上,所以链沿 5′ → 3′ 方向延伸。", facts: s => [["下一个碱基", M.STRAND.seq[(M.strandCycle(s.c) + 1) % 8]]] },
  strand1: { text: "一条链:糖–磷酸骨架,碱基指向内侧,沿螺旋向上按 5′ → 3′ 方向延伸。", facts: () => [['sequence', `5′-${HB}-3′`]] },
  strand2: { text: "另一条链,与之互补且反向平行:沿螺旋向下按 5′ → 3′ 方向延伸。", facts: () => [['sequence', `5′-${[...HB].reverse().map(b => M.PAIR[b]).join('')}-3′`]] },
  pairs: { text: "碱基对:A 与 T 以两个氢键配对(白色小球),G 与 C 以三个氢键配对。", facts: () => [["碱基对", `${HB.length}`], ['G–C', `${f1(M.gcPercent(HB))}%`], ["氢键", `${M.hbTotal(HB)}`], ["每圈", `${M.HELIX.perTurn} bp`]] },
  backbone: { text: "骨架依次重复氨基氮、中心碳、羧基碳。肽键(红色)把一个氨基酸的羧基碳与下一个氨基酸的氮连接起来。", facts: s => [["已添加的氨基酸", `${M.peptideCycle(s.c)}`]] },
  rgroups: { text: "R 基,每个氨基酸一个:正是它让二十种氨基酸各不相同。灰色为非极性,蓝色为极性,红色为带电。", facts: () => Object.entries(M.RCLASS).map(([k, v]) => [{ N: 'grey', P: 'blue', C: 'red' }[k], v]) },
  pwater: { text: "每个肽键都通过脱水缩合形成:每形成一个键,就生成一个水分子。", facts: () => [] },
  incomingAA: { text: "下一个氨基酸。它的氨基与链 C 端的羧基相连。", facts: () => [] },
  chainA: { text: "一条多肽链。它的序列是一级结构;它盘绕和折叠成螺旋与片层(二级结构),再折叠成一个整体形状(三级结构),这里还与第二条链结合(四级结构)。", facts: s => [['now', M.FOLD.names[M.foldStage(s.c)]], ["氨基酸", `${M.FOLD.n}`]] },
  chainB: { text: "第二条多肽链。一个蛋白质中的两条或多条链构成它的四级结构。", facts: () => [] },
  hbonds2: { text: "骨架原子之间的氢键:在螺旋中每隔四个氨基酸形成一个,在片层中则跨越两条链。它们构成二级结构。", facts: () => [] },
  disulfide: { text: "二硫键:两个半胱氨酸 R 基的硫原子之间形成的共价键,是维持三级结构的一种化学键。", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/biochem.mjs

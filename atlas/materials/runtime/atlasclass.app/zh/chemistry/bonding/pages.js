// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const L = k => M.LATTICE.find(x => x.f === k);
const NaF = L('NaF'), MgO = L('MgO'), RATIO = M.coulomb(MgO) / M.coulomb(NaF);
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

export const PAGES = [
  {
    kicker: "第 2 章", title: "化合物的结构与性质", sub: "化学键及其形成的形状",
    body: `
      <p class="lede">原子之所以成键,是因为同时被两个原子核吸引的电子,能量比只被一个原子核束缚的电子更低。电子如何分布决定了其余的一切:键的类型、分子的形状,以及物质的性质。</p>
      <p>电子可以被平均共用、不均等共用、从一个原子转移给另一个原子,或被整块金属共有。这就是共价键、极性共价键、离子键和金属键。</p>
      <p>在分子中,每个原子周围的电子对会尽可能相互远离,这决定了分子的形状。图中让一个中心原子依次形成 ${M.SHAPES.length} 种分子:随着成键电子对和孤对电子(红色)的增减或替换,形状随之改变。</p>
      <p>本章涵盖键的类型、决定键长的能量曲线、离子固体与金属固体、路易斯结构式、共振与形式电荷,以及由此得出的分子形状、极性和杂化。</p>`,
    cam: { target: [ST.vsepr, -0.6, 0], az: 18, el: 14, dist: 15 }, lit: 'lone', look: {}, scene: 'vsepr',
    fig: "电子域与分子形状",
  },
  {
    kicker: '2.1', title: "化学键的类型", sub: "共用、偏移、转移",
    body: `
      <p class="lede">化学键是两个原子核对同一批电子的吸引。形成哪种键,取决于每个原子对电子的吸引有多强。</p>
      <p><b>电负性</b>是原子对键中电子的吸引能力。它在同一周期内从左到右增大,在同一族内自上而下减小;氟最高。鲍林标度的数值如下:</p>
      <table class="data">
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<th>${e}</th>`).join('')}</tr>
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<td>${M.EN[e].toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>两个相同的原子平均共用电子对:这是<b>非极性共价键</b>。在两种不同的非金属之间,电子对更靠近电负性较大的原子,该原子带部分负电荷 δ−;另一个原子带 δ+。这是<b>极性共价键</b>。在金属与非金属之间,电子实际上发生了转移,形成阳离子和阴离子,靠相互吸引结合在一起:这是<b>离子键</b>。</p>
      <table class="data">
        <tr><th>键</th><th>ΔEN</th><th>类型</th></tr>
        ${M.BONDS.map(B => `<tr><td>${B.a}–${B.b}</td><td>${f(M.dEN(B.a, B.b))}</td><td>${B.kind}</td></tr>`).join('')}
      </table>
      <p>差值越大,键的极性越强;极性共价键与离子键之间没有截然的界线。一般来说,金属与非金属之间形成离子键,非金属与非金属之间形成共价键,但最可靠的依据是物质的性质。金属原子之间相互成键时,价电子由整块金属共有:这是<b>金属键</b>(2.4)。</p>`,
    cam: { target: [ST.types, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'cloud', look: {}, scene: 'types',
    fig: "成键电子对的位置",
  },
  {
    kicker: '2.2', title: "分子内作用力与势能", sub: "化学键为什么有键长",
    body: `
      <p class="lede">当两个氢原子靠近时,每个电子都被两个原子核吸引,能量降低。再进一步靠近,两个原子核相互排斥,能量急剧上升。</p>
      <p>图中画出势能随两核间距 <i>r</i> 的变化;零点对应两个原子相距很远。势阱的底部是吸引与排斥达到平衡之处:</p>
      <ul>
        <li>它所在的距离就是<b>键长</b>,H<sub>2</sub> 为 ${M.H2.re} pm;</li>
        <li>它的深度就是<b>键能</b>,${M.H2.De} kJ/mol:把原子拉开所需的能量。</li>
      </ul>
      <p>原子上的红色箭头表示合力:距离大于 ${M.H2.re} pm 时指向内,小于它时指向外。</p>
      <p><b>每个键。</b>一个 H–H 键为 ${tex.inline(String.raw`\dfrac{${M.H2.De}\,000\ \text{J/mol}}{6.022\times10^{23}\ \text{mol}^{-1}} = ${(M.perBond(M.H2.De) * 1e19).toFixed(2)}\times10^{-19}\ \text{J}`)}。</p>
      <p>Cl<sub>2</sub>(蓝色)的原子更大:它的势阱更靠外,在 ${M.CL2.re} pm 处,也更浅,为 ${M.CL2.De} kJ/mol。同样两个原子之间共用的电子对越多,键越短、越强:</p>
      <table class="data">
        <tr><th>键</th><th>键级</th><th>键长 (pm)</th><th>键能 (kJ/mol)</th></tr>
        ${M.ORDER.map(b => `<tr><td>${b.name}</td><td>${b.order}</td><td>${b.len}</td><td>${b.E}</td></tr>`).join('')}
      </table>
      <p>离子之间的吸引遵循库仑定律,${tex.inline(String.raw`F \propto \dfrac{q_1 q_2}{r^2}`)}:电荷越大、离子越小,吸引越强。</p>`,
    cam: { target: [ST.pe + 0.3, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'h2curve', look: {}, scene: 'pe',
    fig: "两个 H 原子的能量与距离的关系",
  },
  {
    kicker: '2.3', title: "离子固体的结构", sub: "正负电荷交替排列的晶格",
    body: `
      <p class="lede">离子固体中没有分子。阳离子和阴离子按重复的三维<b>晶格</b>堆积,使每个离子都被电荷相反的离子包围。</p>
      <p>在氯化钠中,每个 Na<sup>+</sup> 有六个 Cl<sup>−</sup> 近邻,每个 Cl<sup>−</sup> 有六个 Na<sup>+</sup> 近邻,相距 ${M.NACL_D} pm。这种排列使吸引尽可能强、排斥尽可能弱。Cl<sup>−</sup>(${M.ION['Cl−']} pm)比 Na<sup>+</sup>(${M.ION['Na+']} pm)大得多:得到电子使阴离子比其原子大,失去电子使阳离子比其原子小。</p>
      <p>晶格的强度遵循库仑定律,取决于离子电荷和离子中心之间的距离:</p>
      <table class="data">
        <tr><th>固体</th><th>电荷</th><th><i>d</i> (pm)</th><th>晶格能 (kJ/mol)</th></tr>
        ${M.LATTICE.map(x => `<tr><td>${sub(x.f)}</td><td>±${x.q}</td><td>${M.dIon(x)}</td><td>${x.U}</td></tr>`).join('')}
      </table>
      <p><b>例题。</b>比较 MgO 与 NaF:距离相近(${M.dIon(MgO)} 和 ${M.dIon(NaF)} pm),但电荷增加了一倍:</p>
      <div class="eq">${tex(String.raw`\frac{F_\text{MgO}}{F_\text{NaF}} = \frac{2\cdot2/${M.dIon(MgO)}^2}{1\cdot1/${M.dIon(NaF)}^2} = ${RATIO.toFixed(1)}`)}</div>
      <p>所以 MgO 的熔点高得多(${MgO.mp} °C,而 NaF 为 ${NaF.mp} °C)。电荷比大小更重要。</p>
      <p>同样的图景也解释了这些性质。离子固体硬度大,熔点高。它们很<b>脆</b>:一层移动一个离子后,同种电荷相对,相互排斥,晶体就会解理。它们在固态时不导电,因为离子被固定;熔融或溶解后,离子可以移动并传导电流。</p>`,
    cam: { target: [ST.ionic, 0.3, 0], az: 24, el: 18, dist: 28 }, lit: 'cations', look: {}, scene: 'ionic',
    fig: "被剪切的氯化钠",
  },
  {
    kicker: '2.4', title: "金属和合金的结构", sub: "电子海中的阳离子",
    body: `
      <p class="lede">在金属中,价电子离开各自的原子,在整块固体中自由移动。金属是由阳离子构成的晶格,靠这片<b>离域电子海</b>维系在一起。</p>
      <p>这解释了金属的性质。金属能<b>导电</b>和<b>导热</b>,因为电子可以自由移动。金属具有<b>延展性</b>:一层阳离子可以滑过下一层而不破坏任何东西,因为电子随之一起移动,同种电荷也不会面对面靠近。对比 2.3 中的离子晶体。</p>
      <p><b>合金</b>是金属与其他元素的混合物,仍保持金属的性质。</p>
      <ul>
        <li>在<b>置换合金</b>中,原子大小相近,一种原子在晶格位置上取代另一种。黄铜:锌(${M.RAD.Zn} pm)在铜(${M.RAD.Cu} pm)中,半径相差 ${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%。其密度介于两种金属之间。</li>
        <li>在<b>间隙合金</b>中,小得多的原子填入较大原子之间的空隙。钢:碳(${M.RAD.C} pm)在铁(${M.RAD.Fe} pm)中。小原子与晶格成键并卡住各层,因此钢比铁更硬,延展性更差。</li>
      </ul>
      <p>图中,顶部几行被向侧面推动一个原子的距离:铜和黄铜滑动;钢则卡住。</p>`,
    cam: { target: [ST.metal, 0.2, 0], az: 0, el: 8, dist: 41 }, lit: 'sea', look: {}, scene: 'metal',
    fig: "铜、黄铜和钢",
  },
  {
    kicker: '2.5', title: "路易斯结构式", sub: "安排价电子",
    body: `      <p class="lede"><b>路易斯结构式</b>表示分子或离子中的每一个价电子,包括原子之间的成键电子对(线)和单个原子上的孤对电子(点)。</p>
      <p>逐步画出 CO<sub>2</sub>:</p>
      <ol>
        <li><b>数出</b>价电子数:${tex.inline(String.raw`4 + 2\times6 = ${M.CO2_E}`)}。离子每带一个负电荷加一个电子;每带一个正电荷减一个电子。</li>
        <li>用单键<b>连接</b>各原子。电负性最小的原子放在中间;H 绝不做中心原子。已用去 ${4} 个电子。</li>
        <li>用孤对电子把外围原子<b>补满</b>到八个电子。这样用完了全部 ${M.CO2_E} 个电子,但碳只有四个。</li>
        <li>如果中心原子电子不足,就把外围原子上的孤对电子<b>移</b>入成键。移动两次得到 O=C=O,每个原子都达到八电子结构。</li>
      </ol>
      <p>计算八隅体时,成键电子对同时算作两个原子所有。氢只容纳两个电子,而不是八个。</p>
      <p><b>例。</b>NH<sub>3</sub> 有 ${tex.inline(String.raw`5 + 3\times1 = ${M.NH3_E}`)} 个价电子:三个 N–H 键用去六个,最后两个是 N 上的孤对电子。</p>
      <p>并非所有分子都遵守八隅体规则。BF<sub>3</sub> 中的硼只有六个电子。NO 的电子数为奇数,即 11,所以必有一个原子不足八电子。第 3 周期及以后的原子可以容纳超过八个电子,如 SF<sub>6</sub> 中的 S(十二个)和 PCl<sub>5</sub> 中的 P(十个)。</p>`,
    cam: { target: [ST.lewis, 0.1, 0], az: 0, el: 6, dist: 19 }, lit: 'moved', look: {}, scene: 'lewis',
    fig: "画出 CO₂",
  },
  {
    kicker: '2.6', title: "共振与形式电荷", sub: "选择并组合路易斯结构式",
    body: `      <p class="lede">有些分子和离子有不止一种合理的路易斯结构式。形式电荷用来选出最佳的一种;共振则把等价的几种结合起来。</p>
      <p><b>形式电荷</b>是假设每个成键电子对都被两个原子完全平均共享时,原子所带的电荷:</p>
      <div class="eq">${tex(String.raw`\text{FC} = V - L - \tfrac12 B`)}</div>
      <p>其中 <i>V</i> 是原子的价电子数,<i>L</i> 是其孤对电子数,<i>B</i> 是其成键电子数。各原子的形式电荷之和等于该物种所带的电荷。最佳结构式的形式电荷尽可能接近零,并把负的形式电荷放在电负性更大的原子上。</p>
      <table class="data">
        <tr><th>CO<sub>2</sub></th><th>O</th><th>C</th><th>O</th></tr>
        <tr><td>O=C=O</td>${M.CO2_FC.double.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
        <tr><td>O≡C–O</td>${M.CO2_FC.triple.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
      </table>
      <p>O=C=O 胜出:全是零。</p>
      <p><b>共振。</b>硝酸根 NO<sub>3</sub><sup>−</sup> 有 ${M.NO3_E} 个价电子。有三种结构式都合理,它们的区别只在于哪个 O 带双键。在每一种中,N 的形式电荷为 ${sgn(M.FC_NO3.N)},双键 O 为 ${sgn(M.FC_NO3.Od)},单键 O 为 ${sgn(M.FC_NO3.Os)}:总计 −1。</p>
      <p>离子并不是其中任何一种,而是<b>共振杂化体</b>,即它们的平均:π 电子对<b>离域</b>于三个键上。每个 N–O 键的键级为 (2 + 1 + 1)/3 = 4/3,三个键等长,长度介于单键和双键之间,每个 O 带 −⅔。离子并不是在几种结构之间来回变换。</p>`,
    cam: { target: [ST.res, -0.1, 0], az: 0, el: 5, dist: 19 }, lit: 'pis', look: {}, scene: 'res',
    fig: "硝酸根:三种结构,一个共振杂化体",
  },
  {
    kicker: '2.7', title: "VSEPR 与分子形状", sub: "电子域相互远离",
    body: `      <p class="lede">中心原子周围的电子对相互排斥,并尽可能彼此远离。这就是<b>价层电子对互斥理论</b>,即 VSEPR。</p>
      <p>数出中心原子上的<b>电子域</b>:每个孤对电子算一个,每个键也算一个,无论是单键、双键还是三键。电子域的数目决定它们的排布;而<b>分子形状</b>只根据原子来命名。</p>
      <table class="data">
        <tr><th></th><th>电子域</th><th>孤对电子</th><th>形状</th><th>键角</th></tr>
        ${M.SHAPES.map(S => `<tr><td>${S.f}</td><td>${S.n}</td><td>${S.lone.length}</td><td>${S.shape}</td><td>${S.angle}</td></tr>`).join('')}
      </table>
      <p>孤对电子只受一个原子核吸引,比成键电子对更向外扩展,因此会把键挤得更近:CH<sub>4</sub>、NH<sub>3</sub> 和 H<sub>2</sub>O 都有四个电子域,但键角从 109.5° 减小到 107°,再到 104.5°。</p>
      <p>有五个电子域时,孤对电子占据赤道位置,那里空间最大。有六个电子域时,两个孤对电子处于相对的位置。</p>`,
    cam: { target: [ST.vsepr, -0.3, 0], az: 10, el: 12, dist: 20 }, lit: 'bonded', look: {}, scene: 'vsepr',
    fig: "VSEPR 的各种形状",
  },
  {
    kicker: '2.7', title: "分子的极性", sub: "键偶极矩相加,或相互抵消",
    body: `      <p class="lede">如果分子的电荷分布不对称,一端为 δ+,另一端为 δ−,它就是<b>极性</b>分子。这需要有极性键,并且分子的形状使它们不能相互抵消。</p>
      <p>每个极性键都有一个<b>键偶极矩</b>,用指向电负性较大原子的箭头表示。分子的<b>净偶极矩</b>是它们的矢量和。</p>
      <ul>
        <li>CO<sub>2</sub> 是直线形。它的两个 C=O 偶极矩大小相等、方向相反,所以是<b>非极性</b>分子,尽管两个键都有极性。BF<sub>3</sub>(平面三角形)以及 CH<sub>4</sub> 和 CCl<sub>4</sub>(四面体形)也是同样地相互抵消。</li>
        <li>H<sub>2</sub>O 是弯曲形。它的两个 O–H 偶极矩部分指向同一方向,相加后得到指向 O 的净偶极矩:它是<b>极性</b>分子。NH<sub>3</sub> 也是,它是三角锥形,孤对电子在顶部。</li>
        <li>在对称形状中换掉任何一个原子,都会打破平衡:CH<sub>2</sub>Cl<sub>2</sub> 是极性分子。</li>
      </ul>
      <p>在带电极板之间,极性分子会受到转动的力。水分子会转动,使 O 端指向正极板,H 端指向负极板。CO<sub>2</sub> 不受净转动力,继续自由翻转。</p>
      <p>中心原子上有孤对电子通常意味着分子有极性,除非形状仍然对称,如 XeF<sub>2</sub>(直线形)和 XeF<sub>4</sub>(平面正方形)。</p>`,
    cam: { target: [ST.polar, 0, 0], az: 0, el: 6, dist: 22 }, lit: 'dipole', look: {}, scene: 'polar',
    fig: "电场中的极性与非极性分子",
  },
  {
    kicker: '2.7', title: "杂化、σ 键与 π 键", sub: "双键由什么构成",
    body: `      <p class="lede">两个原子之间的第一个键是 <b>σ(西格玛)键</b>:轨道沿两核连线头对头重叠。第二个或第三个键是 <b>π(派)键</b>:p 轨道肩并肩重叠,位于这条连线的上方和下方。</p>
      <table class="data">
        <tr><th></th><th>C–C</th><th>σ</th><th>π</th><th>每个 C</th><th>键角</th></tr>
        ${M.SIGMA.map(m => `<tr><td>${m.f}</td><td>${m.cc}</td><td>${m.sigma}</td><td>${m.pi}</td><td>${m.hyb}</td><td>${m.angle}</td></tr>`).join('')}
      </table>
      <p>单键是一个 σ 键;双键是一个 σ 键和一个 π 键;三键是一个 σ 键和两个 π 键。每个 C–H 键都是 σ 键。</p>
      <p>σ 键绕其键轴对称,所以乙烷的两端可以自由转动。π 键要求两个 p 轨道平行:扭转一端会使它断裂,所以乙烯被固定在同一平面上,这就是 C=C 键不能旋转的原因。</p>
      <p><b>杂化</b>根据中心原子的电子域数目来标记它:两个电子域为 <b>sp</b>(直线形,180°),三个为 <b>sp²</b>(平面三角形,120°),四个为 <b>sp³</b>(四面体形,109.5°)。在硝酸根(2.6)中,N 有三个电子域:sp²。AP 考试只要求 sp、sp² 和 sp³,不要求推导杂化轨道。</p>`,
    cam: { target: [ST.sigma, 0, 0], az: 20, el: 12, dist: 27 }, lit: 'pi', look: {}, scene: 'sigma',
    fig: "σ 键可转动;π 键使其固定",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now21 = s => M.typesNow(M.tOf(s, 'types'));
const nowS = s => M.vseprNow(M.tOf(s, 'vsepr'));
export const PLATES = {
  pair: { text: "两个原子由一对成键电子连接。左边的原子电负性较低;电子对被画得偏向右边的原子。", facts: s => { const B = now21(s); return [['bond', `${B.a}–${B.b}`], [`${B.a} 的电负性`, M.EN[B.a].toFixed(2)], [`${B.b} 的电负性`, M.EN[B.b].toFixed(2)]]; } },
  cloud: { text: "两个成键电子以及它们可能出现的区域。吸引力相等时,它保持居中;不相等时,它会偏移,产生部分电荷;当金属与非金属之间的差值很大时,它会完全转移到一个原子上:形成离子。", facts: s => { const B = now21(s); return [['ΔEN', f(M.dEN(B.a, B.b))], ['type', B.kind]]; } },
  scale: { text: "电负性差值,从 0(相同的原子)开始增大。这是一个连续的变化:极性共价键逐渐过渡为离子键,没有明确的界线。", facts: s => [["这个键", f(M.dEN(now21(s).a, now21(s).b))]] },
  h2curve: { text: "两个氢原子的势能随两核间距离的变化。相距很远时为零;靠近时,因两个核都吸引两个电子而降低;太近时,因核之间的排斥而急剧升高。", facts: () => [["键长", `${M.H2.re} pm`], ["键能", `${M.H2.De} kJ/mol`]] },
  cl2curve: { text: "Cl₂ 的同样曲线。原子更大:键更长,势阱更浅。", facts: () => [["键长", `${M.CL2.re} pm`], ["键能", `${M.CL2.De} kJ/mol`]] },
  well: { text: "最低点:其对应的距离是键长,低于零的深度是键能,即把两个原子分开所需的能量。", facts: () => [["最小值处的 r", `${M.H2.re} pm`], ['depth', `${M.H2.De} kJ/mol`], ["每个键", `${(M.perBond(M.H2.De) * 1e19).toFixed(2)} × 10⁻¹⁹ J`]] },
  ball: { text: "这对原子在当前距离下的能量。", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['E', `${f(M.EH2(r), 0)} kJ/mol`]]; } },
  atoms: { text: "两个 H 原子,各由一个原子核(一个质子)和一个电子组成。红色箭头表示每个原子核所受的净力:距离大于键长时相互靠近,小于键长时相互远离。", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ["合力", Math.abs(r - M.H2.re) < 3 ? "无:相互平衡" : r > M.H2.re ? 'attraction' : 'repulsion']]; } },
  anions: { text: "氯离子 Cl⁻。每个周围都有六个 Na⁺。", facts: () => [['radius', `${M.ION['Cl−']} pm`], ["最近邻", "6 个 Na⁺"], ["Na–Cl 距离", `${M.NACL_D} pm`]] },
  cations: { text: "钠离子 Na⁺。比 Na 原子小(它失去了最外层),每个周围都有六个 Cl⁻。", facts: () => [['radius', `${M.ION['Na+']} pm`], ["最近邻", "6 个 Cl⁻"]] },
  slip: { text: "把上面几层滑过一个离子的位置,每个离子就会位于一个同种电荷离子的上方。排斥使晶体裂开:这就是离子固体易碎的原因。", facts: s => { const h = M.shearAt(M.tOf(s, 'ionic')); return [['slip', `${h.s.toFixed(2)} ion`], ["同种电荷相对", h.s > 0.95 ? 'yes' : 'no']]; } },
  sea: { text: "属于整块金属的价电子,在阳离子之间自由运动。它们传导电流和热,并且无论阳离子如何排列,都能把阳离子结合在一起。", facts: () => [['in', "铜、黄铜和钢都是如此"]] },
  cu: { text: "纯铜:只有一种大小的阳离子。一行原子滑过一个原子的位置后,排列仍与原来完全相同,所以金属会弯曲而不是断裂。", facts: () => [["Cu 的半径", `${M.RAD.Cu} pm`]] },
  brass: { text: "黄铜:锌原子取代晶格位点上的铜原子。两者大小相近,所以晶格几乎不变。", facts: () => [["Zn 的半径", `${M.RAD.Zn} pm`], ["与 Cu 的差值", `${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%`]] },
  steel: { text: "钢:碳原子位于铁原子之间的空隙中。它们锁住各层,使原子行无法滑动:钢比铁更强、更硬,延展性更差。", facts: () => [["C 的半径", `${M.RAD.C} pm`], ["Fe 的半径", `${M.RAD.Fe} pm`]] },
  atomsL: { text: "O、C、O。碳的电负性最小,所以放在中间。", facts: () => [["价电子", `4 + 6 + 6 = ${M.CO2_E}`]] },
  bondpairs: { text: "成键电子对:每一对都计入它所连接的两个原子的八隅体。在路易斯结构式中用一条线表示。", facts: () => [["在 CO₂ 中", "4 对:两个双键"]] },
  lonepairs: { text: "孤对电子:只属于一个原子的电子。", facts: () => [["最后,每个 O 上", "2 对"]] },
  moved: { text: "放好孤对电子后,碳只有四个电子。每个氧各拿出一对孤对电子变成第二个键,这样每个原子都有八个电子。", facts: s => [['step', `${M.lewisAt(M.tOf(s, 'lewis')).i + 1} of ${M.LEWIS.steps}`]] },
  nitrogen: { text: "氮原子:每种结构中都是一个双键和两个单键,有八个成键电子,没有孤对电子。", facts: () => [["形式电荷", `5 − 0 − 8/2 = ${sgn(M.FC_NO3.N)}`]] },
  oxygens: { text: "三个氧原子。形成双键时形式电荷为 0,形成单键时为 −1;在共振杂化体中,每个为 −⅔。", facts: () => [["双键连接", `6 − 4 − 4/2 = ${sgn(M.FC_NO3.Od)}`], ["单键连接", `6 − 6 − 2/2 = ${sgn(M.FC_NO3.Os)}`]] },
  sigmas: { text: "三个 N–O σ 键,在每种共振结构中都存在。", facts: () => [["σ 键", '3']] },
  pis: { text: "一对 π 电子。在每种结构中,它位于其中一个 N–O 键上;在真实的离子中,它分散在三个键上,每个键占三分之一。", facts: s => { const c = M.tOf(s, 'res'); return [0, 1, 2].map(k => [`键 ${k + 1} 的键级`, (1 + M.piWeight(c, k)).toFixed(2)]); } },
  centre: { text: "中心原子。它的电子域,无论是成键电子对还是孤对电子,都尽可能彼此远离。", facts: s => { const S = nowS(s); return [['molecule', M.plain(S.f)], ['domains', `${S.n}`], ['hybridization', S.hyb || "超出 sp³:不在考试范围内"]]; } },
  bonded: { text: "与中心原子成键的原子。分子的形状依据这些原子的位置来命名;孤对电子不体现在名称中。", facts: s => { const S = nowS(s); return [["成键原子", `${S.n - S.lone.length}`], ['shape', S.shape], ['angle', S.angle]]; } },
  lone: { text: "中心原子上的孤对电子。每对占据一个电子域,而且比成键电子对占据更大的空间,使键之间靠得更近。", facts: s => { const S = nowS(s); return [["孤对电子", `${S.lone.length}`], ['molecule', M.plain(S.f)]]; } },
  plates: { text: "两块带相反电荷的极板:两板之间有电场,方向从 + 指向 −。", facts: () => [] },
  water: { text: "水:V 形,键角 104.5°。它的 O–H 键偶极矩相加得到净偶极矩,所以电场会使它转动,直到 O 朝向正极板。", facts: s => [["相对电场倾斜", `${(M.waterTilt(M.tOf(s, 'polar')) * 180 / Math.PI).toFixed(0)}°`]] },
  dipole: { text: "水的净偶极矩,指向带 δ− 的氧。极性分子就这样逆着电场方向排列。", facts: () => [['polar', 'yes']] },
  co2: { text: "二氧化碳:直线形。它的两个极性键相互抵消;没有净偶极矩,电场无法使它转动。", facts: () => [['polar', 'no']] },
  bonddip: { text: "CO₂ 的两个键偶极矩,各指向 O。大小相等、方向相反:无论分子朝向如何,它们的和都为零。", facts: () => [["净偶极矩", '0']] },
  pi: { text: "π 键:两个 p 轨道并肩重叠,一个电子云瓣在 σ 键上方,一个在下方。只有轨道保持平行时才会重叠。", facts: s => { const tw = M.etheneTwist(M.tOf(s, 'sigma')); return [["乙烯的扭转", `${(tw * 180 / Math.PI).toFixed(0)}°`], ["π 重叠,cos θ", Math.cos(tw).toFixed(2)]]; } },
  ethane: { text: "乙烷:所有键都是 σ 键。两端的 CH₃ 可绕 C–C 键自由转动。", facts: () => [['σ', '7'], ['π', '0'], ["每个 C", 'sp³']] },
  ethene: { text: "乙烯:C=C,一个 σ 键和一个 π 键。平面结构,每个 C 处键角为 120°;π 键阻碍扭转。", facts: () => [['σ', '5'], ['π', '1'], ["每个 C", 'sp²']] },
  ethyne: { text: "乙炔:C≡C,一个 σ 键和两个互相垂直的 π 键。直线形。", facts: () => [['σ', '3'], ['π', '2'], ["每个 C", 'sp']] },
};

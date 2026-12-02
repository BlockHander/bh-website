// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "第 6 章", title: "陶瓷、聚合物与复合材料", sub: "金属之外",
    body: `
      <p class="lede">钓鱼竿是玻璃做的,却能弯成对折而不断。诀窍在于复合材料:塑料中的玻璃纤维(红色)。</p>
      <p>金属只是材料的主要类别之一。<b>陶瓷</b>(氧化物、氮化物、碳化物、玻璃)是金属与非金属的化合物,由离子键和共价键结合:硬、刚、耐热而脆。<b>聚合物</b>(塑料和橡胶)是由碳原子组成的长链:轻、易成型,与金属相比较软。<b>复合材料</b>把两种材料结合起来,得到任何一种单独都没有的性能。</p>
      <p>这一章依次讲每一类:离子如何在陶瓷晶体中堆积,以及陶瓷为什么会那样断裂;聚合物链是什么,它的结构如何决定它会不会熔化,以及聚合物在载荷下如何表现;还有纤维复合材料的刚度如何由它的组成部分得出。</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "一块玻璃纤维复合材料",
  },
  {
    kicker: '6.1', title: "陶瓷的晶体结构", sub: "电荷平衡与半径比",
    body: `
      <p class="lede">陶瓷晶体由离子构成:带正电的<b>阳离子</b>(通常是金属,而且较小)和带负电的<b>阴离子</b>。有两件事决定它们如何堆积。</p>
      <p>第一,晶体必须呈电中性:NaCl 中每个 Cl<sup>−</sup> 对应一个 Na<sup>+</sup>,CaF<sub>2</sub> 中每两个 F<sup>−</sup> 对应一个 Ca<sup>2+</sup>。第二,大小。阳离子要与周围所有阴离子接触才稳定,所以能有多少个阴离子围绕它,即它的<b>配位数</b>,取决于半径之比 <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>:</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>配位数</th><th>几何形状</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>对氯化钠来说,${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}:每个 Na<sup>+</sup> 位于由六个 Cl<sup>−</sup> 构成的八面体中,这就是<b>岩盐</b>结构(图中左侧;MgO 和 FeO 也是这种结构)。铯更大:${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)},配位数为 8,CsCl 采用 Cl<sup>−</sup> 的简单立方排列,Cs<sup>+</sup> 位于中心(右侧)。</p>
      <p>密度可以由晶胞得出。在岩盐中,离子沿立方体的棱相接触,所以 <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm,每个晶胞含四个 NaCl 单元:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>实测值为 ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>。</p>`,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "岩盐与氯化铯",
  },
  {
    kicker: '6.2', title: "陶瓷的力学行为", sub: "强、刚,但脆",
    body: `
      <p class="lede">在室温下,陶瓷几乎总是在发生塑性变形之前就断裂。在离子晶体中,能起作用的滑移系很少,因为滑移会把电荷相同的离子推到彼此相邻的位置。</p>
      <p>陶瓷的拉伸试验很难做(它们会在夹具处断裂,任何不对中都会使它们弯曲),所以强度用<b>弯曲</b>来测。把一根矩形截面的棒放在两个支座上,在中间加载直到断裂。底面被拉伸(红色),裂纹就从那里的缺陷处开始。<b>抗弯强度</b>为</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>例题。</b>一根假想的氧化铝棒,宽 <i>b</i> = ${Bd.b} mm,厚 <i>d</i> = ${Bd.d} mm,支座相距 ${Bd.L} mm,在 ${Bd.F} N 时断裂:</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>测得的强度分散很大,因为每个试样都在它自己最严重的缺陷处断裂。陶瓷的抗压强度大约是抗拉强度的十倍:压缩使裂纹闭合,而不是使它张开。</p>
      <p>气孔也是缺陷,它们会降低刚度。对氧化铝(<i>E</i><sub>0</sub> = ${M.POR.E0} GPa),气孔分数 <i>P</i> = ${M.POR.P} 时,<i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa。</p>`,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "三点弯曲试验",
  },
  {
    kicker: '6.3', title: "聚合物分子", sub: "重复单元与分子量",
    body: `
      <p class="lede">聚合物是由成千上万个相同的小单元连成链的分子。聚乙烯是最常见的塑料,由乙烯 C<sub>2</sub>H<sub>4</sub> 首尾相连而成。</p>
      <p>每个碳原子与链中的两个碳原子和两个氢原子形成共价键。链中最小的重复片段是<b>重复单元</b>(红色),聚乙烯的重复单元是 —CH<sub>2</sub>—CH<sub>2</sub>—。把一个氢换成氯,这条链就是聚氯乙烯(PVC);四个氢全换成氟,就是特氟龙,即聚四氟乙烯(PTFE)。</p>
      <p>一个样品中的链并不都一样长,所以分子量是平均值。<b>数均</b>按每个大小范围内的链数加权;<b>重均</b>按其中的质量加权:</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>对某个样品分成七个范围的分布,它们分别为 ${r0(M.MN)} 和 ${r0(M.MWW)} g/mol。<b>聚合度</b>是一条链中重复单元的平均数目:</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>例题。</b>一种假想的聚乙烯,<i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol。重复单元为 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol,所以 <i>DP</i> = ${r0(M.PE_DP)}。链越长,缠结越多,熔点和强度就越高。</p>`,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "一条聚乙烯链",
  },
  {
    kicker: '6.4', title: "分子结构", sub: "热塑性与热固性",
    body: `
      <p class="lede">链与什么相连,和链由什么构成同样重要。</p>
      <ul><li><b>线形</b>链只是首尾相连。相邻的链靠微弱的范德华力和氢键维系,所以可以滑动(图中让它们相互挤动)。</li>
        <li><b>支化</b>链带有侧链,使链彼此隔开,从而降低密度:低密度聚乙烯是支化的,高密度聚乙烯几乎是线形的。</li>
        <li><b>交联</b>链通过共价键(红色)与相邻的链相连。橡胶用硫交联,称为<b>硫化</b>。</li>
        <li><b>网状</b>聚合物的单元有三个或更多活性键,形成一张3D 网,如环氧树脂和酚醛树脂。</li></ul>
      <p>这样,聚合物就按对热的反应分成两类。<b>热塑性塑料</b>(线形或支化)加热时变软,冷却时变硬,可以反复进行,所以能模塑和回收。<b>热固性塑料</b>(高度交联或网状)固化后就永远定型了:加热不会使它们变软,而且过热会使键断裂,把它们烧焦。热固性塑料一般更硬、更强,在高温下更稳定。</p>`,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "线形、支化、交联和网状",
  },
  {
    kicker: '6.5', title: "结晶度、熔化与玻璃化转变", sub: "T_g 与 T_m",
    body: `
      <p class="lede">聚合物链可以排列并折叠成有序的晶体,但一条又长又缠结的链很少能处处做到这一点。大多数聚合物是<b>半结晶</b>的:结晶区嵌在非晶区之中。</p>
      <p>带有小而规则侧基的线形链最容易结晶;支化、交联或不规则的链最难。结晶度越高,密度、刚度和强度越高。</p>
      <p>加热一种聚合物,观察它的<b>比容</b>(每克的体积)。晶体在<b>熔点</b> <i>T<sub>m</sub></i> 处熔化,比容发生跃变。非晶聚合物没有跃变;在它的<b>玻璃化转变温度</b> <i>T<sub>g</sub></i> 处斜率改变,它从刚硬的玻璃态变为橡胶态的固体。半结晶聚合物(红色)两者都有。(曲线是假想的。)</p>
      <table class="data"><tr><th>聚合物</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>这就是聚乙烯在室温下柔软(高于它的 <i>T<sub>g</sub></i>)、而聚苯乙烯呈玻璃态且很脆(低于它)的原因。刚性的链、大体积的侧基和极性基团会使这两个温度都升高。</p>`,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "比容随温度的变化",
  },
  {
    kicker: '6.6', title: "聚合物的力学行为", sub: "脆性、塑性与弹性体",
    body: `
      <p class="lede">聚合物的测试方式与金属相同,但它们的曲线有三种形状,而且都随温度和拉伸速度的不同而发生很大变化。</p>
      <ul><li><b>脆性</b>聚合物(蓝色)的表现像陶瓷:直到断裂几乎都是线性的。</li>
        <li><b>塑性</b>聚合物(红色)先屈服,然后形成颈缩。在金属中,颈缩会越缩越细;在聚合物中,颈缩处的链沿拉伸方向排列并变强,所以颈缩沿着试样扩展,应力在断裂前再次上升。</li>
        <li><b>弹性体</b>(黑色)是轻度交联的链,处于它们的 <i>T<sub>g</sub></i> 以上。拉伸使链解开卷曲;交联把它们拉回来。它们可以被拉长到原长的好几倍,并恢复原状。</li></ul>
      <p>聚合物的模量从约 7 MPa 到 4 GPa(金属:48 到 410 GPa),抗拉强度从约 10 到 100 MPa。加热聚合物,或者更慢地拉伸它,会降低它的模量和强度,并提高它的延展性。(这三条曲线是假想的。)</p>`,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "三种聚合物应力–应变曲线",
  },
  {
    kicker: '6.7', title: "纤维增强复合材料", sub: "混合定律",
    body: `
      <p class="lede"><b>复合材料</b>是由两种或更多材料结合而成:连续的<b>基体</b>,以及其中的<b>分散相</b>。混凝土是水泥中的碎石;玻璃纤维增强塑料(玻璃钢)是聚合物中的玻璃纤维。</p>
      <p>沿着连续排列的纤维方向拉复合材料,纤维和基体一起伸长(<b>等应变</b>)。各自承担的应力与它的模量成正比,复合材料的模量是按体积加权的平均值,即<b>混合定律</b>:</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>例题。</b>玻璃纤维(<i>E<sub>f</sub></i> = ${C.Ef} GPa),体积分数 ${C.Vf * 100}%,嵌在聚酯(<i>E<sub>m</sub></i> = ${C.Em} GPa)中:</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>纤维承担的载荷是基体的 ${f(M.LOAD_RATIO, 1)} 倍。垂直于纤维方向拉伸时,两者承受相同的应力(<b>等应力</b>),模量要低得多:</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>图中的两条线给出了任意加载方向下模量的上下界。定向纤维复合材料在一个方向上很刚,在另一个方向上很弱,所以零件要用以不同角度铺设的层来制作。</p>`,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "纵向模量与横向模量",
  },
  {
    kicker: '6.8', title: "纤维长度与基体", sub: "为什么纤维必须足够长",
    body: `
      <p class="lede">载荷通过基体、靠沿纤维表面的剪切传入纤维。在纤维的每个末端附近,长度不够,建立不起完整的应力。</p>
      <p>纤维只有长于<b>临界长度</b>,才能达到它的全部强度:</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* 是纤维的强度,<i>d</i> 是它的直径,τ<sub><i>c</i></sub> 是纤维与基体之间结合处的剪切强度(如果基体的更低,则取基体的)。对一根假想的玻璃纤维,σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa,<i>d</i> = ${M.LC.d * 1000} µm,嵌在 τ<sub><i>c</i></sub> = ${M.LC.tau} MPa 的基体中,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p>比 <i>l<sub>c</sub></i> 长得多(超过约 15 倍)的纤维算作<b>连续纤维</b>,几乎承担它们的全部份额;短得多的纤维几乎起不到增强作用。在复合材料中,基体还把纤维粘结在一起,保护纤维表面不被会引发裂纹的划痕损伤,并阻止一根纤维中的裂纹蔓延到下一根。</p>
      <p>在所有这些类别中做选择,是一种权衡:要韧性用金属,要硬度和耐热用陶瓷,要轻和易成型用聚合物,想兼得多种性能用复合材料。</p>`,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "基体把载荷传入纤维",
  },
];

export const PLATES = {
  nacl: { text: "岩盐:Cl⁻ 阴离子(纸色)排成面心立方晶格,Na⁺ 位于它们之间的八面体空隙中。", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["每个晶胞中的 NaCl", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "钠离子:每个都与六个氯离子接触,这六个氯离子位于一个八面体的顶点。", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "氯化铯:Cl⁻ 位于立方体的角上,Cs⁺ 位于立方体的中心。它不是体心立方:两个位置上是不同的离子。", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "铯离子:大到足以与八个氯离子接触。", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "一根矩形陶瓷棒,承受三点弯曲加载。", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "棒下的两个滚柱,间距为跨距 L。", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "载荷,压在跨距的中点。", facts: () => [["断裂时的 F", `${Bd.F} N`]] },
  tensionface: { text: "底面,处于拉伸状态。应力在这里、在跨距中点最大,裂纹就从这个面上的一个缺陷处开始。", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "碳骨架呈锯齿形:C–C–C 键角约为 109°。", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "每个碳原子上有两个氢原子。", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "聚乙烯的一个重复单元:两个碳原子和四个氢原子。", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["100 000 g/mol 时的 DP", r0(M.PE_DP)]] },
  linear: { text: "线形链:链之间只有微弱的力。", facts: () => [['examples', "HDPE、PVC、尼龙"]] },
  branched: { text: "支化链:侧支使它们无法紧密堆积。", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "交联链:相邻链之间的共价键(红色)使它们无法滑动。", facts: () => [['example', "硫化橡胶"]] },
  network: { text: "网状:每个单元都在三个维度上成键。", facts: () => [['examples', "环氧树脂、酚醛树脂"]] },
  amorphous: { text: "非晶聚合物:没有熔化时的跃变,只在玻璃化转变处斜率改变。", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "半结晶聚合物:在 T_g 处出现拐折,然后随晶体熔化,在 T_m 附近逐渐跃升。假想曲线。", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "橡胶态,部分结晶" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "理想化的完全结晶聚合物:在熔点处急剧跃变。", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "脆性聚合物:刚硬,近乎线性,在百分之几的应变时断裂。假想曲线。", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[1]} MPa,应变 ${M.PSS.brittle.at(-1)[0] * 100}%`]] },
  plastic: { text: "塑性聚合物:屈服,形成颈缩,随着链的取向排列,颈缩不断扩展,然后断裂。假想曲线。", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["断裂应变", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "弹性体:柔软、易拉伸,松手后恢复原状。假想曲线。", facts: () => [["断裂应变", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "基体:它把纤维固定在原位,通过剪切把载荷传给纤维,并保护纤维。", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "连续、定向排列的玻璃纤维:比基体硬得多、强得多。", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "载荷,先沿纤维方向,再垂直于纤维方向。", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "纵向模量:混合定律。纤维和基体承受相同的应变。", facts: () => [["V_f = 0.4 时的 E_cl", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "横向模量:纤维和基体承受相同的应力,软的基体起主导作用。", facts: () => [["V_f = 0.4 时的 E_ct", `${f(M.E_CT)} GPa`]] },
};

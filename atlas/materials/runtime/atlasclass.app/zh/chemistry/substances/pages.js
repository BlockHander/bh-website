// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "第 3 章", title: "物质与混合物的性质", sub: "粒子间的作用力",
    body: `
      <p class="lede">水在 100 °C 沸腾;硫化氢的分子形状相同但更重,却在 ${f(M.BP[4].bp, 0)} °C 沸腾。差别不在分子内部的化学键,而在分子之间的吸引力。</p>
      <p>图中是液态水。每个分子都在翻滚;红色连线是<b>氢键</b>,当一个分子的氢转向下一个分子的氧时,氢键不断形成又断开。正是这些吸引力把液体维系在一起。</p>
      <p>本章先给粒子间的作用力命名并排出强弱,再看它们如何决定各种性质:固体在 114 °C 还是 3550 °C 熔化,气体如何对容器产生压强、何时不再遵守 <i>PV</i> = <i>nRT</i>,什么溶于什么,以及混合物如何分离。最后讲光:分子如何吸收光,以及吸光度如何测定浓度。</p>
    `,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "液态水",
  },
  {
    kicker: '3.1', title: "分子间作用力", sub: "分子之间的吸引力",
    body: `
      <p class="lede"><b>分子间作用力</b>是独立粒子之间的吸引作用。每一种都属于库仑作用:一个粒子上的部分电荷或完整电荷吸引另一个粒子上的相反电荷。它们远弱于分子内部的共价键,所以烧开水得到的是水蒸气,而不是氢气和氧气。</p>
      <p><b>London 色散力</b>存在于所有分子之间。电子会在瞬间发生偏移,形成瞬时偶极,并在相邻分子中诱导出偶极。电子数越多(电子云越大、越容易<b>极化</b>),分子间接触面积越大,色散力就越强。</p>
      <p>极性分子之间,除色散力外还有<b>偶极–偶极作用</b>:一个分子的 δ+ 端吸引下一个分子的 δ− 端。<b>氢键</b>是其中最强的一类:与 N、O 或 F 相连的 H,被另一个分子上 N、O 或 F 的孤对电子吸引。离子吸引极性分子中带相反电荷的一端,这是<b>离子–偶极</b>作用。</p>
      <table class="data">
        <tr><th></th><th>电子数</th><th>最强的作用力</th><th>沸点(°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>沿卤素向下,只有色散力起作用,并且随电子数增加而增强。水的电子数是表中最少的,沸点却比 H<sub>2</sub>S 高 ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C:原因是氢键。同分异构体 ${M.ISOMERS[0].f}(沸点 ${f(M.ISOMERS[0].bp, 0)} °C)和 ${M.ISOMERS[1].f}(${f(M.ISOMERS[1].bp, 1)} °C)的电子数相同;只有乙醇含有可形成氢键的 O–H。</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "偶极与氢键",
  },
  {
    kicker: '3.2', title: "固体的性质", sub: "粒子之间的作用力决定固体的性质",
    body: `
      <p class="lede">固体的性质取决于它的粒子是什么,以及是什么把粒子固定在原位。</p>
      <table class="data">
        <tr><th>固体</th><th>粒子</th><th>作用力</th><th>实例,熔点</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex},${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p><b>离子固体</b>硬而脆:错开一层,相同电荷就会并排相邻,彼此排斥。只有在熔融或溶解后,离子能够移动时,它们才导电。</p>
      <p><b>共价网状固体</b>(金刚石、SiO<sub>2</sub>)是一个巨大的分子。熔化意味着要破坏共价键,所以熔点很高。石墨是能导电的例外:它的电子在每一层内是离域的。</p>
      <p><b>分子固体</b>熔点低,因为熔化只需克服分子间作用力。<b>金属固体</b>在固态时就能导电,且有延展性:价电子离域,可以自由移动,阳离子滑动时不会破坏金属键。</p>
      <p>大多数固体是<b>晶体</b>,粒子排成重复的晶格。<b>非晶态</b>固体(如玻璃)没有长程有序结构。</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "四类固体",
  },
  {
    kicker: '3.3', title: "固体、液体和气体", sub: "同样的粒子,束缚得或紧或松",
    body: `      <p class="lede">三种物态的区别在于粒子靠得多近、运动得多自由。图中用同样的粒子展示了三种状态。</p>
      <p>在<b>固体</b>中,粒子相互接触并停留在固定位置,在其周围振动。在<b>液体</b>中,粒子仍然相互接触,所以液体的密度与其固体大致相同,但粒子可以相互滑过:液体能流动,并呈容器的形状。在<b>气体</b>中,粒子相距很远,在两次碰撞之间沿直线运动,所以气体充满容器,也很容易被压缩。</p>
      <p>某种物质在给定温度下处于哪种物态,取决于其分子间作用力与粒子动能的相对大小。熔化和沸腾时需要加入能量来克服吸引力;相变进行期间温度保持不变。</p>
      <p>作用力越弱,分子越容易从液体中逸出:<b>蒸气压</b>越高,沸点越低。这就是上一页表格的另一种解读。</p>`,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "固态、液态、气态",
  },
  {
    kicker: '3.4', title: "理想气体状态方程", sub: "压强、体积、温度和物质的量",
    body: `
      <p class="lede">气体的压强是其粒子撞击器壁的力除以面积。对于理想气体,压强与物质的量、温度和体积的关系可以用一个方程表示:</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> 必须用开尔文。图中活塞下有 ${G.n.toFixed(4)} mol 气体。温度不变时体积减半,粒子撞击器壁的频率加倍:压强加倍。体积不变时加热气体,粒子撞击得更用力、更频繁:<i>P</i> 与 <i>T</i> 成正比上升。</p>
      <p><b>例题。</b>${E4.n.toFixed(3)} mol 气体,${E4.t} °C,体积 ${E4.V.toFixed(2)} L:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>在混合气体中,每种气体的行为就像单独存在一样。<b>道尔顿定律</b>:总压强等于各<b>分压</b>之和,每种气体的分压等于它的摩尔分数乘以总压强,<i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>。对于 ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')},总压强为 ${D.P.toFixed(2)} atm 时,<i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)},<i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm。</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "活塞下的气体",
  },
  {
    kicker: '3.5', title: "分子动理论", sub: "温度是平均动能的标志",
    body: `
      <p class="lede"><b>气体分子动理论</b>用一幅图像解释气体定律:粒子大小可忽略,不断做无规则运动,发生弹性碰撞,粒子之间没有吸引力。</p>
      <p>气体的粒子并不都有同一个速率。<b>麦克斯韦–玻尔兹曼分布</b>显示了各个速率所占的比例。其关键结论是:粒子的平均动能与热力学温度成正比。</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>加热气体,曲线向右展宽并变平:快速分子更多,最概然速率更高(红色:N<sub>2</sub> 从 300 K 到 ${M.MB.T[1]} K,峰值从 ${M.vPeak(M.MB.M, 300).toFixed(0)} 移到 ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s)。每条曲线下的面积保持不变:它代表全部分子。</p>
      <p>在同一温度下,所有气体的平均动能相同。因此较轻的粒子必须运动得更快:300 K 时 He(蓝色)的峰值在 ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s,N<sub>2</sub> 在 ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s,且分布更宽。</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "气体中的速率",
  },
  {
    kicker: '3.6', title: "偏离理想行为", sub: "粒子大小和相互吸引何时显现",
    body: `
      <p class="lede">真实的粒子占有体积,并且彼此吸引。理想气体定律忽略了这两点,只有在两者都不重要时才适用:低压和高温。</p>
      <p>图中画的是 <i>PV</i>/<i>nRT</i>,理想气体的这个值恰好为 1。有两种效应使它偏离 1:</p>
      <p><b>吸引力</b>:在中等压强和低温下,粒子靠得近,速度又慢,足以相互牵引。这会减弱对器壁的碰撞,所以真实压强<i>小于</i>理想值,<i>PV</i>/<i>nRT</i> 降到 1 以下。CO<sub>2</sub> 在 ${M.REAL.T} K 时,在约 ${zmin[1]} atm 处达到 ${f(zmin[0])}。</p>
      <p><b>粒子体积</b>:在高压下,粒子占据了容器中相当的一部分。可供运动的空间小于 <i>V</i>,所以真实体积<i>大于</i>理想值,<i>PV</i>/<i>nRT</i> 升到 1 以上。</p>
      <p>分子间作用力越强的气体(分子越大、越易极化,或具有极性),偏离越大。几乎没有吸引力的 He 只表现出体积效应。</p>
      <p>这些曲线来自范德华方程;AP 考试要求的是推理过程,而不是这个计算。</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "实际气体:PV/nRT 与 P 的关系",
  },
  {
    kicker: '3.7–3.8', title: "溶液及其粒子", sub: "摩尔浓度,以及溶液的微观图像",
    body: `
      <p class="lede"><b>溶液</b>是均匀混合物:各处组成相同,粒子小到不会沉降,也无法过滤除去。含量较多的物质是<b>溶剂</b>;溶解在其中的是<b>溶质</b>。</p>
      <p><b>摩尔浓度</b>是每升溶液中溶质的物质的量:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>NaCl 溶解时分解为离子,所以这份溶液中 Na<sup>+</sup> 为 ${M.EX7M.toFixed(3)} <i>M</i>,Cl<sup>−</sup> 为 ${M.EX7M.toFixed(3)} <i>M</i>。把 ${M.DIL.V1.toFixed(1)} mL 这种溶液稀释到 ${M.DIL.V2.toFixed(1)} mL,溶质的物质的量不变:由 <i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> 得 ${M.DILM.toFixed(3)} <i>M</i>。</p>
      <p>画溶液的粒子图时,必须画对两点。一是<b>比例</b>:CaCl<sub>2</sub>(<i>aq</i>) 中每个 Ca<sup>2+</sup> 对应两个 Cl<sup>−</sup>,不存在 CaCl<sub>2</sub> 单元。二是<b>取向</b>:水把带部分负电的氧朝向阳离子,把带部分正电的氢朝向阴离子。正是这些离子–偶极作用把每个离子固定在它的水合层中,如图所示。</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "水中的 NaCl",
  },
  {
    kicker: '3.9', title: "混合物的分离", sub: "色谱法和蒸馏",
    body: `      <p class="lede">混合物的各组分可以利用分子间作用力的差异来分离。</p>
      <p>在<b>纸色谱法</b>中,溶剂即<b>流动相</b>沿着纸即<b>固定相</b>上升,带动点在基线上的混合物。每种组分一部分时间附着在纸上,一部分时间随溶剂移动;与纸吸引力更强的组分移动得更少。每种组分用其<b>比移值</b>来衡量:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>这里溶剂前沿移动了 ${CHR.front.toFixed(1)} cm,斑点 A 移动了 ${pA.toFixed(1)} cm,斑点 B 移动了 ${pB.toFixed(1)} cm:<i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} 和 ${(pB / CHR.front).toFixed(2)}。B 被纸吸附得更强。并排展开的纯 A 上升到与混合物中 A 相同的高度,由此可以确认它。柱色谱法的原理相同,只是用填充柱代替纸。</p>
      <p><b>蒸馏</b>按沸点分离液体。加热由 ${M.DISTIL[0][0]}(沸点 ${M.DISTIL[0][1]} °C)和 ${M.DISTIL[1][0]}(沸点 ${M.DISTIL[1][1].toFixed(0)} °C)组成的混合物,得到的蒸气中乙醇更多,因为乙醇的分子间作用力较弱;将蒸气冷凝后单独收集。</p>
      <p>过滤不能分离溶液:溶质粒子会穿过任何滤纸。</p>`,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "正在展开的色谱图",
  },
  {
    kicker: '3.10', title: "溶解度", sub: "相似相溶",
    body: `
      <p class="lede">当物质与溶剂之间能形成的吸引作用与需要破坏的吸引作用相当时,该物质就能很好地溶于该溶剂。</p>
      <p>溶解要破坏溶质–溶质之间和溶剂–溶剂之间的吸引作用,并形成溶质–溶剂之间的吸引作用。如果新形成的作用弱得多,溶质就不会溶解。</p>
      <p>图中,把水和己烷与碘和食盐一起振荡,然后静置。水和己烷不互溶:水分子之间靠氢键相互结合,而己烷无法取代这些氢键。己烷密度较小,浮在上层。</p>
      <p>非极性的 I<sub>2</sub> 最终进入己烷,它与己烷之间的色散力取代了原来 I<sub>2</sub> 分子之间的作用。Na<sup>+</sup> 和 Cl<sup>−</sup> 留在水中,离子–偶极作用力足以补偿破坏晶格所需的能量;己烷没有偶极,无法提供这种作用。</p>
      <p>规律是:<b>相似相溶</b>。极性溶质和离子型溶质溶于极性溶剂,非极性溶质溶于非极性溶剂。乙醇能与水形成氢键,所以能以任意比例与水互溶。</p>
    `,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "振荡后静置",
  },
  {
    kicker: '3.11–3.12', title: "光、光谱和光子", sub: "每种光对分子有什么作用",
    body: `
      <p class="lede">光以<b>光子</b>的形式存在,每个光子的能量由其频率决定。分子只有在光子能量与它能发生的某种变化相匹配时,才会吸收该光子。</p>
      <table class="data">
        <tr><th>区域</th><th>波长</th><th>激发</th></tr>
        <tr><td>微波</td><td>1 mm–1 m</td><td>分子转动</td></tr>
        <tr><td>红外</td><td>700 nm–1 mm</td><td>分子振动</td></tr>
        <tr><td>可见光、紫外</td><td>10–700 nm</td><td>电子跃迁</td></tr>
      </table>
      <p>波长与频率通过光速联系起来,能量则与频率成正比:</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>例题。</b>绿光,λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>每摩尔光子的能量为 ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol,与键能相当:这就是紫外光能使化学键断裂的原因。</p>
      <p>波长越短,频率越高,每个光子的能量越大。光以能量包的形式传递能量,一个光子对应一个电子,<b>光电效应</b>说明了这一点:低于阈值频率时,无论光多亮,金属都不会释放电子。</p>
    `,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "光谱及其所激发的过程",
  },
  {
    kicker: '3.13', title: "比尔–朗伯定律", sub: "吸光度可测量浓度",
    body: `
      <p class="lede">让单一波长的光通过溶液,一部分光会被吸收。<b>吸光度</b> <i>A</i> 与吸光物质的浓度成正比:</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> 是光穿过比色皿的光程(cm),<i>c</i> 是物质的量浓度,ε 是<b>摩尔吸光系数</b>(M<sup>−1</sup> cm<sup>−1</sup>),它是该物质在该波长下的特性。所选波长通常是吸光度最大的波长 λ<sub>max</sub>,此时 <i>c</i> 的变化引起的 <i>A</i> 变化最大。</p>
      <p>要测定未知浓度,先测量已知浓度的标准溶液,再画出 <i>A</i> 对 <i>c</i> 的图:这是一条过原点的直线,斜率为 ε<i>b</i>。这里 ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup>,<i>b</i> = ${BE.b.toFixed(2)} cm。</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>某未知溶液的读数为 <i>A</i> = ${BE.unk.toFixed(3)},所以 <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M。</p>
      <p>其他任何吸收或散射光的因素,比如比色皿上的指纹,都会使 <i>A</i> 偏大,从而使由它算出的浓度偏高。</p>
    `,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "吸光度与浓度的关系",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "水分子:呈弯曲形,氧带 δ−,两个氢带 δ+。在液体中它们翻滚、滑动,但始终相互接触。", facts: () => [["O–H 键", `${M.WATER.oh} Å`], ["H–O–H 键角", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "一个水分子。氧的电负性更大,电子密度向氧偏移:O 带 δ−,每个 H 带 δ+。弯曲的形状使偶极不能相互抵消:该分子是极性分子。", facts: () => [['δ−', "O,有两对孤对电子"], ['δ+', "每个 H"]] },
  hbond: { text: "氢键:与 O 相连的 H,被另一个分子 O 上的孤对电子吸引。在液体中每个氢键只持续一瞬间,但总有很多个。", facts: s => [["当前的氢键", `${M.hbonds(s.c).length / 3}`], ["当 H···O < 此值时绘出", `${M.WATER.cut} Å`]] },
  ionic: { text: "氯化钠:Na⁺(蓝色)和 Cl⁻(白色)在立方晶格中交替排列,每个离子被六个异种离子包围。库仑引力很强:熔点高,质脆。", facts: () => [['m.p.', "801 °C"], ['conducts', "仅在熔融或溶解时"]] },
  network: { text: "金刚石:每个碳原子与另外四个碳原子以共价键相连,贯穿整个晶体。熔化时要破坏共价键。", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "固态碘:I₂ 分子仅靠色散力固定在原位。熔化时 I–I 键不受影响。", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "铜:阳离子构成的晶格。各层可以滑动而不破坏成键,所以金属具有延展性。", facts: () => [['m.p.', "1085 °C"], ['conducts', "是,固态即可导电"]] },
  electrons: { text: "价电子不属于任何单个原子。它们离域且可自由移动,能够传导电流,并把阳离子结合在一起。", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "固体:粒子相互接触并保持各自位置,在原位振动。形状固定,体积固定。", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "液体:粒子仍然相互接触,距离与固体中差不多,但可以相互滑过。体积固定,形状不固定。", facts: () => [['spacing', 'touching'], ['motion', "滑动、翻滚"]] },
  gasbox: { text: "气体:粒子相距很远,沿直线运动,直到相互碰撞或撞到器壁。它充满整个容器,且容易压缩。", facts: () => [['spacing', "相距很远"], ['motion', "自由飞行"]] },
  cylinder: { text: `圆筒中有 ${G.n.toFixed(4)} mol 气体:n 固定,所以 P 只取决于 T 和 V。`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "活塞决定体积。在 T 不变时把活塞推入,粒子更拥挤:每平方厘米上每秒的碰撞更多。", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "气体。每次撞击器壁都是一次小小的推力;压强就是这些力在单位面积上的总和。T 升高时,粒子运动加快。", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "300 K 的氮气。峰值对应最概然速率;右侧的长尾是少数速率很大的分子。", facts: () => [["最概然速率", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["平均动能", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "同样的氮气,被加热后。曲线变平并右移:高速分子更多,平均动能与 T 成正比。", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["最概然速率", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["平均动能", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "300 K 的氦气:平均动能与氮气相同,但粒子轻了七倍,所以更快。", facts: () => [["摩尔质量", `${M.MB.He} g/mol`], ["最概然速率", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "理想气体:在任何压强下 PV/nRT = 1。", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂:易极化,色散力强。先是吸引作用占优,Z 下降;高压下分子自身的体积占优,Z 上升。", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "氦:只有两个电子,几乎没有吸引作用。只表现出原子自身的体积,Z 稳步升高,大于 1。", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "水中的钠离子,周围水分子的氧朝向它:每个水分子的 δ− 端朝向正离子。这是离子–偶极作用。", facts: () => [['ion', 'Na⁺'], ["水以……面向它", "O (δ−)"]] },
  anion: { text: "水中的氯离子,每个相邻的水分子都有一个氢指向它:δ+ 端朝向负离子。", facts: () => [['ion', 'Cl⁻'], ["水以……面向它", "H (δ+)"]] },
  solvent: { text: `溶剂。在 ${E7.mL.toFixed(1)} mL 含 ${M.EX7mol.toFixed(4)} mol NaCl 的溶液中,浓度为 ${M.EX7M.toFixed(3)} M。`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "流动相,靠毛细作用上升。溶剂前沿标出它已移动的距离。", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "固定相:色谱纸,即极性的纤维素。铅笔基线标出混合物点样的位置。", facts: () => [['baseline', "在溶剂液面之上"]] },
  spotA: { text: "组分 A:被纸吸附得较弱,能跟上溶剂。", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "组分 B:受纸的吸引更强,落在后面。", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "单独一条展开道上的纯 A:R_f 与混合物中的 A 斑点相同,所以混合物中含有 A。", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "水:极性,有氢键,密度 1.00 g/mL。它不与己烷混合。", facts: () => [['IMFs', "氢键、偶极、色散力"]] },
  hexane: { text: "己烷,C₆H₁₄:非极性,密度 0.66 g/mL,所以浮在水上。", facts: () => [['IMFs', "仅有色散力"]] },
  iodine: { text: "I₂:非极性。它与己烷之间的色散吸引与固体中的相似;而在水中,它无法取代水的氢键。", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺ 和 Cl⁻:靠离子–偶极作用力留在水中。己烷没有偶极,无法补偿把它们从晶格中拉出所需的能量。", facts: () => [['solvent', 'water']] },
  spectrum: { text: "以波长为对数坐标的电磁波谱。每向左一格,频率和每个光子的能量都增大到十倍。", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "光,其波长扫过整个光谱(按压缩的比例绘制)。E = hc/λ。", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["每个光子的 E", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "HCl 对光的响应:微波使它转动,红外使化学键振动,可见光和紫外使电子跃迁。", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `比色皿中的溶液,光程为 ${BE.b.toFixed(2)} cm。颜色越深表示浓度越大,吸收的光越多。`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "灯光射入,透射光射出。透射的比例为 10^(−A)。", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["透射率 %", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "五个标准溶液和穿过它们的直线:A = εbc,是一条过原点、斜率为 εb 的直线。", facts: () => [["斜率 εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "未知溶液:从它的吸光度向右读到直线,再向下读出浓度,或者用吸光度除以 εb。", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "第 9 章", title: "醛和酮", sub: "亲核试剂遇到 C=O",
    body: `
      <p class="lede">羰基 C=O 是有机化学中最重要的官能团。它的碳缺电子,可以从这个平面基团的上方或下方受到进攻。</p>
      <p>图中是最基本的一步:亲核试剂(这里是氢负离子)加到丙酮的碳上;C=O 的 π 电子移到氧上;然后酸给那个 O 加上一个 H。</p>
      <p>本章讲羰基本身、氢负离子、有机金属试剂和氰根的亲核加成、水和醇的可逆加成、由胺生成亚胺,以及把 C=O 变成 C=C 的维蒂希反应。</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "氢负离子加到丙酮上",
  },
  {
    kicker: '9.1', title: "羰基", sub: "有极性、平面,易受进攻",
    body: `
      <p class="lede">醛的 C=O 在链的末端(RCHO);酮的 C=O 在两个碳之间(R<sub>2</sub>C=O)。</p>
      <p>羰基碳是 sp² 杂化,三个 σ 键位于一个平面内,夹角约 120°,上下各有一个 π 键。氧把成键电子拉向自己:O 带 δ−,C 带 δ+。一个 C<sup>+</sup>–O<sup>−</sup> 的共振式表达的是同一件事。</p>
      <p>所以这个碳是<b>亲电试剂</b>,亲核试剂会加到它上面。氧有两对孤对电子,碱性很弱:酸能使它质子化,这会使碳的亲电性更强。</p>
      <p><b>醛比酮反应更快</b>,有两个原因。从空间上看,H 比烷基小,所以碳更容易接近。从电子上看,烷基提供电子密度,使 δ+ 减弱;醛有一个烷基,酮有两个。</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "有极性的 C=O",
  },
  {
    kicker: '9.2', title: "亲核加成", sub: "氢负离子、格氏试剂、氰根",
    body: `
      <p class="lede">亲核试剂从平面的上方或下方接近羰基碳,与 C=O 键成约 ${M.ANGLE}° 的角,进入空的 π* 轨道。成键时,π 电子移到 O 上。碳变成 sp³:<b>四面体烷氧负离子</b>。然后酸使 O 质子化。</p>
      <ul>
        <li><b>氢负离子</b>(NaBH<sub>4</sub> 或 LiAlH<sub>4</sub>)把醛还原成伯醇,把酮还原成仲醇。</li>
        <li><b>格氏试剂</b> RMgBr 加上一条碳链:甲醛得到伯醇,其他醛得到仲醇,酮得到叔醇。它们是强碱,所以必须排除水和醇。</li>
        <li><b>氰根</b>(HCN 加少量碱)得到<b>氰醇</b>,即同一个碳上有一个 OH 和一个 CN。</li>
      </ul>
      <p>强碱性的亲核试剂(H<sup>−</sup>、R<sup>−</sup>)的加成是不可逆的。较弱的(水、醇、CN<sup>−</sup>)的加成是可逆的,平衡偏向哪一边取决于羰基化合物。</p>
      <p>平面 C=O 的上下两个面同样开放,所以新的立体中心会形成外消旋混合物,除非有手性的东西来引导。</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "先加成,再质子化",
  },
  {
    kicker: '9.3', title: "水合物与缩醛", sub: "水和醇的可逆加成",
    body: `
      <p class="lede">水加到 C=O 上,得到<b>水合物</b>(偕二醇,同一个碳上有两个 OH),酸或碱可以催化。平衡常数说明反应进行到什么程度:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>甲醛,K 约为 ${HF.K.toLocaleString('en-US')}:${pct(HF.K)}% 为水合物。乙醛,K 约为 ${HA.K.toFixed(0)}:大约一半。丙酮,K 约为 ${HK.K}:${pct(HK.K)}%。顺序就是反应活性的顺序,醛高于酮。</p>
      <p><b>醇</b>以同样的方式加成。加一个醇得到半缩醛,通常不稳定。在酸和第二个醇(或二醇)存在下,OH 质子化,以水的形式离去,第二个 OR 加上去:得到<b>缩醛</b>,即同一个碳上有两个 OR 基团。</p>
      <p>每一步都是可逆的。移走水促使缩醛生成;加水和酸则使它逆转。缩醛对碱、氢负离子和格氏试剂稳定,所以变成缩醛的酮在分子其余部分反应时受到<b>保护</b>,之后再用酸的水溶液恢复。</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "加了多少水",
  },
  {
    kicker: '9.4', title: "亚胺与烯胺", sub: "胺加成,然后脱水",
    body: `
      <p class="lede">伯胺 RNH<sub>2</sub> 加到 C=O 上,加成产物(甲醇胺)失去水:生成<b>亚胺</b> C=NR。图中的亚胺来自丙酮和甲胺。</p>
      <p>速率取决于 pH,在 pH ${M.BEST_PH} 附近达到最大。需要酸使 OH 质子化,它才能以水的形式离去。但酸太多又会使胺变成铵离子,而铵离子不是亲核试剂。最佳速率是两者之间的折中(曲线为示意)。</p>
      <p>仲胺 R<sub>2</sub>NH 的 N 上没有第二个可失去的 H,所以最后一步改从相邻的碳上夺取 H:生成<b>烯胺</b> C=C–NR<sub>2</sub>。</p>
      <p>许多酶就是这样抓住羰基化合物的:与赖氨酸侧链形成的 C=N 把底物固定在原位。</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "亚胺的生成与 pH",
  },
  {
    kicker: '9.5', title: "维蒂希反应", sub: "C=O 变成 C=C",
    body: `
      <p class="lede"><b>磷叶立德</b>,例如 Ph<sub>3</sub>P=CH<sub>2</sub>,带正电的磷旁边有一个亲核的碳。它加到醛或酮上,O 最终与 P 成键。</p>
      <p>形成的四元环(氧杂磷杂环丁烷)裂解为烯烃和三苯基氧膦 Ph<sub>3</sub>P=O,它极强的 P=O 键推动了这个反应。</p>
      <p>C=C 恰好形成在原来 C=O 的位置。丙酮与 Ph<sub>3</sub>P=CH<sub>2</sub> 得到 2-甲基丙烯。环己酮只得到亚甲基环己烷,而先加格氏试剂再消去水,则会得到烯烃混合物。</p>
      <p>叶立德由三苯基膦和卤代烷(SN2)制得,再用强碱除去 P 旁边的 H。</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "一个维蒂希反应",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["C=O 的键角", "约 120°,平面"]] }],
    [`${p.key}q`, { text: "键的极性:O 上为 δ−(红色),C 上为 δ+(蓝色)。", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "π 键的 p 轨道,位于平面的上方和下方:亲核试剂进攻的地方。", facts: () => [] }],
  ])),
  hydride: { text: "丙酮和氢负离子。H⁻(红色)加到羰基碳(蓝色)上;O 接受 π 电子对。", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `约 ${M.ANGLE}°`]] },
  nu: { text: "两根箭头:亲核试剂的电子对进入 C,π 电子对移到 O 上。", facts: () => [] },
  logk: { text: "三种羰基化合物的水合常数,取对数标度。", facts: () => M.HYD.map(h => [h.name, `${pct(h.K)}% 为水合物`]) },
  thisk: { text: "上方点亮的羰基化合物的水合常数。", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["平衡时的水合物", `${pct(h.K)}%`]] }])),
  imine: { text: "N-甲基-2-丙亚胺:丙酮的 O 换成了 N–CH₃(N 为红色)。", facts: () => [['bond', 'C=N']] },
  rate: { text: "亚胺生成速率随 pH 的变化:示意图,在 4.5 附近达到峰值。", facts: () => [["最佳 pH", `${M.BEST_PH}`]] },
  ketone: { text: "丙酮。它的 O(红色)随磷离开。", facts: () => [] },
  alkene: { text: "2-甲基丙烯:叶立德的 CH₂(蓝色)位于原来丙酮的 O 所在的位置。", facts: () => [] },
  swap: { text: "维蒂希反应:Ph₃P=CH₂ 用它的 CH₂ 换走了 O。", facts: () => [['by-product', 'Ph₃P=O']] },
};

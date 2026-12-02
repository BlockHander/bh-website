// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "第 6 章", title: "烯烃与炔烃", sub: "跨 π 键加成",
    body: `
      <p class="lede">C=C 双键由一个 σ 键和一个 π 键组成,π 电子位于平面的上方和下方,暴露在外。亲电试剂,也就是需要电子的物种,会进攻它们。π 键断开,形成两个新的 σ 键:这是<b>加成</b>。</p>
      <p>图中是 HBr 加到丙烯上。H 加到一个碳上,Br 加到另一个碳上,谁加到哪里并不是随机的。</p>
      <p>本章讲烯烃的稳定性、加成 HX 和水(以及 H 为什么加到那个位置)、加成卤素、从一个面加成、双键的断裂,以及炔烃的三键。</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "HBr 加到丙烯上",
  },
  {
    kicker: '6.1', title: "烯烃的稳定性", sub: "氢化热",
    body: `
      <p class="lede">H<sub>2</sub> 加到 C=C 上会放出热量。凡是氢化成同一种烷烃的烯烃,终点能量相同,所以放出的热量可以比较这些烯烃原来有多稳定:<b>放热越少,越稳定</b>。</p>
      <p>各柱的数值,单位 kJ/mol:乙烯 ${dH('ethene')},丙烯 ${dH('propene')},顺-2-丁烯 ${dH('cisbutene')},反-2-丁烯 ${dH('transbutene')},三取代烯烃 ${dH('trisub')},四取代烯烃 ${dH('tetrasub')}。</p>
      <p><b>C=C 上的烷基越多,越稳定。</b>烷基向 sp² 碳提供电子密度(超共轭),而且 sp²–sp³ 键比 sp³–sp³ 键更强。</p>
      <p><b>反式比顺式稳定</b>,2-丁烯中大约差 ${M.cisTrans()} kJ/mol:在顺式异构体中,两个甲基在同一侧,相互拥挤。</p>
      <p>按双键上烷基的个数排列,顺序是</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "氢化热",
  },
  {
    kicker: '6.2', title: "加成 HX", sub: "马尔科夫尼科夫规则",
    body: `
      <p class="lede">HBr、HCl 和 HI 分两步加成。π 电子接受 H<sup>+</sup>,留下碳正离子;然后卤离子与它成键。</p>
      <p><b>马尔科夫尼科夫规则。</b>H 加到本来 H 更多的那个烯烃碳上,于是卤素落在取代程度更高的碳上。丙烯得到 2-溴丙烷,而不是 1-溴丙烷。</p>
      <p><b>原因。</b>H 加到 CH<sub>2</sub> 一端,留下的是<b>仲</b>碳正离子;加到中间的碳上,留下的则是<b>伯</b>碳正离子。仲碳正离子更稳定,根据哈蒙德假说,生成它的那一步能垒更低(能量曲线:黑色对蓝色)。</p>
      <p>现代的表述是:亲电试剂的加成方式,要使生成的碳正离子更稳定。</p>
      <p>这里和 SN1 中一样会发生<b>重排</b>:如果氢负离子或甲基迁移使最初的碳正离子变成更稳定的一个,部分产物就来自迁移后的碳正离子。</p>
      <p><b>例外。</b>HBr 在过氧化物存在下以自由基链反应按相反方向加成(反马氏),因为此时先加上去的是 Br 原子。</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "HBr 的马氏加成",
  },
  {
    kicker: '6.3', title: "加水", sub: "生成醇的三条途径",
    body: `
      <p class="lede">烯烃加水生成醇,有三种标准途径,它们的区别在于 OH 最终连在哪里,以及碳骨架是否会重排。</p>
      <ul>
        <li><b>酸催化水合</b>(H<sub>2</sub>O,H<sub>2</sub>SO<sub>4</sub>):经过碳正离子,所以遵循马氏规则,并且可能发生重排。</li>
        <li><b>羟汞化–脱汞</b>(Hg(OAc)<sub>2</sub>,H<sub>2</sub>O,然后 NaBH<sub>4</sub>):形成桥式汞鎓离子,而不是游离的碳正离子。遵循马氏规则,不发生重排。</li>
        <li><b>硼氢化–氧化</b>(BH<sub>3</sub>,然后 H<sub>2</sub>O<sub>2</sub>,NaOH):B 和 H 一起从同一面加成(<b>顺式</b>),B 加到位阻较小的碳上。氧化时 OH 取代 B 的位置,构型保持不变:<b>反马氏</b>。</li>
      </ul>
      <p>从丙烯出发,前两种方法得到 2-丙醇,硼氢化得到 1-丙醇。</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "马氏还是反马氏",
  },
  {
    kicker: '6.4', title: "加成卤素", sub: "溴鎓离子与反式加成",
    body: `
      <p class="lede">Br<sub>2</sub> 和 Cl<sub>2</sub> 加到 C=C 上,得到 1,2-二卤代物。Br<sub>2</sub> 靠近时,π 电子推向它,一个 Br 成键,另一个以 Br<sup>−</sup> 离去。</p>
      <p>成键的溴桥连两个碳:形成三元环的<b>溴鎓离子</b>,而不是开链的碳正离子。它盖住原来双键的一个面。</p>
      <p>随后溴离子从<b>另一个面</b>进攻一个碳,像 SN2 那样打开三元环。两个 Br 最终在相反的两个面:<b>反式加成</b>。环己烯只得到反-1,2-二溴环己烷。</p>
      <p><b>在水中</b>,大量存在的溶剂代替溴离子打开溴鎓离子:得到<b>卤代醇</b>,Br 与 OH 呈反式,OH 在取代程度更高的碳上(那个碳带有更多的正电荷)。</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Br₂ 的反式加成",
  },
  {
    kicker: '6.5', title: "顺式加成与断裂", sub: "氢化、环氧化物、二醇、臭氧化",
    body: `
      <p class="lede">有些试剂把两个新基团从同一个面加上去:<b>顺式加成</b>。</p>
      <ul>
        <li><b>氢化</b>(H<sub>2</sub> 与 Pd、Pt 或 Ni)。金属在表面把 H<sub>2</sub> 拆成 H 原子;烯烃平躺在表面上,从下方接受两个 H。</li>
        <li><b>环氧化</b>(过氧酸,如 mCPBA):一个 O 加到 C=C 上,形成三元环。用水和酸打开环氧化物,得到反式二醇。</li>
        <li><b>双羟基化</b>(OsO<sub>4</sub>,然后 NaHSO<sub>3</sub>):经过环状锇酸酯,加上两个顺式的 OH。</li>
      </ul>
      <p><b>臭氧化</b>把双键完全切断。O<sub>3</sub>,然后用温和的还原剂(Zn 或 (CH<sub>3</sub>)<sub>2</sub>S),使每个烯烃碳变成 C=O:2-甲基-2-丁烯得到丙酮和乙醛。把羰基碎片拼回去,就知道双键原来在哪里。</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "金属表面上的氢化",
  },
  {
    kicker: '6.6', title: "炔烃", sub: "两个 π 键,和一个酸性的 H",
    body: `
      <p class="lede">C≡C 三键由一个 σ 键和两个 π 键组成,两个碳都是 sp 杂化,呈直线形。炔烃能发生烯烃的大多数加成,而且常常加成两次。</p>
      <p><b>还原,停在半途。</b>H<sub>2</sub> 在<b>林德拉催化剂</b>(用铅和喹啉毒化的 Pd)上加一个 H<sub>2</sub>,为顺式加成:得到<b>顺式</b>烯烃。<b>钠在液氨中</b>依次加上电子、质子、电子、质子;中间体稳定时基团彼此远离:得到<b>反式</b>烯烃。普通的 Pd 和 H<sub>2</sub> 则一直还原到烷烃。</p>
      <p><b>水合</b>(H<sub>2</sub>O,H<sub>2</sub>SO<sub>4</sub>,HgSO<sub>4</sub>)生成烯醇,烯醇变成酮;末端炔烃得到甲基酮。</p>
      <p><b>末端炔烃是酸。</b>≡C–H 的 pKa 约为 ${M.ALKYNE.pKa.ethyne},而烯烃 C–H 的是 ${M.ALKYNE.pKa.ethene}:容纳电子对的 sp 轨道有一半是 s 成分,靠近原子核。NaNH<sub>2</sub>(氨的 pKa 为 ${M.ALKYNE.pKa.ammonia})可以把它夺走,所得炔基负离子是亲核试剂,能与伯卤代烷通过 SN2 形成新的 C–C 键。</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "炔烃变成顺式或反式烯烃",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "H₂ 加到每种烯烃上时放出的热量。它们最终都变成烷烃,所以放热越少,说明这种烯烃起点越低:越稳定。", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "上方所示的烯烃及其氢化热。", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}，双键上的烷基数（碳为红色）：${h.subs}。`, facts: () => [["氢化热", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "丙烯和 HBr。H(红色)加到 CH₂ 一端;Br(蓝色)落在中间的碳上。", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "仲碳正离子及其空的 p 轨道。两个烷基使它稳定。", facts: () => [['type', "仲(2°)"]] },
  arrows: { text: "第一根箭头:π 电子对从 HBr 夺取质子。第二根:溴离子的电子对与碳正离子成键。", facts: () => [['steps', '2']] },
  paths: { text: "两条可能路径的能量:经过仲碳正离子(黑色)或伯碳正离子(蓝色)。能量较低的路径胜出。", facts: () => [["更快的路径", "经过 2° 碳正离子"]] },
  alkene: { text: "丙烯:水加成的双键(蓝色)。", facts: () => [] },
  markov: { text: "2-丙醇:OH 在取代程度更高的碳上。由酸催化水合或羟汞化得到。", facts: () => [['rule', "马氏规则"]] },
  boron: { text: "1-丙醇:OH 在末端的碳上。由硼氢化–氧化得到。", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "哪条途径生成哪种醇。箭头指向上方所说的途径。", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "乙烯和 Br₂。第一个 Br(红色)桥连两个碳;第二个以溴离子(蓝色)离去,再从下方返回。", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "溴离子从桥连 Br 的相反一面进攻一个碳,打开三元环。", facts: () => [['addition', 'anti']] },
  metal: { text: "催化剂的表面,上面吸附着由 H₂ 拆开的 H 原子。", facts: () => [['metals', "Pd、Pt、Ni"]] },
  ethane: { text: "乙烯平躺着落下,从金属一侧接受两个 H(红色),变成乙烷离开。", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "2-丁炔。两个 sp 碳(红色)和它们相邻的原子排成一条直线。", facts: () => [['bonds', "1 个 σ + 2 个 π"]] },
  lindlar: { text: "顺-2-丁烯,由 H₂ 在林德拉催化剂上得到:两个 H 从同一面加上。", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "反-2-丁烯,由钠在液氨中得到。", facts: () => [['E/Z', 'E']] },
  reduce: { text: "同一种炔烃的两种还原,分别得到顺式和反式烯烃。", facts: () => [] },
};

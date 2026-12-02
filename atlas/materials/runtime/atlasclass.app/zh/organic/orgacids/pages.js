// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: "第 2 章", title: "酸和碱", sub: "质子去哪里,为什么",
    body: `
      <p class="lede">大多数有机反应从一个质子的移动或一对电子伸向某个原子开始。酸碱化学是这两者最简单的情形,也是学习预测反应朝哪个方向进行的地方。</p>
      <p>图中是乙酸把质子交给氢氧根。两根弯箭头就说明了一切:碱的孤对电子夺取 H,O–H 键的电子留在酸的氧上,成为负电荷。</p>
      <p>本章讲用弯箭头表示的布朗斯特酸和碱、p<i>K</i><sub>a</sub> 标度以及如何据此判断平衡,使酸变强的四个因素(原子、共振、诱导和轨道),以及路易斯酸和碱。</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "质子从酸交给碱",
  },
  {
    kicker: '2.1', title: "布朗斯特酸与弯箭头", sub: "给予体、接受体,以及移动的那对电子",
    body: `
      <p class="lede">布朗斯特酸放出质子 H<sup>+</sup>;布朗斯特碱用孤对电子接受一个质子。</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>酸变成它的<b>共轭碱</b>(乙酸根),碱变成它的<b>共轭酸</b>(水)。每次质子转移都用两根弯箭头表示:</p>
      <ol>
        <li>从碱上的一对孤对电子指向被夺取的 H;</li>
        <li>从 H–A 键指向 A,A 保留这两个电子。</li>
      </ol>
      <p>箭头的尾端总是在电子上,即孤对电子或一个键,而不是在原子或质子上。箭头的头指向电子对去的地方。之后要数一数电荷:保留了电子对的氧现在有三对孤对电子和一个键,形式电荷为 −1。</p>
      <p>有机分子在许多位置上都是酸和碱。羰基氧、烯烃的 π 键,甚至羰基旁边的 C–H,在适当的条件下都能接受或给出质子。箭头每次的用法都一样。</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "乙酸和氢氧根",
  },
  {
    kicker: '2.2', title: "pKa 与平衡的方向", sub: "朝着较弱的酸“下坡”",
    body: `
      <p class="lede">酸越强,放出质子越多,p<i>K</i><sub>a</sub> 越低:</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>p<i>K</i><sub>a</sub> 相差一个单位,就是十倍。乙酸(${P.acetic})比乙醇(${P.ethanol})强约 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> 倍;图中的阶梯从 HCl(${m(P.HCl)})一直到甲烷(约 ${P.CH4})。</p>
      <p>每个酸碱反应的两边各有一个酸。平衡偏向有<b>较弱的酸</b>(p<i>K</i><sub>a</sub> 较高)的一边,并且</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>乙酸与氢氧根:${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)},基本反应完全。氨基负离子(NH<sub>2</sub><sup>−</sup>,来自 NH<sub>3</sub>,${P.NH3})能夺取乙炔的质子(${P.ethyne});氢氧根则不能,因为水(${P.water})的酸性比乙炔强。</p>
      <p>同一条规则还说明,较强的碱在有较强的酸的那一边:弱酸的共轭碱是强碱。</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "pKa 阶梯",
  },
  {
    kicker: '2.3', title: "带电荷的原子", sub: "横向看电负性,纵向看大小",
    body: `
      <p class="lede">判断一种酸,要看它的共轭碱:A<sup>−</sup> 越稳定,HA 越强。首先要看的是带负电荷的那个原子。</p>
      <p><b>在同一周期内</b>,由电负性决定。电负性更大的原子更能容纳负电荷:</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>原子的电负性(EN)</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>在同一族中自上而下</b>,由大小决定,而且大小的作用胜过电负性。较大的离子把电荷分散到更大的体积中:</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>A<sup>−</sup> 的半径(pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>氟是电负性最大的原子,但 HF(${P.HF})却是卤化氢中最弱的酸:F<sup>−</sup> 很小,电荷集中。O 和 S 也是如此:硫醇(RSH,p<i>K</i><sub>a</sub> 接近 10)比醇的酸性更强。</p>
      <p>四个因素的助记,按重要性排列:<b>A</b>tom(原子)、<b>R</b>esonance(共振)、<b>I</b>nduction(诱导)、<b>O</b>rbital(轨道),合起来就是 ARIO。</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "第 2 周期和第 17 族的 pKa",
  },
  {
    kicker: '2.4', title: "共振", sub: "电荷分担,负担减轻",
    body: `
      <p class="lede">乙醇、苯酚和乙酸都是从 O–H 上失去质子。它们的 p<i>K</i><sub>a</sub> 分别是 ${P.ethanol}、${P.phenol} 和 ${P.acetic}:相差超过 ${Math.floor(P.ethanol - P.acetic)} 个数量级,仅仅来自共振。</p>
      <ul>
        <li><b>乙氧负离子</b>,CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>:氧旁边没有 π 体系。电荷留在一个原子上。</li>
        <li><b>苯氧负离子</b>,C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>:氧的孤对电子推向环。通过共振,电荷出现在氧上,以及两个邻位碳和对位碳上。</li>
        <li><b>乙酸根</b>:电荷由两个氧平均分担(1.3)。氧容纳负电荷的能力比碳强,所以这种分担比苯氧负离子的更有效。</li>
      </ul>
      <p>分担电荷的原子越多、电负性越大,碱就越稳定,酸就越强。乙酸比苯酚强约 ${ratio('phenol', 'acetic')} 倍,苯酚比乙醇强约 ${ratio('ethanol', 'phenol')} 倍。</p>
      <p>共振使羧酸成为有机化学中的酸,也使羰基旁边的 C–H(在丙酮中 p<i>K</i><sub>a</sub> 约为 ${P.acetone})具有酸性:它的共轭碱把电荷放在氧上(第 11 章)。</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "乙氧负离子、苯氧负离子和乙酸根",
  },
  {
    kicker: '2.5', title: "诱导效应与轨道", sub: "沿键吸引电子;s 成分",
    body: `
      <p class="lede">附近的电负性原子会通过 σ 键把电子密度拉向自己。这种拉力叫<b>诱导效应</b>,使共轭碱的负电荷分散得更远一点。</p>
      <table class="data"><tr><th>酸</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>每个氯都使酸变强:三氯乙酸比乙酸强约 ${ratio('acetic', 'cl3acetic')} 倍。诱导效应随距离迅速减弱;相隔三四个碳的氯几乎没有影响。</p>
      <p><b>轨道。</b>当电荷在碳上时,起作用的是容纳孤对电子的轨道。sp 轨道有 50% 的 s 成分,比 sp²(33%)或 sp³(25%)更靠近原子核:</p>
      <table class="data"><tr><th>酸</th><th>阴离子的轨道</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb}(${o.s}% s)</td><td>约 ${P[o.k]}</td></tr>`).join('')}</table>
      <p>所以末端炔烃的 H 可以被氨基负离子 NH<sub>2</sub><sup>−</sup> 夺走,而烯烃的则不行(第 6 章)。</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "氯对乙酸的吸引",
  },
  {
    kicker: '2.6', title: "路易斯酸和碱", sub: "电子对,完全不需要质子",
    body: `
      <p class="lede"><b>路易斯碱</b>给出一对电子;<b>路易斯酸</b>接受一对电子。每个布朗斯特碱都是路易斯碱,而 H<sup>+</sup> 只是众多路易斯酸中的一种。</p>
      <p>三氟化硼 BF<sub>3</sub> 的硼上只有六个价电子,有一个空的 p 轨道。氨的孤对电子把它填满,形成 B–N 键:硼从平面三角形变成四面体,形式电荷 B 为 −1,N 为 +1。</p>
      <p>反复出现的路易斯酸有:</p>
      <ul>
        <li>BF<sub>3</sub>、AlCl<sub>3</sub> 和 FeBr<sub>3</sub>,它们为芳香取代活化卤素和酰氯(第 8 章);</li>
        <li>金属离子,如格氏试剂中的 Mg<sup>2+</sup> 和 Li<sup>+</sup>,它们与羰基氧配位;</li>
        <li><b>碳正离子</b>,有三个键和一个空 p 轨道的碳(第 5 章和第 6 章)。</li>
      </ul>
      <p>用机理的语言说,路易斯碱就是<b>亲核试剂</b>(“爱原子核”,富电子),路易斯酸就是<b>亲电试剂</b>(缺电子)。本书中几乎每个极性反应都是一个亲核试剂进攻一个亲电试剂,用一根从亲核试剂的电子对指向亲电试剂的弯箭头表示。</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "BF₃ 接受氨的孤对电子",
  },
];

export const PLATES = {
  acid: { text: "乙酸,CH₃COOH。它的 O–H 氢是有酸性的那个:共轭碱乙酸根把电荷分担在两个氧上。", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "氢氧根,HO⁻:带负电荷的氧上的孤对电子,伸向质子。", facts: () => [["它的共轭酸", `水,pKa ${P.water}`]] },
  charge: { text: "负电荷:转移前在氢氧根上,转移后在乙酸根的氧上。", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "乙酸根的 O" : "氢氧根的 O"]] },
  arrows: { text: "箭头 1:从氢氧根的孤对电子指向 H。箭头 2:从 O–H 键指向酸的氧,它保留这对电子。", facts: () => [['arrows', '2'], ["形成的化学键", "水中的 O–H"], ["断裂的化学键", "酸中的 O–H"]] },
  ladder: { text: "按 pKa 排列的酸。越低越强。共轭碱的情形相反:阶梯上位置高的酸,其碱是强碱。", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "方程式两边的酸。箭头从较强的酸指向较弱的酸:即平衡进行的方向。", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["左边的酸", `${N[p.left]}, ${m(P[p.left])}`], ["右边的酸", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "第 2 周期(C、N、O、F)和第 17 族(F、Cl、Br、I)简单氢化物的 pKa。", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "点亮的酸,及其按比例画出的共轭碱。沿第 17 族向下,阴离子变大,电荷分散,酸性增强。", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["共轭碱", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "乙氧负离子:电荷在一个氧上,无处可去。", facts: () => [["乙醇的 pKa", `${P.ethanol}`]] },
  phenoxide: { text: "苯氧负离子:电荷从氧分散到环的邻位碳和对位碳上。", facts: () => [["苯酚的 pKa", `${P.phenol}`]] },
  acetate: { text: "乙酸根:电荷由两个氧平均分担。", facts: () => [["乙酸的 pKa", `${P.acetic}`]] },
  q0: { text: "乙氧负离子的电荷,全在氧上。", facts: () => [["分担电荷的原子", '1']] },
  q1: { text: "苯氧负离子的电荷:在共振结构中分布在氧和三个环碳(邻位、邻位、对位)上。", facts: () => [["分担电荷的原子", '4']] },
  q2: { text: "乙酸根的电荷:每个氧上各一半。", facts: () => [["分担电荷的原子", "2,两个都是 O"]] },
  chloro: { text: "羧基旁边的碳上带有 0 到 3 个氯的乙酸。", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "每个 C–Cl 键都偏向氯极化。这种拉力沿 σ 键传递,从羧酸根吸走电子密度,使它的电荷更稳定。", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "带有 0、1、2 和 3 个氯时的 pKa。", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "三氟化硼和氨,B–N 键形成之前和之后。硼从平面变成四面体。", facts: () => [["反应前的 B", "6 个价电子,sp²"], ["反应后的 B", "sp³,形式电荷 −1"], ["反应后的 N", "四个键,形式电荷 +1"]] },
  lp: { text: "氮的孤对电子,即路易斯碱的电子。弯箭头把它送入硼的空 p 轨道。", facts: () => [['donor', "N(路易斯碱,亲核试剂)"], ['acceptor', "B(路易斯酸,亲电试剂)"]] },
};

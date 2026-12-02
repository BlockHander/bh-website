// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: "第11章", title: "烯醇与烯醇负离子", sub: "与 C=O 相邻的碳",
    body: `
      <p class="lede">到目前为止,羰基碳一直是攻击的目标。本章讲它的邻居,即 <b>α 碳</b>:那里的 H 有微弱的酸性,把它夺走会使 α 碳变成亲核试剂。</p>
      <p>图中是最著名的结果,羟醛反应:一个乙醛以它的烯醇负离子形式加到另一个上。两个小分子变成一个较大的分子,并形成新的 C–C 键。</p>
      <p>本章讲烯醇、α 氢的酸性、烷基化、羟醛反应,以及克莱森缩合和它生成的 1,3-二羰基化合物。</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "两个醛变成一个",
  },
  {
    kicker: '11.1', title: "酮–烯醇互变异构", sub: "一个 H 移动,C=O 变成 C=C",
    body: `
      <p class="lede">有 α 氢的羰基化合物与它的<b>烯醇</b>处于平衡:H 移到了氧上,C=O 变成带有 OH 的 C=C。</p>
      <p>这两种形式是<b>互变异构体</b>,即可以快速相互转化的构造异构体。它们不是共振式:有一个原子真的移动了。酸或碱可以催化这种变化。</p>
      <p>对简单的酮来说,酮式占绝对优势:环己酮中烯醇式只有约 ${CY.pct}%。1,3-二羰基化合物则不同:2,4-戊二酮有 ${AC.pct}% 是烯醇式,因为 C=C 与另一个 C=O 共轭,而且 OH 与它形成氢键。</p>
      <p>即使痕量的烯醇也很重要,因为烯醇的 C=C 富含电子:它在 α 碳上与亲电试剂反应。酸催化的 α-卤代(Br<sub>2</sub> 在乙酸中)就是这样进行的。</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "丙酮及其烯醇",
  },
  {
    kicker: '11.2', title: "α 氢的酸性", sub: "烯醇负离子",
    body: `
      <p class="lede">夺走一个 α 氢得到<b>烯醇负离子</b>。它的负电荷通过共振由 α 碳和氧共同分担,这正是那个 C–H 具有酸性的原因。</p>
      <p>乙醛的 α 氢 pKa 约为 ${pk(3)},丙酮的为 ${pk(4)},酯的约为 ${pk(5)}。两个 C=O 之间的 H 酸性要强得多:2,4-戊二酮 ${pk(0)},乙酰乙酸乙酯 ${pk(1)},丙二酸二乙酯 ${pk(2)}。在那里,电荷分布在两个氧上。</p>
      <p>该用哪种碱?氢氧根(水,pKa ${B.water})或乙氧负离子(乙醇,${B.ethanol})只能从简单的酮生成少量烯醇负离子。二异丙基氨基锂 <b>LDA</b>,它的共轭酸 pKa 为 ${B.diisopropylamine},能把它完全夺走:</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "α 氢的酸性有多强?",
  },
  {
    kicker: '11.3', title: "烯醇负离子的烷基化", sub: "通过 SN2 形成新的 C–C 键",
    body: `
      <p class="lede">烯醇负离子有两个亲核端,C 和 O。遇到卤代烷,它几乎总是通过碳成键,发生 SN2 反应。</p>
      <p>常用的做法:用 LDA 在 THF 中把烯醇负离子完全生成,然后加甲基或伯卤代烷。仲卤代烷和叔卤代烷不行,和任何 SN2 反应一样:烯醇负离子是强碱,会发生消除。</p>
      <p>对不对称的酮,LDA 最快夺走的是取代程度较低、位阻较小的那一侧的 H。</p>
      <p>在碱性条件下,卤素会一次又一次加到 α 碳上,因为每加一个卤素,下一个 H 的酸性就更强。甲基酮与过量的卤素和 NaOH 会反应到底:<b>卤仿反应</b>生成羧酸盐和 CHX<sub>3</sub>。</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "烯醇负离子的两个端点",
  },
  {
    kicker: '11.4', title: "羟醛反应", sub: "烯醇负离子加到羰基上",
    body: `
      <p class="lede">加入少量碱,部分醛变成烯醇负离子,烯醇负离子加到仍是醛的分子的 C=O 上。产物的 β 碳上有一个 OH:β-羟基醛,即<b>羟醛</b>。</p>
      <p>乙醛得到 3-羟基丁醛。新的键把一个分子的 α 碳和另一个分子的羰基碳连接起来。</p>
      <p>这个加成是可逆的。对大多数醛来说,羟醛产物占优势;对大多数酮来说,原来的酮占优势,因为酮的 C=O 更拥挤。</p>
      <p>在酸或碱存在下加热,脱去水得到 α,β-不饱和羰基化合物,这里是 2-丁烯醛。它的 C=C 与 C=O 共轭,所以脱水甚至能把不利的羟醛平衡拉向产物。羟醛加成再脱水,就是<b>羟醛缩合</b>。</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "羟醛,然后脱水",
  },
  {
    kicker: '11.5', title: "克莱森缩合", sub: "与 1,3-二羰基化合物",
    body: `
      <p class="lede">酯版本的羟醛反应:酯的烯醇负离子加到第二个酯的 C=O 上,四面体中间体排出烷氧负离子。两个乙酸乙酯与乙醇钠得到<b>乙酰乙酸乙酯</b>,一种 β-酮酯。</p>
      <p>产物的 CH<sub>2</sub> 位于两个 C=O 之间(pKa ${pk(1)}),所以乙氧负离子(乙醇,${B.ethanol})几乎能把那个 H 完全夺走。最后这一步把整个平衡拉向产物;酸性后处理再给出中性的产物。</p>
      <p>这个酸性的 CH<sub>2</sub> 使 1,3-二羰基化合物很有用。在<b>乙酰乙酸乙酯合成</b>中,乙氧负离子生成烯醇负离子,卤代烷加在 C 上,然后水解并加热失去 CO<sub>2</sub>:结果得到甲基酮。<b>丙二酸二乙酯合成</b>从丙二酸二乙酯出发,做法相同,得到羧酸。</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "乙酰乙酸乙酯",
  },
];

export const PLATES = {
  acetone: { text: "丙酮变成它的烯醇,再变回来。", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "H(红色)从 α 碳(蓝色)移到氧上。", facts: () => M.ENOL.map(e => [e.name, `${e.pct}% 为烯醇`]) },
  enolate: { text: "丙酮的烯醇负离子,CH₂=C(O⁻)CH₃。", facts: () => [["丙酮 α-H 的 pKa", `${pk(4)}`]] },
  ends: { text: "它的电荷由 α 碳(红色)和氧(蓝色)共同分担。", facts: () => [["烷基化发生在", 'carbon']] },
  pkas: { text: "六种化合物中酸性最强的 α 氢的 pKa。", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "上方所说的化合物。", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "各碱的共轭酸的 pKa。碱只能把 H 从位于它的线以下的化合物上完全夺走。", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "乙醛作为亲核试剂:它的 α 碳(红色)。", facts: () => [["α-H 的 pKa", `${pk(3)}`]] },
  acceptor: { text: "乙醛作为亲电试剂:它的羰基碳(蓝色)。", facts: () => [] },
  aldol: { text: "3-羟基丁醛:新的 C–C 键把红色和蓝色连在一起。", facts: () => [['type', "β-羟基醛"]] },
  enal: { text: "2-丁烯醛,羟醛失去水之后。", facts: () => [['type', "α,β-不饱和醛"]] },
  ketoester: { text: "由克莱森缩合得到的乙酰乙酸乙酯。它的两个酸性 H 为红色。", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "烯醇负离子的电荷,由 α 碳(红色)和两个氧(蓝色)共同分担。", facts: () => [] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "第 5 章", title: "取代与消除", sub: "连有离去基团的碳上发生了什么",
    body: `
      <p class="lede">与卤素相连的碳带微弱的正电,卤离子可以带着键的电子离去。接下来可能发生两件事:<b>亲核试剂</b>取代卤离子的位置(取代),或者<b>碱</b>夺走相邻的 H,形成双键(消除)。</p>
      <p>图中是最简单的情形:氢氧根取代溴甲烷上的溴离子,一步顺利完成。</p>
      <p>每一类都有两种机理,按慢步骤所涉及的物种命名:<b>SN2</b> 和 <b>E2</b>(两个物种,一步),<b>SN1</b> 和 <b>E1</b>(一个物种,经过碳正离子)。本章讲每一种机理、决定它速率的因素,以及如何判断某个底物和试剂会走哪一种。</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "一个 SN2 反应",
  },
  {
    kicker: '5.1', title: "SN2 反应", sub: "一步,从背面进攻",
    body: `
      <p class="lede"><b>SN2</b> 的意思是双分子亲核取代。亲核试剂的孤对电子进攻碳,同时离去基团离开,全部在一步中完成。</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>背面进攻。</b>亲核试剂从离去基团的相反一侧进入,进入 C–Br 反键轨道。在<b>过渡态</b>中,碳与两者都部分成键,另外三个基团在它们之间排成一个平面。</p>
      <p><b>构型翻转。</b>这三个基团像风中的雨伞一样翻转。在立体中心上,构型发生翻转(<b>瓦尔登翻转</b>):(R)-2-溴丁烷和氢氧根得到 (S)-2-丁醇。</p>
      <p><b>动力学。</b>两个物种都在这个过渡态中,所以速率取决于两者:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>任何一个的浓度加倍,速率就加倍。能量曲线有一个能垒,没有中间体。</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2:背面进攻与构型翻转",
  },
  {
    kicker: '5.2', title: "什么使 SN2 变快", sub: "底物、亲核试剂、离去基团、溶剂",
    body: `
      <p class="lede">有四个因素决定 SN2 的速率。</p>
      <p><b>底物。</b>亲核试剂必须能够接近碳的背面。那里的每个烷基都是障碍:甲基 &gt; 伯 &gt; 仲,叔卤代烷根本不发生 SN2 反应。乙烯基和芳基卤代物也不发生。</p>
      <p><b>亲核试剂。</b>对 CH<sub>3</sub>Br,相对于水(柱状图,对数标度):氢氧根 ${n(ho)},氯离子 ${n(cl)},碘离子 ${n(iod)}。阴离子胜过它不带电的共轭酸(HO<sup>−</sup> 胜过 H<sub>2</sub>O),在水或醇中,更大、更易极化的原子占优势(I<sup>−</sup> 胜过 Cl<sup>−</sup>)。</p>
      <p><b>离去基团。</b>好的离去基团是弱碱,自身稳定:TsO<sup>−</sup>(对甲苯磺酸根)&gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>。F<sup>−</sup>、HO<sup>−</sup>、RO<sup>−</sup> 和 NH<sub>2</sub><sup>−</sup> 碱性太强,不能离去;醇只有在它的 OH 被质子化或变成对甲苯磺酸酯之后才能反应。</p>
      <p><b>溶剂。</b>水和醇与阴离子亲核试剂形成氢键,使它变慢。极性非质子溶剂(DMSO、DMF、乙腈)溶解盐而不把阴离子笼住:叠氮根与 1-溴丁烷的反应在 HMPA 中比在甲醇中快 ${n(M.SOLVENT.aprotic)} 倍。</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "拥挤程度与亲核试剂",
  },
  {
    kicker: '5.3', title: "SN1 反应", sub: "两步,经过碳正离子",
    body: `
      <p class="lede"><b>SN1</b>:单分子亲核取代。离去基团先自行离去;亲核试剂随后加到碳正离子上。</p>
      <ol>
        <li><b>电离</b>(慢):(CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>。</li>
        <li><b>捕获</b>(快):水加到碳正离子上,然后失去一个质子,得到醇。</li>
      </ol>
      <p>慢步骤中只有底物,所以</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>亲核试剂的浓度没有影响。能量曲线有两个能垒,碳正离子位于它们之间的谷中。</p>
      <p><b>立体化学。</b>碳正离子是平面的,所以亲核试剂可以加到任何一面:立体中心得到两种构型的混合物,接近外消旋,通常构型翻转略多一点,因为离去的卤离子仍然遮挡着前面那一面。</p>
      <p><b>有利于 SN1 的条件</b>与 SN2 相反:叔底物(在水中,叔丁基溴的反应比 CH<sub>3</sub>Br 快超过 ${n(M.SN1_FACTOR.vsMethyl)} 倍)、水和醇之类的弱亲核试剂,以及能稳定离子的极性质子溶剂:叔丁基氯在水中的电离比在乙醇中快 ${n(M.SN1_FACTOR.solvent)} 倍。</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1:先电离,后捕获",
  },
  {
    kicker: '5.4', title: "碳正离子", sub: "稳定性与重排",
    body: `
      <p class="lede">碳正离子的碳是 sp² 杂化的,平面形,带有一个<b>空的 p 轨道</b>。任何向它提供电子密度的因素都会使正离子稳定:</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>超共轭。</b>相邻碳上与空轨道对齐的 C–H 键,把它的一点电子对共享给空轨道。每个甲基提供三个这样的键:叔碳正离子有 ${M.neighborCH(3)} 个,甲基正离子一个也没有(柱状图)。烷基还通过 σ 键推送电子密度(诱导效应)。</p>
      <p><b>共振</b>的帮助最大。烯丙基或苄基碳正离子把电荷分散到几个碳上:伯烯丙基碳正离子的稳定性与仲烷基碳正离子差不多。</p>
      <p><b>哈蒙德假说。</b>吸热步骤的过渡态与高能产物相似。所以使碳正离子稳定的因素,也降低生成它的能垒:碳正离子越稳定,SN1 和 E1 越快。</p>
      <p><b>重排。</b>如果碳正离子旁边的碳能更好地容纳电荷,碳正离子可以使一个氢(连同它的电子对,即<b>氢迁移</b>)或一个甲基迁移过去:紧挨着叔 C–H 的仲碳正离子变成叔碳正离子。SN1 和 E1 的产物常常来自重排后的碳正离子。</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "从甲基到叔的碳正离子",
  },
  {
    kicker: '5.5', title: "E2 反应", sub: "一步,以及扎伊采夫规则",
    body: `
      <p class="lede">在 <b>E2</b>(双分子消除)中,碱从离去基团旁边的碳上夺走一个质子,同时 C=C 形成,离去基团离开,一切同时发生。</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>反式共平面。</b>H 和离去基团位于 C–C 键两侧的同一个平面内。这时 C–H 轨道与 C–Br 反键轨道对齐,电子可以流入其中,剩下的两个轨道变成 π 键。在环己烷中,两者必须都处于直立位。</p>
      <p><b>C–H 键在慢步骤中断裂。</b>把那个 H 换成氘,反应变慢 ${M.E2.kie} 倍(氘同位素效应)。</p>
      <p><b>扎伊采夫规则。</b>当碱可以从不止一个碳上夺取 H 时,通常取代程度更高(更稳定)的烯烃占优。2-溴-2-甲基丁烷与乙醇钠得到 ${M.ZAITSEV.ethoxide.more}% 的 2-甲基-2-丁烯和 ${M.ZAITSEV.ethoxide.less}% 的 2-甲基-1-丁烯。</p>
      <p>体积大的碱,叔丁醇钾,更容易接近暴露得多的 CH<sub>3</sub>,结果相反:${M.ZAITSEV.tbutoxide.less}% 是取代程度较低的烯烃(霍夫曼产物)。</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2:反式共平面消除",
  },
  {
    kicker: '5.6', title: "E1,以及选择路径", sub: "底物和试剂决定什么",
    body: `
      <p class="lede"><b>E1</b> 的开始与 SN1 一样:离去基团在慢步骤中电离(速率 = <i>k</i>[RX])。然后弱碱(通常是溶剂)夺取碳正离子旁边的一个质子,形成 π 键。它遵循扎伊采夫规则,并与 SN1 竞争,温度越高越占优势。</p>
      <p><b>是哪种机理?</b>先看底物,再看试剂:</p>
      <table class="data">
        <tr><th>底物</th><th>强碱(HO<sup>−</sup>、RO<sup>−</sup>)</th><th>好的亲核试剂,弱碱(I<sup>−</sup>、CN<sup>−</sup>、RS<sup>−</sup>)</th><th>弱(H<sub>2</sub>O、ROH)</th></tr>
        <tr><td>甲基</td><td>SN2</td><td>SN2</td><td>很慢或不反应</td></tr>
        <tr><td>伯</td><td>SN2(碱体积大时为 E2)</td><td>SN2</td><td>很慢或不反应</td></tr>
        <tr><td>仲</td><td>主要是 E2</td><td>SN2</td><td>SN1 和 E1,较慢</td></tr>
        <tr><td>叔</td><td>E2</td><td>SN1 和 E1</td><td>SN1 和 E1</td></tr>
      </table>
      <p>加热有利于消除而不是取代,因为消除生成的分子比消耗的多。</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1:质子离开碳正离子",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "溴甲烷(C 连着三个 H 和 Br,蓝色)和从背面接近的氢氧根(O,红色)。", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["速率方程", 'k[RX][Nu⁻]']] },
  nu: { text: "弯箭头:O 的孤对电子形成 C–O 键;C–Br 电子对随溴离子离去。", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "沿反应进程的能量:一个过渡态,没有中间体。", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "溴甲烷:没有任何东西挡住碳的背面。", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "溴乙烷,伯卤代烷:背面附近有一个甲基,仍然很快。", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2-溴丙烷,仲卤代烷:两个甲基挤在背面。", facts: () => [['SN2', 'slow']] },
  tbu: { text: "叔丁基溴:三个甲基把碳的背面围起来。不发生 SN2。", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "各亲核试剂从 CH₃Br 上取代溴离子的速度,相对于水,取对数标度。", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "氢氧根:一种阴离子,作为亲核试剂远强于水。", facts: () => [["相对速率", n(ho)]] },
  tbubr: { text: "水中的叔丁基溴。先是 C–Br 键自行断裂;然后一个水分子加到正离子上。", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["速率方程", 'k[RX]']] },
  cation: { text: "叔丁基正离子:平面,sp²,上方和下方都有空的 p 轨道。", facts: () => [['charge', "C 上为 +1"], ['faces', "2,两面同样开放"]] },
  sn1e: { text: "沿反应进程的能量:第一个能垒,即电离,最高;碳正离子位于谷中。", facts: () => [["慢步骤", 'ionization']] },
  methyl: { text: "甲基正离子:旁边没有 C–H 键来帮忙。太不稳定,在溶液中无法生成。", facts: () => [["C⁺ 旁边的 C–H", '0']] },
  primary: { text: "乙基正离子,伯:一个甲基,旁边有三个 C–H 键。", facts: () => [["C⁺ 旁边的 C–H", '3']] },
  secondary: { text: "异丙基正离子,仲:旁边有六个 C–H 键。", facts: () => [["C⁺ 旁边的 C–H", '6']] },
  tertiary: { text: "叔丁基正离子,叔:旁边有九个 C–H 键,是四种中最稳定的。", facts: () => [["C⁺ 旁边的 C–H", '9']] },
  p0: { text: "甲基正离子的空 p 轨道。", facts: () => [] },
  p1: { text: "乙基正离子的空 p 轨道。", facts: () => [] },
  p2: { text: "异丙基正离子的空 p 轨道。", facts: () => [] },
  p: { text: "叔丁基正离子的空 p 轨道:三个甲基上的 C–H 键向其中推送电子密度。", facts: () => [] },
  count: { text: "带正电的碳旁边的碳上的 C–H 键,每个烷基三个。", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "溴乙烷与氢氧根。碱夺取的 H(蓝色)与 Br 呈反式共平面。", facts: () => [["二面角 H–C–C–Br", '180°'], ["速率方程", 'k[RX][base]']] },
  anti: { text: "一步中的三根箭头:碱夺取 H,C–H 电子对变成 π 键,C–Br 电子对随 Br 离去。", facts: () => [["同位素效应", `${M.E2.kie}`]] },
  e2e: { text: "沿反应进程的能量:一步,与 SN2 一样。", facts: () => [] },
  tbucation: { text: "叔丁基正离子和一个起碱作用的水分子。", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "空的 p 轨道。与它对齐的 C–H 键交出电子对,形成 π 键。", facts: () => [] },
  arrows: { text: "两根箭头:水的孤对电子夺取质子;C–H 电子对形成 C=C。", facts: () => [["速率方程", "k[RX]:前面的电离是慢的"]] },
};

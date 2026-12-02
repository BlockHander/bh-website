// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "第 3 章", title: "烷烃与环烷烃", sub: "链、环与椅式构象",
    body: `
      <p class="lede">烷烃是只用单键连接的碳和氢。它们几乎不与任何物质反应,所以成了挂住各种官能团的骨架。不过,它们的形状却起着很大的作用。</p>
      <p>单键可以转动,所以链从不静止;六个碳的环折成<b>椅式</b>,室温下每秒在两种椅式之间翻转约十万次。图中翻转了一次:每个红色(直立)键变成平伏键,每个蓝色键变成直立键。</p>
      <p>本章讲烷烃的命名、沿一根键看链的构象(纽曼投影)、小环的张力、环己烷的椅式构象,以及为什么大的基团位于平伏位。</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "环己烷在两种椅式之间翻转",
  },
  {
    kicker: '3.1', title: "烷烃的命名", sub: "IUPAC 规则,分四步",
    body: `
      <p class="lede">系统命名使任何化学家都能画出这个分子。烷烃的命名分四步。</p>
      <ol>
        <li><b>找主链</b>:最长的连续碳链。它的长度决定词根:${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')},再加“烷”。如果有两条链一样长,选支链更多的那条。</li>
        <li><b>编号</b>:从使第一个支链编号较小的那一端开始。</li>
        <li><b>给支链命名</b>(烷基:甲基、乙基、丙基 …),每个都标上所在碳的编号。相同的有两个用“二”,三个用“三”。</li>
        <li><b>组装</b>:较小的基团先列(忽略“二”“三”),编号与名称之间用连字符,编号与编号之间用逗号。</li>
      </ol>
      <p>图中的分子是 ${M.NAMED.formula}:最长的链有六个碳(己烷)。从左端编号,支链在 2 和 4 位;从右端编号,在 3 和 5 位。取较小的一组:<b>${M.NAMED.name}</b>。甲基排在乙基之前,因为较小的基团先列。</p>
      <p>常见的支链基团有专门的名称:异丙基,(CH<sub>3</sub>)<sub>2</sub>CH–;<i>叔</i>丁基,(CH<sub>3</sub>)<sub>3</sub>C–。环用“环”命名:环己烷、甲基环己烷。</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "2-甲基-4-乙基己烷",
  },
  {
    kicker: '3.2', title: "构象", sub: "沿一根键看丁烷",
    body: `
      <p class="lede">绕单键旋转不会产生新的化合物,但会改变能量。这些不同的形状叫<b>构象</b>。</p>
      <p><b>纽曼投影</b>是沿一根 C–C 键的方向直接看过去。前面碳的三根键交于中心;后面的碳是圆,它的键从圆的后面伸出。</p>
      <p>在乙烷中,<b>交叉式</b>构象(后面的键位于前面的键之间)比<b>重叠式</b>构象(后面的键正好在前面的键后面)低 ${M.ETHANE} kJ/mol:这是三对键重叠所付的代价,即扭转张力。</p>
      <p>围绕 C2–C3 旋转的丁烷,情况更丰富。φ 是两个甲基之间的夹角:</p>
      <table class="data">
        <tr><th>φ</th><th>构象</th><th>能量(kJ/mol)</th></tr>
        <tr><td>180°</td><td>反式</td><td>${B.anti}</td></tr>
        <tr><td>60°,300°</td><td>邻位交叉式:两个甲基相隔 60°</td><td>${B.gauche}</td></tr>
        <tr><td>120°,240°</td><td>重叠式,CH<sub>3</sub> 在 H 后面</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>重叠式,CH<sub>3</sub> 在 CH<sub>3</sub> 后面</td><td>${B.eclMe}</td></tr>
      </table>
      <p>邻位交叉的能量代价是<b>空间张力</b>:两个甲基靠得太近。在 25 °C 时,丁烷约有 ${(100 * M.antiShare()).toFixed(0)}% 是反式,${(100 * (1 - M.antiShare())).toFixed(0)}% 是邻位交叉式,这是因为 ${tex.inline(String.raw`e^{-\Delta E/RT}`)} 有两种邻位交叉形式。能垒很低,旋转从不会停止。</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "沿 C2–C3 看丁烷,及其能量",
  },
  {
    kicker: '3.3', title: "环张力", sub: "为什么三元环和四元环很紧张",
    body: `
      <p class="lede">sp³ 碳希望键与键之间的夹角为 109.5°。平面的三元环迫使它变成 60°,四元环则是 90°。</p>
      <table class="data">
        <tr><th>环</th><th>平面环的键角</th><th>张力(kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>张力用燃烧来测量:有张力的环中每个 CH<sub>2</sub> 放出的热量比长链中的 CH<sub>2</sub> 更多,把多出的部分对整个环求和,就是它的张力能。</p>
      <p>有三个来源叠加:</p>
      <ul>
        <li><b>角张力</b>,键角被挤离 109.5°。环丙烷的键是弯曲的“香蕉键”。</li>
        <li><b>扭转张力</b>,相邻碳上重叠的 C–H 键。环丙烷必须是平面,所以全部重叠;环丁烷和环戊烷会发生褶皱,缓解一部分。</li>
        <li><b>空间张力</b>,环上的原子被迫靠得太近。</li>
      </ul>
      <p>环己烷折成椅式(3.4),避开了这三种张力。正因为如此,六元环在自然界中随处可见,从葡萄糖到甾体。</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "三到六个碳的环中的张力",
  },
  {
    kicker: '3.4', title: "椅式构象", sub: "直立键与平伏键",
    body: `
      <p class="lede">环己烷不是平面的。它的碳原子在<b>椅式</b>中上下交替,使每个键角都接近 109.5°,每个 C–H 键都是交叉式:基本没有张力。</p>
      <p>每个碳上有两个氢,分为两种:</p>
      <ul>
        <li><b>直立键</b>(红色):笔直向上或向下,与环的轴平行,绕环上下交替;</li>
        <li><b>平伏键</b>(蓝色):沿环的边缘向外,略向上或向下倾斜。</li>
      </ul>
      <p>环会<b>翻转</b>:向上的碳变成向下,向下的变成向上,中间经过能量更高的形状(半椅式和扭船式),越过约 ${M.FLIP.barrier} kJ/mol 的能垒。室温下这种翻转不断发生。每个直立位变成平伏位,每个平伏位变成直立位,但上仍是上:一个朝上的直立氢,变成略微朝上的平伏氢。</p>
      <p><b>画椅式。</b>先画两条错开的平行线,像躺椅一样,再画头和脚。直立键是竖直的,上下交替;每个平伏键与隔一个的环上的键平行。</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "翻转使直立键与平伏键互换",
  },
  {
    kicker: '3.5', title: "取代的环己烷", sub: "大的基团位于平伏位",
    body: `
      <p class="lede">在环己烷上放一个甲基,两种椅式就不再相等。甲基处于直立位时,位于 3 号和 5 号碳上直立氢的上方,在同一侧:产生两个<b>1,3-二直立相互作用</b>。</p>
      <p>每一个都与邻位交叉的丁烷一样拥挤,约 ${B.gauche} kJ/mol,所以直立式的椅式高出约 ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol。实测值为 ${kj(M.AVAL.Me)} kJ/mol(${M.AVAL.Me} kcal/mol),这就是甲基的 <b>A 值</b>。</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>所以在 25 °C 时,甲基环己烷中有 ${(100 * me.eq).toFixed(0)}% 的甲基在平伏位。<i>叔</i>丁基(A 值约 ${M.AVAL.tBu} kcal/mol)有 ${(100 * tb.eq).toFixed(2)}% 的时间在平伏位:它把环锁住了。</p>
      <p><b>两个取代基。</b><i>顺</i>表示在环的同一侧(都朝上),<i>反</i>表示在相反两侧。对每种异构体,画出两种椅式,选择较大的基团或较多的基团处于平伏位的那个。<i>反</i>-1,4-二甲基环己烷可以两个都在平伏位;<i>顺</i>式异构体总有一个在直立位。</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "甲基环己烷,平伏位与直立位",
  },
];

export const PLATES = {
  alkane: { text: "一种支链烷烃,C₉H₂₀。每个碳都是 sp³;只有 C–C 键和 C–H 键。", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "最长的连续碳链:六个碳,所以母体是己烷。从离第一个支链较近的一端开始编号。", facts: () => [['parent', 'hexane'], ['locants', "2(甲基),4(乙基)"], ["反方向", "3、5:更大,所以不对"]] },
  subs: { text: "支链:C2 上的一个甲基和 C4 上的一个乙基,在名称中按顺序列出。", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "丁烷的前面的碳(C2):它的三根键交于投影的中心。它的甲基是蓝色。", facts: () => [['substituents', "CH₃、H、H"]] },
  back: { text: "后面的碳(C3),藏在圆的后面;它的键从圆的边缘伸出。它在转动,带着红色的甲基一起转。", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "能量随 φ 的变化:反式(180°)和邻位交叉式(60°,300°)处为极小,键重叠处为极大。", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H 重叠", `${B.eclH} kJ/mol`], ["CH₃/CH₃ 重叠", `${B.eclMe} kJ/mol`]] },
  now: { text: "曲线上当前的构象。", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "每个环的张力能:与含相同数目 CH₂ 的无张力链相比多出的燃烧热。", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)},(CH₂)${String.fromCharCode(0x2080 + r.n)}。`, facts: () => [["平面环的键角", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "椅式的环己烷:三个碳向上,三个向下,交替排列。所有 C–C 键都是交叉式。", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "第一个椅式" : "翻转后的椅式"]] },
  axial: { text: "起初为直立位的六个氢:三个向上,三个向下,交替排列。翻转之后它们成为平伏位,仍在同一面。", facts: () => [['count', '6'], ['direction', "与环轴平行"]] },
  equatorial: { text: "起初为平伏位的六个氢,向外伸向边缘。翻转之后它们成为直立位。", facts: () => [['count', '6']] },
  mecy: { text: "甲基环己烷在两种椅式之间翻转:先是甲基在平伏位,然后是甲基在直立位。", facts: () => [["ΔG(A 值)", `${kj(M.AVAL.Me)} kJ/mol`], ["25 °C 时的 K", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "甲基在直立位时,C3 和 C5 上同一面的直立氢被它挤压:两个相互作用,与邻位交叉的丁烷相似。", facts: () => [['interactions', `${M.DIAXIAL}`], ["各约", `${B.gauche} kJ/mol`]] },
};

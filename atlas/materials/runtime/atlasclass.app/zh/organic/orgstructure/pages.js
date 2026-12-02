// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: "第1章", title: "结构与成键", sub: "碳的四种画法",
    body: `
      <p class="lede">有机化学是碳化合物的化学。碳形成四个键,与自己成键和与其他原子成键一样容易,所以它能构成任意大小的链、支链和环。</p>
      <p>分子的大部分是碳和氢构成的骨架,几乎不起什么作用。起反应的部分是<b>官能团</b>:双键、氧、氮、卤素。有相同官能团的分子反应方式相同,所以这门课按官能团组织。</p>
      <p>图中依次展示 ${M.GROUPS.length} 个小分子,每个分子的官能团都在红色云团中。</p>
      <p>本章讲有机分子怎样画、碳的键为什么指向那些方向、形式电荷与共振(弯箭头的第一次使用)、官能团,以及决定沸点的分子间作用力。</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "官能团,一次一个分子",
  },
  {
    kicker: '1.1', title: "有机分子的画法", sub: "路易斯结构式、缩写式和键线式",
    body: `
      <p class="lede">有机分子太大,不可能每次都画出每个原子。化学家画出碳骨架,让读者自己补上氢。</p>
      <p>这个分子是 1-戊醇,${M.PENTANOL.formula}。有三种画法:</p>
      <ul>
        <li><b>路易斯结构式</b>:每个原子、每个键、每对孤对电子。</li>
        <li><b>缩写式</b>:${M.PENTANOL.condensed}。每个碳连同它的氢从左到右写出。</li>
        <li><b>键线式</b>:一条锯齿线。每个转折点和每个线端都是一个碳。碳上的氢不画;每个碳都有使它形成四个键所需的氢。除 C 和 H 以外的原子,以及它们上面的 H,总是要画出来。</li>
      </ul>
      <p>锯齿不只是一种绘图约定:它就是真实的形状。每个碳都是四面体,键角 109.5°,所以伸展开的链呈锯齿形,图中随着小球淡出,就显示了这一点。</p>
      <p><b>读键线式。</b>有两条线的转折点是 CH<sub>2</sub>,线端是 CH<sub>3</sub>,三条线相交处是 CH,四条线相交处是不含氢的 C。</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "1-戊醇,球棍模型和键线式",
  },
  {
    kicker: '1.2', title: "杂化与形状", sub: "sp³、sp²、sp",
    body: `
      <p class="lede">碳有两种价轨道,2s 和 2p,但甲烷的四个键完全相同,指向正四面体的四个顶点。这些轨道发生混合:它们<b>杂化</b>了。</p>
      <p>周围有四个基团的碳使用四个 <b>sp³</b> 轨道,相隔 109.5°。周围有三个基团时,它使用同一平面内的三个 <b>sp²</b> 轨道,相隔 120°,并保留一个垂直于该平面的 p 轨道。周围有两个基团时,使用两个 <b>sp</b> 轨道,相隔 180°,还有两个 p 轨道。</p>
      <p>杂化轨道头对头重叠,形成 <b>σ 键</b>。相邻原子上剩下的 p 轨道肩并肩重叠,形成 <b>π 键</b>(蓝色和红色的瓣)。双键是一个 σ 键加一个 π 键;三键是一个 σ 键加两个 π 键。</p>
      <table class="data">
        <tr><th>分子</th><th>碳</th><th>形状,键角</th><th>C–C 键</th><th>键长(pm)</th><th>键能(kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>同样两个碳之间的键越多:越短,越强。不过 π 键比 σ 键弱:${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol,比再多一个 σ 键所增加的要少。暴露在外的 π 电子,正是大多数烯烃反应所进攻的对象。</p>
      <p>乙烷的碳可以围绕它们的 σ 键自由转动。转动乙烯会破坏 π 重叠,所以它的双键使它保持平面。</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "单键、双键和三键",
  },
  {
    kicker: '1.3', title: "形式电荷与共振", sub: "最初的弯箭头",
    body: `
      <p class="lede">有些分子不能用一个路易斯结构式来画。乙酸根的两个 C–O 键一样长,都是 ${M.ACETATE_CO.real} pm,介于 C–O 单键(醇中为 ${M.ACETATE_CO.single} pm)和 C=O 双键(酮中为 ${M.ACETATE_CO.double} pm)之间。</p>
      <p><b>形式电荷</b>为电子记账:</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>乙酸根中的单键氧:6 − 6 − 1 = ${sgn(M.FC.Osingle)}。双键氧:6 − 4 − 2 = ${sgn(M.FC.Odouble)}。值得记住的几种情形:有三个键而没有孤对电子的碳是 ${sgn(M.FC.Ccation)}(碳正离子);有四个键的氮是 ${sgn(M.FC.Nammonium)};有一个键和三对孤对电子的氧是 ${sgn(M.FC.Osingle)}。</p>
      <p><b>共振结构</b>的区别只在于电子的位置;原子不动。<b>弯箭头</b>表示一对电子的移动:它从孤对电子或一个键出发,指向这对电子最终到达的地方。图中,下方氧上的孤对电子变成 π 键,原来的 π 键变成上方氧上的孤对电子。</p>
      <p>真实的离子不是其中任何一个结构。它是<b>共振杂化体</b>:每个 C–O 键是 1½ 个键,每个氧带一半的电荷。把电荷分散到更多的原子上会降低能量:共振使物质稳定,这是后面每一章的主题。</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "乙酸根的两个共振结构",
  },
  {
    kicker: '1.4', title: "官能团", sub: "分子能做什么,以及它的名称",
    body: `
      <p class="lede">官能团是一组原子,无论连在什么骨架上,行为都相同。学会这些官能团,你从未见过的分子也会大半是熟悉的。</p>
      <table class="data">
        <tr><th>官能团</th><th>原子</th><th>例子</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>要注意三点:</p>
      <ul>
        <li><b>羰基</b> C=O 出现在其中五类里:醛、酮、羧酸、酯和酰胺。羰基碳上还连着什么,决定了是哪一类。</li>
        <li><b>醇</b>的 OH 连在 sp³ 碳上。OH 连在苯环上是酚;OH 连在羰基碳上是羧酸。它们的行为各不相同。</li>
        <li>醇和卤代烷按所连的碳分类:<b>伯</b>(1°,与另一个碳相连)、<b>仲</b>(2°,两个)或<b>叔</b>(3°,三个)。</li>
      </ul>
      <p>在 IUPAC 命名中,官能团决定词尾:醇、醛、酮、酸、酯、酰胺、腈、胺。如乙<b>醇</b>、乙<b>醛</b>、丙<b>酮</b>。</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "十二种官能团",
  },
  {
    kicker: '1.5', title: "分子间作用力", sub: "为什么醇的沸点这么高",
    body: `
      <p class="lede">这五种分子的摩尔质量几乎相同,为 ${B('pentane').M} 或 ${B('butanol').M} g/mol。它们的沸点相差超过 ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C。</p>
      <ul>
        <li><b>伦敦色散力</b>存在于所有分子之间,随接触面积增大而增强。戊烷(${B('pentane').bp} °C)很长,沿着整个长度与邻近分子接触;2,2-二甲基丙烷(${B('neopentane').bp} °C)分子式相同,却是一个紧凑的球。</li>
        <li>在极性分子中,<b>偶极–偶极</b>作用叠加在它们之上。乙醚的 C–O 键有极性,但它的沸点是 ${B('ether').bp} °C,接近戊烷:它不能与自身形成氢键。</li>
        <li><b>氢键</b>形成于 O、N 或 F 上的 H 与另一个 O、N 或 F 上的孤对电子之间。1-丁醇是乙醚的同分异构体,沸点为 ${B('butanol').bp} °C:高出 ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C,仅仅因为它的 O–H。</li>
      </ul>
      <p>同样的作用力决定溶解度:“相似相溶”。小分子的醇和酸通过氢键与水混溶;长的烃尾则不行。在直链中,每多一个 CH<sub>2</sub>,沸点大约升高 30 °C,水溶性降低。</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "五种异构体及近似异构体的沸点",
  },
];

export const PLATES = {
  molecule: { text: "带有一个官能团的小分子。其余部分是带氢的碳骨架,大多只是随着一起存在。", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "官能团:键有极性或较弱(π)的那些原子,所以反应就发生在那里。", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "1-戊醇先画出全部原子,再画成键线式:碳变成转折点,碳上的氢不再写出。", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "羟基。杂原子(不是 C 或 H),以及它们上面的氢,总是要写出来。", facts: () => [['group', "醇,−OH"], ["它所连的碳", "伯(1°)"]] },
  ethane: { text: "乙烷:两个 sp³ 碳由一个 σ 键相连。右边的甲基可以绕它自由转动。", facts: () => [['C–C', `${H('ethane').len} pm,${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "乙烯:两个 sp² 碳,六个原子都在同一平面内。", facts: () => [['C=C', `${H('ethene').len} pm,${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "乙炔:两个 sp 碳排成一条直线。", facts: () => [['C≡C', `${H('ethyne').len} pm,${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "乙烯的 π 键:每个碳上一个 p 轨道,在分子平面的上方和下方肩并肩重叠。扭转分子会把它们拉开。", facts: () => [["σ 键", '5'], ["π 键", '1']] },
  pi2: { text: "乙炔的两个 π 键互成直角,用一个电子密度圆柱把 C–C 轴包裹起来。", facts: () => [["σ 键", '3'], ["π 键", '2']] },
  acetate: { text: "乙酸根离子,乙酸的共轭碱。在真实的离子中,它的两个氧是等同的。", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["C–O 键级", o.map(x => x.toFixed(2)).join(' and ')], ["实测的 C–O", `${M.ACETATE_CO.real} pm,两个都是`]]; } },
  charge: { text: "−1 的电荷。在每个共振结构中,它位于单键氧上;在杂化体中,每个氧上各占一半。", facts: () => [["单键 O", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["双键 O", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "两根弯箭头:带电荷的氧上的孤对电子变成 C=O 的 π 键,原来的 π 键变成另一个氧上的孤对电子。原子不动;只有电子在移动。", facts: () => [['tail', "电子对的起点:孤对电子或一个键"], ['head', "电子对的终点"]] },
  bars: { text: "1 atm 下的正常沸点。三种 C₅H₁₂ 异构体只是形状不同;最后两种是异构体,C₄H₁₀O。", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "图上方所示的分子及其沸点。", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["沸点", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "依次是每个分子:有支链的、直链的、有极性但没有 O–H 的,以及有 O–H 的。", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["摩尔质量", `${b.M} g/mol`]]; } },
};

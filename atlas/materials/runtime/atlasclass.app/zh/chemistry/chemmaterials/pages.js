// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "第 10 章", title: "从模型到材料", sub: "三角形上的键型，以及它造就什么",
    body: `
      <p class="lede">离子键、共价键和金属键是模型，是理想化的极限。真实的物质处在它们之间的某处，而一种物质所处的位置解释了它作为材料的表现。</p>
      <p>图是这个中间地带的一张地图:<b>键型三角形</b>。每种物质的位置由两个数确定，即它各元素电负性的平均值和它们之间的差值。红色标记从食盐一直走到黄铜。</p>
      <p>本章面向 IB Chemistry,先读懂这个三角形，把成键与性质联系起来，然后转向两类有意为之制造的材料：合金，即混合金属；以及聚合物，即由小分子构成的长链，通过加成聚合，以及(HL)通过缩聚形成。</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "键型三角形",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "键型三角形", sub: "是一个连续体，而不是三个盒子",
    body: `
      <p class="lede">成键最好被描述为一个连续体。离子键、共价键和金属键是它的三个极限，大多数物质处于它们之间。</p>
      <ul><li><b>离子:</b>电子发生转移；离子晶格。元素的电负性差别很大：一个金属和一个非金属。</li>
      <li><b>共价:</b>电子在原子之间成对共享。非金属，电负性高而相近。</li>
      <li><b>金属:</b>电子在阳离子晶格上离域。金属，电负性低而相近。</li></ul>
      <p><b>键型三角形</b>(范·阿克尔–克特拉尔三角形)用两个坐标给二元物质定位，两个坐标都来自它的两种元素的电负性 χ:</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>它的角是极端情形。左下角：铯，电负性最小的元素(${f(M.TRI.lo, 1)}),纯金属键。右下角：氟，电负性最大(${f(M.TRI.hi, 1)}),F<sub>2</sub> 中的纯共价键。在顶部，氟化铯，差值最大(${f(M.TOP[1], 1)}),离子性最强。</p>
      <p>向上走，成键的离子性增强；沿底边则从金属键过渡到共价键。各区域是逐渐过渡的：极性共价键占据中间一带。图中的线(Δχ ≈ ${f(M.ZONE.ionic, 1)} 以上为离子型)只是读图的辅助。</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "三个极端，一张图",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "给物质定位", sub: "两个电负性，一个点",
    body: `
      <p class="lede">要给一种二元化合物定位，先查出每种元素的电负性(数据手册给出一位小数),然后求它们的平均值和差值。</p>
      <p><b>例子。</b>氯化钠：χ(Na) = ${f(M.EN.Na, 1)},χ(Cl) = ${f(M.EN.Cl, 1)}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>在三角形中位置高：离子型。</p>
      <p><b>例子。</b>氯化铝：平均值 (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)},Δχ = ${f(AlCl.d, 1)}。一个金属和一个非金属，却位于极性共价带中，事实上 AlCl<sub>3</sub> 在较低温度下升华，并形成 Al<sub>2</sub>Cl<sub>6</sub> 分子：它表现为共价物质，而不是离子物质。</p>
      <table class="data">
        <tr><th>物质</th><th>平均 χ</th><th>Δχ</th><th>区域</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>对于单质，差值为 0,它位于底边上。像黄铜(${CuZn.f})这样的合金位于左下方：平均值 ${f(CuZn.avg, 2)},Δχ ${f(CuZn.d, 1)},金属型。</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "横向为平均值，纵向为差值",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "由成键决定的性质", sub: "盐为何会熔化，铜为何能导电",
    body: `
      <p class="lede">材料的性质来自它的成键和结构：是什么把它的粒子结合在一起，以及其中有没有可以自由携带电荷的东西。</p>
      <table class="data">
        <tr><th>物质</th><th>成键与结构</th><th>熔点(°C)</th><th>固态导电</th><th>液态导电</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>分子共价</b>(I<sub>2</sub>):每个分子内部的键很强，分子之间的分子间作用力很弱。熔点低，易挥发；没有离子或自由电子，所以不导电。</li>
      <li><b>离子</b>(NaCl):整个晶格中有强静电吸引。熔点高；脆。固态时离子不能移动，所以只有熔融或溶解时才导电。</li>
      <li><b>金属</b>(Cu):阳离子浸在离域电子的“海”中。固态和液态都导电；有延展性。</li>
      <li><b>共价网状</b>(SiO<sub>2</sub>):每个原子都被强共价键固定在一个巨型结构中。熔点很高，坚硬，不溶，不导电。</li></ul>
      <p>在图中，四种物质一起加热。碘最先在 ${sol('iodine').mp} °C 熔化，氯化钠在 ${sol('salt').mp} °C 熔化(它的灯泡亮了：离子现在可以自由移动),铜在 ${sol('copper').mp} °C(它的灯泡一直亮着),二氧化硅则要到 ${sol('silica').mp} °C 才熔化。</p>
      <p>材料常常这样选择：在三角形中的位置预示了一项应用所需的性质。</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "四种固体一起加热",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "合金", sub: "混合金属以改变它们的性质",
    body: `
      <p class="lede"><b>合金</b>是金属与其他金属或非金属的混合物。金属键把它结合在一起，离域电子依旧，所以它仍然导电；但它的性质与纯金属不同。</p>
      <p>在纯金属中，阳离子大小相同，排成规则的层。一个力能使一层滑过另一层而不破坏金属键：金属有延展性，但很软。</p>
      <p>合金中不同大小的原子会扭曲这些层。一层不能再顺畅地滑过下一层：同样的推力只能使它移动一点点。所以合金通常比它的主要金属<b>更硬、更强</b>。有些还更耐腐蚀，许多合金在一个温度范围内熔化，常常低于纯金属。</p>
      <table class="data">
        <tr><th>合金</th><th>组成</th><th>用途</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>加入的原子可以取代金属自己的一些原子(黄铜中锌的半径 ${M.RAD.Zn} pm 取代铜的 ${M.RAD.Cu} pm),或者，如果小得多，就嵌在它们之间的空隙中(钢中碳的 ${M.RAD.C} pm 嵌在铁原子的 ${M.RAD.Fe} pm 之间)。无论哪种，层都失去了规则性。</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "层滑动，层卡住",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "聚合物", sub: "由重复单元组成的长链",
    body: `
      <p class="lede"><b>聚合物</b>是一种非常大的分子，即大分子，由许多称为<b>单体</b>的小分子通过共价键连接而成。链中重复的部分是<b>重复单元</b>。</p>
      <p>天然聚合物包括蛋白质(由氨基酸构成)、淀粉和纤维素(由葡萄糖构成)以及 DNA。合成聚合物，即塑料，包括聚乙烯、PVC、尼龙和聚酯。</p>
      <p>一份聚合物样品是不同长度的链的混合物，所以它的相对分子质量是一个平均值。</p>
      <p><b>例子。</b>聚乙烯由乙烯 C<sub>2</sub>H<sub>4</sub> 制成,<i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}。一条 <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} 的链含有约</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>由分子间作用力彼此结合的长而缠结的链，赋予塑料有用的性质：密度低、强度高、柔韧、耐化学品和耐腐蚀，以及电绝缘。</p>
      <p>同样的稳定性也成了问题：大多数合成聚合物不可生物降解。它们在垃圾填埋场和海洋中可存在数百年，焚烧还会释放有毒气体。减少使用、再利用和回收(按树脂识别码分类)都有帮助。</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "单体连接成链",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "加成聚合物", sub: "烯烃打开它们的双键",
    body: `
      <p class="lede">带有碳–碳双键的单体可以在不失去任何原子的情况下连接起来。每个 C=C 的 π 键打开，它的电子与相邻的单体形成新的 σ 键:<b>加成聚合</b>。</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>聚合物中没有 C=C 双键：链由 C–C 单键维系，单体的每个原子仍然都在。所以重复单元与单体有相同的原子，也有相同的 <i>M</i><sub>r</sub>。</p>
      <table class="data">
        <tr><th>单体</th><th>CH<sub>2</sub>=CHX 上的取代基 X</th><th>聚合物</th><th>用途</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>在图中，三个乙烯分子(上)和三个氯乙烯分子(下)发生聚合：每个 π 键(红色)打开,C–C 键长从 ${f(1.34, 2)} Å 增大到 ${f(1.54, 2)} Å,新的键把单体连接起来。</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "乙烯聚合",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "重复单元与单体", sub: "倒着读一个聚合物",
    body: `
      <p class="lede">加成聚合物的重复单元有两个碳原子长，就是单体中以双键相连的那两个，连同它们所有的取代基。它画在括号里，与链其余部分相连的键穿过括号，并带一个下标 <i>n</i>。</p>
      <p><b>从单体到聚合物。</b>把单体的 C=C 画成水平，取代基在上方和下方。把双键变成单键，在两端各加一个向外的键，然后加上括号。</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>从聚合物到单体。</b>在主链中找出一段重复的两碳片段，连同它的取代基取出来，并把两个碳之间的双键放回去。链 –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– 来自丙烯 CH<sub>2</sub>=CHCH<sub>3</sub>。</p>
      <p><b>例子。</b>一份 PVC 样品的平均 <i>M</i><sub>r</sub> 为 ${M.PVC_MR.toLocaleString('en-US')}。氯乙烯 C<sub>2</sub>H<sub>3</sub>Cl 的 <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)},所以每条链平均含有 ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} 个重复单元。</p>
      <p>不同的取代基带来不同的性质:PVC 中的极性 C–Cl 键吸引相邻链的力比聚乙烯的链彼此吸引的力更强，所以 PVC 更硬、更刚。</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "氯乙烯聚合",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry HL", title: "缩聚物：聚酯", sub: "每形成一个链节就放出一个小分子",
    body: `
      <p class="lede">在<b>缩聚</b>中，每个带有两个官能团的单体首尾相连，每形成一个新的链节就放出一个小分子，通常是水(或来自酰氯的 HCl)。</p>
      <p>每个单体必须在<i>两端</i>都有官能团，这样链才能向两个方向继续生长。</p>
      <p><b>聚酯</b>由<b>二元羧酸</b>和<b>二元醇</b>形成。酸的 –COOH 和醇的 –OH 发生反应：酸失去它的 OH,醇失去它的 H,它们一起作为水离去，同时一个<b>酯键</b> –COO– 把单体连接起来。</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>例子。</b>用于饮料瓶和聚酯纤维的 PET,由苯-1,4-二甲酸(<i>M</i><sub>r</sub> ${f(M.TPA, 2)})和乙烷-1,2-二醇(<i>M</i><sub>r</sub> ${f(M.DIOL, 2)})制成。每个重复单元的形成要失去两个水分子:</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>与加成聚合物不同，重复单元的原子数比形成它的单体少。</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "一个酯键，以及水",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry HL", title: "聚酰胺与水解", sub: "酰胺键的形成与断裂",
    body: `
      <p class="lede"><b>聚酰胺</b>由二元羧酸和<b>二元胺</b>形成。–COOH 和 –NH<sub>2</sub> 发生反应，失去水，形成一个<b>酰胺键</b> –CONH–。</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>例子。</b>尼龙-6,6 由己二酸(<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)})和己烷-1,6-二胺(<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)})制成；两者都有六个碳原子，因此得名。它的重复单元 <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)},所以 <i>M</i><sub>r</sub> 为 ${M.NYLON_MR.toLocaleString('en-US')} 的链含有约 ${f(M.NYLON_N, 0)} 个这样的单元。</p>
      <p>一条链的 N–H 与下一条链的 C=O 之间的氢键使聚酰胺很强韧：尼龙用于绳索和织物，凯夫拉(链中带有苯环)用于防护背心。</p>
      <p>蛋白质是天然的聚酰胺：由酰胺(肽)键连接的氨基酸。淀粉和纤维素是葡萄糖的缩聚物。</p>
      <p>缩合可以逆转。<b>水解</b>,即在每个链节上加水，通常借助酸、碱或酶，把聚酯或聚酰胺分解回单体。图在每个循环的末尾演示了这一点。蛋白质就是这样被消化的，这也是缩聚物比加成聚合物更容易被分解的原因。</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "一个酰胺键的形成与水解",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "范·阿克尔–克特拉尔键型三角形。横向：两种元素电负性的平均值。纵向：它们的差值。", facts: () => [["左下角", `Cs(χ ${f(M.TRI.lo, 1)}):金属型`], ["右下角", `F(χ ${f(M.TRI.hi, 1)}):共价型`], ['top', `CsF(Δχ ${f(M.TOP[1], 1)}):离子型`]] },
  ionicZone: { text: "电负性差很大：电子发生转移，在晶格中形成离子。", facts: () => [['roughly', `Δχ 大于 ${f(M.ZONE.ionic, 1)}`]] },
  metalZone: { text: "平均值低、差值小：两种金属，或同一种金属。电子在阳离子晶格上离域。", facts: () => [['roughly', `平均值低于 ${f(M.ZONE.split, 1)},Δχ 小于 ${f(M.ZONE.cov, 1)}`]] },
  covZone: { text: "平均值高、差值小：非金属共享电子对。", facts: () => [['roughly', `平均值高于 ${f(M.ZONE.split, 1)},Δχ 小于 ${f(M.ZONE.cov, 1)}`]] },
  subs: { text: "七种物质，每种由它的两种元素定位。", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "标记当前所在的物质。", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["平均 χ", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "离子极限：阳离子和阴离子组成晶格，在各个方向上由静电吸引维系。", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "金属极限：阳离子浸在不属于任何一个原子的离域电子的“海”中。", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "共价极限：一对电子在两个相同的原子之间平均共享。", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "四个样品下面都有一块电热板，温度时升时降。", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}:${S.type}。导电时灯泡亮起。`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["熔点", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["现在能导电", yes(M.conducts(S, T))]]; } }])),
  force: { text: "对两个样品的上层施加相同的力。", facts: () => [] },
  pure: { text: "纯金属：相同的阳离子排成规则的层。受到推动时，层相互滑过，金属键重新形成：有延展性。", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "合金：另一种大小的原子(蓝色)扭曲了层，所以它们不容易相互滑过。更硬、更强。", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "一个聚合物：单体通过共价键连成一条长链。", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["已连接的单体", `${n}`], ["Mr(按聚乙烯计)", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "单体：等待连成链的小分子(这里是乙烯 CH₂=CH₂)。", facts: () => [["乙烯的 Mr", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "每个 C=C 双键中的 π 键。在加成聚合中它断开，它的电子形成单体之间的新键。", facts: s => [["剩余的 π 键", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "把每个单体与下一个连接起来的新的 C–C σ 键。", facts: () => [["C–C 键长", "1.54 Å"], ["C=C 键长", "1.34 Å"]] },
  repeat: { text: "重复单元：一个单体的两个碳及其取代基，放在括号里，与链相连的键穿过括号。", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "乙烯聚合成聚乙烯。", facts: () => [["单体 Mr", f(M.M_ETHENE, 2)], ["重复单元 Mr", f(M.M_ETHENE, 2)]] },
  pvc: { text: "氯乙烯(vinyl chloride)聚合成 PVC。", facts: () => [["单体 Mr", f(M.M_VC, 2)], ["重复单元 Mr", f(M.M_VC, 2)]] },
  water: { text: "酸的 OH 和醇或胺的一个 H 一起作为一个水分子离去：一次缩合。", facts: s => [["放出的水", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "尚未"], ["水的 Mr", f(M.M_WATER, 2)]] },
  links: { text: "缩合形成的链节：聚酯中是酯键 –COO–,聚酰胺中是酰胺键 –CONH–。水解会再次把它们断开。", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "未形成"]] },
  ester: { text: "一个二元羧酸(灰色)和一个二元醇(白色)形成一个酯键。", facts: () => [["PET 重复单元 Mr", f(M.PET_UNIT, 2)]] },
  amide: { text: "一个二元羧酸(灰色)和一个二元胺(白色)形成一个酰胺键。", facts: () => [["尼龙-6,6 重复单元 Mr", f(M.NYLON_UNIT, 2)]] },
};

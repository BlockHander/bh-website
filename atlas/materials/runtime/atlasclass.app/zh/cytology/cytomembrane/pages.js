// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "生物膜与膜电位", sub: "脂双层、离子梯度与能斯特方程",
    body: `
      <p class="lede">每个细胞都包裹在一层两个分子厚的脂质薄膜里。它把内部留在里面,让合适的东西通过,并在自己两侧保持一个电压,为细胞的许多活动提供动力。</p>
      <p>本章一步步搭建细胞膜:脂质及其运动方式、嵌在脂质中的蛋白质、制造钠和钾梯度的泵,以及把这些梯度变成每个动物细胞静息电位的电化学。</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "一小片脂双层",
  },
  {
    kicker: '2.1', title: "脂双层", sub: "二维的流体",
    body: `
      <p class="lede">磷脂是<b>两亲性</b>的:一个亲水的头部和两条疏水的脂肪酸尾部。在水中,它们无需任何帮助就能自发组装成约 ${M.BI.thick} nm 厚的双层,尾部藏在中间。</p>
      <p>两层小叶并不相同。在质膜中:</p>
      <table class="data">
        <tr><th>脂质</th><th>位置</th><th>说明</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>这种不对称由翻转酶(flippase)维持,它们把特定的脂质转移到另一侧。当细胞通过凋亡死亡时,磷脂酰丝氨酸会出现在外表面,这个信号告诉巨噬细胞来吞掉它。糖脂只出现在外层小叶中。</p>
      <p>在同一层小叶内,脂质可以自由运动:一个磷脂每秒钟大约与邻居交换位置 10<sup>7</sup> 次。它的侧向扩散系数约为 <i>D</i> = ${M.BI.D} µm²/s,在二维中,经过时间 <i>t</i> 后漫游的典型距离为</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>所以它大约需要 ${M.CELL_CROSS} s 才能漫游过一个 20 µm 的细胞。从一层小叶转到另一层(翻转)很少发生:没有翻转酶时,大多数磷脂一个月还不到一次,因为极性的头部必须穿过油性的核心。</p>
      <p>流动性取决于尾部。较短的尾部和<i>顺式</i>双键(折弯)使双层保持流动;长而饱和的尾部排列紧密,使它变硬。胆固醇在动物质膜中每个磷脂约对应一个分子,它填补空隙,使双层更不易变形、通透性更低。</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "一个脂质在它的小叶中游动",
  },
  {
    kicker: '2.2', title: "膜蛋白", sub: "蛋白质如何嵌在双层中",
    body: `
      <p class="lede">脂质构成屏障;蛋白质做工作:运输、信号传递、锚定。按质量计,质膜大约一半是蛋白质。</p>
      <p><b>整合</b>(跨膜)蛋白穿过双层。它们的跨膜部分必须把极性的主链藏起来,不让它接触油性的核心,办法有两种。<b>α 螺旋</b>让自己的主链形成氢键;每个残基沿轴线增加 ${M.HELIX.rise} nm,所以要跨过 ${M.HELIX.core} nm 的疏水核心,它需要</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>个以疏水为主的残基。蛋白质可以只穿膜一次(单次跨膜,如许多受体),也可以穿膜多次(多次跨膜:例如 G 蛋白偶联受体的七条螺旋)。<b>β 桶</b>把 β 链卷成圆筒,如细菌外膜和线粒体外膜中的孔蛋白。</p>
      <p><b>疏水性曲线</b>只凭序列就能找出螺旋:在约 ${M.HYD.window} 个残基的窗口内取每个残基疏水性的平均值,寻找超过阈值的片段(在 Kyte–Doolittle 标度上约为 ${M.HYD.threshold})。图中的蛋白质是编造的例子,它有一个这样的片段,所以大概是单次跨膜的。</p>
      <p><b>外周</b>蛋白结合在表面或其他蛋白质上,用盐溶液洗涤就会脱落;<b>脂锚定</b>蛋白则挂在脂肪酸或 GPI 锚上。整合蛋白需要去污剂,去污剂会取代脂质围绕在疏水片段周围。质膜的外表面覆盖着蛋白质和脂质上的糖,即糖萼。</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "嵌在膜中的四种方式",
  },
  {
    kicker: '2.3', title: "离子梯度", sub: "Na⁺/K⁺ 泵",
    body: `
      <p class="lede">细胞内外是不同的溶液。哺乳动物的典型浓度:</p>
      <table class="data">
        <tr><th>离子</th><th>细胞外</th><th>细胞内</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>钠和钾的梯度由 <b>Na⁺/K⁺ 泵</b>(Na⁺/K⁺-ATP 酶)制造,它是一种 <b>P 型泵</b>:它用 ATP 使自身磷酸化,磷酸基团改变其结合位点朝向的一侧。每个循环:</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>每泵出 3 个电荷,只泵入 2 个,所以泵本身就产生一个小电流:它是<b>生电的</b>,每个循环有 ${M.NET_CHARGE} 个正电荷离开。它消耗典型动物细胞 ${M.PUMP.share} 的 ATP,在神经细胞中更多。哇巴因和地高辛能阻断它。</p>
      <p>这些梯度是储存的能量。涌回细胞内的 Na⁺ 驱动<b>偶联转运体</b>:肠道内壁的 Na⁺–葡萄糖同向转运体逆着葡萄糖自身的梯度把它运进来,Na⁺–Ca²⁺ 交换体把 Ca²⁺ 推出去。钙自己的泵使细胞内的钙保持在比外面低 10,000 倍的水平,因此少量 Ca²⁺ 流入就可以作为信号。</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "工作中的 Na⁺/K⁺ 泵",
  },
  {
    kicker: '2.4', title: "能斯特电位", sub: "当梯度和电压相互平衡时",
    body: `
      <p class="lede">假设一层膜只对 K⁺ 通透。K⁺ 顺着梯度漏出去,带走正电荷,膜内变负,直到电压把 K⁺ 拉回来的力与梯度把它推出去的力一样大。</p>
      <p>这种平衡就是该离子的<b>平衡电位</b>,由能斯特方程给出(膜内相对于膜外):</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>对于 2.3 中的浓度:</p>
      <table class="data">
        <tr><th>离子</th><th><i>z</i></th><th>外/内</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>建立这个电压只需要很少的离子。膜是一个约 ${M.CAP * 1e6} µF/cm² 的电容器;对于一个直径 20 µm、处于 −70 mV 的细胞,被分开的电荷约为 ${f(M.IONS_MOVED / 1e6)} 百万个离子,而细胞内大约有 ${f(M.K_HELD / 1e11)} × 10<sup>11</sup> 个 K⁺:每 100,000 个中约有 ${f(M.IONS_MOVED / M.K_HELD * 1e5)} 个。浓度没有可测量的变化。</p>
      <p>在图中,膜外 K⁺ 浓度从与膜内相等降到膜内的百分之一:每降低十倍,<i>E</i><sub>K</sub> 就移动 ${f(M.SLOPE)} mV。</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "E_K 与 K⁺ 浓度比的关系",
  },
  {
    kicker: '2.5', title: "静息电位", sub: "戈德曼方程",
    body: `
      <p class="lede">真实的膜会漏过不止一种离子,所以它的电压落在它们的平衡电位之间,最接近它最通透的那种离子的平衡电位。</p>
      <p><b>戈德曼–霍奇金–卡茨方程</b>按通透性 <i>P</i> 给每种离子加权(阴离子的膜内外要对调):</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>静息时,K⁺ 漏通道占主导:<i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}。用 2.3 中的浓度,</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>接近 <i>E</i><sub>K</sub>(${f(M.EK, 0)} mV),但被 Na⁺ 的漏入向上拉了一点。图中让 <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub> 从百分之一变到一百:电压从接近 <i>E</i><sub>K</sub> 爬升到接近 <i>E</i><sub>Na</sub>。动作电位就是这么回事:电压门控 Na⁺ 通道打开,<i>P</i><sub>Na</sub> 跃升到约 <i>P</i><sub>K</sub> 的 20 倍,膜电位摆动到约 ${f(M.VPEAK, 0)} mV,然后 K⁺ 通道把它拉回来。</p>
      <p>泵并不直接产生静息电位(它的生电贡献只有几毫伏)。它维持着那些梯度,漏通道再把梯度转变成电压。</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "电压与通透性的关系",
  },
  {
    kicker: '2.6', title: "离子通道", sub: "有门控的孔道,一次一个",
    body: `
      <p class="lede">通道是一个充满水的孔道,开放时让一种离子快速通过。通道随机地开开合合,但开的概率由它的<b>门控</b>决定。</p>
      <table class="data">
        <tr><th>门控方式</th><th>例子</th></tr>
        <tr><td>电压</td><td>动作电位的 Na⁺ 和 K⁺ 通道</td></tr>
        <tr><td>配体</td><td>肌肉的乙酰胆碱受体</td></tr>
        <tr><td>牵张</td><td>耳中毛细胞的通道,触觉的通道(Piezo)</td></tr>
      </table>
      <p>K⁺ 通道的<b>选择性过滤器</b>是一圈主链羰基氧,间距恰好能替代 K⁺ 进入时失去的水分子。较小的 Na⁺ 与它们配合得很差,被挡在外面,所以这个通道通过 K⁺ 的能力比通过 Na⁺ 强约 10,000 倍(罗德里克·麦金农,2003 年诺贝尔化学奖)。</p>
      <p><b>膜片钳</b>(欧文·内尔和贝特·萨克曼,1991 年诺贝尔奖)把一根玻璃微管密封在含有单个通道的一小片膜上,并记录它的电流:在零和某个固定大小之间跳变。大小遵循欧姆定律,与驱动力 <i>V</i> − <i>E</i> 成正比。一个电导为 ${M.CH.g * 1e12} pS 的 K⁺ 通道,钳制在 ${M.CH.V * 1000} mV:</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>相当于每秒约 ${f(M.PER_S / 1e6)} 百万个 K⁺ 离子(<i>i</i>/<i>e</i>)。在图中假设的记录里,通道有 ${f(M.P_OPEN * 100, 0)}% 的时间处于开放;一个细胞的电流是成千上万个这样的通道加起来的结果。</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "一个通道,一个电流",
  },
];

export const PLATES = {
  bilayer: { text: "头部在两侧朝向水;尾部在中间相遇。脂质在每层小叶内抖动并交换位置。", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "没有翻转酶时很少发生"]] },
  wanderer: { text: "一个红色的磷脂在外层小叶中扩散,一个蓝色的在内层小叶中。两者都不换层。", facts: () => [['D', `${M.BI.D} µm²/s`], ["1 s 内", `≈ ${M.RMS_1S} µm`], ["穿过 20 µm", `≈ ${M.CELL_CROSS} s`]] },
  single: { text: "一条以疏水残基为主的 α 螺旋穿过双层一次。", facts: () => [["跨膜所需残基数", `≈ ${M.RESIDUES}`], ["每个残基的上升高度", `${M.HELIX.rise} nm`]] },
  multi: { text: "七条螺旋成束,像 G 蛋白偶联受体;环交替地连接在两个面上。", facts: () => [['crossings', '7']] },
  betabarrel: { text: "β 链并排形成氢键,卷成桶状;朝外的残基是疏水的。", facts: () => [["见于", "外膜的孔蛋白"]] },
  periph: { text: "被其他蛋白质或脂质头部基团固定在胞质一侧;盐溶液洗涤可使它脱落。", facts: () => [["穿过双层", 'no']] },
  hydropathy: { text: "在滑动窗口上平均的疏水性;超过阈值的片段很可能是跨膜螺旋。这个蛋白质是假设的。", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "一个循环:3 个 Na⁺ 在内侧结合,ATP 使泵磷酸化,泵转向外侧并释放它们,2 个 K⁺ 结合,磷酸基团离开,泵转回来。", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["每个循环净泵出的电荷", `+${M.NET_CHARGE}`]] },
  gradients: { text: "结果:Na⁺(红色)集中在膜外,K⁺(蓝色)集中在膜内。", facts: () => [['Na⁺', `外 ${M.IONS['Na⁺'].out},内 ${M.IONS['Na⁺'].in}(mM)`], ['K⁺', `外 ${M.IONS['K⁺'].out},内 ${M.IONS['K⁺'].in}(mM)`]] },
  nernstLine: { text: "恰好平衡 K⁺ 梯度的电压:在体温下,浓度比每变化十倍为 61.5 mV。", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "一层只让 K⁺ 通过的膜,膜内 K⁺ 为 140 mM,膜外较低。", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "K⁺ 和 Na⁺ 各自达到平衡时的电位。", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "随 P_Na/P_K 变化的戈德曼电压:K⁺ 占主导时接近 E_K,Na⁺ 占主导时接近 E_Na。", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["静止", `${f(M.VREST)} mV`]]; } },
  channel: { text: "四个亚基围成一个中央孔道;下方的门随机地开合。", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "随时间变化的单个通道的电流:开放时约 1 pA,关闭时为零。", facts: () => [["开放电流", `${f(M.I1 * 1e12, 2)} pA`], ["每秒离子数", `${f(M.PER_S / 1e6)} million`], ['open', `${f(M.P_OPEN * 100, 0)}% 的时间`]] },
};

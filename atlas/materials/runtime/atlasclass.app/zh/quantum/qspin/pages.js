// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "第 7 章", title: "自旋与纠缠", sub: "没有转动的角动量，以及没有信号的关联",
    body: `
      <p class="lede">1922 年，奥托·施特恩和瓦尔特·盖拉赫让银原子穿过一块磁场自下而上增强的磁铁。在各种倾角上的微小指南针应该被拉成一条线。可是原子落在了两个点上，中间什么也没有。</p>
      <p>这两个点就是电子的<b>自旋</b>：它是一种角动量，却并不是任何东西在转动，沿任何一条轴它都只可能是 +ħ/2 或 −ħ/2。它只用两个数就能描述，所以是最简单的量子系统，也就是一个<b>量子比特</b>。</p>
      <p>本章沿着自旋一路讲下去：从斯特恩–盖拉赫实验，到它的数学（旋量、泡利矩阵、布洛赫球），到它在磁场中的行为，到粒子全同时会发生什么（泡利不相容原理），最后到共享同一个态的两个自旋：<b>纠缠</b>，以及贝尔的证明：没有任何定域理论能复制它。</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "两个点，而不是一片模糊",
  },
  {
    kicker: '7.1', title: "斯特恩–盖拉赫实验", sub: "只有向上或向下的磁矩",
    body: `
      <p class="lede">磁矩 μ 处在随高度变化的磁场中，会受到沿梯度方向的力：</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>银原子有 47 个电子；其中 46 个两两配对，最后一个处在 s 态（ℓ = 0），所以原子的磁矩就是那个电子的自旋磁矩，μ<sub><i>z</i></sub> = ±μ<sub>B</sub>，其中 μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T 就是<b>玻尔磁子</b>。</p>
      <p><b>例。</b>取梯度 10 T/cm（${M.AG.G} T/m），原子速度 ${M.AG.v} m/s，磁铁长 ${M.AG.L * 100} cm。力为 μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N。一个银原子（108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg）以 ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> 的加速度运动 <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs：</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>各偏向一边：两个点相距约四分之一毫米，这就是这个实验如此难做的原因。（图中夸大了分开的距离。）</p>
      <p>施特恩和盖拉赫把这个结果当作玻尔轨道“空间量子化”的证明。正确的解读出现在 1925 年，当时塞缪尔·古德斯米特和乔治·乌伦贝克提出，电子本身带有角动量 ħ/2：这就是<b>自旋</b>，量子数 <i>s</i> = ½，所以 <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ，其中 <i>m<sub>s</sub></i> = ±½，且 |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ。</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "向上或向下，绝没有中间",
  },
  {
    kicker: '7.2', title: "旋量与泡利矩阵", sub: "一个自旋用两个数表示",
    body: `
      <p class="lede">自旋 ½ 的态是一个<b>旋量</b>：两个复振幅，分别对应沿 <i>z</i> 轴向上和向下。</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>自旋分量为 <b>S</b> = (ħ/2)<b>σ</b>，其中是沃尔夫冈·泡利的矩阵（1927 年）：</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>每个矩阵的本征值都是 ±1，所以每个分量测得的都是 ±ħ/2。它们不对易（[<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>），所以没有哪个自旋同时具有确定的 <i>S<sub>x</sub></i> 和 <i>S<sub>z</sub></i>。<i>S<sub>x</sub></i> 的本征态是</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>图中把三个磁铁串联起来。第一个只保留沿 <i>z</i> 轴向上的自旋（一半原子）。第二个沿 <i>x</i> 轴，把它们按 50/50 分开，并保留 +<i>x</i> 的（四分之一）。如果原子仍然“记得”自己沿 <i>z</i> 轴向上，第三个磁铁就会把它们全部送向上。可它又把它们均匀地分开了，各占八分之一：测量 <i>S<sub>x</sub></i> 抹去了 <i>S<sub>z</sub></i> 的值，正如对易子所说的那样。</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "测量 x 会抹去 z",
  },
  {
    kicker: '7.3', title: "磁场中的自旋", sub: "布洛赫球与拉莫尔进动",
    body: `
      <p class="lede">除去一个整体相位，每个旋量都可以用两个角写出：</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>所以每个态都是球面上的一个点，这个球叫<b>布洛赫球</b>，该态就是沿 (θ, φ) 方向的自旋向上。沿 <i>z</i> 轴的向上和向下是相对的两极；±<i>x</i> 在赤道上。图中的自旋倾斜了 θ = ${M.BLOCH.th}°，所以沿 <i>z</i> 轴的测量以概率 cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)} 得到向上。</p>
      <p>在沿 <i>z</i> 轴的磁场 <b>B</b> 中，能量为 <i>H</i> = −γ<b>B</b>·<b>S</b>，自旋会<b>进动</b>：φ 匀速转动而 θ 保持不变，频率为拉莫尔频率</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>分别适用于电子和质子（指大小；电子转向相反）。向上和向下的概率始终不变；变化的只是它们之间的相位。这就是磁共振：医院里 1.5 T 的 MRI 扫描仪驱动水中的质子，频率为 ${(M.MRI[0] / 1e6).toFixed(1)} MHz，3 T 时为 ${(M.MRI[1] / 1e6).toFixed(1)} MHz。</p>
      <p>完整转一圈 360°，χ 变成 −χ：旋量需要转 720° 才回到自身。这个符号对单个自旋是看不见的，但会在干涉中显现出来，1975 年用中子测到了它。</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "自旋绕 B 进动",
  },
  {
    kicker: '7.4', title: "两个自旋与全同粒子", sub: "单态、三重态与不相容原理",
    body: `
      <p class="lede">两个自旋 ½ 的粒子有四个态。合起来，它们构成总自旋 <i>S</i> = 1 的<b>三重态</b>，交换两个粒子时对称，以及 <i>S</i> = 0 的<b>单态</b>，反对称：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>全同粒子即使在原则上也无法区分，所以交换它们只能让态改变一个符号。自旋为整数的粒子（光子、氦-4 原子）是<b>玻色子</b>：对称。自旋为半整数的粒子（电子、质子、中子）是<b>费米子</b>：反对称。对于盒中的两个粒子，一个处在态 1，一个处在态 2：</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>反对称的那个在 <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> 处处为零（图中的对角线）：费米子绝不会在相同的自旋态下出现在同一位置，而如果两个都处于同一个态，ψ 就会完全为零。这就是<b>泡利不相容原理</b>（1925 年），它造就了元素周期表，并使物质不致坍塌。玻色子则相反，会聚在一起。</p>
      <p><b>例。</b>对于可区分的粒子，两个都在盒子左半边的概率是 ¼。重叠积分 ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)}，对玻色子，概率为 ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)}，对自旋相同的费米子则为 ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)}：相当于一种吸引和一种排斥，却根本没有任何力。</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "费米子避开对角线",
  },
  {
    kicker: '7.5', title: "纠缠与贝尔定理", sub: "没有任何定域理论能匹敌的关联",
    body: `
      <p class="lede">把单态的两个自旋朝相反方向送出。它们都没有各自的自旋方向；只有这一对才有一个态。沿同一条轴测量时，两者总是不一致。当两条轴夹角为 θ 时：</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>每个人单独看到的都是随机的 50/50 序列，无论对方怎么做，所以无法传递任何消息。但事后对照两份记录，会发现它们是相关的。爱因斯坦、波多尔斯基和罗森（1935 年）因此论证，结果一定是由理论中遗漏的“隐变量”预先确定的。</p>
      <p>约翰·贝尔（1964 年）表明这是可以检验的。任何定域隐变量理论都服从 <b>CHSH 不等式</b>（1969 年），两侧各有两种设置：</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>量子力学取 <i>a</i> = 0°、<i>a</i>′ = 90°、<i>b</i> = 45°、<i>b</i>′ = 135°，给出四个大小为 1/√2 的关联，从而</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>在图中，红色曲线除了在 0°、90° 和 180° 处之外，处处偏离一个简单定域模型所能做到的最好结果（蓝色，一条直线）。实验站在量子力学一边：弗里德曼和克劳泽（1972 年）、阿兰·阿斯佩的小组（1982 年，在光子飞行途中切换设置），以及 2015 年的三次无漏洞检验（代尔夫特、维也纳、NIST）。阿斯佩、约翰·克劳泽和安东·蔡林格共同获得了 2022 年诺贝尔奖。（对光子来说角度要减半：相距 22.5° 的偏振片相当于 45°。）</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "量子力学胜过任何定域模型",
  },
];

export const PLATES = {
  oven: { text: "一个炽热的银炉，以及一条把原子整形成细束的狭缝。", facts: () => [['atom', "银，108 u"]] },
  magnet: { text: "一个尖的磁极对着一个带槽的磁极：靠近尖边的磁场强得多，所以磁场随高度变化。", facts: () => [["梯度（示例）", "10 T/cm"]] },
  screen: { text: "原子落在上面的玻璃板。", facts: () => [] },
  classical: { text: "经典物理的预言：磁矩有各种倾角，从上到下偏转量各不相同。", facts: () => [] },
  atoms: { text: "飞行中的银原子。每个原子被推向上或向下的量相同，是随机的。", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "它们落下的位置：两个点，自旋向上和自旋向下，各占一半原子。", facts: () => [["Sz", '±ħ/2'], ["分开的距离（示例）", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "三个斯特恩–盖拉赫磁铁：沿 z，沿 x，再沿 z。", facts: () => [] },
  blocks: { text: "束阻挡器：第一个磁铁的向下束和第二个磁铁的 −x 束被挡掉。", facts: () => [] },
  detectors: { text: "最后一个磁铁之后的计数器：沿 z 向上和向下，相等。", facts: () => [['each', "⅛ 的原子"]] },
  beams: { text: "随着原子被挡掉，束越来越细：1、½、¼，然后是 ⅛ 和 ⅛。", facts: () => [["z 之后", '½'], ["x 之后", '¼'], ["z 之后", '⅛ + ⅛']] },
  seqatoms: { text: "原子。那些先沿 z 向上、再沿 +x 的原子，从最后一个磁铁出来时沿 z 随机地向上或向下。", facts: () => [["最后向上的概率 P", '0.5']] },
  sphere: { text: "布洛赫球：每个点代表“沿该方向的自旋向上”这个态。相对的两点是相反的自旋。", facts: () => [] },
  bfield: { text: "沿 z 轴的磁场。", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "自旋的路径：倾角固定的一个圆。转动时向上和向下的概率保持不变。", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "自旋在球面上的方向，以拉莫尔频率绕 B 进动。", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "对称态下在 x₁ 和 x₂ 处找到两个粒子的概率：沿对角线最高，那里它们在一起。", facts: () => [["都在左半边", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "反对称态的同一幅图：沿对角线处处为零。自旋相同的全同费米子绝不会在同一位置。", facts: () => [["都在左半边", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "直线 x₁ = x₂，以及在每个曲面上沿它滑动的一个点。", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "一个处于单态的自旋对的源：总自旋为零，所以沿任何共同的轴它们都相反。", facts: () => [] },
  alice: { text: "爱丽丝的分析器，固定沿 z 轴。她单独的结果是随机的 50/50 序列。", facts: () => [['a', '0°']] },
  bob: { text: "鲍勃的分析器，从 0° 摆到 180° 再摆回来。他单独的结果也是 50/50。", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "一次一对。每个结果（红色 +，蓝色 −）都是随机的；比较起来，它们以概率 sin²(θ/2) 一致。", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "量子关联 E(θ) = −cos θ，并标出当前的角度。", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "一个简单的定域模型，每个粒子带着指令：一条直线。贝尔定理说，没有任何定域模型能达到 2√2。", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["CHSH 界限", '2']] } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const ORB_CAM = { target: [ST.orbitals - 0.4, -0.1, 0], az: 0, el: 8, dist: 42 };
const LEV_CAM = { target: [ST.levels - 0.5, 0.1, 0], az: 0, el: 4, dist: 31 };
const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));

export const PAGES = [
  {
    kicker: "第 6 章", title: "氢原子", sub: "一个质子，一个电子，精确求解",
    body: `
      <p class="lede">氢是量子力学能精确求解的唯一原子。1926 年，埃尔温·薛定谔把质子的库仑吸引力放进他的新方程，结果得到了玻尔的能级，而且不需要玻尔那些人为设定的轨道，同时还得到了各个态的形状，即<b>轨道</b>。</p>
      <p>图中把其中三个画成点云：每个点都是电子可能被找到的一个位置，按 |ψ|<sup>2</sup> 随机抽取。1s 基态是一个球，2p 有两个瓣，3d<sub><i>z</i>²</sub> 有两个瓣和一个环。每个都绕自己的轴缓缓转动，提醒你它们是三维的。</p>
      <p>每个态由三个整数确定：<i>n</i>（能量和大小）、ℓ（角动量和形状）以及 <i>m</i>（取向）。本章找出它们从何而来，以及它们解释了什么：氢的光谱和元素周期表的排布。</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "同一个电子的三个态",
  },
  {
    kicker: '6.1', title: "中心势", sub: "把 r 与角度分离",
    body: `
      <p class="lede">电子受到质子的库仑吸引，它只取决于距离 <i>r</i>：</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p>对于任何只取决于 <i>r</i> 的势能，球坐标下的薛定谔方程可以分离变量。每一个定态都是径向部分乘以角向部分：</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>角向部分即<b>球谐函数</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>，对每一种中心势都相同（6.2）。只有径向方程与 <i>V</i> 有关。令 <i>u</i> = <i>rR</i>，它就成为一个一维问题，如同第 3 章的那些问题，只是处在一个<b>有效势</b>中：</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>多出来的一项是<b>离心势垒</b>：角动量越大，它把电子推离原子核的力就越强。解这个方程就得到基态，以及原子的自然长度，即<b>玻尔半径</b>：</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>严格说来，质子也在运动。用<b>约化质量</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) 代替 <i>m</i><sub>e</sub>，会使每个能量降低一个因子 ${M.MU_RED.toFixed(5)}。本章的每一个数值都包含了这一修正。</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "基态，1s",
  },
  {
    kicker: '6.2', title: "动量矩", sub: "L² 和一个分量，绝不是三个分量",
    body: `
      <p class="lede">角动量 <b>L</b> = <b>r</b> × <b>p</b> 变成三个互不对易的算符：[<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>，按循环顺序同理。所以没有任何态的 <b>L</b> 矢量是确定的。可以同时确定的是它的长度和一个分量，按惯例取 <i>L<sub>z</sub></i>：</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>其中 ℓ = 0, 1, 2, …，<i>m</i> = −ℓ, …, ℓ：共 2ℓ + 1 个值。图中画的是 ℓ = 2。长度为 √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ，但 <i>L<sub>z</sub></i> 只能是 2ħ、ħ、0、−ħ 或 −2ħ。所以 <b>L</b> 落在五个锥面之一上，与 <i>z</i> 轴成确定的夹角，而它的 <i>x</i> 和 <i>y</i> 分量是不确定的（画成 <b>L</b> 绕锥面转动）。</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p>即使 <i>m</i> = ℓ，<b>L</b> 也偏离轴 ${M.CONES[0].deg.toFixed(1)}°：如果它沿 <i>z</i> 轴，就会同时确定 <i>L<sub>x</sub></i> 和 <i>L<sub>y</sub></i> 都为零，而对易关系不允许这样。ℓ = 0, 1, 2, 3 对应的字母 s、p、d、f，来自 19 世纪对谱线的描述：sharp（锐线）、principal（主线）、diffuse（漫线）、fundamental（基线）。</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "ℓ = 2 的五个锥面",
  },
  {
    kicker: '6.3', title: "能级与光谱", sub: "Eₙ = −13.6 eV/n²",
    body: `
      <p class="lede">径向方程只有在下面的情形才有可归一化的解：</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>其中 ℓ 取 0 到 <i>n</i> − 1。能量只取决于 <i>n</i>，所以第 <i>n</i> 能级有 <i>n</i><sup>2</sup> 个态（计入自旋则为 2<i>n</i><sup>2</sup>）。取约化质量，<i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV，这就是氢的电离能的实测值。图中，各能级按 ℓ 排成一列一列。</p>
      <p>能级之间的一次跃迁发射或吸收一个光子，光子带走能量差，由此得到<b>里德伯公式</b>（1888 年由谱线总结得出）：</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p>跃迁到 <i>n</i> = 1 的是紫外的<b>莱曼</b>线系，到 <i>n</i> = 2 的是可见光的<b>巴耳末</b>线系（Hα ${nm(M.H_A)} nm，红色；Hβ ${nm(M.H_B)} nm），到 <i>n</i> = 3 的是红外的<b>帕邢</b>线系。（这里的波长是真空中的；在空气中 Hα 为 656.3 nm。）</p>
      <p>并非每一种跃迁都会发生。一个光子带走一个单位的角动量，所以在通常的（电偶极）跃迁中，ℓ 恰好改变一：<b>Δℓ = ±1</b>。图中跟踪的是一个电子：一个 ${nm(M.ABS_41)} nm 的紫外光子把它从 1s 提升到 4p；它落到 3d（${nm(M.PA_A)} nm，帕邢 α），再到 2p（${nm(M.H_A)} nm，Hα），最后到 1s（${nm(M.LY_A)} nm，莱曼 α）。2s 态下面没有 ℓ 相差一的更低的态，所以它的寿命约为 0.12 s，比 2p（1.6 ns）长约 80 百万倍。</p>
      <p>更精细的效应会使这些能级略微分裂：相对论效应和自旋–轨道耦合（即<b>精细结构</b>，大小约为能量的 α<sup>2</sup> ≈ 5 × 10<sup>−5</sup>，其中 α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)}），以及质子的磁性，它使 1s 产生 5.9 × 10<sup>−6</sup> eV 的分裂，给出波长 21 cm 的射电谱线，天文学家用它绘制整个银河系中的氢分布。</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "一个光子升上去，三个光子降下来",
  },
  {
    kicker: '6.4', title: "径向波函数", sub: "电子离核有多远",
    body: `
      <p class="lede">在任意方向上，在 <i>r</i> 到 <i>r</i> + <i>dr</i> 之间找到电子的概率，就是径向概率密度，它把每个球壳的面积也计入了：</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>对于 1s，它的峰值在 <i>r</i> = <i>a</i><sub>0</sub>，即玻尔半径，但由于拖着一条长尾巴，它的平均值更靠外：</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>阴影部分的面积是在 <i>r</i> 之内找到电子的概率。在一个玻尔半径之内，它是 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}：电子在外面的时候比在里面更多。</p>
      <p>每个 <i>R</i><sub><i>n</i>ℓ</sub> 有 <i>n</i> − ℓ − 1 个<b>径向节点</b>，即电子永远不会出现的球面：2s 有一个，位于 <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>。ℓ = <i>n</i> − 1 的态没有径向节点，其峰值在 <i>n</i><sup>2</sup><i>a</i><sub>0</sub>（2p 为 4<i>a</i><sub>0</sub>，3d 为 9<i>a</i><sub>0</sub>）：这正是玻尔轨道的半径，成了最可能出现的距离。原子按 <i>n</i><sup>2</sup> 增大：在 <i>n</i> = 100 的态中，氢原子的直径约为一微米。</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "最可能在 a₀，平均为 1.5 a₀",
  },
  {
    kicker: '6.5', title: "轨道与量子数", sub: "n、ℓ、m：化学中的形状",
    body: `
      <p class="lede">轨道就是画在空间中的 |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup>。它的形状来自 <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>，大小来自 <i>R</i><sub><i>n</i>ℓ</sub>。</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>s 态是球形的。2p<sub><i>z</i></sub> 在 θ = 90° 的平面上为零：有沿 <i>z</i> 轴的两个瓣。3d<sub><i>z</i>²</sub> 在 θ = 54.7° 和 125.3° 的两个锥面上为零，那里 3 cos<sup>2</sup>θ = 1：有两个瓣和一个环。每个轨道有 ℓ 个角向节面（平面或锥面）和 <i>n</i> − ℓ − 1 个径向节面，合计 <i>n</i> − 1 个。</p>
      <p>图中每团电子云各有 ${M.CLOUD_N} 个点，按这些密度随机抽取，比例尺各不相同（见标尺）。<i>m</i> = ±1 的态是绕 <i>z</i> 轴的环；化学家把它们成对相加，得到实的 p<sub><i>x</i></sub> 和 p<sub><i>y</i></sub> 轨道，即 p<sub><i>z</i></sub> 沿其他轴的复制。</p>
      <p>在电子更多的原子中，这些标记仍然适用，只是能量现在也与 ℓ 有关。再加上电子的自旋（<i>m<sub>s</sub></i> = ±½，第 7 章）和任何两个电子不能四个量子数全部相同的规则，各个电子层可容纳 2、8、18、32 个电子：这就是元素周期表的各行。</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "两个瓣和一个环：3d",
  },
];

export const PLATES = {
  nuclei: { text: "质子、z 轴，以及每团电子云的比例尺。在这个尺度下，质子小得根本看不见。", facts: () => [["质子半径", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "1s 基态：一团球形的电子云，在质子处最密。", facts: () => [["n、ℓ、m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "m = 0 的 2p 态（2p_z）：沿 z 轴的两个瓣，两瓣之间的平面上什么也没有。", facts: () => [["n、ℓ、m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "m = 0 的 3d 态（3d_z²）：沿 z 轴的两个瓣和中间的一个环，被两个零点锥面隔开。", facts: () => [["n、ℓ、m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "z 轴：L 的分量在此方向上是确定的。", facts: () => [] },
  cones: { text: "对于 ℓ = 2，L 只能落在五个锥面之一上，每个 m 对应一个。每个锥面的母线长度相同，都是 √6 ħ。", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "角动量矢量：它的长度和 z 分量是确定的，x 和 y 分量不确定，画成绕锥面的转动。", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["与 z 轴的夹角", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "z 分量 Lz = mħ，是 ħ 的整数倍。", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "能级，按 ℓ（s、p、d、f）排成一列一列。在氢原子中，能量只取决于 n。", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0：高于它，电子就不再被束缚。", facts: () => [["电离能", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "电子跃迁 1s → 4p → 3d → 2p → 1s：每一步 ℓ 都改变一。", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "光子：蓝色是吸收的，红色是发射的。每个光子带走的恰好是两个能级之间的能量，所以它的波长是 λ = hc/ΔE。", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "1s 的 P(r)：只有一个峰，位于 a₀。", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "2s 的 P(r)：里面有一个小隆起，在 2a₀ 处有一个节点，然后是主峰。", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "2p 的 P(r)：一个峰，位于 4a₀，没有节点。", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "3d 的 P(r)：一个峰，位于 9a₀，没有节点。", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "阴影部分：在比 r 更近处找到 1s 电子的概率。", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "1s 最可能的距离（虚线，a₀）和平均距离（实线，1.5a₀）。", facts: () => [["最可能", "1 a₀"], ['average', "1.5 a₀"]] },
};

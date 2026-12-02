// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: "第 3 章", title: "相对论能量", sub: "动量、E = mc² 与粒子反应",
    body: `
      <p class="lede">如果空间和时间在不同参考系之间会变,那么动量和能量也必须随之改变,否则动量守恒在一个参考系中成立,在另一个参考系中就会失效。这种修正在日常速度下很小,在接近 <i>c</i> 时则十分巨大。</p>
      <p>它的核心就是图中的那个直角三角形。一条直角边是粒子的静能 <i>mc</i><sup>2</sup>,它永远不变。另一条是它的动量乘以 <i>c</i>,随着粒子加速而增大。斜边是它的总能量 <i>E</i>。没有质量的光子,则是被压扁的三角形:<i>E</i> = <i>pc</i>。</p>
      <p>由此可以得到:锁在质量中的能量,原子核等束缚系统所亏损的质量,以及每一次粒子衰变和碰撞中的能量与动量核算。</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "相对论动量", sub: "p = γmv",
    body: `
      <p class="lede">一旦用上速度的洛伦兹变换,从不同参考系看碰撞,牛顿的动量 <i>mv</i> 就不再守恒。在每个参考系中都守恒的量是</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>这里 <i>m</i> 是粒子的质量,在每个参考系中都相同。在低速时 γ ≈ 1,它就是牛顿的 <i>mv</i>。在接近 <i>c</i> 时,动量无限增大,而速度始终低于 <i>c</i>。</p>
      <p><b>例题。</b>一个速度为 ${M.EX1.beta}<i>c</i> 的电子,γ = ${f(M.EX1_RATIO, 2)},所以它的动量是牛顿值的 ${f(M.EX1_RATIO, 2)} 倍:</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>牛顿第二定律以 <i>F</i> = <i>dp</i>/<i>dt</i> 的形式保留下来。恒力使 <i>p</i> 均匀增长,但每增加一份动量,换来的速度却越来越少。在右边的图中,一个恒力从静止开始作用:牛顿的速度超过了 <i>c</i>;真实的速度则趋近它却永远达不到。这就是为什么任何有质量的粒子都不可能被推到光速。</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "动量无限增大,速度低于 c",
  },
  {
    kicker: '3.2', title: "能量与质量", sub: "E = γmc²,以及静能 mc²",
    body: `
      <p class="lede">用 <i>F</i> = <i>dp</i>/<i>dt</i> 和 <i>p</i> = γ<i>mv</i>,把粒子从静止加速所做的功就是它的动能:</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>这促使我们把它拆成 <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>:<b>总能量</b> <i>E</i> = γ<i>mc</i><sup>2</sup> 减去<b>静能</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup>,后者是粒子即使静止也具有的能量。在低速时 (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>,即牛顿的值。接近 <i>c</i> 时,它无限增大。</p>
      <p><b>例题。</b>一个电子(<i>mc</i><sup>2</sup> = ${MV.e} MeV)从静止经 ${f(M.EX2.K, 2)} MV 的电压加速,获得 <i>K</i> = ${f(M.EX2.K, 2)} MeV:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>它的总能量为 ${f(M.EX2_E, 3)} MeV。按牛顿的 ½<i>mv</i><sup>2</sup> = <i>K</i>,会得到 <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>,比光还快。</p>
      <p>静能是很大的:任何物体的 1 克都有 <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J,相当于约 ${f(M.GRAM_TNT / 1000, 0)} 千吨 TNT 的能量。粒子物理学家用 MeV/<i>c</i><sup>2</sup> 来衡量质量:电子是 ${MV.e} MeV/<i>c</i><sup>2</sup>,质子是 ${MV.p}。</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "当 v → c 时,动能无限增大",
  },
  {
    kicker: '3.3', title: "能量与动量合在一起", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede">从 <i>E</i> = γ<i>mc</i><sup>2</sup> 和 <i>p</i> = γ<i>mv</i> 中消去 <i>v</i>,得到物理学家用得最多的关系:</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>它就是图中的直角三角形。它的价值在于不需要速度:动量由磁场中径迹的曲率测得,能量由量能器测得。动量以 MeV/<i>c</i> 为单位给出,所以 <i>pc</i> 的单位是 MeV。</p>
      <p><b>例题。</b>一个质子的动量为 ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>对没有质量的粒子,例如光子,<i>E</i> = <i>pc</i>,而 <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1:它必须以 <i>c</i> 运动。当 <i>pc</i> ≫ <i>mc</i><sup>2</sup> 时,任何粒子都有 <i>E</i> ≈ <i>pc</i>,并以接近 <i>c</i> 的速度运动:它是<b>极端相对论性</b>的。</p>
      <p>静能在每个参考系中都相同;<i>E</i> 和 <i>p</i> 会变,但 <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> 不变,就像间隔不变一样。</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "能量–动量三角形",
  },
  {
    kicker: '3.4', title: "质量与结合能", sub: "束缚系统比它的组成部分更轻",
    body: `
      <p class="lede">能量有质量:一个系统的质量,就是它在自身静止参考系中的总能量除以 <i>c</i><sup>2</sup>。当各部分结合在一起并放出能量时,束缚系统的质量就小于各部分分离时的质量。这个差乘以 <i>c</i><sup>2</sup>,就是<b>结合能</b>:把这个系统重新拉开所需要的能量。</p>
      <p><b>例题。</b>一个质子和一个中子相互俘获,形成氘核,即重氢的原子核,并放出一个伽马射线。用 MeV/<i>c</i><sup>2</sup> 表示:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>这占质量的 ${f(M.D_FRAC * 100, 2)}%,被伽马射线带走。用能量至少为 ${f(M.D_B, 2)} MeV 的伽马射线照射氘核,可以再次把它拆开。</p>
      <p>原子也是如此,但它小得根本察觉不到:氢的 13.6 eV 结合能只占其质量的 ${sci(M.H_FRAC)}。原子核中每个粒子的结合能大约要大一百万倍,所以核反应释放的能量是化学反应的几百万倍(第 6 章)。</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "氘核比它的组成部分更轻",
  },
  {
    kicker: '3.5', title: "粒子衰变", sub: "能量和动量都守恒",
    body: `
      <p class="lede">在衰变或碰撞中,总能量(包括静能)和总动量都守恒。质量不守恒:静能可以变成动能,也可以变回去。</p>
      <p><b>例题。</b>一个静止的正 π 介子(${MV.pi} MeV/<i>c</i><sup>2</sup>)衰变为一个 μ 子(${MV.mu} MeV/<i>c</i><sup>2</sup>)和一个中微子(视为没有质量)。π 介子没有动量,所以两个产物带着大小相等、方向相反的动量 <i>p</i> 离开。能量守恒:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>μ 子的能量为 √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV,所以它的动能只有 ${f(M.PI_KMU, 2)} MeV,以 <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i> 的速度运动。中微子带走 ${M.PI_ENU.toFixed(1)} MeV,速度接近 <i>c</i>。损失的 ${f(M.PI_Q, 1)} MeV 静能被二者分享,但分得非常不均:动量相等意味着轻的粒子拿走大部分能量。</p>
      <p>只有当母粒子的静能不小于产物静能之和时,静止的衰变才可能发生。同样的核算,也决定了加速器要产生新粒子所需的<b>阈</b>能。</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "动量相等,能量不等",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "静能 mc²:粒子在自身静止参考系中所具有的能量。每个观察者对它的看法都一致。", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "动量乘以 c。当速度趋近 c 时,它无限增大。", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "总能量 E,即斜边。超出 mc² 长度的那一段淡色部分是动能。", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "光子没有静能:它的三角形没有竖直的直角边,E = pc 严格成立。", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "p = γmv 随 v 变化。低速时它等于牛顿的 mv,并向 c 无限上升。", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "牛顿的动量 mv。它在 v = c 时会达到 mc,并继续增大。", facts: () => [] },
  push: { text: "恒力作用下从静止开始的速度:v/c = (Ft/mc)/√(1 + (Ft/mc)²)。牛顿的直线在 Ft = mc 时越过 c。", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "K = (γ − 1)mc² 随 v 变化。低速时它与 ½mv² 吻合,接近 c 时无限上升。", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "牛顿的 ½mv²。在 v = c 时它只有 ½mc²。", facts: () => [] },
  ebar: { text: "用柱条表示的总能量 γmc²:下面是静能(灰色),上面是动能(红色)。", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "一个质子(灰色)和一个中子(白色)。分开且静止时,它们的质量直接相加。", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "它们结合时放出的伽马射线。它带走了结合能,同时也带走了亏损的质量。", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "前后的质量,从 1874.5 MeV/c² 往上画。红色那一块是随伽马射线离去的质量。", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["结合能", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "一个静止的正 π 介子,即将衰变。它有能量,但没有动量。", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "μ 子。它很重,所以动量换来的速度很小:它的大部分能量是静能。", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "中微子,几乎没有质量:动量与 μ 子相同,E = pc,速度接近 c。", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: "第 7 章", title: "非线性方程组", sub: "平衡点、线性化与极限环",
    body: `
      <p class="lede">单摆满足 ${t(String.raw`\theta'' = -\sin\theta`)}(摆长等于 <i>g</i>,单位任意)。写成方程组,令 ω = θ′:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>正弦函数使它成为<b>非线性</b>的:θ(<i>t</i>) 没有初等函数的表达式。但相平面仍然能显示一切。把 ${t(String.raw`\omega' = -\sin\theta`)} 乘以 ω 再积分,得到能量</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>它沿着每条轨线都是常数,所以轨线就是它的等值线。小幅摆动(<i>E</i> &lt; 1)是围绕下垂静止位置的闭合环。大幅摆动(<i>E</i> &gt; 1)越过顶点并向一侧远去:单摆在旋转。在两者之间,蓝色的是<b>分界线</b> <i>E</i> = 1,即恰好到达顶点的摆动。</p>
      <p>从 2 rad 释放时,单摆摆回需要 ${f(M.PEND_PER)},而不是小幅摆动的 ${f(M.SMALL_PER)}:大幅摆动更慢。本章不用解方程就能读懂这类图像:平衡点(7.1)、捕食者(7.2)、竞争者(7.3)和极限环(7.4)。</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "相平面中的单摆",
  },
  {
    kicker: '7.1', title: "平衡点与线性化", sub: "放大观察一个不动点",
    body: `
      <p class="lede">加入摩擦:${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}。方程组 ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} 有<b>平衡点</b>,即两个变化率都为零的点,位于 ω = 0 和 ${t(String.raw`\sin\theta = 0`)} 处:垂在下方(θ = 0、2π)和倒立在顶端(θ = π)。</p>
      <p>在平衡点附近,非线性系统的行为像线性系统。把每个变化率换成它的切平面,即一阶泰勒项。由偏导数构成的矩阵就是<b>雅可比矩阵</b>:</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>在 (0, 0):${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)},${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}。这是<b>螺旋汇</b>:摆动逐渐消失。</li>
        <li>在 (π, 0):${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)},${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}。这是<b>鞍点</b>:倒立在顶端,就会倒下。</li>
      </ul>
      <p>当特征值的实部不为零时,线性系统的类型可以沿用到非线性系统(哈特曼–格罗斯曼定理);中心则不行,因为一个小的非线性项就可能把它变成缓慢的螺旋。红色的单摆越过顶端旋转一圈,在 2π 处稳定下来,也就是多转了一圈。</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "有阻尼的单摆",
  },
  {
    kicker: '7.2', title: "捕食者与猎物", sub: "洛特卡–沃尔泰拉方程",
    body: `
      <p class="lede">猎物 <i>x</i> 单独存在时增长;捕食者 <i>y</i> 单独存在时灭亡;两者相遇的频率与 <i>xy</i> 成正比,使捕食者得到食物、使猎物受到损失:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>平衡点是 (0, 0),一个鞍点,以及 (${M.LV_EQ.join(', ')}),在那里每个种群都使另一个种群保持稳定。在该点雅可比矩阵为 ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)},${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}:这是一个中心,仅靠线性化无法判定它。</p>
      <p>把两个方程相除并分离变量,问题就解决了。量</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>在每个解上都是常数,所以轨道就是它的闭合等值线。种群永远循环下去:猎物激增,捕食者随之增加,猎物锐减,捕食者挨饿。在右边,猎物(蓝色)先达到峰值,捕食者(红色)随后达到峰值。</p>
      <p>从 (3, 4.5) 出发的红色轨道绕一圈需要 ${f(M.LV_PER)};小轨道需要 ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}。在任何一个周期内取平均,种群数量等于平衡点 (3, 2)。</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "捕食者与猎物",
  },
  {
    kicker: '7.3', title: "竞争的物种", sub: "共存或排斥",
    body: `
      <p class="lede">两个吃同一种食物的物种,各自按逻辑斯谛规律增长,并相互挤占:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>令两个变化率都为零,得到四个平衡点。它们的雅可比矩阵:</p>
      <ul>
        <li>(0, 0):λ = 1, 0.75,是源。种群很小时会增长。</li>
        <li>(1, 0) 和 (0, 0.75):鞍点(λ = −1, 0.25 以及 0.25, −0.75)。任何一个物种单独存在时,都可能被另一个物种入侵。</li>
        <li>(0.5, 0.5):λ = ${f(nodeEv[0], 3)}, ${f(nodeEv[1], 3)},是<b>稳定结点</b>。</li>
      </ul>
      <p>两个物种都存在的每条轨线最终都到达 (0.5, 0.5):它们<b>共存</b>。红色的那条从 <i>x</i> 接近环境容纳量、<i>y</i> 只有少量开始;<i>y</i> 入侵,两者一起稳定下来。</p>
      <p>结果取决于每个物种对另一个物种的压制有多强。这里任何一个物种在自己的环境容纳量下,仍给另一个物种留有入侵的空间(两个单物种点都是鞍点),所以它们共存。竞争更激烈时,这些点变成稳定的,中间的点变成鞍点,于是一个物种获胜,是哪一个取决于起点:这就是<b>竞争排斥</b>。</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "两个物种一起稳定下来",
  },
  {
    kicker: '7.4', title: "极限环", sub: "孤立的闭合轨道",
    body: `
      <p class="lede">范德波尔振子最初是真空管电路的模型,它的阻尼会改变符号:</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>当 |<i>x</i>| &lt; 1 时,阻尼为负,向系统注入能量;当 |<i>x</i>| &gt; 1 时,阻尼为正,消耗能量。唯一的平衡点,即原点,有 ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} 和 ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}:是螺旋源。</p>
      <p>小的振荡增大,大的振荡减小,所以两者都趋近介于它们之间的一条闭合轨道,即蓝色的<b>极限环</b>。与中心的轨道不同,它是孤立的:附近的轨线无论从内部还是外部,都盘旋着趋向它。无论从哪里出发,它都使 <i>x</i> 在 ±${f(M.VDP_AMP)} 之间摆动,周期为 ${f(M.VDP_PER)}。</p>
      <p><b>庞加莱–本迪克森定理</b>说,这是平面上唯一新出现的情形:一条有界且远离平衡点的轨线,必定趋近一条闭合轨道。在三维空间里还有更多的可能,包括混沌。</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "范德波尔极限环",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "在每个状态 (θ, ω) 处,它的运动方向是 (ω, −sin θ)。", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "轨线是能量 ω²/2 − cos θ 的等值线:能量低于 1 时是闭合的环,高于 1 时是延伸出去的曲线。", facts: () => [["所画的能量", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "能量恰好为 1:ω = ±2cos(θ/2)。要用无限长的时间才能到达顶点。", facts: () => [["顶点位于", "θ = ±π"]] },
  pendEq: { text: "垂在下方,θ = 0 和 ±2π:中心。倒立在顶端,θ = ±π:鞍点。", facts: () => [['stable', 'hanging'], ['unstable', "在上方"]] },
  pendRun: { text: "从 2 rad 静止释放:能量为 −cos 2,一条闭合的环。", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "单摆本身,随红点一起摆动。", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "有阻尼的场:摩擦使每个箭头都向 ω = 0 倾斜。", facts: () => [['damping', '0.5']] },
  dFamily: { text: "每条轨线都盘旋着进入垂在下方的静止位置,有些先越过顶端旋转。", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "(0, 0) 和 (2π, 0) 是螺旋汇;(π, 0) 是鞍点。", facts: () => [["0 处的 λ", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["π 处的 λ", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "从 (0.8, 2.8) 出发:越过顶端一次,然后在 2π 处稳定下来。", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "当捕食者低于 2 时猎物增长;当猎物高于 3 时捕食者增长。", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "围绕 (3, 2) 的闭合轨道,即 V = 0.25x − 0.75 ln x + 0.5y − ln y 的等值线。", facts: () => [["小轨道的周期", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2):中心,两个种群都稳定。(0, 0):鞍点。", facts: () => [["(3, 2) 处的 λ", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "从 (3, 4.5) 出发的一个周期:V 在整圈中保持不变。", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "同一个周期随时间的变化:猎物(蓝色)先升后降,捕食者(红色)随后。", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "两个竞争物种的场。", facts: () => [['equilibria', '4']] },
  cFamily: { text: "当两个物种都存在时,每条轨线都终止于 (0.5, 0.5)。", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0) 是源;(1, 0) 和 (0, 0.75) 是鞍点(空心);(0.5, 0.5) 是稳定结点(实心)。", facts: () => [["(0.5, 0.5) 处的 λ", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "从 (1.3, 0.05) 出发:y 入侵,两者都稳定在 (0.5, 0.5)。", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "范德波尔场:x′ = y,y′ = (1 − x²)y − x。", facts: () => [["0 处的 λ", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "极限环:唯一的闭合轨道,从两侧都趋近它。", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "从靠近不稳定原点的 (0.1, 0) 出发:盘旋着向外趋近极限环。", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "从外部的 (−0.5, 3.4) 出发:盘旋着向内趋近极限环。", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: "第 4 章", title: "散射与隧穿", sub: "自由波包、势阶与势垒",
    body: `
      <p class="lede">把一个球滚向一座它越不过去的山，它每次都会滚回来。把一个电子射向一道对它来说太高的能量势垒，却有时会在另一侧找到它。没有什么把它推过去；它的波根本没有在墙前停下。</p>
      <p>图中展示的就是这列波：从左边入射，大部分被反射，在势垒内呈指数衰减，从右边穿出时变小了，但依然完整。穿过去的概率等于振幅平方之比，即<b>透射系数</b> <i>T</i>。</p>
      <p>本章讨论非束缚粒子：波包如何运动和展宽，势能中的一个台阶会产生什么效果，势垒是怎样被隧穿的，以及隧穿所解释的两件事：能看见单个原子的显微镜，和重核的衰变。</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "穿墙而过的波",
  },
  {
    kicker: '4.1', title: "自由粒子", sub: "波包、群速度与展宽",
    body: `
      <p class="lede">当 <i>V</i> = 0 时，定态是平面波 <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>，ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>。它们都不能归一化，所以没有一个是真实的粒子。粒子是一个<b>波包</b>，即在一段范围的 <i>k</i> 上的叠加：</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>波包整体以<b>群速度</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i> 运动，这就是经典速度。它的波峰以相速度 ω/<i>k</i> 前进，只有群速度的一半，所以波峰会在波包中向后漂移（蓝点相对于红点）。</p>
      <p>由于每个 <i>k</i> 的速度各不相同，波包会展宽。初始宽度为 σ 的高斯波包按下式变宽：</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>它的宽度在时间 2<i>m</i>σ<sup>2</sup>√3/ħ 内增大一倍。初始越窄，动量的分布越宽，展宽也越快：这就是运动中的不确定性原理。</p>
      <p><b>例。</b>一个电子的位置确定到 σ = ${M.EL.s} nm：2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s，不到一飞秒。一颗 ${M.BALL.m * 1000} g 的小珠，位置确定到 1 μm：${sci(M.BALL_TSTAR)} s，约 ${sci(M.BALL_TSTAR / M.YEAR, 0)} 年，所以日常物体会稳稳待在原处。</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "波包的运动与展宽",
  },
  {
    kicker: '4.2', title: "势阶", sub: "球能越过的地方，波却会反射",
    body: `
      <p class="lede">一个粒子遇到一个台阶：<i>x</i> &lt; 0 时 <i>V</i> = 0，<i>x</i> &gt; 0 时 <i>V</i> = <i>V</i><sub>0</sub>。把定态写成入射波、反射波和透射波之和，并在台阶处匹配 ψ 和 ψ′。</p>
      <p><b>台阶之上</b>（<i>E</i> &gt; <i>V</i><sub>0</sub>）：波数从 <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ 降为 <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ，并且有一部分波被反射：</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>经典粒子只要能量绰绰有余，就一定能通过。当 <i>E</i> = 2<i>V</i><sub>0</sub> 时，<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2，<i>R</i> = ${M.STEP_R.toFixed(4)}：约有 3% 被弹回。在反射波与入射波重叠的地方，|ψ|<sup>2</sup> 出现起伏。</p>
      <p><b>台阶之下</b>（<i>E</i> &lt; <i>V</i><sub>0</sub>）：全部被反射，<i>R</i> = 1，但波仍会以 <i>e</i><sup>−κ<i>x</i></sup> 的形式进入台阶，其中 κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ。对于比台阶顶部低 1 eV 的电子，穿透深度为 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm。在台阶前方，入射波和反射波形成驻波。</p>
      <p>这里的 <i>T</i> 并不是 |<i>t</i>|<sup>2</sup>：它是概率流之比，其中含有速度，所以 <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>。当远侧的势能相同时（如势垒的情形），两侧速度相等，<i>T</i> = |<i>t</i>|<sup>2</sup>。</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "台阶之上与台阶之下",
  },
  {
    kicker: '4.3', title: "隧穿", sub: "穿过一道高得无法翻越的势垒",
    body: `
      <p class="lede">现在有一道高为 <i>V</i><sub>0</sub>、宽为 <i>a</i> 的势垒，且 <i>E</i> &lt; <i>V</i><sub>0</sub>。在势垒内部，ψ 是 <i>e</i><sup>κ<i>x</i></sup> 和 <i>e</i><sup>−κ<i>x</i></sup> 的混合，到达远侧壁面的部分激发出一列透射波。在两个壁面处匹配，可以精确地得到</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>一旦 κ<i>a</i> ≫ 1，近似式就成立。关键全在指数上：势垒每加厚一个穿透深度，<i>T</i> 就减小为原来的 <i>e</i><sup>−2</sup>（即图下方的曲线）。</p>
      <p><b>例。</b>一个 ${M.EB.E} eV 的电子遇到一道 ${M.EB.V0} eV 的势垒：κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>。</p>
      <table class="data">
        <tr><th>宽度</th><th><i>T</i> 精确值</th><th>近似值</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>宽度加倍，<i>T</i> 约减小为原来的 1/${f(M.EB_T05 / M.EB_T10, 0)}。同样位置上的质子，κ 要大 √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43 倍，对于 0.5 nm，<i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup>：隧穿属于轻粒子和薄势垒。</p>
      <p>能量始终守恒：透射波的能量与入射波相同，只是到达的部分变少了。隧穿不过是波在势垒处的正常表现。</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "势垒越厚，穿过的部分呈指数减少",
  },
  {
    kicker: '4.4', title: "扫描隧道显微镜", sub: "用隧穿电流看见原子",
    body: `
      <p class="lede">1981 年，格尔德·宾尼希和海因里希·罗雷尔在苏黎世的 IBM，把一根尖锐的金属针尖悬在导电表面上方零点几纳米处，并加上一个很小的电压。电子隧穿过真空间隙，这是一道约为一个功函数高的势垒，电流随间隙 <i>d</i> 按 <i>e</i><sup>−2κ<i>d</i></sup> 变化。</p>
      <p>功函数 φ ≈ ${M.STM.phi} eV 时，κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>，于是</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>让针尖靠近 0.1 nm，约为一个原子宽度的三分之一，电流就增大到近九倍。这种灵敏度正是全部奥妙所在。扫描时，反馈回路上下移动针尖，使电流保持不变，逐行记录下来的针尖高度，就是表面逐个原子的图像（红色曲线）。</p>
      <p>由于几乎所有电流都从针尖最末端的那一个原子通过，分辨率远比针尖本身精细。宾尼希和罗雷尔因此共同获得了 1986 年诺贝尔物理学奖。针尖还能推动单个原子：1989 年，一个 IBM 团队用 35 个氙原子拼出了“IBM”。</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "能感知原子的针尖",
  },
  {
    kicker: '4.5', title: "α 衰变", sub: "伽莫夫的解释",
    body: `
      <p class="lede">重核内的一个 α 粒子（两个质子和两个中子）被强力束缚在一个几飞米宽的势阱中。在核外，剩下的原子核用库仑力排斥它，形成一道比 α 粒子的能量高出许多 MeV 的势垒。</p>
      <p>按经典理论，α 粒子绝不可能离开。1928 年，乔治·伽莫夫，以及独立工作的罗纳德·格尼和爱德华·康登，把它看作在核内来回反射的波，每次反射都有极小的机会隧穿出去。这个概率是 <i>e</i><sup>−2γ</sup>，其中 γ = ∫κ <i>dr</i> 沿势垒积分，而 κ 取决于能量比势垒顶部低多少。</p>
      <p>能量的一点点变化会改变势垒的厚度，而指数把它放大成寿命的巨大变化：</p>
      <table class="data">
        <tr><th>原子核</th><th>α 粒子能量</th><th>半衰期</th></tr>
        <tr><td>钋-212</td><td>${M.PO.E} MeV</td><td>约 ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>铀-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} 年</td></tr>
      </table>
      <p>能量约为两倍，半衰期却短了约 ${sci(M.ALPHA_RATIO, 0)} 倍。盖革–努塔尔定则是 1911 年从数据中发现的（α 粒子能量升高时，半衰期的对数急剧下降），它等了 17 年才等到这个解释。</p>
      <p>同样的隧穿反过来，就是太阳发光的原因：太阳核心中的质子没有足够的能量翻越彼此之间的库仑势垒，只能靠隧穿通过它而发生聚变。</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "α 粒子穿过库仑势垒泄漏出去",
  },
];

export const PLATES = {
  dens: { text: "自由波包的概率密度：它以经典速度前进，并在运动中展宽。", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "ψ 的实部：波包内部的波峰。前部的波峰较短，因为较快的成分聚集在那里。", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "红色：波包的中心，以群速度 ħk/m 运动。蓝色：一个波峰，以相速度 ħk/2m 运动，所以它在波包中向后滑动。", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "波包的宽度，按 σ√(1 + (ħt/2mσ²)²) 增长。", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["t = 0 时的 σ", `${M.FREE.s}`]] },
  above: { text: "一列波，其能量是台阶高度的两倍。大部分继续前进，速度变慢（波长变长）；约 3% 被反射，重叠使 |ψ|² 出现起伏。", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "一列波，其能量是台阶高度的一半。全部被反射，形成驻波，但 ψ 以衰减尾巴的形式伸入台阶之中。", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "一道高度为粒子能量两倍的矩形势垒，其宽度不断变化。", facts: s => [["宽度 a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "定态散射态，其实部随时间旋转：左侧是入射加反射，中间是衰减的混合，右侧是较小的透射波。", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²：左侧入射波与反射波干涉而起伏，穿过势垒时下降，右侧只有一列波传播，因而平坦。", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "对于 E = V₀/2，精确的透射率随势垒宽度的变化。宽度每增加一个单位，透射率约减小为原来的 e^(−2κ)。", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "一个导电表面：一排原子，每个都是电子密度中的一个凸起。", facts: () => [["功函数", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "一根尖锐的金属针尖，末端只有一个原子，悬在表面上方零点几纳米处。", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "电子隧穿过真空间隙。电流按 e^(−2κd) 下降：每 0.1 nm 下降近九倍。", facts: () => [["每 0.1 nm", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "反馈使电流保持不变时针尖的高度：原子的轮廓线。", facts: s => [["针尖位于", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "α 粒子的势能：核内是一口深势阱（强力），核外是按 1/r 下降的库仑势垒。", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "α 粒子的能量：低于势垒顶部，所以按经典理论被困住。", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "α 粒子的波（示意图）：在核内振荡，穿过势垒时衰减，以一列小的出射波离去。", facts: () => [["每次反射的逸出概率", "e^(−2∫κ dr)"]] },
};

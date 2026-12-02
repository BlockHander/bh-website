// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const us = x => (x * 1e6).toFixed(2);

export const PAGES = [
  {
    kicker: "第1章", title: "时间与长度", sub: "运动的时钟和尺子会发生什么",
    body: `
      <p class="lede">两只时钟的构造完全相同:一个光脉冲在两面镜子之间来回反射,每往返一次滴答一下。一只静止不动,另一只以 ${M.LC.beta}<i>c</i> 的速度从旁边飞过。从地面上看,运动时钟的光脉冲每次滴答要走的路更远,而速度不变,所以运动的时钟走得慢。</p>
      <p>图中,当静止的时钟滴答了 ${M.LC.run / M.LC.P} 次时,运动的时钟只滴答了 ${M.LC.run / M.LC_PM} 次。它并没有出什么毛病:任何与它一起运动的时钟,包括乘客的心跳,都以同样的因子 ${f(M.LC_G, 2)} 变慢。</p>
      <p>本章从两条公设出发,沿着它们得出三个曾经看似不可能的结果:运动的时钟走得慢,运动的物体变短,对一个观察者来说同时发生的两个事件,对另一个观察者来说可以发生在不同的时刻。</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "一只静止的光钟和一只以 0.6c 运动的光钟",
  },
  {
    kicker: '1.1', title: "两条公设", sub: "物理定律和光速对每个人都相同",
    body: `
      <p class="lede">1905 年以前,人们认为光是一种在看不见的介质,即<b>以太</b>中传播的波,就像声音是空气中的波一样。地球以约 30 km/s 的速度穿过空间,所以光在实验室里沿不同方向的传播速度应该有快有慢,就像声音在有风时那样。</p>
      <p>1887 年,迈克耳孙和莫雷检验了这一点。他们的干涉仪把一束光分成互相垂直的两臂,再把它们合到一起,形成明暗相间的条纹。转动仪器会改变哪一臂正对以太风,从而使条纹移动。每一臂中的光程约为 ${M.MM.L} m:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>他们看到的移动不到这个值的二十分之一:根本没有以太风。爱因斯坦把这个结果当作一条定律,并在两条<b>公设</b>的基础上建立了一套理论:</p>
      <ol>
        <li>物理定律在每个<b>惯性系</b>中都相同,也就是对每个做匀速运动的观察者都相同。没有任何实验能判断哪一个才是“真正”静止的。</li>
        <li>真空中的光速在每个惯性系中都相同,<i>c</i> = ${sci(M.C, 3)} m/s,与光源或观察者的运动无关。</li>
      </ol>
      <p>第二条听起来无伤大雅,但它意味着,相对运动的两个观察者对同一道闪光测得的速度是相同的。由于速度是距离除以时间,他们对距离和时间的看法必然不同。本章的其余部分就来算出它们差多少。</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "干涉仪转动;条纹不动",
  },
  {
    kicker: '1.2', title: "时间膨胀", sub: "运动的时钟慢了 γ 倍",
    body: `
      <p class="lede">在光钟里,两面镜子相距 <i>L</i>。在时钟自己的参考系中,一次滴答用时 Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>。这就是<b>固有时间</b>:由在两个事件发生处都在场的时钟所测得的两个事件之间的时间。</p>
      <p>从地面看,时钟以 <i>v</i> 运动,在半次滴答的时间里,光脉冲向上走,而时钟移动了 <i>v</i>Δ<i>t</i>/2。根据第二条公设,光脉冲沿着直角三角形的斜边以 <i>c</i> 的速度前进:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ,即<b>洛伦兹因子</b>,在静止时为 1,当 <i>v</i> 趋近 <i>c</i> 时无限增大:</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>例题。</b>一艘飞船以 ${M.EX1.beta}<i>c</i> 的速度飞行,所以 γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}。飞船上的时钟过了 ${f(M.EX1.ship, 2)} 年时,地球上过了 ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} 年。</p>
      <p>这个效应是对称的:每个观察者都发现对方的时钟走得慢。这并不矛盾,因为比较两只相隔一段距离的时钟,需要一条规则来规定那里“同时”发生什么,而第 1.5 节会说明,观察者恰恰对这一点有分歧。</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "运动的脉冲走过更长的斜边",
  },
  {
    kicker: '1.3', title: "缪子:时间膨胀的实测", sub: "寿命太长的粒子",
    body: `
      <p class="lede">宇宙线撞击大气层顶部,产生<b>缪子</b>,即电子的重“表亲”。静止的缪子衰变,平均寿命为 τ = ${f(M.MU.tau * 1e6, 3)} μs。</p>
      <p>在 ${f(M.MU.H / 1000, 0)} km 高处产生、速度为 ${M.MU.beta}<i>c</i> 的缪子,按地面的时钟,需要</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>才能到达地面:${f(M.MU_LIVES, 1)} 个寿命。如果没有时间膨胀,存活下来的比例会是 <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)},基本上一个也没有。而实际上,很多缪子都到达了。缪子自己的时钟慢了 γ = ${f(M.MU_G, 1)} 倍,所以它只经历了</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>约五分之一存活下来。图中有 ${M.MU.n} 个缪子开始下落。左边,每个缪子按地面的时钟只活一个寿命;右边,则活 γ 倍那么久。${M.MU.n} 个中有 ${M.MU_REACH} 个到达地面。</p>
      <p>弗里施和史密斯在 1963 年做了这个实验,他们在华盛顿山顶和海平面计数缪子。穿过大气后存活的缪子,远多于缪子寿命所允许的数目,比例正如时间膨胀所预言的。粒子加速器每天都能看到同样的现象:高速的不稳定粒子寿命延长 γ 倍。</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "缪子穿过 10 km 的空气,有时间膨胀与无时间膨胀的对比",
  },
  {
    kicker: '1.4', title: "长度收缩", sub: "运动的物体沿运动方向变短",
    body: `
      <p class="lede">从缪子的角度看,它是静止的,地面以 ${M.MU.beta}<i>c</i> 的速度冲向它。它的寿命仍是通常的 ${f(M.MU.tau * 1e6, 2)} μs。要让它仍能到达地面,在它的参考系中大气必须更薄:${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m,它用 ${us(M.MU_TP)} μs 就能走完。</p>
      <p>一般来说,一个<b>固有长度</b>为 <i>L</i><sub>0</sub>(即在它静止的参考系中的长度)的物体,在它以 <i>v</i> 运动的参考系中,长度会变短:</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>只有沿运动方向的长度会收缩。垂直于运动方向的长度对两个观察者来说是相同的;否则两人就能分辨出谁在运动,这就违背了第一条公设。</p>
      <p><b>例题。</b>一艘静止时长 ${M.LEN.L0} m 的飞船以 ${M.EX4.beta}<i>c</i> 的速度(γ = ${f(M.gamma(M.EX4.beta), 3)})飞过。从地面测量,它的长度为 ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m。</p>
      <p>测量运动物体的长度,就是要在同一时刻标出它的两端。图中,飞船的速度上升到 ${M.LEN.bmax}<i>c</i> 再回落,它在地面标尺上的长度随 γ 缩短又恢复。</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "一艘 100 m 长的飞船,沿运动方向收缩",
  },
  {
    kicker: '1.5', title: "同时的相对性", sub: "“同时”取决于参考系",
    body: `
      <p class="lede">闪电击中运动列车的两端。站在中间的地面观察者看到两道闪光同时到达,又因为两道光走过的距离相同、速度相同,他断定这两次雷击是<b>同时</b>的。</p>
      <p>列车中间的一位乘客正朝着前面的闪光运动,并远离后面的闪光。她先遇到前面的闪光。在她的参考系中,她同样位于两次雷击的正中间,两道光的速度都是 <i>c</i>,所以她同样正确地断定,前面先被击中。</p>
      <p>两人都对。在一个参考系中同时发生的、位于不同地点的两个事件,在沿着两地连线运动的参考系中就不同时了。位于前方(那个参考系向它运动)的事件先发生,提前了</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>其中 Δ<i>x</i> 是两个事件在它们同时发生的那个参考系中的距离。</p>
      <p><b>例题。</b>两次雷击在地面上相距 ${M.EX5.L} m,列车以 ${M.EX5.beta}<i>c</i> 的速度运动(γ = ${f(M.EX5_G, 2)})。在列车的参考系中,前面的雷击先发生,提前了</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>这就化解了第 1.2 节的疑问。每个观察者都声称对方的时钟走得慢,这依赖于“在同一时刻”读出两只时钟,而他们对那是哪两个时刻有分歧。</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "对地面是同时的,对列车则不是",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "一只静止的光钟:一个光脉冲在两面镜子之间来回反射。每往返一次是一次滴答,固有时间为 2L/c。", facts: s => [["本轮的滴答数", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["图中的滴答", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "同一只时钟以 0.6c 运动。从地面看,它的脉冲以同样的速度走过更长的斜边,所以每次滴答要多花 γ 倍的时间。", facts: s => [['γ', f(M.LC_G, 2)], ["图中的滴答", `${f(M.LC_PM, 1)} s`], ["本轮的滴答数", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "从地面看到的运动脉冲的路径。半次滴答是一个直角三角形:向上 L,沿前进方向 vΔt/2,斜边 cΔt/2。", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "迈克耳孙和莫雷的干涉仪(1887 年),装在漂浮于水银上的石板上,这样就能一边观察条纹,一边平稳地转动它。", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["每臂的光程", `约 ${M.MM.L} m`]] },
  wind: { text: "地球的轨道速度。如果光在以太中传播,这就会成为吹过仪器的以太风。", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "仪器转动时,以太风应当引起的条纹移动(灰色),以及实际看到的(红色):没有移动。", facts: s => [["预期,峰峰值", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "小于 0.02"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "如果时间不膨胀,每个缪子按地面的时钟约活 2.2 μs,只能走约 660 m:几乎没有一个能到达地面。", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["一个寿命内走的距离", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "实测的情况:每个缪子的时钟慢了 γ ≈ 10 倍,所以在地面参考系中它活得长十倍,约五分之一到达地面。", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["预期到达的数目", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "一艘静止长度为 100 m 的飞船,按地面测量:沿运动方向缩短为原来的 1/γ,垂直于运动方向不变。", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "飞船的固有长度:它在自身静止的参考系中的长度。其他任何观察者测得的都更短。", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "洛伦兹因子 γ = 1/√(1 − v²/c²)。在约 0.1c 以下,它与 1 相差不到百分之零点五,所以日常生活中从不会表现出这些效应。", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "站在地面上、位于两次雷击正中间的观察者。两道闪光同时到达她那里,所以对她来说两次雷击是同时的。", facts: () => [["闪光到达", `两道都在 ${f(M.TR_MID, 2)} s 后(图中)`]] },
  train: { text: "列车和位于车厢中部的乘客,以 0.6c 向右运动。后面的闪光还没追上来,她就迎上了前面的闪光。", facts: () => [["前面的闪光在此之后", `${f(M.TR_FRONT, 2)} s(图中)`], ["后面的闪光在此之后", `${f(M.TR_BACK, 2)} s(图中)`]] },
  flashes: { text: "每次雷击发出的光,在每个参考系中都以 c 传播。对列车来说,前面的雷击先发生。", facts: () => [["例题中的 Δt′", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};

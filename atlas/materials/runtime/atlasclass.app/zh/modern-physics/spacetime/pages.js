// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const us = x => (x * 1e6).toFixed(2);
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "第 2 章", title: "时空", sub: "事件、世界线与洛伦兹变换",
    body: `
      <p class="lede">每一件发生的事都有一个地点和一个时刻:这就是<b>事件</b>。第 1 章发现,相对运动的观察者对这两者的看法都不同。本章要找出把一个观察者的坐标变到另一个观察者的坐标的精确规则,以及所有人都一致同意的那件事。</p>
      <p>图是一张<b>时空图</b>:横轴是位置 <i>x</i>,纵轴是时间,用 <i>ct</i> 来量,这样两者的单位都是千米,光沿 45° 传播。红点是一个事件。随着第二个参考系加速到 ${M.EV.beta}<i>c</i>,它的坐标轴(蓝色)像合拢的剪刀一样向光线倾斜,事件在其中有了新的坐标。</p>
      <p>从这一幅图可以得出:洛伦兹变换、不变的间隔、速度相加却永远不会超过 <i>c</i> 的方式、光的多普勒频移,以及双生子佯谬的化解。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "两个参考系中的同一个事件",
  },
  {
    kicker: '2.1', title: "洛伦兹变换", sub: "从一个参考系的坐标到另一个参考系的坐标",
    body: `
      <p class="lede">参考系 S′ 以速度 <i>v</i> 沿参考系 S 的 <i>x</i> 轴运动,二者的原点在 <i>t</i> = <i>t</i>′ = 0 时重合。S 中位于 (<i>x</i>, <i>t</i>) 的事件,在 S′ 中位于</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>并且 <i>y</i>′ = <i>y</i>,<i>z</i>′ = <i>z</i>。要变回去,把带撇和不带撇的量互换,并把 <i>v</i> 的符号取反。在低速时 γ ≈ 1,<i>vx</i>/<i>c</i><sup>2</sup> 很小,就剩下伽利略变换 <i>x</i>′ = <i>x</i> − <i>vt</i>,<i>t</i>′ = <i>t</i>。</p>
      <p>时间膨胀、长度收缩和同时的相对性,全都从这两行式子中得出。<i>vx</i>/<i>c</i><sup>2</sup> 这一项就是同时性:<i>t</i> 相同而 <i>x</i> 不同的事件,会得到不同的 <i>t</i>′。</p>
      <p><b>例题。</b>在 S 中,一个事件发生在 <i>x</i> = ${M.EV.x} m,<i>t</i> = ${f(M.EV.t * 1e6, 2)} μs。S′ 以 ${M.EV.beta}<i>c</i> 的速度运动,所以 γ = ${f(M.EV_G, 2)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>在图中,事件在 S 中的坐标是沿平行于网格线(灰色)的方向读出的;它在 S′ 中的坐标,则沿平行于倾斜坐标轴(蓝色)的方向读出。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "事件在 S 和 S′ 中的坐标",
  },
  {
    kicker: '2.2', title: "时空图", sub: "世界线、光线与倾斜的坐标轴",
    body: `
      <p class="lede">在时空图上,物体画出一条<b>世界线</b>。静止的物体是一条竖直线;以恒定速度运动的物体是一条偏离竖直方向的直线;光是一条 45° 的线。因为没有什么比光更快,所以每条世界线都比 45° 更陡。</p>
      <p>运动参考系的时间轴(<i>ct</i>′,即 <i>x</i>′ = 0 处)就是它的原点的世界线:即直线 <i>x</i> = <i>vt</i>,偏离竖直方向的角度,其正切为 β = <i>v</i>/<i>c</i>。它的空间轴(<i>x</i>′,即 <i>t</i>′ = 0 处)是直线 <i>ct</i> = β<i>x</i>,偏离水平方向的角度与前者相同。两条轴都向光线靠拢,而光线在每个参考系中都保持 45°:这就是第二条公设,画出来了。</p>
      <p>平行于 <i>x</i>′ 轴的线是 S′ 的“现在”线。它们不是水平的,这就是用图画出来的同时的相对性:同一条水平线上的事件(在 S 中同时),在 S′ 中位于不同的“现在”线上。</p>
      <p>带撇坐标轴的单位被拉伸了:小珠标出 <i>ct</i>′ 和 <i>x</i>′ 为 0.5 km 和 1 km 的位置,位于 (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km,依此类推。纸面上的长度不能直接在两个参考系之间比较,只有事件才可以。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "运动参考系的坐标轴向光线靠拢",
  },
  {
    kicker: '2.3', title: "时空间隔", sub: "每个参考系都认同的唯一间隔",
    body: `
      <p class="lede">观察者对两个事件之间的 Δ<i>x</i> 和 Δ<i>t</i> 有不同的看法,但他们对<b>时空间隔</b>的看法一致:</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(在三维中还要加上 −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup>)。代入洛伦兹变换,它的值保持不变。</p>
      <p><b>例题。</b>对原点和第 2.1 节中的那个事件:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>间隔把成对的事件分成三类:</p>
      <ul>
        <li><b>类时</b>(<i>s</i><sup>2</sup> &gt; 0):其中一个事件在另一个的光锥内。一个物体可以先后经过两处,所以所有参考系对它们的先后顺序一致,在二者之间携带的时钟读出的是固有时间 <i>s</i>/<i>c</i>:这里是 ${us(M.TAU_EV)} μs,对应的是以 ${(M.REST_B).toFixed(3)}<i>c</i> 运动、两事件发生在同一地点的参考系。</li>
        <li><b>类光</b>(<i>s</i><sup>2</sup> = 0):只有光才能把它们联系起来。</li>
        <li><b>类空</b>(<i>s</i><sup>2</sup> &lt; 0):相距太远,任何信号都来不及传递。相距 ${M.SP.x} m 且相差 ${f(M.SP.t * 1e6, 2)} μs 的事件是类空的,因为光在这段时间里只能走 ${(M.C * M.SP.t).toFixed(0)} m。不同参考系可以看到它们以任一顺序发生,所以两者互不可能是对方的原因。</li>
      </ul>
      <p>图中,当参考系的速度从 ${f(M.INT.lo)}<i>c</i> 变到 ${M.INT.hi}<i>c</i> 时,事件沿着它的双曲线 (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup> 滑动,始终不离开这条曲线。</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "每个参考系都把事件放在同一条双曲线上",
  },
  {
    kicker: '2.4', title: "速度的叠加", sub: "没有什么能超过光速",
    body: `
      <p class="lede">火箭相对地面以 <i>v</i> 运动,并向前发射一个相对火箭速度为 <i>u</i>′ 的探测器。伽利略会直接相加:<i>u</i> = <i>u</i>′ + <i>v</i>。而洛伦兹变换给出的是</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>例题。</b><i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>而不是 1.2<i>c</i>。即使是 ${M.EX4.u}<i>c</i> 加 ${M.EX4.v}<i>c</i>,和也只是 ${M.EX4_U.toFixed(4)}<i>c</i>。如果探测器是一个光脉冲,<i>u</i>′ = <i>c</i>,则</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>对任何 <i>v</i> 都是如此:这又是第二条公设。在日常速度下,分母非常接近 1,所以伽利略的加法精确到许多位小数都是对的。</p>
      <p>图中,探测器(红色)离开火箭时相对地面的速度为 ${M.ADD_U.toFixed(3)}<i>c</i>,稍微落后于与它一同发射的光脉冲。一个按伽利略算出的 1.2<i>c</i> 的探测器(灰色)会跑到光的前面。曲线图给出了每个 <i>u</i>′ 对应的和:它向下弯曲,永远不会越过 <i>c</i>。</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c 加 0.6c 等于 0.882c",
  },
  {
    kicker: '2.5', title: "相对论多普勒效应", sub: "运动光源的光,频率会发生移动",
    body: `
      <p class="lede">一个光源以速度 <i>v</i> 朝观察者运动,在它自己的参考系中发出频率为 <i>f</i><sub>s</sub> 的光。两个效应叠加在一起:每个波峰发出时都比上一个更靠近观察者,使波峰挤在一起;同时光源的时钟慢了 γ 倍。合起来:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>对于远离的光源,把 β 的符号取反。与声音不同,结果只取决于相对速度:没有可以相对其静止的介质。</p>
      <p>图中光源以 ${M.DOP.beta}<i>c</i> 运动。前方的频率乘以 √(1.5/0.5) = ${M.DOP_UP.toFixed(2)}(<b>蓝移</b>);后方乘以 ${M.DOP_DN.toFixed(3)}(<b>红移</b>)。</p>
      <p><b>例题。</b>氢的红色谱线为 ${M.HA.lam} nm。一个以 ${M.HA.beta.toFixed(3)}<i>c</i> 远离的星系,看到它在</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(波长与 1/<i>f</i> 成正比,所以因子要倒过来)。在低速时,移动量接近 β:λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm。星系的红移测量,正是发现宇宙膨胀的途径。</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "波峰在运动光源的前方聚拢",
  },
  {
    kicker: '2.6', title: "双生子佯谬", sub: "旅行者回来时更年轻",
    body: `
      <p class="lede">一个双生子留在地球上。另一个以 ${M.TW.beta}<i>c</i>(γ = ${f(M.TW_G, 3)})飞往 ${M.TW.d} 光年外的一颗恒星,然后径直飞回。</p>
      <p>按地球的时钟,这趟旅行用时 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} 年。旅行者的时钟慢了 γ 倍,所以她只老了 ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} 年。在她的参考系中,距离被收缩为每程 ${f(M.TW_LC)} 光年,以 ${M.TW.beta}<i>c</i> 飞行要用 ${f(M.TW_TRIP / 2)} 年:答案相同。</p>
      <p>佯谬在于:飞行期间,每个双生子都看到对方的时钟走得慢。为什么这个情形不是对称的?因为旅行者掉头了。地球上的双生子始终在同一个惯性系中;旅行者用了两个惯性系,并在它们之间切换。图显示了这个效应。她在去程中的“现在”线,在掉头时与地球的世界线相交于 ${f(M.TW_OUT)} 年;在回程中,相交于 ${f(M.TW_IN)} 年。中间的 ${f(M.TW_IN - M.TW_OUT)} 年,就是她通过切换参考系而跳过的地球年份。</p>
      <p>在时空图上,沿世界线的固有时间以直线最长:在两个事件之间不加速的运动使衰老最多。乘坐客机环绕地球飞行的时钟(哈菲勒和基廷,1971 年)以及 GPS 卫星的时钟,都证实了这一效应。</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "一个双生子十年,另一个六年",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "光的世界线:x = ±ct。在每个参考系的图中它们都是 45°,因为光速在所有参考系中都相同。", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "以 βc 运动的参考系 S′ 的坐标轴。它的时间轴是它的原点的世界线;它的空间轴是它在 t′ = 0 时的“现在”线。两者都向光线倾斜,倾角的正切为 β。", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "一个事件,以及它在每个参考系中的坐标。", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["S 中的 x, t", `${M.EV.x} m,${us(M.EV.t)} μs`], ["S′ 的 β", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "原点事件的光锥。光锥内的事件(红色底纹)可以由比光慢的物体从原点到达;光锥外的事件,任何东西都到不了。", facts: () => [] },
  hyper: { text: "所有满足 (ct)² − x² 等于该事件 s² 的点。无论用哪个参考系,这个事件的坐标都落在它上面。", facts: () => [['s', `${M.S.toFixed(0)} m`], ["固有时间 s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "在以 β 运动的参考系中,连同其坐标画出的事件。它的 x 和 ct 随参考系而变;它到原点的间隔不变。", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "原点光锥之外的一个事件:Δx 大于 cΔt。不同参考系对这类事件的先后顺序看法不一,所以两者互不可能是对方的原因。", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km²(负值)`]] },
  rocket: { text: "一枚相对地面以 0.6c 运动的火箭。", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "相对火箭以 0.6c 向前发射的探测器。相对地面,它的速度是 c 的 (0.6 + 0.6)/(1 + 0.36)。", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "如果速度直接相加,探测器所在的位置:1.2c,跑到光的前面。没有什么会这样。", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "从火箭向前发射的光脉冲。它相对火箭和相对地面的速度都是 c。", facts: () => [['u', 'c']] },
  addcurve: { text: "从以 0.6c 运动的火箭上,每个发射速度 u′ 对应的对地速度 u:相对论的和(墨色)向下弯曲,在 u′ = c 时与 c 相交;伽利略的直线(灰色)则越过了它。", facts: () => [["当 u′ = 0.6c 时", `${M.ADD_U.toFixed(3)}c`], ["当 u′ = c 时", 'c']] },
  source: { text: "一个以 0.5c 运动的光源,按它自己的(膨胀了的)时间,每隔相等的时间发出一个波峰。", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "每个波峰都从它发出时光源所在的位置以 c 向外扩展。在前方它们挤在一起;在后方它们散开。", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "前方的观察者看到更高的频率(蓝移),后方的观察者看到更低的频率(红移)。", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "留在地球上的双生子:始终在一个惯性系中,世界线是直线。每个灰色小珠是她的时钟上的一年。", facts: s => [["地球年", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `旅行的双生子:以 ${M.TW.beta}c 出发,掉头,以 ${M.TW.beta}c 返回。每个蓝色小珠是她的时钟上的一年,相隔 γ = ${M.TW_G.toFixed(3)} 个地球年。`, facts: s => [["她的年份", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "旅行者的同时线,在她掉头之前和刚掉头之后。切换参考系使它们摆动,跳过了中间的地球年份。", facts: () => [["去程时在地球上的“现在”", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};

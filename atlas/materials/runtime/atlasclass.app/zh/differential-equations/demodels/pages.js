// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第 2 章", title: "自治方程与模型", sub: "量最终稳定在哪里",
    body: `
      <p class="lede">当变化率只取决于量本身,即 ${t(String.raw`y' = f(y)`)} 时,这个方程是<b>自治</b>的。不用解方程,就能看出它的长期行为。</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>在 <i>f</i>(<i>y</i>) = 0 的地方(<i>y</i> = 0、2 和 6)变化率为零,从那里出发的解会一直待在那里。在它们之间,<i>f</i> 的符号告诉你 <i>y</i> 是上升还是下降。左边那一列箭头,即<b>相线</b>,包含了全部信息:从 2 以下出发,最终到达 0;从 2 以上出发,最终到达 6。</p>
      <p>本章根据变化率建立模型(2.1),读相线(2.2)和稳定性(2.3),观察平衡点随参数变化而消失(2.4),并精确求解一个非线性模型(2.5)。</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "解及其相线",
  },
  {
    kicker: '2.1', title: "建立模型", sub: "流入率减去流出率",
    body: `
      <p class="lede">很多模型来自同一个平衡关系:一个量的变化率,等于它流入的速率减去它流出的速率。</p>
      <p>一个水箱里有 ${M.VOL} L 水。每升含 ${M.CIN} kg 盐的盐水以 ${M.FLOW} L/min 流入,搅拌均匀的混合液以 ${M.FLOW} L/min 流出。设水箱中的盐为 <i>Q</i>(<i>t</i>) kg:</p>
      <ul>
        <li>流入:${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min;</li>
        <li>流出:${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min。</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>这个方程是线性且可分离变量的,它的解是 ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}。经过 ${M.T_CHECK} min 后水箱里有 ${f(M.Q_CHECK)} kg 盐;在 ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min 时,它达到 ${M.QMAX} kg 极限值的一半。</p>
      <p>极限值不用解方程就能知道:当流入等于流出时,盐就不再积累,${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}。这就是流入的浓度 ${M.CIN} kg/L 乘以 ${M.VOL} L。</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "平衡点与相线", sub: "f 的符号决定方向",
    body: `
      <p class="lede">对于 ${t(String.raw`y' = f(y)`)},画出 <i>f</i> 随 <i>y</i> 变化的图像。它的零点就是<b>平衡解</b>,即满足 <i>f</i>(<i>y</i>*) = 0 的常数 <i>y</i>*。</p>
      <p>在坐标轴上方 <i>f</i> &gt; 0,所以 <i>y</i> 增大:轴上的箭头指向右。在轴下方 <i>y</i> 减小:箭头指向左。带有箭头和平衡点的这条轴就是相线。</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 到 2</td><td>2 到 6</td><td>&gt; 6</td></tr>
        <tr><th><i>f</i> 的符号</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> 的运动</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>解沿着直线运动,直到接近某个平衡点,却永远不会到达或穿过它:唯一性不允许这样,因为平衡点本身就是一个解。红点是从 2.05 出发的解,它向 6 攀升。在 |<i>f</i>| 最大的地方它运动得最快。</p>
      <p>因为 <i>f</i> 不含 <i>t</i>,把一个解在时间上平移,得到的仍是一个解。这就是斜率场的每一列都相同的原因。</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) 与相线",
  },
  {
    kicker: '2.3', title: "稳定性", sub: "f 在平衡点处的斜率",
    body: `
      <p class="lede">如果从平衡点附近出发的解一直留在附近并趋近它,这个平衡点就是<b>稳定</b>的;如果这些解远离它,就是<b>不稳定</b>的。</p>
      <p>在 <i>y</i>* 附近,用切线代替 <i>f</i>:${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}。那么与平衡点的距离满足</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>当 ${t(String.raw`f'(y^*) < 0`)} 时它缩小,当 ${t(String.raw`f'(y^*) > 0`)} 时它增大。这里 ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>在 6 附近,间隙按 ${t('e^{-1.2t}')} 的规律缩小:每经过 ${f(Math.LN2 / 1.2)} 个时间单位减半。在 2 附近,间隙每经过 ${f(Math.LN2 / 0.4)} 就翻倍。</p>
      <p>如果 ${t(String.raw`f'(y^*) = 0`)},这个判别法就无能为力。对于 ${t(String.raw`y' = (y - 1)^2`)},<i>y</i> 在 1 的两侧都上升:这是<b>半稳定</b>的,从下方被吸引,从上方被排斥。</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "斜率 f′(y*)",
  },
  {
    kicker: '2.4', title: "分岔", sub: "捕捞一个种群",
    body: `
      <p class="lede">一个鱼群按逻辑斯谛规律增长,渔场每年捕捞 <i>H</i> 条鱼:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>平衡点是 ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)} 的解。由求根公式,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p>当 <i>H</i> = ${M.H_ROUND} 时,它们是 ${f(M.EQ_ROUND[0], 0)} 和 ${f(M.EQ_ROUND[1], 0)}。较大的那个是稳定的,是渔场的稳定状态。较小的那个是不稳定的:种群一旦被压到它以下就会崩溃。</p>
      <p>随着 <i>H</i> 增大,两个平衡点相互靠近,在 ${t(String.raw`H = rK/4 = ${M.HMAX}`)}(增长率的峰值)处相遇并消失。捕捞量再大,对每个 <i>P</i> 都有 <i>P</i>′ &lt; 0,不论种群起初有多大,最终都会灭绝。</p>
      <p>当参数经过某个值时,平衡点发生突变,称为<b>分岔</b>;这一种,即两个平衡点合并并消失,称为鞍结分岔。图中画出平衡点随 <i>H</i> 的变化:稳定的分支用实线,不稳定的用虚线。</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "平衡点随捕捞量 H 的变化",
  },
  {
    kicker: '2.5', title: "一个非线性模型", sub: "在二次阻力下下落",
    body: `
      <p class="lede">在跳伞者的速度下,空气阻力与速度的平方成正比。质量 <i>m</i> = ${M.MASS} kg,阻力系数 <i>c</i> = ${M.CD} kg/m:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>它是自治的,它的相线在 <i>v</i> &gt; 0 上有一个平衡点:${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s,稳定。</p>
      <p>它也是可分离变量的。用部分分式,${t(String.raw`\int \frac{dv}{g - kv^2}`)} 给出</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>当 <i>t</i> 很小时,tanh <i>x</i> ≈ <i>x</i>,所以 <i>v</i> ≈ <i>gt</i>:一开始是自由下落(虚线)。当 ${t(String.raw`\tanh x = 0.9`)},即 <i>t</i> ≈ ${f(M.T90)} s 时,跳伞者达到终端速度的 90%。</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "斜率只取决于 y,所以每一列线段都相同。", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "常数解 y = 0、2、6,在这些位置斜率为零。", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "六个解。从 2 以下出发的解下沉到 0,从 2 以上出发的解上升或下降到 6。没有一个解穿过平衡点。",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "相线:y 轴,箭头表示 f 的符号,实心点表示稳定平衡点,空心点表示不稳定平衡点。",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `一个搅拌均匀的 ${M.VOL} L 水箱。流入与流出相等,所以体积始终不变。`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `浓度为 ${M.CIN} kg/L 的盐水以 ${M.FLOW} L/min 流入;混合液以 ${M.FLOW} L/min 流出,浓度为水箱中的浓度 Q/${M.VOL}。`,
    facts: () => [["盐的流入", `${M.RATE_IN} kg/min`], ["盐的流出", `Q/${M.TAU} kg/min`]] },
  salt: { text: "水箱中溶解的盐,向流入液的浓度逐渐积累。",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `解 Q = ${M.QMAX}(1 − e^(−t/${M.TAU}))。`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["极限的一半,位于", `${ff(M.T_HALF)} min`]] },
  now: { text: "切线的斜率就是方程给出的变化率:1 − Q/20 kg/min,随着水箱充满而变小。",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `当 Q/${M.TAU} = ${M.RATE_IN} 时流入等于流出,此时 Q 为 ${M.QMAX} kg。`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "方程的右边 f(y) = −0.05y(y − 2)(y − 6),作为 y 的函数。它的零点就是平衡点。",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "y 轴上的箭头:图像在轴上方的地方向右(y 增大),在轴下方的地方向左。", facts: () => [["上升区间", '(−∞, 0), (2, 6)'], ["下降区间", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "实心:稳定(两侧的箭头都指向它)。空心:不稳定(箭头指离它)。", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "从 y = 2.05 出发的解:它在轴上的值,以及它上方的变化率 f(y)。",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "f 在它的零点处的切线。向下倾斜表示稳定,向上倾斜表示不稳定。", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "较大的平衡点 500(1 + √(1 − H/125)):稳定,种群最终稳定在这里。", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "较小的平衡点 500(1 − √(1 − H/125)):不稳定,是一个阈值。", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `当 H = ${M.HMAX} 时,两个平衡点在 P = ${M.K_H / 2} 处相遇,此后不再有平衡点。`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "当前捕捞量对应的相线,竖直画出:在两个平衡点之间向上,在它们之外向下。",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "无平衡点:崩溃"]]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}),从静止开始。`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "没有空气时,v = gt。在最初的一两秒内,跳伞者的速度与它非常接近。", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `重力与阻力在 v = √(mg/c) 时平衡。圆点标出它的 90%,即 ${ff(0.9 * M.VT, 1)} m/s。`, facts: () => [['terminal', `${M.VT} m/s`], ["90% 时刻", `${ff(M.T90)} s`]] },
  dragNow: { text: "加速度 9.8 − v²/320,即曲线的斜率。", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};

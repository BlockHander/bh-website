// Chapter 4, page by page: fluid in motion, described as a field, held together by conservation of mass, and
// traded between pressure, speed and height by Bernoulli. Text on the left page; on the right, the camera, the one
// lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const B = M.BERN, N = M.NOZ, J = M.JET, E = M.EGL;
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "流场与伯努利方程", sub: "运动中的流体",
    body: `
      <p class="lede">运动的流体不是一个只有一个速度的物体。其中每一点都有各自的速度，所以流体力学把流动描述为<b>速度场</b>：每一点、每一时刻都有一个速度。</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>图中是水笔直流向一面墙并转向一侧：<i>u</i> = <i>kx</i>，<i>v</i> = −<i>ky</i>，其中 <i>k</i> = ${M.K} s⁻¹。原点处速度为零，这是一个<b>驻点</b>。这里没有任何量依赖于时间，所以流动是<b>定常</b>的。</p>
      <p><b>流线</b>是处处与速度相切的线。沿流线，d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>，积分得</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>这是一族双曲线。在定常流中，流线同时也是粒子走过的路径：蓝色的点沿流线流入，靠近墙时减速，然后向两侧加速离开。</p>`,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "流向墙面",
  },
  {
    kicker: '4.1', title: "跟踪一个粒子", sub: "拉格朗日观点与欧拉观点",
    body: `
      <p class="lede">观察流动有两种方式。跟着一个粒子，记录它的遭遇（<b>拉格朗日</b>观点）；或者站在一点，记录经过那里的东西（<b>欧拉</b>观点）。流体力学多用第二种，因为场是可以测量的。</p>
      <p>位于 (2, 1) 的探头读到的速度永远相同：流动是定常的。可是从 (${M.P41.x0}, ${M.P41.y0}) 释放的粒子，速度从 ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s 减慢，转向，再加速。它之所以加速，是因为它<i>移动</i>到了速度不同的地方。粒子的加速度就是速度场的<b>物质导数</b>：</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>这里当地项为零，而对流项不为零：</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>在探头处，|<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²。定常流并不意味着没有加速度。</p>`,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "一个粒子和一个探头",
  },
  {
    kicker: '4.2', title: "质量守恒", sub: "流入多少,流出多少",
    body: `
      <p class="lede">质量既不会凭空产生，也不会消失，所以在管道的定常流中，每秒通过每个截面的质量都相同。对于密度不变的液体，体积流量也相同：</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>其中 <i>V</i> 是截面上的平均速度。水以 ${f(N.V1, 0)} m/s 的速度通过直径 ${f(N.D1 * 100, 0)} cm 的管道进入喷嘴：</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>直径减半，面积变为四分之一，所以水的速度必须变为 4 倍。质量流量为 ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s，每个截面上都一样。</p>
      <p>看那些点：两点之间的每一片水体积相同，所以进入窄端时这些水片被拉长。这就是用拇指按住水管口，水会喷得很远的原因。</p>`,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "水流过喷嘴",
  },
  {
    kicker: '4.3', title: "伯努利方程", sub: "压强、速度与高度的相互转换",
    body: `
      <p class="lede">对沿流线运动的一个粒子应用牛顿第二定律，不计摩擦：它受的力只有压力和重力。沿流线积分，对于定常不可压缩流，</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>沿一条流线成立。除以 γ 后，每一项都是一个高度，即<b>水头</b>：压强水头 <i>p</i>/γ、速度水头 <i>V</i>²/2<i>g</i> 和位置水头 <i>z</i>。它们的和，即总水头，保持不变。</p>
      <p>管道在爬升 ${B.z2} m 的同时，从 ${f(B.D1 * 100, 0)} cm 收窄到 ${f(B.D2 * 100, 0)} cm。在截面 1 处，<i>p</i> = ${kPa(B.p1, 0)}，<i>V</i> = ${B.V1} m/s；由连续性方程得 <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s，再由伯努利方程得</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>结果为 ${kPa(M.bernP2(), 1)}。用水头表示：</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>压强共下降 ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa，其中 ${f(M.GAMMA * B.z2 / 1000, 1)} kPa 用于爬升，${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa 用于加速。伯努利方程的可靠程度取决于它的假设：定常、不可压缩、无摩擦、沿同一条流线。</p>`,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "边爬升边收窄的管道",
  },
  {
    kicker: '4.4', title: "静压、动压与驻点压强", sub: "用一根管子测速度",
    body: `
      <p class="lede">流线遇到物体的前端时，流体停住。在同一高度，对上游一点与这个驻点之间应用伯努利方程，得</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p><b>皮托静压管</b>把两者都测出来：前端的孔 3 迎着来流，感受到驻点压强；侧面的孔 4 与来流平行，感受到静压。它们的差给出速度：</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>在 ${M.PITOT.V} m/s 的空气中（ρ = ${M.RHO_AIR} kg/m³），½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa，能把水测压计的液面抬高 ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm。读数与 <i>V</i>² 成正比：在 ${f(M.PITOT.V / 2, 1)} m/s 时，高度只有四分之一。每架客机都装有皮托管来测空速。</p>
      ${rows(['airspeed', '½ρV²', "水柱"], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa`, `${f(M.manoH(v) * 1000, 1)} mm`]))}`,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "气流中的皮托静压管",
  },
  {
    kicker: '4.5', title: "自由射流", sub: "托里拆利与缩流断面",
    body: `
      <p class="lede">水从水面下 ${J.h} m 处的一个小孔流出水箱：取一条从水面（静止，大气压）到射流（大气压）的流线。压强项消去，高度变成速度：</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>这就是从同样高度落下的石头的速度（托里拆利，1643 年）。射流一旦流出，各处都是大气压，所以每一滴水都是一个抛体。从 ${J.yh} m 高处，它下落 ${f(M.jetFlight(), 3)} s，落在 ${f(M.jetRange(), 2)} m 远处：2√(<i>hy</i>)。</p>
      <p>流量并不简单地等于孔的面积乘以 <i>V</i>。流线无法在锐边孔处急转弯，所以射流刚出孔就继续收窄，形成<b>缩流断面</b>，约为孔面积的 ${f(J.Cc * 100, 0)}%。取 <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s、<i>C<sub>c</sub></i> = ${J.Cc}，</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div>`,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "水箱中的射流",
  },
  {
    kicker: '4.6', title: "流量计", sub: "文丘里流量计",
    body: `
      <p class="lede">把管道平滑地收缩成喉部，再重新放大。水在喉部加速，所以压强下降。测出这个压降，再由连续性方程和伯努利方程就能得到流量，其中 β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>：</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>这个流量计从 ${f(M.VEN.D1 * 100, 0)} cm 收缩到 ${f(M.VEN.D2 * 100, 1)} cm 的喉部（β = ${f(M.beta(), 1)}）。压降为 ${kPa(M.VEN.dp, 0)}，意味着</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>喉部速度，所以 <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s。跨接在流量计上的水银 U 形管把压降显示为 Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm。压降与 <i>Q</i>² 成正比，所以流量减半时，压降读数只有四分之一。</p>
      <p>真实的流量计因为忽略了摩擦，读数会略微偏高；用接近 0.98 的流量系数来修正。喉部之后平滑的扩散段能回收大部分压强，所以文丘里管比普通孔板浪费的能量少得多。</p>`,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "带水银 U 形管的文丘里流量计",
  },
  {
    kicker: '4.7', title: "能量线与水力坡度线", sub: "把伯努利方程画成图",
    body: `
      <p class="lede">沿管道画出总水头，就得到<b>能量线</b>（EGL）。去掉速度水头，就得到<b>水力坡度线</b>（HGL）：即接在管道上的测压管中水能升到的高度。</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>没有摩擦时，能量线在水库液面 ${E.H} m 的高度上是平的。比液面低 ${f(E.H - E.z, 0)} m 的喷嘴决定了速度：<i>V</i><sub>jet</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s，所以在直径 ${f(E.D * 100, 0)} cm 的管中 <i>V</i> = ${f(M.eglVpipe(), 2)} m/s，且</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>沿管道的各根测压管中的水都升到这条线。在喷嘴出口处压强为大气压，所以水力坡度线下降到射流本身。</p>
      <p>管道凸起到水力坡度线之上的地方，管内压强低于大气压。凸得足够高时，压强会降到蒸气压（20 °C 时为 ${f(M.PV / 1000, 2)} kPa）：水沸腾，这就是<b>气蚀</b>。这里要出现这种情况，需要在基准面之上 ${f(M.liftLimit(), 1)} m 处有一个凸起，即比水力坡度线高 ${f(M.liftLimit() - M.hglPipe(), 1)} m。第 6 章会加入摩擦，使这两条线都向下倾斜。</p>`,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "通过喷嘴放水的水库",
  },
];

export const PLATES = {
  flow: { text: "u = kx、v = −ky 的流线：双曲线 xy = C。流线密集的地方，流动快；靠近驻点处，流线散开，流动变慢。", facts: () => [['k', `${M.K} s⁻¹`], ["(2, 1) 处的速率", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["(0, 0) 处的速率", "0（驻点）"]] },
  vfield: { text: "场中每一点上都有一个箭头：方向就是速度的方向，长度就是速率。描述流动的是场，而不是某一个粒子。", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²)"]] },
  particle: { text: "粒子的速度（蓝）和加速度（红）。它的路径是一条流线，因为流动是定常的。", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "场中的一个固定点。经过它的粒子一个个不同，但它读到的速度始终不变：∂V/∂t = 0。", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s`], ['∂V/∂t', '0'], ["经过的粒子的 a", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "每个截面每秒通过的体积相同，所以速率与 1/D² 成正比。图按实物的 6 倍绘制。", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "管道上升 3 m（按实际绘制），而直径减半（按 3 倍绘制）。速度升为 4 倍；压强下降来补偿这两者。", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "每根柱子叠放着位置水头（深色）、压强水头（纸色）和速度水头（蓝色）。柱子各不相同，但顶端都落在同一条红线上。", facts: () => [["截面 1 处的总水头", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["截面 2 处的总水头", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["截面 2 处的 V²/2g", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "空气在前端（红色）停住：该处压强等于静压加上 ½ρV²。侧面的孔感受到空气从旁边滑过，是静压。", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa`], ["空气的 ρ", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "测压计与孔 3 和孔 4 相连。静压一侧的水位高出 h，且 γh = p₃ − p₄。水柱按 5 倍绘制。", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄", `${f(M.dynP(V), 0)} Pa`], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ)", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "液面静止，处于大气压下。它高出孔 h 的总水头，在孔处全部变成了速度。", facts: () => [["水头 h", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["孔的高度", `${J.yh} m`]] },
  jet: { text: "自由射流：内外都是大气压，所以每一滴水只受重力，射流是一条抛物线。", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["飞行时间", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61)", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "平滑收缩到喉部，再缓慢扩张回去。流速在喉部增大到 4 倍（β = 0.5）；那里的压强下降。", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "水下的水银（深色）：喉部一侧的液柱更高，因为喉部压强更低。其高度按 3 倍绘制。", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂", kPa(M.venDp(Q), 1)], ["水银柱高差 Δh", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["水银的相对密度 SG", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `直径 ${f(E.D * 100, 0)} cm 的管道，末端接直径 ${f(E.d * 100, 0)} cm 的喷嘴。接在上面的细管是测压管：各管中的水都升到管道的压强水头。`, facts: () => [["管中的 V", `${f(M.eglVpipe(), 2)} m/s`], ["喷嘴处的 V", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "能量线（红）是总水头；水力坡度线（蓝）比它低 V²/2g。管道流速增大的地方，两者之间的间距变大。", facts: () => [['EGL', `${E.H} m`], ["管中的水力坡度线", `${f(M.hglPipe(), 2)} m`], ["管中的压强水头", `${f(M.hglPipe() - E.z, 2)} m`], ["此线以上会气蚀", `${f(M.liftLimit(), 1)} m`]] },
};

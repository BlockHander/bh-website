// Chapter 3, page by page: the forces still water puts on walls, gates and floating things, and water that moves
// as a solid. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 5 });
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;
const ph = (k, s) => M.phase(k, s);
const Q = M.GATE, R = M.ARC.R;

export const PAGES = [
  {
    kicker: "第 3 章", title: "曲面受力与浮力", sub: "把压强加起来",
    body: `
      <p class="lede">第 2 章给出了静水中每一点的压强。设计大坝、闸门或船体的工程师需要的是合力：一个力，有多大，作用在哪里。</p>
      <p>在一堵宽 ${M.WALL.b} m、挡水深 ${M.WALL.H} m 的竖直墙上，压强从水面处的零增大到底部的 γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa。把它画成箭头，就是一个三角形：<b>压强棱柱</b>。它的体积就是力，而力通过它的形心作用：</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>三角形的形心在从宽端往上三分之一处，所以 <i>F<sub>R</sub></i> 作用在底部上方 ${f(M.WALL.H / 3, 0)} m、水面下方 ${f(M.wallYR(M.WALL.H), 0)} m 处。力与深度的<i>平方</i>成正比：水深加倍，力变为 4 倍，这就是大坝底部最厚的原因。</p>
      <p>大气压没有计入，因为它同时推墙的两侧，相互抵消：本章所有压强都是表压。</p>`,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "墙及其压强棱柱",
  },
  {
    kicker: '3.1', title: "平面上的力", sub: "F = γ h_c A",
    body: `
      <p class="lede">对任意角度的任意平面，把其上的 <i>p dA</i> = γ<i>h dA</i> 加起来。<i>h dA</i> 的积分等于面积乘以形心的深度，所以结果很简单：</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>无论形状和倾斜程度如何，力的大小都是形心处的压强乘以面积。方向垂直于表面。</p>
      <p>闸门为 ${Q.L} m × ${Q.b} m，位于倾角 ${Q.theta}° 的墙上，上边缘沿斜坡向下 ${Q.y1} m。它的形心沿斜坡向下 ${f(M.gateYc(), 2)} m，所以</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>水位升降时，<i>h<sub>c</sub></i> 随之一比一地变化，力也是如此。</p>`,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "倾斜的闸门",
  },
  {
    kicker: '3.2', title: "压力中心", sub: "力的作用点",
    body: `
      <p class="lede">力并不作用在形心上。压强随深度增大，所以表面的下部受力更大，合力作用在更低的位置，即<b>压力中心</b>。对液面线取力矩平衡，得</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>其中 <i>y</i> 是从自由液面起沿表面所在平面量取的距离，<i>I<sub>xc</sub></i> 是面积对过形心的水平轴的二阶矩（矩形为 <i>bh</i>³/12）。</p>
      ${rows(["闸门顶部", 'y_c', 'y_R', "y_R − y_c"], [0, 0.5, 1.5, 3].map(d => [`向下 ${f(d, 1)} m`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>位于水面的 ${M.COP.h} m 闸门，其压力中心在向下三分之二处。把它放得更深，作用在上面的压强就更接近均匀：两者的间距按 1/<i>y<sub>c</sub></i> 缩小。对于 3.1 中的倾斜闸门，<i>y<sub>R</sub></i> = 沿斜坡向下 ${f(M.gateYR(), 3)} m，比形心低 ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm。</p>`,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "下沉的闸门",
  },
  {
    kicker: '3.3', title: "曲面", sub: "把力分成两部分",
    body: `
      <p class="lede">在曲面上，压强箭头指向各个方向，所以要分成几部分来相加。画出与表面接触的那部分水的受力图，并使它平衡：</p>
      <ul>
        <li><b>水平分力</b> <i>F<sub>H</sub></i> 等于作用在该曲面竖直投影上的力：一个 ${R} m × ${M.ARC.b} m 的平面矩形，即 ${kN(M.arcFH(), 2)}。</li>
        <li><b>竖直分力</b> <i>F<sub>V</sub></i> 等于曲面上方直到自由液面的水的重量：四分之一圆的水，γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}。</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>对于圆弧闸门，要找出力的作用位置有一条捷径：每个压强箭头都沿半径方向，所以合力通过圆心。这就是溢洪道上的弧形（泰恩特）闸门绕圆心处的销轴转动的原因：水的推力对它不产生力矩。</p>`,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "四分之一圆弧闸门",
  },
  {
    kicker: '3.4', title: "浮力", sub: "阿基米德原理",
    body: `
      <p class="lede">浸没物体的每个表面都受到压强的作用，而底部比顶部更深，所以总的推力向上。其大小恰好等于物体排开的流体的重量：</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>它通过排开体积的形心作用，这个点叫<b>浮心</b>。（设想把物体换成水：那团水会原地漂浮，所以周围的压强必须恰好托住它的重量。）</p>
      <p>混凝土球的直径为 ${f(M.BALL.r * 200, 0)} cm，体积 ${f(M.ballV(), 4)} m³，重 ${f(M.ballW(), 0)} N。完全浸入时，它排开 ${f(M.ballV() * M.RHO_W, 1)} kg 的水，所以 <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N，缆绳只承受 ${f(M.tension(2 * M.BALL.r), 0)} N，是它重量的 ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}%。</p>
      <p>部分浸入时，排开的体积是一个球冠，浸入深度为 <i>s</i> 时为 π<i>s</i>²(3<i>r</i> − <i>s</i>)/3，浮力先缓慢增大，再快速增大，然后又缓慢增大。完全浸没后就不再增大：深度无关紧要。</p>`,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "放入水中的球",
  },
  {
    kicker: '3.5', title: "稳定性", sub: "为什么有些东西能直立漂浮",
    body: `
      <p class="lede">漂浮体在其重力（通过重心 G）与浮力（通过浮心 B）大小相等且在同一条竖直线上时处于平衡。它是否<i>稳定</i>，取决于它倾斜时发生什么。</p>
      <p>让箱子横倾，它排开的水的形状就会改变：低的一侧排开得多，高的一侧排开得少，所以浮心 B 向低的一侧移动。浮力的作用线现在与中线相交于<b>稳心</b> M。如果 M 在 G 之上，重力和浮力就构成一个力偶，把箱子扶回直立。</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>其中 <i>I</i> 是水线面对横摇轴的二阶矩，<i>V</i> 是排水体积。对这个宽 ${M.BARGE.B} m、吃水 ${f(M.draft(), 1)} m 的箱子：<i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m，<i>KB</i> = ${f(M.KB(), 2)} m，<i>KG</i> = ${f(M.KG(), 2)} m，所以 <i>GM</i> = ${f(M.GM(), 3)} m：稳定。</p>
      <p>水线面越宽，<i>I</i> 越大：这就是木筏不易倾覆，而圆木容易翻滚的原因。</p>`,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "漂浮的箱子在横摇",
  },
  {
    kicker: '3.6', title: "刚体运动：加速", sub: "倾斜的自由液面",
    body: `
      <p class="lede">流体静力学还包括不发生剪切而运动的流体：每个粒子的加速度都相同，就像被冻成了固体。这时，流体微元的牛顿第二定律代替了静力平衡：</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>等压线（包括自由液面）倾斜，使其垂直于有效重力 <b>g</b> − <b>a</b>：</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p>在 <i>a<sub>x</sub></i> = ${M.CART.a} m/s² 时，液面倾斜 ${f(M.surfDeg(M.CART.a), 1)}°，在长 ${M.CART.w} m 的水箱中，水沿后壁上升 ${f(M.rearRise(M.CART.a) * 100, 1)} cm。油罐车要在刹车时不让液体溢出，就需要预留这么多的干舷。</p>`,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "加速小车上的水箱",
  },
  {
    kicker: '3.7', title: "刚体运动：旋转", sub: "抛物面形的自由液面",
    body: `
      <p class="lede">让一罐水稳定地旋转，一旦壁面把水全部带到同样的转速，它就像固体一样转动：每个粒子都在圆周上运动，以 <i>rω</i>² 的加速度指向转轴。压强必须向外增大来提供这个加速度，∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>²，自由液面成为一个抛物面：</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>在半径 ${f(M.SPIN.R * 100, 0)} cm 的罐中，转速为 ${M.SPIN.w} rad/s（${f(M.rpm(M.SPIN.w), 0)} rpm）时，壁处的水面比中心高 ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm。抛物面恰好占其外围圆柱体积的一半，所以中心下降这个高度的一半，即 ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm，壁处则上升另一半。</p>
      <p>让一桶熔融的玻璃或水银旋转，表面就是一面完美的抛物面镜：液体镜面望远镜就是这样制成的。</p>`,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "旋转的水罐",
  },
];

export const PLATES = {
  wall: { text: "墙承受整个压强棱柱。它在底部的弯矩是 F_R 乘以 H/3，与深度的三次方成正比。", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2", kN(M.wallF(h))], ["底部的力矩", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "压强棱柱：每个深度处的 γh，用箭头画出。它的体积就是力；它的形心在向上三分之一处，力就作用在那里。", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["底部压强 γh", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["作用深度", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "闸门：各处压强都垂直于它，并沿斜坡向下增大。合力等于形心处的压强乘以它的面积。", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `沿斜面 ${f(M.gateYR(q), 3)} m`]]; } },
  gate2: { text: "形心（墨色）和压力中心（红色）。两者之间的间距为 I/(y_c A)，闸门越深，间距越小。", facts: s => { const d = M.copTop(ph('cop', s)); return [["上边缘的深度", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "闸门所受的压强，每个箭头都沿半径方向。它们合成一个通过圆心的力。", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["底部压强", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H 是作用在竖直投影上的力；F_V 是闸门上方四分之一圆的水的重量。它们的合力通过圆心。", facts: () => [["F_H = γ(R/2)(Rb)", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["水平线以下的角度", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "球所受的力：重力向下，拉力和浮力向上。它们在每个深度都平衡，所以缆绳的拉力是重力减去浮力。", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(M.BALL.r * 200, 0)} 中的 ${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm`], ["排开的体积 V", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G 在箱子中不动；箱子横倾时 B 移向低的一侧；浮力的作用线在 G 之上的 M 点与中线相交，所以力偶把箱子扶正。", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["B 向侧面移动", `${f(M.bShift(t).y * 100, 1)} cm`], ["回复力臂 GZ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "自由液面垂直于 g − a，即加速的水箱中水感受到的重力。", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["后壁处升高", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "每个粒子都沿圆周运动；向外增大的压强提供了它的向心加速度，自由液面随压强而变。", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["壁处比中心高出", `${f(M.paraRise(w) * 100, 1)} cm`], ["中心处的深度", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["壁处的深度", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};

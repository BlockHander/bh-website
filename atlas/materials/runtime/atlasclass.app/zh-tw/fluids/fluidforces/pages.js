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
    kicker: "第 3 章", title: "作用於表面的力與浮力", sub: "把壓力加起來",
    body: `
      <p class="lede">第 2 章給出了靜止的水中每一點的壓力。設計水壩、閘門或船體的工程師，需要的是總和：一個力，它有多大，作用在哪裡。</p>
      <p>在寬 ${M.WALL.b} m、擋住 ${M.WALL.H} m 深的水的垂直牆上，壓力從水面的零，增加到底部的 γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa。畫成箭頭，就形成一個三角形：<b>壓力柱體</b>。它的體積就是力，而力通過它的形心作用：</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>三角形的形心，在從寬的那一端往上三分之一處，所以 <i>F<sub>R</sub></i> 作用在底部上方 ${f(M.WALL.H / 3, 0)} m、水面下方 ${f(M.wallYR(M.WALL.H), 0)} m 處。力與深度的<i>平方</i>成正比：水加倍，力變成四倍，這就是水壩底部最厚的原因。</p>
      <p>大氣壓力被省略，因為它對牆的兩側都有作用而互相抵消：本章所有的壓力都是錶壓。</p>`,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "牆與它的壓力柱體",
  },
  {
    kicker: '3.1', title: "作用於平面的力", sub: "F = γ h_c A",
    body: `
      <p class="lede">對任何平面，不論角度如何，把它上面的 <i>p dA</i> = γ<i>h dA</i> 加起來。<i>h dA</i> 的積分，等於面積乘以形心的深度，所以答案很簡單：</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>不論形狀或傾斜程度，大小都是形心處的壓力乘以面積。方向則垂直於表面。</p>
      <p>閘門是 ${Q.L} m × ${Q.b} m，位於傾斜 ${Q.theta}° 的牆上，它的上緣沿斜面往下 ${Q.y1} m。它的形心沿斜面往下 ${f(M.gateYc(), 2)} m，所以</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>隨著水位升降，<i>h<sub>c</sub></i> 也一對一地跟著變，力也是如此。</p>`,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "傾斜的閘門",
  },
  {
    kicker: '3.2', title: "壓力中心", sub: "力作用在哪裡",
    body: `
      <p class="lede">力不在形心上。壓力隨深度增加，所以表面的下半部被推得更用力，合力就作用在更低的地方，也就是<b>壓力中心</b>。對水面線取力矩平衡，得到</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>其中 <i>y</i> 是沿著表面所在的平面，從自由液面量起的距離，<i>I<sub>xc</sub></i> 是面積對通過形心的水平軸的二次矩（矩形為 <i>bh</i>³/12）。</p>
      ${rows(["閘門頂端", 'y_c', 'y_R', "y_R − y_c"], [0, 0.5, 1.5, 3].map(d => [`向下 ${f(d, 1)} m`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>位於水面的 ${M.COP.h} m 閘門，壓力中心在往下三分之二處。把它降低，作用在它上面的壓力就更接近均勻：間距縮小，按 1/<i>y<sub>c</sub></i> 變化。對 3.1 節的傾斜閘門，<i>y<sub>R</sub></i> = 沿斜面往下 ${f(M.gateYR(), 3)} m，在形心下方 ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm。</p>`,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "越沉越深的閘門",
  },
  {
    kicker: '3.3', title: "曲面", sub: "把力分成兩部分",
    body: `
      <p class="lede">在曲面上，壓力箭頭指向四面八方，所以要分成幾部分來相加。畫出接觸表面的水的自由體圖，使它平衡：</p>
      <ul>
        <li><b>水平分量</b> <i>F<sub>H</sub></i> 等於作用在表面垂直投影上的力：一個 ${R} m × ${M.ARC.b} m 的平面矩形，${kN(M.arcFH(), 2)}。</li>
        <li><b>垂直分量</b> <i>F<sub>V</sub></i> 等於表面上方、直到自由液面的水重：一個四分之一圓的水，γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}。</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>對圓弧形閘門，要找出力的作用位置有個捷徑：每個壓力箭頭都沿著半徑方向，所以合力通過圓心。這就是為什麼溢洪道上的弧形（Tainter）閘門，以中心的銷軸轉動：水的推力對它不產生力矩。</p>`,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "四分之一圓閘門",
  },
  {
    kicker: '3.4', title: "浮力", sub: "阿基米德原理",
    body: `
      <p class="lede">沒入水中的物體，每個表面都受到壓力推擠，而且底部比頂部更深，所以總推力向上。它的大小恰好等於物體排開的流體的重量：</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>而且它通過排開體積的形心作用，這個點稱為<b>浮力中心</b>。（想像把物體換成水：那些水會浮在原處，所以周圍的壓力必須恰好撐住它的重量。）</p>
      <p>這顆混凝土球的直徑是 ${f(M.BALL.r * 200, 0)} cm：體積 ${f(M.ballV(), 4)} m³，重 ${f(M.ballW(), 0)} N。完全沒入時，它排開 ${f(M.ballV() * M.RHO_W, 1)} kg 的水，所以 <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N，纜繩只需承受 ${f(M.tension(2 * M.BALL.r), 0)} N，是它重量的 ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}%。</p>
      <p>部分沒入時，排開的體積是球冠，沒入深度為 <i>s</i> 時是 π<i>s</i>²(3<i>r</i> − <i>s</i>)/3，浮力先緩慢增加，接著快速增加，然後又變慢。一旦完全沒入，它就不再增加：深度並不重要。</p>`,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "放入水中的球",
  },
  {
    kicker: '3.5', title: "穩定性", sub: "為什麼有些東西能直立漂浮",
    body: `
      <p class="lede">當漂浮物體的重量（通過重心 G）與浮力（通過浮力中心 B）相等，且在同一條鉛直線上時，物體處於平衡。它是否<i>穩定</i>，取決於它傾斜時會發生什麼事。</p>
      <p>把方塊傾斜，它排開的水的形狀就會改變：低的一側更多，高的一側更少，所以 B 向低的一側移動。浮力的作用線現在與中心線相交於<b>定傾中心</b> M。如果 M 在 G 之上，重量與浮力就形成一個力偶，把方塊扶正。</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>其中 <i>I</i> 是水線面積對橫搖軸的二次矩，<i>V</i> 是排開的體積。對這個寬 ${M.BARGE.B} m、吃水 ${f(M.draft(), 1)} m 的方塊：<i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m，<i>KB</i> = ${f(M.KB(), 2)} m，<i>KG</i> = ${f(M.KG(), 2)} m，所以 <i>GM</i> = ${f(M.GM(), 3)} m：穩定。</p>
      <p>寬的水線使 <i>I</i> 很大：這就是為什麼木筏很難翻倒，而圓木很容易滾動。</p>`,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "漂浮的方塊，正在橫搖",
  },
  {
    kicker: '3.6', title: "剛體運動：加速", sub: "傾斜的自由液面",
    body: `
      <p class="lede">流體靜力學也涵蓋不產生剪切而運動的流體：每個粒子都有相同的加速度，如同凍成固體一般。這時，流體元素的牛頓第二運動定律取代了靜水平衡：</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>等壓線（包括自由液面）會傾斜，使它們垂直於有效重力 <b>g</b> − <b>a</b>：</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p>在 <i>a<sub>x</sub></i> = ${M.CART.a} m/s² 時，液面傾斜 ${f(M.surfDeg(M.CART.a), 1)}°，在長 ${M.CART.w} m 的水箱中，水會沿後壁爬升 ${f(M.rearRise(M.CART.a) * 100, 1)} cm。油罐車要在煞車時不讓液體濺出，就需要這麼多的乾舷高度。</p>`,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "加速的小車上的水箱",
  },
  {
    kicker: '3.7', title: "剛體運動：旋轉", sub: "拋物面的自由液面",
    body: `
      <p class="lede">讓一罐水穩定地旋轉，等罐壁把水全部帶到同樣的轉速後，它就像固體一樣旋轉：每個粒子都沿著圓周運動，以 <i>rω</i>² 朝軸線加速。壓力必須向外增加來提供它，∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>²，自由液面就變成拋物面：</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>在 ${M.SPIN.w} rad/s（${f(M.rpm(M.SPIN.w), 0)} rpm）下，半徑 ${f(M.SPIN.R * 100, 0)} cm 的罐子裡，壁處的水面比中心的水面高 ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm。拋物面恰好容納它外圍圓柱體一半的體積，所以中心下降其中的一半，即 ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm，壁處則上升另外一半。</p>
      <p>讓一桶熔融的玻璃或水銀旋轉，液面就是完美的拋物面鏡：液體鏡面望遠鏡就是這樣製成的。</p>`,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "旋轉的一罐水",
  },
];

export const PLATES = {
  wall: { text: "牆承受整個壓力柱體。它在底部的彎矩是 F_R 乘以 H/3，與深度的立方成正比。", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2", kN(M.wallF(h))], ["底部的力矩", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "壓力柱體：每個深度的 γh，畫成箭頭。它的體積就是力；它的形心在往上三分之一處，就是力的作用點。", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["底部壓力 γh", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["作用在深度", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "閘門：各處的壓力都垂直於它，沿斜面往下增加。總力是形心處的壓力乘以它的面積。", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `沿斜面 ${f(M.gateYR(q), 3)} m`]]; } },
  gate2: { text: "形心（墨色）與壓力中心（紅色）。兩者之間的間距是 I/(y_c A)，閘門越深，它就越小。", facts: s => { const d = M.copTop(ph('cop', s)); return [["上緣深度", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "閘門上的壓力，每個箭頭都沿著半徑。它們合成一個通過圓心的力。", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["底部的壓力", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H 是作用在垂直投影上的力；F_V 是閘門上方四分之一圓的水的重量。它們的合力通過圓心。", facts: () => [["F_H = γ(R/2)(Rb)", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["低於水平的角度", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "球所受的力：重量向下，張力與浮力向上。它們在每個深度都平衡，所以纜繩的張力是重量減去浮力。", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm，共 ${f(M.BALL.r * 200, 0)}`], ["排開的體積 V", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G 在方塊中不動；方塊傾斜時，B 移向低的一側；浮力的作用線與中心線交於 G 之上的 M，所以力偶把方塊扶正。", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["B 向側面移動", `${f(M.bShift(t).y * 100, 1)} cm`], ["復原力臂 GZ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "自由液面垂直於 g − a，也就是加速的水箱中的水所感受到的重力。", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["後方升高", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "每個粒子沿圓周運動；向外增加的壓力提供它的向心加速度，自由液面隨著壓力而變。", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["壁處比中心高", `${f(M.paraRise(w) * 100, 1)} cm`], ["中心深度", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["壁處深度", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};

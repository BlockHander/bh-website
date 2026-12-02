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
    kicker: "第 4 章", title: "流場與白努利方程式", sub: "運動中的流體",
    body: `
      <p class="lede">運動中的流體不是只有單一速度的單一物體。其中每一點都有自己的速度，所以流體力學把流動描述成<b>速度場</b>：每一點、每一瞬間都有一個速度。</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>圖中是水筆直流向一面牆，再轉向旁邊：<i>u</i> = <i>kx</i>，<i>v</i> = −<i>ky</i>，<i>k</i> = ${M.K} s⁻¹。在原點處速度為零，這是<b>停滯點</b>。這裡的一切都不隨時間改變，所以這是<b>穩定流</b>。</p>
      <p><b>流線</b>是處處與速度相切的線。沿著流線，d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>，積分後得到</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>這是一族雙曲線。在穩定流中，流線也是粒子走過的路徑：藍色圓點沿著流線前進，靠近牆時減速，然後朝兩側加速離去。</p>`,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "流向牆面的流動",
  },
  {
    kicker: '4.1', title: "跟著一個粒子走", sub: "拉格朗日觀點與歐拉觀點",
    body: `
      <p class="lede">觀察流動有兩種方式。跟著一個粒子，記錄它發生的事（<b>拉格朗日</b>觀點）；或是站在一個點上，記錄經過的東西（<b>歐拉</b>觀點）。流體力學大多採用第二種，因為場才是你能夠測量的。</p>
      <p>位於 (2, 1) 的探針，讀到的速度永遠相同：流動是穩定的。然而，從 (${M.P41.x0}, ${M.P41.y0}) 釋放的粒子，速度從 ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s 減慢、轉向、再加速。它之所以加速，是因為它<i>移動</i>到速度不同的地方。粒子的加速度，就是場的<b>物質導數</b>：</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>在這裡，局部項為零，而對流項不為零：</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>在探針處，|<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²。穩定流並不表示沒有加速度。</p>`,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "一個粒子與一支探針",
  },
  {
    kicker: '4.2', title: "質量守恆", sub: "流進多少,就流出多少",
    body: `
      <p class="lede">質量既不會產生也不會消失，所以在管中的穩定流裡，每秒通過每個截面的質量都相同。對密度不變的液體來說，體積流率也相同：</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>其中 <i>V</i> 是截面上的平均速度。水以 ${f(N.V1, 0)} m/s 的速度，從直徑 ${f(N.D1 * 100, 0)} cm 的管子進入噴嘴：</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>直徑減半，面積變成四分之一，所以水必須快四倍。質量流率是 ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s，每個截面都相同。</p>
      <p>注意看圓點：兩個圓點之間的每一片水，體積都相同，所以這些水片進入窄端時會被拉長。這就是為什麼用拇指按住水管口，水會噴得更遠。</p>`,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "水流過噴嘴",
  },
  {
    kicker: '4.3', title: "白努利方程式", sub: "壓力、速率與高度的互換",
    body: `
      <p class="lede">對沿著流線運動的粒子應用牛頓第二運動定律，不考慮摩擦：唯一的力是壓力與重量。沿流線積分，對於穩定的不可壓縮流，</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>沿著一條流線成立。除以 γ 之後，每一項都是一個高度，也就是<b>水頭</b>：壓力水頭 <i>p</i>/γ、速度水頭 <i>V</i>²/2<i>g</i>，以及位置水頭 <i>z</i>。它們的和，也就是總水頭，保持不變。</p>
      <p>管子一邊爬升 ${B.z2} m，一邊從 ${f(B.D1 * 100, 0)} cm 縮窄到 ${f(B.D2 * 100, 0)} cm。在 1 處，<i>p</i> = ${kPa(B.p1, 0)}，<i>V</i> = ${B.V1} m/s；由連續方程式得 <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s，再由白努利方程式得到</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>結果是 ${kPa(M.bernP2(), 1)}。以水頭表示：</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>壓力下降的 ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa 中，${f(M.GAMMA * B.z2 / 1000, 1)} kPa 用來支付爬升，${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa 用來支付加速。白努利方程式的好壞，取決於它的假設：穩定、不可壓縮、無摩擦，且沿著同一條流線。</p>`,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "一邊爬升一邊縮窄的管子",
  },
  {
    kicker: '4.4', title: "靜壓、動壓與停滯壓力", sub: "用管子測量速率",
    body: `
      <p class="lede">在流線遇到物體前端的地方，流體會停下來。在同一高度，對上游一點與該停滯點之間應用白努利方程式，得到</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p><b>皮托靜壓管</b>能同時測量兩者：前端的孔 3 正對著流動，感受到的是停滯壓力；側面的孔 4 與流動平行，感受到的是靜壓。兩者的差就給出速率：</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>在速度 ${M.PITOT.V} m/s 的空氣中（ρ = ${M.RHO_AIR} kg/m³），½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa，能把水測壓計的水柱抬高 ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm。讀數與 <i>V</i>² 成正比：在 ${f(M.PITOT.V / 2, 1)} m/s 時，高度只有四分之一。每架客機都裝有皮托管，用來測量空速。</p>
      ${rows(['airspeed', '½ρV²', "水柱"], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa`, `${f(M.manoH(v) * 1000, 1)} mm`]))}`,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "氣流中的皮托靜壓管",
  },
  {
    kicker: '4.5', title: "自由噴流", sub: "托里切利與縮流",
    body: `
      <p class="lede">水從水面下 ${J.h} m 的小孔流出水箱：取一條從水面（靜止，大氣壓力）到噴流（大氣壓力）的流線。壓力消去，高度變成速率：</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>這就是從相同高度落下的石頭的速率（托里切利，1643 年）。一旦流出，噴流各處都是大氣壓力，所以每一滴水都是拋體。從 ${J.yh} m 高處落下，需時 ${f(M.jetFlight(), 3)} s，落在 ${f(M.jetRange(), 2)} m 遠處：2√(<i>hy</i>)。</p>
      <p>流量並不單純是孔的面積乘以 <i>V</i>。流線無法在銳緣的孔口急轉，所以噴流在孔外不遠處會繼續縮窄，到達<b>縮流</b>處，面積約為孔面積的 ${f(J.Cc * 100, 0)}%。取 <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s、<i>C<sub>c</sub></i> = ${J.Cc}，</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div>`,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "水箱的噴流",
  },
  {
    kicker: '4.6', title: "流量計", sub: "文氏管流量計",
    body: `
      <p class="lede">把管子平滑地收縮成喉部，再重新張開。水在喉部加速，所以壓力下降。測出這個壓降，再由連續方程式與白努利方程式，就能得到流量，其中 β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>：</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>這個流量計從 ${f(M.VEN.D1 * 100, 0)} cm 縮到 ${f(M.VEN.D2 * 100, 1)} cm 的喉部（β = ${f(M.beta(), 1)}）。壓降 ${kPa(M.VEN.dp, 0)} 表示</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>在喉部，所以 <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s。跨接在流量計上的水銀 U 形管，把壓降顯示為 Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm。壓降與 <i>Q</i>² 成正比，所以流量減半時，讀到的壓降只有四分之一。</p>
      <p>真實的流量計讀數會略高，因為忽略了摩擦；接近 0.98 的流量係數可以修正這一點。喉部之後平滑的擴散段，能回復大部分的壓力，所以文氏管浪費的能量，遠比單純的孔口板少。</p>`,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "附水銀 U 形管的文氏管流量計",
  },
  {
    kicker: '4.7', title: "能量坡降線與水力坡降線", sub: "把白努利方程式畫成圖",
    body: `
      <p class="lede">把沿著管路的總水頭畫出來，就得到<b>能量坡降線</b>（EGL）。去掉速度水頭，就得到<b>水力坡降線</b>（HGL）：也就是水在接在管上的細管中會升到的高度。</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>沒有摩擦時，EGL 在貯水池水面的高度 ${E.H} m 處保持水平。噴嘴在其下方 ${f(E.H - E.z, 0)} m，決定了速率：<i>V</i><sub>jet</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s，所以在 ${f(E.D * 100, 0)} cm 的管中 <i>V</i> = ${f(M.eglVpipe(), 2)} m/s，且</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>沿管路接出的細管，水位都升到這條線。在噴嘴出口，壓力是大氣壓力，所以 HGL 降到噴流本身的高度。</p>
      <p>管子升到 HGL 之上的地方，管內壓力低於大氣壓力。升得夠高，就會達到蒸氣壓（20 °C 時為 ${f(M.PV / 1000, 2)} kPa）：水會沸騰，這就是<b>空蝕</b>。在這裡，那需要一個高出基準面 ${f(M.liftLimit(), 1)} m、高出 HGL ${f(M.liftLimit() - M.hglPipe(), 1)} m 的凸起。第 6 章會加入摩擦，使兩條線都向下傾斜。</p>`,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "經由噴嘴排水的貯水池",
  },
];

export const PLATES = {
  flow: { text: "u = kx、v = −ky 的流線：雙曲線 xy = C。它們擠在一起的地方，流動很快；靠近停滯點時它們散開，流動變慢。", facts: () => [['k', `${M.K} s⁻¹`], ["(2, 1) 處的速率", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["(0, 0) 處的速率", "0（停滯）"]] },
  vfield: { text: "場中每一點都有一個箭頭：方向是速度的方向，長度是速率。描述流動的是場，而不是任何單一粒子。", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²)"]] },
  particle: { text: "粒子的速度（藍色）與加速度（紅色）。因為流動是穩定的，它的路徑就是一條流線。", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "場中的一個固定點。經過它的東西一個粒子換過一個粒子，但它讀到的速度始終不變：∂V/∂t = 0。", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s`], ['∂V/∂t', '0'], ["經過者的 a", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "每個截面每秒通過的體積都相同，所以速率與 1/D² 成正比。圖形以實物的 6 倍大小繪製。", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "管子爬升 3 m（依實際比例繪製），同時直徑（放大 3 倍繪製）減半。速率變為 4 倍；壓力下降來支付這兩者。", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "每根長條由下往上堆疊位置（深色）、壓力水頭（紙色）與速度水頭（藍色）。長條各不相同，但頂端都落在同一條紅線上。", facts: () => [["1 處的總水頭", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["2 處的總水頭", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["2 處的 V²/2g", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "空氣在前端（紅色）停下：它的壓力是靜壓加上 ½ρV²。側面的孔感受到的是空氣滑過，壓力為靜壓。", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa`], ["空氣的 ρ", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "測壓計接在孔 3 與孔 4 上。靜壓那一側的水位較高 h，且 γh = p₃ − p₄。水柱以 5 倍大小繪製。", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄", `${f(M.dynP(V), 0)} Pa`], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ)", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "水面靜止，且為大氣壓力。它在孔上方 h 處的總水頭，在孔處全部轉成速率。", facts: () => [["水頭 h", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["孔的高度", `${J.yh} m`]] },
  jet: { text: "自由噴流：內外都是大氣壓力，所以每一滴水只受重力作用，噴流是一條拋物線。", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["飛行時間", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61)", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "平滑收縮到喉部，再緩慢擴張回去。喉部的流速變為 4 倍（β = 0.5）；那裡的壓力下降。", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "水銀（深色）在水下：喉部那一側的液面較高，因為喉部壓力較低。高度以 3 倍大小繪製。", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂", kPa(M.venDp(Q), 1)], ["Δh 水銀", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["水銀的 SG", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `直徑 ${f(E.D * 100, 0)} cm 的管子，末端接直徑 ${f(E.d * 100, 0)} cm 的噴嘴。接在其上的細管是壓力計：每一根的水位都升到管內的壓力水頭。`, facts: () => [["管中的 V", `${f(M.eglVpipe(), 2)} m/s`], ["噴嘴處的 V", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "EGL（紅色）是總水頭；HGL（藍色）在其下方 V²/2g 處。管路加速的地方，兩者之間的間距會變大。", facts: () => [['EGL', `${E.H} m`], ["管中的 HGL", `${f(M.hglPipe(), 2)} m`], ["管中的壓力水頭", `${f(M.hglPipe() - E.z, 2)} m`], ["以上會發生空蝕", `${f(M.liftLimit(), 1)} m`]] },
};

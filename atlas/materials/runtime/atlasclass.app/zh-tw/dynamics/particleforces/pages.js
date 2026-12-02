// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "第2章", title: "力與加速度", sub: "ΣF = ma，適用於任何座標系",
    body: `
      <p class="lede">動力學探討的是什麼使質點加速。牛頓第二定律用一句話回答：作用在質點上所有力的向量和，等於其質量乘以加速度。</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>它在<b>慣性座標系</b>中成立：也就是沒有加速或轉動的座標系。對於地面上的機器與車輛，固定在地球上的座標系已足夠接近。</p>
      <p>本章每個問題都從兩張圖開始。<b>自由體圖</b>將質點隔離出來，畫出作用其上的每一個力：它的重量，以及任何與它接觸之處的力。旁邊的<b>動力圖</b>只畫 <i>m</i><b>a</b>。定律說兩者作為向量相等，所以在你選定的任何方向上，它們的分量也相等。</p>
      <p>斜面上的木箱受三個力，沒有一個沿著它的加速度方向，然而它們加起來恰好等於沿斜面向下的 <i>m</i><b>a</b>。選擇能讓這個和變得容易計算的座標（沿斜面與垂直斜面、沿彎道切線與指向其中心、從支點向外），就是大部分的技巧。</p>`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "自由體圖 = 動力圖",
  },
  {
    kicker: '2.1', title: "運動方程式", sub: "兩個分量，兩個方程式",
    body: `
      <p class="lede">在直角座標中，向量定律變成三個純量方程式 ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}，每個方向各一個。質點在某個方向上不能運動時，該方向的加速度為零，那個方程式就用來求一個未知的力。</p>
      <p>一個 ${M.PULL.m} kg 的木箱被繩子以 ${M.PULL.P} N、與水平夾角 ${M.PULL.deg}° 向上拉過一個 μ<sub>k</sub> = ${M.PULL.mu} 的地板。它不能離開地板，所以 <i>a<sub>y</sub></i> = 0：</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>拉力的向上分量分擔了 ${g(M.PY)} N 的重量，所以地板的反推力較小，動摩擦力 ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)} 也比水平拉動時小。沿著地板方向，</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>順序很重要：摩擦力取決於 <i>N</i>，而 N 來自另一個方程式。重量是 <i>mg</i>（<i>g</i> = ${M.G} m/s²），它是以牛頓為單位的力；以公斤為單位的質量則屬於 <i>m</i><b>a</b> 那一邊。</p>`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "以 30° 拉動的木箱",
  },
  {
    kicker: '2.2', title: "傾斜座標軸：斜面", sub: "沿斜面方向與垂直斜面方向",
    body: `
      <p class="lede">在斜面上，木箱只能沿著斜面運動，所以取 <i>x</i> 沿斜面向下，<i>y</i> 垂直離開斜面。於是 <i>a<sub>y</sub></i> = 0，所有的加速度都在 <i>x</i> 方向。只有重量需要分解：沿斜面為 <i>mg</i> sin θ，垂直斜面為 <i>mg</i> cos θ。</p>
      <p>一個 ${M.INC.m} kg 的木箱在 ${M.INC.deg}° 的斜面上被放開，μ<sub>k</sub> = ${M.INC.mu}：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>質量被消去：任何相同材質的木箱都會以同樣方式滑動。<i>a</i> 為定值時，沿斜面滑了 ${M.INC.d} m 後速度為 ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)}，這是釋放後 ${g(M.T2, 2)} s。</p>
      <p>它是否會開始滑動，要看靜摩擦力：靜摩擦力最多可支撐木箱到 μ<sub>s</sub><i>N</i>，所以只要 μ<sub>s</sub> ≥ tan θ，木箱就會留在原處。在 ${M.INC.deg}° 的斜面上，這表示任何 μ<sub>s</sub> 達到 ${g(M.MU_TIP, 3)} 或以上都可以。一旦開始滑動，動摩擦力接手，而它通常較小。</p>`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "沿斜面與垂直斜面的座標軸",
  },
  {
    kicker: '2.3', title: "相連質點", sub: "各畫一張自由體圖",
    body: `
      <p class="lede">以繩或連桿相連的物體，各自有自己的自由體圖。繩對每個物體的拉力是相同的張力 <i>T</i>（假設繩很輕且滑輪無摩擦），而繩的運動學（第 1.7 章）把它們的加速度連在一起。</p>
      <p>滑塊 A（${M.PAIR.mA} kg）放在 μ<sub>k</sub> = ${M.PAIR.mu} 的桌面上；一條跨過桌緣滑輪的繩吊著滑塊 B（${M.PAIR.mB} kg）。B 下落的 <i>a</i> 與 A 滑動的相同：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>將兩個方程式相加即可消去 <i>T</i>：</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>任何一個方程式都可得出 ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}。張力小於 B 的重量（${g(M.PAIR.mB * M.G, 2)} N），否則 B 不會向下加速；又大於 A 受到的摩擦力（${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N），否則 A 不會沿著加速。</p>
      <p>把兩個滑塊當成一個系統，一行就能得到相同的 <i>a</i>，因為張力對它而言是內力；但張力本身仍需要用其中一張分開的圖。</p>`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "一條繩，兩張自由體圖",
  },
  {
    kicker: '2.4', title: "會變化的力", sub: "阻力與終端速度",
    body: `
      <p class="lede">當力取決於運動時，ΣF = <i>ma</i> 就成為微分方程式。日常速率下的空氣阻力與速率的平方成正比，${tex.inline(String.raw`F_D = cv^2`)}。對於向下運動的落體，取 <i>v</i> 向下，</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>速率增加時，加速度縮小，並在<b>終端速度</b>時降為零，此時阻力與重量平衡：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>這是針對質量 ${M.DRAG.m} kg、腹部朝下下落的跳傘者（<i>c</i> = ${M.DRAG.c} kg/m，約 194 km/h）。從靜止出發，分離變數並積分得到</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>速率永遠無法完全達到 <i>v<sub>t</sub></i>，但在 ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)} 後就進入其 5% 以內。若沒有阻力，同樣的下落到那時會達到 ${g(M.G * M.T95, 0)} m/s。</p>
      <p>同樣的方法也適用於彈簧力 −<i>kx</i>（用 <i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i>）或隨時間變化的推力：把力寫成它所依賴量的函數，然後積分。</p>`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "阻力增大，直到與重量相等",
  },
  {
    kicker: '2.5', title: "法線與切線分量：傾斜彎道", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">沿路徑切線與垂直路徑方向，定律寫成 ${tex.inline(String.raw`\sum F_t = m\dot v`)} 與 ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}。曲線上的質點需要指向曲率中心的淨力；必須有東西提供它。</p>
      <p>在傾斜角 θ = ${M.BANK.deg}°、半徑 ${M.BANK.R} m 的傾斜彎道上，正向力向內傾斜，單靠它就能提供。沒有摩擦時，鉛直與向內的方程式給出</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>這就是<b>設計速率</b>，約 ${g(M.V_DESIGN * 3.6, 0)} km/h。更快時，摩擦力必須指向斜面下方，幫助把車拉進彎道；更慢時，它指向斜面上方，防止車子向內滑。當 μ<sub>s</sub> = ${M.BANK.mu}，摩擦力達到極限時，給出安全速率的範圍：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>圖中速率從 8 升到 30 m/s 再降回來。注意摩擦力箭頭在 ${g(M.V_DESIGN, 1)} m/s 時縮小為零並反向。高於 ${g(M.V_MAX, 1)} m/s，任何摩擦力都不夠，車子會向上、向外滑出。</p>`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "傾斜彎道，從後方看",
  },
  {
    kicker: '2.6', title: "極座標", sub: "桿只能向側面施力",
    body: `
      <p class="lede">利用第 1.6 章的極座標分量，定律變成</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>一個 ${M.COL.m} kg 的套環可以在水平面上以穩定 ${M.COL.w} rad/s 轉動的桿上無摩擦滑動。桿可以將套環向側面推，但不能沿著自己推，所以 ${tex.inline(String.raw`\sum F_r = 0`)}：</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p>在 <i>r</i>₀ = ${M.COL.r0} m 處釋放後，套環被甩向外側，並沒有任何東西把它往外推：從轉動桿的角度看似乎有，但從地面看，它只是想走直線。經過 ${M.COL.t} s，它到達 ${g(M.R6, 4)} m 處，以 ${g(M.RD6, 3)} m/s 向外移動，桿必須以下列的力向側面推它：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>這全部是柯氏項，因為 θ̈ = 0。套環向外加速時，推力也隨之增大，它在 ${g(M.T_OFF, 3)} s 後離開 1 m 長桿的末端。</p>`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "轉動桿上的套環，從上方看",
  },
  {
    kicker: '2.7', title: "有心力運動", sub: "軌道",
    body: `
      <p class="lede">當唯一的力指向固定中心時（如重力對衛星），${tex.inline(String.raw`F_\theta = 0`)}，且 θ 方程式積分後得到常數 ${tex.inline(String.raw`r^2\dot\theta = h`)}：連到衛星的線在相等時間內掃過相等面積。衛星在最接近地球的點速率最快。</p>
      <p>對半徑為 <i>r</i> 的圓軌道，重力就是全部的法線力：</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>地球的 ${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)}。在高度 ${M.ORB.h / 1000} km 處，<i>r</i> = ${M.R7 / 1000} km，所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>大約是國際太空站的軌道。那裡的重力仍有 ${g(M.G7, 2)} m/s²，接近地面值的 90%；太空人之所以漂浮，是因為他們與太空站一起自由下落。</p>
      <p>從相同高度以更快的速率發射，會得到以地球為一個焦點的橢圓，如圖所示；到達 ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} 時，路徑張開成拋物線，衛星便脫離地球。</p>`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "重力永遠指向中心",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `傾斜 ${M.INC.deg}° 的斜面，動摩擦係數 ${M.INC.mu}。`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `一個 ${M.INC.m} kg 的木箱沿斜面下滑。`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "它的自由體圖：重量、斜面的正向力與摩擦力。畫在木箱上，採用同一比例。", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "動力圖：一個箭頭 ma，沿斜面向下。三個力恰好加起來等於它。", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `一個 ${M.PULL.m} kg 的木箱在粗糙地板上。`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "繩的拉力及其兩個分量。", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sin 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "重量向下，正向力向上。拉力的向上分量表示地板承受的力小於全部重量。", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "動摩擦力 μk N，與運動方向相反。", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "加速度：向前的淨力除以質量。", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `傾斜 ${M.INC.deg}° 的斜面，μk = ${M.INC.mu}。`, facts: () => [] },
  iCrate: { text: `一個 ${M.INC.m} kg 的木箱，從靜止釋放。`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "沿傾斜座標軸分解的重量：沿斜面向下與垂直斜面。", facts: () => [["mg sin θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "正向力與 mg cos θ 平衡；摩擦力是 μk 乘以它，沿斜面向上。", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "沿斜面向下的加速度。速度以該速率沿此方向增加。", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`${M.INC.d} m 後的 v`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "輕且無摩擦的滑輪：它改變繩的方向，而不改變張力。", facts: () => [] },
  cA: { text: `滑塊 A，${M.PAIR.mA} kg：張力向前，摩擦力向後。`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `滑塊 B，${M.PAIR.mB} kg：重量向下，張力向上。`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "一條繩，一個張力，把每個滑塊拉向滑輪。", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "不是張力的力：B 的重量，以及桌面對 A 的摩擦力。", facts: () => [] },
  cAcc: { text: "A 與 B 的加速度大小相同，由繩決定。", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `一位 ${M.DRAG.m} kg 的跳傘者，腹部朝下。`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "重量不變；阻力隨 v² 增大。", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "淨力除以質量：起初為 g，然後越來越小。", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "速率朝 v_t 上升，然後趨於平穩。", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["之後 95%", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `傾斜 ${M.BANK.deg}° 的道路，彎道半徑 ${M.BANK.R} m。`, facts: () => [["設計速率", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "從後方看的汽車，駛入頁面。", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "重量、正向力與摩擦力（每公斤）。設計速率時摩擦力為零，並在此換邊。", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "沿斜面向下" : F < -1e-3 ? "沿斜面向上" : ''}`]]; } },
  kAcc: { text: "v²/R，水平，指向彎道中心。不是沿著斜面。", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `在水平面上以 ${M.COL.w} rad/s 轉動的桿。`, facts: () => [] },
  rCollar: { text: `一個 ${M.COL.m} kg 的套環，在離支點 ${M.COL.r0} m 處釋放。`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "桿對套環的推力，F_θ = 2mṙθ̇：套環向外加速時，它隨之增大。", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "套環的速度：沿桿向外，並隨桿一起繞轉。", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "地球。GM = 3.986 × 10¹⁴ m³/s²。", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "橢圓軌道，以及作為比較的圓軌道（淡色）。", facts: () => [["離心率（示意）", g(M.E7, 3)]] },
  oSat: { text: "衛星。靠近地球時最快，離得越遠越慢。", facts: () => [["圓軌道，400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "重力，唯一的力：指向地球中心，隨 1/r² 減弱。", facts: () => [["400 km 處的 g", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs

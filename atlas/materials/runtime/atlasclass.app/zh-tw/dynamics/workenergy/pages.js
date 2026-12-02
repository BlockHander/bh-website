// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "第 3 章", title: "功與能量", sub: "力在一段距離上的作用",
    body: `
      <p class="lede">ΣF = <i>ma</i> 給出某一瞬間的加速度。常常問題只是某物到達某處時有多快：在山坡底部，或彈簧推動的終點。沿路徑對牛頓定律積分可以直接回答，而且式中沒有時間。</p>
      <p>將定律的切線分量寫成 ${tex.inline(String.raw`F_t = m v\,dv/ds`)}，並從位置 1 積分到位置 2：</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>左邊是各力所作的<b>功</b>；右邊是<b>動能</b>的變化 ${tex.inline(String.raw`T = \tfrac12 mv^2`)}。兩者都是純量，單位為焦耳（1 J = 1 N·m），所以不需要分解方向。</p>
      <p>一個 ${M.PEN.m} kg、長 ${M.PEN.L} m 的單擺，從 ${M.PEN.deg}° 放開。下降時重力作功 ${g(M.PEN_E, 2)} J，所以在底部 ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}，無論弧的形狀如何。然後它在上升時把這份功還回去。長條圖顯示能量在動能與位能之間移動，而總量保持不變。</p>`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T 與 V 互換",
  },
  {
    kicker: '3.1', title: "力所作的功", sub: "力乘以沿運動方向的距離",
    body: `
      <p class="lede">力 <b>F</b> 在其作用點移動時作功 ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)}。只有力沿運動方向的分量才算：與運動垂直的力，如在表面上滑動的物體所受的正向力，不作功。</p>
      <ul>
        <li><b>定力</b>與直線位移 Δ<i>s</i> 成 θ 角：${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}。${M.CF.F} N 的拉力以 ${M.CF.deg}° 作用 ${M.CF.d} m，作功 ${g(M.U_CF, 1)} J。</li>
        <li><b>重量</b>：${tex.inline(String.raw`U = -W\,\Delta y`)}，上升時為負，下降時為正，與路徑無關。</li>
        <li>勁度為 <i>k</i> 的<b>彈簧</b>，從自由長度伸長 <i>s</i>：對連接在上面的物體作功 ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)}。</li>
        <li><b>動摩擦力</b>：${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}，永遠為負，且與路徑長度有關。</li>
      </ul>
      <p>在力對位置的圖上，功就是曲線下的面積。彈簧力 <i>ks</i> 是一條直線，所以兩個伸長量之間的功是一個梯形。將滑塊從 ${M.SPR.s1} m 拉到 ${M.SPR.s2} m，抵抗 ${M.SPR.k} N/m 的彈簧，彈簧作功</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>於滑塊上。它是負的，因為滑塊向外移動時彈簧往回拉；讓它回去時，彈簧作功 +${g(-M.U_SPR)} J。這個功不是 ½<i>k</i>(Δ<i>s</i>)²，那樣只會得到 ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J：因為彈簧原本就已被拉長。</p>`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "功是 F 之下的面積",
  },
  {
    kicker: '3.2', title: "功能原理", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">把作用在質點上每個力所作的功加起來，就得到它動能的變化：</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>畫出自由體圖，判斷哪些力作功，沿路徑把它們的功加起來，速率就出來了。不作功的力（此處的正向力、銷的反力）完全不會進入。</p>
      <p>再看第 2 章的斜面：一個 ${M.RAMP.m} kg 的木箱在 ${M.RAMP.deg}° 的斜面上放開，μ<sub>k</sub> = ${M.RAMP.mu}，滑了 ${M.RAMP.d} m 之後。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>所以 ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}，與 ΣF = <i>ma</i> 得到的答案相同，卻不需要求加速度或時間。長條圖在木箱滑動時記錄它：重力的功（正）、摩擦力的功（負，以其大小顯示），以及它們留下的動能。</p>
      <p>此原理也適用於質點系統，只要把內力所作的功算進去。對於由拉緊、不可伸長的繩連接的物體，那些內力功會成對抵消。</p>`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "功的累計",
  },
  {
    kicker: '3.3', title: "功率與效率", sub: "做功的快慢",
    body: `
      <p class="lede"><b>功率</b>是作功的速率。對作用在移動質點上的力，</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>單位為瓦特（1 W = 1 J/s）。機器以它能輸出的功率來評定，而不是以功：同樣的舉升做得慢，只需要較小的馬達。</p>
      <p>一台起重機以穩定的 ${M.HOIST.v} m/s 吊起 ${M.HOIST.m} kg。等速時，纜繩張力等於重量，所以傳給負載的功率是</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>沒有機器能把輸入的全部都輸出；摩擦與電氣損失會把一部分變成熱。<b>效率</b>是 ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}。對效率 ${g(M.HOIST.eff * 100)}% 的馬達，${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}，並損失 ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW。</p>
      <p>同樣的公式也能用來決定汽車引擎的大小：在 ${M.CAR.v} m/s、阻力與滾動阻力合計 ${M.CAR.F} N 時，定速巡航在車輪上需要 ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)}，約 20 馬力。由於阻力隨 <i>v</i>² 增大，巡航所需的功率隨 <i>v</i>³ 增大。</p>`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "輸入功率，輸出功率",
  },
  {
    kicker: '3.4', title: "保守力", sub: "功只與起點和終點有關",
    body: `
      <p class="lede">重力在兩點之間所作的功是 −<i>W</i>Δ<i>y</i>，與路徑無關；彈簧的功 −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²) 也是如此。這類力是<b>保守力</b>，各有一個<b>位能</b> <i>V</i>，使其功為 ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}：</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>力是位能的斜率，指向下坡：${tex.inline(String.raw`\mathbf F = -\nabla V`)}。摩擦力與阻力不是保守力：它們的功取決於物體走了多遠，而且總是帶走能量。</p>
      <p>兩條無摩擦的軌道把高 ${M.DROP.h} m 的 A 點連到底部橫向 ${M.DROP.w} m 的 B 點。重力在任一條上作相同的功，所以球無論走哪一條，到達 B 時的速率都相同：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>但不是同時到達。直線軌道需要 ${g(M.LINE.T, 2)} s；曲線軌道一開始陡降，很早就加快速率，只需 ${g(M.CYC.T, 2)} s。它的形狀是擺線，也就是兩點之間最快的路徑（最速降線）。能量給出速率；只有運動方程式才能給出時間。</p>`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "相同落差，相同速率，不同時間",
  },
  {
    kicker: '3.5', title: "能量守恆", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">當每個作功的力都是保守力時，它們的功可以當作位能移到另一邊，剩下的就是一條守恆定律：</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>一個發射器的彈簧，<i>k</i> = ${M.LAU.k} N/m，被壓縮 ${M.LAU.x} m 抵住一個 ${M.LAU.m} kg 的滑塊，然後釋放到向上彎曲的光滑軌道上。一開始全部都是彈性位能：</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>它離開彈簧時速率為 ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}。在軌道上 ${M.LAU_Y} m 高處，${g(M.LAU.m * M.G * M.LAU_Y, 2)} J 是重力位能，所以</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>它一直爬升，直到全部 ${g(M.LAU_E)} J 都成為重力位能，在 ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)}，然後滑回，把彈簧壓縮到與起點相同的程度。軌道的形狀改變行程所需的時間，但不改變滑塊能到達的高度。</p>
      <p>有摩擦時，寫成 ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)}，其中非保守力的功 <i>U</i><sub>nc</sub> 為負：就是變成熱的能量。</p>`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "彈簧、重力、運動：同一個總量",
  },
  {
    kicker: '3.6', title: "能量與力並用：垂直圓環", sub: "要從多高開始",
    body: `
      <p class="lede">能量給出每一點的速率；法線方向的方程式再給出軌道必須提供的力。兩者合起來回答一個經典問題：球必須從多高開始，才能繞過圓環？</p>
      <p>在半徑 <i>R</i> 的圓環頂端，軌道以 <i>N</i> 向下推，重力以 <i>mg</i> 向下拉；兩者合起來必須提供 <i>mv</i>²/<i>R</i>。軌道只能推，所以 <i>N</i> ≥ 0，球能達到的最慢速率是</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>當 <i>R</i> = ${M.LOOP.R} m。從釋放處（靜止，高度 <i>h</i>）到頂端（高度 2<i>R</i>）的能量：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>再低一點，球就會在到達頂端之前離開軌道。在底部它的速率是 ${g(M.V_BOT, 2)} m/s，軌道必須向上推</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>是球重量的六倍，對任何圓環和任何球都是如此。（真實的球還會滾動，部分能量變成轉動；第 6 章會把這部分補回來。）</p>`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "剛好通過圓環",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `一個 ${M.PEN.m} kg 的擺錘，掛在 ${M.PEN.L} m 的繩上，從 ${M.PEN.deg}° 擺動。`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "擺錘的速度，沿其弧線。", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "動能 T，位能 V（底部為零），以及兩者之和。", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `勁度 ${M.SPR.k} N/m 的彈簧。其力為 ks，指回其自由長度。`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "滑塊，在光滑地板上被拉出再放回。", facts: () => [] },
  wLine: { text: "力對伸長量：F = ks。", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "直線下從 s₁ 到目前伸長量的面積：到目前為止抵抗彈簧所作的功。", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "木箱、它的重量、正向力（不作功）與摩擦力。", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "重力的功（+）、摩擦力的功（−，以其大小畫出），以及它們留下的動能。", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "馬達轉動捲筒，將纜繩捲入。", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg 等速上升：張力等於重量。`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "輸入功率、傳給負載的功率，以及以熱損失的差額。", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "從 A 到 B 的無摩擦直線軌道。", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "從 A 到 B 的擺線：先陡，所以更早加快。", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `任何無摩擦軌道上，${M.DROP.h} m 的落差在底部給出 √(2gh)。`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "光滑軌道：先平坦，再以 y = (x − 2.5)²/2.5 向上彎曲。", facts: () => [["到達的頂點", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `${M.LAU.k} N/m 的彈簧，壓縮 ${M.LAU.x} m。`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `${M.LAU.m} kg 的滑塊。`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "彈性位能、重力位能與動能。三者之和永遠是同樣的 40 J。", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `通往半徑 ${M.LOOP.R} m 圓環的斜坡。`, facts: () => [["最低起始高度", `${M.H_MIN} m`]] },
  pBall: { text: "球從恰好 2.5R 的高度由靜止釋放。", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "在圓環上：軌道的推力與重量。頂端的推力為零；底部為 6mg。", facts: () => [["頂點的 v", `${g(M.V_TOP, 2)} m/s`], ["底部的 N", `${g(M.N_BOT, 1)} N（每 1 kg）`]] },
  pBars: { text: "沿途的重力位能與動能。", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs

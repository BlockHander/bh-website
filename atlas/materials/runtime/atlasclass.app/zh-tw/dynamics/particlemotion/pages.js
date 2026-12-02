// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "第 1 章", title: "質點運動學", sub: "位置、速率、方向",
    body: `
      <p class="lede">動力學是力學中研究加速物體的部分，分成兩半：<b>運動學</b>，即運動的幾何（位置、速度、加速度，不問是什麼造成它們），以及<b>動力學（力與運動）</b>，把這種運動與造成它的力連繫起來。本章是<b>質點</b>的運動學：所謂質點，是指其大小與轉動對所問的問題不重要的物體。</p>
      <p>質點的位置就是其位置向量 <b>r</b>(<i>t</i>)。速度是它變化的快慢，加速度則是速度變化的快慢：</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>圖中的質點繞著橢圓運動。它的速度（藍色）永遠沿著路徑。它的加速度（紅色）則不然：此處它一路都指向橢圓的中央，所以在繞一圈的兩個四分之一圈中使質點加速，另兩個四分之一圈中使它減速，同時也使它轉向。</p>
      <p>本章以適合問題的座標描述那種運動：沿一條直線、用 <i>x</i> 與 <i>y</i>、沿路徑切線與垂直路徑，或從轉動的中心向外。接著用繩把質點連起來，並比較兩個移動中的觀察者。</p>`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "速度沿著路徑，加速度則不然",
  },
  {
    kicker: '1.1', title: "直線運動", sub: "直線上的位置、速度與加速度",
    body: `
      <p class="lede">在直線上，位置是從固定原點 O 量起的一個數 <i>s</i>，速度與加速度也是。它們的正負號給出方向。</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>第三個關係式是消去前兩式之間的 <i>dt</i> 得到的；當 <i>a</i> 已知為位置的函數時就用它。</p>
      <p>此處的質點以 ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)}（m，<i>t</i> 的單位為 s）運動，範圍 ${tex.inline(String.raw`0 \le t \le ${M.T1}`)}。微分得到，</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>速度在 <i>t</i> = ${M.STOPS1[0]} s 與 ${M.STOPS1[1]} s 時為零：質點停住並折返。所以 6 s 內的<b>位移</b> ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}，並不等於<b>行經距離</b>；行經距離是把每一段不帶正負號地加起來：</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>速率與加速度的正負號不一定相同。當 1 &lt; <i>t</i> &lt; 3 s 時，<i>v</i> &lt; 0 且 <i>a</i> &lt; 0：質點朝 −<i>s</i> 方向運動並加速。當 3 &lt; <i>t</i> &lt; 5 s 時，<i>a</i> &gt; 0 而 <i>v</i> &lt; 0，所以它減速。</p>`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "單一質點的 s、v 和 a",
  },
  {
    kicker: '1.2', title: "等加速度", sub: "三個方程式，一個煞車距離",
    body: `
      <p class="lede">當 <i>a</i> 為常數 <i>a</i><sub>c</sub> 時，這三個關係式可以積分成封閉形式，從 <i>t</i> = 0 時的 <i>s</i> = <i>s</i>₀ 與 <i>v</i> = <i>v</i>₀ 開始：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>第三式來自 ${tex.inline(String.raw`v\,dv = a_c\,ds`)}，完全不需要時間。它們只在 <i>a</i> 為常數時成立：地面附近的重力、穩定的煞車。對彈簧、阻力或火箭則不成立。</p>
      <p>一輛以 ${M.BRAKE.v0} m/s 行駛的車，以穩定的 ${-M.BRAKE.a} m/s² 煞車。令 <i>v</i> = 0，</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p><i>v</i> 對 <i>s</i> 的圖是橫放的拋物線。車要走了 ${g(M.S_HALF, 1)} m，也就是四分之三的距離之後，才損失一半的速率：動能與 <i>v</i>² 成正比，所以速率的前一半要耗掉煞車距離的四分之三。速率加倍，煞車距離就變為四倍。</p>`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "煞車：v 對 s",
  },
  {
    kicker: '1.3', title: "由圖形分析運動", sub: "斜率與面積",
    body: `
      <p class="lede">當運動分階段改變（加速、巡航、煞車）時，沒有單一公式能描述它。圖形可以。有兩個事實可以用來讀圖：</p>
      <ul>
        <li><i>s</i>–<i>t</i> 圖的<b>斜率</b>是 <i>v</i>，<i>v</i>–<i>t</i> 圖的斜率是 <i>a</i>；</li>
        <li><i>a</i>–<i>t</i> 圖下的<b>面積</b>是 <i>v</i> 的變化量，<i>v</i>–<i>t</i> 圖下的面積是 <i>s</i> 的變化量。</li>
      </ul>
      <p>這裡的列車在 10 s 內達到 20 m/s，維持 20 s，然後在 5 s 內停下。它的加速度就是三段斜率，2、0 和 −4 m/s²。它的行駛距離是 <i>v</i> 之下的面積：一個三角形、一個矩形和一個三角形：</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>下方將面積畫成逐步累積成 <i>s</i>(<i>t</i>) 的樣子。<i>v</i> 上升處，<i>s</i> 向上彎曲（拋物線）；<i>v</i> 為常數處，<i>s</i> 是直線；煞車時它彎過去，並在 ${g(M.S_ER)} m 處趨平，那時斜率，也就是速率，降到零。</p>
      <p>反過來也可以這樣讀。<i>a</i>–<i>s</i> 圖透過 ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)} 給出 <i>v</i>：其下面積是 <i>v</i>² 變化量的一半。</p>`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "v 之下的面積就是 s",
  },
  {
    kicker: '1.4', title: "曲線運動：x 與 y", sub: "同時處理兩個直線問題",
    body: `
      <p class="lede">在平面中，${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}，而且因為 <b>i</b> 與 <b>j</b> 從不改變，所以每個分量可以單獨微分：${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)}，<i>y</i> 也一樣。曲線運動就變成兩個共用同一時鐘的直線運動。</p>
      <p>拋體是經典的例子。忽略空氣，${tex.inline(String.raw`a_x = 0`)} 與 ${tex.inline(String.raw`a_y = -g`)}。一顆球從水平地面以 ${M.PROJ.v0} m/s、與水平夾角 ${M.PROJ.deg}° 向上離開：</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>在鉛直方向，這是等加速度問題。它會在空中直到 <i>y</i> = 0 再次發生，${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}，並上升到 ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}。在水平方向是等速度，所以它落在</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>之外。消去 <i>t</i> 得到路徑，${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}：一條拋物線。在最高點 <i>v<sub>y</sub></i> = 0，但速率並不為零：它是 <i>v<sub>x</sub></i>，即 ${g(M.VX0, 2)} m/s，而加速度仍是 <i>g</i> 筆直向下。</p>`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "x 與 y 方向的拋體運動",
  },
  {
    kicker: '1.5', title: "法線與切線分量", sub: "沿路徑方向與指向其曲率中心",
    body: `
      <p class="lede">當路徑已知（道路、軌道）時，沿著路徑量測通常最簡單。令 <b>u</b><sub>t</sub> 指向質點行進的方向，<b>u</b><sub>n</sub> 指向曲率中心。於是</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>其中 ρ 是路徑在該點的<b>曲率半徑</b>。兩個分量作用不同：<i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> 改變速率，<i>a<sub>n</sub></i> = <i>v</i>²/ρ 改變方向。在直路上 ρ 為無限大，<i>a<sub>n</sub></i> = 0；等速時 <i>a<sub>t</sub></i> = 0，但沿曲線運動的質點仍有加速度。</p>
      <p>一輛車在半徑 ${M.NT.rho} m 的彎道上，速率為 ${M.NT.v} m/s，並以 ${M.NT.at} m/s² 加速：</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p>對於以 <i>y</i>(<i>x</i>) 給定的路徑，曲率半徑為</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>圖中的車在每圈的一半加速，另一半減速。注意 <i>a<sub>t</sub></i> 會反向，而 <i>a<sub>n</sub></i> 永遠指向內側，在車最快的地方最大。</p>`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ 改變速率；aₙ 改變方向",
  },
  {
    kicker: '1.6', title: "極座標", sub: "從中心向外，與繞中心",
    body: `
      <p class="lede">當質點的位置由它到某點的距離 <i>r</i> 與角度 θ 決定時（雷達、轉動的桿、行星），用指向外的 <b>u</b><sub>r</sub>，以及與它垂直、朝 θ 增加方向的 <b>u</b><sub>θ</sub>。兩者都隨 θ 轉動，而這種轉動會多出一些項：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} 是向心部分，指向內側。${tex.inline(String.raw`2\dot r\dot\theta`)} 是<b>柯氏</b>部分：沿轉動桿向外滑動的套環必須被向側面推，因為越往外，桿移動得越快。</p>
      <p>在某一瞬間，套環位於 <i>r</i> = ${M.PO.r} m，以 ${M.PO.rd} m/s 向外滑動，並以 ${M.PO.rdd} m/s² 加速，而桿以穩定的 ${M.PO.thd} rad/s 轉動：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>所以套環以 ${g(M.V_PO, 2)} m/s 運動，加速度為 ${g(M.A_PO, 2)} m/s²，大部分指向內側，即使它沿桿向外加速。</p>`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "轉動桿上的套環",
  },
  {
    kicker: '1.7', title: "相依運動", sub: "一條繩，兩個滑塊",
    body: `
      <p class="lede">以不可伸長的繩連接的質點不能自由運動：繩長決定了它們位置之間的關係。從固定的基準量測每個位置，把繩的各段加起來，令總和等於常數。</p>
      <p>這裡的繩綁在天花板上，向下繞過載著滑塊 B 的滑輪，再向上越過固定滑輪，然後向下接到滑塊 A。從天花板向下量測 <i>s<sub>A</sub></i> 與 <i>s<sub>B</sub></i>，有兩股繩懸掛 B，一股懸掛 A：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>繞在滑輪上的繩長是常數，所以微分時消失。若 A 以 ${M.PU.vA} m/s 向下被拉，${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}：B 以 ${g(-M.VB)} m/s 上升。它移動的距離只有一半，因為它每上升一公尺，兩股繩都被取走一公尺。</p>
      <p>這個方法適用於任何裝置：每條繩一個方程式，需要幾條繩就有幾個。吊在有 <i>n</i> 股繩的滑輪下的滑塊，移動速率是自由端的 1/<i>n</i>，這就是起重機以距離換取力的原因。</p>`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "相對運動", sub: "移動中的觀察者所見",
    body: `
      <p class="lede">從 A 看 B 的位置為 ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}。對不轉動的移動觀察者微分，</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>車 A 以 ${M.REL.vA[0]} m/s 向東行駛，車 B 以 ${M.REL.vB[1]} m/s 向北行駛。對 A 車中的乘客而言，B 的速度為</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>方向為西偏北 ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)}。乘客看到 B 以 ${g(M.VBA_MAG)} m/s 向後並向側面滑動，雖然兩輛車都沒有那麼快。</p>
      <p>右邊的向量三角形就是畫出來的方程式：<b>v</b><sub>A</sub> 與 <b>v</b><sub>B/A</sub> 首尾相接，得到 <b>v</b><sub>B</sub>。移動中汽車窗上的雨、在風中飛行的飛機，以及橫渡水流的船，都是同一個三角形。當觀察者也在<i>轉動</i>（旋轉平台）時，會出現額外的項；第 5 章針對剛體處理它們。</p>`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "橢圓，x = 4 cos θ，y = 2.2 sin θ，θ 以穩定速率增加。", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "質點。其位置向量從中心指向它。", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "速度在每一點都與路徑相切：質點朝著它前進的方向移動。", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["速率（每單位 θ̇）", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "加速度指向中心。其沿速度方向的分量改變速率；垂直速度的分量使質點轉向。", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["沿路徑方向", g(along, 2)], [along > 1e-3 ? "加速" : along < -1e-3 ? "減速" : 'steady', '']]; } },
  rParticle: { text: "直線上的質點。藍色箭頭是它的速度；它在 t = 1 s 與 5 s 時反向。", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t。最高點在 t = 1 s，最低點在 t = 5 s。", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15，是 s 的斜率。它的零點就是質點折返之處。", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["距離，0 至 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18，是 v 的斜率。t = 3 s 之前為負，之後為正。", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `車，從 ${M.BRAKE.v0} m/s 以穩定的 ${-M.BRAKE.a} m/s² 煞車。`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "速率對距離：v = √(v₀² + 2as)。末端很陡：最後幾公尺損失的速率最多。", facts: () => [["s = 31.25 m 處的 v", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v 減半於", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "車停止處：v₀²/(2|a|)。", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "速度分成三段直線。每一段的斜率就是一個加速度。", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "v 從 0 到 t 之下的面積，就是列車行駛的距離。", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "s(t)，由面積建構而成。其在每一刻的斜率就是 v。", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "球所沿著的拋物線，不計空氣阻力。", facts: () => [["飛行時間", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `球，從水平地面以 ${M.PROJ.v0} m/s、${M.PROJ.deg}° 射出。`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "速度及其分量。vₓ 保持不變；v_y 縮小到頂點時為零，之後向下增大。", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "重力：唯一的加速度，在整段飛行的每一點都相同。", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "圓形道路：其曲率半徑處處相同。", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `車，平均每 ${M.NT_LAP} s 繞一圈，在一圈中的一側比另一側更快。`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "速度沿 uₜ，即行進方向。", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt，沿著路徑：車加速時向前，減速時向後。", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ，指向中心。在曲線上它永不消失，即使等速也是。", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "總加速度：兩個分量相加。它指向曲線內側，在半徑的前方或後方。", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `桿以穩定的速率繞 O 轉動，每 ${M.PO_RUN} s 一圈。`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "套環在轉動的同時沿桿來回滑動。", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "徑向分量 ṙ（沿桿）與橫向分量 rθ̇（垂直於桿）。", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇² 且 a_θ = rθ̈ + 2ṙθ̇。2ṙθ̇ 這一項是柯氏加速度。", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "固定滑輪只是把繩轉過一個角。", facts: () => [] },
  dCord: { text: "繩。其長度固定，所以 A 與 B 的位置互相關聯：2s_B + s_A = L。", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "滑塊 B 掛在兩股繩上。它的速率只有 A 的一半，方向相反。", facts: () => [["當 v_A = 2 m/s 向下時", `B 上升 ${g(-M.VB)} m/s`]] },
  dA: { text: "繩自由端上的滑塊 A。", facts: s => [["A 移動量", `向下 ${g(M.puA(P('pulley', s)), 2)} m`], ["B 移動量", `向下 ${g(-M.puB(P('pulley', s)), 2)} m`]] },
  lRoads: { text: "兩條互相垂直的道路。兩輛車在同一時刻通過路口。", facts: () => [] },
  lA: { text: "車 A，向東行駛。", facts: () => [['v_A', `向東 ${M.REL.vA[0]} m/s`]] },
  lB: { text: "車 B，向北行駛。", facts: () => [['v_B', `向北 ${M.REL.vB[1]} m/s`]] },
  lTri: { text: "方程式 v_B = v_A + v_B/A，首尾相接畫出。", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "A 車乘客所見的 B 的速度：向後（西）與向北。", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `西偏北 ${g(M.VBA_DEG, 1)}°`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs

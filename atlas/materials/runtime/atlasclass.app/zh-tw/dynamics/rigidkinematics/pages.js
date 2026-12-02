// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "第 5 章", title: "剛體平面運動學", sub: "物體上每一點如何運動",
    body: `
      <p class="lede">質點只有一個速度。剛體在每一點都有不同的速度，而本章的任務是從少數幾個數值找出全部：一個點的運動，以及物體轉動的快慢。</p>
      <p>在平面中運動的物體屬於以下三種之一：</p>
      <ul>
        <li><b>平移</b>：其中每條線都保持方向，所以每一點都有相同的速度與加速度。它可以沿直線或曲線運動（摩天輪的吊艙）。</li>
        <li><b>繞固定軸轉動</b>：每一點都在繞軸的圓上運動（飛輪、門）。</li>
        <li><b>一般平面運動</b>：兩者同時發生（滾動的輪子、連桿）。</li>
      </ul>
      <p>半徑 ${M.WH.r} m 的輪子以 ${M.WH.v} m/s 無滑動滾動，所以它以 ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)} 轉動。它的接觸點在該瞬間靜止。其他每一點的運動，都如同輪子繞著接觸點轉動：中心 ${M.WH.v} m/s，頂端 ${g(M.V_TOP)} m/s，是輪子速率的兩倍，與軸同高的點 ${g(M.V_SIDE, 2)} m/s，方向為向下或向上 45°。輪緣上的一點描出擺線，每次接觸路面時就靜止。</p>`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "頂端移動速度是兩倍",
  },
  {
    kicker: '5.1', title: "繞固定軸轉動", sub: "θ、ω 和 α，以及它們帶動的各點",
    body: `
      <p class="lede">繞固定軸轉動的物體只需一個角度 θ 描述，就像直線上的質點只需一個位置。它的<b>角速度</b>與<b>角加速度</b>為</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>當 α 為常數時，第 1 章的公式可以沿用：${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}、${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}、${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}。</p>
      <p>半徑 <i>r</i> 處的一點在圓上運動，所以第 1 章的法線與切線分量給出它的運動：</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>一個半徑 ${M.FW.r} m 的飛輪從靜止開始，α = ${M.FW.al} rad/s²。經過 ${M.FW.T} s，${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)}，並已轉了 ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)}，略少於一圈。其輪緣上的一點此時以 ${g(M.VR_FW, 2)} m/s 運動，加速度為</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>幾乎全都指向軸。圖中接著讓它滑行直到靜止；在 ω 對 <i>t</i> 的圖上，斜率是 α，面積是轉過的角度。</p>`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "斜率 α，面積 θ",
  },
  {
    kicker: '5.2', title: "齒輪與皮帶", sub: "接觸處速率相同",
    body: `
      <p class="lede">兩個互相嚙合的齒輪，或以不打滑的皮帶相連的兩個皮帶輪，共有一個速率：接觸處的齒（或皮帶）一起運動。僅憑這個事實，就把它們的轉動連起來。</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>齒輪 A 半徑 ${M.GR.rA} m，以 ${M.GR.wA} rad/s 轉動，並帶動半徑 ${M.GR.rB} m 的齒輪 B。在齒相接處，兩個輪緣都以 ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)} 運動，所以</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>方向相反。較大的齒輪轉得慢 ${M.GR.rB / M.GR.rA} 倍；齒數也成同樣的比例（此處為 8 比 20），因為齒在兩個輪緣上等間距。皮帶保持方向而不反向，除非它是交叉的。</p>`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "邊緣速率相同，轉速不同",
  },
  {
    kicker: '5.3', title: "相對速度", sub: "由 A 的速度求 B 的速度",
    body: `
      <p class="lede">從物體上的一點 A 看，其他任何點 B 只能在繞 A 的圓上運動，因為它們的距離固定。所以 B 的速度等於 A 的速度加上繞 A 的轉動：</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>在平面中，${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}：相對部分是 ω 乘以距離，方向垂直於 AB 連線。</p>
      <p>一個滑塊曲柄機構：曲柄 OA 長 ${M.SC.r} m，以穩定的 ${M.SC.w} rad/s 逆時針轉動；連桿 AB 長 ${M.SC.l} m，帶動滑塊 B 沿通過 O 的直線運動。在 θ = ${M.SC.deg}° 時，A 以 ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} 垂直於曲柄運動，${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}，且 ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m。B 只沿 <i>x</i> 方向運動：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>所以 ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)}（順時針）且 ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}：滑塊以 ${g(-C.vB, 2)} m/s 朝 O 運動。B 處的細箭頭把兩個部分相加。圖中顯示整圈的 v<sub>B</sub>：在曲柄與連桿共線的兩個死點處為零。</p>`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "兩部分構成 B 的速度",
  },
  {
    kicker: '5.4', title: "瞬時中心", sub: "物體當下繞著轉動的點",
    body: `
      <p class="lede">在任一瞬間，做平面運動（非平移）的物體上有一點，也許在物體之外，其速度為零：這就是它的<b>瞬時零速度中心</b>，IC。在那一瞬間，每一點的運動都如同物體繞著 IC 轉動：</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>方向垂直於從 IC 出發的連線。要找到它，畫出垂直於兩點速度的直線；兩線相交處就是 IC。滾動輪子的 IC 就是它的接觸點，如開頭所示。</p>
      <p>一支 ${M.LD.L} m 的梯子滑動，頂端 A 靠在牆上，底端 B 在地板上；B 以 ${M.LD.vB} m/s 被拉出。當梯子與地板夾 ${M.LD.deg}° 時，垂直於 v<sub>B</sub> 的線是通過 B 的鉛直線，垂直於 v<sub>A</sub> 的線是通過 A 的水平線，所以 IC 在 B 上方 ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m，且離 A 向外 ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>向下。中點 G 到 IC 的距離永遠是 ${M.LD.L / 2} m（它與牆角構成的矩形，其對角線的一半），所以 ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}，而且 G 在繞牆角的圓上運動。梯子滑動時 IC 也在移動：它只是速度的中心，不是加速度的中心。</p>`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "繞移動點轉動",
  },
  {
    kicker: '5.5', title: "相對加速度", sub: "由 A 的加速度求 B 的加速度",
    body: `
      <p class="lede">對速度規則微分，得到加速度規則。從 A 看，B 點在繞 A 的圓上運動，所以它的相對加速度有切線與法線兩個分量：</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>先從速度求出 ω；它是以平方形式進入的。IC 在這裡幫不上忙：它自己的加速度不是零。</p>
      <p>同一個滑塊曲柄機構，在 θ = ${M.SC.deg}° 時。曲柄穩定轉動，所以 A 的加速度全部指向 O，${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}：${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}。取第 5.3 頁的 ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)}，法線分量為 ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}。B 的加速度只沿 <i>x</i> 方向，所以：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>所以 ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)}（逆時針）且 ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}。圖中顯示轉一圈的 a<sub>B</sub>：在外側死點最大，${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s² 朝向 O，在內側死點較小，為 ${g(M.crank(Math.PI).aB, 2)} m/s²。活塞引擎的震動正是來自這種不均勻。</p>`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "三部分構成 B 的加速度",
  },
  {
    kicker: '5.6', title: "無滑動滾動", sub: "質心與轉動，彼此關聯",
    body: `
      <p class="lede">無滑動滾動的輪子，每前進一個周長就轉一圈，所以它的中心與轉動彼此相關：</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>接觸點的速度為零，但加速度不為零。對從 G 到接觸點 C（正下方距離 <i>r</i>）使用相對加速度規則：α 的部分是向後的 ${tex.inline(String.raw`\alpha r`)}，恰好抵消 ${tex.inline(String.raw`a_G`)}，剩下的是</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>一個半徑 ${M.RL.r} m 的圓盤以 ${M.RL.v} m/s 滾動，並以 ${M.RL.a} m/s² 加速，所以 ω = ${M.W_RL} rad/s，α = ${M.AL_RL} rad/s²。它的接觸點以 ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)} 向上加速：下一個點落下時，它正被提離地面。頂點有向前 ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² 與向下 ${g(-M.A_TOP[1])} m/s²，合計 ${g(Math.hypot(...M.A_TOP), 2)} m/s²。圖中加速時，ω² 的部分隨速率平方增大，而 a<sub>G</sub> 保持不變。</p>`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "靜止，但有加速度",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `半徑 ${M.WH.r} m 的輪子以 ${M.WH.v} m/s 無滑動滾動。`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "鉛直線上與軸同高之各點的速度。每個速度都是 ω 乘以它到地面接觸點的距離，方向垂直於該線。", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["與軸心同高", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "接觸點：在此瞬間靜止。通過箭頭尖端的虛線交於此處。", facts: () => [['v', '0']] },
  wCyc: { text: "輪緣上的一點。其路徑是擺線，每次落地時有一個尖點。", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `固定軸上半徑 ${M.FW.r} m 的飛輪。`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "輪緣上的一點。其速度為 ωr，沿輪緣方向。", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "輪緣點的加速度：沿輪緣為 αr，指向軸為 ω²r。", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω 對 t：以 3 rad/s² 上升，穩定，然後以 3 rad/s² 下降。陰影面積是轉過的角度。", facts: () => [["全程", `${g(6 * Math.PI, 2)} rad（3 圈）`]] },
  gA: { text: `齒輪 A，半徑 ${M.GR.rA} m，8 齒。`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `齒輪 B，半徑 ${M.GR.rB} m，20 齒。`, facts: () => [['ω', `${g(M.W_B)} rad/s，反方向`]] },
  gV: { text: "在齒相接處，兩個輪緣一起運動。", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `曲柄，${M.SC.r} m，繞 O 以穩定的 ${M.SC.w} rad/s 轉動。`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "A 的速度垂直於曲柄，B 的速度沿導軌。", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "在 B 處：v_A 的複製，再從其尖端接 ω_AB × r_B/A。兩者相加得 v_B。", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "各曲柄角度下的滑塊速度。在兩個死點處為零。", facts: () => [["在 60° 時", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `一支 ${M.LD.L} m 的梯子，其底端先被拉出，再以 ${M.LD.vB} m/s 推回。`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "瞬時中心：垂直於 A 與 B 速度的兩線交點。它隨梯子滑動而移動。", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "兩端的速度，各為 ω 乘以它到 IC 的距離。", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "梯子的中點：永遠離牆角 L/2，所以在圓上運動。", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "第 5.3 頁的滑塊曲柄機構。", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "A 的加速度（朝向 O）與 B 的加速度（沿導軌）。", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "在 B 處：a_A 的複製，再接 α_AB × r_B/A，再接 −ω_AB² r_B/A。三者相加得 a_B。", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "各曲柄角度下的滑塊加速度。", facts: () => [["在 60° 時", `${g(C.aB, 2)} m/s²`], ["在 0° 時", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `一個半徑 ${M.RL.r} m 的圓盤，滾動並以 ${M.RL.a} m/s² 加速。`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "質心的加速度沿地板，以及它的速度。", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "接觸點：此瞬間靜止，但以 ω²r 筆直向上加速。", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "頂點與和中心同高的兩點，各為 a_G + α × r − ω² r。", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs

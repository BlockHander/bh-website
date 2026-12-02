// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: "第 1 章", title: "電路變數與元件", sub: "電荷、電流、電壓、功率,以及使用它們的元件",
    body: `
      <p class="lede">電路是電荷的封閉路徑。電源推動電荷繞行其中;其他元件則使用電荷所攜帶的能量。電路分析要在每個元件上求兩個數:跨在它兩端的<b>電壓</b>,以及流過它的<b>電流</b>。</p>
      <p>圖中是最小的電路:一個 ${M.OPEN.V} V 電源與一個 ${M.OPEN.R} Ω 電阻。電源使它的上端比下端高 ${M.OPEN.V} V。電阻讓 ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b> 的電流通過,並把 ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> 轉成熱。</p>
      <p>這一章建立起本課程其餘部分要用的語言:</p>
      <ul class="rules">
        <li><b>電荷與電流</b>,以及電流方向如何規定;</li>
        <li><b>電壓與功率</b>,以及判斷元件吸收或提供功率的符號慣例;</li>
        <li><b>能量</b>,即功率的積分;</li>
        <li><b>理想電源</b>,分獨立與相依兩種;</li>
        <li><b>電阻</b>與歐姆定律;</li>
        <li><b>功率平衡</b>:在任何電路中,各功率的總和為零。</li>
      </ul>
      <p>這門課是電機或資訊工程學位的第一門電路課(常稱為電路分析或電路學一),通常與微積分和微分方程同時修習。</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "一個電源、一個電阻與一股電流",
  },
  {
    kicker: '1.1', title: "電荷與電流", sub: "電流是電荷流動的速率",
    body: `
      <p class="lede">電<b>荷</b> <i>q</i> 的單位是庫侖(C)。一個電子帶有 −<i>e</i>,其中 <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C(精確值)。</p>
      <p><b>電流</b>是電荷通過某一點的速率,單位是安培(A):1 A = 1 C/s。</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>一安培相當於每秒 1/<i>e</i> ≈ ${sci(M.PER_AMP)} 個電子。左邊的導線載有 ${M.WIRE_I} A,所以每秒約有 ${sci(M.WIRE_N)} 個電子穿過紅色截面。</p>
      <p>在金屬中,移動的電荷是電子,它們從 − 漂移向 +。但依慣例,電流是以<b>正</b>電荷的流動來計算,方向相反。本課程中每一個標示 <i>i</i> 的箭頭都是<b>參考方向</b>:如果電流實際上往另一個方向流,<i>i</i> 就會得到負值。</p>
      <p>在圖上,${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC。它的斜率就是電流,${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA。在 <i>t</i> = ${M.T1} s 時,<i>q</i> = ${f(M.q1(M.T1))} mC,<i>i</i> = ${f(M.i1(M.T1))} mA:電荷持續增加,但越來越慢。</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "流過導線的電荷及其變化率",
  },
  {
    kicker: '1.2', title: "電壓與功率", sub: "被動符號慣例",
    body: `
      <p class="lede"><b>電壓</b>是兩點之間每單位電荷所獲得或失去的能量,單位是伏特(V):1 V = 1 J/C。它永遠是<i>跨</i>在一個元件兩端量測,從它的 + 端到 − 端。</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p><b>功率</b>是使用能量的速率,單位是瓦特(W):1 W = 1 J/s = 1 V·A。<i>vi</i> 是吸收還是提供的功率,取決於參考箭頭與 + 號的擺放方式,所以本課程訂了一條規則。</p>
      <p><b>被動符號慣例。</b>當參考電流從元件的 + 端流入時,<i>p</i> = <i>vi</i> 是元件<b>吸收</b>的功率。當它從 − 端流入時,要用 <i>p</i> = −<i>vi</i>。</p>
      <ul class="rules">
        <li>元件 A:電流從 + 流入,所以 <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>。為正:它吸收功率,就像電阻或正在充電的電池。</li>
        <li>元件 B:電流從 + 流出,所以 <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>。吸收功率為負,就是<b>提供</b>功率:B 正扮演電源。</li>
      </ul>
      <p>同一個元件可以扮演兩種角色。手機電池充電時吸收功率,手機運作時提供功率:改變的只有電流的方向。</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "吸收與提供",
  },
  {
    kicker: '1.3', title: "能量", sub: "功率曲線下的面積",
    body: `
      <p class="lede">功率是能量的變化率;能量是功率隨時間的累積。</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>左邊是一台電暖器(假設的)所消耗的功率:第一小時 ${M.HI3} kW,第二小時 ${M.LO3} kW。<i>p</i> 下方的紅色面積就是所用的能量;右邊,<i>w</i>(<i>t</i>) 以斜率 <i>p</i> 上升:</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>電力公司以<b>千瓦小時</b>計費:1 kWh = (1000 J/s)(3600 s) = 3.6 MJ,所以這台電暖器用了 ${g(M.MJ3, 1)} MJ。以每 kWh $${M.PRICE3.toFixed(2)}(假設的)計算,費用是 $${(M.W3 * M.PRICE3).toFixed(2)}。</p>
      <p>當功率平滑變化時,就要積分。一個元件在 <i>v</i> = ${M.V3B} V、<i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A 時,吸收的功率是 ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W,而在整段時間內</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "功率,以及它累積成的能量",
  },
  {
    kicker: '1.4', title: "理想電源", sub: "獨立與相依",
    body: `
      <p class="lede"><b>理想電壓源</b>不論流過多大的電流,都在端點間維持固定的電壓。<b>理想電流源</b>不論需要多大的電壓,都送出固定的電流。</p>
      <p>在圖上,每一種都是 <i>i</i>–<i>v</i> 平面上的一條線。${M.VS4} V 電源(紅色)是水平線:不論 <i>i</i> 為何,<i>v</i> = ${M.VS4} V。${M.IS4} A 電源(藍色)是垂直線。接上負載電阻 <i>R</i> 後,電路落在電源的線與負載線 <i>v</i> = <i>Ri</i> 的交點。當 <i>R</i> 改變時,電壓源的點沿著它的線滑動(由負載決定電流),電流源的點則沿著它的線上下滑動(由負載決定電壓)。</p>
      <p><b>相依</b>(受控)電源畫成菱形,其值由電路中別處的電壓 <i>v<sub>x</sub></i> 或電流 <i>i<sub>x</sub></i> 決定。共有四種:</p>
      <ul class="rules">
        <li>電壓控制電壓源:<i>v</i> = <i>μv<sub>x</sub></i>(<i>μ</i> 的單位為 V/V);</li>
        <li>電流控制電壓源:<i>v</i> = <i>ri<sub>x</sub></i>(<i>r</i> 的單位為 Ω);</li>
        <li>電壓控制電流源:<i>i</i> = <i>gv<sub>x</sub></i>(<i>g</i> 的單位為西門子,S = A/V);</li>
        <li>電流控制電流源:<i>i</i> = <i>βi<sub>x</sub></i>(<i>β</i> 的單位為 A/A)。</li>
      </ul>
      <p>相依電源用來模擬電晶體與放大器。例如雙極性電晶體的行為,很像電流控制電流源,其 <i>β</i> 約為 ${M.DEP4.beta} 到數百。</p>
      <p>有兩種連接方式永遠不允許:不同值的理想電壓源並聯,以及不同值的理想電流源串聯。每一種都會自相矛盾。</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "電源符號與它們的直線",
  },
  {
    kicker: '1.5', title: "電阻與歐姆定律", sub: "v = iR",
    body: `
      <p class="lede"><b>電阻</b>阻礙電流。在理想(線性)電阻中,電壓與電流成正比,這就是<b>歐姆定律</b>:</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i> 的單位是歐姆(Ω = V/A);<b>電導</b> <i>G</i> 的單位是西門子(S)。在圖上,每個電阻都是通過原點的直線,斜率為 <i>G</i>:${M.RS5[0]} Ω 的線最陡,${M.RS5[2]} Ω 的線最平。電壓反向時,電流也反向。</p>
      <p>有兩個極限經常出現:<b>短路</b>(<i>R</i> = 0,所以不論電流多大,<i>v</i> = 0)與<b>開路</b>(<i>R</i> = ∞,所以不論電壓多大,<i>i</i> = 0)。</p>
      <p>導線的電阻隨長度 <i>L</i> 增加,隨截面積 <i>A</i> 增大而減小:<i>R</i> = <i>ρL</i>/<i>A</i>。銅在 20 °C 的電阻率是 ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m,所以 ${M.WIRE5.L} m 長、直徑 ${M.WIRE5.d * 1e3}.0 mm 的導線,電阻為</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>電阻吸收的功率可由 <i>p</i> = <i>vi</i> 得到:</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>它永遠不為負:電阻只能吸收功率,並把它轉成熱。</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "三個電阻的 i–v 直線",
  },
  {
    kicker: '1.6', title: "功率平衡", sub: "電路中各功率的總和為零",
    body: `
      <p class="lede">能量守恆,所以在每一個瞬間,電路中提供的功率等於吸收的功率。用被動符號慣例,這就變成一個方程式:</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>圖中有一個 ${M.BAL.V} V 電源,以及 ${M.BAL.R1} Ω 與 ${M.BAL.R2} Ω 的電阻。兩個電阻都接在相同的兩個<b>節點</b>(上方導線與下方導線)之間,所以每個電阻兩端都有完整的 ${M.BAL.V} V:</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω:<i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A,<i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W;</li>
        <li>${M.BAL.R2} Ω:<i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A,<i>p</i> = ${M.P62} W;</li>
        <li>電源同時供應兩者:有 ${M.IS6} A 從它的 + 端流出。它流入 + 端的參考電流是 −${M.IS6} A,所以 <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W。</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>檢查各功率的總和是否為零,是驗證分析是否完成的標準做法:符號錯誤或電流算錯,幾乎一定會破壞平衡。</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "提供與吸收的功率",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "理想電壓源:圓圈較長的一邊是 +。它使兩端點之間保持 12 V。", facts: () => [['v', `${M.OPEN.V} V`], ["i 從 + 流出", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "歐姆定律決定電流:i = v/R。", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "紅點是正電荷,朝電流規定的方向前進:從電源的 + 端流出,經過電阻,回到 −。", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "電流就是每秒穿過紅色截面的電荷量。", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "每個電子帶有 −1.602 × 10⁻¹⁹ C,並朝 + 端漂移,與慣用電流方向相反。", facts: () => [['charge', '−e']] },
  cuArrow: { text: "慣用電流:正電荷會移動的方向。箭頭只是參考;負值表示實際方向相反。", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC:已通過的總電荷。`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA。`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "在移動中的時刻對 q 作的切線。它的斜率(單位 mC/s)等於電流(單位 mA)。", facts: s => { const t = M.t1(s.c); return [["q 的斜率", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "參考電流從 + 端流入:被動慣例,所以 p = vi。", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W(吸收)`]] },
  pwB: { text: "參考電流從 + 端流出,所以 p = −vi:吸收功率為負,表示 B 在提供功率。", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W(提供)`]] },
  enP: { text: "電暖器的功率:第一小時後降一階。", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "p 從 0 到 t 下方的面積:到目前為止所用的能量。", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt。它的斜率就是功率,電暖器開強檔時較陡。", facts: () => [['total', `${M.W3} kWh`], ["以焦耳計", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "兩張圖上目前的時刻。", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "獨立電源:值由電源本身決定。", facts: () => [["電壓源", `${M.VS4} V`], ["電流源", `${M.IS4} A`]] },
  srcDep: { text: "相依電源:它的值是電路別處某個電壓或電流的倍數。", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "不論電流多大,v = 6 V:電壓源的特性。", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "不論電壓多大,i = 2 A:電流源的特性。", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "電阻的直線,v = Ri。電路落在它與電源直線的交點。", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["接 6 V", `${r(M.VS4 / R)} A`], ["接 2 A", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "最陡的線:在相同電壓下電流最大。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4:每伏特四分之一安培。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "最平的線:電阻最大。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "電源提供兩個電阻所用的功率。", facts: () => [["i 從 + 流出", `${M.IS6} A`], ["p(吸收)", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "12 V 跨在 4 Ω 兩端。", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "12 V 跨在 6 Ω 兩端。", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "每一條導線是一個節點:以理想導線相連的部分都在同一個電壓。", facts: () => [["節點電壓", `${M.BAL.V} V`]] },
  balBars: { text: "每個元件吸收的功率。電源的長條為負:它在提供功率。", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};

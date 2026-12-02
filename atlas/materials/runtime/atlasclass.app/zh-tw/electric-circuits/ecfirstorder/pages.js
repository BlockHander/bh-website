// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "第 6 章", title: "一階電路", sub: "電容器、電感器與指數函數",
    body: `
      <p class="lede">電阻的反應是瞬間的:改變電壓,電流立刻跟著改變。電容器和電感器則不是這樣。電容器把能量儲存在電場中,電感器則儲存在磁場中,而儲存的能量不可能在零時間內改變。所以開關一合上,含有其中一種元件的電路需要一段時間才能穩定下來,而且穩定的方式永遠是同一條曲線:指數曲線。</p>
      <p>圖中合上一個開關,把 ${ST.Vs} V 經由 ${ST.R / 1e3} kΩ 接到一個原本帶有 ${ST.V0} V 的 ${ST.C * 1e6} µF 電容器。電容器的電壓朝 ${ST.Vs} V 上升,起初很快,之後越來越慢,經過 ${g(3 * M.TAU_ST)} ms 後與終值相差不到 5%。</p>
      <p>只有一個電容器或一個電感器的電路(把能合併的合併後),可以用一階微分方程式描述:這就是<b>一階電路</b>。本章涵蓋:</p>
      <ul class="rules">
        <li><b>電容器</b>與<b>電感器</b>,以及串聯與並聯的組合;</li>
        <li>RC 與 RL 電路的<b>自然響應</b>,以及<b>時間常數</b>;</li>
        <li><b>階躍響應</b>,以及能解任何一階電路的捷徑;</li>
        <li>輸入<b>方波</b>的電容器。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "電容器經由電阻充電",
  },
  {
    kicker: '6.1', title: "電容器", sub: "i = C dv/dt",
    body: `
      <p class="lede">電容器是由絕緣體隔開的兩個導體。兩端的電壓 <i>v</i> 會在一片極板上放置電荷 +<i>q</i>、另一片上放置 −<i>q</i>,兩者成正比:<i>q</i> = <i>Cv</i>。常數 <i>C</i> 是<b>電容</b>,單位是法拉(F);實用的數值從皮法到毫法不等。</p>
      <p>電流是電荷到達的速率,所以把 <i>q</i> = <i>Cv</i> 對時間微分:</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>圖中,電源以一個電壓驅動 ${CAP.C * 1e6} µF,電壓在 ${CAP.T / 2} ms 內從 0 升到 ${CAP.Vp} V,再降回來。上升時,<i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s,所以 <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA;下降時則是 −${g(M.CAP_I)} mA。電流取決於電壓<i>變化</i>的快慢,而不是電壓本身。</p>
      <p>三個結論:</p>
      <ul class="rules">
        <li>電壓固定就沒有電流:<b>在穩態直流中,電容器相當於斷路</b>。</li>
        <li>電壓突然跳變需要無限大的電流,所以<b>電容器的電壓不能瞬間改變</b>。</li>
        <li>儲存的能量是 ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}:在 ${CAP.Vp} V 時是 ${g(M.CAP_W)} µJ。理想電容器會儲存能量,也會把能量還回去,絕不消耗。</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "由斜坡電壓驅動的電容器",
  },
  {
    kicker: '6.2', title: "電感器", sub: "v = L di/dt",
    body: `
      <p class="lede">電感器是一個線圈。通過它的電流產生磁場,而變化的磁場會在線圈兩端感應出電壓(法拉第定律),這個電壓會反抗變化:</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>常數 <i>L</i> 是<b>電感</b>,單位是亨利(H);實用的數值從奈亨到亨不等。電感器的一切都與電容器互為鏡像,只是電壓與電流對調。</p>
      <p>圖中,電源讓通過 ${IND.L * 1e3} mH 的電流在 ${IND.T / 2} ms 內從 0 升到 ${IND.Ip} A,再降回來。上升時,<i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V;下降時則是 −${g(M.IND_V)} V。</p>
      <ul class="rules">
        <li>電流固定就沒有電壓:<b>在穩態直流中,電感器相當於短路</b>。</li>
        <li><b>電感器的電流不能瞬間改變</b>;否則需要無限大的電壓。突然切斷電感器所在的電路,電壓會暴增,直到某處產生電弧:汽車點火線圈中的火花,以及繼電器的線圈兩端要並聯一個二極體的原因,都是如此。</li>
        <li>儲存的能量是 ${tex.inline(String.raw`w = \tfrac12 Li^2`)}:在 ${IND.Ip} A 時是 ${g(M.IND_W)} mJ。</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["穩態直流中", "斷路", "短路"], ["不能跳變", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "由斜坡電流驅動的電感器",
  },
  {
    kicker: '6.3', title: "串聯與並聯", sub: "電容器的規則剛好相反",
    body: `
      <p class="lede"><b>並聯</b>的電容器共用同一個電壓,所以它們的電荷相加:<i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>。並聯電容相加,就像串聯電阻相加:</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p><b>串聯</b>的電容器通過相同的電流,所以帶有相同的電荷,而它們的電壓相加:<i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>。倒數相加,就像並聯電阻:</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>兩個電容器串聯,總電容永遠比較小的那個還小。電感器的組合方式與電阻相同,因為 <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> 與 <i>L</i> 成正比,就像 <i>v</i> = <i>Ri</i> 與 <i>R</i> 成正比:</p>
      ${rows(['', 'series', 'parallel'], [["電阻、電感器", 'add', "倒數相加"], ['capacitors', "倒數相加", 'add'], [`${PA} 與 ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} 與 ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>把所有電容器(或電感器)合併成一個之後,含有電阻、電源和這一個元件的電路就是一階的。</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "並聯與串聯的電容器",
  },
  {
    kicker: '6.4', title: "RC 自然響應", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">一個充電到 ${RC.V0} V 的電容器,在 <i>t</i> = 0 時接到電阻上。沒有電源,電路靠儲存的能量運作;它如何運作,就是它的<b>自然響應</b>。</p>
      <p>在上方節點寫 KCL:電容器的電流加上電阻的電流等於零。</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p>這裡的<b>時間常數</b>是 τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms。它的意義很清楚:每經過一個 τ,電壓就乘以 1/<i>e</i> ≈ 0.368。起始的斜率如果持續下去,恰好在一個 τ 之後降到零(藍色)。</p>
      ${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i>(V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>指數函數永遠不會到達零,但經過 5τ(${g(M.T4)} ms)後,電壓已不到起始值的 1%,工程師便認為暫態結束。</p>
      <p>電流是 <i>v</i>/<i>R</i>:起始為 ${g(M.iRC(0))} mA,並以相同的 τ 衰減。電容器儲存的全部 ${g(M.W_RC)} mJ(½<i>CV</i><sub>0</sub>²)最後都變成電阻中的熱。<i>R</i> 或 <i>C</i> 越大,衰減越慢。</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "電容器經由電阻放電",
  },
  {
    kicker: '6.5', title: "RL 自然響應", sub: "i = I₀e^(−t/τ),τ = L/R",
    body: `
      <p class="lede">一個帶有 ${RL.I0} A 電流的電感器,在 <i>t</i> = 0 時讓它的電流流過一個 ${RL.R} Ω 的電阻。它的電流不能跳變,所以從 ${RL.I0} A 開始,逐漸消失。</p>
      <p>沿迴路寫 KVL:電感器的電壓加上電阻的電壓等於零。</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>這裡 τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms。注意它與 RC 的差別:<b>較大</b>的電阻會讓 RL 衰減<b>更快</b>,因為在相同電流下,它消耗電感器能量的速度更快。</p>
      <p>電阻的電壓 <i>Ri</i> 起始為 ${g(RL.R * RL.I0)} V。電感器的電壓是它的負值:電感器相當於一個電源,在磁場崩塌的同時推著電流繼續流動。儲存的 ${g(M.W_RL)} mJ(½<i>LI</i><sub>0</sub>²)全部消耗在電阻中。</p>
      <p>一階電路的每一個自然響應都是同樣的形式 ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)},其中 τ = <i>RC</i> 或 <i>L</i>/<i>R</i>,<i>R</i> 是電容器或電感器看到的戴維寧電阻。</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "電感器的電流經由電阻衰減",
  },
  {
    kicker: '6.6', title: "階躍響應", sub: "起始值、終值與 τ",
    body: `
      <p class="lede">在 <i>t</i> = 0 時,開關把一個 ${ST.Vs} V 電源經由 ${ST.R / 1e3} kΩ 接到一個原本已帶有 ${ST.V0} V 的 ${ST.C * 1e6} µF 電容器。突然加上直流電源稱為<b>階躍</b>,結果就是<b>階躍響應</b>。</p>
      <p>每個含直流電源的一階電路,解的形式都相同。只需找出三個數:</p>
      <ol class="rules">
        <li><b>起始值</b> <i>v</i>(0)。電容器的電壓不能跳變:<i>v</i>(0) = ${ST.V0} V。</li>
        <li><b>終值</b> <i>v</i>(∞)。很久之後,電容器相當於斷路,沒有電流流動,<i>v</i>(∞) = ${ST.Vs} V。</li>
        <li><b>時間常數</b>,把電源關掉(置零)來求:τ = <i>RC</i> = ${g(M.TAU_ST)} ms。</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>響應從起始值走向終值,每經過一個 τ 就走完剩餘差距的 63.2%。電流是(${ST.Vs} − <i>v</i>)/<i>R</i>:起始為 ${g(M.iST(0))} mA,並衰減到零。</p>
      <p><i>v</i> 何時達到 6 V?解 ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6:e<sup>−<i>t</i>/τ</sup> = ½,所以 <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms。</p>
      <p>同樣的方法也適用於電感器的電流(它的起始值不能跳變;終值時它相當於短路),以及電路中的任何電壓或電流,因為它們都共用同一個 τ。</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "RC 電路的階躍響應",
  },
  {
    kicker: '6.7', title: "輸入 RC 的方波", sub: "一個階躍接著一個階躍",
    body: `
      <p class="lede">方波是一連串的階躍:先是 ${SQ.V} V 一段時間,然後 0 V,接著又是 ${SQ.V} V。把它送入 RC 電路,每一半都是一個階躍響應,從上一個結束的地方開始。</p>
      <p>這裡每一半持續 ${SQ.half}τ。這不夠長,不足以完成整個過程(經過 2τ 後只走完差距的 ${g((1 - Math.exp(-2)) * 100, 1)}%),所以電容器永遠到不了 0 V 或 ${SQ.V} V。經過最初幾個週期後,它會穩定在一個低值 <i>V<sub>L</sub></i> 與一個高值 <i>V<sub>H</sub></i> 之間來回擺動。每一半都必須把一個值帶到另一個值:</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>比較半個週期與 τ,就能看出波形:</p>
      <ul class="rules">
        <li><b>每一半遠長於 τ:</b>電容器能到達每個位準;輸出是轉角圓滑的方波。</li>
        <li><b>每一半遠短於 τ:</b>輸入反轉之前,電容器幾乎沒怎麼動;輸出是圍繞輸入平均值 ${SQ.V / 2} V 的小三角波。電路把輸入平滑化了:這是<b>低通濾波器</b>,第 9 章的主題。</li>
      </ul>
      <p>同樣的概念,也就是時間常數與輸入時序的比較,決定了開關的防彈跳、相機閃光燈的充電,以及電路板上每個數位訊號的邊緣。</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "輸入方波的 RC 電路",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "一個電源、一個開關、一個電阻和一個電容器串成一個迴路。", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "開關閉合後電容器的電壓:以指數方式趨近電源電壓。", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "電壓源驅動電容器。紅點:進出極板的電荷。", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "藍色:電壓,三角波。紅色:電流,方波。i 跟著 v 的斜率變化。", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "電流源驅動電感器。", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "藍色:電流,三角波。紅色:電壓,方波。v 跟著 i 的斜率變化。", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "並聯的電容器:電容相加。", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "串聯的電容器:倒數相加。", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "充電的電容器接到電阻上。電流減弱時,圓點也跟著變慢。", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "電容器的電壓衰減。", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "一個時間常數:電壓降到起始值的 1/e,此時起始斜率剛好降到零。", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "電感器的電流被迫流過電阻。", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "電感器的電流衰減。", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "直流電源接到 RC 電路上。", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "起始值(開關閉合前一刻的電容器電壓)與終值(電容器相當於斷路)。", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "階躍響應:從起始值到終值,每個 τ 走完剩餘差距的 63%。", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "由方波驅動的 RC 電路。", facts: () => [["半個週期", `${SQ.half}τ`]] },
  sqIn: { text: "輸入:10 V 與 0 V 交替。", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "電容器的電壓:在它穩定下來的兩個位準之間,呈指數弧線。", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};

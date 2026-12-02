// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: "第 8 章", title: "正弦波與相量", sub: "用複數處理交流電路",
    body: `
      <p class="lede">電力網輸送的是一個正弦波:在美國,是 ${MAINS.Vrms} V、${MAINS.f} Hz。收音機、音訊和大部分訊號處理也都是由正弦波建構的。而一個由正弦波驅動的線性電路,在暫態消失後,各處都會以相同頻率的正弦波回應。</p>
      <p>用導數來解這樣的電路很費力。本章的訣竅,是把每個正弦波看成一支在複數平面上旋轉的箭頭所投下的影子:<b>相量</b>。圖中就是這樣表示插座電壓的:一支長 ${g(M.VM, 1)} V 的箭頭,每秒轉 ${MAINS.f} 圈,它的實部(藍色)就是每一瞬間的電壓。</p>
      <p>有了相量,電容器和電感器變成複數電阻,導數變成乘法,前五章所有的直流技巧都能原封不動地使用。本章涵蓋:</p>
      <ul class="rules">
        <li><b>正弦波</b>、<b>均方根</b>值與<b>相量</b>;</li>
        <li><b>阻抗</b>與相量電路分析;</li>
        <li>交流<b>功率</b>:平均功率、虛功率與視在功率,以及<b>功率因數</b>。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "旋轉的相量與它畫出的波",
  },
  {
    kicker: '8.1', title: "正弦波", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">正弦電壓寫成</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>用三個數:<b>振幅</b> <i>V<sub>m</sub></i>(峰值)、單位為 rad/s 的<b>角頻率</b> ω,以及<b>相位</b> φ,它讓波形在時間上前後平移。</p>
      <p>波形每隔一個<b>週期</b> <i>T</i> = 2π/ω 重複一次;<b>頻率</b> <i>f</i> = 1/<i>T</i> 的單位是赫茲(每秒週期數),所以 ω = 2π<i>f</i>。以美國的市電為例:</p>
      ${rows(['', 'value'], [["頻率 <i>f</i>", `${MAINS.f} Hz`], ["角頻率 ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["週期 <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["振幅 <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
      <p>振幅不是 ${MAINS.Vrms} V。標籤上的 ${MAINS.Vrms} V 是<b>均方根</b>值(8.2);峰值是它的 √2 倍,即 ${g(M.VM, 1)} V。歐洲 230 V 的市電,峰值約為 325 V。</p>
      <p>當兩個正弦波頻率相同時,它們相位的差說明誰先到。如果 <i>v</i> = cos(ω<i>t</i> + 30°)、<i>i</i> = cos(ω<i>t</i> − 20°),則 <i>v</i> <b>領先</b> <i>i</i> 50°:它早 50° 的週期到達每個峰值。正弦就是落後 90° 的餘弦:sin ω<i>t</i> = cos(ω<i>t</i> − 90°)。</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "牆上插座的電壓",
  },
  {
    kicker: '8.2', title: "均方根值", sub: "直流的等效值",
    body: `
      <p class="lede">正弦波的平均值為零,所以它的平均值說明不了它能做多少事。加熱靠的是平均<i>功率</i>,而功率與電壓的<i>平方</i>成正比。</p>
      <p>把插座接到 ${M.LAMP} Ω 的燈泡。功率 <i>v</i>²/<i>R</i>(紅色)每個週期在 0 與 ${g(M.P_PEAK, 1)} W 之間擺動兩次(燈光以 ${2 * MAINS.f} Hz 閃爍,快到看不出來)。因為 cos² 的平均是 ½,所以平均值恰好是峰值的一半:${g(M.P_LAMP, 1)} W(藍色)。</p>
      <p><b>均方根</b>值,是能提供同樣平均功率的直流電壓:先平方、再取平均、最後開根號。</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>√2 只適用於正弦波;方波的均方根值等於它的峰值。有了均方根值,直流的功率公式可以原封不動地沿用:</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>除非特別說明,電表、銘牌和牆上插座給出的都是均方根值。這個燈泡的電流是 ${g(MAINS.Vrms / M.LAMP, 3)} A 均方根值,${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A 峰值。</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "輸入燈泡的功率",
  },
  {
    kicker: '8.3', title: "相量", sub: "把正弦波寫成複數",
    body: `
      <p class="lede">歐拉公式 <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sin θ,讓餘弦成為旋轉複數的實部(工程師用 <i>j</i> 代表 √−1,因為 <i>i</i> 已經用來表示電流):</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>電路中每個電壓與電流都有同樣的因子 <i>e<sup>jωt</sup></i>,所以把它省略。剩下的,一個同時包含振幅與相位的複數,就是<b>相量</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>把同頻率的正弦波相加,就變成把複數相加。以 3 cos ω<i>t</i> + 4 sin ω<i>t</i> 為例。寫成相量,3∠0° + 4∠−90° = 3 − <i>j</i>4,它的長度是 √(3² + 4²) = ${g(M.abs(M.SUM))},角度是 ${g(M.deg(M.arg(M.SUM)), 2)}°:</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>圖中兩支藍色箭頭首尾相接地相加,並一起旋轉;紅色和的影子就是紅色的波。(這裡 ω = 1000 rad/s,所以轉一圈需要 2π ms。)</p>
      <p>微分相當於乘以 <i>j</i>ω,因為 <i>e<sup>jωt</sup></i> 的 d/d<i>t</i> 是 <i>j</i>ω<i>e<sup>jωt</sup></i>:旋轉 90°,並放大 ω 倍。積分則是除以 <i>j</i>ω。這就是把電路的微分方程式變成代數的原因。</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "兩個相量及其和",
  },
  {
    kicker: '8.4', title: "阻抗", sub: "Z = V/I",
    body: `
      <p class="lede">用相量寫出每個元件的定律。電阻:<b>V</b> = <i>R</i><b>I</b>。電感器:<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> 變成 <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>。電容器:<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> 變成 <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>。每一個都是帶有複數<b>阻抗</b> <b>Z</b> = <b>V</b>/<b>I</b>(單位是歐姆)的歐姆定律:</p>
      ${rows(['element', "<b>Z</b>", `在 ${M.W} rad/s 時`, "<i>i</i> 相對於 <i>v</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "同相"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "落後 90°"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "領先 90°"]])}
      <p>阻抗的虛部是它的<b>電抗</b> <i>X</i>。電感器的電抗 ω<i>L</i> 隨頻率增大:直流時是短路,頻率很高時是斷路。電容器的電抗 1/ω<i>C</i> 隨頻率減小:直流時是斷路,高頻時是短路。兩者都與第 6 章的直流規則吻合。</p>
      <p>圖中畫的是電感器:它的電流(紅色)比電壓(藍色)晚四分之一個週期到達峰值。一句口訣:<b>ELI the ICE man</b>。在電感器(L)中,電壓(E)先於電流(I);在電容器(C)中,電流先於電壓。</p>
      <p>阻抗的組合方式與電阻完全相同:串聯時相加,並聯時它們的倒數(<b>導納</b> <b>Y</b> = 1/<b>Z</b>)相加。</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "複數平面上的阻抗",
  },
  {
    kicker: '8.5', title: "相量電路分析", sub: "直流方法,加上複數",
    body: `
      <p class="lede">要解穩態的交流電路:把每個電源轉成相量,每個元件轉成阻抗,用任何直流方法(KVL、KCL、分壓器、節點法、網目法、戴維寧)求解,再把相量轉回正弦波。</p>
      <p>圖中用 <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V 驅動串聯的 ${PART.R} Ω 與 ${PART.L * 1e3} mH。電感器的阻抗是 <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω,所以</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>極座標形式的複數相除,是長度相除、角度相減。轉回時間函數:<i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A。電流落後電源 ${g(M.deg(M.THETA), 2)}°。</p>
      <p>各元件的電壓:<b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V,<b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V。它們的峰值相加是 ${g(M.abs(M.VR5) + M.abs(M.VL5))} V,比電源的 ${M.VS} V 還大,但 KVL 仍然成立:峰值出現在不同的時間。把它們畫成首尾相接的箭頭,恰好加成 ${M.VS}∠0°(紅色)。</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "串聯 RL 電路的電壓,以相量表示",
  },
  {
    kicker: '8.6', title: "交流功率", sub: "P、Q、S 與功率因數",
    body: `
      <p class="lede">流入同一 RL 負載的瞬時功率是 <i>p</i> = <i>vi</i>。電流落後時,它以兩倍電源頻率在 ${g(M.P_AVG - M.S_APP)} W 與 ${g(M.P_AVG + M.S_APP)} W 之間擺動。每個週期有一部分時間它是<i>負的</i>:電感器把儲存的能量還給電源。</p>
      <p>它的平均值是<b>平均</b>(實)<b>功率</b>,也就是做功並產生熱的那一部分:</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>其中 θ 是電壓與電流之間的夾角,也就是負載阻抗的角度。驗算:全部都進了電阻,<i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W。</p>
      <p>再加上兩個量,就完成了<b>功率三角形</b>:</p>
      ${rows(['', 'formula', 'here', 'unit'], [["視在功率 <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["實功率 <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["虛功率 <i>Q</i>", "<i>S</i> sin θ", g(M.Q), 'var'], ["功率因數", "cos θ", g(M.PF), 'lagging']])}
      <p><i>Q</i> 衡量每個週期來回晃動、卻沒有被利用的能量。<b>功率因數</b> <i>P</i>/<i>S</i> = cos θ 說明有多少電流在做有用的功:這裡是 ${g(M.PF * 100, 0)}%。純電阻的功率因數是 1;純電感器或電容器則是 0。</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "瞬時功率與功率三角形",
  },
  {
    kicker: '8.7', title: "功率因數修正", sub: "抵消虛功電流",
    body: `
      <p class="lede">電源必須供應全部的電流,峰值 ${g(M.abs(M.I5))} A,但其中只有一部分在做功。其餘的電流仍然會讓導線發熱、增加發電機的負擔,所以電力公司會對功率因數不佳的大型用戶(裝滿馬達、屬於電感性負載的工廠)收費。</p>
      <p>解決辦法是在負載兩端並聯一個電容器。電容器的電流領先 90°,與電感器落後的部分相反,所以兩者互相抵消。要抵消 <i>Q</i> = ${g(M.Q)} var:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>圖中是逐步接上電容器。負載的電流不變,仍是 ${pol(M.I5)} A(藍色);電容器增加 ${pol(M.IC7)} A,方向筆直向上;電源的電流(紅色)是它們的和,也就是用相量寫的 KCL。電容器完全接上時,電流是 ${pol(M.I7)} A:與電壓同相,功率因數為 1。</p>
      ${rows(['', 'before', 'after'], [["電源電流(峰值)", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["功率因數", g(M.PF), '1'], ["實功率", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["視在功率", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>負載得到同樣的 ${g(M.P_AVG)} W,而電源供應的電流少了 ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}%。與電流平方成正比的導線損耗,減少了 ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}%。</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "抵消虛功電流的電容器",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "相量:一支以 ω 旋轉的箭頭。它的實部(藍色)就是現在的電壓。", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "插座電壓對時間的關係。", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "正弦波:振幅、頻率與相位。", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "振幅,從軸線到峰值;週期,從峰到峰。", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "輸入 144 Ω 燈泡的功率:永遠是正的,每個週期有兩個峰。", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "平均功率:對正弦波而言,是峰值的一半。", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "兩個首尾相接的相量,以及它們所代表的波。", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "和:一個相量,一個正弦波。", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "電阻的阻抗:實數。", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "電容器的阻抗:負虛數。", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "電感器的阻抗:正虛數。", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "電感器的電壓與電流:電流晚四分之一個週期。", facts: () => [['phase', "i 落後 v 90°"]] },
  anCircuit: { text: "以 1000 rad/s 驅動的串聯 RL 電路。", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "電阻與電感器的電壓,互相垂直。", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "它們的相量和:電源的電壓。", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "瞬時功率,每個週期有一部分是負的。", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "它的平均值:實功率。", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "功率三角形:實功率沿水平方向,虛功率向上,視在功率是斜邊。", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "跨接電容器的 RL 負載。", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "電容器的電流:領先電壓 90°。", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "負載的電流,有沒有電容器都一樣。", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "電源供應的電流:負載加上電容器。", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};

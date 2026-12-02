// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: "第 9 章", title: "頻率響應", sub: "濾波器、伯德圖與諧振",
    body: `
      <p class="lede">電感器的阻抗隨頻率增大,電容器的阻抗隨頻率減小,所以含有它們的電路對不同頻率會有不同的反應。這就是<b>濾波器</b>:讓某些頻率通過,擋住其他頻率。</p>
      <p>圖中把 1 V 的正弦波送進一個電阻和電容器,並讓頻率掃過兩個十倍頻,從 ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s 的十分之一,到它的十倍。低頻時,輸出(紅色)與輸入相同;高頻時,輸出縮小並落後。右邊的圖說明了濾波器的全貌:它在每個頻率的增益。</p>
      <p>濾波器無所不在:喇叭上的音調控制、把低音送往低音喇叭的分頻器、選出單一電台的調諧器,還有每個類比數位轉換器前面的抗混疊濾波器。本章涵蓋:</p>
      <ul class="rules">
        <li><b>轉移函數</b>與<b>截止頻率</b>;</li>
        <li><b>分貝</b>與<b>伯德圖</b>;</li>
        <li>RC <b>低通</b>與<b>高通</b>濾波器;</li>
        <li>串聯<b>諧振</b>、<b>頻寬</b>與<b>品質因數</b>,以及<b>帶通</b>與<b>帶拒</b>濾波器。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "隨頻率掃描的低通濾波器",
  },
  {
    kicker: '9.1', title: "轉移函數", sub: "H(jω) = V_out/V_in",
    body: `
      <p class="lede">濾波器的<b>轉移函數</b>是輸出相量與輸入相量的比值,是頻率的函數。它的大小是增益;它的角度是相位移。</p>
      <p>對輸出取自電容器兩端的 RC 電路,用阻抗表示的分壓公式可得</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>其中<b>截止頻率</b>為</p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>大小 |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²) 在直流時是 1,此時電容器相當於斷路;當電容器把輸出短路時,則趨近於 0。低頻能通過:這是<b>低通濾波器</b>。</p>
      <p>在 ω = ω<sub><i>c</i></sub> 時,|<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}。由於功率與電壓的平方成正比,有一半的功率通過:ω<sub><i>c</i></sub> 也稱為<b>半功率頻率</b>,是通帶慣用的邊界。</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "RC 低通濾波器及其增益",
  },
  {
    kicker: '9.2', title: "分貝與伯德圖", sub: "每十倍頻 −20 dB",
    body: `
      <p class="lede">增益的範圍橫跨許多個十的次方,所以工程師把它畫在對數刻度上。以<b>分貝</b>表示的增益是</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p><b>伯德圖</b>以分貝畫出增益,並以對數刻度的頻率為橫軸畫出相位,軸上每一格是一個<b>十倍頻</b>(10 倍)。在一串級聯的電路中相乘的增益,以分貝表示時只需相加。</p>
      <p>在伯德圖上,低通濾波器幾乎是兩條直線(藍色)。遠低於 ω<sub><i>c</i></sub> 時,|<i>H</i>| ≈ 1:0 dB。遠高於截止頻率時,|<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω:頻率每增加一個十倍頻,增益就除以 10,也就是<b>每十倍頻下降 20 dB</b>。兩條線在 ω<sub><i>c</i></sub> 相交,此處真正的曲線比它們低 ${g(-M.dB(M.lpMag(1)), 2)} dB:這就是 <b>−3 dB 點</b>。</p>
      <p>相位從 0° 下降到 −90°,在 ω<sub><i>c</i></sub> 時經過 −45°。用漸近線畫草圖,是工程師一眼看出電路響應的方法;含有 <i>n</i> 個電容器和電感器的濾波器,衰減最快可達每十倍頻 20<i>n</i> dB。</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "低通濾波器的伯德圖",
  },
  {
    kicker: '9.3', title: "高通濾波器", sub: "把 R 與 C 對調",
    body: `
      <p class="lede">把電阻與電容器對調,讓輸出取自電阻兩端。現在電容器擋住低頻、讓高頻通過:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>截止頻率相同,ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s。低於它時,增益以<b>每十倍頻 +20 dB</b> 上升;高於它時,增益是 0 dB。伯德圖是低通濾波器對 ω<sub><i>c</i></sub> 的鏡像,相位則從 +90° 降到 0°,在 ω<sub><i>c</i></sub> 時經過 +45°。</p>
      <p>在每個頻率,兩個輸出是同一個分壓器的兩個部分,所以它們的相量相加等於輸入。它們的大小不能直接相加,但功率可以:|<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1。</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["低通(dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["高通(dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>幾赫茲的高通濾波器就是放大器級與級之間的<b>耦合電容器</b>:它擋住一級的直流位準,避免干擾下一級,同時讓訊號通過。</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "RC 高通濾波器",
  },
  {
    kicker: '9.4', title: "串聯諧振", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">在串聯 RLC 電路中,阻抗為</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>電感器的電抗隨 ω 增大,電容器的電抗則隨 ω 減小。在某一個頻率,兩者相等而互相抵消,只剩 <i>Z</i> = <i>R</i>,達到最小值。這就是<b>諧振</b>:</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz。)第 7 章中決定振盪的也是同一個 ω₀:電路在它自然振盪的頻率上反應最強烈。</p>
      <p>以 ${RLC.V} V 峰值驅動時,電流在諧振時達到峰值 <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A,且與電源同相。偏離諧振後,電抗又出現,電流隨之下降:在 0.5ω₀ 時是 ${g(M.iPk(RLC.R, 0.5), 3)} A。</p>
      <p>諧振時電容器的電壓是 <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V 峰值,是電源 ${RLC.V} V 的 ${g(M.Q)} 倍。電感器的電壓大小相等、方向相反,所以在迴路中互相抵消。諧振電路會放大電壓,這在收音機中很有用,在電力系統中卻很危險。</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "電流在諧振時達到峰值",
  },
  {
    kicker: '9.5', title: "頻寬與 Q", sub: "B = R/L,Q = ω₀/B",
    body: `
      <p class="lede">取電阻兩端為輸出:<i>H</i> = <i>R</i>/<i>Z</i>,它在 ω₀ 時為 1,兩側則下降。這就是<b>帶通濾波器</b>。頻帶有多窄,取決於 <i>R</i>。</p>
      <p><b>半功率頻率</b> ω<sub>1</sub> 與 ω<sub>2</sub> 滿足 |<i>H</i>| = 1/√2,標出頻帶的兩個邊緣。兩者的差是<b>頻寬</b>,ω₀ 與頻寬的比值是<b>品質因數</b>:</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(["<i>R</i>", "<i>B</i>(rad/s)", "<i>Q</i>", "ω<sub>1</sub>(rad/s)", "ω<sub>2</sub>(rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>電阻越小,<i>Q</i> 越高,峰越尖銳。<i>Q</i> 很高時,頻帶幾乎以 ω₀ 為中心:ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2。精確地說,ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>),即幾何平均數。</p>
      <p><i>Q</i> 是同一個數字的三種面貌:峰的尖銳程度;諧振時的電壓放大倍數(電容器的 ${g(M.VC_RES)} V 是電源的 <i>Q</i> = ${g(M.Q)} 倍);以及(第 7 章)自由振盪衰減得有多慢。AM 收音機需要夠高的 <i>Q</i>,才能讓一個電台 10 kHz 的頻道通過,並排除鄰近的電台;石英晶體的 <i>Q</i> 可達數萬。</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "兩種帶通響應,Q = 5 與 Q = 1",
  },
  {
    kicker: '9.6', title: "帶拒濾波器", sub: "ω₀ 處的陷波",
    body: `
      <p class="lede">改成取電感器和電容器合起來的兩端為輸出。諧振時它們的阻抗互相抵消,相當於短路,輸出為零。偏離 ω₀ 時,它們合起來的電抗很大,大部分輸入電壓出現在它們兩端。這就是<b>帶拒</b>或<b>陷波濾波器</b>:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>帶通與帶拒的輸出是同一個分壓器的兩個部分,所以它們的相量相加等於輸入:<i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1。陷波濾波器的 ω₀、頻寬與 <i>Q</i> 都和帶通相同:此處 ω₀ = ${g(M.W0)} rad/s,<i>B</i> = ${g(M.bw(RLC.R))} rad/s,<i>Q</i> = ${g(M.Q)}。</p>
      <p>陷波濾波器能去除某一個不要的頻率,同時保留其他頻率:例如電力線在心電圖與音響設備中感應出的 60 Hz 雜音,或某個很強的干擾電台。</p>
      ${rows(['filter', 'passes', "輸出取自", "在 ω₀ 時"], [["低通(RC)", "低於 ω<sub><i>c</i></sub>", "<i>C</i>", '—'], ["高通(RC)", "高於 ω<sub><i>c</i></sub>", "<i>R</i>", '—'], ["帶通(RLC)", "ω₀ 附近", "<i>R</i>", "|<i>H</i>| = 1"], ["帶拒(RLC)", "遠離 ω₀", "<i>L</i> 與 <i>C</i>", "|<i>H</i>| = 0"]])}
      <p>這些被動濾波器只會損失訊號。加上運算放大器(第 5 章),同樣的概念就能做成有增益、斜率更陡的<b>主動濾波器</b>,那是電子學或訊號與系統課程的主題。</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "陷波濾波器",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "低通濾波器在目前頻率下的輸入(藍色)與輸出(紅色)。", facts: lpFacts },
  opBode: { text: "濾波器在每個頻率的增益,以分貝表示。", facts: lpFacts },
  tfCircuit: { text: "RC 低通濾波器:R 串聯,C 跨在輸出兩端。", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "截止點:增益為 1/√2,即半功率。", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "增益對頻率的關係,以一般座標軸表示。", facts: lpFacts },
  bdAsymptotes: { text: "直線近似:先是平坦,然後以每十倍頻 −20 dB 下降。", facts: () => [['slope', "−20 dB/十倍頻"]] },
  bdMag: { text: "以分貝表示的大小,橫軸為對數頻率。", facts: lpFacts },
  bdPhase: { text: "相位:0° 到 −90°。", facts: lpFacts },
  hpCircuit: { text: "RC 高通濾波器:C 串聯,R 跨在輸出兩端。", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "同樣元件構成的低通響應。", facts: () => [] },
  hpCurve: { text: "高通響應。", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "串聯 RLC 電路,輸出取自 R 兩端。", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "電流對頻率的關係:在諧振處有一個峰。", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω:Q = 1,寬廣的響應。", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "半功率位準,1/√2。", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω:Q = 5,尖銳的響應。圖中標出它的截止點。", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}、${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "陷波濾波器:輸出取自 L 與 C 兩端。", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "同一個電路的帶通響應。", facts: () => [] },
  bsCurve: { text: "陷波:輸出在 ω₀ 處消失。", facts: rsFacts(M.bsMag) },
};

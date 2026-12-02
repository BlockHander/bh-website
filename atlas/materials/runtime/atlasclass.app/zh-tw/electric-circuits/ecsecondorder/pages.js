// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "第 7 章", title: "二階電路", sub: "RLC 電路、阻尼與振盪",
    body: `
      <p class="lede">把電容器和電感器放進同一個電路,就會發生新的事。能量可以在它們之間來回傳遞,從電容器的電場傳到電感器的磁場,再傳回來,所以電路可以<b>振盪</b>。</p>
      <p>圖中,一個充電到 ${M.V0} V 的 ${Cu} µF 電容器,被接到串聯的 ${M.R_UNDER} Ω 電阻與 ${Lm} mH 電感器上。電壓不像在 RC 電路中那樣單純地衰減:它會越過零點,再擺回來,並逐漸減弱,大約每毫秒 ${g(M.F_D, 2)} 個週期。</p>
      <p>兩個儲存能量的元件,會得到二階微分方程式:這就是<b>二階電路</b>。本章涵蓋:</p>
      <ul class="rules">
        <li>串聯 RLC 電路的<b>特徵方程式</b>,以及它的兩個根;</li>
        <li>三種響應:<b>過阻尼</b>、<b>臨界阻尼</b>與<b>欠阻尼</b>;</li>
        <li><b>階躍響應</b>與過衝;</li>
        <li>能量在電容器與電感器之間傳遞。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "串聯 RLC 電路的振盪",
  },
  {
    kicker: '7.1', title: "特徵方程式", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">在串聯 RLC 電路中,同一個電流 <i>i</i> 流過每個元件。沿迴路列 KVL,並以電容器電壓 <i>v</i> 表示 <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>:</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>如同任何常係數線性方程式,試以 <i>v</i> = <i>Ae<sup>st</sup></i> 代入。每次微分都會多出一個 <i>s</i>,整理後得到<b>特徵方程式</b>:</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b> 是<b>阻尼係數</b>,<b>ω₀</b> 是<b>共振頻率</b>,單位都是 s⁻¹(rad/s)。當 L = ${Lm} mH、C = ${Cu} µF 時,ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s,與 <i>R</i> 的大小無關。</p>
      <p>圖中畫出 <i>R</i> 從 0 增加到 ${M.R_MAX} Ω 時兩個根在 <b>s 平面</b>上的位置。當 α &lt; ω₀ 時,根號內為虛數,兩個根是一對共軛複數,落在半徑為 ω₀ 的圓上。當 α = ω₀ 時,兩根在實軸上會合;再往後,它們沿實軸分開。根的位置決定了一切:</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "兩個相異實根", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["臨界阻尼", "α = ω₀", "一個重根(實數)", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "共軛複數根", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>分界電阻為 <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω。</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "R 變化時,根在 s 平面上的位置",
  },
  {
    kicker: '7.2', title: "過阻尼", sub: "兩個相異實根",
    body: `
      <p class="lede">當 <i>R</i> = ${M.R_OVER} Ω 時,α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹,大於 ω₀,所以根是實數:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>因此 <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹,<i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹。響應是兩個衰減指數函數:</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>兩個未知數需要兩個初始條件。電容器的電壓不能突變,所以 <i>v</i>(0) = ${M.V0} V。電感器的電流也不能突變,而它原本為零,所以 <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0:</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>解得 <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V,<i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V。快的那一項在不到一毫秒內就消失;慢的那一項時間常數為 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms,它決定了整個過程要花多久。電壓不經過零就逐漸降到零。電阻越大,<i>s</i><sub>1</sub> 越接近零,衰減就越慢。</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "過阻尼響應",
  },
  {
    kicker: '7.3', title: "臨界阻尼", sub: "一個重根",
    body: `
      <p class="lede">當 <i>R</i> = ${g(M.R_CRIT)} Ω 恰好時,α = ω₀ = ${g(M.W0 * 1000)} s⁻¹,根號內為零:兩個根都是 −α。同一個指數函數重複兩次,並不是兩個獨立的解,第二個解變成 <i>te</i><sup>−α<i>t</i></sup>:</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p>由 <i>v</i>(0) = ${M.V0} V 得 <i>B</i><sub>1</sub> = ${M.V0} V。由 d<i>v</i>/d<i>t</i>(0) = 0 得 <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0,所以 <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s。</p>
      <p>這是電壓在不過衝的前提下回到零的最快方式:電阻再小一點,電壓就會越過零;電阻再大一點,就成了過阻尼,而且更慢。電流在 <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms 時達到峰值 ${g(ipk(M.R_CRIT), 1)} mA。</p>
      <p>凡是過衝有害、速度又重要的場合,設計者都會盡量接近臨界阻尼:例如要能穩定停住、不來回擺動的電表指針,汽車的懸吊系統(一種機械的二階系統),以及在磁軌之間移動的硬碟讀寫頭。</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "臨界阻尼響應",
  },
  {
    kicker: '7.4', title: "欠阻尼", sub: "振盪",
    body: `
      <p class="lede">當 <i>R</i> = ${M.R_UNDER} Ω 時,α = ${g(UN.a * 1000)} s⁻¹ 小於 ω₀,根是複數:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>依歐拉公式,<i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> 可合成餘弦與正弦。響應是頻率為<b>阻尼頻率</b> ω<sub><i>d</i></sub> 的正弦波,包在一個衰減的包絡線內:</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>由初始條件得 <i>B</i><sub>1</sub> = ${M.V0} V,<i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V。電壓以週期 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms(${g(M.F_D * 1000, 0)} Hz)振盪,而包絡線(藍色)按 <i>e</i><sup>−α<i>t</i></sup> 縮小,每經過 ${g(1 / UN.a, 3)} ms 縮小為原來的 1/<i>e</i>。</p>
      <p>當 <i>R</i> → 0 時,α → 0:振盪永不停止,ω<sub><i>d</i></sub> → ω₀。理想的 LC 電路會以 ω₀ 永遠振盪下去,這正是每一台收音機調諧器的原理。</p>
      ${rows(["<i>R</i>", 'type', "根(s⁻¹)", "峰值 |<i>i</i>|"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "欠阻尼響應",
  },
  {
    kicker: '7.5', title: "階躍響應", sub: "終值加上自然響應",
    body: `
      <p class="lede">在 <i>t</i> = 0 時,把 ${M.VS} V 的電源接到串聯 RLC 電路上(<i>R</i> = ${M.R_UNDER} Ω),電容器原本沒有電荷,也沒有電流流動。</p>
      <p>答案是<b>終值</b>加上同樣三種類型之一的自然響應:</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>在穩態直流下,電容器相當於斷路,電感器相當於短路,所以沒有電流流動,<i>v</i>(∞) = ${M.VS} V。初始條件為 <i>v</i>(0) = 0 與 d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0,解得 <i>B</i><sub>1</sub> = −${M.VS} V,<i>B</i><sub>2</sub> = −${g(UN.B2)} V。</p>
      <p>電壓會<b>過衝</b>。第一個峰值出現在開關閉合後半個振盪週期,即 π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms 時,大小為</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>也就是過衝 ${g(M.OVERSHOOT * 100, 1)}%。電容器短暫地儲存了比電源電壓更高的電壓:帶著電流的電感器,在電容器達到 ${M.VS} V 之後仍繼續把電荷推向電容器。</p>
      <p>階躍時的過衝與振盪,正是用示波器觀察快速數位訊號邊緣驅動一條長導線時會看到的現象:導線的電感與電容構成一個欠阻尼 RLC 電路。</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "有過衝的階躍響應",
  },
  {
    kicker: '7.6', title: "能量來回流動", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">振盪就是能量在移動。回到 7.4 的欠阻尼電路:電容器一開始儲存 ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ,電感器則沒有。</p>
      <p>電容器放電時,電感器中的電流增加,能量轉移到它的磁場中(紅色)。當電容器的電壓過零時,剩下的能量全都在電感器中;電流繼續流動,把電容器反向充電(藍色)。每個振盪週期中,能量來回兩趟。</p>
      <p>每一趟,電阻都會拿走它的一份,${tex.inline(String.raw`\int i^2R\,dt`)},所以總能量(黑色)只會下降。電流最大時下降最快,電流為零處則暫停下降。</p>
      <p>共振器的品質常以能量耗盡前振盪了幾次來表示。這個比值叫作<b>品質因數 <i>Q</i></b>,會在第 9 章再出現,它決定調諧電路從眾多頻率中挑出某一個頻率的尖銳程度。</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', "質量 <i>m</i>", "電感 <i>L</i>"], ['spring', "勁度係數 <i>k</i>", "1/<i>C</i>"], ['friction', "阻尼 <i>b</i>", "電阻 <i>R</i>"], ["自然頻率", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
      <p>這張表是同一個方程式的兩種寫法:有摩擦的彈簧上的質量塊,就是一個串聯 RLC 電路。</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "電容器與電感器中的能量",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `一個已充電的 ${Cu} µF 電容器,與 ${R} Ω、${Lm} mH 串聯。`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "另外兩種電阻值,供比較。", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "電容器的電壓,逐漸衰減振盪。")),
  rtCircuit: { text: "串聯 RLC 電路,電阻持續變化。", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "根的路徑:欠阻尼時沿半徑為 ω₀ 的圓移動,之後沿實軸移動。", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["臨界 R", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "目前 R 值下的兩個根。", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "過阻尼:緩慢回到零,不越過零。")),
  ...pre('cr', nat(M.R_CRIT, "臨界阻尼:不過衝的最快回復。")),
  ...pre('un', nat(M.R_UNDER, "欠阻尼:衰減的正弦波。")),
  unEnvelope: { text: "振盪所在的包絡線 e^(−αt)。", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "一個電源接到串聯 RLC 電路上。", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "電壓最後的位置:電源電壓。", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "階躍響應:先過衝,再振盪衰減到終值。", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "電容器電場中的能量。", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "電感器磁場中的能量。", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "總能量:只會下降,因為電阻把能量轉為熱。", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["至今產生的熱", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};

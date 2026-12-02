// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: "第 4 章", title: "光的粒子性", sub: "黑體、光電子、X 射線與康普頓效應",
    body: `
      <p class="lede">到了 1900 年,光是一種波:它會繞射、會干涉,也遵守馬克士威方程式。後來有幾個實驗卻怎麼也對不上。每一個都靠同一個奇怪的想法解釋:光的能量是一份一份的,也就是<b>光子</b>,每個光子攜帶</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>其中普朗克常數 <i>h</i> = 6.626 × 10<sup>−34</sup> J·s。用原子尺度的單位,<i>hc</i> = ${M.HC.toFixed(0)} eV·nm:一個 ${M.EX2.lam} nm 的紫光光子帶有 ${f(M.EX2_E, 2)} eV。</p>
      <p>圖依序呈現證據:熱物體的發光、被擊出金屬的電子、X 射線與它的尖銳截止、X 射線像撞球一樣被電子彈開,以及光子變成物質。</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "光把電子從金屬中擊出",
  },
  {
    kicker: '4.1', title: "黑體輻射", sub: "普朗克的量子",
    body: `
      <p class="lede">每個物體都會發出由溫度決定的光譜。完全吸收光的物體稱為<b>黑體</b>,它發出一條通用的曲線。溫度越高的物體在每個波長都越亮,峰值也移向較短的波長:這就是<b>維因定律</b>,</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>每單位面積的總功率以 <i>σT</i><sup>4</sup> 增加(史特凡–波茲曼定律,σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>)。</p>
      <p><b>例題。</b>太陽表面溫度為 ${M.SUN_T} K,所以峰值在 ${f(M.SUN_PEAK, 0)} nm,屬於藍綠色,每平方公尺放出 ${sci(M.SUN_FLUX)} W。你的皮膚溫度為 ${M.BODY_T} K,峰值在 ${f(M.BODY_PEAK, 2)} μm,屬於紅外線,這就是熱像儀看到的。</p>
      <p>古典物理把熱空腔中光的所有模式平均分配能量。短波長有無窮多個模式,所以它預測亮度會朝紫外線無限上升(灰色曲線):這就是<b>紫外災變</b>。1900 年,普朗克假設能量只以量子 <i>hf</i> 的形式交換,找到了正確的曲線。短波長的量子所需能量,比可用的熱能 <i>kT</i> 還大,所以那些模式幾乎不被激發,曲線便轉而下降。</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "普朗克曲線與紫外災變",
  },
  {
    kicker: '4.2', title: "光電效應", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">光照在乾淨的金屬上會擊出電子。三個事實推翻了波動的圖像:低於<b>臨界頻率</b>時,不論光多亮都沒有電子射出;電子的最大能量取決於頻率,而不是亮度;而且即使光很暗,電子也是立刻射出。</p>
      <p>愛因斯坦在 1905 年的解釋是:每個光子把全部能量 <i>hf</i> 交給一個電子,電子至少要花掉<b>功函數</b> φ 才能逃出:</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>光越亮,光子越多,所以電子越多,但不會更快。能讓最快的電子停下來的截止電壓 <i>V</i><sub>stop</sub>,量出的就是 <i>K</i><sub>max</sub>。畫成對 <i>f</i> 的圖,每種金屬都是斜率為 <i>h</i> 的直線:這就是密立根在 1916 年對 <i>h</i> 的測量。</p>
      <p><b>例題。</b>鈉的 φ = ${M.NA.phi} eV。它的臨界頻率為 <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz,也就是 λ = ${f(M.L0, 0)} nm。用 ${M.EX2.lam} nm 的紫光:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>截止電壓為 ${f(M.EX2_K, 2)} V,最快的電子以 ${sci(M.EX2_V, 1)} m/s 離開。650 nm(1.91 eV)的紅光則一個電子也打不出來。</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax 隨頻率上升,而不是隨亮度",
  },
  {
    kicker: '4.3', title: "X 射線", sub: "光電效應的逆過程",
    body: `
      <p class="lede">在 X 射線管中,經電壓 <i>V</i> 加速的電子猛撞金屬靶。電子煞車時放出 X 射線,是一段平滑的光譜,稱為<i>制動輻射</i>(bremsstrahlung,意為「煞車輻射」),上面還疊著靶原子產生的尖銳譜線。</p>
      <p>光譜在一個最短波長處戛然而止。那裡是一個電子把全部動能 <i>eV</i> 交給一個光子的情形:</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>例題。</b>在 ${M.EX3.kv} kV 時,λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm,也就是 ${f(M.EX3_L * 1000, 1)} pm。電壓升高,截止點會移向較短波長;銅的譜線(K<sub>α</sub> 在 ${M.CU.ka} nm)則不動,因為它們屬於原子本身。</p>
      <p>X 射線的波長與原子間距相當,所以晶體就像繞射光柵。從相距 <i>d</i> 的相鄰晶面反射的射線,多走 2<i>d</i> sin θ 的路程,當它是波長的整數倍時就會建設性干涉:這就是<b>布拉格定律</b>,</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>銅的 K<sub>α</sub> 射向岩鹽(<i>d</i> = ${M.NACL.d} nm),一階在 θ = ${f(M.BRAGG, 1)}° 反射,二階在 ${f(M.BRAGG2, 1)}°。</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "在 hc/eV 處有尖銳的截止",
  },
  {
    kicker: '4.4', title: "康普頓效應", sub: "光子帶有動量",
    body: `
      <p class="lede">1923 年,康普頓讓 X 射線在石墨中束縛較鬆的電子上散射,發現散射後的 X 射線波長變長,變化量只取決於角度。波不會這樣,撞球才會。</p>
      <p>把 X 射線當作動量為 <i>h</i>/λ 的光子,與靜止的電子碰撞,並遵守相對論的能量與動量守恆(第 3 章)。結果是:</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>例題。</b>波長 λ = ${M.EX4.lam} pm 的鉬 X 射線散射 ${M.EX4.th}° 後,波長變為 ${f(M.EX4_L2, 1)} pm。能量從 ${f(M.EX4_E, 2)} keV 降到 ${f(M.EX4_E2, 2)} keV;電子帶著其餘的 ${f(M.EX4_K, 2)} keV 反衝。</p>
      <p>波長的位移絕不會超過 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm,所以對可見光來說根本看不出來:相對於 500 nm 的波長,只佔 1/100,000。(圖中把波長的變化畫得比實際大很多。)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "光子被電子彈開",
  },
  {
    kicker: '4.5', title: "電子對產生與湮滅", sub: "光變成物質,又變回去",
    body: `
      <p class="lede">能量足夠的伽瑪射線經過原子核附近時,可以消失,並在原處留下一個電子和它的反粒子,也就是<b>正電子</b>。正電子與電子質量相同、電荷相反,所以在磁場中兩者往相反方向彎曲(安德森在 1932 年就是這樣發現它的)。</p>
      <p>光子必須提供兩者的靜止能,所以臨界值是</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>例題。</b>一個 ${f(M.EX5.E, 2)} MeV 的伽瑪射線產生一對粒子,兩者共有 ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV 的動能。</p>
      <p>這需要原子核。光子的 <i>E</i> = <i>pc</i>,但任何一對有質量的粒子都有 <i>E</i> &gt; <i>pc</i>:在真空中,能量與動量不可能同時守恆。原子核接收多出來的動量,而它帶走的能量極小,可以忽略。</p>
      <p>反過來也會發生。一個慢速的正電子遇到電子,兩者都消失,變成兩個各 ${f(M.ANN_E, 0)} keV 的伽瑪射線,背對背飛開,使總動量保持為零。PET 掃描儀就是偵測這些光子對,來定位示蹤劑。</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "伽瑪射線變成一個電子和一個正電子",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "可見光波段,0.38 到 0.75 μm。溫度約 6000 K 的恆星,峰值就落在其中。", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "4000、5000 與 6000 K 的普朗克曲線。每一條在每個波長都高於較冷的那幾條。", facts: () => [["峰值,4000 K", `${M.peakUm(4000).toFixed(3)} μm`], ["峰值,6000 K", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "目前溫度下的普朗克定律,縮放成使 6000 K 的峰值為 1。", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "瑞立–京斯定律,古典物理的答案。在長波長時正確,在短波長時荒謬:它無限上升。", facts: () => [["以此增加", '1/λ⁴']] },
  wien: { text: "溫度改變時峰值所描出的路徑:λmax T = 2.898 × 10⁻³ m·K。", facts: () => [["太陽", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "乾淨的鈉表面。電子需要功函數才能逃出。", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "目前頻率的光子。不論亮度如何,它們的能量都是 hf。", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "光電子,每吸收一個光子就產生一個。最快的電子 Kmax = hf − φ。", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "沒有電子射出"]]; } },
  kline: { text: "Kmax 對頻率:斜率為 h 的直線,在臨界頻率 f₀ 處通過零,並向回延伸到 −φ。", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "銅靶 X 射線管的光譜:制動輻射,加上銅的 Kα 與 Kβ 譜線。", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "X 射線管能產生的最短波長:一個電子的全部動能 eV 交給一個光子。", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "岩鹽:鈉離子與氯離子排成相距 0.282 nm 的晶面。", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "兩條從相鄰晶面反射的射線。下方那條多走 2d sin θ(藍色),當它是波長的整數倍時,兩者就會互相加強。", facts: () => [['λ', `${M.CU.ka} nm`], ["θ,一階", `${f(M.BRAGG, 1)}°`], ["θ,二階", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "入射的 X 射線光子。", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "散射後的光子,波長變長(圖中把變化畫得比實際大很多)。", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "電子,帶著光子失去的動量與能量被撞開。", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "康普頓位移對角度:正前方為零,90° 時為 2.43 pm,正後方為 4.85 pm。", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "重原子核。它吸收單一光子無法交給一對粒子的動量,而幾乎不帶走能量。", facts: () => [] },
  gamma: { text: "伽瑪射線光子,能量高於電子對產生的臨界值。", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "電子(藍色)與正電子(紅色),在垂直進入紙面的磁場中往相反方向彎曲,並隨著失去能量而螺旋向內。", facts: () => [["靜止能,各自", `${M.ME} MeV`], ["共享的動能 K", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "一個慢速的正電子遇到一個電子。兩者都消失,變成背對背的兩個光子。", facts: () => [["每個光子", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};

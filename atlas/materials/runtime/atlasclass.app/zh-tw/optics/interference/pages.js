// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "干擾", sub: "兩列波、條紋與薄膜",
    body: `
      <p class="lede">讓一道雷射光穿過兩道窄狹縫，後方屏幕上的光不是兩條亮線，而是一排明暗相間的條紋。兩道狹縫的波同相抵達的地方會互相加強；相差半個波長抵達的地方則互相抵消。</p>
      <p>圖中，波峰從每道狹縫以半圓形擴散，一道是紅色，另一道是藍色。一個點沿著屏幕滑動，同時比較它到兩道狹縫的路徑長度：路徑長度差為波長的整數倍處是亮的，正中間處是暗的。</p>
      <p>光線無法解釋這件事；它需要把光當作波。本章先說明波何時相加、何時抵消，再用這同一條規則，依序討論楊氏狹縫、薄膜與鍍膜、邁克生干涉儀，以及牛頓環。</p>
`,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "兩條狹縫",
  },
  {
    kicker: '5.1', title: "疊加與同調", sub: "波會相加；強度不一定",
    body: `
      <p class="lede">兩道光波重疊的地方，它們的電場相加。這就是<b>疊加原理</b>，它成立是因為馬克士威方程式是線性的。</p>
      <p>兩列振幅同為 <i>A</i>、頻率相同、相位差為 δ 的波，相加成振幅為 2<i>A</i>|cos(δ/2)| 的波。強度與振幅的平方成正比，所以</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>其中 <i>I</i><sub>0</sub> 是單獨一列波的強度。同相時（δ = 0, 2π, …），強度是 4<i>I</i><sub>0</sub>，而不是 2<i>I</i><sub>0</sub>：這是<b>建設性</b>干涉。差半個週期時（δ = π, 3π, …），強度為零：這是<b>破壞性</b>干涉。能量並沒有消失，只是被移動了：對 δ 取平均，強度是 2<i>I</i><sub>0</sub>。圖中，δ 轉完一圈，兩波的和時而增強、時而消失。</p>
      <p>兩列波之間的路徑差 Δ，會造成相位差</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>所以亮紋需要 Δ = <i>m</i>λ，暗紋需要 Δ = (<i>m</i> + ½)λ。這只有在兩波之間的相位保持穩定時才看得到：波必須是<b>同調</b>的。兩盞分開的燈不是；它們的相位每奈秒會漂移許多次，條紋就被沖淡了。干涉實驗會把一道光束分成兩道。即使如此，路徑差仍必須在光的<b>同調長度</b>之內：白光約為一微米，這就是肥皂膜只有在很薄時才顯出顏色的原因；穩頻雷射則可達數百公尺。</p>
`,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "兩列波與它們的和",
  },
  {
    kicker: '5.2', title: "楊氏雙狹縫", sub: "路徑差為整數個波長處是亮的",
    body: `
      <p class="lede">湯瑪斯・楊在 1800 年代最初幾年所做的實驗，是光為波的第一個令人信服的證據。來自同一光源的光通過相距 <i>d</i> 的兩道狹縫；這兩道狹縫就像兩個同調光源。</p>
      <p>對遠處屏幕上與軸夾角為 θ 的一點，從其中一道狹縫來的路徑長了 <i>d</i> sin θ。亮紋與暗紋出現在</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>在距離 <i>L</i> 的屏幕上，小角度時（sin θ ≈ tan θ = <i>y</i>/<i>L</i>），亮紋是等間距的：</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>氦氖雷射（λ = ${Y.lam} nm）通過相距 ${Y.d} mm 的狹縫，射到 ${Y.L.toFixed(2)} m 外的屏幕上，條紋間距是 ${M.Y_DY.toFixed(2)} mm；第一條亮紋離中心只有 ${M.Y_TH1.toFixed(3)}°。量出 Δ<i>y</i>、<i>L</i> 和 <i>d</i> 就量出了 λ，楊最初就是這樣求出光的波長。</p>
      <p>圖中以波長為單位繪製，狹縫相距 ${M.YF.d}λ，屏幕在 ${M.YF.L}λ 外，所以條紋相距約 ${M.YF_DY}λ。屏幕旁的曲線是強度 cos²(πΔ/λ)。（真實的狹縫也有寬度；第 6 章會說明這如何使外側的條紋變暗。）</p>
`,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "楊氏雙狹縫",
  },
  {
    kicker: '5.3', title: "薄膜", sub: "肥皂泡與鍍膜透鏡",
    body: `
      <p class="lede">薄膜會從上下兩個表面反射光。兩次反射重疊，而薄膜的厚度決定了它們之間的路徑差。</p>
      <p>第二次反射多走 2<i>t</i>，穿過折射率為 <i>n</i> 的薄膜，所以額外的光程是 2<i>nt</i>（接近垂直入射時）。還有一條規則：在折射率<b>較高</b>的介質上反射，波的相位會翻轉 π（半個波長）；在折射率較低的介質上反射則不會。</p>
      <p>玻璃（<i>n</i> = ${M.N_GLASS}）上的 MgF<sub>2</sub>（<i>n</i> = ${M.N_MGF2}）<b>抗反射鍍膜</b>：兩次反射都發生在折射率較高的介質上，所以都翻轉，只有 2<i>nt</i> 有影響。當 2<i>nt</i> = λ/2 時它們抵消，這是四分之一波長層：</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>裸玻璃在每個表面反射 ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} 的光；這種鍍膜在 ${M.AR.lam} nm 處把它降到約 ${pct(M.R_COATED)}。抵消並不完全，因為兩次反射的強度不相等，而且往光譜兩端會逐漸減弱，這就是為什麼有鍍膜的鏡片看起來略帶紫色。圖中，鍍膜從 ${M.FILM.lo} nm 變厚到 ${M.FILM.hi} nm，反射率的低谷沿著光譜滑動，位於 λ = 4<i>nt</i>。</p>
      <p>空氣中的<b>肥皂膜</b>只有一次翻轉（在前表面），所以當 2<i>nt</i> = (<i>m</i> + ½)λ 時，它對該波長反射得最強。能強烈反射 ${M.AR.lam} nm 的最薄薄膜，厚度是 ${M.SOAP_T.toFixed(0)} nm。當薄膜流失變薄到小於可見光最短波長的約四分之一時，所有顏色都抵消，薄膜在破掉之前會變成黑色。</p>
`,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "抗反射鍍膜",
  },
  {
    kicker: '5.4', title: "邁克生干涉儀", sub: "以波長來測量",
    body: `
      <p class="lede">阿爾伯特・邁克生的干涉儀（1881）用半鍍銀鏡把一道光束分成兩道，讓兩半沿兩條臂射向鏡面，再在探測器上把它們合在一起。</p>
      <p>把其中一面鏡子移動距離 <i>d</i>，那道光束的來回路程就增加 2<i>d</i>。每當 2<i>d</i> 增加一個波長，探測器就經歷一個明暗循環，也就是一條條紋：</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>數到氦氖雷射光（${M.MICH.lam} nm）的 ${M.MICH.N} 條條紋，表示鏡子移動了</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>圖中，鏡子移動 ${M.MF.hi} 個波長（繪製時大幅放大）再回來，探測器的亮度每個方向各起伏 ${2 * M.MF.hi} 次。</p>
      <p>邁克生與莫立在 1887 年用它尋找地球穿過傳光以太的運動，結果一無所獲。同樣的配置，臂長 ${M.LIGO.arm} km，就是 LIGO，它在 2015 年首次偵測到重力波：一道應變約 10<sup>−21</sup> 的重力波經過時，會使一條臂的長度改變約 ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m，約為質子寬度的 1/400。</p>
`,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "邁克生干涉儀",
  },
  {
    kicker: '5.5', title: "牛頓環", sub: "用透鏡自己的反射來檢測透鏡",
    body: `
      <p class="lede">把一片微彎的透鏡放在一片平坦的玻璃板上。兩者之間有一個空氣楔，中心厚度為零，向外變厚，對於曲率半徑為 <i>R</i> 的透鏡表面，厚度為 <i>t</i> = <i>r</i>²/2<i>R</i>。</p>
      <p>光從透鏡的底面與玻璃板的頂面反射。第二次反射（從空氣射向玻璃）會翻轉；第一次不會。所以在額外路程 2<i>t</i> 為波長整數倍的地方，兩者抵消，包括中心，那裡是暗的。暗環出現在</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>對鈉光（${M.NR.lam} nm）與 <i>R</i> = ${M.NR.R.toFixed(2)} m，前三個暗環的半徑是 ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm。它們向外越來越擠，因為 <i>r</i> 只隨 √<i>m</i> 增長，而且它們隨 √λ 增大：圖中，波長從 ${M.NR.lo} 掃到 ${M.NR.hi} nm，環就像呼吸一樣起伏。</p>
      <p>牛頓在他的《<i>Opticks</i>》（1704）中描述了這些環，卻不接受光是波。光學技師至今仍利用這個效應：把透鏡放在形狀正確的標準面上，若透鏡良好，會看到幾個均勻的環，或根本沒有環；若不好，則環是歪斜的。</p>
`,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "牛頓環",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "一列波，振幅為 1。", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "第二列頻率與振幅相同的波，相位偏移 δ。", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "兩者逐點相加。它的振幅是 2|cos(δ/2)|，強度是單列波的 4 cos²(δ/2) 倍。", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "一道有兩條窄狹縫的障礙物。來自同一光源的光通過兩者，所以兩者就像同調光源。", facts: () => [["d（繪製值）", `${M.YF.d} λ`]] },
  screen: { text: "屏幕，旁邊畫出強度：兩條路徑差為整數個波長處是亮的。", facts: () => [["L（繪製值）", `${M.YF.L} λ`], ["間距 ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "波峰，相隔一個波長：平面波從左方抵達，半圓形從每道狹縫擴散。波峰遇上波峰之處，光是亮的。", facts: () => [] },
  paths: { text: "通往屏幕上一點的兩條路徑。它們的差 Δ（以波長計）決定這一點有多亮。", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `玻璃，折射率 ${M.N_GLASS}。裸露時，它在垂直入射下反射 ${pct(M.R_BARE)} 的光。`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `一層氟化鎂鍍膜，折射率 ${M.N_MGF2}，位於空氣與玻璃之間。`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["在 550 nm 為四分之一波長", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "幾乎垂直向下射入的光（畫成傾斜，以便分辨反射的光線）。", facts: () => [] },
  coatRefl: { text: "從鍍膜頂面反射的光（紅）與從其下方玻璃反射的光（藍）。兩者都翻轉相位；藍色的多走 2nt。", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["最能抵消於", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "鍍膜表面在整個可見光譜上的反射率，與裸玻璃（灰線）相比。", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["最小於", `${lm.toFixed(0)} nm`], ["550 nm 處的 R", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "45° 的半鍍銀鏡：讓一半的光通過，反射一半。", facts: () => [] },
  mirror1: { text: "固定的鏡面，位於其中一條臂的末端。", facts: () => [] },
  mirror2: { text: "移動的鏡面。它每移動 λ/2，來回路程就增加 λ，並讓一條條紋通過探測器。", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["通過的條紋", (2 * d).toFixed(2)]]; }) },
  laser: { text: `氦氖雷射，${M.MICH.lam} nm：同調長度遠大於兩臂的差。`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "探測器，兩道光束在這裡重新結合。它的亮度是 cos²(2πd/λ)。", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "雷射光束，分成兩條臂再重新結合。", facts: () => [] },
  ringsTop: { text: "從上方看到的反射光中的環。中心是暗的，那裡透鏡接觸玻璃板。", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "沿直徑的反射亮度：sin²(2πt/λ)，在間隙為 λ/2 的整數倍處為零。", facts: () => [] },
  gapPlot: { text: `曲率半徑 ${M.NR.R.toFixed(2)} m 的透鏡表面下方空氣間隙的厚度：t = r²/2R，在環處是幾百奈米。`, facts: () => [["r = 1 mm 處的 t", `${M.gap(1).toFixed(0)} nm`]] },
};

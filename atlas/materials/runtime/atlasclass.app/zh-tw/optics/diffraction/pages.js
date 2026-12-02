// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: "第 6 章", title: "繞射", sub: "狹縫、孔徑與光柵",
    body: `
      <p class="lede">光經過邊緣或穿過開口時，會擴散到陰影裡。這和第 5 章的干涉是同一件事，只是現在發生在同一個開口上每一點發出的波之間；它也為任何影像能有多清晰設下了一道硬性的上限。</p>
      <p>圖中，每毫米有數百條狹縫的光柵把白光分開：直走的方向上，各色仍聚在一起；在兩側，每種顏色以各自的角度離開，藍光偏折最少、紅光最多，一級又一級地重複。狹縫越靠近，扇形就張得越開。</p>
      <p>本章從惠更斯對波擴散的看法開始，推導單狹縫與圓形透鏡的圖樣，最後談光柵，以及揭示原子間距的 X 光繞射。</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "光柵把光展開成各個級次",
  },
  {
    kicker: '6.1', title: "惠更斯原理", sub: "每一點都是新的波源",
    body: `
      <p class="lede">克里斯蒂安・惠更斯（1678）：波前上的每一點都是小球面子波的波源，片刻之後的波前，就是與所有子波相切的那個面。</p>
      <p>對不受阻擋的波來說，這只會重建出同樣的平面波峰。在障礙物的縫隙處，邊緣的子波旁邊沒有其他子波來把它們拉直，所以過了縫隙的波峰會彎進陰影裡：這就是<b>繞射</b>。後來菲涅耳補充說子波會互相干涉，這就得出下一頁的明暗方向。</p>
      <p>波擴散得多遠，取決於縫寬 <i>a</i> 與波長的比較。第一個暗的方向在</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>圖中，縫隙從 ${M.HUY.hi}λ 縮到 ${M.HUY.lo}λ，虛線從 ±${M.spreadOf(M.HUY.hi).toFixed(0)}° 擺到 ±${M.spreadOf(M.HUY.lo).toFixed(0)}°。一道門口（約一公尺）有 2 百萬個光波長寬，所以光通過時幾乎不擴散，投下清晰的影子；而波長約一公尺的聲音，則會繞過門擴散。這個差別，正是幾何光學在日常尺度下適用於光的原因。</p>
`,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "波穿過縫隙而擴散",
  },
  {
    kicker: '6.2', title: "單狹縫", sub: "在狹縫兩半互相抵消之處出現暗紋",
    body: `
      <p class="lede">把寬度為 <i>a</i> 的狹縫分成兩半。在某個角度，從上緣出發的光線比從下緣出發的多走 λ，此時上半部的每個子波，在下半部都有一個落後半個波長的搭檔，它們成對抵消：形成暗紋。</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>把所有子波加起來，就得到強度：</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>中央亮帶向兩側延伸到第一暗紋，所以在距離 <i>L</i> 的屏幕上，它的寬度是 <b>2λ<i>L</i>/<i>a</i></b>，是旁側亮帶的兩倍寬；第一旁側亮帶的亮度只有中央的 ${(M.SIDE1 * 100).toFixed(1)}%。用氦氖雷射光（${S.lam} nm）、${S.ex.toFixed(2)} mm 的狹縫和 ${S.L.toFixed(2)} m 外的屏幕，中央寬 ${M.SS_W.toFixed(1)} mm。</p>
      <p>圖中，狹縫從 ${S.hi} mm 縮到 ${S.lo} mm，圖樣隨之展開：開口越窄，光就擴散得越寬。開口大小與光擴散角度之間的這種反比關係，正是繞射的核心。雙狹縫的條紋（第 5 章）是這個圖樣中的細密刻線：狹縫寬度決定包絡，狹縫間距決定包絡裡的條紋。</p>
`,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "單狹縫圖樣",
  },
  {
    kicker: '6.3', title: "圓形孔徑與解析度", sub: "瑞利準則",
    body: `
      <p class="lede">透鏡或鏡面都是一個圓形開口。透過它看遠處的點光源，成的像不是一個點，而是<b>艾里圖樣</b>：一個明亮的圓盤，外圍有淡淡的環，其第一暗環在</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>1.22 來自圓形的形狀：它是貝索函數 <i>J</i><sub>1</sub> 的第一個零點 ${M.FIRST_ZERO} 除以 π。</p>
      <p>兩個點光源，例如兩顆恆星或紙上的兩個點，只有在它們的艾里圓盤不重合時才能分辨。瑞利爵士的準則：當其中一個的中心落在另一個的第一暗環上時，它們<b>剛好可以分辨</b>。此時兩峰之間的總和下降到約 ${(73.5).toFixed(1)}%。圖中，間隔從該極限的 ${M.AI.lo} 倍掃到 ${M.AI.hi} 倍。</p>
      <p>人眼的瞳孔直徑 ${M.EYE.D * 1000} mm，在綠光（${M.EYE.lam * 1e9} nm）下：</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>約 ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} 角分，接近眼睛實際的視力極限。哈伯太空望遠鏡 ${M.HUBBLE.D} m 的鏡面可達 ${sci(M.HUBBLE_TH)} rad，也就是 ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} 角秒：更大的望遠鏡不但能收集更暗的光，也能看到更細的細節。同樣的極限把顯微鏡限制在大約半個波長，也決定了讀取藍光光碟的雷射光點大小。</p>
`,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "瑞利準則",
  },
  {
    kicker: '6.4', title: "繞射光柵", sub: "狹縫很多，方向很尖銳",
    body: `
      <p class="lede"><b>光柵</b>是非常多條等間距的狹縫（或刻槽），相鄰間距為 <i>d</i>。只有在相鄰狹縫的光程差為波長的整數倍的方向上，所有狹縫發出的波才會同相：</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>條件和雙狹縫相同，但有成千上萬個波源時，亮線變得非常細，亮線之間的光幾乎完全抵消。每 mm ${M.GR.lpmm} 條刻線的光柵，其 <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm。綠色雷射光（532 nm）在第一級以 ${g532[0].toFixed(1)}° 離開，第二級 ${g532[1].toFixed(1)}°，第三級 ${g532[2].toFixed(1)}°；第四級會需要 sin θ > 1，所以不存在。</p>
      <p>每個波長有各自的角度，所以光柵就是一台分光儀，比稜鏡更線性、色散更大。圖中，刻線從每 mm ${M.GR.lo} 條縮密到 ${M.GR.hi} 條，彩色的級次向外擺動。</p>
      <p>兩個波長可以靠得多近而仍能分開，稱為<b>解析本領</b>，等於被照亮的刻線數 <i>N</i> 乘以級次：</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>要分開鈉的兩條黃線 ${M.NA_D[0]} 與 ${M.NA_D[1]} nm，需要 <i>R</i> ≈ ${M.NA_R.toFixed(0)}：第一級至少要 ${M.linesNeeded(1)} 條刻線。CD 或 DVD 上彩虹般的光澤，就是它的軌道間距在扮演反射式光柵。</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "繞射光柵",
  },
  {
    kicker: '6.5', title: "X 射線繞射", sub: "晶體就是光柵",
    body: `
      <p class="lede">X 光的波長約為 0.1 nm，與固體中原子的間距相當。晶體中每一層原子面都會反射一小部分 X 光束，而這些反射只有在同相的角度才會相加。</p>
      <p>從下一層原子面反射的光線多走 2<i>d</i> sin θ，其中 θ 是從原子面量起的掠射角。要有強反射，這段路程必須是波長的整數倍，稱為<b>布拉格條件</b>（W. H. 與 W. L. 布拉格，1913）：</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>岩鹽的立方晶胞邊長為 ${M.NACL.a.toFixed(3)} nm，其中一組原子面相距 ${M.NACL.d.toFixed(3)} nm。銅 Kα X 光（λ = ${M.CU_KA} nm）在</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>圖中，光束的角度從 ${M.BR.lo}° 掃到 ${M.BR.hi}°，繞路的距離（紅色）在 ${M.braggAngle(1).toFixed(1)}° 時增長到剛好一個波長。反過來，量得的角度給出間距，間距再給出結構：鹽和金屬中原子的排列，以及 1953 年 DNA 的雙螺旋，就是這樣被解出來的。</p>
`,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "布拉格反射",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "障礙物上的一道縫隙，只有幾個波長寬。在整個循環中它時而變窄、時而變寬。", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "平面波抵達：筆直的波峰，相隔一個波長。", facts: () => [] },
  spread: { text: "過了縫隙的波峰：中間保持筆直，在每個邊緣彎進陰影裡。", facts: s => fx(s, 'huygens', c => [["第一暗紋在", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "來自縫隙各點的惠更斯子波。每個子波擴散成半圓；新的波峰與它們全部相切。", facts: () => [] },
  slitPattern: { text: "氦氖雷射光通過單狹縫，在 1 m 外屏幕上的強度。", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "第一暗紋，在 a sin θ = ±λ 處：狹縫的兩半互相抵消。", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "中央亮帶，寬 2λL/a：是每條旁側亮帶的兩倍寬。", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "第一個點光源的像：一個艾里圓盤與它淡淡的環。", facts: () => [["第一暗環", "sin θ = 1.22 λ/D"]] },
  starB: { text: "第二個光源的像，形狀相同，依兩者的角間隔平移。", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "兩個強度相加：探測器或視網膜接收到的結果。低於瑞利極限時，兩峰之間的凹陷就消失了。", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["兩峰之間的凹陷", `峰值的 ${(mid / peak * 100).toFixed(0)}%`]]; }) },
  grating: { text: "繞射光柵：許多平行、等間距的狹縫。", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["每 mm 刻線數", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "白光，這裡用三種顏色代表：藍 450 nm、綠 532 nm、紅 650 nm。", facts: () => [] },
  orders: { text: "各個級次。所有顏色在第 0 級都直接穿過；在每個較高的級次，每種顏色以各自的角度離開。", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm，m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "綠光的第一級角度，其中 sin θ = λ/d。", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `岩鹽，原子面相距 ${M.NACL.d.toFixed(3)} nm（鈉與氯交替排列）。`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `銅 Kα X 光，λ = ${M.CU_KA} nm。`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "相繼各原子面的反射。只有同相時才會強烈相加。", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sin θ", `${p.toFixed(2)} λ`], ["同相", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "下方光線多走的路程：進入時 d sin θ，離開時 d sin θ。", facts: s => fx(s, 'bragg', c => [["2d sin θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "掠射角 θ，從原子面量起（不像光學其他地方從法線量起）。", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1 在", deg(M.braggAngle(1))]]) },
};

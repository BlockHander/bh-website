// Chapter 2, page by page: water waves (linear wave theory). Text and charts on the left page; on the right, the
// camera, the lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const W = M.SWELL, SH = M.SHALLOW, GR = M.GROUP, SO = M.SHOAL, TS = M.TSUNAMI;

export const PAGES = [
  {
    kicker: "第 2 章", title: "水波", sub: "能量前進,水留在原地",
    body: `
      <p class="lede">湧浪橫越海洋,但其中的水並沒有。每個水質點繞一個小圈,再回到出發的地方;往前傳的只有<b>波形</b>和<b>能量</b>。</p>
      <p>圖中是一道 ${W.H} m 的湧浪,週期 ${W.T} s:波峰相隔 ${f(W.L, 0)} m,以 ${f(W.c, 1)} m/s 的速度前進。每個點是一個水質點,每個波繞一圈。紅色的是在水面上的那個。</p>
      <p>這一章使用<b>線性(艾里)波動理論</b>:波很小,所以水面斜率很小,且水原本是靜止的。它解釋為什麼長波跑得比短波快、為什麼海嘯能以噴射機的速度橫越海洋,以及為什麼波在海灘上會變陡並破碎。</p>
      <p class="hintline">運動畫成實際的 ${M.DRAW}× 大。</p>`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: "在湧浪下繞圈的水質點",
  },
  {
    kicker: '2.1', title: "描述一道波", sub: "波高、波長、週期、波速",
    body: `
      <p class="lede">小波的水面是一個行進的餘弦函數:</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p><b>波高</b> <i>H</i> 是波峰到波谷(${W.H} m),<b>波長</b> λ 是波峰到波峰(${f(W.L, 1)} m),<b>週期</b> <i>T</i> 是相鄰波峰經過同一點的時間間隔(${W.T} s)。一個波峰每個週期前進一個波長,所以它的速度,即<b>相速度</b>或波速,為</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p><b>陡度</b> <i>H</i>/λ = ${f(W.steep, 3)} 就是這裡「小」的意思:只要它在百分之幾之內,線性理論就成立。</p>
      <p class="hintline">波高畫成比波長高約 9×。</p>`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: "波高、波長與移動中的波峰",
  },
  {
    kicker: '2.2', title: "頻散關係", sub: "長波跑得比較快",
    body: `
      <p class="lede">重力把抬高的波峰拉下來;水的慣性讓它衝過平衡位置。對下方的流動解拉普拉斯方程式,並在水面套用這個平衡,就把頻率與波數及水深 <i>h</i> 連結起來:</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>所以速度 <i>c</i> = ω/<i>k</i> 取決於波長:水波是<b>頻散</b>的。兩個極限:</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>深水(<i>h</i> &gt; λ/2)感覺不到海底:波長越長,波越快。淺水(<i>h</i> &lt; λ/20)使每道波都慢到同一個 √(<i>gh</i>)。在這張圖上,<i>h</i> = ${M.DISP_H} m:短波沿著深水曲線,長波則趨平在 ${f(M.cShallow(M.DISP_H))} m/s。來到這裡的 ${W.T} s 湧浪,已減慢到 ${f(M.DISP.swell)} m/s,波長縮短到 ${f(M.DISP.swellL, 1)} m;它的週期不變。</p>`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: "水深 10 m 時,波速與波長的關係",
  },
  {
    kicker: '2.3', title: "深水", sub: "隨深度逐漸消失的圓",
    body: `
      <p class="lede">在深水波下,每個質點沿圓運動。在水面,它的半徑是 <i>H</i>/2 = ${f(W.a, 1)} m,速度 ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s,遠小於波峰的 ${f(W.c, 1)} m/s。往下,圓以指數方式縮小:</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>往下半個波長(${f(W.L / 2, 0)} m)處,軌道只有水面軌道的 <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}%:潛艇在那裡幾乎感覺不到風暴。這也是「深」要定義為 <i>h</i> &gt; λ/2 的原因:海底碰不到了。</p>
      <p>在深水中,<i>c</i> = <i>gT</i>/2π,λ = <i>gT</i>²/2π,所以一道 ${W.T} s 的湧浪長 ${f(W.L, 0)} m。量一量海灘上波的週期,你就知道它們走了多遠、多快。</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: "水面下的深度(m)", ylabel: "軌道大小,占水面軌道的 %", label: "軌道大小與深度的關係:呈指數下降,在半個波長處降到 4%", h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: "隨深度縮小的軌道",
  },
  {
    kicker: '2.4', title: "淺水與海嘯", sub: "每道波都以 √(gh) 前進",
    body: `
      <p class="lede">當波長遠大於水深時,軌道壓扁成<b>橢圓</b>。水在底部的來回晃動幾乎和在頂部一樣大,速度也不再取決於波長。在這個 ${SH.h} m 深的陸棚上,${SH.T} s 的波長 ${f(SH.L, 0)} m(<i>h</i>/λ = ${f(SH.ratio, 3)}),以 ${f(SH.c, 2)} m/s 前進;√(<i>gh</i>) 給出 ${f(SH.cs, 2)} m/s。</p>
      <p><b>海嘯</b>由地震抬升海床所引發,波長可達百公里,所以對它來說,連深海都是淺水:</p>
      <table class="data"><tr><th></th><th>水深</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/h</td></tr>`).join('')}</table>
      <p>當它抵達淺水,速度從客機的速度降到奔跑的速度。後面的追上前面,波變短,能量堆積成高度。</p>
      <p class="hintline">側向運動畫成實際的 ${M.XDRAW}× 大。</p>`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: "淺水陸棚上的扁平軌道",
  },
  {
    kicker: '2.5', title: "群速度", sub: "能量以它自己的速度前進",
    body: `
      <p class="lede">把兩道波長稍有不同的波相加,它們會產生拍:波峰聚集在一個<b>包絡線</b>之下。每個波峰以相速度前進,但包絡線以及其中的能量,以<b>群速度</b>前進:</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>在深水中 <i>c</i><sub>g</sub> = <i>c</i>/2;在淺水中 <i>c</i><sub>g</sub> = <i>c</i>。這裡是兩道波長 ${f(GR.L1, 1)} m 與 ${f(GR.L2, 1)} m 的深水波:波峰以 ${f(GR.c, 2)} m/s 前進,包絡線以 ${f(GR.cg, 2)} m/s 前進。</p>
      <p>跟著紅色的波峰:它在波群後端誕生,經過中間時長大,在前端消失。遠方風暴的湧浪就以這樣的波群(「浪組」)抵達,而它們的能量是以 <i>c</i><sub>g</sub> 而不是 <i>c</i> 橫越海洋的。</p>
      <p class="hintline">圖中比實際快 ${GR.speed}×;高度並非按比例。</p>`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: "波峰穿過較慢的包絡線",
  },
  {
    kicker: '2.6', title: "淺化與破碎", sub: "更慢、更短、更高、翻過去",
    body: `
      <p class="lede">波上岸時週期不變但速度變慢,所以波長變短:這道 ${SO.T} s 的波在 ${SO.h0} m 深的水中長 ${f(SO.L0, 0)} m,在破碎處長 ${f(SO.Lb, 0)} m。它的能量通量,即單位面積能量乘以 <i>c</i><sub>g</sub>,無處可去,所以當 <i>c</i><sub>g</sub> 下降時,波高就上升:</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>當波再也撐不住它的波峰時就會破碎。在淺水中,這發生在 <i>H</i> ≈ ${SO.gamma}<i>h</i> 時(麥科恩極限);在深水中,則發生在陡度超過約 1/7 時。這道 ${SO.H0} m 的波長到 ${f(SO.Hb)} m,在 ${f(SO.hb)} m 深的水中破碎,離岸線 ${f(SO.len - SO.xb, 0)} m。</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: "深度 h (m)", ylabel: "波高 H(m)", label: "淺化時波高與水深的關係,以及破碎線 H = 0.78h", h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, "H = 0.78h"] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: "一道波在海灘上淺化並破碎",
  },
];

export const PLATES = {
  swell: { text: `每個質點每個波的週期繞自己的圈一次。它的速度遠小於波峰:形狀前進,水沒有。`,
    facts: () => [['T', `${W.T} s`], ["λ = gT²/2π", `${f(W.L, 1)} m`], ["c = λ/T", `${f(W.c, 2)} m/s`], ["軌道速度 aω", `${f(W.u, 2)} m/s`]] },
  decay: { text: `深度每增加 λ/2π(${f(1 / W.k, 1)} m),軌道就縮小為原來的 1/e。`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ["在 8 m 處", `${f(100 * M.decay(-8), 1)}%`], ["在 28 m 處", `${f(100 * M.decay(-28), 1)}%`], ["在 λ/2 處", `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `小波的水面:一個向右移動的餘弦函數。`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `一個波峰在一個週期內前進一個波長。`,
    facts: () => [["k = 2π/λ", `${f(W.k, 4)} 1/m`], ["ω = 2π/T", `${f(W.w, 4)} 1/s`], ["c = ω/k", `${f(W.c, 2)} m/s`]] },
  disp: { text: `每個波長都有自己的速度。在 10 m 深的水中,短波感覺不到海底,沿著深水曲線;長波則被限制在 √(gh)。`,
    facts: () => [['h', `${M.DISP_H} m`], ["λ = 20 m", `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ["λ = 100 m", `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ["λ = 300 m", `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `深水線隨 √λ 無止境地上升;淺水線是平的。真實的曲線離開前者,並接上後者。`,
    facts: () => [["深水,λ = 20 m", `${f(M.cDeep(20), 2)} m/s`], ["淺水,h = 10 m", `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `陸棚上的長波:速度只由水深決定。`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `靠近海床處,垂直運動消失(水無法穿過地面),但側向擺動幾乎和頂部一樣大。`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`海床上方 ${f(z, 1)} m:橫向`, `${f(A, 2)} m`], [`海床上方 ${f(z, 1)} m:上下`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `兩道波長幾乎相等的波相加:波峰對齊的地方總和很高,半個拍之後它們就抵消。`,
    facts: () => [["λ₁、λ₂", `${f(GR.L1, 1)} m, ${f(GR.L2, 1)} m`], ["第一组", `長 ${f(GR.packet, 0)} m`], ["波峰 c", `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `包絡線是兩道波之間緩慢的拍。它以 Δω/Δk,即群速度,前進。`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ["c_g / c", f(GR.cg / GR.c, 3)]] },
  beach: { text: `水變淺時,波變慢、變短,波高增大以承載相同的能量通量。`,
    facts: () => [["外海:h、H、λ", `${SO.h0} m,${SO.H0} m,${f(SO.L0, 1)} m`], ["破碎處:h、H、λ", `${f(SO.hb, 2)} m,${f(SO.Hb, 2)} m,${f(SO.Lb, 1)} m`]] },
  break: { text: `越過這條線,波峰跑得比它下面的水快,於是溢出或傾瀉;破碎的波以湧潮的形式衝上岸,波高維持在約 0.78h。`,
    facts: () => [["破碎時的 H / h", f(SO.Hb / SO.hb, 3)], ["離岸距離", `${f(SO.len - SO.xb, 1)} m`]] },
};

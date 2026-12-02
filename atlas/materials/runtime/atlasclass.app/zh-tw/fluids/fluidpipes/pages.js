// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: "第 6 章", title: "因次分析與管流", sub: "層流或紊流",
    body: `
      <p class="lede">1883 年，奧斯本·雷諾（Osborne Reynolds）讓水從水箱流經一根玻璃管，並在其中注入一條細細的染料。速度低時，染料像一條線一樣筆直地沿管流下。加快一些，它開始擺動。再快一些，它就散開，整根管子都染上了顏色。</p>
      <p>他發現，決定這件事的不只是速度，而是一個無因次群，現在稱為<b>雷諾數</b>：</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>也就是慣性力與黏滯力的比值。在圓管中，流動通常是</p>
      <ul>
        <li>Re ≈ ${big(M.DYE.lam)} 以下為<b>層流</b>：平滑的流層彼此滑過；</li>
        <li>從 ${big(M.DYE.lam)} 到 ${big(M.DYE.turb)} 為<b>過渡流</b>：紊流的爆發時來時去；</li>
        <li>Re ≈ ${big(M.DYE.turb)} 以上為<b>紊流</b>：混沌的渦流把一切攪在一起。</li>
      </ul>
      <p>以這根直徑 ${f(M.DYE.D * 100, 0)} cm 的管中的水來說，速度只要 ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s，Re 就達到 ${big(M.DYE.lam)}。工程中幾乎所有的水流與空氣流都是紊流。</p>`,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "雷諾的染料實驗",
  },
  {
    kicker: '6.1', title: "因次分析", sub: "白金漢 Pi 定理",
    body: `
      <p class="lede">沿管路的壓降取決於六個量：管徑 <i>D</i>、長度 ℓ、管壁粗糙度 ε、平均速率 <i>V</i>，以及流體的 ρ 與 μ。如果用實驗把 Δ<i>p</i> 與這六個量全部對應起來，需要做上百萬次實驗。</p>
      <p><b>白金漢 Pi 定理</b>能大幅減少這個數量。由 <i>r</i> 個基本因次構成的 <i>k</i> 個變數之間的方程式，可以改寫成 <i>k</i> − <i>r</i> 個無因次群之間的方程式。這裡 <i>k</i> = ${M.PI.vars}（Δ<i>p</i> 加上那六個量），<i>r</i> = ${M.PI.dims}（質量、長度、時間），所以有 ${M.piGroups()} 個群：</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻²"], ["D, ℓ, ε", 'L'], ['V', "L T⁻¹"], ['ρ', "M L⁻³"], ['μ', "M L⁻¹ T⁻¹"]])}
      <p>要找出一個群，先選 <i>r</i> 個重複變數（這裡是 ρ、<i>V</i>、<i>D</i>），再把每個其他變數乘上它們的冪次，直到所有因次都消去。Δ<i>p</i> 變成 Δ<i>p</i>/ρ<i>V</i>²，μ 變成 Re，各個長度變成比值。而且因為在長管中 Δ<i>p</i> 必須與 ℓ 成正比增加，所以這可以化簡為兩個群的一個函數：摩擦因子 <i>f</i>(Re, ε/<i>D</i>)，本章其餘部分就是要找出它。</p>`,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "管子，以及 Δp 取決於什麼",
  },
  {
    kicker: '6.2', title: "模型與相似律", sub: "在水槽中測試一艘船",
    body: `
      <p class="lede">這些群使模型試驗成為可能。如果模型的每個 Pi 群都等於原型的，它的結果就能精確地放大：這稱為<b>相似律</b>。這需要相同的形狀（幾何相似）與相同的無因次數。</p>
      <p>對船來說，它所製造的波浪最為重要，而波浪由<b>福祿數</b>（慣性力與重力的比值）所支配：</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>一艘長 ${S.L} m 的船以 ${S.V} m/s 航行，Fr = ${f(M.Fr(S.V, S.L), 3)}。比例 1:${S.scale}、長 ${f(M.modelL(), 0)} m 的模型，在 <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s 時與它吻合。以相同大小繪製時，兩者製造出相同的波形：波長分別是 ${f(M.waveL(S.V), 0)} m 與 ${f(M.waveL(M.modelVFr()), 1)} m，比值相同，為 1:${S.scale}。</p>
      <p>但雷諾數並不吻合：船是 ${sci(M.shipRe(), 1)}，模型是 ${sci(M.modelRe(), 1)}。若要在水中使 Re 相符，模型就得以 ${f(M.modelVRe(), 0)} m/s 的速度前進。兩者無法同時滿足，所以造船工程師讓 Fr 相符，再另外修正摩擦阻力。大多數的模型試驗都得接受這樣的折衷。</p>`,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "一艘船與它的模型，以相同大小繪製",
  },
  {
    kicker: '6.3', title: "入口區", sub: "直到流動充分發展",
    body: `
      <p class="lede">水從水箱進入管子時，各處的速度幾乎相同。在管壁處它必須停下來（無滑動），所以一層變慢的流體，也就是<b>邊界層</b>，從管壁向內成長。中心部分則加速，以使 <i>Q</i> 保持不變。</p>
      <p>在邊界層於中間相遇的地方，剖面不再改變：流動<b>充分發展</b>。這段距離稱為<b>入口長度</b>，取決於 Re：</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re", 'flow', "ℓ_e / D"], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>層流的入口長度可以超過一百個管徑。紊流的入口長度是 20 到 45 個管徑，而且幾乎不隨 Re 增長。在這段之後的直管中，剖面與壓力梯度都保持不變：這就是接下來幾頁要處理的情形。</p>`,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "從管子入口開始發展的流動",
  },
  {
    kicker: '6.4', title: "層流管流", sub: "哈根–泊肅葉",
    body: `
      <p class="lede">在充分發展的層流中，每一層都以自己的穩定速度滑動。把一段圓柱形流體上的壓力，與它側面的剪力相平衡，剖面就是一條拋物線：</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>中心的速度是平均速度的兩倍。積分得到流量，也就是<b>哈根–泊肅葉</b>定律，以及摩擦因子：</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> 與 <i>D</i>⁴ 成正比：把管徑減半，在相同壓降下，流過的量只有十六分之一。這就是為什麼動脈變窄的影響這麼大。</p>
      <p>SAE 30 機油以 ${P.V} m/s 的速度，流過直徑 ${f(P.D * 100, 0)} cm、長 ${P.L} m 的管子：Re = ${f(M.poiRe(), 1)}，是層流。於是 <i>f</i> = 64/Re = ${f(M.poiF(), 3)}，Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa，也就是 ${f(M.poiHL(), 1)} m 油柱的水頭損失。</p>`,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "管中的層流",
  },
  {
    kicker: '6.5', title: "紊流管流", sub: "達西–韋斯巴赫方程式",
    body: `
      <p class="lede">在紊流中，渦流把快的流體帶向管壁，把慢的流體帶離管壁。取時間平均後，剖面比拋物線平坦得多，只在管壁處一層很薄的區域急劇下降。一個很好的擬合是七分之一次方定律，<i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>，它的中心速度只有 ${f(M.uTurb(0), 2)} <i>V</i>。</p>
      <p>陡峭的壁面梯度表示高剪力與高損失。不論流況如何，直管中的水頭損失都用<b>達西摩擦因子</b> <i>f</i> 來表示：</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>水以 ${T.V} m/s 的速度，流過直徑 ${f(T.D * 100, 0)} cm 的商用鋼管（ε = ${f(T.eps * 1000, 3)} mm）：Re = ${big(M.turbRe(), 0)}，ε/<i>D</i> = ${sci(T.eps / T.D, 1)}，而柯爾布魯克方程式（下一頁）給出 <i>f</i> = ${f(M.turbF(), 4)}。在 ${T.L} m 的長度上，</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>壓降為 ${f(M.turbDp() / 1000, 1)} kPa。在紊流中，<i>h<sub>L</sub></i> 幾乎與 <i>V</i>² 成正比；在層流中，則只與 <i>V</i> 成正比。</p>`,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "管中的紊流",
  },
  {
    kicker: '6.6', title: "穆迪圖", sub: "由 Re 與粗糙度求摩擦因子",
    body: `
      <p class="lede">對紊流，<i>f</i> 沒有精確的公式。對實驗最標準的擬合，是柯爾布魯克（1939 年）給出的</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>它的兩邊都有 <i>f</i>，所以要用疊代法求解，或從它的圖上讀出，這張圖就是<b>穆迪圖</b>（1944 年）。哈蘭公式能直接給出 <i>f</i>，誤差在約 2% 之內：對 6.5 節的鋼管，它給出 ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)}，而前者是 ${f(M.turbF(), 4)}。</p>
      <p>這張圖顯示三件事。在低 Re 時，是層流的直線 <i>f</i> = 64/Re。在紊流中，每條曲線都隨 Re 下降，此時管壁的凸起被埋在很薄的黏滯層裡。在高 Re 時，那一層薄到比凸起還低，<i>f</i> 就趨於平緩，變成只由 ε/<i>D</i> 決定的常數：<b>完全粗糙</b>流。</p>
      ${rows(['pipe', "ε (mm)"], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))}`,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "穆迪圖",
  },
  {
    kicker: '6.7', title: "次要損失", sub: "入口、彎管、閥門與出口",
    body: `
      <p class="lede">每個管件都會攪動流動並浪費一些能量，這用<b>損失係數</b> <i>K</i> 乘以速度水頭來表示：</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>出口損失了整個速度水頭：噴流的動能被攪散在水箱裡。水以 ${N.V} m/s（<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m）的速度，流過 ${N.L} m 長、直徑 ${f(N.D * 100, 0)} cm 的鋼管（<i>f</i> = ${f(M.minorF(), 4)}）：</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>管件造成 ${f(M.minorMinor(), 2)} m 的損失，占總量的 ${f(M.minorMinor() / M.minorTotal() * 100, 0)}%。「次要」損失只有在長管中才算次要；在像建築物那樣充滿管件的短管路中，它們可能占主導地位。要讓重力在這裡推動 ${f(M.minorQ() * 1000, 1)} L/s 的流量，上方水箱的水面必須比下方水箱高出 ${f(M.minorTotal(), 2)} m。</p>`,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "兩個水箱之間的管子",
  },
];

export const PLATES = {
  glass: { text: "雷諾的實驗裝置：水從靜止的水箱流入玻璃管，速度由下游的閥門設定。", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν（水，20 °C）", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "染料細流顯示流況：層流時是一條筆直的線，過渡流時是擺動的線，紊流時是一團雲。", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "壓降可能取決於的一切：管子的 D、ℓ 與 ε；流動的 V；流體的 ρ 與 μ。", facts: () => [["變數（含 Δp）", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}：M, L, T`], ["Pi 群", `${M.piGroups()}`]] },
  taps: { text: "相距 ℓ 的兩支壓力計：它們水位的差，就是兩者之間損失的水頭。", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D)"], ['h_L', "f (ℓ/D) V²/2g"]] },
  ship: { text: `實際大小的船，以 1:${f(S.L / 2.4, 0)} 繪製。`, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr", f(M.Fr(S.V, S.L), 3)], ["Re", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "模型以 1:2 繪製，使它與船的圖相符。相同的 Fr，相同的波浪；在這張圖中它的水也以快 √20 倍的速度流過，所以它的影片要放慢 √20 倍才看起來正確。", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["速率（Fr 相符）", `${f(M.modelVFr(), 2)} m/s`], ["Re", sci(M.modelRe(), 1)], ["使 Re 相等的速率", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "由水箱供水的管子：流動以平坦的剖面進入，並沿著管子逐漸發展。", facts: () => [["Re", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "邊界層的邊緣（紅色）：在它們之內，管壁的阻力使流動變慢。它們在入口長度處相遇。", facts: () => [["層流 ℓ_e/D", "0.06 Re"], ["紊流 ℓ_e/D", "4.4 Re^(1/6)"]] },
  profiles: { text: "沿管路的速度剖面（示意）：入口處平坦，然後靠近管壁處有一層逐漸變厚的慢速層，最後成為拋物線。", facts: () => [["在入口處", 'flat'], ["充分發展", "u_max = 2V"]] },
  lpipe: { text: "直徑 2 cm 的管中的 SAE 30 機油：黏滯性夠高，足以維持層流。", facts: () => [["Re", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["10 m 上的 Δp", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "拋物線：管壁處為零，中心處是平均值的兩倍。", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "一片平坦的染料，被拋物線剖面帶著走：中心衝在最前面，邊緣則留在原地。", facts: () => [["f = 64/Re", f(M.poiF(), 3)], ['h_L', `${f(M.poiHL(), 1)} m 油柱`]] },
  tpipe: { text: "水以 2 m/s 的速度在直徑 10 cm 的商用鋼管中流動：明確地是紊流。", facts: () => [["Re", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "時間平均的紊流剖面（藍色），比相同平均速率的層流拋物線（灰色）更平坦。", facts: () => [["u_max / V（1/7 定律）", f(M.uTurb(0), 3)], ["u_max / V（層流）", '2']] },
  ghost: { text: "平均速率相同的層流拋物線，供比較。", facts: () => [["u_max / V", '2']] },
  tdye: { text: "紊流中的一片染料：幾乎平坦地被帶著走，邊緣被渦流撕得參差不齊，並被渦流在整個管中混合。", facts: () => [["100 m 上的 h_L", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "光滑管與 ε/D 從 0.0001 到 0.05 的 f 對 Re（對數刻度），取自柯爾布魯克；左側是層流線。", facts: () => [["光滑，Re = 10⁵", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001，Re = 10⁶", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05，完全粗糙", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "ε/D = 0.001 的管子：一開始是層流，然後是紊流，f 下降，直到流動完全粗糙。", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "兩個水面的高度差，就是兩者之間損失的總水頭。", facts: () => [["Δz", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "一個尖角入口（K = 0.5）、兩個彎管（各 0.3）、一個全開的閘閥（0.15），以及出口（1.0）。", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["次要損失", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "EGL 在每個管件處階梯式下降，並沿管路因摩擦而向下傾斜（以 0.6 的比例繪製）。", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};

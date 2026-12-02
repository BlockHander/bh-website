// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "第 1 章", title: "流體性質", sub: "流體之所以為流體",
    body: `
      <p class="lede">從側面推一塊凝膠的頂端，它會傾斜到某個角度後停住。用同樣的方式推一層水，它卻永遠不會停：只要你一直推，它就一直變形。這就是定義。<b>流體</b>是在剪應力作用下會持續變形的物質，不論剪應力多小。</p>
      <p>液體與氣體都是流體。液體保持自己的體積，並形成自由液面；氣體則會膨脹以填滿容器。兩者都無法靠靜止不動來抵抗剪力，所以靜止的流體內完全沒有剪應力，只有壓力。</p>
      <p>流體力學把流體視為<b>連續體</b>：密度、壓力與速度在每一點都有定義的平滑場，即使流體其實是由分子構成的。一立方微米的空氣中約有 2.5 × 10<sup>7</sup> 個分子，所以在工程師關心的任何尺度上，平均值都是穩定的。</p>
      <p>本章是流體的資料表：它有多重（密度）、剪切它有多難（黏滯性）、壓縮它有多難（體積模數）、它的表面如何拉扯（表面張力），以及它何時沸騰（蒸氣壓）。</p>`,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "固體與流體受到相同的剪切",
  },
  {
    kicker: '1.1', title: "密度與比重量", sub: "每單位體積的質量與重量",
    body: `
      <p class="lede">流體的<b>密度</b>是它每單位體積的質量，ρ = <i>m</i>/<i>V</i>。它的<b>比重量</b>是每單位體積的重量，而它的<b>比重</b>是把它的密度與 4 °C 的水相比：</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C", "ρ (kg/m³)", "γ (N/m³)", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>一公升水銀的質量是 ${f(M.fluid('mercury').mass, 2)} kg；一公升空氣的質量是 ${f(M.fluid('air').mass * 1000, 2)} g。液體的密度幾乎不隨壓力改變，所以在大多數液體問題中，ρ 是常數。氣體的密度遵循理想氣體定律，ρ = <i>p</i>/(<i>RT</i>)，對空氣而言 <i>R</i> = ${M.R_AIR} J/(kg·K)。</p>
      <p>比重量是流體靜力學運作的依據：流體柱底下的壓力，每深一公尺就增加 γ。</p>`,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "六種流體各一公升",
  },
  {
    kicker: '1.2', title: "黏滯性", sub: "抵抗被剪切的性質",
    body: `
      <p class="lede">油充滿一塊固定平板與一塊以 <i>U</i> = ${f(C.U, 1)} m/s 拉動的平板之間 ${f(C.h * 1000, 0)} mm 的間隙。接觸每塊平板的油，都隨平板一起運動（<b>無滑動條件</b>），在兩者之間，速度呈直線增加，<i>u</i> = <i>Uy</i>/<i>h</i>。</p>
      <p>所需的力，與油被剪切的速率 <i>du</i>/<i>dy</i> 成正比。這個常數就是<b>動力黏滯係數</b> μ（Pa·s）：</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>對 20 °C 的 SAE 30 機油，μ = ${f(C.mu, 2)} Pa·s，所以 τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa。在 ${f(C.A, 1)} m² 的平板上，這是 ${f(M.couetteF(), 1)} N 的力，以 ${f(C.U, 1)} m/s 拉動時，會有 ${f(M.couettePower(), 0)} W 在油中變成熱。</p>
      <p>橫跨間隙畫成直線的紅色染料線會傾斜，而且持續傾斜：油的角度以每秒 <i>U</i>/<i>h</i> 增加。黏滯性決定的是在某個變形速率下的應力，而不是在某個變形量下的應力。</p>`,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "在兩塊平板間受剪的油",
  },
  {
    kicker: '1.3', title: "黏滯性與溫度", sub: "液體變稀；氣體變稠",
    body: `
      <p class="lede">把水從 0 加熱到 100 °C，它的黏滯係數會下降為原來的 ${f(M.muWater(0) / M.muWater(100), 1)} 分之一。用同樣的方式加熱空氣，它的黏滯係數卻上升 ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}%。兩者的原因不同。</p>
      <p>在液體中，分子緊密排列，它們之間的內聚力阻礙滑動；加熱會使它鬆開。在氣體中，阻力來自分子把動量從一層帶到下一層；加熱使它們運動得更快，帶走更多動量。</p>
      ${rows(["T (°C)", "水的 μ (Pa·s)", "空氣的 μ (Pa·s)", "水的 ν (m²/s)", "空氣的 ν (m²/s)"], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>比值 μ/ρ 出現得太頻繁，因而有了自己的名字，<b>運動黏滯係數</b> ν（m²/s）。空氣的 μ 約比水小 55 倍，但它的密度約小 830 倍，所以空氣的 ν 約<i>大</i> 15 倍。</p>
      <p class="hintline">水取自沃格爾方程式，空氣取自薩瑟蘭定律，兩者與數據表的誤差都在約 2% 之內。</p>`,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "μ 對溫度，以 20 °C 為基準換算",
  },
  {
    kicker: '1.4', title: "牛頓流體與非牛頓流體", sub: "當黏滯係數不是常數時",
    body: `
      <p class="lede"><b>牛頓流體</b>只有單一的黏滯係數：剪切速率加倍，應力也加倍。水、空氣、汽油與油類都是牛頓流體，本書的每個結果都以此為假設。</p>
      <p>許多日常的流體並不是。它們的<b>表觀黏滯係數</b>，也就是 τ 除以 <i>du</i>/<i>dy</i>（從原點出發的紅線斜率），會隨速率而改變：</p>
      <ul>
        <li><b>剪切稀化</b>：剪得越快越稀。油漆、番茄醬、血液。</li>
        <li><b>剪切增稠</b>：剪得越快越稠。玉米澱粉加水。</li>
        <li><b>賓漢塑性體</b>：在應力超過降伏應力 τ<sub>y</sub> 之前完全不流動，之後就像牛頓流體一樣流動。牙膏、美乃滋。</li>
      </ul>
      <p>前兩者常用的模型是冪次定律 τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>：<i>n</i> &lt; 1 是稀化，<i>n</i> &gt; 1 是增稠，<i>n</i> = 1 是牛頓流體，μ = <i>K</i>。</p>
      <p class="hintline">這四條曲線是假設的，常數取整數。</p>`,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "剪應力對剪切速率",
  },
  {
    kicker: '1.5', title: "可壓縮性", sub: "壓縮它有多難",
    body: `
      <p class="lede">對一柱流體多施加壓力 <i>dp</i>，它的體積就縮小 <i>dV</i>。<b>體積模數</b>是體積每改變一個比例所需的壓力：</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>水的體積模數是 ${f(M.EV_WATER / 1e9, 1)} GPa。多加一個大氣壓（${f(M.BULK.dp / 1000, 1)} kPa），會使它縮小百萬分之 ${f(M.waterStrain() * 1e6, 0)}。同樣的壓力施加在空氣上（保持定溫），會使它的體積減半：對定溫的理想氣體，<i>E<sub>v</sub></i> = <i>p</i>。</p>
      <p>這就是為什麼液體被當作<b>不可壓縮</b>。氣體也可以，只要它們相對於聲速運動得很慢：馬赫數低於約 0.3 時，它們的密度變化小於約 5%。</p>
      <p>體積模數也決定聲速，${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}：在水中是 ${f(M.cWater(), 0)} m/s。對理想氣體則是 ${tex.inline(String.raw`c = \sqrt{kRT}`)}，在 20 °C 的空氣中是 ${f(M.cAir(20), 0)} m/s（<i>k</i> = ${M.K_AIR}）。</p>`,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "對水與對空氣施加相同的壓力",
  },
  {
    kicker: '1.6', title: "表面張力", sub: "沿著液體表面的拉力",
    body: `
      <p class="lede">液體表面的分子只有一側有鄰居，所以表面的行為像一層被拉緊的薄膜。沿表面每單位邊長的拉力，就是<b>表面張力</b> σ（N/m）：20 °C 時，水對空氣為 ${M.SIGMA_W} N/m。</p>
      <p>它會使液滴內部的壓力增加 Δ<i>p</i> = 2σ/<i>R</i>（1 mm 的雨滴中為 ${f(M.dropDp(0.001), 0)} Pa），也會使水沿著細玻璃管上升。把表面沿管緣的拉力 2π<i>R</i>σ cos θ，與上升水柱的重量 γπ<i>R</i>²<i>h</i> 相平衡：</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["管半徑", "0.5 mm", "1 mm", "2 mm"], [["水上升", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>半徑減半，上升高度加倍。水會潤濕乾淨的玻璃（接觸角 θ ≈ 0°）。水銀則不會（θ ≈ ${M.THETA_HG}°），所以 cos θ 是負的，水銀在 1 mm 的管中被向<i>下</i>壓 ${f(-M.hgRise(0.001) * 1000, 1)} mm。</p>
      <p class="hintline">未按比例：半徑放大 60 倍繪製，高度放大 40 倍。</p>`,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "三支管中的毛細上升",
  },
  {
    kicker: '1.7', title: "蒸氣壓", sub: "沸騰與空蝕",
    body: `
      <p class="lede">分子不斷從液體表面逃逸，直到上方的蒸氣以同樣的力道把它們推回來。這個壓力就是<b>蒸氣壓</b> <i>p<sub>v</sub></i>，它隨溫度急遽上升：水在 20 °C 為 ${f(M.pVap(20) / 1000, 2)} kPa，60 °C 為 ${f(M.pVap(60) / 1000, 1)} kPa，100 °C 為 ${f(M.pVap(100) / 1000, 1)} kPa。</p>
      <p>當作用在液體上的壓力降到它的蒸氣壓時，液體就會<b>沸騰</b>。在海平面，那是 100 °C。在約 1600 m 處，氣壓約為 ${f(M.DENVER / 1000, 0)} kPa，水在 ${f(M.boilAt(M.DENVER), 0)} °C 沸騰。</p>
      <p>沸騰不需要加熱，只需要低壓。在快速的流動中，壓力可能降到 <i>p<sub>v</sub></i> 以下（第 4 章說明了原因），於是在冷水中形成蒸氣泡，並在壓力回升的地方劇烈潰滅。這就是<b>空蝕</b>：它會使船舶螺旋槳與泵浦葉輪出現凹坑，也限制了液體流動中任何壓力能降得多低。</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C)", ylabel: "p_v (kPa)，對數刻度", label: "水的蒸氣壓對溫度的對數刻度圖：幾乎是一條直線", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">取自水的安托萬方程式，在 1 到 100 °C 之間與蒸汽表的誤差在約 0.5% 之內。</p>`,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "水的蒸氣壓對溫度",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "一塊軟凝膠黏在兩塊平板之間。剪應力 τ 使它傾斜到角度 γ = τ/G，其中 G 是它的剪切模數，然後就停在那裡。移開推力，它就彈回原狀。", facts: () => [["剪應力 τ", `${M.SHEAR.tau} Pa`], ["剪切模數 G", `${M.SHEAR.Gs} Pa`], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°，保持不動`]] },
  fluid: { text: "受到相同應力的一層流體。平板持續移動，染料線持續傾斜：流體變形的是一個速率，而不是一個量。移開推力，染料就停留在它到達的位置。", facts: s => { const t = M.shearTime(ph('shear', s)); return [["受剪時間", `${f(t, 1)} s`], ["頂部移動", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°，持續增大`]]; } },
  cubes: { text: "每個方塊都是一公升，邊長 10 cm。它的質量（kg）是它的密度（kg/m³）除以 1000；它的重量是 γ × 0.001 m³。", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N`]) },
  plates: { text: "平板。每塊平板都拖著油，油也以 τ = μU/h 反過來拖著它。作用在上板的拉力 F 與這個拖曳力平衡，所以平板以穩定的速度移動。", facts: () => [['U', `${f(C.U, 1)} m/s`], ["間隙 h", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h", `${f(M.couetteTau(), 0)} Pa`], ["F = τA", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "油。兩塊平板處都是無滑動，所以速度從底部的 0 到頂部的 U，呈直線變化。每一層被剪切的速率都相同，du/dy = U/h。", facts: () => [["du/dy = U/h", `${f(C.U / C.h, 0)} s⁻¹`], ["μ（SAE 30，20 °C）", `${C.mu} Pa·s`], ["間隙中點的 u", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "在室溫附近，溫度每升高一度，水的黏滯係數約下降 2%，從冰點到沸點則下降為原來的六分之一。", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "空氣的黏滯係數隨溫度上升，在高溫時大約與絕對溫度的平方根成正比（薩瑟蘭定律）。", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "牛頓流體：通過原點的一條直線。它的斜率就是黏滯係數，在每一種剪切速率下都相同。", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa`], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "非牛頓曲線。從原點到剪切稀化點的紅線，斜率就是表觀黏滯係數；注意它隨速率增加而下降。", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["稀化：τ/(du/dy)", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["增稠：τ/(du/dy)", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["賓漢降伏應力 τ_y", `${M.RHEO.bingham.ty} Pa`]]; } },
  wcol: { text: "一公尺的水。額外的壓力使它縮短 ΔV/V = Δp/E_v，約百分之幾毫米：小到完全看不見。", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["額外的壓力", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["縮短了", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "1 atm 下一公尺的空氣。在定溫下 pV 是常數，所以壓力加倍，體積就減半。", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["額外的壓力", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p", f(M.airRatio(p), 3)], ["E_v = p", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "水中的三根乾淨玻璃管。表面沿管緣以 2πRσ 向上拉；水柱在它的重量 γπR²h 與之相等處停住，所以 h ∝ 1/R。", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm`, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `1 mm 玻璃管中的水銀。它的接觸角約為 ${M.THETA_HG}°，所以表面向下拉，水柱的液面低於管外的水平面。`, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "這條曲線是水與水蒸氣共存的地方。在它的下方（壓力較高），水保持液態；把壓力降到曲線上，它就沸騰。", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["在 84 kPa 沸騰", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};

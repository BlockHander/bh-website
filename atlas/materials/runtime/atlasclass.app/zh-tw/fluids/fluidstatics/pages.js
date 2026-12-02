// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: "第2章", title: "壓力與流體靜力學", sub: "各個方向都相同的推力",
    body: `
      <p class="lede">靜止的流體不能承受剪應力（第 1 章），所以它的一部分對另一部分能施加的唯一的力，就是垂直壓在兩者之間表面上的推力：<b>壓力</b>，也就是單位面積上的力，單位是帕斯卡（1 Pa = 1 N/m²）。</p>
      <p>從靜止的水中切出一個極小的楔形體。三個面上的壓力分別是 <i>p<sub>x</sub></i>、<i>p<sub>z</sub></i> 與 <i>p<sub>s</sub></i>。它的重量與體積 δ<i>x</i> δ<i>z</i> 成正比，而壓力與各面的面積 δ<i>x</i> 與 δ<i>z</i> 成正比，所以當楔形體縮成一點時，重量就消去，力的平衡只剩下</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>這對斜面的任何角度 θ 都成立。<b>一點的壓力在各個方向都相同</b>（帕斯卡定律）。壓力是純量：每一點只有一個數值，本章要在靜止流體的每一處把它找出來。</p>
      <p class="hintline">每個箭頭都一樣長：不論角度為何，每個面上的壓力都相同。</p>`,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "靜止的水的楔形體",
  },
  {
    kicker: '2.1', title: "壓力隨深度增加", sub: "流體靜力學的基本方程式",
    body: `
      <p class="lede">跟著一個邊長 ${f(M.ELEM.d * 100, 0)} cm 的小水塊下沉。它保持平衡，所以底面向上的推力，必須比頂面向下的推力恰好大出它的重量。</p>
      <p>對厚度 <i>dz</i>、面積 <i>A</i> 的一片寫出這個關係，<i>z</i> 向上：<i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0，所以</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>向上時壓力下降，下降的速率等於比重量。在水平方向上則完全不變：靜止流體上的水平力，除了彼此之外沒有別的可以平衡，所以<b>在同一個相連流體中，相同深度的各點壓力相同</b>。</p>
      ${rows(['depth', "頂面向下的推力", "底面向上的推力", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>在每個深度，差值都是這個水塊的重量 ${f(M.elemForces(1).W, 2)} N，儘管兩個推力都在增加。</p>
      <p class="hintline">錶壓，20 °C 的水（γ = ${big(M.GAMMA_W)} N/m³）。</p>`,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "一個下沉的水塊",
  },
  {
    kicker: '2.2', title: "靜水壓力", sub: "只有深度重要",
    body: `
      <p class="lede">對液體而言，γ 是常數，從壓力為 <i>p</i><sub>0</sub> 的自由液面向下積分 <i>dp</i>/<i>dz</i> = −γ 到深度 <i>h</i>，得到</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>容器的任何特徵都沒有出現。這三個容器裝的水量差別很大，但它們共用一條通道，所以水位相同，而且在每個容器底部（往下 ${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m 處），壓力都相同，錶壓為 ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)}。這曾讓人大感意外，因而被稱為<b>靜水佯謬</b>。</p>
      <p>水的經驗法則：每公尺深度約 ${f(M.GAMMA_W / 1000, 1)} kPa，或每深 ${f(M.P_ATM / M.GAMMA_W, 1)} m 就多一個大氣壓。</p>
      <p>同樣的觀念使<b>油壓千斤頂</b>得以運作：推小活塞，會使相連流體各處的壓力升高，面積大 100 倍的活塞，就感受到 100 倍的力。</p>`,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "三個容器，同一個水位",
  },
  {
    kicker: '2.3', title: "絕對壓力、錶壓與真空", sub: "壓力從哪個零點量起",
    body: `
      <p class="lede"><b>絕對壓力</b>是從完全真空量起的。大多數壓力計讀的卻是與周圍大氣的差值：<b>錶壓</b>。低於大氣壓力時，不足的部分常稱為<b>真空度</b>。</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>以標準大氣壓 ${big(M.P_ATM)} Pa 為例：</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))}（真空度 ${kPa(-M.gauge(M.PT_B))}）`]])}
      <p>胎壓「32 psi」指的是錶壓 32 psi，絕對壓力約 47 psi。絕對壓力不可能是負的；錶壓可以，在海平面最低可到 −${f(M.P_ATM / 1000, 1)} kPa。</p>
      <p>該用哪一個？理想氣體定律與蒸氣壓需要絕對壓力。另一側是空氣的牆面受力，則需要錶壓，因為大氣壓力推著兩側而互相抵消。</p>`,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "同一個壓力，從兩個零點量起",
  },
  {
    kicker: '2.4', title: "氣壓計", sub: "稱出大氣的重量",
    body: `
      <p class="lede">在管中裝滿水銀，封住一端，倒立在一個盤子裡。水銀往下掉，直到留在管中的水柱，正好是大氣能撐住的高度。它的上方幾乎是真空，只充滿約 0.16 Pa 的水銀蒸氣。埃萬傑利斯塔·托里切利（Evangelista Torricelli）在 1643 年做了這件事。</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>在 20 °C（γ = ${big(M.GAMMA_HG)} N/m³）下，標準壓力能撐住 ${f(M.baroHg() * 1000, 0)} mm。標準的 760 mm 是針對 0 °C 的水銀，它的密度略高一點。</p>
      <p>水氣壓計需要 ${f(M.baroW(), 2)} m，而且它的蒸氣壓已不可忽略：20 °C 時為 ${f(M.PV_W / 1000, 2)} kPa，會使水柱減少 ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm。</p>
      <p>隨著天氣系統經過，大氣壓力會有幾千帕的變化，水銀也隨之升降：水銀柱下降，表示低氣壓要來了。</p>`,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "水銀氣壓計與水氣壓計",
  },
  {
    kicker: '2.5', title: "U 形管測壓計", sub: "由液柱得到壓力",
    body: `
      <p class="lede">用重液體做成的 U 形管，不需要任何活動零件就能讀出壓力。規則是：從一端出發，<b>往下走加上 γ<i>h</i>，往上走減去</b>，一直算到另一端。</p>
      <p>從 A 處的管子開始，向下穿過水到水銀，再沿水銀向上，到達大氣壓力（錶壓為零）的開口端：</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p>當 <i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm、<i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm 時：</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>錶壓約為 ${kPa(PA_EX)}。使用水銀，是因為它的密度很大：是水的 ${f(M.GAMMA_HG / M.GAMMA_W, 1)} 倍，所以很大的壓力也能放進很短的管子。對小壓力，較輕的液體能給出更長、更容易讀的液柱。</p>`,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "水管上的 U 形管測壓計",
  },
  {
    kicker: '2.6', title: "傾斜式測壓計", sub: "把很小的讀數放大",
    body: `
      <p class="lede">${M.inclDp(0.5)} Pa 的壓力差，是空氣風管與低速風洞的典型值，只能把水抬高 ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm：很難讀。把管子傾斜成一個小角度 θ，液體就必須沿管子走過長度 ℓ，才能升到同樣的高度：</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>在 θ = ${M.INCL.theta}° 時，讀數被放大了 1/sin θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} 倍：${M.inclDp(0.5)} Pa 在管上讀作 ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm。</p>
      <p>儲液槽做得比管子寬得多，所以它自己的液面幾乎不會下降，讀數只需看管子。</p>
      <p class="hintline">管中是水。讀數以實際大小的 10 倍繪製。</p>`,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "傾斜管測壓計",
  },
  {
    kicker: '2.7', title: "標準大氣", sub: "當流體本身可被壓縮時",
    body: `
      <p class="lede">空氣的密度隨高度下降，所以 <i>dp</i>/<i>dz</i> = −γ 中的 γ 不是常數。把 ρ = <i>p</i>/(<i>RT</i>) 代入：</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p><b>美國標準大氣</b>規定了 <i>T</i>(<i>z</i>)：海平面為 ${f(M.ATM.T0 - 273.15, 0)} °C 與 ${big(M.P_ATM)} Pa，在對流層直到 11 km 處，每公里降溫 ${M.ATM.beta * 1000} K。積分得到</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>如果把空氣視為不可壓縮，密度取海平面的值，大氣會在 ${f(M.ZTOP / 1000, 1)} km 處用完。不過在幾百公尺的範圍內，密度幾乎不變，所以對建築物或氣球來說，使用固定的 γ 就夠了。</p>`,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "壓力對高度",
  },
];

export const PLATES = {
  wedge: { text: "楔形體每公尺深度上的受力。水平方向上，p_x δz 平衡斜面所佔的 p_s δs sin θ；垂直方向上，p_z δx 平衡 p_s δs cos θ。因為 δz = δs sin θ 且 δx = δs cos θ，所以壓力相等。", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "處於平衡的水塊：在每個深度，下方的推力都比上方的推力恰好大出它的重量。", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["深度（中心）", `${f(h, 2)} m`], ["來自上方", `${f(F.top, 1)} N`], ["從下方", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "水塊頂面上方的水柱。它的重量加上最上方的大氣壓力，就是作用在那個面上的推力。", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["每 m² 的重量", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["錶壓 p", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "這些容器共用同一池水，所以自由液面在同一水位，每個容器底部的壓力都是 γh，與容器裝了什麼無關。", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["深度 h", `${f(h, 2)} m`], ["p = γh", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "絕對壓力從零，也就是完全真空，開始算。當地的大氣壓力是這個刻度上的一個點。", facts: () => [["標準大氣", `${big(M.P_ATM)} Pa`], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "錶壓從大氣壓力開始算：高於它為正，低於它則是真空度。", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["讀數，絕對壓力", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "水銀柱。它每單位面積的重量，就是大氣壓在盤子上的壓力，並且隨天氣升降。", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "水，以十分之一的高度繪製。它的蒸氣壓充滿頂端，使水柱減少約 24 cm。", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ", `${f(M.baroW(p), 2)} m`], ["20 °C 時的 p_v", `${M.PV_W} Pa`]]; } },
  utube: { text: "沿著管子繞一圈：從 A 往下到界面加上 γ_w h₁，往上到開口液面減去 γ_Hg h₂，總和為錶壓零。", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "水管。A 處的壓力把水推向左管下方，直到水銀多出的高度與它平衡。", facts: s => [["p_A 錶壓", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "管子傾斜 10°。液體上升的高度是 Δh = Δp/γ，但沿著管子要走過的長度是 ℓ = Δh/sin θ，也就是讀到的數值。", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa`], ["Δh", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "標準大氣：平均大氣的模型，用來評定飛機的性能與校準高度計。", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "供比較的兩種較簡單的大氣。密度固定時，壓力呈直線下降；溫度固定時，壓力呈指數下降，p = p₀e^(−gz/RT)。", facts: () => [["密度固定：在這裡用完", `${f(M.ZTOP / 1000, 2)} km`], ["定溫 15 °C：11 km 處的 p", kPa(M.pIsoT(11000))], ["標準大氣：11 km 處的 p", kPa(M.pStd(11000))]] },
};

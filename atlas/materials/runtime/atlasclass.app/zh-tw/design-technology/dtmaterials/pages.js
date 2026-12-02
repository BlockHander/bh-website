// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "第 3 章", title: "媒材", sub: "性質、類別與選材",
    body: `
      <p class="lede">每件產品都是一次材料的選擇。腳踏車車架、馬克杯、手機殼與襯衫，各自使用一種材料，選擇的依據是它要做什麼、多少錢，以及之後會怎樣。</p>
      <p>設計者把材料分成少數幾個<b>類別</b>：金屬、聚合物、陶瓷、複合材料、木材、紡織品與智慧材料。每一類中的成員結構相似，因此一族性質也相似。</p>
      <p>本章像材料實驗室那樣測量這些性質：<b>密度</b>、<b>強度</b>、<b>剛性</b>、<b>韌性</b>、<b>硬度</b>與<b>導熱性</b>，每項都有一個算例。然後用它們為產品<b>選材</b>：用一張性質圖把每個類別放在同一頁上，再把結果與成本、可得性與可持續性放在一起權衡。</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "七類材料",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "材料的類別", sub: "金屬、聚合物、陶瓷、複合材料、木材、紡織品",
    body: `
      ${tbl(['class', 'examples', "典型性質"], [
        ["<b>金屬</b>", "黑色金屬：低碳鋼、不鏽鋼、鑄鐵；有色金屬：鋁、銅、鈦；合金，如黃銅", "強、剛、韌、有延性；導熱導電"],
        ["<b>聚合物</b>", "熱塑性塑膠：PP、PET、ABS、PLA、亞克力；熱固性塑膠：環氧樹脂、三聚氰胺、聚酯樹脂", "輕，模塑成本低，絕緣；剛性低"],
        ["<b>陶瓷</b>", "陶器、玻璃、氧化鋁、混凝土", "硬、剛、耐熱；脆；抗拉弱"],
        ["<b>複合材料</b>", "CFRP、GFRP、鋼筋混凝土、膠合板", "量身客製：強的纖維承載，基體把它們固定"],
        ["<b>木材</b>", "硬木（橡木、山毛櫸）、軟木（松木）、人造板（MDF、膠合板）", "輕，可再生；性質取決於木紋"],
        ["<b>紡織品</b>", "天然纖維（棉、毛、絲）與合成纖維（滌綸、尼龍）", "柔軟，輕；梭織或針織成片"],
      ])}
      <p>圖中加熱了兩種聚合物。<b>熱塑性塑膠</b>由長鏈構成，鏈與鏈之間只靠微弱的力相連。從 ${M.TEMP.room} °C 加熱到 ${M.TEMP.hot} °C 時，分子鏈相互滑過，塑膠變軟，可以一次又一次地重新模塑，所以能回收。<b>熱固性塑膠</b>在定型時，分子鏈被強的交聯鍵連在一起；熱量無法拆開它們，所以它保持剛硬（直到燒焦），也不能再次熔化。這就是為什麼水壺手柄與電氣配件用的是熱固性塑膠。</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "一塊熱塑性塑膠與一塊熱固性塑膠，受熱",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "智慧材料", sub: "對刺激作出響應的性質",
    body: `
      <p class="lede"><b>智慧材料</b>會因周圍環境的變化（如溫度、光、應力或電場）而改變自身的某種性質，刺激消失後又變回來。</p>
      ${tbl(['material', 'stimulus', 'response', "用於"], [
        ["<b>形狀記憶合金</b>（鎳鈦諾）", 'temperature', "回到訓練過的形狀", "眼鏡架、執行器、支架"],
        ["<b>熱致變色顏料</b>", 'temperature', "changes color", "水壺、嬰兒湯、馬克杯"],
        ["<b>光致變色</b>", "紫外線", 'darkens', "在陽光下變色的鏡片"],
        ["<b>壓電</b>", 'stress', "產生電壓（並在電壓下彎曲）", "打火機、感測器、蜂鳴器"],
        ["<b>電流變液與磁流變液</b>", "電場或磁場", "變稠到幾乎成為固體", "汽車懸架中的減震器"],
        ["<b>QTC</b>（量子穿隧複合材料）", 'pressure', "絕緣體變成導體", "觸控開關"],
      ])}
      <p>圖中，一根鎳鈦諾彈簧在冷態下被壓扁，卸去載荷後仍保持壓扁。加熱超過它的<b>奧氏體終了</b>溫度（這裡約 ${M.SMA.af} °C）後，它的晶體結構變回去，彈簧彈回到訓練過的長度，並帶著真實的力：足以在沒有電機的情況下驅動一個小執行器。旁邊的熱致變色瓷磚在同樣的升溫過程中改變顏色。</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "一根形狀記憶彈簧與一塊熱致變色瓷磚",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "密度與強度", sub: "單位體積的質量；材料所能承受的應力",
    body: `
      <p class="lede"><b>密度</b>是單位體積的質量。一塊 ${D.a} × ${D.b} × ${D.c} mm、質量為 ${D.m} g 的鋁塊：</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p><b>應力</b>是作用在橫截面每個單位面積上的力，σ = <i>F</i>/<i>A</i>，單位 N/mm²（= MPa）。一根 ${R.d} mm 的鋁桿受 ${R.F} N 的拉力：</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p>材料的<b>強度</b>是它在失效之前所能承受的應力，而且可能取決於載荷的方向。<b>抗拉強度</b>抵抗拉伸；<b>抗壓強度</b>抵抗壓扁。混凝土是典型的例子：它在約 ${C.comp} MPa 時被壓碎，但受拉時約 ${C.tens} MPa 就開裂。圖中，兩個 ${C.d} mm 的試樣截面相同，都是 ${r0(C.A)} mm²；受拉的桿在 ${f(C.Ft, 1)} kN 時開裂，而圓柱體在被壓碎之前能承受它的十倍，即 ${f(C.Fc, 1)} kN。所以混凝土樑在受拉的位置要用鋼筋加固。</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "混凝土的受壓與受拉",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "剛性", sub: "楊氏模量，E = σ/ε",
    body: `
      <p class="lede"><b>剛性</b>是在載荷下抵抗彎曲或拉伸的能力。它用<b>楊氏模量</b> <i>E</i> 來度量，即材料仍處於彈性（卸載後彈回）時，應力與<b>應變</b>之比。</p>
      <p>應變是長度的相對變化，ε = Δ<i>L</i>/<i>L</i>，沒有單位。一根長 ${S.L} mm 的鋼拉桿，在 ${S.sigma} MPa 的應力下伸長 ${S.dL} mm:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>圖中三根桿承受相同的應力，逐漸升到 ${M.SIG} MPa。在 σ 對 ε 的圖上，每種材料是一條直線，斜率就是 <i>E</i>：越陡，越剛。在 ${M.SIG} MPa 時，鋼的應變為 ${strain(200)} × 10⁻³,CFRP 為 ${strain(110)} × 10⁻³，鋁為 ${strain(70)} × 10⁻³，差不多是鋼的三倍。（桿的伸長是放大後畫出的。）<b>彈性</b>就是這種彈回的性質；超過彈性極限後，材料發生<b>塑性</b>變形，即永久變形。</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "三種材料受同一應力",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "韌性、延展性與硬度", sub: "材料如何失效",
    body: `
      <p class="lede"><b>韌性</b>是材料在斷裂之前吸收的能量：即它應力-應變曲線下的面積。韌的材料抵抗裂紋與衝擊；<b>脆</b>的材料幾乎不給預兆就斷了。</p>
      <p>圖中畫了兩條曲線（示意值）。<b>延性</b>金屬在 ${M.DUCT.sy} MPa 時降服，加工硬化到 ${M.DUCT.su} MPa，拉伸到 ${M.PCT_EL}% 才斷裂；<b>延性</b>就是這種能被拉長（例如拉成絲）而不斷裂的能力，用伸長率的百分數表示。陶瓷在應變只有 ${f(M.BRIT.ef * 1000, 2)} × 10⁻³ 時，於 ${M.BRIT.sf} MPa 斷裂。陶瓷幾乎一樣強，但兩條曲線下的面積是</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>所以金屬的韌性大約是它的 ${r0(M.TOUGH_D / M.TOUGH_B)} 倍。<b>展性</b>是對應的能力，即在壓縮下被錘打或軋製成形。</p>
      <p><b>硬度</b>是抵抗劃傷、磨損與壓痕的能力。測試方法是在設定的載荷下壓入一個硬的壓頭，然後測量壓痕：</p>
      ${tbl(['test', "壓頭；測量的是什麼"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "韌性即面積；一次硬度測試",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "導熱性與導電性", sub: "熱與電流通過得有多好",
    body: `
      <p class="lede"><b>導熱係數</b> <i>k</i> 度量熱量在材料中流動的難易；<b>電阻率</b> ρ 度量材料對電流的阻礙有多強（它的倒數是電導率）。</p>
      ${tbl(['material', "<i>k</i> (W/m K)", "電阻率（Ω m）"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `約 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>圖中四根 200 mm 的桿立在同一個熱塊上。熱量沿每根桿大約傳到 2√（α<i>t</i>），其中 α 是熱擴散率。過了 ${M.HEAT_T} s，它已經爬了 ${M.COND.map(([n, , a]) => `沿 ${n} 走了 ${r0(M.front(a, M.HEAT_T) * 1000)} mm`).join(', ')}。</p>
      <p>熱量通過一個厚 ${P.L * 1000} mm、面積 ${P.A} m² 的把底，鍋底兩側溫差 ${P.dT} °C:</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>再算 ${W.L} m 長、截面 ${f(W.A * 1e6, 1)} mm² 的銅線的電阻，<i>R</i> = ρ<i>L</i>/<i>A</i>:</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>所以鍋是金屬的，把手是聚合物或木頭的；電線是外包 PVC 的銅線。</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "熱量沿四根棒傳播",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "性質圖", sub: "所有材料都在一頁上",
    body: `
      <p class="lede"><b>Ashby 圖</b>把每種材料的一種性質對另一種性質同時畫出來，用對數座標，這樣泡沫與鋼都能放進去。每個材料族佔據一個氣泡，因為每個牌號各不相同。</p>
      <p>圖中畫的是楊氏模量對密度。金屬在右上方（剛而重），聚合物在中間，彈性體與泡沫在左下方。木材有兩個氣泡：順著紋理方向，它比垂直紋理方向剛十幾倍。</p>
      <p>在對數座標上，一條斜率為 1 的直線連接<b>比剛性</b> <i>E</i>/ρ 相等的材料。紅色導線從 <i>E</i>/ρ = ${M.GUIDE.lo} 掃到 ${M.GUIDE.hi}；每個在它上方變藍的氣泡，單位重量的剛性都比這條線更高。每個氣泡中部的比剛性：</p>
      ${tbl(['material', "<i>E</i>/ρ (GPa per Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>鋼、鋁與鈦都在 ${r0(M.specific(M.ASHBY[0]))} 附近：同樣重量下，它們受拉時的剛性大致相同。CFRP 好兩倍多，所以用在每一克都要計較的地方。強度、成本、隱含能量或導熱性的圖，讀法也是一樣的。</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "楊氏模量與密度",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "選擇材料", sub: "一根腳踏車下管",
    body: `
      <p class="lede">選材從零件必須做什麼開始。腳踏車的管必須<b>剛</b>（不能在騎行者的重壓下彎曲）而且<b>輕</b>，而它的直徑由車架的設計決定。</p>
      <p>對於直徑為 <i>D</i>、壁厚為 <i>t</i> 的薄壁管，彎曲剛性與 <i>E t</i> 成正比。所以剛性相等時，<i>E</i> 越小，壁就必須越厚，<i>t</i> ∝ 1/<i>E</i>，質量 ρπ<i>DtL</i> 隨 ρ/<i>E</i> 變化：最輕的管用的是 <i>E</i>/ρ 最高的材料，直接從圖上就能讀出來。</p>
      <p>以一根 ${M.TUBE.D} mm 長、${M.TUBE.L * 1000} mm 粗、鋼壁 ${M.TUBE.t0} mm 的管作為參照：</p>
      ${tbl(['material', "<i>E</i> (GPa)", "壁厚（mm）", "質量（g）"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>這三根管在相同載荷下彎曲的程度完全相同。鋁的壁厚是 ${f(AL_T.t, 2)} mm，但它的質量 ${f(AL_T.m * 1000, 0)} g 與鋼幾乎相同，正如它們相等的 <i>E</i>/ρ 所預示的。CFRP 管是 ${f(CF_T.m * 1000, 0)} g，輕了 ${r0(100 * (1 - CF_T.m / ST_T.m))}%。（實際中，鋁管會做得更粗，這對它們有利。）</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "三根剛性相同的管",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "成本、可得性與可持續性", sub: "選擇中的其餘因素",
    body: `
      <p class="lede">性質縮小了選擇的範圍；最終的決定還要權衡<b>成本</b>、<b>可得性</b>與<b>可持續性</b>。</p>
      <p>依每千克算，CFRP 的價格約是鋼的 ${CF_T.cost} 倍，<b>隱含能量</b>（開採與加工它所用的能量）是鋼的 ${r0(CF_T.ee / ST_T.ee)} 倍。但設計用的是管，不是千克。乘上每根管的質量（粗略的典型值）：</p>
      ${tbl(['tube', "質量（g）", "內含能（MJ）", "價格（$）"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>輕的 CFRP 管現在耗的能量比鋁少，但仍然比鋼多，而且價格依然高得多。城市腳踏車可能選鋼；競賽腳踏車則選 CFRP。</p>
      <ul>
        <li><b>成本</b>：原物料加上加工；一種便宜但難以成形的材料，最終可能花費更多。</li>
        <li><b>可得性</b>：坯料的形態與尺寸、由少數幾個國家供應（有些金屬是關鍵原物料）、交貨週期、最小訂貨量。</li>
        <li><b>可持續性</b>：隱含能量與碳、是否可再生或可回收（鋼與鋁回收得很好；熱固性塑膠與 CFRP 幾乎不能）、毒性，以及產品的壽命。</li>
        <li><b>美觀與文化</b>：它看起來、摸起來如何，被人如何看待；使用者信任什麼。</li>
      </ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "每千克與每根管",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "一個圓環從一個類別移到下一個。", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "熱塑性塑膠：長鏈靠微弱的力相連。受熱時它們相互滑過，試樣變軟下垂。", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "熱固性塑膠：同樣的鏈，但有交聯。受熱時它們幾乎不動。", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "交聯：樹脂固化時形成的強共價鍵。它們是熱固性塑膠不能重新熔化的原因。", facts: () => [] },
  hotplate: { text: "兩個試樣下面都有加熱板。", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "鎳鈦諾彈簧：冷態下變形，加熱超過相變點後恢復它被訓練過的形狀。", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "一個載荷壓縮冷的彈簧。", facts: () => [] },
  heater: { text: "彈簧下面有一個加熱器。", facts: () => [] },
  thermo: { text: "熱致變色瓷磚：它的顏料隨升溫而變色。", facts: () => [] },
  compcyl: { text: `一個直徑 ${C.d} mm 的混凝土圓柱體，受壓。`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["壓碎於", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "試驗機的鋼壓板。", facts: () => [] },
  tensbar: { text: `一根相同截面的混凝土桿，受拉。它在十分之一的載荷下就開裂。`, facts: () => [["斷裂於", `${f(C.Ft, 1)} kN`], ["抗拉強度", `${C.tens} MPa`]] },
  loads: { text: "載荷：推圓柱體，拉桿。", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "秤上的一塊鋁塊。", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}：它的應力-應變線的斜率為 E = ${E} GPa。`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "一個剛性支座，固定住各桿的左端。", facts: () => [] },
  ductile: { text: "延性金屬（示意）：降服、加工硬化、頸縮、斷裂。", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["抗拉強度", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "曲線下的面積：單位體積吸收的能量。", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "脆性陶瓷：一條直線，直至斷裂。", facts: () => [["斷裂於", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "維氏硬度試驗：壓入一個金剛石角錐；壓痕的對角線給出硬度。", facts: () => [] },
  hot: { text: "一個熱塊，加熱每根桿的一端。", facts: () => [] },
  fronts: { text: "熱量沿每根桿傳到了多遠，大約是 2√（αt）。", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `一根 ${n} 桿，長 200 mm。`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "每個材料族是一個氣泡，覆蓋它的密度與模量的範圍。", facts: () => [] },
  beats: { text: "導線上方的氣泡：單位重量的剛性更高。", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["勝過 E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "導線 E/ρ = c，在對數座標上斜率為 1。", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "每根管兩端下面的支撐。", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "每根管中部的同一載荷；每根彎曲的量相同（放大後繪製）。", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `一根 ${T.n} 管，粗 ${M.TUBE.D} mm。`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "每根管的質量。", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "每千克的隱含能量與價格（粗略的典型值）。", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg,$${f(T.cost, 1)}/kg`]) },
  pertube: { text: "每根管：每千克的值乘以這根管的質量。", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ,$${f(T.price, 2)}`]) },
};

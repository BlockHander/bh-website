// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = "CO<sub>2</sub>", H2O = "H<sub>2</sub>O", O2 = "O<sub>2</sub>";
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: "第 11 章", title: "燃料的能量", sub: "燃燒、儲存與轉化化學能",
    body: `
      <p class="lede">燃料是一種在反應（通常是與氧氣反應）時釋放有用能量的物質。世界上大部分能量仍然來自燃燒碳化合物。</p>
      <p>在圖中，天然氣的主要成分甲烷在燃燒。氧氣充足時，每個碳原子都變成二氧化碳，每莫耳甲烷釋放 ${f(-CH4.dHc, 0)} kJ。氧氣太少時，有些碳停留在一氧化碳階段，放出的能量更少。</p>
      <p>本章面向 IB Chemistry，講述完全燃燒與不完全燃燒、化石燃料、如何用比能量與能量密度比較燃料、它們釋放的二氧化碳、由光合作用製成的生物燃料，以及燃料電池，它把燃料的能量變成電而無需燃燒。</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "甲烷燃燒",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "完全燃燒與不完全燃燒", sub: "碳最終去了哪裡",
    body: `
      <p class="lede">燃燒是燃料與氧氣的放熱反應。當碳化合物在充足的氧氣中燃燒時，燃燒是<b>完全</b>的：產物是二氧化碳與水。</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>氧氣供應有限時，燃燒是<b>不完全</b>的。氫仍然變成水，但有些碳以一氧化碳 CO 的形式留下，或以碳 C 本身的形式留下，表現為煙炱：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>不完全燃燒每莫耳燃料釋放的能量更少，因為碳沒有被完全氧化。<b>例子。</b>CO 繼續燃燒成 CO<sub>2</sub>,ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>，所以停在 CO 階段就少放出這麼多：</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>這佔能量的 ${f(100 * M.Q_CO / -CH4.dHc, 0)}%。停在煙炱階段（C 燃燒的 ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>）則只剩 ${f(M.Q_SOOT, 0)} kJ。</p>
      <p>產物也很重要。一氧化碳有毒：它與血紅素的結合比氧氣更強，減少了血液的氧氣供應。它無色無味。煙炱顆粒損害肺部並把表面燻黑。兩者都表明火焰需要更多空氣。</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "氧氣充足與氧氣不足",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "需要多少氧氣", sub: "配平燃燒方程式",
    body: `
      <p class="lede">要配平燃燒方程式，先配平碳，再配平氫，最後配平氧，因為 O<sub>2</sub> 是單獨出現的。O<sub>2</sub> 的係數可以是分數，也可以把整個方程式加倍。</p>
      <p><b>例子。</b>辛烷 C<sub>8</sub>H<sub>18</sub>，汽油的一個模型。八個碳給出 8CO<sub>2</sub>；十八個氫給出 9H<sub>2</sub>O。產物含有 16 + 9 = 25 個氧原子，所以需要 12½ O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>圖遵循一個供氧有限的火焰的簡單模型：氧先給氫，然後把碳變成 CO，最後才把 CO 變成 CO<sub>2</sub>。每莫耳辛烷的 O<sub>2</sub> 低於 ${M.OCT_CO} mol 時，有些碳以煙炱形式留下；在 ${M.OCT_CO} 與 ${M.OXY.hi} 之間，CO 與 CO<sub>2</sub> 分攤碳；到 ${M.OXY.hi} 時，燃燒是完全的。</p>
      <p>真實的火焰會同時產生這三種產物，但趨勢是一樣的：氧氣越少，CO 與煙炱越多。這就是發動機與加熱器被調節為用過量空氣燃燒的原因。</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "產物與供氧量的關係",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "化石燃料", sub: "煤、原油與天然氣",
    body: `
      <p class="lede">煤、原油與天然氣是<b>化石燃料</b>：數百萬年前被埋藏的生物遺骸，在沒有空氣的情況下經熱與壓力而變化。它們儲存著光合作用很久以前從陽光中捕獲的能量。</p>
      <ul><li><b>煤</b>由沼澤中的陸生植物形成。它主要是碳，還含有一些氫、氧、硫與氮。</li>
      <li><b>原油</b>由海洋浮游生物形成。它是類的混合物，經分餾分離成汽油、煤油與柴油等燃料。</li>
      <li><b>天然氣</b>的形成方式與石油相同，常與石油共存。它主要是甲烷。</li></ul>
      <p>它們是<b>不可再生</b>的：形成的速度遠比我們使用的速度慢。它們的優點是比能量高、易於運輸（石油、天然氣）以及已有基礎設施。它們的缺點是釋放的 CO<sub>2</sub>，污染物（如煤中的硫產生的 SO<sub>2</sub>與不完全燃燒產生的 CO），以及開採造成的破壞。</p>
      <p>氫原子與碳原子之比從煤到石油再到天然氣依次升高。這樣更多的能量來自生成水而不是 CO<sub>2</sub>，這就是為什麼每兆焦耳天然氣釋放的二氧化碳最少（見後面幾頁）。</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "三種化石燃料",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "比能量與能量密度", sub: "每千克與每升",
    body: `
      <p class="lede">有兩個數可以比較燃料。<b>比能量</b>是單位質量釋放的能量；<b>能量密度</b>是單位體積釋放的能量。</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>例子。</b>辛烷：ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>,<i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>，密度 ${OCT.rho} g cm<sup>−3</sup>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>燃料</th><th></th><th>ΔH<sub>c</sub>(kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>氫的比能量遠高於其他燃料，為 ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>，但即使在 −253 °C 液化，它也非常輕（${H2.rho} g cm<sup>−3</sup>），能量密度只有 ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>，不到辛烷的三分之一。這裡的甲烷依液化天然氣計算；作為氣體，兩者每升的數值都會低幾百倍。</p>
      <p>在質量代價高昂的地方，如飛機與火箭，比能量很重要；在空間有限的地方，如汽車油箱，能量密度很重要。乙醇與甲醇本身已含有氧，所以每克釋放的能量比類少。</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "每千克對每升",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "二氧化碳與氣候", sub: "每種燃料中的碳都有去處",
    body: `
      <p class="lede">完全燃燒的燃料中的每個碳原子都變成一個 CO<sub>2</sub> 分子。燃燒化石燃料，在幾十年內把埋藏了數百萬年的碳送回大氣。</p>
      <p><b>例子。</b>燃燒 1.00 kg 甲烷：</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>所以每千克甲烷產生 ${f(CO2KG, 2)} kg CO<sub>2</sub>：比它自己的質量還多，因為氧來自空氣。一升辛烷（${f(OCT_L, 2)} mol）產生 ${f(OCT_CO2, 2)} kg。</p>
      <p>要公平地比較燃料，就要除以釋放的能量。圖中顯示每兆焦耳的 CO<sub>2</sub> 克數：煤（依碳計）為 ${f(M.co2PerMJ('c'), 0)}，石油（依辛烷計）為 ${f(M.co2PerMJ('oct'), 0)}，天然氣（甲烷）為 ${f(M.co2PerMJ('ch4'), 0)}。每個碳對應的氫越多，單位能量產生的 CO<sub>2</sub> 就越少。</p>
      <p>CO<sub>2</sub> 是一種溫室氣體：它吸收地球表面發射的紅外輻射。它的濃度已從工業化之前的約 ${M.CO2_PRE} ppm 上升到 ${f(M.CO2_2023, 0)} ppm（2023 年），主要來自燃燒化石燃料，多出來的吸收正使氣候變暖。天然氣井與管道洩漏釋放的甲烷，依每個分子計，是比 CO<sub>2</sub> 更強的溫室氣體。</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "每兆焦耳產生的二氧化碳",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "生物燃料", sub: "來自今年陽光的燃料",
    body: `
      <p class="lede"><b>生物燃料</b>由生物質製成，如作物、木材或廢物。它的能量透過光合作用來自陽光，是近期的，而不是數百萬年前的。</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>葉綠素吸收光；能量儲存在葡萄糖中。然後酵母在無氧條件下把葡萄糖發酵成乙醇：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>在圖中追蹤碳。六個 CO<sub>2</sub> 分子進入一個葡萄糖；發酵放回兩個，燃燒兩個乙醇分子放回四個。原則上這種燃料是<b>碳中與</b>的：它歸還植物所取走的。</p>
      <p>實際上，種植、收獲、施肥、發酵與蒸餾都要消耗能量，通常來自化石燃料，所以節省的要少一些。生物燃料作物還與糧食作物爭奪土地與水。生物柴油與沼氣（來自腐爛廢物的甲烷）是另外的生物燃料。乙醇的比能量 ${f(M.specE('eth'))} MJ kg<sup>−1</sup> 低於汽油，所以常與汽油混合使用。</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "碳從空氣來，又回到空氣",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "燃料電池", sub: "不用火焰，從燃料中獲得電",
    body: `
      <p class="lede"><b>燃料電池</b>把燃料的化學能直接轉化為電能。燃料與氧化劑被連續供應，並在不同的電極上反應，所以它們從不燃燒。</p>
      <p>在帶有酸性電解質（質子交換膜）的氫燃料電池中，氫在<b>陽極</b>（負極）被氧化，氧在<b>陰極</b>（正極）被還原：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>電子經外電路流動，在燈中做功；H<sup>+</sup> 離子穿過膜。若電解質為鹼性，則由 OH<sup>−</sup> 離子傳遞電荷：H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> 與 O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>。</p>
      <p>唯一的產物是水：每千克氫產生 ${f(M.H2O_PER_KG_H2, 2)} kg。燃料電池比在發動機中燃燒燃料更高效，後者把大部分能量變成了廢熱。但大多數氫仍然由天然氣製得，而且它很難儲存，從它的能量密度可以看出。</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "氫燃料電池",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "甲醇燃料電池", sub: "一種液體燃料，每個分子 6 個電子",
    body: `
      <p class="lede">直接甲醇燃料電池使用液體燃料，比氫更容易儲存與攜帶。甲醇在陽極與水反應：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>寫陽極半反應式時，先配平碳，加水配平氧，加 H<sup>+</sup> 配平氫，然後加電子配平電荷。碳的氧化態從甲醇中的 −2 變為 CO<sub>2</sub> 中的 +4：每個分子 6 個電子，而每個 H<sub>2</sub> 是 2 個。</p>
      <p><b>例子。</b>1.00 mol 甲醇使 ${M.E_PER.meoh} mol 電子通過電路，電量為 ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C。</p>
      <p>與氫電池不同，甲醇電池會放出 CO<sub>2</sub>。它的總反應與燃燒甲醇相同，所以每莫耳最多釋放 ${f(-MEOH.dHc, 0)} kJ，並且在電池中其中大部分以電能而不是熱的形式釋放。</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "一個甲醇燃料電池",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "一個甲烷分子與兩個氧分子：它們的鍵斷開，原子重新結合成二氧化碳與兩個水分子。", facts: () => [['ΔH', `每 mol CH₄ ${f(CH4.dHc, 0)} kJ`], ["碳最終變成", 'CO₂']] },
  incomplete: { text: "兩個甲烷分子與只有三個氧分子：碳停在一氧化碳階段。", facts: () => [['released', `每 mol CH₄ ${f(M.Q_CO, 0)} kJ`], ["碳最終變成", 'CO']] },
  heatOut: { text: "放出的能量，依每燃燒一莫耳甲烷畫出：不完全燃燒時更短。", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["變成 CO", `${f(M.Q_CO, 0)} kJ`], ["變成煙炱", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "每莫耳辛烷作為煙炱殘留的碳的莫耳數：在 4½ mol O₂ 時全部 8 個，從 8½ 起為零。", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "一氧化碳的莫耳數：在供給 8½ mol O₂ 時達到峰值 8。", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "二氧化碳的莫耳數：從 8½ mol O₂ 時開始上升，到 12½ 時達到 8，即完全燃燒。", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "每莫耳辛烷的供氧量，從 4½ 掃到 12½ 再回來。", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C、CO、CO₂", `${f(M.soot(x0(s)), 1)}、${f(M.co(x0(s)), 1)}、${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "煤：由沼澤中被埋藏的植物形成；主要是碳。", facts: () => [["依……計算", "碳，ΔHc −394 kJ/mol"], ["比能量", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "原油：來自海洋浮游生物的類的混合物，經分餾分離。", facts: () => [["依……計算", "辛烷，C₈H₁₈"], ["比能量", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "天然氣：主要是甲烷，常與石油共存。", facts: () => [["依……計算", "甲烷，CH₄"], ["比能量", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "每兆焦耳熱量釋放的 CO₂ 克數：一莫耳燃料中的碳 × 44.01 g，除以它釋放的能量。", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "五種燃料，依比能量（橫向）與能量密度（縱向）定位，均為液態。", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg,${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "一條經過原點與該燃料的直線：它的斜率是該燃料的密度，因為 MJ/L = MJ/kg × kg/L。", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "標記當前所在的燃料。", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["比能量", `${f(M.specE(k))} MJ/kg`], ["能量密度", `${f(M.densE(k))} MJ/L(${FU[k].as})`]]; } },
  plant: { text: "光合作用：光能儲存在由 CO₂ 與水製成的葡萄糖中。", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "酵母的發酵，無氧：葡萄糖變成乙醇，把六個碳中的兩個以 CO₂ 的形式放出。", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "燃燒乙醇，把另外四個碳以 CO₂ 的形式放回。", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "六個碳原子，沿循環追蹤。紅色的氧表示碳在 CO₂ 中的時刻。", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["吸收，再釋放", '6, 2 + 4']] },
  h2Cell: { text: "一個氫燃料電池：膜兩側各有一個電極。", facts: () => [["陽極（−）", "H₂ → 2H⁺ + 2e⁻"], ["陰極（+）", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "一個直接甲醇燃料電池：甲醇與水從陽極進入，CO₂ 排出。", facts: () => [["陽極（−）", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["陰極（+）", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "陽極釋放的電子沿外電路流動，點亮燈，到達陰極。", facts: () => [["每個 H₂", `${M.E_PER.h2} e⁻`], ["每個 CH₃OH", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "電解質：它把 H⁺ 離子從陽極送到陰極，並阻擋電子，電子必須繞電路走。", facts: () => [['carries', "H⁺（酸性），或反方向的 OH⁻（鹼性）"]] },
  fuelIn: { text: "燃料持續地送到陽極，氧氣持續地送到陰極，只要電池在運行。", facts: () => [] },
  products: { text: "水從陰極離開；甲醇電池還在陽極放出 CO₂。", facts: () => [["每 kg H₂ 產生的水", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};

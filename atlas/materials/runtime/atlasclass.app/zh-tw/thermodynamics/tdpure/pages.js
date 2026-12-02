// The chapter, page by page (engineering thermodynamics, chapter 2: pure substances): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js (and through
// it from props.js's IAPWS-95 steam data).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.ATM, Q = M.Q2;

export const PAGES = [
  {
    kicker: "第2章", title: "純物質", sub: "水、蒸汽與性質表",
    body: `
      <p class="lede">世界上大部分的電力都來自煮沸水:燃煤、燃氣、核能與太陽熱能電廠,全都是靠蒸汽推動渦輪機。要設計其中任何一種,你都必須知道水在它所經過的每一種狀態(液態、沸騰與蒸氣)下的性質。</p>
      <p><b>純物質</b>的化學組成處處相同:水、氮、氦、二氧化碳。液態水與蒸汽的混合物仍是純物質,空氣也是,只要它維持氣態而且組成不變。</p>
      <p>在圓筒中,${M.HEAT.T1} °C 的水在一個把壓力維持在 1 atm 的活塞下被加熱。它升溫,在 ${f(A.T, 2)} °C 開始沸騰,完全變成蒸氣,然後繼續加熱,成為過熱蒸汽,直到 ${M.HEAT.T5} °C。在圖上,它的狀態沿著圓頂的左緣上升,在單一溫度下橫越圓頂,再從右側離開。</p>
      <p>本章要學的,就是如何閱讀這張圖與它背後的表:相、飽和、蒸氣圓頂、乾度,以及什麼時候可以把氣體當成理想氣體。</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "水在 1 atm 下被加熱",
  },
  {
    kicker: '2.1', title: "定壓下的相變", sub: "水在 1 atm 下的五種狀態",
    body: `
      <p class="lede">跟著圓筒中的水經過五種狀態,全部在 101.325 kPa:</p>
      <ol><li><b>壓縮(過冷)液體</b>,${M.HEAT.T1} °C。還不會沸騰。加熱使它的溫度升高,體積幾乎不變:<i>v</i> = ${f(M.V20, 6)} m³/kg。</li>
      <li><b>飽和液體</b>,${f(A.T, 2)} °C。即將沸騰:再多一點熱就會開始使它汽化。</li>
      <li><b>飽和液汽混合物。</b>沸騰中。溫度維持在 ${f(A.T, 2)} °C,熱則用來把液體變成蒸氣,體積大幅增加。</li>
      <li><b>飽和蒸氣</b>,${f(A.T, 2)} °C。最後一滴剛剛汽化:<i>v</i> = ${f(A.vg, 4)} m³/kg,是液體體積的 ${f(M.EXPAND, 0)} 倍。只要移走任何熱,它就會開始凝結。</li>
      <li><b>過熱蒸氣</b>,${M.HEAT.T5} °C。不會凝結;加熱時它的溫度再度上升(<i>v</i> = ${f(M.HOT.v, 4)} m³/kg)。</li></ol>
      <p>在 1 atm 下使 1 kg 沸騰需要 ${f(M.HFG_ATM, 1)} kJ,這就是<b>汽化焓</b> <i>h</i><sub>fg</sub>(潛熱),將近是把它從 ${M.HEAT.T1} °C 加熱到沸點所需 ${f(M.WARM, 1)} kJ 的七倍(<i>h</i><sub>f</sub> 從 ${M.HF20} 上升到 ${A.hf} kJ/kg)。把它冷卻,同一條路徑倒著走:蒸汽在 ${f(A.T, 2)} °C 凝結,並把這些能量還回來。</p>
      <p>圖中的 <i>v</i> 用對數刻度。若改用線性刻度,整個液體區域會緊貼在左軸上,細得像一根頭髮。</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "沿同一條等壓線的五種狀態",
  },
  {
    kicker: '2.2', title: "飽和溫度與飽和壓力", sub: "水在哪裡沸騰",
    body: `
      <p class="lede">在給定的壓力下,純物質只在一個溫度沸騰,這就是它的<b>飽和溫度</b> <i>T</i><sub>sat</sub>。在給定的溫度下,它只在一個壓力沸騰,這就是它的<b>飽和壓力</b> <i>P</i><sub>sat</sub>。兩者由飽和曲線連結在一起。</p>
      <p>壓力降低,水就在較低的溫度沸騰;壓力升高,它就在較高的溫度沸騰:</p>
      <table class="data"><tr><th>地點</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(山上的壓力是標準大氣在 1609 m 與 8849 m 處的值;天氣會使它們有幾 kPa 的變動。)在丹佛煮義大利麵要花更久的時間,因為那裡的水溫無法超過約 ${f(M.PLACES[1].T, 0)} °C。壓力鍋則相反,壓力比大氣壓力高約 100 kPa,所以鍋裡的水可達 ${f(M.PLACES[3].T, 0)} °C。</p>
      <p>工程師是刻意利用同樣的物理。蒸汽電廠的冷凝器在幾 kPa 下運轉,所以蒸汽在 40 至 50 °C 就凝結,可以把熱排到河裡或冷卻塔。冰箱的蒸發器讓冷媒在低壓下運轉,使它在冰點以下就沸騰(第 7 章)。</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "飽和曲線",
  },
  {
    kicker: '2.3', title: "T–v 圖與蒸氣圓頂", sub: "水的所有狀態,畫在同一張圖上",
    body: `
      <p class="lede">在更高的壓力下重複加熱,並把飽和狀態連起來:飽和液體的狀態構成<b>圓頂</b>的左側,飽和蒸氣的狀態構成右側。</p>
      <ul><li>圓頂左側:<b>壓縮液體</b>。圓頂之內:<b>飽和液汽混合物</b>。圓頂右側:<b>過熱蒸氣</b>。</li>
      <li>每條<b>等壓線</b>都在它的飽和溫度下平直地穿過圓頂:${M.ISOBARS.map(b => `${b.name},在 ${f(b.Ts, 2)} °C`).join(', ')}。</li>
      <li>壓力越高,那段平直的部分越短。在圓頂頂端,它縮成一個點,就是<b>臨界點</b>:水為 ${M.CRIT.T} °C 與 ${f(M.CRIT.P / 1000, 3)} MPa。高於這個點就沒有明確的沸騰:液體平順地變成蒸氣,沒有平直的部分,相與相之間也沒有表面。</li></ul>
      <p>同樣的圓頂也出現在 <i>P</i>–<i>v</i> 圖上(以等溫線取代等壓線),以及第 6 章的 <i>T</i>–<i>s</i> 圖上。每種物質都有一個;冷媒就是依據它的圓頂位置來挑選的。</p>
      <p>低於三相點(水為 0.01 °C 與 0.6117 kPa)時,液體根本無法存在:冰直接變成蒸氣,就像霜在寒冷乾燥的日子不經融化就消失。</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "橫越圓頂的三條等壓線",
  },
  {
    kicker: '2.4', title: "乾度與性質表", sub: "混合物中有多少是蒸氣",
    body: `
      <p class="lede">在圓頂之內,溫度與壓力並不獨立(其中一個決定另一個),所以它們不能單獨決定狀態。多出來的性質是<b>乾度</b>,也就是蒸氣所占的質量分率:</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 是飽和液體,<i>x</i> = 1 是飽和蒸氣。混合物的任何比性質,都是兩個飽和值的質量加權平均,表中用下標 f(液體)與 g(蒸氣)來列出,fg 則表示兩者之差:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>整理後,<i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>:狀態位於從 <i>v</i><sub>f</sub> 到 <i>v</i><sub>g</sub> 的 <i>x</i> 比例處,這就是<b>槓桿定則</b>。</p>
      <p><b>例題。</b>一個剛性槽裝有 ${f(M.QUAL.m, 2)} kg 的水,壓力 200 kPa,乾度 ${f(M.QUAL.x, 2)}。表中給出 <i>T</i><sub>sat</sub> = ${Q.T} °C,<i>v</i><sub>f</sub> = ${Q.vf},<i>v</i><sub>g</sub> = ${Q.vg} m³/kg,<i>h</i><sub>f</sub> = ${Q.hf},<i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>反過來:${f(M.INV.m, 2)} kg 放在 ${f(M.INV.V, 3)} m³ 的槽中,壓力 200 kPa,<i>v</i> = ${f(M.INV_v, 4)} m³/kg,介於 <i>v</i><sub>f</sub> 與 <i>v</i><sub>g</sub> 之間,所以它是混合物,<i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}。</p>
      <p>在圓頂之外,<i>T</i> 與 <i>P</i> 一起決定狀態,<b>過熱</b>表列出每一組數值下的 <i>v</i>、<i>u</i>、<i>h</i>、<i>s</i>。當數值落在表列的兩項之間,就做線性內插。壓縮液體很少有詳細的表:使用相同溫度下的飽和液體值(<i>v</i> ≈ <i>v</i><sub>f@T</sub>,<i>u</i> ≈ <i>u</i><sub>f@T</sub>)。</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "混合物與它的槓桿",
  },
  {
    kicker: '2.5', title: "理想氣體與壓縮性", sub: "什麼時候 Pv = RT 就夠好",
    body: `
      <p class="lede">遠離圓頂、密度低時,氣體遵循<b>理想氣體狀態方程式</b>:</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) 是通用氣體常數,<i>M</i> 是莫耳質量,所以每種氣體都有自己的 <i>R</i>:空氣為 ${M.TIRE.R} kJ/(kg·K),水蒸氣為 ${f(M.R_WATER, 4)}。<i>P</i> 與 <i>T</i> 都是絕對值。</p>
      <p><b>例題。</b>一個汽車輪胎裝有 ${f(M.TIRE.V, 3)} m³ 的空氣,絕對壓力 ${M.TIRE.P} kPa,溫度 ${M.TIRE.T} °C:<i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg。</p>
      <p>真實氣體偏離理想的程度,以<b>壓縮性因子</b>來衡量:</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p>理想氣體的 <i>Z</i> = 1。室溫下的空氣,<i>Z</i> 與 1 只差極小的一點,因為它遠高於臨界溫度,又遠低於臨界壓力。電廠中的蒸汽就是另一回事了。</p>
      <p><b>例題。</b>蒸汽在 ${f(M.ZEX.P / 1000, 0)} MPa 與 ${M.ZEX.T} °C。理想氣體方程式給出 <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg。過熱表給出 ${f(M.ZEX_TABLE, 5)} m³/kg,所以理想氣體的值高了 ${f(100 * M.ZEX_ERR, 1)}%,<i>Z</i> = ${f(M.ZEX_Z, 3)}。</p>
      <p>原則:當氣體的壓力比它的臨界壓力小很多,或溫度遠高於臨界溫度(大約兩倍以上)時,就把它當成理想氣體。蒸汽與冷媒在靠近圓頂時,要使用表。</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "蒸汽有多理想?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "一公斤的水,壓力維持在 1 atm。熱只會改變它的溫度或相,不會同時改變兩者。", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["乾度 x", q.x.toFixed(2)]])]; } },
  piston: { text: "重物使水所受的壓力自始至終維持在 101.325 kPa。水膨脹時,活塞上升;以對數刻度畫出,因為蒸氣的體積約為液體的 1600 倍。", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "水在升溫、沸騰與過熱時有熱流入;在回程冷卻與凝結時有熱流出。", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "飽和液體線(左)與飽和蒸氣線(右)在臨界點相交。兩線之間,液體與蒸氣共存。", facts: () => [["臨界點", `${M.CRIT.T} °C,${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "水在 1 atm 下經過的每一種狀態:在液體區幾乎是鉛直的,橫越圓頂時是平的,在過熱區上升。", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "水目前的狀態。在圓頂之內,它的溫度由壓力決定,乾度則說明它走到圓頂的哪個位置。", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "飽和壓力對溫度的關係。在曲線上,液體與蒸氣共存;曲線上方的水是液體,下方是蒸氣。", facts: () => [["在 100 °C", `${f(M.psat(100), 1)} kPa`], ["在 120 °C", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "水在四個地方的沸點。氣壓隨高度下降,沸點也是。", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "一個壓力,以及水在該壓力下沸騰的溫度,由飽和曲線讀出。", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "T–v 圖上的蒸氣圓頂,v 用對數刻度。它的頂點就是臨界點。", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "定壓線。每一條都在自己的飽和溫度下平直地穿過圓頂;壓力升高時,平直的部分變短。", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "一個狀態沿著一條等壓線移動,從冷的液體,穿過圓頂,進入過熱蒸氣。", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "200 kPa 下剛性槽中的飽和液體與蒸氣。即使大部分質量是液體,液體也只占體積的一小部分。", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["液體占體積的比例", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "混合物的質量,分成液體與蒸氣。乾度就是蒸氣所占的比例。", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "混合物的 v 位在從 v_f 到 v_g 的連線上,走了 x 的比例。同樣的規則也適用於 u、h 與 s。", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "400 °C 蒸汽的壓縮性因子。在低壓時接近 1,當壓力接近臨界壓力時,遠低於這個值。", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "理想氣體在任何壓力下 Z = 1:它的分子不占空間,彼此也不吸引。", facts: () => [['Z', '1']] },
  zNow: { text: "所示壓力下的 Z:低於 1,表示蒸汽比理想氣體更稠密,因為它的分子互相吸引。", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};

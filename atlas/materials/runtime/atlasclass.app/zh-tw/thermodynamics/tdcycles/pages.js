// The chapter, page by page (engineering thermodynamics, chapter 7: power and refrigeration cycles): text on the left,
// and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AIR, O = M.OT_S, D = M.DI_S, K0 = M.K0;
const RK_CARNOT = 1 - (M.RK_T1 + K0) / (M.RK.T3 + K0);
const VC_CARNOT = 1 / ((M.VC_T3 + K0) / (M.VC_T1 + K0) - 1);
const OT_MEP = M.OT_W / (O[0].v - O[1].v);

export const PAGES = [
  {
    kicker: "第 7 章", title: "動力循環與制冷循環", sub: "驅動世界運轉的機器",
    body: `
      <p class="lede">世界上幾乎所有的電力,都來自讓工作流體走完一個循環:燃煤、核能與太陽熱能電廠用水與蒸汽,燃氣渦輪機用空氣與燃燒氣體。汽車引擎的每個汽缸每分鐘要走上數千次循環。冰箱與冷氣機則把循環倒過來運轉。</p>
      <p>前面各章已提供所有工具:性質表、各種裝置的熱力學第一定律,以及第二定律的限制。本章把它們組合起來,處理經典的<b>理想循環</b>。每個循環都是排除了不可逆性的模型,因此分析簡單,啟示也清楚:</p>
      <ul><li>活塞引擎的<b>奧圖</b>循環與<b>狄塞爾</b>循環;</li><li>燃氣渦輪機的<b>布雷頓</b>循環;</li><li>蒸汽發電廠的<b>朗肯</b>循環,畫在圖中;</li><li><b>蒸氣壓縮冷凍</b>循環。</li></ul>
      <p>對每一個循環,問題都一樣:輸入多少熱、輸出多少功,以及什麼決定效率。</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "一座蒸汽發電廠",
  },
  {
    kicker: '7.1', title: "奧圖循環", sub: "理想的火花點火引擎",
    body: `
      <p class="lede">真實的引擎在空氣中燃燒燃料並排出產物;<b>空氣標準假設</b>則以固定質量的空氣(視為理想氣體)取代它,讓空氣走完一個由內部可逆過程組成的封閉循環,並把燃燒當成輸入的熱,排氣當成輸出的熱。這裡比熱取常數,採用室溫值(<i>c</i><sub>v</sub> = ${A.cv},<i>k</i> = ${A.k})。</p>
      <p>在汽油引擎中,火花點燃得非常快,所以熱幾乎是在定容下輸入。<b>奧圖循環</b>:</p>
      <ol><li><b>1→2</b> 等熵壓縮;</li><li><b>2→3</b> 定容輸入熱;</li><li><b>3→4</b> 等熵膨脹,也就是動力衝程;</li><li><b>4→1</b> 定容排出熱。</li></ol>
      <p>它的效率只取決於<b>壓縮比</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>例題。</b><i>r</i> = ${M.OT.r},壓縮開始時空氣為 ${M.OT.P1} kPa、${M.OT.T1} K,加入 ${M.OT.qin} kJ/kg 的熱。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>與 1 − 1/${M.OT.r}<sup>0.4</sup> 的預測相符。峰值壓力為 ${f(O[2].P / 1000, 2)} MPa。<b>平均有效壓力</b>是指在一個衝程中能做出相同功的穩定壓力,為 <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa。</p>
      <p><i>r</i> 越高,效率越高,但燃料與空氣的混合物會在火花之前自行著火(<b>爆震</b>),所以汽油引擎只能維持在大約 8 至 12。</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "奧圖循環",
  },
  {
    kicker: '7.2', title: "狄塞爾循環", sub: "壓縮點火",
    body: `
      <p class="lede">柴油引擎只壓縮空氣,壓得夠熱,使衝程頂端噴入的燃料自行著火。燃料在活塞開始下行時燃燒,所以在理想的<b>狄塞爾循環</b>中,熱是在<b>定壓</b>下輸入;其餘三段與奧圖循環相同。</p>
      <p>用<b>截止比</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub> 表示燃料燃燒時活塞移動了多遠:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>最後一個因子永遠大於 1,所以在相同的 <i>r</i> 下,狄塞爾循環的效率比奧圖循環低。但因為不必擔心爆震,柴油引擎的 <i>r</i> 可達 12 至 24,最後反而效率更高。</p>
      <p><b>例題。</b><i>r</i> = ${M.DI.r},<i>r</i><sub>c</sub> = ${M.DI.rc},起始為 ${M.DI.P1} kPa、${M.DI.T1} K。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>公式給出相同的 ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}%。頂端的壓力為 ${f(D[1].P / 1000, 2)} MPa,在燃料燃燒期間維持不變。</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "狄塞爾循環",
  },
  {
    kicker: '7.3', title: "布雷頓循環", sub: "燃氣渦輪機與噴射引擎",
    body: `
      <p class="lede">燃氣渦輪機是穩定流動的機器:壓縮機壓縮空氣,燃料在燃燒室中於其內燃燒,熱氣體通過渦輪機膨脹,渦輪機既驅動壓縮機,也透過同一根軸驅動發電機或螺旋槳。把這個開放迴路當成封閉迴路來建模,就得到理想的<b>布雷頓循環</b>:</p>
      <ol><li><b>1→2</b> 等熵壓縮;</li><li><b>2→3</b> 定壓輸入熱;</li><li><b>3→4</b> 等熵膨脹;</li><li><b>4→1</b> 定壓排出熱。</li></ol>
      <p>用<b>壓力比</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub> 表示:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>例題。</b><i>r</i><sub>p</sub> = ${M.BR.rp},進入的空氣為 ${M.BR.T1} K,渦輪機入口為 ${M.BR.T3} K。每個裝置都是第 4 章的穩定流動裝置,<i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>空氣流量為 ${M.BR.m} kg/s 時,電廠輸出 ${f(M.BR_POWER, 2)} MW。請注意<b>回功比</b> <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%:渦輪機產生的功,有將近一半直接回到壓縮機。蒸汽電廠的泵只需要極小的一部分。這就是為什麼燃氣渦輪機需要非常高效率的壓縮機與渦輪機,也是在這些裝置出現之前它不實用的原因。</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "燃氣渦輪機",
  },
  {
    kicker: '7.4', title: "朗肯循環", sub: "理想的蒸汽發電廠",
    body: `
      <p class="lede">蒸汽電廠把液態水泵送到高壓,使它沸騰並過熱,讓蒸汽通過渦輪機膨脹,再凝結回液體。泵送液體幾乎不需要功,這是蒸氣循環的一大優點。理想的<b>朗肯循環</b>:</p>
      <ol><li><b>1→2</b> 等熵泵送;</li><li><b>2→3</b> 在鍋爐中定壓輸入熱;</li><li><b>3→4</b> 在渦輪機中等熵膨脹;</li><li><b>4→1</b> 在冷凝器中定壓排出熱。</li></ol>
      <p><b>例題。</b>蒸汽以 ${M.RK.PH / 1000} MPa、${M.RK.T3} °C 進入渦輪機;冷凝器為 ${M.RK.PL} kPa。由表查得:<i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)},<i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg,<i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K)。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>在 ${M.RK.m} kg/s 下,這就是 ${f(M.RK_POWER, 1)} MW。在相同最高與最低溫度之間的卡諾引擎可達 ${f(100 * RK_CARNOT, 1)}%:大部分熱是在水溫遠低於 ${M.RK.T3} °C 時輸入的。</p>
      <p>真實電廠以<b>降低冷凝器壓力</b>、<b>提高鍋爐壓力與過熱溫度</b>、在渦輪機中途<b>再熱</b>蒸汽,以及<b>再生</b>(用從渦輪機抽出的蒸汽預熱給水)來提高效率。出口乾度也很重要:低於約 90% 時,水滴會侵蝕渦輪機最後幾級的葉片。</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "朗肯循環",
  },
  {
    kicker: '7.5', title: "蒸氣壓縮冷凍", sub: "每台冰箱裡的循環",
    body: `
      <p class="lede">把蒸氣動力循環反過來,再用便宜的閥取代渦輪機,就得到<b>理想蒸氣壓縮冷凍循環</b>,幾乎每台冰箱、冷氣機與熱泵裡都是這個循環:</p>
      <ol><li><b>1→2</b> 飽和蒸氣被等熵壓縮,離開時成為過熱蒸氣;</li><li><b>2→3</b> 它在定壓下凝結,把熱排到室內;</li><li><b>3→4</b> 液體通過膨脹閥被<b>節流</b>,<i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>,降成低溫的液汽混合物;</li><li><b>4→1</b> 它在定壓下蒸發,從冷空間吸熱。</li></ol>
      <p><b>例題。</b>R-134a 在 ${M.VC.PL / 1000} 與 ${M.VC.PH / 1000} MPa 之間,流率 ${M.VC.m} kg/s。由 R-134a 表查得:<i>h</i><sub>1</sub> = ${M.VC.PL / 1000} MPa 下的 <i>h</i><sub>g</sub> = ${M.VC_H1} kJ/kg;在 ${M.VC.PH / 1000} MPa 且 <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub> 時,<i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg;<i>h</i><sub>3</sub> = ${M.VC.PH / 1000} MPa 下的 <i>h</i><sub>f</sub> = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>在冷媒本身的溫度 ${f(M.VC_T1, 1)} °C 與 ${f(M.VC_T3, 1)} °C 之間運作的可逆冰箱,可達 ${f(VC_CARNOT, 2)}。理想循環輸給卡諾循環,原因就在節流與離開壓縮機的過熱蒸氣;節流之所以保留,是因為回收那一點功所需的渦輪機,成本遠高於它省下的。</p>
      <p>這裡的焓採用 IIR 參考狀態(0 °C 飽和液體的 <i>h</i> = 200 kJ/kg)。採用其他參考狀態的表,每個 <i>h</i> 都平移同一個常數,所以上面的每個差值都不變。</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "冰箱的循環",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "一公斤空氣,代表燃料與空氣的混合物以及排氣:空氣標準模型。", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "活塞在下死點(體積最大)與上死點(體積最小)之間移動。", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "輸入的熱代表燃燒;排出的熱代表排氣。", facts: s => [['now', ['compressing', "輸入的熱", 'expanding', "排熱"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "P–v 圖上迴圈所圍的面積,就是每個循環的淨功。", facts: () => extra.work },
  [`${key}Now`]: { text: "目前的狀態,沿順時針方向前進。", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K,${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "奧圖循環:壓縮、定容輸入熱、膨脹、定容排出熱。", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "狄塞爾循環:與奧圖循環相似,但熱是在定壓下輸入。", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "軸流式壓縮機,把壓力提高到十倍。理想情況下為等熵。", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "燃料在壓縮後的空氣中,幾乎在定壓下燃燒。", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "熱氣體通過渦輪機膨脹,回到大氣壓力。", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "一根軸:渦輪機驅動壓縮機,剩下的驅動發電機。", facts: () => [["回功比", `${f(100 * M.BR_BWR, 1)}%`], ["淨功率", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "空氣被吸入、壓縮、加熱,然後排出。理想循環以定壓排熱把迴路封閉起來。", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "渦輪機功、壓縮機功(從渦輪機取回),以及剩下的淨功。", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "把蒸汽發電廠畫成一個迴路:同一批水不斷循環。", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["淨功率", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "鍋爐把壓縮後的液體加熱、使它沸騰,並使蒸汽過熱,全程在 3 MPa 下進行。", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["沸點", `${M.RK_TB} °C`]] },
  rturbine: { text: "渦輪機使蒸汽膨脹到冷凝器的壓力,理想情況下熵不變。", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["出口乾度", f(M.RK_X4, 4)]] },
  condenser: { text: "冷凝器把濕的排氣變回液體,並把熱排給冷卻水。", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "泵把液體提高到鍋爐壓力。液體的體積小,所以這很省功。", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "鍋爐輸入熱,渦輪機輸出功,冷凝器排出熱,泵輸入一點功。", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "水的 T–s 圖,溫度以克耳文(kelvin)表示。", facts: () => [["臨界點", "647.1 K"]] },
  rcycle: { text: "T–s 圖上的理想朗肯循環。泵的那一段太短,看不見;加熱沿著液體線,沸騰橫越圓頂區,過熱沿著 3 MPa 等壓線上升,渦輪機則筆直向下。", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["卡諾循環,相同的 T 範圍", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "水目前的狀態,繞循環一圈。", facts: () => [['loop', "泵 → 鍋爐 → 渦輪機 → 冷凝器"]] },
  vloop: { text: "R-134a 在四個元件中循環流動。", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "壓縮機吸入飽和蒸氣,並以冷凝器的壓力送出過熱蒸氣。", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "冷凝器盤管通常在冰箱背面,把熱排到廚房。", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "膨脹閥或毛細管:是一種節流,所以焓不變,而壓力與溫度下降。", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["之後的乾度", f(M.VC_X4, 3)]] },
  vevap: { text: "蒸發器位於冷空間內:冷媒沸騰並吸收熱。", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "移除的熱加上壓縮機功率,等於排出的熱。", facts: () => [['COP_R', f(M.VC_COP, 2)], ["卡諾極限", f(VC_CARNOT, 2)]] },
};

// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "第 5 章", title: "第二定律", sub: "熱機、冰箱與卡諾",
    body: `
      <p class="lede">第一定律說能量守恆。它並沒有說過程朝哪個方向進行。一杯熱咖啡在房間裡會變涼,卻不會自己再熱起來,雖然那樣同樣符合能量守恆。<b>熱力學第二定律</b>說明了過程的方向,以及任何過程最多能給出多少有用的功。</p>
      <p>它最尖銳的推論與熱機有關。發電廠的爐子供應 ${M.ENG.QH} MW 的熱,其中 ${M.ENG.W} MW 以功的形式輸出;其餘 ${M.ENG_QL} MW 必須排到河裡或空氣中。不論設計得多巧妙,都不可能完全不排熱:第二定律使低溫熱庫與高溫熱庫同樣不可或缺。</p>
      <p>本章陳述熱機與冰箱的第二定律,把可逆過程與真實過程區分開來,並找出性能的絕對極限:卡諾效率,它只取決於兩個溫度。</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "熱機",
  },
  {
    kicker: '5.1', title: "熱機與克耳文–普朗克敘述", sub: "沒有任何循環能把它的熱全部轉變成功",
    body: `
      <p class="lede"><b>熱能庫</b>是一個大到從它取熱或對它加熱都不會改變其溫度的物體:大氣、湖泊、維持在固定溫度的爐子。<b>熱機</b>是在兩個熱庫之間循環運轉的裝置:</p>
      <ol><li>它從溫度為 <i>T</i><sub>H</sub> 的高溫熱源接受熱 <i>Q</i><sub>H</sub>;</li><li>它把其中一部分變成功 <i>W</i><sub>net,out</sub>;</li><li>它把其餘的 <i>Q</i><sub>L</sub> 排到溫度為 <i>T</i><sub>L</sub> 的低溫熱沉;</li><li>然後重複。</li></ol>
      <p>經過一個循環,Δ<i>U</i> = 0,所以 <i>W</i><sub>net,out</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>。<b>熱效率</b>是變成功的那一部分熱所占的比例:</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>例題。</b>這座發電廠:η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%,它排出 <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW。</p>
      <p>熱機能不能什麼都不排?第二定律的<b>克耳文–普朗克敘述</b>說不能:<i>任何在循環中運轉的裝置,不可能只從單一熱庫接受熱,而產生淨功。</i>每一部熱機都必須把熱排到較低溫度的熱沉,所以沒有熱機的 η = 100%。</p>
      <p>這是實驗事實:從來沒有人造出違反它的裝置,每一次嘗試,也就是<b>第二類永動機</b>,最後都發現藏著一個隱藏的熱沉或隱藏的錯誤。</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "可能與不可能的熱機",
  },
  {
    kicker: '5.2', title: "冰箱、熱泵與克勞修斯敘述", sub: "把熱往高處送需要功",
    body: `
      <p class="lede">熱會自己從熱處流向冷處。要把它往另一個方向移動,需要裝置與功。<b>冰箱</b>利用功 <i>W</i><sub>net,in</sub> 從低溫空間移出熱 <i>Q</i><sub>L</sub>,並把 <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>net,in</sub> 排到較溫暖的周圍。<b>熱泵</b>是同一部機器,只是目標不同:把 <i>Q</i><sub>H</sub> 送出,使房子變暖。</p>
      <p>它們的性能用<b>性能係數</b>表示,也就是你想要的,除以你所付出的:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>與效率不同,COP 可以(而且通常)大於 1。</p>
      <p><b>例題。</b>一台冰箱以 ${M.FR.QL} W 的速率從食物間移出熱,同時消耗 ${M.FR.W} W 的電功率。COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)},它向廚房排出 ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W。若把同一部機器當成熱泵運轉,COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}。</p>
      <p>第二定律的<b>克勞修斯敘述</b>:<i>不可能製造出一個在循環中運轉、除了把熱從低溫物體傳到高溫物體之外不產生任何其他效果的裝置。</i>冰箱需要它的壓縮機。這兩種敘述是等價的:違反其中一種的裝置,可以與一般的熱機或冰箱組合起來,違反另一種。</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "冰箱",
  },
  {
    kicker: '5.3', title: "可逆過程與不可逆過程", sub: "沒有任何真實過程能達到的理想",
    body: `
      <p class="lede"><b>可逆過程</b>可以倒著進行,使系統與它的周圍都恰好回到出發的地方,任何地方都不留痕跡。每一個真實的過程都是<b>不可逆</b>的。</p>
      <p>造成不可逆性的原因,稱為<b>不可逆因素</b>,處處都有:</p>
      <ul><li><b>摩擦</b>,把功變成內能;</li><li><b>有限溫差下的熱傳</b>;</li><li>氣體向真空或較低壓力的<b>自由膨脹</b>;</li><li>不同物質的<b>混合</b>;</li><li>電阻、非彈性形變、化學反應。</li></ul>
      <p>圖中的木塊,質量 ${M.SLIDE.m} kg,以 ${M.SLIDE.V} m/s 滑行,在很短的距離內就停下來:它的 ${f(M.SLIDE_KE, 0)} J 動能變成木塊與地板的內能,兩者稍微變熱。能量是守恆的。但反過來,地板冷卻,它的能量把木塊推回原來的速度,卻從來不會發生。要使木塊恢復,必須從外部提供 ${f(M.SLIDE_KE, 0)} J 的功,而且地板仍然是熱的:周圍環境被改變了。</p>
      <p>可逆過程是理想化的,可由非常緩慢、無摩擦、並由極其微小的差異所驅動的過程來逼近。它們之所以重要,是因為它們是最好的可能:可逆熱機輸出的功最多,可逆壓縮機需要的功最少。<b>內部可逆</b>的過程,在系統內部沒有不可逆因素;<b>完全可逆</b>的過程,連周圍環境也沒有。</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "只能朝一個方向進行的過程",
  },
  {
    kicker: '5.4', title: "卡諾循環", sub: "完全可逆的熱機",
    body: `
      <p class="lede">最好的熱機,執行由四個可逆過程組成的循環,這是薩迪·卡諾在 1824 年提出的。把它放在活塞圓筒中運轉:</p>
      <ol><li><b>1→2,在 <i>T</i><sub>H</sub> 下可逆等溫膨脹。</b>圓筒放在高溫熱庫上;氣體緩慢膨脹,維持在 <i>T</i><sub>H</sub>,並吸入 <i>Q</i><sub>H</sub>。</li>
      <li><b>2→3,可逆絕熱膨脹。</b>放在絕熱材料上,氣體繼續膨脹,並從 <i>T</i><sub>H</sub> 冷卻到 <i>T</i><sub>L</sub>。</li>
      <li><b>3→4,在 <i>T</i><sub>L</sub> 下可逆等溫壓縮。</b>放在低溫熱庫上,氣體被壓縮並排出 <i>Q</i><sub>L</sub>。</li>
      <li><b>4→1,可逆絕熱壓縮。</b>再次放在絕熱材料上,壓縮使它回升到 <i>T</i><sub>H</sub>。</li></ol>
      <p><b>例題。</b>1 kg 的空氣,在 <i>T</i><sub>H</sub> = ${C.TH} K 與 <i>T</i><sub>L</sub> = ${C.TL} K 之間,等溫地從 ${f(C.v1, 2)} 膨脹到 ${f(C.v2, 2)} m³/kg。對定溫 <i>T</i> 下的理想氣體,<i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>),而在絕熱線上 <i>Tv</i><sup><i>k</i>−1</sup> 為常數,所以 <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>這恰好就是 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}。倒著運轉時,每個箭頭都反向,它就成了<b>卡諾冰箱</b>。</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "卡諾循環",
  },
  {
    kicker: '5.5', title: "卡諾原理", sub: "由兩個溫度設下的極限",
    body: `
      <p class="lede">第二定律導出兩條<b>卡諾原理</b>:</p>
      <ol><li>不可逆熱機的效率,永遠低於在相同兩個熱庫之間運轉的可逆熱機。</li><li>在相同兩個熱庫之間運轉的所有可逆熱機,效率都相同。</li></ol>
      <p>所以可逆熱機的效率只取決於熱庫的溫度,這定義了<b>熱力學(克耳文)溫標</b>:<i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>。有了它,最佳的性能為</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>一律用克耳文。提高 <i>T</i><sub>H</sub> 或降低 <i>T</i><sub>L</sub> 都會提高極限,這就是發電廠一直追求更高蒸汽溫度的原因。</p>
      <p><b>例題。</b></p>
      <ul><li>在 ${M.EX_ENG.TH} K 與 ${M.EX_ENG.TL} K 之間運轉的熱機:最多 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%。</li>
      <li>一台 ${M.EX_FR.TL} °C 的冰箱,放在 ${M.EX_FR.TH} °C 的廚房:COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}。</li>
      <li>熱泵在室外 ${M.EX_HP.TL} °C 時,把房子維持在 ${M.EX_HP.TH} °C:COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}。</li>
      <li>有位發明家聲稱有一部熱機,從 ${M.CLAIM.TH} K 的熱源取 ${M.CLAIM.QH} kJ,排到 ${M.CLAIM.TL} K,並輸出 ${M.CLAIM.W} kJ:η = ${f(100 * M.CLAIM_ETA, 0)}%,高於 ${f(100 * M.CLAIM_MAX, 0)}% 的極限。不可能。</li></ul>
      <p>真實的機器離這些極限還差得很遠,但這些極限告訴工程師還有多少空間。</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "卡諾效率",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "高溫的熱能庫:爐子或反應爐。它供應熱,溫度卻不會改變。", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "低溫的熱能庫:河流、湖泊、大氣。它吸收排出的熱。", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "熱機是循環運轉的,所以不儲存能量:每個循環中,輸入的熱 = 輸出的功 + 排出的熱。", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "以流束表示能量的流動:每輸入 100 單位的熱,有 38 變成功離開,62 被排出。", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "一部把來自單一熱庫的熱全部變成功、什麼都不排出的熱機。克耳文–普朗克敘述說它不可能存在。", facts: () => [["宣稱的 η", '100%'], ['status', "違反第二定律"]] },
  kitchen: { text: "溫暖的周圍環境。冰箱背面的盤管把熱排到其中。", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "冷的食物間,熱從這裡被移出。", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "冰箱:由壓縮機的功驅動的循環,把熱從冷處送到熱處。", facts: () => [['COP_R', f(M.COP_R, 1)], ["作為熱泵的 COP", f(M.COP_HP, 1)]] },
  rflows: { text: "移出的熱加上輸入的功,等於排出的熱:Q_H = Q_L + W。", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "一個不輸入任何功、卻把熱從冷處送到熱處的裝置。克勞修斯敘述說它不可能存在。", facts: () => [["輸入的 W", '0'], ['status', "違反第二定律"]] },
  floor: { text: "木塊與地板之間的摩擦,把木塊的動能變成內能,使兩者都稍微變熱。", facts: s => [["到目前為止耗散的能量", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `一個 ${M.SLIDE.m} kg 的木塊,以 ${M.SLIDE.V} m/s 的速度發射。`, facts: () => [["起點的 KE", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "反向的過程:溫熱的地板冷卻,並把木塊推回去。它符合能量守恆,卻從不發生:摩擦是一種不可逆因素。", facts: () => [['observed', 'never']] },
  kebars: { text: "動能降到零;內能增加相同的量。", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J,守恆`]] },
  gas: { text: "一公斤空氣,即工作流體。在等溫線上它的溫度固定,在絕熱線上則會改變。", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "一個無摩擦的活塞,移動得夠慢,使氣體經過的都是平衡狀態。", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "等溫膨脹時,圓筒放在高溫熱庫上;絕熱過程時放在絕熱材料上;等溫壓縮時放在低溫熱庫上。", facts: s => [['now', ["高溫熱庫", 'insulation', "低溫熱庫", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "兩條等溫線(T_H 為紅色,T_L 為藍色)與兩條絕熱線。熱只在等溫線上穿過,每次都在單一溫度下:這就是它可逆的原因。", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "目前的狀態。迴圈所圍的面積就是每個循環的淨功。", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "熱沉為 300 K 時的卡諾效率。一開始上升得很陡,然後越來越緩慢地趨近 1。", facts: () => [["在 600 K", '50%'], ["在 1500 K", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "在 800 K 與 300 K 之間運轉的熱機:不論多完美,沒有熱機能把超過這個比例的熱轉變成功。", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "一部在曲線上方的宣稱熱機:比在相同溫度之間運轉的可逆熱機更有效率,所以不可能存在。", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "一個熱源溫度,以及任何熱機在該溫度下、於 300 K 排熱時所能達到的最佳值。", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};

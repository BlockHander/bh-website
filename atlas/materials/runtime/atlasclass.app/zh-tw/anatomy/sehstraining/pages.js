// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const kv = p => Math.round(M.karvonen(p));
const zt = s => M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones'));
const pw = s => M.WEEKS * 0.999 * M.U(s, 'period');
const comp = k => M.COMPONENTS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "第 6 章", title: "訓練", sub: "體適能的組成要素，以及訓練如何提高它們",
    body: `
      <p class="lede">體適能不是單一的東西。馬拉松運動員、體操運動員與守門員都很健康，只是方式各不相同。訓練從指明哪些要素對這項運動與這個人重要開始。</p>
      ${tbl(['component', "它是什麼", "一項常見的測試"], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p><b>健康相關</b>的要素（前五項，圖中藍色）影響身體運轉得多好以及患病的風險。<b>技能相關</b>的要素（標有“技能”）影響一個人在運動中完成動作的好壞；它們更依賴神經系統，並且部分來自遺傳。</p>
      <p><b>體適能檔案</b>為運動員的每個要素打分；把它與這項運動的要求相比較，就能看出該練什麼。圖中給出一位假設的足球中場球員：心肺耐力很高（${comp('cardio').score}/10），因為一場比賽要跑 10 km 或更多；柔韌性較低（${comp('flex').score}/10）。</p>
      <p>接下來幾頁講怎樣制訂訓練計畫：使訓練有效的<b>原則</b>、<b>FITT</b> 變數、<b>方法</b>，以及一個賽季的<b>週期化</b>。</p>`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: "一份體能概況",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "訓練的原則", sub: "超負荷、漸進、專項性、恢復、多樣性、可逆性",
    body: `
      <p class="lede">身體會適應對它提出的要求，但只適應對它提出的要求，而且只有在有時間恢復的情況下才會適應。</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>圖中顯示的是一個示意的反應。每次訓練（藍色）立刻造成<b>疲勞</b>，所以表現下降。在<b>恢復</b>期間，身體修復並過度重建：表現反彈到高於起點的水平（<b>超量恢復</b>）。下一次訓練稍微更難一點（<b>漸進超負荷</b>），落在這個更高的水平上，體適能一次訓練接一次訓練地提高。</p>
      <ul>
        <li>超負荷太小，就沒有什麼可適應的。太大，或恢復太少，疲勞就會累積：這是通向過度訓練的路。</li>
        <li><b>專項性</b>：短跑運動員的訓練的是 ATP–CP 系統與快肌纖維；長跑運動員的練的是有氧系統。游泳運動員的 VO₂max 在游泳中測試時提高得最多。</li>
        <li><b>可逆性</b>：第 ${M.STOP} 天停止訓練時，收獲就會消退。有氧適應在幾週內就會喪失；力量消退得較慢。</li>
        <li><b>多樣性</b>使訓練保持趣味，並把壓力分散到不同的組織，減少過度使用損傷。</li>
      </ul>`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: "超負荷、恢復與可逆性",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "FITT", sub: "頻率、強度、時間與類型",
    body: `
      <p class="lede">超負荷通過四個變數來實施，記為 FITT。</p>
      <ul>
        <li><b>頻率（Frequency）</b>：多頻繁，以每週訓練的次數計。</li>
        <li><b>強度（Intensity）</b>：多費力，以最大心率或心率儲備的百分比、1RM 的百分比、速度或主觀用力程度評分來表示。</li>
        <li><b>時間（Time）</b>：每次訓練多長（或總訓練量）。</li>
        <li><b>類型（Type）</b>：什麼種類的活動，根據專項性來選擇。</li>
      </ul>
      <p>圖中顯示一位假設的初學者的計畫，以及同一個人八週之後的計畫：</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `每週 ${M.sessions(M.PLAN_A)}`, `每週 ${M.sessions(M.PLAN_B)}`], ['intensity', `${M.PLAN_A.hr[0]}–${M.PLAN_A.hr[1]}% HRmax`, `${M.PLAN_B.hr[0]}–${M.PLAN_B.hr[1]}% HRmax`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ["每週分鐘數", M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>四個變數都提高了，但是逐漸提高的：每週的訓練量在八週內從 ${M.weekMin(M.PLAN_A)} 分鐘增加到 ${M.weekMin(M.PLAN_B)} 分鐘。每次只提高一個變數，每週的增幅保持適度，既施加了超負荷，又留出了恢復的時間。</p>
      <p>訓練課也分散在一週之中，使高強度的日子之後是較輕鬆的日子。</p>`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: "一份逐步遞增的每週計畫",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "心率區間", sub: "用卡沃寧法設定強度",
    body: `
      <p class="lede">心率與攝氧量同步上升，所以用它來設定與監測有氧強度很方便。</p>
      <p>最大心率通常估算為 220 − 年齡（個體與它的差異可達 10 bpm 或更多）。<b>卡沃寧法</b>還用到靜息心率，並以<b>心率儲備</b>（HRR）為基礎，即靜息與最大心率之間的範圍：</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>對一位假設的 ${M.AGE} 歲、靜息心率 ${M.HR_REST} bpm 的人，以 HRR 的 ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% 訓練：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p>較簡單的<b>最大心率百分比法</b>，對同樣的百分比會給出 ${Math.round(M.pctMax(M.TARGET[0]))}–${Math.round(M.pctMax(M.TARGET[1]))} bpm：更低，因為它忽略了靜息心率。靜息心率較低的更健康的人，用卡沃寧法得到的區間不同，這正是它的優點。</p>
      ${tbl(["區間(% HRR)", "這裡的 bpm", "訓練效果"], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>這種五區方案是一種常見的約定；教練劃分區間的方式有好幾種。心率受炎熱、脫水、咖啡因、壓力與某些藥物的影響，所以常常用主觀用力程度評分（RPE）來核對。</p>`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: "心率區間",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "訓練方法：持續訓練、間歇訓練、法特萊克訓練", sub: "強度在一次訓練中如何安排",
    body: `
      <p class="lede">同樣的總工作量，可以有很不一樣的安排方式，而這種安排決定了什麼得到提高。</p>
      ${tbl(['method', "它是什麼"], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li><b>持續</b>訓練（穩定的 30 分鐘跑、長距離騎行）主要發展有氧系統與肌肉耐力。它簡單，適合初學者，但可能單調，也不貼合走走停停的運動項目。</li>
        <li><b>間歇</b>訓練交替安排練習與計畫好的休息。因為休息讓身體得以恢復，處於高強度的總時間，比連續練習所能維持的更長。練習與休息之比以及每一段的長度，針對的是不同的能量系統：短時間、最大強度的練習段加長時間休息（約 1:5 或更多）針對 ATP–CP 系統；30 s 到 2 min 的練習段，休息約 1:2，針對無氧糖酵解；較長的練習段加短休息（1:1 或更少）針對有氧系統。</li>
        <li><b>法特萊克</b>（瑞典語，意為“速度遊戲”）自由地混合各種速度，常在變化的地形上進行。它同時訓練有氧與無氧系統，適合球類運動員，但強度難以控制與記錄。</li>
      </ul>
      <p>圖中，藍點針對每種方法走完一次 ${M.MRUN} 分鐘的訓練；亮起的那個，對應上面的說明。</p>`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: "安排一次訓練課的三種方式",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "循環訓練、抗阻訓練與增強式訓練", sub: "站點、組數與次數，以及拉長—縮短",
    body: `
      <p class="lede">有些方法是由練習如何組織來定義的，而不是由強度隨時間的變化來定義。</p>
      <p><b>循環訓練</b>是一系列站點，每個站點是不同的練習，一個接一個地做，休息很少。圖中假設的循環有 ${M.STATIONS.length} 個站點，每站練習 ${M.WORK_S} s，換站 ${M.REST_S} s，重複 ${M.LAPS} 圈：${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN} 分鐘。交替鍛鍊不同的身體部位，讓一組肌肉恢復的同時另一組在工作；它發展肌肉耐力與有氧體能，適合集體練習。</p>
      <p><b>抗阻訓練</b>使用重物、彈力帶或自身體重。負荷依<b>一次最大重複量（1RM）</b>的百分比來設定，目標決定次數與休息：</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>對一個假設的深蹲 1RM 為 ${M.ONE_RM} kg 的人，力量訓練取 ${M.LOAD_PCT}%，用的重量是 ${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg。</p>
      <p><b>增強式訓練</b>（跨步跳、單腳跳、跳深）利用<b>拉長—縮短週期</b>：肌肉在負荷下被快速拉長（離心階段），然後立刻縮短（向心），由於肌腱中儲存的彈性能與牽張反射，收縮得更有力。關鍵是讓觸地時間保持很短。它發展跳躍與衝刺的爆發力，但衝擊很大，所以需要有力量的基礎與謹慎的遞進。</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: "循環訓練",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "週期化", sub: "大週期、中週期與小週期",
    body: `
      <p class="lede">運動員不可能全年都高強度訓練，並在每場比賽中都達到高峰。<b>週期化</b>把訓練年劃分成若干階段，每個階段有自己的目標，使體適能在關鍵時刻達到頂峰。</p>
      <ul>
        <li><b>大週期</b>是整個計畫，通常是一個賽季或一年（奧運週期是四年）。</li>
        <li><b>中週期</b>是由幾週組成、只有一個重點的階段，如有氧基礎或速度。</li>
        <li><b>小週期</b>通常是一週的訓練。</li>
      </ul>
      ${tbl(['phase', "週數（圖中）", 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>圖中顯示的是經典的示意模式：<b>訓練量</b>（藍色）早期高，然後下降；<b>強度</b>（紅色）早期低，然後上升。在主要比賽（第 ${M.PEAK_WEEK} 週）之前，運動員要<b>減量</b>：訓練量在一到三週內急劇下降，強度保持不變，使疲勞消除，訓練的成果得以顯現。</p>
      <p>賽季很長的團體項目不可能只達到一次高峰；它們會制訂更短的週期，並在比賽階段進行維持性訓練。週期化還安排了恢復週，以防止過度訓練。</p>`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: "一個週期化的賽季",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "熱身與整理活動", sub: "為訓練課做準備，以及訓練後的恢復",
    body: `
      <p class="lede">一次訓練從使身體逐漸進入即將進行的工作開始，到使它逐漸回落結束。</p>
      <p><b>熱身</b>通常從提高心率的活動（輕鬆慢跑）開始，經過靈活性練習與動態拉伸，再到強度逐漸上升的專項練習。它的效果：</p>
      <ul>
        <li>肌肉溫度升高：酵素的活性與神經傳導加快，肌肉與肌腱更有彈性，血紅蛋白更容易釋放氧；</li>
        <li>心率升高，流向工作肌肉的血流增加，所以有氧系統已經在運轉，氧虧更小；</li>
        <li>預演技能，做好心理準備（激醒、專注）。</li>
      </ul>
      <p>在大多數研究中，熱身能提高表現；它預防損傷的證據屬於中等，對結構化方案（如團體項目中的神經肌肉熱身）最有力。在爆發性項目之前不久做長時間的靜態拉伸，可能會略微降低爆發力，所以通常更推薦動態拉伸。</p>
      <p><b>整理活動</b>（輕鬆的活動，再加拉伸）使心率逐漸降低，並讓肌肉泵繼續把血液送回心臟，防止血液淤積在腿部與出現頭暈。積極性恢復比靜止休息更能快速清除血乳酸。但沒有證據表明它能預防延遲性肌肉酸痛。</p>`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: "一次訓練課，從頭到尾",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "保持活躍：多少才夠", sub: "世界衛生組織指南",
    body: `
      <p class="lede">身體活動是任何消耗能量的運動，從步行上學到一場比賽。世界衛生組織（2020）對成年人的建議是：</p>
      <ul>
        <li>每週 <b>${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} 分鐘</b>的中等強度有氧活動，或 <b>${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} 分鐘</b>的高強度活動，或兩者混合；</li>
        <li>每週至少 <b>${M.WHO.adults.strength} 天</b>進行增強肌肉的活動；</li>
        <li>減少久坐時間：任何活動都比不動好，越多越有益。</li>
      </ul>
      <p>對兒童與青少年（5–17 歲），平均每天 <b>${M.WHO.youth.daily} 分鐘</b>的中等到高強度活動，每週至少 ${M.WHO.youth.vigorousDays} 天進行高強度活動以及增強肌肉與骨骼的活動。</p>
      <p>圖中累加了假設的一週：${M.ACTIVE.filter(m => m).length} 天，每天 ${M.ACTIVE.find(m => m)} 分鐘的快走或騎車，共 ${M.ACTIVE_TOT} 分鐘，是成年人範圍的下限。一分鐘高強度活動大致相當於兩分鐘中等強度活動，所以 ${M.WHO.adults.vigorous[0]} 分鐘的高強度活動效果相同。</p>
      <p><b>中等強度</b>的活動使呼吸與心率明顯加快（能說話但不能唱歌；能量消耗約為靜息時的 3 到 6 倍）。<b>高強度</b>的活動使人很難成句地說話（約為靜息時的 6 倍或更多）。</p>
      <p>全世界大多數青少年與超過四分之一的成年人沒有達到這些指南的要求，所以缺乏身體活動被視為重大的公共衛生問題。</p>`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: "朝著指南目標努力的一週",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "保持活躍的益處", sub: "心血管、代謝與心理健康",
    body: `
      <p class="lede">規律的活動幾乎改變身體的每個系統，並降低主要慢性病的風險。</p>
      <p><b>心血管。</b>耐力訓練使左心室增大，血容量增加，所以每次心跳射出更多血液。靜息時身體需要的心輸出量大致相同，所以心跳變慢（<b>靜息心動過緩</b>）。以假設的數值為例：</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>活動還能降低靜息血壓，提高 HDL 膽固醇，改善血管壁的功能，從而降低冠心病與中風的風險。</p>
      <p><b>代謝。</b>工作的肌肉會攝取葡萄糖，訓練提高胰島素敏感性，降低 2 型糖尿病的風險。活動有助於控制體脂（能量平衡）並增強骨骼，降低骨質疏鬆的風險；它還能降低某些癌症（結腸癌、乳腺癌）的風險。</p>
      <p><b>心理。</b>規律的活動能減輕抑鬱與焦慮的症狀，改善情緒、睡眠與自尊，並支持認知功能，包括在老年時。團體運動還增加了社交接觸。</p>
      <p>這些益處呈劑量—反應關係：最大的收益來自從不活動變為稍微活動一點。</p>`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: "更少、更有力的心跳",
  },
  {
    kicker: "A.3.2 · IB SEHS HL", title: "為特定人群開運動處方", sub: "兒童、老年人與患有慢性病的人",
    body: `
      <p class="lede">運動處方是把 FITT 應用於一個具體的人。原則不變；起點、風險與目標不同。</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li><b>篩查</b>是第一步：像 PAR-Q+ 這樣的問卷，可以找出開始之前需要醫療建議的人。</li>
        <li><b>兒童與青少年</b>：遊戲與多樣化的運動；在良好的監督與正確的技術下，抗阻訓練是安全的。他們調節體溫的能力不如成年人，所以在炎熱天氣裡需要休息與補水。</li>
        <li><b>老年人</b>：力量與平衡練習，以減緩肌肉（肌少症）與骨骼的流失並預防跌倒；負重活動；更長的熱身。</li>
        <li><b>懷孕</b>：對沒有並行症的女性，建議每週至少 ${M.WHO.adults.moderate[0]} 分鐘的中等強度活動；避免接觸性運動，孕晚期避免長時間平躺仰臥。</li>
        <li><b>慢性病</b>（2 型糖尿病、高血壓、心臟病、肥胖）：從低強度開始，緩慢遞進；對糖尿病，在訓練前後檢查血糖；對高血壓，舉重時避免憋氣。</li>
      </ul>
      <p>當心率不可靠時（服用 β 受體阻滯劑類藥物、懷孕、年齡較大），強度由 <b>Borg RPE 量表</b>（${M.BORG[0]}–${M.BORG[1]}）或<b>談話測試</b>來設定。處方會隨著此人的適應而回顧與遞進。</p>`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: "三種運動處方",
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name}（與${c.kind}相關）：${c.is}。`, facts: () => [['test', c.test], ["體能概況得分", `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `${m.name}訓練：${m.is}。`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `最大值的 ${Math.round(m.f(t))}%`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}：訓練的第 ${p.from}–${p.to} 分鐘（示意）。`, facts: () => [["結束時的心率", `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `靜息時${h.name}的心臟（假設的數值）。`, facts: () => [["心跳", `${h.hr} bpm`], ["每搏輸出量", `${h.sv} mL`], ["心輸出量", `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', "篩查(PAR-Q+)"]] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: "訓練課，每次都比上一次稍難：漸進超負荷。", facts: () => [['sessions', `${M.SESSIONS.length}，每 2 天一次`], ["最後的負荷", `第一次的 ${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)} 倍`]] },
  baseline: { text: "訓練開始前的表現。", facts: () => [['level', '1.00']] },
  perf: { text: "表現：獲得的體適能減去疲勞（示意模型）。每次訓練後下降，然後超量恢復。", facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: "一個小週期：一週的訓練課。", facts: () => [['days', '7']] },
  plan: { text: "各次訓練，高度表示時間。強度升到 70–80% HRmax 時，它們變成紅色。", facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min} min`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min} min`]] },
  zonesband: { text: "五個區間，每個寬度為心率儲備的 10%。", facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `目標區間，心率儲備的 ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}%。`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: "穩定跑步時的心率（示意）：最初幾分鐘上升，然後保持在區間內。", facts: s => [['minute', f(zt(s), 1)], ["心跳", `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: "由站點組成的循環，每站是不同的練習，交替鍛鍊不同的身體部位。", facts: () => [["總時間", `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `第 ${i + 1} 站：${n.toLowerCase()}。`, facts: () => [['work', `${M.WORK_S} s`], ['then', `${M.REST_S} s 換站`]] }])),
  athlete: { text: "運動員在每個站點練習，然後直接去下一站。", facts: s => [["當前站點", M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: "一個大週期的各個階段（示意的賽季）。", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: "訓練量：訓練的多少。準備期高，減量期降低。", facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: "強度：多費力。向比賽階段逐漸上升。", facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: "一週：一個小週期。", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: "一次訓練中的心率（示意）。", facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: "每天中等強度活動的分鐘數（假設）。", facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: "本週的累計總數。", facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `世界衛生組織（2020）：成年人每週 ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} min 的中等強度，或 ${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} min 的高強度活動。`, facts: () => [['plus', `每週 ${M.WHO.adults.strength} 天以上的力量練習`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};

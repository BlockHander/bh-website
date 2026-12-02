// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: "第 7 章 · IB SEHS HL", title: "疲勞與恢復", sub: "肌肉為什麼會累，又如何恢復",
    body: `
      <p class="lede"><b>疲勞</b>是產生力或功率的能力下降，由運動引起，休息後可以逆轉。它的原因取決於運動是什麼：衝刺使肌肉疲勞的方式，與馬拉松不同。</p>
      <p>重複衝刺測試可以顯示這一點。一位假想的球員做 ${M.SPR.n} 次 ${M.SPR.work} s 的衝刺，中間休息 ${M.SPR.rest} s，每次都測量峰值功率：</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["峰值功率（W）", ...M.POWER]])}
      <p><b>疲勞指數</b>機括了功率下降了多少：</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>功率在最初的幾次衝刺中下降得最快，因為磷酸肌酸的儲備用掉的速度，快於 ${M.SPR.rest} s 的休息所能重建的速度，然後隨著有氧系統提供更多的能量而趨於平穩。體能更好、PCr 恢復更快的球員，疲勞指數更低。</p>
      <p>本章先區分疲勞在<b>哪裡</b>產生（中樞還是外周），然後是<b>什麼</b>引起它（PCr 與肝醣耗竭、H⁺、脫水與高溫），再講身體如何<b>恢復</b>，以及恢復不夠時會發生什麼：過度訓練。</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "重複衝刺",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "中樞疲勞與外周疲勞", sub: "在神經系統中，或在肌肉本身",
    body: `
      <p class="lede">產生力需要從大腦到橫橋的一條完整的鏈。疲勞可以出現在這條鏈的任何位置。</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p><b>中樞疲勞</b>是神經系統發給肌肉的驅動下降：募集的運動單位變少，放電也變少。如果直接刺激，肌肉其實還能更用力地收縮。原因包括：</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>這是一種保護：大腦在肌肉或體溫達到危險狀態之前就降低驅動，這就是為什麼疲勞感出現在真正衰竭之前，也是為什麼動機、音樂或觀眾可以改變表現。</p>
      <p><b>外周疲勞</b>出現在神經肌肉接點處或其後，出現在肌纖維本身。原因包括：</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>圖中，動作電位（藍色）沿著這條鏈傳遞驅動；被點亮的環節在中樞與外周部位之間切換。在大多數真實的運動中，兩者都起作用。</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "從大腦到肌肉",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "磷酸肌酸耗竭", sub: "短時間最大強度用力造成的疲勞",
    body: `
      <p class="lede">在幾秒鐘的全力衝刺中，ATP 主要由磷酸肌酸（PCr）重建。這個儲備很小，隨著它耗盡，功率就下降。</p>
      <p>在示意圖中，一次 ${M.PCR.sprint} s 的衝刺使 PCr 剩下靜息時的約 ${f(M.pcrEnd)}%。恢復是有氧的：粒線體利用氧化磷酸化產生的 ATP 重建 PCr，所以需要氧氣與時間。半衰期約為 ${M.PCR.half} s 時，恢復回來的已用 PCr 的比例是</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["恢復的百分比", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>這就是為什麼當目標是質量時，衝刺訓練的休息間隔很長（2–3 分鐘或更長），而當目標是訓練對疲勞的耐受時，間隔則很短。隨著 PCr 被用掉而釋放出來的無機磷酸（Pi）也會積累，並直接降低橫橋的力，所以它加重了疲勞。</p>
      <p>訓練有氧系統可以加快 PCr 的恢復，這有助於球員重複衝刺。肌酸補充劑提高 PCr 的儲備，有助於重複的高強度運動。</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "PCr 的消耗與重建",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "肝醣耗竭", sub: "長時間耐力項目造成的疲勞",
    body: `
      <p class="lede">在以較快的配速持續超過約 90 分鐘的運動中，限制常常在於燃料：肌肝醣與肝醣都所剩無幾。</p>
      <ul>
        <li>隨著<b>肌肝醣</b>下降，肌纖維再也不能足夠快地進行糖酵解，脂肪氧化也不能同樣快地提供 ATP。配速必須降下來：在馬拉松跑中，這叫“撞牆”。</li>
        <li>隨著<b>肝醣</b>下降，血糖降低（低血糖）。大腦依賴葡萄糖，所以這會造成<b>中樞</b>疲勞：頭暈、注意力不集中與喪失驅動力。</li>
      </ul>
      <p>在示意圖中，一位只喝水的騎行者在約 ${Math.round(M.wallAt(M.GLY.without))} 分鐘後，肌肝醣降到“牆”的水平。每小時攝入 ${M.CARB_H} g 碳水化合物，可以維持血糖，並節省一些肌肝醣，把它推遲到約 ${Math.round(M.wallAt(M.GLY.with))} 分鐘。</p>
      <p>肝醣耗竭還因肌纖維類型而異：以中等配速時，慢肌纖維最先耗空；後段的衝刺會募集肝醣還在的快肌纖維，直到它們也耗盡。</p>
      <p>預防遵循補給策略：訓練有氧系統（在給定配速下多用脂肪）、長時間比賽前進行碳水化合物負荷、賽前與賽中攝入碳水化合物，並勻速配速。</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "長途騎行中的肝醣",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺ 與酸中毒", sub: "持續約一分鐘的艱苦運動所帶來的疲勞",
    body: `
      <p class="lede">當無氧糖酵解很快時，氫離子在肌肉中積累的速度，快於它們被緩衝或被清除的速度，pH 就下降。</p>
      <p>pH 是對數標度：[H⁺] = 10<sup>−pH</sup> mol/L。在假想圖中，肌肉的 pH 從 ${f(M.PH.rest, 1)} 降到 ${f(M.PH.end, 1)}:</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>“只”下降 ${f(M.PH.rest - M.PH.end, 1)} 個單位，氫離子就多了 ${f(M.H_RATIO, 1)} 倍(${Math.round(M.hplus(M.PH.rest))} 到 ${Math.round(M.hplus(M.PH.end))} nmol/L)。</p>
      <p>酸中毒被認為是這樣促成疲勞的：</p>
      <ul>
        <li>它抑制<b>磷酸果糖激酶(PFK)</b>，使糖酵解變慢；</li>
        <li>它干擾<b>鈣</b>的釋放，以及鈣與肌鈣蛋白的結合，減少橫橋的形成；</li>
        <li>它刺激痛覺感受器，增加用力的感覺（一種中樞效應）。</li>
      </ul>
      <p>乳酸本身已不再被看作原因：它是一種燃料，這類運動的疲勞來自 H⁺ 連同無機磷酸。血液中的碳酸氫鹽緩衝 H⁺（碳酸氫鈉補充劑在 1–7 分鐘的項目中可能有幫助）；訓練提高肌肉的緩衝能力，以及它清除 H⁺ 與乳酸的能力。</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "一條逐漸變酸的肌纖維",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "脫水與體溫過高", sub: "在炎熱環境中運動造成的疲勞",
    body: `
      <p class="lede">運動的肌肉把它的大部分能量以熱的形式釋放出來。在炎熱潮濕的條件下，散去這些熱量成了限制，而脫水使它更糟。</p>
      <ul>
        <li><b>爭奪血液：</b>肌肉需要血液，皮膚為了散熱也需要血液。隨著出汗使血漿量下降，每搏輸出量下降，心率上升（心血管漂移）；兩邊能勻出的血液都變少。</li>
        <li><b>降溫減弱：</b>脫水的運動員出汗更少，送到皮膚的血液也更少，所以核心溫度升得更快。</li>
        <li><b>一道保護性的煞車：</b>當核心與大腦的溫度接近約 ${M.HEAT.critical} °C 時，大腦降低對肌肉的驅動：這是防止中暑的<b>中樞</b>疲勞。</li>
      </ul>
      <p>在示意圖中，一位靠喝水補充汗液的跑步者，一小時後穩定在約 ${f(M.HEAT.fluids, 1)} °C 附近，而同一位跑步者不補液，約 ${Math.round(M.critAt)} 分鐘後就超過了 ${M.HEAT.critical} °C。</p>
      <p>在高溫下肝醣的消耗也更快。預防：適應環境（在高溫下訓練 10–14 天，可以提高血漿量與出汗率，並降低給定配速下的核心溫度）、賽前與賽中補水、預冷（冰沙、降溫背心），以及調整配速與時機。</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "炎熱環境中的核心體溫",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "恢復：EPOC", sub: "運動後額外的氧氣是用來做什麼的",
    body: `
      <p class="lede">運動之後，攝氧量在幾分鐘到幾小時內都高於靜息水平。這種運動後過量氧耗(EPOC)用來支付身體恢復的開銷。</p>
      ${tbl(['component', 'when', "它恢復了什麼"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>在假想圖中，攝氧量從 ${f(M.vo2At(0), 1)} L/min 降回 ${M.EP.rest} L/min。在圖示的 ${M.EP.span} 分鐘裡，快速成分用掉約 ${f(M.EP_FAST, 1)} L 氧氣，慢速成分約 ${f(M.EP_SLOW, 1)} L：慢速成分每分鐘更少，但持續得久得多。</p>
      <ul>
        <li><b>快速成分</b>大多在 2–3 分鐘內結束。這就是 PCr 在幾分鐘的休息中大部分得到恢復的原因。</li>
        <li><b>慢速成分</b>包括清除乳酸（大部分被氧化為燃料；一部分在肝臟中被重建成葡萄糖）、仍在大力工作的心臟與呼吸肌的額外工作、升高的體溫，以及腎上腺素等激素的影響。在長時間或非常劇烈的運動之後，它可以持續數小時。</li>
      </ul>
      <p>一切使身體更快回到靜息的做法，從積極的整理活動到在高溫中降溫，都會縮短慢速成分。</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "快速與慢速 EPOC",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "肝醣再合成", sub: "補充燃料需要一天，而且時機很重要",
    body: `
      <p class="lede">在力竭的耐力運動之後，肝醣重建的時間比 PCr 長得多：碳水化合物充足時約一天，不足時更長。</p>
      ${tbl(["運動後", "速率（示意）", "恢復到充足"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `,${p.delay} h 後速率較低` : ''}`, M.rsHours(p) > M.RS.span ? `超過 ${M.RS.span} h` : `約 ${Math.round(M.rsHours(p))} h`]))}
      <p>取示意的速率每小時 ${plan('early').rate} mmol/kg，從 ${M.RS.from} 到 ${M.RS.full} mmol/kg 需要</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
        <li><b>時機：</b>運動後的最初幾小時最快，因為肌肉對胰島素更敏感，肝醣合成酶最活躍。當下一次訓練在一天之內時，立刻攝入碳水化合物(前 ${M.RECOVER.h} h 內每小時 ${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg)最重要。</li>
        <li><b>數量：</b>低碳水化合物的飲食，即使過了 2 天，儲備仍然不足。</li>
        <li>在恢復期的加餐中加入蛋白質，有助於肌肉修復，並在碳水化合物攝入量低時有助於肝醣合成。</li>
      </ul>
      <p>所以每天訓練兩次的運動員，或者在錦標賽中的運動員，要立刻補充燃料；如果兩場比賽之間隔幾天，每天攝入的碳水化合物總量比時機更重要。</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "補充肝醣",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "主動恢復與被動恢復；睡眠", sub: "輕輕活動，然後睡夠",
    body: `
      <p class="lede">運動員如何度過劇烈運動之後的那幾個小時，會改變他們恢復的快慢。</p>
      <p><b>主動恢復</b>（低強度的輕鬆慢跑、游泳或騎車）使血液持續流過肌肉。工作的肌纖維、心臟與肝臟攝取乳酸並利用它，所以血乳酸比靜止休息(<b>被動恢復</b>)時下降得更快。在示意圖中，從 ${M.LR.start} mmol/L 開始：</p>
      ${tbl(['', `${M.LR.at} 分鐘後`], [["主動恢復", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["被動恢復", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>主動恢復在同一天的預賽、輪次或比賽之間最有用。衝刺之間重建 PCr 仍需要被動休息，那裡任何額外的活動都會使它變慢。</p>
      <p><b>睡眠</b>是最重要的恢復手段。生長激素主要在深度睡眠中釋放，支持組織修復；睡眠恢復神經系統與免疫功能。成年人每晚需要約 ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]} 小時，青少年 ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]} 小時。睡眠太少會使反應時間、耐力、情緒與決策能力變差，並與更多的受傷與疾病有關。小睡、固定的就寢時間，以及在一天的晚些時候限制螢幕與咖啡因，都有幫助。</p>
      <p>營養與補水（前面幾頁）使恢復的圖景完整。</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "主動恢復與被動恢復的對比",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "冷水浸泡與其他策略", sub: "證據說明了什麼，又沒有說明什麼",
    body: `
      <p class="lede">比賽之後，冰浴很常見。支持它的證據是真實的，但有限，而且取決於目的。</p>
      <p>常見的方案是在 ${M.CWI.range[0]}–${M.CWI.range[1]} °C 的水中浸到腰部或胸部，持續 ${M.CWI.dur[0]}–${M.CWI.dur[1]} 分鐘(圖中：${M.CWI.temp} °C,${M.CWI.min} 分鐘)。提出的機制有：降溫使組織的溫度降低，神經傳導變慢（疼痛減輕）；腿部的血管收縮，這可能限制腫脹；水的壓力把液體從腿部推回心臟。</p>
      <ul>
        <li><b>研究往往顯示：</b>冷水浸泡可以減輕隨後一兩天的肌肉酸痛與主觀疲勞，並且可能在比賽靠得很近時有助於表現。</li>
        <li><b>研究沒有清楚顯示：</b>對肌肉功能實際恢復得多快有大的或一致的影響；許多研究規模很小，而且運動員知道自己有沒有被浸泡，所以很難排除安慰劑效應。</li>
        <li><b>一個可能的代價：</b>在抗阻訓練之後立刻定期進行冷水浸泡，已發現會降低肌肉大小與力量的長期成長，可能是因為抑制了推動適應的炎症與訊號傳導。</li>
      </ul>
      <p>所以它更適合錦標賽與賽程密集的時候，而不是以適應為目標的訓練階段。<b>壓縮服</b>與<b>按摩</b>對酸痛與主觀恢復的作用較小。這些都不能取代睡眠、飲食與有計畫的休息。</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "冰浴",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "過度訓練", sub: "當恢復跟不上的時候",
    body: `
      <p class="lede">艱苦的訓練本來就是要造成短期的疲勞。當負荷持續超過恢復的能力時，麻煩就開始了。</p>
      ${tbl(['state', "運動表現在……內恢復"], M.OVER.map(o => [o.name, o.back]))}
      <ul>
        <li><b>功能性過度負荷</b>是有計畫的、短時間的超負荷：表現下降，然後在幾天較輕鬆的訓練之後出現超量補償。它是好的週期化訓練的一部分。</li>
        <li><b>非功能性過度負荷</b>持續更久：要幾週到幾個月才能恢復，而且最後沒有收益。</li>
        <li><b>過度訓練症候群</b>是盡管休息、表現仍長期下降，持續數月或更久。</li>
      </ul>
      <p>徵象包括：盡管在訓練但表現下降、持續的疲勞與腿部沉重、情緒障礙（易怒、動力低、抑鬱）、睡眠差、經常感染、食慾與體重下降，以及靜息心率或心率變異性的變化。沒有哪一項檢查可以確診；必須排除其他原因（疾病、能量可用性低、貧血）。</p>
      <p>預防：用恢復週對訓練做週期化安排、逐步增加負荷、吃夠、睡夠，並做好<b>監測</b>：訓練負荷與 RPE、情緒問卷、睡眠與靜息心率。治療是休息，有時要幾個月，所以預防才如此重要。</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "一個高強度訓練週期的三種結果",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["這裡的疲勞是", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name}（示意）。`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}：表現在 ${o.back} 內恢復（示意）。`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × 起始值`]] }; };
export const PLATES = {
  power: { text: "每次衝刺的峰值功率（假想）。", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "疲勞指數：功率下降了多少，以佔最高值的百分比表示。", facts: () => [["疲勞指數", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "傳遞驅動的動作電位。出現中樞疲勞時，它們出現得更少。", facts: () => [["中樞原因", M.CENTRAL.length], ["外周原因", M.PERIPHERAL.length]] },
  sprint: { text: `一次 ${M.PCR.sprint} s 的全力衝刺。`, facts: () => [["剩餘的 PCr", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "肌肉磷酸肌酸：在衝刺中用掉，在恢復中通過有氧過程重建（示意）。", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "每次休息之後，已用的 PCr 恢復回來了多少。", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "只喝水騎行時的肌肝醣（示意）。", facts: () => [["在“撞牆”處，經過", `約 ${Math.round(M.wallAt(M.GLY.without))} 分鐘`]] },
  with: { text: `每小時攝入 ${M.CARB_H} g 碳水化合物時的肌肝醣（示意）。`, facts: () => [["在“撞牆”處，經過", `約 ${Math.round(M.wallAt(M.GLY.with))} 分鐘`]] },
  wall: { text: "配速必須下降的水平。", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "肌纖維的肌漿，糖酵解在這裡進行。", facts: () => [['buffers', "蛋白質、磷酸鹽、碳酸氫鹽（在血液中）"]] },
  hions: { text: "氫離子：依它們的濃度成比例繪製。", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "肌肉 pH：對數標度，所以小的下降就是 H⁺ 的大幅上升。", facts: () => [['rest', f(M.PH.rest, 1)], ["一個高強度分鐘結束時", f(M.PH.end, 1)], ["H⁺ 比值", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "不補液時的核心溫度（示意）。", facts: () => [["60 min 後", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`在 ${M.HEAT.critical} °C 時越過`, `約 ${Math.round(M.critAt)} 分鐘`]] },
  fluids: { text: "喝水補充汗液時的核心溫度（示意）。", facts: () => [["60 min 後", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "接近這個核心溫度時，大腦降低對肌肉的驅動。", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["氧氣（圖中）", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["氧氣（圖中）", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "恢復期的攝氧量（假想）。", facts: () => [["運動結束時", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "肌肝醣儲備充滿（示意）。", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "主動恢復：血乳酸下降更快（示意）。", facts: () => [[`${M.LR.at} 分鐘後`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "被動恢復：靜止休息（示意）。", facts: () => [[`${M.LR.at} 分鐘後`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `恢復開始後 ${M.LR.at} 分鐘。`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "一個冰浴。", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} 分鐘`]] },
  water: { text: "冷水：可能減輕一兩天的酸痛；力量訓練後定期使用可能削弱增長。", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "浸到腰部。", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "水面上的漣漪。", facts: () => [['moves', "隨著運動員安頓下來"]] },
  thermo: { text: "水溫。", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};

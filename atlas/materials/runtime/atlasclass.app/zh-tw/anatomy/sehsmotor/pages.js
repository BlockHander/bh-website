// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: "第 13 章", title: "運動學習", sub: "技能與能力",
    body: `
      <p class="lede">運動學習是指由練習與經驗帶來的、執行某項技能的能力的相對持久的變化。首先要把技能與它所依託的能力區分開來。</p>
      <ul>
        <li><b>能力</b>是天生的、相當穩定的特質，是表現的基礎：協調性、平衡、反應時間、爆發力、柔韌性、手部靈巧性。能力在青春期前後基本定型。</li>
        <li><b>技能</b>是學來的：帶著目標做出的動作，力求效率最高、用時與耗能最少。熟練的表現穩定、流暢、受控並且能適應變化。</li>
      </ul>
      <p>每項技能都依賴若干種能力。圖中每項技能依次點亮它所需要的能力：</p>
      ${tbl(['skill', "它所依靠的能力"], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))}
      <p>兩個人做同樣的練習，可能達到不同的水平，因為他們的能力不同；而能力很強的人也仍然需要學習技能。天賦選材項目通過測試年輕運動員的能力，來推測哪些運動項目適合他們。</p>
      <p>技能可以是<b>運動</b>技能（動作）、<b>知覺</b>技能（判斷場上形勢）、<b>認知</b>技能（決定戰術），或者在體育中最常見的<b>知覺—運動</b>技能：三者同時具備。</p>`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: "能力是技能的基礎",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "技能的分類", sub: "四個連續體",
    body: `
      <p class="lede">技能是依連續譜來分類的，即兩個極端之間的一條線，而不是裝進一個個盒子，因為大多數技能介於兩者之間。技能處在哪個位置，會告訴教練該怎樣教它。</p>
      ${tbl(['continuum', "從……到……", "它測量什麼"], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))}
      <ul>
        <li><b>開放—封閉</b>：開放技能在變化的環境中完成，必須隨機應變（比賽中的傳球）；封閉技能在穩定的環境中完成，每次都一樣（罰球）。</li>
        <li><b>離散—連續系列—連續</b>：離散技能有明確的開始與結束（一腳射門）；連續系列技能是由幾個離散動作串成的一串（三級跳遠、一套體操動作）；連續技能沒有明確的開始與結束（跑步、游泳）。</li>
        <li><b>粗大—精細</b>：大肌群動作（衝刺）或小而精確的動作（投飛鏢）。</li>
        <li><b>外部節奏—自定節奏</b>：由環境決定時機（接發球）或由運動員自己決定（發球）。</li>
      </ul>
      <p>圖中依次把六項技能放在這四條連續譜上。開放的、外部節奏的技能適合變式練習與決策練習；封閉的、自定節奏的技能適合反覆練習固定的技術。</p>`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: "四個連續體上的技能",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "資訊加工模型", sub: "輸入、決策、輸出、回饋",
    body: `
      <p class="lede">資訊加工模型把運動員看成一台電腦：資訊輸入，經過加工，再輸出一個動作。這個模型解釋了決策為什麼需要時間，以及錯誤是怎樣產生的。</p>
      ${tbl(['stage', "發生了什麼"], M.IPM.map(x => [x.name, x.is]))}
      <p><b>顯示</b>是運動員可能感知到的一切。<b>知覺</b>包括三個步驟：檢測、與記憶中的過往經驗比較、識別（DCR）。<b>選擇性注意</b>過濾掉無關的資訊，使短時記憶有限的容量不至於超載。</p>
      <p>在<b>決策</b>中，運動員選定一個反應，並從長時記憶中調出它的<b>運動程式</b>，即一套儲存起來的動作指令。<b>輸出</b>把程式傳送給肌肉。<b>回饋</b>再把動作的資訊送回，用來修正下一次嘗試。</p>
      <p>這個模型是一種簡化：它把加工看成一系列分開的階段，而高水平的運動員會預判、讓各階段重疊，並在刺激出現之前就做出一些決定。</p>`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: "資訊加工",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "反應時與希克定律", sub: "簡單反應時與選擇反應時",
    body: `
      <p class="lede">反應時間是從刺激開始到反應開始的時間。它是可以測量的決策階段。</p>
      <ul>
        <li><b>簡單反應時</b>：一個刺激，一個反應（短跑運動員聽到發令槍）。</li>
        <li><b>選擇反應時</b>：有幾種可能的刺激，每種對應各自的反應（守門員面對點球）。</li>
        <li><b>響應時間</b> = 反應時間 + 動作時間。反應時間為 ${f(M.rt(1), 2)} s、動作時間為 ${M.MOVE} s 時，響應時間為 ${f(M.rt(1) + M.MOVE, 2)} s。</li>
      </ul>
      <p><b>希克定律</b>：選擇反應時隨選擇數 <i>N</i> 的對數增加，因為每增加一倍，就多出一“位元”要加工的資訊：</p>
      <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div>
      ${tbl(["選項數 N", "log₂N（位元）", "反應時（s）"], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))}
      <p>相對於 <i>N</i> 作圖，曲線趨於平緩；相對於 log₂<i>N</i> 作圖，則是一條直線。選項很多的球員會掩飾接下來要用哪一個，所以對手的反應更慢。一個簡單的場地測試是<b>尺子下落測試</b>：尺子在被接住前下落了 ${f(100 * M.RULER.d)} cm，用時為 √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s。</p>
      <p>第二個刺激緊跟在第一個之後出現（一次變向、一個假動作），要等第一個加工完才會被加工：這就是<b>心理不應期</b>，是假動作能奏效的基礎。</p>`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: "希克定律",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "記憶體", sub: "感覺記憶、短時記憶與長時記憶",
    body: `
      <p class="lede">記憶是對顯示資訊進行解釋的地方，也是儲存運動程式的地方。多重儲存模型把它分成三個儲存區，由注意與複述相連。</p>
      ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))}
      <ul>
        <li><b>感覺記憶</b>短暫地保存感官接收到的一切；其中大部分幾乎立刻就消退了。</li>
        <li><b>選擇性注意</b>把少數相關的資訊傳給<b>短時記憶</b>，即做決策的“工作記憶”。它大約能保持 ${M.STM_ITEMS} ± 2 項資訊，持續約 20–30 秒；<b>組塊化</b>（把幾項合成一項，像一套戰術配合）可以擴大這個容量。</li>
        <li><b>複述</b>（練習）把資訊轉入<b>長時記憶</b>，那裡保存著學會的運動程式與過往經驗。學得好的技能很難忘記：多年以後你仍然會騎腳踏車。</li>
      </ul>
      <p>圖中，大多數資訊在感覺記憶中消退；少數通過注意過濾器，有些被複述後又丟失，還有少數進入長時記憶，需要時再從中提取（藍色）。教練可以通過這些做法幫助儲存：指令簡短、把新技能與已知技能聯繫起來、讓練習有意義、獎勵成功。</p>`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: "三種記憶儲存",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "學習的階段", sub: "認知階段、聯繫階段、自動化階段",
    body: `
      <p class="lede">菲茨與波斯納描述了學習者要經歷的三個階段。它們是連續譜上的各個時期，而不是界線分明的步驟。</p>
      ${tbl(['stage', "它是什麼樣子"], M.STAGES.map(x => [x.name, x.is]))}
      <p>圖中跟蹤的是一位假設的飛鏢選手：隨著練習的進行，她飛鏢的散布範圍縮小（示意值為 ${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')}），她的表現沿著一條學習曲線上升，這條曲線起初很陡，然後趨於平緩。</p>
      <ul>
        <li><b>認知階段</b>：學習者努力理解任務。教練使用示範、簡單的指令與大量積極的外在回饋。</li>
        <li><b>聯繫階段</b>：運動程式正在形成。學習者練習，開始感覺到錯誤（內在回饋）並加以糾正。許多人一直停留在這個階段。</li>
        <li><b>自動化階段</b>：技能已經自動化。注意力被騰出來用於戰術與環境；在壓力下表現依然穩定。回饋變成了表現回饋，關注細節。</li>
      </ul>
      <p>已經自動化的運動員如果改變技術，可能會退回到較早的階段，直到學會新的模式。</p>`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: "學習的階段",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "練習的類型", sub: "集中練習與分散練習、固定練習與變式練習、整體練習與分解練習",
    body: `
      <p class="lede">練習的組織方式會改變技能學得好不好。哪種類型合適，取決於技能、學習者以及學習所處的階段。</p>
      ${tbl(['practice', "它是什麼", "最適合"], M.PRACTICE.map(p => [p.name, p.is, p.when]))}
      <p>圖中為同一次訓練列出三種計劃。集中：連續練習 ${M.MASSED.work} 分鐘。分散：${M.DIST.blocks} 段，每段 ${M.DIST.work} 分鐘，中間休息 ${M.DIST.rest} 分鐘（練習：休息 = ${f(M.WORK_REST)}:1），同樣的 ${M.DIST.blocks * M.DIST.work} 分鐘練習分散在 ${M.total(M.DIST)} 分鐘裡。休息可以恢復體力並進行心理演練，疲勞也更輕，所以分散練習通常適合初學者與消耗體力的技能。</p>
      <p><b>整體—分解—整體</b>：學習者先嘗試完整的技能，再單獨練習薄弱的部分（這裡是網球發球的拋球），然後把它放回整體中。<b>漸進分解</b>練習（鏈式）一次加入一個部分。</p>
      <p><b>變式練習</b>可以建立<b>圖式</b>：讓運動員把動作適應新情境的一般規則，這對開放技能至關重要。心理練習（表象）能補充身體練習，對有經驗的運動員尤其如此。</p>`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: "三種練習計劃",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "轉帳", sub: "學習一種技能如何影響另一種",
    body: `
      <p class="lede">遷移是指學習或執行一項技能對另一項技能產生的影響。教練利用它來加快學習，並避免形成妨礙學習的習慣。</p>
      ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))}
      <p>示意曲線表示學習一項新技能 B：正遷移時，學習者起點更高，進步更快；負遷移時，舊習慣起初會拖低表現，但通過練習可以克服。</p>
      <p>其他類型：</p>
      <ul>
        <li><b>雙側遷移</b>：從一側肢體到另一側（先練強側手，再學弱側手運球會更快）。</li>
        <li><b>順向遷移</b>（先前的技能影響後來的技能）與<b>逆向遷移</b>（新技能影響之前學過的技能）。</li>
        <li><b>階段間遷移</b>：從練習中的專項練習到完整的比賽；練習應儘可能接近比賽。</li>
      </ul>
      <p>當技能共有某些成分（相似的動作、線索與決策），並且教練指出這種相似性時，最容易出現正遷移。刺激相似而反應不同時，最容易出現負遷移。</p>`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: "向新技能的遷移",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "回饋", sub: "內在回饋與外在回饋；結果回饋與表現回饋",
    body: `
      <p class="lede">回饋是關於一個動作的資訊，運動員用它來調整下一個動作。正是回饋把練習變成學習。</p>
      ${tbl(['type', "它是什麼"], M.FEEDBACK.map(x => [x.name, x.is]))}
      <p>圖中，一位高爾夫球手從 ${M.PUTT.dist} m 處推桿，球停在洞前 ${f(100 * M.PUTT.short)} cm 處。“差 ${f(100 * M.PUTT.short)} cm”是<b>結果回饋</b>（KR）：它說明發生了什麼，但沒說明為什麼。“擊球時桿面開了 ${M.PUTT.face}°”是<b>表現回饋</b>（KP）：它說明動作該改什麼。</p>
      <ul>
        <li>初學者（認知階段）需要簡單、積極的外在回饋與結果回饋；一次給太多資訊會讓他們不堪重負。</li>
        <li>高水平運動員利用內在回饋（動覺：他們能<i>感覺</i>到錯誤）與詳細的表現回饋，通常來自影片。</li>
        <li>每次嘗試之後都給回饋，可能造成依賴；逐步減少回饋（漸減回饋）有助於學習者依靠自己的感覺。</li>
      </ul>
      <p>好的回饋準確、具體，在動作之後及時給出，並且只限於一兩點。</p>`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: "對一次推桿的回饋",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "學習曲線", sub: "進步的形狀，以及平臺期",
    body: `
      <p class="lede">學習曲線把表現與練習量對應起來畫出來。它的形狀能說明這項技能、這位學習者與這種練習的一些情況。</p>
      ${tbl(['curve', "呈現的內容"], M.CURVES.map(c => [c.name, c.is]))}
      <p>圖中依次點亮各種形狀（示意）。真實學習者的曲線是起伏不平的；這裡的曲線經過了平滑處理。</p>
      <p><b>平臺期</b>是沒有進步的一段時期。原因包括疲勞、厭倦、缺乏動力、達到能力的極限、教練指導不當，或者技術改變正在鞏固。教練打破平臺期的辦法是變換練習、設定新目標、休息並給予新的回饋。</p>
      <p>表現不等於學習。曲線顯示的是當天的表現，它可能因疲勞或焦慮而下降，而學習仍在繼續；學習的好壞要看<b>保持</b>（間隔一段時間後）以及向新情境的<b>遷移</b>。</p>`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: "學習曲線",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "選擇性注意", sub: "過濾顯示的資訊",
    body: `
      <p class="lede">顯示中包含的資訊遠多於運動員能加工的。選擇性注意挑出相關線索，忽略其餘，使短時記憶有限的容量用在重要的事情上。</p>
      <p>圖中，一位接發球的網球選手放行了 ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')}（紅色），並過濾掉 ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}。</p>
      <ul>
        <li>良好的選擇性注意能加快反應時間，因為爭奪加工資源的刺激更少，也降低了分心的可能。</li>
        <li>高水平運動員知道<i>哪些</i>線索能預測將要發生的事（發球者的拋球、罰點球者的髖部），所以他們關注的線索更少、更早，因而能預判。</li>
        <li>注意可以通過練習來提高，也可以讓線索更醒目（明亮的球）、讓教練說出要觀察的線索，以及保持適當的激醒水平：太高時，注意會收窄得太厲害，以致錯過相關線索。</li>
      </ul>`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: "選擇性注意",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "注意風格：尼德弗(Nideffer)", sub: "寬廣或狹窄，內部或外部",
    body: `
      <p class="lede">尼德弗從兩個維度描述注意：<b>寬度</b>（寬，兼顧許多線索；窄，只注意一兩個）與<b>方向</b>（外部，指向環境；內部，指向自己的想法與感受）。兩者結合，得到四種風格。</p>
      ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))}
      <p>沒有哪種風格是最好的：運動員必須根據情境需要在它們之間<b>轉換</b>。高爾夫球手用寬的外部注意來判斷風向與果嶺，用寬的內部注意來規劃擊球，用窄的內部注意來預演並穩定心神，再用窄的外部注意來擊球。圖中的聚光燈就依這樣的順序在四種風格之間移動。</p>
      <p>錯誤來自處在錯誤的風格中，或者卡在某一種風格裡。激醒水平很高時，注意往往會收窄並轉向內部，所以承受壓力的球員可能看不到空位的隊友。訓練包括注意轉換練習、提示每種風格的賽前程式，以及心理學一章中的放鬆與表象技能。</p>`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: "尼德弗的注意風格",
  },
];

const store = x => ({ text: `${x.name}：容量 ${x.holds}；持續 ${x.lasts}。`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: "能力：天生的、穩定的特質，是技能的基礎。", facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}：一項習得的技能。`, facts: () => [["運用", sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: "四條連續譜：環境、連續性、肌肉、節奏。", facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: "技能在每個連續體上所處的位置。", facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: "記憶：在知覺與決策過程中會檢索長時記憶。", facts: () => [['holds', "運動程式、過往經驗"]] },
  flow: { text: "資訊在各階段之間流動。", facts: () => [['order', "輸入 → 知覺 → 決策 → 輸出 → 回饋"]] },
  lamps: { text: "選擇反應測試：N 個燈中有一個亮起。", facts: s => [["當前選項數", hickN(s)]] },
  hick: { text: "希克定律：RT = a + b log₂N。", facts: s => [['N', hickN(s)], ["反應時間", `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: "反應時間與資訊比特數的關係：一條直線。", facts: () => [['slope', `每比特 ${M.HICK.b} s`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: "選擇性注意：感覺記憶與短時記憶之間的一道過濾器。", facts: () => [['passes', "相關的少數幾項"]] },
  rehearsal: { text: "複述（練習）把資訊存入長時記憶；提取再把它帶回來。", facts: () => [["得益於", "重複、意義、組塊"]] },
  dartboard: { text: "飛鏢靶。", facts: () => [["顯示的飛鏢數", M.DARTS]] },
  darts: { text: "最後的十二支飛鏢：隨著練習，它們的散布範圍縮小（示意）。", facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: "學習曲線，三個階段用陰影標出。", facts: s => [['sessions', f(sessions(s))], ['performance', `最大值的 ${f(100 * M.perfAt(sessions(s)))}%`]] },
  massed: { text: "集中練習：不休息。", facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: "分散練習：練習被休息分隔開。", facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work} min，休息 ${M.DIST.rest} min`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: "整體—分解—整體：單獨練習薄弱部分，再放回整體。", facts: () => [['example', "網球發球的拋球"]] },
  now: { text: "練習進行的時間。", facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `${t.name}遷移：${t.is}。`, facts: () => [["開始時的效果", t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: "果嶺。", facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: "推桿：擊球時的桿面角度決定了方向。", facts: () => [['face', `${M.PUTT.face}° 張開`]] },
  golfball: { text: "球停在洞前。", facts: () => [["短少了", `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: "結果回饋：關於結果。", facts: () => [['here', `短了 ${f(100 * M.PUTT.short)} cm`]] },
  kp: { text: "表現回饋：造成這個結果的動作。", facts: () => [['here', `桿面張開 ${M.PUTT.face}°`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `${c.name}學習曲線：${c.is}。`, facts: () => [["練習進行到一半", `最終水平的 ${f(100 * c.fn(0.5))}%`]] }])),
  learner: { text: "一位學習者沿曲線前進", facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: "選擇性注意：相關線索通過，其餘被過濾掉。", facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: "顯示：接球者可能注意到的每一條線索。", facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: "注意的焦點，在各種風格之間轉換。", facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};

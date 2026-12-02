// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>輸入</th><th>迴圈後的 total</th><th>顯示</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age（輸入）</th><th>預期</th><th>實際</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>失敗</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max？</th><th>之後的 max</th><th>DISPLAY 顯示</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "第 1 章", title: "創意開發", sub: "協作、設計與除錯",
    body: `
      <p class="lede">程式不是一次寫成的。它們要經過調查、設計、粗略建構、測試與重新審視，一圈又一圈，直到做到使用者所需要的。</p>
      <p>圖形執行一種常見的開發流程：<b>${list(M.PHASES)}</b>。紅球是手邊的工作；在每一站，它都可能把團隊送回較早的階段。每繞一圈，程式（藍色）就更完整一些：經過 ${M.LAPS} 圈後是版本 ${M.LAPS}。</p>
      <p>流程可以是有序且有意為之的，依計畫進行各階段；也可以是探索式的，嘗試各種想法並保留可行的。流程有很多種；這四個階段是大多數流程共有的。</p>
      <p>本章是 AP Computer Science Principles 的大概念 1，<b>創意開發</b>：占選擇題考試的 ${M.EXAM.weight}。內容涵蓋共同合作（1.1）、程式做什麼以及輸入與輸出是什麼（1.2）、程式如何設計、建構與記錄文件（1.3），以及如何找出並修正錯誤（1.4）。它也是 <b>Create 表現任務</b>的工作，也就是本章的最後一頁。</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "開發流程，一圈一圈",
  },
  {
    kicker: '1.1', title: "運算創新", sub: "以及讓它們更好的不同觀點",
    body: `
      <p class="lede"><b>運算創新</b>包含一個程式作為其功能不可或缺的一部分。</p>
      <p>它可以是<b>實體的</b>，像自駕車；<b>非實體的運算軟體</b>，像影像編輯軟體；或<b>非實體的運算概念</b>，像電子商務。</p>
      <p>創新透過<b>協作</b>而改進。有效的協作產生的創新，反映了設計它的人們的才能與觀點的多元性，而<b>多元的觀點有助於避免偏誤</b>：成員都有相同經驗的團隊，傾向於為那種經驗打造產品。</p>
      <p>圖形是一個假想的團隊，列出它的應用程式必須處理的各種情況。${M.PEOPLE[0].name} 單獨只想到 ${M.CASES} 個中的 ${M.ALONE} 個。三位開發者合起來想到 ${M.TEAM} 個。其餘的來自<b>諮詢使用者</b>：${M.CASES} 個中的 ${M.ALL} 個。</p>
      <p>這就是諮詢與和使用者溝通很重要的原因。從潛在使用者收集的資訊，幫助開發者從多元的觀點理解程式的目的，並建立完全納入這些觀點的程式。</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "不同觀點，加在一起",
  },
  {
    kicker: '1.1', title: "共同合作", sub: "配對程式設計、線上工具、人際技能",
    body: `
      <p class="lede">團體以常見的協作模式開發創新。其一是<b>配對程式設計</b>。</p>
      <p>兩位程式設計師共用一台電腦。<b>駕駛</b>（紅色）輸入程式碼；<b>領航員</b>（藍色）在每一行寫下時審閱它，抓出錯誤並預先思考。圖形進行到一半時，他們交換角色：角色跟著鍵盤走，而不是跟著人。他們正在寫的程式就是下一頁的那個。</p>
      <p><b>線上工具</b>讓程式設計師分享想法與文件並給予回饋，不論他們是否在同一間房間工作，以此支援協作。</p>
      <p>有效的團隊會練習<b>人際技能</b>，包括但不限於：</p>
      <ul><li><b>溝通</b>：清楚說出你正在做什麼以及為什麼，並且傾聽；</li>
      <li><b>建立共識</b>：得出整個團隊都能支持的決定；</li>
      <li><b>衝突解決</b>：在不傷害團隊的情況下，解決對工作的歧見；</li>
      <li><b>協商</b>：權衡不同成員的需求，以達成協議。</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "駕駛與領航員",
  },
  {
    kicker: '1.2', title: "程式與程式碼片段", sub: "程式做什麼，以及如何做",
    body: `
      <p class="lede"><b>程式</b>是一組程式敘述，當電腦執行時完成一項特定任務。程式通常也稱為<b>軟體</b>。</p>
      ${pre(M.AVG)}
      <p><b>程式碼片段</b>是一組程式敘述，屬於程式的一部分：這裡是第 ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1} 行的迴圈（圖形中的藍色部分）。</p>
      <p>程式可以<b>概略地</b>描述它做什麼：「它顯示使用者輸入的三個數字的平均。」也可以<b>更詳細地</b>描述它做什麼，以及它的敘述如何做到：「它把 <code>total</code> 設為 0；三次，把一個數字讀入 <code>n</code> 並加到 <code>total</code>；然後顯示 <code>total / 3</code>。」</p>
      <p>程式需要能<b>處理各種輸入</b>與情況。圖形把它執行了兩次：</p>
      ${avgTable}
      <p>它的<b>行為</b>是它在執行期間如何運作，通常以使用者如何與它互動來描述：使用者輸入三個數字，出現一個數字。</p>
      <p>每個創新都有一個<b>目的</b>：解決一個問題，或透過創意表達追求某個興趣。理解目的的開發者，更能開發出這個程式。</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "一個程式，在兩組輸入上執行",
  },
  {
    kicker: '1.2', title: "輸入與輸出", sub: "資料進、資料出，形式多樣",
    body: `
      <p class="lede"><b>程式輸入</b>是送給電腦、由程式處理的資料。<b>程式輸出</b>是從程式送到某個裝置的任何資料。</p>
      <p>兩者都有多種形式：<b>觸覺</b>（觸碰、震動）、<b>聲音</b>（說出的字、聲音）、<b>視覺</b>（相機影像、螢幕）或<b>文字</b>。圖形依序把每種形式的一個輸入送進程式，並把每種形式的一個輸出送出程式。</p>
      <p>輸入可以來自<b>使用者</b>或<b>其他程式</b>；右下角的文字輸出會送到另一個程式，對那個程式而言它是輸入。</p>
      <p>輸入通常會影響程式產生的輸出。而輸出通常根據程式的輸入<b>或它先前的狀態</b>：它儲存的值。這個程式對收到的輸入保持一個計數（藍色），所以同樣的螢幕觸碰，第二次可能產生不同的輸出。</p>
      <p>在上一頁的平均程式中，對 <code>INPUT()</code> 的三次呼叫是它的輸入，而 <code>DISPLAY</code> 把輸出送到螢幕。</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "輸入進，輸出出",
  },
  {
    kicker: '1.2', title: "事件", sub: "被觸發時才執行的敘述",
    body: `
      <p class="lede"><b>事件</b>與一個動作相關聯，並為程式提供輸入資料。</p>
      <p>按下按鍵、點擊滑鼠、啟動程式，或發生任何其他影響執行流程的已定義動作時，就會產生事件。</p>
      <p>在<b>事件驅動程式設計</b>中，程式敘述是在被觸發時執行，而不是依循序的控制流程。沒有任何東西從頂端一行接一行地執行：每個事件執行處理它的程序，然後程式等待下一個事件。</p>
      ${pre(M.EV_LINES)}
      <p>考試參考表沒有事件語法，所以這裡每個處理程序是一個程序，並由一個假想的環境在事件發生時呼叫它。圖形中程式啟動，按鈕被點擊三次，按下一個按鍵，再點擊按鈕一次。顯示的值是 ${M.EV_TRACE.at(-1).out.join(', ')}。</p>
      <p><code>count</code> 屬於整個程式，所以每次點擊的輸出，取決於它之前的事件。</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "事件與它們的處理程序",
  },
  {
    kicker: '1.3', title: "開發流程", sub: "迭代式與漸進式",
    body: `
      <p class="lede">開發流程可以是有序且有意為之的，也可以是探索性質的。流程有很多種；多數使用<b>調查與反思</b>、<b>設計</b>、<b>製作原型</b>與<b>測試</b>這幾個階段。</p>
      <p><b>迭代式</b>流程要求在整個過程中，依據回饋、測試或反思進行改良與修訂。這可能需要重新回到較早的階段。在下面那一列中，整個程式從第一回合就存在，只是粗略；每一輪回饋（紅色）都把它送回去，每個部分也都變得更完整。</p>
      <p><b>漸進式</b>流程把問題分成較小的部分，並確保每一部分都能運作之後，才加入整體。在上面那一列中，一次建構並測試一個部分，只有在它的測試通過後才加入整體。</p>
      <p>兩者並非對立。多數團隊兩者並用：他們一部分一部分地建構，並在回饋到來時修訂每個部分與整體。</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "漸進式與迭代式",
  },
  {
    kicker: '1.3', title: "調查與設計", sub: "需求、規格、分鏡腳本、模組",
    body: `
      <p class="lede">程式的設計始於<b>調查</b>，以確定它的<b>需求</b>。</p>
      <p>調查找出程式的限制，以及將使用它的人的關切與興趣。可以透過 ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))} 來進行。</p>
      <p><b>程式需求</b>描述程式如何運作，可能包含它必須提供的使用者互動的描述。程式的<b>規格</b>定義它的需求。以一個預訂圖書館自習室的假想應用程式為例：${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}。</p>
      <p><b>設計階段</b>概述如何完成規格。它可能包含：</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>圖形畫出其中兩項：介面的<b>分鏡腳本</b>，每個步驟一個畫面，由使用者的點擊帶著他們從一個畫面到下一個；以及組織成<b>模組</b>的程式，每個需求一個模組。</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "從調查到設計",
  },
  {
    kicker: '1.3', title: "文件", sub: "並標明他人的程式碼",
    body: `
      <p class="lede"><b>程式文件</b>是對程式碼片段、事件、程序或程式的功能，以及它如何被開發的書面描述。</p>
      <p><b>註解</b>是寫進程式中、供人閱讀的一種文件；它們不影響程式如何執行。並非所有程式設計環境都支援註解，考試參考表也沒有，所以圖形中每個程序的文件改放在它旁邊。</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code> 回傳 ${M.average(M.DOC_EX)}。文件是在<b>整個開發過程中</b>撰寫的：<code>average</code> 的卡片隨著它的程式碼一起成長。它有助於開發與維護正確的程式，不論是單獨一人還是團隊，因為下一個讀者（常常是日後的作者）能看出每個部分是做什麼用的。</p>
      <p>對任何共同開發或來自其他來源的程式碼片段，<b>標明出處</b>很重要。標明可以寫在程式文件中，並且應包括<b>來源或原作者的姓名</b>。圖形中，<code>isEven</code>（藍色）來自另一個來源，它的卡片也這麼說明。</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "文件與出處標示",
  },
  {
    kicker: '1.4', title: "語法、執行階段與邏輯錯誤", sub: "各自何時顯現",
    body: `
      <p class="lede">三個程式，每個都應顯示 <code>[${M.SCORES.join(', ')}]</code> 中的每個分數；每個程式各有一處錯誤。</p>
      <p><b>語法錯誤</b>是程式中不符合程式語言規則的錯誤。第一個程式的第 ${M.LANES[0].bad + 1} 行缺少右括號。程式根本無法執行：沒有任何一行被執行，也不顯示任何內容。</p>
      <p><b>執行階段錯誤</b>是程式執行期間發生的錯誤；各程式語言定義自己的執行階段錯誤。第二個程式在顯示之前先把 <code>i</code> 加 1，所以它顯示 ${L1.out.join(' and ')}，然後存取 <code>scores[${M.SCORES.length + 1}]</code>。依參考手冊，小於 1 或大於串列長度的索引是錯誤，程式隨即終止。</p>
      <p><b>邏輯錯誤</b>是演算法或程式中導致其行為不正確或出乎意料的錯誤。第三個程式少重複了一次。沒有任何東西阻止它：它一路執行到結束，卻只顯示了 ${M.SCORES.length} 個分數中的 ${L2.out.length} 個。只有把輸出與預期輸出對照，才能發現這個錯誤。</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>修正後，第 3 行是 <code>REPEAT LENGTH(scores) TIMES</code>。</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "三種錯誤",
  },
  {
    kicker: '1.4', title: "溢位錯誤", sub: "超出範圍的數",
    body: `
      <p class="lede">當電腦嘗試處理超出已定義值範圍的數時，就會發生<b>溢位錯誤</b>。</p>
      <p>許多程式語言以固定的位元數儲存整數，這限制了值的範圍。以一種假想的語言為例，它以 ${M.BITS} 位元儲存整數：它能容納的最大值是 ${M.bits(M.BIG)}，也就是 ${M.BIG}。</p>
      <p>圖形從 ${M.OV_FROM} 開始往上數。每一步都翻轉改變的位元。到了 ${M.BIG}，加 1 需要第五個位元（${M.BIG + 1} 是 ${(M.BIG + 1).toString(2)}），而儲存空間只有 ${M.BITS} 個：溢位。接下來會怎樣取決於語言：有些會因錯誤而停止，有些則保留放得下的位元，帶著錯誤的值繼續（這裡是 0）。</p>
      <p>真實的語言使用更多位元，所以它們的上限大得多，但仍然是上限。考試參考表上的語言則不同：在那裡，整數的大小只受電腦記憶體限制。</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "4 位元的儲存溢位了",
  },
  {
    kicker: '1.4', title: "測試", sub: "已定義的輸入，預期的輸出",
    body: `
      <p class="lede"><b>測試</b>使用明確定義的輸入，確認演算法或程式產生預期的結果。程式設計師根據測試結果修改程式。</p>
      <p>假設某間戲院的<b>需求</b>如下：年齡未滿 ${T.child} 歲，或 ${T.senior} 歲以上，票價為 $${T.low}；其他人付 $${T.full}。需求告訴測試者要試哪些輸入，以及每個輸入該得到什麼結果。</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>好的測試輸入要能呈現<b>不同的預期結果</b>，並落在輸入資料<b>極端值（最小與最大）上或剛好超出一點</b>的地方，因為錯誤最常出現在那裡：這裡是某個邊界兩側的 ${T.child - 1} 和 ${T.child}、另一個邊界兩側的 ${T.senior - 1} 和 ${T.senior}，以及最小的年齡 0。</p>
      ${testTable}
      <p>在 ${M.FAILS.join(', ')} 的測試失敗了：程式寫的是 <code>age ≥ ${T.senior - 1}</code>，而需求的意思是 <code>age ≥ ${T.senior}</code>，這是邏輯錯誤。用 40 這種一般的年齡去測，永遠找不到它。</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "price(age) 的測試案例",
  },
  {
    kicker: '1.4', title: "找出並修正錯誤", sub: "追蹤、視覺化、除錯、顯示",
    body: `
      <p class="lede">找出並更正錯誤的有效方法：<b>測試案例</b>、<b>手動追蹤</b>、<b>視覺化</b>、<b>除錯器</b>，以及<b>加入額外的輸出敘述</b>。</p>
      <p><code>findMax</code> 應該回傳串列中最大的數。用 <code>[${M.MAX_IN.join(', ')}]</code> 測試時，它回傳 ${num(M.MAX_RET[0])}，而不是 ${num(M.MAX_WANT)}。為了找出原因，程式設計師在迴圈內加入 <code>DISPLAY(max)</code>（藍色）：一個額外的輸出敘述。</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p><b>手動追蹤</b>，每個元素一列：</p>
      ${traceTable}
      <p><code>max</code> 從未改變：沒有元素大於 0。<b>除錯器</b>也會顯示同樣的情形，做法是暫停程式並顯示它的變數（圖中的格子，是程式狀態的<b>視覺化</b>）。錯誤在第 ${M.MAX_BAD + 1} 行：<code>max</code> 從 0 開始，比全為負數的串列中每個元素都大。</p>
      <p>修正方式是 <code>${esc(M.MAX_FIX.trim())}</code>：從串列中的一個元素開始。再執行一次，額外的輸出顯示 ${M.MAX_TR[1].at(-1).out.map(num).join(', ')}，並回傳 ${num(M.MAX_RET[1])}。接著把額外的 <code>DISPLAY</code> 移除。</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "對 findMax 除錯",
  },
  {
    kicker: '1.1–1.4', title: "Create 表現任務", sub: "你自己的程式，以及與它有關的問題",
    body: `
      <p class="lede"><b>Create 表現任務</b>是把本章學到的內容付諸實作：自選一個程式，運用 1.1–1.4 的開發流程、文件與測試來完成。</p>
      <p>你要在 <b>AP Digital Portfolio</b> 中提交三樣東西：<b>程式碼</b>、程式執行的<b>影片</b>，以及<b>個人化專題參考（PPR）</b>。課堂上至少會給你 ${M.EXAM.ptHours} 小時來完成。你的程式必須包含某些元素，例如串列和程序。</p>
      <p>考試當天要做<b>書面作答</b>：${M.EXAM.wrMin} 分鐘、${M.EXAM.wrQs} 題，都是關於你自己 PPR 中的程式碼，作答時可以看到它。</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>任務與書面作答合計占 AP 成績的 ${M.EXAM.ptShare}；選擇題考試（${M.EXAM.mcq} 題、${M.EXAM.mcqMin} 分鐘）占其餘的 ${M.EXAM.mcqShare}。</p>
      <p>所以本章的問題會回到你自己的程式：它的目的與功能是什麼、輸入與輸出是什麼、你測試了什麼、用了哪些輸入，以及你發現並修正了什麼錯誤。</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "先提交，再作答",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `一種常見的開發流程：${list(M.PHASES)}。任何階段都可以把工作送回較早的階段。`, facts: s => [["目前階段", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "手上的工作，從一個階段移到下一個階段。測試與反思的回饋會讓它再走一輪。", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "每一輪之後程式都更完整：先有粗略的原型，再依測試與反思的發現加以改進。", facts: s => [["已建立的版本", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `${M.CASES} 個假設的應用程式必須處理的需求與情境（有人想到之後會變成藍色）。`, facts: () => [["一位開發者", `${M.ALONE} of ${M.CASES}`], ["三位開發者", `${M.TEAM} of ${M.CASES}`], ["並諮詢使用者", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "三位經驗不同的開發者，以及他們諮詢的使用者。每個人都補上其他人漏掉的情況：多元的觀點有助於避免偏誤。", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "一台電腦、一副鍵盤，由兩人共用。", facts: s => [["已寫的行數", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "配對程式設計：駕駛者負責寫，領航者檢查每一行並想在前面。兩人定期交換角色。", facts: s => [["目前駕駛", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "程式：執行時完成特定任務的一組敘述。這個程式會顯示使用者輸入的三個數的平均值。", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "程式碼片段：屬於程式一部分的敘述。這一段是讀入三個輸入並持續累加總和的迴圈。", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "程式執行時的變數：total 是目前的總和，n 是剛讀入的輸入。", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "它的輸入由使用者輸入，並由 INPUT() 讀取；它的輸出顯示在螢幕上。", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "程式接收輸入並送出輸出。它會記錄收到的輸入次數：輸出取決於這個儲存的狀態，而不只是輸入。", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "各種形式的輸入：觸覺、聲音、視覺和文字。輸入可以來自使用者，也可以來自另一個程式。", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "輸出：從程式送到裝置的資料，形式相同。", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "資料的流動：輸入給程式處理，輸出從程式送到裝置。", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "三個程序，各自在事件發生時執行，而不是從頭依序執行：事件驅動程式設計。", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "會產生事件的動作：程式啟動、滑鼠點擊、按下按鍵。", facts: () => [["迴圈中的事件", `${M.EVENTS.length}`]] },
  event: { text: "事件：與某個動作相關聯，它為程式提供輸入並觸發處理常式。", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "count（所有處理常式共用）以及到目前為止顯示的值。", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "漸進式：把問題拆成小塊；每一塊都先做到能運作並測試過，再併入整體。", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "迭代式：整個程式在每一輪依回饋、測試或反思加以改進與修訂。", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `4 個中的 ${p.k + 1} 個` : '—']]; } },
  feedback: { text: "回饋：測試、使用者與反思的發現，把工作送回較早的階段。", facts: () => [] },
  investigate: { text: "調查：找出需求、限制，以及將使用這個程式的人的顧慮與興趣。", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "規格：定義需求，說明程式必須如何運作，以及它必須提供的互動。", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "分鏡腳本：一個畫面一個畫面畫出使用者介面，順序就是使用者看到的順序。", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "程式被組織成模組：功能元件，每項需求一個。", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "兩個程序。第一個由團隊撰寫；第二個（藍色）改寫自其他來源。", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "文件：說明每個程序的功能以及開發過程，在寫程式的同時撰寫。", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "來自其他來源的程式碼。可以使用它；但必須標明出處或原作者。", facts: () => [["標明於", "文件中"]] },
  syntax: { text: "語法錯誤：違反了語言的規則（例如少了一個括號）。程式完全無法執行。", facts: () => [['displays', 'nothing']] },
  runtime: { text: "執行階段錯誤：在程式執行時發生。這裡串列的索引超出了串列的末端，使程式停止。", facts: () => [["停止前已顯示的內容", L1.out.join(' ')]] },
  expect: { text: "三個程式原本都應該顯示的內容：依序顯示每一個分數。", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "邏輯錯誤：程式執行到結束，但行為不正確。只有與預期的輸出比較才看得出來。", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `${M.BITS} 位元的儲存空間可存放整數 0 到 ${M.BIG}。藍色方塊是 1。`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1}（放不下）` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}，需要 ${M.BITS + 1} 位元：超出儲存空間能存放的範圍。`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "受測的程序。第 3 行在年長者的邊界有邏輯錯誤。", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["應為", M.PRICE_FIX.trim()]] },
  tests: { text: "測試案例：明確定義的輸入，各自搭配需求預期的輸出。藍色通過；紅色失敗。", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "findMax，加了一個額外的 DISPLAY（藍色）來觀察 max 的變化。第二次執行時，第 3 行已修正。", facts: s => [["第 3 行", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "測試輸入。正在檢視的元素是紅色。", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "程序執行時的 num 和 max：除錯器在暫停程式時顯示的內容。", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "額外的 DISPLAY(max) 在每個元素之後顯示的內容：讓錯誤看得見。", facts: () => [["依原來所寫", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "Create 表現任務：你的程式碼、程式執行的影片，以及你的個人化專題參考。", facts: () => [["課堂時間", `至少 ${M.EXAM.ptHours} 小時`]] },
  portfolio: { text: "AP Digital Portfolio，任務在這裡提交。", facts: () => [["任務 + 書面作答", `占成績的 ${M.EXAM.ptShare}`]] },
  written: { text: "課程結束時的書面作答：關於你自己 PPR 中程式碼的問題，作答時可以看到它。", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>呼叫</th><th>預期</th><th>回傳</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>欄位</th><th>型別</th><th>預設值</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "第 3 章", title: "建立類別", sub: "藍圖與它所產生的物件",
    body: `
      <p class="lede"><b>類別</b>是一份藍圖：規定每個物件保存哪些資料、能做哪些事。由它產生的每個物件，都是這個類別的<b>實例</b>，並且有各自的值。</p>
      <p>下面是一個遊戲玩家的小型類別（本章一路用到的範例）。它保存兩項資料，分數與生命數，並有一個建構子和兩個方法：</p>
      ${pre(M.BLUEPRINT)}
      <p>圖中依序執行三次建構子呼叫：</p>
      ${pre(M.STAMP_CALLS)}
      <p>每個 ${c('new')} 都產生一個獨立的物件，各有自己的 ${c('score')} 與 ${c('lives')}。${c(M.STAMP[0].v)}、${c(M.STAMP[1].v)} 與 ${c(M.STAMP[2].v)} 本身並不存放物件：每一個存放的是指向某個物件的<b>參考</b>（箭頭）。一個類別，三個物件，三種不同的狀態。</p>
      <p>單元 1 與單元 2 用的是別人寫好的類別（${c("繩")}、${c("Math")}）。本章是 AP Computer Science A 的單元 3，<b>建立類別</b>，占選擇題分數的 10–18%：先用抽象化來設計類別（3.1），並思考程式的影響（3.2）；然後動手寫一個：它的結構（3.3）、建構子（3.4）、方法（3.5–3.6）、類別變數與類別方法（3.7）、作用域（3.8）與 ${c('this')}（3.9）。自由作答題第 2 題「類別設計」，要你寫出像這樣的一整個類別。</p>
      <p>Java 的類別之間也可以互相繼承；設計與撰寫繼承不在 AP 課程範圍內，本章也不使用。</p>
    `,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "一個類別，三個物件",
  },
  {
    kicker: '3.1', title: "抽象化", sub: "做什麼，而不是怎麼做",
    body: `
      <p class="lede"><b>抽象化</b>藉由聚焦在主要概念來降低複雜度：把與眼前問題無關的細節藏起來，把有關的細節集中在一起。</p>
      <p><b>資料抽象化</b>把一份資料的意義與它的表示方式分開。${c('score')} 為一個數字命名；使用 ${c("Player")} 的程式碼處理的是「分數」，完全不必管它如何儲存。資料可以是單一變數，也可以是一組資料，例如類別的欄位。</p>
      <p><b>程序抽象化</b>為一個處理過程取名字，讓人只要知道方法<i>做什麼</i>，不必知道<i>怎麼做</i>，就能使用它。呼叫這個方法的人只需要它的簽章和它回傳什麼：</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} 把 ${c('t')} 設為 ${M.SUM_T}。後來程式設計師把逐一加總 ${M.SUM_ADDS(M.SUM.n)} 個數字的迴圈，換成一條公式，不論 ${c('n')} 是多少，都只需要同樣的三個運算（一次加法、一次乘法和一次除法）：</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} 仍然回傳 ${M.sumFormula(M.SUM.n)}。因為簽章和方法所做的事保持不變，內部實作可以改動（更快、更有效率、更省儲存空間），<b>不必通知方法的使用者</b>：任何地方的呼叫都不用修改。圖中把兩個版本都跑一遍，在蓋子蓋著的情況下抽換方法主體。</p>
    `,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "一個簽章，兩種主體",
  },
  {
    kicker: '3.1', title: "設計類別", sub: "先有屬性與行為，再寫程式碼",
    body: `
      <p class="lede">寫類別之前，先設計它：它的<b>屬性</b>（資料）與<b>行為</b>（方法）。設計可以用自然語言寫出，也可以畫成圖。</p>
      <p>用自然語言來說：<i>一名玩家有分數、生命數和在棋盤上的位置；所有玩家共用一個已建立人數的計數。玩家可以回報自己的分數、獲得分數，以及進行一個回合：擲骰子、移動，並檢查是否獲勝。</i>圖中的示意圖說的是同樣的內容，並列出每個屬性與行為。</p>
      <p><b>屬性</b>是定義在類別中、位於任何方法或建構子之外的資料抽象化。<b>實例變數</b>是屬性中，其值對每個實例都獨一無二的那一種（每位玩家各自的 ${c('score')}）。<b>類別變數</b>是由所有實例共用的屬性（那唯一的 ${c('count')}，3.7）。</p>
      <p><b>方法分解</b>把較大的行為拆成較小的行為，每個行為一個方法：</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>每一段都很短、有名字，而且可以重複使用：其他任何會移動玩家的程式碼，都呼叫 ${c('move')}，而不是重複寫它的程式碼。程序抽象化也可以把數個行為共有的部分抽出來，使程式碼一般化，而不是重複。重複使用可以管理複雜度。</p>
      <p><b>參數使方法一般化</b>。${c('addPoints(int pts)')} 可以加上任意數量的分數；若沒有參數，你就需要 ${c('addTen()')}、${c('addFifty()')} 等等。一個方法就能服務整個範圍的引數。</p>
    `,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "一份設計，以及被分解的一個行為",
  },
  {
    kicker: '3.2', title: "程式設計的影響", sub: "可靠性、影響與法律",
    body: `
      <p class="lede"><b>系統可靠性</b>是指程式在所述條件下，依預期完成它的工作而不出錯。程式設計師會在各種條件下測試，使程式盡可能可靠。</p>
      <p>這個方法的用意是求出部分占整體的百分比（所述條件：${c('whole')} 大於 0）：</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>前 ${M.TEST_RES.findIndex(t => !t.pass)} 個測試通過，如果測試者就此停手，就會以為已經完成。其餘的都失敗：${c("part / whole")} 是整數除法，只要部分小於整體，結果就是 0。${M.TESTS_FAILED} 個中有 ${M.TESTS.length} 個失敗。先乘再除，${c(M.PCT_FIX)}，則 ${M.TESTS.length} 個全部通過。</p>
      <p>程式會對<b>社會、經濟與文化</b>造成影響，有好的，也有壞的。一個為了滿足需求或解決問題而寫的程式，可能產生超出原本用途的<b>非預期有害影響</b>：假設有一款導航應用程式，本來是為了替駕駛省時間，卻把大量車流導入安靜的住宅街道。</p>
      <p><b>法律問題與智慧財產權</b>：程式設計師常會重複使用別人以<b>開放原始碼</b>發布的程式碼，在授權條款的規範下可自由使用。沒有以開放原始碼發布的程式碼屬於其擁有者：要放進你的程式之前，必須取得擁有者的<b>許可</b>，通常還要付費購買。</p>
    `,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "在各種條件下測試",
  },
  {
    kicker: '3.3', title: "類別的結構", sub: "public、private 與封裝",
    body: `
      <p class="lede"><b>資料封裝</b>把類別的實作細節對其他類別隱藏起來。關鍵字 ${c('public')} 與 ${c('private')} 決定誰能使用類別、它的資料、它的建構子和它的方法。</p>
      <p>${c('private')} 把存取限制在宣告它的類別內；${c('public')} 則允許類別之外的存取。在本課程中，<b>類別一律是 ${c('public')}</b>，並以關鍵字 ${c('class')} 宣告，而且<b>建構子一律是 ${c('public')}</b>。</p>
      <p><b>實例變數</b>屬於物件：每個物件各有一份。要封裝它們，就把存取限制在類別內：除非類別的規格另有說明，否則宣告為 ${c('private')}。</p>
      <p>方法則兩種都可以。${c('public')} 方法可從類別內外呼叫；${c('private')} 方法（如上一頁的 ${c('rollDie')}）則只能從類別內部呼叫。</p>
      <p>圖中，另一個類別裡的程式碼用兩種方式嘗試進入：</p>
      ${pre(M.ANAT_CALLS)}
      <p>第二行無法編譯：<i>${M.ANAT_ERR}</i>。第三行經過一個 public 方法，也就是牆上的一道門，${c('score')} 變成 ${P.s + M.ANAT.add}。只有 ${c("Player")} 自己的方法會碰它的欄位，所以它可以檢查或改變欄位的保存方式，而不會弄壞任何其他類別。</p>
    `,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "private 欄位，public 的門",
  },
  {
    kicker: '3.4', title: "建構子", sub: "設定物件的第一個狀態",
    body: `
      <p class="lede">物件的<b>狀態</b>是它在某一時刻的屬性與其值，由它的實例變數定義。玩家<i>有</i>分數，<i>有</i>生命數：這是一種<b>has-a</b> 關係。</p>
      <p><b>建構子</b>設定物件的初始狀態，其中應包含每個實例變數的起始值。它與類別同名，而且沒有回傳型別：</p>
      ${pre(M.CTOR)}
      <p>當 ${c(M.CTOR_CALL)} 執行時，圖會顯示每一步：</p>
      <ol><li>${c('new')} 為新的 ${c("Player")} 物件配置記憶體（它的欄位一開始是 0）。</li>
      <li>建構子的參數接收引數：${c('s')} 是 ${P.s}，${c('l')} 是 ${P.l}。</li>
      <li>主體把它們複製到欄位：${c('score')} 變成 ${P.s}，${c('lives')} ${P.l}。</li>
      <li>參數消失，指向新物件的參考被回傳，存進 ${c('p')}。</li></ol>
      <p>建構子的參數（如果有的話），提供用來初始化實例變數的資料。</p>
    `,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3)，一步一步來",
  },
  {
    kicker: '3.4', title: "預設建構子", sub: "沒有寫建構子的時候",
    body: `
      <p class="lede">如果一個類別完全沒有建構子，Java 會提供一個沒有參數的建構子，也就是<b>預設建構子</b>，而且每個實例變數都會得到其型別的<b>預設值</b>。</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>數值從零開始，boolean 是 ${c('false')}，而每個參考型別（${c("繩")}，或任何類別）是 ${c('null')}：${c('m.room')} 還不參考任何物件。</p>
      <p>只有在類別沒有任何建構子時，Java 才會提供預設建構子。${c("Player")} 有自己的建構子，所以 ${c(M.NO_DEFAULT.code)} 無法編譯（<i>${M.NO_DEFAULT.err}</i>）。</p>
    `,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "預設值",
  },
  {
    kicker: '3.5', title: "會回傳的方法", sub: "void 與非 void",
    body: `
      <p class="lede"><b>void</b> 方法不回傳值：它的標頭在方法名稱前有 ${c('void')}。<b>非 void</b> 方法回傳單一個值：它的標頭以回傳型別取代 ${c('void')}。</p>
      <p>在非 void 方法中，會計算一個與回傳型別相容的 ${c('return')} 運算式，並回傳該值：這是<b>傳值回傳</b>。</p>
      ${pre(M.LEVEL)}
      <p>${c('return')} 關鍵字把控制流程送回方法（或建構子）被呼叫的地方。位於選擇或迭代敘述內的 ${c('return')}，會中止該敘述並立刻離開方法。追蹤 ${c(M.LEVEL_CALL)}：</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} 是 ${t.level}：${M.LV.points} &lt; ${t.level * M.LV.step} 為 ${t.test}${t.test ? `，所以 ${c("return level;")} 送回 ${t.level}` : ''}。</li>`).join('')}</ul>
      <p>${c('lv')} 是 ${M.LV_RET}。迴圈不再檢查它的條件，${c(`return ${M.LV.top};`)} 在這次呼叫中不會執行。</p>
      <p>放在 ${c('return')} 之後依序排列的程式碼永遠不會執行。Java 拒絕編譯同一個區塊中緊接在 ${c('return')} 之後的敘述（<i>${M.UNREACH.err}</i>）：</p>
      ${pre(M.UNREACH.code)}
    `,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return，跳出迴圈",
  },
  {
    kicker: '3.5', title: "存取方法與修改方法", sub: "讀取欄位，改變欄位",
    body: `
      <p class="lede"><b>存取</b>方法讓其他類別的物件取得實例變數或類別變數之值的一份複本。它是非 void 的。</p>
      <p><b>修改</b>方法（mutator）會改變實例變數或類別變數的值。它通常是 void。</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>圖中執行：</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} 是修改方法：${c('score')} 從 ${M.AM_TRACE[0].score} 變成 ${M.AM_TRACE[1].score}。${c('getScore()')} 是存取方法：${c('s')} 得到一份複本 ${M.AM_TRACE[2].s}，之後改變 ${c('s')} 並不會動到物件。${c('loseLife()')} 是修改方法：${c('lives')} 從 ${M.AM_TRACE[2].lives} 變成 ${M.AM_TRACE[3].lives}。</p>
      <p>private 欄位加上存取方法與修改方法，就是封裝的實際運作：其他類別只能以類別允許的方式讀取和改變玩家（${c('lives')} 只能減少，而且只能透過 ${c('loseLife()')} 一次減 1）。</p>
    `,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "一個修改方法、一個存取方法、一個修改方法",
  },
  {
    kicker: '3.5', title: "基本型別參數", sub: "參數得到的是一份複本",
    body: `
      <p class="lede">有參數的方法透過參數接收值，並用這些值完成它的工作。當引數是基本值時，參數會以該值的一份<b>複本</b>初始化。</p>
      <p>假設 ${c('addPoints')} 是這樣寫的，在最後把它的參數重設：</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>這次呼叫把 ${M.PR.bonus} 從 ${c('bonus')} 複製到 ${c('pts')}。${c("score += pts;")} 使分數變成 ${M.PR_SCORE}。${c("pts = 0;")} 只改變複本：<b>對參數的改變不會影響引數</b>。方法回傳時，${c('pts')} 就消失了，最後一行印出 ${M.PR_PRINT}。</p>
    `,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "值的一份複本",
  },
  {
    kicker: '3.6', title: "傳遞參考", sub: "指向同一個物件的第二支箭頭",
    body: `
      <p class="lede">當引數是物件參考時，參數會以<b>該參考的一份複本</b>初始化。並不會產生新的、獨立的物件複本：參數和引數參考的是同一個物件。</p>
      <p>如果該物件是可變的，方法就可以用這個參考來改變它的狀態。在類別 ${c("Coach")} 中：</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>這次呼叫把 ${c('p')} 的參考複製到 ${c('q')}：兩支箭頭，一個物件。</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} 改變那個物件。${c('p')} 看得到這項改變：它的 score 現在是 ${M.REF_PRINT}。</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} 只移動 ${c('q')} 的箭頭，指向新的物件。${c('p')} 不受影響。</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} 改變的是新的物件（score ${M.REF_B}），不是 ${c('p')} 的。</li>
      <li>${c('train')} 回傳，${c('q')} 消失，再也沒有東西參考第二個玩家。程式印出 ${M.REF_PRINT}。</li></ul>
      <p>透過參數改變物件，呼叫者看得到；重新指派參數，呼叫者則看不到。除非規格要求，否則最好不要修改作為參數傳入的可變物件。</p>
    `,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "兩支箭頭，一個物件",
  },
  {
    kicker: '3.6', title: "回傳參考", sub: "以及複製傳進來的東西",
    body: `
      <p class="lede">當方法的回傳運算式求值為物件參考時，回傳的是<b>參考</b>本身，而不是指向物件新複本的參考。</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} 回傳 ${c('captain')} 所持有的參考，所以 ${c('c')} 參考的是這支隊伍自己的隊長。${c(`c.addPoints(${M.RR.add});`)} 改變的就是那一名玩家，最後一行印出 ${M.RR_PRINT}。</p>
      <p>傳進來的東西也要同樣小心（3.4）。當<b>可變物件是建構子的參數</b>時，實例變數應該以它的一份<b>複本</b>初始化，這樣它就不會持有呼叫者物件的參考，類別的方法也就無法改變原始物件。假設 ${c("Player")} 中有一個存取方法 ${c('getLives')}：</p>
      ${pre(M.TEAM_COPY)}
      <p>只有當參數與方法所屬的類別型別相同時，方法才能使用該參數物件的 private 欄位與方法。在 ${c("Player")} 內，這樣可以編譯：</p>
      ${pre(M.BEATS)}
      <p>在 ${c("Team")} 內，${c("return captain.score;")} 則不行（<i>${M.PEEK.err}</i>）：${c("Team")} 必須呼叫 ${c('captain.getScore()')}。</p>
    `,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "被回傳的參考",
  },
  {
    kicker: '3.7', title: "類別變數", sub: "static：一份，共用",
    body: `
      <p class="lede"><b>類別變數</b>屬於類別：該類別的所有物件共用<b>同一份</b>。它以關鍵字 ${c('static')} 宣告，放在型別之前。</p>
      ${pre(M.COUNT_CLASS)}
      <p>每個物件有自己的 ${c('score')} 與 ${c('lives')}，但只有一個 ${c('count')}，保存在類別上。每次建構子呼叫都會把它加 1，所以圖中三次呼叫之後，它是 ${M.countAfter(M.STAMP.length)}。</p>
      ${pre(M.STAMP_CALLS)}
      <p>${c('public')} 類別變數要從類別外部存取時，使用<b>類別名稱</b>加上點運算子，因為它屬於類別，而不屬於任何物件。宣告為 ${c('final')} 的變數不能被修改：</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>任何類別都能讀取 ${c(`Player.${M.COUNT_FINAL.name}`)}（它是 ${M.COUNT_FINAL.v}）；沒有任何程式碼能改變它。${c('count')} 是 private，所以其他類別透過類別方法來讀取它（下一頁）。</p>
    `,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "每個 Player 共用同一個計數",
  },
  {
    kicker: '3.7', title: "類別方法", sub: "static 方法，以及它們能碰到什麼",
    body: `
      <p class="lede"><b>類別方法</b>（宣告為 ${c('static')}）同樣屬於類別，以類別名稱呼叫：${c('Player.getCount()')} 回傳 ${M.countAfter(M.STAMP.length)}。</p>
      ${pre(M.STATM)}
      <p>類別方法<b>可以</b>存取並改變類別變數，也可以呼叫其他類別方法：${c('getCount')} 回傳 ${c('count')}。</p>
      <p>類別方法<b>不能</b>存取或改變實例變數，也不能呼叫實例方法，除非透過參數傳入該類別的一個實例。${c('reset')} 無法編譯（<i>${M.STATM_ERR}</i>）：有三個 ${c('score')}，而類別方法沒有自己的物件可以說明是哪一個。</p>
      <p>${c('doubled')} 就有拿到一個：它透過 ${c('q')} 對那名玩家呼叫 ${c('getScore()')}。${c(`Player.doubled(${M.STAMP[1].v})`)} 回傳 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}。</p>
    `,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "類別方法能碰到什麼",
  },
  {
    kicker: '3.8', title: "作用域", sub: "變數可以在哪裡使用",
    body: `
      <p class="lede"><b>區域變數</b>宣告在程式碼區塊的標頭或主體中，只能在宣告它的區塊內使用。</p>
      <p>建構子和方法都是區塊，所以它們的<b>參數也是區域變數</b>：只能在該建構子或方法內使用。區域變數不能宣告為 ${c('public')} 或 ${c('private')}。</p>
      ${pre(M.BONUS)}
      <p>圖中對一名 score 為 ${P.s} 的玩家執行 ${c(M.SC_CALL)}：</p>
      <ul><li>${c('level')}（參數）在呼叫開始時出現，存放 ${M.SC.level}。</li>
      <li>${c('bonus')} 在宣告處出現，存活到方法結束。</li>
      <li>${c('k')} 宣告在 ${c('for')} 標頭中，只存在於迴圈內。${c('bonus')} 變成 ${bonusSteps.join(', then ')}；接著 ${c(`k <= level`)} 為 false，${c('k')} 消失。迴圈之後的 ${c(M.K_AFTER.line)} 無法編譯（<i>${M.K_AFTER.err}</i>）。</li>
      <li>${c("score += bonus;")} 使分數變成 ${M.SC_SCORE}。方法結束時，${c('level')} 與 ${c('bonus')} 消失；欄位 ${c('score')} 是物件的一部分，會留下來。</li></ul>
    `,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "區域變數，在它們的區塊執行時存在",
  },
  {
    kicker: '3.8', title: "遮蔽", sub: "與欄位同名的參數",
    body: `
      <p class="lede">當區域變數或參數與實例變數同名時，在該方法或建構子內，這個名稱指的是<b>區域變數</b>，而不是實例變數。</p>
      <p>把建構子的參數取成和欄位一樣的名稱，讀起來很順，但是：</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>在建構子內，${c('score')} 指的是參數。${c("score = score;")} 把參數指派給它自己；欄位從來沒有被設定，維持預設值。程式印出 ${M.SH_PRINT[0]}。</p>
      <p>它編譯時毫無怨言：錯誤只有在程式執行時才會顯現。下一頁會修正它。</p>
    `,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "this 關鍵字", sub: "指向目前物件的參考",
    body: `
      <p class="lede">在實例方法或建構子內，關鍵字 <b>${c('this')}</b> 是一個特殊變數，存放指向<b>目前物件</b>的參考：也就是正在被呼叫其方法或建構子的那個物件。</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} 是正在建立的物件的欄位；單獨的 ${c('score')} 仍然是參數。現在欄位得到 ${P.s} 與 ${P.l}，程式印出 ${M.SH_PRINT[1]}。圖中，${c('this')} 是從呼叫內部指向物件本身的一支箭頭。</p>
      <p>${c('this')} 也可以把目前物件當成引數傳出去。${c("Player")} 可以把自己交給教練（3.6 頁）：</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")} 訓練 ${c('p')} 自己：它的 score 變成 ${M.REF_PRINT}。</p>
      <p><b>類別方法沒有 ${c('this')}</b>：它們不是對物件呼叫的。在其中使用它無法編譯（<i>${M.STATIC_THIS.err}</i>）。</p>
    `,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "類別：一份藍圖，說明每個 Player 保存哪些資料（score、lives）、設定它們的建構子，以及使用它們的方法。它本身不保存任何 score。", facts: () => [['fields', "score、lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore、addPoints"]] },
  objects: { text: "每個 new 都產生一個獨立的物件：有各自的 score 與 lives，由建構子依引數設定。", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}，lives ${o.l}` : '—']); } },
  refs: { text: "類別型別的變數存放的是物件的參考（箭頭），而不是物件本身。", facts: () => M.STAMP.map(o => [o.v, `→ 由 new Player(${o.s}, ${o.l}) 產生的 Player`]) },
  blackbox: { text: "從外部看方法：它的簽章和它做的事。它的主體可以改變，而不需要任何呼叫者跟著改。", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["目前的主體", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "這次呼叫：一個引數進去，一個值回來。呼叫者永遠看不到過程。", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "設計：類別的每個屬性與每個行為，寫在任何程式碼之前。", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "方法分解：playRound 由三個較小的方法組成，每個只做一件事。", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound 呼叫", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "受測的方法。part / whole 是整數除法：只要 part 小於 whole，結果就是 0。", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "在各種條件下測試。典型的案例都通過；部分小於整體的案例則找出了錯誤。", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["全部失敗於", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "物件的欄位是 private：只有 Player 類別內的程式碼才能使用它們。", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "public 方法就是門：另一個類別只能透過它們來碰到欄位。", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score、lives"]] },
  caller: { text: "另一個類別中的程式碼。p.score 在編譯時被拒絕；p.addPoints 則被允許。", facts: () => [["p.score += 10", "無法編譯"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "new 為物件配置的記憶體。它的欄位一開始是預設值；建構子的主體再設定它們。", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "建構子的參數：存放引數的區域變數，只在它執行時存在。", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p 接收建構子呼叫所回傳的參考。", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ 新的 Player" : "尚未設定"]] },
  lamp: { text: "沒有寫建構子，所以這個物件是由 Java 的預設建構子產生的：每個欄位都是其型別的預設值。", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m 參考新的 Lamp。", facts: () => [['m', "→ 該 Lamp"]] },
  lframe: { text: "這次呼叫的參數與區域變數，隨追蹤逐步變化。", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return 把值送回呼叫處並離開方法，迴圈也一併結束。", facts: () => [['returned', String(M.LV_RET)], ["迴圈已檢查的次數", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "物件：它的欄位只能透過修改方法來改變。", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p 存放一個參考；s 存放 score 的一份複本，是自己的一個 int。", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "物件的 score 加上了這些分數。", facts: () => [["之後的 score", String(M.PR_SCORE)]] },
  pcaller: { text: "呼叫者的 bonus：方法拿到的是它的值的一份複本，所以它沒有改變。", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts：bonus 的值的一份複本。把它設為 0，在方法之外不會有任何改變。", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "p 的 Player。透過 q 改變，所以 p 看得到這項改變。", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "在 train 內產生的 Player。只有 q 參考它；train 回傳之後，就沒有東西參考它了。", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p：它的箭頭永遠不會移動。", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q：p 的參考的一份複本。重新指派 q，只會移動 q 的箭頭。", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q 參考", r.k >= 3 ? "新的 Player" : r.k >= 1 ? "p 的 Player" : '—']]; } },
  team: { text: "Team：它的 captain 欄位存放指向 Player 的參考。", facts: () => [['captain', "→ 一個 Player"]] },
  captain: { text: "一個 Player，兩條路可以到達：透過 t 的 captain，以及透過 c。從任何一邊做的改變，都是對它本身的改變。", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t 參考這支隊伍；c 得到 getCaptain 回傳的參考。", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "這個類別，以及它唯一的類別變數 count。", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count：只有一份，屬於類別。每次建構子呼叫都加 1。", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["已建立的物件", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "每個物件都有自己的實例變數，但沒有一個物件有自己的 count。", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}，lives ${o.l}`]) },
  smclass: { text: "這個類別：它的類別變數 count 與它的類別方法。", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "三個物件，三個 score。類別方法若沒有參數，就說不出是誰的。", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "類別方法能碰到什麼：直接存取類別變數與類別方法；實例變數與實例方法則只能透過參數。", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount：count", "reset：被拒絕", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "物件：score 是欄位，所以它比這次呼叫存活得更久。", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "這次呼叫的區域變數。level 與 bonus 存活整個方法；k 只存在於 for 迴圈內。", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "正在建立的物件：只有當建構子寫出欄位的名稱，欄位才會被設定。", facts: (s, look) => [['printed', `${M.SH_PRINT[0]} 用 score = score；${M.SH_PRINT[1]} 用 this.score = score；`]] },
  shframe: { text: "參數 score 與 lives 遮蔽了欄位；this 是指向正在建立之物件的參考。", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p 得到指向新 Player 的參考。", facts: () => [['p', "→ 新的 Player"]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `第 ${R.goal[0] + 1} 行、第 ${R.goal[1] + 1} 列`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "第 3 章", title: "演算法與程式設計", sub: "考試的虛擬碼，逐行執行",
    body: `
      <p class="lede"><b>演算法</b>是一組有限的指令，用來完成特定的任務。程式是用程式語言寫成的演算法，讓電腦能夠執行它。</p>
      <p>圖形以考試自己的虛擬碼執行一個程式。機器人（紅色三角形）從左下角的方格開始，面朝右，必須抵達位於 ${goalSq} 的藍色目標方格。<code>GoalReached()</code> 是一個程序，機器人在目標上時回傳 <code>true</code>，就像考題定義這類程序的方式。</p>
      ${pre(M.MAZE.lines)}
      <p>迴圈每轉一圈，如果前方的方格是空的，機器人就向前移動，否則就左轉。它檢查目標 ${M.MAZE_CHECKS} 次，移動 ${M.MAZE_MOVES} 格，轉向 ${M.MAZE_TURNS} 次。卡片上的紅線就是正在執行的敘述。</p>
      <p>每個演算法都由三件事構成：<b>循序</b>（步驟依序進行）、<b>選擇</b>（<code>IF</code>：哪些步驟會執行取決於條件）與<b>迭代</b>（<code>REPEAT</code>：步驟再次執行）。同一個演算法可以用自然語言、圖表、虛擬碼或程式語言來寫。</p>
      <p>機器人的指令列在考試參考表上：<code>MOVE_FORWARD()</code>、<code>ROTATE_LEFT()</code> 與 <code>ROTATE_RIGHT()</code>（原地轉 90°），以及 <code>CAN_MOVE(direction)</code>，如果那個方向（從機器人面對的方向算起的左、右、前或後）的方格是空的就為 true。機器人被指示移入被擋住的方格或移出網格時，會停在原地，程式也會停止。</p>
      <p>本章是 AP Computer Science Principles 的大概念 3，也是考試中占比最大的：占選擇題的 <b>30–35%</b>。附有本章用到的每個敘述的參考表，會在考試中提供。</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "由迴圈驅動的機器人",
  },
  {
    kicker: '3.1', title: "變數與指派", sub: "給值取的名字",
    body: `
      <p class="lede"><b>變數</b>是程式內部用來保存值的抽象化。它一次只能儲存一個值，不過這個值可以是容納許多元素的串列。</p>
      <p><b>指派運算子</b> ${c('←')} 會改變變數所代表的值。${c("a ← expression")} 先對運算式求值，再把結果的一份副本放進 <code>a</code>。變數保存的是最近一次指派給它的值：</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>會顯示 ${c(M.VARS.out[0])}：第 2 行把值 1 複製到 <code>b</code>，之後改變 <code>a</code> 不會回頭影響 <code>b</code>。</p>
      <p>程式的其餘部分交換 <code>a</code> 與 <code>b</code>。這需要第三個變數：單單 ${c("a ← b")} 會在 <code>a</code> 的值被保存之前就把它覆蓋掉。所以 <code>temp</code> 先保存一份副本。整個程式會顯示 ${out(M.VARS)}。</p>
      <p>程式語言提供資料的<b>型別</b>：數字、布林值、字串與串列。有些值比較適合某種型別：計數適合用數字，是或否的設定適合用布林值，郵遞區號適合用字串（它不會被加總，而且可能以 0 開頭）。</p>
      <p><b>有意義的名稱</b>，例如 <code>score</code> 或 <code>canVote</code>，而不是 <code>x</code>，讓程式碼更容易閱讀，並說明每個值代表什麼。</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "指派會複製一個值",
  },
  {
    kicker: '3.2', title: "串列與資料抽象化", sub: "一個名稱下的多個值",
    body: `
      <p class="lede"><b>串列</b>是<b>元素</b>的有序序列。每個元素都有唯一的<b>索引</b>：在考試中，第一個元素的索引是 1。</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])} 建立一個有四個元素的串列；${c("aList ← []")} 則會建立空串列。${c(M.LIST.lines[1])} 指派的是串列的一份<b>副本</b>，所以之後改變 <code>scores[1]</code> 不會影響 <code>copy</code>：程式會顯示 ${out(M.LIST)}。</p>
      <p>索引從 1 到串列的長度。使用任何其他索引，例如這裡的 <code>scores[5]</code>，都是錯誤：程式會顯示錯誤訊息並停止。</p>
      <p><b>資料抽象化</b>為一組資料取一個名稱，把它是什麼（一串測驗分數）與它如何儲存的具體細節分開。用串列 <code>scores</code> 寫的程式，不論有四個分數還是四百個分數，運作方式都一樣：它比每個分數各用一個變數的程式更容易開發與維護。</p>
      <p>串列讓許多相關的項目可以被當成單一個值處理，而且它的元素可以是不同的型別。各語言對串列的稱呼不同，例如<b>陣列</b>。</p>
      <p><b>字串</b>是字元的有序序列，索引方式相同：在 <code>"data"</code> 中，索引 1 的字元是 <code>d</code>。</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "串列與它的副本",
  },
  {
    kicker: '3.3', title: "數學運算式", sub: "循序、算術與 MOD",
    body: `
      <p class="lede"><b>循序</b>是依照敘述給定的順序，執行演算法的每個步驟。<b>程式碼敘述</b>是程式碼中表達要執行某個動作的一部分。</p>
      <p><b>運算式</b>可以是一個值、一個變數、套用在值上的運算子，或對會回傳值的程序的呼叫。每個運算式都會依照語言定義的運算順序，求值為單一個值。</p>
      <p>考試的算術運算子有 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> 與 <code>MOD</code>。除法給出精確的結果：${c(M.EXPR.lines[0].slice(8, -1))} 是 ${c(M.EXPR.out[0])}。<code>a MOD b</code> 是 <code>a</code> 除以 <code>b</code> 時的<b>餘數</b>（對於 <code>a</code> ≥ 0 且 <code>b</code> &gt; 0 的整數）。</p>
      <p>圖形在有 ${CL.b} 個位置的時鐘上走 ${CL.a} 步。它走了 ${Math.floor(CL.a / CL.b)} 整圈，再多 ${CL.a % CL.b} 步：${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} 圈，指針停在 ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}。</p>
      ${pre(M.EXPR.lines)}
      <p>運算順序與數學中的相同，<code>MOD</code> 與 <code>*</code>、<code>/</code> 同級，由左而右計算。所以第 3 行是 3 * 4 = 12，接著 12 MOD 5 = 2，再 2 + 2：它顯示 ${c(M.EXPR.out[2])}。第 4 行的括號把它改成 20 MOD 5，也就是 ${c(M.EXPR.out[3])}。程式顯示 ${out(M.EXPR)}。</p>
      <p>程式碼不只給電腦讀，也給人讀：清楚的名稱、版面與括號，讓演算法的步驟更容易理解。</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `在 ${CL.b} 個位置上走 ${CL.a} 步`,
  },
  {
    kicker: '3.4', title: "繩子", sub: "串接與子字串",
    body: `
      <p class="lede"><b>字串串接</b>將兩個或更多字串首尾相連，形成新字串。<b>子字串</b>是現有字串的一部分。</p>
      <p>考試參考表本身沒有字串程序，所以使用字串的題目會說明它所用到的程序。本頁用了兩個，就像這類題目會定義的那樣：</p>
      <ul><li><code>concat(str1, str2)</code> 回傳單一字串：<code>str1</code> 後面接 <code>str2</code>。</li>
      <li><code>substring(str, start, length)</code> 回傳 <code>length</code> 個字元，取自 <code>str</code>，從索引 <code>start</code> 開始（第一個字元在索引 1）。</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code> 變成 ${c(val(M.STR.vars.word))}。它的第 ${M.SUB.start} 到第 ${M.SUB.start + M.SUB.len - 1} 個字元就是子字串：程式顯示 ${out(M.STR)}。</p>
      <p>串接會保持輸入的順序：<code>concat(second, first)</code> 會是 ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}。而且兩個程序都不會改變 <code>first</code>、<code>second</code> 或 <code>word</code>：每個都回傳新的字串。</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "先接起來，再拆開",
  },
  {
    kicker: '3.5', title: "布林運算式", sub: "true 或 false",
    body: `
      <p class="lede"><b>布林</b>值不是 <code>true</code> 就是 <code>false</code>。</p>
      <p><b>關係運算子</b> <code>=</code>、<code>≠</code>、<code>&gt;</code>、<code>&lt;</code>、<code>≥</code> 與 <code>≤</code> 比較兩個變數、運算式或值，並求值為布林值：<code>a = b</code> 為 <code>true</code> 的條件是 <code>a</code> 與 <code>b</code> 相等，否則為 <code>false</code>。</p>
      <p><b>邏輯運算子</b>組合布林值。若條件為 false，<code>NOT condition</code> 為 true。<code>condition1 AND condition2</code> 只在兩者都為 true 時才為 true。<code>condition1 OR condition2</code> 在其中一個或兩個為 true 時為 true。每個運算元是一個布林運算式或單一布林值。</p>
      ${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>在一個假想的國家，至少要 16 歲才能開車，至少要 18 歲才能投票。圖形測試的年齡是 ${M.AGES.join(', ')}：</p>
      ${pre(M.BOOL_LINES)}
      <p>程式對它們顯示 ${B0.map(b => c(b.out)).join(', ')}：只有 ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} 可以開車但還不能投票。<code>INPUT()</code> 從使用者取得一個值。</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "把比較組合成邏輯運算式",
  },
  {
    kicker: '3.6–3.7', title: "條件式", sub: "IF、ELSE，以及一個套在另一個裡面",
    body: `
      <p class="lede"><b>選擇</b>依據條件是 true 或 false，決定演算法的哪些部分要執行。</p>
      <p><b>條件敘述</b>（if 敘述）會改變循序的控制流程。當條件為 <code>true</code> 時，${c('IF(condition)')} 執行它的區塊，為 <code>false</code> 時什麼也不做。加上 <code>ELSE</code> 後，條件為 true 時執行第一個區塊，否則執行第二個區塊：兩者恰好執行一個。</p>
      <p><b>巢狀條件</b>是條件敘述裡面的條件敘述。這裡只有在第一個條件為 false 時，才會到達第二個 <code>IF</code>：</p>
      ${pre(M.COND_LINES)}
      <p>圖形輸入 ${CN.map(x => x.temp).join(', ')}。${CN[0].temp} 大於 30：${c('"' + CN[0].out + '"')}，而 <code>ELSE</code> 永遠不會執行。${CN[1].temp} 沒通過第一個測試，卻通過第二個：${c('"' + CN[1].out + '"')}。${CN[2].temp} 兩個都沒通過：${c('"' + CN[2].out + '"')}。</p>
      <p>測試的順序很重要。每個輸入走一條路徑，顯示一個單字；像電腦那樣由上往下讀條件，就能得到結果。</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "一個值，一條路徑",
  },
  {
    kicker: '3.8', title: "迭代", sub: "REPEAT n TIMES 與 REPEAT UNTIL",
    body: `
      <p class="lede"><b>迭代</b>是演算法中重複的部分。它重複固定的次數，或重複到條件成立為止。</p>
      <p>迭代敘述藉由將一個敘述區塊重複零次或多次，來改變循序的控制流程。${c("REPEAT n TIMES")} 執行它的區塊 <code>n</code> 次。${c("REPEAT UNTIL(condition)")} 反覆執行它的區塊，直到條件為 <code>true</code>：</p>
      ${pre(M.ITER.lines)}
      <p>第一個迴圈把 <code>n</code> 加倍三次，程式顯示 ${c(M.ITER.out[0])}。第二個迴圈持續加倍，直到 <code>n</code> &gt; ${M.ITER_LIMIT}：它在每一回合前檢查條件，再執行 ${M.ITER.steps.filter(s => s.line === 8).length} 回合，並顯示 ${c(M.ITER.out[1])}。</p>
      <p>在 <code>REPEAT UNTIL</code> 中，條件是在每一回合<b>之前</b>檢查的。如果一開始它就是 true，區塊完全不會執行。如果它永遠不可能變成 true（例如這裡的迴圈把 <code>n</code> 乘以 1），迴圈就永遠不會結束：這是<b>無窮迴圈</b>。</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "n 加倍，對照停止線",
  },
  {
    kicker: '3.9', title: "發展演算法", sub: "方法不同，任務相同",
    body: `
      <p class="lede">演算法可以用不同的方式寫，卻仍完成相同的任務。而看起來相似的演算法，也可能給出不同的結果。</p>
      <p>圖形並排執行兩個演算法。它們有相同的敘述，只是兩行對調。A 先加再顯示，B 先顯示再加：A 顯示 ${out(M.DEV_A)}，B 顯示 ${out(M.DEV_B)}。</p>
      <p>有些條件敘述可以寫成等價的布林運算式，反之亦然。下面兩者都把 <code>even</code> 設為 <code>n</code> 是否為偶數：</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>（當 <code>n</code> = ${evens.map(([n, a, b]) => `${n}，兩者都得到 <code>${a}</code>${a === b ? '' : " 與 <code>" + b + '</code>'}`).join('; for ')} 時。）</p>
      <p>可以發展不同的演算法來解決同一個問題。新的演算法可以來自一個想法、結合現有的演算法，或修改某個演算法。一些值得認識的現有演算法：找出兩個或更多數字中的最大值或最小值；計算總和或平均；判斷一個整數是否能被另一個整除（<code>a MOD b = 0</code>）；以及找出機器人穿過迷宮的路徑。</p>
      <p>以現有正確的演算法為基礎，可以節省開發與測試的時間，也讓錯誤更容易找到：這些部分已知可以運作。</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "兩行對調，輸出不同",
  },
  {
    kicker: '3.10', title: "串列操作", sub: "INSERT、APPEND、REMOVE、LENGTH",
    body: `
      <p class="lede">考試參考表提供了一小組串列操作。INSERT 與 REMOVE 會移動它們之後的元素，所以索引永遠是 1、2、3 …，沒有空缺。</p>
      ${tbl(['operation', "作用"], [
        [c('aList[i]'), "索引 <code>i</code> 處的元素"],
        [c("x ← aList[i]"), "將索引 <code>i</code> 處的元素指派給 <code>x</code>"],
        [c("aList[i] ← x"), "將 <code>x</code> 指派給索引 <code>i</code> 處的元素"],
        [c('INSERT(aList, i, value)'), "將索引 ≥ <code>i</code> 的元素右移，把 <code>value</code> 放在 <code>i</code>；長度 + 1"],
        [c('APPEND(aList, value)'), "把 <code>value</code> 放在最後；長度 + 1"],
        [c('REMOVE(aList, i)'), "移除 <code>i</code> 處的元素，後面的元素左移；長度 − 1"],
        [c('LENGTH(aList)'), "串列中目前的元素個數"],
      ])}
      ${pre(M.OPS.lines)}
      <p>第 2 行之後串列是 ${c(val(M.OPS.steps[2].vars.pets))}，第 3 行之後是 ${c(val(M.OPS.steps[3].vars.pets))}，第 4 行之後是 ${c(val(M.OPS.steps[4].vars.pets))}。程式顯示 ${out(M.OPS)}：<code>"bird"</code> 在 <code>"cat"</code> 被移除時，從索引 2 移到了索引 1。</p>
      <p>每種語言依自己的語法規則來實作串列程序；在考試中，它們就是這些。</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "元素沿著串列移動",
  },
  {
    kicker: '3.10', title: "走訪串列", sub: "FOR EACH，與線性搜尋",
    body: `
      <p class="lede"><b>走訪</b>依序存取串列的元素。<b>完整走訪</b>存取每個元素；<b>部分走訪</b>只存取其中一些。</p>
      <p>${c("FOR EACH item IN aList")} 依序將串列的每個元素（從第一個到最後一個）指派給 <code>item</code>，並為每個元素執行一次它的區塊。下面這個找出最大值：</p>
      ${pre(M.MAX.lines)}
      <p>圖形的指標是 <code>n</code>；<code>max</code>（藍色）保存目前為止最大的值，只有在 <code>n</code> 比它大時才被取代。程式顯示 ${out(M.MAX)}。同樣的模式可以找出最小值（用 <code>&lt;</code>）、總和（把每個 <code>n</code> 加到總計），以及平均（總和除以 <code>LENGTH</code>）。</p>
      <p><b>線性搜尋</b>（循序搜尋）依序檢查每個元素，直到找到想要的值，或全部檢查完。這個寫成完整走訪，所以不論如何都會全部檢查：</p>
      ${pre(SEARCH)}
      <p>任何迭代敘述都可以走訪串列：<code>REPEAT</code> 搭配一個從 1 數到 <code>LENGTH(aList)</code> 的索引也行，而且可以中途停止。</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "每個元素都走訪過，最大值被保留",
  },
  {
    kicker: '3.11', title: "二分搜尋", sub: "對半，再對半",
    body: `
      <p class="lede"><b>二分搜尋</b>從<b>已排序</b>資料集的中間開始，排除其中一半，再對剩下的那一半重複，直到找到該值，或全部都被排除。</p>
      <p>圖形在 ${M.SORTED.length} 個已排序的數字中搜尋 ${M.TARGET}。${M.BIN.map((b, i) => `第 ${i + 1} 次檢查：剩下範圍的中間是 ${b.v}${b.v === M.TARGET ? "，找到了" : b.v < M.TARGET ? `，太小，所以到它為止的全部排除` : `，太大，所以它與之後的全部排除`}`).join('. ')}。${M.BIN.length} 次檢查；從頭開始的線性搜尋則需要 ${M.LINEAR}。</p>
      <p>它能運作，只因為資料已<b>排序</b>：知道中間值太小，就表示整個左半邊都太小。對未排序的資料，不能使用二分搜尋。</p>
      <p>每次檢查都使剩下的範圍減半，所以資料加倍只多一次檢查。一次搜尋最多可能需要的檢查次數：</p>
      ${tbl(["已排序的元素", "最多檢查次數，二分搜尋", "最多檢查次數，線性搜尋"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>因此在已排序的資料上，二分搜尋常比線性搜尋有效率得多。（特定程式如何實作它不在課程範圍內；概念、要求與計算檢查次數則在範圍內。）</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `尋找 ${M.TARGET}`,
  },
  {
    kicker: '3.12', title: "呼叫程序", sub: "引數進去，值出來",
    body: `
      <p class="lede"><b>程序</b>是一組有名稱的程式設計指令，可以有參數與回傳值。各語言也稱它們為方法或函式。</p>
      <p><b>參數</b>是程序的輸入變數。<b>引數</b>是呼叫程序時給它們的值：在 ${c('rectArea(3, 4)')} 中，3 被指派給 <code>w</code>，4 被指派給 <code>h</code>。</p>
      ${pre(M.CALL.lines)}
      <p>呼叫會<b>中斷</b>原本的順序：程式先執行程序的敘述，然後控制回到呼叫之後的位置。${c('RETURN(expression)')} 立刻把控制送回，並帶著運算式的值；${c("result ← procName(arg1, arg2)")} 指派該值。這裡 <code>a</code> 變成 ${val(M.CALL.vars.a)}，<code>b</code> 變成 ${val(M.CALL.vars.b)}，程式顯示 ${out(M.CALL)}。</p>
      <p>程序可以接受零個或多個引數。參考表另外提供兩個：${c('DISPLAY(expression)')} 顯示該值並接一個空格，${c('INPUT()')} 接受使用者的值並回傳它。</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "進入程序，再回來",
  },
  {
    kicker: '3.13', title: "發展程序", sub: "程序抽象化",
    body: `
      <p class="lede"><b>程序抽象化</b>為一個流程取一個名稱，讓人只需知道它做什麼，而不必知道它如何做，就能使用它。</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')} 讓機器人向前移動 <code>n</code> 格。有了<b>參數</b>，一個程序就能涵蓋所有距離：同樣的程式碼讓機器人先移動 3 格，再移動 2 格。沒有它，程式就得每次重複那個迴圈，只改變次數。程序抽象化抽出這類程式碼的共同特徵來加以一般化，而重複使用而非重複撰寫，有助於管理複雜度。機器人最後在第 ${M.MOVEN.robot.x + 1} 行、第 ${M.MOVEN.robot.y + 1} 列，朝向 ${M.DIRNAME[M.MOVEN.robot.dir]}。</p>
      <p>大問題可以藉由解決較小的子問題來解決，每個子問題有自己的程序。把程式分成各自獨立的子程式稱為<b>模組化</b>，而命名良好的程序讓程式碼更容易閱讀。</p>
      <p>因為呼叫者只依賴程序做什麼，只要它做的事不變，就可以在不通知任何使用者的情況下，改變它的內部（使它更快、更有效率，或使用較少的儲存空間）。</p>
      <p>程序以 ${c("PROCEDURE procName(parameter1, parameter2, …)")} 與一個區塊來定義；裡面有 ${c('RETURN(expression)')} 時，它會回傳一個值。<code>RETURN</code> 可以出現在程序的任何位置，並立刻回傳。</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "一個程序，兩種距離",
  },
  {
    kicker: '3.14', title: "函式庫與 API", sub: "已經寫好的程式碼",
    body: `
      <p class="lede"><b>軟體函式庫</b>包含可用於建立新程式的程序。函式庫讓複雜的程式更容易撰寫。</p>
      <p>現有的程式碼可以來自專案內部（先前寫的程式碼），也可以來自專案外部（別人寫的函式庫）。<b>應用程式介面（API）</b>是函式庫的程序如何運作、如何使用的規格：它們的名稱、接受什麼，以及回傳什麼。它的<b>文件</b>是程式設計師學習該行為的方式。</p>
      <p>圖形中，一個假想的函式庫記載了三個程序：</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>程式從不看到它們的程式碼，只看文件，並顯示 ${out(M.LIB)}。呼叫其中一個時，控制會在函式庫內執行（書本升起），並帶著一個值回來。</p>
      <p>選擇合適的函式庫程序（其文件記載的行為符合任務），可以省下自己撰寫與測試程式碼的功夫。</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "程式與它的函式庫",
  },
  {
    kicker: '3.15–3.16', title: "隨機值與模擬", sub: "RANDOM，與世界的模型",
    body: `
      <p class="lede">${c('RANDOM(a, b)')} 回傳從 <code>a</code> 到 <code>b</code>（含兩端）的隨機整數，每個的機率相等：<code>RANDOM(1, 3)</code> 可能回傳 1、2 或 3。所以使用它的程式，每次執行都可能給出不同的結果。</p>
      ${pre(M.DICE.lines)}
      <p>圖形擲骰子 ${M.ROLLS} 次，並計算每個結果。其中一次執行得到 ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}：各約 ${M.ROLLS / 6} 次，但不完全相同，再執行一次也會不同。</p>
      <p><b>模擬</b>是為了特定目的，對更複雜的物件或現象所做的抽象化。它用變動的一組值來表示現象改變中的狀態，而隨機數產生器可以模擬真實世界的變異性。</p>
      <p>建立模擬意味著移除細節並加以簡化：模擬的骰子永遠不會缺角、不會立起來站在邊上，也不會滾下桌子。這些要納入或略去什麼的選擇，可能使模擬產生<b>偏誤</b>。</p>
      <p>模擬模仿真實事件以得出推論，而不受真實世界的限制。當真實實驗不可行時最有用：太大、太小、太快、太慢、太昂貴或太危險。它們有助於提出並修正關於其所模擬對象的假設。</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `RANDOM(1, 6) 擲 ${M.ROLLS} 次`,
  },
  {
    kicker: '3.17', title: "演算法效率", sub: "合理與不合理的時間",
    body: `
      <p class="lede"><b>問題</b>是對任務的一般性描述；<b>實例</b>則加上具體的輸入。排序是一個問題；排序串列 (2, 3, 1, 7) 是一個實例。</p>
      <p><b>判定問題</b>的答案是是或否（從 A 到 B 有路徑嗎？）。<b>最佳化問題</b>要求從許多解中找出最好的（從 A 到 B 的最短路徑是什麼？）。</p>
      <p><b>效率</b>估計演算法使用的運算資源，以其輸入大小的函數表示。非正式地說，就是計算某個敘述或某組敘述執行了幾次。同一個問題的不同正確演算法可以有不同的效率，線性搜尋與二分搜尋就是如此。</p>
      ${tbl(["輸入大小 <i>n</i>", ...M.GROW.map(g => `${g.name}：${g.tex} 步`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>步數按多項式成長（常數、<i>n</i>、<i>n</i><sup>2</sup>、<i>n</i><sup>3</sup> …）的演算法，在<b>合理</b>的時間內執行。指數（2<sup><i>n</i></sup>）或階乘成長則是<b>不合理</b>的：每多加一個項目，工作量就加倍，甚至更糟。</p>
      <p>有些問題無法在合理的時間內解決，因為不知道有效率的演算法。找出經過許多城市、每個城市只去一次的最短路線就是一例：檢查每一條路線需要不合理的長時間。這時會尋求近似解，使用<b>啟發式</b>：一種不保證得到最佳解的做法，用於找出最佳解不切實際的時候。</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "步數對輸入大小",
  },
  {
    kicker: '3.18', title: "不可判定問題", sub: "沒有任何演算法能回答的問題",
    body: `
      <p class="lede"><b>可判定問題</b>是一個判定問題，存在一個演算法能對每個輸入給出正確答案：「這個數是偶數嗎？」就是一個（<code>n MOD 2 = 0</code>）。</p>
      <p><b>不可判定問題</b>是無法建立一個演算法，總能給出正確的是或否答案的問題。它的某些實例也許可以用演算法解決，但沒有一個演算法能解決全部。</p>
      <p>最有名的是<b>停止問題</b>：給定任何程式與它的輸入，這個程式會結束，還是永遠執行下去？對許多實例，答案很容易：${c(M.HALT[0].name)} 會停止，而 ${c("REPEAT UNTIL(false)")} 沒有任何能改變它的東西，永遠不會停止。</p>
      <p>但假設有某個程序 <code>halts(prog, input)</code> 總是回答正確。那麼就可以寫出這個程序：</p>
      ${pre(CONTRARY)}
      <p>把 <code>contrary</code> 本身交給它。如果 <code>halts</code> 說它會停止，它就永遠迴圈；如果 <code>halts</code> 說它會永遠執行，它就立刻停止。不論哪個答案都是錯的，所以不可能存在這樣的 <code>halts</code>。圖形中的判定器能處理前三個程式，卻無法回答第四個。</p>
      <p>（判斷某個問題是否不可判定不在課程範圍內；知道這類問題存在則在範圍內。）</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "不可能存在的判定器",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["目前為止的輸出", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "程式：一個 REPEAT UNTIL 迴圈包著一個 IF/ELSE。十一行裡有循序、選擇與迭代。", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["目標檢查次數", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["左轉次數", M.MAZE_TURNS]]; } },
  grid: { text: `${R.w} × ${R.h} 的網格：空格、機器人不得進入的阻擋格（灰色），以及目標（藍色）。`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "機器人：它面向尖端所指的方向，向前移動一格，或原地轉 90°。", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `第 ${r.x + 1} 行、第 ${r.y + 1} 列`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "九個敘述，依序執行：CED 自己的例子，然後是透過 temp 的交換。", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "每個變數一次保存一個值：最近一次指派的值。指派會把值複製進去。", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY 顯示一個值，後面接一個空格。", facts: () => [["最終輸出", M.VARS.text]] },
  listcode: { text: "一個串列、它的副本、一個被改變的元素，然後顯示三個值。", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "串列 scores：索引 1 到 4 的四個元素。", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "copy ← scores 指派的是副本，所以改變 scores[1] 並沒有改變它。", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "三個 DISPLAY 敘述所顯示的內容。", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "四個運算式，各自顯示。MOD 與 * 和 / 的優先順序相同。", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `有 ${CL.b} 個位置的時鐘，從 0 到 ${CL.b - 1}。從 0 數 ${CL.a} 步，指針停在 ${CL.a} MOD ${CL.b}。`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["整圈數", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "指針：每一步前進一個位置，每繞一圈就回到 0。", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "兩個字串以 concat 接起，並以 substring 取出四個字元。", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "字串是字元的有序序列，索引從 1 開始。", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "DISPLAY 顯示的內容。", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "兩個關係運算式，各是一個布林值，再以 NOT 與 AND 組合。", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "把運算式畫成閘：每個比較給出 true 或 false；NOT 反轉其一；AND 需要兩者皆是。", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "整個運算式為 true 時亮起。", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "一個 IF/ELSE，其 ELSE 裡套著第二個 IF/ELSE。", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "同一個程式畫成流程圖：每個菱形是一個條件，每個方框是一個結果。", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "輸入值，沿著它的條件所選的唯一一條路徑前進。", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "三個 DISPLAY 敘述中恰好有一個會執行。", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "一個執行三次的迴圈，然後是一個執行到條件為 true 為止的迴圈。", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "變數 n，以直欄表示：每一回合加倍。", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `停止條件：第二個迴圈在 n > ${M.ITER_LIMIT} 時結束，於每一回合前檢查。`, facts: () => [["第二個迴圈的回合數", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "每個迴圈之後的 n。", facts: () => [['output', M.ITER.text]] },
  deva: { text: "演算法 A 對 x 加 2，然後顯示它。", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "演算法 B 先顯示 x，再加 2。敘述相同，順序不同。", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "演算法 A 中的 x。", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "演算法 B 中的 x。", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "A 的輸出。", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "B 的輸出。", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "建立一個串列，以 INSERT、APPEND 與 REMOVE 修改，然後讀取。", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "元素會移動，使索引永遠從 1 排到 LENGTH(pets)。", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "DISPLAY 顯示的內容。", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "完整走訪：每個元素都與目前最大的值比較。", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "被走訪的串列，從第一個元素到最後一個。", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n 依序取每個元素；max 保存見過的最大值。", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums：n 目前保存的元素。", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "最大值。", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "二分搜尋需要資料已排序：這樣一次比較就能排除一半。", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["找到於索引", lastBin.mid]] },
  middle: { text: "剩餘範圍的中間，與目標比較。", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["中間索引", b.mid], ['value', b.v]]; } },
  inplay: { text: "仍可能含有目標的那一部分串列。", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["剩餘元素", b.hi - b.lo + 1]]; } },
  callcode: { text: "一個定義一次、呼叫兩次的程序；每次呼叫的值都指派給一個變數。", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "程序內部：參數 w 與 h 保存引數；RETURN 把 result 送回去。", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "尚未"]]; } },
  callout: { text: "a + b.", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n)：REPEAT n TIMES MOVE_FORWARD()。先以 3 呼叫，再以 2 呼叫。", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `${R2.w} × ${R2.h} 的網格；阻擋格為灰色。`, facts: () => [['start', `第 ${R2.x + 1} 行、第 ${R2.y + 1} 列，朝向 ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "機器人，由同一個程序的兩次呼叫移動。", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `第 ${r.x + 1} 行、第 ${r.y + 1} 列`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "程式：一個串列，兩次函式庫呼叫。", facts: () => [['output', M.LIB.text]] },
  temps: { text: "作為引數傳給每個函式庫程序的串列。", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "函式庫：以 API（名稱、輸入、回傳內容）為人所知的程序，程式碼看不見。", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "函式庫回傳並顯示的值。", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `六個計數的串列，以及 ${M.ROLLS} 次擲骰，每次使它的計數加 1。`, facts: s => [["目前已擲次數", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6)：1 到 6 的整數，機率相等。", facts: s => [["這一擲", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k] 是 k 出現的次數。", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `長期下來，${M.ROLLS} 次擲骰中每個數字大約出現 ${M.ROLLS} ÷ 6 次；任何一次執行都會有變動。`, facts: () => [["各自預期次數", M.ROLLS / 6]] },
  grow0: { text: "每個項目檢查一次：步數與 n 成正比。多項式：合理。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "每個項目與每個項目比較：n² 步。多項式：合理。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "嘗試每個子集：2ⁿ 步，每多一個項目就加倍。指數：不合理。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "一個能對每個程式回答「這個程式在這個輸入上會停止嗎？」的程序。不可能存在。", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "沒有一個是正確的" : h.halts ? 'halts' : "永遠執行"]]; } },
  belt: { text: "停止問題的實例：有些可以單獨判定，但沒有任何一個演算法能判定全部。", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "沒有正確答案" : h.halts ? 'halts' : "永遠執行"]) },
};

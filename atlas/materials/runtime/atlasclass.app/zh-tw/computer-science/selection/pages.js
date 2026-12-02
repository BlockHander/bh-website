// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "第2章", title: "選擇與迭代", sub: "if、while 和 for",
    body: `
      <p class="lede">程式會依序一個接一個執行它的敘述。有兩件事會改變這個順序：<b>選擇</b>決定哪些敘述執行，<b>迭代</b>讓敘述再執行一次。</p>
      <p>圖中的程式從 ${c(`n = ${M.FLOW.n0}`)} 開始。只要 ${c('n')} 不是 1，若它是偶數就把 ${c('n')} 減半，若是奇數就乘以三再加 1，並算一步。最上面的菱形是迴圈的問題；下面的菱形是 if 的問題。紅色代幣是目前執行到的位置，旁邊的程式碼會點亮正在執行的那一行。</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')} 依序為 ${M.FLOW_SEQ.join(', ')}。迴圈的條件被檢查了 ${M.FLOW_TESTS} 次：${M.FLOW_STEPS} 次為 true，最後一次為 false，程式印出 ${c(M.FLOW_STEPS)}。</p>
      <p>本章是 AP Computer Science A 第 2 單元，占選擇題分數的 25–35%：布林運算式與 if 敘述（2.1–2.6）、while 和 for 迴圈（2.7–2.8）、由它們組成的標準演算法（2.9–2.10）、迴圈中的迴圈（2.11），以及計算一個敘述執行的次數（2.12）。</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "流程圖與它的程式碼",
  },
  {
    kicker: '2.1', title: "含選擇與重複的演算法", sub: "三個基本構件",
    body: `
      <p class="lede">每個演算法都由三樣東西組成：<b>順序</b>（依序的步驟）、<b>選擇</b>（一個決定）和<b>重複</b>（一個迴圈）。</p>
      <p>當演算法接下來怎麼走取決於一個真或假的決定時，就發生<b>選擇</b>。<b>重複</b>是一個流程不斷重複，直到達成想要的結果。兩者都出現在日常的指示裡：「如果下雨，就帶傘」是選擇；「攪拌到糖溶解為止」是重複。</p>
      <p>演算法可以用文字寫出，也可以畫成流程圖：每個步驟一個方框，每個真假決定一個菱形，重複則用一支往回指向上方的箭頭。圖中現在用文字寫出同一個演算法：「n 是偶數嗎？」「減半」「算一步」。程式碼用 Java 說的是完全一樣的事。</p>
      <p>步驟的<b>順序</b>會改變結果。這兩段含有相同的敘述：</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>第一段使 ${c('x')} 停在 ${M.ORDER.a}；第二段則停在 ${M.ORDER.b}。在圖中，如果把算一步放在迴圈之後而不是迴圈內，不論迴圈跑多久，都只會印出 1。</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "同一個演算法，用文字表示",
  },
  {
    kicker: '2.2', title: "布林運算式", sub: "關係運算子",
    body: `
      <p class="lede"><b>布林運算式</b>的求值結果是兩個值之一，${c('true')} 或 ${c('false')}。最簡單的是用<b>關係運算子</b>比較兩個值。</p>
      <p>${c('==')} 和 ${c('!=')} 測試兩個值是否相同或不同。${c('<')}、${c('>')}、${c('<=')} 和 ${c('>=')} 比較數字。對 ${c('int')}、${c('double')} 和 ${c('boolean')} 這類基本型別，${c('==')} 比較的是實際的值。對參考型別，它比較的是參考：兩個變數是否指向同一個物件（2.6）。</p>
      <p>圖中 ${c(`a`)} 存著 ${R.a}，${c('b')} 依序取值 ${R.bs.join(', ')}。每個比較產生一個方塊，true 為紅色：</p>
      ${relTable}
      <p>${c('=')} 是指派；${c('==')} 是比較。布林結果可以像其他值一樣儲存：${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "a 與 b 的六種比較",
  },
  {
    kicker: '2.3', title: "if 敘述", sub: "單向與雙向選擇",
    body: `
      <p class="lede"><b>選擇敘述</b>會改變敘述的循序執行。<b>if 敘述</b>依布林運算式的值，執行不同的程式碼片段。</p>
      <p><b>單向選擇</b>（if）只有一個片段，只在條件為 true 時執行：</p>
      ${pre(M.ONEWAY_CODE)}
      <p>當 ${c(`temp`)} 為 ${M.IFE.temps[0]} 時印出 ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}；為 ${M.IFE.temps[1]} 時，只印出 ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}。最後一行在 if 之後，所以一定會執行。</p>
      <p><b>雙向選擇</b>（if-else）有兩個片段：條件為 true 時執行 if 的主體，為 false 時執行 else 的主體。兩者恰好執行其一。</p>
      ${pre(M.IFE_CODE)}
      <p>圖中讓兩個溫度走過它。在 ${M.IFE.temps[0]} 時，代幣走 true 的車道並印出 ${M.IFE_T[0][1].out.map(c).join(' ')}；在 ${M.IFE.temps[1]} 時走 false 的車道，印出 ${M.IFE_T[1][1].out.map(c).join(' ')}。之後兩者都印出 ${c('done')}。</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "if-else：走這條車道或那條",
  },
  {
    kicker: '2.4', title: "多向選擇", sub: "if、else if、else",
    body: `
      <p class="lede"><b>多向選擇</b>（if-else-if）依序測試一連串條件。第一個為 true 的條件執行它的片段，而且<b>最多只有一個</b>片段會執行。</p>
      ${pre(M.LADDER_CODE)}
      <p>圖中讓三個分數沿著這條鏈落下。${L.scores[0]} 沒通過 ${c(`score >= ${L.cuts[0]}`)}，通過 ${c(`score >= ${L.cuts[1]}`)}，被攔下：等級 ${c(`"${M.grade(L.scores[0])}"`)}。下面的條件從不檢查。${L.scores[1]} 被第一道關卡 ${c(`"${M.grade(L.scores[1])}"`)} 攔下。${L.scores[2]} 三個都沒通過，所以最後的 <b>else</b> 執行：${c(`"${M.grade(L.scores[2])}"`)}。如果沒有最後的 else，沒通過任何條件的值就一個片段也不執行。</p>
      <p>因為第一個為 true 的條件勝出，所以<b>順序很重要</b>。先測試 ${c(`score >= ${L.cuts[2]}`)}，${L.scores[1]} 就會得到 ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}：每個 ${L.cuts[2]} 以上的分數都會在第一道關卡停下。要把要求最高的測試放在最前面。</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "一串條件階梯",
  },
  {
    kicker: '2.4', title: "巢狀 if 敘述", sub: "if 裡面還有 if",
    body: `
      <p class="lede"><b>巢狀 if 敘述</b>是放在另一個 if、if-else 或 if-else-if 敘述裡面的 if、if-else 或 if-else-if 敘述。</p>
      ${pre(M.NEST_CODE)}
      <p>內層條件<b>只有在外層為 true 時</b>才會求值。圖中讓三個人走過。年齡 ${M.NEST.cases[0][0]} 且有許可證的人兩關都通過，印出 ${c(M.NEST_T[0].at(-2).out[0])}。年齡 ${M.NEST.cases[1][0]} 但沒有許可證的人通過外層測試、卻沒通過內層：${c(M.NEST_T[1].at(-2).out[0])}。年齡 ${M.NEST.cases[2][0]} 的人沒通過外層測試，所以代幣繞過整個方框：${c('hasPermit')} 根本不會被看到，只印出 ${c('done')}。</p>
      <p>大括號決定 else 屬於哪個 if。這裡 else 在外層大括號裡，所以它與 ${c("if (hasPermit)")} 配對：未滿 ${M.NEST.age} 的人完全不會得到關於許可證的訊息。</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "if 裡面還有 if",
  },
  {
    kicker: '2.5', title: "複合布林運算式", sub: "!、&& 與 ||",
    body: `
      <p class="lede"><b>邏輯運算子</b> ${c('!')}（非）、${c('&&')}（且）和 ${c('||')}（或）把布林運算式組合成另一個本身也是 true 或 false 的運算式。</p>
      <p>${c('!a')} 在 ${c('a')} 為 false 時為 true，否則為 false。${c("a && b")} 只有在兩者都為 true 時才為 true。${c("a || b")} 在 ${c('a')} 為 true、${c('b')} 為 true，或兩者皆為 true 時為 true。圖中一列一列地走過每一種組合：</p>
      ${truthTable}
      <p>優先順序是先 ${c('!')}，再 ${c('&&')}，最後 ${c('||')}。所以當 ${c(`a = ${M.PREC.a}`)}、${c(`b = ${M.PREC.b}`)}、${c(`c = ${M.PREC.c}`)} 時，運算式 ${c("!a || b && c")} 的意思是 ${c("(!a) || (b && c)")}：${c(M.PREC.val)}。如果改成 ${c("(!a || b) && c")} 的分組，則得到 ${c(M.PREC.wrong)}。括號能讓順序清楚明白。</p>
      <p>關係運算子先於邏輯運算子，所以 ${c("x > 0 && x < 10")} 先比較再組合：對嚴格介於 0 和 10 之間的每個 ${c('x')} 都為 true。</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "真值表",
  },
  {
    kicker: '2.5', title: "短路求值", sub: "右側可能根本不會執行",
    body: `
      <p class="lede">當 ${c('&&')} 或 ${c('||')} 的左運算元已經決定了結果，Java 就不會對右邊求值。這就是<b>短路求值</b>。</p>
      <p>${c("false && anything")} 是 false，${c("true || anything")} 是 true，不論右側會說什麼。所以右側被略過。圖中對兩個運算式求值，先用 ${c(`x = ${M.SHORT.xs[0]}`)}，再用 ${c(`x = ${M.SHORT.xs[1]}`)}：</p>
      ${pre(M.SHORT_EXPR)}
      <p>在 ${c(`x = ${M.SHORT.xs[0]}`)} 時，兩者的兩側都會執行。${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)} 是 ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])}（整數除法），不大於 ${M.SHORT.cut}，所以第一個是 ${c(M.SHORT_T[0][0].val)}，第二個也是。</p>
      <p>在 ${c(`x = ${M.SHORT.xs[1]}`)} 時，${c("x != 0")} 是 false，所以第一個立刻就是 ${c(M.SHORT_T[1][0].val)}；而 ${c("x == 0")} 是 true，所以第二個立刻就是 ${c(M.SHORT_T[1][1].val)}。兩者都不會執行 ${c(`${M.SHORT.k} / x`)}，這剛好：用零去除 ${c('int')} 會丟出 ${c('ArithmeticException')}。</p>
      <p>這使左運算元成為守衛。如果寫成相反的順序，${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)} 會先做除法，並在 ${c('x')} 為 0 時當掉。</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "被略過的右側",
  },
  {
    kicker: '2.6', title: "等價的布林運算式", sub: "真值表與笛摩根定律",
    body: `
      <p class="lede">如果兩個布林運算式在所有情況下求值相同，它們就是<b>等價</b>的。真值表中每種輸入組合各占一列，可以用來證明這一點。</p>
      <p><b>笛摩根定律</b>給出兩個等價式：</p>
      ${pre(M.DEM.map(d => `${d.l}  等價於  ${d.r}`))}
      <p>要把 ${c('!')} 推進括號內，將每個部分取反，並把 ${c('&&')} 換成 ${c('||')}，或把 ${c('||')} 換成 ${c('&&')}。圖中第二個運算式的每一欄都滑到第一個之上：每一列的顏色都一致。</p>
      ${demTable}
      <p>忘了交換運算子就會出錯：${c("!(a && b)")} 和 ${c("!a && !b")} 在 4 列中有 ${M.DEM_WRONG} 列不同。取反的比較要翻轉運算子：${c("!(x > 5)")} 就是 ${c("x <= 5")}。所以 ${c("!(x >= 1 && x <= 10)")} 等價於 ${c("x < 1 || x > 10")}。</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "笛摩根定律，疊在一起",
  },
  {
    kicker: '2.6', title: "比較物件", sub: "== 與 equals 的比較",
    body: `
      <p class="lede">兩個不同的變數可以存著指向同一個物件的參考。對參考使用 ${c('==')} 和 ${c('!=')}，問的是它們是否指向<b>同一個物件</b>，而不是兩個物件的內容是否相同。</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")} 複製了參考，所以 ${c('s1')} 和 ${c('s2')} 指向同一個物件：${c("s1 == s2")} 是 ${c(tf(M.REFS_CMP[0].v))}。${c('s3')} 指向第二個字母相同的物件：${c("s1 == s3")} 是 ${c(tf(M.REFS_CMP[1].v))}。</p>
      <p>類別常會定義 ${c('equals')} 方法，說明兩個物件何時視為相等，通常是比較它們的屬性。${c("繩")} 的則比較字元，所以 ${c('s1.equals(s3)')} 是 ${c(tf(M.REFS_CMP[2].v))}。比較字串要用 ${c('equals')}，絕對不要用 ${c('==')}。</p>
      <p>參考可以用 ${c('==')} 或 ${c('!=')} 與 ${c('null')} 比較，以得知它是否指向任何物件：${c("s4 == null")} 是 ${c(tf(M.REFS_CMP[3].v))}。（覆寫 ${c('equals')} 方法不在課程範圍內。）</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "兩個指向同一物件的參考",
  },
  {
    kicker: '2.7', title: "while 迴圈", sub: "檢查、執行、再檢查",
    body: `
      <p class="lede"><b>迭代</b>是一種重複：迭代敘述只要它的布林運算式為 true，就把一段程式碼重複零次或多次。</p>
      <p>在 <b>while 迴圈</b>中，布林運算式在每次進入主體之前求值，包括第一次。為 true 時主體執行；為 false 時迴圈結束，程式接著執行迴圈之後的內容。</p>
      ${pre(M.WHILE_CODE)}
      <p><b>追蹤表</b>在每次檢查條件時記錄各變數。圖中一列一列地把它填起來：</p>
      ${whileTable}
      <p>條件被檢查了 ${M.WHILE_TESTS} 次，主體執行了 ${M.WHILE_BODY} 次：最後一次檢查是結果為 false 的那次。迴圈結束時是 ${c(`k = ${M.WHILE_T.at(-1).k}`)}，並印出 ${c(M.WHILE_SUM)}。</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "追蹤一個 while 迴圈",
  },
  {
    kicker: '2.7', title: "出問題的迴圈", sub: "從不執行、永遠不停、差一次",
    body: `
      <p class="lede">多數迴圈的程式錯誤屬於三種之一：迴圈從不執行、永遠不停，或多執行或少執行一次。</p>
      <p>如果布林運算式第一次就是 false，<b>主體就永遠不會執行</b>。${c(M.ERR[0].code[1])} 且 ${c('k')} 為 ${M.ERR[0].k0} 時，只檢查一次就往下繼續（最上面一列）。</p>
      <p><b>無窮迴圈</b>發生在布林運算式永遠求值為 true 的時候。在中間那一列，${c('k')} 依序為 ${M.ERR_R[1].ks.slice(0, 5).join(', ')}、…，永遠不會是 6，所以 ${c(M.ERR[1].code[1])} 永遠不會變成 false。迴圈主體從不改變條件中的變數，也會造成同樣的結果。</p>
      <p><b>差一錯誤</b>是迴圈多執行一次或少執行一次。本來要印出 1 到 ${M.ERR[2].want}，最下面的迴圈卻印出 ${c(M.ERR_PRINT)}：${c(M.ERR[2].code[1])} 在 ${M.ERR[2].want} 之前就停了。${c(`k <= ${M.ERR[2].want}`)} 可以修正它。</p>
      ${pre(M.ERR[2].code)}
      <p>要在迴圈的邊界檢查：第一次、最後一次，以及讓它結束的那次檢查。</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "從不執行、永遠不停、差一次",
  },
  {
    kicker: '2.8', title: "for 迴圈", sub: "初始化、布林運算式、更新",
    body: `
      <p class="lede"><b>for 迴圈</b>把計數迴圈的三個部分放在標頭裡：<b>初始化</b>、<b>布林運算式</b>和<b>更新</b>。</p>
      ${pre(M.FOR_CODE)}
      <p>初始化在第一次檢查之前只執行<b>一次</b>。它設定的變數是<b>迴圈控制變數</b>。布林運算式在初始化之後立刻求值，之後每次更新後再求值，直到為 false。每一輪中，更新在整個主體之後、下一次檢查之前執行。</p>
      <p>圖中的代幣依序經過 初始化 → 檢查 → 主體 → 更新 → 檢查……。每個站下面的計數：初始化 ${forCount('init')}，檢查 ${forCount('test')}，主體 ${forCount('body')}，更新 ${forCount('update')}。它印出 ${M.FOR_T.at(-1).out.map(c).join(', ')}，各占一行。</p>
      <p>for 迴圈可以改寫成等價的 while 迴圈，反過來也可以：</p>
      ${pre(M.FOR_WHILE)}
      <p>有一個差別：在 for 標頭中宣告的 ${c('i')} 只存在於迴圈內；在 while 迴圈之前宣告的，之後仍然存在。</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "初始化、檢查、主體、更新",
  },
  {
    kicker: '2.9', title: "位數與整除", sub: "% 10、/ 10 與 % k",
    body: `
      <p class="lede">有兩個標準演算法用到餘數運算子：<b>把整數逐位拆開</b>，以及測試一個整數是否能被另一個整數<b>整除</b>。</p>
      <p>對於正的 ${c("int n")}，${c("n % 10")} 是它的最後一位數，而 ${c("n / 10")}（整數除法）是去掉那一位數之後的 ${c('n')}。重複直到 ${c('n')} 為 0：</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>圖中從右邊剝下 ${M.DIG.n0} 的各位數，${M.DIG_DIGITS.slice().reverse().join(', ')}，每一位都會經過 ${c('d')}。</p>
      <p>${c("a % b == 0")} 恰好在 ${c('a')} 能被 ${c('b')} 整除時為 true。${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)} 是 ${M.DIV.rem[1]}，所以 ${M.DIV.n} 能被 ${M.DIV.ks[1]} 整除；${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)} 是 ${M.DIV.rem[0]}，所以它不能被 ${M.DIV.ks[0]} 整除。同樣的測試用 2，就能分出偶數與奇數，就像迴圈中的 ${c("d % 2 == 1")} 所做的。</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "剝下各位數",
  },
  {
    kicker: '2.9', title: "總和、平均、極值與計數", sub: "隨著迴圈執行而累積",
    body: `
      <p class="lede">另外三個標準演算法，會用一個在迴圈<b>之前</b>宣告的變數保存執行中的值，並在迴圈<b>之內</b>更新它：總和、最小值或最大值，以及計數。</p>
      <p><b>總和</b>從 0 開始，逐一加上每個值：${c("sum += d")}。對 ${M.DIG.n0} 而言，${c('sum')} 最後是 ${D.sum}。</p>
      <p><b>平均</b>是總和除以值的個數。留意整數除法：</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')} 是 ${M.DIG_AVG}；${c('avgInt')} 是 ${M.DIG_AVG_INT}，小數部分被捨去。要先做型別轉換再除，不要除完才轉。</p>
      <p><b>最大值</b>保存目前為止最大的值，每遇到更大的值就取代它：${c("if (d > max)")}。這裡 ${c('max')} 最後是 ${D.max}。起始值可設為第一個值，或設為任何真實值都不可能小於的值：0 之所以可行，只因為數字位數絕不會是負的；一般情況請用 ${c('Integer.MIN_VALUE')}。<b>最小值</b>則是鏡像：從 ${c('Integer.MAX_VALUE')} 開始，並測試 ${c('<')}；最小的位數是 ${M.DIG_MIN}。</p>
      <p>符合某個條件的<b>次數計數</b>從 0 開始，在 if 裡加 1：${c("if (d % 2 == 1)")} 計算奇數位數，共 ${D.odd} 個。</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "總和、最大值與計數",
  },
  {
    kicker: '2.10', title: "字串演算法", sub: "反轉，以及計算子字串",
    body: `
      <p class="lede">字串演算法沿著字串移動索引，並在每個位置取出一個子字串：用來<b>建立新字串</b>，或<b>測試或計算</b>具有某種性質的子字串。</p>
      <p>要<b>反轉</b>字串，就把每個字元放在目前已建好內容的前面。${c('substring(i, i + 1)')} 是索引 ${c('i')} 處的單一字元：</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')} 逐步增長：${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')}。（${c("rev = rev + word.substring(i, i + 1)")} 只會原封不動地複製該單字。）</p>
      <p>要<b>計算</b>符合某個條件的子字串，就讓一個視窗沿著字串滑動，逐一測試：</p>
      ${pre(M.CNT_CODE)}
      <p>視窗 ${c(`substring(i, i + ${M.STR.find.length})`)} 看的是 ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}：有 ${M.CNT} 個相符，所以 ${c('count')} 是 ${M.CNT}。最後一個視窗從索引 ${M.CNT_T.at(-1).i} 開始，所以 ${c('i')} 必須停在 ${c(`s.length() - ${M.STR.find.length - 1}`)} 以下；再多走一步，${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} 就會超出結尾並拋出 ${c('StringIndexOutOfBoundsException')}。</p>
      <p>用 ${c('equals')} 比較子字串。要<b>找出</b>是否有任何子字串具有該性質，同一個迴圈可以在找到第一個時就停止；或用 ${c('indexOf')}，它會回傳給定子字串第一次出現的位置，完全沒有則回傳 −1。</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "反轉與計數",
  },
  {
    kicker: '2.11', title: "巢狀迭代", sub: "迴圈裡面的迴圈",
    body: `
      <p class="lede"><b>巢狀迭代</b>是在另一個迴圈的主體裡放一個迴圈。內層迴圈會先跑完它所有的迭代，外層迴圈才會進入下一次。</p>
      ${pre(M.GRID_CODE)}
      <p>當 ${c("r = 0")} 時，內層迴圈讓 ${c('c')} 從 0 跑到 ${G.cols - 1}；接著 ${c('println')} 結束這一行，之後 ${c('r')} 才變成 1。圖形會一格一格、一列一列地點亮方格：內層主體執行 ${G.rows} × ${G.cols} = ${M.GRID_INNER} 次，並印出</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>內層迴圈的範圍可以取決於外層變數。這裡內層迴圈執行 ${c("r + 1")} 次，所以各回合是 ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}：</p>
      ${pre(M.TRI.code)}
      <p>${c('count')} 最後是 ${M.TRI.count}，是三角形而不是長方形。</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "逐列填滿的方格",
  },
  {
    kicker: '2.12', title: "非正式的執行階段分析", sub: "計算敘述執行了幾次",
    body: `
      <p class="lede"><b>敘述執行次數</b>是某個敘述執行的次數。通常用非正式的方式求得：追蹤幾個回合，再對迴圈進行推論。</p>
      ${pre(M.RT_ONE)}
      <p>當 ${c('i')} 從 0 到 ${c("n − 1")} 時，${c('count++')} 執行 ${c('n')} 次。檢查 ${c("i < n")} 執行 ${c("n + 1")} 次：多一次，用來結束迴圈。</p>
      ${pre(M.RT_TWO)}
      <p>巢狀時，${c('n')} 個外層回合各讓內層迴圈執行 ${c('n')} 次：${c('count++')} 執行 ${c("n × n")} 次。當 ${c(`n = ${nRT}`)} 時是 ${M.countOne(nRT)} 對 ${M.countTwo(nRT)}；當 ${c(`n = ${M.RT.nMax}`)} 時是 ${M.countOne(M.RT.nMax)} 對 ${M.countTwo(M.RT.nMax)}。隨著 ${c('n')} 增大，圖形中兩者都會成長：${c('n')} 加倍時，一個加倍，另一個變成四倍。</p>
      <p>從迴圈範圍來計數。${c("for (int i = 1; i <= n; i++)")} 也執行 ${c('n')} 次；${c("i < n")} 從 1 開始則執行 ${c("n − 1")} 次；像上一頁那樣的三角形執行 1 + 2 + … + ${c('n')} 次。比較這類次數，就是不用碼表也能說出一個迴圈比另一個快的方法。</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n 對 n × n",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "以流程圖表示的演算法：方框是步驟，菱形是真或假的判斷，左側往上的箭頭代表重複。", facts: () => [['decisions', "2（迴圈、if）"], ["條件檢查次數", M.FLOW_TESTS], ["已計的步數", M.FLOW_STEPS]] },
  token: { text: "執行點：一次一個敘述，依序進行，除非有判斷把它送往某一條路徑，或送回迴圈上方。", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "變數，以裝著值的方框表示。值只有在某個敘述對它指派時才會改變。", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n 變為", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "兩個 int 變數。比較它們只是讀取它們的值，兩者都不會改變。", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "每個關係運算式都會求值為布林值：紅色代表 true，無色代表 false。", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "a（紅）與 b（藍）在數線上的位置：< 與 > 問的是誰比較靠左。", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "if-else：條件只檢查一次，接著兩個主體中恰好執行一個，之後兩條路徑再會合。", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "條件所讀取的變數，以及目前已印出的內容。", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "由上往下檢查的各個條件。第一個為 true 的條件會接住這個值；其下的條件會被略過，不會被檢查。", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "四個區段。最多只會執行一個；只有在沒有任何條件為 true 時才執行 else。", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "被評分的分數，以及這串判斷所指派的等第。", facts: () => [['scores', L.scores.join(', ')], [`順序錯誤時，${L.scores[1]} 會得到`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "外層 if。當它的條件為 false 時，標記會繞過它內部的所有內容。", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "內層 if-else，位於外層主體之內。只有在外層條件為 true 時，才會求它的條件值。", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "兩個變數，以及輸出。", facts: () => M.NEST.cases.map((cs, i) => [`age ${cs[0]}, ${cs[1] ? 'permit' : "沒有許可"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "兩個布林值有四種組合，所以真值表有四列。", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp; 只在兩者皆為 true 時才為 true；|| 在任一者為 true 時為 true；! 會反轉。紅色是 true。", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "左運算元永遠最先求值。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "只有在左運算元無法決定答案時，右運算元才會執行。這裡略過它可以避免除以零。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["在 &amp;&amp; 中求值", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["在 || 中求值", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "整個運算式的值。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "兩個運算式都要測試的變數。", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "a 與 b 的每一種組合：真值表需要全部四種。", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} 與 ${esc(M.DEM[0].r)}：每一列都相同，所以兩者等價。`, facts: () => [["相符的列數", `4 個中的 ${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} 個`]] },
  dem2: { text: `${esc(M.DEM[1].l)} 與 ${esc(M.DEM[1].r)}：每一列都相同，所以兩者等價。`, facts: () => [["相符的列數", `4 個中的 ${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} 個`]] },
  vars: { text: "每個變數保存一個參考（箭頭），或 null。s1 與 s2 保存相同的參考。", facts: () => [["s1, s2", "物件 1"], ['s3', "物件 2"], ['s4', 'null']] },
  objs: { text: `兩個獨立的 String 物件，內容都是 "${M.REFS.word}"。== 分得出它們；equals 則分不出。`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "對參考使用 ==：是同一個物件嗎？equals：內容相同嗎？", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "迴圈的變數：sum 負責累加，k 負責計數並控制迴圈。", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "迴圈之後的 println 只執行一次，在條件終於變為 false 時。", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "每檢查一次條件就多一列。最後一列是 false：迴圈在那裡結束。", facts: () => [['checks', M.WHILE_TESTS], ["主體執行次數", M.WHILE_BODY]] },
  never: { text: "條件在第一次檢查時就是 false，所以主體一次都不會執行。", facts: () => [["起始時的 k", M.ERR[0].k0], ["主體執行次數", 0]] },
  forever: { text: "k 從 1 起每次加 2，所以永遠不會是 6：k != 6 永遠為 true，迴圈永遠不會結束。", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k 為 5 時，k &lt; 5 是 false，所以永遠不會印出 5：少跑了一次。", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "初始化在一切之前只執行一次，並宣告迴圈控制變數。", facts: () => [['runs', forCount('init')]] },
  forring: { text: "迴圈：檢查、主體、更新、再檢查。更新發生在整個主體之後。", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "迴圈控制變數，以及輸出。", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10 是最後一位數；n / 10 則去掉它。重複直到 n 為 0。", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "在迴圈之前宣告、在迴圈之內更新：總和、最大值，以及奇數位數的個數。", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "每個字元都放到已建好內容的前面：最後一個字元最後會排在最前面。", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "一個兩個字母的視窗沿著字串滑動；每次它的子字串等於目標，count 就加一。", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "每一列是外層迴圈的一個回合；每一格是內層迴圈的一個回合。內層迴圈跑完之後，外層才會繼續。", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["內層主體執行次數", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print 留在同一行；println 在每列結束後換行。", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "一個迴圈：主體執行 n 次。", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ 執行次數", M.countOne(n)], ["i < n 檢查次數", M.testsOne(n)]]; } },
  rttwo: { text: "巢狀迴圈：n 個回合，每回合是一個 n 個回合的迴圈，共 n × n 次。", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ 執行次數", M.countTwo(n)]]; } },
};

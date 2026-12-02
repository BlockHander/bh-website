// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "第2章", title: "判斷與循環", sub: "if、while 和 for",
    body: `
      <p class="lede">程式的各行會依序一行接一行地執行，直到有東西改變流程：<b>條件</b>決定某個區塊要不要執行，<b>迴圈</b>則讓區塊一次又一次地執行。</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>圖形會執行它。當 <code>n</code> 大於 0 時，迴圈的本體就會執行：<code>n % 10</code> 是最後一位數字，加進 <code>total</code>，而 <code>n //= 10</code> 丟掉那一位。經過 ${passes(T.digits, 3)} 趟之後，<code>n</code> 是 0，條件為 False，程式繼續執行迴圈之後的部分，印出 ${outLines(T.digits)[0]}，也就是 ${n0} 各位數字的總和。</p>
      ${tbl(['pass', "之後的 n", "之後的 total"], digitRows)}
      <p>像這樣的表格，每一趟一列、記錄每個名稱的值，叫做<b>追蹤表</b>（trace）：這是看出迴圈做了什麼、找出它哪裡出錯最可靠的方法。</p>
      <p>迴圈內的各行是它的<b>本體</b>，由<b>縮排</b>標示：Python 沒有大括號，所以是縮排本身說明哪些行屬於 <code>while</code>。慣例是每一層四個空格。開啟區塊的那一行以冒號結尾。</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "一個迴圈，一趟一趟地看",
  },
  {
    kicker: '2.1', title: "條件", sub: "比較、and、or、not",
    body: `
      <p class="lede"><b>條件</b>是值為 <code>True</code> 或 <code>False</code> 的運算式。比較運算子 <code>==</code>、<code>!=</code>、<code>&lt;</code>、<code>&lt;=</code>、<code>&gt;</code> 和 <code>&gt;=</code> 各會給出其中一個。</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> 是指定，<code>==</code> 是比較：<code>age == 16</code> 是在問問題，<code>age = 16</code> 則是繫結名稱。<code>and</code> 在兩邊都為 True 時為 True，<code>or</code> 在至少一邊為 True 時為 True，<code>not</code> 則把值反過來。<code>not</code> 的優先順序最高，其次是 <code>and</code>，然後是 <code>or</code>。Python 也允許<b>連鎖</b>比較：<code>13 &lt;= age &lt;= 19</code> 的意思是 <code>13 &lt;= age and age &lt;= 19</code>。</p>
      <p><code>and</code> 和 <code>or</code> 會<b>短路求值</b>：一旦答案確定就立刻停止。在第 5 行，<code>age == 16</code> 已經是 True，所以 <code>or</code> 根本不會計算 <code>age / 0</code>，也就不會有 ZeroDivisionError：它印出 ${bl[3]}。把安全的測試放在前面（<code>x != 0 and 10 / x &gt; 1</code>）是常見的防護寫法。它們回傳的是決定結果的那個運算元，而不一定是 True 或 False：<code>"" or "guest"</code> 和 <code>0 and 5</code> 是 ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}。</p>
      <p>任何值都可以放在條件中。<b>假值</b>（falsy）算作 False：<code>False</code>、<code>None</code>、<code>0</code>、<code>0.0</code>、空字串和空的容器。其他所有值都是<b>真值</b>（truthy），連字串 <code>"0"</code> 也是：最後一行印出 ${bl[4]}。</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "條件",
  },
  {
    kicker: '2.2', title: "if、elif 與 else", sub: "第一個為真的條件獲勝",
    body: `
      <p class="lede"><code>if</code> 只有在它的條件為真時才執行它的區塊。<code>elif</code>（“else if”）加入另一個測試，只有在它上方的每個測試都為假時才會試，而 <code>else</code> 則接住剩下的所有情況。</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>測試由上往下進行，<b>第一個</b>為真的就獲勝：它的區塊執行，鏈中其餘部分被跳過。${val(T.grade, 'score')} 分沒通過 <code>score &gt;= 90</code>，通過 <code>score &gt;= 80</code>，得到 ${val(T.grade, 'grade')}；它同時也至少是 70，但那個測試永遠不會進行。圖形讓四個分數沿著階梯落下。</p>
      ${tbl(['score', "第一個為真的測試", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>所以測試的順序很重要：如果把 <code>score &gt;= 70</code> 放在第一個，每個及格的分數都會得到 C。<code>if</code> 不一定需要 <code>elif</code> 或 <code>else</code>；沒有 <code>else</code> 時，所有測試都為假就什麼都不執行。分開的 <code>if</code> 陳述式和 <code>elif</code> 鏈不同，各自獨立測試。</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "一個 if / elif / else 鏈",
  },
  {
    kicker: '2.3', title: "while 迴圈", sub: "重複直到條件為假",
    body: `
      <p class="lede"><code>while</code> 迴圈先測試它的條件，條件為真就執行它的本體，然後回頭再測試一次。測試為假時，程式就繼續執行迴圈之後的部分。</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code> 每一趟加倍：${dbSeq.join(', ')}。經過 ${dbSteps} 趟後它是 ${dbN}，測試 <code>n &lt;= 20</code> 為假，迴圈結束。本體從不會在 <code>n</code> 大於 20 時執行，但 <code>n</code> 最後可能會超過它：測試只發生在每一趟的開頭。</p>
      <p>每一趟都必須朝著讓條件變成假的方向前進。如果本體裡沒有任何東西改變 <code>n</code>，迴圈就永遠不會結束：這是<b>無窮迴圈</b>（用 Ctrl-C 停止執行中的程式）。如果條件一開始就是假，本體就執行零次。</p>
      <p>當趟數事先不知道時，就用 <code>while</code>：直到使用者輸入 “quit”、直到某個值夠接近、直到數字用完。</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "加倍到超過 20",
  },
  {
    kicker: '2.4', title: "for 迴圈與 range", sub: "每個項目一趟",
    body: `
      <p class="lede"><code>for</code> 迴圈對序列中的每個項目各執行一次它的本體，依序把迴圈變數繫結到每個項目。<code>range</code> 產生一個整數序列供迴圈走訪。</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … 直到 stop 之前（不含 stop）"], ["<code>range(start, stop)</code>", "start、start + 1、… 不含 stop"], ["<code>range(start, stop, step)</code>", "start、start + step、…，在 stop 之前停下；步長為負時往下數"]])}
      <p>圖形在整數上跳動。<code>stop</code> 永遠不包含在內，所以 <code>range(5)</code> 剛好有 5 個值，0 到 4，而 <code>range(a, b)</code> 有 <code>b - a</code> 個。${code('range(2, 11, 3)')} 停在 8，因為下一步 11 不小於 11。步長為負時，<code>range(10, 0, -3)</code> 在大於 0 的範圍內往下數。</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>字串也是序列：<code>for ch in "abc"</code> 依序取出它的字元。趟數已知時（每個項目，或 <i>n</i> 次）用 <code>for</code>，未知時用 <code>while</code>。</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "累加", sub: "一個總和與一個計數，一趟一趟累積起來",
    body: `
      <p class="lede">許多迴圈會累積出一個答案：在迴圈之前設好的名稱（<b>累加器</b>），每一趟更新它，並在迴圈之後使用。</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> 和 <code>count</code> 從 0 開始。迴圈走過 <code>k</code> = 1 到 5；<code>if</code> 只讓奇數通過，所以 <code>total</code> 變成 ${acSeq.slice(0, -1).join(', ')}，接著 ${acTotal}（${acKs.join(' + ')}），而 <code>count</code> 變成 ${acCount}。圖形在每個名稱改變時把它顯示出來。</p>
      <p>這個模式有三個部分，每一種錯誤都有典型的症狀。忘了在迴圈之前設好累加器，第一個 <code>+=</code> 就會引發 NameError。把它設在迴圈<i>裡面</i>，它每一趟都會重新開始。在迴圈裡面印出它，得到的就是每一個部分總和，而不是最後的答案。</p>
      <p>起始值要配合運算：總和或計數用 0，乘積用 1，組字串用 <code>""</code>，求最大值則用第一個項目（或 <code>None</code>）。</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "奇數的總和與個數",
  },
  {
    kicker: '2.6', title: "巢狀迴圈", sub: "迴圈裡面的迴圈",
    body: `
      <p class="lede">迴圈的本體裡可以再放一個迴圈。外層迴圈的每一趟，內層迴圈都會跑完它所有的趟數。</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>外層迴圈把 <code>row</code> 設為 1、2 和 3。每一次，<code>line</code> 從空的開始，內層迴圈每一趟加一顆星，共 <code>row</code> 趟，然後才印出這一行。內層的 range 取決於外層的變數，這就形成了三角形；內層本體總共執行 ${rows.join(' + ')} = ${passes(T.nested, 3)} 次。</p>
      <p>範圍固定時，次數會相乘：外層迴圈 10 趟、內層迴圈 10 趟，內層本體就執行 100 次。這個乘積就是巢狀迴圈在大量資料上很慢的原因（第 7 章）。</p>
      <p>縮排顯示一行屬於哪個迴圈：<code>print(line)</code> 在外層迴圈的本體裡，但不在內層的本體裡，所以每一列只執行一次。</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "每一列各有一個內層迴圈",
  },
  {
    kicker: '2.7', title: "break 與 continue", sub: "提早離開迴圈",
    body: `
      <p class="lede"><code>continue</code> 跳過目前這一趟的其餘部分，進入下一趟。<code>break</code> 則立刻離開迴圈。</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> 自己永遠不會停：<code>break</code> 是唯一的出口。${j0 + 1} 是奇數，但不是 7 的倍數；${j0 + 2} 是偶數，所以 <code>continue</code> 跳過它下面的測試；${outLines(T.jump)[0]} 是奇數，也是 7 的倍數，所以 <code>break</code> 結束迴圈。Python 前往迴圈之後的第一行。</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>迴圈可以有 <code>else</code> 區塊，只有在迴圈沒有經過 <code>break</code> 就結束時才會執行。這裡從 2 到 6 沒有任何除數能整除 7，迴圈跑完了，<code>else</code> 就回報 7 是質數。<code>break</code> 和 <code>continue</code> 只影響它們所在的最內層迴圈。</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "跳過，然後停止",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "依序測試的條件。第一個為真的就決定結果；其餘的永遠不會被測試。", facts: s => [['score', la(s).s], ["第一個為真", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "沒有一個：else"]] },
  links: { text: "如果測試為假，就換下一個；如果為真，就執行它的區塊，鏈到此結束。", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "四個區塊。任何分數都剛好會執行其中一個。", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "正在評分的分數，落向第一個為真的條件。", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "整數 0 到 12，range 沿著它們計數。", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "每一步把 step 加到上一個值：步長為正時往前，為負時往後。", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop：range 在到達它之前就結束，所以它永遠不是其中一個值。", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: "第 1 章", title: "值、名稱與類型", sub: "程式處理的對象",
    body: `
      <p class="lede">程式處理的是<b>值</b>：數字、文字、真與假。在 Python 中，每個值都是有型別的<b>物件</b>，而<b>名稱</b>（變數）參照一個物件。</p>
      ${pre(T.names.code, ['', "best 參照同一個 42", "一個新物件 43；best 沒有改變", '', "兩個名稱，一個字串"])}
      <p>圖形執行這些行。${code("score = 42")} 建立一個整數物件 42，並把名稱 ${code('score')} 繫結到它。${code("best = score")} 把第二個名稱繫結到<i>同一個</i>物件：沒有任何東西被複製。${code("score = score + 1")} 計算出一個新物件 ${val(T.names, 'score')}，並讓 ${code('score')} 指向它；${code('best')} 仍然參照 ${val(T.names, 'best')}。</p>
      <p>這就是 <code>=</code> 在 Python 中的意思：<b>指定就是把名稱繫結到物件</b>。它從不改變物件。整數和字串根本不能改變（它們是<b>不可變的</b>），所以對它們來說，這個差別很少顯現出來。但對串列就很重要（第 4 章），兩個名稱指向同一個串列時，彼此都看得到對方做的改變。</p>
      <p>名稱由字母、數字和底線組成，不能以數字開頭，而且大小寫有別（${code('score')} 和 ${code("分數")} 是不同的名稱）。Python 的關鍵字（${code('if')}、${code('for')}、${code('def')}、${code("成立")} …）不能當作名稱。依慣例，名稱使用小寫加底線：${code('next_year')}。</p>
      <p>這是大學第一門程式設計課程（常稱為 CS1）七章中的第一章，使用 Python 3：值與型別、判斷與迴圈、函式、串列、字典與檔案、類別與例外，以及搜尋與排序。這些頁面上的每個程式都是在 Python ${PYTHON} 中執行過的，圖形重播的就是它所做的事。</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "名稱與物件",
  },
  {
    kicker: '1.1', title: "程式與錯誤", sub: "直譯器一次執行一行",
    body: `
      <p class="lede">Python 程式是由<b>陳述式</b>組成的文字檔。<b>直譯器</b>（CPython，標準的那一個）讀取整個檔案，把它翻譯成位元組碼（bytecode），並由上到下依序執行陳述式。</p>
      <p>程式碼可以一次一行地輸入直譯器（<b>互動式 shell</b>，有 <code>&gt;&gt;&gt;</code> 提示符號），也可以存成 <code>.py</code> 檔案整個執行。一行中 <code>#</code> 之後的任何內容是<b>註解</b>，是寫給人看的；Python 會忽略它。</p>
      <p>程式會以三種方式出錯。</p>
      ${pre(T.syntax.code, ['', "缺少 :"])}
      <p><b>語法錯誤</b>違反了語言的規則。Python 在讀取檔案時、任何東西執行之前就會發現它：這個程式在第 ${T.syntax.err.line + 1} 行停下，出現 ${code(T.syntax.err.type)}，連它的第一行都不會印出來。</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p><b>執行階段錯誤</b>（<b>例外</b>）發生在程式執行的過程中。圖形執行的是這個：第 ${T.crash.err.line + 1} 行之前的各行會執行並印出，然後除以零引發 ${code(T.crash.err.type)}，程式停止，並出現指出該行與錯誤的<b>追蹤訊息</b>（traceback）。第 ${T.crash.code.length} 行從不會執行。（第 6 章會說明如何改為攔截例外。）</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p><b>邏輯錯誤</b>執行時不會有任何抱怨，卻給出錯誤的答案：7 和 8 的平均是 7.5，不是 ${outLines(T.logic)[0]}。除法在加法之前（第 1.3 頁），所以這裡算的是 7 + 4.0。只有<b>測試</b>，也就是用答案已知的輸入來執行程式，才找得出邏輯錯誤。</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "例外會讓執行停止",
  },
  {
    kicker: '1.2', title: "型別", sub: "int、float、str、bool 和 None",
    body: `
      <p class="lede">每個物件都有<b>型別</b>（type），它決定物件能存放什麼值，以及能對它做什麼。<code>type(x)</code> 會說出它的型別。</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "任意大小的整數", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "帶有小數部分的數字", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "文字：一連串的字元", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "真假值", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "一個表示「沒有」的值", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>名稱本身沒有型別；它所參照的物件才有。Python 是<b>動態型別</b>的：同一個名稱現在可以參照整數，之後可以參照字串，而型別錯誤只會在某一行執行、而它拿到的型別無法使用時才出現。</p>
      <p><code>n == x</code> 比較的是值：整數 7 等於浮點數 7.0，所以 <code>ok</code> 是 ${val(T.types, 'ok')}。但字串永遠不等於數字，所以 <code>s == n</code> 是 ${outLines(T.types)[2]}：<code>"7"</code> 是剛好看起來像數字的文字。</p>
      <p>從這裡開始，圖形會把小的值（數字、字串、<code>True</code>、<code>None</code>）直接寫在參照它們的名稱的框裡，就像大多數圖表那樣；串列和其他可以改變的物件則有各自的框與箭頭。</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "五個值，四種型別",
  },
  {
    kicker: '1.3', title: "算術", sub: '/, //, % and **',
    body: `
      <p class="lede">Python 有七個算術運算子：<code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>（除法）、<code>//</code>（整數除法）、<code>%</code>（餘數）和 <code>**</code>（次方）。</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> 一律給出浮點數，即使是 <code>6 / 3</code> 也是（${ar6}）。<code>//</code> 數的是整數的跳躍次數：${code(`17 // 5`)} 是 ${a17.q}，而 <code>%</code> 給出剩下的部分，${a17.r}。兩者合起來永遠滿足 <code>(a // b) * b + a % b == a</code>。</p>
      <p>圖形在數線上跳動。整數除法是<b>向下</b>取整，朝向負無限大，而不是朝向零：${code('-17 // 5')} 是 ${m17.q}（向左跳四次，每次 5，到達 −20，越過了 −17），而餘數是 ${m17.r}，是回到 −17 的路。Java 和 C 在這裡會給出 ${F.trunc}；Python 讓餘數的正負號與除數相同。</p>
      <p><b>優先順序</b>：先是 <code>**</code>，然後是 <code>*</code> <code>/</code> <code>//</code> <code>%</code>，再來是 <code>+</code> <code>-</code>；同級的從左到右，只有 <code>**</code> 例外，它是從右到左（<code>2 ** 3 ** 2</code> 是 2<sup>9</sup> = ${tower}）。所以 ${code('2 + 3 * 4 ** 2')} 是 2 + 3 × 16 = ${arPrec}。括號可以推翻這一切。<code>-</code> 號的結合力比 <code>**</code> 更弱：<code>-2 ** 2</code> 是 ${neg.replace('-', '−')}。</p>
      <p>整數和浮點數放在一起會得到浮點數（<code>1 + 2.0</code> 是 ${ar1}）。<code>x += 1</code> 是 <code>x = x + 1</code> 的簡寫，<code>-=</code>、<code>*=</code>、<code>/=</code>、<code>//=</code>、<code>%=</code> 和 <code>**=</code> 也一樣。</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "整數除法",
  },
  {
    kicker: '1.4', title: "浮點數與整數", sub: "很接近，但並不精確",
    body: `
      <p class="lede"><b>浮點數</b>（float）以 64 位元的二進位小數儲存（IEEE 754 雙精度浮點數）：約有 15 到 17 位有效數字。大多數十進位小數，例如 0.1，沒有精確的二進位形式，所以浮點數只是最接近它的那一個。</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>圖形在數線上把 0.1 和 0.2 相加，然後放大總和落下的地方。在 0.3 附近，雙精度浮點數之間相距 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)}。實數 0.3 落在其中兩個之間，被存成較低的那個，${M.exact(L.near, 20)}…；0.1 和 0.2 的捨入誤差把總和帶到了${L.isNext ? "緊鄰" : 'other'}的那一個，${M.exact(L.sum, 20)}…，它印出來是 ${flSum}。</p>
      <p>所以 ${code('0.1 + 0.2 == 0.3')} 是 ${flEq}。絕不要用 <code>==</code> 測試浮點數：要測試它們是否接近（${code("abs(total - 0.3) < 1e-9")} 是 ${flClose}，<code>math.isclose(total, 0.3)</code> 也一樣），而且只在顯示時才四捨五入：${code('round(total, 2)')} 給出 ${flRound}。（<code>round</code> 會把剛好一半的數送到偶數那一側：<code>round(2.5)</code>、<code>round(3.5)</code> 和 <code>round(-2.5)</code> 是 ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}。）</p>
      <p>整數沒有這樣的限制：Python 保留每一位數字，不論有多少位。${code('2 ** 100')} 是 ${flBig}，一點也不差。（浮點數只能接近：<code>2.0 ** 100</code> 印出來是 ${code(flApprox)}，這 ${flBig.length} 位數字中有 ${flApprox.split('e')[0].replace('.', '').length} 位。）</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2，放大後",
  },
  {
    kicker: '1.5', title: "繩子", sub: "依序排列的字元，可從兩端索引",
    body: `
      <p class="lede"><b>字串</b>（<code>str</code>）是一連串的字元，寫在單引號或雙引號裡：<code>'Ada'</code> 和 <code>"Ada"</code> 是同一個字串。</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> 是字元的個數，${stLen}。每個字元都有一個<b>索引</b>，從最前面的 0 開始數，所以最後一個在 <code>len(word) - 1</code>。負的索引從後面往前數：<code>word[-1]</code> 是最後一個字元。<code>word[i]</code> 給出一個只有一個字元的新字串（Python 沒有獨立的字元型別）。</p>
      <p><code>+</code> 把兩個字串接起來（<b>串接</b>），<code>*</code> 則重複一個字串：${code("word + \"!\" * 3")} 是 ${stCat}（<code>*</code> 先算，和算術一樣）。用 <code>+</code> 混合字串和數字是錯誤的：<code>"Age: " + 16</code> 會引發 <code>TypeError</code>；要先轉換，用 <code>str(16)</code>。</p>
      <p>字串是<b>不可變的</b>：沒有任何運算會改變字串物件。最後一行試圖這樣做，而 Python 拒絕了：<i>${esc(errText(T.strings))}</i>。每個字串運算（第 4 章還有更多）都是改為建立一個新字串。超過結尾的索引，例如 <code>word[6]</code>，會引發 <code>IndexError</code>。</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "從兩端數的索引",
  },
  {
    kicker: '1.6', title: "輸入與轉換", sub: "input() 一律給出字串",
    body: `
      <p class="lede"><code>input(prompt)</code> 印出提示，等使用者輸入一行並按下 Enter，然後把輸入的內容以<b>字串</b>回傳，不含換行符號。</p>
      ${pre(T.input.code)}
      <p>使用者輸入了 ${code(typed)}：</p>
      ${outPre(T.input)}
      <p><code>age</code> 參照字串 ${val(T.input, 'age')}，而不是數字，所以 <code>age + "1"</code> 把兩個字串接起來：${inCat}。要做算術，要先轉換：<code>int(age)</code> 是整數 ${typed}，而 ${code("int(age) + 1")} 是 ${inAdd}。</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "一個 int", `<code>int("16")</code> 是 ${cv16}；<code>int(16.9)</code> 是 ${cv169}，<code>int(-16.9)</code> 是 ${cvNeg.replace('-', '−')}（它會去掉小數部分）`], ["<code>float(x)</code>", "一個浮點數", `<code>float("2.5")</code> 是 ${cvF}`], ["<code>str(x)</code>", "一個字串", `<code>str(16)</code> 是 <code>${esc(cvS)}</code>`]])}
      <p>看起來不像所要數字的字串無法轉換：<code>int("16.5")</code> 和 <code>int("sixteen")</code> 會引發 <code>ValueError</code>。真正的程式會檢查使用者輸入了什麼，或者攔截錯誤（第 6 章）。</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "input() 回傳什麼",
  },
  {
    kicker: '1.7', title: "印出與 f-string", sub: "sep、end 與格式規格",
    body: `
      <p class="lede"><code>print</code> 把它的引數寫到主控台，以空格隔開，最後加上換行。<code>sep=</code> 和 <code>end=</code> 可以改變這兩者。</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} 在它們之間放一個空格。用 ${code("sep=\" | \"")} 時，改成那個字串放在它們之間。${code("end=\" \"")} 讓這一行以空格結尾，而不是換行，所以下一個 <code>print</code> 會接在同一行繼續：${fmt[2]}。</p>
      <p><b>f-string</b> 是在開頭引號前面加上 <code>f</code> 的字串，它把大括號裡每個運算式的值放進文字中。冒號之後是<b>格式規格</b>：<code>.1f</code> 顯示小數點後一位的浮點數，並四捨五入，所以 ${val(T.format, 'score')} 顯示為 ${fmt[3].split(' ').at(-1)}。</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>：小數點後三位。<code>,</code>：千位之間加逗號。<code>.0%</code>：乘以 100，以百分比表示。<code>5d</code>：整數，寬 5 個字元，靠右對齊。</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "主控台",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "數線上的整數，每五個標示一個數字。", facts: () => [['b', F.b]] },
  hops: { text: `a // b 數的是從 0 往 a 方向、長度為 b 的整段跳躍次數，並停在最後一個沒有超過 a 的位置。對於負的 a，那是越過整數部分再多跳一步：整數除法是向下取整。`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "正在計數的那一跳。", facts: s => [["目前為止的跳數", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b：從最後一次完整跳躍到 a 的距離。當 b 為正時，它永遠不會是負的。", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a，被除的數。", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "從 0 到 0.5 的數線。", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 和 0.2，各自存成離它最近的雙精度浮點數，兩者都不精確。", facts: () => [["0.1 被存成", M.exact(L.a, 22) + '…'], ["0.2 被存成", M.exact(L.b, 22) + '…']] },
  grid: { text: `0.3 附近的雙精度浮點數，放大後。每一個都是一個整數除以 2 的次方；這裡它們相距 2^${L.gapExp}，兩者之間沒有任何東西。`, facts: () => L.grid.map((v, i) => [['below', "0.3 被存成", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `實數 0.3，位在從下方雙精度浮點數到上方那個的約 ${Math.round(L.truthAt * 100)}% 處，所以捨入到下方那個。`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "尚未"]] },
  chars: { text: `字串 "${M.WORD}"：${M.WORD.length} 個字元，從前面數索引是 0 到 ${M.WORD.length - 1}，從後面數是 −1 到 −${M.WORD.length}。`, facts: () => [...M.WORD].map((c, i) => [`[${i}] 或 [${i - M.WORD.length}]`, c]) },
  pointer: { text: "索引讀取一個字元，並把它當作長度為 1 的新字串回傳。", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "字串是不可變的：對索引指定會引發 TypeError。請改為建立新的字串，例如 \"J\" + word[1:]。", facts: () => [['error', esc(errText(T.strings))]] },
};

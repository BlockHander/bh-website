// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "使用物件與方法", sub: "值、參考，以及使用它們的方法",
    body: `
      <p class="lede">變數是記憶體中一個有名字的盒子。<b>基本型別</b>變數存的是值；<b>參考</b>變數存的是<b>物件</b>的位置。</p>
      ${pre(R.lines, ['', `copy 有自己的 ${R.score}`, `score 仍然是 ${R.score}`, "一個參考", "同一個參考"])}
      <p>圖中逐行執行這些程式碼。${code("copy = score")}把值 ${R.score} 複製到第二個盒子裡，所以當${code('copy')}變成${R.later}時，${code('score')}不受影響。${code('name')}裡完全沒有字元：它的盒子裡是一個（紅色的）箭頭，指向記憶體另一處建立的 String 物件。${code("other = name")}複製的是箭頭，不是物件：兩個箭頭，一個物件。</p>
      <p>這個差別貫穿整個 Java，也貫穿本章：變數存什麼、方法收到什麼又回傳什麼、${code('new')}建立了什麼，以及為什麼 String 一旦建立就不會改變。</p>
      <p>本章是 AP Computer Science A 第 1 單元<b>使用物件與方法</b>，占選擇題分數的 15–25%：編譯與錯誤（1.1）、型別、運算式與指派（1.2–1.6）、函式庫、文件與方法（1.7–1.11）、物件及其建立（1.12–1.14）以及 String（1.15）。考試的 42 道選擇題附有 Java Quick Reference，其中列出所有可能用到的函式庫方法；第一道自由作答題會呼叫 String 的方法。</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "基本型別與參考",
  },
  {
    kicker: '1.1', title: "演算法、程式與編譯器", sub: "以及三種錯誤",
    body: `
      <p class="lede"><b>演算法</b>是完成一項工作或解決一個問題的逐步流程。它可以用文字寫出、畫成圖表，或寫成程式。</p>
      <p><b>順序</b>把步驟排好順序，並一次執行一個：除非有東西改變流程，Java 方法會由上而下執行它的敘述。</p>
      <p>程式碼可以用任何文字編輯器撰寫，但多數程式設計師使用<b>整合式開發環境</b>（IDE），裡面有撰寫、編譯和執行的工具。<b>編譯器</b>會檢查原始碼中的某些錯誤並加以翻譯；Java 的編譯器產生位元組碼（bytecode），再由 Java 虛擬機器（JVM）執行。編譯器找到的錯誤必須先修正，程式才能執行。</p>
      <p>圖中把三個程式送進流程，每個各有一種錯誤。</p>
      ${pre(syn.lines, ["缺少 ;"])}
      <p><b>語法錯誤</b>違反了語言的規則。編譯器會找到它（${code(syn.msg)}），什麼都不會執行。</p>
      ${pre(exc.lines)}
      <p><b>執行階段錯誤</b>發生在程式執行時，通常會讓程式異常結束。這個是<b>例外</b>：編譯器沒有偵測到的錯誤，會中斷正常的執行流程（${code(exc.msg)}）。</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p><b>邏輯錯誤</b>可以編譯也能執行，但行為不正確：${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')}的平均應該是${lgc.want}。只有用特定資料<b>測試</b>，並與預期的結果比較，才能找出來。（為什麼會印出${lgc.out}：見 1.3 頁。）</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "先編譯，再執行",
  },
  {
    kicker: '1.2', title: "變數與資料型別", sub: "int、double、boolean 與參考",
    body: `
      <p class="lede"><b>資料型別</b>是一組值，以及可對這些值進行的運算。每個型別不是<b>基本型別</b>，就是<b>參考</b>型別。</p>
      <p>本課程使用三種基本型別，用於數字和布林值：</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "實數", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> 或 <code>false</code>", "<code>true</code>"]])}
      <p>Java 還有五種其他基本型別（<code>long</code>、<code>short</code>、<code>byte</code>、<code>float</code>、<code>char</code>）；它們不在課程與考試範圍內。凡不是基本型別的，例如 String，都是物件，它的型別是<b>參考型別</b>。</p>
      <p><b>變數</b>是存放值的儲存位置，這個值在程式執行時可以改變。每個變數都有<b>名稱</b>和<b>型別</b>，基本型別的變數存放該型別的值。</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "無法編譯" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>int 放得進 double：${code("double w = 7;")}存入${M.TYPES[3].stored}。double 放不進 int，所以${code("int m = 2.5;")}是編譯錯誤：<i>${M.TYPE_ERR}</i>。</p>
      <p>依值可能是什麼來選型別：學生人數是 <code>int</code>，價格或平均數是 <code>double</code>，燈是否亮著是 <code>boolean</code>。</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "有型別的變數",
  },
  {
    kicker: '1.3', title: "輸出與字串常值", sub: "print、println 與跳脫序列",
    body: `
      <p class="lede"><code>System.out.print</code> 和 <code>System.out.println</code> 把資訊顯示在螢幕上。<code>println</code> 之後會把游標移到新的一行；<code>print</code> 則讓游標留在原處。</p>
      <p><b>常值</b>是固定值在程式碼中的表示方式：<code>7</code>、<code>2.5</code>、<code>true</code>。<b>字串常值</b>是用雙引號括起來的一串字元：<code>"CSA"</code>。</p>
      <p>有些字元不能直接打在引號裡。<b>跳脫序列</b>以反斜線開頭，有特殊意義。本課程用到三個：</p>
      ${tbl(["跳脫序列", 'means'], [['<code>\\"</code>', "一個雙引號"], ['<code>\\\\</code>', "一個反斜線"], ["<code>\\n</code>", "換行字元"]])}
      ${pre(M.PRINT)}
      <p>主控台接著會顯示（圖中逐字打出）：</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p>第一個 <code>print</code> 讓游標停在 <code>AP </code> 之後，所以 <code>CSA</code> 接在同一行。最後一行中，<code>\\\\</code> 印出一個反斜線，<code>\\n</code> 在字串中間開始新的一行。</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "主控台",
  },
  {
    kicker: '1.3', title: "算術運算式", sub: "int 除法、餘數與優先順序",
    body: `
      <p class="lede">算術運算式由數值、變數和運算子 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>、<code>%</code> 組合而成。兩個 <code>int</code> 值運算得到 <code>int</code>；至少有一個 <code>double</code> 則得到 <code>double</code>。</p>
      ${pre(A.lines, A.out)}
      <p>兩個 int 相除只保留商的<b>整數部分</b>：${A.a}個積木分成每組${A.b}個，可分成${A.q}整組。<b>餘數運算子</b> <code>%</code> 給出剩下的部分：${A.r}。如果除法中有 double，結果就是真正的商，${A.out[2]}。（本課程使用 <code>%</code> 時，只限 <code>a ≥ 0</code> 且 <code>b &gt; 0</code>。）</p>
      <p><b>優先順序</b>：<code>*</code>、<code>/</code> 和 <code>%</code> 先於 <code>+</code> 和 <code>-</code> 運算；優先順序相同的運算子由左到右；括號會改變分組。編譯器在編譯時就是這樣把數值和運算子分組的。</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p>在 <code>1 / 2 * 4.0</code> 中，<code>1 / 2</code> 是 int 除法，在 double 出現之前就已經是${M.idiv(1, 2)}了。</p>
      <p>用 int 的零去除 int，在該行執行時會丟出 <b>ArithmeticException</b>。（double 除以零，以及它產生的特殊 double 值，不在課程範圍內。）</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "十七除以五",
  },
  {
    kicker: '1.4', title: "指派敘述與輸入", sub: "右邊的值，存到左邊",
    body: `
      <p class="lede"><b>指派運算子</b> <code>=</code> 先把右邊的運算式算成單一個值，再存入左邊的變數。</p>
      <p>變數在運算式中使用之前，必須先給它一個值，而且這個值的型別必須相容。第一次指派稱為<b>初始化</b>。之後的每次指派都會取代原來的值：舊值就不見了。</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>所以交換兩個變數需要第三個變數。沒有 <code>temp</code>，<code>a = b</code> 會在 b 拿到 a 的${M.SWAP.a}之前就把它毀掉。圖中把每份複本從一個盒子搬到另一個盒子：來源仍保有它的值。</p>
      <p>程式執行時，運算式會被算成一個值，而這個值有型別：<code>a + b</code> 是 <code>int</code>，<code>a + 0.5</code> 是 <code>double</code>。像 <code>count = count + 1</code> 這樣的敘述不是等式；它讀取 count，加 1，再把結果存回去。</p>
      <p>參考變數可以被指派一個新物件或 <code>null</code>。常值 <b><code>null</code></b> 表示這個參考沒有關聯到任何物件。</p>
      <p>運算式裡面的指派，例如 <code>a = b = 4;</code>，不在課程範圍內。</p>
      <p><b>輸入</b>可以是觸覺、聲音、視覺或文字。<code>Scanner</code> 類別是讀取鍵盤輸入文字的一種方式；考試不會考任何特定形式的使用者輸入。</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "一次交換",
  },
  {
    kicker: '1.5', title: "型別轉換", sub: "截斷、擴大與四捨五入",
    body: `
      <p class="lede">型別轉換運算子 <code>(int)</code> 和 <code>(double)</code> 把值從一種基本型別轉成另一種。</p>
      <p>把 double 轉成 int 會<b>截斷</b>：小數點後的數字被切掉，所以不論正負，值都往零的方向移動。</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>轉換運算只作用於緊接在它後面的值。<code>(double) 7 / 2</code> 先把 7 轉成 double，再以 double 相除；<code>(double) (7 / 2)</code> 先做 int 除法，再轉換其結果${M.CASTEX[4][1]}。</p>
      <p>有些程式碼會自動把 int <b>擴大</b>成 double：在 <code>1 + 2.5</code> 中，以及把 int 存入 double 變數時（1.2 頁）。</p>
      <p>要把 double <b>四捨五入</b>到最接近的整數，先讓它朝遠離零的方向偏移半個單位，再截斷：<code>(int) (x + 0.5)</code> 用於非負的 <code>x</code>，<code>(int) (x - 0.5)</code> 用於負的 <code>x</code>。</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>圖中對這些值各做一次轉換：紅色朝零截斷；藍色先偏移半個單位，再截斷。</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "截斷與四捨五入",
  },
  {
    kicker: '1.5', title: "變數的範圍", sub: "整數溢位與捨入誤差",
    body: `
      <p class="lede"><code>int</code> 存放在固定大小的記憶體中，共 ${M.INT.bytes} 個位元組，所以有範圍：從 <code>Integer.MIN_VALUE</code> 到 <code>Integer.MAX_VALUE</code>（含兩端）。</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n 是 ${M.ovfAfter(k)}`))}
      <p>如果某個運算式算出的 int 超出範圍，就會發生<b>整數溢位</b>。結果是範圍內的某個 int，但不是預期的值：<code>MAX_VALUE</code> 再多 1 就是 <code>MIN_VALUE</code>。圖中把這些 int 畫成一個環（未按比例），接縫在最上方。不會出現錯誤訊息；程式帶著錯誤的數字繼續執行。</p>
      <p>double 的限制不同。double 也存放在固定大小的記憶體中，所以比它能容納的更精確的結果，會被捨入成它能表示的最接近的值：這是<b>捨入誤差</b>。</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>${M.ROUNDOFF.a}和${M.ROUNDOFF.b}都沒有精確的二進位形式，這些小誤差在總和中就顯現出來。要避免捨入誤差，盡可能使用 int 值：用「分」而不是「元」來計算金額。（可避免誤差的特殊十進位型別不在課程範圍內。）</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "int 環",
  },
  {
    kicker: '1.6', title: "複合指派運算子", sub: "+=、−=、*=、/=、%=、++ 與 −−",
    body: `
      <p class="lede"><b>複合指派運算子</b>先對變數的值與右邊的值做算術運算，再把結果指派給該變數。</p>
      <p><code>score += 5</code> 的作用與 <code>score = score + 5</code> 相同。<code>-=</code>、<code>*=</code>、<code>/=</code> 和 <code>%=</code> 也是如此；int 的 <code>/=</code> 是 int 除法。</p>
      <p><b>後置遞增</b>運算子 <code>++</code> 把數值變數加 1 並存回去；<b>後置遞減</b>運算子 <code>--</code> 則減 1。</p>
      ${pre(C.lines, C.vals.map(v => `score 是 ${v}`))}
      <p>圖中逐行執行並把每個值記在一捲帶子上。在紙上也這樣追蹤：一行，一個新值。</p>
      <p>前置形式（<code>++x</code>）以及放在其他運算式裡的遞增（<code>arr[x++]</code>）不在課程範圍內。</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "一個變數，多次指派",
  },
  {
    kicker: '1.7–1.8', title: "函式庫、API 與註解", sub: "使用不是你寫的類別",
    body: `
      <p class="lede"><b>函式庫</b>是類別的集合。<b>應用程式介面</b>（API）規格告訴程式設計師如何使用它們。</p>
      <p><b>類別</b>定義一種參考型別。函式庫的類別被分組成<b>套件</b>：String 和 Math 在 <code>java.lang</code>，Scanner 和 ArrayList 在 <code>java.util</code>。不用看程式碼，就可以使用現有的類別來建立物件；讓它們可以使用的，是它們的文件。</p>
      <p>類別的<b>屬性</b>是與它相關的資料，存放在變數中：例如 String 的字元。它的<b>行為</b>是它的實例能做的事，或能對它做的事，由<b>方法</b>定義：<code>length()</code>、<code>substring</code>。</p>
      <p><b>註解</b>向原作者和其他人說明程式碼。編譯器會忽略它們，它們也從不執行。Java 有三種：</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   跨越多行 */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>圖中從架上取下 String，並打開 <code>substring</code> 的文件。</p>
      <p><b>前置條件</b>必須在方法執行前為真，方法才能如預期運作。方法不需要檢查它：呼叫 <code>substring</code> 時若 <code>to</code> 超過結尾，就違反了前置條件，結果是例外，而不是一個客氣的答案。</p>
      <p><b>後置條件</b>在方法執行後必須一直為真。它描述結果：回傳了什麼，或之後物件屬性的值。</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "函式庫及其文件",
  },
  {
    kicker: '1.9', title: "方法簽章", sub: "參數、引數、回傳值",
    body: `
      <p class="lede"><b>方法</b>是有名字的一段程式碼，只在被呼叫時才執行。<b>區塊</b>是大括號中的任何程式碼。</p>
      <p><b>程序抽象化</b>：你可以在不知道方法如何寫成的情況下，只靠知道它做什麼來使用它。它的標頭告訴你需要什麼：</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p><b>參數</b>是在標頭中宣告的變數（<code>base</code>、<code>exponent</code>），在方法內使用。<b>方法簽章</b>是方法的名稱，加上依序排列的參數型別清單：<code>pow(double, double)</code>。沒有參數的方法，清單是空的：<code>length()</code>。</p>
      <p><b>引數</b>是呼叫方法時傳入的值。引數在個數和順序上必須與參數相符。它們以<b>傳值</b>方式傳遞：每個參數一開始都是其引數的複本。圖中，${P.base}和${P.exp}成為複本${P.args[0]}和${P.args[1]}。</p>
      ${pre(P.lines, ['', P.r])}
      <p><b>非 void</b> 方法會回傳其回傳型別的值；要使用它，就存入變數或放進運算式中。<b>void</b> 方法不回傳任何東西，所以不能成為運算式的一部分：<code>int x = System.out.println(5);</code> 無法編譯。</p>
      <p>當多個方法同名但簽章不同時，這些方法就被<b>多載</b>：<code>Math.abs(int)</code> 和 <code>Math.abs(double)</code>。由引數決定執行哪一個。</p>
      <p>呼叫會打斷敘述的順序：先執行方法的敘述，當最後一個敘述（或 <code>return</code>）執行完，控制權回到呼叫處的緊接之後。</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "把方法看成一台機器",
  },
  {
    kicker: '1.10–1.11', title: "類別方法與 Math 類別", sub: "靜態方法與 Math.random()",
    body: `
      <p class="lede"><b>類別方法</b>屬於類別，不屬於任何一個物件。它們的標頭有關鍵字 <code>static</code>，呼叫時使用類別名稱和點運算子：<code>Math.sqrt(2.0)</code>。在定義它們的類別內部，可以省略類別名稱。</p>
      <p><b>Math</b> 類別在 <code>java.lang</code> 中，所以不用 import 就能使用，而且它只有類別方法。Java Quick Reference 列出五個：</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "int 的絕對值"], ["<code>static double abs(double x)</code>", "double 的絕對值"], ["<code>static double pow(double base, double exponent)</code>", "base 的 exponent 次方"], ["<code>static double sqrt(double x)</code>", "非負的平方根"], ["<code>static double random()</code>", "一個 ≥ 0.0 且 &lt; 1.0 的 double"]])}
      <p><code>Math.random()</code> 的範圍包含 0.0（<b>包含</b>端點），不包含 1.0（<b>不包含</b>端點）。用算術和型別轉換可以把它移到你要的範圍：</p>
      ${pre([RD.line])}
      <p>圖中一步一步做。<code>* ${RD.n}</code> 把 [0.0, 1.0) 拉伸成 [0.0, ${RD.n}.0)。<code>(int)</code> 把每一段截斷成 0、1、…、${RD.n - 1}：共 ${RD.n} 等份，所以有 ${RD.n} 個機率相等的值。<code>+ ${RD.lo}</code> 把它們移到 ${RD.lo}、…、${RD.lo + RD.n - 1}。一般而言，<code>(int) (Math.random() * count) + low</code> 會得到 <code>count</code> 個 int 其中之一，這些 int 從 <code>low</code> 開始。</p>
      <p>它擲了 ${RD.k} 次，結果落在 ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}：機率相等不代表在短時間內次數也相等。</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "Math.random()，縮放後再平移",
  },
  {
    kicker: '1.12', title: "物件：類別的實例", sub: "藍圖，以及它做出來的東西",
    body: `
      <p class="lede"><b>類別</b>是物件屬性與行為的正式實作，也就是藍圖。<b>物件</b>是類別的一個特定<b>實例</b>，這些屬性有它自己的值。</p>
      <p>圖中使用一個假設的類別 Book，它有兩個屬性（書名和頁數）和兩個行為（<code>getTitle()</code> 和 <code>getPages()</code>）。由它印製出來的每本 Book 都有自己的書名和頁數：${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}。</p>
      <p>相關的類別可以把共同的屬性和行為放在一個類別中來共用，這個類別稱為<b>父類別</b>。擴充它的類別稱為<b>子類別</b>，不用再寫一次就能取用這些屬性和行為：這是<b>繼承</b>關係。（設計與撰寫繼承不在課程範圍內。）</p>
      <p>Java 中的每個類別都是 <b>Object</b> 類別的子類別，所以每個物件都有 <code>toString()</code> 和 <code>equals</code> 這類方法。</p>
      <p>參考型別的變數存放<b>物件參考</b>，可以把它想成物件的記憶體位址：就是圖中的箭頭，而不是物件。</p>
      ${pre(["Book b;", "String s;"], ["b 可以存放指向 Book 的參考", "s 可以存放指向 String 的參考"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "一個類別與它的物件",
  },
  {
    kicker: '1.13', title: "物件的建立與儲存", sub: "new、建構子與 null",
    body: `
      <p class="lede">物件用關鍵字 <b><code>new</code></b>，後面接上對類別其中一個<b>建構子</b>的呼叫來建立。</p>
      <p>建構子與其類別同名。它的<b>簽章</b>是這個名稱加上依序排列的參數型別清單；它的標頭列出參數的型別和名稱。假設的 Book 的文件列出：</p>
      ${pre(M.BOOK_DOC)}
      <p>兩個簽章不同的建構子：這些建構子被<b>多載</b>，由引數決定呼叫哪一個。<code>new Book("${B0.title}")</code> 呼叫第二個。</p>
      ${pre(M.NEWOBJ)}
      <p>圖中依序執行第一行：<code>new</code> 為 Book 配置記憶體；建構子執行，它的參數設定屬性的初始值；然後指向新物件的參考被存入 <code>b</code>。和方法呼叫一樣，建構子呼叫會打斷敘述的順序，當它的最後一個敘述執行完，控制權回到呼叫處的緊接之後。</p>
      <p>建構子的引數在個數和順序上必須與參數型別相容，並以傳值方式傳遞：<code>new Book(${B0.pages}, "${B0.title}")</code> 無法編譯，因為沒有任何建構子先接收 int 再接收 String。</p>
      <p>參考型別的變數存放物件參考，如果沒有物件，則是 <code>null</code>：<code>c</code> 不指向任何東西。</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "呼叫實例方法", sub: "點運算子與 null",
    body: `
      <p class="lede"><b>實例方法</b>是對類別的某個物件呼叫的，寫法是物件的名稱、點運算子，再加方法：<code>b.getPages()</code>。</p>
      ${pre(M.CALL, [`p 是 ${B0.pages}`, 'NullPointerException'])}
      <p>這次呼叫順著 <code>b</code> 裡的參考找到它的物件，在那個物件上執行 <code>getPages()</code>，回傳的 int（${B0.pages}）存入 <code>p</code>。另一個 Book 物件會回答它自己的頁數。</p>
      <p><code>c</code> 是 <code>null</code>：沒有物件可以讓箭頭指過去。對 null 參考呼叫方法，在該行執行時會丟出 <b>NullPointerException</b>。它可以編譯：編譯器只檢查 Book 有沒有 <code>getPages()</code>。</p>
      <p>比較 1.10 頁的類別方法：<code>Math.sqrt(x)</code> 是對類別呼叫的；<code>s.length()</code> 是對某一個 String 物件呼叫的，只回答那個字串的結果。</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "透過參考進行的呼叫",
  },
  {
    kicker: '1.15', title: "String 物件", sub: "不可變；串接會產生新的物件",
    body: `
      <p class="lede"><b>String</b> 物件代表一串字元。它由字串常值 <code>"cat"</code> 建立，或用建構子 <code>new String("cat")</code> 建立。String 在 <code>java.lang</code> 中，預設就能使用。</p>
      <p>String 物件是<b>不可變</b>的：一旦建立，它的字元就永遠不會改變。對 String 呼叫的方法不會改變它；它們回傳新的值。</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v} 是 "${r.s}"`))}
      <p><code>+</code> 和 <code>+=</code> 會<b>串接</b> String，產生一個<b>新的</b> String 物件。圖中，<code>s = s + "s"</code> 建出 "${M.CONCAT_RUN[1].s}"，並讓 s 指向它；"${M.CONCAT_RUN[0].s}" 那個物件仍然正好是 "${M.CONCAT_RUN[0].s}"。</p>
      <p>基本型別與 String 串接時，會被轉成 String。<code>+</code> 由左到右運算，所以 String 第一次出現的位置很重要：在 <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code> 中，每個數字都以文字接上去；在 <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code> 中，先以 int 計算 1 + 2。</p>
      <p>任何物件都可以與 String 串接：Java 會呼叫該物件的 <code>toString</code> 方法，每個類別都從 Object 繼承了它，它回傳代表該物件的字串。子類別常會<b>覆寫</b>它（一個 public 方法，簽章與父類別的相同，行為是自己的）；撰寫這樣的覆寫不在課程範圍內。</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "串接會產生新的物件",
  },
  {
    kicker: '1.15', title: "String 的方法", sub: "索引、length、substring、indexOf",
    body: `
      <p class="lede">String 的字元有<b>索引</b>，從 0 到長度減 1。使用超出這個範圍的索引會丟出 <b>StringIndexOutOfBoundsException</b>。</p>
      <p>Java Quick Reference 列出這些 String 方法（以及建構子；<code>split</code> 隨文字檔一起介紹，見主題 4.6）：</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "字元的個數"], ["<code>String substring(int from, int to)</code>", "從索引 <code>from</code> 到索引 <code>to - 1</code> 的字元"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "<code>str</code> 第一次出現處的索引；找不到則為 −1"], ["<code>boolean equals(Object other)</code>", "next page"], ["<code>int compareTo(String other)</code>", "next page"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> 是第一個被<b>排除</b>的索引，所以 <code>substring(from, to)</code> 有 <code>to - from</code> 個字元。<code>indexOf</code> 只找第一次出現的位置："NA" 在索引 ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)} 也有開頭。</p>
      <p>只含 <code>index</code> 處那一個字元的字串是 <code>substring(index, index + 1)</code>。</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "索引上的字塊",
  },
  {
    kicker: '1.15', title: "比較字串", sub: "equals、compareTo，而不是 ==",
    body: `
      <p class="lede"><code>equals</code> 問兩個 String 是否有相同的字元序列。<code>compareTo</code> 問哪一個排在前面。</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> 和 <code>b</code> 指向兩個不同的物件，裡面的字元相同。<code>a.equals(b)</code> 逐一比較字元：${CMP.out[3]}。<code>a == b</code> 比較的是參考，也就是它們是否指向同一個物件：${CMP.out[2]}。比較 String 要用 <code>equals</code>。（用 <code>==</code> 比較參考會在主題 2.6 再出現。）</p>
      <p><code>a.compareTo(other)</code> 在 <code>a</code> 排在 <code>other</code> 之前時回傳小於 0 的值，相等時回傳 0，<code>a</code> 排在之後時回傳大於 0 的值。String 依字母順序排列：第一個不同的字元決定結果。"${CMP.a}" 和 "${CMP.c}" 到索引 ${CMP.diff} 之前都相同，在那裡 '${CMP.a[CMP.diff]}' 排在 '${CMP.c[CMP.diff]}' 之後，所以結果是正的。只依賴它的正負號：Quick Reference 只保證這一點。</p>
      <p>本課程只用 <code>equals</code> 來比較 String 與另一個 String。</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "相同的字元，不同的物件",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "每個變數都是記憶體中的一個盒子，有名稱和型別。int 盒子裝著它們的值；String 盒子裝著參考。", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "String 物件：它的字元存在這裡，不在任何變數裡。", facts: () => [['characters', `"${R.name}"`], ["指向它的參考", "name 和 other"]] },
  refs: { text: "參考畫成箭頭。other = name 複製了箭頭，所以兩個變數指向同一個物件。", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "基本型別的值在盒子之間移動：指派會複製它，原來的盒子保有自己的值。", facts: () => [['copied', R.score], ["接著 copy 設為", R.later]] },
  pipeline: { text: "原始碼被編譯成位元組碼，由 Java 虛擬機器執行。錯誤會讓程式停在被發現的地方。", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "編譯器依語言的規則檢查程式碼。語法錯誤在這裡被抓到，必須先修正才能執行任何東西。", facts: () => [['catches', "語法錯誤"], ['message', syn.msg]] },
  jvm: { text: "JVM 執行程式。像例外這樣的執行階段錯誤會在這裡讓它異常停止。", facts: () => [['catches', "執行階段錯誤"], ['message', exc.msg]] },
  program: { text: "三個程式，各有一種錯誤：語法、執行階段、邏輯。", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `${a.pass + 1} / 3`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "三種基本型別的五個變數。型別是一組值：int 盒子裝整數，double 盒子裝實數，boolean 盒子裝 true 或 false。", facts: () => M.TYPES.map(t => [t.line, t.error ? "編譯錯誤" : t.stored]) },
  literal: { text: "常值：程式碼中寫出來的值。int 常值可擴大成 double 變數；double 常值放不進 int 變數。", facts: () => [["7 放進 double", M.TYPES[3].stored], ["2.5 放進 int", "編譯錯誤"]] },
  console: { text: "主控台。print 讓游標留在它印出的內容之後；println 把游標移到新的一行。跳脫序列：\\\" \\\\ \\n。", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `${A.a} 個積木分成每組 ${A.b} 個：整組的數量是 ${A.a} / ${A.b}，剩下的積木是 ${A.a} % ${A.b}。`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `除法中有 double 時，剩下的積木算作一組的一部分：${A.b} 分之 ${A.r}。`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "三個 int 變數。每次指派都取代盒子裡的值；舊值就不見了。", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "右邊的值，複製到左邊的變數中。", facts: () => [['before', `a ${M.SWAP.a}，b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}，b ${M.swapAfter(4).b}`]] },
  numline: { text: "數線，int 在刻度上。", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}，四捨五入 ${M.round(x)}`]) },
  double: { text: "轉換之前的 double。", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int) 切掉小數點後的數字：正值往下移，負值往上移。一律朝零的方向。", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "加 0.5（x 為負則減去它），再截斷：得到最接近的整數。", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `每個 int 依序排成一個環（未按比例）：${M.INT.bytes} 個位元組存放從 MIN_VALUE 到 MAX_VALUE 的值。MAX_VALUE 加 1 就越過接縫。`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n，一次加 1。超過 MAX_VALUE 就繞回 MIN_VALUE：整數溢位，沒有任何錯誤。", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "一個 int 變數，被每個複合指派改變。", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "每一行之後 score 的值，依序列出。", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y 的意思是 x = x op y：先對舊值做算術運算，再指派。", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "類別被分組成套件。java.lang 中的類別（例如 String 和 Math）預設就能使用。", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "來自 Javadoc 註解的文件：substring 的作用、它的前置條件與簽章。足以不看程式碼就使用它。", facts: () => [['signature', 'substring(int, int)'], ['returns', "一個新的 String"]] },
  pow: { text: "Math.pow：兩個 double 參數，回傳一個 double。它的 int 引數被擴大成 double 參數。", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println 是 void：它負責印出，沒有可存的回傳值。", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r 存的是這次呼叫回傳的值。", facts: () => [['r', P.r]] },
  args: { text: "引數。每個參數一開始都是其引數的複本：傳值呼叫。", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "回傳值，屬於方法的回傳型別 double。", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "Math.random() 的範圍，先被乘法拉伸，再被 (int) 切成整數，最後被加法平移。", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `擲 ${RD.k} 次。每個值占範圍中相等的一份，所以機率都相等。`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "擲一次：一個隨機 double，經過運算式變成它的 int。", facts: () => [["每個值的機率", `${RD.n} 分之 1`]] },
  class: { text: "類別：一張藍圖，列出每本 Book 都有的屬性和每本 Book 都能做的行為。假設的例子。", facts: () => [['attributes', "title, pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object，Java 中每個類別的父類別。", facts: () => [["Book 是", "Object 的子類別"]] },
  instances: { text: "物件：Book 的實例，各有自己的屬性值。", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "型別為 Book 的參考變數：b 將會存放一個參考；c 存的是 null。", facts: () => [['b', "一個參考"], ['c', 'null']] },
  nobj: { text: "new 建立的物件。建構子用它的參數設定了它的屬性。", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "指向新物件的參考，最後才存入 b。", facts: () => [['b', "→ Book 物件"]] },
  nargs: { text: "建構子的引數，依序複製進它的參數：先是 String，再是 int。", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b 指向一個 Book；c 是 null。", facts: () => [['b', "→ 一個 Book"], ['c', 'null']] },
  cobj: { text: "b 所指向的物件。它的 getPages() 回答它自己的頁數。", facts: () => [['pages', B0.pages]] },
  cref: { text: "這次呼叫順著這個箭頭找到物件。", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p 存的是 getPages() 回傳的 int。", facts: () => [['p', B0.pages]] },
  callpt: { text: "方法呼叫沿著參考前進。從 c 沒有東西可以前進：NullPointerException。", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "回傳的 int，複製進 p。", facts: () => [['value', B0.pages]] },
  svars: { text: "String 變數存的是參考，不是字元。", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "String 物件。每次串接都產生一個新的；沒有任何一個被改過。", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s 被指向新的物件；舊的沒有改變，而且這裡已經沒有任何變數指向它。", facts: () => [["s 之前", `"${M.CONCAT_RUN[0].s}"`], ["s 之後", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `"${M.WORD}"：${M.WORD.length} 個字元，索引從 0 到 ${M.WORD.length - 1}。`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf 把文字沿著字串滑動，在第一個吻合的地方停下；若從未吻合，則為 −1。", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from 是第一個取用的索引；to 是第一個排除的索引。", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "兩個 String 變數，存著指向兩個不同物件的參考。", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "兩個字元相同的物件。equals 比較字元；== 比較是不是同一個物件。", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo 逐字元比較；第一個不同之處決定順序。`, facts: () => [["第一個不同處", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "參考。只有兩個箭頭都指向同一個物件時，a == b 才為 true。", facts: () => [["同一個物件", 'no']] },
};

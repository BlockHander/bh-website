// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>第幾趟之後</th><th>選擇排序</th><th>插入排序</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>方法</th><th>功能</th></tr>
  <tr><td>${C("int size()")}</td><td>元素的個數</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>把 obj 加到末端；回傳 true</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>把 obj 插入索引處（0 ≤ index ≤ size），索引處及其後的元素往右移；size 加 1</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>回傳索引處的元素</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>以 obj 取代索引處的元素；回傳原本在那裡的元素</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>移除索引處的元素，其上方的元素往左移；size 減 1；回傳被移除的元素</td></tr></table>`;
const scanner = `<table class="data"><tr><th>成員</th><th>功能</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>指定檔案的 File</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>讀取該檔案的 Scanner</td></tr>
  <tr><td>${C("int nextInt()")}、${C("double nextDouble()")}、${C("boolean nextBoolean()")}</td><td>下一個 int、double 或 boolean；若下一個記號不是這些型別，就會拋出 ${C('InputMismatchException')}</td></tr>
  <tr><td>${C("String next()")}</td><td>下一個記號，以 String 回傳</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>目前這一行的其餘部分（緊接在另一個 Scanner 方法之後時，可能是空字串）</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>若還有下一個記號可讀，則為 true</td></tr>
  <tr><td>${C("void close()")}</td><td>關閉 Scanner 以及檔案</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "第 4 章", title: "資料集合", sub: "陣列、ArrayList、搜尋與排序",
    body: `
      <p class="lede"><b>集合</b>用一個名稱保存許多相關的值：<b>1D 陣列</b>、<b>ArrayList</b>，或 <b>2D 陣列</b>。每個值，也就是一個<b>元素</b>，都以它的<b>索引</b>來取用，索引從 0 開始數。</p>
      <p>圖中是一個正在以<b>插入排序</b>排序的 ${C(`int[] a = ${list(M.COVER)};`)}：下一個元素（紅色）被抬起，已排序的部分（藍色）向右移動以空出一個位置，然後它落進去。排序這 ${M.COVER.length} 個值需要 ${M.COVER_SORT.cmp} 次比較與 ${M.COVER_SORT.shifts} 次位移，最後成為 ${C(list(M.COVER_SORT.a))}。</p>
      <p>這是 AP Computer Science A 的單元 4，也是最大的單元：占選擇題的 <b>30–40%</b>，也是四道自由作答題中兩題的主題（以 ArrayList 做資料分析，以及 2D 陣列）。</p>
      <p>順序如下：資料與其倫理（4.1–4.2）；陣列：建立、走訪、標準演算法（4.3–4.5）；讀取文字檔（4.6）；包裝類別（4.7）；ArrayList（4.8–4.10）；2D 陣列（4.11–4.13）；搜尋與排序（4.14–4.15）；以及遞迴，包括二分搜尋與合併排序（4.16–4.17）。</p>
    `,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "陣列上的插入排序",
  },
  {
    kicker: '4.1–4.2', title: "資料集，以及其中的人", sub: "隱私、偏誤與資料品質",
    body: `
      <p class="lede"><b>資料集</b>是特定資訊片段的集合。要用它回答一個問題，程式會一次讀取一個值，並依想要的結果處理每一個。</p>
      <p>圖中是一個假設的資料集：某個計步應用程式一天的紀錄，以表格和圖表呈現（用圖表或表格來規劃演算法是個好方法）。要求平均值，程式一次讀一筆紀錄：如果有步數的值，就把它加到總和，並把計數加 1；最後再相除。${M.DATA.length} 筆紀錄中有 ${DR.count} 筆有值，總和為 ${DR.total}，所以平均是 ${DR.avg} 步。</p>
      <p><b>資料品質。</b>有些資料集<b>不完整</b>，或含有<b>不正確</b>的資料，使用它們的程式可能運作錯誤或沒有效率。這裡有一筆紀錄缺少它的值；若程式把它當成 0，回報的平均就會偏低。</p>
      <p><b>偏誤。</b>在使用資料集得出結論或推論之前，程式設計師應該知道它是如何收集的，以及該收集方式可能帶來的偏誤。這份資料只來自使用該應用程式的人，而且沒有年齡 ${M.DATA_MISSING_AGE} 的人；它對這些人什麼也說明不了。<b>演算法偏誤</b>是程式中系統性、重複出現的錯誤，會對特定使用者群體造成不公平的結果。</p>
      <p><b>適用性。</b>為了某一個問題而收集的資料集，不一定能對另一個問題給出正確答案。應用程式使用者記錄的步數，可以描述這些使用者的一天；卻無法告訴你整個城鎮的人活動量有多大。</p>
      <p><b>隱私。</b>在電腦系統上收集與儲存個人資料，會使個人隱私面臨風險。開發程式時，程式設計師應設法保護隱私：這裡的姓名都已隱去，而且程式只需要取平均所用的步數，不需要更多。</p>
    `,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "一個資料集，一次讀一筆紀錄",
  },
  {
    kicker: '4.3', title: "建立陣列", sub: "new、length，以及索引 0 到 length − 1",
    body: `
      <p class="lede"><b>陣列</b>儲存多個<b>相同型別</b>的值，可以是基本值，也可以是物件參考。它的<b>長度</b>在建立時就固定，無法改變。</p>
      ${pre(M.CREATE, i => [`${R.scores.length} 個元素，全為 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p>以 <b>new</b> 建立時，每個元素一開始都是其型別的預設值：int 是 <b>0</b>，double 是 <b>0.0</b>，boolean 是 <b>false</b>，而 String 這類參考型別是 <b>null</b>。${C('scores.length')} 是長度，是一個屬性（沒有括號）。</p>
      <p><b>方括號</b>用索引來存取與修改一個元素。有效的索引是 <b>0 到 length − 1</b>（含），這裡是 0 到 ${R.n - 1}。${C(`scores[${R.n}]`)} 超出了末端，會拋出 <b>${R.error}</b>，負的索引也一樣。</p>
      <p><b>初始值串列</b>一步就能建立並填滿陣列；它的長度就是值的個數：</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}
    `,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5]，然後一個超出末端的索引",
  },
  {
    kicker: '4.4', title: "走訪陣列", sub: "索引式 for、while，以及加強型 for",
    body: `
      <p class="lede"><b>走訪</b>用迴圈存取陣列的所有元素，或其中依序排列的一部分。</p>
      <p>索引式 <b>for</b> 迴圈或 <b>while</b> 迴圈透過索引取用每個元素，所以可以改變陣列。圖的上排把 ${C(`a = ${list(M.TRAV_A)}`)} 的每個元素加倍，變成 ${C(list(M.TRAV_RUN.a))}。以 <b>while</b> 迴圈走訪，印出每個元素：</p>
      ${pre(M.SNIP.whileT)}
      <p><b>加強型 for</b> 迴圈 ${C("for (int v : b)")} 沒有索引。每繞一圈，它的<b>加強型 for 迴圈變數</b> v 會被指派下一個元素的一份<b>複本</b>。把新值指派給 v，改變的是複本，<b>不是陣列</b>：下排迴圈結束後，b 仍然是 ${C(list(M.TRAV_RUN.b))}。</p>
      <p>當陣列存放的是<b>物件參考</b>時，這個變數是參考的複本，所以對它呼叫方法可以改變物件的屬性。但是把新物件指派給它，陣列裡仍然什麼也不會改變。設有類別 Score，其 ${C('addBonus')} 會增加它的分數，而 ${C(`scores`)} 存放 ${M.SCORE_PTS.join(' and ')} 分的 Score：</p>
      ${pre(M.SNIP.objects, i => ['', `這些 Score 現在有 ${SCORE_AFTER} 分`, '', "陣列沒有改變"][i])}
      <p>任何加強型 for 迴圈都可以改寫成索引式 for 迴圈或 while 迴圈；但不是每個索引式迴圈都能改寫成加強型 for 迴圈（它不能對元素指派，也不能只走訪部分索引）。</p>
    `,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "索引式 for 會改變陣列；加強型 for 只是複製",
  },
  {
    kicker: '4.5', title: "陣列演算法", sub: "標準的走訪",
    body: `
      <p class="lede">少數幾個標準演算法，每個都是一種走訪，就能解決大部分的陣列問題。在 ${C(`int[] a = ${list(M.ALGO_A)};`)} 上：</p>
      <p><b>最小值或最大值。</b>從第一個元素開始，每遇到更大（或更小）的就取代它：圖中找到 ${M.ALGO_RUN.max}。從 a[0] 開始，而不是從 0 開始，才能使全為負數的資料也正確。</p>
      <p><b>總和或平均。</b>先轉型再相除，否則整數除法會捨去小數：</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p><b>至少一個</b>、<b>全部</b>，以及<b>有幾個</b>具有某項性質：</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>連續的成對元素</b>（提早一格停止，這樣 a[i + 1] 才存在），以及<b>重複</b>（把每個元素和它之後的每一個比較）：</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>位移或旋轉</b>：先存下會掉出去的元素，把其餘的各移一格，再把它放回另一端。向左旋轉得到 ${C(list(S.rotL))}：</p>
      ${pre(M.SNIP.rotate)}
      <p><b>反轉</b>：交換兩端並向內移動，共交換 a.length / 2 次（這裡是 ${M.ALGO_RUN.swaps} 次；中間的元素不動）。交換需要 temp，否則第一次指派會在值被複製之前就覆寫它。圖最後停在 ${C(list(M.ALGO_RUN.reversed))}。</p>
    `,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "找出最大值，再反轉",
  },
  {
    kicker: '4.6', title: "讀取文字檔", sub: "File、Scanner，以及 throws IOException",
    body: `
      <p class="lede"><b>檔案</b>是在程式沒有執行時，仍能保存資料的儲存空間；程式可以在執行時讀取它。</p>
      <p>檔案透過 <b>File</b> 與 <b>Scanner</b> 類別和程式連接：先用檔名建立 File，再由 File 建立 Scanner。圖中把 ${C(M.FILE_NAME)} 讀進一個陣列，它的 ${M.FILE_LINES.length} 行共有 ${M.FILE_TOKENS.length} 個數字：</p>
      ${pre(M.SNIP.fileMethod)}
      <p>檔案可能打不開（檔名也許寫錯了），而 Java 要求程式說明那時該怎麼做。一種方法是在方法的標頭加上 <b>throws IOException</b>；如果檔案無法開啟，程式就會終止。File 與 IOException 位於 <b>java.io</b> 套件（Scanner 在 java.util），所以需要 import 敘述。</p>
      <p>以 <b>hasNext</b> 作為迴圈條件，會一直讀到資料用完為止。讀完後要 <b>close</b> 檔案。</p>
      ${scanner}
      <p>一整行可以整個讀進來，再用 ${C('split')} 切開，它回傳一個 String 陣列，內容是引數的各次匹配之間的片段；${C('Integer.parseInt')} 把一個片段轉成 int（4.7）：</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>課程與考試範圍之外的有：從鍵盤輸入；在同一個輸入來源上同時使用 nextLine 與其他 Scanner 方法的程式碼（它們對空白字元的處理方式不同，需要另外調整）；以及 split 所接受的正規表示式的特殊性質。</p>
    `,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "把檔案中的記號放進陣列",
  },
  {
    kicker: '4.7', title: "包裝類別", sub: "Integer、Double、自動裝箱與自動拆箱",
    body: `
      <p class="lede"><b>Integer</b> 與 <b>Double</b> 是類別，它們的每個物件各存放一個 int 或一個 double。它們位於 <b>java.lang</b>，所以不需要 import。</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `一個新的 Integer，${M.WRAP_RUN.x}`][i])}
      <p><b>自動裝箱</b>是編譯器自動把 int 轉成 Integer，或把 double 轉成 Double。當基本值被指派給包裝類別的變數，或傳給期望包裝類別的方法時，就會發生。<b>自動拆箱</b>則相反，發生在包裝物件被指派給基本型別的變數，或傳給期望基本型別的方法時。</p>
      <p>Integer 與 Double 物件是<b>不可變</b>的：一旦建立，就無法改變。${C("x = x + 1")} 並不會改變 x 所參考的物件。它把 ${M.WRAP_RUN.y} 拆箱，加 1，再裝進一個<b>新的</b> Integer ${M.WRAP_RUN.x}；x 現在參考它，舊的物件（灰色）沒有被動到。y 是值的複本，仍然是 ${M.WRAP_RUN.y}。</p>
      <p>ArrayList 這類集合只存放物件參考，這就是包裝類別重要的原因：${C("ArrayList<Integer>")} 透過自動裝箱接受 int，再透過自動拆箱把它們交還。有兩個類別方法可以把 String 轉成數字：</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "拆箱：42"][i])}
    `,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "裝箱、拆箱，以及一個新的 Integer",
  },
  {
    kicker: '4.8', title: "ArrayList 方法", sub: "一個會增長與縮減的串列",
    body: `
      <p class="lede"><b>ArrayList</b> 的大小是可變的：可以新增與移除元素，它會增長與縮減來配合。它存放的是<b>物件參考</b>，絕不存放基本型別。</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old 是 "${M.ALIST_RUN.old}"`, `gone 是 "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} 建構一個空的串列。${C("ArrayList<E>")} 中的<b>型別參數</b>決定元素的型別，也就決定方法的參數與回傳值的型別：${C("ArrayList<String>")} 讓編譯器在編譯階段就抓出錯誤，而單純的 ${C('ArrayList')} 會把這些錯誤留到執行階段。ArrayList 位於 <b>java.util</b>：${C("import java.util.ArrayList;")}</p>
      <p>索引從 <b>0 到 size() − 1</b>。圖中，${C('add(1, "Bo")')} 把 Lin 與 Raj 向右移來騰出空間；${C('set')} 直接取代而不移動任何東西，並回傳被取代的元素；${C('remove(0)')} 把所有東西向左移來補上空缺，並回傳被移除的元素。串列最後是 ${C(brk(M.ALIST_RUN.list))}，size 為 ${M.ALIST_RUN.size}。</p>
      ${methods}
      <p>陣列的大小是 ${C('a.length')}，String 的是 ${C('s.length()')}，而 ArrayList 的是 ${C('list.size()')}。</p>
    `,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "新增、插入、設定與移除",
  },
  {
    kicker: '4.9', title: "走訪 ArrayList", sub: "以及刪除時不跳過元素",
    body: `
      <p class="lede">走訪 ArrayList 和走訪陣列相似，以 ${C('size()')} 取得長度，以 ${C('get(i)')} 取得元素。走訪可以用迭代（迴圈）或遞迴（4.16）。</p>
      <p>走訪途中刪除元素需要小心。${C('remove(i)')} 會把之後的每個元素向左移一格，所以下一個元素落在索引 i，而迴圈的 ${C('i++')} 會跨過它，沒有檢查它。上排從 ${C(brk(M.SKIP_A))} 往前移除偶數：${M.SKIP_F.skipped.join(' and ')} 滑進剛檢查過的位置，再也沒被看過，串列最後是 ${C(brk(M.SKIP_F.list))}，其中仍有偶數。</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `跳過下一個元素` : '')}
      <p>有兩種修正方式。<b>反向</b>走訪：移除只會移動已經檢查過的元素（下排，結果是 ${C(brk(M.SKIP_B.list))}）。或者仍然往前走，但<b>只在沒有移除任何東西時才讓 i 前進</b>：</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>落在 0 到 size() − 1 之外的索引會拋出 <b>IndexOutOfBoundsException</b>。而且，以<b>加強型 for</b> 迴圈走訪 ArrayList 時改變它的大小，可能拋出 <b>ConcurrentModificationException</b>：在加強型 for 迴圈中，不要新增或移除元素。</p>
    `,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "往前移除會跳過；往後則不會",
  },
  {
    kicker: '4.10', title: "ArrayList 演算法", sub: "插入、刪除，以及同時處理兩個集合",
    body: `
      <p class="lede">每個標準的陣列演算法（4.5）都能用在 ArrayList 上，使用 get、set 與 size()。另外有兩個對串列來說很自然：<b>插入</b>與<b>刪除</b>元素。</p>
      ${pre(M.INSERT_CODE)}
      <p>圖中讓串列保持有序。要把 ${M.INSERT_VALS[0]} 插入 ${C(brk(M.INSERT_START))}，i 會越過每一個比它小的元素，停在 ${M.INSERT_RUN.at[0]}；${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} 把較大的元素向右移。${M.INSERT_VALS[1]} 比所有元素都大，所以 i 走到 size()，它被加到末端：${C('add(size(), val)')} 是允許的，因為 add 的索引可以是 0 到 size。串列最後是 ${C(brk(M.INSERT_RUN.list))}。</p>
      <p>測試的順序很重要：先檢查 ${C("i < list.size()")}，所以 ${C('list.get(i)')} 絕不會在 i 等於 size() 時被呼叫（短路求值）。</p>
      <p>有些演算法會<b>同時走訪數個集合</b>，用同一個索引走過全部。這裡用兩個平行的陣列 ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} 與 ${C(`scores = ${list(M.PAR_SCORES)}`)}，建立一個通過者的串列：</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>這就是以 ArrayList 做資料分析的自由作答題的樣貌：走訪、測試，並建立或改變一個串列。</p>
    `,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "依序插入",
  },
  {
    kicker: '4.11', title: "2D 陣列", sub: "由陣列組成的陣列",
    body: `
      <p class="lede"><b>2D 陣列</b>是以<b>陣列的陣列</b>儲存：一個外層陣列，其元素是指向各列陣列的參考。它的建立與索引方式與 1D 陣列非常相似，大小在建立時固定，可以存放基本值或物件參考。</p>
      ${pre(M.GRID_CODE, i => ["3 列，每列 4 個 0", '', "同一列，不是複本", "grid[1][0] 也是 5", `${G.r}`, `${G.c}`][i])}
      <p><b>[row][col]</b> 存取與修改一個元素：在考試中，第一個索引是列，第二個是行。只有一組方括號，${C('grid[1]')}，就是一整列，也就是一個 1D 陣列。由於它是指向該列的參考，改變 ${C('row[0]')} 就會改變 ${C('grid[1][0]')}。</p>
      <p><b>grid.length</b> 是列數，${G.r}；<b>grid[0].length</b> 是行數，${G.c}。有效的列索引是 0 到 ${G.r - 1}，行索引是 0 到 ${G.c - 1}；其他的都會拋出 ArrayIndexOutOfBoundsException。以 new 建立的元素，預設值與 1D 陣列相同。</p>
      <p>初始值串列是由各列串列組成的串列：</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>課程中只包含矩形的 2D 陣列（每一列長度相同）。</p>
    `,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "由外層陣列參考的各列",
  },
  {
    kicker: '4.12', title: "走訪 2D 陣列", sub: "列優先與行優先順序",
    body: `
      <p class="lede"><b>巢狀迴圈</b>用來走訪 2D 陣列：一個迴圈選定一列或一行，另一個沿著它走。</p>
      <p><b>列優先順序</b>依序走過每一列：外層迴圈選定列。<b>行優先順序</b>依序走下每一行：外層迴圈選定行。在圖中 1 到 ${M.ORDER_RUN.row.length} 的格子上：</p>
      <table class="data"><tr><th>順序</th><th>印出</th></tr><tr><td>列優先</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>行優先</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>兩者中，列索引都搭配 ${C('g.length')}，行索引都搭配 ${C('g[0].length')}，存取方式維持 ${C('g[r][c]')}；改變的只是哪個迴圈在外層。其他唯一確定的順序（單一行、對角線、邊框）是同類的巢狀迴圈或單層迴圈。</p>
      <p>用<b>加強型 for</b> 迴圈時，外層變數是一列，所以它的型別是 ${C('int[]')}；內層變數是一個元素，型別是 ${C('int')}。這一定是列優先：</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>和 1D 一樣，對加強型 for 迴圈變數指派並不會改變陣列。</p>
    `,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "列優先與行優先",
  },
  {
    kicker: '4.13', title: "2D 陣列演算法", sub: "一列、一行，或整個格子",
    body: `
      <p class="lede">所有標準演算法都可以延伸到 2D，作用於整個陣列，或指定的某一列、某一行或其他部分：最小值或最大值、總和或平均、至少一個、全部、有幾個、連續的成對元素、重複、位移或旋轉一列或一行，以及反轉一列或一行。</p>
      <p>圖中以行優先的方式，把每一行加總。sums 陣列每一行有一格，所以用 ${C('grid[0].length')} 建立：</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums 是 ${list(M.GSUM_RUN)}` : '')}
      <p>對於單一列，固定列索引，並對各行進行迴圈。第 ${C('r')} 列的最大值（這裡是第 1 列，${C(list(M.GSUM_G[1]))}）：</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>對於單一行，固定行索引，並對各列進行迴圈，直到 ${C('grid.length')}。把兩個界線混在一起，是 2D 經典的錯誤：在不是正方形的格子上會拋出 ArrayIndexOutOfBoundsException，在兩個長度相等的正方形格子上則被藏起來。</p>
      <p>這就是關於 2D 陣列的自由作答題：走訪格子的全部或一部分，並進行計算、檢查或重新排列。</p>
    `,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "每一行的總和",
  },
  {
    kicker: '4.14', title: "線性搜尋", sub: "依序檢查每個元素",
    body: `
      <p class="lede"><b>線性搜尋</b>依序檢查每個元素，直到找到想要的值，或全部檢查完。它可用於陣列或 ArrayList，不論有沒有排序，也可以從任一端開始。</p>
      ${pre(M.LINEAR_CODE)}
      <p>圖中，${C(`arr = ${list(M.LIN_A)}`)}。搜尋 ${M.LIN_T[0]} 時，比較 ${LIN[0].cmp} 次後回傳 ${LIN[0].at}。搜尋不在其中的 ${M.LIN_T[1]} 時，檢查全部 ${LIN[1].cmp} 個元素，回傳 −1。</p>
      <p>${C("return -1")} 放在迴圈之後：搜尋必須等到每個元素都檢查過，才能說「找不到」。若把它放在迴圈內的 else 裡，第一次不相符就會回傳 −1。</p>
      <p>在 <b>2D 陣列</b>中，先取用每一列，再搜尋那一列：</p>
      ${pre(M.SNIP.search2D)}
    `,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "線性搜尋：找到，然後找不到",
  },
  {
    kicker: '4.15', title: "選擇排序與插入排序", sub: "把串列排成順序的兩種方法",
    body: `
      <p class="lede">選擇排序與插入排序是用於陣列或 ArrayList 的迭代式排序演算法。兩者都從左邊逐步擴大已排序的部分，每一趟加入一個元素。</p>
      <p><b>選擇排序</b>反覆從未排序的部分<b>選出最小的</b>元素，將它交換到已排序部分末端、它正確的<b>最終</b>位置（或者選出最大的，從右邊填起）。</p>
      ${pre(M.SELECTION)}
      <p><b>插入排序</b>取出未排序部分的下一個元素，將它<b>插入</b>已排序部分中正確、但不一定是最終的位置，並把已排序的元素向右移以騰出空間（程式碼在第一頁）。</p>
      <p>圖中對 ${C(list(M.SORT_A))} 執行兩者。不論資料一開始是什麼樣子，選擇排序一律做 n(n − 1)/2 次比較，${M.SORT_A.length} 個元素就是 ${M.SEL_RUN.cmp} 次。插入排序做了 ${M.INS_RUN.cmp} 次：它一找到鍵值的位置就停止比較，所以對幾乎已經有序的資料，它的工作量少得多。</p>
      ${passTable}
      <p>考試題常會給出經過幾趟之後的陣列，問這是哪一種排序。選擇排序的幾趟之後，已排序的部分存放的是整體中最小的值；插入排序的幾趟之後，它存放的是最前面的幾個值，並且依序排列。</p>
      <p>課程中只包含選擇排序、插入排序與合併排序（4.17）。</p>
    `,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "選擇排序在上，插入排序在下",
  },
  {
    kicker: '4.16', title: "遞迴", sub: "一個呼叫自己的方法",
    body: `
      <p class="lede"><b>遞迴方法</b>會呼叫自己。它至少有一個用來停止遞迴的<b>基本情況</b>，以及至少一個<b>遞迴呼叫</b>。遞迴是另一種形式的重複。</p>
      ${pre(M.SUMTO)}
      <p>每次呼叫都有<b>自己的一組區域變數</b>，包括它的參數。圖中每次呼叫疊上一個框：${C(`sumTo(${M.SUM_N})`)}呼叫${C(`sumTo(${M.SUM_N - 1})`)}後等待，依此類推，直到${C('sumTo(0)')}這個基本情況，它不再呼叫而直接回傳 0。接著每個等待中的框依序結束，把自己的 n 加到傳回來的值上：${C(`sumTo(${M.SUM_N})`)}是${M.SUM_RES}。</p>
      <p>參數的值記錄了遞迴進行到哪裡，就像迴圈控制變數記錄迴圈的進度一樣。這裡 n 依序為${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}：每次呼叫都離基本情況更近一步。如果呼叫永遠到不了基本情況，就會一直遞迴下去，直到程式的記憶體不夠放框為止。</p>
      <p>任何遞迴的解法都可以改寫成迭代，反之亦然。同樣的總和寫成迴圈：</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `當 n 為 ${M.SUM_N} 時的 ${M.SUM_RES}` : '')}
      <p>考試中，遞迴只考閱讀與追蹤，不考撰寫：<b>撰寫遞迴程式碼不在課程與考試範圍內</b>。追蹤時，寫下每次呼叫及其參數，找出基本情況，再往回推算。</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "sumTo(4) 的呼叫堆疊",
  },
  {
    kicker: '4.17', title: "二分搜尋", sub: "每次呼叫將已排序的陣列減半",
    body: `
      <p class="lede"><b>二分搜尋</b>要求資料<b>已排序</b>。它從中間元素開始，每次遞迴呼叫排除陣列或 ArrayList 的一半，直到找到該值，或所有元素都被排除。</p>
      ${pre(M.BINARY)}
      <p>在圖中 ${M.BIN_A.length} 個已排序的值上呼叫 ${C('search(a, target, 0, a.length - 1)')}。搜尋 ${M.BIN_T[0]}：mid 為 ${BIN[0].calls.map(c => c.mid).join(', then ')}，經過 ${BIN[0].calls.length} 次呼叫後回傳 ${BIN[0].at}。搜尋 ${M.BIN_T[1]}（不在其中）：mid 為 ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}，之後 low 超過 high，第 ${BIN[1].calls.length} 次呼叫回傳 −1。線性搜尋要檢查 ${LIN_ALL} 個元素才能得出「找不到」。</p>
      <p>${C("(low + high) / 2")} 是整數除法，所以 mid 會無條件捨去。二分搜尋通常比線性搜尋更有效率：每次比較都讓剩下的範圍減半。它可以用迭代或遞迴來寫：</p>
      ${pre(M.SNIP.binIter)}
      <p>遞迴可以走訪 <b>String、陣列和 ArrayList</b>：處理第一部分，其餘交給遞迴呼叫。這個方法計算 String 中 x 的個數；${C(`countX("${M.COUNTX_S}")`)} 回傳 ${M.COUNTX_RUN}：</p>
      ${pre(M.SNIP.countX)}
      <p>課程中只包含線性搜尋和二分搜尋。</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "二分搜尋，逐次呼叫",
  },
  {
    kicker: '4.17', title: "合併排序", sub: "先分割，再合併",
    body: `
      <p class="lede"><b>合併排序</b>是用於陣列或 ArrayList 的遞迴排序演算法。它不斷把陣列分成較小的子陣列，直到每個只剩一個元素，再把已排序的子陣列依序合併回最終排序好的陣列。</p>
      <p>只有一個元素的子陣列本身就是已排序的：這就是基本情況。合併兩個已排序的子陣列只需看它們最前面的元素：取較小的，往下一個，重複進行。圖中排序 ${C(list(M.MERGE_A))}：</p>
      <table class="data"><tr><th>階段</th><th>子陣列</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `合併成 ${L[0].length} 個一組` : "分割成每組 1 個"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>其中一種寫法（合併步驟使用暫存陣列）：</p>
      ${pre(M.SNIP.mergeSort)}
      <p>考題會問某一步的結果：分割後有哪些子陣列，或某次合併後陣列的內容。處理大量資料時，合併排序通常比選擇排序或插入排序快得多，代價是需要額外的陣列。選擇、插入和合併排序以外的排序演算法不在課程範圍內。</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "合併排序：先分割，再合併",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `一個 ${M.COVER.length} 的 int 陣列，以插入排序就地排序：紅色是正在放置的鍵值，藍色是已排序的部分。`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["總比較次數", M.COVER_SORT.cmp], ["總移位次數", M.COVER_SORT.shifts]] },
  dTable: { text: "一個假設的資料集：每位使用者一筆紀錄，姓名已隱去。每一列是程式讀取的一筆資料。", facts: () => [['records', M.DATA.length], ["含 steps 值", DR.count]] },
  dBars: { text: "同樣的值畫成圖表。圖表或表格有助於在撰寫演算法之前先規劃。", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `資料中沒有年齡 ${M.DATA_MISSING_AGE} 的人：無法從中對他們或對所有人下結論。`, facts: () => [["這個群體的紀錄", 0]] },
  dRead: { text: "正在讀取的紀錄。各個值一次存取一個並處理：加進總和並計數，若缺漏則略過。", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["最後的平均值", DR.avg]]; } },
  crArr: { text: "new int[5]：五個元素，指派之前都是 0。有效索引為 0 到 4。", facts: nowFacts('create') },
  crN: { text: "n = scores.length：length 屬性，在陣列建立時就固定了。", facts: () => [['scores.length', R.n], ["最後一個有效索引", R.n - 1]] },
  crDef: { text: "new 為每種元素型別給的預設值。", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "索引式迴圈存取的是 a[i]，也就是元素本身，所以 a[i] = a[i] * 2 會改變陣列。", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "增強型 for 迴圈給 v 的是每個元素的複本；b 不會改變。", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "增強型 for 迴圈變數：目前元素的複本。把它加倍只會加倍複本。", facts: nowFacts('trav') },
  agArr: { text: "以索引走訪陣列 a：一次找最大值，一次將它反轉。", facts: nowFacts('algo') },
  agMax: { text: "max 從 a[0] 開始，每當出現更大的元素就被取代。", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "temp 在交換時暫存一個值，這樣第一次指派就不會把它弄丟。", facts: () => [["反轉所需的交換次數", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores，從檔案中每次用一個 nextInt() 填入。", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}：以空白分隔的字元組成的文字檔，依序讀取。`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Integer 變數存的是指向 Integer 物件的參考（箭頭），而不是數字本身。", facts: () => [["結束時的 x", M.WRAP_RUN.x]] },
  wpY: { text: "int 變數存的是值本身。自動拆箱把 5 複製進來。", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Integer 物件。不可變：x + 1 會產生新物件，舊的不變。", facts: nowFacts('wrap') },
  alList: { text: "一個 ArrayList<String>：它的大小隨著元素的新增與移除而改變，後面的元素會位移。", facts: nowFacts('alist') },
  alVars: { text: "set 和 remove 會回傳原本在該索引的元素。", facts: () => [["set 回傳", `"${M.ALIST_RUN.old}"`], ["remove 回傳", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "往前：remove(i) 之後，下一個元素在 i，而 i++ 會不檢查就跳過它。", facts: () => [['result', brk(M.SKIP_F.list)], ["從未檢查", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "往後：remove(i) 只會移動已檢查過的元素，所以不會漏掉任何一個。", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "依遞增順序維持的串列：每個值加在第一個「元素不比它小」的索引上。", facts: nowFacts('insert') },
  inVal: { text: "正要插入的值。", facts: () => M.INSERT_VALS.map((v, k) => [`${v} 加在`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "外層陣列：grid.length 個元素，每個都是指向某一列的參考。", facts: () => [['grid.length', G.r]] },
  grRows: { text: "每一列都是長度為 grid[0].length 的 int[]。", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1] 複製了參考，所以 row 和 grid[1] 是同一個陣列。", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "列優先：外層迴圈選列；依序橫跨每一列。", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "行優先：外層迴圈選行；依序向下走過每一行。", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "一個 3 × 4 的格子，逐行向下讀取。", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c] 加總第 c 行。", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "從索引 0 開始逐一檢查；已排除的元素會變暗。", facts: nowFacts('linear') },
  lnT: { text: "要搜尋的值。", facts: () => M.LIN_T.map((t, k) => [`${t}`, `經過 ${LIN[k].cmp} 次比較後回傳 ${LIN[k].at}`]) },
  soSel: { text: "選擇排序：剩餘最小的元素（紅色）被交換到它最終的位置。", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "插入排序：鍵值（紅色）被提起，較大的已排序元素右移，然後它落入定位。", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "每次呼叫一個框，各有自己的 n。呼叫一路疊到基本情況，再以相反順序回傳。", facts: nowFacts('stack') },
  stRet: { text: "已結束的呼叫所回傳的值，交給它下方等待的呼叫。", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "已排序。每次呼叫比較 a[mid]，並排除剩下的一半（變暗）。", facts: nowFacts('bsearch') },
  bsT: { text: "要搜尋的值。", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "合併排序：分割到單一元素，再把已排序的片段兩兩合併回去。", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};

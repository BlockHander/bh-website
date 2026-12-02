// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "列表、元組與字串", sub: "序列，以及同一個串列的兩個名稱",
    body: `
      <p class="lede"><b>串列</b>依序存放一連串的值，寫在方括號裡。和整數或字串不同，串列可以<b>改變</b>：可以新增、移除和替換項目，而它仍然是同一個串列。</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> 並不會複製串列。它讓 <code>b</code> 參照與 <code>a</code> 相同的串列物件，所以 <code>b.append(4)</code> 改變的是兩個名稱都看得到的那一個串列：圖形畫出兩條指向它的箭頭。同一個物件的兩個名稱互為<b>別名</b>（alias）。</p>
      <p><code>a[:]</code> 是整個串列的切片（第 4.1 頁），它會建立一個項目相同的新串列。<code>c</code> 參照那份副本，所以對它附加 5 不會影響 <code>a</code>。<code>list(a)</code> 和 <code>a.copy()</code> 做出的是同一種副本。</p>
      <p><b>tuple</b>（第 4.4 頁）是不能改變的序列，而<b>字串</b>是同樣不能改變的字元序列。這三者都有索引、切片、<code>len</code>、<code>in</code> 和 <code>for</code>。</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "兩個名稱，一個串列",
  },
  {
    kicker: '4.1', title: "索引與切片", sub: "從 0 開始的位置，以及它們之間的窗口",
    body: `
      <p class="lede">每個項目都有一個<b>索引</b>（index），也就是從 0 開始數的位置。<code>nums[0]</code> 是第一個項目，<code>nums[len(nums) - 1]</code> 是最後一個；負的索引從尾端往回數，所以 <code>nums[-1]</code> 也是最後一個。</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p><b>切片</b>（slice）<code>nums[start:stop]</code> 是一個新串列，內容是從索引 <code>start</code> 到 <code>stop</code> 之前（不含它）的項目，和 <code>range</code> 一樣。把索引想像成項目之間的柱子：圖形把它們畫成藍色，切片取走位於柱子之間的東西。所以 ${sl(0)}，共 ${M.SLICES[0].idx.length} 個項目。</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "從開頭開始"], ["<code>s[start:]</code>", "到結尾"], ["<code>s[-k:]</code>", "最後 k 個項目"], ["<code>s[::step]</code>", "每隔 step 個取一個項目"], ["<code>s[::-1]</code>", "每個項目，反過來"]])}
      <p>第三個數字是<b>步長</b>（step）：${sl(4)}。步長為負時，切片往回走，${code('nums[::-1]')} 就是反轉後的串列。圖形依切片取走的順序為項目編號。</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>切片會把它的邊界截到串列的範圍內，所以 ${code('nums[1:10]')} 只會在結尾停下。超過結尾的索引則是錯誤：長度為 3 的串列，索引是 0、1 和 2。</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "柱子之間的切片",
  },
  {
    kicker: '4.2', title: "改變串列", sub: "就地改變它的方法",
    body: `
      <p class="lede"><b>方法</b>是屬於某個物件的函式，用句點來呼叫：<code>xs.append(5)</code>。串列的方法會<b>就地</b>改變該串列；不會產生新的串列。</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "之後的 xs"], methodRows)}
      <p><code>append</code> 加到結尾，<code>insert(i, x)</code> 加到索引 i，並把其餘的項目往後推。對索引指定會取代一個項目。<code>pop()</code> 移除最後一個項目並回傳它，所以 <code>last</code> 是 ${val(T.methods, 'last')}；<code>remove(x)</code> 移除第一個等於 x 的項目。<code>sort()</code> 把項目排成順序。</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>改變串列的方法會回傳 <code>None</code>，所以 <code>print(ys.sort())</code> 印出 ${so[0]}，而 <code>ys = ys.sort()</code> 會讓串列遺失。內建的 <code>sorted</code> 不動它的引數，並回傳一個新的已排序串列。</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>、<code>in</code>、<code>sum</code>、<code>min</code> 和 <code>max</code> 適用於任何數字串列；<code>+</code> 和 <code>*</code> 會建立新的串列；<code>index(x)</code> 找出 x 第一次出現的位置。</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "一個串列，就地改變",
  },
  {
    kicker: '4.3', title: "走訪串列", sub: "依序處理每個項目",
    body: `
      <p class="lede"><code>for t in temps</code> 依序把 <code>t</code> 繫結到串列的每個項目。搭配累加器（第 2.5 頁），迴圈可以求出總和、計數，或最大的值。</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> 一開始是第一個項目 ${bests[0]}。每一趟把下一個溫度與目前為止最好的比較，留下較大的：<code>best</code> 依序是 ${bests.join(', then ')}。內建的 <code>max(temps)</code> 給出同樣的答案；迴圈就是它的運作方式。</p>
      <p>讓 <code>best</code> 從第一個項目開始，而不是從 0 開始，才能讓迴圈對全是負數的串列也正確。</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> 把每個項目連同它的索引一起給出，適用於位置也重要的時候。要改變串列的項目，請走訪它的索引，<code>for i in range(len(xs))</code>，並指定 <code>xs[i]</code>：對迴圈變數指定，只會重新繫結那個名稱。</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "目前為止最大的",
  },
  {
    kicker: '4.4', title: "Tuple", sub: "固定的序列，以及拆解",
    body: `
      <p class="lede"><b>Tuple</b> 是寫在小括號裡的序列，一旦建立就不能改變。它適合屬於一起的值，例如一個點的兩個座標。</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>拆解</b>（unpacking）一次把序列的項目指定給好幾個名稱：<code>x, y = point</code> 讓 x 是 ${val(T.tuples, 'x')}，y 是 ${val(T.tuples, 'y')}。<code>a, b = b, a</code> 的右邊是在兩個名稱改變之前就已建立的 tuple，所以它能交換兩者，不需要暫存名稱。最後一行試圖改變 tuple，結果失敗。</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>造出 tuple 的是逗號，而不是括號：<code>(5)</code> 只是 5，單一項目的 tuple 是 <code>(5,)</code>。字串也是序列，有 <code>len</code>、<code>in</code> 和切片：<code>"Ada"[::-1]</code> 是 ${code(sg[1].split(' ')[2])}。</p>
      <p>因為 tuple 不能改變，所以它可以當作字典的鍵（第 5 章），函式也可以回傳一個 tuple 來給出多個值：<code>return lo, hi</code>。</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "一個被拆解的 tuple",
  },
  {
    kicker: '4.5', title: "String 的方法", sub: "每一個都產生新的字串",
    body: `
      <p class="lede">字串不能改變，所以字串方法從不改變它的字串：它回傳一個新的字串。方法可以串接，每個都作用於前一個的結果。</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> 移除兩端的空白。<code>split(",")</code> 在每個逗號處把字串切成字串的串列，<code>" ".join(...)</code> 則相反，把字串的串列用一個空格黏在一起。<code>line</code> 本身從未改變；圖形保留著它，而每個方法的結果都是新的物件。</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "字串轉成大寫，或小寫"], ["<code>s.strip()</code>", "去掉兩端的空白"], ["<code>s.split(sep)</code>", "每個 sep 之間各部分組成的串列"], ["<code>sep.join(parts)</code>", "把各部分用 sep 黏起來"], ["<code>s.replace(a, b)</code>", "每個 a 都換成 b"], ["<code>s.find(t)</code>", "t 第一次開始的索引，或 −1"], ["<code>s.count(t)</code>", "t 出現了幾次"]])}
      <p><code>clean.find("Love")</code> 是 ${fnd}：“Love” 從索引 ${fnd} 開始。<code>count("a")</code> 是 ${cnt}，因為 “Ada” 中的大寫 A 和 a 是不同的字元。</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "一個個新的字串",
  },
  {
    kicker: '4.6', title: "串列綜合運算式", sub: "一個運算式就建立的串列",
    body: `
      <p class="lede"><b>串列綜合運算式</b>（list comprehension）用一行就從迴圈建立串列：<code>[expression for name in sequence if condition]</code>。</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> 保留 <code>nums</code> 中每個使 <code>n % 2 == 0</code> 成立的 <code>n</code>：${outLines(T.comp)[0]}。<code>squares</code> 沒有條件，而是轉換每個值。第一個綜合運算式做的事，和下面這個迴圈相同：</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>當每個項目都由一個運算式建立時，用綜合運算式；當本體需要好幾個步驟時，迴圈更清楚。</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "先篩選，再轉換",
  },
  {
    kicker: '4.7', title: "串列的串列", sub: "一個網格，以及一列被共用",
    body: `
      <p class="lede">串列可以放串列。由列組成的網格是一個列串列的串列，<code>grid[r][c]</code> 是第 r 列、第 c 欄的項目。</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>綜合運算式對每一列各執行一次 <code>[0] * 3</code>，所以 <code>grid</code> 裡有兩個彼此獨立的列串列，<code>grid[0][1] = 5</code> 只改變第一個。</p>
      <p><code>[[0] * 3] * 2</code> 就不同了：它只建立一列，並重複指向它的<i>參照</i>。<code>bad</code> 的兩個格位參照同一個串列（圖形的兩條箭頭交會處），所以設定 <code>bad[0][1]</code> 會改變「兩列」。這又是別名，就是本章第一頁談過的。</p>
      <p>要走訪網格，就把迴圈巢狀起來：<code>for row in grid:</code>，在它裡面再 <code>for x in row:</code>。</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "兩列，還是同一列出現兩次",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "串列 nums：六個項目，每個項目有一個從 0 開始數的索引（在它下方），或是用負的索引從尾端數（在更下方）。切片取走的項目會升起，並依它取走的順序編號。", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "起點和終點位在項目之間，就像柱子：切片取走它們之間的所有東西，所以它有 stop − start 個項目。", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "有步長時，項目改為依序編號"]] },
};

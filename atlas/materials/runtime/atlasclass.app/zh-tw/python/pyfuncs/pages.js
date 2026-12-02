// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: "第 3 章", title: "函數", sub: "呼叫、框架與遞迴",
    body: `
      <p class="lede"><b>函式</b>是一段有名稱的程式碼，在被<b>呼叫</b>時執行。它透過<b>參數</b>接收值，並用 <code>return</code> 回傳一個值。</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> 不會執行本體。它建立一個函式物件，並把名稱 <code>area</code> 繫結到它，就像 <code>=</code> 那樣：圖形的第一步畫出那條箭頭。</p>
      <p>一次<b>呼叫</b>，<code>area(3, 4)</code>，會為這次呼叫建立一個新的<b>框架</b>，把參數 <code>w</code> 和 <code>h</code> 繫結到引數 3 和 4，並在其中執行本體。<code>return w * h</code> 結束這次呼叫；它的值 12 取代了這個呼叫，所以 <code>a</code> 變成 ${aA}。接著這個框架就消失了。第二次呼叫會得到自己全新的框架，其中 <code>w</code> 繫結到 <code>a</code> 的值，結果是 ${aB}。</p>
      <p>函式讓程式可以分成小片段來撰寫、測試和閱讀，也讓某個片段不必複製就能重複使用：這就是<b>分解</b>（decomposition）。好的函式只做一件事，它的名稱就說明了那件事。</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "每次呼叫都得到一個框架",
  },
  {
    kicker: '3.1', title: "參數與引數", sub: "依位置、依關鍵字，以及預設值",
    body: `
      <p class="lede"><b>參數</b>（parameter）是函式定義中的名稱；<b>引數</b>（argument）是呼叫時傳入的值。每次呼叫都在它自己的框架中，把參數繫結到它的引數。</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>引數<b>依位置</b>對應參數，第一個對第一個。有<b>預設值</b>的參數（<code>greeting="Hello"</code>）可以省略：第一次呼叫只傳入一個引數，<code>greeting</code> 就是 <code>"Hello"</code>。<b>關鍵字引數</b>會指名它的參數，所以順序就不重要了：第三次呼叫先傳入 <code>greeting</code>。</p>
      <p>有預設值的參數要放在沒有預設值的參數後面。呼叫時必須為每個沒有預設值的參數提供值：</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>預設值只在 <code>def</code> 執行時計算一次，而不是每次呼叫都計算。對數字或字串來說這從不成問題；但預設的串列會變成由每次呼叫共用的同一個串列，所以請寫 <code>items=None</code>，再在函式內部建立串列。</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "三次呼叫，三個框架",
  },
  {
    kicker: '3.2', title: "return 與 print", sub: "回傳一個值不等於顯示它",
    body: `
      <p class="lede"><code>print</code> 在主控台顯示一個值。<code>return</code> 把一個值交還給呼叫這個函式的程式碼。它們很容易混淆，因為在互動式 shell 裡兩者都會讓值顯示出來。</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> 印出 10，但沒有回傳任何東西，而沒有 <code>return</code> 就結束的函式會回傳 <code>None</code>。所以 <code>a</code> 是 ${val(T.ret, 'a')}，最後一行把它印出來。<code>double(5)</code> 什麼都不印，但回傳 10，所以 <code>b</code> 是 ${val(T.ret, 'b')}，這是程式可以繼續使用的值。</p>
      <p>優先使用會回傳結果的函式：回傳的值可以被印出、儲存、比較，或傳給另一個函式；印出來的值只能被閱讀。<code>return</code> 也會立刻結束呼叫，即使是在迴圈裡面，所以函式一知道答案就可以回傳。</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print，還是 return",
  },
  {
    kicker: '3.3', title: "區域名稱與全域名稱", sub: "每次呼叫都有自己的名稱",
    body: `
      <p class="lede">在函式內指定的名稱是<b>區域的</b>（local）：它存在於該次呼叫的框架中，呼叫回傳後就消失。在所有函式之外指定的名稱是<b>全域的</b>（global）。</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>圖形顯示兩個 <code>count</code>。在 <code>bump</code> 裡指定 <code>count = 99</code>，會在 <code>bump</code> 的框架中建立新的區域名稱；全域的 <code>count</code> 不受影響，所以程式印出 ${scCount} 和 ${scResult}。</p>
      <p>要找一個名稱時，Python 先看區域框架，然後是任何外層函式的框架，再來是全域名稱，最後是內建名稱，例如 <code>print</code> 和 <code>len</code>（“LEGB” 規則）。所以函式可以<i>讀取</i>它從未指定過的全域名稱。但如果函式在本體的任何地方指定了某個名稱，這個名稱在整個函式裡就都是區域的：</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> 宣告 <code>total</code> 指的是全域名稱。這樣可行，但改變全域名稱的函式，比起接收引數並回傳結果的函式，更難測試和重複使用；請少用。</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "兩個都叫 count 的名稱",
  },
  {
    kicker: '3.4', title: "傳遞物件", sub: "參數參照呼叫者的物件",
    body: `
      <p class="lede">呼叫函式時，每個參數會繫結到引數所參照的<i>同一個物件</i>。沒有任何東西被複製。所以如果物件可以改變，函式就可以改變它收到的物件。</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p><b>串列</b>（第 4 章）是可以改變的物件。在 <code>add_item</code> 裡，<code>items</code> 和 <code>nums</code> 參照同一個串列，<code>items.append(4)</code> 改變了它：呼叫者看得到那個 4。</p>
      <p><code>replace</code> 則不同：<code>items = [0]</code> 建立一個新串列，並把區域名稱 <code>items</code> 重新繫結到它。呼叫者的串列沒有受影響，而新串列在呼叫回傳時就消失了。圖形顯示這次呼叫的框架所指出的兩條箭頭。</p>
      <p>Python 就是這樣傳遞每一個引數（「傳物件參照」）。對於不能改變的整數、浮點數、字串和 tuple，看起來像是傳遞副本。對於串列、dict，以及你自己類別的物件，函式所做的改變在函式外面也看得到，這很有用，但在非有意時就會成為錯誤的來源。</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "改變它，或重新繫結名稱",
  },
  {
    kicker: '3.5', title: "呼叫堆疊", sub: "函式呼叫函式",
    body: `
      <p class="lede">函式可以呼叫另一個函式。呼叫者會等待，它的框架被保留，直到它發出的呼叫回傳為止。這樣等待中的框架就組成了<b>呼叫堆疊</b>（call stack）。</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>圖形顯示堆疊的成長與縮小。<code>print(sum_sq(3, 4))</code> 呼叫 <code>sum_sq</code>，它的框架裡有 <code>a</code> 和 <code>b</code>。它呼叫 <code>square(3)</code>：第三個框架疊在最上面，回傳 ${sq3} 後就消失。然後 <code>square(4)</code> 得到新的框架，回傳 ${sq4}。<code>sum_sq</code> 把它們加起來，回傳 ${outLines(T.stack)[0]}。</p>
      <p>在最深的時候，堆疊上有 ${maxDepth(T.stack)} 個框架：全域框架、<code>sum_sq</code> 和 <code>square</code>。只有最上面的框架在執行。追蹤訊息（traceback，第 1.1 頁）就是把這個堆疊印出來，從全域框架一路往下到發生錯誤的那個呼叫。</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "堆疊上的框架",
  },
  {
    kicker: '3.6', title: "遞迴", sub: "呼叫自己的函式",
    body: `
      <p class="lede"><b>遞迴</b>函式會對問題較小的版本呼叫它自己。它需要一個<b>基本情況</b>（base case），小到可以直接回答，這樣呼叫才會停止。</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>!（<i>n</i> 的階乘）是 1 × 2 × … × <i>n</i>，而 <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!。圖形執行 <code>fact(3)</code>。它還不能回答：它需要 <code>fact(2)</code>，而後者又需要 <code>fact(1)</code>，也就是基本情況，它回傳 1。每個等待中的呼叫都有自己的框架，裡面有自己的 <code>n</code>：堆疊上同時有 ${maxDepth(T.fact) - 1} 個 <code>fact</code> 的框架。</p>
      <p>接著回傳一層層展開：<code>fact(1)</code> 給出 ${returns(T.fact, 'fact')[0]}，<code>fact(2)</code> 給出 2 × 1 = ${returns(T.fact, 'fact')[1]}，而 <code>fact(3)</code> 給出 3 × 2 = ${outLines(T.fact)[0]}。</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>沒有基本情況，呼叫就永遠不會停止。Python 預設允許堆疊上有 ${limit} 個框架（<code>sys.getrecursionlimit()</code>），之後會引發 <code>${T.deep.err.type}</code>。每個遞迴函式也都可以用迴圈來寫；當問題本身就是由更小的同樣問題組成時（例如排序串列的兩半，第 7 章），遞迴最清楚。</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3)，三層深",
  },
  {
    kicker: '3.7', title: "把函式當作值", sub: "並測試它們",
    body: `
      <p class="lede">函式和任何其他物件一樣：名稱參照它，它可以被傳給另一個函式、被儲存或被回傳。沒有括號時，<code>inc</code> 就是那個函式；加上括號，<code>inc(5)</code> 才是呼叫它。</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> 接收一個函式 <code>f</code>，並呼叫它兩次：用 <code>inc</code> 時加 2，得到 ${outLines(T.higher)[0]}；用內建的 <code>abs</code> 時，得到 ${outLines(T.higher)[1]}。圖形顯示 <code>f</code> 與 <code>inc</code> 參照同一個函式物件。</p>
      <p>緊接在 <code>def</code> 那一行下方的字串是<b>文件字串</b>（docstring）：它記錄函式做什麼，<code>help(apply_twice)</code> 會顯示它。</p>
      <p><code>assert</code> 檢查一個條件，如果為假就引發 <code>AssertionError</code>。對答案已知的輸入寫幾個 assert，就是最簡單的<b>測試</b>；最後一行靜靜地通過了。錯誤的函式則會大聲失敗：</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>要測試一般的情況和邊界：零、空的、一個項目、負數。</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "被當作引數傳入的函式",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});

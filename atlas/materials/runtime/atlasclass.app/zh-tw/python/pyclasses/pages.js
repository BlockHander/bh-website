// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: "第 6 章", title: "類與異常", sub: "打造你自己的型別",
    body: `
      <p class="lede"><b>類別</b>（class）定義一種新的物件型別：每個物件存放什麼資料，以及它能做什麼。由它建立的每個物件是一個<b>實例</b>，擁有自己的<b>屬性</b>。</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> 建立一個新的、空的 Account 物件，並對它呼叫 <code>__init__</code> 方法，其中 <code>self</code> 指向新物件，<code>owner</code> 是 "Ada"。<code>self.owner = owner</code> 把屬性存到該物件上。圖形把每個物件畫成一塊放著它屬性的板子。</p>
      <p><code>a</code> 和 <code>b</code> 是同一個類別的兩個獨立物件，所以 <code>a.deposit(50)</code> 只會改變 <code>a</code> 的餘額：程式印出 ${aBal} 和 ${bBal}。</p>
      <p>類別把資料和處理它的函式（它的<b>方法</b>）綁在一起，所以使用 Account 的程式碼呼叫 <code>deposit</code> 就好，不需要知道餘額是怎麼存的。這就是<b>封裝</b>，也是<b>物件導向程式設計</b>的起點。</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "兩個帳戶，一個類別",
  },
  {
    kicker: '6.1', title: "self 與方法", sub: "方法所作用的物件",
    body: `
      <p class="lede"><b>方法</b>是定義在類別裡的函式。對物件呼叫它，例如 <code>c.tick()</code>，會把該物件當作第一個參數傳入，依慣例命名為 <code>self</code>。</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> 和 <code>Counter.tick(c)</code> 是同一個呼叫：Python 在 <code>c</code> 的類別裡找到 <code>tick</code>，並把 <code>c</code> 當作 <code>self</code> 傳入。圖形顯示這次呼叫的框架，其中 <code>self</code> 的箭頭指向該物件，所以 <code>self.n += 1</code> 會改變 <code>c</code> 的屬性。呼叫兩次後它變成 ${outLines(T.counter)[0]}。</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>在方法的參數中漏掉 <code>self</code> 是常見的錯誤：呼叫仍然會傳入該物件，但它沒有地方可放。在方法內部，要透過 <code>self</code> 取用物件的屬性和其他方法：單純的 <code>n</code> 只會是區域名稱。</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self 就是那個物件",
  },
  {
    kicker: '6.2', title: "特殊方法", sub: "印出與比較你的物件",
    body: `
      <p class="lede">名稱以兩個底線開頭並以兩個底線結尾的方法是<b>特殊方法</b>（也叫 “dunder” 方法）。Python 會替你呼叫它們：建立物件時呼叫 <code>__init__</code>，印出時呼叫 <code>__str__</code>，<code>==</code> 則呼叫 <code>__eq__</code>。</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> 會呼叫 <code>p.__str__()</code> 並印出 ${ptStr}。<code>p == q</code> 會呼叫 <code>p.__eq__(q)</code>，它比較座標：${ptEq}。但 <code>p is q</code> 是 ${ptIs}：圖形顯示兩個物件，值相等，卻不是同一個物件。</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p>沒有 <code>__eq__</code> 時，<code>==</code> 會退回使用 <code>is</code>，所以兩個看起來相等的物件比較結果是 False；沒有 <code>__str__</code> 時，物件會印成 <code>&lt;__main__.Plain object at 0x…&gt;</code>。其他還有：供 <code>len()</code> 使用的 <code>__len__</code>、供 <code>&lt;</code>（因此也供排序）使用的 <code>__lt__</code>，以及供 <code>+</code> 使用的 <code>__add__</code>。</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "相等，但不是同一個",
  },
  {
    kicker: '6.3', title: "類別屬性與實例屬性", sub: "共用，或各自擁有",
    body: `
      <p class="lede">在類別本體中、任何方法之外指定的名稱是<b>類別屬性</b>，由所有實例共用。透過 <code>self</code> 設定的屬性是<b>實例屬性</b>，每個物件各有一組。</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p>查找 <code>a.kind</code> 時，會先檢查 <code>a</code> 自己的屬性，找不到 <code>kind</code>，才繼續找類別：${dA}。<code>b.kind = "robot"</code> 不會改變類別；它是替 <code>b</code> 加上自己的實例屬性，把類別的屬性遮蔽起來。所以 <code>b.kind</code> 是 ${dB}，而 <code>Dog.kind</code> 仍然是 ${dC}。圖形把類別和它的屬性畫在兩隻狗的上方。</p>
      <p>類別屬性適合用來放所有實例共用的常數。如果類別屬性是串列，它也是共用的，所以對它做 <code>self.items.append(x)</code> 會改變每個實例的串列：請在 <code>__init__</code> 裡給每個實例各自的串列。</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "類別，與兩隻狗",
  },
  {
    kicker: '6.4', title: "繼承", sub: "建立在另一個類別之上的類別",
    body: `
      <p class="lede">一個類別可以<b>繼承</b>另一個類別：<code>class Square(Shape)</code> 取得 Shape 所有的方法，並且可以加入自己的方法，或用新的版本<b>覆寫</b>它們。</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> 呼叫 <code>super().__init__("square")</code>，對同一個物件執行 Shape 的初始化，然後再加上 <code>side</code>。圖形抓住了這一刻：堆疊上有兩個 <code>__init__</code> 框架，兩者的 <code>self</code> 都指向同一個新物件。</p>
      <p><code>s.describe()</code> 不在 Square 裡，所以 Python 到 Shape 去找。在它裡面，<code>self.area()</code> 會再次從物件自己的類別 Square 開始查找 <code>area</code>，找到覆寫的版本：${outLines(T.shapes)[0]}。Shape 的方法能為每一種形狀呼叫正確的版本，這就是<b>多型</b>。</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>B 是一種 A：<code>isinstance(B(), A)</code> 是 ${mro[1]}。反過來則是 ${mro[3]}。繼承用於「是一種」的關係；對於「擁有」的關係（汽車有引擎），請改把另一個物件存成屬性。</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "在同一個物件上執行 super().__init__",
  },
  {
    kicker: '6.5', title: "處理例外", sub: "try 與 except",
    body: `
      <p class="lede">執行階段的錯誤會引發<b>例外</b>，除非有東西攔截它，否則程式就會結束。可能失敗的程式碼放進 <code>try</code> 區塊；如果發生了，對應該例外型別的 <code>except</code> 區塊就會執行。</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> 會引發 <code>ValueError</code>。<code>try</code> 區塊的其餘部分被跳過，相符的 <code>except</code> 執行，迴圈繼續進行，所以總和是 ${outLines(T.catch).at(-1)}。圖形中亮起的那一行從失敗的那一行直接跳到 <code>except</code>。</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p><code>finally</code> 區塊一定會執行，即使 <code>try</code> 已經 return：每次呼叫都會在值回傳之前先印出 “checked”，所以兩行都出現在 ${fin.at(-1)} 之前。（接在 except 之後的 <code>else</code> 區塊，只有在沒有引發任何例外時才會執行。）</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>只攔截你預期、而且能處理的例外，並指名它們：這裡的錯誤是 <code>IndexError</code>，而 <code>except KeyError</code> 並不相符，所以它沒有被攔截。單獨的 <code>except:</code> 還會把真正的錯誤也藏起來。</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "跳過失敗的部分",
  },
  {
    kicker: '6.6', title: "引發例外", sub: "拒絕不良的輸入",
    body: `
      <p class="lede">你自己的程式碼可以用 <code>raise</code> 發出錯誤訊號，並指定例外型別和訊息。它會像 <code>return</code> 一樣立刻結束函式，但呼叫者得到的是一個例外，而不是一個值。</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>第一次呼叫回傳 7。第二次要求的金額超過餘額，所以 <code>withdraw</code> 引發 <code>ValueError</code>：它的框架消失了，對 <code>left</code> 的指定從未發生，呼叫者的 <code>except</code> 攔截了它。<code>as e</code> 繫結該例外，印出它就會得到它的訊息。<code>left</code> 仍然是 ${outLines(T.raise).at(-1)}。</p>
      <p>引發例外比回傳 −1 之類的特殊值更好，因為呼叫者可能忘了檢查特殊值。挑選合適的型別：值不好用 <code>ValueError</code>，型別錯誤用 <code>TypeError</code>。程式也可以自己定義例外，寫成繼承自 <code>Exception</code> 的類別。</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "被呼叫者攔截的例外",
  },
  {
    kicker: '6.7', title: "一切都是物件", sub: "包括函式與類別",
    body: `
      <p class="lede">在 Python 中，每個值都是有型別的物件，整數和字串是，函式和類別也是。這就是為什麼同一張圖，也就是名稱帶著箭頭指向物件，描述了本書中的每一個程式。</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p><code>p</code> 的型別是類別 ${ty0}。物件建立之後還可以再加屬性，就像這裡的 <code>p.name</code>（這是可行的，不過把每個屬性都在 <code>__init__</code> 裡設定會更清楚）。<code>f = len</code> 替內建函式取了另一個名稱，它的型別是 ${ty1}；<code>f(p.name)</code> 呼叫它，得到 ${ln}。類別 <code>Pet</code> 本身也是物件，型別是 ${ty2}。</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>連 int 也有方法。<code>dir(x)</code> 列出物件的屬性，<code>help(x)</code> 說明它們：這是認識不熟悉的物件能做什麼的最快方法。</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "一個物件、一個函式、一個類別",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});

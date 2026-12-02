// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + " → None";
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: "第 2 章", title: "线性表、栈和队列", sub: "数组、链表，以及两种受限的结构",
    body: `
      <p class="lede"><b>数据结构</b>是在内存中安排数据的一种方式，使某些操作的代价很低。序列的两种基本安排是<b>数组</b>（一整块连续内存）和<b>链表</b>（分散的结点，每个结点指向下一个）。</p>
      <p>图中是一条链表，${arrow(M.COVER_VALS)}。要在 ${M.COVER_VALS[M.COVER_AFTER]} 之后插入 ${M.COVER_NEW}，先创建一个结点，让它指向 ${M.COVER_VALS[M.COVER_AFTER]} 的后继，再让 ${M.COVER_VALS[M.COVER_AFTER]} 指向它：</p>
      ${pre(M.SPLICE)}
      <p>无论链表多长，只改变两个指针：<b>O(1)</b>。这两个赋值的顺序很重要：反过来做的话，prev.next 就已经指向新结点，链表的其余部分就丢了。</p>
      <p>本章先比较这两种安排（2.1–2.3），然后在它们之上构造两种受限的序列：<b>栈</b>（2.4）和<b>队列</b>（2.5），最后讲如何选择（2.6）。</p>`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "把一个结点插入链表",
  },
  {
    kicker: '2.1', title: "数组", sub: "一整块：下标访问快，插入慢",
    body: `
      <p class="lede"><b>数组</b>把元素并排存放在一整块内存中。第 i 个元素的地址是<b>基址 + i × 元素大小</b>，所以访问任意下标只需一次乘法和一次加法：<b>O(1) 随机访问</b>。</p>
      <p>图中每个值占 ${M.ADDR.size} 字节，这块内存从一个假想的地址 ${M.ADDR.base} 开始，所以 a[${M.ARR_AT}] 在 ${M.addr(M.ARR_AT)}，a[${M.ARR.length - 1}] 在 ${M.addr(M.ARR.length - 1)}。连续存放也使数组在实践中很快：相邻的元素共享缓存行。</p>
      ${pre(M.INSERT)}
      <p>代价是插入。要把 ${M.ARR_V} 放到下标 ${M.ARR_AT}，从那里到末尾的每个元素都要右移一格，从最后一个开始，这样就不会覆盖任何东西：这里移动了 ${M.ARR_RUN.moves} 次，得到 ${list(M.ARR_RUN.a)}。在 n 个元素的下标 i 处插入，要移动其中 n − i 个，所以在靠近前端的位置插入或删除是 <b>Θ(n)</b>。在末尾追加则不用移动任何元素。</p>
      <p>当这块内存满了，<b>动态数组</b>会分配一块两倍大的内存并复制过去（1.7），这使追加保持摊还 O(1)。</p>`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "向数组插入会使其余元素移动",
  },
  {
    kicker: '2.2', title: "单向链表", sub: "结点与 next 指针",
    body: `
      <p class="lede"><b>单向链表</b>是一串<b>结点</b>。每个结点保存一个值，以及指向下一个结点的 <b>next</b> 指针；最后一个指向 None。链表本身只是一个指向第一个结点的指针，即<b>头指针</b> head。</p>
      ${pre(M.FIND)}
      <p>这里没有地址运算：要到达第 k 个结点，唯一的办法是从头出发沿着 k 个指针走。在 ${arrow(M.LL)} 中找 ${M.LL_FIND} 要访问 ${M.FIND_STEPS} 个结点。按位置访问和查找在最坏情形下都是 <b>Θ(n)</b>。</p>
      ${pre(M.PUSH_FRONT)}
      <p>链表擅长的是改变形状。把 ${M.LL_PUSH} 压到最前面只需创建一个结点并移动 head：<b>O(1)</b>，没有任何元素被移动。在你已经持有的结点之后插入也是 O(1)，就像本章第一页那样。每个结点都要为它的指针占用内存，而且散落在内存各处的结点，走起来比数组的整块内存慢。</p>`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "沿链表行走，然后在头部压入",
  },
  {
    kicker: '2.3', title: "删除，以及双向链表", sub: "改变的是前一个结点",
    body: `
      <p class="lede">要从单向链表中删除一个结点，就把它<b>前面</b>那个结点的 <b>next</b> 指针改成跳过它。</p>
      ${pre(M.REMOVE)}
      <p>从 ${arrow(M.DEL)} 中删除 ${M.DEL_V}：prev 一路向前，直到 prev.next 保存的是 ${M.DEL_V}，然后执行 prev.next = prev.next.next。再也没有指针指向被删除的结点，Python 的垃圾回收器会回收它。删除头结点是一个特例：新的头是 head.next。</p>
      <p>有两种改进可以去掉大多数特例：</p>
      <p><b>双向链表。</b>每个结点还有一个 <b>prev</b> 指针。给定一个结点，它可以在 O(1) 内把自己解除链接：node.prev.next = node.next 以及 node.next.prev = node.prev，不必再遍历去找前一个结点。再加一个尾指针，追加也成了 O(1)。Python 的 collections.deque 和 Java 的 LinkedList 都是双向链表。</p>
      <p><b>哨兵。</b>在第一个真正的结点之前（对双向链表还有最后一个之后）放一个哑结点，这样每个真正的结点两侧都有邻居，在两端插入或删除就不需要特殊的代码。</p>`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "解除一个结点的链接",
  },
  {
    kicker: '2.4', title: "栈", sub: "后进先出",
    body: `
      <p class="lede"><b>栈</b>只允许在一端，即<b>栈顶</b>，进行改动：<b>压入</b>（push）在那里添加一个元素，<b>弹出</b>（pop）删除最近压入的那个。后进先出（<b>LIFO</b>）。在动态数组（在末尾 push 和 pop）或链表（在头部）上，两者都是 O(1)。</p>
      ${pre(M.MATCH)}
      <p>检查括号是栈的经典用途：一个左括号必须由与之匹配的右括号关闭，最近的先关。对 ${C(`"${M.BRACKETS}"`)}，每个左括号被压入，每个右括号弹出它的搭档；栈从不深过 ${M.BAL.maxDepth}，最后为空，所以括号是平衡的。${C(`"${M.BRACKETS_BAD}"`)} 则失败：${C(')')} 到来时栈顶是 ${C('[')}。</p>
      <p>栈驱动着每一个程序：每次函数调用都会压入一个<b>栈帧</b>，里面有局部变量和返回的位置，返回时把它弹出。这个<b>调用栈</b>就是递归按相反顺序展开的原因。撤销历史和深度优先搜索（第 6 章）也都是栈。</p>`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "用栈匹配括号",
  },
  {
    kicker: '2.5', title: "队列", sub: "先进先出，用环形缓冲区实现",
    body: `
      <p class="lede"><b>队列</b>在队尾添加（<b>入队</b>），从队首删除（<b>出队</b>）：先进先出（<b>FIFO</b>），就像柜台前排的队。</p>
      <p>在普通数组上，从下标 0 出队会使所有元素左移：Θ(n)。<b>环形缓冲区</b>（循环数组）则保存一个<b>队首</b>下标和一个大小，并用 % 让下标回绕：</p>
      ${pre(M.RING)}
      <p>图中在容量 ${M.RING_CAP} 上运行 ${RING_DESC}。值按进入的顺序离开，${M.RING_RUN.out.join(', ')}，6 的入队回绕到槽 0，此时槽 4 和 5 仍在使用。这两个操作都是 <b>O(1)</b>；缓冲区满了可以翻倍，就像动态数组一样。</p>
      <p>带头指针和尾指针的链表也是一个 O(1) 的队列。<b>双端队列</b>（deque）允许在两端都做这两种操作。队列用来调度打印任务和网络数据包，也驱动广度优先搜索（第 6 章）。</p>`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "环形缓冲区中的队列",
  },
  {
    kicker: '2.6', title: "选择一种结构", sub: "由操作来决定",
    body: `
      <p class="lede"><b>抽象数据类型</b>说明一个结构提供哪些操作（线性表、栈、队列）；<b>数据结构</b>说明它们如何实现。同一个 ADT 可以建立在任何一种安排之上，而代价各不相同：</p>
      <table class="data"><tr><th>操作</th><th>动态数组</th><th>链表</th></tr>
        <tr><td>取第 i 个元素</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>查找一个值</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>在头部插入或删除</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>在尾部插入或删除</td><td>摊还 O(1)</td><td>有尾指针时 O(1)（删除需要双向链表）</td></tr>
        <tr><td>在你持有的结点旁插入或删除</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>每个元素的内存</td><td>值（加上预留的容量）</td><td>值和一两个指针</td></tr></table>
      <p>图中向每个结构头部插入 1 到 ${M.PRE.length}。数组每次要移动 0、1、2、… 个元素，总共 ${M.preMoves(M.PRE.length)} 次（n 次头部插入共 n(n − 1)/2 次：二次的）。链表一个也不用移动。</p>
      <p>实际上，动态数组比这张表所暗示的更常获胜：它的元素在内存中紧挨着，而缓存对此有所回报。当工作主要是在已知位置做拼接时，选择链表。</p>`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "头部插入：数组与链表",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "单向链表：每个纸质结点保存一个值；每条箭头是它的 next 指针。head（蓝色）指向第一个结点。", facts: nowFacts('cover') },
  cvNew: { text: `新结点。先让它指向它的后继，然后让它的前驱指向它。`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["被改动的指针", 2]] },
  arBlock: { text: `一个数组：一整块，第 i 个元素在 ${M.ADDR.base} + ${M.ADDR.size}·i。插入会使后面的每个元素右移。`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}，在移动腾出一个空位之后写入这个空位。`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur（红色）从 head 起沿着 next 指针走；走过的结点变暗。没有通往中间的捷径。", facts: nowFacts('walk') },
  wkNew: { text: "push_front：新结点指向旧的头，head 移到它上面。", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev 停在 ${M.DEL_V} 前面的结点；它的 next 指针被移到越过它的位置。`, facts: nowFacts('del') },
  skStr: { text: "一次读一个字符的字符串（红色）；读过的字符变暗。", facts: nowFacts('stack') },
  skStack: { text: "尚未匹配的左括号组成的栈。右括号必须与栈顶匹配，否则字符串不平衡。", facts: () => [["最大深度", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "不平衡"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "不平衡"]] },
  rgBuf: { text: "环形缓冲区：head 是队首，tail 是下一个空槽；两者都从最后一个槽回绕到 0。", facts: nowFacts('ring') },
  chArr: { text: "向数组头部插入，每次都要把每个元素右移。", facts: () => [["5 次头部插入的移动次数", M.preMoves(M.PRE.length)]] },
  chList: { text: "向链表头部插入只添加一个结点和一个指针；没有任何元素移动。", facts: () => [['moves', 0]] },
};

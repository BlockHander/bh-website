// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const tw = n => (n - 1) * M.DX;

export const PAGES = [
  {
    kicker: "第 4 章", title: "树与堆", sub: "让数据保持有序的层次结构",
    body: `
      <p class="lede"><b>二叉搜索树</b>让键保持有序，使查找就像二分查找一样：在每个结点上，要找的键要么就在这里，要么更小（往左），要么更大（往右）。</p>
      ${pre(M.SEARCH)}
      <p>图中存放着 ${list(M.KEYS)}。查找 ${M.FIND_K} 时，把它与 ${M.FIND.path.join(', ')} 比较：在一棵有 ${M.KEYS.length} 个键的树中比较 ${M.FIND.path.length} 次。一次查找的代价是一条从根到叶的路径的长度，即树的<b>高度</b>，而不是它的大小。</p>
      <p>与哈希表不同，搜索树还能回答与顺序有关的问题：最小的键、x 之后的下一个键、a 和 b 之间的所有键。</p>
      <p>本章讲树的术语（4.1）及其遍历（4.2）、二叉搜索树（4.3–4.4）、让它们保持平衡（4.5），以及为另一项工作准备的另一种树，即优先队列背后的<b>堆</b>（4.6–4.7）。</p>`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "在二叉搜索树中查找",
  },
  {
    kicker: '4.1', title: "树木", sub: "根、孩子、叶子、深度和高度",
    body: `
      <p class="lede"><b>树</b>是由边连接起来的一组<b>结点</b>，最上面有一个结点，即<b>根</b>，并且从根到每个结点恰有一条路径。在<b>二叉树</b>中，每个结点至多有两个<b>孩子</b>，一个左孩子和一个右孩子。</p>
      <p>没有孩子的结点是<b>叶子</b>：图中是 ${M.LEAVES.join(', ')}。结点的<b>深度</b>是从根到它的边数（根的深度为 0）；树的<b>高度</b>是最大的深度，这里是 ${M.H}。一个结点连同它的所有后代构成一棵<b>子树</b>。</p>
      <p>深度 d 至多有 2<sup>d</sup> 个结点，所以高度为 h 的二叉树至多有 2<sup>h+1</sup> − 1 个结点，而有 n 个结点的二叉树的高度至少是 ⌊log₂ n⌋。对这 ${M.N_NODES} 个键，这个最小值是 ${M.minHeight(M.N_NODES)}；这棵树达到了 ${M.H}。在另一个极端，树可以是单独一条路径，高度为 n − 1。</p>
      <p>树可以为所有层次结构建模：磁盘上的文件夹、网页的 HTML、像 (2 + 3) × 4 这样的表达式、公司的组织结构图。在代码中，结点是一个带有键和两个孩子指针的对象，就像链表结点带有一个指针一样。</p>`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "一层一层地看深度，然后是叶子",
  },
  {
    kicker: '4.2', title: "遍历", sub: "每个结点访问一次",
    body: `
      <p class="lede"><b>遍历</b>把树的每个结点恰好访问一次。三种深度优先的顺序，区别只在于结点相对于它的子树何时被访问：</p>
      <table class="data"><tr><th>顺序</th><th>规则</th><th>图中这棵树的结果</th></tr>
        <tr><td>先序</td><td>结点，左，右</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>中序</td><td>左，结点，右</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>后序</td><td>左，右，结点</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>层序</td><td>深度 0，然后 1，然后 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>图中运行的是中序遍历。在二叉搜索树上，它按<b>有序</b>的顺序列出所有键：结点左边的一切都更小，并且先被访问。每个结点访问一次，而且除了两次递归调用之外，每次调用只做常数的工作，所以每种遍历都是 <b>Θ(n)</b>。</p>
      <p>先序用来复制一棵树（父结点先于孩子）；后序用来删除一棵树或计算一棵表达式树（孩子先于父结点）。层序用队列而不用递归：它就是树上的广度优先搜索（第 6 章）。</p>`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "中序遍历，一个结点一个结点地看",
  },
  {
    kicker: '4.3', title: "二叉搜索树", sub: "查找和插入都是 O(h)",
    body: `
      <p class="lede"><b>二叉搜索树</b>（BST）是这样一种二叉树：对每个结点，它左子树中的每个键都更小，右子树中的每个键都更大。（相等的键放在固定的一侧，或者不允许出现。）</p>
      ${pre(M.INSERT)}
      <p>插入先做一次查找，再把新键作为叶子放在查找走出树的位置。图中按这个顺序插入 ${M.INS_KEYS.join(', ')}。最后一个 ${M.INS_KEYS.at(-1)} 与 ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} 比较，成为 ${M.INS_PATHS.at(-1).at(-2)} 的左孩子。</p>
      <p>查找、插入、最小值（一直往左）、最大值（一直往右）以及后继，都是沿着一条路径往下走，所以对高度为 h 的树，每个操作的代价都是 <b>O(h)</b>。这棵树的高度是 ${M.height(M.INS_TREE)}。</p>
      <p>树的形状取决于插入的顺序。同样的键以不同的顺序插入，会得到不同的树；按有序顺序插入则得到单独一条路径（4.5）。</p>`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "构建一棵 BST，一次插入一个",
  },
  {
    kicker: '4.4', title: "从 BST 中删除", sub: "三种情形",
    body: `
      <p class="lede">删除一个键之后，必须仍然是一棵合法的 BST。按结点有几个孩子，分三种情形：</p>
      <p><b>没有孩子</b>（叶子）：直接删除。<b>一个孩子</b>：这个孩子在它的父结点下取代该结点的位置。</p>
      <p><b>两个孩子</b>：用它的<b>后继</b>，即右子树中最小的键，来替换这个结点的键；后继的找法是先往右走一步，再尽可能往左走。后继没有左孩子，所以把它从原来的位置删掉属于简单的情形。</p>
      <p>图中从 ${list(M.DEL_KEYS)} 中删除 ${M.DEL_K}，也就是根。它的后继是 ${M.DEL.succ}。${M.DEL.succ} 上移到根，${M.DEL.succ} 的右孩子取代 ${M.DEL.succ} 原来的位置，成为 ${M.DEL.succParent} 的左孩子。中序遍历仍然给出有序的结果：${M.inorder(M.DEL.T).join(', ')}。</p>
      <p>前驱（左子树中最大的键）同样可行。每种情形都做 O(h) 的工作：一次向下找到这个结点，一次找到它的后继。</p>`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "删除一个有两个孩子的结点",
  },
  {
    kicker: '4.5', title: "平衡树", sub: "使高度保持对数级",
    body: `
      <p class="lede">一棵 BST 的速度取决于它有多矮。按有序顺序插入 ${M.SORTED.join(', ')}，每个键都往右走：这棵树成了一条高度为 ${M.height(M.CHAIN)} 的路径，查找是 Θ(n)，成了一个链表。如果按 4, 2, 6, 1, 3, 5, 7 的顺序插入，同样的键得到的高度是 ${M.height(M.BALANCED)}。</p>
      <p><b>自平衡</b> BST 在每次插入和删除之后修复自己的形状，保证高度为 <b>O(log n)</b>，所以每个操作在最坏情形下都是 O(log n)。它用的工具是<b>旋转</b>，它改变一对父子关系，同时保持中序顺序：</p>
      ${pre(M.ROTATE)}
      <p>图中插入 ${M.ROT_KEYS.join(', ')}，形成一条路径；在 10 处做一次左旋，把 20 提到根，10 和 30 成为它的孩子。高度从 2 降到 1，而中序仍然是 10, 20, 30。</p>
      <p><b>AVL 树</b>使每个结点两棵子树的高度相差不超过 1；它的高度至多约为 1.44 log₂(n + 2)。<b>红黑树</b>给结点着色，并使每条从根到叶的路径长度不超过其他路径的 2 倍：高度至多为 2 log₂(n + 1)。对一百万个键，这两个上界分别是 ${Math.floor(M.avlBound(1e6))} 和 ${Math.floor(M.rbBound(1e6))} 层。Java 的 TreeMap 和 C++ 的 std::map 都是红黑树。<b>B 树</b>每个结点有许多键，使数据库和文件系统在磁盘上保持较浅。</p>`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "一次左旋恢复平衡",
  },
  {
    kicker: '4.6', title: "二叉堆", sub: "存储在数组中的完全二叉树",
    body: `
      <p class="lede"><b>最小堆</b>是具有两条性质的二叉树。<b>形状：</b>它是完全的，除了最后一层之外每层都是满的，最后一层从左往右填。<b>顺序：</b>每个父结点都小于或等于它的孩子，所以最小值在根。（最大堆则相反。）</p>
      <p>完全性使堆可以存放在一个普通数组中，不需要指针：根在下标 0，下标 i 的孩子在 <b>2i + 1</b> 和 <b>2i + 2</b>，它的父结点在 <b>(i − 1) // 2</b>。图中用两种方式展示堆 ${list(M.HEAP)}。</p>
      ${pre(M.PUSH_CODE)}
      <p>要<b>压入</b>，就把新值追加在末尾（最底层的下一个空位），然后让它<b>上浮</b>：只要父结点更大就与它交换。压入 ${M.HEAP_PUSH} 需要 ${M.PUSHED.swaps.length} 次交换，一路到根，得到 ${list(M.PUSHED.a)}。</p>
      <p>一棵有 n 个结点的完全树高度为 ⌊log₂ n⌋，所以压入是 <b>O(log n)</b>。堆不是有序的，只是沿着每条路径有序：9 在 12 和 10 之上，却比另一个分支中的 3 和 4 更大。</p>`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "压入堆：上浮",
  },
  {
    kicker: '4.7', title: "优先队列", sub: "弹出最小值，下沉",
    body: `
      <p class="lede"><b>优先队列</b>保存带优先级的元素，并总是先交出最紧急的那个：压入，以及弹出最小值。二叉堆在 O(log n) 内完成这两件事，查看最小值则是 O(1)。</p>
      ${pre(M.POP_CODE)}
      <p>要<b>弹出</b>，取出根，把最后一个元素移到它的位置，然后让它<b>下沉</b>：只要较小的孩子比它更小，就与该孩子交换。从 ${list(M.PUSHED.a)} 弹出，得到 ${M.POPPED.top}；${M.PUSHED.a.at(-1)} 移到根并下沉 ${M.POPPED.swaps.length} 层，剩下 ${list(M.POPPED.a)}。</p>
      <p><b>堆化。</b>用 n 次压入从 n 个值构建一个堆，代价是 O(n log n)，但从最后一个非叶结点起往回到根，逐个下沉，代价只有 <b>O(n)</b>：大多数结点靠近底部，只下沉一两层。${list(M.HEAPIFY_IN)} 经 ${M.HEAPIFIED.swaps} 次交换变成 ${list(M.HEAPIFIED.a)}。</p>
      <p>优先队列用来调度进程、合并有序文件，以及运行 Dijkstra 和 Prim 算法（第 6 章）。Python 的 heapq 模块正是这种基于数组的最小堆。依次弹出每个元素就得到了排序：<b>堆排序</b>（第 5 章）。</p>`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "弹出最小值：下沉",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `一棵有 ${M.KEYS.length} 个键的 BST。一次查找沿着从根出发的一条路径（红色）走。`, facts: () => [["查找", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "每个深度上的结点（红色），然后是没有孩子的叶子（蓝色）。", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["最小可能的高度", M.minHeight(M.N_NODES)]] },
  trTree: { text: "中序：结点左边的一切，然后是结点，然后是它右边的一切。", facts: nowFacts('trav') },
  trOut: { text: "按访问顺序排列的键：有序，因为这棵树是 BST。", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "每个新键（蓝色）沿着查找路径（红色）走，并在走出树的地方成为叶子。", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} 有两个孩子，所以它的后继 ${M.DEL.succ} 取代它的位置。`, facts: nowFacts('del') },
  blTree: { text: "一次左旋：右孩子上升，旧的根成为它的左孩子，中序顺序保持不变。", facts: nowFacts('balance') },
  hpTree: { text: "堆画成树：每个父结点 ≤ 它的孩子。一个新键不断上浮，直到它的父结点比它小。", facts: nowFacts('heap') },
  hpArr: { text: "同一个堆，画成数组，一层一层排开。i 的父结点：(i − 1) // 2。", facts: () => [['before', list(M.HEAP)], ["压入之后", list(M.PUSHED.a)]] },
  pqTree: { text: "弹出：根离开，最后一个元素取代它，并下沉，越过它较小的孩子。", facts: nowFacts('pq') },
  pqArr: { text: "弹出之后的数组。", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};

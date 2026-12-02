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
    kicker: 'Chapter 4', title: 'Trees and heaps', sub: 'hierarchies that keep data in order',
    body: `
      <p class="lede">A <b>binary search tree</b> keeps keys in order so that searching is like binary search: at each node, the key sought is either here, or smaller (go left), or larger (go right).</p>
      ${pre(M.SEARCH)}
      <p>The figure holds ${list(M.KEYS)}. Searching for ${M.FIND_K} compares it with ${M.FIND.path.join(', ')}: ${M.FIND.path.length} comparisons in a tree of ${M.KEYS.length} keys. The cost of a search is the length of one root-to-leaf path, the tree’s <b>height</b>, not its size.</p>
      <p>Unlike a hash table, a search tree also answers questions about order: the smallest key, the next key after x, every key between a and b.</p>
      <p>The chapter covers the vocabulary of trees (4.1) and their traversals (4.2), binary search trees (4.3–4.4), keeping them balanced (4.5), and a different tree for a different job, the <b>heap</b> behind priority queues (4.6–4.7).</p>`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: 'Searching a binary search tree',
  },
  {
    kicker: '4.1', title: 'Trees', sub: 'root, children, leaves, depth and height',
    body: `
      <p class="lede">A <b>tree</b> is a set of <b>nodes</b> joined by edges, with one node, the <b>root</b>, at the top, and exactly one path from the root to each node. In a <b>binary tree</b> every node has at most two <b>children</b>, a left and a right.</p>
      <p>A node with no children is a <b>leaf</b>: in the figure, ${M.LEAVES.join(', ')}. The <b>depth</b> of a node is the number of edges from the root to it (the root has depth 0); the <b>height</b> of the tree is the greatest depth, here ${M.H}. A node with its descendants forms a <b>subtree</b>.</p>
      <p>Depth d holds at most 2<sup>d</sup> nodes, so a binary tree of height h has at most 2<sup>h+1</sup> − 1 nodes, and a binary tree of n nodes has height at least ⌊log₂ n⌋. For these ${M.N_NODES} keys that minimum is ${M.minHeight(M.N_NODES)}; this tree reaches ${M.H}. At the other extreme a tree can be a single path, height n − 1.</p>
      <p>Trees model every hierarchy: folders on a disk, the HTML of a web page, an expression like (2 + 3) × 4, a company’s org chart. In code a node is an object with a key and two child pointers, exactly as a linked-list node has one.</p>`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: 'Depth by depth, then the leaves',
  },
  {
    kicker: '4.2', title: 'Traversals', sub: 'visiting every node once',
    body: `
      <p class="lede">A <b>traversal</b> visits every node of a tree once. The three depth-first orders differ only in when a node is visited relative to its subtrees:</p>
      <table class="data"><tr><th>order</th><th>rule</th><th>on the figure’s tree</th></tr>
        <tr><td>preorder</td><td>node, left, right</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>in-order</td><td>left, node, right</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>postorder</td><td>left, right, node</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>level order</td><td>depth 0, then 1, then 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>The figure runs the in-order traversal. On a binary search tree it lists the keys in <b>sorted order</b>: everything left of a node is smaller and is visited first. Each node is visited once and each call does constant work besides its two recursive calls, so every traversal is <b>Θ(n)</b>.</p>
      <p>Preorder copies a tree (a parent before its children); postorder deletes one or evaluates an expression tree (children before the parent). Level order uses a queue instead of recursion: it is breadth-first search (Chapter 6) on a tree.</p>`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: 'An in-order traversal, node by node',
  },
  {
    kicker: '4.3', title: 'Binary search trees', sub: 'search and insert in O(h)',
    body: `
      <p class="lede">A <b>binary search tree</b> (BST) is a binary tree in which, for every node, every key in its left subtree is smaller and every key in its right subtree is larger. (Equal keys go to one fixed side, or are not allowed.)</p>
      ${pre(M.INSERT)}
      <p>Insertion runs the search, and puts the new key where the search fell off the tree, as a leaf. The figure inserts ${M.INS_KEYS.join(', ')} in that order. The last, ${M.INS_KEYS.at(-1)}, compares with ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} and becomes the left child of ${M.INS_PATHS.at(-1).at(-2)}.</p>
      <p>Search, insert, minimum (keep going left), maximum (keep going right) and successor all follow one path down, so each costs <b>O(h)</b> for a tree of height h. This tree has height ${M.height(M.INS_TREE)}.</p>
      <p>The shape depends on the order of insertion. The same keys inserted in a different order give a different tree, and inserted in sorted order they give a single path (4.5).</p>`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: 'Building a BST, one insert at a time',
  },
  {
    kicker: '4.4', title: 'Deleting from a BST', sub: 'three cases',
    body: `
      <p class="lede">Deleting a key must leave a valid BST. There are three cases, by how many children the node has:</p>
      <p><b>No children</b> (a leaf): remove it. <b>One child</b>: the child takes the node’s place under its parent.</p>
      <p><b>Two children</b>: replace the node’s key with its <b>successor</b>, the smallest key in its right subtree, found by going right once and then left as far as possible. The successor has no left child, so removing it from its old place is one of the easy cases.</p>
      <p>The figure deletes ${M.DEL_K}, the root, from ${list(M.DEL_KEYS)}. Its successor is ${M.DEL.succ}. ${M.DEL.succ} moves up to the root, and ${M.DEL.succ}’s right child takes ${M.DEL.succ}’s old place as the left child of ${M.DEL.succParent}. An in-order traversal still gives sorted order: ${M.inorder(M.DEL.T).join(', ')}.</p>
      <p>The predecessor (largest key in the left subtree) works equally well. Every case does O(h) work: one path down to find the node, and one to find its successor.</p>`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: 'Deleting a node with two children',
  },
  {
    kicker: '4.5', title: 'Balanced trees', sub: 'keeping the height logarithmic',
    body: `
      <p class="lede">A BST is only as fast as it is short. Insert ${M.SORTED.join(', ')} in sorted order and every key goes right: the tree is a path of height ${M.height(M.CHAIN)}, and search is Θ(n), a linked list. Inserted as 4, 2, 6, 1, 3, 5, 7, the same keys give height ${M.height(M.BALANCED)}.</p>
      <p>A <b>self-balancing</b> BST repairs its shape after every insert and delete, guaranteeing height <b>O(log n)</b>, so every operation is O(log n) in the worst case. Its tool is the <b>rotation</b>, which changes a parent–child pair while keeping in-order order:</p>
      ${pre(M.ROTATE)}
      <p>The figure inserts ${M.ROT_KEYS.join(', ')}, making a path; one left rotation at 10 lifts 20 to the root with 10 and 30 as children. Height drops from 2 to 1, and in-order is still 10, 20, 30.</p>
      <p><b>AVL trees</b> keep the heights of every node’s two subtrees within 1 of each other; their height is at most about 1.44 log₂(n + 2). <b>Red-black trees</b> color nodes and keep every root-to-leaf path within a factor of 2 of the others: height at most 2 log₂(n + 1). For a million keys those bounds are ${Math.floor(M.avlBound(1e6))} and ${Math.floor(M.rbBound(1e6))} levels. Java’s TreeMap and C++’s std::map are red-black trees. <b>B-trees</b>, with many keys per node, keep databases and file systems shallow on disk.</p>`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: 'A left rotation restores balance',
  },
  {
    kicker: '4.6', title: 'Binary heaps', sub: 'a complete tree stored in an array',
    body: `
      <p class="lede">A <b>min-heap</b> is a binary tree with two properties. <b>Shape:</b> it is complete, every level full except possibly the last, which fills from the left. <b>Order:</b> every parent is less than or equal to its children, so the minimum is at the root. (A max-heap reverses the order.)</p>
      <p>Completeness lets a heap live in a plain array with no pointers: the root at index 0, and the children of index i at <b>2i + 1</b> and <b>2i + 2</b>, its parent at <b>(i − 1) // 2</b>. The figure shows the heap ${list(M.HEAP)} both ways.</p>
      ${pre(M.PUSH_CODE)}
      <p>To <b>push</b>, append the new value at the end (the next free spot in the bottom level), then <b>sift it up</b>: swap with its parent while the parent is larger. Pushing ${M.HEAP_PUSH} takes ${M.PUSHED.swaps.length} swaps, all the way to the root, giving ${list(M.PUSHED.a)}.</p>
      <p>A complete tree of n nodes has height ⌊log₂ n⌋, so push is <b>O(log n)</b>. A heap is not sorted, only ordered along each path: 9 sits above 12 and 10, yet is larger than 3 and 4 in the other branch.</p>`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: 'Pushing onto a heap: sift up',
  },
  {
    kicker: '4.7', title: 'Priority queues', sub: 'pop the minimum, sift down',
    body: `
      <p class="lede">A <b>priority queue</b> holds items with priorities and always hands back the most urgent one first: push, and pop the minimum. A binary heap does both in O(log n), and peeking at the minimum in O(1).</p>
      ${pre(M.POP_CODE)}
      <p>To <b>pop</b>, take the root, move the last element into its place, and <b>sift it down</b>: swap with the smaller child while that child is smaller. From ${list(M.PUSHED.a)}, pop returns ${M.POPPED.top}; ${M.PUSHED.a.at(-1)} moves to the root and sinks ${M.POPPED.swaps.length} levels, leaving ${list(M.POPPED.a)}.</p>
      <p><b>Heapify.</b> Building a heap from n values by n pushes costs O(n log n), but sifting down every non-leaf from the last one back to the root costs only <b>O(n)</b>: most nodes are near the bottom and sink only a level or two. ${list(M.HEAPIFY_IN)} becomes ${list(M.HEAPIFIED.a)} in ${M.HEAPIFIED.swaps} swaps.</p>
      <p>Priority queues schedule processes, merge sorted files, and run Dijkstra’s and Prim’s algorithms (Chapter 6). Python’s heapq module is exactly this array-based min-heap. Popping every element in turn sorts them: <b>heapsort</b> (Chapter 5).</p>`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: 'Popping the minimum: sift down',
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `A BST of ${M.KEYS.length} keys. A search follows one path (red) from the root.`, facts: () => [['search for', M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: 'Nodes at each depth (red), then the leaves (blue), which have no children.', facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ['least possible height', M.minHeight(M.N_NODES)]] },
  trTree: { text: 'In-order: everything left of a node, then the node, then everything right of it.', facts: nowFacts('trav') },
  trOut: { text: 'The keys in the order they are visited: sorted, because the tree is a BST.', facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: 'Each new key (blue) follows the search path (red) and becomes a leaf where it falls off.', facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} has two children, so its successor ${M.DEL.succ} takes its place.`, facts: nowFacts('del') },
  blTree: { text: 'A left rotation: the right child rises, the old root becomes its left child, and in-order order is kept.', facts: nowFacts('balance') },
  hpTree: { text: 'The heap as a tree: every parent ≤ its children. A new key sifts up until its parent is smaller.', facts: nowFacts('heap') },
  hpArr: { text: 'The same heap as an array, level by level. Parent of i: (i − 1) // 2.', facts: () => [['before', list(M.HEAP)], ['after push', list(M.PUSHED.a)]] },
  pqTree: { text: 'Pop: the root leaves, the last element replaces it and sifts down past its smaller children.', facts: nowFacts('pq') },
  pqArr: { text: 'The array after the pop.', facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};

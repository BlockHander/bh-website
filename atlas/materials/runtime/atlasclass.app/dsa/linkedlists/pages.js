// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + ' → None';
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Lists, stacks and queues', sub: 'arrays, linked lists, and two disciplines',
    body: `
      <p class="lede">A <b>data structure</b> is a way of arranging data in memory so that some operations are cheap. The two basic arrangements of a sequence are the <b>array</b>, one contiguous block, and the <b>linked list</b>, separate nodes that each point to the next.</p>
      <p>The figure is a linked list, ${arrow(M.COVER_VALS)}. To insert ${M.COVER_NEW} after ${M.COVER_VALS[M.COVER_AFTER]}, make a node, point it at ${M.COVER_VALS[M.COVER_AFTER]}’s successor, then point ${M.COVER_VALS[M.COVER_AFTER]} at it:</p>
      ${pre(M.SPLICE)}
      <p>Two pointers change, however long the list: <b>O(1)</b>. The order of the two assignments matters: done the other way round, prev.next would already point at the new node and the rest of the list would be lost.</p>
      <p>The chapter compares the two arrangements (2.1–2.3), then builds two restricted sequences on them: the <b>stack</b> (2.4) and the <b>queue</b> (2.5), and ends with how to choose (2.6).</p>`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: 'Splicing a node into a linked list',
  },
  {
    kicker: '2.1', title: 'Arrays', sub: 'one block: fast to index, slow to insert into',
    body: `
      <p class="lede">An <b>array</b> stores its elements side by side in one block of memory. Element i is at address <b>base + i × size</b>, so reaching any index is one multiplication and one addition: <b>O(1) random access</b>.</p>
      <p>In the figure each value takes ${M.ADDR.size} bytes and the block starts at a hypothetical address ${M.ADDR.base}, so a[${M.ARR_AT}] is at ${M.addr(M.ARR_AT)} and a[${M.ARR.length - 1}] at ${M.addr(M.ARR.length - 1)}. Being contiguous also makes arrays fast in practice: neighbors share cache lines.</p>
      ${pre(M.INSERT)}
      <p>The price is insertion. To put ${M.ARR_V} at index ${M.ARR_AT}, every element from there to the end moves one slot right, last first so nothing is overwritten: ${M.ARR_RUN.moves} moves here, giving ${list(M.ARR_RUN.a)}. Inserting at index i of n elements moves n − i of them, so inserting or deleting near the front is <b>Θ(n)</b>. Appending at the end moves nothing.</p>
      <p>When the block is full, a <b>dynamic array</b> allocates a block twice the size and copies (1.7), which keeps append O(1) amortized.</p>`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: 'Inserting into an array shifts the rest',
  },
  {
    kicker: '2.2', title: 'Singly linked lists', sub: 'nodes and next pointers',
    body: `
      <p class="lede">A <b>singly linked list</b> is a chain of <b>nodes</b>. Each node holds a value and a <b>next</b> pointer to the following node; the last points to None. The list itself is just a pointer to the first node, the <b>head</b>.</p>
      ${pre(M.FIND)}
      <p>There is no address arithmetic: the only way to the k-th node is to follow k pointers from the head. Finding ${M.LL_FIND} in ${arrow(M.LL)} visits ${M.FIND_STEPS} nodes. Access by position, and search, are <b>Θ(n)</b> in the worst case.</p>
      ${pre(M.PUSH_FRONT)}
      <p>What a linked list does well is change shape. Pushing ${M.LL_PUSH} on the front creates one node and moves head: <b>O(1)</b>, with nothing shifted. Inserting after a node you already hold is O(1) too, as on this chapter’s first page. Each node costs memory for its pointer, and nodes scattered through memory are slower to walk than an array’s block.</p>`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: 'Walking a linked list, then pushing on the front',
  },
  {
    kicker: '2.3', title: 'Deleting, and doubly linked lists', sub: 'the node before is the one that changes',
    body: `
      <p class="lede">To delete a node from a singly linked list, change the <b>next</b> pointer of the node <b>before</b> it to skip over it.</p>
      ${pre(M.REMOVE)}
      <p>Removing ${M.DEL_V} from ${arrow(M.DEL)}: prev walks until prev.next holds ${M.DEL_V}, then prev.next = prev.next.next. Nothing points at the removed node any more, and Python’s garbage collector reclaims it. Deleting the head is a special case: the new head is head.next.</p>
      <p>Two refinements remove most special cases:</p>
      <p><b>Doubly linked lists.</b> Each node also has a <b>prev</b> pointer. Given a node, it can unlink itself in O(1): node.prev.next = node.next and node.next.prev = node.prev, with no walk to find the node before. A tail pointer makes appending O(1) as well. Python’s collections.deque and Java’s LinkedList are doubly linked.</p>
      <p><b>Sentinels.</b> A dummy node before the first real one (and, in a doubly linked list, after the last) means every real node has a neighbor on each side, so inserting or deleting at the ends needs no special code.</p>`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: 'Unlinking a node',
  },
  {
    kicker: '2.4', title: 'Stacks', sub: 'last in, first out',
    body: `
      <p class="lede">A <b>stack</b> allows changes at one end only, the <b>top</b>: <b>push</b> adds an element there and <b>pop</b> removes the most recently pushed one. Last in, first out (<b>LIFO</b>). Both are O(1) on a dynamic array (push and pop at the end) or on a linked list (at the head).</p>
      ${pre(M.MATCH)}
      <p>Checking brackets is a stack’s classic job: an opener must be closed by the matching closer, most recent first. For ${C(`"${M.BRACKETS}"`)} each opener is pushed and each closer pops its partner; the stack is never deeper than ${M.BAL.maxDepth} and ends empty, so it is balanced. ${C(`"${M.BRACKETS_BAD}"`)} fails: ${C(')')} arrives while ${C('[')} is on top.</p>
      <p>Stacks run every program: each function call pushes a <b>frame</b> holding its local variables and where to return, and returning pops it. That <b>call stack</b> is why recursion unwinds in reverse order. Undo histories and depth-first search (Chapter 6) are stacks too.</p>`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: 'A stack matching brackets',
  },
  {
    kicker: '2.5', title: 'Queues', sub: 'first in, first out, in a ring buffer',
    body: `
      <p class="lede">A <b>queue</b> adds at the back (<b>enqueue</b>) and removes from the front (<b>dequeue</b>): first in, first out (<b>FIFO</b>), like a line at a counter.</p>
      <p>On a plain array, dequeuing from index 0 would shift everything left: Θ(n). A <b>ring buffer</b> (circular array) instead keeps a <b>head</b> index and a size, and lets the indices wrap around with %:</p>
      ${pre(M.RING)}
      <p>The figure runs ${RING_DESC} on capacity ${M.RING_CAP}. The values leave in the order they came, ${M.RING_RUN.out.join(', ')}, and the enqueue of 6 wraps around to slot 0 while slots 4 and 5 are in use. Both operations are <b>O(1)</b>; when the buffer is full it can double, like a dynamic array.</p>
      <p>A linked list with head and tail pointers is also an O(1) queue. A <b>deque</b> (double-ended queue) allows both operations at both ends. Queues schedule print jobs and network packets, and drive breadth-first search (Chapter 6).</p>`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: 'A queue in a ring buffer',
  },
  {
    kicker: '2.6', title: 'Choosing a structure', sub: 'the operations decide',
    body: `
      <p class="lede">An <b>abstract data type</b> says what operations a structure offers (a list, a stack, a queue); a <b>data structure</b> says how they are carried out. The same ADT can be built on either arrangement, and the costs differ:</p>
      <table class="data"><tr><th>operation</th><th>dynamic array</th><th>linked list</th></tr>
        <tr><td>get the i-th element</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>search for a value</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>insert or delete at the front</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>insert or delete at the back</td><td>O(1) amortized</td><td>O(1) with a tail (delete needs doubly linked)</td></tr>
        <tr><td>insert or delete next to a node you hold</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>memory per element</td><td>the value (plus spare capacity)</td><td>the value and one or two pointers</td></tr></table>
      <p>The figure prepends 1 to ${M.PRE.length} to each. The array moves 0, 1, 2, … elements each time, ${M.preMoves(M.PRE.length)} in all (n(n − 1)/2 for n prepends: quadratic). The linked list moves none.</p>
      <p>In practice dynamic arrays win more often than the table suggests: their elements sit together in memory, which caches reward. Choose a linked list when the work is mostly splicing at known positions.</p>`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: 'Prepending: array against linked list',
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: 'A singly linked list: each paper node holds a value; each arrow is its next pointer. head (blue) points at the first.', facts: nowFacts('cover') },
  cvNew: { text: `The new node. It is pointed at its successor first, then its predecessor is pointed at it.`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ['pointers changed', 2]] },
  arBlock: { text: `An array: one block, element i at ${M.ADDR.base} + ${M.ADDR.size}·i. Inserting shifts every later element right.`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}, written into the hole once the shifting has made one.`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: 'cur (red) follows next pointers from head; walked nodes darken. No shortcut to the middle.', facts: nowFacts('walk') },
  wkNew: { text: 'push_front: the new node points at the old head, and head moves to it.', facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev stops at the node before ${M.DEL_V}; its next pointer is moved past it.`, facts: nowFacts('del') },
  skStr: { text: 'The string, read one character at a time (red); read characters darken.', facts: nowFacts('stack') },
  skStack: { text: 'The stack of unmatched openers. A closer must match the top, or the string is unbalanced.', facts: () => [['max depth', M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : 'not balanced'], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : 'not balanced']] },
  rgBuf: { text: 'A ring buffer: head is the front of the queue, tail the next free slot; both wrap from the last slot to 0.', facts: nowFacts('ring') },
  chArr: { text: 'Prepending to an array shifts every element right each time.', facts: () => [['moves for 5 prepends', M.preMoves(M.PRE.length)]] },
  chList: { text: 'Prepending to a linked list adds a node and one pointer; nothing moves.', facts: () => [['moves', 0]] },
};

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
    kicker: "第4章", title: "木とヒープ", sub: "データを順序づけて保つ階層",
    body: `
      <p class="lede"><b>二分探索木</b>はキーを順序どおりに保つので、探索は二分探索のようになります。各ノードで、探しているキーはそこにあるか、それより小さい（左へ進む）か、大きい（右へ進む）かのどれかです。</p>
      ${pre(M.SEARCH)}
      <p>図には ${list(M.KEYS)} が入っています。${M.FIND_K} を探すと、${M.FIND.path.join(', ')} と比べ、キー ${M.KEYS.length} 個の木で比較は ${M.FIND.path.length} 回です。探索のコストは、根から葉までの1本の経路の長さ、つまり木の<b>高さ</b>で、大きさではありません。</p>
      <p>ハッシュ表と違って、探索木は順序についての問いにも答えられます。最小のキー、x の次のキー、a から b のあいだのすべてのキーなどです。</p>
      <p>この章では、木の用語（4.1）とその走査（4.2）、二分探索木（4.3〜4.4）、それを平衡に保つこと（4.5）、そして別の仕事のための別の木、優先度付きキューの背後にある<b>ヒープ</b>（4.6〜4.7）を扱います。</p>`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "二分探索木を探索する",
  },
  {
    kicker: '4.1', title: "木々", sub: "根、子、葉、深さ、高さ",
    body: `
      <p class="lede"><b>木</b>は、辺でつながれた<b>ノード</b>の集まりで、1つのノード、つまり<b>根</b>が一番上にあり、根から各ノードへの経路がちょうど1本あります。<b>二分木</b>では、どのノードにも<b>子</b>が最大2つ、左と右にあります。</p>
      <p>子のないノードは<b>葉</b>です。図では ${M.LEAVES.join(', ')} です。ノードの<b>深さ</b>は、根からそこまでの辺の数です（根の深さは 0）。木の<b>高さ</b>は最大の深さで、ここでは ${M.H} です。ノードとその子孫は<b>部分木</b>をなします。</p>
      <p>深さ d には最大 2<sup>d</sup> 個のノードが入るので、高さ h の二分木には最大 2<sup>h+1</sup> − 1 個のノードがあり、n 個のノードの二分木の高さは、少なくとも ⌊log₂ n⌋ です。この ${M.N_NODES} 個のキーでは、その最小値は ${M.minHeight(M.N_NODES)} で、この木は ${M.H} に達します。もう一方の極端では、木は1本の経路になることがあり、高さは n − 1 です。</p>
      <p>木は、あらゆる階層をモデル化します。ディスク上のフォルダ、ウェブページの HTML、(2 + 3) × 4 のような式、会社の組織図などです。コードでは、ノードは、キーと2つの子ポインタを持つオブジェクトで、連結リストのノードがポインタを1つ持つのとちょうど同じです。</p>`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "深さごとに、そして葉",
  },
  {
    kicker: '4.2', title: "走査", sub: "すべてのノードを1回ずつ訪れる",
    body: `
      <p class="lede"><b>走査</b>は、木のすべてのノードを1回ずつ訪れます。3つの深さ優先の順序は、ノードを、その部分木に対していつ訪れるかだけが違います。</p>
      <table class="data"><tr><th>順序</th><th>規則</th><th>図の木では</th></tr>
        <tr><td>行きがけ順</td><td>ノード、左、右</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>通りがけ順</td><td>左、ノード、右</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>帰りがけ順</td><td>左、右、ノード</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>レベル順</td><td>深さ 0、次に 1、次に 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>図は通りがけ順の走査を実行します。二分探索木では、キーが<b>整列した順序</b>で並びます。ノードの左側にあるものはすべてそれより小さく、先に訪れられるからです。各ノードは1回ずつ訪れられ、各呼び出しは、2つの再帰呼び出しのほかには一定の仕事しかしないので、どの走査も <b>Θ(n)</b> です。</p>
      <p>行きがけ順は木をコピーします（親が子より先）。帰りがけ順は木を削除し、また式の木を評価します（子が親より先）。レベル順は、再帰の代わりにキューを使います。木に対する幅優先探索（第6章）です。</p>`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "通りがけ順の走査、ノードごと",
  },
  {
    kicker: '4.3', title: "二分探索木", sub: "O(h) での探索と挿入",
    body: `
      <p class="lede"><b>二分探索木</b>（BST）は、どのノードでも、左の部分木のキーがすべてそれより小さく、右の部分木のキーがすべてそれより大きい二分木です。（等しいキーは、決まった一方の側に置くか、許しません。）</p>
      ${pre(M.INSERT)}
      <p>挿入は探索を行い、探索が木から外れたところに、新しいキーを葉として置きます。図は ${M.INS_KEYS.join(', ')} をその順に挿入します。最後の ${M.INS_KEYS.at(-1)} は ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} と比べられ、${M.INS_PATHS.at(-1).at(-2)} の左の子になります。</p>
      <p>探索、挿入、最小値（左へ進み続ける）、最大値（右へ進み続ける）、後続ノードは、どれも1本の経路を下るので、高さ h の木ではそれぞれ <b>O(h)</b> のコストです。この木の高さは ${M.height(M.INS_TREE)} です。</p>
      <p>形は、挿入の順序によって決まります。同じキーを別の順序で挿入すれば別の木になり、整列した順序で挿入すると1本の経路になります（4.5）。</p>`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "BST を、1回の挿入ずつつくる",
  },
  {
    kicker: '4.4', title: "BST からの削除", sub: "3つの場合",
    body: `
      <p class="lede">キーを削除しても、有効な BST が残らなければなりません。ノードの子の数によって、3つの場合があります。</p>
      <p><b>子がない</b>（葉）：取り除きます。<b>子が1つ</b>：その子が、親の下でそのノードの場所に入ります。</p>
      <p><b>子が2つ</b>：ノードのキーを、その<b>後続ノード</b>、つまり右の部分木で最小のキーに置き換えます。それは、右へ1回進み、そのあと行けるところまで左へ進むと見つかります。後続ノードには左の子がないので、元の場所から取り除くのは、易しい場合のどれかです。</p>
      <p>図は、${list(M.DEL_KEYS)} から根の ${M.DEL_K} を削除します。その後続ノードは ${M.DEL.succ} です。${M.DEL.succ} が根へ上がり、${M.DEL.succ} の右の子が、${M.DEL.succ} のもとの場所に、${M.DEL.succParent} の左の子として入ります。通りがけ順の走査は、いまでも整列した順序になります。${M.inorder(M.DEL.T).join(', ')}。</p>
      <p>先行ノード（左の部分木で最大のキー）でも同じようにうまくいきます。どの場合も O(h) の仕事です。ノードを見つけるための下りが1本と、その後続ノードを見つけるための下りが1本です。</p>`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "子が2つあるノードの削除",
  },
  {
    kicker: '4.5', title: "平衡木", sub: "高さを対数に保つ",
    body: `
      <p class="lede">BST は、低いぶんだけ速くなります。${M.SORTED.join(', ')} を整列した順序で挿入すると、キーはすべて右へ行きます。木は高さ ${M.height(M.CHAIN)} の1本の経路で、探索は Θ(n)、つまり連結リストです。4, 2, 6, 1, 3, 5, 7 の順に挿入すると、同じキーで高さは ${M.height(M.BALANCED)} になります。</p>
      <p><b>自己平衡</b> BST は、挿入や削除のたびに形を修復して、高さ <b>O(log n)</b> を保証するので、どの操作も最悪の場合で O(log n) です。その道具は<b>回転</b>で、通りがけ順を保ったまま、親子の組を変えます。</p>
      ${pre(M.ROTATE)}
      <p>図は ${M.ROT_KEYS.join(', ')} を挿入して経路をつくります。10 での左回転が1回で、20 が根に上がり、10 と 30 が子になります。高さは 2 から 1 に下がり、通りがけ順は依然として 10, 20, 30 です。</p>
      <p><b>AVL 木</b>は、どのノードの2つの部分木の高さも、互いに 1 以内に保ちます。その高さは最大でおよそ 1.44 log₂(n + 2) です。<b>赤黒木</b>は、ノードに色を付けて、根から葉へのどの経路も、ほかの経路の2倍以内に保ちます。高さは最大で 2 log₂(n + 1) です。百万個のキーでは、その上限はそれぞれ ${Math.floor(M.avlBound(1e6))} レベルと ${Math.floor(M.rbBound(1e6))} レベルです。Java の TreeMap と C++ の std::map は、赤黒木です。<b>B木</b>は、1つのノードに多くのキーを持たせ、データベースやファイルシステムを、ディスク上で浅く保ちます。</p>`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "左回転が平衡を回復する",
  },
  {
    kicker: '4.6', title: "二分ヒープ", sub: "配列に格納された完全二分木",
    body: `
      <p class="lede"><b>最小ヒープ</b>は、2つの性質を持つ二分木です。<b>形：</b>完全で、最後のレベルを除くどのレベルも満杯であり、最後のレベルは左から埋まります。<b>順序：</b>どの親も子以下なので、最小値は根にあります。（最大ヒープは順序が逆です。）</p>
      <p>完全であることで、ヒープはポインタなしの単なる配列に収まります。根は添字 0、添字 i の子は <b>2i + 1</b> と <b>2i + 2</b>、その親は <b>(i − 1) // 2</b> にあります。図は、ヒープ ${list(M.HEAP)} を両方の形で示します。</p>
      ${pre(M.PUSH_CODE)}
      <p><b>プッシュ</b>するには、新しい値を末尾（最下位のレベルの次の空き）に追加し、そのあと<b>上へ浮かせます</b>。親のほうが大きいあいだ、親と入れ替えます。${M.HEAP_PUSH} をプッシュすると、根まで入れ替えが ${M.PUSHED.swaps.length} 回で、${list(M.PUSHED.a)} になります。</p>
      <p>n 個のノードの完全木の高さは ⌊log₂ n⌋ なので、プッシュは <b>O(log n)</b> です。ヒープは整列されておらず、各経路に沿って順序づけられているだけです。9 は 12 と 10 の上にありますが、別の枝の 3 と 4 よりは大きいです。</p>`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "ヒープへのプッシュ：上へ浮かせる",
  },
  {
    kicker: '4.7', title: "優先度付きキュー", sub: "最小値をポップし、下へ沈める",
    body: `
      <p class="lede"><b>優先度付きキュー</b>は、優先度つきの項目を持ち、いつも最も緊急のものを最初に返します。プッシュと、最小値のポップです。二分ヒープは、どちらも O(log n) で行い、最小値の参照は O(1) で行います。</p>
      ${pre(M.POP_CODE)}
      <p><b>ポップ</b>するには、根を取り、最後の要素をその場所に移し、<b>下へ沈めます</b>。小さいほうの子が自分より小さいあいだ、その子と入れ替えます。${list(M.PUSHED.a)} からポップすると ${M.POPPED.top} を返し、${M.PUSHED.a.at(-1)} が根へ移って ${M.POPPED.swaps.length} レベル沈み、${list(M.POPPED.a)} が残ります。</p>
      <p><b>ヒープ化。</b>n 個の値から、n 回のプッシュでヒープをつくるとコストは O(n log n) ですが、最後の葉でないノードから根へ戻りながら、すべてを下へ沈めると、わずか <b>O(n)</b> で済みます。ほとんどのノードは底に近く、1〜2レベルしか沈まないからです。${list(M.HEAPIFY_IN)} は、${M.HEAPIFIED.swaps} 回の入れ替えで ${list(M.HEAPIFIED.a)} になります。</p>
      <p>優先度付きキューは、プロセスのスケジュール、整列済みファイルの併合、ダイクストラ法とプリム法（第6章）の実行に使われます。Python の heapq モジュールは、まさにこの配列による最小ヒープです。要素を順にすべてポップすると整列されます。<b>ヒープソート</b>（第5章）です。</p>`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "最小値のポップ：下へ沈める",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `キー ${M.KEYS.length} 個の BST。探索は、根から1本の経路（赤）をたどります。`, facts: () => [["探す対象", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "各深さのノード（赤）、そして子のない葉（青）。", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["可能な最小の高さ", M.minHeight(M.N_NODES)]] },
  trTree: { text: "通りがけ順：ノードの左側のすべて、次にそのノード、次にその右側のすべて。", facts: nowFacts('trav') },
  trOut: { text: "訪れた順のキー：木が BST なので、整列されている。", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "新しいキー（青）は探索経路（赤）をたどり、木から外れたところで葉になります。", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} は子が2つあるので、その後続ノード ${M.DEL.succ} が場所に入ります。`, facts: nowFacts('del') },
  blTree: { text: "左回転：右の子が上がり、古い根はその左の子になり、通りがけ順は保たれます。", facts: nowFacts('balance') },
  hpTree: { text: "木としてのヒープ：どの親も子以下。新しいキーは、親が自分より小さくなるまで上へ浮かびます。", facts: nowFacts('heap') },
  hpArr: { text: "同じヒープを配列で、レベルごとに。i の親：(i − 1) // 2。", facts: () => [['before', list(M.HEAP)], ["プッシュのあと", list(M.PUSHED.a)]] },
  pqTree: { text: "ポップ：根が出ていき、最後の要素がその場所に入り、小さいほうの子を超えて下へ沈みます。", facts: nowFacts('pq') },
  pqArr: { text: "ポップのあとの配列。", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};

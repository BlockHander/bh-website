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
    kicker: "第2章", title: "リスト、スタック、キュー", sub: "配列、連結リスト、そして2つの規律",
    body: `
      <p class="lede"><b>データ構造</b>とは、いくつかの操作が安く済むように、メモリ上にデータを並べる方法です。列の基本的な並べ方は2つあります。連続した1つのブロックである<b>配列</b>と、それぞれが次を指す別々のノードの<b>連結リスト</b>です。</p>
      <p>図は連結リスト ${arrow(M.COVER_VALS)} です。${M.COVER_VALS[M.COVER_AFTER]} のあとに ${M.COVER_NEW} を挿入するには、ノードをつくり、それを ${M.COVER_VALS[M.COVER_AFTER]} の後続に向け、次に ${M.COVER_VALS[M.COVER_AFTER]} をそれに向けます。</p>
      ${pre(M.SPLICE)}
      <p>リストがどれだけ長くても、変わるポインタは2本で、<b>O(1)</b> です。2つの代入の順序は大切です。逆にすると、prev.next がすでに新しいノードを指してしまい、リストの残りが失われます。</p>
      <p>この章では、2つの並べ方を比べ（2.1〜2.3）、その上に2つの制限された列、<b>スタック</b>（2.4）と<b>キュー</b>（2.5）をつくり、最後にどれを選ぶか（2.6）を学びます。</p>`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "連結リストにノードを差し込む",
  },
  {
    kicker: '2.1', title: "配列", sub: "1つのブロック：添字アクセスは速く、挿入は遅い",
    body: `
      <p class="lede"><b>配列</b>は、要素を1つのメモリブロックの中に並べて格納します。要素 i は、アドレス <b>base + i × size</b> にあるので、どの添字にも、掛け算1回と足し算1回で届きます。<b>O(1) のランダムアクセス</b>です。</p>
      <p>図では、各値が ${M.ADDR.size} バイトを使い、ブロックは仮のアドレス ${M.ADDR.base} から始まるので、a[${M.ARR_AT}] は ${M.addr(M.ARR_AT)}、a[${M.ARR.length - 1}] は ${M.addr(M.ARR.length - 1)} にあります。連続していることは、実際にも配列を速くします。隣り合う要素は、キャッシュラインを共有するからです。</p>
      ${pre(M.INSERT)}
      <p>代償は挿入です。${M.ARR_V} を添字 ${M.ARR_AT} に入れるには、そこから末尾までのすべての要素を1スロット右へ動かします。何も上書きされないように、最後のものから動かします。ここでは移動が ${M.ARR_RUN.moves} 回で、${list(M.ARR_RUN.a)} になります。n 個の要素の添字 i に挿入すると、n − i 個が動くので、先頭の近くへの挿入や削除は <b>Θ(n)</b> です。末尾への追加では何も動きません。</p>
      <p>ブロックがいっぱいになると、<b>動的配列</b>は2倍の大きさのブロックを確保してコピーするので（1.7）、追加は償却 O(1) に保たれます。</p>`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "配列への挿入は、残りをずらす",
  },
  {
    kicker: '2.2', title: "単方向連結リスト", sub: "ノードと next ポインタ",
    body: `
      <p class="lede"><b>単方向連結リスト</b>は、<b>ノード</b>の鎖です。各ノードは値と、次のノードへの <b>next</b> ポインタを持ち、最後のものは None を指します。リスト自体は、最初のノードである<b>先頭</b>（head）へのポインタにすぎません。</p>
      ${pre(M.FIND)}
      <p>アドレスの計算はありません。k 番目のノードへ行く唯一の方法は、先頭から k 本のポインタをたどることです。${arrow(M.LL)} から ${M.LL_FIND} を見つけるには、ノードを ${M.FIND_STEPS} 個訪れます。位置によるアクセスと探索は、最悪の場合 <b>Θ(n)</b> です。</p>
      ${pre(M.PUSH_FRONT)}
      <p>連結リストが得意なのは、形を変えることです。${M.LL_PUSH} を先頭にプッシュするには、ノードを1つつくって head を動かすだけで、<b>O(1)</b> で、何もずれません。すでに手元にあるノードのあとへの挿入も、この章の最初のページのように O(1) です。各ノードはポインタの分のメモリを使い、メモリ内に散らばったノードをたどるのは、配列のブロックよりも遅くなります。</p>`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "連結リストをたどり、そして先頭にプッシュする",
  },
  {
    kicker: '2.3', title: "削除と、双方向連結リスト", sub: "変わるのは、1つ前のノード",
    body: `
      <p class="lede">単方向連結リストからノードを削除するには、その<b>1つ前</b>のノードの <b>next</b> ポインタを、そのノードを飛ばすように変えます。</p>
      ${pre(M.REMOVE)}
      <p>${arrow(M.DEL)} から ${M.DEL_V} を取り除きます。prev は、prev.next が ${M.DEL_V} を持つところまで進み、そのあと prev.next = prev.next.next とします。取り除かれたノードを指すものはもうなく、Python のガベージコレクタが回収します。先頭の削除は特別な場合で、新しい先頭は head.next です。</p>
      <p>2つの工夫で、特別な場合のほとんどがなくなります。</p>
      <p><b>双方向連結リスト。</b>各ノードは <b>prev</b> ポインタも持ちます。ノードが与えられれば、自分自身を O(1) で外せます。node.prev.next = node.next と node.next.prev = node.prev で、1つ前のノードを探してたどる必要はありません。末尾ポインタがあれば、追加も O(1) になります。Python の collections.deque と Java の LinkedList は、双方向連結リストです。</p>
      <p><b>番兵。</b>最初の本物のノードの前（双方向連結リストでは、最後のあとにも）にダミーのノードを置くと、どの本物のノードも両側に隣があるので、両端での挿入や削除に特別なコードが要りません。</p>`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "ノードのリンクを外す",
  },
  {
    kicker: '2.4', title: "スタック", sub: "後入れ先出し",
    body: `
      <p class="lede"><b>スタック</b>は、一方の端、つまり<b>トップ</b>でだけ変更を許します。<b>プッシュ</b>はそこに要素を追加し、<b>ポップ</b>は最も新しくプッシュされたものを取り除きます。後入れ先出し（<b>LIFO</b>）です。どちらも、動的配列（末尾でのプッシュとポップ）でも、連結リスト（先頭で）でも O(1) です。</p>
      ${pre(M.MATCH)}
      <p>かっこの照合は、スタックの古典的な仕事です。開きかっこは、対応する閉じかっこで閉じなければならず、最も新しいものからです。${C(`"${M.BRACKETS}"`)} では、開きかっこはそれぞれプッシュされ、閉じかっこはそれぞれ相手をポップします。スタックは ${M.BAL.maxDepth} より深くならず、最後は空になるので、対応がとれています。${C(`"${M.BRACKETS_BAD}"`)} は失敗します。${C('[')} がトップにあるときに ${C(')')} が来るからです。</p>
      <p>スタックは、あらゆるプログラムを動かしています。関数を呼ぶたびに、ローカル変数と戻り先を持つ<b>フレーム</b>がプッシュされ、戻るとポップされます。この<b>コールスタック</b>のために、再帰は逆の順序でほどけていきます。元に戻す履歴や深さ優先探索（第6章）も、スタックです。</p>`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "かっこを照合するスタック",
  },
  {
    kicker: '2.5', title: "キュー", sub: "先入れ先出し、リングバッファで",
    body: `
      <p class="lede"><b>キュー</b>は、後ろに追加し（<b>エンキュー</b>）、前から取り除きます（<b>デキュー</b>）。先入れ先出し（<b>FIFO</b>）で、窓口の行列のようなものです。</p>
      <p>ふつうの配列では、添字 0 からデキューすると、すべてを左へずらすことになり、Θ(n) です。<b>リングバッファ</b>（循環配列）は、代わりに<b>先頭</b>の添字とサイズを保ち、添字を % で回り込ませます。</p>
      ${pre(M.RING)}
      <p>図は、容量 ${M.RING_CAP} で ${RING_DESC} を実行します。値は入った順に出ていき、${M.RING_RUN.out.join(', ')} です。6 のエンキューは、スロット 4 と 5 が使われているあいだにスロット 0 へ回り込みます。どちらの操作も <b>O(1)</b> で、バッファがいっぱいになったら、動的配列のように倍にできます。</p>
      <p>先頭と末尾のポインタを持つ連結リストも、O(1) のキューです。<b>デック</b>（両端キュー）は、両端での両方の操作を許します。キューは、印刷ジョブやネットワークのパケットのスケジュールに使われ、幅優先探索（第6章）を動かします。</p>`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "リングバッファのキュー",
  },
  {
    kicker: '2.6', title: "構造を選ぶ", sub: "操作が決める",
    body: `
      <p class="lede"><b>抽象データ型</b>は、構造がどんな操作を提供するか（リスト、スタック、キュー）を述べ、<b>データ構造</b>は、それをどう実現するかを述べます。同じ ADT を、どちらの並べ方の上にも築けますが、コストは違います。</p>
      <table class="data"><tr><th>操作</th><th>動的配列</th><th>連結リスト</th></tr>
        <tr><td>i 番目の要素を取得</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>値を探索</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>先頭での挿入または削除</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>末尾での挿入または削除</td><td>償却 O(1)</td><td>末尾ポインタがあれば O(1)（削除には双方向が必要）</td></tr>
        <tr><td>手元にあるノードの隣での挿入または削除</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>要素あたりのメモリ</td><td>値（と余分な容量）</td><td>値と1本か2本のポインタ</td></tr></table>
      <p>図は、それぞれに 1 から ${M.PRE.length} を先頭に追加します。配列は毎回 0, 1, 2, … 個の要素を動かし、合計で ${M.preMoves(M.PRE.length)} 回です（n 回の先頭追加で n(n − 1)/2 回：2次）。連結リストは何も動かしません。</p>
      <p>実際には、動的配列は表が示すよりも勝つことが多いです。要素がメモリ上でまとまっていて、キャッシュが報われるからです。連結リストを選ぶのは、仕事の大半が、わかっている位置への差し込みのときです。</p>`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "先頭への追加：配列と連結リストの比較",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "単方向連結リスト：紙のノードはそれぞれ値を持ち、各矢印は next ポインタです。head（青）が最初のノードを指します。", facts: nowFacts('cover') },
  cvNew: { text: `新しいノード。まず後続に向けられ、次にその前のノードがこれに向けられます。`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["変わったポインタ", 2]] },
  arBlock: { text: `配列：1つのブロックで、要素 i は ${M.ADDR.base} + ${M.ADDR.size}·i にあります。挿入すると、あとの要素がすべて右へずれます。`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}：ずらして空いた場所に、1回だけ書き込まれます。`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur（赤）は head から next ポインタをたどり、通ったノードは暗くなります。真ん中への近道はありません。", facts: nowFacts('walk') },
  wkNew: { text: "push_front：新しいノードが古い head を指し、head がそれに移ります。", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev は ${M.DEL_V} の1つ前のノードで止まり、その next ポインタが、そのノードを飛び越すように動かされます。`, facts: nowFacts('del') },
  skStr: { text: "文字列を1文字ずつ読む（赤）。読んだ文字は暗くなります。", facts: nowFacts('stack') },
  skStack: { text: "対応がまだの開きかっこのスタック。閉じかっこはトップと対応しなければならず、そうでなければ文字列は対応がとれていません。", facts: () => [["最大の深さ", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "対応がとれていない"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "対応がとれていない"]] },
  rgBuf: { text: "リングバッファ：head はキューの先頭、tail は次の空きスロットで、どちらも最後のスロットから 0 へ回り込みます。", facts: nowFacts('ring') },
  chArr: { text: "配列への先頭追加は、毎回すべての要素を右へずらします。", facts: () => [["5回の先頭追加での移動", M.preMoves(M.PRE.length)]] },
  chList: { text: "連結リストへの先頭追加は、ノード1つとポインタ1本を加えるだけで、何も動きません。", facts: () => [['moves', 0]] },
};

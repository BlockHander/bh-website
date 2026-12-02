// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "第7章", title: "探索、整列、効率", sub: "プログラムの仕事量",
    body: `
      <p class="lede"><b>アルゴリズム</b>とは、問題を解くための手順である。同じ問題を解く方法は多く、その中には仕事量がずっと少ないものもある。最も単純な探索は、要素を順に 1 つずつ調べる<b>線形探索</b>だ。</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>1 回目の呼び出しは、3 つの要素を調べたところでインデックス ${linHit} に 9 を見つける。2 回目はすべての要素を調べても 5 が見つからず、${linMiss} を返す。<i>n</i> 個の要素のリストでは、線形探索は最大 <i>n</i> 回調べる。リストが 2 倍になれば、最悪の場合の回数も 2 倍になる。</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> や <code>index</code> は、線形探索を代わりにやってくれる。この章では、仕事量が <i>n</i> に応じてどう増えるか、そしてどうすれば減らせるかを考える。</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "要素を順に調べる",
  },
  {
    kicker: '7.1', title: "二分探索", sub: "整列済みのリストを半分に絞る",
    body: `
      <p class="lede">リストが<b>整列済み</b>なら、真ん中の要素を見て、リストの半分を一度に除外できる。これを繰り返すのが<b>二分探索</b>である。</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> と <code>hi</code> は、まだ候補に残っている範囲を示す。真ん中の要素 ${code(`nums[${M.PROBES[0].mid}]`)} は ${M.PROBES[0].v} で、${M.TARGET} より小さい。したがって ${M.TARGET} はその右側にしかありえず、<code>lo</code> がそれを越えて進む。次の探査 ${M.PROBES[1].v} もまだ小さい。3 回目でインデックス ${M.FOUND} に ${M.TARGET} が見つかる。${M.NUMS.length} 個の要素に対して探査は ${M.PROBES.length} 回だ。</p>
      <p>探査のたびに範囲が半分になるので、<i>n</i> 個の要素なら探査はせいぜい log₂ <i>n</i> 回ほどで済む。${fmt(G[1].n)} 個なら ${G[1].bin} 回、百万個なら ${big.bin} 回だ。線形探索では百万回調べるかもしれない。代償は、リストを整列済みに保つことである。</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>Python の <code>bisect</code> モジュールがこれを代わりにやってくれる。<code>bisect_left</code> は、値がある位置、または入れるべき位置を返す（13 なら ${bs[1]}）。</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "探査のたびに半分が除外される",
  },
  {
    kicker: '7.2', title: "選択ソート", sub: "最小の要素を見つけて、次の位置に置く",
    body: `
      <p class="lede"><b>選択ソート</b>は、最小の要素を見つけて先頭に交換し、次に、残りの中の最小を 2 番目に置き、これを繰り返す。</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>図は各値を棒で描く。パス 1 のあと、最小の ${sel[1].xs[0]} が先頭にある。パスごとに、青い棒がもう 1 本ずつ最終位置に入り、動いたばかりの棒は赤くなる。パス 2 では何も動かない。${sel[2].xs[1]} がすでに 2 番目にあったからだ。</p>
      <p>パス 1 は ${sel[0].xs.length - 1} 組を比べ、パス 2 はそれより 1 組少なく、これが続く。順序にかかわらず、比較は全部で <i>n</i>(<i>n</i> − 1)/2 回になる。${sel[0].xs.length} 個の要素では ${sel[0].xs.length * (sel[0].xs.length - 1) / 2} 回、1,000 個の要素では ${fmt(G[2].pairs)} 回だ。仕事量は <i>n</i>² に応じて増える。</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "残りの中の最小、パスごとに",
  },
  {
    kicker: '7.3', title: "挿入ソート", sub: "各要素を所定の位置へ滑り込ませる",
    body: `
      <p class="lede"><b>挿入ソート</b>は、リストの前のほうを整列済みに保つ。パスごとに次の要素を取り、それより大きい要素を越えて左へ滑らせ、それらの間の正しい位置に入れる。</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>パス <i>k</i> のあと、最初の <i>k</i> + 1 個の要素（青）は、それらの間では順序どおりに並んでいる。ただし、あとの要素がそれらの間に入ることもある。パス 3 は、1 を先頭まで滑らせる。パス 2 では何も動かない。8 は、前にあるすべての要素より大きいからだ。</p>
      <p>ほぼ整列済みのリストでは、各要素が少し滑るだけなので、挿入ソートは速く、<i>n</i> ステップに近くなる。逆順のリストでは、すべての要素が端まで滑るので、選択ソートと同じく、約 <i>n</i>²/2 ステップになる。</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "所定の位置へ滑り込ませた各要素",
  },
  {
    kicker: '7.4', title: "マージソート", sub: "分割し、ソートし、併合する",
    body: `
      <p class="lede"><b>マージソート</b>は再帰的である（3.6 ページ）。リストを半分に分け、それぞれの半分を整列し、整列済みの 2 つの半分を、小さいほうの先頭要素を繰り返し取り出して<b>併合</b>する。</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>要素が 2 個未満の部分は、すでに整列済みである。これが基底ケースだ。図は、呼び出しが戻るにつれて各併合を示す。最初は 2 個ずつの組（<code>xs[0:2]</code>、<code>xs[2:4]</code>）、次に左の半分 <code>xs[0:4]</code>、次に右の半分、最後にリスト全体である。いま併合したばかりの部分は青い。</p>
      <p>${mer[0].xs.length} 個の要素を半分にしていくと、log₂ ${mer[0].xs.length} = 3 段階で 1 個ずつになり、各段階の併合は合わせて <i>n</i> 個の要素すべてに触れる。したがってマージソートは約 <i>n</i> log₂ <i>n</i> ステップかかる。百万個の要素なら約 20百万、選択ソートでは兆の半分ほどである。</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "併合された、整列済みの半分",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "仕事量が n に応じてどう増えるか",
    body: `
      <p class="lede"><b>ビッグオー記法</b>は、入力が大きくなるにつれてアルゴリズムのステップ数がどう増えるかを、定数倍を無視して表す。線形探索は O(<i>n</i>)、二分探索は O(log <i>n</i>)、選択ソートは O(<i>n</i>²)、マージソートは O(<i>n</i> log <i>n</i>) である。</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "線形探索", "二分探索", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>図は、小さな <i>n</i> に対する曲線を描く。<i>n</i>²（赤）は、すぐにほかを引き離す。表は、それがなぜ重要かを示している。百万個の要素では、二分探索は ${big.bin} 回の探査で済み、<i>n</i>² の整列は約 ${fmt(big.pairs)} 回の比較が必要になる。1 秒に 10 億の単純なステップを行うとして、それは約 8 分で、<i>n</i> log <i>n</i> なら 1 秒にも満たない。</p>
      <p>ビッグオーは、ふつう<b>最悪の場合</b>を指す。速いコンピュータは速度を定数倍にするだけだが、よりよいアルゴリズムは曲線そのものを変える。</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "ステップを数える", sub: "コードからビッグオーを読み取る",
    body: `
      <p class="lede">単純なコードのビッグオーは、ループから読み取れる。要素 <i>n</i> 個に対するループが 1 つなら O(<i>n</i>) である。要素に対するループの中にループがあれば、O(<i>n</i>²) である。</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>これは、<i>n</i> 個の要素の組の数を数える。各 <code>i</code> について、内側のループは、その後ろにある要素を回る。<i>n</i> = 4 なら 3 + 2 + 1 = ${pc} で、<i>n</i>(<i>n</i> − 1)/2 = ${pf} と一致する。単純な重複チェックのように、すべての組を比べるのは O(<i>n</i>²) である。</p>
      <p>隠れたループに注意する。<code>x in a_list</code>、<code>a_list.index(x)</code>、<code>a_list.remove(x)</code> はそれぞれ、リストを走査するので、ループの中に置くと O(<i>n</i>²) になる。<code>x in a_set</code> と辞書の探索は、どの大きさでもほぼ同じ時間で済む（第 5 章）ので、先にリストを集合にすると、たいてい解決する。</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "ループの中のループ",
  },
  {
    kicker: '7.7', title: "実際の整列", sub: "sorted、sort、key",
    body: `
      <p class="lede">実際のプログラムでは、Python 自身の整列を使う。<code>sorted(xs)</code> は整列した新しいリストを返し、<code>xs.sort()</code> はその場で整列する。これは<b>Timsort</b>で、マージソートと挿入ソートを組み合わせたものだ。最悪でも O(<i>n</i> log <i>n</i>) で、すでに一部が整っているリストでは速い。</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> は、単語そのものではなく、各単語の長さで整列する。<code>min</code> と <code>max</code> も key を受け取る。</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>Python の整列は<b>安定</b>である。キーが等しい要素は、元の順序を保つ。“pear” は “kiwi” の前に残る（どちらも 4 文字）。また (“b”, 2) は (“a”, 2) の前に残る。<code>lambda p: p[1]</code> は、各組の 2 番目の要素を返す 1 行の関数である。<code>reverse=True</code> は、大きいものから順に整列する。</p>
      <p>整列を自分で書くのは、その仕組みを理解するためである。実際には、組み込みのもののほうが速く、すでにテストされている。</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "長さで、安定に整列",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `インデックス ${S.done[0]} から ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `${M.TARGET} を探している整列済みのリスト。lo から hi の外にある要素は除外される（低くなる）。探査している要素 mid は赤い。`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid}（${ba(s).P.v} を保持）`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "棒で表したリスト。パスごとに、残りの中で最小の要素が次の位置に交換される（青：最終位置）。"),
  insertionBars: sortPlate('insertion', "棒で表したリスト。パスごとに、次の要素が、整列済みの前の部分の中の位置へ左に滑り込む（青）。"),
  mergeBars: sortPlate('merge', "棒で表したリスト。併合ごとに、隣り合う整列済みの 2 つの部分が、整列済みの 1 つの部分になる（青）。"),
  curves: { text: "log₂ n、n、n log₂ n、n² に対する、n とステップ数。n が小さいうちは近いが、n が大きくなると、n² が引き離す。", facts: s => M.CURVES.map(C => [C.name, `n = ${ga(s).n.toFixed(1)} での ${C.f(ga(s).n).toFixed(1)}`]) },
  n: { text: "入力の大きさ n を 1 つ決めたときの、各アルゴリズムのステップ数。", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};

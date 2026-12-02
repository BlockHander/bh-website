// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: "第5章", title: "ソート", sub: "n 個の項目を順序どおりに並べる",
    body: `
      <p class="lede"><b>ソート</b>は、列を順序どおりに並べます。コンピュータ科学で最もよく研究された問題です。データが整列されれば、ほかの多くのことが易しくなるからです。二分探索、重複の発見、中央値、2つのリストの併合などです。</p>
      <p>図は<b>クイックソート</b>の核心である、1回の<b>分割</b>です。最後の要素 ${M.PART.at(-1)} が<b>ピボット</b>です。2つの添字を使った1回の走査で、それより小さい要素をすべて左の部分（青）へ動かし、そのあとピボットを2つの部分のあいだへ落とします。</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} は、比較 ${M.PART_RUN.cmp} 回のあとに ${list(M.PART_RUN.a)} になります。ピボットはいま添字 ${M.PART_RUN.at}、つまり最終的な場所にあり、どちらの側も、相手の側をもう一度見る必要はありません。</p>
      <p>この章では、比較によってソートします。挿入ソート（5.1）、マージソート（5.2）、クイックソート（5.3〜5.4）、ヒープソート（5.5）です。比較ソートは n log n を超えられないことを証明し（5.6）、そのあと比較しないことで超え（5.7）、すべてを比べます（5.8）。</p>`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "ピボットを中心とした1回の分割",
  },
  {
    kicker: '5.1', title: "挿入ソート", sub: "単純で、安定で、2次",
    body: `
      <p class="lede"><b>挿入ソート</b>は、左に整列済みの部分を育てます。各ステップは、次の要素、つまり<b>キー</b>を取り、キーの場所が空くまで、それより大きい整列済みの要素を1つ右へずらします。</p>
      ${pre(M.INSERTION)}
      <p>${list(M.INS)} を整列するには、比較 ${M.INS_RUN.cmp} 回とずらし ${M.INS_RUN.shifts} 回かかります。ずらしは1回ごとに、順序が逆の組である<b>転倒</b>を1つ解消し、このリストの転倒はちょうど ${M.INS_INV} 個です。</p>
      <p>逆順のリストには n(n − 1)/2 個の転倒があるので、最悪の場合は <b>Θ(n²)</b> です。ランダムなリストには平均でおよそ n²/4 個あり、やはり Θ(n²) です。すでに整列済みのリストには転倒がなく、Θ(n) です。挿入ソートは、小さな入力やほぼ整列済みの入力で速く、ライブラリのソートが短い連なりにこれを使うのはそのためです。</p>
      <p>これは<b>その場で</b>ソートし（追加メモリは O(1)）、<b>安定</b>です。キーは、厳密に大きいものだけを追い越すので、等しいキーは元の順序を保ちます。安定性が大切になるのは、レコードを1つの項目ずつ順に並べるとき、たとえば名前で、次に成績で並べるときです。</p>`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "挿入ソート、キーごと",
  },
  {
    kicker: '5.2', title: "マージソート", sub: "分割し、ソートし、併合する",
    body: `
      <p class="lede"><b>マージソート</b>は、リストを半分に分け、それぞれの半分を再帰的にソートし、整列済みの2つの半分を<b>併合</b>します。要素が1つのリストは、すでに整列済みです。</p>
      ${pre(M.MERGE)}
      <p>併合に必要なのは、2つの先頭要素だけです。小さいほうを取り、その側を進め、繰り返します。${list(M.ML)} と ${list(M.MR)} を併合すると、比較 ${M.MERGED.cmp} 回で ${list(M.MERGED.out)} になります。比較のたびに要素が1つ出力されるので、n − 1 回を超えることはありません。≤ を使う（同じなら左から取る）と、マージソートは<b>安定</b>になります。</p>
      <p>再帰木（1.5）には log₂ n レベルがあり、各レベルが n の仕事をします。<b>どの場合でも Θ(n log n)</b> で、最良、最悪、平均とも同じです。代償はメモリで、新しいリストへ併合するには、<b>Θ(n)</b> の追加の領域がかかります。</p>
      <p>マージソートは、連結リストや、メモリに収まらない大きなデータ（<b>外部ソート</b>）にも自然なソートです。各連なりを、前から後ろへ読むだけだからです。Python のソート（Timsort）と、Java のオブジェクト用のソートは、すでに整っている連なりを利用するマージソートです。</p>`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "整列済みの2つの半分を併合する",
  },
  {
    kicker: '5.3', title: "クイックソート", sub: "分割し、そして再帰する",
    body: `
      <p class="lede"><b>クイックソート</b>は、ピボットを中心に分割して、ピボットを最終的な場所に置き、そのあと両側を再帰的にソートします。併合は要りません。両側が整列すれば、全体も整列しているからです。</p>
      ${pre(M.QUICK)}
      <p>図は ${list(M.QS)} をソートします。分割は1回ずつ（その範囲が示される）、ピボットを1つ青で確定し、要素が1つの範囲はすでに完了です。ソート全体で、比較は ${M.QS_RUN.cmp} 回です。</p>
      <p>ピボットがほぼ半分に分けるなら、再帰は log₂ n レベルの深さで、1レベルあたり約 n 回の比較になり、<b>Θ(n log n)</b> です。ランダムな入力では、これが期待される場合で、比較はおよそ 2n ln n ≈ 1.39 n log₂ n 回です。</p>
      <p>クイックソートはその場でソートし（再帰スタックだけ、分割が平衡なら O(log n)）、内側のループは詰まった走査なので、実際には、たいてい最速の比較ソートです。<b>安定ではありません</b>。入れ替えが、要素を等しいものの先へ運んでしまうからです。Java の基本型用のソートは、（ピボットを2つ使う）クイックソートです。</p>`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "クイックソート、分割ごと",
  },
  {
    kicker: '5.4', title: "クイックソートの最悪の場合", sub: "悪いピボットと、ランダムなピボット",
    body: `
      <p class="lede">クイックソートは、ピボット次第です。ピボットがいつも最大（または最小）の要素なら、片側に n − 1 個の要素が行き、反対側は空になります。</p>
      <p>最後の要素をピボットにすると、<b>すでに整列済みの入力</b>で、まさにそうなります。${list(M.SORTED)} では、各分割がそのピボットだけを取り除くので、比較は ${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} 回、つまり n(n − 1)/2 で、シャッフルした ${list(M.QS)} の ${M.TYPICAL.cmp} 回と比べるとずっと多くなります。再帰は n − 1 レベルの深さになります。</p>
      <p>n = ${M.BIG_N.toLocaleString('en-US')} では、整列済みの入力は比較 ${M.BIG_SORTED.cmp.toLocaleString('en-US')} 回、再帰は ${M.BIG_SORTED.depth} の深さ（Python の既定の再帰の上限 1,000 に達するほど）で、シャッフルした入力は ${M.BIG_SHUF.cmp.toLocaleString('en-US')} 回です。</p>
      <p>対策は、どの固定された入力も悪くならないようにピボットを選ぶことです。<b>ランダムなピボット</b>（<b>どの</b>入力でも期待 Θ(n log n)。最悪の場合に必要なのは、悪いデータではなく、運の悪さです）、または<b>3つの中央値</b>（最初、真ん中、最後）です。小さいほうの側を先に再帰すると、スタックは O(log n) に保たれます。<b>イントロソート</b>（C++ の std::sort の通常の実装）は、再帰が深くなりすぎるとヒープソートに切り替わり、O(n log n) を保証します。</p>`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "整列済みの入力に対するクイックソート",
  },
  {
    kicker: '5.5', title: "ヒープソート", sub: "上から空にしていくヒープ",
    body: `
      <p class="lede"><b>ヒープソート</b>は、配列をその場で<b>最大ヒープ</b>（4.6）に変え、そのあと、根にある最大値を配列の末尾へ入れ替えることを繰り返し、ヒープを1つ縮め、新しい根を下へ沈めます。</p>
      ${pre(M.HEAPSORT)}
      <p>図は ${list(M.HS)} をソートします。ヒープをつくるのは O(n) です（4.7）。n − 1 回の取り出しは、それぞれ最大でも log₂ n レベルしか沈まないので、ヒープソートは<b>最悪の場合でも Θ(n log n)</b> で、追加メモリ O(1) で<b>その場で</b>ソートし、再帰も要りません。ここでは、比較は ${M.HS_RUN.cmp} 回です。</p>
      <p>追加メモリなしで、マージソートの保証が得られ、その保証が大切な場所（イントロソートの代替、組み込みシステム）で使われます。実際には、クイックソートより遅くなります。沈める操作が配列の離れた部分のあいだを跳ぶので、キャッシュが苦手とするからです。安定ではありません。</p>`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "ヒープソート：つくって、取り出す",
  },
  {
    kicker: '5.6', title: "下界", sub: "比較ソートに n log n が必要な理由",
    body: `
      <p class="lede">要素を比較するだけのソートで、n log n を下回れるものはあるでしょうか。ありません。大きさ n の入力に対するどの比較ソートも、<b>決定木</b>として描けます。内部ノードは比較、枝は答え、葉は並び順です。</p>
      <p>図は、3つの要素 a, b, c の決定木です。a = ${M.DT_IN.a}、b = ${M.DT_IN.b}、c = ${M.DT_IN.c} のとき、答えは、比較 ${M.DT.out.length} 回のあと、葉 c &lt; a &lt; b へ導きます。入力に対してソートを実行することは、根から葉への1本の経路をたどることなので、最悪の場合の比較回数は、木の高さです。</p>
      <p>正しいソートは、n! 通りの並び順のどれも出力できなければならないので、その木には少なくとも n! 個の葉があります。高さ h の二分木の葉は最大 2<sup>h</sup> 個なので、</p>
      <p class="eq">2<sup>h</sup> ≥ n!   so   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>n! の因数のうち大きいほうの半分は、どれも少なくとも n/2 なので、n! ≥ (n/2)<sup>n/2</sup> です。</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉：必要な比較回数</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>したがって、マージソートとヒープソートは、比較ソートの中で<b>漸近的に最適</b>です。この限界は、キーの中身を見るソートについては何も言いません。</p>`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "3つの要素の決定木",
  },
  {
    kicker: '5.7', title: "比較しないソート", sub: "計数ソートと基数ソート",
    body: `
      <p class="lede">キーが小さな整数なら、ソートは、キーを比較する代わりに添字として使って、n log n を下回れます。</p>
      ${pre(M.COUNTING)}
      <p><b>計数ソート</b>は、0 … k − 1 の各値が何回現れるかを数え、そのあと順番に書き出します。<b>Θ(n + k)</b> です。k が O(n) なら線形で、k が巨大なら役に立ちません（32ビット整数なら 2³² 個のカウンタが必要です）。累計を使ってレコード全体を置く版は、安定です。</p>
      ${pre(M.RADIX_CODE)}
      <p><b>基数ソート</b>は、1桁ずつ、<b>下の桁から先に</b>ソートし、各桁には安定なソートを使います。図は ${list(M.RADIX)} をソートします。一の位では ${list(M.RADIX_RUN[0].a)}、十の位では ${list(M.RADIX_RUN[1].a)}、百の位では ${list(M.RADIX_RUN[2].a)} になります。各パスは、等しい桁のあいだで前のパスの順序を保つので、それらのパスが合わさって完全なソートになります。</p>
      <p>底 b の d 桁なら、基数ソートのコストは <b>Θ(d(n + b))</b> で、長さが固定のキーなら n について線形です。整数、固定長の文字列、日付をソートできますが、任意の比較によるソートはできません。</p>`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "基数ソート、桁ごと",
  },
  {
    kicker: '5.8', title: "ソートを選ぶ", sub: "同じ入力に対するすべてのアルゴリズム",
    body: `
      <p class="lede">図は、シャッフルした同じ ${M.RACE_N} 個の値を、この章の各アルゴリズムでソートして、比較回数を数えます。挿入ソート ${R.ins.cmp}、マージソート ${R.mrg.cmp}、クイックソート ${R.qck.cmp}、ヒープソート ${R.hp.cmp} です。同じ値がすでに整列済みのときのクイックソートは ${R.qsw.cmp} です。参考までに、n log₂ n = ${M.RACE_NLOGN}、下界 ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB} です。</p>
      <table class="data"><tr><th>ソート</th><th>最良</th><th>平均</th><th>最悪</th><th>追加メモリ</th><th>安定</th></tr>
        <tr><td>挿入</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>はい</td></tr>
        <tr><td>マージ</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>はい</td></tr>
        <tr><td>クイック</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n) のスタック</td><td>いいえ</td></tr>
        <tr><td>ヒープ</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>いいえ</td></tr>
        <tr><td>計数 / 基数</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>はい</td></tr></table>
      <p>コストのすべてが比較というわけではありませんが（クイックソートの移動は安くて、キャッシュに優しい）、形は正しいです。n が大きくなると、2次のソートは大きく負けます。実際には、言語の組み込みのソートを使い、それがどんな保証を与えるかを知っておきます（Python の sorted は安定で O(n log n) です）。線形時間のソートに手を伸ばすのは、キーが小さな整数のときだけです。</p>`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "比較回数、すべてのソート、1つの入力",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "ロムートの分割：i（青）は小さい部分の終わりを示し、j（赤）が走査します。小さい要素は i へ入れ替えられます。", facts: nowFacts('cover') },
  isArr: { text: "挿入ソート：キー（赤）が持ち上がり、大きい整列済みの要素が右へずれ、キーは空いた場所へ落ちます。", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "整列済みの2つの半分。i と j は先頭の要素を指し、比較されるのはその2つだけです。", facts: nowFacts('merge') },
  mgOut: { text: "併合された出力。左から右へつくられます。", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "クイックソート：各分割がピボット（青）を確定し、範囲を2つに分けます。", facts: nowFacts('quick') },
  wsArr: { text: "整列済みの入力で最後の要素をピボットにする：どの分割も1要素ずつしかはがさない。", facts: () => [["比較回数、整列済み", M.WORST.cmp], ["比較回数、シャッフル", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "ツリーとして描いた配列のヒープの部分。根は、いつも残りの最大の要素です。", facts: nowFacts('heapsort') },
  hsArr: { text: "配列そのもの。整列済みの部分（青）は、右端から伸びます。", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "各楕円は比較、各葉は並び順です。ソートの実行は1本の経路で、3! = 6 個の葉が、高さ ≥ 3 を強制します。", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "各パスのあと、バケットから順に集めたリスト。", facts: nowFacts('radix') },
  rxBk: { text: "10個のバケット、各桁の値に1つ。要素は順に入るので、どのパスも安定です。", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `シャッフルした同じ ${M.RACE_N} 個の値を各アルゴリズムでソートしたときの比較回数。`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};

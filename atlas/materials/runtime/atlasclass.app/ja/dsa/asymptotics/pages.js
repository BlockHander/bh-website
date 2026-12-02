// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>増加</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "第1章", title: "アルゴリズムの解析", sub: "ステップを数える、そしてその増え方",
    body: `
      <p class="lede"><b>アルゴリズム</b>とは、問題を解く、有限個の正確な手順の列です。同じ問題を解く2つのアルゴリズムでも、コストは大きく違うことがあり、<b>解析</b>は、コードを動かす前にそのコストを予測します。</p>
      <p>図は、整列済みの同じ ${M.COVER_A.length} 個の数の列から、${M.COVER_T} を2通りの方法で探します。<b>線形探索</b>（上）は、先頭から1つずつ調べ、比較が ${M.COVER_LIN.cmp} 回必要です。<b>二分探索</b>（下）は、残りの真ん中を調べ、目標を含みえない半分を捨てます。比較は ${M.COVER_BIN.cmp} 回です。</p>
      <p>リストが大きくなるほど、差は開きます。最悪の場合、線形探索は n 回、二分探索は ⌊log₂ n⌋ + 1 回の比較が必要です。</p>
      <table class="data"><tr><th>n</th><th>線形</th><th>二分</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>この章は、この比較のための言葉を学びます。ステップを数える（1.1）、増加率（1.2）、ビッグオー、Ω、Θ（1.3）、最良、最悪、平均の場合（1.4）、再帰アルゴリズムの漸化式（1.5〜1.6）、償却コスト（1.7）です。コードはすべて Python です。</p>`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "線形探索と二分探索の比較",
  },
  {
    kicker: '1.1', title: "ステップを数える", sub: "コストモデルと T(n)",
    body: `
      <p class="lede">アルゴリズムを解析するには、その<b>基本ステップ</b>（算術演算、比較、代入、リストの添字アクセス）を、<b>入力の大きさ n</b> の関数として数えます。基本ステップはどれも、同じ一定の時間がかかるものとします。その関数が実行時間 <b>T(n)</b> です。</p>
      ${pre(M.PAIRS, i => i === 5 ? "数えるステップ" : '')}
      <p>内側のループは、i = 0 のとき n − 1 回、i = 1 のとき n − 2 回、と続いて、最後は 0 回まで回るので、数えるステップが実行される回数は</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>です。図の ${M.PAIRS_N} 個の要素なら ${M.PAIRS_COUNT} 回です。i &lt; j を満たす組 (i, j) ごとに1枚のタイルがあり、n × n の正方形の半分になる三角形を埋めます。</p>
      <p>正確な回数は、何を1ステップと数えるかによりますが、どんな妥当な選び方でも、n²/2 に、もっとゆっくり増える項を足したものになります。どんなステップの選び方でも、どんな機械でも変わらないのは、増え方の<b>形</b>で、ここでは2次です。中に一定の仕事しかないループが n 回まわれば<b>線形</b>、n についての2重ループは<b>2次</b>、毎回範囲を半分にするループは約 log₂ n 回まわります。</p>`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "すべての組を1回ずつ：n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "増加率", sub: "log n, n, n log n, n², 2ⁿ",
    body: `
      <p class="lede">大きな入力では、最も速く増える項が実行時間を決めます。よく出る増加率を、遅いものから順に挙げます。<b>定数</b> 1、<b>対数</b> log n、<b>線形</b> n、<b>線形対数</b> n log n、<b>2次</b> n²、<b>3次</b> n³、<b>指数</b> 2ⁿ、<b>階乗</b> n! です。</p>
      <p>図では n が 1 から 20 まで動きます。n = 20 のとき、log₂ n は ${M.GROWTH[0].f(20).toFixed(1)}、n log₂ n は ${Math.round(M.GROWTH[2].f(20))}、n² は ${M.GROWTH[3].f(20)} で、2ⁿ ははるか前に紙の外へ出てしまい、${M.GROWTH[4].f(20).toLocaleString('en-US')} です。</p>
      <p>1秒に10億ステップを実行する場合の、それぞれに必要な時間です。</p>
      ${growthTable}
      <p>速いコンピュータは、どの行にも同じ定数を掛けるだけです。アルゴリズムをよりよい行へ動かすことはできず、それができるのはよりよいアルゴリズムだけです。だから解析では、定数倍を落として増加率を残すのです。</p>`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "1枚の紙に5つの増加率",
  },
  {
    kicker: '1.3', title: "ビッグオー、Ω、Θ", sub: "ある n₀ 以降で成り立つ限界",
    body: `
      <p class="lede"><b>漸近記法</b>は、定数倍と小さな入力を無視して、増加率を述べます。</p>
      <p>正の定数 c と n₀ があって、n ≥ n₀ のすべての n で f(n) ≤ c·g(n) となるとき、<b>f(n) は O(g(n))</b> です（上界）。</p>
      <p>正の定数 c と n₀ があって、n ≥ n₀ のすべての n で f(n) ≥ c·g(n) となるとき、<b>f(n) は Ω(g(n))</b> です（下界）。</p>
      <p>O(g(n)) でも Ω(g(n)) でもあるとき、<b>f(n) は Θ(g(n))</b> です（厳密な限界）。</p>
      <p>図は、f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} が Θ(n²) であることを証明します。<b>上界：</b>c = ${M.BIG.hi} とします。${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} は n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0 を意味し、n = ${M.BIG_N0} 以降で成り立ちます（n = ${M.BIG_N0 - 1} では f は ${M.bigF(M.BIG_N0 - 1)} で ${M.BIG.hi}n² は ${M.BIG.hi * (M.BIG_N0 - 1) ** 2} しかありませんが、n = ${M.BIG_N0} では f は ${M.bigF(M.BIG_N0)} で ${M.BIG.hi}n² は ${M.BIG.hi * M.BIG_N0 ** 2} です）。<b>下界：</b>c = ${M.BIG.lo} とします。n ≥ 1 のすべての n で ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n² です。</p>
      <p>同じ手順で、d 次の多項式はどれも Θ(n<sup>d</sup>) だとわかります。定義から導かれる規則は、定数倍は落とせる（5n² は Θ(n²)）、和では最も速く増える項が勝つ（n² + n log n は Θ(n²)）、対数の底は関係ない（log₂ n と log₁₀ n は、定数倍 log₂ 10 だけ違う）、です。</p>
      <p>ビッグオーは上界にすぎません。n は O(n²) でもあり、正しいけれども緩い限界です。限界が厳密なときは、Θ でそう言い表します。</p>`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "3n² と 4n² のあいだに収まる f(n)",
  },
  {
    kicker: '1.4', title: "最良、最悪、平均の場合", sub: "入力の大きさは同じでも、入力は違う",
    body: `
      <p class="lede">大きさの同じ入力でも、コストは違うことがあります。<b>最悪の場合</b>は、大きさ n のすべての入力のうち最も多いステップ数、<b>最良の場合</b>は最も少ないステップ数、<b>平均の場合</b>は、入力にある分布を仮定したときの期待されるステップ数です。</p>
      ${pre(M.LINEAR)}
      <p>図の ${M.CASE_A.length} 個の値に対する線形探索では、最初の要素である ${M.CASES[0].t} を探すと、比較は ${M.CASES[0].cmp} 回です（最良の場合、Θ(1)）。最後の ${M.CASES[1].t} を探すと ${M.CASES[1].cmp} 回、存在しない ${M.CASES[2].t} を探しても ${M.CASES[2].cmp} 回です（最悪の場合、Θ(n)）。</p>
      <p>目標が存在し、n 個の位置のどれにあるかが同じ確率なら、比較回数の期待値は (1 + 2 + … + n)/n = (n + 1)/2 で、ここでは ${M.AVG_HIT} です。平均の場合は Θ(n) で、最悪の場合のちょうど半分です。</p>
      <p>通常の保証は最悪の場合です。どの入力にも当てはまり、どんな入力が来るかについて仮定も要らず、多くのアルゴリズムでは、それがよくある場合でもあります。</p>`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "線形探索：最良、最悪、存在しない場合",
  },
  {
    kicker: '1.5', title: "漸化式", sub: "再帰アルゴリズムのコスト",
    body: `
      <p class="lede">再帰アルゴリズムの実行時間は<b>漸化式</b>で表されます。つまり、T(n) を、より小さな入力での T で定義したものです。</p>
      ${pre(M.MERGE)}
      <p>マージソートは、半分の大きさの入力に2回再帰呼び出しをして、約 n ステップで併合するので、次のようになります。</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p><b>再帰木</b>は、すべての呼び出しを、入力の大きさを書いたノードとして描きます。レベル0は ${M.REC_N} に対する1回の呼び出し、レベル1は ${M.REC_N / 2} に対する2回の呼び出し、レベル ℓ には、n/2<sup>ℓ</sup> に対する 2<sup>ℓ</sup> 回の呼び出しがあります。したがってどのレベルも 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n の仕事をし、半分にしていくと log₂ n レベルで大きさ1に達するので、レベルは log₂ n + 1 個あります。</p>
      <p>n = ${M.REC_N} では、${M.REC_LEVELS} レベル × ${M.REC_N} = ${M.REC_TOTAL} で、漸化式から計算した T(${M.REC_N}) と一致します。一般に T(n) = n(log₂ n + 1) で、これは <b>Θ(n log n)</b> です。</p>
      <p>木から読み取った予想は、<b>帰納法</b>（代入法）で証明できます。小さな入力で限界が成り立つと仮定し、漸化式がそれを保つことを示します。</p>`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "マージソートの再帰木、レベルごと",
  },
  {
    kicker: '1.6', title: "マスター定理", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">多くの分割統治アルゴリズムは、問題を大きさ <b>n/b</b> の <b>a</b> 個の部分問題に分け、分割と統合に <b>Θ(n<sup>d</sup>)</b> の仕事をします。<b>マスター定理</b>は、再帰木のどこに仕事があるかを問うことで、この漸化式を解きます。</p>
      <p>レベル ℓ には、大きさ n/b<sup>ℓ</sup> の部分問題が a<sup>ℓ</sup> 個あるので、仕事は a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup> です。公比 a/b<sup>d</sup> の等比数列です。</p>
      <table class="data"><tr><th>場合</th><th>レベルごとの仕事</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>減る：根が支配的</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>どのレベルも同じ</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>増える：葉が支配的</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>図は、n = ${M.MASTER_N} について各レベルの仕事を描きます。漸化式ごとに、それぞれ別の目盛りです：${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}。</p>
      <p>二分探索 T(n) = T(n/2) + 1 は a = 1 = 2⁰ なので Θ(log n) です。カラツバ法の掛け算 T(n) = 3T(n/2) + n は 3 &gt; 2 なので Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>) です。</p>
      <p>この定理は、部分問題の大きさがすべて等しいことを必要とします。T(n) = T(n − 1) + n（挿入ソートの最悪の場合）は、割り算ではなく引き算で小さくなります。展開すると n + (n − 1) + … + 1 = Θ(n²) です。</p>`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "レベルごとの仕事、3つの漸化式",
  },
  {
    kicker: '1.7', title: "償却解析", sub: "操作の列にわたる平均コスト",
    body: `
      <p class="lede">操作には、ふだんは安く、ときどき高くつくものがあります。<b>償却解析</b>は、n 回の操作からなる任意の列の総コストを抑え、それを n で割ります。平均の場合と違って、入力について何も仮定せず、列全体についての最悪の場合の保証になります。</p>
      ${pre(M.APPEND)}
      <p><b>動的配列</b>（Python のリスト、Java の ArrayList）は、要素を固定サイズのブロックに持ちます。ブロックがいっぱいになると、追加の操作は<b>2倍</b>の大きさのブロックを確保して、すべてをコピーします。この1回の追加は Θ(n) かかります。</p>
      <p>図は、容量1から始めて ${M.AM_N} に 1 を追加していきます。リサイズでは ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} 個の要素をコピーします。${M.AM_N} 回の書き込みを合わせると、総コストは ${M.AM.cost}、1回の追加あたり約 ${(M.AM.cost / M.AM_N).toFixed(1)} です。</p>
      <p><b>集約法：</b>n 回の追加で、コピーの数は 1 + 2 + 4 + … + 2ᵏ（2ᵏ &lt; n）で、合計は 2n 未満です。n 回の書き込みを加えても総コストは 3n 未満なので、1回の追加は<b>償却 O(1)</b> です。</p>
      <p>倍にする代わりに、一定の量だけ（たとえば10スロットずつ）増やすと、n 回の追加で約 n²/20 個の要素をコピーします。償却で Θ(n) です。定数にしているのは、倍にするやり方です。</p>`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "いっぱいになると倍になる動的配列",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "線形探索は、先頭から各要素を目標が見つかるまで調べます。比較は最大 n 回です。", facts: () => [["比較回数：" + M.COVER_T, M.COVER_LIN.cmp], ["最悪の場合", `${M.COVER_A.length}`]] },
  cBin: { text: "二分探索には、整列済みのリストが必要です。真ん中との比較のたびに、残りの半分が除かれます（暗くなる）。", facts: () => [["比較回数：" + M.COVER_T, M.COVER_BIN.cmp], ["探査した中央", M.COVER_BIN.mids.join(', ')], ["最悪の場合", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "リスト：i（赤）は組の最初の要素を、j（青）はそれより後ろのすべてを指す。", facts: nowFacts('count') },
  ctPairs: { text: "数えた組ごとに1枚のタイル。行 i には j > i の組 (i, j) が並びます。n × n の半分の三角形です。", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "5つの増加率について、入力の大きさに対するステップ数。定数倍は曲線を上下に動かしますが、n が大きいときにどれが勝つかは変えません。", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "現在の入力の大きさと、そこでの各関数の値。", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}：Θ(n²)。`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c = ${M.BIG.hi}、g(n) = n² としたときの c·g(n)。n₀ = ${M.BIG_N0} 以降は f の上にあり、これが O(n²) の求める条件です。`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c = ${M.BIG.lo} としたときの c·g(n)：n ≥ 1 のすべてで f の下にあるので、f は Ω(n²)。両方合わせて Θ(n²)。`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀：限界はここから先でだけ成り立てばよく、小さな入力は数えません。", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "6個の値に対する線形探索。比較回数は n だけでなく、目標がどこにあるかによります。", facts: nowFacts('cases') },
  csT: { text: "3つの目標：最初の要素（最良の場合）、最後の要素、そして存在しないもの（どちらも最悪の場合）。", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "比較 1 回"]) },
  rcTree: { text: "n = 8 でのマージソートのすべての呼び出しと、その入力の大きさ。各レベルは合計 n の仕事をし、レベルは log₂ n + 1 個あります。", facts: () => [['levels', M.REC_LEVELS], ["レベルごとの仕事", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}：各レベルは1つ上のレベルの2倍の仕事をするので、葉の ${MAX(R[0])} がそれ以外を上回ります。`, facts: () => [["レベルごと", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}：どのレベルも同じ仕事 n をし、レベルは log n + 1 個あります。`, facts: () => [["レベルごと", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}：各レベルは1つ上のレベルの半分の仕事をするので、根の n² が支配的です。`, facts: () => [["レベルごと", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "動的配列：いっぱいになると、倍にしてコピーする。まれに起こる高くつく追加は、多くの安い追加で埋め合わされます。", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }

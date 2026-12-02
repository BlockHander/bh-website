// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "第2章", title: "条件分岐とループ", sub: "if、while、for",
    body: `
      <p class="lede">プログラムの行は、流れを変えるものが現れるまで、1 行ずつ順に実行される。流れを変えるのは、ブロックを実行するかどうかを決める<b>条件</b>と、ブロックを何度も繰り返す<b>ループ</b>である。</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>図がそれを実行する。<code>n</code> が 0 より大きい間、ループの本体が実行される。<code>n % 10</code> は最後の桁で、それを <code>total</code> に加え、<code>n //= 10</code> でその桁を落とす。${passes(T.digits, 3)} 回のパスのあと、<code>n</code> は 0 になり、条件は False になって、プログラムはループを抜けて ${outLines(T.digits)[0]} を出力する。これは ${n0} の各桁の和である。</p>
      ${tbl(['pass', "その後の n", "その後の total"], digitRows)}
      <p>パスごとに 1 行、各名前の値を書き並べたこのような表を<b>トレース</b>という。ループが何をしているかを確かめ、どこで間違うのかを見つける、最も確実な方法だ。</p>
      <p>ループの中の行は<b>本体</b>で、<b>インデント</b>で示される。Python には波かっこがないので、どの行が <code>while</code> に属するかは、インデントそのものが表す。1 段につき空白 4 つが慣例だ。ブロックを始める行は、コロンで終わる。</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "パスごとのループ",
  },
  {
    kicker: '2.1', title: "条件", sub: "比較、and、or、not",
    body: `
      <p class="lede"><b>条件</b>は、値が <code>True</code> か <code>False</code> になる式である。比較演算子 <code>==</code>、<code>!=</code>、<code>&lt;</code>、<code>&lt;=</code>、<code>&gt;</code>、<code>&gt;=</code> は、それぞれ 1 つの真偽値を返す。</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> は代入、<code>==</code> は比較である。<code>age == 16</code> は問いかけで、<code>age = 16</code> は名前を束縛する。<code>and</code> は両側が True のときに True、<code>or</code> は少なくとも片方が True のときに True、<code>not</code> は値を反転する。結びつきが最も強いのは <code>not</code>、次が <code>and</code>、その次が <code>or</code> だ。Python では<b>連鎖</b>した比較もできる。<code>13 &lt;= age &lt;= 19</code> は、<code>13 &lt;= age and age &lt;= 19</code> の意味になる。</p>
      <p><code>and</code> と <code>or</code> は<b>短絡評価</b>をする。答えが決まった時点で評価を止める。5 行目では、<code>age == 16</code> がすでに True なので、<code>or</code> は <code>age / 0</code> を評価せず、ZeroDivisionError は起きない。出力は ${bl[3]} になる。安全な判定を先に置くのは（<code>x != 0 and 10 / x &gt; 1</code>）、よく使う予防策だ。また、これらは常に True か False を返すわけではなく、結果を決めたオペランドそのものを返す。<code>"" or "guest"</code> と <code>0 and 5</code> は ${outLines(T.operands)[0].split(' ').map(code).join(' and ')} になる。</p>
      <p>条件には、どんな値でも置ける。<b>偽とみなされる</b>値は False として扱われる。<code>False</code>、<code>None</code>、<code>0</code>、<code>0.0</code>、空の文字列、空のコンテナである。それ以外はすべて<b>真とみなされる</b>。文字列 <code>"0"</code> でもそうだ。最後の行は ${bl[4]} を出力する。</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "条件",
  },
  {
    kicker: '2.2', title: "if、elif、else", sub: "最初に真になった条件が採用される",
    body: `
      <p class="lede"><code>if</code> は、条件が真のときだけブロックを実行する。<code>elif</code>（“else if”）は別の判定を加え、それより上の判定がすべて偽だったときだけ調べる。<code>else</code> は残りのすべてを受け止める。</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>判定は上から下へ実行され、<b>最初に</b>真になったものが採用される。そのブロックが実行され、連なりの残りは飛ばされる。点数 ${val(T.grade, 'score')} は <code>score &gt;= 90</code> を満たさず、<code>score &gt;= 80</code> を満たすので、${val(T.grade, 'grade')} になる。70 以上でもあるが、その判定は行われない。図では、4 つの点数がはしごを落ちていく。</p>
      ${tbl(['score', "最初に真になった判定", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>したがって、判定の順序は重要である。<code>score &gt;= 70</code> を先に置くと、合格した点数がすべて C になってしまう。<code>if</code> に <code>elif</code> や <code>else</code> は必須ではない。<code>else</code> がなければ、どの判定も偽のとき、何も実行されない。別々の <code>if</code> 文は、<code>elif</code> の連なりと違って、それぞれ独立に判定される。</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "if / elif / else の連なり",
  },
  {
    kicker: '2.3', title: "while ループ", sub: "条件が偽になるまで繰り返す",
    body: `
      <p class="lede"><code>while</code> ループは、条件を判定し、真なら本体を実行して、戻ってまた判定する。判定が偽になると、プログラムはループのあとへ進む。</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code> はパスのたびに 2 倍になる。${dbSeq.join(', ')}。${dbSteps} 回のパスのあと ${dbN} になり、判定 <code>n &lt;= 20</code> は偽になって、ループは終わる。<code>n</code> が 20 より大きいときに本体が実行されることはないが、<code>n</code> が最終的に 20 を超えることはある。判定は各パスの先頭でしか行われないからだ。</p>
      <p>各パスは、条件を偽に近づけなければならない。本体のどこにも <code>n</code> を変えるものがなければ、ループは終わらない。これが<b>無限ループ</b>だ（実行中のプログラムは Ctrl-C で止める）。条件が最初から偽なら、本体は 0 回実行される。</p>
      <p><code>while</code> は、パスの回数があらかじめわからないときに使う。ユーザーが “quit” と入力するまで、値が十分近づくまで、桁がなくなるまで、といった場合である。</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "20 を超えるまで 2 倍にする",
  },
  {
    kicker: '2.4', title: "for ループと range", sub: "要素ごとに 1 パス",
    body: `
      <p class="lede"><code>for</code> ループは、シーケンスの要素ごとに 1 回ずつ本体を実行し、ループ変数を順にそれぞれの要素に束縛する。<code>range</code> は、ループで回すための整数のシーケンスを作る。</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0、1、2、…、stop の手前まで"], ["<code>range(start, stop)</code>", "start、start + 1、…、stop は含まない"], ["<code>range(start, stop, step)</code>", "start、start + step、…、stop の手前で止まる。step が負なら数を減らしていく"]])}
      <p>図は整数の上を跳んでいく。<code>stop</code> は含まれないので、<code>range(5)</code> の値はちょうど 5 個、0 から 4 までで、<code>range(a, b)</code> は <code>b - a</code> 個になる。${code('range(2, 11, 3)')} は 8 で止まる。次の値 11 が 11 未満ではないからだ。step が負なら、<code>range(10, 0, -3)</code> は 0 より大きい間、数を減らしていく。</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>文字列もシーケンスである。<code>for ch in "abc"</code> は、その文字を順に取り出す。パスの回数がわかっているとき（各要素、または <i>n</i> 回）は <code>for</code>、わからないときは <code>while</code> を使う。</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "累積する", sub: "合計と個数を、パスごとに積み上げる",
    body: `
      <p class="lede">多くのループは答えを積み上げていく。ループの前に決めておく名前（<b>アキュムレータ</b>）を、パスごとに更新し、ループのあとで使う。</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> と <code>count</code> は 0 から始まる。ループは <code>k</code> = 1 から 5 までを回り、<code>if</code> は奇数だけを通すので、<code>total</code> は ${acSeq.slice(0, -1).join(', ')}、次に ${acTotal}（${acKs.join(' + ')}）となり、<code>count</code> は ${acCount} になる。図は、各名前の変化をその都度示す。</p>
      <p>このパターンには 3 つの部分があり、間違えるとそれぞれ典型的な症状が出る。ループの前にアキュムレータを設定し忘れると、最初の <code>+=</code> で NameError が発生する。ループの<i>中</i>で設定すると、パスのたびにやり直しになる。ループの中で出力すると、答えではなく途中経過がすべて出てしまう。</p>
      <p>開始値は演算に合わせる。合計や個数なら 0、積なら 1、文字列を組み立てるなら <code>""</code>、最大値なら最初の要素（または <code>None</code>）である。</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "奇数の合計と個数",
  },
  {
    kicker: '2.6', title: "入れ子のループ", sub: "ループの中のループ",
    body: `
      <p class="lede">ループの本体には、別のループを入れられる。内側のループは、外側のループの 1 回のパスごとに、すべてのパスを実行する。</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>外側のループは <code>row</code> を 1、2、3 にする。それぞれの値で、<code>line</code> は空から始まり、内側のループがパスごとに星を 1 つ足していく。つまり <code>row</code> 回のパスのあとで、その行が出力される。内側の範囲が外側の変数に依存しているので、三角形ができる。内側の本体は全部で ${rows.join(' + ')} = ${passes(T.nested, 3)} 回実行される。</p>
      <p>範囲が固定なら、回数は掛け算になる。10 回のパスの外側ループが、10 回の内側ループを囲むと、内側の本体は 100 回実行される。この積のせいで、入れ子のループは大きなデータでは遅くなる（第 7 章）。</p>
      <p>どの行がどのループに属するかは、インデントでわかる。<code>print(line)</code> は外側のループの本体にあり、内側にはないので、行ごとに 1 回実行される。</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "行ごとの内側ループ",
  },
  {
    kicker: '2.7', title: "break と continue", sub: "ループを途中で抜ける",
    body: `
      <p class="lede"><code>continue</code> は、いまのパスの残りを飛ばして、次のパスへ進む。<code>break</code> は、ただちにループを抜ける。</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> はそれだけでは止まらない。抜ける方法は <code>break</code> だけだ。${j0 + 1} は奇数だが 7 の倍数ではない。${j0 + 2} は偶数なので、<code>continue</code> が、その下の判定を飛ばす。${outLines(T.jump)[0]} は奇数で 7 の倍数なので、<code>break</code> がループを終わらせる。Python は、ループのあとの最初の行へ進む。</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>ループには <code>else</code> ブロックを付けられる。これは、ループが <code>break</code> されずに最後まで終わったときだけ実行される。ここでは、2 から 6 までのどの約数も 7 を割り切らず、ループが尽きて、<code>else</code> が 7 は素数だと報告する。<code>break</code> と <code>continue</code> が影響するのは、それがある最も内側のループだけだ。</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "飛ばしてから、止める",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "条件は順に判定される。最初に真になったものが採用され、残りは判定されない。", facts: s => [['score', la(s).s], ["最初に真", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "どれも偽：else"]] },
  links: { text: "判定が偽なら次へ進む。真ならそのブロックが実行されて、連なりは終わる。", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "4 つのブロック。どの点数でも、実行されるのは 1 つだけ。", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "採点される点数。最初に真になる条件まで落ちていく。", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "range が数えていく、0 から 12 までの整数。", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "各ステップで、直前の値に step を足す。step が正なら前へ、負なら後ろへ進む。", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop：range はそこに達する前に終わるので、値には含まれない。", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};

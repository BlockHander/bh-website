// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `列 ${R.goal[0] + 1}、行 ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "第3章", title: "アルゴリズムとプログラミング", sub: "試験の擬似コードを 1 行ずつ実行",
    body: `
      <p class="lede"><b>アルゴリズム</b>とは、特定の課題を達成するための有限個の命令の集まりです。プログラムは、プログラミング言語で書かれたアルゴリズムで、コンピュータが実行できます。</p>
      <p>この図では、試験で使われる擬似コードそのままのプログラムを実行します。ロボット（赤い三角形）は左下のマスで右を向いて始まり、${goalSq} にある青い目標のマスに到達しなければなりません。<code>GoalReached()</code> は、ロボットが目標にいるときに <code>true</code> を返す手続きで、試験問題ではこのような手続きが定義されています。</p>
      ${pre(M.MAZE.lines)}
      <p>ロボットはループを 1 周するたびに、前のマスが空いていれば前に進み、そうでなければ左を向きます。目標の検査は ${M.MAZE_CHECKS} 回、移動は ${M.MAZE_MOVES} マス、回転は ${M.MAZE_TURNS} 回です。カードの赤い線が、実行中の文です。</p>
      <p>すべてのアルゴリズムは、次の要素でできています。<b>順次</b>（手順を順に実行する）、<b>選択</b>（<code>IF</code>: どの手順を実行するかが条件で決まる）、<b>反復</b>（<code>REPEAT</code>: 手順を再び実行する）です。同じアルゴリズムを、自然言語、図、擬似コード、プログラミング言語のどれでも書けます。</p>
      <p>ロボットの命令は試験の参考資料に載っています。<code>MOVE_FORWARD()</code>、<code>ROTATE_LEFT()</code> と <code>ROTATE_RIGHT()</code>（その場で 90° 回転）、そして <code>CAN_MOVE(direction)</code> で、これはその向き（ロボットが向いている方向から見て左、右、前、後ろ）のマスが空いていれば true になります。ふさがったマスや格子の外へ移動するよう命じられたロボットはその場にとどまり、プログラムは止まります。</p>
      <p>この章は AP Computer Science Principles のビッグアイデア 3 で、試験で最大の分野です。選択問題の <b>30–35%</b> を占めます。ここで使うすべての文をまとめた参考資料が、試験で配られます。</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "ループで動くロボット",
  },
  {
    kicker: '3.1', title: "変数と代入", sub: "値につける名前",
    body: `
      <p class="lede"><b>変数</b>は、プログラムの中で値を保持する抽象化です。一度に保持できる値は 1 つですが、その値が多くを保持するリストでもかまいません。</p>
      <p><b>代入演算子</b> ${c('←')} は、変数が表す値を変えます。${c("a ← expression")} は式を評価し、結果のコピーを <code>a</code> に入れます。変数は、最後に代入された値を保持します。</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>これは ${c(M.VARS.out[0])} を表示します。2 行目が値 1 を <code>b</code> にコピーしたので、あとで <code>a</code> を変えても <code>b</code> には及びません。</p>
      <p>プログラムの残りは、<code>a</code> と <code>b</code> を入れ替えます。3 つ目の変数が必要です。${c("a ← b")} だけでは、<code>a</code> の値が保存される前に上書きされてしまいます。そこで <code>temp</code> が先にコピーを保持します。プログラム全体は ${out(M.VARS)} を表示します。</p>
      <p>プログラミング言語には、数、ブール値、文字列、リストなどのデータの<b>型</b>があります。値によって、向いている型は変わります。個数は数、はい・いいえの設定はブール値、郵便番号は文字列です（足し算はせず、0 で始まることもあるからです）。</p>
      <p><b>意味のある名前</b>は、<code>score</code> や <code>canVote</code> のように、<code>x</code> ではなくつけると、コードが読みやすくなり、各値が何を表すかがわかります。</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "代入は値をコピーする",
  },
  {
    kicker: '3.2', title: "リストとデータの抽象化", sub: "1 つの名前の下に多くの値",
    body: `
      <p class="lede"><b>リスト</b>は<b>要素</b>の順序づけられた並びです。各要素には一意の<b>インデックス</b>があり、試験では最初の要素のインデックスは 1 です。</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])} は要素の入ったリストを作ります。${c("aList ← []")} は空のリストを作ります。${c(M.LIST.lines[1])} はリストの<b>コピー</b>を代入するので、あとで <code>scores[1]</code> を変えても <code>copy</code> は変わりません。プログラムは ${out(M.LIST)} を表示します。</p>
      <p>インデックスは 1 からリストの長さまでです。それ以外のインデックス、たとえばここでの <code>scores[5]</code> はエラーで、プログラムはエラーメッセージを表示して止まります。</p>
      <p><b>データの抽象化</b>は、データの集まりに名前をつけ、それが何か（テストの点数のリスト）と、どのように保存されるかという具体的な詳細を切り離します。リスト <code>scores</code> を使ったプログラムは、点数が少なくても多くても同じように動きます。点数ごとに別々の変数を使うプログラムよりも、開発しやすく保守しやすくなります。</p>
      <p>リストを使えば、関連する多くの項目を 1 つの値として扱え、要素は異なる型でもかまいません。言語によってリストの呼び方は異なり、<b>配列</b>などと呼ばれます。</p>
      <p><b>文字列</b>は文字の順序づけられた並びで、同じようにインデックスがつきます。<code>"data"</code> では、インデックス 1 の文字は <code>d</code> です。</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "リストとそのコピー",
  },
  {
    kicker: '3.3', title: "数式", sub: "順次、算術、MOD",
    body: `
      <p class="lede"><b>順次</b>とは、アルゴリズムの各手順を、文が与えられた順序で実行することです。<b>コード文</b>は、実行される動作を表すプログラムコードの一部分です。</p>
      <p><b>式</b>は、値、変数、値に適用された演算子、または値を返す手続きの呼び出しです。どの式も、言語が定める演算の順序に従って、1 つの値に評価されます。</p>
      <p>試験の算術演算子は <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>、<code>MOD</code> です。除算は正確な結果を返します。${c(M.EXPR.lines[0].slice(8, -1))} は ${c(M.EXPR.out[0])} です。<code>a MOD b</code> は <code>a</code> を <code>b</code> で割った<b>剰余</b>です（<code>a</code> ≥ 0、<code>b</code> &gt; 0 の整数の場合）。</p>
      <p>図は、${CL.b} 個の位置がある時計を ${CL.a} ステップ数えます。時計を丸ごと ${Math.floor(CL.a / CL.b)} 周して、さらに ${CL.a % CL.b} ステップ進みます。${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} 周で、針は ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b} で止まります。</p>
      ${pre(M.EXPR.lines)}
      <p>演算の順序は数学と同じで、<code>MOD</code> は <code>*</code> や <code>/</code> と同じ優先順位で、左から右へ計算します。したがって 3 行目は 3 * 4 = 12、次に 12 MOD 5 = 2、次に 2 + 2 となり、${c(M.EXPR.out[2])} を表示します。4 行目では括弧で 20 MOD 5 になり、${c(M.EXPR.out[3])} です。プログラムは ${out(M.EXPR)} を表示します。</p>
      <p>コードはコンピュータだけでなく人も読みます。わかりやすい名前、レイアウト、括弧があると、アルゴリズムの手順を追いやすくなります。</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `${CL.b} 個の位置の時計を ${CL.a} ステップ`,
  },
  {
    kicker: '3.4', title: "糸", sub: "連結と部分文字列",
    body: `
      <p class="lede"><b>文字列の連結</b>は、2 つ以上の文字列を端から端までつなげて、新しい文字列を作ります。<b>部分文字列</b>は、既存の文字列の一部分です。</p>
      <p>試験の参考資料には文字列用の手続きがありません。そのため、文字列を使う問題は、使う手続きを説明します。このページでは、そのような問題が定義するのと同じように、次の 2 つを使います。</p>
      <ul><li><code>concat(str1, str2)</code> は 1 つの文字列を返します。<code>str1</code> の後ろに <code>str2</code> を続けたものです。</li>
      <li><code>substring(str, start, length)</code> は、<code>length</code> 文字を、<code>str</code> のインデックス <code>start</code> から始めて返します（最初の文字はインデックス 1 です）。</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code> は ${c(val(M.STR.vars.word))} になります。その ${M.SUB.start} 番目から ${M.SUB.start + M.SUB.len - 1} 番目の文字が部分文字列で、プログラムは ${out(M.STR)} を表示します。</p>
      <p>連結は、入力の順序を保ちます。<code>concat(second, first)</code> なら ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))} になります。また、どちらの手続きも <code>first</code>、<code>second</code>、<code>word</code> を変えません。どちらも新しい文字列を返します。</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "連結してから分解する",
  },
  {
    kicker: '3.5', title: "ブール式", sub: "true か false",
    body: `
      <p class="lede"><b>ブール</b>値は <code>true</code> か <code>false</code> のどちらかです。</p>
      <p><b>関係演算子</b> <code>=</code>、<code>≠</code>、<code>&gt;</code>、<code>&lt;</code>、<code>≥</code>、<code>≤</code> は、2 つの変数、式、または値を比べ、ブール値に評価されます。<code>a = b</code> は、<code>true</code> となるのは <code>a</code> と <code>b</code> が等しいときで、そうでなければ <code>false</code> です。</p>
      <p><b>論理演算子</b>は、ブール値を組み合わせます。<code>NOT condition</code> は、条件が false のとき true です。<code>condition1 AND condition2</code> は、両方が true のときだけ true です。<code>condition1 OR condition2</code> は、どちらか一方、または両方が true のとき true です。各オペランドは、ブール式か 1 つのブール値です。</p>
      ${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>ある架空の国では、運転は 16 歳以上、投票は 18 歳以上でなければできません。図では年齢 ${M.AGES.join(', ')} を試します。</p>
      ${pre(M.BOOL_LINES)}
      <p>プログラムはそれらに対して ${B0.map(b => c(b.out)).join(', ')} を表示します。運転はできるがまだ投票できないのは ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} だけです。<code>INPUT()</code> は、ユーザーから値を受け取ります。</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "比較から論理式へ",
  },
  {
    kicker: '3.6–3.7', title: "条件文", sub: "IF、ELSE、そして入れ子",
    body: `
      <p class="lede"><b>選択</b>は、条件が true か false かによって、アルゴリズムのどの部分を実行するかを決めます。</p>
      <p><b>条件文</b>（if 文）は、順次の制御の流れを変えます。${c('IF(condition)')} は、条件が <code>true</code> のときにそのブロックを実行し、<code>false</code> のときは何もしません。<code>ELSE</code> があれば、条件が true のときは最初のブロックを、そうでなければ 2 つ目のブロックを実行します。2 つのうちのちょうど 1 つです。</p>
      <p><b>入れ子の条件文</b>は、条件文の中にある条件文です。ここでは、最初の条件が false のときだけ、2 つ目の <code>IF</code> に到達します。</p>
      ${pre(M.COND_LINES)}
      <p>図には ${CN.map(x => x.temp).join(', ')} を入力します。${CN[0].temp} は 30 より大きいので ${c('"' + CN[0].out + '"')} となり、<code>ELSE</code> は実行されません。${CN[1].temp} は最初の検査で外れ、2 つ目に通ります。${c('"' + CN[1].out + '"')}。${CN[2].temp} は両方で外れます。${c('"' + CN[2].out + '"')}。</p>
      <p>検査の順序は重要です。どの入力も 1 つの道をたどり、1 つの単語を表示します。コンピュータと同じように条件を上から順に読めば、結果がわかります。</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "1 つの値、1 つの道",
  },
  {
    kicker: '3.8', title: "反復", sub: "REPEAT n TIMES と REPEAT UNTIL",
    body: `
      <p class="lede"><b>反復</b>は、アルゴリズムの繰り返される部分です。決まった回数、または条件が満たされるまで繰り返されます。</p>
      <p>反復文は、文のブロックを 0 回以上繰り返すことで、順次の制御の流れを変えます。${c("REPEAT n TIMES")} は、そのブロックを <code>n</code> 回実行します。${c("REPEAT UNTIL(condition)")} は、条件が <code>true</code> になるまで、ブロックを何度も実行します。</p>
      ${pre(M.ITER.lines)}
      <p>最初のループは <code>n</code> を 3 回倍にして、プログラムは ${c(M.ITER.out[0])} を表示します。2 つ目は <code>n</code> &gt; ${M.ITER_LIMIT} になるまで倍にし続けます。各反復の前に条件を検査し、さらに ${M.ITER.steps.filter(s => s.line === 8).length} 回反復を実行して、${c(M.ITER.out[1])} を表示します。</p>
      <p><code>REPEAT UNTIL</code> では、条件は各反復の<b>前</b>に検査されます。最初から true なら、ブロックはまったく実行されません。true にならない可能性がある場合（ここで、ループが <code>n</code> に 1 を掛けるとしたら）、ループは終わりません。これが<b>無限ループ</b>です。</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "倍になっていく n と、止まる線",
  },
  {
    kicker: '3.9', title: "アルゴリズムの開発", sub: "方法は違っても、課題は同じ",
    body: `
      <p class="lede">アルゴリズムは異なる書き方をしても、同じ課題を達成できます。逆に、似て見えるアルゴリズムが異なる結果を出すこともあります。</p>
      <p>図は、2 つのアルゴリズムを並べて実行します。文は同じで、2 行が入れ替わっています。A は足してから表示し、B は表示してから足すので、A は ${out(M.DEV_A)} を、B は ${out(M.DEV_B)} を表示します。</p>
      <p>条件文の中には、同値なブール式として書けるものがあり、その逆もあります。次の 2 つはどちらも、<code>even</code> に、<code>n</code> が偶数かどうかを設定します。</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>（<code>n</code> = ${evens.map(([n, a, b]) => `${n}、どちらも <code>${a}</code>${a === b ? '' : " と <code>" + b + '</code>'} になる`).join('; for ')} のとき。）</p>
      <p>同じ問題を解くために、異なるアルゴリズムを開発できます。新しいアルゴリズムは、思いつき、既存のものの組み合わせ、または修正から生まれます。知っておく価値のある既存のアルゴリズムには、2 つ以上の数の最大値または最小値を求める、合計または平均を計算する、ある整数が別の整数で割り切れるかどうかを判定する（<code>a MOD b = 0</code>）、迷路の中でロボットの経路を見つける、があります。</p>
      <p>既存の正しいアルゴリズムから組み立てれば、開発とテストの時間を節約でき、誤りも見つけやすくなります。部品が動くことがすでにわかっているからです。</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "2 行を入れ替えると、出力が変わる",
  },
  {
    kicker: '3.10', title: "リストの操作", sub: "INSERT、APPEND、REMOVE、LENGTH",
    body: `
      <p class="lede">試験の参考資料には、リストの小さな操作の集まりがあります。INSERT と REMOVE はその後ろの要素をずらすので、インデックスは常に 1、2、3 … と、すき間なく並びます。</p>
      ${tbl(['operation', "働き"], [
        [c('aList[i]'), "インデックス <code>i</code> の要素"],
        [c("x ← aList[i]"), "インデックス <code>i</code> の要素を <code>x</code> に代入する"],
        [c("aList[i] ← x"), "<code>x</code> をインデックス <code>i</code> の要素に代入する"],
        [c('INSERT(aList, i, value)'), "インデックスが <code>i</code> 以上の要素を右へずらし、<code>value</code> を <code>i</code> に入れる。長さは 1 増える"],
        [c('APPEND(aList, value)'), "<code>value</code> を末尾に入れる。長さは 1 増える"],
        [c('REMOVE(aList, i)'), "<code>i</code> の要素を削除し、後ろの要素を左へずらす。長さは 1 減る"],
        [c('LENGTH(aList)'), "リストにいま入っている要素の数"],
      ])}
      ${pre(M.OPS.lines)}
      <p>2 行目の後のリストは ${c(val(M.OPS.steps[2].vars.pets))}、3 行目の後は ${c(val(M.OPS.steps[3].vars.pets))}、4 行目の後は ${c(val(M.OPS.steps[4].vars.pets))} です。プログラムは ${out(M.OPS)} を表示します。<code>"bird"</code> は、<code>"cat"</code> が削除されたとき、インデックス 2 からインデックス 1 に動きました。</p>
      <p>リストの手続きの実装は言語ごとの構文規則によって異なりますが、試験では次のものを使います。</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "リストに沿ってずれていく要素",
  },
  {
    kicker: '3.10', title: "リストの走査", sub: "FOR EACH と線形探索",
    body: `
      <p class="lede"><b>走査</b>は、リストの要素に順にアクセスします。<b>完全な走査</b>はすべての要素に、<b>部分的な走査</b>は一部の要素だけにアクセスします。</p>
      <p>${c("FOR EACH item IN aList")} は、リストの各要素を最初から最後まで順に <code>item</code> に代入し、そのたびにブロックを 1 回実行します。次のものは最大値を見つけます。</p>
      ${pre(M.MAX.lines)}
      <p>図のポインタは <code>n</code> です。<code>max</code>（青）はこれまでで最大の値を保持し、<code>n</code> のほうが大きいときだけ置き換えられます。プログラムは ${out(M.MAX)} を表示します。同じパターンで、最小値（<code>&lt;</code> を使う）、合計（各 <code>n</code> を合計に加える）、平均（合計を <code>LENGTH</code> で割る）も求められます。</p>
      <p><b>線形探索</b>（逐次探索）は、目的の値を見つけるか、すべてを調べ終えるまで、各要素を順に調べます。次のものは完全な走査として書かれているので、どちらの場合もすべてを調べます。</p>
      ${pre(SEARCH)}
      <p>どの反復文でもリストを走査できます。<code>REPEAT</code> で、1 から <code>LENGTH(aList)</code> まで数えるインデックスを使う方法でも走査でき、途中で止めることもできます。</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "すべての要素を訪れ、最大の値を保つ",
  },
  {
    kicker: '3.11', title: "二分探索", sub: "半分にして、また半分にする",
    body: `
      <p class="lede"><b>二分探索</b>は、<b>整列済みの</b>データセットの中央から始めて、その半分を除外し、残った半分で同じことを繰り返して、値を見つけるか、すべてを除外するまで続けます。</p>
      <p>図は、整列済みの ${M.SORTED.length} 個の数から ${M.TARGET} を探します。${M.BIN.map((b, i) => `検査 ${i + 1}: 残りの中央は ${b.v}${b.v === M.TARGET ? "、見つかった" : b.v < M.TARGET ? `、小さすぎるので、そこまですべて除外` : `、大きすぎるので、それとそれ以降を除外`}`).join('. ')}。${M.BIN.length} 回の検査です。最初から調べる線形探索なら ${M.LINEAR} かかったはずです。</p>
      <p>これが成り立つのは、データが<b>整列済み</b>だからです。中央の値が小さすぎるとわかれば、左の半分すべてが小さすぎるとわかります。整列されていないデータには、二分探索は使えません。</p>
      <p>検査のたびに残りが半分になるので、データを 2 倍にしても検査は 1 回増えるだけです。探索に必要な検査の最大回数は次のとおりです。</p>
      ${tbl(["整列済みの要素", "検査の最大回数、二分探索", "検査の最大回数、線形探索"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>このように、整列済みのデータでは、二分探索は線形探索よりはるかに効率的なことがよくあります。（特定のプログラムがどう実装するかはこの科目の範囲外です。考え方、必要な条件、検査回数の数え方は範囲内です。）</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `${M.TARGET} を探す`,
  },
  {
    kicker: '3.12', title: "手続きの呼び出し", sub: "引数を渡し、値が返る",
    body: `
      <p class="lede"><b>手続き</b>は、パラメータと戻り値をもつことのある、名前のついたプログラムの命令のまとまりです。言語によってはメソッドや関数とも呼ばれます。</p>
      <p><b>パラメータ</b>は手続きの入力変数です。<b>引数</b>は、呼び出すときにそれらに与えられる値です。${c('rectArea(3, 4)')} では、3 が <code>w</code> に、4 が <code>h</code> に代入されます。</p>
      ${pre(M.CALL.lines)}
      <p>呼び出しは順次の流れを<b>中断</b>します。プログラムは手続きの文を実行し、そのあと制御が呼び出しの直後に戻ります。${c('RETURN(expression)')} は式の値とともに、すぐに制御を戻します。${c("result ← procName(arg1, arg2)")} はその値を代入します。ここで <code>a</code> は ${val(M.CALL.vars.a)}、<code>b</code> は ${val(M.CALL.vars.b)} になり、プログラムは ${out(M.CALL)} を表示します。</p>
      <p>手続きは 0 個以上の引数をとります。参考資料には、さらに次の 2 つがあります。${c('DISPLAY(expression)')} は値と、それに続く空白を表示し、${c('INPUT()')} はユーザーから値を受け取って返します。</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "手続きの中へ入り、戻る",
  },
  {
    kicker: '3.13', title: "手続きの開発", sub: "手続きの抽象化",
    body: `
      <p class="lede"><b>手続きの抽象化</b>は、処理に名前をつけます。それによって、どう行うかではなく、何をするかだけを知って使えます。</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')} は、ロボットを <code>n</code> マス前に進めます。<b>パラメータ</b>があれば、1 つの手続きでどんな距離にも対応できます。同じコードが、ロボットを 3 マス、次に 2 マス動かします。パラメータがなければ、プログラムは回数だけを変えて、毎回ループを繰り返すことになります。手続きの抽象化は、このようなコードに共通する特徴を取り出して一般化します。重複ではなく再利用することが、複雑さの管理に役立ちます。ロボットは、列 ${M.MOVEN.robot.x + 1}、行 ${M.MOVEN.robot.y + 1}、向き ${M.DIRNAME[M.MOVEN.robot.dir]} で終わります。</p>
      <p>大きな問題は、それぞれ独自の手続きをもつ、より小さな部分問題を解くことで解けます。プログラムを別々のサブプログラムに分けることを<b>モジュール化</b>と呼び、名前のよくついた手続きはコードを読みやすくします。</p>
      <p>呼び出す側は手続きが何をするかだけに頼るので、何をするかが同じである限り、その中身は、使う人に知らせなくても変えられます（より速く、より効率的に、あるいは使う記憶領域をより少なくするなど）。</p>
      <p>手続きは ${c("PROCEDURE procName(parameter1, parameter2, …)")} とブロックで定義します。中に ${c('RETURN(expression)')} があると、値を返します。<code>RETURN</code> は手続きのどこにでも置け、すぐに値を返します。</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "1 つの手続きで、距離は 2 通り",
  },
  {
    kicker: '3.14', title: "ライブラリと API", sub: "すでに書かれているコード",
    body: `
      <p class="lede"><b>ソフトウェアライブラリ</b>には、新しいプログラムを作るときに使える手続きが入っています。ライブラリのおかげで、複雑なプログラムが書きやすくなります。</p>
      <p>既存のコードは、プロジェクトの内側（以前に書かれたコード）からも、外側（他の人が書いたライブラリ）からも得られます。<b>API（アプリケーションプログラムインターフェース）</b>は、ライブラリの手続きがどう動き、どう使えるかの仕様です。名前、受け取るもの、返すものがそれです。その<b>ドキュメント</b>が、プログラマがその動作を知る手段です。</p>
      <p>図では、仮定のライブラリが 3 つの手続きを文書化しています。</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>プログラムはそれらのコードを見ず、ドキュメントだけを見て、${out(M.LIB)} を表示します。ライブラリの手続きを呼ぶと、制御はライブラリの内側で動き（本が持ち上がります）、値とともに戻ります。</p>
      <p>適切なライブラリの手続き（ドキュメントに書かれた動作が課題に合うもの）を選べば、自分でコードを書き、テストする手間が省けます。</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "プログラムとそのライブラリ",
  },
  {
    kicker: '3.15–3.16', title: "乱数とシミュレーション", sub: "RANDOM と、世界のモデル",
    body: `
      <p class="lede">${c('RANDOM(a, b)')} は <code>a</code> から <code>b</code> までの、両端を含む乱数の整数を、どれも同じ確率で返します。<code>RANDOM(1, 3)</code> は 1、2、3 のどれかを返し得ます。したがって、これを使うプログラムは、実行するたびに異なる結果になるかもしれません。</p>
      ${pre(M.DICE.lines)}
      <p>図は、さいころを ${M.ROLLS} 回振って、それぞれの結果を数えます。ある実行では ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')} でした。どれも ${M.ROLLS / 6} 付近ですが、ぴったりではなく、もう一度実行すれば違う結果になります。</p>
      <p><b>シミュレーション</b>は、より複雑なものや現象の抽象化で、特定の目的のために作られます。現象の変化する状態を、さまざまな値の組で表し、乱数生成器で現実世界のばらつきをモデル化できます。</p>
      <p>シミュレーションを作るには、細部を取り除いて単純化します。シミュレーションのさいころは、欠けることも、縁で止まることも、机から転がり落ちることもありません。何を含め、何を省くかというこの選択が、シミュレーションに<b>バイアス</b>を生むことがあります。</p>
      <p>シミュレーションは、現実世界の制約を受けずに、現実の出来事を模倣して推論を引き出します。実際の実験が現実的でないときに最も役立ちます。大きすぎる、小さすぎる、速すぎる、遅すぎる、費用がかかりすぎる、危険すぎるといった場合です。モデル化する対象についての仮説を立て、洗練させる助けにもなります。</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `RANDOM(1, 6) を ${M.ROLLS} 回`,
  },
  {
    kicker: '3.17', title: "アルゴリズムの効率", sub: "妥当な時間と非現実的な時間",
    body: `
      <p class="lede"><b>問題</b>は課題の一般的な説明で、<b>インスタンス</b>は、そこに具体的な入力を加えたものです。整列は問題で、リスト (2, 3, 1, 7) を整列することはインスタンスです。</p>
      <p><b>決定問題</b>は、答えが「はい」か「いいえ」の問題です（A から B への経路はあるか）。<b>最適化問題</b>は、多くの解のうち最良のものを求める問題です（A から B への最短経路は何か）。</p>
      <p><b>効率</b>は、アルゴリズムが使う計算資源を、入力の大きさの関数として見積もったものです。非形式的には、ある文や文の集まりが何回実行されるかを数えます。同じ問題に対する正しいアルゴリズムでも、線形探索と二分探索のように、効率が異なることがあります。</p>
      ${tbl(["入力の大きさ <i>n</i>", ...M.GROW.map(g => `${g.name}: ${g.tex} ステップ`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>ステップ数が多項式（定数、<i>n</i>、<i>n</i><sup>2</sup>、<i>n</i><sup>3</sup> …）のように増えるアルゴリズムは、<b>妥当な</b>時間で実行されます。指数的 (2<sup><i>n</i></sup>) や階乗の増え方は<b>非現実的</b>です。項目が 1 つ増えるたびに、作業量が 2 倍、あるいはそれ以上になります。</p>
      <p>問題の中には、効率的なアルゴリズムが知られていないため、妥当な時間では解けないものがあります。各都市を 1 回ずつ訪れて、多くの都市を巡る最短の経路を見つけることがその 1 つで、すべての経路を調べると非現実的に長くかかります。そのときは近似的な解を探し、<b>ヒューリスティック</b>を使います。これは、最適とは限らない解を与える方法で、最適な解を見つけるのが現実的でないときに使います。</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "入力の大きさに対するステップ数",
  },
  {
    kicker: '3.18', title: "決定不能問題", sub: "どのアルゴリズムにも答えられないもの",
    body: `
      <p class="lede"><b>決定可能問題</b>は、どの入力に対しても、アルゴリズムが正しい答えを出せる決定問題です。「その数は偶数か」はその 1 つです（<code>n MOD 2 = 0</code>）。</p>
      <p><b>決定不能問題</b>は、常に正しい「はい」か「いいえ」を出すアルゴリズムを作れない問題です。そのインスタンスのうちには、アルゴリズムで解けるものもありますが、すべてを解くアルゴリズムはありません。</p>
      <p>最もよく知られているのは<b>停止性問題</b>です。任意のプログラムとその入力が与えられたとき、プログラムは終了するのか、永遠に実行されるのか。多くのインスタンスでは答えは簡単です。${c(M.HALT[0].name)} は停止し、${c("REPEAT UNTIL(false)")} は、それを変えるものが何もなければ決して停止しません。</p>
      <p>しかし、手続き <code>halts(prog, input)</code> が常に正しく答えるとします。すると、次の手続きを書けます。</p>
      ${pre(CONTRARY)}
      <p><code>contrary</code> 自身を与えてみます。<code>halts</code> が停止すると答えれば、それは永遠にループし、<code>halts</code> が永遠に実行されると答えれば、すぐに止まります。どちらの答えも誤りなので、そのような <code>halts</code> は存在できません。図の判定器は、最初の 3 つのプログラムについては答えられますが、4 つ目には答えられません。</p>
      <p>（ある問題が決定不能かどうかを見分けることは、この科目の範囲外です。そのような問題が存在することを知っておくことは範囲内です。）</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "存在できない判定器",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["ここまでの出力", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "プログラム: REPEAT UNTIL ループが IF/ELSE を囲んでいます。順次、選択、反復が 11 行にまとまっています。", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["目標の検査", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["左折", M.MAZE_TURNS]]; } },
  grid: { text: `${R.w} × ${R.h} の格子: 空いているマス、ロボットが入れないふさがったマス（灰色）、そして目標（青）。`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "ロボット: 三角形の先が向いている方向を向き、1 マス前に進むか、その場で 90° 回ります。", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `列 ${r.x + 1}、行 ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "順に実行される 9 つの文: まず CED の例、そのあと temp を使った入れ替え。", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "各変数は一度に 1 つの値を保持します。最後に代入された値です。代入は値をコピーして入れます。", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY は値と、それに続く空白を表示します。", facts: () => [["最終的な出力", M.VARS.text]] },
  listcode: { text: "リスト、そのコピー、変更された 1 つの要素、そして表示された 3 つの値。", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "リスト scores: インデックス 1 から 4 の 4 つの要素。", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "copy ← scores はコピーを代入したので、scores[1] を変えても変わりませんでした。", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "3 つの DISPLAY 文が表示したもの。", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "表示される 4 つの式。MOD は * や / と同じ優先順位です。", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `0 から ${CL.b - 1} までの ${CL.b} 個の位置がある時計。0 から ${CL.a} ステップ数えると、針は ${CL.a} MOD ${CL.b} にきます。`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["丸ごとの周回", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "針: 1 ステップごとに 1 つ進み、1 周するたびに 0 に戻ります。", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "concat でつないだ 2 つの文字列と、substring で取り出した 4 つの文字。", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "文字列は文字の順序づけられた並びで、インデックスは 1 から始まります。", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "DISPLAY が表示したもの。", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "2 つの関係式。どちらもブール値で、NOT と AND で組み合わされています。", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "ゲートで表した式: 比較はどれも true か false を出し、NOT は一方を反転し、AND は両方を必要とします。", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "式全体が true のとき点灯します。", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "IF/ELSE の ELSE の中に、もう 1 つの IF/ELSE が入れ子になっています。", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "同じプログラムをフローチャートにしたもの: ひし形は条件、四角は結果です。", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "入力値が、条件によって選ばれた 1 つの道をたどります。", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "3 つの DISPLAY 文のうち、ちょうど 1 つが実行されます。", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "3 回実行されるループと、条件が true になるまで実行されるループ。", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "変数 n を柱で表したもの: 反復のたびに倍になります。", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `停止条件: 2 つ目のループは n > ${M.ITER_LIMIT} になると終わり、各反復の前に検査されます。`, facts: () => [["2 つ目のループの反復", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "各ループの後の n。", facts: () => [['output', M.ITER.text]] },
  deva: { text: "アルゴリズム A は x に 2 を加えてから表示します。", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "アルゴリズム B は x を表示してから 2 を加えます。文は同じで、順序が違います。", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "アルゴリズム A の x。", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "アルゴリズム B の x。", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "A の出力。", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "B の出力。", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "リストを作り、INSERT、APPEND、REMOVE で変え、そのあと読みます。", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "インデックスが常に 1 から LENGTH(pets) までになるように、要素がずれます。", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "DISPLAY が表示したもの。", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "完全な走査: すべての要素を、これまでの最大値と比べます。", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "走査されるリスト。最初の要素から最後の要素まで。", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n は各要素を順にとり、max はこれまでで最大のものを保持します。", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums: n がいま保持している要素。", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "最大の値。", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "二分探索にはデータの整列が必要です。そうすれば 1 回の比較で半分を除外できます。", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["見つかったインデックス", lastBin.mid]] },
  middle: { text: "残りの中央を、目的の値と比べます。", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["中央のインデックス", b.mid], ['value', b.v]]; } },
  inplay: { text: "目的の値がまだ入っているかもしれないリストの部分。", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["残りの要素", b.hi - b.lo + 1]]; } },
  callcode: { text: "1 回定義され、2 回呼び出される手続き。各呼び出しの値は変数に代入されます。", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "手続きの内側: パラメータ w と h が引数を保持し、RETURN が result を送り返します。", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "今ではない"]]; } },
  callout: { text: "a + b。", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n): REPEAT n TIMES MOVE_FORWARD()。3 で呼び出し、次に 2 で呼び出します。", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `${R2.w} × ${R2.h} の格子。ふさがったマスは灰色。`, facts: () => [['start', `列 ${R2.x + 1}、行 ${R2.y + 1}、向き ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "同じ手続きを 2 回呼び出して動かされるロボット。", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `列 ${r.x + 1}、行 ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "プログラム: 1 つのリストと、2 回のライブラリ呼び出し。", facts: () => [['output', M.LIB.text]] },
  temps: { text: "各ライブラリの手続きに引数として渡されるリスト。", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "ライブラリ: API（名前、入力、返すもの）で知られる手続きで、コードは見えません。", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "ライブラリが返し、表示された値。", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `6 つの個数のリストと ${M.ROLLS} 回のさいころ振り。それぞれがその個数に 1 を加えます。`, facts: s => [["ここまでの回数", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6): 1 から 6 までの整数で、どれも同じ確率です。", facts: s => [["今回の目", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k] は、k が出た回数です。", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `長い目で見ると、${M.ROLLS} 回のさいころ振りで、どの数も約 ${M.ROLLS} ÷ 6 回出ます。1 回の実行ごとにばらつきがあります。`, facts: () => [["期待される各回数", M.ROLLS / 6]] },
  grow0: { text: "各項目を 1 回ずつ調べる: ステップ数は n に比例して増えます。多項式: 妥当。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "すべての項目をすべての項目と比べる: n² ステップ。多項式: 妥当。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "すべての部分集合を試す: 2ⁿ ステップで、項目が 1 つ増えるたびに倍になります。指数的: 非現実的。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "任意のプログラムが与えられた入力で停止するかどうかに答える手続き。そのようなものは存在できません。", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "正しいものはない" : h.halts ? 'halts' : "永遠に実行される"]]; } },
  belt: { text: "停止性問題のインスタンス: 単独なら決定可能なものもありますが、すべてを決定する 1 つのアルゴリズムはありません。", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "正しい答えなし" : h.halts ? 'halts' : "永遠に実行される"]) },
};

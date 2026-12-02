// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "第2章", title: "選択と反復", sub: "if、while、for",
    body: `
      <p class="lede">プログラムは、文を1つずつ順番に実行します。その順序を変えるものが2つあります。<b>選択</b>はどの文を実行するかを選び、<b>反復</b>は文をもう一度実行します。</p>
      <p>図のプログラムは${c(`n = ${M.FLOW.n0}`)}から始まります。${c('n')}が1でない間、${c('n')}が偶数なら半分にし、奇数なら3倍して1を加え、ステップを数えます。一番上のひし形はループの問いで、その下のひし形は if の問いです。赤いトークンは実行中の位置で、その横のコードは実行中の行を光らせます。</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')}は${M.FLOW_SEQ.join(', ')}と変化します。ループの条件は${M.FLOW_TESTS}回調べられ、true が${M.FLOW_STEPS}回、最後に false が1回出て、プログラムは${c(M.FLOW_STEPS)}を出力します。</p>
      <p>この章は AP Computer Science A の単元2で、選択問題の得点の25〜35%を占めます。内容は、ブール式と if 文（2.1〜2.6）、while ループと for ループ（2.7〜2.8）、それらから作られる標準的なアルゴリズム（2.9〜2.10）、ループの中のループ（2.11）、文が何回実行されるかの数え方（2.12）です。</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "フローチャートとそのコード",
  },
  {
    kicker: '2.1', title: "選択と繰り返しによるアルゴリズム", sub: "3つの構成要素",
    body: `
      <p class="lede">どのアルゴリズムも、<b>順次実行</b>（順番に並んだ手順）、<b>選択</b>（判断）、<b>繰り返し</b>（ループ）の3つから作られます。</p>
      <p><b>選択</b>は、アルゴリズムの進み方が真か偽かの判断で決まるときに起こります。<b>繰り返し</b>は、望む結果になるまで処理を繰り返すことです。どちらも日常の指示に現れます。「雨が降っていたら傘を持っていく」は選択、「砂糖が溶けるまでかき混ぜる」は繰り返しです。</p>
      <p>アルゴリズムは、言葉で書くことも、フローチャートで描くこともできます。手順ごとに箱、真偽の判断ごとにひし形、繰り返しには上へ戻る矢印を使います。図は、この同じアルゴリズムを言葉で書いたものを示します。「n は偶数？」「半分にする」「ステップを数える」です。コードは、まったく同じことを Java で表します。</p>
      <p>手順の<b>順序</b>によって、結果が変わります。次の2つの部分には、同じ文が入っています。</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>1つ目は${c('x')}を${M.ORDER.a}にし、2つ目は${M.ORDER.b}にします。図で、ステップを数えるのをループの中ではなくループの後にすると、ループが何回実行されても1が出力されます。</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "同じアルゴリズムを言葉で",
  },
  {
    kicker: '2.2', title: "ブール式", sub: "関係演算子",
    body: `
      <p class="lede"><b>ブール式</b>は、${c('true')}か${c('false')}の2つの値のどちらかに評価されます。最も単純なものは、<b>関係演算子</b>で2つの値を比べます。</p>
      <p>${c('==')}と${c('!=')}は、2つの値が同じか異なるかを調べます。${c('<')}、${c('>')}、${c('<=')}、${c('>=')}は、数を比べます。${c('int')}、${c('double')}、${c('boolean')}のような基本型では、${c('==')}は実際の値を比べます。参照型では参照を比べ、2つの変数が同じオブジェクトを参照しているかを調べます（2.6）。</p>
      <p>図では、${c(`a`)}が${R.a}を持ち、${c('b')}が${R.bs.join(', ')}の値を取ります。比較のたびにブロックが1つできて、true は赤で示されます。</p>
      ${relTable}
      <p>${c('=')}は代入し、${c('==')}は比較します。ブール値の結果は、ほかの値と同じように格納できます：${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "a と b の6つの比較",
  },
  {
    kicker: '2.3', title: "if 文", sub: "一方向の選択と二方向の選択",
    body: `
      <p class="lede"><b>選択文</b>は、文を順に実行する流れを変えます。<b>if 文</b>は、ブール式の値に応じて、異なるコードの部分を実行します。</p>
      <p><b>一方向の選択</b>（if）には部分が1つあり、条件が true のときだけ実行されます。</p>
      ${pre(M.ONEWAY_CODE)}
      <p>${c(`temp`)}が${M.IFE.temps[0]}のときは${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}を出力し、${M.IFE.temps[1]}のときは${M.oneway(M.IFE.temps[1]).map(c).join(' ')}だけを出力します。最後の行は if の後ろにあるので、常に実行されます。</p>
      <p><b>二方向の選択</b>（if-else）には部分が2つあります。条件が true のときは if の本体、false のときは else の本体です。そのうちのちょうど1つが実行されます。</p>
      ${pre(M.IFE_CODE)}
      <p>図では、2つの気温をこれに通します。${M.IFE.temps[0]}のときトークンは true の道を通って${M.IFE_T[0][1].out.map(c).join(' ')}を出力し、${M.IFE.temps[1]}のときは false の道を通って${M.IFE_T[1][1].out.map(c).join(' ')}を出力します。その後、どちらも${c('done')}を出力します。</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "if-else：どちらか一方の道",
  },
  {
    kicker: '2.4', title: "多方向の選択", sub: "if、else if、else",
    body: `
      <p class="lede"><b>多方向の選択</b>（if-else-if）は、一連の条件を順に調べます。最初に true になった条件の部分が実行され、実行される部分は<b>多くても1つ</b>です。</p>
      ${pre(M.LADDER_CODE)}
      <p>図では、3つの得点を鎖の上から落とします。${L.scores[0]}は${c(`score >= ${L.cuts[0]}`)}を満たさず、${c(`score >= ${L.cuts[1]}`)}を満たして捕まります：成績は${c(`"${M.grade(L.scores[0])}"`)}です。その下の条件は調べられません。${L.scores[1]}は最初の関門${c(`"${M.grade(L.scores[1])}"`)}で捕まります。${L.scores[2]}は3つとも満たさないので、最後の<b>else</b>が実行されます：${c(`"${M.grade(L.scores[2])}"`)}。最後の else がなければ、どの条件も満たさない値では、どの部分も実行されません。</p>
      <p>最初に true になった条件が採用されるので、<b>順序が大切</b>です。${c(`score >= ${L.cuts[2]}`)}を最初に調べると、${L.scores[1]}は${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}になります。${L.cuts[2]}以上の得点は、すべて最初の関門で止まるからです。最も厳しい条件を最初に置きます。</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "条件の梯子",
  },
  {
    kicker: '2.4', title: "入れ子の if 文", sub: "if の中の if",
    body: `
      <p class="lede"><b>入れ子の if 文</b>は、if、if-else、if-else-if 文の中にある、if、if-else、if-else-if 文です。</p>
      ${pre(M.NEST_CODE)}
      <p>内側の条件は、<b>外側の条件が true のときだけ</b>評価されます。図では3人を通します。年齢${M.NEST.cases[0][0]}で許可証あり：両方を通過して${c(M.NEST_T[0].at(-2).out[0])}を出力します。年齢${M.NEST.cases[1][0]}で許可証なし：外側の判定は通過し、内側で不合格になります：${c(M.NEST_T[1].at(-2).out[0])}。年齢${M.NEST.cases[2][0]}：外側の判定で不合格になるので、トークンは箱全体を迂回します。${c('hasPermit')}は調べられることすらなく、出力されるのは${c('done')}だけです。</p>
      <p>どの if に else が属するかは、波括弧で決まります。ここでは else が外側の波括弧の中にあるので、${c("if (hasPermit)")}と対になります。${M.NEST.age}未満の人には、許可証についてのメッセージがまったく出ません。</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "if の中の if",
  },
  {
    kicker: '2.5', title: "複合ブール式", sub: "!、&&、||",
    body: `
      <p class="lede"><b>論理演算子</b>の${c('!')}（not）、${c('&&')}（and）、${c('||')}（or）は、ブール式を組み合わせて、それ自体が真か偽になる1つの式にします。</p>
      <p>${c('!a')}は${c('a')}が false のとき true で、それ以外は false です。${c("a && b")}は両方が true のときだけ true です。${c("a || b")}は、${c('a')}が true か、${c('b')}が true か、その両方のとき true です。図では、すべての組み合わせを1行ずつ見ていきます。</p>
      ${truthTable}
      <p>優先順位は、${c('!')}が最初で、次が${c('&&')}、その次が${c('||')}です。そのため、${c(`a = ${M.PREC.a}`)}、${c(`b = ${M.PREC.b}`)}、${c(`c = ${M.PREC.c}`)}のとき、式${c("!a || b && c")}は${c("(!a) || (b && c)")}を意味し、結果は${c(M.PREC.val)}です。代わりに${c("(!a || b) && c")}とまとめると、${c(M.PREC.wrong)}になります。括弧を使うと、順序がはっきりします。</p>
      <p>関係演算子は論理演算子より先に働くので、${c("x > 0 && x < 10")}はまず比較し、その後で組み合わせます。0より大きく10より小さいすべての${c('x')}で true になります。</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "真理値表",
  },
  {
    kicker: '2.5', title: "短絡評価", sub: "右辺は実行されないことがある",
    body: `
      <p class="lede">${c('&&')}や${c('||')}の左のオペランドだけで結果が決まるとき、Java は右のオペランドを評価しません。これが<b>短絡評価</b>です。</p>
      <p>右辺が何を言おうと、${c("false && anything")}は false で、${c("true || anything")}は true です。そのため右辺はスキップされます。図では2つの式を、最初は${c(`x = ${M.SHORT.xs[0]}`)}で、次は${c(`x = ${M.SHORT.xs[1]}`)}で評価します。</p>
      ${pre(M.SHORT_EXPR)}
      <p>${c(`x = ${M.SHORT.xs[0]}`)}のとき、両方の式の両辺が実行されます。${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)}は${Math.trunc(M.SHORT.k / M.SHORT.xs[0])}（整数の除算）で、${M.SHORT.cut}より大きくないので、1つ目は${c(M.SHORT_T[0][0].val)}で、2つ目もそうです。</p>
      <p>${c(`x = ${M.SHORT.xs[1]}`)}のとき、${c("x != 0")}は false なので、1つ目はすぐに${c(M.SHORT_T[1][0].val)}になります。また、${c("x == 0")}は true なので、2つ目はすぐに${c(M.SHORT_T[1][1].val)}になります。どちらでも${c(`${M.SHORT.k} / x`)}は実行されず、これは好都合です。${c('int')}を0で割ると、${c('ArithmeticException')}が投げられるからです。</p>
      <p>これにより、左のオペランドが番人になります。逆の順序で書くと、${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)}は先に割り算をして、${c('x')}が0のときにクラッシュします。</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "スキップされる右辺",
  },
  {
    kicker: '2.6', title: "同値なブール式", sub: "真理値表とド・モルガンの法則",
    body: `
      <p class="lede">2つのブール式は、すべての場合で同じ値に評価されるとき、<b>同値</b>です。入力のすべての組み合わせについて1行ずつ書いた真理値表で、それを証明できます。</p>
      <p><b>ド・モルガンの法則</b>は、2つの同値を与えます。</p>
      ${pre(M.DEM.map(d => `${d.l}  は  ${d.r}  と同値`))}
      <p>括弧の内側に${c('!')}を入れるには、各部分を否定し、${c('&&')}を${c('||')}に、または${c('||')}を${c('&&')}に入れ替えます。図では、2番目の式の各列が1番目の式の上にすべり込みます。どの行でも色が一致します。</p>
      ${demTable}
      <p>演算子の入れ替えを忘れると成り立ちません。${c("!(a && b)")}と${c("!a && !b")}は、4行のうち${M.DEM_WRONG}行で異なります。否定された比較は演算子が反転します。${c("!(x > 5)")}は${c("x <= 5")}です。したがって、${c("!(x >= 1 && x <= 10)")}は${c("x < 1 || x > 10")}と同値です。</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "ド・モルガンの法則を重ねる",
  },
  {
    kicker: '2.6', title: "オブジェクトの比較", sub: "== と equals",
    body: `
      <p class="lede">2つの異なる変数が、同じオブジェクトへの参照を持つことがあります。参照に対する${c('==')}と${c('!=')}は、2つのオブジェクトの内容が同じかではなく、<b>同じオブジェクト</b>を参照しているかを調べます。</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")}は参照をコピーするので、${c('s1')}と${c('s2')}は1つのオブジェクトを指します。${c("s1 == s2")}は${c(tf(M.REFS_CMP[0].v))}です。${c('s3')}は、同じ文字を持つ2つ目のオブジェクトを参照します。${c("s1 == s3")}は${c(tf(M.REFS_CMP[1].v))}です。</p>
      <p>クラスはしばしば、2つのオブジェクトがいつ等しいとみなされるかを示す${c('equals')}メソッドを定義し、たいていは属性を比べます。${c("糸")}のそれは文字を比べるので、${c('s1.equals(s3)')}は${c(tf(M.REFS_CMP[2].v))}です。文字列の比較には${c('equals')}を使い、${c('==')}は決して使いません。</p>
      <p>参照が何らかのオブジェクトを参照しているかどうかは、${c('null')}と${c('==')}または${c('!=')}で比べて調べられます。${c("s4 == null")}は${c(tf(M.REFS_CMP[3].v))}です。（${c('equals')}メソッドのオーバーライドは、このコースの範囲外です。）</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "1つのオブジェクトへの2つの参照",
  },
  {
    kicker: '2.7', title: "while ループ", sub: "調べ、実行し、また調べる",
    body: `
      <p class="lede"><b>反復</b>は繰り返しの一形態です。反復文は、ブール式が true である間、コードの部分を0回以上繰り返します。</p>
      <p><b>while ループ</b>では、最初も含めて、本体を1回通るたびに、その前にブール式が評価されます。true の間は本体が実行され、false になるとループが終わって、プログラムはその後ろへ進みます。</p>
      ${pre(M.WHILE_CODE)}
      <p><b>トレース表</b>は、条件が調べられるたびに変数を記録します。図では、この表を1行ずつ埋めていきます。</p>
      ${whileTable}
      <p>条件は${M.WHILE_TESTS}回調べられ、本体は${M.WHILE_BODY}回実行されます。最後の判定が false になります。ループは${c(`k = ${M.WHILE_T.at(-1).k}`)}で終わり、${c(M.WHILE_SUM)}が出力されます。</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "トレースされる while ループ",
  },
  {
    kicker: '2.7', title: "うまくいかないループ", sub: "一度も実行されない、終わらない、1つ足りない",
    body: `
      <p class="lede">ループのバグの多くは、次の3つのどれかです。ループが一度も実行されない、止まらない、または実行が1回多いか1回少ないかです。</p>
      <p>ブール式が最初に false なら、<b>本体は一度も実行されません</b>。${c('k')}が${M.ERR[0].k0}のときの${c(M.ERR[0].code[1])}は、1回調べて先へ進みます（一番上の行）。</p>
      <p><b>無限ループ</b>は、ブール式が常に true に評価されるときに起こります。真ん中の行では、${c('k')}が${M.ERR_R[1].ks.slice(0, 5).join(', ')}、…と進み、6にはならないので、${c(M.ERR[1].code[1])}は false になりません。条件の中の変数を本体が一度も変えないループも、同じことになります。</p>
      <p><b>オフバイワンエラー</b>は、ループが1回多いか1回少なく実行されることです。1から${M.ERR[2].want}までを出力するつもりが、一番下のループは${c(M.ERR_PRINT)}を出力します。${c(M.ERR[2].code[1])}は${M.ERR[2].want}の手前で止まってしまうからです。${c(`k <= ${M.ERR[2].want}`)}で直ります。</p>
      ${pre(M.ERR[2].code)}
      <p>ループは端で確かめましょう。最初の回、最後の回、そして終わらせる判定です。</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "一度も実行されない、終わらない、1つ足りない",
  },
  {
    kicker: '2.8', title: "for ループ", sub: "初期化、ブール式、更新",
    body: `
      <p class="lede"><b>for ループ</b>は、カウント用ループの3つの部分、つまり<b>初期化</b>、<b>ブール式</b>、<b>更新</b>をヘッダーにまとめたものです。</p>
      ${pre(M.FOR_CODE)}
      <p>初期化は、最初の判定の前に<b>1回だけ</b>実行されます。そこで設定される変数が<b>ループ制御変数</b>です。ブール式は初期化の直後に評価され、その後は更新のたびに、false になるまで再び評価されます。各回では、更新は本体全体の後、次の判定の前に実行されます。</p>
      <p>図のトークンは、初期化 → 判定 → 本体 → 更新 → 判定 …と進みます。各ステーションの下の回数は、初期化${forCount('init')}、判定${forCount('test')}、本体${forCount('body')}、更新${forCount('update')}です。出力は${M.FOR_T.at(-1).out.map(c).join(', ')}で、それぞれ別の行になります。</p>
      <p>for ループは、同値な while ループに書き換えられ、その逆も同じです。</p>
      ${pre(M.FOR_WHILE)}
      <p>1つ違いがあります。for のヘッダーで宣言された${c('i')}は、ループの中にしか存在しませんが、while ループの前で宣言すれば、その後ろにも残ります。</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "初期化、判定、本体、更新",
  },
  {
    kicker: '2.9', title: "桁と割り切れること", sub: "% 10、/ 10、% k",
    body: `
      <p class="lede">剰余演算子を使う標準的なアルゴリズムが2つあります。<b>整数を1桁ずつ分解する</b>ことと、ある整数が別の整数で<b>割り切れる</b>かを調べることです。</p>
      <p>正の${c("int n")}について、${c("n % 10")}は最後の桁で、${c("n / 10")}（整数の除算）は、その桁を取り除いた${c('n')}です。${c('n')}が0になるまで繰り返します。</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>図では、${M.DIG.n0}の桁を右から${M.DIG_DIGITS.slice().reverse().join(', ')}と取り出し、それぞれが${c('d')}を通ります。</p>
      <p>${c("a % b == 0")}は、${c('a')}が${c('b')}で割り切れるときちょうど true です。${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)}は${M.DIV.rem[1]}なので、${M.DIV.n}は${M.DIV.ks[1]}で割り切れます。${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)}は${M.DIV.rem[0]}なので、${M.DIV.ks[0]}では割り切れません。2で同じ判定をすると偶数と奇数に分けられ、ループの中の${c("d % 2 == 1")}がそうしています。</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "桁を取り出す",
  },
  {
    kicker: '2.9', title: "合計、平均、最大・最小、個数", sub: "ループが回るにつれて積み上げる",
    body: `
      <p class="lede">標準的なアルゴリズムは、ほかにもあります。ループの<b>前</b>で宣言した変数に途中の値を持たせ、ループの<b>中</b>で更新する、合計、最小値または最大値、個数です。</p>
      <p><b>合計</b>は 0 から始めて、値を 1 つずつ加えます: ${c("sum += d")}。${M.DIG.n0} のとき、${c('sum')} は最後に ${D.sum} になります。</p>
      <p><b>平均</b>は、合計を値の個数で割ったものです。整数の除算に注意します。</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')} は ${M.DIG_AVG} ですが、${c('avgInt')} は ${M.DIG_AVG_INT} で、小数部分が切り捨てられます。割る前にキャストします。割った後ではありません。</p>
      <p><b>最大値</b>は、これまでで最も大きい値を保持し、それより大きい値が来るたびに置き換えます: ${c("if (d > max)")}。ここでは ${c('max')} は最後に ${D.max} になります。初期値は最初の値にするか、実際の値がそれより小さくならない値にします。0 でよいのは、数字が負にならないからです。一般には ${c('Integer.MIN_VALUE')} を使います。<b>最小値</b>はその鏡像で、${c('Integer.MAX_VALUE')} から始めて ${c('<')} を調べます。最小の数字は ${M.DIG_MIN} です。</p>
      <p>基準を満たす回数の<b>個数</b>は、0 から始めて、if の中で 1 を加えます。${c("if (d % 2 == 1)")} は奇数の数字を数え、結果は ${D.odd} 個です。</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "合計、最大値、個数",
  },
  {
    kicker: '2.10', title: "String のアルゴリズム", sub: "反転と部分文字列の個数",
    body: `
      <p class="lede">String のアルゴリズムは、文字列に沿ってインデックスを進め、各位置で部分文字列を取り出します。<b>新しい文字列を作る</b>か、ある性質をもつ<b>部分文字列を調べたり数えたりする</b>ために使います。</p>
      <p>文字列を<b>反転</b>するには、1 文字ずつ、それまでに作った文字列の前に置きます。${c('substring(i, i + 1)')} は、インデックス ${c('i')} の 1 文字です。</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')} は ${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')} に伸びていきます。(${c("rev = rev + word.substring(i, i + 1)")} だと、単語がそのままコピーされます。)</p>
      <p>基準を満たす部分文字列を<b>数える</b>には、窓をずらしながら 1 つずつ調べます。</p>
      ${pre(M.CNT_CODE)}
      <p>窓 ${c(`substring(i, i + ${M.STR.find.length})`)} は ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')} を見ます。${M.CNT} が一致するので、${c('count')} は ${M.CNT} です。最後の窓の開始位置はインデックス ${M.CNT_T.at(-1).i} なので、${c('i')} は ${c(`s.length() - ${M.STR.find.length - 1}`)} 未満で止めなければなりません。もう 1 つ進むと、${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} は末尾を越えて ${c('StringIndexOutOfBoundsException')} をスローします。</p>
      <p>部分文字列の比較には ${c('equals')} を使います。ある部分文字列が性質をもつか<b>調べる</b>だけなら、同じループを最初に見つかった時点で止められます。あるいは ${c('indexOf')} を使うと、指定した部分文字列が最初に現れる位置が返り、どこにもなければ −1 が返ります。</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "反転と個数の数え上げ",
  },
  {
    kicker: '2.11', title: "入れ子の反復", sub: "ループの中のループ",
    body: `
      <p class="lede"><b>入れ子の反復</b>は、あるループの本体の中にあるループです。内側のループは、すべての反復を終えてから、外側のループが次の反復に進みます。</p>
      ${pre(M.GRID_CODE)}
      <p>${c("r = 0")} のとき、内側のループは ${c('c')} を 0 から ${G.cols - 1} まで動かします。そのあと ${c('println')} が行を終え、それから初めて ${c('r')} が 1 になります。図は、行ごとに 1 マスずつ格子を光らせます。内側の本体は ${G.rows} × ${G.cols} = ${M.GRID_INNER} 回実行され、次のように出力します。</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>内側のループの範囲は、外側の変数に依存させることもできます。ここでは内側のループが ${c("r + 1")} 回実行されるので、反復の回数は ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')} です。</p>
      ${pre(M.TRI.code)}
      <p>${c('count')} は ${M.TRI.count} で終わり、長方形ではなく三角形になります。</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "行ごとに見る格子",
  },
  {
    kicker: '2.12', title: "実行時間の非形式的な解析", sub: "文が何回実行されるかを数える",
    body: `
      <p class="lede"><b>文の実行回数</b>は、ある文が実行される回数です。ふつうは非形式的に、いくつかの反復をたどり、ループについて考えて求めます。</p>
      ${pre(M.RT_ONE)}
      <p>${c('i')} が 0 から ${c("n − 1")} までのとき、${c('count++')} は ${c('n')} 回実行されます。検査 ${c("i < n")} は ${c("n + 1")} 回実行されます。ループを終えるために、もう 1 回多く実行されます。</p>
      ${pre(M.RT_TWO)}
      <p>入れ子では、${c('n')} 回ある外側の反復のそれぞれが、内側のループを ${c('n')} 回実行します。したがって ${c('count++')} は ${c("n × n")} 回実行されます。${c(`n = ${nRT}`)} のとき、それは ${M.countOne(nRT)} 回と ${M.countTwo(nRT)} 回です。${c(`n = ${M.RT.nMax}`)} のとき、${M.countOne(M.RT.nMax)} 回と ${M.countTwo(M.RT.nMax)} 回です。${c('n')} が大きくなると、図の数は両方とも増えます。${c('n')} を 2 倍にすると、片方は 2 倍に、もう片方は 4 倍になります。</p>
      <p>回数は、ループの範囲から数えます。${c("for (int i = 1; i <= n; i++)")} も ${c('n')} 回実行されます。1 から始まる ${c("i < n")} は ${c("n − 1")} 回実行されます。前のページのような三角形は 1 + 2 + … + ${c('n')} 回実行されます。このような回数を比べれば、ストップウォッチを使わずに、あるループがほかより速いと言えます。</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n と n × n の比較",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "フローチャートで表したアルゴリズム。四角は手順、ひし形は真偽の判断で、左側を上に戻る矢印が反復を表します。", facts: () => [['decisions', "2（ループ、if）"], ["条件の検査", M.FLOW_TESTS], ["数えた手順", M.FLOW_STEPS]] },
  token: { text: "実行位置。判断によって分かれた道のどちらかに進んだり、ループで上に戻ったりする場合を除いて、文を 1 つずつ順に実行します。", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "値を入れた箱としての変数。値が変わるのは、文がそれに代入したときだけです。", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n の動き", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "2 つの int 変数。比較は値を読むだけで、どちらも変えません。", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "関係式はどれも boolean に評価されます。赤が true、無地が false です。", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "数直線上の a（赤）と b（青）の位置。< と > は、どちらがより左にあるかを問います。", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "if-else では、条件は 1 回だけ検査され、2 つの本体のうちちょうど 1 つが実行されます。実行後は 2 つの道が再び合流します。", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "条件が読む変数と、ここまでに出力された内容。", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "上から順に検査される条件。最初に true になった条件がその値を受け止め、それより下は検査されずに飛ばされます。", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "4 つの部分。実行されるのは多くても 1 つで、else は、どの条件も true でなかったときだけ実行されます。", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "評価される点数と、連鎖が割り当てる評価。", facts: () => [['scores', L.scores.join(', ')], [`順序を誤ると、${L.scores[1]} は次の評価になる`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "外側の if。条件が false のとき、トークンはその内側をすべて迂回します。", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "外側の本体の中にある内側の if-else。その条件は、外側の条件が true のときだけ評価されます。", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "2 つの変数と、出力。", facts: () => M.NEST.cases.map((cs, i) => [`age ${cs[0]}, ${cs[1] ? 'permit' : "許可証なし"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "boolean が 2 つなら組み合わせは 4 通りなので、表は 4 行です。", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp; は両方が true のときだけ true、|| はどちらかが true なら true、! は反転します。赤が true です。", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "左のオペランドは必ず最初に評価されます。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "右のオペランドは、左だけでは答えが決まらないときにだけ実行されます。ここでは、これを飛ばすことでゼロによる除算を避けます。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["&amp;&amp; で評価される", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["|| で評価される", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "式全体の値。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "両方の式が検査する変数。", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "a と b のすべての組み合わせ。真理値表にはその 4 通りすべてが必要です。", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} と ${esc(M.DEM[0].r)} はどの行でも同じなので、同値です。`, facts: () => [["一致する行", `${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} / 4`]] },
  dem2: { text: `${esc(M.DEM[1].l)} と ${esc(M.DEM[1].r)} はどの行でも同じなので、同値です。`, facts: () => [["一致する行", `${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} / 4`]] },
  vars: { text: "各変数は参照（矢印）か null を保持します。s1 と s2 は同じ参照を保持しています。", facts: () => [["s1, s2", "オブジェクト 1"], ['s3', "オブジェクト 2"], ['s4', 'null']] },
  objs: { text: `別々の String オブジェクトが 2 つあり、どちらも "${M.REFS.word}" です。== は両者を区別しますが、equals は区別しません。`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "参照への == は、同じオブジェクトか。equals は、同じ内容か。", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "ループの変数。sum は累積し、k は数えてループを制御します。", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "ループの後の println は、条件がやっと false になったときに 1 回だけ実行されます。", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "条件を検査するたびに 1 行ずつ。最後の行は false で、ループはそこで終わります。", facts: () => [['checks', M.WHILE_TESTS], ["本体の実行", M.WHILE_BODY]] },
  never: { text: "最初の検査で条件が false なので、本体は 0 回実行されます。", facts: () => [["開始時の k", M.ERR[0].k0], ["本体の実行", 0]] },
  forever: { text: "k は 1 から 2 ずつ増えるので 6 にならず、k != 6 は常に true で、ループは終わりません。", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k が 5 のとき k &lt; 5 は false なので、5 は出力されません。反復が 1 回足りません。", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "初期化はほかの何よりも先に 1 回だけ実行され、ループ制御変数を宣言します。", facts: () => [['runs', forCount('init')]] },
  forring: { text: "ループは、検査、本体、更新、再び検査の順に進みます。更新は本体全体の後にあります。", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "ループ制御変数と、出力。", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10 は最後の桁で、n / 10 はそれを落とします。n が 0 になるまで繰り返します。", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "ループの前で宣言し、ループの中で更新します。合計、最大値、奇数の桁の個数です。", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "各文字をそれまでに作った文字列の前に置くので、最後の文字が先頭になります。", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "2 文字の窓がずれていきます。その部分文字列が目的の文字列と等しいたびに、count が増えます。", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "各行は外側のループの 1 回の反復で、各マスは内側のループの 1 回の反復です。内側のループが終わってから、外側が進みます。", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["内側の本体の実行", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print は同じ行にとどまり、println は各行の後で行を終えます。", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "ループが 1 つ。本体は n 回実行されます。", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ の実行", M.countOne(n)], ["i < n の検査", M.testsOne(n)]]; } },
  rttwo: { text: "入れ子のループ。n 回のループを n 回行うので、全部で n × n 回です。", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ の実行", M.countTwo(n)]]; } },
};

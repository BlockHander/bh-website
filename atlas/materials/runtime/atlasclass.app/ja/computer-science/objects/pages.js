// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: "第1章", title: "オブジェクトとメソッドの利用", sub: "値、参照、そしてそれらを使うメソッド",
    body: `
      <p class="lede">変数は、メモリの中の名前のついた箱です。<b>基本型</b>の変数は値を持ち、<b>参照型</b>の変数は<b>オブジェクト</b>の場所を持ちます。</p>
      ${pre(R.lines, ['', `copy は独自の${R.score}を持つ`, `score はまだ${R.score}のまま`, "参照", "同じ参照"])}
      <p>図ではこれらの行を実行します。${code("copy = score")}は値${R.score}を2つ目の箱にコピーするので、${code('copy')}が${R.later}になっても、${code('score')}は変わりません。${code('name')}には文字がまったく入っていません。その箱が持つのは、メモリの別の場所に作られた String オブジェクトを指す矢印（赤）です。${code("other = name")}がコピーするのはオブジェクトではなく矢印です。矢印は2本、オブジェクトは1つです。</p>
      <p>この違いは Java 全体に、そしてこの章全体にかかわります。変数が何を持つか、メソッドに何が渡され何が返ってくるか、${code('new')}が何を作るか、そして String が一度作られると決して変わらない理由です。</p>
      <p>この章は、AP Computer Science A の単元1「<b>オブジェクトとメソッドの利用</b>」で、選択問題の得点の15〜25%を占めます。内容は、コンパイルとエラー（1.1）、型・式・代入（1.2〜1.6）、ライブラリ・ドキュメント・メソッド（1.7〜1.11）、オブジェクトとその生成（1.12〜1.14）、String（1.15）です。試験の42問の選択問題には Java Quick Reference が付き、使える可能性のあるライブラリのメソッドがすべて載っています。自由記述問題の第1問では String のメソッドを呼び出します。</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "基本型と参照",
  },
  {
    kicker: '1.1', title: "アルゴリズム、プログラム、コンパイラ", sub: "と3種類のエラー",
    body: `
      <p class="lede"><b>アルゴリズム</b>は、作業を完了したり問題を解いたりするための、段階的な手順です。言葉で書いても、図にしても、プログラムとして書いてもかまいません。</p>
      <p><b>順次実行</b>は、手順を順番に並べたもので、1つずつ実行されます。Java のメソッドは、流れを変えるものがない限り、文を上から下へ実行します。</p>
      <p>コードはどんなテキストエディタでも書けますが、多くのプログラマは<b>統合開発環境</b>（IDE）を使います。IDE には、コードを書き、コンパイルし、実行するためのツールがあります。<b>コンパイラ</b>はソースコードの一部のエラーを調べて変換します。Java のコンパイラはバイトコードを作り、それを Java 仮想マシン（JVM）が実行します。コンパイラが見つけたエラーは、プログラムを実行する前に必ず直さなければなりません。</p>
      <p>図では、3つのプログラムを順に流します。それぞれに1種類のエラーがあります。</p>
      ${pre(syn.lines, ["; がない"])}
      <p><b>構文エラー</b>は、言語の規則に違反しています。コンパイラが見つける（${code(syn.msg)}）ので、何も実行されません。</p>
      ${pre(exc.lines)}
      <p><b>実行時エラー</b>は、プログラムの実行中に起こり、たいていはプログラムを異常終了させます。これは<b>例外</b>です。コンパイラが検出しなかったエラーで、通常の実行の流れを中断します（${code(exc.msg)}）。</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p><b>論理エラー</b>は、コンパイルも実行もできますが、動作が正しくありません。${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')}の平均は${lgc.want}になるはずです。特定のデータで<b>テスト</b>し、期待される結果と比べることでしか見つかりません。（${lgc.out}と出力される理由は、1.3のページで扱います。）</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "コンパイルしてから実行",
  },
  {
    kicker: '1.2', title: "変数とデータ型", sub: "int、double、boolean、参照",
    body: `
      <p class="lede"><b>データ型</b>は、値の集合と、その値に対する演算です。どの型も<b>基本型</b>か<b>参照型</b>のどちらかです。</p>
      <p>このコースでは、数とブール値のために、3つの基本型を使います。</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "実数", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> または <code>false</code>", "<code>true</code>"]])}
      <p>Java にはほかに5つの基本型（<code>long</code>、<code>short</code>、<code>byte</code>、<code>float</code>、<code>char</code>）がありますが、コースと試験の範囲外です。String のように基本型でないものはすべてオブジェクトで、その型は<b>参照型</b>です。</p>
      <p><b>変数</b>は、値を保持する記憶場所で、その値はプログラムの実行中に変わることがあります。どの変数にも<b>名前</b>と<b>型</b>があり、基本型の変数は、その型の値を持ちます。</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "コンパイルできない" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>int は double に収まります。${code("double w = 7;")}は${M.TYPES[3].stored}を格納します。double は int に収まらないので、${code("int m = 2.5;")}はコンパイルエラーになります。<i>${M.TYPE_ERR}</i></p>
      <p>型は、その値が取りうるものから選びます。生徒の人数は <code>int</code>、価格や平均は <code>double</code>、明かりがついているかどうかは <code>boolean</code> です。</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "型のある変数",
  },
  {
    kicker: '1.3', title: "出力と文字列リテラル", sub: "print、println、エスケープシーケンス",
    body: `
      <p class="lede"><code>System.out.print</code> と <code>System.out.println</code> は、画面に情報を表示します。<code>println</code> はその後でカーソルを次の行に移し、<code>print</code> はカーソルをそのままにします。</p>
      <p><b>リテラル</b>は、固定された値をコードで表したものです。<code>7</code>、<code>2.5</code>、<code>true</code> がそうです。<b>文字列リテラル</b>は、二重引用符で囲んだ文字の並びです。<code>"CSA"</code> がそうです。</p>
      <p>引用符の中には、そのまま入力できない文字があります。<b>エスケープシーケンス</b>はバックスラッシュで始まり、特別な意味を持ちます。このコースでは3つを使います。</p>
      ${tbl(["エスケープシーケンス", 'means'], [['<code>\\"</code>', "二重引用符"], ['<code>\\\\</code>', "バックスラッシュ"], ["<code>\\n</code>", "改行"]])}
      ${pre(M.PRINT)}
      <p>コンソールには次のように表示されます（図では1文字ずつ入力されます）。</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p>最初の <code>print</code> はカーソルを <code>AP </code> の後ろに残すので、<code>CSA</code> は同じ行に続きます。最後の行では、<code>\\\\</code> がバックスラッシュを1つ出力し、<code>\\n</code> が文字列の途中で新しい行を始めます。</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "コンソール",
  },
  {
    kicker: '1.3', title: "算術式", sub: "int の除算、剰余、優先順位",
    body: `
      <p class="lede">算術式は、数値、変数、演算子 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>、<code>%</code> を組み合わせたものです。<code>int</code> 同士なら結果は <code>int</code>、少なくとも1つが <code>double</code> なら結果は <code>double</code> になります。</p>
      ${pre(A.lines, A.out)}
      <p>int 同士の除算では、商の<b>整数部分</b>だけが残ります。${A.a}個のブロックは、${A.b}個ずつの組が${A.q}組できます。<b>剰余演算子</b> <code>%</code> は、あまりを返します（${A.r}）。除算に double が入ると、結果は商そのものになります（${A.out[2]}）。（このコースで <code>%</code> を使うのは、<code>a ≥ 0</code> かつ <code>b &gt; 0</code> の場合だけです。）</p>
      <p><b>優先順位</b>：<code>*</code>、<code>/</code>、<code>%</code> は <code>+</code> と <code>-</code> より先に適用されます。優先順位が同じ演算子は左から右へ進み、括弧はまとまりを変えます。コンパイラは、コンパイル時にこのように値と演算子をまとめます。</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p><code>1 / 2 * 4.0</code> では、<code>1 / 2</code> は int の除算で、double が現れる前にすでに${M.idiv(1, 2)}になっています。</p>
      <p>int を int の0で割ると、その行が実行されたときに <b>ArithmeticException</b> が投げられます。（double を0で割ることや、そこで生じる特別な double の値は、コースの範囲外です。）</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "17を5ずつに分ける",
  },
  {
    kicker: '1.4', title: "代入文と入力", sub: "右辺を計算して、左辺に格納する",
    body: `
      <p class="lede"><b>代入演算子</b> <code>=</code> は、右側の式を計算して1つの値にし、左側の変数に格納します。</p>
      <p>変数は、式で使う前に値を与えなければならず、その値は互換性のある型でなければなりません。最初の代入が変数を<b>初期化</b>します。その後の代入は値を置き換え、古い値は失われます。</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>だから、2つの変数を交換するには3つ目の変数が必要です。<code>temp</code> がなければ、<code>a = b</code> によって、b が受け取る前に a の${M.SWAP.a}が壊れてしまいます。図では、コピーを箱から箱へ動かします。コピー元は値を保ちます。</p>
      <p>プログラムが実行されるとき、式は1つの値に評価され、その値には型があります。<code>a + b</code> は <code>int</code>、<code>a + 0.5</code> は <code>double</code> です。<code>count = count + 1</code> のような文は方程式ではありません。count を読み、1を加え、結果を書き戻します。</p>
      <p>参照変数には、新しいオブジェクトか <code>null</code> を代入できます。リテラル<b><code>null</code></b>は、その参照がどのオブジェクトにも結びついていないことを表します。</p>
      <p><code>a = b = 4;</code> のような、式の中での代入は、コースの範囲外です。</p>
      <p><b>入力</b>には、触覚、音声、視覚、テキストがあります。<code>Scanner</code> クラスは、キーボードから入力されたテキストを読む方法の1つです。試験では、特定の形式のユーザー入力は問われません。</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "交換",
  },
  {
    kicker: '1.5', title: "キャスト", sub: "切り捨て、拡張、四捨五入",
    body: `
      <p class="lede">キャスト演算子 <code>(int)</code> と <code>(double)</code> は、値を一方の基本型からもう一方へ変換します。</p>
      <p>double を int にキャストすると<b>切り捨て</b>られます。小数点より後ろの桁が取り除かれ、符号にかかわらず値はゼロに近づきます。</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>キャストは、そのすぐ後ろの値に適用されます。<code>(double) 7 / 2</code> は7をキャストしてから double として割ります。<code>(double) (7 / 2)</code> は先に int の除算をして、その結果（${M.CASTEX[4][1]}）をキャストします。</p>
      <p>int を double に自動的に<b>拡張</b>するコードもあります。<code>1 + 2.5</code> や、int を double 変数に格納するときです（1.2のページ）。</p>
      <p>double を最も近い整数に<b>四捨五入</b>するには、ゼロから遠ざかる向きに半単位だけずらしてから切り捨てます。<code>(int) (x + 0.5)</code>（<code>x</code> が負でないとき）、<code>(int) (x - 0.5)</code>（<code>x</code> が負のとき）です。</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>図では、これらをそれぞれキャストします。赤はゼロに向かって切り捨て、青は半分だけずらしてから切り捨てます。</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "切り捨てと四捨五入",
  },
  {
    kicker: '1.5', title: "変数の範囲", sub: "整数のオーバーフローと丸め誤差",
    body: `
      <p class="lede"><code>int</code> は、決まった量のメモリ（${M.INT.bytes}バイト）に格納されるので、<code>Integer.MIN_VALUE</code> から <code>Integer.MAX_VALUE</code> まで（両端を含む）という範囲があります。</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n は${M.ovfAfter(k)}`))}
      <p>式を評価した結果が範囲外の int になるときは、<b>整数のオーバーフロー</b>が起こります。結果は範囲内の int になりますが、期待した値ではありません。<code>MAX_VALUE</code> を1つ超えると <code>MIN_VALUE</code> になります。図では、int を輪にして（縮尺は正確ではありません）、継ぎ目を上に置いています。エラーメッセージは出ません。プログラムは間違った数のまま進みます。</p>
      <p>double の限界は別です。double も決まった量のメモリに格納されるので、保持できる精度より細かい結果は、表現できる最も近い値に丸められます。これが<b>丸め誤差</b>です。</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>${M.ROUNDOFF.a}も${M.ROUNDOFF.b}も、2進数では正確に表せず、その小さな誤差が合計に現れます。丸め誤差を避けるには、できるだけ int を使います。お金は、ドルではなくセントで数えます。（それを避ける特別な10進数の型は、コースの範囲外です。）</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "int の輪",
  },
  {
    kicker: '1.6', title: "複合代入演算子", sub: "+=、−=、*=、/=、%=、++、−−",
    body: `
      <p class="lede"><b>複合代入演算子</b>は、変数の値と右側の値のあいだで計算を行い、その結果を変数に代入します。</p>
      <p><code>score += 5</code> は <code>score = score + 5</code> と同じ働きをします。<code>-=</code>、<code>*=</code>、<code>/=</code>、<code>%=</code> も同様で、int に対する <code>/=</code> は整数の除算です。</p>
      <p><b>後置インクリメント</b>演算子 <code>++</code> は、数値の変数に1を加えて格納します。<b>後置デクリメント</b>演算子 <code>--</code> は、1を引きます。</p>
      ${pre(C.lines, C.vals.map(v => `score は${v}`))}
      <p>図では各行を実行し、それぞれの値をテープに残していきます。紙の上でも同じようにたどりましょう。1行ごとに、新しい値が1つ決まります。</p>
      <p>前置の形（<code>++x</code>）や、ほかの式の中でのインクリメント（<code>arr[x++]</code>）は、コースの範囲外です。</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "1つの変数、たくさんの代入",
  },
  {
    kicker: '1.7–1.8', title: "ライブラリ、API、コメント", sub: "自分で書いていないクラスを使う",
    body: `
      <p class="lede"><b>ライブラリ</b>は、クラスの集まりです。<b>アプリケーションプログラミングインターフェース</b>（API）の仕様は、それらの使い方をプログラマに伝えます。</p>
      <p><b>クラス</b>は、参照型を定義します。ライブラリのクラスは<b>パッケージ</b>にまとめられています。String と Math は <code>java.lang</code> に、Scanner と ArrayList は <code>java.util</code> にあります。既存のクラスは、コードを見なくてもオブジェクトを作るのに使え、それを可能にするのがドキュメントです。</p>
      <p>クラスの<b>属性</b>は、そのクラスに関するデータで、変数に格納されます。String の文字がそうです。クラスの<b>振る舞い</b>は、インスタンスにできること、またはインスタンスに対してできることで、<b>メソッド</b>で定義されます。<code>length()</code> や <code>substring</code> がそうです。</p>
      <p><b>コメント</b>は、元のプログラマや、ほかの人にコードを説明します。コンパイラはコメントを無視し、実行されることもありません。Java のコメントには3種類あります。</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   over several lines */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>図では、String を棚から取り出して、<code>substring</code> のドキュメントを開きます。</p>
      <p><b>事前条件</b>は、メソッドが期待どおりに働くために、実行の直前に真でなければならない条件です。メソッドがそれを確かめることは期待されていません。<code>substring</code> を、<code>to</code> が末尾を超える値で呼び出すと事前条件が破られ、丁寧な答えではなく、例外になります。</p>
      <p><b>事後条件</b>は、メソッドの実行後に常に真でなければならない条件です。返される値や、その後のオブジェクトの属性の値など、結果を表します。</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "ライブラリとそのドキュメント",
  },
  {
    kicker: '1.9', title: "メソッドシグネチャ", sub: "パラメータ、引数、戻り値",
    body: `
      <p class="lede"><b>メソッド</b>は、名前のついたコードのまとまりで、呼び出されたときだけ実行されます。<b>ブロック</b>は、波括弧で囲まれたコードのことです。</p>
      <p><b>手続きの抽象化</b>：メソッドがどう書かれているかを知らなくても、何をするかさえ分かれば使えます。必要なことは、ヘッダーに書かれています。</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p><b>パラメータ</b>は、ヘッダーで宣言され、メソッドの中で使われる変数です（<code>base</code>、<code>exponent</code>）。<b>メソッドシグネチャ</b>は、メソッド名と、パラメータの型を順に並べたリストです。<code>pow(double, double)</code> がそうです。パラメータのないメソッドは、リストが空になります。<code>length()</code> がそうです。</p>
      <p><b>引数</b>は、メソッドを呼び出すときに渡す値です。引数は、パラメータと数も順序も一致していなければなりません。引数は<b>値渡し</b>で渡され、各パラメータは引数のコピーとして始まります。図では、${P.base}と${P.exp}が、コピーの${P.args[0]}と${P.args[1]}になります。</p>
      ${pre(P.lines, ['', P.r])}
      <p><b>void でない</b>メソッドは、戻り値の型の値を返します。その値を使うには、変数に格納するか、式の中で使います。<b>void</b> メソッドは何も返さないので、式の一部にはできません。<code>int x = System.out.println(5);</code> はコンパイルできません。</p>
      <p>同じ名前で、シグネチャの異なるメソッドが複数あるとき、メソッドは<b>オーバーロード</b>されています。<code>Math.abs(int)</code> と <code>Math.abs(double)</code> がそうです。どれが実行されるかは、引数で決まります。</p>
      <p>呼び出しは、文の並びを中断します。まずメソッドの文が実行され、最後の文（または <code>return</code>）が実行されると、制御は呼び出しのすぐ後ろに戻ります。</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "機械としてのメソッド",
  },
  {
    kicker: '1.10–1.11', title: "クラスメソッドと Math クラス", sub: "static メソッドと Math.random()",
    body: `
      <p class="lede"><b>クラスメソッド</b>は、個々のオブジェクトではなく、クラスに属します。ヘッダーにキーワード <code>static</code> があり、クラス名とドット演算子で呼び出します。<code>Math.sqrt(2.0)</code> がそうです。それを定義しているクラスの内側では、クラス名を省略できます。</p>
      <p><b>Math</b> クラスは <code>java.lang</code> にあるので、import なしで使え、クラスメソッドだけを持ちます。Java Quick Reference には5つ載っています。</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "int の絶対値"], ["<code>static double abs(double x)</code>", "double の絶対値"], ["<code>static double pow(double base, double exponent)</code>", "base の exponent 乗"], ["<code>static double sqrt(double x)</code>", "非負の平方根"], ["<code>static double random()</code>", "0.0以上1.0未満の double"]])}
      <p><code>Math.random()</code> の範囲は、0.0を含み（<b>含む</b>端点）、1.0を含みません（<b>含まない</b>端点）。算術演算とキャストで、ほしい範囲に動かします。</p>
      ${pre([RD.line])}
      <p>図では、これを段階的に行います。<code>* ${RD.n}</code> は [0.0, 1.0) を [0.0, ${RD.n}.0) に引き伸ばします。<code>(int)</code> は各部分を0、1、…、${RD.n - 1}に切り捨てます。${RD.n}個の等しい部分なので、${RD.n}個の値が等しい確率で出ます。<code>+ ${RD.lo}</code> は、それを${RD.lo}、…、${RD.lo + RD.n - 1}にずらします。一般に、<code>(int) (Math.random() * count) + low</code> は、<code>count</code> 個の int のどれか1つ（<code>low</code> から始まる）を返します。</p>
      <p>${RD.k}回振った結果は${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}でした。等しい確率で出ることは、短い試行で同じ回数ずつ出ることを意味しません。</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "Math.random()、拡大とシフト",
  },
  {
    kicker: '1.12', title: "オブジェクト：クラスのインスタンス", sub: "設計図と、それが作るもの",
    body: `
      <p class="lede"><b>クラス</b>は、オブジェクトの属性と振る舞いを形式的に実装したもの、つまり設計図です。<b>オブジェクト</b>は、そのクラスの具体的な<b>インスタンス</b>で、それらの属性に対して独自の値を持ちます。</p>
      <p>図では、仮想のクラス Book を使います。属性は2つ（タイトルとページ数）、振る舞いも2つ（<code>getTitle()</code> と <code>getPages()</code>）です。そこから作られた Book は、それぞれ独自のタイトルとページ数を持ちます：${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}。</p>
      <p>関連するクラスは、共通の属性と振る舞いを1つのクラス、つまり<b>スーパークラス</b>に置くことで共有できます。それを拡張するクラス、つまり<b>サブクラス</b>は、それらの属性と振る舞いをもう一度書かなくても利用できます。これが<b>継承</b>の関係です。（継承を設計して書くことは、コースの範囲外です。）</p>
      <p>Java のすべてのクラスは <b>Object</b> クラスのサブクラスです。そのため、どのオブジェクトも <code>toString()</code> や <code>equals</code> のようなメソッドを持ちます。</p>
      <p>参照型の変数は<b>オブジェクト参照</b>を持ちます。これはオブジェクトのメモリ上のアドレスと考えられます。図の矢印であり、オブジェクトそのものではありません。</p>
      ${pre(["Book b;", "String s;"], ["b は Book への参照を持てる", "s は String への参照を持てる"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "クラスとそのオブジェクト",
  },
  {
    kicker: '1.13', title: "オブジェクトの生成と保存", sub: "new、コンストラクタ、null",
    body: `
      <p class="lede">オブジェクトは、キーワード<b><code>new</code></b>と、そのクラスの<b>コンストラクタ</b>の1つの呼び出しで作ります。</p>
      <p>コンストラクタは、クラスと同じ名前を持ちます。その<b>シグネチャ</b>は、その名前と、パラメータの型を順に並べたリストです。ヘッダーには、パラメータの型と名前が並びます。仮想の Book のドキュメントには、次のものが載っています。</p>
      ${pre(M.BOOK_DOC)}
      <p>シグネチャの異なる2つのコンストラクタがあります。コンストラクタは<b>オーバーロード</b>されていて、どちらが呼ばれるかは引数で決まります。<code>new Book("${B0.title}")</code> は、2つ目を呼び出します。</p>
      ${pre(M.NEWOBJ)}
      <p>図では、最初の行を順に実行します。<code>new</code> が Book のメモリを確保し、コンストラクタが実行され、そのパラメータが属性の初期値を設定します。その後、新しいオブジェクトへの参照が <code>b</code> に格納されます。メソッドの呼び出しと同様に、コンストラクタの呼び出しも文の並びを中断し、最後の文が実行されると、制御は呼び出しのすぐ後ろに戻ります。</p>
      <p>コンストラクタの引数は、パラメータの型と数も順序も合っていなければならず、値渡しで渡されます。<code>new Book(${B0.pages}, "${B0.title}")</code> は、int の次に String を取るコンストラクタがないため、コンパイルできません。</p>
      <p>参照型の変数は、オブジェクト参照を持つか、オブジェクトがなければ <code>null</code> を持ちます。<code>c</code> は何も指していません。</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "インスタンスメソッドの呼び出し", sub: "ドット演算子と null",
    body: `
      <p class="lede"><b>インスタンスメソッド</b>は、そのクラスのオブジェクトに対して、オブジェクトの名前、ドット演算子、メソッドの順に書いて呼び出します。<code>b.getPages()</code> がそうです。</p>
      ${pre(M.CALL, [`p は${B0.pages}`, 'NullPointerException'])}
      <p>この呼び出しは、<code>b</code> の参照をたどってそのオブジェクトに行き、そのオブジェクトに対して <code>getPages()</code> を実行し、返された int（${B0.pages}）を <code>p</code> に格納します。別の Book オブジェクトなら、そのオブジェクト自身のページ数を答えます。</p>
      <p><code>c</code> は <code>null</code> です。矢印をたどる先のオブジェクトがありません。null 参照に対してメソッドを呼び出すと、その行が実行されたときに <b>NullPointerException</b> が投げられます。コンパイルはできます。コンパイラが調べるのは、Book に <code>getPages()</code> があるかどうかだけだからです。</p>
      <p>1.10のページのクラスメソッドと比べましょう。<code>Math.sqrt(x)</code> はクラスに対して呼び出します。<code>s.length()</code> は1つの String オブジェクトに対して呼び出し、その文字列だけについて答えます。</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "参照を通した呼び出し",
  },
  {
    kicker: '1.15', title: "String オブジェクト", sub: "不変。連結すると新しいオブジェクトができる",
    body: `
      <p class="lede"><b>String</b> オブジェクトは、文字の並びを表します。文字列リテラル <code>"cat"</code> から作るか、コンストラクタ <code>new String("cat")</code> で作ります。String は <code>java.lang</code> にあり、最初から使えます。</p>
      <p>String オブジェクトは<b>不変</b>です。一度作られると、その文字は決して変わりません。String に対して呼び出したメソッドは、それを変更せず、新しい値を返します。</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v}は「${r.s}」`))}
      <p><code>+</code> と <code>+=</code> は String を<b>連結</b>し、<b>新しい</b> String オブジェクトを作ります。図では、<code>s = s + "s"</code> が「${M.CONCAT_RUN[1].s}」を作り、s をそれに向けます。「${M.CONCAT_RUN[0].s}」のオブジェクトは、まったく「${M.CONCAT_RUN[0].s}」のままです。</p>
      <p>基本型を String と連結すると、String に変換されます。<code>+</code> は左から右へ働くので、String が最初にどこに現れるかが重要です。<code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code> では、各数がテキストとして順に連結され、<code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code> では、先に1 + 2が int として加えられます。</p>
      <p>どのオブジェクトも String と連結できます。Java は、そのオブジェクトの <code>toString</code> メソッドを呼び出します。これはすべてのクラスが Object から受け継いでいて、オブジェクトを表す文字列を返します。サブクラスは、これをしばしば<b>オーバーライド</b>します（スーパークラスと同じシグネチャを持つ public メソッドで、独自の動作を持つもの）。そのようなオーバーライドを書くことは、コースの範囲外です。</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "連結すると新しいオブジェクトができる",
  },
  {
    kicker: '1.15', title: "String のメソッド", sub: "インデックス、length、substring、indexOf",
    body: `
      <p class="lede">String の文字には、0から長さより1小さい値までの<b>インデックス</b>があります。その範囲外のインデックスを使うと、<b>StringIndexOutOfBoundsException</b> が投げられます。</p>
      <p>Java Quick Reference には、次の String のメソッドが載っています（およびコンストラクタ。<code>split</code> はテキストファイルとともに、トピック4.6で扱います）。</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "文字数"], ["<code>String substring(int from, int to)</code>", "インデックス <code>from</code> からインデックス <code>to - 1</code> までの文字"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "<code>str</code> が最初に現れるインデックス。見つからなければ −1"], ["<code>boolean equals(Object other)</code>", "次のページ"], ["<code>int compareTo(String other)</code>", "次のページ"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> は、<b>含まれない</b>最初のインデックスなので、<code>substring(from, to)</code> は <code>to - from</code> 文字になります。<code>indexOf</code> が見つけるのは最初の出現だけです。"NA" はインデックス${M.WORD.indexOf('NA', M.SOPS[3].at + 1)}からも始まります。</p>
      <p><code>index</code> の位置の1文字だけを持つ文字列は、<code>substring(index, index + 1)</code> です。</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "インデックスに並ぶタイル",
  },
  {
    kicker: '1.15', title: "文字列の比較", sub: "equals、compareTo、== ではなく",
    body: `
      <p class="lede"><code>equals</code> は、2つの String が同じ文字の並びを持つかを調べます。<code>compareTo</code> は、どちらが先に来るかを調べます。</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> と <code>b</code> は、同じ文字を持つ2つの別のオブジェクトを参照しています。<code>a.equals(b)</code> は文字を1組ずつ比べます：${CMP.out[3]}。<code>a == b</code> は参照を比べ、同じオブジェクトを指しているかを調べます：${CMP.out[2]}。String の比較には <code>equals</code> を使います。（<code>==</code> による参照の比較は、トピック2.6で再び出てきます。）</p>
      <p><code>a.compareTo(other)</code> は、<code>a</code> が <code>other</code> より前に来るなら0より小さい値、等しいなら0、<code>a</code> が後に来るなら0より大きい値を返します。String はアルファベット順に並べられ、最初に異なる文字で決まります。「${CMP.a}」と「${CMP.c}」はインデックス${CMP.diff}まで一致し、そこでは「${CMP.a[CMP.diff]}」が「${CMP.c[CMP.diff]}」より後に来るので、結果は正になります。頼ってよいのは符号だけです。Quick Reference が保証しているのはそれだけです。</p>
      <p>このコースでは、<code>equals</code> は String をほかの String と比べるときにしか使いません。</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "同じ文字、異なるオブジェクト",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "各変数は、名前と型を持つメモリの箱です。int の箱は値を持ち、String の箱は参照を持ちます。", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "String オブジェクト：その文字はここにあり、どの変数の中にもありません。", facts: () => [['characters', `"${R.name}"`], ["それへの参照", "name と other"]] },
  refs: { text: "参照は矢印で描かれます。other = name は矢印をコピーするので、2つの変数は同じ1つのオブジェクトを参照します。", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "箱から箱へ動く基本型の値：代入はそれをコピーし、元の箱は自分の値を保ちます。", facts: () => [['copied', R.score], ["その後 copy を次の値に設定", R.later]] },
  pipeline: { text: "ソースコードはバイトコードにコンパイルされ、Java 仮想マシンがそれを実行します。エラーがあると、見つかった場所でプログラムが止まります。", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "コンパイラは、コードが言語の規則に合っているかを調べます。構文エラーはここで見つかり、何かを実行する前に直さなければなりません。", facts: () => [['catches', "構文エラー"], ['message', syn.msg]] },
  jvm: { text: "JVM がプログラムを実行します。例外のような実行時エラーが起こると、ここでプログラムが異常終了します。", facts: () => [['catches', "実行時エラー"], ['message', exc.msg]] },
  program: { text: "3つのプログラムには、それぞれ1種類のエラー（構文、実行時、論理）があります。", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `3のうち ${a.pass + 1}`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "3つの基本型の5つの変数です。型は値の集合です。int の箱は整数、double の箱は実数、boolean の箱は true か false を取ります。", facts: () => M.TYPES.map(t => [t.line, t.error ? "コンパイルエラー" : t.stored]) },
  literal: { text: "リテラルは、コードに書かれたとおりの値です。int リテラルは double 変数へ拡張されますが、double リテラルは int 変数には収まりません。", facts: () => [["double への7", M.TYPES[3].stored], ["int への2.5", "コンパイルエラー"]] },
  console: { text: "コンソールです。print は出力した文字の後ろにカーソルを残し、println は新しい行へ移します。エスケープシーケンス：\\\" \\\\ \\n。", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `${A.a}個のブロックを${A.b}個ずつの組に分けます。完全な組は${A.a} / ${A.b}、あまりのブロックは${A.a} % ${A.b}です。`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `除算に double が入ると、あまりのブロックは組の端数として数えられます。${A.b}分の${A.r}です。`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "3つの int 変数です。代入のたびに箱の値が置き換わり、古い値は失われます。", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "右辺の値が、左辺の変数にコピーされます。", facts: () => [['before', `a ${M.SWAP.a}、b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}、b ${M.swapAfter(4).b}`]] },
  numline: { text: "数直線と、目盛りにある int。", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}、四捨五入 ${M.round(x)}`]) },
  double: { text: "キャストされる前の double。", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int) は小数点より後ろの桁を切り捨てます。正の値は下へ、負の値は上へ動き、常に0に向かいます。", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "0.5を加え（x が負なら引き）、切り捨てると、最も近い整数になります。", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `すべての int を順に並べた輪です（縮尺は正確ではありません）。${M.INT.bytes}バイトが MIN_VALUE から MAX_VALUE までの値を保持します。MAX_VALUE に1を加えると、継ぎ目を越えます。`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n を1ずつ加えていきます。MAX_VALUE を超えると MIN_VALUE に回り込みます。エラーなしの整数オーバーフローです。", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "1つの int 変数が、複合代入のたびに変わります。", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "各行の後の score の値を、順に示します。", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y は x = x op y を意味します。古い値に対して計算し、その後で代入します。", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "パッケージにまとめられたクラスです。String や Math のような java.lang のクラスは、最初から使えます。", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "Javadoc コメントのドキュメントです。substring が何をするか、その事前条件、そしてシグネチャが載っています。コードを見なくても使えます。", facts: () => [['signature', 'substring(int, int)'], ['returns', "新しい String"]] },
  pow: { text: "Math.pow：2つの double パラメータを取り、double を返します。int の引数は、double のパラメータへ拡張されます。", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println は void です。出力はしますが、格納できる値は返しません。", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r は、呼び出しが返した値を格納します。", facts: () => [['r', P.r]] },
  args: { text: "引数です。各パラメータは引数のコピーとして始まります。値渡しです。", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "戻り値で、メソッドの戻り値の型である double です。", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "Math.random() の範囲を、乗算で引き伸ばし、(int) で整数に切り捨て、加算でずらします。", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k}回振りました。各値は範囲の等しい割合を占めるので、どれも等しい確率で出ます。`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "1回の試行です。ランダムな double が式を通って、int になります。", facts: () => [["各値の確率", `${RD.n} 分の 1`]] },
  class: { text: "クラスです。すべての Book が持つ属性と、すべての Book ができる振る舞いに名前をつけた設計図です。仮想の例です。", facts: () => [['attributes', "title、pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object は、Java のすべてのクラスのスーパークラスです。", facts: () => [["Book は", "Object のサブクラス"]] },
  instances: { text: "オブジェクトです。Book のインスタンスで、それぞれが独自の属性の値を持ちます。", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "Book 型の参照変数です。b は参照を持つことになり、c は null を持ちます。", facts: () => [['b', "参照"], ['c', 'null']] },
  nobj: { text: "new が作ったオブジェクトです。コンストラクタが、パラメータから属性を設定しました。", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "新しいオブジェクトへの参照で、最後に b へ格納されます。", facts: () => [['b', "→ Book オブジェクト"]] },
  nargs: { text: "コンストラクタの引数で、順にパラメータへコピーされます。String、次に int です。", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b は Book を参照し、c は null です。", facts: () => [['b', "→ Book"], ['c', 'null']] },
  cobj: { text: "b が参照するオブジェクトです。その getPages() は、そのオブジェクト自身のページ数を答えます。", facts: () => [['pages', B0.pages]] },
  cref: { text: "呼び出しは、この矢印をたどってオブジェクトに行きます。", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p は、getPages() が返した int を格納します。", facts: () => [['p', B0.pages]] },
  callpt: { text: "メソッドの呼び出しは、参照に沿って進みます。c からは、沿って進むものがありません：NullPointerException。", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "返された int で、p にコピーされます。", facts: () => [['value', B0.pages]] },
  svars: { text: "String 変数が持つのは、文字ではなく参照です。", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "String オブジェクトです。連結のたびに新しいものが作られ、変更されたものは1つもありません。", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s は新しいオブジェクトに向けられました。古いオブジェクトは変わらず、ここにはもうそれを参照する変数はありません。", facts: () => [["変更前の s", `"${M.CONCAT_RUN[0].s}"`], ["変更後の s", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `「${M.WORD}」：インデックス0から${M.WORD.length - 1}までの${M.WORD.length}文字。`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf は文字列の上でテキストをずらしながら、最初に一致した場所で止まります。一致しなければ −1 です。", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from は取り出す最初のインデックス、to は含まれない最初のインデックスです。", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "2つの別のオブジェクトへの参照を持つ、2つの String 変数。", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "同じ文字を持つ2つのオブジェクトです。equals は文字を比べ、== はどのオブジェクトかを比べます。", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo は文字を1つずつ比べ、最初の違いで順序が決まります。`, facts: () => [["最初の違い", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "参照です。a == b は、両方の矢印が1つのオブジェクトを指しているときだけ true です。", facts: () => [["同じオブジェクト", 'no']] },
};

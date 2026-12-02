// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>パスのあと</th><th>選択ソート</th><th>挿入ソート</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>メソッド</th><th>働き</th></tr>
  <tr><td>${C("int size()")}</td><td>要素の数</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>obj を末尾に追加し、true を返す</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>obj を index の位置に挿入する（0 ≤ index ≤ size）。index 以降の要素は右へずれ、size は1増える</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>index の位置の要素を返す</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>index の位置の要素を obj で置き換え、そこにあった要素を返す</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>index の位置の要素を削除し、それより後ろの要素は左へずれ、size は1減る。削除した要素を返す</td></tr></table>`;
const scanner = `<table class="data"><tr><th>メンバ</th><th>働き</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>指定した名前のファイルを表す File</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>そのファイルを読む Scanner</td></tr>
  <tr><td>${C("int nextInt()")}, ${C("double nextDouble()")}, ${C("boolean nextBoolean()")}</td><td>次の int、double、boolean。次のトークンがそれらでなければ ${C('InputMismatchException')}</td></tr>
  <tr><td>${C("String next()")}</td><td>次のトークンを String として返す</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>現在の行の残り（他の Scanner のメソッドの直後は空文字列になることがある）</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>読めるトークンがまだあれば true</td></tr>
  <tr><td>${C("void close()")}</td><td>スキャナと、ファイルを閉じる</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "第4章", title: "データの集まり", sub: "配列、ArrayList、探索、ソート",
    body: `
      <p class="lede"><b>コレクション</b>は、関連する多くの値を1つの名前でまとめて持ちます。<b>1次元配列</b>、<b>ArrayList</b>、<b>2次元配列</b>があります。各値（<b>要素</b>）は、0から数える<b>インデックス</b>で指定します。</p>
      <p>図は、<b>挿入ソート</b>でソートされていく ${C(`int[] a = ${list(M.COVER)};`)} です。次の要素（赤）が持ち上げられ、ソート済みの部分（青）が右へずれて空きを作り、そこへ入ります。この ${M.COVER.length} 個の値のソートには、比較 ${M.COVER_SORT.cmp} 回とシフト ${M.COVER_SORT.shifts} 回かかり、最後は ${C(list(M.COVER_SORT.a))} になります。</p>
      <p>これは AP Computer Science A の単元4で、最も大きな単元です。選択問題の<b>30〜40%</b>を占め、4問の自由記述問題のうち2問（ArrayList によるデータ分析と、2次元配列）の題材になります。</p>
      <p>順に、データとその倫理（4.1〜4.2）、配列：作成、走査、標準的なアルゴリズム（4.3〜4.5）、テキストファイルの読み込み（4.6）、ラッパークラス（4.7）、ArrayList（4.8〜4.10）、2次元配列（4.11〜4.13）、探索とソート（4.14〜4.15）、そして再帰と、二分探索とマージソート（4.16〜4.17）を学びます。</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "配列の挿入ソート",
  },
  {
    kicker: '4.1–4.2', title: "データセットと、その中の人々", sub: "プライバシー、バイアス、データの質",
    body: `
      <p class="lede"><b>データセット</b>は、特定の情報の集まりです。それで問いに答えるには、プログラムが値を1つずつ読み、ほしい結果に応じて1つずつ処理します。</p>
      <p>図は、架空のデータセットです。歩数計アプリの1日分のレコードを、表とグラフで示しています（グラフや表は、アルゴリズムを計画するのに役立ちます）。平均を求めるには、プログラムはレコードを1つずつ読み、歩数の値があれば合計に足して件数に1を加え、最後に割ります。${M.DATA.length} 件のレコードのうち ${DR.count} 件に値があり、合計は ${DR.total} なので、平均は ${DR.avg} 歩です。</p>
      <p><b>データの質。</b>データセットには、<b>不完全</b>なものや<b>不正確</b>なデータを含むものがあり、それを使うプログラムは誤動作したり、効率が悪くなったりします。ここでは1件のレコードに値がありません。それを0と数えるプログラムは、実際より低い平均を報告するでしょう。</p>
      <p><b>バイアス。</b>プログラマは、データセットを使って結論を出したり外挿したりする前に、それがどのように集められたかと、その方法にバイアスが生じる可能性を知っておくべきです。このデータセットはアプリを使う人からだけ集められていて、${M.DATA_MISSING_AGE} の人は1人もいません。その人たちについては何も言えません。<b>アルゴリズムのバイアス</b>とは、プログラムの中にある、組織的で繰り返される誤りで、特定のユーザーのグループに不公平な結果を生むものです。</p>
      <p><b>適合性。</b>1つの問いのために集めたデータセットは、別の問いに正しく答えられないことがあります。アプリのユーザーが記録した歩数は、そのユーザーたちの1日を表せますが、町全体がどれだけ活動的かは教えてくれません。</p>
      <p><b>プライバシー。</b>個人データをコンピュータシステムに集めて保存すると、個人のプライバシーが危険にさらされます。プログラムを開発するときは、プログラマはそれを守るよう努めるべきです。ここでは名前を伏せていて、プログラムが必要とするのは平均を出すための歩数だけです。</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "データセットを、1レコードずつ読む",
  },
  {
    kicker: '4.3', title: "配列を作る", sub: "new、length、そしてインデックスは0からlength − 1まで",
    body: `
      <p class="lede"><b>配列</b>は、<b>同じ型</b>の複数の値を格納します。基本型の値でも、オブジェクトの参照でもかまいません。<b>長さ</b>は作成時に決まり、変えられません。</p>
      ${pre(M.CREATE, i => [`${R.scores.length} 個の要素、すべて 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p><b>new</b> で作ると、すべての要素はその型のデフォルト値で始まります。int は <b>0</b>、double は <b>0.0</b>、boolean は <b>false</b>、String のような参照型は <b>null</b> です。${C('scores.length')} は長さで、属性です（括弧はつきません）。</p>
      <p><b>角括弧</b>で、インデックスを指定して要素にアクセスし、変更します。有効なインデックスは<b>0からlength − 1まで</b>（両端を含む）で、ここでは0から${R.n - 1}です。${C(`scores[${R.n}]`)} は末尾を越えているので、負のインデックスと同じく <b>${R.error}</b> が投げられます。</p>
      <p><b>初期化子リスト</b>は、配列の作成と値の設定を一度に行います。長さは値の数になります。</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5]、そして末尾を越えたインデックス",
  },
  {
    kicker: '4.4', title: "配列を走査する", sub: "インデックスつき for、while、拡張 for",
    body: `
      <p class="lede"><b>走査</b>は、ループを使って配列のすべての要素、またはその順序のある一部にアクセスすることです。</p>
      <p>インデックスつきの <b>for</b> ループや <b>while</b> ループは、インデックスで各要素に届くので、配列を変更できます。図の上の段は、${C(`a = ${list(M.TRAV_A)}`)} のすべての要素を2倍にし、${C(list(M.TRAV_RUN.a))} になります。各要素を表示する <b>while</b> ループの走査は次のとおりです。</p>
      ${pre(M.SNIP.whileT)}
      <p><b>拡張 for</b> ループ ${C("for (int v : b)")} にはインデックスがありません。1周ごとに、<b>拡張 for ループ変数</b> v に次の要素の<b>コピー</b>が代入されます。v に新しい値を代入しても変わるのはコピーで、<b>配列ではありません</b>。下のループのあとも、b は ${C(list(M.TRAV_RUN.b))} のままです。</p>
      <p>配列が<b>オブジェクトの参照</b>を持つときは、変数は参照のコピーなので、それに対してメソッドを呼ぶとオブジェクトの属性を変えられます。新しいオブジェクトを代入しても、配列の中身は何も変わりません。${C('addBonus')} が得点を加えるクラス Score があり、${C(`scores`)} が ${M.SCORE_PTS.join(' and ')} 点の Score を持っているとします。</p>
      ${pre(M.SNIP.objects, i => ['', `Score は今 ${SCORE_AFTER} 点`, '', "配列は変わらない"][i])}
      <p>拡張 for ループは、すべてインデックスつきの for ループや while ループに書き換えられます。インデックスつきのループがすべて拡張 for ループに書き換えられるわけではありません（要素に代入したり、一部のインデックスだけを訪れたりはできません）。</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "インデックスつき for は配列を変え、拡張 for はコピーする",
  },
  {
    kicker: '4.5', title: "配列のアルゴリズム", sub: "標準的な走査",
    body: `
      <p class="lede">いくつかの標準的なアルゴリズムは、どれも走査で、配列の問題の大半を解きます。${C(`int[] a = ${list(M.ALGO_A)};`)} では次のとおりです。</p>
      <p><b>最小値または最大値。</b>最初の要素から始め、より大きい（または小さい）ものが現れるたびに置き換えます。図では ${M.ALGO_RUN.max} を見つけます。0ではなく a[0] から始めると、すべて負のデータでも正しくなります。</p>
      <p><b>合計または平均。</b>割る前にキャストします。そうしないと整数の除算で小数部分が落ちます。</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p>ある性質を持つものが<b>少なくとも1つ</b>あるか、<b>すべて</b>がそうか、<b>いくつ</b>あるか。</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>隣り合う組</b>（a[i + 1] が存在するよう、1つ手前で止めます）と<b>重複</b>（各要素を、それより後ろのすべてと比べます）。</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>シフトまたは回転</b>：はみ出す要素を保存し、残りを1つずつ動かし、反対の端に戻します。左に回転すると ${C(list(S.rotL))} になります。</p>
      ${pre(M.SNIP.rotate)}
      <p><b>逆順</b>：両端を入れ替えながら内側へ進み、a.length / 2 回交換します（ここでは ${M.ALGO_RUN.swaps} 回で、真ん中の要素は動きません）。交換には temp が必要です。ないと、最初の代入が値をコピーする前に上書きしてしまいます。図は ${C(list(M.ALGO_RUN.reversed))} で終わります。</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "最大値を見つけて、逆順にする",
  },
  {
    kicker: '4.6', title: "テキストファイルを読む", sub: "File、Scanner、そして throws IOException",
    body: `
      <p class="lede"><b>ファイル</b>は、プログラムが動いていないときも残るデータの保存場所で、プログラムは実行中にそれを読めます。</p>
      <p>ファイルは <b>File</b> クラスと <b>Scanner</b> クラスでプログラムにつなぎます。ファイルの名前で File を作り、その File から Scanner を作ります。図は ${C(M.FILE_NAME)} を読み込みます。その ${M.FILE_LINES.length} 行には ${M.FILE_TOKENS.length} 個の数が入っていて、配列に読み込みます。</p>
      ${pre(M.SNIP.fileMethod)}
      <p>ファイルが開けないことがあり（名前が間違っているなど）、そのときどうするかを Java はプログラムに書かせます。方法の1つは、メソッドのヘッダに <b>throws IOException</b> を加えることです。ファイルが開けなければ、プログラムは終了します。File と IOException は <b>java.io</b> パッケージにある（Scanner は java.util）ので、import 文が必要です。</p>
      <p>ループの条件に <b>hasNext</b> を使うと、データがなくなるまで読めます。終わったらファイルを <b>close</b> します。</p>
      ${scanner}
      <p>1行をまるごと読み、${C('split')} で切り分けることもできます。引数に一致する部分の間にある断片を String の配列にして返します。${C('Integer.parseInt')} は断片を int にします（4.7）。</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>コースと試験の範囲外：キーボードからの入力。nextLine と他の Scanner のメソッドを同じ入力元で併用するコード（空白の扱いの違いに合わせる必要があります）。split が受け付ける正規表現の特別な性質。</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "ファイルのトークンを配列へ",
  },
  {
    kicker: '4.7', title: "ラッパークラス", sub: "Integer、Double、オートボクシングとアンボクシング",
    body: `
      <p class="lede"><b>Integer</b> と <b>Double</b> は、オブジェクトがそれぞれ int 1つ、double 1つを持つクラスです。<b>java.lang</b> にあるので、import は不要です。</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `新しい Integer、${M.WRAP_RUN.x}`][i])}
      <p><b>オートボクシング</b>は、コンパイラが int を Integer に、double を Double に自動で変換することです。基本型の値がラッパークラスの変数に代入されたとき、またはラッパークラスを受け取るメソッドに渡されたときに起こります。<b>アンボクシング</b>はその逆で、ラッパーのオブジェクトが基本型の変数に代入されたとき、または基本型を受け取るメソッドに渡されたときに起こります。</p>
      <p>Integer と Double のオブジェクトは<b>不変</b>で、一度作ると変えられません。${C("x = x + 1")} は x が参照するオブジェクトを変えません。${M.WRAP_RUN.y} をアンボクシングして1を足し、<b>新しい</b> Integer ${M.WRAP_RUN.x} にボクシングします。x は今それを参照し、古いオブジェクト（灰色）はそのままです。y は値のコピーで、今も ${M.WRAP_RUN.y} です。</p>
      <p>ArrayList などのコレクションが持てるのはオブジェクトの参照だけで、だからラッパークラスが大切です。${C("ArrayList<Integer>")} は、オートボクシングで int を受け取り、アンボクシングで返します。2つのクラスメソッドが、String を数に変えます。</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "アンボクシング：42"][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "ボクシング、アンボクシング、そして新しい Integer",
  },
  {
    kicker: '4.8', title: "ArrayList のメソッド", sub: "伸び縮みするリスト",
    body: `
      <p class="lede"><b>ArrayList</b> は、大きさを変えられます。要素を追加したり削除したりでき、ちょうどよく伸び縮みします。持てるのは<b>オブジェクトの参照</b>で、基本型は持てません。</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old は "${M.ALIST_RUN.old}"`, `gone は "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} は空のリストを作ります。${C("ArrayList<E>")} の<b>型パラメータ</b>は要素の型を決め、したがってメソッドのパラメータと戻り値の型も決めます。${C("ArrayList<String>")} なら、ふつうの ${C('ArrayList')} では実行時まで見つからない誤りを、コンパイラがコンパイル時に見つけられます。ArrayList は <b>java.util</b> にあります。${C("import java.util.ArrayList;")}</p>
      <p>インデックスは<b>0から size() − 1まで</b>です。図では、${C('add(1, "Bo")')} が Lin と Raj を右へずらして場所を空け、${C('set')} は何も動かさずに置き換えて、置き換えた要素を返し、${C('remove(0)')} はすべてを左へ動かして隙間を埋め、削除した要素を返します。リストは最後に ${C(brk(M.ALIST_RUN.list))}、サイズ ${M.ALIST_RUN.size} になります。</p>
      ${methods}
      <p>配列のサイズは ${C('a.length')}、String のサイズは ${C('s.length()')}、ArrayList のサイズは ${C('list.size()')} です。</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "追加、挿入、置き換え、削除",
  },
  {
    kicker: '4.9', title: "ArrayList を走査する", sub: "そして、飛ばさずに削除する",
    body: `
      <p class="lede">ArrayList は、配列と同じように走査します。長さには ${C('size()')}、要素には ${C('get(i)')} を使います。走査は、反復（ループ）でも再帰（4.16）でも行えます。</p>
      <p>走査の途中で削除するときは注意が必要です。${C('remove(i)')} は、それより後ろのすべての要素を1つ左へ動かすので、次の要素がインデックス i に来てしまい、ループの ${C('i++')} がそれを調べずに飛び越えます。上の段は、${C(brk(M.SKIP_A))} から偶数を前から順に削除します。${M.SKIP_F.skipped.join(' and ')} は、調べたばかりの場所にずれ込んで一度も見られず、リストは最後に ${C(brk(M.SKIP_F.list))} となって、偶数が残ります。</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `次の要素を飛ばす` : '')}
      <p>直し方は2つあります。<b>後ろから</b>走査する方法：削除で動くのはすでに調べた要素だけです（下の段、最後は ${C(brk(M.SKIP_B.list))}）。または、前から進みつつ、<b>何も削除しなかったときだけ i を進める</b>方法です。</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>0〜size() − 1の範囲外のインデックスは <b>IndexOutOfBoundsException</b> を投げます。また、<b>拡張 for</b> ループで走査している間に ArrayList のサイズを変えると、<b>ConcurrentModificationException</b> を投げることがあります。拡張 for ループの中では、要素を追加も削除もしないでください。</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "前から削除すると飛ばし、後ろからなら飛ばさない",
  },
  {
    kicker: '4.10', title: "ArrayList のアルゴリズム", sub: "挿入、削除、そして2つのコレクションを同時に",
    body: `
      <p class="lede">配列の標準的なアルゴリズム（4.5）はどれも、get、set、size() を使って ArrayList でも動きます。リストにとって自然なものがあと2つあります。要素の<b>挿入</b>と<b>削除</b>です。</p>
      ${pre(M.INSERT_CODE)}
      <p>図は、リストを順序どおりに保ちます。${C(brk(M.INSERT_START))} に ${M.INSERT_VALS[0]} を挿入するには、i がそれより小さい要素をすべて通り過ぎて ${M.INSERT_RUN.at[0]} で止まり、${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} が大きい要素を右へずらします。${M.INSERT_VALS[1]} はどれより大きいので、i は size() に達して末尾に追加されます。${C('add(size(), val)')} は許されます。add のインデックスは0〜sizeだからです。リストは最後に ${C(brk(M.INSERT_RUN.list))} になります。</p>
      <p>テストの順序が大切です。${C("i < list.size()")} が先に調べられるので、${C('list.get(i)')} は i が size() に等しいときには呼ばれません（短絡評価）。</p>
      <p>アルゴリズムには、すべてに1つのインデックスを使って、<b>複数のコレクションを同時に</b>走査するものがあります。ここでは、2つの並列な配列 ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} と ${C(`scores = ${list(M.PAR_SCORES)}`)} から、合格した人のリストを作ります。</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>これは、ArrayList によるデータ分析の自由記述問題の型です。走査し、判定し、リストを作ったり変えたりします。</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "順序を保って挿入する",
  },
  {
    kicker: '4.11', title: "2次元配列", sub: "配列の配列",
    body: `
      <p class="lede"><b>2次元配列</b>は、<b>配列の配列</b>として格納されます。外側の配列の要素が、行の配列への参照です。1次元配列とほぼ同じように作成しインデックスで参照し、サイズは作成時に決まり、基本型もオブジェクトの参照も持てます。</p>
      ${pre(M.GRID_CODE, i => ["4つの0の行が3つ", '', "同じ行で、コピーではない", "grid[1][0] も5になる", `${G.r}`, `${G.c}`][i])}
      <p><b>[row][col]</b> で、1つの要素にアクセスし、変更します。試験では、最初のインデックスが行、2番目が列です。角括弧が1組だけの ${C('grid[1]')} は、行全体で、1次元配列です。これはその行への参照なので、${C('row[0]')} を変えると ${C('grid[1][0]')} が変わります。</p>
      <p><b>grid.length</b> は行数で ${G.r}、<b>grid[0].length</b> は列数で ${G.c} です。有効な行のインデックスは0から${G.r - 1}、列のインデックスは0から${G.c - 1}で、それ以外は ArrayIndexOutOfBoundsException を投げます。new で作られた要素には、1次元配列と同じデフォルト値が入ります。</p>
      <p>初期化子リストは、行のリストのリストです。</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>コースで扱うのは、長方形の2次元配列（どの行も同じ長さ）だけです。</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "外側の配列から参照される行",
  },
  {
    kicker: '4.12', title: "2次元配列を走査する", sub: "行優先順序と列優先順序",
    body: `
      <p class="lede"><b>入れ子のループ</b>で2次元配列を走査します。一方のループが行か列を選び、もう一方がそれに沿って進みます。</p>
      <p><b>行優先順序</b>は、行ごとに横へ進みます。外側のループが行を選びます。<b>列優先順序</b>は、列ごとに下へ進みます。外側のループが列を選びます。図の1から${M.ORDER_RUN.row.length}までのグリッドでは次のとおりです。</p>
      <table class="data"><tr><th>順序</th><th>表示</th></tr><tr><td>行優先</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>列優先</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>どちらでも、行のインデックスは ${C('g.length')}、列のインデックスは ${C('g[0].length')} と組になり、アクセスは ${C('g[r][c]')} のままです。変わるのは、どちらのループが外側にあるかだけです。ほかの、一意に決まる順序（1つの列、対角線、外周）は、同じ種類の入れ子のループか、1つのループです。</p>
      <p><b>拡張 for</b> ループでは、外側の変数は行なので、型は ${C('int[]')} です。内側の変数は要素で、${C('int')} です。これは常に行優先です。</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>1次元と同じく、拡張 for ループ変数に代入しても、配列は変わりません。</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "行優先と列優先",
  },
  {
    kicker: '4.13', title: "2次元配列のアルゴリズム", sub: "1行、1列、またはグリッド全体",
    body: `
      <p class="lede">標準的なアルゴリズムは、すべて2次元に持ち越せます。配列全体でも、指定した行、列、その他の一部でも使えます。最小値または最大値、合計または平均、少なくとも1つ、すべて、いくつ、隣り合う組、重複、行や列のシフトまたは回転、そして逆順です。</p>
      <p>図は、列優先で各列の合計を求めます。sums 配列には列ごとに1つの要素が必要なので、${C('grid[0].length')} で作ります。</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums は ${list(M.GSUM_RUN)}` : '')}
      <p>1行だけなら、行のインデックスを固定して、列でループします。行 ${C('r')} の最大値（ここでは行1、${C(list(M.GSUM_G[1]))}）です。</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>1列だけなら、列を固定して、行でループし、${C('grid.length')} までです。2つの上限を取り違えるのは、2次元の定番のバグです。正方形でないグリッドでは ArrayIndexOutOfBoundsException を投げ、正方形のグリッドでは2つの長さが等しいので表に出ません。</p>
      <p>これは、2次元配列の自由記述問題です。グリッドの全体または一部を走査して、計算し、確かめ、並べ替えます。</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "各列の合計",
  },
  {
    kicker: '4.14', title: "線形探索", sub: "要素を順に調べる",
    body: `
      <p class="lede"><b>線形探索</b>は、ほしい値が見つかるか、すべてを調べ終えるまで、要素を順に調べます。配列でも ArrayList でも、ソート済みでもそうでなくても使え、どちらの端からでも始められます。</p>
      ${pre(M.LINEAR_CODE)}
      <p>図では、${C(`arr = ${list(M.LIN_A)}`)}。${M.LIN_T[0]} を探すと、比較 ${LIN[0].cmp} 回で ${LIN[0].at} を返します。そこにない ${M.LIN_T[1]} を探すと、${LIN[1].cmp} 個の要素をすべて調べて −1 を返します。</p>
      <p>${C("return -1")} はループのあとに置きます。探索が「見つからない」と言えるのは、すべての要素を調べ終えたときだけだからです。ループの中の else に置くと、最初に一致しなかった時点で −1 を返してしまいます。</p>
      <p><b>2次元配列</b>では、各行にアクセスして、その行を探索します。</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "線形探索：見つかる場合と、見つからない場合",
  },
  {
    kicker: '4.15', title: "選択ソートと挿入ソート", sub: "リストを順序どおりにする2つの方法",
    body: `
      <p class="lede">選択ソートと挿入ソートは、配列や ArrayList のための反復的なソートのアルゴリズムです。どちらも、1回のパスごとに1つの要素ずつ、左からソート済みの部分を大きくしていきます。</p>
      <p><b>選択ソート</b>は、ソートされていない部分から<b>最小の要素を繰り返し選び</b>、ソート済みの部分の末尾の、正しい<b>最終</b>位置に入れ替えます（最大の要素を選んで、右から埋める方法もあります）。</p>
      ${pre(M.SELECTION)}
      <p><b>挿入ソート</b>は、ソートされていない部分の次の要素を取り、ソート済みの部分の、正しい位置（最終とは限りません）に<b>挿入</b>します。場所を空けるため、ソート済みの要素を右へずらします（コードは最初のページにあります）。</p>
      <p>図は、${C(list(M.SORT_A))} に対して両方を実行します。選択ソートは、データがどう始まっていても、必ず n(n − 1)/2 回の比較をします。${M.SORT_A.length} 個の要素なら ${M.SEL_RUN.cmp} 回です。挿入ソートは ${M.INS_RUN.cmp} 回でした。キーの場所が見つかると比較をやめるので、ほぼ整列しているデータでは仕事がずっと少なくなります。</p>
      ${passTable}
      <p>試験では、いくつかのパスのあとの配列を見せて、どのソートかを問う問題がよく出ます。選択ソートのパスのあとは、ソート済みの部分に全体で最小の値が入っています。挿入ソートのあとは、最初のほうの値が順番に並んでいます。</p>
      <p>コースの範囲は、選択ソート、挿入ソート、マージソート（4.17）だけです。</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "上が選択ソート、下が挿入ソート",
  },
  {
    kicker: '4.16', title: "再帰", sub: "自分自身を呼ぶメソッド",
    body: `
      <p class="lede"><b>再帰メソッド</b>は、自分自身を呼び出すメソッドです。再帰を止める<b>基底部</b>を少なくとも1つ、<b>再帰呼び出し</b>を少なくとも1つ持ちます。再帰は、繰り返しのもう1つの形です。</p>
      ${pre(M.SUMTO)}
      <p>呼び出しごとに、パラメータを含む<b>独自のローカル変数のセット</b>があります。図では呼び出しごとにフレームを1つ積み重ねます。${C(`sumTo(${M.SUM_N})`)}は${C(`sumTo(${M.SUM_N - 1})`)}を呼び出して待ち、これが続いて、基底部である${C('sumTo(0)')}に達します。これは再び呼び出すことなく0を返します。その後、待っていた各フレームが順に終了し、戻ってきた値に自分の n を加えます。${C(`sumTo(${M.SUM_N})`)}は${M.SUM_RES}です。</p>
      <p>ループ制御変数がループの進み具合を表すように、パラメータの値が再帰の進み具合を表します。ここでは n が${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}と変化します。呼び出しのたびに基底部へ1歩近づきます。基底部に到達しない呼び出しは、プログラムがフレーム用のメモリを使い果たすまで再帰し続けます。</p>
      <p>どの再帰的な解法も反復で書くことができ、その逆も同じです。同じ合計をループで書くと次のようになります。</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `n が${M.SUM_N}のときの${M.SUM_RES}` : '')}
      <p>試験では、再帰は読んでたどるもので、書くものではありません。<b>再帰のコードを書くことは、このコースと試験の範囲外</b>です。たどるには、各呼び出しをパラメータとともに書き出し、基底部を見つけ、そこから上へ戻っていきます。</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "sumTo(4) のコールスタック",
  },
  {
    kicker: '4.17', title: "二分探索", sub: "呼び出しのたびに、整列済みの配列を半分にする",
    body: `
      <p class="lede"><b>二分探索</b>は、データが<b>整列済み</b>であることが必要です。中央の要素から始め、再帰呼び出しのたびに配列または ArrayList の半分を除外していき、値を見つけるか、すべてを除外するまで続けます。</p>
      ${pre(M.BINARY)}
      <p>図の整列済みの${M.BIN_A.length}個の値に対して、${C('search(a, target, 0, a.length - 1)')}として呼び出します。${M.BIN_T[0]}では、mid は${BIN[0].calls.map(c => c.mid).join(', then ')}で、${BIN[0].calls.length}回の呼び出しの後に${BIN[0].at}を返します。含まれていない${M.BIN_T[1]}では、mid は${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}となり、やがて low が high を超えて、${BIN[1].calls.length}回目の呼び出しが −1 を返します。線形探索なら、「見つからない」と答えるまでに${LIN_ALL}個の要素を調べたことになります。</p>
      <p>${C("(low + high) / 2")}は整数の除算なので、mid は切り捨てられます。二分探索は、比較のたびに残りが半分になるため、通常は線形探索より効率的です。反復でも再帰でも書けます。</p>
      ${pre(M.SNIP.binIter)}
      <p>再帰は<b>String、配列、ArrayList</b>を走査できます。最初の部分を処理し、残りは再帰呼び出しに任せます。次のメソッドは String の中の x を数えます。${C(`countX("${M.COUNTX_S}")`)}は${M.COUNTX_RUN}を返します。</p>
      ${pre(M.SNIP.countX)}
      <p>このコースの範囲は、線形探索と二分探索だけです。</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "二分探索を呼び出しごとに見る",
  },
  {
    kicker: '4.17', title: "マージソート", sub: "分割してから併合する",
    body: `
      <p class="lede"><b>マージソート</b>は、配列または ArrayList に対する再帰的な整列アルゴリズムです。配列を、各部分配列の要素が1つになるまで繰り返し小さな部分配列に分割し、その後、整列済みの部分配列を順に併合して、最終的な整列済みの配列にします。</p>
      <p>要素が1つの部分配列はすでに整列済みです。これが基底部です。整列済みの2つの部分配列の併合には、それぞれの先頭の要素だけが必要です。小さいほうを取り出して先へ進み、これを繰り返します。図では${C(list(M.MERGE_A))}を整列します。</p>
      <table class="data"><tr><th>段階</th><th>部分配列</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `併合して${L[0].length}個ずつに` : "1個ずつに分割"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>書き方の一例です（併合の手順では一時的な配列を使います）。</p>
      ${pre(M.SNIP.mergeSort)}
      <p>試験では、ある段階の結果が問われます。たとえば、分割の後にどんな部分配列があるか、特定の併合の後に配列に何が入っているか、などです。マージソートは、大きなデータでは通常、選択ソートや挿入ソートよりはるかに高速ですが、そのかわり追加の配列が必要です。選択ソート、挿入ソート、マージソート以外の整列アルゴリズムは、このコースの範囲外です。</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "マージソート：分割してから併合する",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `${M.COVER.length}の int 配列を挿入ソートでその場で整列しています。赤は置こうとしているキー、青は整列済みの部分です。`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["比較は合計", M.COVER_SORT.cmp], ["移動は合計", M.COVER_SORT.shifts]] },
  dTable: { text: "仮想的なデータセットです。ユーザー1人につき1件のレコードで、名前は伏せてあります。各行は、プログラムが読み込むデータ1つ分です。", facts: () => [['records', M.DATA.length], ["steps の値あり", DR.count]] },
  dBars: { text: "同じ値をグラフにしたものです。グラフや表は、アルゴリズムを書く前の計画に役立ちます。", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `${M.DATA_MISSING_AGE}歳の人はデータに含まれていません。そのため、その人たちについても、全員についても、このデータから結論を引き出すことはできません。`, facts: () => [["このグループのレコード", 0]] },
  dRead: { text: "読み込んでいるレコードです。値を1つずつ取り出して処理します。合計に加えて数えるか、欠けていればスキップします。", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["最後に平均", DR.avg]]; } },
  crArr: { text: "new int[5]：5個の要素で、代入されるまでは各要素が0です。有効なインデックスは0から4です。", facts: nowFacts('create') },
  crN: { text: "n = scores.length：length 属性で、配列を作ったときに決まります。", facts: () => [['scores.length', R.n], ["最後の有効なインデックス", R.n - 1]] },
  crDef: { text: "new が各要素の型に与える初期値です。", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "インデックスを使うループは要素そのものである a[i] に届くので、a[i] = a[i] * 2 は配列を変更します。", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "拡張 for ループは v に各要素のコピーを渡すので、b は変わりません。", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "拡張 for ループの変数：現在の要素のコピーです。2倍にしても、2倍になるのはコピーだけです。", facts: nowFacts('trav') },
  agArr: { text: "配列 a をインデックスで走査します。1回目は最大値を見つけるため、2回目は逆順にするためです。", facts: nowFacts('algo') },
  agMax: { text: "max は a[0] から始まり、より大きい要素が現れるたびに置き換えられます。", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "temp は交換のあいだ1つの値を保持するので、最初の代入でその値が失われません。", facts: () => [["逆順にする交換", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores には、ファイルから nextInt() で1つずつ値が入ります。", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}：空白で区切られたトークンからなるテキストファイルで、順に読み込まれます。`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Integer 変数が持つのは、数そのものではなく、Integer オブジェクトへの参照（矢印）です。", facts: () => [["最後の x", M.WRAP_RUN.x]] },
  wpY: { text: "int 変数は値そのものを持ちます。アンボクシングで5がコピーされました。", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Integer オブジェクトは不変です。x + 1 は新しいオブジェクトを作り、古いオブジェクトは変わりません。", facts: nowFacts('wrap') },
  alList: { text: "ArrayList<String>：要素が追加・削除されるとサイズが変わり、後ろの要素がずれます。", facts: nowFacts('alist') },
  alVars: { text: "set と remove は、そのインデックスにあった要素を返します。", facts: () => [["set の戻り値", `"${M.ALIST_RUN.old}"`], ["remove の戻り値", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "前から：remove(i) の後は次の要素が i にあり、i++ でその要素は調べられないまま通り過ぎます。", facts: () => [['result', brk(M.SKIP_F.list)], ["調べられない", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "後ろから：remove(i) が動かすのは調べ終えた要素だけなので、飛ばされる要素はありません。", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "増加順に保たれたリスト：各値は、その要素より小さくない最初のインデックスに追加されます。", facts: nowFacts('insert') },
  inVal: { text: "挿入する値です。", facts: () => M.INSERT_VALS.map((v, k) => [`${v}を追加する位置`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "外側の配列：grid.length 個の要素があり、それぞれが行への参照です。", facts: () => [['grid.length', G.r]] },
  grRows: { text: "各行は長さ grid[0].length の int[] です。", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1] は参照をコピーするので、row と grid[1] は同じ配列です。", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "行優先：外側のループが行を選び、各行を順に横へ進みます。", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "列優先：外側のループが列を選び、各列を順に下へ進みます。", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "3 × 4 の格子を、列ごとに下へ読みます。", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c] は列 c の合計です。", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "インデックス0から1つずつ調べ、除外された要素は暗くなります。", facts: nowFacts('linear') },
  lnT: { text: "探している値です。", facts: () => M.LIN_T.map((t, k) => [`${t}`, `${LIN[k].cmp}回の比較の後に${LIN[k].at}を返す`]) },
  soSel: { text: "選択ソート：残りのうち最小の要素（赤）を、最終的な位置に交換します。", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "挿入ソート：キー（赤）を持ち上げ、それより大きい整列済みの要素を右へずらして、キーを所定の位置に落とします。", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "呼び出しごとに1つのフレームがあり、それぞれが自分の n を持ちます。呼び出しは基底部まで積み重なり、その後、逆順に戻ります。", facts: nowFacts('stack') },
  stRet: { text: "終了した呼び出しが返す値で、すぐ下で待っている呼び出しに渡されます。", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "整列済みです。呼び出しのたびに a[mid] を比較し、残りの半分を除外します（暗くなった部分）。", facts: nowFacts('bsearch') },
  bsT: { text: "探している値です。", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "マージソート：1つの要素まで分割し、その後、整列済みの列を2つずつ併合しながら上へ戻ります。", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};

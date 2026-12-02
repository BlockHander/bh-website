// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>呼び出し</th><th>期待値</th><th>戻り値</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>フィールド</th><th>型</th><th>デフォルト値</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "第3章", title: "クラスの作成", sub: "設計図と、それが作るオブジェクト",
    body: `
      <p class="lede"><b>クラス</b>は設計図です。各オブジェクトが持つデータと、できることを決めます。クラスから作られたオブジェクトはどれもそのクラスの<b>インスタンス</b>で、それぞれ自分の値を持ちます。</p>
      <p>ここに、ゲームのプレイヤーを表す小さなクラスがあります（この章でずっと使う例です）。スコアと残りライフの2つのデータを持ち、コンストラクタとメソッドが2つあります。</p>
      ${pre(M.BLUEPRINT)}
      <p>図では、コンストラクタの呼び出しを順に3回実行します。</p>
      ${pre(M.STAMP_CALLS)}
      <p>${c('new')} のたびに、別々のオブジェクトができます。それぞれが自分の ${c('score')} と ${c('lives')} を持ちます。${c(M.STAMP[0].v)}、${c(M.STAMP[1].v)}、${c(M.STAMP[2].v)} はオブジェクトそのものを持つのではなく、オブジェクトへの<b>参照</b>（矢印）を持ちます。クラスは1つ、オブジェクトは3つで、状態はそれぞれ違います。</p>
      <p>単元1と2では、他の人が書いたクラス（${c("糸")}、${c("Math")}）を使いました。この章は AP Computer Science A の単元3「<b>クラスの作成</b>」で、選択問題の得点の10〜18%を占めます。まず抽象化によるクラスの設計（3.1）とプログラムの影響の考え方（3.2）、次にクラスの書き方として、その構造（3.3）、コンストラクタ（3.4）、メソッド（3.5〜3.6）、クラス変数とクラスメソッド（3.7）、スコープ（3.8）、${c('this')}（3.9）を学びます。自由記述問題2「クラスの設計」では、これと同じようなクラスを丸ごと1つ書きます。</p>
      <p>Java のクラスは互いに継承することもできますが、継承の設計と記述は AP の範囲外なので、この章では使いません。</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "1つのクラス、3つのオブジェクト",
  },
  {
    kicker: '3.1', title: "抽象化", sub: "何をするかであって、どうやるかではない",
    body: `
      <p class="lede"><b>抽象化</b>は、中心となる考えに注目して複雑さを減らすことです。目の前の問題に関係のない細部は隠し、関係のあるものをひとまとめにします。</p>
      <p><b>データの抽象化</b>は、データが何を意味するかと、それがどう表現されるかを切り離します。${c('score')} は数を指す名前です。${c("Player")} を使うコードは「スコア」を扱うだけで、それがどう保存されているかは気にしません。データは1つの変数でも、クラスのフィールドのようなデータの集まりでもかまいません。</p>
      <p><b>手続きの抽象化</b>は、処理に名前をつけることです。そのおかげで、メソッドが<i>何を</i>するかだけを知っていれば、<i>どうやって</i>するかを知らなくても使えます。このメソッドを呼ぶ側に必要なのは、シグネチャと戻り値だけです。</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} は ${c('t')} を ${M.SUM_T} にします。その後プログラマは、${M.SUM_ADDS(M.SUM.n)} 個の数を1つずつ足していくループを、${c('n')} がいくつでも同じ3つの演算（足し算、掛け算、割り算）で済む公式に置き換えます。</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} は今も ${M.sumFormula(M.SUM.n)} を返します。シグネチャとメソッドのすることが変わらないので、内部は（より速く、より効率よく、より少ない記憶域で）<b>メソッドの利用者に知らせることなく</b>変えられます。どの呼び出しも変更する必要がありません。図では、ふたを閉じたまま本体を入れ替えて、両方のバージョンを実行します。</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "1つのシグネチャ、2つの本体",
  },
  {
    kicker: '3.1', title: "クラスを設計する", sub: "コードの前に、属性と振る舞い",
    body: `
      <p class="lede">クラスを書く前に、設計します。決めるのは<b>属性</b>（データ）と<b>振る舞い</b>（メソッド）です。設計は自然言語で書いても、図に描いてもかまいません。</p>
      <p>自然言語ではこうなります。<i>プレイヤーは、スコア、ライフの数、盤上の位置を持つ。すべてのプレイヤーは、これまでに作られた人数の数を共有する。プレイヤーは、スコアを答えること、得点すること、1ラウンドを進めること（サイコロを振り、動き、勝ちを確かめる）ができる。</i>図のダイアグラムも同じことを表していて、すべての属性と振る舞いが並んでいます。</p>
      <p><b>属性</b>は、メソッドやコンストラクタの外でクラスの中に定義されるデータの抽象化です。<b>インスタンス変数</b>は、値がインスタンスごとに固有の属性です（各プレイヤーが持つ自分の ${c('score')} など）。<b>クラス変数</b>は、すべてのインスタンスで共有される属性です（1つだけの ${c('count')}、3.7）。</p>
      <p><b>メソッドの分割</b>は、大きな振る舞いを小さな振る舞いに分け、それぞれにメソッドを作ることです。</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>どの部分も短く、名前がついていて、再利用できます。プレイヤーを動かす処理なら、コードを繰り返さずに ${c('move')} を呼べばすみます。手続きの抽象化で、複数の振る舞いに共通するものを取り出すこともできます。コードを重複させずに一般化できるのです。再利用は複雑さを抑えます。</p>
      <p><b>パラメータはメソッドを一般化します。</b>${c('addPoints(int pts)')} は何点でも加えられます。パラメータがなければ、${c('addTen()')}、${c('addFifty()')} のように何本も必要になります。1つのメソッドで、さまざまな引数に対応できます。</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "設計と、分割された振る舞い",
  },
  {
    kicker: '3.2', title: "プログラム設計の影響", sub: "信頼性、影響、法律",
    body: `
      <p class="lede"><b>システムの信頼性</b>とは、決められた条件のもとで、プログラムが失敗せず期待どおりに仕事をすることです。プログラマは、さまざまな条件でテストして、できるだけ信頼できるものにします。</p>
      <p>このメソッドは、全体に対する部分の割合をパーセントで返すためのものです（決められた条件：${c('whole')} は0より大きい）。</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>最初の ${M.TEST_RES.findIndex(t => !t.pass)} 個のテストは通るので、ここでやめたテスト担当者は完成と判断するでしょう。残りは失敗します。${c("part / whole")} は整数の除算で、部分が全体より小さいと必ず0になるからです。${M.TESTS.length} 個中 ${M.TESTS_FAILED} 個が失敗します。先に掛ける ${c(M.PCT_FIX)} なら、${M.TESTS.length} 個すべてが通ります。</p>
      <p>プログラムは、<b>社会、経済、文化</b>に、よい影響も悪い影響も与えます。必要を満たしたり問題を解決したりするために書かれたプログラムが、本来の使い道を超えて<b>意図しない悪い影響</b>を生むこともあります。たとえば、ドライバーの時間を節約するために作られた架空の経路案内アプリが、静かな住宅街の道に大量の車を送りこんでしまいます。</p>
      <p><b>法律と知的財産</b>：プログラマは、他の人が<b>オープンソース</b>として公開したコードを再利用することがよくあります。オープンソースのコードは（ライセンスの条件のもとで）自由に使えます。オープンソースとして公開されていないコードは持ち主のものです。自分のプログラムに入れるには、持ち主の<b>許可</b>が必要で、購入が必要なことも多くあります。</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "さまざまな条件でのテスト",
  },
  {
    kicker: '3.3', title: "クラスの構造", sub: "public、private、カプセル化",
    body: `
      <p class="lede"><b>データのカプセル化</b>は、クラスの実装の細部を他のクラスから隠します。キーワード ${c('public')} と ${c('private')} は、クラス、そのデータ、コンストラクタ、メソッドに誰が触れるかを決めます。</p>
      <p>${c('private')} は、宣言したクラスの中だけにアクセスを限り、${c('public')} は、そのクラスの外のクラスからもアクセスできるようにします。このコースでは、<b>クラスは必ず ${c('public')}</b> で、キーワード ${c('class')} で宣言し、<b>コンストラクタも必ず ${c('public')}</b> です。</p>
      <p><b>インスタンス変数</b>はオブジェクトに属し、オブジェクトごとに自分のコピーを持ちます。カプセル化するには、アクセスをクラスの中に限ります。クラスの仕様に別の指示がない限り、${c('private')} で宣言します。</p>
      <p>メソッドは、どちらにもできます。${c('public')} のメソッドはクラスの内外から呼べますが、${c('private')} のメソッド（前のページの ${c('rollDie')} など）はクラスの中からしか呼べません。</p>
      <p>図では、別のクラスのコードが両方の方法で入ろうとします。</p>
      ${pre(M.ANAT_CALLS)}
      <p>2行目はコンパイルできません。<i>${M.ANAT_ERR}</i> となります。3行目は public なメソッド、つまり壁にある扉を通るので、${c('score')} は ${P.s + M.ANAT.add} になります。フィールドに触れるのは ${c("Player")} 自身のメソッドだけなので、フィールドの持ち方を確かめたり変えたりしても、他のクラスが壊れることはありません。</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "private なフィールド、public な扉",
  },
  {
    kicker: '3.4', title: "コンストラクタ", sub: "オブジェクトの最初の状態を決める",
    body: `
      <p class="lede">オブジェクトの<b>状態</b>とは、ある時点での属性とその値のことで、インスタンス変数によって決まります。プレイヤーはスコアを<i>持ち</i>、ライフを<i>持つ</i>ので、これは <b>has-a</b>（持つ）関係です。</p>
      <p><b>コンストラクタ</b>は、オブジェクトの初期状態を決めます。すべてのインスタンス変数に初期値を与えるようにします。名前はクラス名と同じで、戻り値の型はありません。</p>
      ${pre(M.CTOR)}
      <p>${c(M.CTOR_CALL)} が実行されると、図は各ステップを示します。</p>
      <ol><li>${c('new')} が、新しい ${c("Player")} オブジェクトのためのメモリを確保します（フィールドは0で始まります）。</li>
      <li>コンストラクタのパラメータが引数を受け取ります。${c('s')} は ${P.s}、${c('l')} は ${P.l} です。</li>
      <li>本体がそれをフィールドにコピーします。${c('score')} は ${P.s}、${c('lives')} は ${P.l} になります。</li>
      <li>パラメータは消え、新しいオブジェクトへの参照が返されて ${c('p')} に格納されます。</li></ol>
      <p>コンストラクタにパラメータがある場合、そのパラメータがインスタンス変数を初期化するデータになります。</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3) を1ステップずつ",
  },
  {
    kicker: '3.4', title: "デフォルトコンストラクタ", sub: "コンストラクタを書かなかったとき",
    body: `
      <p class="lede">クラスにコンストラクタがまったくないとき、Java はパラメータのないコンストラクタ、つまり<b>デフォルトコンストラクタ</b>を用意し、すべてのインスタンス変数にその型の<b>デフォルト値</b>が入ります。</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>数値は0、boolean は ${c('false')}、すべての参照型（${c("糸")} や任意のクラス）は ${c('null')} から始まります。${c('m.room')} はまだどのオブジェクトも参照していません。</p>
      <p>Java がデフォルトコンストラクタを用意するのは、クラスにコンストラクタがないときだけです。${c("Player")} には自分のコンストラクタがあるので、${c(M.NO_DEFAULT.code)} はコンパイルできません（<i>${M.NO_DEFAULT.err}</i>）。</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "デフォルト値",
  },
  {
    kicker: '3.5', title: "値を返すメソッド", sub: "void と void でないもの",
    body: `
      <p class="lede"><b>void</b> メソッドは値を返しません。ヘッダのメソッド名の前に ${c('void')} があります。<b>void でない</b>メソッドは1つの値を返します。ヘッダの ${c('void')} の位置に戻り値の型があります。</p>
      <p>void でないメソッドでは、戻り値の型と互換性のある ${c('return')} の式が評価され、その値が返されます。これが<b>値渡しの戻り値</b>です。</p>
      ${pre(M.LEVEL)}
      <p>${c('return')} キーワードは、メソッド（またはコンストラクタ）が呼ばれた場所へ制御の流れを戻します。選択文や反復文の中の ${c('return')} は、その文を中断して、ただちにメソッドを抜けます。${c(M.LEVEL_CALL)} をたどってみましょう。</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} は ${t.level}：${M.LV.points} &lt; ${t.level * M.LV.step} は ${t.test}${t.test ? `、よって ${c("return level;")} は ${t.level} を返します` : ''}。</li>`).join('')}</ul>
      <p>${c('lv')} は ${M.LV_RET} です。ループは二度と条件を確かめず、${c(`return ${M.LV.top};`)} はこの呼び出しでは実行されません。</p>
      <p>${c('return')} のあとに順番に置かれたコードは、決して実行されません。Java は、同じブロックで ${c('return')} のすぐあとに文を置くとコンパイルを拒否します（<i>${M.UNREACH.err}</i>）。</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return で、ループから抜ける",
  },
  {
    kicker: '3.5', title: "アクセサとミューテータ", sub: "フィールドを読む、フィールドを変える",
    body: `
      <p class="lede"><b>アクセサ</b>メソッドは、他のクラスのオブジェクトが、インスタンス変数やクラス変数の値のコピーを取得できるようにします。void ではありません。</p>
      <p><b>ミューテータ</b>（修正メソッド）は、インスタンス変数やクラス変数の値を変えます。多くは void です。</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>図では、次を実行します。</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} はミューテータで、${c('score')} が ${M.AM_TRACE[0].score} から ${M.AM_TRACE[1].score} になります。${c('getScore()')} はアクセサで、${c('s')} がコピー ${M.AM_TRACE[2].s} を受け取ります。あとで ${c('s')} を変えても、オブジェクトには影響しません。${c('loseLife()')} はミューテータで、${c('lives')} が ${M.AM_TRACE[2].lives} から ${M.AM_TRACE[3].lives} になります。</p>
      <p>private なフィールドとアクセサ、ミューテータの組み合わせが、カプセル化の働きです。他のクラスは、クラスが許す方法でしかプレイヤーを読んだり変えたりできません（${c('lives')} は ${c('loseLife()')} を通して、1つずつ減ることしかありません）。</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "ミューテータ、アクセサ、ミューテータ",
  },
  {
    kicker: '3.5', title: "基本型のパラメータ", sub: "パラメータはコピーを受け取る",
    body: `
      <p class="lede">パラメータのあるメソッドは、パラメータを通して値を受け取り、その値を使って仕事をします。引数が基本型の値のとき、パラメータはその値の<b>コピー</b>で初期化されます。</p>
      <p>${c('addPoints')} が、最後にパラメータをリセットする次のような書き方だったとします。</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>呼び出しで、${M.PR.bonus} が ${c('bonus')} から ${c('pts')} へコピーされます。${c("score += pts;")} でスコアは ${M.PR_SCORE} になります。${c("pts = 0;")} が変えるのはコピーだけです。<b>パラメータへの変更は、引数に影響しません</b>。メソッドが戻ると ${c('pts')} は消え、最後の行は ${M.PR_PRINT} を表示します。</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "値のコピー",
  },
  {
    kicker: '3.6', title: "参照を渡す", sub: "同じオブジェクトへの2本目の矢印",
    body: `
      <p class="lede">引数がオブジェクトの参照のとき、パラメータはその<b>参照のコピー</b>で初期化されます。オブジェクトの新しい独立したコピーは作られません。パラメータと引数は同じオブジェクトを参照します。</p>
      <p>そのオブジェクトが可変なら、メソッドはその参照を使って状態を変えられます。クラス ${c("Coach")} では次のようになります。</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>呼び出しで、${c('p')} の参照が ${c('q')} にコピーされます。矢印が2本、オブジェクトは1つです。</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} がそのオブジェクトを変えます。${c('p')} からもそれが見え、スコアは ${M.REF_PRINT} になっています。</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} が動かすのは ${c('q')} の矢印だけで、新しいオブジェクトへ向けます。${c('p')} には影響しません。</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} が変えるのは新しいオブジェクト（スコア ${M.REF_B}）で、${c('p')} のものではありません。</li>
      <li>${c('train')} が戻ると ${c('q')} は消え、2人目のプレイヤーを参照するものはなくなります。プログラムは ${M.REF_PRINT} を表示します。</li></ul>
      <p>パラメータを通してオブジェクトを変えると、呼び出し側にも見えます。パラメータに代入し直しても見えません。仕様で求められていない限り、パラメータとして渡された可変オブジェクトは変更しないのがよい習慣です。</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "2本の矢印、1つのオブジェクト",
  },
  {
    kicker: '3.6', title: "参照を返す", sub: "そして、入ってくるものをコピーする",
    body: `
      <p class="lede">メソッドの return の式がオブジェクトの参照になるとき、返されるのは<b>参照</b>であり、オブジェクトの新しいコピーへの参照ではありません。</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} は ${c('captain')} が持つ参照を返すので、${c('c')} はチーム自身のキャプテンを参照します。${c(`c.addPoints(${M.RR.add});`)} はその1人を変え、最後の行は ${M.RR_PRINT} を表示します。</p>
      <p>入ってくるものにも同じ注意が必要です（3.4）。<b>可変オブジェクトをコンストラクタのパラメータ</b>として受け取るときは、インスタンス変数をそのオブジェクトの<b>コピー</b>で初期化します。そうすれば呼び出し側のオブジェクトへの参照を持たず、クラスのメソッドが元のオブジェクトを変えることもありません。${c("Player")} にアクセサ ${c('getLives')} があるとして、次のようにします。</p>
      ${pre(M.TEAM_COPY)}
      <p>メソッドが、パラメータのオブジェクトの private なフィールドやメソッドを使えるのは、パラメータがそのメソッド自身のクラスと同じ型のときだけです。${c("Player")} の中では、これはコンパイルできます。</p>
      ${pre(M.BEATS)}
      <p>${c("Team")} の中では、${c("return captain.score;")} はコンパイルできません（<i>${M.PEEK.err}</i>）。${c("Team")} は ${c('captain.getScore()')} を呼ばなければなりません。</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "返された参照",
  },
  {
    kicker: '3.7', title: "クラス変数", sub: "static：1つのコピーを共有する",
    body: `
      <p class="lede"><b>クラス変数</b>はクラスに属し、クラスのすべてのオブジェクトが<b>1つのコピー</b>を共有します。型の前にキーワード ${c('static')} をつけて宣言します。</p>
      ${pre(M.COUNT_CLASS)}
      <p>各オブジェクトは自分の ${c('score')} と ${c('lives')} を持ちますが、${c('count')} は1つで、クラスが持っています。コンストラクタが呼ばれるたびに1が加わるので、図の3回の呼び出しのあとは ${M.countAfter(M.STAMP.length)} になります。</p>
      ${pre(M.STAMP_CALLS)}
      <p>${c('public')} のクラス変数は、どのオブジェクトにも属さずクラスに属するので、クラスの外からは<b>クラス名</b>とドット演算子で参照します。${c('final')} で宣言した変数は変更できません。</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>どのクラスも ${c(`Player.${M.COUNT_FINAL.name}`)} を読めます（値は ${M.COUNT_FINAL.v}）。どんなコードもそれを変えられません。${c('count')} は private なので、他のクラスはクラスメソッド（次のページ）を通して読みます。</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "すべての Player に共通の1つの count",
  },
  {
    kicker: '3.7', title: "クラスメソッド", sub: "static メソッドと、そこから届くもの",
    body: `
      <p class="lede"><b>クラスメソッド</b>（${c('static')} で宣言）もクラスに属し、クラス名で呼び出します。${c('Player.getCount()')} は ${M.countAfter(M.STAMP.length)} を返します。</p>
      ${pre(M.STATM)}
      <p>クラスメソッドは、クラス変数にアクセスして変更することも、他のクラスメソッドを呼ぶことも<b>できます</b>。${c('getCount')} は ${c('count')} を返します。</p>
      <p>クラスメソッドは、パラメータでそのクラスのインスタンスを渡されない限り、インスタンス変数にアクセスしたり変更したり、インスタンスメソッドを呼んだりは<b>できません</b>。${c('reset')} はコンパイルできません（<i>${M.STATM_ERR}</i>）。${c('score')} は3つあり、クラスメソッドには、どれを指すのかを決める自分のオブジェクトがないからです。</p>
      <p>${c('doubled')} にはそれが渡されます。${c('q')} を通して、そのプレイヤーの ${c('getScore()')} を呼びます。${c(`Player.doubled(${M.STAMP[1].v})`)} は 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED} を返します。</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "クラスメソッドから届くもの",
  },
  {
    kicker: '3.8', title: "スコープ", sub: "変数を使える範囲",
    body: `
      <p class="lede"><b>ローカル変数</b>は、コードのブロックのヘッダか本体の中で宣言され、宣言したブロックの中でだけ使えます。</p>
      <p>コンストラクタとメソッドもブロックなので、それらの<b>パラメータもローカル変数</b>で、そのコンストラクタやメソッドの中でしか使えません。ローカル変数は ${c('public')} や ${c('private')} で宣言できません。</p>
      ${pre(M.BONUS)}
      <p>図では、スコアが ${P.s} のプレイヤーに対して ${c(M.SC_CALL)} を実行します。</p>
      <ul><li>${c('level')}（パラメータ）は呼び出しの開始時に現れ、${M.SC.level} を持ちます。</li>
      <li>${c('bonus')} は宣言の位置で現れ、メソッドが終わるまで生きています。</li>
      <li>${c('for')} のヘッダで宣言された ${c('k')} は、ループの中にしかありません。${c('bonus')} は ${bonusSteps.join(', then ')} になり、そのあと ${c(`k <= level`)} が false になって ${c('k')} は消えます。ループのあとの ${c(M.K_AFTER.line)} はコンパイルできません（<i>${M.K_AFTER.err}</i>）。</li>
      <li>${c("score += bonus;")} でスコアは ${M.SC_SCORE} になります。メソッドが終わると ${c('level')} と ${c('bonus')} は消えますが、オブジェクトの一部であるフィールド ${c('score')} は残ります。</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "ローカル変数は、そのブロックが動く間だけある",
  },
  {
    kicker: '3.8', title: "シャドーイング", sub: "フィールドと同じ名前のパラメータ",
    body: `
      <p class="lede">ローカル変数やパラメータがインスタンス変数と同じ名前のとき、そのメソッドやコンストラクタの中では、その名前は<b>ローカル変数</b>を指し、インスタンス変数は指しません。</p>
      <p>コンストラクタのパラメータにフィールドと同じ名前をつけると読みやすいのですが、次のようになります。</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>コンストラクタの中で、${c('score')} はパラメータを意味します。${c("score = score;")} はパラメータを自分自身に代入します。フィールドには何も設定されず、デフォルト値のままです。プログラムは ${M.SH_PRINT[0]} を表示します。</p>
      <p>文句なくコンパイルできます。間違いは、プログラムを実行したときにだけ現れます。次のページで直します。</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "this キーワード", sub: "現在のオブジェクトへの参照",
    body: `
      <p class="lede">インスタンスメソッドやコンストラクタの中で、キーワード <b>${c('this')}</b> は、<b>現在のオブジェクト</b>、つまりメソッドやコンストラクタが呼ばれているオブジェクトへの参照を持つ特別な変数です。</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} は作っているオブジェクトのフィールドで、ただの ${c('score')} は今もパラメータです。これでフィールドに ${P.s} と ${P.l} が入り、プログラムは ${M.SH_PRINT[1]} を表示します。図では、${c('this')} は呼び出しの内側からオブジェクト自身に向かう矢印です。</p>
      <p>${c('this')} は、現在のオブジェクトを引数として渡すこともできます。${c("Player")} は、自分自身をコーチに渡せます（ページ3.6）。</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")} は ${c('p')} 自身を鍛え、そのスコアは ${M.REF_PRINT} になります。</p>
      <p><b>クラスメソッドには ${c('this')} がありません</b>。オブジェクトに対して呼ばれるものではないからです。クラスメソッドの中で使うとコンパイルできません（<i>${M.STATIC_THIS.err}</i>）。</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "クラス：すべての Player が持つデータ（score、lives）、それを設定するコンストラクタ、それを使うメソッドに名前をつけた設計図。自分のスコアは持たない。", facts: () => [['fields', "score, lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore, addPoints"]] },
  objects: { text: "new のたびに別々のオブジェクトができる。それぞれが自分の score と lives を持ち、コンストラクタが引数から設定する。", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}, lives ${o.l}` : '—']); } },
  refs: { text: "クラス型の変数が持つのは、オブジェクトそのものではなく、オブジェクトへの参照（矢印）。", facts: () => M.STAMP.map(o => [o.v, `→ new Player(${o.s}, ${o.l}) で作られた Player`]) },
  blackbox: { text: "外から見たメソッド：そのシグネチャと、することだけ。本体は、呼び出し側を何も変えずに変えられる。", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["現在の本体", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "呼び出し：引数が入り、値が戻る。呼び出し側には、その方法は見えない。", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "設計：コードの前に、クラスのすべての属性とすべての振る舞い。", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "メソッドの分割：playRound は、それぞれ1つの仕事をする3つの小さなメソッドからできている。", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound が呼ぶもの", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "テストされるメソッド。part / whole は整数の除算で、part が whole より小さいときは必ず0になる。", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "さまざまな条件でのテスト。典型的なものは通り、部分が全体より小さいものがバグを見つける。", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["すべてで失敗", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "オブジェクトのフィールドは private：Player クラスの中のコードだけが使える。", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "public なメソッドが扉：別のクラスは、それを通してしかフィールドに届かない。", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score, lives"]] },
  caller: { text: "別のクラスのコード。p.score はコンパイル時に拒否され、p.addPoints は許される。", facts: () => [["p.score += 10", "コンパイルできない"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "new が確保するオブジェクトのメモリ。フィールドはデフォルト値から始まり、コンストラクタの本体が設定する。", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "コンストラクタのパラメータ：引数を持つローカル変数で、実行中だけ存在する。", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p は、コンストラクタの呼び出しが返す参照を受け取る。", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ 新しい Player" : "まだ未設定"]] },
  lamp: { text: "コンストラクタが書かれていないので、Java のデフォルトコンストラクタがこのオブジェクトを作った。すべてのフィールドがその型のデフォルト値になっている。", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m は新しい Lamp を参照する。", facts: () => [['m', "→ その Lamp"]] },
  lframe: { text: "呼び出しのパラメータとローカル変数。トレースに合わせて進む。", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return は値を呼び出しに送り返し、ループごとメソッドを抜ける。", facts: () => [['returned', String(M.LV_RET)], ["行ったループの判定", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "オブジェクト：フィールドは、そのミューテータを通してしか変わらない。", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p は参照を持ち、s はスコアのコピー（独立した int）を持つ。", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "オブジェクトの score に得点が加わる。", facts: () => [["実行後の score", String(M.PR_SCORE)]] },
  pcaller: { text: "呼び出し側の bonus：メソッドが受け取ったのは値のコピーなので、変わらない。", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts：bonus の値のコピー。0にしても、メソッドの外は何も変わらない。", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "p の Player。q を通して変えたので、p からも変化が見える。", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "train の中で作られた Player。参照するのは q だけで、train が戻ると、参照するものはなくなる。", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p：その矢印は動かない。", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q：p の参照のコピー。q を代入し直すと、動くのは q の矢印だけ。", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q の参照先", r.k >= 3 ? "新しい Player" : r.k >= 1 ? "p の Player" : '—']]; } },
  team: { text: "Team：その captain フィールドは Player への参照を持つ。", facts: () => [['captain', "→ ある Player"]] },
  captain: { text: "1つの Player に、2つの経路で届く：t の captain 経由と、c 経由。どちらから変えても、その Player が変わる。", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t はチームを参照し、c は getCaptain が返す参照を受け取る。", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "クラスと、その1つのクラス変数 count。", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count：クラスに属する1つのコピー。コンストラクタが呼ばれるたびに1が加わる。", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["作ったオブジェクト", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "各オブジェクトは自分のインスタンス変数を持つが、どれも自分の count は持たない。", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}, lives ${o.l}`]) },
  smclass: { text: "クラス：そのクラス変数 count と、クラスメソッド。", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "3つのオブジェクト、3つのスコア。クラスメソッドは、パラメータがなければどれのスコアかを言えない。", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "クラスメソッドから届くもの：クラス変数とクラスメソッドには直接、インスタンス変数とインスタンスメソッドにはパラメータ経由でのみ。", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount: count", "reset：拒否", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "オブジェクト：score はフィールドなので、呼び出しが終わっても残る。", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "呼び出しのローカル変数。level と bonus はメソッド全体で生き、k は for ループの中だけ。", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "作っているオブジェクト：コンストラクタが名前を挙げたフィールドだけが設定される。", facts: (s, look) => [['printed', `score = score; では ${M.SH_PRINT[0]}、this.score = score; では ${M.SH_PRINT[1]}`]] },
  shframe: { text: "パラメータ score と lives がフィールドを隠す。this は作っているオブジェクトへの参照。", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p は新しい Player への参照を受け取る。", facts: () => [['p', "→ 新しい Player"]] },
};

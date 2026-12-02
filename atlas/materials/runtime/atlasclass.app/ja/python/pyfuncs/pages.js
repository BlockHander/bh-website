// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: "第3章", title: "関数", sub: "呼び出し、フレーム、再帰",
    body: `
      <p class="lede"><b>関数</b>は、名前の付いたコードのまとまりで、<b>呼び出された</b>ときに実行される。<b>仮引数</b>を通して値を受け取り、<code>return</code> で値を 1 つ返す。</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> は本体を実行しない。関数オブジェクトを作り、<code>=</code> と同じように、名前 <code>area</code> をそれに束縛する。図の最初のステップは、その矢印を描く。</p>
      <p><b>呼び出し</b> <code>area(3, 4)</code> は、その呼び出し用の新しい<b>フレーム</b>を作り、仮引数 <code>w</code> と <code>h</code> を実引数 3 と 4 に束縛して、その中で本体を実行する。<code>return w * h</code> が呼び出しを終わらせ、その値 12 が呼び出しの代わりになるので、<code>a</code> は ${aA} になる。そのあとフレームは消える。2 回目の呼び出しには新しい専用のフレームができ、<code>w</code> が <code>a</code> の値に束縛されて、${aB} を返す。</p>
      <p>関数のおかげで、プログラムを小さな部品に分けて書き、テストし、読むことができる。しかも部品をコピーせずに再利用できる。これが<b>分割</b>（分解）だ。よい関数は 1 つのことだけを行い、その名前が何をするかを表している。</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "呼び出しごとにフレームができる",
  },
  {
    kicker: '3.1', title: "仮引数と実引数", sub: "位置で、キーワードで、そしてデフォルト値",
    body: `
      <p class="lede"><b>仮引数</b>は関数の定義にある名前で、<b>実引数</b>は呼び出しが渡す値である。呼び出しのたびに、仮引数がその実引数に、専用のフレームの中で束縛される。</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>実引数は<b>位置</b>によって仮引数と対応する。最初のものは最初のものと対応する。<b>デフォルト値</b>のある仮引数（<code>greeting="Hello"</code>）は省略できる。1 回目の呼び出しは実引数を 1 つ渡し、<code>greeting</code> は <code>"Hello"</code> になる。<b>キーワード引数</b>は仮引数の名前を指定するので、順序は関係なくなる。3 回目の呼び出しは <code>greeting</code> を先に渡している。</p>
      <p>デフォルト値のある仮引数は、ないものの後ろに置く。呼び出しでは、デフォルト値のないすべての仮引数に値を渡さなければならない。</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>デフォルト値は、呼び出しのたびにではなく、<code>def</code> が実行されるときに一度だけ計算される。数値や文字列なら問題にならないが、デフォルトのリストは、すべての呼び出しで共有される 1 つのリストになってしまう。そこで <code>items=None</code> と書き、リストは関数の中で作る。</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "3 回の呼び出し、3 つのフレーム",
  },
  {
    kicker: '3.2', title: "return と print", sub: "値を返すことは、表示することではない",
    body: `
      <p class="lede"><code>print</code> は、値をコンソールに表示する。<code>return</code> は、その関数を呼び出したコードに値を返す。シェルでは、どちらも値が現れるので、混同しやすい。</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> は 10 を出力するが、何も返さない。<code>return</code> なしで終わる関数は <code>None</code> を返す。したがって <code>a</code> は ${val(T.ret, 'a')} で、最後の行がそれを出力する。<code>double(5)</code> は何も出力せずに 10 を返すので、<code>b</code> は ${val(T.ret, 'b')} になり、プログラムはその値をさらに使える。</p>
      <p>結果を返す関数のほうがよい。返された値は、出力することも、保存することも、比較することも、別の関数に渡すこともできる。出力された値は、読むことしかできない。<code>return</code> は、ループの中からでも、呼び出しをすぐに終わらせる。そのため関数は、答えがわかった時点で返すことができる。</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print か return か",
  },
  {
    kicker: '3.3', title: "ローカル名とグローバル名", sub: "呼び出しごとに専用のものがある",
    body: `
      <p class="lede">関数の中で代入された名前は<b>ローカル</b>で、その呼び出しのフレームの中にあり、呼び出しが戻ると消える。どの関数の外でも代入された名前は<b>グローバル</b>である。</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>図には <code>count</code> が 2 つある。<code>bump</code> の中で <code>count = 99</code> と代入すると、<code>bump</code> のフレームに新しいローカル名ができる。グローバルの <code>count</code> は変わらないので、プログラムは ${scCount} と ${scResult} を出力する。</p>
      <p>名前を探すとき、Python はローカルのフレーム、それを囲む関数のフレーム、グローバルの名前、そして <code>print</code> や <code>len</code> のような組み込みの名前の順に調べる（「LEGB」規則）。だから関数は、代入していないグローバルの名前を<i>読む</i>ことができる。ところが、関数が本体のどこかで名前に代入すると、その名前は本体のすべての場所でローカルになる。</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> は、<code>total</code> がグローバルの名前を指すと宣言する。これで動くが、グローバルを変更する関数は、引数を受け取って結果を返す関数に比べて、テストも再利用もしにくい。使うのは控えめにする。</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "count という 2 つの名前",
  },
  {
    kicker: '3.4', title: "オブジェクトを渡す", sub: "仮引数は、呼び出し側のオブジェクトを指す",
    body: `
      <p class="lede">関数を呼び出すと、各仮引数は、実引数が指す<i>同じオブジェクト</i>に束縛される。何もコピーされない。だから関数は、渡されたオブジェクトが変更可能なら、それを変更できる。</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p><b>リスト</b>（第 4 章）は、変更できるオブジェクトである。<code>add_item</code> では、<code>items</code> と <code>nums</code> が 1 つのリストを指し、<code>items.append(4)</code> がそれを変更するので、呼び出し側から 4 が見える。</p>
      <p><code>replace</code> は違う。<code>items = [0]</code> は新しいリストを作り、ローカルの名前 <code>items</code> をそれに束縛し直す。呼び出し側のリストは変わらず、新しいリストは呼び出しが戻ると消える。図は、呼び出しのフレームから出る 2 本の矢印を示す。</p>
      <p>これが、Python がすべての実引数を渡す方法（「オブジェクト参照渡し」）である。変更できない整数、浮動小数点数、文字列、タプルでは、コピーを渡しているように見える。リスト、辞書、自作クラスのオブジェクトでは、関数の変更が関数の外にも現れる。これは便利だが、意図していないときはバグのもとになる。</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "変更するか、名前を束縛し直すか",
  },
  {
    kicker: '3.5', title: "コールスタック", sub: "関数が関数を呼ぶ",
    body: `
      <p class="lede">関数は別の関数を呼び出せる。呼び出した側は、フレームを保ったまま、自分が行った呼び出しが戻るまで待つ。こうして待っているフレームが<b>呼び出しスタック</b>を作る。</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>図は、スタックが伸びたり縮んだりする様子を示す。<code>print(sum_sq(3, 4))</code> は <code>sum_sq</code> を呼び出し、そのフレームには <code>a</code> と <code>b</code> がある。それが <code>square(3)</code> を呼ぶと、3 つ目のフレームが一番上にでき、${sq3} を返して消える。次に <code>square(4)</code> が新しいフレームを得て ${sq4} を返す。<code>sum_sq</code> はそれらを足して ${outLines(T.stack)[0]} を返す。</p>
      <p>いちばん深いとき、スタックには ${maxDepth(T.stack)} 個のフレームがある。グローバルフレーム、<code>sum_sq</code>、<code>square</code> だ。実行中なのは一番上のフレームだけである。トレースバック（1.1 ページ）は、このスタックを、グローバルフレームからエラーが起きた呼び出しまで出力したものだ。</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "スタック上のフレーム",
  },
  {
    kicker: '3.6', title: "再帰", sub: "自分自身を呼び出す関数",
    body: `
      <p class="lede"><b>再帰的な</b>関数は、問題をより小さくしたものに対して、自分自身を呼び出す。呼び出しが止まるように、直接答えられるほど小さい<b>基底ケース</b>が必要だ。</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>!（<i>n</i> の階乗）は 1 × 2 × … × <i>n</i> で、<i>n</i>! = <i>n</i> × (<i>n</i> − 1)! である。図は <code>fact(3)</code> を実行する。まだ答えられず、<code>fact(2)</code> が必要で、それが <code>fact(1)</code> を必要とする。これは基底ケースで、1 を返す。待っている各呼び出しは、それぞれ自分の <code>n</code> をもつ専用のフレームをもつ。<code>fact</code> のフレームが ${maxDepth(T.fact) - 1} 個、同時にスタックにある。</p>
      <p>次に、戻り値が順にほどけていく。<code>fact(1)</code> は ${returns(T.fact, 'fact')[0]}、<code>fact(2)</code> は 2 × 1 = ${returns(T.fact, 'fact')[1]}、<code>fact(3)</code> は 3 × 2 = ${outLines(T.fact)[0]} を返す。</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>基底ケースがなければ、呼び出しは止まらない。Python は、デフォルトでスタックに ${limit} 個のフレームまで許し（<code>sys.getrecursionlimit()</code>）、それを超えると <code>${T.deep.err.type}</code> を発生させる。再帰的な関数は、どれもループで書き直せる。再帰がいちばんわかりやすいのは、問題そのものが、その問題の小さなコピーでできているときだ（リストの半分ずつを整列する場合など、第 7 章）。</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3)、深さ 3 のフレーム",
  },
  {
    kicker: '3.7', title: "値としての関数", sub: "そしてそのテスト",
    body: `
      <p class="lede">関数は、ほかのものと同じオブジェクトである。名前がそれを指し、別の関数に渡したり、保存したり、返したりできる。かっこがなければ <code>inc</code> は関数そのもので、かっこを付けた <code>inc(5)</code> はそれを呼び出す。</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> は関数 <code>f</code> を受け取り、2 回呼び出す。<code>inc</code> なら 2 を足して ${outLines(T.higher)[0]} になり、組み込みの <code>abs</code> なら ${outLines(T.higher)[1]} になる。図では、<code>f</code> が <code>inc</code> と同じ関数オブジェクトを指している。</p>
      <p><code>def</code> の行のすぐ下にある文字列は<b>ドキュメント文字列</b>で、その関数が何をするかを説明する。<code>help(apply_twice)</code> がそれを表示する。</p>
      <p><code>assert</code> は条件を調べ、偽なら <code>AssertionError</code> を発生させる。答えがわかっている入力に対する assert をいくつか書くのが、最も簡単な<b>テスト</b>である。最後の行は黙って通る。間違った関数は、はっきりと失敗する。</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>ふつうのケースと、端のケースの両方をテストする。0、空、要素が 1 つ、負の数などだ。</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "実引数として渡される関数",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});

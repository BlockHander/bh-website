// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: "第6章", title: "クラスと例外", sub: "自分の型を作る",
    body: `
      <p class="lede"><b>クラス</b>は、新しい種類のオブジェクトを定義する。各オブジェクトがどんなデータをもち、何ができるかを決めるものだ。そこから作られた各オブジェクトは<b>インスタンス</b>で、それぞれ自分の<b>属性</b>をもつ。</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> は、空の新しい Account オブジェクトを作り、そのオブジェクトに対して <code>__init__</code> メソッドを呼び出す。このとき <code>self</code> は新しいオブジェクトを、<code>owner</code> は "Ada" を指す。<code>self.owner = owner</code> は、そのオブジェクトに属性を保存する。図では、各オブジェクトを属性の板として描いている。</p>
      <p><code>a</code> と <code>b</code> は同じクラスの別々のオブジェクトなので、<code>a.deposit(50)</code> が変えるのは <code>a</code> の残高だけだ。プログラムは ${aBal} と ${bBal} を出力する。</p>
      <p>クラスは、データとそれを扱う関数（<b>メソッド</b>）をひとまとめにする。そのため Account を使うコードは <code>deposit</code> を呼ぶだけでよく、残高がどう保存されているかを知る必要はない。これが<b>カプセル化</b>であり、<b>オブジェクト指向プログラミング</b>の出発点である。</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "2 つの口座、1 つのクラス",
  },
  {
    kicker: '6.1', title: "self とメソッド", sub: "メソッドが扱うオブジェクト",
    body: `
      <p class="lede"><b>メソッド</b>は、クラスの中で定義された関数である。オブジェクトに対して <code>c.tick()</code> のように呼ぶと、そのオブジェクトが最初の引数として渡される。慣例で、この引数名は <code>self</code> とする。</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> と <code>Counter.tick(c)</code> は同じ呼び出しである。Python は <code>c</code> のクラスから <code>tick</code> を見つけ、<code>c</code> を <code>self</code> として渡す。図には呼び出しのフレームが描かれ、<code>self</code> からオブジェクトへ矢印が伸びている。だから <code>self.n += 1</code> は <code>c</code> の属性を変える。2 回呼ぶと ${outLines(T.counter)[0]} になる。</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>メソッドの引数に <code>self</code> を書き忘れるのはよくある間違いだ。呼び出しはオブジェクトを渡そうとするが、受け取る場所がない。メソッドの中でオブジェクトの属性や他のメソッドにアクセスするには、<code>self</code> を通す。ただの <code>n</code> はローカルな名前になってしまう。</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self はそのオブジェクト",
  },
  {
    kicker: '6.2', title: "特殊メソッド", sub: "自分のオブジェクトを表示したり比べたりする",
    body: `
      <p class="lede">名前が下線 2 つで始まり、下線 2 つで終わるメソッドは<b>特殊メソッド</b>（「ダンダー」メソッド）である。Python が代わりに呼び出してくれる。オブジェクトが作られるときは <code>__init__</code>、表示されるときは <code>__str__</code>、<code>==</code> では <code>__eq__</code> だ。</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> は <code>p.__str__()</code> を呼び、${ptStr} を出力する。<code>p == q</code> は <code>p.__eq__(q)</code> を呼び、座標を比べて ${ptEq} になる。ところが <code>p is q</code> は ${ptIs} だ。図には、値は等しいが同じオブジェクトではない 2 つのオブジェクトが描かれている。</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p><code>__eq__</code> がなければ、<code>==</code> は <code>is</code> と同じ動作になるため、見た目が同じ 2 つのオブジェクトも False と比較される。<code>__str__</code> がなければ、オブジェクトは <code>&lt;__main__.Plain object at 0x…&gt;</code> のように出力される。ほかにも、<code>len()</code> のための <code>__len__</code>、<code>&lt;</code> のための <code>__lt__</code>（整列にも使われる）、<code>+</code> のための <code>__add__</code> などがある。</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "値は等しいが、同じではない",
  },
  {
    kicker: '6.3', title: "クラス属性とインスタンス属性", sub: "共有されるか、それぞれが持つか",
    body: `
      <p class="lede">クラス本体の中で、どのメソッドの外でも代入された名前は<b>クラス属性</b>で、すべてのインスタンスに共有される。<code>self</code> を通して設定された属性は<b>インスタンス属性</b>で、オブジェクトごとに 1 組ある。</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p><code>a.kind</code> を調べるときは、まず <code>a</code> 自身の属性を見る。<code>kind</code> が見つからないので、次にクラスへ進み、${dA} を得る。<code>b.kind = "robot"</code> はクラスを変えない。<code>b</code> だけの属性を作り、クラスの属性を隠すのだ。だから <code>b.kind</code> は ${dB} で、<code>Dog.kind</code> は依然として ${dC} である。図では、クラスとその属性を 2 匹の犬の上に描いている。</p>
      <p>クラス属性は、すべてのインスタンスで共有する定数に使う。リストであるクラス属性も共有されるので、それに <code>self.items.append(x)</code> をすると、全インスタンスの中身が変わってしまう。各インスタンス専用のリストは <code>__init__</code> の中で作ること。</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "クラスと 2 匹の犬",
  },
  {
    kicker: '6.4', title: "継承", sub: "別のクラスの上に作るクラス",
    body: `
      <p class="lede">クラスは別のクラスを<b>継承</b>できる。<code>class Square(Shape)</code> は Shape のメソッドをすべて受け継ぎ、自分のメソッドを加えたり、新しい版に<b>オーバーライド</b>したりできる。</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> は <code>super().__init__("square")</code> を呼んで、同じオブジェクトに対して Shape の初期設定を実行し、そのあとで <code>side</code> を加える。図はその瞬間をとらえている。スタックには <code>__init__</code> のフレームが 2 つあり、どちらの <code>self</code> も、1 つの新しいオブジェクトを指している。</p>
      <p><code>s.describe()</code> は Square にないので、Python は Shape の中から見つける。その中の <code>self.area()</code> は、オブジェクトの自分のクラスである Square から改めて <code>area</code> を探し、オーバーライドされたほうを見つけて ${outLines(T.shapes)[0]} を得る。Shape のメソッドが、図形の種類ごとに正しい版を呼び出す。これが<b>ポリモーフィズム</b>である。</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>B は A の一種である。<code>isinstance(B(), A)</code> は ${mro[1]} で、逆は ${mro[3]} だ。継承は「〜は…である」という関係に使う。「〜は…をもつ」（車はエンジンをもつ）という関係では、もう一方のオブジェクトを属性として保存する。</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "同じオブジェクトに対する super().__init__",
  },
  {
    kicker: '6.5', title: "例外を処理する", sub: "try と except",
    body: `
      <p class="lede">実行時のエラーは<b>例外</b>を発生させ、何かが捕まえない限りプログラムは終了する。失敗するかもしれないコードは <code>try</code> ブロックに入れる。その種類の例外が起きたときには、対応する <code>except</code> ブロックが実行される。</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> は <code>ValueError</code> を発生させる。<code>try</code> ブロックの残りは飛ばされ、対応する <code>except</code> が実行され、ループは続くので、合計は ${outLines(T.catch).at(-1)} になる。図の光る行は、失敗した行から <code>except</code> へ一気に跳ぶ。</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p><code>finally</code> ブロックは、<code>try</code> が値を返す場合でも必ず実行される。どの呼び出しも、値が戻る前に “checked” を出力するので、2 行とも ${fin.at(-1)} より前に出る。（except の後ろに置く <code>else</code> ブロックは、何も発生しなかったときだけ実行される。）</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>予想できて、対処できる例外だけを名前で指定して捕まえる。ここで起きたエラーは <code>IndexError</code> で、<code>except KeyError</code> には当てはまらないので、捕まらない。名前のない <code>except:</code> は、本物のバグまで隠してしまう。</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "失敗した部分を飛ばす",
  },
  {
    kicker: '6.6', title: "例外を発生させる", sub: "不正な入力を拒否する",
    body: `
      <p class="lede">自分のコードも、<code>raise</code> に例外の型とメッセージを与えて、エラーを知らせることができる。<code>return</code> のようにその関数をすぐに終了させるが、呼び出し側が受け取るのは値ではなく例外である。</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>1 回目の呼び出しは 7 を返す。2 回目は残高より多い額を求めているので、<code>withdraw</code> は <code>ValueError</code> を発生させる。そのフレームは消え、<code>left</code> への代入は行われず、呼び出し側の <code>except</code> が例外を捕まえる。<code>as e</code> は例外に名前を束縛し、それを出力するとメッセージが出る。<code>left</code> は依然として ${outLines(T.raise).at(-1)} である。</p>
      <p>−1 のような特別な値を返すより、例外を発生させるほうがよい。特別な値は、呼び出し側が確認し忘れるかもしれないからだ。状況に合った型を選ぶこと。不正な値には <code>ValueError</code>、型が違うときには <code>TypeError</code> を使う。<code>Exception</code> を継承するクラスとして、独自の例外を定義することもできる。</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "呼び出し側が捕まえた例外",
  },
  {
    kicker: '6.7', title: "すべてはオブジェクト", sub: "関数もクラスも含めて",
    body: `
      <p class="lede">Python では、すべての値が型をもつオブジェクトである。整数や文字列だけでなく、関数やクラスもそうだ。だからこの本のどのプログラムも、名前からオブジェクトへ矢印を引く 1 つの図で説明できた。</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p><code>p</code> の型はクラス ${ty0} である。オブジェクトには、作ったあとから属性を追加できる。ここでの <code>p.name</code> がそうだ（可能だが、すべての属性を <code>__init__</code> で設定するほうがわかりやすい）。<code>f = len</code> は、組み込み関数に別の名前をつける。その型は ${ty1} で、<code>f(p.name)</code> はそれを呼び出して ${ln} を得る。クラス <code>Pet</code> もそれ自体がオブジェクトで、型は ${ty2} である。</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>整数にもメソッドがある。<code>dir(x)</code> はオブジェクトの属性を一覧し、<code>help(x)</code> はそれを説明する。見慣れないオブジェクトに何ができるかを知る、いちばん早い方法だ。</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "オブジェクト、関数、クラス",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});

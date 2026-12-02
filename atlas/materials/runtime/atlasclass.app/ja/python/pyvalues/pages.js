// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: "第1章", title: "値、名前、型", sub: "プログラムが扱うもの",
    body: `
      <p class="lede">プログラムは<b>値</b>を扱う。数、テキスト、真と偽である。Python では、すべての値が型をもつ<b>オブジェクト</b>で、<b>名前</b>（変数）はオブジェクトを指す。</p>
      ${pre(T.names.code, ['', "best は同じ 42 を指す", "新しいオブジェクト 43。best は変わらない", '', "2 つの名前、1 つの文字列"])}
      <p>図はこれらの行を実行する。${code("score = 42")} は整数オブジェクト 42 を作り、名前 ${code('score')} をそれに束縛する。${code("best = score")} は、<i>同じ</i>オブジェクトに 2 つ目の名前を束縛する。何もコピーされない。${code("score = score + 1")} は新しいオブジェクト ${val(T.names, 'score')} を計算して ${code('score')} をそれに向け、${code('best')} は依然として ${val(T.names, 'best')} を指している。</p>
      <p>これが Python における <code>=</code> の意味である。<b>代入は、名前をオブジェクトに束縛する</b>。オブジェクトを変えることはない。整数や文字列はまったく変更できない（<b>イミュータブル</b>である）ので、それらでは違いがあまり現れない。リスト（第 4 章）では重要になる。1 つのリストに 2 つの名前があると、互いの変更が見える。</p>
      <p>名前は、英字、数字、アンダースコアでできており、数字で始めることはできず、大文字と小文字は区別される（${code('score')} と ${code("得点")} は別の名前だ）。Python のキーワード（${code('if')}、${code('for')}、${code('def')}、${code("真")} …）は名前にできない。慣例として、名前は小文字とアンダースコアで書く。${code('next_year')}。</p>
      <p>これは、大学初年次のプログラミング講座（しばしば CS1 と呼ばれる）の、Python 3 による 7 つの章の最初である。値と型、条件分岐と繰り返し、関数、リスト、辞書とファイル、クラスと例外、そして探索と整列を扱う。これらのページにあるプログラムはすべて Python ${PYTHON} で実行したもので、図はその動きを再生している。</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "名前とオブジェクト",
  },
  {
    kicker: '1.1', title: "プログラムとエラー", sub: "インタープリタは 1 行ずつ実行する",
    body: `
      <p class="lede">Python のプログラムは、<b>文</b>からなるテキストファイルである。<b>インタープリタ</b>（標準の CPython）はファイル全体を読み、バイトコードに変換して、文を上から下へ順に実行する。</p>
      <p>コードは、インタープリタに 1 行ずつ入力することも（<code>&gt;&gt;&gt;</code> のプロンプトが出る<b>対話シェル</b>）、<code>.py</code> ファイルに保存して丸ごと実行することもできる。行の中の <code>#</code> より後ろは<b>コメント</b>で、人間のためのものであり、Python は無視する。</p>
      <p>プログラムの間違いには、3 つの種類がある。</p>
      ${pre(T.syntax.code, ['', "コロンがない"])}
      <p><b>構文エラー</b>は、言語の規則に反している。Python はファイルを読む段階で、何かを実行する前にそれを見つける。このプログラムは ${T.syntax.err.line + 1} 行目で ${code(T.syntax.err.type)} を出して止まり、最初の行すら出力されない。</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p><b>実行時エラー</b>（<b>例外</b>）は、プログラムの実行中に起きる。図はこのプログラムを実行する。${T.crash.err.line + 1} 行目より前の行は実行されて出力され、そのあと 0 で割ると ${code(T.crash.err.type)} が発生して、プログラムは、行とエラーを示す<b>トレースバック</b>を出して止まる。${T.crash.code.length} 行目は実行されない。（例外を止める代わりに捕まえる方法は第 6 章で扱う。）</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p><b>論理エラー</b>は、何も文句を言わずに実行され、間違った答えを出す。7 と 8 の平均は 7.5 であって、${outLines(T.logic)[0]} ではない。除算は加算より先に行われる（1.3 ページ）ので、これは 7 + 4.0 を計算した。論理エラーを見つけられるのは<b>テスト</b>だけである。答えがわかっている入力でプログラムを実行する。</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "例外は実行を止める",
  },
  {
    kicker: '1.2', title: "型", sub: "int、float、str、bool、None",
    body: `
      <p class="lede">すべてのオブジェクトには<b>型</b>があり、どんな値を保持でき、何ができるかを決める。<code>type(x)</code> がその名前を返す。</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "任意の大きさの整数", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "小数部分をもつ数", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "テキスト：文字の並び", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "真偽値", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "「何もない」を意味する 1 つの値", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>名前自体には型がない。名前が指すオブジェクトに型がある。Python は<b>動的型付け</b>である。同じ名前が、いまは整数を、あとで文字列を指してもよい。型のエラーが現れるのは、受け取った型では動作できない行が実行されたときだけだ。</p>
      <p><code>n == x</code> は値を比べる。整数の 7 は浮動小数点数の 7.0 と等しいので、<code>ok</code> は ${val(T.types, 'ok')} になる。ところが文字列は数と決して等しくないので、<code>s == n</code> は ${outLines(T.types)[2]} である。<code>"7"</code> は、たまたま数のように見えるテキストだ。</p>
      <p>ここから先、図は小さな値（数、文字列、<code>True</code>、<code>None</code>）を、多くの図と同じように、それを指す名前の箱の中にそのまま書く。リストのように変更できるオブジェクトには、専用の箱と矢印を使う。</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "5 つの値、4 つの型",
  },
  {
    kicker: '1.3', title: "算術演算", sub: '/, //, % and **',
    body: `
      <p class="lede">Python には、7 つの算術演算子がある。<code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>（除算）、<code>//</code>（切り捨て除算）、<code>%</code>（剰余）、<code>**</code>（べき乗）である。</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> は、<code>6 / 3</code>（${ar6}）でも、常に浮動小数点数を返す。<code>//</code> は整数の跳躍を数える。${code(`17 // 5`)} は ${a17.q} で、<code>%</code> は余りの ${a17.r} を返す。この 2 つは常に <code>(a // b) * b + a % b == a</code> を満たす。</p>
      <p>図は数直線の上を跳んでいく。切り捨て除算は、0 に向かってではなく、負の無限大に向かって<b>切り下げる</b>。${code('-17 // 5')} は ${m17.q} である（左へ 5 ずつ 4 回跳ぶと −20 に着き、−17 を通り過ぎる）。余りは ${m17.r} で、−17 まで戻る分である。Java や C ではここで ${F.trunc} になるが、Python は余りの符号を、割る数の符号と同じにする。</p>
      <p><b>優先順位</b>は、<code>**</code> が最初、次に <code>*</code> <code>/</code> <code>//</code> <code>%</code>、その次に <code>+</code> <code>-</code> である。同じ優先順位は左から右へ進むが、<code>**</code> だけは右から左へ進む（<code>2 ** 3 ** 2</code> は 2<sup>9</sup> = ${tower}）。したがって ${code('2 + 3 * 4 ** 2')} は 2 + 3 × 16 = ${arPrec} になる。かっこは、そのすべてに優先する。符号の <code>-</code> は <code>**</code> より結びつきが弱い。<code>-2 ** 2</code> は ${neg.replace('-', '−')} だ。</p>
      <p>整数と浮動小数点数を一緒に使うと、浮動小数点数になる（<code>1 + 2.0</code> は ${ar1}）。<code>x += 1</code> は <code>x = x + 1</code> の省略形で、<code>-=</code>、<code>*=</code>、<code>/=</code>、<code>//=</code>、<code>%=</code>、<code>**=</code> も同じである。</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "切り捨て除算",
  },
  {
    kicker: '1.4', title: "浮動小数点数と整数", sub: "近いが、正確ではない",
    body: `
      <p class="lede"><b>浮動小数点数</b>は、2 進数の小数（IEEE 754 の倍精度）として 64 ビットで保存され、有効数字はおよそ 15 から 17 桁である。0.1 のような 10 進数の小数の多くは、2 進数で正確に表せないので、浮動小数点数は、あるなかで最も近いものになる。</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>図は、数直線上で 0.1 と 0.2 を足し、その和が着地するところを拡大する。0.3 の近くでは、倍精度数は 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)} の間隔で並ぶ。実数の 0.3 はそのうちの 2 つの間に落ち、小さいほうの ${M.exact(L.near, 20)}… として保存される。0.1 と 0.2 の丸め誤差のせいで、和は ${L.isNext ? "すぐ次" : 'other'} のほう、${M.exact(L.sum, 20)}… に運ばれ、それは ${flSum} と出力される。</p>
      <p>したがって ${code('0.1 + 0.2 == 0.3')} は ${flEq} である。浮動小数点数を <code>==</code> で判定してはいけない。近いかどうかを判定する（${code("abs(total - 0.3) < 1e-9")} は ${flClose}、<code>math.isclose(total, 0.3)</code> も同じ）。丸めるのは表示するときだけにする。${code('round(total, 2)')} は ${flRound} になる。（<code>round</code> は、ちょうど半分の値を偶数のほうへ丸める。<code>round(2.5)</code>、<code>round(3.5)</code>、<code>round(-2.5)</code> は ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')} である。）</p>
      <p>整数にはそのような限界がない。Python は、桁がいくつあっても、すべての桁を保持する。${code('2 ** 100')} は、正確に ${flBig} である。（浮動小数点数は近づけるだけだ。<code>2.0 ** 100</code> は ${code(flApprox)} と出力され、${flBig.length} 桁のうち ${flApprox.split('e')[0].replace('.', '').length} 桁だけである。）</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2 を拡大",
  },
  {
    kicker: '1.5', title: "糸", sub: "文字を順に並べる。両端からインデックスが付く",
    body: `
      <p class="lede"><b>文字列</b>（<code>str</code>）は文字の並びで、シングルクォートまたはダブルクォートで囲んで書く。<code>'Ada'</code> と <code>"Ada"</code> は同じ文字列である。</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> は文字数で、${stLen} である。各文字には<b>インデックス</b>があり、先頭から 0 で数えるので、最後の文字は <code>len(word) - 1</code> にある。負のインデックスは後ろから数える。<code>word[-1]</code> は最後の文字だ。<code>word[i]</code> は、1 文字からなる新しい文字列を返す（Python には、文字だけの別の型がない）。</p>
      <p><code>+</code> は 2 つの文字列をつなぎ（<b>連結</b>）、<code>*</code> は文字列を繰り返す。${code("word + \"!\" * 3")} は ${stCat} になる（算術と同じく、<code>*</code> が先）。文字列と数を <code>+</code> で混ぜるとエラーになる。<code>"Age: " + 16</code> は <code>TypeError</code> を発生させる。先に <code>str(16)</code> で変換する。</p>
      <p>文字列は<b>イミュータブル</b>である。文字列オブジェクトを変える操作は存在しない。最後の行がそれを試み、Python は拒否する。<i>${esc(errText(T.strings))}</i>。文字列に対するどの操作（第 4 章にもっとたくさんある）も、代わりに新しい文字列を作る。<code>word[6]</code> のように末尾を超えるインデックスは、<code>IndexError</code> を発生させる。</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "両端から数えるインデックス",
  },
  {
    kicker: '1.6', title: "入力と変換", sub: "input() は常に文字列を返す",
    body: `
      <p class="lede"><code>input(prompt)</code> は、プロンプトを表示し、ユーザーが 1 行入力して Enter を押すのを待って、入力されたものを、改行を除いた<b>文字列</b>として返す。</p>
      ${pre(T.input.code)}
      <p>ユーザーは ${code(typed)} と入力した。</p>
      ${outPre(T.input)}
      <p><code>age</code> は、数ではなく文字列 ${val(T.input, 'age')} を指す。したがって <code>age + "1"</code> は 2 つの文字列をつないで ${inCat} になる。算術をするには、先に変換する。<code>int(age)</code> は整数の ${typed} で、${code("int(age) + 1")} は ${inAdd} である。</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "int", `<code>int("16")</code> は ${cv16}。<code>int(16.9)</code> は ${cv169}、<code>int(-16.9)</code> は ${cvNeg.replace('-', '−')}（小数部分を切り捨てる）`], ["<code>float(x)</code>", "浮動小数点数", `<code>float("2.5")</code> は ${cvF}`], ["<code>str(x)</code>", "文字列", `<code>str(16)</code> は <code>${esc(cvS)}</code>`]])}
      <p>求める数のように見えない文字列は変換できない。<code>int("16.5")</code> と <code>int("sixteen")</code> は <code>ValueError</code> を発生させる。実際のプログラムでは、ユーザーが入力したものを確かめるか、エラーを捕まえる（第 6 章）。</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "input() が返すもの",
  },
  {
    kicker: '1.7', title: "出力と f 文字列", sub: "sep、end、書式指定",
    body: `
      <p class="lede"><code>print</code> は、引数をコンソールに書き出し、間に空白を 1 つ入れ、最後に改行を付ける。<code>sep=</code> と <code>end=</code> は、その 2 つを変える。</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} は、間に空白を 1 つ入れる。${code("sep=\" | \"")} なら、代わりにその文字列が間に入る。${code("end=\" \"")} は、行を改行ではなく空白で終えるので、次の <code>print</code> は同じ行に続く。${fmt[2]}。</p>
      <p><b>f 文字列</b>は、始まりの引用符の前に <code>f</code> が付いた文字列で、波かっこの中の各式の値をテキストに入れる。コロンのあとに<b>書式指定</b>が来る。<code>.1f</code> は、浮動小数点数を小数点以下 1 桁に丸めて表示するので、${val(T.format, 'score')} は ${fmt[3].split(' ').at(-1)} と表示される。</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>：小数点以下 3 桁。<code>,</code>：3 桁ごとにコンマ。<code>.0%</code>：100 倍してパーセントで表す。<code>5d</code>：整数を 5 文字の幅で右寄せにする。</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "コンソール",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "数直線上の整数。5 つおきに番号を付けてある。", facts: () => [['b', F.b]] },
  hops: { text: `a // b は、0 から a に向かって b ずつ進む跳躍を数え、a を越えない最後の跳躍で止まる。a が負の場合は、整数部分より 1 つ先へ跳ぶ。切り捨て除算は、切り下げて丸める。`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "いま数えている跳躍。", facts: s => [["ここまでの跳躍", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b：最後の跳躍から a までの距離。b が正なら、負になることはない。", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a、割られる数。", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "0 から 0.5 までの数直線。", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 と 0.2。それぞれ最も近い倍精度数として保存され、どちらも正確ではない。", facts: () => [["0.1 の保存値", M.exact(L.a, 22) + '…'], ["0.2 の保存値", M.exact(L.b, 22) + '…']] },
  grid: { text: `0.3 付近の倍精度数を拡大したもの。それぞれ、整数を 2 のべき乗で割った値で、ここでは 2^${L.gapExp} の間隔があり、その間には何もない。`, facts: () => L.grid.map((v, i) => [['below', "0.3 の保存値", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `実数の 0.3 は、下の倍精度数から上の倍精度数までの約 ${Math.round(L.truthAt * 100)}% のところにあるので、下のほうに丸められる。`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "まだ"]] },
  chars: { text: `文字列 "${M.WORD}"：${M.WORD.length} 文字。インデックスは先頭から 0 から ${M.WORD.length - 1}、後ろから −1 から −${M.WORD.length}。`, facts: () => [...M.WORD].map((c, i) => [`[${i}] または [${i - M.WORD.length}]`, c]) },
  pointer: { text: "インデックス指定は 1 文字を読み、長さ 1 の新しい文字列として返す。", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "文字列はイミュータブルである。インデックスに代入すると TypeError になる。代わりに、\"J\" + word[1:] のように新しい文字列を作る。", facts: () => [['error', esc(errText(T.strings))]] },
};

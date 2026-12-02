// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "第4章", title: "リスト、タプル、文字列", sub: "シーケンスと、1 つのリストの 2 つの名前",
    body: `
      <p class="lede"><b>リスト</b>は、値の並びを順番どおりに保持し、角かっこで書く。整数や文字列と違って、リストは<b>変更</b>できる。要素を追加、削除、置き換えても、同じリストのままである。</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> はリストをコピーしない。<code>b</code> を、<code>a</code> と同じリストオブジェクトに向けるので、<code>b.append(4)</code> は、両方の名前から見える 1 つのリストを変える。図では、そこへ 2 本の矢印が向かっている。1 つのオブジェクトにつけた 2 つの名前を<b>エイリアス</b>という。</p>
      <p><code>a[:]</code> はリスト全体のスライス（4.1 ページ）で、同じ要素をもつ新しいリストを作る。<code>c</code> はそのコピーを指すので、それに 5 を追加しても <code>a</code> は変わらない。<code>list(a)</code> や <code>a.copy()</code> も、同じ種類のコピーを作る。</p>
      <p><b>タプル</b>（4.4 ページ）は変更できないシーケンスで、<b>文字列</b>も変更できない文字のシーケンスである。この 3 つは、インデックス指定、スライス、<code>len</code>、<code>in</code>、<code>for</code> を共通して使える。</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "2 つの名前、1 つのリスト",
  },
  {
    kicker: '4.1', title: "インデックス指定とスライス", sub: "0 から数える位置と、その間の窓",
    body: `
      <p class="lede">各要素には<b>インデックス</b>がある。0 から数えた位置だ。<code>nums[0]</code> は最初の要素、<code>nums[len(nums) - 1]</code> は最後の要素である。負のインデックスは末尾から数えるので、<code>nums[-1]</code> も最後の要素になる。</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p><b>スライス</b> <code>nums[start:stop]</code> は、インデックス <code>start</code> から <code>stop</code> の手前までの要素からなる新しいリストで、<code>range</code> と同じ考え方だ。インデックスを、要素と要素の間に立つ柵の支柱だと思い浮かべるとよい。図ではそれを青で描き、スライスはその間にあるものを取り出す。したがって ${sl(0)} で、要素は ${M.SLICES[0].idx.length} 個になる。</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "先頭から"], ["<code>s[start:]</code>", "末尾まで"], ["<code>s[-k:]</code>", "最後の k 個の要素"], ["<code>s[::step]</code>", "step 個おきの要素"], ["<code>s[::-1]</code>", "すべての要素を逆順に"]])}
      <p>3 つ目の数は<b>ステップ</b>である。${sl(4)}。ステップが負なら、スライスは後ろ向きに進み、${code('nums[::-1]')} はリストを逆順にしたものになる。図は、スライスが取り出す順に、要素に番号を付けている。</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>スライスは、範囲をリストの大きさに切りつめるので、${code('nums[1:10]')} は末尾でそのまま止まる。末尾を超えるインデックスはエラーである。要素が 3 つのリストのインデックスは 0、1、2 だ。</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "柵の支柱の間のスライス",
  },
  {
    kicker: '4.2', title: "リストを変更する", sub: "その場で変更するメソッド",
    body: `
      <p class="lede"><b>メソッド</b>は、オブジェクトに属する関数で、<code>xs.append(5)</code> のようにドットを付けて呼び出す。リストのメソッドは、そのリストを<b>その場で</b>変更する。新しいリストは作られない。</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "その後の xs"], methodRows)}
      <p><code>append</code> は末尾に追加し、<code>insert(i, x)</code> はインデックス i に追加して、残りをずらす。インデックスに代入すると、要素を 1 つ置き換える。<code>pop()</code> は最後の要素を取り除いて返すので、<code>last</code> は ${val(T.methods, 'last')} になる。<code>remove(x)</code> は、x に等しい最初の要素を取り除く。<code>sort()</code> は要素を順に並べる。</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>リストを変更するメソッドは <code>None</code> を返す。したがって <code>print(ys.sort())</code> は ${so[0]} を出力し、<code>ys = ys.sort()</code> と書くとリストが失われる。組み込みの <code>sorted</code> は、引数をそのままにして、整列した新しいリストを返す。</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>、<code>in</code>、<code>sum</code>、<code>min</code>、<code>max</code> は、数値のリストならどれにでも使える。<code>+</code> と <code>*</code> は新しいリストを作る。<code>index(x)</code> は、x が最初にある位置を見つける。</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "1 つのリストを、その場で変更",
  },
  {
    kicker: '4.3', title: "リストをループで回す", sub: "要素を順に",
    body: `
      <p class="lede"><code>for t in temps</code> は、<code>t</code> をリストの各要素に順に束縛する。アキュムレータ（2.5 ページ）を使えば、ループで合計、個数、最大値を求められる。</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> は最初の要素 ${bests[0]} から始まる。パスごとに、次の気温をそれまでの最高と比べ、大きいほうを残す。<code>best</code> は ${bests.join(', then ')} と変わる。組み込みの <code>max(temps)</code> も同じ答えを出す。ループは、その仕組みである。</p>
      <p><code>best</code> を 0 ではなく最初の要素から始めると、負の数のリストでもループが正しく動く。</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> は、各要素をそのインデックスとともに返す。位置も必要なときに使う。リストの要素を変更するには、インデックスでループし（<code>for i in range(len(xs))</code>）、<code>xs[i]</code> に代入する。ループ変数に代入しても、その名前を束縛し直すだけだ。</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "ここまでの最大値",
  },
  {
    kicker: '4.4', title: "タプル", sub: "固定されたシーケンスと、アンパック",
    body: `
      <p class="lede"><b>タプル</b>は、かっこで書くシーケンスで、作ったあとは変更できない。点の 2 つの座標のように、まとまって 1 つになる値に向いている。</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>アンパック</b>は、シーケンスの要素を、複数の名前に一度に代入する。<code>x, y = point</code> は、x に ${val(T.tuples, 'x')}、y に ${val(T.tuples, 'y')} を与える。<code>a, b = b, a</code> の右辺は、どちらの名前も変わる前に作られるタプルなので、一時的な名前なしで 2 つの値を入れ替える。最後の行は、タプルを変更しようとして失敗する。</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>タプルを作るのは、かっこではなくコンマである。<code>(5)</code> はただの 5 で、要素が 1 つのタプルは <code>(5,)</code> と書く。文字列もシーケンスで、<code>len</code>、<code>in</code>、スライスが使える。<code>"Ada"[::-1]</code> は ${code(sg[1].split(' ')[2])} になる。</p>
      <p>タプルは変更できないので、辞書のキーにできる（第 5 章）。また関数は、複数の値を返すためにタプルを返せる。<code>return lo, hi</code> のようにだ。</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "アンパックされたタプル",
  },
  {
    kicker: '4.5', title: "String のメソッド", sub: "どれも新しい文字列を作る",
    body: `
      <p class="lede">文字列は変更できないので、文字列のメソッドが、その文字列を変えることはない。新しい文字列を返す。メソッドはつなげられ、それぞれが直前の結果に対して働く。</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> は、両端の空白を取り除く。<code>split(",")</code> は、文字列をコンマごとに切って文字列のリストにする。<code>" ".join(...)</code> はその逆で、文字列のリストを、間に空白を入れてつなぎ合わせる。<code>line</code> 自体は変わらない。図はそれを保ち、各メソッドの結果は新しいオブジェクトである。</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "大文字、または小文字にした文字列"], ["<code>s.strip()</code>", "両端の空白を除いたもの"], ["<code>s.split(sep)</code>", "各 sep の間の部分のリスト"], ["<code>sep.join(parts)</code>", "sep でつないだ部分"], ["<code>s.replace(a, b)</code>", "a をすべて b に置き換えたもの"], ["<code>s.find(t)</code>", "t が最初に始まるインデックス。なければ −1"], ["<code>s.count(t)</code>", "t が現れる回数"]])}
      <p><code>clean.find("Love")</code> は ${fnd} で、“Love” はインデックス ${fnd} から始まる。<code>count("a")</code> は ${cnt} である。“Ada” の大文字の A は、a とは別の文字だからだ。</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "新しい文字列を 1 つずつ",
  },
  {
    kicker: '4.6', title: "リスト内包表記", sub: "1 つの式で作るリスト",
    body: `
      <p class="lede"><b>リスト内包表記</b>は、ループを使ってリストを 1 行で作る。<code>[expression for name in sequence if condition]</code> と書く。</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> は、<code>nums</code> の各 <code>n</code> のうち、<code>n % 2 == 0</code> を満たすものを残す。結果は ${outLines(T.comp)[0]} である。<code>squares</code> には条件がなく、代わりに各値を変換する。最初の内包表記は、次のループと同じことをする。</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>各要素を 1 つの式で作れるときは内包表記を使う。本体にいくつもの手順が必要なときは、ループのほうがわかりやすい。</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "絞り込んでから変換する",
  },
  {
    kicker: '4.7', title: "リストのリスト", sub: "格子と、共有された行",
    body: `
      <p class="lede">リストは、リストを要素にもてる。行からなる格子は、行のリストのリストで、<code>grid[r][c]</code> は r 行目の c 列目の要素である。</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>内包表記は、行ごとに <code>[0] * 3</code> を 1 回ずつ実行するので、<code>grid</code> には別々の行リストが 2 つあり、<code>grid[0][1] = 5</code> が変えるのは最初の行だけだ。</p>
      <p><code>[[0] * 3] * 2</code> は違う。1 つの行を作り、その<i>参照</i>を繰り返す。<code>bad</code> の 2 つのスロットは同じリストを指す（図の 2 本の矢印が 1 点で出会う）ので、<code>bad[0][1]</code> を設定すると「両方の行」が変わる。この章の最初のページで見たエイリアスが、またここに現れる。</p>
      <p>格子をループで回すには、ループを入れ子にする。<code>for row in grid:</code> と書き、その中に <code>for x in row:</code> と書く。</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "2 つの行、または 1 つの行の 2 回",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "リスト nums：6 つの要素。それぞれのインデックスは 0 から数えた値（その下）、または負のインデックスで末尾から数えた値（さらにその下）。スライスが取り出す要素は持ち上がり、取り出す順に番号が付く。", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "start と stop は、柵の支柱のように要素と要素の間に置かれる。スライスはその間のすべてを取り出すので、要素は stop − start 個になる。", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "step があるときは、代わりに要素に番号が付く"]] },
};

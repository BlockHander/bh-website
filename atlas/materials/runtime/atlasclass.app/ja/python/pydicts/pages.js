// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "第5章", title: "辞書、集合、ファイル", sub: "キーで探す",
    body: `
      <p class="lede"><b>辞書</b>（<code>dict</code>）は、<b>キーと値の組</b>を保存する。キーを渡すと、値が返ってくる。リストは位置で参照するが、辞書は単語のように、キーになれるものなら何でも使って参照する。</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>単語の数え上げは、代表的な使い方だ。<code>counts.get(w, 0)</code> は <code>w</code> を探し、まだなければ 0 を返す。<code>counts[w] = … + 1</code> は、新しい個数をそのキーに保存する。図では、パスごとに辞書が育っていく。</p>
      ${tbl(['w', "数え終わった counts"], countRows)}
      <p>2 つ目の <code>"the"</code> では、キーがすでにあるので、新しい組を作らずに個数が 2 に増える。辞書のキーは重複しない。</p>
      <p>辞書は、組がいくつあっても、キーを見つけるのにほぼ同じ時間しかかからない。リストの探索は、リストが大きくなるほど遅くなる。次のページでその仕組みを見る。</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "単語を数える",
  },
  {
    kicker: '5.1', title: "ハッシュ", sub: "辞書はどうやってキーを見つけるか",
    body: `
      <p class="lede">辞書は、組を<b>ハッシュテーブル</b>、つまりスロットが並んだ列に保存する。キーを保存したり探したりするとき、Python はキーの<b>ハッシュ</b>（数値）を計算し、それでスロットを選ぶ。だから探し回らずに、まっすぐそこへ行ける。</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>図では ${M.SLOTS} スロットのテーブルと、最も単純な規則「スロット = ハッシュ % ${M.SLOTS}」を使う。小さな整数のハッシュは整数そのものになる（<code>hash(12)</code> は ${h12}、<code>hash(-3)</code> は ${hm3}）。そのため 12 はスロット ${mods[0]} に入る。ところが 20 % ${M.SLOTS} も ${mods[1]} になる。これが<b>衝突</b>である。図は 20 を次の空きスロット ${M.PLACED[1].slot} に移す。続いて 5 は、自分のスロット ${mods[2]} が埋まっているので、${M.PLACED[2].slot} に移る。</p>
      <p><code>colors[${M.LOOK}]</code> を探すときも、同じ道をたどる。ハッシュを求め、スロット ${M.PLACED[2].home} へ行き、そこに別のキーがあるのを見て、次へ進み、${M.LOOK} を見つける。衝突が少なければ、テーブルの大きさに関係なく、1、2 ステップで済む。</p>
      <p>これは単純化した図である。実際の Python のテーブルは、次のスロットではなく、かき混ぜた順序のスロットへ跳ぶ。また 3 分の 2 が埋まると（すべてのキーを再ハッシュして）大きくなるので、衝突はまれなままだ。文字列にもハッシュがあり、文字から計算される。</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "スロットを見つけるキー",
  },
  {
    kicker: '5.2', title: "辞書を使う", sub: "探す、追加する、変更する、削除する",
    body: `
      <p class="lede"><code>d[key]</code> は値を取り出す。<code>d[key] = value</code> は組を追加する。キーがすでにあれば、値を置き換える。<code>del d[key]</code> は組を削除する。</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "ages の結果"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> は Bo の値を変更する。2 つ目の <code>"Bo"</code> を追加するわけではない。角かっこで、ないキーを指定すると <code>KeyError</code> が発生する。最後の行がそうだ。</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> は、エラーの代わりにデフォルト値を返し、<code>get(key)</code> だけなら None を返す。<code>setdefault</code> は、キーがないときだけ組を追加する。<code>key in d</code> が調べるのはキーであって、値ではない。</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "追加、変更、削除された組",
  },
  {
    kicker: '5.3', title: "辞書をループで回す", sub: "キー、値、項目",
    body: `
      <p class="lede">辞書に対する <code>for</code> ループは、キーを順に取り出す。<code>d.values()</code> は値を、<code>d.items()</code> は各組をタプルとして返し、ループがそれをアンパックできる。</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>ループは各組を <code>item</code> と <code>n</code> にアンパックし、残りが 0 になった項目を集める。<code>sum(stock.values())</code> は値を合計し、${outLines(T.items)[0].split(' ').at(-1)} になる。</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>Python 3.7 以降、辞書はキーを追加された順に保つので、“b” が “a” より前に来る。<code>sorted(d)</code> は整列したキーを返す。辞書をループで回している間は、キーを追加したり削除したりしてはいけない。Python が <code>RuntimeError</code> を発生させる。代わりに <code>list(d)</code> でループする。</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "アンパックされた各組",
  },
  {
    kicker: '5.4', title: "セット", sub: "重複なし、順序なしの要素",
    body: `
      <p class="lede"><b>集合</b>は、重複も順序もない要素を保持する。値のない、キーだけの辞書のようなものだ。<code>x in s</code> の判定は、辞書のキーと同じようにハッシュを使うので速い。</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "どちらにもある要素（積集合）"], ["<code>a | b</code>", "どちらかにある要素（和集合）"], ["<code>a - b</code>", "a にあって b にない要素（差集合）"], ["<code>a &lt;= b</code>", "a のすべての要素が b にあれば True（部分集合）"]])}
      <p><code>set([3, 1, 3, 2])</code> は、重複した 3 を落とす。集合には位置がないので、図では各集合を、インデックス番号のない要素の列として描いている。<code>a[0]</code> は <code>TypeError</code> になる。</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>集合は、異なる要素を手早く見つける方法である。“banana” には ${so[0].split(' ')[0]} 種類の文字がある。空の集合は <code>set()</code> と書く。<code>{}</code> は空の辞書だからだ。</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "両方、どちらか、片方だけ",
  },
  {
    kicker: '5.5', title: "キーになれるもの", sub: "ハッシュ可能な値",
    body: `
      <p class="lede">キーは<b>ハッシュ可能</b>でなければならない。ハッシュが変わると、辞書は違うスロットを探してしまうからだ。整数、文字列、それらのタプルのように、変更できない値はハッシュ可能である。リスト、辞書、集合はそうではない。</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>座標のタプルは、格子のマス目を表すキーとして適している。代わりにリストを使うと <code>TypeError</code> が発生する。リストは保存したあとで変更される可能性があり、そうなるとハッシュも変わってしまうからだ。</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>等しい値は等しいハッシュをもつので、キーは、それと等しい値であれば、同じオブジェクトでなくても探せる。値にはそのような決まりはなく、辞書の値はリストを含めて何でもよい。</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "キーとしてのタプル",
  },
  {
    kicker: '5.6', title: "入れ子のデータ", sub: "辞書のリスト",
    body: `
      <p class="lede">実際のデータは入れ子になる。レコードのリストがあり、各レコードは項目の辞書である。外側から内側へ、順にインデックスを指定する。</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> と <code>people[0]</code> は、最初のレコードである同じ辞書を指し、<code>people[0]["name"]</code> はその名前である。ループは各レコードを順に取り出して <code>"born"</code> の値を加え、<code>//</code> は整数の平均値 ${recAvg} を返す。</p>
      <p>図では、${val(T.records, 'people').split('{').length - 1} 個の辞書を指すリストを描き、各辞書がそれぞれの値を指す。これまでと同じフレームと矢印の図を、1 段深くしたものだ。ウェブのデータの多くが使う形式 JSON は、このようなリストや辞書にそのまま対応する（Python の <code>json</code> モジュールが読み書きできる）。</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "レコードのリスト",
  },
  {
    kicker: '5.7', title: "ファイルの読み書き", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> はテキストファイルを開く。ファイルに対する <code>for</code> ループは、改行で終わる行を 1 行ずつ取り出す。<code>with</code> は、ブロックが終わるとき、エラーのあとでも、ファイルを閉じる。</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>ファイル <code>scores.txt</code> には、名前と点数の行が ${M.FILE.length} 行ある。各行から改行を取り除き、コンマで分割してアンパックする。<code>int</code> は、点数のテキストを数値に変える。合計は ${totals.join(', ')} と増えていく。</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>モード <code>"w"</code> は、書き込み用にファイルを開き、中身を置き換える（<code>"a"</code> は末尾に追加する）。<code>write</code> は改行を足さないので、<code>\\n</code> は自分で書く。<code>read()</code> は、ファイル全体を 1 つの文字列として返す。</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>存在しないファイルを開くと <code>FileNotFoundError</code> が発生する（捕まえ方は第 6 章で扱う）。<code>"scores.txt"</code> のような相対的な名前は、プログラムを実行しているフォルダの中から探される。</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "ファイルを 1 行ずつ",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `${M.SLOTS} スロットのハッシュテーブル。キーはスロット hash(key) % ${M.SLOTS} に入る。そこに別のキーがあれば、先へ進む（ここでは次のスロットへ）。キーを探すときも同じ道をたどる。`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` （スロット ${P.home} は使用済み）` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "保存中または探索中のキー。値から計算した数値であるハッシュが、最初に見る場所を決める。", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["の行き先", `slot ${ha(s).P.slot}`]] },
  file: { text: `プログラムが読むファイル。テキスト ${M.FILE.length} 行。開いたファイルに対する for ループは、1 回のパスで 1 行を取り出す。`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};

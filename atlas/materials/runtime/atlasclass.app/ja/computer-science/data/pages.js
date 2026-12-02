// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>位置</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>位の値</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>ビット</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>位の値</th><th>残り</th><th>入るか</th><th>ビット</th><th>引いたあとの残り</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "第2章", title: "データ", sub: "ビット、圧縮、情報",
    body: `
      <p class="lede">コンピュータが持つものは、数も、名前も、写真も、曲も、突き詰めればビットのパターンです。</p>
      <p><b>ビット</b>（<b>2進数字</b>の略）は、0か1のどちらかです。コンピューティングデバイスは、データを<b>デジタル</b>に表します。どんな値でも、最も低いレベルの構成要素はビットです。</p>
      <p>図は2進数で数えます。タイルの1枚が1ビットで、紙の面が0、赤い面が1です。タイルの下には位の値、${M.PV(8).join(', ')}があります。1ずつ増やすたびに、一番右のビットが反転し、1が0に反転するところでは、${M.toBin(7, 8)}（7）が${M.toBin(8, 8)}（8）になるときのように、繰り上がりが1つ左へ伝わります。</p>
      <p>プログラムは、データの値を<b>変数</b>や項目の<b>リスト</b>に入れたり、単独の<b>定数</b>として持ったりして、手続きに入力として渡し、出力として受け取ります。どの形であっても、値はビットとして保存され、プログラムが人間に読める形に変換します。</p>
      <p>この章は、AP Computer Science Principles のビッグアイデア2「データ」で、選択問題の試験の17〜22%を占めます。2進数（2.1）、データ圧縮（2.2）、データからの情報の抽出（2.3）、データを使うプログラム（2.4）を学びます。</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "2進数で数える",
  },
  {
    kicker: '2.1', title: "一つのパターン、いくつもの意味", sub: "ビットをまとめて抽象化にする",
    body: `
      <p class="lede"><b>バイト</b>は8ビットです。バイトだけでは意味を持ちません。意味は、それを読むプログラムが何として扱うかで決まります。</p>
      <p><b>抽象化</b>とは、主要な考え方に注目して複雑さを減らすことです。目の前の問いに関係のない詳細を隠し、関連する有用な詳細をまとめることで、ビットではなく考え方そのものを考えられるようになります。</p>
      <p>ビットはまとめられて、<b>数</b>、<b>文字</b>、<b>色</b>などの抽象化を表します（これらに限りません）。図は1バイト <code>${M.BYTE.bits}</code> を3通りに読みます。</p>
      <table class="data"><tr><th>読み方</th><th>意味</th></tr>
        <tr><td>2進数</td><td>${M.BYTE.v}</td></tr>
        <tr><td>文字（ASCIIとUnicodeのコード${M.BYTE.v}）</td><td>文字${M.BYTE.char}</td></tr>
        <tr><td>画素の明るさ。0（黒）から255（白）</td><td>暗い灰色</td></tr></table>
      <p>このように、<b>同じビット列が、文脈によって異なる種類のデータを表すことがあります</b>。カラー画像では、一般に1画素あたり、赤、緑、青に1つずつ、3つの数を保存します。つまり3バイト、24ビットです。</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "1バイト、3通りの読み方",
  },
  {
    kicker: '2.1', title: "2進数から10進数へ", sub: "位取りは、右から0番として数える",
    body: `
      <p class="lede">2進数や10進数など、基数を使ってデータを表します。<b>10進数</b>（基数10）は0〜9の数字だけを使い、<b>2進数</b>（基数2）は0と1だけを使います。</p>
      <p>10進数と同じように、数字の<b>位置</b>がその値を決めます。数としての値は、数字に、その位置の<b>位の値</b>をかけたものです。位の値は、基数をその位置の数だけ累乗したもので、位置は<b>一番右を0</b>として、左へ1ずつ増えます。10進数では、305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup> です。</p>
      <p>2進数では、各位の価値は、右隣の2倍です。<code>${B.bits}</code> の場合：</p>
      ${b2dTable}
      <p>ビットが1の位の値を足します。${B.terms.join(' + ')} = <b>${B.v}</b>。0のビットは何も足しません。図は左から右へ読み、1が出るたびに、その位の値が合計に落ちます。</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `10進数での${B.bits}`,
  },
  {
    kicker: '2.1', title: "10進数から2進数へ", sub: "入る中で最大の位の値をとる",
    body: `
      <p class="lede">正の整数を2進数で書くには、最大の位の値から順に見ていきます。残りに位の値が入るなら、1と書いてそれを引き、入らないなら0と書きます。</p>
      <p>8ビットで${D.v}を表すと：</p>
      ${d2bTable}
      <p>つまり、${D.v} = <code>${D.bits}</code>：${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}。先頭の0は何も変えないので、<code>${D.bits}</code> と <code>${D.bits.replace(/^0+/, '')}</code> は同じ数です。</p>
      <p>もう一つの方法：2で割ることをくり返し、剰余を最後から最初に向かって読みます。${D.div.map(d => `${d.n} ÷ 2 = ${d.q} あまり ${d.r}`).join('; ')}。下から上へ読むと、<code>${D.div.map(d => d.r).reverse().join('')}</code> です。</p>
      <p>図の青い棒は${D.v}の残りです。1のたびに、その位の値が棒から切り離され、タイルが赤くなります。</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `2進数での${D.v}`,
  },
  {
    kicker: '2.1', title: "nビットで2ⁿ個の値", sub: "2進数の比較",
    body: `
      <p class="lede">1ビットには2通りのパターンがあります。ビットが1つ増えるごとに、数は倍になります。それまでのパターンの前に0をつけたものと、1をつけたものです。したがって、<b><i>n</i>ビットには2<sup><i>n</i></sup>通りのパターンがあります</b>。</p>
      <p>図はそれを組み立てます：${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 ビット, ${M.VALUES(1)}`).join('; ')}。1バイトには2<sup>8</sup> = ${M.VALUES(8)}通りのパターンがあり、0から${M.VALUES(8) - 1}までの整数を表せます。<i>n</i>ビットで表せる最大の数は、すべてが1のときの 2<sup><i>n</i></sup> − 1 です。</p>
      <p>${N26}個の文字にそれぞれ別のパターンを与えるには、何ビット必要でしょうか。2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)}では足りません。2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))}なら足ります。答えは<b>${M.bitsFor(N26)}ビット</b>です。</p>
      <p><b>比較と順序づけ。</b>2つの数に同じビット数を与え（先頭に0をつけてそろえ）、左から見ていきます。最初に異なる位置で決まります。そこが1の数のほうが大きいのです。その位の価値1つが、右にあるすべての位の価値を合わせたものより大きいからです（2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1）。</p>
      <p><code>${M.CMP.a}</code> と <code>${M.CMP.b}</code> は、位置${cmpPos}の${2 ** cmpPos}の位で初めて異なり、最初の数がそこで1です。そのあとのビットが何であっても、${CA} &gt; ${CB} です。</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "ビットが1つ増えるごとに、パターンは倍になる",
  },
  {
    kicker: '2.1', title: "固定されたビット数の限界", sub: "オーバーフローと丸め誤差",
    body: `
      <p class="lede">多くのプログラミング言語では、整数は決まったビット数で表されます。そのため、整数の値の範囲とその計算には限界があり、<b>オーバーフロー</b>などのエラーが起こることがあります。</p>
      <p>図のカウンタ（仮想のもの）は${M.REG.bits}ビットで、0から${M.REG.max}までを保持します。${M.REG.max}（<code>${M.toBin(M.REG.max, 4)}</code>）に1を足すには5番目のビットが必要です。繰り上がりの行き場がなく、カウンタは0を示します。これがオーバーフローです。</p>
      <p>ほかの言語は、整数の大きさがコンピュータのメモリの大きさだけで制限される抽象化を提供しています。<b>試験の参照シートにある言語は、その一つです</b>。その整数はオーバーフローしません。</p>
      <p>実数（小数部分のある数）も決まったビット数で保存されるので、範囲とその計算に限界があり、<b>丸め誤差</b>などのエラーが起こることがあります。<b>実数には、近似値としてしか保存されないものがあります</b>。小数部が${M.FRAC.bits}ビット（図は仮想のもの）だと、1/${2 ** M.FRAC.bits} = ${M.FRAC.q}の倍数しか存在せず、${M.TENTH.x}は${M.TENTH.st}として保存され、${M.TENTH.err.toFixed(3)}だけずれます。</p>
      <p>実際の言語はもっと多くのビットを使うので、誤差ははるかに小さくなりますが、なくなりはしません。多くの言語で、<code>0.1 + 0.2</code> は <code>${M.POINT3}</code> になります。実数の範囲の具体的な限界は、このコースと試験の範囲外です。</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "オーバーフローと丸め誤差",
  },
  {
    kicker: '2.1', title: "標本化されるアナログデータ", sub: "デジタルによる近似",
    body: `
      <p class="lede"><b>アナログデータ</b>は、時間とともに、とびとびではなくなめらかに値が変わるデータです。音楽の高さと音量、絵画の色、レース中の短距離走者の位置などがそうです。</p>
      <p>コンピュータが保存するのはビットなので、アナログデータは近似することしかできません。現実世界のアナログデータをデジタルデータで近似することは、<b>抽象化</b>の一例です。</p>
      <p>アナログデータは、<b>標本化</b>によってデジタルで近い値に近似できます。標本化とは、アナログ信号の値を一定の間隔で測ることで、測った値を<b>標本</b>と呼びます。各標本を測定して、それを保存するのに必要なビットを正確に求めます。</p>
      <p>図は、同じなめらかな信号を2回標本化します。まず${PA.n}個の標本を、それぞれ${PA.levels}段階（${PA.b}ビット）のどれかに丸めます。${PA.n} × ${PA.b} = ${PA.total}ビットで、粗い階段になります。次に${PB.levels}段階（${PB.b}ビット）で${PB.n}個の標本をとります。${PB.n} × ${PB.b} = ${PB.total}ビットで、階段は曲線により近づきます（信号との平均の距離は${pc(1 - PB.err / PA.err)}小さくなります）。</p>
      <p>標本が多く、1標本あたりのビットが多いほど、近似は正確になりますが、保存や送信に必要なビットも増えます。標本をどれだけ増やしても、正確にはなりません。</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "なめらかな信号の標本化",
  },
  {
    kicker: '2.2', title: "可逆圧縮", sub: "小さくなり、正確に元に戻る",
    body: `
      <p class="lede"><b>データ圧縮</b>は、送信または保存するデータの大きさ（ビット数）を減らせます。<b>可逆</b>アルゴリズムは、多くの場合、元のデータを完全に復元できることを保証しながら大きさを減らせます。</p>
      <p>図の列には${R.before}個の画素があり、1つが1バイトなので${R.before}バイトです（仮想のもの）。<b>ランレングス符号化</b>は、同じ色の連なりを、個数と色で保存します。<code>${R.code}</code>、${R.runs.length}個の連なり × 2バイト = ${R.after}バイトです。</p>
      <p>復号すると${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}になり、元の列と画素ごとに完全に一致します。何も失われていないので、<b>ビット数が少ないことが、情報が少ないことを意味するとは限りません</b>。</p>
      <p>どれだけ小さくなるかは、元のデータの<b>冗長性の大きさ</b>と、使う<b>圧縮アルゴリズム</b>の両方で決まります。長い連なりはよく圧縮できます。1画素ごとに色が入れ替わる列（<code>${R.alt.slice(0, 6)}…</code>）には、長さ1の連なりが${R.alt.length}個あります。符号化すると${R.altAfter}バイトになり、元の${R.alt.length}バイトより大きくなります。</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "ランレングス符号化",
  },
  {
    kicker: '2.2', title: "非可逆圧縮", sub: "さらに小さいが、近似でしかない",
    body: `
      <p class="lede"><b>非可逆</b>アルゴリズムは、保存または送信するビット数を大きく減らせますが、復元できるのは元のデータの<b>近似</b>だけです。</p>
      <p>図の${L.v.length}個の画素（仮想の明るさで、1つが1バイト）は、2つ組ごとの平均だけを残します。${L.kept.length}バイト、つまり半分の大きさです。復号すると、各画素に2つ組の平均が入ります。${L.v.length}個のうち${L.changed}個が元と違う値で返り、差は最大${L.maxErr}です。灰色の影が元の値で、${L.kept.length}バイトのどこにも、それを取り戻す手がかりはありません。${L.v[0]}と${L.v[1]}の組も、${L.kept[0]}と${L.kept[0]}の組も、平均は${L.kept[0]}です。</p>
      <p>非可逆アルゴリズムは、多くの場合、可逆のものより<b>多く</b>ビット数を減らせます。どちらを選ぶかは状況で決まります。</p>
      <table class="data"><tr><th>最も大切なこと</th><th>ふつう選ぶもの</th></tr>
        <tr><td>品質、または元を正確に復元できること（プログラムのファイル、テキスト文書）</td><td>可逆</td></tr>
        <tr><td>データの大きさや送信時間を最小にすること（遅い回線での動画のストリーミング）</td><td>非可逆</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "画素を2つずつ平均する",
  },
  {
    kicker: '2.3', title: "データから情報へ", sub: "パターンと、それが証明しないこと",
    body: `
      <p class="lede"><b>情報</b>とは、データから取り出された事実とパターンの集まりです。データを使うと、傾向を見つけ、関連づけ、問題に取り組むことができます。</p>
      <p>図は、ビーチの町の仮想の${C.n}日分について、アイスクリームの売上と日焼けの件数を並べてプロットしたものです。一方が増えるともう一方も増えます。強い<b>相関</b>です（相関係数 <i>r</i> = ${C.r.toFixed(2)}。1なら完全な直線です）。</p>
      <p>アイスクリームが日焼けの原因なのではありません。日を気温で色分けすると、理由がわかります。${C.hotN}日の暑い日（赤、${C.hot} °C以上）には、アイスクリームもよく売れ、日差しも強いのです。<b>データに見つかった相関は、因果関係があることを必ずしも意味しません</b>。関係の正確な性質を知るには、さらに調べる必要があります。</p>
      <p>ここでは、売上の記録だけではそれがわかりませんでした。多くの場合、一つの情報源には結論を出すために必要なデータがそろっておらず、複数の情報源（売上、診療所の受診、気象の記録）のデータを<b>組み合わせる</b>必要があります。</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "相関はあるが、因果ではない",
  },
  {
    kicker: '2.3', title: "メタデータ", sub: "データについてのデータ",
    body: `
      <p class="lede"><b>メタデータ</b>は、データについてのデータです。写真がデータで、そのメタデータには、作成日、ファイルサイズ、大きさ、タグなどがあります。</p>
      <p><b>メタデータを変更したり削除したりしても、元のデータは変わりません。</b>図ではタグ「夕焼け」を削除しますが、${Mt.w * Mt.h}個の画素は一つも変わりません。</p>
      <p>メタデータは、情報を<b>探し、整理し、管理する</b>ために使われます。写真ライブラリは、画素を一つも見なくても、${Mt.date}に撮ったすべての写真や、「ビーチ」のタグがついたすべての写真を一覧にできます。メタデータは、追加の情報を与えることでデータをより効果的に使えるようにし、データを構造化して整理できるようにします。</p>
      <p>試験では、集められたデータとメタデータが場面として示され、何がわかるかが問われます。各項目が何を記録しているかを考えましょう。日付とタグだけのライブラリは、「6月に撮った写真は何枚か」には答えられますが、「この写真はどこで撮ったか」には答えられません。場所を記録した項目がないからです。</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "写真とそのメタデータ",
  },
  {
    kicker: '2.3', title: "データのクレンジング", sub: "意味を変えずに、そろえる",
    body: `
      <p class="lede">データセットには、大きさによらず課題があります。データを<b>整える（クレンジング）</b>必要があること、<b>不完全な</b>データ、<b>無効な</b>データ、そして複数のデータ源を<b>組み合わせる</b>必要があることです。データを処理できるかどうかは、利用者とその道具の能力で決まります。</p>
      <p>データの集め方によっては、そろっていないことがあります。ユーザーが自由入力欄に入力すると、略し方、つづり、大文字小文字の使い方が人によってばらばらになります。図の登録フォーム（仮想のもの）には、${Cl.after}都市について${Cl.before}通りの表記があります。</p>
      <p><b>クレンジング</b>は、同じ意味の略語、つづり、大文字小文字をすべて同じ語に置き換えて、意味を変えずにデータをそろえます。${Cl.changed}個の項目が書き換えられ、${Cl.before}通りの表記が${Cl.after}になります。これで、都市ごとの登録数を数えるプログラムが、正しく数えられます。</p>
      <p>クレンジングでは、欠けているものを作り出せません。ある行には年齢がなく（不完全）、ある行には${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]}とあります（無効）。これらには印をつけ、確認するか、分析から外します。推測はしません。</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "自由入力欄のフォームを整える",
  },
  {
    kicker: '2.3', title: "バイアスと規模", sub: "多いデータが、よいデータとは限らない",
    body: `
      <p class="lede"><b>バイアス</b>の問題は、集めるデータの種類や出どころによって生じることがよくあります。<b>バイアスは、ただデータを多く集めるだけでは取り除けません。</b></p>
      <p>図の世論調査（仮想のもの）は、集団の左側にしか届きません。たとえば、一つのウェブサイトの読者です。集団全体では${pc(Bi.pop)}が赤の意見です。${half}件の回答のあとでは調査は${pc(M.biasShare(half))}と示し、${Bi.max}件のあとでは${pc(M.biasShare(Bi.max))}と示します。回答が2倍になっても、間違った姿は同じです。すべての回答が、同じ偏った出どころから来ているからです。</p>
      <p>それでも大きさは重要です。データセットの大きさは、そこから取り出せる情報の量に影響します。しかし、<b>大きなデータセットは、1台のコンピュータでは処理しにくく</b>、<b>並列システム</b>、つまりデータの各部分を同時に処理する多くのプロセッサが必要になることがあります。</p>
      <p>データセットを扱うときは、システムの<b>スケーラビリティ</b>が重要な検討事項です。システムの計算能力が、データセットをどのように処理し、保存できるかに影響するからです。</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "一部にしか届かない世論調査",
  },
  {
    kicker: '2.4', title: "フィルタリングと変換", sub: "リストを処理するプログラム",
    body: `
      <p class="lede">プログラムを使うと、データを処理して情報を得られます。<b>検索ツール</b>は情報を効率よく見つけるのに役立ち、<b>データのフィルタリングシステム</b>は、情報を見つけてデータのパターンを見分けるための重要な道具です。</p>
      <p><b>フィルタリング</b>は、条件を満たす要素だけを残します。たとえば、リストから正の数だけを残す、吹奏楽に登録した生徒だけを残す、といったことです。</p>
      ${code(M.FILTER_CODE)}
      <p>図はそれを実行し、実行中の行を赤で示します。<code>n</code> が1つずつ調べられ、<code>n &gt; 0</code> を満たすものだけが追加されます。<code>positives</code> は最終的に${list(F.out)}になります。<code>0 &gt; 0</code> は false なので、0は残りません。</p>
      <p><b>変換</b>は、すべての要素を変えます。たとえば、リストのすべての要素を2倍にする、すべての生徒の記録に保護者のメールアドレスを加える、といったことです。最初に <code>doubled ← []</code> としておくと：</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code> は最終的に${list(F.doubled)}になります。データを変換したり加工したりすることで洞察が得られ、プログラムでデータを<b>変換すると、パターンが現れる</b>ことがあります。プログラマは、プログラムでデータをフィルタリングしたり、整えたりもします。</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "リストのフィルタリング",
  },
  {
    kicker: '2.4', title: "組み合わせと可視化", sub: "多くの値から一つの数へ、そしてグラフ",
    body: `
      <p class="lede">データを<b>組み合わせたり比べたり</b>すると、多くの値が一つの答えにまとまります。数のリストを合計する、GPAが最も高い生徒を見つける、といったことです。<b>可視化</b>は、データセットをグラフや図などの視覚的な表現で示します。</p>
      <p>あるクラブが${Ch.weeks.length}週間の登録数を記録します（仮想のもの）：<code>signups ← ${list(Ch.weeks)}</code>。</p>
      ${code(M.CHART_CODE)}
      <p>表示されるのは <code>${Ch.total} ${Ch.most}</code> です。${Ch.weeks.length}週間で合計${Ch.total}人が登録し、最も多い週は${Ch.most}人でした。<code>most</code> は0ではなく、最初の値 <code>signups[1]</code> から始まるので、すべての値が負でも正しく動きます。実行されるにつれて、図は各週を棒として描きます。データが読み込まれるにつれて、グラフができあがります。</p>
      <p>表、図、文章などの視覚的な道具を使うと、データから得た洞察や知識を伝えられます。<b>表計算ソフト</b>などのプログラムは、情報を効率よく整理し、傾向を見つけるのに役立ちます。</p>
      <p>プログラムは、<b>反復的で対話的</b>に使われます。グラフを見て、新しい問いを立て、またフィルタリングや変換をします。データ源を組み合わせること、データの<b>クラスタリング</b>（似たものをグループにすること）、データの<b>分類</b>（項目をカテゴリに振り分けること）は、プログラムを使ってデータから洞察や知識を得ることの一部です。</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "合計、最大値、そしてグラフ",
  },
];

export const PLATES = {
  rail: { text: "2進数では、各位の価値は右隣の2倍です。右端の 2<sup>0</sup> = 1 から、バイトの左端の 2<sup>7</sup> = 128 までです。", facts: () => [['places', M.PV(8).join(', ')], ["全ビットの合計", M.VALUES(8) - 1]] },
  tiles: { text: "ビットが並んでいて、これが1バイトです。数え上げると、一番右のビットは1ステップごとに反転します。1が0になるときは次の位に繰り上がるので、繰り上がりは左へ伝わっていきます。", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["反転したビット", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "10進数の値は、ビットが1である位の値の合計です。同じデータを、人が読めるように変換したものです。", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "ビットが並んでいます。このパターンだけでは、数なのか、文字なのか、色なのかはわかりません。読むプログラムが決めます。", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "2進数の位取りで読むと、このバイトは整数です。", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "文字コードは、各文字に数を割り当てます。ASCIIと、それを拡張したUnicodeでは、大文字のAのコードは65です。", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "0（黒）から255（白）の明るさとして読むと、このバイトは灰色の画素1つです。カラーの画素では、ふつう3バイトを使います。赤、緑、青です。", facts: () => [['brightness', `255のうち${M.BYTE.v}`]] },
  b2dbits: { text: "変換する2進数。位置は右から0番として数えます。", facts: () => [['bits', B.bits], ["1のビット", B.terms.length]] },
  reader: { text: "一度に一つの位置を見ます。ビットに位の値をかけます。0は何も加えません。", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["位の値", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "10進数の値：1のビットの位の値を足したもの。", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["ここまでの合計", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "書いているビット。最大の位の値から順に。", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["ここまでに書いたもの", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "まだ書いていない残り。入る位の値があるたびにそれを引き、0になれば、残りのビットはすべて0です。", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["最初の値", D.v]]; } },
  patterns: { text: "1、2、3、4ビットのすべてのパターン。各列は、前の列を2回くり返したもので、前に0をつけたものと1をつけたものです。そのため、数は倍になります。", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 ビット", `${M.VALUES(n)} patterns`]) },
  reg: { text: `${M.REG.bits}ビットに固定された仮想のカウンタ：値は0から${M.REG.max}まで。それ以上は表せません。`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} には5番目のビットが必要です。それはないので、繰り上がりは失われ、カウンタは0を示します。これがオーバーフローです。`, facts: () => [[`${M.REG.max} + 1 に必要なもの`, `${M.toBin(M.REG.max + 1, 5)}（5ビット）`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `小数部が${M.FRAC.bits}ビットだと、保存できるのは${M.FRAC.q}の倍数だけです（目盛りの印）。`, facts: () => [['step', M.FRAC.q], ["0から1までの値", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "保存したかった実数。", facts: s => [["真の値", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "ビットが保持できる最も近い値。そのすき間が丸め誤差です。", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["丸め誤差", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "アナログ信号：値がなめらかに変わり、段差がありません。", facts: () => [['kind', 'analog']] },
  samples: { text: "標本：信号を一定の間隔で測り、それぞれをビットで表せる最も近い段階に丸めたもの。階段がデジタルによる近似です。", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["1標本あたりのビット数", P.b], ['levels', P.levels], ["ビット数の合計", P.total]]; } },
  scanner: { text: "標本化は、一定の間隔ごとに1回ずつ測定します。", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `信号の1/${P.n}`]]; } },
  row: { text: `${R.before}個の画素、1つが1バイト（仮想のもの）。同じ色の長い連なりは冗長性で、圧縮で取り除けます。`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "各連なりを、個数と色で保存します。復号は、各色を個数の回数だけくり返します。元の列と完全に同じです。", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "1列の画素。棒の高さは画素の明るさです。", facts: () => [['pixels', L.v.length]] },
  orig: { text: "元の明るさ。比べるための灰色の影としてだけ残してあります。圧縮したデータには、もう含まれていません。", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "2つ組ごとに平均を1つ保存します。復号すると、組の両方の画素に平均が入ります。", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["変化した画素", L.changed], ["最大の変化", L.maxErr]] },
  points: { text: `仮想の${C.n}日分。赤の日は${C.hot} °C以上、青の日はそれより涼しい日です。`, facts: s => [["表示した日数", M.corrAt(M.U(s, 'corr')).k], ["暑い日", C.hotN]] },
  trend: { text: "傾向：アイスクリームが多いほど、日焼けも多い。相関であって原因ではありません。暑さが両方を引き起こしています。", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "元のデータ：写真の画素。", facts: () => [['pixels', Mt.w * Mt.h], ["画素データ", `${Mt.bytes}バイト（1画素あたり3バイト）`]] },
  tag: { text: "写真についてのデータ：名前、日付、大きさ、タグ。これを編集したり削除したりしても、画素は変わりません。", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["変化した画素", 0]] },
  table: { text: "自由入力欄に入力された項目。同じ都市が、いくつもの書き方で、つづられ、略され、大文字小文字を変えて書かれています。", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["整えた行", `${n} of ${Cl.rows.length}`], ["整える前の表記", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "欠けた値（不完全）と、あり得ない値（無効）。クレンジングでは印をつけるだけで、値をでっち上げることはしません。", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `年齢「${r[1]}」：${Cl.flag(r)}`]) },
  sweep: { text: "クレンジングは、同じ意味の表記をそれぞれ一つの標準の語に置き換えます。意味は変わりません。", facts: () => [["書き換えた項目", Cl.changed]] },
  pop: { text: "集団全体（仮想のもの）。点は一人ひとりで、赤と青は2つの意見です。", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "調査が届く相手はこの人たちだけです。そのうち何人が答えても、標本は同じ出どころから来るので、バイアスは残ります。", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["回答のうち赤", n ? pc(M.biasShare(n)) : '—'], ["集団のうち赤", pc(Bi.pop)]]; } },
  data: { text: "フィルタリングされるリスト。FOR EACH は項目を最初から最後まで順に見ていきます。", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "結果：n > 0 が true だった項目だけが、元の順序のまま残ります。", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "ループ変数：data の項目を順に、その値のコピーとして受け取ります。", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "グラフ：1週間につき棒1本。プログラムが値を読むたびに描かれます。", facts: s => [["描いた週", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "これまでに見た最大の値。新しい値が来るたびにこれと比べ、大きければ置き換えます。", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total はすべての値を足し、most は最大のものを保ちます。多くの値を一つにまとめる2つの方法です。", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};

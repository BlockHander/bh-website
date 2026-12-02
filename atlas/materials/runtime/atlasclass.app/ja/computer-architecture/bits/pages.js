// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: "第1章", title: "ビットと数", sub: "スイッチでできた機械は数をどう保持するか",
    body: `
      <p class="lede">コンピュータの中にはスイッチしかなく、どのスイッチもオンかオフのどちらかです。曲から表計算ファイルまで、コンピュータが記憶するものはすべて、この2つの状態で書かれています。</p>
      <p>1つのスイッチが1つの<b>ビット</b>、つまり0か1を保持します。8ビットで1<b>バイト</b>になり、1バイトには2${sup(M.N)} = ${M.SPAN}通りのパターンがあります。図にあるのは、そのうちの1つ、${c(M.bin(M.BYTE))}です。</p>
      <p>これは何を意味するのでしょうか。ビットだけでは分かりません。符号なし整数として読むと${M.BYTE}です。文字として読むと、ASCIIでは${M.BYTE}は文字${c(`'${M.BYTE_CHAR}'`)}に対応します。人が読みやすく書くと${c(M.hex(M.BYTE))}です。意味はビットではなく、そのビットを使う命令が決めます。</p>
      <p>この章では、数を保持するパターンを扱います。正の整数、負の整数、そして小数です。どの形式でもビット数は決まっていて、その限界が驚きのもとになります。たとえば、和が一周して戻ること、正の数が負になること、小数を正確には保存できないことです。</p>`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "1バイト、3通りの読み方",
  },
  {
    kicker: '1.1', title: "2進数の位取り", sub: "各桁は右隣の桁の2倍の値",
    body: `
      <p class="lede">10進数の桁の値は1、10、100です。2進数の桁の値は1、2、4、8、…と続き、どの桁も右隣の桁の2倍です。</p>
      <p>8ビットの数では、桁の値は${M.WEIGHTS.join(', ')}です。いちばん左が<b>最上位ビット</b>、いちばん右が<b>最下位ビット</b>です。値は、ビットが1の桁の重みの和です。</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>図はビットを左から右へ読み、各桁の重みを合計に足していきます。</p>
      <p><b>10進数から2進数へ。</b>2で割ることを繰り返します。余りを最後から最初へ読むと、それがビットです。</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>下から上へ読むと${c(M.DIVS.map(d => d[2]).reverse().join(''))}です。<i>n</i>ビットで表せる符号なしの最大値は2${sup('n')} − 1です。8ビットなら${M.SPAN - 1}、16ビットなら${big(2 ** 16 - 1)}、32ビットなら${big(2 ** 32 - 1)}です。</p>`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "重みを足し合わせる",
  },
  {
    kicker: '1.2', title: "16進数", sub: "4ビットで1桁",
    body: `
      <p class="lede">長いビット列は読みにくく、書き写しを間違えやすくなります。16進数（基数16）なら、4ビットずつまとめて書けます。</p>
      <p>4ビット（<b>ニブル</b>）には16通りのパターンがあり、これはちょうど16個の16進数の桁に当たります。0～9と、10～15を表すA、B、C、D、E、Fです。つまり16進数の1桁が1ニブルを表し、1バイトはいつも16進数の2桁になります。</p>
      <p>${c(M.bin(M.PLACE))}を${c(M.bitsOf(M.NIBBLES[0], 4).join(''))}と${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}に分けます。${M.NIBBLES[0]}は${c(M.HEX_DIGIT(M.NIBBLES[0]))}、${M.NIBBLES[1]}は${c(M.HEX_DIGIT(M.NIBBLES[1]))}なので、このバイトは${c(M.hex(M.PLACE))}です。確かめ：${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}。</p>
      <p>接頭辞${c('0x')}は、C、Java、Python、アセンブリ言語で16進数であることを示します。16進数は、ビットを人に見せる場面でよく出てきます。メモリアドレス（${c('0x7FFC0010')}）、機械語の命令、そしてWebの色です。#3D63A8は3バイトで、赤が${M.RGB[0]}、緑が${M.RGB[1]}、青が${M.RGB[2]}です。</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "2桁の16進数で表したバイト",
  },
  {
    kicker: '1.3', title: "2進数の加算", sub: "桁上げは左へ伝わる",
    body: `
      <p class="lede">2進数の加算は、学校で習った筆算の足し算を、数字を2つだけにしたものです。</p>
      <p>各桁で、2つのビットと下の桁からの桁上げを足します。場合は4つです。</p>
      ${tbl(["その桁の和", 'write', "桁上げ"], [['0', '0', '0'], ['1', '1', '0'], ["2（2進数で10）", '0', '1'], ["3（2進数で11）", '1', '1']])}
      <p>図は${A.a}と${A.b}を、右の桁から1桁ずつ足します。桁上げ（赤）は、1ステップごとに1桁ずつ左へ動きます。</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>ハードウェアの加算は、これですべてです。第2章では、これを論理ゲートで組み立てます。1桁につき小さな回路を1つ、つまり<b>全加算器</b>を使い、桁上げを次の桁につなぎます。桁上げはすべての桁を伝わることがあるので、幅の広い加算器は結果が落ち着くまでに時間がかかります。これは、プロセッサをどれだけ速く動かせるかに関わってきます。</p>`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "桁上げつきの加算",
  },
  {
    kicker: '1.4', title: "符号なしオーバーフロー", sub: "255を過ぎると、数え方は0に戻る",
    body: `
      <p class="lede">レジスタが保持できるビット数は決まっています。和にもう1ビット必要になると、そのビットは行き場がありません。</p>
      <p>8ビットのパターンをすべて輪に並べると、0が上にあり、時計回りに${M.SPAN - 1}まで数えます。足すと時計回りに進みます。${M.SPAN - 1}を過ぎると、次はまた0です。車の走行距離計と同じです。</p>
      <p>${W.a} + ${W.b} = ${W.true}には9ビット（${c(W.true.toString(2))}）が必要です。レジスタは下位8ビットだけを残すので、${c(M.bin(W.kept))} = <b>${W.kept}</b>になります。失われたビットが<b>キャリーアウト</b>（最上位からの桁上げ）です。</p>
      <p>一般に、<i>n</i>ビットの和は、本当の和を<b>2${sup('n')}で割った余り</b>です。ここでは${W.true} − ${M.SPAN} = ${W.kept}です。符号なしオーバーフローが起きたのは、最上位ビットからキャリーアウトがあるときだけです。</p>
      <p>CとC++は、符号なしの演算がちょうどこのように一周して戻ると定めています。フラグを持つプロセッサ（x86とArmは持ち、RISC-Vは比較命令に任せます）では、ハードウェアが<b>キャリーフラグ</b>で知らせます。回路にとってオーバーフローはエラーではありません。幅が決まっているということは、そういうことなのです。</p>`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "符号なしの輪",
  },
  {
    kicker: '1.5', title: "2の補数", sub: "同じ輪の上の負の数",
    body: `
      <p class="lede">負の数を保持するために、現代のプロセッサはすべて<b>2の補数</b>を使います。同じ輪を使い、その左半分を負の数として読みます。</p>
      <p>0から反時計回りに進むと、数が減っていきます。${c('0000 0000')}から1つ戻ると${c('1111 1111')}なので、このパターンは−1を表します。${c('1000 0000')}から${c('1111 1111')}までのパターンは、−128から−1です。8ビットの符号つきの数は<b>${minus(M.RANGE[0])}から${M.RANGE[1]}</b>までです。<i>n</i>ビットなら、−2${sup('n−1')}から2${sup('n−1')} − 1までです。</p>
      <p>ここから2つのことが言えます。1つは、最上位ビットが1になるのは数が負のときだけなので、<b>符号ビット</b>として使えることです。もう1つは、最上位の桁の値が128ではなく−128になることです。${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}。</p>
      <p><b>符号を反転するには</b>、すべてのビットを反転して1を足します。</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["1を足す", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>なぜうまくいくのか。ある数とその反転を足すと、すべてのビットが1になり、これは−1です。だから反転は−<i>x</i> − 1で、1を足すと−<i>x</i>になります。うれしい点は、加算器を変える必要がないことです。符号なしの加算も符号つきの加算も、同じ回路です。違うのは読み方だけです。</p>`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "42の符号を反転する",
  },
  {
    kicker: '1.6', title: "符号つきオーバーフロー", sub: "正の数どうしの和が負になるとき",
    body: `
      <p class="lede">符号つきの輪で危ないのは、上の端ではなく下の端、${M.RANGE[1]}と${minus(M.RANGE[0])}のあいだです。</p>
      <p>${O.a} + ${O.b} = ${O.true}は${M.RANGE[1]}を超えます。加算器は${c(M.bin(O.kept))}を出します。符号なしの${O.kept}と同じビットですが、符号つきで読むと<b>${minus(O.read)}</b>です。2つの正の数から負の数ができてしまいました。</p>
      <p>規則はこうです。<b>符号つきオーバーフローが起きるのは、2つのオペランドの符号が同じで、結果の符号がそれと違うときだけです。</b>正の数と負の数を足してオーバーフローすることはありません。結果は2つの数のあいだにあるからです。輪の上を、−1から0へと越えるのは問題ありません。${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read}は、キャリーアウトがありますが、オーバーフローではありません。</p>
      ${tbl(['sum', "桁上げ", "符号つきオーバーフロー"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>つまり、キャリーアウトは符号なしオーバーフローの合図で、符号の規則は符号つきオーバーフローの合図です。この2つは別のできごとです。Cでは、符号つきオーバーフローは未定義動作で、これが原因の実際のバグも起きています。型の最大値を超えて増え続けるカウンタが、負になってしまうのです。</p>`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "オーバーフローの線を越える",
  },
  {
    kicker: '1.7', title: "シフト", sub: "2の累乗をかける、2の累乗で割る",
    body: `
      <p class="lede">すべてのビットを1桁左へ動かすと、数は2倍になります。10進数で末尾に0を付けると10倍になるのと同じです。</p>
      <p><i>k</i>だけの<b>左シフト</b>（${c('<<')}）は、ビットを<i>k</i>桁左へ動かし、右側に0を入れて、2${sup('k')}をかけます。${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out}で、これは${M.SHL.x} × ${2 ** M.SHL.k}です。左の端からはみ出したビットは失われるので、これもオーバーフローすることがあります。</p>
      <p><b>右シフト</b>には2種類あります。左側に何を入れるかが違うからです。</p>
      <ul><li><b>論理シフト</b>は0を入れます。符号なしの数に向いています。${c(M.bin(M.SRL.x))}は${c(M.bin(M.SRL.out))} = ${M.SRL.out}になります。</li>
      <li><b>算術シフト</b>は符号ビットをコピーします。符号つきの数に向いています。同じ${c(M.bin(M.SRA.x))}（−${M.NEG}）は${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}になります。</li></ul>
      <p><i>k</i>だけの算術右シフトは2${sup('k')}で割り、−∞の方向へ丸めます。−7 ${c('>>')} 1は−3ではなく−4です。RISC-Vには両方あります。${c('srl')}と${c('sra')}です。</p>
      <p>コンパイラは、定数をかける乗算をシフトと加算に置き換えます。シフトは安い演算1つで済むからです。<i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1)。</p>`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "左へ、右へシフトする",
  },
  {
    kicker: '1.8', title: "浮動小数点数", sub: "IEEE 754：2進数の科学的記数法",
    body: `
      <p class="lede">小数や、とても大きい数、とても小さい数のために、プロセッサは2進数の科学的記数法を使います。これは<b>IEEE 754</b>として標準化されています。</p>
      <p>数は±1.<i>f</i> × 2${sup('e')}の形で書かれ、32ビットの<b>単精度</b>浮動小数点数は3つのフィールドを保持します。</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0は正、1は負"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias}（バイアス）。こうすると、負の指数に符号が要りません`], ['fraction', M.F.frac, "2進小数点より後ろのビット。先頭の1は省略されています"]])}
      <p><b>${minus(M.FLT)}の符号化。</b>2進数では6.25は${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}です。したがって次のとおりです。</p>
      <ul><li>符号は${M.FLT_S}（負）。</li><li>指数部は${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))}。</li><li>仮数部は${c('1001')}のあとに0が19個続きます。</li></ul>
      <p>32ビットすべてでは${c(M.hex(M.FLT_BITS, 8))}です。復号は逆に進みます。(−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}。</p>
      <p>指数部がすべて0のパターンとすべて1のパターンは、特別な用途に取ってあります。すべて0は、ゼロとごく小さい<b>非正規化数</b>のため、すべて1は、±無限大とNaN（「数ではない」。0 ÷ 0の結果）のためです。64ビットの<b>倍精度</b>には、11ビットの指数部（バイアス1023）と52ビットの仮数部があります。</p>`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "32ビット浮動小数点数としての−6.25",
  },
  {
    kicker: '1.9', title: "丸めと精度", sub: "浮動小数点数どうしの間隔は広がっていく",
    body: `
      <p class="lede">浮動小数点数の仮数部のビット数は決まっているので、ある2の累乗から次の2の累乗までのあいだに保持できる値の個数も決まっていて、等間隔に並びます。</p>
      <p>図は、仮数部が${M.TOY.frac}ビットのおもちゃの浮動小数点数を示します。2${sup('e')}から2${sup('e+1')}までの各区間に値が${2 ** M.TOY.frac}個あります。1から2のあいだでは${M.GAP(0)}ずつ、8から16のあいだでは${M.GAP(3)}ずつ離れています。間隔は2の累乗ごとに2倍になるので、<b>相対的な</b>精度は変わりません。表したい値が2つの値のあいだに入るときは、近いほうに丸められます。</p>
      <p>単精度の浮動小数点数は仮数部が23ビットなので、有効ビットは24ビットです。2${sup(24)} = ${big(M.BIG)}を過ぎると間隔は2になり、${big(M.BIG + 1)}は${big(M.BIG_NEXT)}として保存されます。これは10進数でおよそ7桁の精度です。倍精度ではおよそ16桁です。</p>
      <p><b>小数は正確ではありません。</b>2進数の0.1は、10進数の1/3のように、永遠に繰り返します（${c('0.000110011001…')}）。浮動小数点数は、表せるいちばん近い値を保存します。${M.TENTH.toPrecision(12)}…です。倍精度で0.1 + 0.2が${M.SUM}になるのはそのためで、プログラムで浮動小数点数を比べるときに${c('==')}ではなく許容誤差を使うべきなのも、お金を整数のセントで数えるのも、同じ理由です。</p>`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "浮動小数点数が保持できる値",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `1バイト：8ビット、${M.SPAN}通りのパターン。各桁の値は${M.WEIGHTS.join(', ')}です。`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "同じビットを3通りに読みます。どれになるかは、それを使う命令が決めます。", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "1のビットはその桁の重みを加え、0のビットは何も加えません。", facts: () => [['bits', M.bin(M.PLACE)], ["1の重み", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "0から256までの目盛りで見た合計。", facts: s => [["ここまで", M.placeAt(at(s, 'place')).sum], ["8ビットすべて", M.PLACE]] },
  nibbles: { text: "4ビットには16通りのパターンがあり、16進数の1桁になります。", facts: () => M.NIBBLES.map((n, h) => [h ? "下位ニブル" : "上位ニブル", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "16進数の桁は0～9とA～F（10～15）で、1バイトに2桁です。", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "足す2つの数。", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "和が2または3になる桁は、その下位ビットを書き、次の桁に1を桁上げします。", facts: s => [["足し終えた桁", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["1の桁上げ", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "和を、右の桁から1桁ずつ書いたもの。", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `8ビットの${M.SPAN}通りのパターンすべて。足すと時計回りに進み、${M.SPAN - 1}の次は0です。`, facts: () => [['range', `0 から ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}：針は${M.SPAN - 1}を通り過ぎ、${W.kept}に止まります。`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["本当の和", W.true], ['kept', `${W.true} mod ${M.SPAN} = ${W.kept}`]] },
  word8: { text: "レジスタが残すのは8ビットです。9ビット目、つまりキャリーアウトは失われます（フラグに残ることもあります）。", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["桁上げ", w.passed ? 1 : 0]]; } },
  swheel: { text: `同じパターンを2の補数として読むと、${minus(M.RANGE[0])}から${M.RANGE[1]}です。負の数ではどれも最上位ビットが1です。`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "符号の反転：すべてのビットを反転して、1を足します。", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `符号つきオーバーフローは、${M.RANGE[1]}と${minus(M.RANGE[0])}のあいだの線を越えることです。−1から0へ越えるのは問題ありません。`, facts: () => [["オーバーフローになる条件", "オペランドの符号が同じで、結果の符号が逆"]] },
  opointer: { text: `${O.a} + ${O.b}：本当の和${O.true}は収まらず、ビットは${minus(O.read)}と読めます。`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "k桁の左シフト：2ᵏをかける。右側に0が入る。", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "算術右シフト：符号ビットがコピーされて入るので、負の数は負のままです。", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["代わりに論理シフト", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "単精度：符号1ビット、指数部8ビット、仮数部23ビット。", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `値 = (−1)^s × 1.f × 2^(指数部 − ${M.F.bias})。`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `仮数部が${M.TOY.frac}ビットのおもちゃの浮動小数点数が表せるすべての値。間隔は2の累乗ごとに2倍になります。`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "表したい値と、その形式が保持できるいちばん近い値。", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};

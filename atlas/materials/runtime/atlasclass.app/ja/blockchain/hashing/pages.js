// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every digest and count comes from model.js (SHA-256 computed in ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const FC = M.FIRST_COLLISION;

export const PAGES = [
  {
    kicker: "第1章", title: "ハッシュ関数", sub: "あらゆるデータの指紋",
    body: `
      <p class="lede"><b>暗号学的ハッシュ関数</b>は、任意の長さの入力を受け取り、短く固定長の出力、つまり<b>ダイジェスト</b>を返します。すべてのブロックチェーンはこれを土台にしています。</p>
      <p>ビットコインは<b>SHA-256</b>を使います。これは米国国立標準技術研究所(NIST)が2001年に公表し、2002年にFIPS 180-2として標準化されました。ダイジェストは常に ${M.DIGEST_BITS} ビットで、${M.HEX_DIGITS} 桁の十六進数で書かれます(各桁は4ビット)。</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>二つの入力は大文字一字しか違いませんが、ダイジェストには目に見える共通点がありません。五バイトの単語も、${M.bytesOf(M.INPUTS[2])} バイトの支払いメモも、どちらも ${M.DIGEST_BITS} ビットになります。</p>
      <p>この章では、ハッシュ関数を役立つものにしている条件を扱います。何を困難にしなければならないか(1.1)、どれほど困難か(1.2)、SHA-256の内部の仕組み(1.3)、そしてすべてのブロックチェーンがそこから作る三つの構造、<b>ハッシュポインタ</b>(1.4)、<b>マークル木</b>(1.5)、<b>コミットメント</b>(1.6)です。</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "メッセージがSHA-256に入り、ダイジェストが出てくる",
  },
  {
    kicker: '1.1', title: "ハッシュが保証すべきこと", sub: "決定的で、高速で、逆算が困難",
    body: `
      <p class="lede">ハッシュ関数は<b>決定的</b>(同じ入力からは常に同じダイジェストが得られる)で、計算が<b>高速</b>です。暗号学的なハッシュ関数には、さらに三つの困難さが加わります。</p>
      ${tbl(['property', "見つけるのが困難なもの…"], [
        ["<b>原像計算困難性</b>", "与えられたダイジェスト <i>h</i> を持つ任意の入力"],
        ["<b>第二原像計算困難性</b>", "与えられた入力と同じダイジェストを持つ、別の入力"],
        ["<b>衝突計算困難性</b>", "同じダイジェストを持つ、異なる任意の二つの入力"]])}
      <p>衝突は必ず存在します。入力は無限にあるのに、ダイジェストは 2<sup>${M.DIGEST_BITS}</sup> 通りしかないからです。保証されるのは、誰も衝突を<i>見つけられない</i>ということです。</p>
      <p>よいハッシュは<b>雪崩効果</b>も示します。入力を一ビット変えると、出力の各ビットが二分の一の確率で反転します。図では「${esc(M.AV[0])}」と「${esc(M.AV[1])}」は一文字しか違いませんが、ダイジェストは <b>${M.DIGEST_BITS} ビット中 ${M.AV_FLIP} ビット</b>が異なり、期待される ${M.DIGEST_BITS / 2} に近い値です。</p>
      <p>だからダイジェストは指紋として使えます。入力のどの部分が変わったかは何もわからず、何かが変わったことだけがわかります。</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "一文字の変更で、ビットの半分が反転する",
  },
  {
    kicker: '1.2', title: "どれほど困難か", sub: "総当たりと誕生日限界",
    body: `
      <p class="lede">理想的な <i>n</i> ビットのハッシュに対する最良の攻撃は、入力をでたらめに試すことです。</p>
      <p>与えられた一つのダイジェスト(原像)を当てるには約 2<sup><i>n</i></sup> 回の試行が必要です。SHA-256では 2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup> です。衝突する<i>どれか</i>二つの入力を見つけるだけなら約 2<sup><i>n</i>/2</sup> で済みます。新しいダイジェストごとに、それ以前のどれとも一致しうるからです。これが<b>誕生日限界</b>です。</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p><i>N</i> = 365 通りの誕生日では、${M.HALF_DAYS} 人集まると、二人が同じ誕生日になる確率が二分の一を超えます。図では、SHA-256の最初の ${M.TOY_BITS} ビットを使った簡易ハッシュを用います(<i>N</i> = ${n0(M.TOY_N)})。確率は <i>k</i> = ${M.HALF_TOY} で二分の一を超え、これは約 1.18√<i>N</i> です。「tx 0」「tx 1」…をハッシュしていくと、最初の本物の衝突は ${FC.tries} 回目に見つかり、「tx ${FC.a}」と「tx ${FC.b}」はどちらも <code>${FC.h}</code> で始まります。</p>
      <p>SHA-256では √<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> 回の試行が必要で、どんなコンピュータにも不可能です。弱いハッシュは破られてきました。最初のSHA-1の衝突は2017年に公表され、SHA-1は署名にはもう信頼されていません。</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "出力が増えるにつれて高まる衝突の確率",
  },
  {
    kicker: '1.3', title: "SHA-256の内部", sub: "パディング、ブロック、チェイニング値",
    body: `
      <p class="lede">SHA-256は入力を <b>${M.BLOCK_BITS} ビットのブロック</b>ごとに読みます。まずメッセージを<b>パディング</b>します。一ビットの 1、続いてゼロ、最後に64ビットの数でメッセージ長を置き、全体がちょうどブロックの整数倍になるようにします。</p>
      <p>図のメッセージは ${M.LONG_BYTES} バイトです。パディング(${M.PAD_BYTES} バイト)を加えると、64バイトのブロック ${M.LONG_BLOCKS} 個になります。</p>
      <p>八個の32ビットワードからなる<b>チェイニング値</b>は、固定の定数 <i>H</i><sub>0</sub> から始まります。<b>圧縮関数</b>は、加算、回転、ビット論理演算からなる ${M.ROUNDS} ラウンドで、一ブロックをそこに混ぜ込み、結果を次に渡します。最後のチェイニング値がダイジェストです。</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>この設計(マルクル・ダンガード構造)では、巨大なファイルをハッシュするときも、一度に必要なメモリは一ブロックと一つのチェイニング値だけです。ビットコインは、ブロックヘッダーとトランザクションIDに対して、SHA-256のSHA-256という二重のハッシュを使います。</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "チェイニング値に畳み込まれるブロック",
  },
  {
    kicker: '1.4', title: "ハッシュポインタ", sub: "どんな編集も明らかにするチェーン",
    body: `
      <p class="lede"><b>ハッシュポインタ</b>は、データへの参照と、そのデータのハッシュを合わせたものです。これをたどれば、ポインタが作られてからデータが変わっていないことを確かめられます。</p>
      <p>レコードをハッシュポインタでつなぐと<b>ハッシュチェーン</b>になります。各レコードは直前のレコードのハッシュを保存し、自身のハッシュはその保存値もカバーします。図では ${M.RECORDS.length} 個のレコードをつなぎます。</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  prev ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} hash ${M.CHAIN[i].slice(0, 8)}`))}
      <p>ここで誰かがレコード ${M.TAMPER.k + 1} を「${esc(M.TAMPER.to)}」に編集したとします。そのハッシュが変わるので、レコード ${M.brokenLink + 1} に保存されたポインタはもう一致しません。編集を隠すには、偽造者はそれ以降のレコードをすべて、最新のものまで書き換えなければなりません。</p>
      <p>したがって、<b>最新のハッシュ</b>だけを覚えている人は、履歴のどこで変更があっても検出できます。Stuart Haber と W. Scott Stornetta は、1991年にこれを文書のタイムスタンプに使いました。ブロックチェーンはブロックのハッシュチェーンです。</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "編集が次のポインタを壊す",
  },
  {
    kicker: '1.5', title: "マークル木", sub: "多数のトランザクションに一つのハッシュ、そして短い証明",
    body: `
      <p class="lede"><b>マークル木</b>(Ralph Merkle、1979年)は、多数の項目を一つにハッシュします。各項目をハッシュして葉を作り、葉を二つずつ組にしてハッシュし、さらにそのハッシュを二つずつ組にしてハッシュし、最後に一つの<b>マークルルート</b>に至ります。</p>
      <p>図の木は ${M.TXS.length} 個のトランザクションを ${M.DEPTH} 段に収めていて、ルートは <code>${M.ROOT.slice(0, 12)}</code> で始まります。どれか一つのトランザクションを変えると、ルートが変わります。(ある段のハッシュが奇数個のとき、ビットコインは最後の一つを自分自身と組にします。)</p>
      <p>「${esc(M.TXS[M.PROVE])}」が木に含まれることを証明するには、<b>各段の兄弟ハッシュ</b>だけを送ります。それは ${M.PROOF.length} 個です。検証する側は、トランザクションをハッシュし、兄弟ハッシュと順に組み合わせて、結果をすでに信頼しているルートと比べます。ここでは一致します。</p>
      ${tbl(['transactions', "証明に含まれるハッシュ"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>証明の大きさは、項目数の log<sub>2</sub> に比例して増えます。ライトウォレットはブロックヘッダー(それぞれにマークルルートがある)だけを保持し、こうした短い証明を求めます。これがビットコインのホワイトペーパーにある<b>簡易支払い検証</b>です。</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "マークル木と、三つのハッシュによる証明",
  },
  {
    kicker: '1.6', title: "コミットメント", sub: "今は値を封印し、あとで開ける",
    body: `
      <p class="lede"><b>コミットメント</b>を使うと、値を見せずに今のうちに固定し、あとでそれが何だったかを証明できます。<i>c</i> = H(salt ‖ value) を公開し、あとでソルトと値を明かせば、誰でもハッシュし直して比べられます。</p>
      <p>コミットメントは<b>隠蔽性</b>(<i>c</i> から値について何もわからない)と<b>束縛性</b>(別の値として開けることはできない)を満たす必要があります。束縛性は衝突計算困難性から得られます。隠蔽性には<b>ランダムなソルト</b>が必要です。ソルトがなければ、誰でも「heads」と「tails」をハッシュして、どちらが一致するかを確かめられてしまいます。</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   公開`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>図では、コミットする側がソルト <code>${M.COMMIT.salt}</code> を使って「${M.COMMIT.guess}」を封印し、ハッシュを公開し、あとで両方を明かします。検証する側がハッシュし直すと一致します。</p>
      <p>関連する性質に<b>パズル親和性</b>があります。ハッシュが目標の範囲に入る入力を見つけるには、多数を試す以外に近道がないというもので、プルーフ・オブ・ワークがまさにこれに頼っています(第4章)。</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "ソルト付きコミットメントの公開と開示",
  },
];

export const PLATES = {
  input: { text: "あらゆるデータ。テキスト、ファイル、トランザクション。ハッシュ関数はそれをバイト列として読む。", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256:決定的で高速、出力がランダムに見えるように作られている。", facts: () => [["ブロックサイズ", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "ダイジェスト、つまり入力の指紋。入力が少しでも変わると、まったく別のものになる。", facts: s => [["ダイジェストの先頭", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "二つのダイジェストの256ビットを一つずつ比較。赤いビットは異なる。", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["全部で256", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "一文字だけ違う二つのメッセージ。", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `${M.TOY_BITS} ビットのハッシュの n 個の出力のうち、少なくとも二つが等しくなる確率。`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "確率が二分の一を超える点。取りうる出力の数の平方根の約1.18倍。", facts: () => [['N', n0(M.TOY_N)], ["½ になる n", M.HALF_TOY]] },
  first: { text: "本物の衝突。「tx 0」「tx 1」…をハッシュし、先頭16ビットを残して見つけた。", facts: () => [['inputs', `tx ${FC.a}、tx ${FC.b}`], ["共通する16ビット", FC.h], ['tries', FC.tries]] },
  blocks: { text: "パディング後のメッセージ:1のビット、ゼロ、そして64ビットの数で表した長さ。", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `圧縮関数:${M.ROUNDS} ラウンドで、${M.BLOCK_BITS} ビットのブロック一つをチェイニング値に混ぜ込む。`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "ブロックからブロックへ引き継がれる、32ビットのワード八個。固定の定数 H₀ から始まり、最後のものがダイジェストになる。", facts: () => [["H₀ の先頭", M.LONG_CHAIN[0].slice(0, 16)], ["ダイジェストの先頭", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "各レコードは、データと直前のレコードのハッシュを持つ。自身のハッシュは両方をカバーする。", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "ハッシュポインタ:直前のレコードがどこにあるか、そのハッシュが何だったか。", facts: () => [["最新のハッシュ", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "後からの編集。このレコードのハッシュが変わり、次のレコードのポインタが壊れる。", facts: () => [["編集後", esc(M.TAMPER.to)], ["新しいハッシュの先頭", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "それぞれハッシュされたトランザクション:木の葉。", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "各ノードは、二つの子を連結したもののハッシュ。", facts: () => [['levels', M.DEPTH]] },
  root: { text: "マークルルート:どれかのトランザクションが変わると変わる一つのハッシュ。ビットコインはこれをブロックヘッダーに入れる。", facts: () => [["ルートの先頭", M.ROOT.slice(0, 16)]] },
  proof: { text: "一つのトランザクションの証明:各段に兄弟ハッシュが一つ。上へ向かってハッシュし直し、ルートと比べる。", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["送られたハッシュ", M.PROOF.length], ['result', M.PROOF_OK ? "ルートと一致" : "一致しない"]] },
  committer: { text: "コミットする側は、開示の時まで、予想とランダムなソルトを秘密にしておく。", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "コミットメント:H(salt + guess)。(ソルトによる)隠蔽性と、(衝突計算困難性による)束縛性を備える。", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "検証する側はコミットメントを持ち、開示のあと、salt + guess をハッシュし直して確かめる。", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "開示を待っている"]] },
};

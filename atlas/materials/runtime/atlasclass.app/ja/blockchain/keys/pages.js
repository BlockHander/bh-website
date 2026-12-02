// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every point, key and signature comes from model.js (computed on the toy curve by ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at = (s, k) => M.T(s, k);
const pt = M.ptText;

export const PAGES = [
  {
    kicker: "第2章", title: "鍵と署名", sub: "パスワードなしで自分を証明する",
    body: `
      <p class="lede">ブロックチェーンでは、アカウントを管理するのは、その<b>秘密鍵</b>を持つ人です。電話できる銀行も、パスワードのリセットもありません。支払うとは、秘密鍵だけが作れる<b>デジタル署名</b>を作ることです。</p>
      <p>各秘密鍵 <i>d</i>(${M.KEY_BYTES * 8} ビットのランダムな数)には、そこから計算される対応する<b>公開鍵</b> <i>Q</i> があります。<i>d</i> から <i>Q</i> を計算するのは簡単ですが、<i>Q</i> から <i>d</i> を取り戻すのは実行不可能です。だから、<i>d</i> を秘密にしたまま <i>Q</i> を公開できます。</p>
      <p>署名は、メッセージと <i>d</i> を組み合わせて行います。メッセージ、署名、<i>Q</i> を持つ人は誰でも、<i>d</i> を知ることなく署名を検証できます。メッセージを一文字変えると、古い署名は通らなくなります。</p>
      <p>この章では、その背後にある算術を組み立てます。実数上の楕円曲線(2.2)と有限体上の楕円曲線(2.3)、ECDSA署名(2.4)、鍵が漏れてしまう誤り(2.5)、公開鍵がアドレスになる仕組み(2.6)、鍵がリカバリーフレーズになる仕組み(2.7)です。2.1節では、公開鍵暗号の考え方を示します。</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "鍵ペア、署名、検証",
  },
  {
    kicker: '2.1', title: "公開鍵暗号", sub: "二つの鍵、一つの秘密",
    body: `
      <p class="lede"><b>共通鍵</b>暗号では、双方が一つの秘密の鍵を共有します。これは友人どうしにはうまくいきますが、見知らぬ者どうしのネットワークには向きません。<b>公開鍵</b>(非対称)暗号では、各ユーザーが二つの鍵を持ちます。</p>
      ${tbl(['', "秘密鍵を使う", "公開鍵を使う"], [["<b>署名</b>", 'sign', 'verify'], ["<b>暗号化</b>", 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie と Martin Hellman がこの考えを1976年に発表し、1977年にRSA(Rivest、Shamir、Adleman)が続きました。Neal Koblitz と Victor Miller が1985年にそれぞれ独立に提案した楕円曲線暗号は、はるかに小さい鍵で同じ安全性が得られます。</p>
      <p>ブロックチェーンは公開鍵を暗号化ではなく<b>署名</b>に使います。トランザクションは公開されており、大切なのは所有者が承認したことを証明することです。署名方式は<b>偽造不可能</b>でなければなりません。多くの署名済みメッセージを見ても、新しいメッセージに署名できてはいけません。</p>
      <p>ビットコインとイーサリアムは、どちらも曲線<b>secp256k1</b>を使います。ビットコインはECDSAで署名し、2021年十一月のタップルートのアップグレード以降は、シュノア署名(BIP 340)も使います。</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "秘密鍵で署名し、公開鍵で確認する",
  },
  {
    kicker: '2.2', title: "曲線上の点の加算", sub: "実数上の y² = x³ + 7",
    body: `
      <p class="lede">ここでの<b>楕円曲線</b>とは、<i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i> を満たす点の集合です。secp256k1 は <i>a</i> = 0、<i>b</i> = ${M.B} を使います。その点は、純粋に幾何学的な規則で<b>加算</b>できます。</p>
      <p><i>P</i> と <i>Q</i> を通る直線を引きます。三次曲線は直線と三点で交わるので、直線は曲線とあと一点で交わります。その三点目を <i>x</i> 軸について折り返すと、それが <i>P</i> + <i>Q</i> です。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>点を自分自身に加えるときは、代わりに接線を使います(λ = 3<i>x</i>²/2<i>y</i>)。垂直な直線は曲線と三点目で交わりません。その和は、特別な<b>無限遠点</b> <i>O</i> で、これがゼロの役目をします。</p>
      <p>この規則によって、点は<b>群</b>をなします。加算は結合的で、<i>O</i> が単位元で、各点 (<i>x</i>, <i>y</i>) には逆元 (<i>x</i>, −<i>y</i>) があります。点を自分自身に <i>k</i> 回加えると <b><i>k</i>·<i>P</i></b> になります。</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "弦の規則:P + Q",
  },
  {
    kicker: '2.3', title: "有限体上の曲線", sub: "同じ規則を、p を法として",
    body: `
      <p class="lede">暗号には正確な算術が必要なので、曲線は<b>素数を法として</b> <i>p</i> で考えます。<i>x</i> と <i>y</i> は 0 から <i>p</i> − 1 までの整数で、同じ加算の公式を mod <i>p</i> で計算します。</p>
      <p>図では <i>p</i> = ${M.FP} を使います。曲線 <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP}) には ${M.NPTS} 個の点があり、<i>O</i> を加えると位数 ${M.ORDER} の群になります。${M.ORDER} は素数なので、<i>O</i> 以外のどの点も群全体を生成します。<i>G</i> = ${pt(M.G)} とすると、<i>G</i>、2<i>G</i>、3<i>G</i>、… はすべての点を巡り、${M.GORD}<i>G</i> で <i>O</i> に戻ります。</p>
      <p><b>秘密鍵</b>は数 <i>d</i> で、<b>公開鍵</b>は <i>Q</i> = <i>d</i>·<i>G</i> です。ここでは <i>d</i> = ${M.PRIV} から <i>Q</i> = ${pt(M.PUB)} が得られます。跳び方はでたらめに見え、<i>Q</i> から <i>d</i> を取り戻すことが<b>離散対数問題</b>です。</p>
      <p>点が ${M.ORDER} 個なら、すべての <i>d</i> を試せば済みます。secp256k1 では <i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977 で、群には約 ${M.N256_SCI} 個の点があり、知られている最良の攻撃でも約 2<sup>128</sup> ステップが必要です。<i>d</i>·<i>G</i> を順方向に計算するのは速く(倍加と加算により、数百回の点の演算)、逆向きは不可能です。</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `${M.FP} を法とする点の間を跳ぶ k·G`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "署名と検証を段階ごとに",
    body: `
      <p class="lede"><b>楕円曲線デジタル署名アルゴリズム</b>は、メッセージのハッシュ <i>z</i> に秘密鍵 <i>d</i> で署名します。そのとき、新しい秘密の乱数、つまり<b>ナンス</b> <i>k</i> を使います。数の算術はすべて、群の大きさ <i>n</i> を法として行います。</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>署名は組 (<i>r</i>, <i>s</i>) です。公開鍵 <i>Q</i> で検証するには、次を計算します。</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>そして <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i> なら受理します。<i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i> となるので、これでうまくいきます。</p>
      <p>図(<i>n</i> = ${M.n})では、「${esc(M.MSG)}」のハッシュは <i>z</i> = ${M.SIG.z} です。<i>d</i> = ${M.PRIV}、<i>k</i> = ${M.NONCE} とすると署名は (${M.SIG.r}, ${M.SIG.s}) で、検証すると <i>X</i> = ${pt(M.VER.X)} = <i>R</i> が得られます。同じ署名を「${esc(M.FORGED)}」に付けると通りません。その <i>z</i> は ${M.VER_FORGED.z} で、<i>X</i> は別の場所に来ます。</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "作成して検証したECDSA署名",
  },
  {
    kicker: '2.5', title: "ナンスを再利用してはいけない", sub: "二つの署名、一つの漏れた鍵",
    body: `
      <p class="lede">ECDSAの秘密性は、ナンスの秘密性までです。同じ <i>k</i> で二つの異なるメッセージに署名すると、誰でも秘密鍵を解いて求められます。</p>
      <p>同じ <i>k</i> は同じ <i>R</i> を意味するので、二つの署名は <i>r</i> を共有し、それが手がかりになります。二つの式 <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> と <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> を引き算すると <i>d</i> が消えます。</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>図では、Alice が「${esc(M.MSG)}」と「${esc(M.MSG2)}」の両方に <i>k</i> = ${M.NONCE} で署名します。代数により <i>k</i> = ${M.K_REC} と <i>d</i> = ${M.D_REC}、つまり彼女の本物の秘密鍵が復元されます。</p>
      <p>これは仮の話ではありません。2010年、研究者たちは、ソニーがプレイステーション3のソフトウェアに毎回同じナンスで署名していたことを示し、その署名鍵を復元しました。現代のウォレットは、鍵とメッセージから <i>k</i> を決定的に導出する(RFC 6979)ので、異なるメッセージで繰り返されることはありません。</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "同じナンスを二回使うと鍵が漏れる",
  },
  {
    kicker: '2.6', title: "公開鍵からアドレスへ", sub: "ハッシュし、短くし、検査する",
    body: `
      <p class="lede"><b>アドレス</b>は、公開鍵をハッシュして導かれる短い識別子です。人々はそこへ支払い、対応する秘密鍵だけがそこから支払えます。</p>
      ${tbl(["ビットコイン(従来型 P2PKH)", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `最大 ${b} 文字` : `${b} bytes`}`]))}
      <p>圧縮された公開鍵は ${M.PUB_COMPRESSED} バイトです(完全な点は ${M.PUB_FULL} バイト)。SHA-256、続いてRIPEMD-160でハッシュすると、20バイトの<b>公開鍵ハッシュ</b>になります。バージョンバイトと4バイトの<b>チェックサム</b>を加え、<b>Base58</b>(似た見た目の 0、O、I、l を除いた数字と文字)で書き出します。アドレスを打ち間違えると、コインがどこにも送られずに済み、チェックサムで弾かれます。</p>
      ${tbl(["イーサリアム", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>イーサリアムは、${M.ETH_STEPS[0][1]} バイトの公開鍵をKeccak-256でハッシュし、末尾20バイトを残して、<code>0x</code> と40桁の十六進数で書きます。</p>
      <p>鍵をハッシュすることには利点もあります。所有者が最初に支払うまで、公開鍵そのものはチェーン上になく、そのハッシュだけがあります。</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "アドレスにハッシュされた公開鍵",
  },
  {
    kicker: '2.7', title: "リカバリーフレーズ", sub: "書き留められる秘密鍵",
    body: `
      <p class="lede">ウォレットは乱数を単語のリストに変換(BIP 39)するので、ウォレット内のすべての鍵を紙にバックアップできます。</p>
      <p>${M.ENT} ビットのランダムな<b>エントロピー</b>から始めます。チェックサムを付け加えます。エントロピーのSHA-256の最初の ${M.CS} ビット(${M.ENT} ÷ 32)です。この ${M.ENT + M.CS} ビットを、${M.WORD_BITS} ビットずつ ${M.WORDS} 個のグループに区切り、各グループが表す 0 から ${M.WORDLIST - 1} までの数が、固定された ${M.WORDLIST} 語のリストから単語を一つ選びます。</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>図の例(作った例であり、誰のウォレットでもありません)は、上のような単語の番号になります。256ビットのエントロピーに8ビットのチェックサムを加えると、代わりに24語になります。</p>
      <p>フレーズはシード(SHA-512によるPBKDF2、2,048ラウンド)に変換され、シードからウォレットに必要なだけの秘密鍵が作られます。フレーズを見た人は、そのすべてを管理できてしまうので、ウェブサイトに入力してはいけません。</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} ビットとチェックサムを、${M.WORDS} 語に区切る`,
  },
];

export const PLATES = {
  privkey: { text: `秘密鍵:1 から n − 1 までのランダムな数。これを知る人がアカウントを管理する。`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["共有先", 'nobody']] },
  pubkey: { text: "公開鍵:秘密鍵に生成元の点を掛けたもの。公開しても安全。", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "署名:メッセージのハッシュと秘密鍵(と秘密のナンス)から署名ができる。", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "検証:メッセージ、署名、公開鍵を持つ人なら誰でも確認できる。", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `実数上の y² = x³ + ${M.B}:有限体版の土台になる形。`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "曲線上の二点を通る直線は、曲線とちょうどあと一点で交わる。", facts: s => [["傾き λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "加算される二点。", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q:直線上の三点目を x 軸について折り返したもの。", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `y² ≡ x³ + 7 (mod ${M.FP}) を満たすすべての (x, y)。`, facts: () => [['points', M.NPTS], ["群の位数", `${M.ORDER}(O を含む)`]] },
  gen: { text: "生成元:全員が同じものを使う。その倍数は群全体を巡る。", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G は繰り返しの加算で作られる。各ジャンプは、直前とは無関係に見える場所に着地する。", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "公開鍵 Q = d·G。Q から d を求めることが離散対数問題。", facts: () => [["d(秘密)", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "小さな曲線でのECDSA:下の数はすべて mod n で計算されている。", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "関わる点:G、公開鍵 Q、ナンスの点 R、そして検証者の X(R に等しくなければならない)。", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "トランザクションとともに送られる署名。", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "同じ鍵が同じナンスで行った二つの署名:同一の r が手がかりになる。", facts: () => [["r(両方)", M.SIG.r], ["s₁, s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "k と d の二つの一次方程式。mod n で解く。", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "公開データから復元された秘密鍵。それが管理するすべてのコインを奪えてしまう。", facts: () => [['d', M.D_REC]] },
  btc: { text: "ビットコインの従来型アドレス:SHA-256、RIPEMD-160、バージョンバイト、チェックサム、Base58。", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "イーサリアムのアドレス:公開鍵のKeccak-256ハッシュの末尾20バイト。", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} ビットのランダムな値:他のすべてが導かれる秘密。`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `SHA-256(エントロピー)の最初の ${M.CS} ビット:打ち間違えた単語はたいてい検出される。`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORD_BITS} ビットずつ ${M.WORDS} 個のグループ。それぞれが ${M.WORDLIST} 語のリストの中の番号。`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};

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
    kicker: "第2章", title: "金鑰與簽章", sub: "不用密碼就能證明你是誰",
    body: `
      <p class="lede">在區塊鏈上，帳戶由持有<b>私鑰</b>的人控制。沒有銀行可以打電話，也沒有重設密碼這回事。要花費資金，就必須產生只有私鑰才做得出來的<b>數位簽章</b>。</p>
      <p>每把私鑰 <i>d</i>（一個隨機的 ${M.KEY_BYTES * 8} 位元數字）都有一把由它算出的對應<b>公鑰</b> <i>Q</i>。由 <i>d</i> 算出 <i>Q</i> 很容易；由 <i>Q</i> 反推 <i>d</i> 則不可行。因此 <i>Q</i> 可以公開，而 <i>d</i> 保持祕密。</p>
      <p>簽署是把訊息與 <i>d</i> 結合。任何持有訊息、簽章與 <i>Q</i> 的人都能檢查它，而不會得知 <i>d</i>。把訊息改動一個字元，舊的簽章就會驗證失敗。</p>
      <p>本章建立背後的算術：實數上的橢圓曲線（2.2）與有限體上的橢圓曲線（2.3）、ECDSA 簽章（2.4）、洩漏金鑰的那個錯誤（2.5），以及公鑰如何變成位址（2.6）、金鑰如何變成復原詞組（2.7）。第 2.1 節說明公開金鑰密碼學的概念。</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "一對金鑰、一個簽章、一次檢查",
  },
  {
    kicker: '2.1', title: "公開金鑰密碼學", sub: "兩把金鑰，一個祕密",
    body: `
      <p class="lede">在<b>對稱式</b>密碼學中，雙方共用一把祕密金鑰。這對兩位朋友行得通，對一群陌生人組成的網路卻不行。<b>公開金鑰</b>（非對稱）密碼學則給每位使用者兩把金鑰。</p>
      ${tbl(['', "使用私鑰", "使用公鑰"], [["<b>簽章</b>", 'sign', 'verify'], ["<b>加密</b>", 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie 與 Martin Hellman 在 1976 年發表了這個構想；RSA（Rivest、Shamir、Adleman）在 1977 年接著出現。橢圓曲線密碼學由 Neal Koblitz 與 Victor Miller 於 1985 年各自獨立提出，用小得多的金鑰就能得到相同的安全性。</p>
      <p>區塊鏈把公鑰用於<b>簽章</b>，而不是加密：交易是公開的，重要的是證明擁有者授權了它們。簽章機制必須<b>不可偽造</b>：看過許多已簽署的訊息，也不能讓任何人簽出一則新的。</p>
      <p>比特幣與以太坊都使用曲線 <b>secp256k1</b>。比特幣以 ECDSA 簽署，自 2021 年十一月的 Taproot 升級起，也可使用 Schnorr 簽章（BIP 340）。</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "用私鑰簽署，用公鑰檢查",
  },
  {
    kicker: '2.2', title: "曲線上的點相加", sub: "實數上的 y² = x³ + 7",
    body: `
      <p class="lede">這裡的<b>橢圓曲線</b>是滿足 <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i> 的點的集合。secp256k1 使用 <i>a</i> = 0、<i>b</i> = ${M.B}。它的點可以<b>相加</b>，所依據的規則純屬幾何。</p>
      <p>畫出通過 <i>P</i> 與 <i>Q</i> 的直線。三次曲線與直線交於三點，所以這條直線會再與曲線交於另一點。把這第三個點對 <i>x</i> 軸做鏡射：結果就是 <i>P</i> + <i>Q</i>。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>要把一個點加上它自己，就改用切線（λ = 3<i>x</i>²/2<i>y</i>）。垂直線與曲線沒有第三個交點；它的和是一個特殊的<b>無窮遠點</b> <i>O</i>，扮演零的角色。</p>
      <p>有了這個規則，這些點構成一個<b>群</b>：加法滿足結合律，<i>O</i> 是單位元素，而每個點 (<i>x</i>, <i>y</i>) 都有反元素 (<i>x</i>, −<i>y</i>)。把一個點加上自己 <i>k</i> 次，得到 <b><i>k</i>·<i>P</i></b>。</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "弦規則：P + Q",
  },
  {
    kicker: '2.3', title: "有限體上的曲線", sub: "同樣的規則，取 mod p",
    body: `
      <p class="lede">密碼學需要精確的算術，所以曲線取在<b>模質數</b> <i>p</i> 之下：<i>x</i> 與 <i>y</i> 是 0 到 <i>p</i> − 1 的整數，同樣的加法公式也在 mod <i>p</i> 下計算。</p>
      <p>圖中使用 <i>p</i> = ${M.FP}。曲線 <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP}) 有 ${M.NPTS} 個點，再加上 <i>O</i>：構成大小為 ${M.ORDER} 的群。由於 ${M.ORDER} 是質數，除了 <i>O</i> 之外的任何點都能生成整個群。取 <i>G</i> = ${pt(M.G)}；那麼 <i>G</i>、2<i>G</i>、3<i>G</i>、……會走遍每個點，並在 ${M.GORD}<i>G</i> 回到 <i>O</i>。</p>
      <p><b>私鑰</b>是一個數字 <i>d</i>；<b>公鑰</b>是 <i>Q</i> = <i>d</i>·<i>G</i>。這裡 <i>d</i> = ${M.PRIV} 得到 <i>Q</i> = ${pt(M.PUB)}。這些跳躍看起來是隨機的，而由 <i>Q</i> 還原 <i>d</i> 就是<b>離散對數問題</b>。</p>
      <p>只有 ${M.ORDER} 個點時，你可以直接試遍每個 <i>d</i>。在 secp256k1 上，<i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977，群約有 ${M.N256_SCI} 個點；已知最好的攻擊需要約 2<sup>128</sup> 步。向前計算 <i>d</i>·<i>G</i> 很快（用倍增與相加，約數百次點運算）；反過來則不行。</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `k·G 在 mod ${M.FP} 的點之間跳躍`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "簽署與驗證，逐步說明",
    body: `
      <p class="lede"><b>橢圓曲線數位簽章演算法</b>以私鑰 <i>d</i> 簽署訊息的雜湊 <i>z</i>，並使用一個全新的祕密隨機數，也就是 <b>nonce</b> <i>k</i>。所有數字的算術都在 mod <i>n</i> 下進行，其中 n 是群的大小。</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>簽章是數對 (<i>r</i>, <i>s</i>)。要用公鑰 <i>Q</i> 驗證，計算</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>若 <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i> 就接受。它之所以成立，是因為 <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>。</p>
      <p>圖中（<i>n</i> = ${M.n}），「${esc(M.MSG)}」的雜湊是 <i>z</i> = ${M.SIG.z}。取 <i>d</i> = ${M.PRIV}、<i>k</i> = ${M.NONCE}，簽章為 (${M.SIG.r}, ${M.SIG.s})，檢查得到 <i>X</i> = ${pt(M.VER.X)} = <i>R</i>。同一個簽章用在「${esc(M.FORGED)}」上會失敗：它的 <i>z</i> 是 ${M.VER_FORGED.z}，<i>X</i> 落在別處。</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "一個 ECDSA 簽章，製作與檢查",
  },
  {
    kicker: '2.5', title: "絕不重複使用 nonce", sub: "兩個簽章，一把外洩的金鑰",
    body: `
      <p class="lede">ECDSA 的祕密程度只取決於它的 nonce。如果同一個 <i>k</i> 簽了兩則不同的訊息，任何人都能解出私鑰。</p>
      <p>相同的 <i>k</i> 代表相同的 <i>R</i>，所以兩個簽章共用 <i>r</i>，這就是破綻。把兩個方程式 <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> 與 <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> 相減就消去了 <i>d</i>：</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>圖中，Alice 用同一個 <i>k</i> = ${M.NONCE} 簽署「${esc(M.MSG)}」與「${esc(M.MSG2)}」。代數運算還原出 <i>k</i> = ${M.K_REC} 與 <i>d</i> = ${M.D_REC}，也就是她真正的私鑰。</p>
      <p>這不是假設：2010 年，研究人員指出 Sony 簽署 PlayStation 3 軟體時每次都使用相同的 nonce，並因此還原了它的簽署金鑰。現代錢包由金鑰與訊息以確定性方式推導 <i>k</i>（RFC 6979），因此不同訊息絕不會得到重複的值。</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "同一個 nonce 用兩次就會洩漏金鑰",
  },
  {
    kicker: '2.6', title: "從公鑰到位址", sub: "雜湊它、縮短它、檢查它",
    body: `
      <p class="lede"><b>位址</b>是由公鑰經雜湊推導出的簡短識別碼。人們向它付款；只有對應的私鑰能從中花費。</p>
      ${tbl(["比特幣（舊式 P2PKH）", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `最多 ${b} 個字元` : `${b} bytes`}`]))}
      <p>壓縮後的公鑰是 ${M.PUB_COMPRESSED} 位元組（完整的點是 ${M.PUB_FULL}）。先用 SHA-256 再用 RIPEMD-160 雜湊，得到 20 位元組的<b>公鑰雜湊</b>。接著加上一個版本位元組與 4 位元組的<b>檢查碼</b>，再以 <b>Base58</b>（數字與字母，不含外觀相近的 0、O、I 和 l）寫出。輸錯的位址會通不過檢查碼，而不會把幣送到無處可去的地方。</p>
      ${tbl(["以太坊", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>以太坊用 Keccak-256 雜湊 ${M.ETH_STEPS[0][1]} 位元組的公鑰，保留最後 20 位元組，寫成 <code>0x</code> 加上 40 個十六進位數字。</p>
      <p>雜湊金鑰還有一個附帶好處：在擁有者第一次花費之前，公鑰本身不在鏈上，只有它的雜湊。</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "公鑰被雜湊成位址",
  },
  {
    kicker: '2.7', title: "復原詞組", sub: "一把可以寫下來的私鑰",
    body: `
      <p class="lede">錢包把隨機性轉換成一串單字（BIP 39），讓人可以把錢包裡的每一把金鑰備份在紙上。</p>
      <p>從 ${M.ENT} 個隨機位元的<b>熵</b>開始。附上檢查碼：熵的 SHA-256 的前 ${M.CS} 位元（${M.ENT} ÷ 32）。這 ${M.ENT + M.CS} 位元被切成 ${M.WORDS} 組，每組 ${M.WORD_BITS} 位元，每一組是 0 到 ${M.WORDLIST - 1} 的數字，從固定的 ${M.WORDLIST} 個單字清單中挑出一個字。</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>圖中的例子（虛構，不是任何人的錢包）給出上面的單字索引。256 位元的熵加上 8 位元的檢查碼，則會得到 24 個字。</p>
      <p>詞組會被轉成種子（使用 SHA-512 的 PBKDF2，2,048 回合），再由種子推導出錢包需要的任意數量私鑰。看到詞組的人就控制所有這些金鑰，因此絕不能把它輸入到網站上。</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} 位元加上檢查碼，切成 ${M.WORDS} 個字`,
  },
];

export const PLATES = {
  privkey: { text: `私鑰：1 到 n − 1 之間的隨機數。知道它的人就控制這個帳戶。`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["分享給", 'nobody']] },
  pubkey: { text: "公鑰：私鑰乘以生成點。可以安全公開。", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "簽署：訊息的雜湊與私鑰（以及一個祕密 nonce）產生簽章。", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "驗證：任何持有訊息、簽章與公鑰的人都能檢查。", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `實數上的 y² = x³ + ${M.B}：有限體版本所依據的形狀。`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "通過曲線上兩點的直線，恰好再與曲線交於一點。", facts: s => [["斜率 λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "被相加的兩個點。", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q：直線上的第三個點，對 x 軸做鏡射。", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `所有滿足 y² ≡ x³ + 7 (mod ${M.FP}) 的 (x, y)。`, facts: () => [['points', M.NPTS], ["群的大小", `${M.ORDER}（含 O）`]] },
  gen: { text: "生成元：每個人都用同一個。它的倍數會走遍整個群。", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G 由重複相加建立。每次跳躍都落在看起來與上一個無關的地方。", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "公鑰 Q = d·G。由 Q 找出 d 就是離散對數問題。", facts: () => [["d（祕密）", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "玩具曲線上的 ECDSA：下面每個數字都是計算出來的，取 mod n。", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "涉及的點：G、公鑰 Q、nonce 的點 R，以及驗證者的 X，它必須等於 R。", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "隨交易一起傳送的簽章。", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "同一把金鑰以相同 nonce 做出的兩個簽章：相同的 r 洩漏了祕密。", facts: () => [["r，兩者相同", M.SIG.r], ["s₁，s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "關於 k 與 d 的兩個線性方程式，在 mod n 下求解。", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "從公開資料還原出的私鑰。它控制的每一枚幣現在都可以被拿走。", facts: () => [['d', M.D_REC]] },
  btc: { text: "比特幣的舊式位址：SHA-256，再 RIPEMD-160，一個版本位元組、一個檢查碼，Base58。", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "以太坊的位址：公鑰的 Keccak-256 雜湊的最後 20 位元組。", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} 個隨機位元：其他一切都由這個祕密推導而來。`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `SHA-256(熵) 的前 ${M.CS} 位元：輸錯的單字通常會被發現。`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORDS} 組，每組 ${M.WORD_BITS} 位元，每組是 ${M.WORDLIST} 個單字清單中某個字的索引。`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};

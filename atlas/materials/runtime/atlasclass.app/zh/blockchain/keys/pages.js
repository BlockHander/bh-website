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
    kicker: "第 2 章", title: "密钥与签名", sub: "无需密码即可证明你是谁",
    body: `
      <p class="lede">在区块链上,账户由持有其<b>私钥</b>的人控制。没有银行可以打电话,也没有重置密码这回事。花钱就是生成一个只有私钥才能生成的<b>数字签名</b>。</p>
      <p>每个私钥 <i>d</i>(一个随机的 ${M.KEY_BYTES * 8} 位数)都有一个与之匹配的<b>公钥</b> <i>Q</i>,由私钥计算得出。由 <i>d</i> 计算 <i>Q</i> 很容易;由 <i>Q</i> 反推 <i>d</i> 则不可行。所以 <i>Q</i> 可以公开,而 <i>d</i> 保持秘密。</p>
      <p>签名把消息与 <i>d</i> 结合起来。任何持有消息、签名和 <i>Q</i> 的人都可以验证它,而无法得知 <i>d</i>。把消息改动一个字符,旧的签名就会验证失败。</p>
      <p>本章搭建其背后的算术:实数上的椭圆曲线(2.2)和有限域上的椭圆曲线(2.3)、ECDSA 签名(2.4)、会泄露密钥的错误(2.5),以及公钥如何变成地址(2.6)、密钥如何变成恢复短语(2.7)。2.1 节阐述公钥密码学的思想。</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "一个密钥对、一个签名、一次验证",
  },
  {
    kicker: '2.1', title: "公钥密码学", sub: "两把密钥,一个秘密",
    body: `
      <p class="lede">在<b>对称</b>密码学中,双方共享一把秘密密钥。这对两个朋友可行,对陌生人组成的网络则不行。<b>公钥</b>(非对称)密码学给每个用户两把密钥。</p>
      ${tbl(['', "使用私钥", "使用公钥"], [["<b>签名</b>", 'sign', 'verify'], ["<b>加密</b>", 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie 和 Martin Hellman 在 1976 年发表了这一思想;RSA(Rivest、Shamir、Adleman)在 1977 年随之出现。椭圆曲线密码学由 Neal Koblitz 和 Victor Miller 于 1985 年各自独立提出,用小得多的密钥就能获得同样的安全性。</p>
      <p>区块链把公钥用于<b>签名</b>而不是加密:交易是公开的,重要的是证明所有者授权了它们。签名方案必须<b>不可伪造</b>:看到许多已签名的消息,不应使任何人能对新消息签名。</p>
      <p>比特币和以太坊都使用曲线 <b>secp256k1</b>。比特币用 ECDSA 签名,自 2021 年十一月的 Taproot 升级以来也使用 Schnorr 签名(BIP 340)。</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "用私钥签名,用公钥验证",
  },
  {
    kicker: '2.2', title: "曲线上的点相加", sub: "实数上的 y² = x³ + 7",
    body: `
      <p class="lede">这里的<b>椭圆曲线</b>是满足 <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i> 的点的集合。secp256k1 取 <i>a</i> = 0,<i>b</i> = ${M.B}。曲线上的点可以<b>相加</b>,法则纯粹是几何的。</p>
      <p>过 <i>P</i> 和 <i>Q</i> 作直线。三次曲线与直线交于三点,所以这条直线与曲线还有另一个交点。把这第三个点关于 <i>x</i> 轴作反射:得到的就是 <i>P</i> + <i>Q</i>。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>要把一个点与它自己相加,改用切线(λ = 3<i>x</i>²/2<i>y</i>)。竖直的直线与曲线没有第三个交点;它们的和是一个特殊的<b>无穷远点</b> <i>O</i>,起零的作用。</p>
      <p>有了这个法则,这些点构成一个<b>群</b>:加法满足结合律,<i>O</i> 是单位元,每个点 (<i>x</i>, <i>y</i>) 都有逆元 (<i>x</i>, −<i>y</i>)。把一个点与自己相加 <i>k</i> 次,得到 <b><i>k</i>·<i>P</i></b>。</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "弦规则:P + Q",
  },
  {
    kicker: '2.3', title: "有限域上的曲线", sub: "同样的规则,模 p",
    body: `
      <p class="lede">密码学需要精确的算术,所以曲线取<b>模一个素数</b> <i>p</i>:<i>x</i> 和 <i>y</i> 是从 0 到 <i>p</i> − 1 的整数,同样的加法公式都在模 <i>p</i> 下计算。</p>
      <p>图中取 <i>p</i> = ${M.FP}。曲线 <i>y</i>² ≡ <i>x</i>³ + 7(mod ${M.FP})有 ${M.NPTS} 个点,再加上 <i>O</i>:一个阶为 ${M.ORDER} 的群。由于 ${M.ORDER} 是素数,除 <i>O</i> 外的任何点都能生成整个群。取 <i>G</i> = ${pt(M.G)};那么 <i>G</i>、2<i>G</i>、3<i>G</i>、……会经过每一个点,并在 ${M.GORD}<i>G</i> 处回到 <i>O</i>。</p>
      <p><b>私钥</b>是一个数 <i>d</i>;<b>公钥</b>是 <i>Q</i> = <i>d</i>·<i>G</i>。这里 <i>d</i> = ${M.PRIV} 得到 <i>Q</i> = ${pt(M.PUB)}。这些跳跃看起来是随机的,而由 <i>Q</i> 恢复 <i>d</i> 就是<b>离散对数问题</b>。</p>
      <p>只有 ${M.ORDER} 个点时,你可以把每个 <i>d</i> 都试一遍。在 secp256k1 上,<i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977,群约有 ${M.N256_SCI} 个点;已知最好的攻击需要约 2<sup>128</sup> 步。正向计算 <i>d</i>·<i>G</i> 很快(用倍加法,只需几百次点运算);反向则不行。</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `k·G 在模 ${M.FP} 的各点之间跳跃`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "签名与验证,逐步演算",
    body: `
      <p class="lede"><b>椭圆曲线数字签名算法</b>(ECDSA)用私钥 <i>d</i> 对消息的哈希 <i>z</i> 签名,并使用一个新的秘密随机数,即<b>随机数</b> <i>k</i>(nonce)。对数的所有运算都是模 <i>n</i>,即群的阶。</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>签名是数对 (<i>r</i>, <i>s</i>)。要用公钥 <i>Q</i> 验证,计算</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>如果 <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i> 则接受。它之所以成立,是因为 <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>。</p>
      <p>图中(<i>n</i> = ${M.n}),“${esc(M.MSG)}”的哈希为 <i>z</i> = ${M.SIG.z}。取 <i>d</i> = ${M.PRIV}、<i>k</i> = ${M.NONCE},签名为 (${M.SIG.r}, ${M.SIG.s}),验证得到 <i>X</i> = ${pt(M.VER.X)} = <i>R</i>。同一个签名用于“${esc(M.FORGED)}”则失败:它的 <i>z</i> 是 ${M.VER_FORGED.z},<i>X</i> 落在别处。</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "一个 ECDSA 签名,生成并验证",
  },
  {
    kicker: '2.5', title: "绝不要重复使用随机数", sub: "两个签名,泄露一把密钥",
    body: `
      <p class="lede">ECDSA 的保密程度只取决于它的随机数。如果同一个 <i>k</i> 签了两条不同的消息,任何人都可以解出私钥。</p>
      <p>相同的 <i>k</i> 意味着相同的 <i>R</i>,所以两个签名共有同一个 <i>r</i>,这就露了馅。把两个方程 <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> 和 <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> 相减,就消去了 <i>d</i>:</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>图中,Alice 对“${esc(M.MSG)}”和“${esc(M.MSG2)}”都用 <i>k</i> = ${M.NONCE} 签名。代数运算得出 <i>k</i> = ${M.K_REC} 和 <i>d</i> = ${M.D_REC},这就是她真正的私钥。</p>
      <p>这并非假设:2010 年,研究人员表明索尼每次都用同一个随机数为 PlayStation 3 软件签名,并恢复了它的签名密钥。现代钱包由密钥和消息确定性地推导出 <i>k</i>(RFC 6979),所以对不同的消息它不会重复。</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "两次使用同一随机数会泄露密钥",
  },
  {
    kicker: '2.6', title: "从公钥到地址", sub: "哈希、缩短、校验",
    body: `
      <p class="lede"><b>地址</b>是通过哈希从公钥导出的简短标识符。人们向它付款;只有与之匹配的私钥才能从中支出。</p>
      ${tbl(["比特币(传统 P2PKH)", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `最多 ${b} 个字符` : `${b} bytes`}`]))}
      <p>压缩公钥为 ${M.PUB_COMPRESSED} 字节(完整的点为 ${M.PUB_FULL} 字节)。先用 SHA-256 再用 RIPEMD-160 做哈希,得到 20 字节的<b>公钥哈希</b>。再加上一个版本字节和 4 字节的<b>校验和</b>,并用 <b>Base58</b>(数字和字母,去掉长得相似的 0、O、I 和 l)写出。输错的地址会通不过校验和,而不会把币发到无处可去的地方。</p>
      ${tbl(["以太坊", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>以太坊用 Keccak-256 对 ${M.ETH_STEPS[0][1]} 字节的公钥做哈希,保留最后 20 个字节,写成 <code>0x</code> 加 40 个十六进制数字。</p>
      <p>对密钥做哈希还有一个额外的好处:在所有者第一次花钱之前,公钥本身并不在链上,只有它的哈希。</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "公钥被哈希成地址",
  },
  {
    kicker: '2.7', title: "恢复短语", sub: "一个可以写下来的私钥",
    body: `
      <p class="lede">钱包把随机数变成一串单词(BIP 39),这样人们就可以把钱包里的所有密钥备份在纸上。</p>
      <p>从 ${M.ENT} 个随机位的<b>熵</b>开始。附加一个校验和:熵的 SHA-256 的前 ${M.CS} 位(${M.ENT} ÷ 32)。这 ${M.ENT + M.CS} 位被切成 ${M.WORDS} 组,每组 ${M.WORD_BITS} 位,每组是一个从 0 到 ${M.WORDLIST - 1} 的数,从一个包含 ${M.WORDLIST} 个词的固定词表中选出一个单词。</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>图中的例子(虚构的,不是任何人的钱包)给出上面的单词索引。如果熵是 256 位,再加 8 位校验和,就得到 24 个单词。</p>
      <p>这个短语被转换成种子(用 SHA-512 的 PBKDF2,2,048 轮),再由种子生成钱包需要的任意多个私钥。谁看到了这个短语,谁就控制所有这些密钥,所以它绝不能输入到网站里。</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} 位加校验和,切成 ${M.WORDS} 个单词`,
  },
];

export const PLATES = {
  privkey: { text: `私钥:1 到 n − 1 之间的一个随机数。谁知道它,谁就控制账户。`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["共享给", 'nobody']] },
  pubkey: { text: "公钥:私钥乘以生成元点。可以放心公开。", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "签名:消息的哈希和私钥(以及一个秘密随机数)生成签名。", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "验证:任何持有消息、签名和公钥的人都可以检查。", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `实数上的 y² = x³ + ${M.B}:有限域版本所建立的基础形状。`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "穿过曲线上两点的直线,恰好与曲线再交于一点。", facts: s => [["斜率 λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "被相加的两个点。", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q:直线上的第三个点,关于 x 轴反射。", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `满足 y² ≡ x³ + 7(mod ${M.FP})的每一个 (x, y)。`, facts: () => [['points', M.NPTS], ["群的阶", `${M.ORDER}(含 O)`]] },
  gen: { text: "生成元:所有人用同一个。它的倍数遍历整个群。", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G 通过反复相加得到。每一跳都落在看上去与上一个无关的地方。", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "公钥 Q = d·G。由 Q 求 d 就是离散对数问题。", facts: () => [["d(秘密)", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "玩具曲线上的 ECDSA:下面每个数都是模 n 算出来的。", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "涉及的点:G、公钥 Q、随机数点 R,以及验证者的 X,它必须等于 R。", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "随交易一起传送的签名。", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "同一把密钥用同一个随机数做的两个签名:相同的 r 暴露了这一点。", facts: () => [["r,两者相同", M.SIG.r], ["s₁、s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "关于 k 和 d 的两个线性方程,模 n 求解。", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "由公开数据恢复出的私钥。它所控制的每一枚币现在都可以被拿走。", facts: () => [['d', M.D_REC]] },
  btc: { text: "比特币的传统地址:SHA-256,然后 RIPEMD-160,一个版本字节,一个校验和,Base58。", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "以太坊的地址:公钥的 Keccak-256 哈希的最后 20 个字节。", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} 个随机位:其他一切都由它派生的秘密。`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `SHA-256(熵)的前 ${M.CS} 位:输错的单词通常能被发现。`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORDS} 组,每组 ${M.WORD_BITS} 位,每组是一个 ${M.WORDLIST} 词词表中某个单词的索引。`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};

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
    kicker: "第1章", title: "哈希函数", sub: "任何数据的指纹",
    body: `
      <p class="lede"><b>密码学哈希函数</b>接收任意长度的输入,返回一个简短的定长输出,即它的<b>摘要</b>。每条区块链都建立在哈希函数之上。</p>
      <p>比特币使用 <b>SHA-256</b>,由美国国家标准与技术研究院(NIST)于 2001 年发布,并在 2002 年纳入 FIPS 180-2 标准。它的摘要始终是 ${M.DIGEST_BITS} 位,写成 ${M.HEX_DIGITS} 个十六进制数字(每个数字 4 位)。</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>两个输入只差一个大写字母,而摘要之间看不出任何相似之处。一个五字节的单词和一条 ${M.bytesOf(M.INPUTS[2])} 字节的支付备注,输出都是 ${M.DIGEST_BITS} 位。</p>
      <p>本章讲的是什么让哈希函数有用:它必须让什么变得困难(1.1)、困难到什么程度(1.2)、SHA-256 内部如何工作(1.3),以及每条区块链都用它搭建的三种结构:<b>哈希指针</b>(1.4)、<b>默克尔树</b>(1.5)和<b>承诺</b>(1.6)。</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "一条消息输入 SHA-256,输出一个摘要",
  },
  {
    kicker: '1.1', title: "哈希必须保证什么", sub: "确定性、快速,并且难以逆向运行",
    body: `
      <p class="lede">哈希函数是<b>确定性的</b>(相同输入总是得到相同摘要),并且计算<b>很快</b>。密码学哈希函数还增加了三个必须困难的性质。</p>
      ${tbl(['property', "难以找到……"], [
        ["<b>原像抗性</b>", "任何一个摘要为给定值 <i>h</i> 的输入"],
        ["<b>第二原像抗性</b>", "另一个与给定输入摘要相同的不同输入"],
        ["<b>抗碰撞性</b>", "任意两个摘要相同的不同输入"]])}
      <p>碰撞必然存在:输入有无穷多个,而摘要只有 2<sup>${M.DIGEST_BITS}</sup> 个。所保证的是,没有人能<i>找到</i>碰撞。</p>
      <p>好的哈希还表现出<b>雪崩效应</b>:改变输入的一位,每个输出位都以二分之一的概率翻转。图中,“${esc(M.AV[0])}”和“${esc(M.AV[1])}”只差一个字符,而它们的摘要中有 <b>${M.AV_FLIP}/${M.DIGEST_BITS} 位</b>不同,接近你所预期的 ${M.DIGEST_BITS / 2}。</p>
      <p>这就是摘要可以当作指纹的原因:它不会泄露输入的哪一部分变了,只表明有地方变了。</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "改动一个字符,一半的位翻转",
  },
  {
    kicker: '1.2', title: "多难才算难?", sub: "暴力破解与生日界",
    body: `
      <p class="lede">对于理想的 <i>n</i> 位哈希,最好的攻击就是随机尝试输入。</p>
      <p>要命中一个给定的摘要(原像),大约需要尝试 2<sup><i>n</i></sup> 次:对 SHA-256 来说,2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup>。而要找到<i>任意</i>两个发生碰撞的输入,只需要约 2<sup><i>n</i>/2</sup> 次,因为每个新摘要都可能与之前任何一个匹配。这就是<b>生日界</b>:</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p>当 <i>N</i> = 365 个生日时,${M.HALF_DAYS} 个人就有超过一半的概率出现两人同一天生日。图中用的是一个玩具哈希,即 SHA-256 的前 ${M.TOY_BITS} 位(<i>N</i> = ${n0(M.TOY_N)})。概率在 <i>k</i> = ${M.HALF_TOY} 时超过一半,约为 1.18√<i>N</i>。依次对“tx 0”“tx 1”……做哈希,在第 ${FC.tries} 次尝试时发现了第一个真正的碰撞:“tx ${FC.a}”和“tx ${FC.b}”都以 <code>${FC.h}</code> 开头。</p>
      <p>对 SHA-256 来说,√<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> 次尝试,远远超出任何计算机的能力。较弱的哈希已经被攻破:第一个 SHA-1 碰撞于 2017 年公布,SHA-1 已不再被信任用于签名。</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "随着输出增多,碰撞的概率",
  },
  {
    kicker: '1.3', title: "SHA-256 内部", sub: "填充、分块与链接值",
    body: `
      <p class="lede">SHA-256 按 <b>${M.BLOCK_BITS} 位的块</b>读取输入。首先对消息做<b>填充</b>:先加一个 1 位,再补零,最后加上以 64 位数表示的消息长度,使总长度恰好是块的整数倍。</p>
      <p>图中的消息长 ${M.LONG_BYTES} 字节。加上填充(${M.PAD_BYTES} 字节)后,正好填满 ${M.LONG_BLOCKS} 个 64 字节的块。</p>
      <p>由八个 32 位字组成的<b>链接值</b>从固定常数 <i>H</i><sub>0</sub> 开始。<b>压缩函数</b>经过 ${M.ROUNDS} 轮加法、循环移位和按位逻辑运算,把一个块混入其中,再把结果传下去。最后一个链接值就是摘要。</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>这种设计(Merkle–Damgård)意味着,对一个巨大文件做哈希,每次只需要为一个块和一个链接值保留内存。比特币对区块头和交易 ID 做两次哈希,即 SHA-256 的 SHA-256。</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "各块被折叠进一个链接值",
  },
  {
    kicker: '1.4', title: "哈希指针", sub: "一条能暴露任何修改的链",
    body: `
      <p class="lede"><b>哈希指针</b>是对数据的引用,外加该数据的哈希。顺着它找到数据,你就能检查数据自指针生成以来有没有被改动。</p>
      <p>用哈希指针把记录连起来,就得到一条<b>哈希链</b>:每条记录保存它前一条记录的哈希,而它自己的哈希也涵盖这个保存的值。图中把 ${M.RECORDS.length} 条记录链接在一起。</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  前一个 ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} 哈希 ${M.CHAIN[i].slice(0, 8)}`))}
      <p>现在有人把记录 ${M.TAMPER.k + 1} 改成“${esc(M.TAMPER.to)}”。它的哈希变了,所以记录 ${M.brokenLink + 1} 中保存的指针不再匹配。要掩盖这次修改,伪造者还必须重写之后的每一条记录,一直到最新的一条。</p>
      <p>因此,只要记住<b>最新的哈希</b>,就能发现历史中任何位置的改动。Stuart Haber 和 W. Scott Stornetta 在 1991 年用这种方法给文档加时间戳;区块链就是由区块组成的哈希链。</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "一次修改会使下一个指针断裂",
  },
  {
    kicker: '1.5', title: "默克尔树", sub: "许多交易共用一个哈希,以及简短的证明",
    body: `
      <p class="lede"><b>默克尔树</b>(Ralph Merkle,1979 年)把许多条目哈希成一个值。先对每个条目做哈希得到叶子,再把叶子两两配对做哈希,再把得到的哈希两两配对,一直向上,直到得到唯一的<b>默克尔根</b>。</p>
      <p>图中的树在 ${M.DEPTH} 层中容纳 ${M.TXS.length} 笔交易;它的根以 <code>${M.ROOT.slice(0, 12)}</code> 开头。改动任何一笔交易,根都会改变。(当某一层的哈希个数为奇数时,比特币把最后一个与它自己配对。)</p>
      <p>要证明“${esc(M.TXS[M.PROVE])}”在这棵树里,只需发送<b>每一层的兄弟哈希</b>:共 ${M.PROOF.length} 个哈希。验证者对该交易做哈希,依次与每个兄弟哈希组合,再把结果与它已经信任的根比较。这里两者匹配。</p>
      ${tbl(['transactions', "证明中的哈希数"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>证明的大小随条目个数的 log<sub>2</sub> 增长。轻钱包只保存区块头(每个区块头含有默克尔根),并请求这些简短的证明:这就是比特币白皮书中的<b>简化支付验证</b>。</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "一棵默克尔树和一个含三个哈希的证明",
  },
  {
    kicker: '1.6', title: "承诺", sub: "现在封存一个值,以后再打开",
    body: `
      <p class="lede"><b>承诺</b>让你现在固定一个值而不展示它,以后再证明它是什么。发布 <i>c</i> = H(salt ‖ value);之后公开盐和值,任何人都可以重新哈希并比较。</p>
      <p>它必须<b>隐藏</b>(<i>c</i> 不泄露关于该值的任何信息)并且<b>绑定</b>(你无法把它打开成另一个值)。绑定性来自抗碰撞性。隐藏性需要<b>随机盐</b>:没有盐,任何人都可以对“heads”和“tails”做哈希,看看哪个匹配。</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   已发布`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>图中,承诺者用盐 <code>${M.COMMIT.salt}</code> 封存“${M.COMMIT.guess}”,发布哈希,之后公开两者;验证者重新哈希的结果匹配。</p>
      <p>一个相关的性质是<b>谜题友好性</b>(puzzle-friendliness),它指出,要找到哈希落在目标范围内的输入,除了多次尝试之外没有捷径:这正是工作量证明所依赖的(第 4 章)。</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "加盐的承诺,先发布,再打开",
  },
];

export const PLATES = {
  input: { text: "任何数据:文本、文件、交易。哈希函数把它当作字节来读取。", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256:确定性、快速,并且其输出看起来是随机的。", facts: () => [["块大小", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "摘要,即输入的指纹。输入的任何改动都会使它完全改变。", facts: s => [["摘要开头", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "两个摘要的 256 位逐位比较。红色的位不同。", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["全部 256 位", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "两条只差一个字符的消息。", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `${M.TOY_BITS} 位哈希的 n 个输出中,至少有两个相等的概率。`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "概率超过一半的位置:约为可能输出个数的平方根的 1.18 倍。", facts: () => [['N', n0(M.TOY_N)], ["概率为 ½ 时的 n", M.HALF_TOY]] },
  first: { text: "一个真实的碰撞,通过对“tx 0”“tx 1”……做哈希并保留前 16 位找到。", facts: () => [['inputs', `tx ${FC.a}、tx ${FC.b}`], ["共有的 16 位", FC.h], ['tries', FC.tries]] },
  blocks: { text: "填充后的消息:一个 1 位、若干零,以及以 64 位数表示的长度。", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `压缩函数:${M.ROUNDS} 轮把一个 ${M.BLOCK_BITS} 位的块混入链接值。`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "在块与块之间传递的八个 32 位字。它从固定常数 H₀ 开始;最后一个就是摘要。", facts: () => [["H₀ 开头", M.LONG_CHAIN[0].slice(0, 16)], ["摘要开头", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "每条记录保存它的数据和前一条记录的哈希;它自己的哈希涵盖这两者。", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "哈希指针:前一条记录在哪里,以及它的哈希是什么。", facts: () => [["最新的哈希", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "事后的修改。它改变了这条记录的哈希,因此使下一条记录的指针断裂。", facts: () => [["改为", esc(M.TAMPER.to)], ["新哈希开头", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "各个交易,每个都做了哈希:树的叶子。", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "每个节点是其两个子节点拼接后的哈希。", facts: () => [['levels', M.DEPTH]] },
  root: { text: "默克尔根:只要有任何一笔交易改变,这个哈希就会改变。比特币把它放进区块头。", facts: () => [["根开头", M.ROOT.slice(0, 16)]] },
  proof: { text: "一笔交易的证明:每层一个兄弟哈希。向上重新哈希,并与根比较。", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["发送的哈希", M.PROOF.length], ['result', M.PROOF_OK ? "与根匹配" : "不匹配"]] },
  committer: { text: "承诺者在揭示之前,对猜测的值和随机盐保密。", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "承诺:H(salt + guess)。具有隐藏性(得益于盐)和绑定性(得益于抗碰撞性)。", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "验证者持有承诺,揭示之后重新对 salt + guess 做哈希来核对。", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "等待揭示"]] },
};

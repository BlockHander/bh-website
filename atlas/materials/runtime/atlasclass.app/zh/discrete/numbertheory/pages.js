// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RSA;
const neg = x => (x < 0 ? `(−${-x})` : String(x));

export const PAGES = [
  {
    kicker: "第 5 章", title: "数论", sub: "整数，被分开",
    body: `
      <p class="lede">现在是 ${M.START} 点。${M.ADD} 小时后是 ${M.END} 点，而不是 ${M.START + M.ADD} 点。钟表是按<b>模 12</b> 计数的：它只保留除以 12 之后的余数。</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>同样的算术告诉你，星期一之后的第 ${M.DAYS_AHEAD} 天是${M.DAY_AFTER}，因为 ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}：整数周不改变什么，多出来的 ${M.mod(M.DAYS_AHEAD, 7)} 天才使星期往后推。</p>
      <p>数论通过整除和余数来研究整数。它曾被称为最纯粹的数学，如今却保护着互联网上几乎每一条连接：本章末尾的 RSA 系统完全由这些思想构建而成。</p>
      <p>本章内容包括：整除与质数（5.1）、最大公约数与欧几里得算法（5.2）、模运算（5.3）、逆元与费马小定理（5.4）以及 RSA（5.5）。</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "模 12 的算术",
  },
  {
    kicker: '5.1', title: "整除与质数", sub: "埃拉托斯特尼筛法",
    body: `
      <p class="lede">对于整数 <i>a</i> ≠ 0 和 <i>b</i>，如果对某个整数 <i>k</i> 有 ${t("b = ak")}，就称 <i>a</i> <b>整除</b> <i>b</i>，记作 ${t("a \\mid b")}。这时 <i>a</i> 是 <i>b</i> 的<b>约数</b>（因数），<i>b</i> 是 <i>a</i> 的<b>倍数</b>。</p>
      <p><b>带余除法。</b>对任意整数 <i>a</i> 和正整数 <i>d</i>，存在唯一的 <i>q</i> 和 <i>r</i>，使 ${t("a = dq + r")} 且 ${t("0 \\le r < d")}。余数 <i>r</i> 就是 ${t("a \\bmod d")}。</p>
      <p>整数 <i>p</i> &gt; 1，如果它的正约数只有 1 和 <i>p</i>，就叫<b>质数</b>；否则叫<b>合数</b>。1 既不是质数也不是合数。</p>
      <p><b>算术基本定理：</b>每个大于 1 的整数都可以唯一地写成质数的乘积（不计顺序）。${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}。</p>
      <p><b>埃拉托斯特尼筛法</b>可以找出不超过 <i>n</i> 的所有质数：划去 2 的倍数（但保留 2），再划去剩下的下一个数 3 的倍数，然后是 5，依此类推。留下来的就是质数。只需用不超过 ${t('\\sqrt{n}')} 的质数去筛就够了，因为合数必有一个不超过其平方根的因数。对于 <i>n</i> = ${M.SIEVE_N}，这意味着 ${M.SIEVERS.join(', ')}，留下 ${M.PRIMES.length} 个质数：</p>
      <p>${M.PRIMES.join(', ')}。</p>
      <p>质数有无穷多个（欧几里得，第 2 章），但它们越来越稀疏：<b>质数定理</b>说明，在 <i>x</i> 附近，大约每 ${t("\\ln x")} 个数中有 1 个是质数。</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "埃拉托斯特尼筛法",
  },
  {
    kicker: '5.2', title: "最大公约数", sub: "欧几里得算法",
    body: `
      <p class="lede"><b>最大公约数</b> ${t("\\gcd(a, b)")} 是同时整除 <i>a</i> 和 <i>b</i> 的最大整数。最大公约数为 1 的两个数<b>互质</b>。</p>
      <p>对大数逐个列出约数很慢。<b>欧几里得算法</b>（《几何原本》第七卷，约公元前 300 年）很快，它依据的是一个事实：${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")}，因为任何同时整除 <i>a</i> 和 <i>b</i> 的数也整除 ${t("a - qb")}。做除法，保留余数，重复，直到余数为 0：</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>最后一个非零余数就是最大公约数：${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}。</p>
      <p>图中把它画成几何图形。从一个 ${M.GA} × ${M.GB} 的长方形中切下能放进去的最大的正方形（两个边长为 ${M.GB} 的正方形），再从剩下的部分（${M.STEPS[0][3]} × ${M.GB}）中再切下最大的正方形，依此类推。最后恰好放得下的正方形边长为 ${M.GCD}，用 ${M.GCD} 个这样的正方形就能铺满整个长方形。</p>
      <p><b>裴蜀等式：</b>最大公约数总可以表示为这两个数的线性组合。把各步倒着做，${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}。5.4 中就是这样求逆元的。</p>
      <p><b>最小公倍数</b>随之而来：${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}，这里是 ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}。</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "从长方形切出的正方形",
  },
  {
    kicker: '5.3', title: "模运算", sub: "模 n 同余",
    body: `
      <p class="lede">整数 <i>a</i> 和 <i>b</i> <b>模 n 同余</b>，记作 ${t("a \\equiv b \\pmod n")}，当 <i>n</i> 整除 ${t("a - b")} 时：它们除以 <i>n</i> 的余数相同。这就是 3.4 中的等价关系，共有 <i>n</i> 个等价类。</p>
      <p>同余关系与加法和乘法相容。如果 ${t("a \\equiv b")} 且 ${t("c \\equiv d \\pmod n")}，那么</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>所以你可以在每一步都取余，使数保持很小。${t('7^{100}')} 的末位数字：7 的幂的末位是 7、9、3、1、7……每 4 个一循环，而 100 是 4 的倍数，所以 ${t('7^{100}')} 的末位是 ${M.powmod(7, 100, 10)}。</p>
      <p>图中是<b>模 7 乘法表</b>。每一行恰好把每个非零剩余各列出一次，所以每一行都含有 1：每个非零数都有一个搭档，二者的乘积为 1。这是因为 7 是质数。</p>
      <p>模 6 就不行了。2 的那一行是 ${M.ROW2_MOD6.join(', ')}：它永远到不了 1，因为 ${t("\\gcd(2, 6) = 2")}。</p>
      <p>日常用途：校验码（ISBN-13 有效，当它各位数字的加权和 ≡ 0 mod 10 时）、哈希表（把键存放在位置 ${t("k \\bmod m")}）以及日历。</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "模 7 乘法",
  },
  {
    kicker: '5.4', title: "逆元与费马小定理", sub: "除法，模 n",
    body: `
      <p class="lede"><i>a</i> 模 <i>n</i> 的<b>逆元</b>是满足 ${t("a \\bar a \\equiv 1 \\pmod n")} 的数 ${t("\\bar a")}。有了它就可以做除法：把 ${t("ax \\equiv b")} 解为 ${t("x \\equiv \\bar a b")}。</p>
      <p>逆元存在，恰当 ${t("\\gcd(a, n) = 1")}，而裴蜀等式（5.2）可以把它求出来：如果 ${t("sa + tn = 1")}，那么 ${t("sa \\equiv 1")}。模 7 时，3 的逆元是 ${M.inverse(3, 7)}，因为 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1。</p>
      <p><b>费马小定理</b>（1640 年）：如果 <i>p</i> 是质数，且 <i>p</i> 不整除 <i>a</i>，那么</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>图中反复乘以 ${M.BASE}，并模 ${M.P7}：${M.POWERS.join(', ')}。经过 ${M.P7 - 1} 步后又回到 1，所以 ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}。这里各次幂遍历了每个非零剩余，所以 3 是模 7 的<b>原根</b>。</p>
      <p>为什么成立：把剩余 1, …, <i>p</i> − 1 都乘以 <i>a</i>，只是把它们重新排列（5.3 中乘法表的每一行都是一种重排）。所以乘积相等：${t("a^{p-1}(p-1)! \\equiv (p-1)!")}，约去 ${t('(p-1)!')} 就得到 ${t("a^{p-1} \\equiv 1")}。</p>
      <p>由此推出：${t('a^{p-2}')} 是 <i>a</i> 模 <i>p</i> 的逆元。而且巨大的幂也能化简：${t("3^{100} \\bmod 7")}：100 = 6 · 16 + 4，所以它是 ${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)}。</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "3 的幂，模 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "一把公开的锁，只有一把钥匙能打开",
    body: `
      <p class="lede">1977 年，李维斯特、沙米尔和阿德曼发表了一种方法，让任何人都能向素未谋面的人发送秘密。它的安全性依赖于一种不对称性：把两个大质数相乘很容易，而把乘积重新分解成它们则被认为非常困难。</p>
      <p><b>生成密钥</b>（用较小的质数，以便检验运算）：</p>
      <ol>
        <li>选取质数 <i>p</i> = ${R.p}，<i>q</i> = ${R.q}。于是 <i>n</i> = <i>pq</i> = ${R.n}。</li>
        <li>计算 ${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi}。</li>
        <li>选取满足 ${t("\\gcd(e, \\varphi) = 1")} 的 <i>e</i>：<i>e</i> = ${R.e}。</li>
        <li>求 <i>d</i>，即 <i>e</i> 模 φ 的逆元（5.4）：<i>d</i> = ${R.d}，因为 ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1。</li>
      </ol>
      <p>公开<b>公钥</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e})。保密<b>私钥</b> <i>d</i> = ${R.d}。</p>
      <p><b>加密</b>消息 <i>m</i> &lt; <i>n</i>：${t("c = m^e \\bmod n")}。对于 <i>m</i> = ${R.m}：${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}。</p>
      <p><b>解密：</b>${t("m = c^d \\bmod n")}：${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}，又得到原来的消息。</p>
      <p>它之所以有效，是因为 ${t("ed \\equiv 1 \\pmod{\\varphi}")}，而费马定理（欧拉形式）使 ${t("m^{ed} \\equiv m \\pmod n")}。要找到 <i>d</i>，攻击者需要 φ，而这需要知道 <i>p</i> 和 <i>q</i>。这里任何人都能分解 ${R.n}；真实的密钥使用几百位长的质数，目前没有已知的方法能在普通计算机上于有用的时间内完成。</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "通过 RSA 传送消息",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "模 12 的整数：十二个剩余排成一圈，所以数过 12 就绕回来。", facts: () => [['residues', 12]] },
  hand: { text: `指针从 ${M.START} 点走过 ${M.ADD} 小时。`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `1 到 ${M.SIEVE_N} 的数。依次划去 ${M.SIEVERS.join(', ')} 的倍数；留下来的（蓝色）是质数。`, facts: () => [['primes', M.PRIMES.length], ["用来筛的质数", M.SIEVERS.join(', ')]] },
  rect: { text: `一个 ${M.GA} × ${M.GB} 的长方形：它的两边就是这两个数。`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "切下能放进去的最大的正方形，一次又一次地切。最后一个正方形的边长整除此前的所有边长。", facts: s => [["已切出的正方形", M.gcdAt(at(s, 'gcd')).k], ["最后的边长", M.GCD]] },
  modTable: { text: "a, b = 1 到 6 时，乘积 a · b 模 7 的值。每一行都恰好含 1 到 6 各一次，所以每个数都有逆元。", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "模 7 的剩余 0 到 6。", facts: () => [['modulus', M.P7]] },
  powers: { text: `${M.BASE} 的幂，模 ${M.P7}：每一步乘以 ${M.BASE}。经过 ${M.P7 - 1} 步后这个幂为 1，正如费马定理所说。`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "消息，编码成一个小于 n 的数。", facts: () => [['m', R.m]] },
  keys: { text: "公钥 (n, e) 加密；私钥 d 解密。d 是 e 模 (p − 1)(q − 1) 的逆元。", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "密文：窃听者看到的内容。", facts: () => [['c', R.c]] },
};

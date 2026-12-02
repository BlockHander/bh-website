// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const [m7, m5] = M.ODD;

export const PAGES = [
  {
    kicker: "第 2 章", title: "证明与归纳法", sub: "为什么只检验例子是不够的",
    body: `
      <p class="lede">1772 年，莱昂哈德·欧拉注意到，对于 <i>n</i> = 0, 1, 2, 3, …，${t("n^2 + n + 41")} 的值都是质数。图中把每个值画成一根柱条，是质数时为蓝色。</p>
      <p>它连续 40 个值都是质数，<i>n</i> = 0 到 ${M.FIRST_FAIL - 1}。然后在 <i>n</i> = ${M.FIRST_FAIL} 时得到 ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}。（到那时它必然失效：<i>n</i> = 40 时公式是 40 · 41 + 41 = 41 · 41。）</p>
      <p>四十个验证的例子，并没有使“总是质数”这个断言成立。<b>证明</b>是说明一个命题在每一种情形下都成立的论证，由定义、公理和已证明的命题构成，每一步都按推理规则（第 1 章）得出。</p>
      <p>本章是一套证明方法的工具箱：直接证明（2.1）、逆否证明与反证法（2.2）、数学归纳法（2.3）和强归纳法（2.4），以及归纳法如何出错（2.5）。</p>`,
    cam: cam('open'), lit: 'bars', look: {}, scene: 'open',
    fig: "质数，质数，质数……不是质数",
  },
  {
    kicker: '2.1', title: "直接证明", sub: "从假设出发，一步一步推到结论",
    body: `
      <p class="lede">要直接证明 <i>p</i> → <i>q</i>，就假设 <i>p</i>，再用定义和已知事实推出 <i>q</i>。</p>
      <p>证明靠定义来支撑。整数 <i>n</i> 是<b>偶数</b>，如果对某个整数 <i>k</i> 有 ${t("n = 2k")}；是<b>奇数</b>，如果 ${t("n = 2k + 1")}。</p>
      <p><b>命题。</b>两个奇数的和是偶数。</p>
      <p><b>证明。</b>设这两个奇数为 ${t("2a + 1")} 和 ${t("2b + 1")}，其中 <i>a</i> 和 <i>b</i> 是整数。则</p>
      <div class="eq">${tex(String.raw`(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).`)}</div>
      <p>因为 ${t("a + b + 1")} 是整数，所以这个和是偶数。∎</p>
      <p>图中以 ${m7} 和 ${m5} 为例画出：每个奇数都是若干对单位再多出一个（红色）。合在一起，两个多出来的单位又组成一对：${m7} + ${m5} = ${M.SUM} = 2 · ${M.SUM / 2}。图只是一种情形；代数则一次涵盖了所有的 <i>a</i> 和 <i>b</i>。</p>
      <p>注意字母的用法：两个<i>不同</i>的字母 <i>a</i> 和 <i>b</i>。如果把两个奇数都写成 ${t("2k + 1")}，就悄悄地假设了它们相等，只证明了 ${t("n + n")} 是偶数。</p>`,
    cam: cam('direct'), lit: 'odds', look: {}, scene: 'direct',
    fig: "奇数加奇数",
  },
  {
    kicker: '2.2', title: "逆否证明与反证法", sub: "从另一面来证明命题",
    body: `
      <p class="lede">直接证明走不通时，有两种间接方法可以帮忙。</p>
      <p><b>逆否证明。</b>因为 <i>p</i> → <i>q</i> ≡ ¬<i>q</i> → ¬<i>p</i>（1.2），可以改证后者。<b>命题：</b>如果 ${t('n^2')} 是偶数，那么 <i>n</i> 是偶数。<b>证明：</b>设 <i>n</i> 是奇数，${t("n = 2k + 1")}。则 ${t("n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1")} 是奇数。所以奇数 <i>n</i> 给出奇数 ${t('n^2')}，这就是逆否命题。∎</p>
      <p><b>反证法。</b>假设命题为假，推出不可能的结果。<b>命题：</b>${t(String.raw`\sqrt{2}`)} 是无理数。<b>证明：</b>设 ${t(String.raw`\sqrt{2} = a/b`)} 为最简分数。则 ${t("a^2 = 2b^2")}，所以 ${t('a^2')} 是偶数，所以 <i>a</i> 是偶数（刚刚证明的命题）：${t("a = 2c")}。于是 ${t("4c^2 = 2b^2")}，所以 ${t("b^2 = 2c^2")}，<i>b</i> 也是偶数。两者都是偶数，与最简分数矛盾。∎</p>
      <p><b>欧几里得对质数有无穷多个的证明</b>（《几何原本》第九卷，命题 20）是另一个经典例子。假设质数只有 ${t("p_1, \\dots, p_k")}。令 ${t("N = p_1 p_2 \\cdots p_k + 1")}。<i>N</i> 除以任何一个 ${t('p_i')} 都余 1，所以它们都不整除 <i>N</i>。但 <i>N</i> &gt; 1 有某个质因数，它不在这个列表里：矛盾。</p>
      ${tbl(["用到的质数", "<i>N</i>", "<i>N</i> 的因数"], M.EUCLID.map(([k, N, f]) => [M.PRIMES.slice(0, k).join(', '), N, f.join(' × ')]))}
      <p>注意：<i>N</i> 本身不一定是质数。取前 ${M.NOT_PRIME_K} 个质数时，${M.EUCLID[M.NOT_PRIME_K - 1][1]} = ${M.EUCLID[M.NOT_PRIME_K - 1][2].join(' × ')}。这个证明只要求 <i>N</i> 的质因数是新的。</p>`,
    cam: cam('contra'), lit: 'newPrime', look: {}, scene: 'contra',
    fig: "欧几里得的质数",
  },
  {
    kicker: '2.3', title: "数学归纳法", sub: "第一块多米诺骨牌，以及每一块都推倒下一块",
    body: `
      <p class="lede">要对每个整数 <i>n</i> ≥ 1 证明命题 <i>P</i>(<i>n</i>)，<b>归纳法</b>要证明两件事：</p>
      <ul>
        <li><b>奠基步骤：</b><i>P</i>(1) 为真；</li>
        <li><b>归纳步骤：</b>对每个 <i>k</i> ≥ 1，如果 <i>P</i>(<i>k</i>) 为真（这是<b>归纳假设</b>），那么 <i>P</i>(<i>k</i> + 1) 为真。</li>
      </ul>
      <p>于是 <i>P</i>(1) 推出 <i>P</i>(2)，进而推出 <i>P</i>(3)，依此类推，就像一排多米诺骨牌。</p>
      <p><b>命题。</b>对每个 <i>n</i> ≥ 1，${t(String.raw`1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}`)}。</p>
      <p><b>奠基。</b>${t(String.raw`1 = \tfrac{1 \cdot 2}{2}`)}。</p>
      <p><b>归纳步骤。</b>假设 ${t(String.raw`1 + \cdots + k = \tfrac{k(k+1)}{2}`)}。在两边都加上 ${t("k + 1")}：</p>
      <div class="eq">${tex(String.raw`1 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2},`)}</div>
      <p>这正是 ${t("k + 1")} 的公式。∎</p>
      <p>图中说明了这个公式为什么成立。这个和是一个有 <i>n</i> 列的阶梯。把第二个倒过来的阶梯放在上面，拼成一个边长为 <i>n</i> 和 <i>n</i> + 1 的长方形，所以这个和的两倍是 ${t('n(n+1)')}。对于 <i>n</i> = ${M.NMAX}：1 + 2 + … + ${M.NMAX} = ${M.NMAX} · ${M.NMAX + 1} / 2 = ${M.tri(M.NMAX)}。据说年少的高斯就是这样求出 1 + … + 100 = ${M.tri(100)} 的。</p>`,
    cam: cam('induct'), lit: 'copy', look: {}, scene: 'induct',
    fig: "翻倍的阶梯",
  },
  {
    kicker: '2.4', title: "强归纳法", sub: "依赖此前的每一种情形，而不只是最后一种",
    body: `
      <p class="lede">在<b>强归纳法</b>中，归纳步骤可以假设对<i>每一个</i>不超过 <i>k</i> 的 <i>j</i>，<i>P</i>(<i>j</i>) 都成立，而不只是 <i>P</i>(<i>k</i>)。它证明的命题与普通归纳法相同，但有些证明需要往回追溯得更远。</p>
      <p><b>命题。</b>${M.FROM} 分及以上的每一种邮资，都可以由 ${M.STAMPS[0]} 分和 ${M.STAMPS[1]} 分的邮票组成。</p>
      <p><b>奠基。</b>四种情形，${M.BASES.join(', ')}：</p>
      ${tbl(['cents', 'stamps'], M.BASES.map(n => [n, M.make(n).join(' + ')]))}
      <p><b>归纳步骤。</b>设 <i>k</i> ≥ ${M.BASES.at(-1)}，并假设从 ${M.FROM} 到 <i>k</i> 的每个数额都能组成。那么 ${t("k + 1 - 4 = k - 3")} 至少是 ${M.FROM}，至多是 <i>k</i>，所以它能组成；再加一张 4 分邮票，就得到 ${t("k + 1")}。∎</p>
      <p>这一步往回追溯了四种情形，所以需要四个奠基。图中从 ${M.FROM + 4} 起，每一行都是它上面第四行再加一张红色的 4 分邮票。</p>
      <p>这个下界是精确的：${M.LAST_GAP} 分组不成（${M.NO_WAY.slice(0, -1).join(', ')} 分也组不成）。强归纳法也可以用来证明每个整数 ≥ 2 都是质数的乘积：<i>k</i> + 1 要么是质数，要么是两个较小的数的乘积，而这两个数都被归纳假设所涵盖。</p>`,
    cam: cam('strong'), lit: 'stampRows', look: {}, scene: 'strong',
    fig: "用 4 分和 5 分邮票组成的邮资",
  },
  {
    kicker: '2.5', title: "归纳法出错的时候", sub: "所有的马都是同一种颜色吗？",
    body: `
      <p class="lede">归纳证明的好坏，取决于其中最薄弱的一步。乔治·波利亚那个著名的错误证明表明，某一步如何在某个 <i>k</i> 值上悄悄失效。</p>
      <p><b>“命题。”</b>在任意一群 <i>n</i> 匹马中，所有的马颜色都相同。</p>
      <p><b>“奠基。”</b>一匹马与它自己颜色相同。成立。</p>
      <p><b>“步骤。”</b>取 <i>k</i> + 1 匹马。由假设，前 <i>k</i> 匹是同一种颜色，后 <i>k</i> 匹也是。两组有重叠，所以全部 <i>k</i> + 1 匹颜色相同。</p>
      <p>漏洞：这两组共有 ${t("k - 1")} 匹马。当 <i>k</i> + 1 = ${M.HMAX} 时它们共有 ${M.overlap(M.HMAX)} 匹，但当 <i>k</i> + 1 = 2 时它们<b>一匹也没有</b>共有：第一匹马和第二匹马是两个分开的组，没有什么能把它们的颜色联系起来。从 1 到 2 的这一步不成立，所以之后的每一块多米诺骨牌都没有被推倒。</p>
      <p>教训：归纳步骤必须对从起点往后的<b>每一个</b> <i>k</i> 都成立。要亲手检验这一步的最小情形。</p>
      <p><b>反例</b>是证明命题为假的另一种方法：找到一个使它不成立的情形，就像欧拉多项式的 <i>n</i> = ${M.FIRST_FAIL} 那样。</p>`,
    cam: cam('horses'), lit: 'overlap', look: {}, scene: 'horses',
    fig: "从 1 到 2 的这一步",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bars: { text: "n = 0 到 40 时的 n² + n + 41。蓝色：质数。红色的柱条是第一个不是质数的值。", facts: s => { const k = M.openAt(at(s, 'open')).k; return [['n', k], ['value', M.euler(k)], ['prime', M.isPrime(M.euler(k)) ? 'yes' : 'no']]; } },
  odds: { text: `两个奇数，${m7} = 2·${M.halves(m7)} + 1 和 ${m5} = 2·${M.halves(m5)} + 1，画成成对的单位，各多出一个单位。两个多出来的单位配成一对。`, facts: () => [['sum', M.SUM], ['pairs', M.SUM / 2]] },
  primes: { text: "一列质数，假设它包含了所有质数。", facts: s => [["用到的质数", M.contraAt(at(s, 'contra')).k]] },
  euclidN: { text: "N = 所列质数的乘积加 1。所列的每个质数都余 1，所以没有一个整除 N。", facts: s => [['N', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][1]]] },
  newPrime: { text: "N 的一个质因数。它不可能在列表中，所以这个列表并不包含所有质数。", facts: s => [['factors', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][2].join(' × ')]] },
  stairs: { text: "和 1 + 2 + … + n，画成有 n 列的阶梯。", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['n', n], ['sum', M.triSum(n)]]; } },
  copy: { text: "把同样的阶梯翻过来。它与第一个阶梯拼成一个 n × (n + 1) 的长方形，所以这个和的两倍是 n(n + 1)。", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['rectangle', `${n} × ${n + 1} = ${n * (n + 1)}`]]; } },
  stampRows: { text: `从 ${M.FROM} 到 ${M.SROWS.at(-1)} 分的邮资。前四行是奠基；之后的每一行，都是在它上面第四行的基础上加一张 4 分邮票。`, facts: () => [['bases', M.BASES.join(', ')], ["不能组成的最大值", `${M.LAST_GAP}¢`]] },
  horses: { text: "一排 n + 1 匹马，分成前 n 匹和后 n 匹。", facts: s => [['horses', M.horsesAt(at(s, 'horses')).n1]] },
  overlap: { text: "n 匹的两个组。论证需要两组中有一匹共有的马；只有 2 匹马时，没有这样的马。", facts: s => { const n1 = M.horsesAt(at(s, 'horses')).n1; return [['shared', M.overlap(n1)]]; } },
};

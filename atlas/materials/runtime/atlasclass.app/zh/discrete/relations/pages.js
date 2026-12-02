// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: "第 3 章", title: "集合、函数与关系", sub: "数学的名词",
    body: `
      <p class="lede"><b>集合</b>是由互不相同的对象组成的整体，这些对象是它的<b>元素</b>。数学中几乎所有对象，从数系到图再到数据库的表，都是用集合构造出来的。</p>
      <p>图中的<b>全集</b>是 <i>U</i> = ${set([1, 2, '…', 12])}。集合 <i>A</i> 含有 2 的倍数，集合 <i>B</i> 含有 3 的倍数：</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>每个数落入它所在的区域。${M.INTER.join(' and ')} 同时属于两个集合，因为它们是 6 的倍数。有四个数，${set(M.members(M.OPS[3][2]))}，两个集合都不属于。这样的图叫做<b>维恩图</b>。</p>
      <p>记号：${t("x \\in A")} 表示 <i>x</i> 是 <i>A</i> 的元素；${t("A \\subseteq B")} 表示 <i>A</i> 的每个元素都在 <i>B</i> 中；${t('|A|')} 是元素的个数（这里是 ${t(`|A| = ${M.A.length}`)}）；∅ 是<b>空集</b>。顺序和重复都无关紧要：{1, 2} = {2, 1, 1}。</p>
      <p>本章内容包括：集合的运算（3.1）、函数（3.2）、无限集的大小（3.3），以及关系，其中有等价关系（3.4）和偏序（3.5）。</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "2 的倍数和 3 的倍数",
  },
  {
    kicker: '3.1', title: "集合的运算", sub: "并集、交集、差集、补集",
    body: `
      <p class="lede">集合的组合方式与命题很相似（第 1 章），<i>或</i>、<i>且</i>、<i>非</i>分别变成并集、交集和补集。</p>
      ${tbl(['operation', 'members', 'here'], [
        ["并集 <i>A</i> ∪ <i>B</i>", "属于 <i>A</i> 或 <i>B</i>（或两者）", set(M.UNION)],
        ["交集 <i>A</i> ∩ <i>B</i>", "同时在 A 和 B 中", set(M.INTER)],
        ["差集 <i>A</i> − <i>B</i>", "属于 <i>A</i> 但不属于 <i>B</i>", set(M.members(M.OPS[2][2]))],
        ["补集 <i>A</i>ᶜ", "属于 <i>U</i> 但不属于 <i>A</i>", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>数并集的个数。</b>把 |<i>A</i>| 和 |<i>B</i>| 相加，交集被数了两次，所以要减去一次：</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>这里 ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}。这是<b>容斥原理</b>（第 4 章）最简单的情形。</p>
      <p>德摩根律对集合也成立：${t("(A \\cup B)^c = A^c \\cap B^c")}。图中，并集的补集是 ${set(M.members(M.OPS[3][2]))}：既不是偶数也不是 3 的倍数的那些数。</p>
      <p>还有两种构造。<b>幂集</b> 𝒫(<i>S</i>) 是 <i>S</i> 的所有子集构成的集合；有 <i>n</i> 个元素的集合有 ${t('2^n')} 个子集，因为每个元素要么在子集里，要么不在（对于 {<i>a</i>, <i>b</i>, <i>c</i>}：${M.POW}）。<b>笛卡尔积</b> ${t("A \\times B")} 是有序对 (<i>a</i>, <i>b</i>) 的集合，并且 ${t("|A \\times B| = |A| \\cdot |B|")}：这里有 ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} 个有序对。</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "四种运算",
  },
  {
    kicker: '3.2', title: "函数", sub: "单射、满射，以及两者兼备",
    body: `
      <p class="lede"><b>函数</b> ${t("f: X \\to Y")} 给<b>定义域</b> <i>X</i> 中的每个元素，恰好指定<b>陪域</b> <i>Y</i> 中的一个元素。<i>X</i> 的每个元素都恰有一条箭头射出；<i>Y</i> 的元素可以被任意多条箭头指向。</p>
      <ul>
        <li><b>单射</b>（one-to-one）：<i>X</i> 中没有两个元素去往同一处。${t("f(a) = f(b) \\Rightarrow a = b")}。</li>
        <li><b>满射</b>（onto）：<i>Y</i> 的每个元素都被取到。被取到的值构成的集合是<b>值域</b>。</li>
        <li><b>双射</b>两者兼备：是一种完美的配对。只有双射才有<b>反函数</b> ${t('f^{-1}')}，它把箭头反向。</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>图中轮流展示四种函数。红色标出被取到两次（不是单射）或一次也没被取到（不是满射）的陪域元素。</p>
      <p>在有限集上，计数能决定很多事：单射需要 ${t("|X| \\le |Y|")}，满射需要 ${t("|X| \\ge |Y|")}，双射需要 ${t("|X| = |Y|")}。把第一个事实反过来说，就是抽屉原理（第 4 章）。</p>
      <p><b>复合函数</b> ${t("g \\circ f")} 先作用 <i>f</i>，再作用 <i>g</i>：${t("(g \\circ f)(x) = g(f(x))")}。</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "四个函数",
  },
  {
    kicker: '3.3', title: "基数与无穷", sub: "有些无穷集比另一些更大",
    body: `
      <p class="lede">如果两个集合之间存在双射，就说它们有相同的<b>基数</b>。对有限集，这只是说元素个数相同。对无限集，结论却出人意料。</p>
      <p>如果一个集合是有限的，或者与自然数集 ℕ = {0, 1, 2, …} 有相同的基数，它就是<b>可数</b>的：它的元素可以列成第一个、第二个、第三个……</p>
      <p>整数集 ℤ 是可数的，尽管它看起来是自然数的两倍多：把它们列成 ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}，…… 每个整数恰好出现一次，所以这是一个双射 ℕ → ℤ。正有理数也是可数的（把分数按分子与分母之和来排列）。</p>
      <p><b>康托尔对角线论证</b>（1891 年）表明，无限二进制序列<b>不</b>可数。假设有一张列表包含了所有序列。把对角线翻转来构造一个新序列：它的第 <i>i</i> 位与第 <i>i</i> 个序列的第 <i>i</i> 位相反。图中对角线读作 ${M.DIAG.join('')}…，所以新序列从 ${M.FLIP}… 开始。</p>
      <p>新序列的第 1 位与序列 1 不同，第 2 位与序列 2 不同，依此类推：它不在列表的任何一行上。所以没有哪张列表能包含它们全部。</p>
      <p>二进制序列的性质像 0 到 1 之间的实数（它们的二进制展开），所以<b>实数集是不可数的</b>：它是严格比 ℕ 更大的无穷。</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "翻转后的对角线",
  },
  {
    kicker: '3.4', title: "关系与等价", sub: "自反、对称、传递",
    body: `
      <p class="lede">集合 <i>A</i> 上的<b>关系</b> <i>R</i> 是 ${t("A \\times A")} 中有序对的集合；当 (<i>a</i>, <i>b</i>) 在其中时，记作 ${t("a \\mathrel{R} b")}。“小于”、“整除”和“生日相同”都是关系。</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "对每个 <i>a</i>，<i>a R a</i>"],
        ['symmetric', "如果 <i>a R b</i>，那么 <i>b R a</i>"],
        ['antisymmetric', "如果 <i>a R b</i> 且 <i>b R a</i>，那么 <i>a</i> = <i>b</i>"],
        ['transitive', "如果 <i>a R b</i> 且 <i>b R c</i>，那么 <i>a R c</i>"],
      ])}
      <p><b>等价关系</b>是自反、对称且传递的关系：它的行为像“在某方面相同”。它的<b>等价类</b>把集合分成互不重叠的若干块，这叫<b>划分</b>。</p>
      <p>图中，当 <i>a</i> − <i>b</i> 是 ${M.MOD} 的倍数时 <i>a</i> ~ <i>b</i>（这些数除以 ${M.MOD} 的余数相同）。在 {0, …, 11} 上检验：自反 ${yes(M.REFLEXIVE)}，对称 ${yes(M.SYMMETRIC)}，传递 ${yes(M.TRANSITIVE)}。这 ${M.MOD} 个类是</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>每个数恰好落入一个类。这个关系，即模 <i>n</i> 同余，是第 5 章的基础。</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "模 3 的类",
  },
  {
    kicker: '3.5', title: "偏序", sub: "整除关系，以及哈斯图",
    body: `
      <p class="lede"><b>偏序</b>是满足自反、<b>反对称</b>和传递的关系。它给事物排序，但不一定能把所有事物都排进去。</p>
      <p>正整数上的“整除”就是一个：<i>a</i> | <i>a</i>；如果 <i>a</i> | <i>b</i> 且 <i>b</i> | <i>a</i>，那么 <i>a</i> = <i>b</i>；如果 <i>a</i> | <i>b</i> 且 <i>b</i> | <i>c</i>，那么 <i>a</i> | <i>c</i>。</p>
      <p><b>哈斯图</b>用简洁的方式画出偏序：每个元素是一个点，当 <i>a</i> 在 <i>b</i> 之下且二者之间没有别的元素时，就从 <i>a</i> 向上画一条边到 <i>b</i>。环（自反性）和捷径（传递性）都省去了，因为可以由图读出。图中是 ${M.TOP} 的因数，${set(M.DIVS)}，共 ${M.COVERS.length} 条边：${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}。</p>
      <p>如果两个元素中一个在另一个之下，它们就是<b>可比</b>的。这里 ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} 不可比：谁也不整除谁。这就是这个序是<i>偏</i>序的原因。<b>链</b>是两两可比的元素的集合，如 ${M.CHAINS[0].join(' | ')} 和 ${M.CHAINS[1].join(' | ')}，图中沿着它向上攀升。</p>
      <p><b>全序</b>使每一对元素都可比，如整数上的 ≤。偏序可以表示先修关系：一个任务在它之下的一切都完成后才能开始，而<b>拓扑排序</b>会按一个遵守所有这些关系的顺序列出各元素。</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "12 的因数",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `集合 A：U 中 2 的倍数。`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `集合 B：U 中 3 的倍数。`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "U 的十二个元素，各放在自己所在的区域：只属于 A、两者都属于、只属于 B，或者都不属于。", facts: () => [["同时在 A 和 B 中", set(M.INTER)], ["都不属于", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "集合 A：2 的倍数。", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "集合 B：3 的倍数。", facts: () => [['|B|', M.B.length]] },
  result: { text: "所示运算的结果成员，被抬起并点亮。", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "定义域：每个元素恰有一条箭头射出。", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "陪域。红色：被取到不止一次，或一次也没被取到。", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "函数的箭头。", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "一张假定包含所有无限二进制序列的列表（显示了前六个序列的前六位）。对角线以红色点亮。", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "每一位都翻转后的对角线：它的第 i 位与序列 i 的第 i 位不同，所以它不在列表中。", facts: () => [["新序列", M.FLIP + '…']] },
  classes: { text: `模 ${M.MOD} 同余的等价类：余数为 0、1 和 2 的数。`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "0 到 11 的数，各自落入它所属的那一个类。", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `${M.TOP} 的因数在整除关系下的哈斯图：沿边向上表示“整除”。`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "链：任意两个元素都可比的元素集合。", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};

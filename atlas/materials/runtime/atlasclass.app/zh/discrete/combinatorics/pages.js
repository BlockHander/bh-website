// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: "第 4 章", title: "计数", sub: "不必逐一列出，就能数出有多少种",
    body: `
      <p class="lede">一把四位密码锁，每个转轮有 ${M.DIGITS} 种选择，共 ${M.WHEELS} 个转轮。一共有多少种密码？不是 10 + 10 + 10 + 10。每做一次选择，可能的情况数就要相乘：${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}。</p>
      <p>不必逐一列举而把数量数出来，这门学问叫<b>组合数学</b>。它决定一个密码有多强、一个程序需要多少次测试、一手扑克牌出现的可能性有多大，以及一个算法要运行多久，因为运行时间往往就是步骤的计数。</p>
      <p>本章搭建这套工具：加法原理和乘法原理（4.1）、排列（4.2）与组合（4.3）、帕斯卡三角形与二项式定理（4.4）、抽屉原理（4.5）、容斥原理（4.6）以及递推关系（4.7）。</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "一万种密码",
  },
  {
    kicker: '4.1', title: "加法原理和乘法原理", sub: "先做加法，再做乘法",
    body: `
      <p class="lede">所有计数都建立在两条原理之上。</p>
      <p><b>乘法原理。</b>如果一件事要分步完成，第一步有 <i>m</i> 种做法，第二步有 <i>n</i> 种做法（不论第一步怎么做），那么两步合起来共有 ${t("m \\cdot n")} 种做法。</p>
      <p>图中一套搭配先选一件衬衫（${O[0]} 种），再选裤子（${O[1]} 种），最后选鞋子（${O[2]} 种）。<b>树状图</b>在每一步分叉，从根到叶的每一条路径就是一套搭配：${O.join(' × ')} = ${M.OUTFITS}。</p>
      <p><b>加法原理。</b>如果一件事可以用两种<i>互不相交</i>的方式之一完成，第一种有 <i>m</i> 种选择，第二种有 <i>n</i> 种选择，且二者没有重叠，那么共有 ${t("m + n")} 种做法。从 ${M.SUMRULE[0]} 种汤<i>或</i> ${M.SUMRULE[1]} 种沙拉中选一样，共有 ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} 种选择；一份汤<i>和</i>一份沙拉，则有 ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]} 种。</p>
      <p>两条原理合起来，可以数出密码之类的东西。用 26 个小写字母和 10 个数字，一个 6 位密码有 ${t('36^6')} = ${n0(36 ** 6)} 种可能；<i>至少含一个数字</i>的密码数，等于全部密码数减去不含数字的，即 ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}。数补集往往是最容易的入手方式。</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "搭配树",
  },
  {
    kicker: '4.2', title: "排列", sub: "把对象排成一列，顺序有区别",
    body: `
      <p class="lede"><b>排列</b>是有顺序的排法。${M.RUNNERS} 名跑步者争夺金牌、银牌和铜牌，有多少种分法？</p>
      <p>由乘法原理：金牌有 ${M.RUNNERS} 种选择，银牌从剩下的 ${M.RUNNERS - 1} 人中选，铜牌从剩下的 ${M.RUNNERS - 2} 人中选：${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}。</p>
      <p>从 <i>n</i> 个对象中取出 <i>k</i> 个并排成一列，排法的个数是</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>其中 ${t("n! = n(n-1)\\cdots 2 \\cdot 1")}（读作“<i>n</i> 的阶乘”），且 0! = 1。把 <i>n</i> 个全部排列，得到 ${t('n!')}：${M.RUNNERS} 名跑步者的到达顺序共有 ${n0(M.fact(M.RUNNERS))} 种。</p>
      <p>阶乘增长得很快。一副 52 张的扑克牌可以洗成 ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> 种顺序，所以一副洗得充分的牌，几乎可以肯定处于一种从未有过的顺序。</p>
      <p><b>允许重复</b>时，个数就不同了：用 <i>n</i> 种符号构成长度为 <i>k</i> 的序列，允许重复，共有 ${t('n^k')} 种可能（即密码锁的 ${M.DIGITS}<sup>${M.WHEELS}</sup>）。</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "金牌、银牌、铜牌",
  },
  {
    kicker: '4.3', title: "混联", sub: "选出若干个对象，顺序无关",
    body: `
      <p class="lede"><b>组合</b>是不计顺序的选取。${M.PEOPLE} 个人互相握手，每次握手对应一个<i>二人组</i>，二人组 {Ann, Ben} 与 {Ben, Ann} 是同一个。</p>
      <p>先数有序对：${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}。每次握手被数了两遍，每种顺序各一遍，所以握手共有 ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES} 次。图中它们是连接 ${M.PEOPLE} 个点的 ${M.SHAKES} 条边。</p>
      <p>一般地，每个 <i>k</i> 元组合以 ${t('k!')} 种顺序出现，所以 <i>n</i> 元集合的 <i>k</i> 元子集的个数是</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>读作“<i>n</i> 取 <i>k</i>”。从 52 张牌中取 5 张牌：${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}。选出要拿的 <i>k</i> 个，等于选出要留下的 ${t("n - k")} 个，所以 ${t("\\binom{n}{k} = \\binom{n}{n-k}")}。</p>
      ${tbl(['', "顺序有关", "无序"], [["不重复", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["可重复", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>最后一项“隔板法”用来数允许重复的选取：从 5 种口味中选 3 勺，允许重复，共有 ${t('\\binom{7}{3}')} = ${M.C(7, 3)} 种。</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "十五次握手",
  },
  {
    kicker: '4.4', title: "帕斯卡三角形与二项式定理", sub: "每一项都是它上方两项之和",
    body: `
      <p class="lede">把数 ${t('\\binom{n}{k}')} 按行写出，<i>n</i> = 0, 1, 2, …，每一项都是它上方两项之和，这就是<b>帕斯卡恒等式</b>：</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>原因：固定这 <i>n</i> 个元素中的一个。一个 <i>k</i> 元子集要么含有它（再从 ${t("n - 1")} 个中选其余的 ${t("k - 1")} 个），要么不含它（从 ${t("n - 1")} 个中选全部 <i>k</i> 个）。</p>
      <p>各行是和的幂的系数。<b>二项式定理</b>：</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>因为每一项都是从 <i>n</i> 个因式中的 <i>k</i> 个里取 <i>y</i>。例如 ${t('(x+y)^4')} = ${M.binom(4)}。</p>
      <p>令 <i>x</i> = <i>y</i> = 1，得 ${t("\\sum_k \\binom{n}{k} = 2^n")}：第 6 行之和为 ${M.rowSum(6)} = 2<sup>6</sup>，即 6 元集合的子集个数，如 3.1 所述。</p>
      <p>这个三角形以布莱兹·帕斯卡 1654 年的论著命名，但它在几个世纪前就已出现在中国（杨辉，1261 年）、波斯和印度。</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "帕斯卡三角形",
  },
  {
    kicker: '4.5', title: "抽屉原理", sub: "鸽子比巢多",
    body: `
      <p class="lede">如果把多于 <i>k</i> 个物体放进 <i>k</i> 个盒子，那么必有某个盒子至少装有两个。这很显然，却出人意料地有力。</p>
      <p>任意 ${M.PIGEONS} 个人中，必有两人的出生月份相同：${M.HOLES} 个月份就是盒子，而 ${M.PIGEONS} &gt; ${M.HOLES}。图中把人逐个放进去，第 ${M.PIGEONS} 个人已经没有新的月份可去。这个原理并没有说<i>是哪个</i>月份，只说明必有一个月份重复。</p>
      <p><b>推广形式：</b>如果把 <i>N</i> 个物体放进 <i>k</i> 个盒子，那么某个盒子至少装有 ${t("\\lceil N/k \\rceil")} 个。100 个人中，至少有 ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)} 个人出生月份相同。</p>
      <p>再看三个例子：</p>
      <ul>
        <li>从 1 到 10 中任取 6 个整数：其中必有两个的和为 11。（盒子就是 5 个数对 {1, 10}、{2, 9}、{3, 8}、{4, 7}、{5, 6}。）</li>
        <li>在任意一群人中，必有两个人在这群人里的朋友数相同。（<i>n</i> 个人的朋友数取值为 0 到 <i>n</i> − 1，但 0 和 <i>n</i> − 1 不可能同时出现。）</li>
        <li>从较大的有限集到较小的有限集的函数不可能是单射（第 3 章）。</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "十三个生日，十二个月份",
  },
  {
    kicker: '4.6', title: "容斥原理", sub: "先加，减去重叠，再加回",
    body: `
      <p class="lede">在 1 到 ${M.N100} 的数中，有多少个能被 2 或 3 整除？</p>
      <p>能被 2 整除的有 ${M.BY2} 个，能被 3 整除的有 ${M.BY3} 个。但 ${M.BY2} + ${M.BY3} 把 6 的倍数数了两次，这样的数有 ${M.BY6} 个（${t("\\lfloor 100/6 \\rfloor")}）。把它们减去一次：</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>图中蓝色砖块是 2 的倍数，红色的是 3 的倍数，深色的是两者兼有。有 ${M.N100 - M.BY2OR3} 个数两者都不是。</p>
      <p>对于三个集合，先加各个集合，减去两两交集，再加回三者的交集，因为它被加了三次又被减了三次：</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>能被 2、3 或 5 整除的数：${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}。对任意多个集合，规律相同，只是符号交替变化。</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "能被 2 或 3 整除",
  },
  {
    kicker: '4.7', title: "递推关系", sub: "借助较小的情形来计数",
    body: `
      <p class="lede">有时，<i>n</i> 的计数最容易借助较小的 <i>n</i> 的计数来描述。这种描述就是<b>递推关系</b>。</p>
      <p><b>汉诺塔。</b>把一叠圆盘从柱 A 移到柱 C，每次移一个圆盘，且大圆盘不能放在小圆盘上。要移动 <i>n</i> 个圆盘：先把上面的 ${t("n - 1")} 个移到 B，再把最大的移到 C，然后把那 ${t("n - 1")} 个移到它上面。于是移动次数满足</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>由此得到 1, 3, 7, 15, …，而归纳法（第 2 章）可以证明 ${t("T(n) = 2^n - 1")}。图中把 ${M.DISCS} 个圆盘用 ${M.hanoiMoves(M.DISCS)} 步解决。传说中的 ${M.LEGEND} 个圆盘需要 ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> 步：每秒一步，约需 ${Math.round(M.LEGEND_YEARS / 1e9)} 十亿年。</p>
      <p><b>斐波那契数</b>由 ${t("F_n = F_{n-1} + F_{n-2}")} 定义，其中 ${t("F_1 = F_2 = 1")}：${M.FIB.join(', ')}, … 例如，它们可以数出每次走 1 级或 2 级、登上 <i>n</i> − 1 级台阶的方法数：最后一步是 1 级或 2 级，这就把计数分成两个较小的情形。</p>
      <p>递推关系还能描述递归算法的运行时间：归并排序的 ${t("T(n) = 2T(n/2) + n")} 解出来约为 ${t("n \\log_2 n")}。</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "汉诺塔",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `四轮密码锁：每个转轮有 ${M.DIGITS} 种选择，各自独立选取。`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "选择树。每一层是一步；从根到叶的每条路径是一套搭配。", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS} 名跑步者，谁都可能获胜。`, facts: () => [["所有到达顺序", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "金、银、铜：顺序有区别，且一名跑步者不能同时拿两个名次。", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "每两个人之间握一次手。一对人没有顺序。", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE} 个人，每人与其他 ${M.PEOPLE - 1} 人握手。`, facts: () => [["有序对", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "帕斯卡三角形：第 n 行是 C(n, 0) … C(n, n)，每一项都是它上方两项之和。", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "十二个月份：盒子。", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS} 个人放入各自的出生月份。第 ${M.PIGEONS} 个人必定与人重复。`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "1 到 100 的数，每行十个。蓝色：能被 2 整除。红色：能被 3 整除。深色：两者都能，即能被 6 整除。", facts: () => [["被 2 整除", M.BY2], ["被 3 整除", M.BY3], ["被 6 整除", M.BY6], ["被 2 或 3 整除", M.BY2OR3]] },
  pegs: { text: "三根柱子。每根柱子只能移动最上面的圆盘，且不能放到较小的圆盘上。", facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS} 个圆盘，用 ${M.hanoiMoves(M.DISCS)} 步移完：T(n) = 2T(n − 1) + 1 = 2ⁿ − 1。`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every truth value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const TV = M.TV;
// a truth table on p and q, its columns [heading, f]
const truth = cols => tbl(cols.map(c => c[0]), M.ROWS2.map(([p, q]) => cols.map(([, f]) => TV(f(p, q)))));
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RULES;

export const PAGES = [
  {
    kicker: "第1章", title: "逻辑", sub: "非真即假的陈述，以及它们如何组合",
    body: `
      <p class="lede">每一个证明、每个程序的 <code>if</code>、每一次数据库查询，都建立在同一台小小的机器上：非真即假的陈述，用<i>且</i>、<i>或</i>、<i>非</i>连接起来。</p>
      <p>图中，<i>p</i> 和 <i>q</i> 是两个命题。每个都可以为真（T）或为假（F），所以共有 2 × 2 = ${M.ROWS2.length} 种情形。上面的灯表示 <i>p</i> ∧ <i>q</i>（“<i>p</i> 且 <i>q</i>”），只有两者都为真时才亮。下面的灯表示 <i>p</i> ∨ <i>q</i>（“<i>p</i> 或 <i>q</i>”），至少有一个为真时就亮。</p>
      <p>这与计算机电路所做的运算相同：两个串联的开关像<i>且</i>，两个并联的开关像<i>或</i>。乔治·布尔在 1854 年把它写成了代数，克劳德·香农在 1937 年的硕士论文中证明了继电器电路服从这套代数。</p>
      <p>本章建立离散数学的语言：命题与联结词（1.1）、条件命题（1.2）、等价命题（1.3）、谓词与量词（1.4），以及使论证有效的规则（1.5）。第 2 章用它们来写证明。</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "且与或",
  },
  {
    kicker: '1.1', title: "命题与联结词", sub: "非、且、或、异或",
    body: `
      <p class="lede"><b>命题</b>是非真即假、且不能既真又假的陈述句。</p>
      ${tbl(['sentence', "是命题吗？"], M.STATEMENTS)}
      <p><b>联结词</b>由较简单的命题构造复合命题。每个联结词都由它的<b>真值表</b>定义，真值的每一种组合占一行：</p>
      <ul>
        <li><b>否定</b> ¬<i>p</i>，“非 <i>p</i>”：恰当 <i>p</i> 为假时为真；</li>
        <li><b>合取</b> <i>p</i> ∧ <i>q</i>，“<i>p</i> 且 <i>q</i>”：只有两者都为真时才为真；</li>
        <li><b>析取</b> <i>p</i> ∨ <i>q</i>，“<i>p</i> 或 <i>q</i>”：至少有一个为真时为真（<i>可兼</i>的“或”）；</li>
        <li><b>异或</b> <i>p</i> ⊕ <i>q</i>：恰有一个为真时为真。</li>
      </ul>
      ${truth(M.COLS)}
      <p>日常语言中的“或”常常是不可兼的（“要汤还是要沙拉”）。在数学和代码（<code>||</code>）中，除非另有说明，“或”都是可兼的。</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "真值表，逐行来看",
  },
  {
    kicker: '1.2', title: "条件命题", sub: "如果 p，那么 q",
    body: `
      <p class="lede"><b>条件命题</b> <i>p</i> → <i>q</i>（“如果 <i>p</i>，那么 <i>q</i>”）是一个承诺。只有当 <i>p</i> 为真而 <i>q</i> 为假时，承诺才被打破。</p>
      <p>以“如果下雨，那么地面是湿的”为例。下了雨而地面干燥，承诺就被打破了。如果没有下雨，这个承诺从未受到检验，所以不管地面怎样，这个条件命题都算为真：它是<b>空真</b>的。<i>p</i> 是<b>假设</b>（前件），<i>q</i> 是<b>结论</b>（后件）。</p>
      ${truth(M.COND)}
      <p>交换并取否定，可得到三个相关命题：</p>
      <ul>
        <li><b>逆命题</b> <i>q</i> → <i>p</i>：“如果地面是湿的，那么下过雨”；</li>
        <li><b>否命题</b> ¬<i>p</i> → ¬<i>q</i>：“如果没有下雨，那么地面不湿”；</li>
        <li><b>逆否命题</b> ¬<i>q</i> → ¬<i>p</i>：“如果地面不湿，那么没有下过雨。”</li>
      </ul>
      <p>表中显示逆否命题与条件命题的那一列相同，所以它们总是一致。逆命题则不然：洒水器也能把地面弄湿。（逆命题和否命题彼此一致，因为它们互为逆否命题。）</p>
      <p><b>双条件命题</b> <i>p</i> ↔ <i>q</i>，“<i>p</i> 当且仅当 <i>q</i>”，即 (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>)：恰当 <i>p</i> 与 <i>q</i> 的真值相同时为真。</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "条件命题与逆否命题",
  },
  {
    kicker: '1.3', title: "逻辑等价", sub: "说法不同，真值表相同",
    body: `
      <p class="lede">如果两个复合命题在真值表的每一行上真值都相同，就称它们<b>逻辑等价</b>，记作 ≡。</p>
      <p><b>德摩根律</b>说明否定如何穿过<i>且</i>和<i>或</i>：把每一个都翻转过来。</p>
      ${truth(M.DEM)}
      <p>所以 ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>，¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>。“不是（又饿又累）”意思是“不饿，或者不累”。在代码中，<code>!(a &amp;&amp; b)</code> 就是 <code>!a || !b</code>。</p>
      <p>在每一行都为真的复合命题是<b>重言式</b>；在每一行都为假的是<b>矛盾式</b>；其余的是<b>偶然式</b>：</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p>含 <i>n</i> 个变量的真值表有 2<sup><i>n</i></sup> 行，因为每多一个变量，情形就翻一倍：</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>这种成倍增长使真值表很快就变得不实用，所以人们改用等价式一步步改写命题（就像代数改写表达式那样）。再看两条：<b>分配律</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>)，以及把条件命题写成<i>或</i>：<i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>。</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "德摩根律",
  },
  {
    kicker: '1.4', title: "谓词与量词", sub: "对所有，存在",
    body: `
      <p class="lede">“<i>x</i> 是质数”不是命题：它的真假取决于 <i>x</i>。它是一个<b>谓词</b> <i>Q</i>(<i>x</i>)，一旦从<b>定义域</b>中取定 <i>x</i>，它就成为命题。</p>
      <p>量词把谓词变成关于整个定义域的命题：</p>
      <ul>
        <li><b>全称量词</b> ∀<i>x</i> <i>P</i>(<i>x</i>)，“对所有 <i>x</i>，<i>P</i>(<i>x</i>)”：每个元素都满足 <i>P</i> 时为真；</li>
        <li><b>存在量词</b> ∃<i>x</i> <i>P</i>(<i>x</i>)，“存在 <i>x</i> 使 <i>P</i>(<i>x</i>)”：至少有一个元素满足时为真。</li>
      </ul>
      <p>图中的定义域是 {${M.DOMAIN.join(', ')}}。每个元素都满足 <i>x</i>² ≥ <i>x</i>，所以 ∀<i>x</i> <i>P</i>(<i>x</i>) 为真。定义域中的质数是 ${M.PRIMES_IN.join(', ')}，所以 ∃<i>x</i> <i>Q</i>(<i>x</i>) 为真，<b>例证</b>为 ${M.witness(M.PREDS[1][1])}。但 ∀<i>x</i> <i>Q</i>(<i>x</i>) 为假：${M.counter(M.PREDS[1][1])} 不是质数，这就是一个<b>反例</b>。</p>
      <p>一个反例就能推翻全称命题。一个例证就能证明存在命题。要在无限的定义域上证明全称命题，需要的是论证而不是举例：这是第 2 章的内容。</p>
      <p><b>否定量词</b>要把它翻转，并把否定移到里面（量词的德摩根律）：</p>
      ${tbl(['statement', "它的否定"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>“并非每个学生都及格”意思是“有些学生没有及格”。有两个量词时，<b>顺序很重要</b>：在整数范围内，∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) 为真（每个数都有比它更大的数），但 ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) 为假（没有哪个数比所有数都大）。</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "在定义域上检验谓词",
  },
  {
    kicker: '1.5', title: "推理规则", sub: "有效的论证，以及一个著名的谬误",
    body: `
      <p class="lede"><b>论证</b>由一组前提和一个结论构成。当所有前提为真时结论必定为真，即真值表中没有哪一行使所有前提为真而结论为假，这个论证就是<b>有效</b>的。</p>
      <p>有效的模式叫做<b>推理规则</b>。图中把每条规则与它的真值表对照检验：</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>否</b>"]))}
      <p><b>假言推理</b>（modus ponens）：“如果下雨，那么地面是湿的。下雨了。所以地面是湿的。”<b>否定后件</b>（modus tollens）：“地面不湿，所以没有下雨。”<b>析取三段论</b>：“是 <i>p</i> 或 <i>q</i>，并且不是 <i>p</i>，所以是 <i>q</i>。”把条件命题连起来也是有效的（<b>假言三段论</b>）：由 <i>p</i> → <i>q</i> 和 <i>q</i> → <i>r</i>，得出 <i>p</i> → <i>r</i>；它的真值表的全部 8 行都一致。</p>
      <p><b>肯定后件</b>是典型的谬误：“如果下雨，那么地面是湿的。地面是湿的。所以下过雨。”当 <i>p</i> = ${TV(M.breaker(R[3])[0])}、<i>q</i> = ${TV(M.breaker(R[3])[1])} 时（有洒水器，没有下雨），两个前提都为真而结论为假。它的孪生谬误<b>否定前件</b>（由 <i>p</i> → <i>q</i> 和 ¬<i>p</i> 得出 ¬<i>q</i>）在同一行上也不成立。</p>
      <p>有效性只看形式，不看内容。前提为假的有效论证可能得到假的结论；既有效<i>又</i>前提为真的论证是<b>可靠</b>的。</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "检验一个论证",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}，q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "两个命题 p 和 q。每个非真即假，所以合起来有四种情形。", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "与（∧）只有两个输入都为真时才为真；或（∨）至少有一个为真就为真。在电路中：串联和并联的开关。", facts: () => [["∧ 为真的行数", "4 行中的 1 行"], ["∨ 为真的行数", "4 行中的 3 行"]] },
  lamps: { text: "复合命题 p ∧ q 和 p ∨ q，为真时亮红灯。", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "真值表：p 和 q 的真值每一种组合占一行，每个复合命题占一列。", facts: () => [['rows', M.ROWS2.length], ["⊕ 为真的条件", "恰有一个为真"]] },
  tableRow: { text: "正在读的这一行：对 p 和 q 的一种真值赋值。", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "条件命题 p → q 只有在 p 为真而 q 为假时才为假。它的逆否命题 ¬q → ¬p 有相同的一列；它的逆命题则不然。", facts: () => [["为假的一行", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}，q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ 逆否命题", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ 逆命题", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "正在读的这一行。", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "德摩根律：否定把且变成或，把或变成且。各列相同就表示命题等价。", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "正在读的这一行。", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}，q ${TV(q)}`]]; } },
  domain: { text: `定义域 {${M.DOMAIN.join(', ')}}，用两个谓词来检验。蓝色表示满足谓词；红色是第一个反例。`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "依次检验每个元素。全称命题需要所有元素都满足；只要有一个不满足，就被推翻。", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "前提在横线上方，结论在横线下方。蓝色：规则有效。红色：谬误。", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "有效性检验：看每一行所有前提都为真的情形。如果结论在每一行都为真，这个论证就有效。", facts: () => [["已检验的规则", M.RULES.length]] },
};

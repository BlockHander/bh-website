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
    kicker: "第 1 章", title: "邏輯", sub: "真或假的陳述，以及它們如何組合",
    body: `
      <p class="lede">每一個證明、每個程式的 <code>if</code>、每一次資料庫查詢，都建立在同一部小小的機器上：不是真就是假的陳述，用<i>且</i>、<i>或</i>和<i>非</i>連接起來。</p>
      <p>圖中的 <i>p</i> 和 <i>q</i> 是兩個命題。每一個可以是真（T）或假（F），所以共有 2 × 2 = ${M.ROWS2.length} 種情形。上方的燈顯示 <i>p</i> ∧ <i>q</i>（「<i>p</i> 且 <i>q</i>」），只有兩者都為真才亮。下方的燈顯示 <i>p</i> ∨ <i>q</i>（「<i>p</i> 或 <i>q</i>」），至少一個為真就亮。</p>
      <p>這和電腦電路所做的運算是同一種：兩個串聯的開關像<i>且</i>，兩個並聯的開關像<i>或</i>。George Boole 在 1854 年把它寫成代數，而 Claude Shannon 在 1937 年的碩士論文中證明繼電器電路遵守這套規則。</p>
      <p>這一章建立離散數學的語言：命題與連接詞（1.1）、條件命題（1.2）、等價的陳述（1.3）、述詞與量詞（1.4），以及使論證有效的規則（1.5）。第 2 章會用它們來寫證明。</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "且與或",
  },
  {
    kicker: '1.1', title: "命題與連接詞", sub: "非、且、或、互斥或",
    body: `
      <p class="lede"><b>命題</b>是不是真就是假（但不會既真又假）的直述句。</p>
      ${tbl(['sentence', "是命題嗎？"], M.STATEMENTS)}
      <p><b>連接詞</b>由較簡單的命題組成複合命題。每一個連接詞由它的<b>真值表</b>定義，真值的每一種組合對應一列：</p>
      <ul>
        <li><b>否定</b> ¬<i>p</i>，「非 <i>p</i>」：恰好在 <i>p</i> 為假時為真；</li>
        <li><b>合取</b> <i>p</i> ∧ <i>q</i>，「<i>p</i> 且 <i>q</i>」：只有兩者都為真時才為真；</li>
        <li><b>析取</b> <i>p</i> ∨ <i>q</i>，「<i>p</i> 或 <i>q</i>」：至少一個為真時為真（<i>包含</i>的或）；</li>
        <li><b>互斥或</b> <i>p</i> ⊕ <i>q</i>：恰好一個為真時為真。</li>
      </ul>
      ${truth(M.COLS)}
      <p>在日常語言中，「或」常常是互斥的（「湯或沙拉」）。在數學和程式碼（<code>||</code>）中，除非特別說明，「或」是包含的。</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "真值表，一列一列地看",
  },
  {
    kicker: '1.2', title: "條件命題", sub: "若 p，則 q",
    body: `
      <p class="lede"><b>條件命題</b> <i>p</i> → <i>q</i>（「若 <i>p</i>，則 <i>q</i>」）像是一個承諾。只有在 <i>p</i> 為真而 <i>q</i> 為假時，承諾才被打破。</p>
      <p>以「如果下雨，那麼地面是濕的」為例。下了雨而地面是乾的，承諾就被打破了。如果沒有下雨，承諾根本沒有被檢驗，所以不論地面如何，這個條件命題都算為真：它是<b>空洞地為真</b>。<i>p</i> 是<b>假設</b>（前件），<i>q</i> 是<b>結論</b>（後件）。</p>
      ${truth(M.COND)}
      <p>調換和否定可以得到三個相關的命題：</p>
      <ul>
        <li><b>逆命題</b> <i>q</i> → <i>p</i>：「如果地面是濕的，就是下過雨」；</li>
        <li><b>否命題</b> ¬<i>p</i> → ¬<i>q</i>：「如果沒有下雨，地面就不是濕的」；</li>
        <li><b>逆否命題</b> ¬<i>q</i> → ¬<i>p</i>：「如果地面不是濕的，就沒有下過雨」。</li>
      </ul>
      <p>真值表顯示逆否命題和條件命題有相同的一欄，所以兩者永遠一致。逆命題則不然：灑水器也能弄濕地面。（逆命題和否命題彼此一致，因為它們互為逆否命題。）</p>
      <p><b>雙條件命題</b> <i>p</i> ↔ <i>q</i>，「<i>p</i> 若且唯若 <i>q</i>」，就是 (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>)：恰好在 <i>p</i> 和 <i>q</i> 的真值相同時為真。</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "條件命題與逆否命題",
  },
  {
    kicker: '1.3', title: "邏輯等價", sub: "說法不同，真值表相同",
    body: `
      <p class="lede">如果兩個複合命題在真值表的每一列真值都相同，它們就是<b>邏輯等價</b>，記作 ≡。</p>
      <p><b>狄摩根定律</b>說明否定如何穿過<i>且</i>和<i>或</i>：每一個都翻轉。</p>
      ${truth(M.DEM)}
      <p>所以 ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>，而 ¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>。「不是（又餓又累）」的意思是「不餓，或不累」。在程式碼中，<code>!(a &amp;&amp; b)</code> 就是 <code>!a || !b</code>。</p>
      <p>每一列都為真的複合命題是<b>重言式</b>；每一列都為假的是<b>矛盾式</b>；其餘的是<b>偶然式</b>：</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p><i>n</i> 個變數的真值表有 2<sup><i>n</i></sup> 列，因為每多一個變數，情形就加倍：</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>這種加倍使真值表很快就不實用，所以改用等價關係，一步一步改寫陳述（就像代數改寫算式一樣）。再舉兩個：<b>分配律</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>)，以及把條件命題寫成<i>或</i>，<i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>。</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "狄摩根定律",
  },
  {
    kicker: '1.4', title: "述詞與量詞", sub: "對所有，存在",
    body: `
      <p class="lede">「<i>x</i> 是質數」不是命題：它的真假取決於 <i>x</i>。它是一個<b>述詞</b> <i>Q</i>(<i>x</i>)，一旦從<b>定義域</b>中選定 <i>x</i>，就成為命題。</p>
      <p>量詞把述詞變成關於整個定義域的命題：</p>
      <ul>
        <li><b>全稱量詞</b> ∀<i>x</i> <i>P</i>(<i>x</i>)，「對所有 <i>x</i>，<i>P</i>(<i>x</i>)」：每個元素都滿足 <i>P</i> 時為真；</li>
        <li><b>存在量詞</b> ∃<i>x</i> <i>P</i>(<i>x</i>)，「存在 <i>x</i> 使 <i>P</i>(<i>x</i>)」：至少有一個元素滿足時為真。</li>
      </ul>
      <p>圖中的定義域是 {${M.DOMAIN.join(', ')}}。每個元素都滿足 <i>x</i>² ≥ <i>x</i>，所以 ∀<i>x</i> <i>P</i>(<i>x</i>) 為真。定義域中的質數是 ${M.PRIMES_IN.join(', ')}，所以 ∃<i>x</i> <i>Q</i>(<i>x</i>) 為真，<b>見證</b>是 ${M.witness(M.PREDS[1][1])}。但 ∀<i>x</i> <i>Q</i>(<i>x</i>) 為假：${M.counter(M.PREDS[1][1])} 不是質數，它就是一個<b>反例</b>。</p>
      <p>一個反例就能推翻全稱的主張。一個見證就能證明存在的主張。要證明無限定義域上的全稱主張，需要的是論證，而不是例子：這就是第 2 章。</p>
      <p><b>否定量詞</b>要翻轉它，並把否定移到裡面（量詞的狄摩根定律）：</p>
      ${tbl(['statement', "它的否定"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>「不是每個學生都及格」的意思是「有些學生不及格」。有兩個量詞時，<b>順序很重要</b>：在整數上，∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) 為真（每個數都有比它大的數），但 ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) 為假（沒有一個數比所有的數都大）。</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "在定義域上檢驗述詞",
  },
  {
    kicker: '1.5', title: "推論規則", sub: "有效的論證，以及一個著名的謬誤",
    body: `
      <p class="lede"><b>論證</b>是一串前提加上一個結論。當所有前提都為真時，結論必定為真，它就是<b>有效</b>的；也就是說，真值表中沒有任何一列使每個前提為真而結論為假。</p>
      <p>有效的模式稱為<b>推論規則</b>。圖中依各自的真值表檢驗每一條：</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>否</b>"]))}
      <p><b>肯定前件律</b>：「如果下雨，地面就是濕的。下雨了。所以地面是濕的。」<b>否定後件律</b>：「地面不是濕的，所以沒有下雨。」<b>選言三段論</b>：「是 <i>p</i> 或 <i>q</i>，而且不是 <i>p</i>，所以是 <i>q</i>。」把條件命題串起來也是有效的（<b>假言三段論</b>）：由 <i>p</i> → <i>q</i> 和 <i>q</i> → <i>r</i>，推出 <i>p</i> → <i>r</i>；它的真值表 8 列全部一致。</p>
      <p><b>肯定後件</b>是典型的謬誤：「如果下雨，地面就是濕的。地面是濕的。所以下過雨。」<i>p</i> = ${TV(M.breaker(R[3])[0])}、<i>q</i> = ${TV(M.breaker(R[3])[1])} 這一列（灑水器，沒有下雨）使兩個前提為真而結論為假。它的孿生謬誤<b>否定前件</b>（由 <i>p</i> → <i>q</i> 和 ¬<i>p</i>，推出 ¬<i>q</i>）在同一列也不成立。</p>
      <p>有效性只看形式，不看內容。前提為假的有效論證，可能得到假的結論；有效<i>且</i>前提為真的論證，才是<b>健全</b>的。</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "檢驗論證",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "兩個命題 p 和 q。每個不是真就是假，所以合起來有四種情形。", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "且（∧）只有在兩個輸入都為真時才為真；或（∨）在至少一個為真時就為真。在電路中：串聯與並聯的開關。", facts: () => [["∧ 為真有", "4 列中的 1 列"], ["∨ 為真有", "4 列中的 3 列"]] },
  lamps: { text: "複合命題 p ∧ q 與 p ∨ q，為真時亮紅燈。", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "真值表：p 和 q 的真值每一種組合各占一列，每個複合命題各占一欄。", facts: () => [['rows', M.ROWS2.length], ["⊕ 為真的情形", "恰好一個為真"]] },
  tableRow: { text: "正在讀的這一列：給 p 和 q 的一組真值。", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "條件命題 p → q 只有在 p 為真且 q 為假時才為假。它的逆否命題 ¬q → ¬p 有相同的一欄；它的逆命題則不然。", facts: () => [["為假的列", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ 逆否命題", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ 逆命題", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "正在讀的這一列。", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "狄摩根定律：否定使「且」變成「或」，「或」變成「且」。兩欄相同表示兩個陳述等價。", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "正在讀的這一列。", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `定義域 {${M.DOMAIN.join(', ')}}，以兩個述詞檢驗。藍色表示滿足述詞；紅色是第一個反例。`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "依序檢驗每個元素。全稱的主張需要全部元素都成立；只要有一個失敗就被推翻。", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "前提在線的上方，結論在下方。藍色：規則有效。紅色：謬誤。", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "有效性檢驗：看每一列所有前提都為真的情形。如果每一列的結論都為真，論證就是有效的。", facts: () => [["已檢驗的規則", M.RULES.length]] },
};

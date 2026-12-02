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
    kicker: "第 3 章", title: "集合、函數與關係", sub: "數學的名詞",
    body: `
      <p class="lede"><b>集合</b>是由相異物件組成的蒐集，這些物件稱為它的<b>元素</b>。數學中幾乎每一種對象，從數系到圖，再到資料庫的表格，都是用集合建構出來的。</p>
      <p>圖中的<b>全集</b>是 <i>U</i> = ${set([1, 2, '…', 12])}。集合 <i>A</i> 含有 2 的倍數，集合 <i>B</i> 含有 3 的倍數：</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>每個數都落入它所屬的區域。${M.INTER.join(' and ')} 同時在兩個集合中，因為它們是 6 的倍數。有四個數 ${set(M.members(M.OPS[3][2]))} 兩個集合都不在。這樣的圖稱為<b>文氏圖</b>。</p>
      <p>記號：${t("x \\in A")} 表示 <i>x</i> 是 <i>A</i> 的元素；${t("A \\subseteq B")} 表示 <i>A</i> 的每個元素都在 <i>B</i> 中；${t('|A|')} 是元素的個數（這裡是 ${t(`|A| = ${M.A.length}`)}）；∅ 是<b>空集合</b>。順序和重複都不影響：{1, 2} = {2, 1, 1}。</p>
      <p>這一章涵蓋集合的運算（3.1）、函數（3.2）、無限集合的大小（3.3），以及關係，包括等價關係（3.4）和偏序（3.5）。</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "2 的倍數與 3 的倍數",
  },
  {
    kicker: '3.1', title: "集合的運算", sub: "聯集、交集、差集、補集",
    body: `
      <p class="lede">集合的組合方式和命題很像（第 1 章），<i>或</i>、<i>且</i>、<i>非</i>分別變成聯集、交集和補集。</p>
      ${tbl(['operation', 'members', 'here'], [
        ["聯集 <i>A</i> ∪ <i>B</i>", "屬於 <i>A</i> 或 <i>B</i>（或兩者）", set(M.UNION)],
        ["交集 <i>A</i> ∩ <i>B</i>", "同時在 A 與 B 中", set(M.INTER)],
        ["差集 <i>A</i> − <i>B</i>", "屬於 <i>A</i> 但不屬於 <i>B</i>", set(M.members(M.OPS[2][2]))],
        ["補集 <i>A</i>ᶜ", "屬於 <i>U</i> 但不屬於 <i>A</i>", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>計算聯集的個數。</b>把 |<i>A</i>| 和 |<i>B</i>| 相加，會把交集算兩次，所以要減去一次：</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>這裡是 ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}。這是<b>排容原理</b>（第 4 章）最簡單的情形。</p>
      <p>狄摩根定律對集合也成立：${t("(A \\cup B)^c = A^c \\cap B^c")}。圖中，聯集的補集是 ${set(M.members(M.OPS[3][2]))}：既不是偶數、也不是 3 的倍數的數。</p>
      <p>再看兩種建構。<b>冪集合</b> 𝒫(<i>S</i>) 是 <i>S</i> 所有子集合組成的集合；有 <i>n</i> 個元素的集合有 ${t('2^n')} 個子集合，因為每個元素不是在裡面就是在外面（對 {<i>a</i>, <i>b</i>, <i>c</i>}：${M.POW}）。<b>笛卡兒積</b> ${t("A \\times B")} 是有序對 (<i>a</i>, <i>b</i>) 的集合，而 ${t("|A \\times B| = |A| \\cdot |B|")}：這裡是 ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} 個有序對。</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "四種運算",
  },
  {
    kicker: '3.2', title: "函數", sub: "一對一、映成，以及兩者皆是",
    body: `
      <p class="lede"><b>函數</b> ${t("f: X \\to Y")} 把<b>定義域</b> <i>X</i> 的每個元素，恰好對應到<b>對應域</b> <i>Y</i> 的一個元素。<i>X</i> 的每個元素都恰有一支箭頭射出；<i>Y</i> 的元素可以被任意多支箭頭射中。</p>
      <ul>
        <li><b>一對一</b>（單射）：<i>X</i> 中沒有兩個元素對應到同一處。${t("f(a) = f(b) \\Rightarrow a = b")}。</li>
        <li><b>映成</b>（滿射）：<i>Y</i> 的每個元素都被射中。被射中的值所成的集合是<b>值域</b>。</li>
        <li><b>一一對應</b>（雙射）是兩者皆是：完美的配對。只有一一對應才有<b>反函數</b> ${t('f^{-1}')}，把箭頭反過來。</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>圖中輪流展示四種函數。紅色標記被射中兩次（不是一對一）或從未被射中（不是映成）的對應域元素。</p>
      <p>在有限集合上，計數就能決定很多事：一對一函數需要 ${t("|X| \\le |Y|")}，映成函數需要 ${t("|X| \\ge |Y|")}，而一一對應需要 ${t("|X| = |Y|")}。第一個事實反過來說，就是鴿籠原理（第 4 章）。</p>
      <p><b>合成函數</b> ${t("g \\circ f")} 先作用 <i>f</i>，再作用 <i>g</i>：${t("(g \\circ f)(x) = g(f(x))")}。</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "四個函數",
  },
  {
    kicker: '3.3', title: "基數與無限", sub: "有些無限集合比別的更大",
    body: `
      <p class="lede">兩個集合之間如果有一一對應，它們就有相同的<b>基數</b>。對有限集合，這只是指元素個數相同。對無限集合，它會導向令人驚訝的結果。</p>
      <p>如果一個集合是有限的，或與自然數集合 ℕ = {0, 1, 2, …} 有相同的基數，它就是<b>可數</b>的：它的元素可以排成第一個、第二個、第三個……的清單。</p>
      <p>整數集合 ℤ 是可數的，雖然它看起來有兩倍多：把它們列成 ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … 每個整數恰好出現一次，所以這是 ℕ → ℤ 的一一對應。正有理數也是可數的（依分子與分母的和來列出分數）。</p>
      <p><b>康托爾對角論證</b>（1891）證明無限二進位序列<b>不是</b>可數的。假設有一份清單包含了全部。把對角線翻轉來建一個新序列：它的第 <i>i</i> 位數字，與第 <i>i</i> 個序列的第 <i>i</i> 位數字相反。圖中對角線讀作 ${M.DIAG.join('')}…，所以新序列從 ${M.FLIP}… 開始。</p>
      <p>新序列的第 1 位與序列 1 不同，第 2 位與序列 2 不同，依此類推：它不在清單的任何一列上。所以沒有任何清單能包含全部。</p>
      <p>二進位序列的行為像 0 到 1 之間的實數（它們的二進位展開），所以<b>實數是不可數的</b>：是比 ℕ 嚴格更大的無限。</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "翻轉後的對角線",
  },
  {
    kicker: '3.4', title: "關係與等價", sub: "自反、對稱、遞移",
    body: `
      <p class="lede">集合 <i>A</i> 上的<b>關係</b> <i>R</i> 是 ${t("A \\times A")} 中有序對的集合；當 (<i>a</i>, <i>b</i>) 在其中時，記作 ${t("a \\mathrel{R} b")}。「小於」、「整除」和「與……同一天生日」都是關係。</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "對每個 <i>a</i>，<i>a R a</i>"],
        ['symmetric', "若 <i>a R b</i>，則 <i>b R a</i>"],
        ['antisymmetric', "若 <i>a R b</i> 且 <i>b R a</i>，則 <i>a</i> = <i>b</i>"],
        ['transitive', "若 <i>a R b</i> 且 <i>b R c</i>，則 <i>a R c</i>"],
      ])}
      <p><b>等價關係</b>是自反、對稱且遞移的：它的行為像「在某個方面相同」。它的<b>等價類</b>把集合分成互不重疊的幾塊，這就是一個<b>分割</b>。</p>
      <p>圖中，當 <i>a</i> − <i>b</i> 是 ${M.MOD} 的倍數時，<i>a</i> ~ <i>b</i>（這些數除以 ${M.MOD} 的餘數相同）。在 {0, …, 11} 上檢驗：自反 ${yes(M.REFLEXIVE)}，對稱 ${yes(M.SYMMETRIC)}，遞移 ${yes(M.TRANSITIVE)}。${M.MOD} 個類是</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>每個數恰好落入一個類。這個關係，也就是模 <i>n</i> 同餘，是第 5 章的基礎。</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "模 3 的類",
  },
  {
    kicker: '3.5', title: "偏序", sub: "整除關係與哈斯圖",
    body: `
      <p class="lede"><b>偏序</b>是自反、<b>反對稱</b>且遞移的關係。它替事物排序，但不一定替所有的事物排序。</p>
      <p>正整數上的「整除」就是一個：<i>a</i> | <i>a</i>；若 <i>a</i> | <i>b</i> 且 <i>b</i> | <i>a</i>，則 <i>a</i> = <i>b</i>；若 <i>a</i> | <i>b</i> 且 <i>b</i> | <i>c</i>，則 <i>a</i> | <i>c</i>。</p>
      <p><b>哈斯圖</b>用簡潔的方式畫出偏序：每個元素是一個點，當 <i>a</i> 在 <i>b</i> 之下而且兩者之間沒有別的元素時，就從 <i>a</i> 向上畫一條邊到 <i>b</i>。迴圈（自反性）和捷徑（遞移性）都省略，因為它們可以從圖中讀出來。圖中顯示 ${M.TOP} 的因數 ${set(M.DIVS)}，共有 ${M.COVERS.length} 條邊：${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}。</p>
      <p>如果兩個元素其中一個在另一個之下，它們就是<b>可比較</b>的。這裡 ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} 不可比較：彼此都不整除對方。這就是這個序為什麼是<i>偏</i>序。<b>鏈</b>是兩兩可比較的元素所成的集合，像是 ${M.CHAINS[0].join(' | ')} 和 ${M.CHAINS[1].join(' | ')}，圖中爬上的就是鏈。</p>
      <p><b>全序</b>使每一對元素都可比較，像整數上的 ≤。偏序可以模擬先修關係：當它下方的一切都完成後，工作才能開始，而<b>拓樸排序</b>會依照尊重所有先後關係的順序列出各元素。</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "12 的因數",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `集合 A：U 中 2 的倍數。`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `集合 B：U 中 3 的倍數。`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "U 的十二個元素，各自放在它的區域：只在 A、兩者皆在、只在 B，或兩者皆不在。", facts: () => [["同時在 A 與 B 中", set(M.INTER)], ["兩者皆不在", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "集合 A：2 的倍數。", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "集合 B：3 的倍數。", facts: () => [['|B|', M.B.length]] },
  result: { text: "所顯示的運算的成員，凸起並亮起。", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "定義域：每個元素都恰有一支箭頭射出。", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "對應域。紅色：被射中超過一次，或完全沒有被射中。", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "函數的箭頭。", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "一份假設包含所有無限二進位序列的清單（顯示前六個序列的前六位數字）。對角線以紅色亮起。", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "每一位數字都翻轉的對角線：它的第 i 位與序列 i 不同，所以它不在清單上。", facts: () => [["新序列", M.FLIP + '…']] },
  classes: { text: `模 ${M.MOD} 同餘的等價類：餘數為 0、1 和 2 的數。`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "0 到 11 的數字，各自落入它唯一的類。", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `${M.TOP} 的因數在整除關係下的哈斯圖：沿著邊往上表示「整除」。`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "鏈：任兩個元素都可比較的元素集合。", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};

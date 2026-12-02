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
    kicker: "第2章", title: "證明與數學歸納法", sub: "為什麼只檢查例子是不夠的",
    body: `
      <p class="lede">1772 年，Euler 注意到 ${t("n^2 + n + 41")} 在 <i>n</i> = 0, 1, 2, 3, … 時都得到質數。圖中把每個值畫成一根長條，是質數時為藍色。</p>
      <p>它連續 40 個值都是質數，<i>n</i> = 0 到 ${M.FIRST_FAIL - 1}。然後在 <i>n</i> = ${M.FIRST_FAIL} 時得到 ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}。（它到那時一定會失敗：<i>n</i> = 40 時，公式是 40 · 41 + 41 = 41 · 41。）</p>
      <p>四十個符合的例子，並不能使「永遠是質數」這個主張成立。<b>證明</b>是一個論證，說明某個陳述在每一種情形下都成立，它由定義、公理和已經證明的陳述建構而成，每一步都依據某個推論規則（第 1 章）。</p>
      <p>這一章是證明方法的工具箱：直接證明（2.1）、用逆否命題證明與反證法（2.2）、數學歸納法（2.3）與強歸納法（2.4），以及歸納法如何出錯（2.5）。</p>`,
    cam: cam('open'), lit: 'bars', look: {}, scene: 'open',
    fig: "質數、質數、質數 … 不是質數",
  },
  {
    kicker: '2.1', title: "直接證明", sub: "從假設出發，一步一步到結論",
    body: `
      <p class="lede">要直接證明 <i>p</i> → <i>q</i>，先假設 <i>p</i>，再用定義和已知的事實推到 <i>q</i>。</p>
      <p>證明靠的是定義。如果對某個整數 <i>k</i> 有 ${t("n = 2k")}，整數 <i>n</i> 就是<b>偶數</b>；如果 ${t("n = 2k + 1")}，就是<b>奇數</b>。</p>
      <p><b>命題。</b>兩個奇數的和是偶數。</p>
      <p><b>證明。</b>設這兩個奇數是 ${t("2a + 1")} 和 ${t("2b + 1")}，其中 <i>a</i> 和 <i>b</i> 是整數。則</p>
      <div class="eq">${tex(String.raw`(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).`)}</div>
      <p>因為 ${t("a + b + 1")} 是整數，所以這個和是偶數。∎</p>
      <p>圖中對 ${m7} 和 ${m5} 畫出這個過程：每個奇數都是成對的單位，另外多出一個（紅色）。合在一起，兩個多出來的湊成再一對：${m7} + ${m5} = ${M.SUM} = 2 · ${M.SUM / 2}。這張圖只是一個特例；代數則一次涵蓋所有的 <i>a</i> 和 <i>b</i>。</p>
      <p>注意這裡的名稱：兩個<i>不同</i>的字母，<i>a</i> 和 <i>b</i>。如果把兩個奇數都寫成 ${t("2k + 1")}，就等於默默假設它們相等，只證明了 ${t("n + n")} 是偶數。</p>`,
    cam: cam('direct'), lit: 'odds', look: {}, scene: 'direct',
    fig: "奇數加奇數",
  },
  {
    kicker: '2.2', title: "逆否命題與反證法", sub: "從另一個面向證明一個陳述",
    body: `
      <p class="lede">直接證明走不下去時，有兩種間接的方法可以幫忙。</p>
      <p><b>用逆否命題證明。</b>因為 <i>p</i> → <i>q</i> ≡ ¬<i>q</i> → ¬<i>p</i>（1.2），可以改證第二個。<b>命題：</b>如果 ${t('n^2')} 是偶數，則 <i>n</i> 是偶數。<b>證明：</b>假設 <i>n</i> 是奇數，${t("n = 2k + 1")}。則 ${t("n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1")} 是奇數。所以奇數 <i>n</i> 會得到奇數 ${t('n^2')}，這就是逆否命題。∎</p>
      <p><b>反證法。</b>假設陳述為假，再推導出不可能的結果。<b>命題：</b>${t(String.raw`\sqrt{2}`)} 是無理數。<b>證明：</b>假設 ${t(String.raw`\sqrt{2} = a/b`)}，且為最簡分數。則 ${t("a^2 = 2b^2")}，所以 ${t('a^2')} 是偶數，所以 <i>a</i> 是偶數（剛剛證明過的命題）：${t("a = 2c")}。於是 ${t("4c^2 = 2b^2")}，所以 ${t("b^2 = 2c^2")}，<i>b</i> 也是偶數。兩者都是偶數，與最簡分數矛盾。∎</p>
      <p><b>歐幾里得證明質數有無限多個</b>（《幾何原本》第九卷命題 20）是另一個經典。假設質數只有 ${t("p_1, \\dots, p_k")}。令 ${t("N = p_1 p_2 \\cdots p_k + 1")}。<i>N</i> 除以任何 ${t('p_i')} 的餘數都是 1，所以它們都不整除 <i>N</i>。但 <i>N</i> &gt; 1 有某個質因數，而它不在名單上：產生矛盾。</p>
      ${tbl(["用到的質數", "<i>N</i>", "<i>N</i> 的因數"], M.EUCLID.map(([k, N, f]) => [M.PRIMES.slice(0, k).join(', '), N, f.join(' × ')]))}
      <p>要小心：<i>N</i> 本身不一定是質數。取前 ${M.NOT_PRIME_K} 個質數，${M.EUCLID[M.NOT_PRIME_K - 1][1]} = ${M.EUCLID[M.NOT_PRIME_K - 1][2].join(' × ')}。這個證明只需要 <i>N</i> 的質因數是新的。</p>`,
    cam: cam('contra'), lit: 'newPrime', look: {}, scene: 'contra',
    fig: "歐幾里得的質數",
  },
  {
    kicker: '2.3', title: "數學歸納法", sub: "第一張骨牌，以及每張骨牌都推倒下一張",
    body: `
      <p class="lede">要證明陳述 <i>P</i>(<i>n</i>) 對每個整數 <i>n</i> ≥ 1 都成立，<b>數學歸納法</b>要證明兩件事：</p>
      <ul>
        <li><b>基礎步驟：</b><i>P</i>(1) 為真；</li>
        <li><b>歸納步驟：</b>對每個 <i>k</i> ≥ 1，如果 <i>P</i>(<i>k</i>) 為真（這是<b>歸納假設</b>），則 <i>P</i>(<i>k</i> + 1) 為真。</li>
      </ul>
      <p>於是 <i>P</i>(1) 推出 <i>P</i>(2)，再推出 <i>P</i>(3)，依此類推，就像一排骨牌。</p>
      <p><b>命題。</b>${t(String.raw`1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}`)} 對每個 <i>n</i> ≥ 1 都成立。</p>
      <p><b>基礎。</b>${t(String.raw`1 = \tfrac{1 \cdot 2}{2}`)}。</p>
      <p><b>歸納步驟。</b>假設 ${t(String.raw`1 + \cdots + k = \tfrac{k(k+1)}{2}`)}。兩邊都加上 ${t("k + 1")}：</p>
      <div class="eq">${tex(String.raw`1 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2},`)}</div>
      <p>這就是 ${t("k + 1")} 的公式。∎</p>
      <p>圖中顯示這個公式為什麼成立。這個和是一個有 <i>n</i> 行的階梯。再放上第二個上下顛倒的階梯，拼成 <i>n</i> 乘 <i>n</i> + 1 的長方形，所以和的兩倍是 ${t('n(n+1)')}。當 <i>n</i> = ${M.NMAX}：1 + 2 + … + ${M.NMAX} = ${M.NMAX} · ${M.NMAX + 1} / 2 = ${M.tri(M.NMAX)}。據說年幼的高斯就是這樣算出 1 + … + 100 = ${M.tri(100)}。</p>`,
    cam: cam('induct'), lit: 'copy', look: {}, scene: 'induct',
    fig: "加倍的階梯",
  },
  {
    kicker: '2.4', title: "強歸納法", sub: "依靠之前的每一個情形，而不只是最後一個",
    body: `
      <p class="lede">在<b>強歸納法</b>中，歸納步驟可以假設從頭到 <i>k</i> 的<i>每一個</i> <i>j</i> 都有 <i>P</i>(<i>j</i>)，而不只是 <i>P</i>(<i>k</i>)。它證明的陳述和普通歸納法相同，但有些證明需要往回追溯得更遠。</p>
      <p><b>命題。</b>${M.FROM} 分或以上的每一種郵資，都能用 ${M.STAMPS[0]} 分和 ${M.STAMPS[1]} 分的郵票湊出來。</p>
      <p><b>基礎。</b>四種情形，${M.BASES.join(', ')}：</p>
      ${tbl(['cents', 'stamps'], M.BASES.map(n => [n, M.make(n).join(' + ')]))}
      <p><b>歸納步驟。</b>令 <i>k</i> ≥ ${M.BASES.at(-1)}，並假設從 ${M.FROM} 到 <i>k</i> 的每一種金額都能湊出來。則 ${t("k + 1 - 4 = k - 3")} 至少是 ${M.FROM}，且至多是 <i>k</i>，所以能湊出來；再加一張 4 分郵票，就得到 ${t("k + 1")}。∎</p>
      <p>這個步驟往回追溯四種情形，所以需要四個基礎情形。圖中從 ${M.FROM + 4} 起的每一列，都是它上方第四列再加一張紅色的 4 分郵票。</p>
      <p>這個下界是剛好的：${M.LAST_GAP} 分湊不出來（${M.NO_WAY.slice(0, -1).join(', ')} 分也不行）。強歸納法也是證明每個 ≥ 2 的整數都是質數乘積的方法：<i>k</i> + 1 不是質數，就是兩個較小的數的乘積，而這兩個數都被假設涵蓋了。</p>`,
    cam: cam('strong'), lit: 'stampRows', look: {}, scene: 'strong',
    fig: "用 4 分和 5 分湊出的郵資",
  },
  {
    kicker: '2.5', title: "歸納法出錯的時候", sub: "所有的馬都是同一種顏色？",
    body: `
      <p class="lede">歸納證明的好壞，取決於它最弱的一步。George Pólya 著名的錯誤證明顯示，一個步驟如何在某一個 <i>k</i> 的值上悄悄失效。</p>
      <p><b>「命題。」</b>在任何一群 <i>n</i> 匹馬中，所有的馬都是同一種顏色。</p>
      <p><b>「基礎。」</b>一匹馬和它自己的顏色相同。為真。</p>
      <p><b>「步驟。」</b>取 <i>k</i> + 1 匹馬。依假設，前 <i>k</i> 匹是同一種顏色，後 <i>k</i> 匹也是。兩組互相重疊，所以全部 <i>k</i> + 1 匹都是同一種顏色。</p>
      <p>缺陷在於：這兩組共有 ${t("k - 1")} 匹馬。當 <i>k</i> + 1 = ${M.HMAX} 時它們共有 ${M.overlap(M.HMAX)} 匹，但當 <i>k</i> + 1 = 2 時它們<b>一匹也沒有</b>共有：第一匹馬和第二匹馬是各自獨立的組，沒有東西把它們的顏色連起來。從 1 到 2 的這一步失敗了，所以後面的每一張骨牌都沒有被推倒。</p>
      <p>教訓：歸納步驟必須對從基礎開始的<b>每一個</b> <i>k</i> 都成立。要親手檢查這個步驟中最小的情形。</p>
      <p><b>反例</b>是證明命題為假的另一種方法：找到一個使它失敗的情形，就像歐拉多項式的 <i>n</i> = ${M.FIRST_FAIL}。</p>`,
    cam: cam('horses'), lit: 'overlap', look: {}, scene: 'horses',
    fig: "從 1 到 2 的這一步",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bars: { text: "n = 0 到 40 時的 n² + n + 41。藍色：質數。紅色長條是第一個不是質數的值。", facts: s => { const k = M.openAt(at(s, 'open')).k; return [['n', k], ['value', M.euler(k)], ['prime', M.isPrime(M.euler(k)) ? 'yes' : 'no']]; } },
  odds: { text: `兩個奇數，${m7} = 2·${M.halves(m7)} + 1 和 ${m5} = 2·${M.halves(m5)} + 1，畫成成對的單位，各多出一個。兩個多出來的湊成一對。`, facts: () => [['sum', M.SUM], ['pairs', M.SUM / 2]] },
  primes: { text: "一份質數名單，假設它包含所有的質數。", facts: s => [["用到的質數", M.contraAt(at(s, 'contra')).k]] },
  euclidN: { text: "N = 名單上質數的乘積再加 1。名單上每個質數除它的餘數都是 1，所以沒有一個整除 N。", facts: s => [['N', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][1]]] },
  newPrime: { text: "N 的一個質因數。它不可能在名單上，所以這份名單並不包含所有的質數。", facts: s => [['factors', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][2].join(' × ')]] },
  stairs: { text: "和 1 + 2 + … + n 畫成有 n 行的階梯。", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['n', n], ['sum', M.triSum(n)]]; } },
  copy: { text: "翻過來的同一個階梯。與第一個合起來填滿 n 乘 (n + 1) 的長方形，所以和的兩倍是 n(n + 1)。", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['rectangle', `${n} × ${n + 1} = ${n * (n + 1)}`]]; } },
  stampRows: { text: `從 ${M.FROM} 到 ${M.SROWS.at(-1)} 分的郵資。前四列是基礎；之後每一列，都是在它上方第四列加一張 4 分郵票。`, facts: () => [['bases', M.BASES.join(', ')], ["最大的湊不出的金額", `${M.LAST_GAP}¢`]] },
  horses: { text: "一排 n + 1 匹馬，分成前 n 匹和後 n 匹。", facts: s => [['horses', M.horsesAt(at(s, 'horses')).n1]] },
  overlap: { text: "兩組各 n 匹。這個論證需要有一匹馬同時在兩組中；只有 2 匹馬時就沒有。", facts: s => { const n1 = M.horsesAt(at(s, 'horses')).n1; return [['shared', M.overlap(n1)]]; } },
};

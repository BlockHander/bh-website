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
    kicker: "第 5 章", title: "數論", sub: "整數的整除關係",
    body: `
      <p class="lede">現在是 ${M.START} 點。再過 ${M.ADD} 小時，是 ${M.END} 點，不是 ${M.START + M.ADD} 點。時鐘是用<b>模 12</b> 來計數的：它只保留除以 12 之後的餘數。</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>同樣的算術也告訴你，星期一的 ${M.DAYS_AHEAD} 天後是${M.DAY_AFTER}，因為 ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}：整整幾個星期不會改變什麼，剩下的 ${M.mod(M.DAYS_AHEAD, 7)} 天才讓星期往後移。</p>
      <p>數論透過整除與餘數來研究整數。它曾被稱為最純粹的數學，現在卻保護著網際網路上幾乎每一條連線：本章最後的 RSA 系統，完全是用這些概念建構出來的。</p>
      <p>這一章涵蓋整除與質數（5.1）、最大公因數與歐幾里得演算法（5.2）、同餘算術（5.3）、模反元素與費馬小定理（5.4），以及 RSA（5.5）。</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "模 12 的算術",
  },
  {
    kicker: '5.1', title: "整除與質數", sub: "埃拉托斯特尼篩法",
    body: `
      <p class="lede">對整數 <i>a</i> ≠ 0 和 <i>b</i>，如果對某個整數 <i>k</i> 有 ${t("b = ak")}，就說 <i>a</i> <b>整除</b> <i>b</i>，記作 ${t("a \\mid b")}。此時 <i>a</i> 是 <i>b</i> 的<b>因數</b>，<i>b</i> 是 <i>a</i> 的<b>倍數</b>。</p>
      <p><b>除法原理。</b>對任何整數 <i>a</i> 和正整數 <i>d</i>，存在唯一的 <i>q</i> 和 <i>r</i>，使 ${t("a = dq + r")} 且 ${t("0 \\le r < d")}。餘數 <i>r</i> 就是 ${t("a \\bmod d")}。</p>
      <p>整數 <i>p</i> &gt; 1 如果只有 1 和 <i>p</i> 兩個正因數，就是<b>質數</b>；否則是<b>合數</b>。1 既不是質數也不是合數。</p>
      <p><b>算術基本定理：</b>每個大於 1 的整數都能寫成質數的乘積，而且除了順序之外，寫法只有一種。${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}。</p>
      <p><b>埃拉托斯特尼篩法</b>找出 <i>n</i> 以內的質數：劃掉 2 的倍數（但保留 2），再劃掉剩下的下一個數 3 的倍數，然後是 5，依此類推。留下來的都是質數。只要用不超過 ${t('\\sqrt{n}')} 的質數去篩就夠了，因為合數必有一個不大於它的平方根的因數。當 <i>n</i> = ${M.SIEVE_N} 時，這表示 ${M.SIEVERS.join(', ')}，留下 ${M.PRIMES.length} 個質數：</p>
      <p>${M.PRIMES.join(', ')}。</p>
      <p>質數有無限多個（歐幾里得，第 2 章），但它們越來越稀疏：<b>質數定理</b>說，在 <i>x</i> 附近，大約每 ${t("\\ln x")} 個數就有 1 個是質數。</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "埃拉托斯特尼篩法",
  },
  {
    kicker: '5.2', title: "最大公因數", sub: "歐幾里得演算法",
    body: `
      <p class="lede"><b>最大公因數</b> ${t("\\gcd(a, b)")} 是能同時整除 <i>a</i> 和 <i>b</i> 的最大整數。最大公因數為 1 的兩個數<b>互質</b>。</p>
      <p>列出因數對大的數很慢。<b>歐幾里得演算法</b>（《幾何原本》第七卷，約西元前 300 年）很快，而且只依靠一個事實：${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")}，因為任何整除 <i>a</i> 和 <i>b</i> 的數，也整除 ${t("a - qb")}。相除，保留餘數，重複直到餘數為 0：</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>最後一個不為 0 的餘數就是最大公因數：${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}。</p>
      <p>圖中把它畫成幾何圖形。從 ${M.GA} 乘 ${M.GB} 的長方形裡切下能放得下的最大正方形（兩個 ${M.GB}），再從剩下的部分（${M.STEPS[0][3]} 乘 ${M.GB}）再切下最大的正方形，依此類推。最後恰好放得下的正方形邊長是 ${M.GCD}，而 ${M.GCD} 個這樣的正方形剛好鋪滿整個長方形。</p>
      <p><b>貝祖等式：</b>最大公因數永遠可以寫成這兩個數的組合。把步驟倒著走，${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}。5.4 就是用這個方法求模反元素。</p>
      <p><b>最小公倍數</b>隨之而來：${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}，這裡是 ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}。</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "由長方形切出的正方形",
  },
  {
    kicker: '5.3', title: "同餘算術", sub: "模 n 同餘",
    body: `
      <p class="lede">如果 <i>n</i> 整除 ${t("a - b")}，整數 <i>a</i> 與 <i>b</i> 就是<b>模 n 同餘</b>，記作 ${t("a \\equiv b \\pmod n")}：它們除以 <i>n</i> 的餘數相同。這就是 3.4 的等價關係，共有 <i>n</i> 個等價類。</p>
      <p>同餘與加法、乘法相容。如果 ${t("a \\equiv b")} 且 ${t("c \\equiv d \\pmod n")}，則</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>所以你可以在每一步都取餘數，讓數字保持很小。${t('7^{100}')} 的個位數：7 的次方個位數是 7, 9, 3, 1, 7, …，每 4 個重複一次，而 100 是 4 的倍數，所以 ${t('7^{100}')} 的個位數是 ${M.powmod(7, 100, 10)}。</p>
      <p>圖中是<b>模 7 的乘法表</b>。每一列恰好列出每個非零餘數一次，因此每一列都有一個 1：每個非零的數都有一個夥伴，和它的乘積是 1。這是因為 7 是質數。</p>
      <p>模 6 就不成立了。2 這一列是 ${M.ROW2_MOD6.join(', ')}：它永遠到不了 1，因為 ${t("\\gcd(2, 6) = 2")}。</p>
      <p>日常的用途：檢查碼（ISBN-13 的各位數字加權後的和 ≡ 0 (mod 10) 時才有效）、雜湊表（把鍵存在位置 ${t("k \\bmod m")}），以及日曆。</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "模 7 的乘法",
  },
  {
    kicker: '5.4', title: "模反元素與費馬小定理", sub: "模 n 的除法",
    body: `
      <p class="lede">模 <i>n</i> 下 <i>a</i> 的<b>反元素</b>，是滿足 ${t("a \\bar a \\equiv 1 \\pmod n")} 的數 ${t("\\bar a")}。有了它就可以做除法：把 ${t("ax \\equiv b")} 解為 ${t("x \\equiv \\bar a b")}。</p>
      <p>反元素恰好在 ${t("\\gcd(a, n) = 1")} 時存在，而貝祖等式（5.2）能把它找出來：如果 ${t("sa + tn = 1")}，則 ${t("sa \\equiv 1")}。模 7 時，3 的反元素是 ${M.inverse(3, 7)}，因為 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1。</p>
      <p><b>費馬小定理</b>（1640）：如果 <i>p</i> 是質數且 <i>p</i> 不整除 <i>a</i>，則</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>圖中一次又一次地乘以 ${M.BASE}，並取模 ${M.P7}：${M.POWERS.join(', ')}。經過 ${M.P7 - 1} 步後回到 1，所以 ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}。這裡的各次方走遍每個非零餘數，所以 3 是模 7 的<b>原根</b>。</p>
      <p>為什麼成立：把餘數 1, …, <i>p</i> − 1 都乘以 <i>a</i>，只是把它們重新洗牌（5.3 乘法表的每一列都是一種重新排列）。所以乘積相等：${t("a^{p-1}(p-1)! \\equiv (p-1)!")}，消去 ${t('(p-1)!')} 後剩下 ${t("a^{p-1} \\equiv 1")}。</p>
      <p>推論：${t('a^{p-2}')} 是模 <i>p</i> 下 <i>a</i> 的反元素。而且很大的次方也能縮小：${t("3^{100} \\bmod 7")}：100 = 6 · 16 + 4，所以它是 ${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)}。</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "3 的次方，模 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "一把公開的鎖，只有一把鑰匙打得開",
    body: `
      <p class="lede">1977 年，Rivest、Shamir 和 Adleman 發表了一種方法，讓任何人都能把秘密傳給素未謀面的人。它的安全性建立在一種不對稱上：把兩個大質數相乘很容易，而要把乘積重新拆回那兩個質數，據信非常困難。</p>
      <p><b>製作金鑰</b>（用小的質數，這樣才能驗算）：</p>
      <ol>
        <li>選質數 <i>p</i> = ${R.p}、<i>q</i> = ${R.q}。則 <i>n</i> = <i>pq</i> = ${R.n}。</li>
        <li>計算 ${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi}。</li>
        <li>選 <i>e</i> 使 ${t("\\gcd(e, \\varphi) = 1")}：<i>e</i> = ${R.e}。</li>
        <li>求 <i>d</i>，即 <i>e</i> 模 φ 的反元素（5.4）：<i>d</i> = ${R.d}，因為 ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1。</li>
      </ol>
      <p>公開<b>公開金鑰</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e})。把<b>私密金鑰</b> <i>d</i> = ${R.d} 保密。</p>
      <p><b>加密</b>訊息 <i>m</i> &lt; <i>n</i>：${t("c = m^e \\bmod n")}。當 <i>m</i> = ${R.m}：${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}。</p>
      <p><b>解密：</b>${t("m = c^d \\bmod n")}：${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}，又得到原來的訊息。</p>
      <p>它之所以成立，是因為 ${t("ed \\equiv 1 \\pmod{\\varphi}")}，而費馬定理（歐拉的形式）使 ${t("m^{ed} \\equiv m \\pmod n")}。要找出 <i>d</i>，攻擊者需要 φ，而這需要 <i>p</i> 和 <i>q</i>。這裡任何人都能分解 ${R.n}；真正的金鑰使用長達數百位數的質數，目前沒有任何已知的方法能讓一般電腦在可用的時間內完成分解。</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "經過 RSA 的一則訊息",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "模 12 的整數：十二個餘數排成一圈，所以數過 12 就繞回去。", facts: () => [['residues', 12]] },
  hand: { text: `指針從 ${M.START} 點走了 ${M.ADD} 小時。`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `1 到 ${M.SIEVE_N} 的數。依序劃掉 ${M.SIEVERS.join(', ')} 的倍數；留下來的（藍色）是質數。`, facts: () => [['primes', M.PRIMES.length], ["用來篩選的質數", M.SIEVERS.join(', ')]] },
  rect: { text: `${M.GA} 乘 ${M.GB} 的長方形：它的邊長就是這兩個數。`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "一次又一次切下放得下的最大正方形。最後的正方形邊長能整除它之前的所有數。", facts: s => [["已切下的正方形", M.gcdAt(at(s, 'gcd')).k], ["最後的邊長", M.GCD]] },
  modTable: { text: "a, b = 1 到 6 時的乘積 a · b mod 7。每一列恰好含 1 到 6 各一次，所以每個數都有反元素。", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "模 7 的餘數 0 到 6。", facts: () => [['modulus', M.P7]] },
  powers: { text: `${M.BASE} 模 ${M.P7} 的次方：每一步乘以 ${M.BASE}。經過 ${M.P7 - 1} 步後，這個次方是 1，正如費馬定理所說。`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "訊息，編碼成小於 n 的數。", facts: () => [['m', R.m]] },
  keys: { text: "公開金鑰 (n, e) 用來加密；私密金鑰 d 用來解密。d 是 e 模 (p − 1)(q − 1) 的反元素。", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "密文：竊聽者看到的內容。", facts: () => [['c', R.c]] },
};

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
    kicker: "第 4 章", title: "計數", sub: "不必一一列出，就能算出有多少種",
    body: `
      <p class="lede">一個四位數密碼鎖，${M.WHEELS} 個轉輪上各有 ${M.DIGITS} 種選擇。總共有多少種密碼？不是 10 + 10 + 10 + 10。每一次選擇都會讓可能性相乘：${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}。</p>
      <p>不必一一列出就能計數，這就是<b>組合學</b>。它決定密碼有多安全、程式需要多少個測試、一手撲克牌出現的機率有多大，以及演算法要跑多久，因為執行時間往往就是步驟數的計數。</p>
      <p>這一章建立計數的工具箱：加法原理與乘法原理（4.1）、排列（4.2）與組合（4.3）、巴斯卡三角形與二項式定理（4.4）、鴿籠原理（4.5）、排容原理（4.6），以及遞迴關係（4.7）。</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "一萬種密碼",
  },
  {
    kicker: '4.1', title: "加法原理與乘法原理", sub: "先用加法，再用乘法",
    body: `
      <p class="lede">所有的計數都建立在兩個原理上。</p>
      <p><b>乘法原理。</b>如果一件工作分成依序進行的步驟，第一步有 <i>m</i> 種做法，第二步有 <i>n</i> 種做法（不論第一步怎麼做），那麼兩步合起來共有 ${t("m \\cdot n")} 種做法。</p>
      <p>圖中的一套穿搭，是先選襯衫（${O[0]} 種選擇），再選褲子（${O[1]} 種），最後選鞋子（${O[2]} 種）。<b>樹狀圖</b>在每一步分支，從根到葉子的每一條路徑就是一套穿搭：${O.join(' × ')} = ${M.OUTFITS}。</p>
      <p><b>加法原理。</b>如果一件工作可以用兩種<i>互不相交</i>的方式之一完成，第一種有 <i>m</i> 個選項，第二種有 <i>n</i> 個選項，且彼此沒有重疊，那麼共有 ${t("m + n")} 種做法。從 ${M.SUMRULE[0]} 種湯<i>或</i> ${M.SUMRULE[1]} 種沙拉中選一樣，有 ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} 種選擇；一份湯<i>和</i>一份沙拉各選一樣，則有 ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]} 種。</p>
      <p>兩個原理合用，可以計算像密碼這類問題。以 26 個小寫字母和 10 個數字組成的 6 個字元密碼，共有 ${t('36^6')} = ${n0(36 ** 6)} 種可能；<i>至少含一個數字</i>的密碼，等於全部減去完全不含數字的：${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}。計算補集往往是最容易切入的方法。</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "穿搭樹狀圖",
  },
  {
    kicker: '4.2', title: "排列", sub: "有順序的排法",
    body: `
      <p class="lede"><b>排列</b>是有順序的排法。把金牌、銀牌、銅牌頒給 ${M.RUNNERS} 位跑者，有多少種方式？</p>
      <p>用乘法原理：金牌有 ${M.RUNNERS} 種選擇，接著銀牌剩下 ${M.RUNNERS - 1} 種，銅牌剩下 ${M.RUNNERS - 2} 種：${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}。</p>
      <p>從 <i>n</i> 個物件中取出 <i>k</i> 個做有順序的排列，方法數為</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>其中 ${t("n! = n(n-1)\\cdots 2 \\cdot 1")}（讀作「<i>n</i> 階乘」），且 0! = 1。把全部 <i>n</i> 個都排進去得到 ${t('n!')}：${M.RUNNERS} 位跑者的名次有 ${n0(M.fact(M.RUNNERS))} 種可能。</p>
      <p>階乘成長得很快。一副 52 張的撲克牌可以洗成 ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> 種順序，所以洗得夠均勻的一副牌，幾乎可以確定排成了過去從來沒有任何一副牌出現過的順序。</p>
      <p><b>允許重複</b>時，計數就不同了：從 <i>n</i> 個符號中取出長度為 <i>k</i> 的序列，可以重複，共有 ${t('n^k')} 種可能（就像密碼鎖的 ${M.DIGITS}<sup>${M.WHEELS}</sup>）。</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "金、銀、銅",
  },
  {
    kicker: '4.3', title: "組合電路", sub: "不考慮順序的選法",
    body: `
      <p class="lede"><b>組合</b>是不考慮順序的選取。當 ${M.PEOPLE} 個人彼此握手時，每次握手是一個<i>配對</i>，配對 {Ann, Ben} 和 {Ben, Ann} 是同一個。</p>
      <p>先算有順序的配對：${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}。每次握手被算了兩次，兩個順序各一次，所以共有 ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES} 次。圖中就是連接 ${M.PEOPLE} 個點的 ${M.SHAKES} 條邊。</p>
      <p>一般來說，每個含 <i>k</i> 個物件的集合會以 ${t('k!')} 種順序出現，所以 <i>n</i> 個元素的集合中，含 <i>k</i> 個元素的子集合個數為</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>讀作「<i>n</i> 取 <i>k</i>」。從 52 張牌中取 5 張牌的一手牌：${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}。決定要取哪 <i>k</i> 個，等同於決定要留下哪 ${t("n - k")} 個，所以 ${t("\\binom{n}{k} = \\binom{n}{n-k}")}。</p>
      ${tbl(['', "有順序", "無順序"], [["不重複", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["可重複", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>最後一項「星星與隔板」計算允許重複的選取：從 5 種口味中選 3 球冰淇淋，可以重複，共有 ${t('\\binom{7}{3}')} = ${M.C(7, 3)} 種。</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "十五次握手",
  },
  {
    kicker: '4.4', title: "巴斯卡三角形與二項式定理", sub: "每一項都是上方兩項之和",
    body: `
      <p class="lede">把數 ${t('\\binom{n}{k}')} 一列一列寫出來，<i>n</i> = 0, 1, 2, …。每一項都是上方兩項之和，這就是<b>巴斯卡恆等式</b>：</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>原因：固定 <i>n</i> 個元素中的某一個。含有它的 <i>k</i> 元子集合（從 ${t("n - 1")} 個中再取其餘 ${t("k - 1")} 個），和不含它的（從 ${t("n - 1")} 個中取全部 <i>k</i> 個），合起來就是全部。</p>
      <p>每一列是和的冪次的係數。<b>二項式定理</b>：</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>因為每一項都是從 <i>n</i> 個因式中的 <i>k</i> 個取 <i>y</i>。例如 ${t('(x+y)^4')} = ${M.binom(4)}。</p>
      <p>令 <i>x</i> = <i>y</i> = 1，得到 ${t("\\sum_k \\binom{n}{k} = 2^n")}：第 6 列的和為 ${M.rowSum(6)} = 2<sup>6</sup>，也就是 6 元素集合的子集合個數，如 3.1 所述。</p>
      <p>這個三角形以布萊茲·巴斯卡 1654 年的論著命名，但在此之前好幾個世紀，中國（楊輝，1261）、波斯和印度就已經出現了。</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "巴斯卡三角形",
  },
  {
    kicker: '4.5', title: "鴿籠原理", sub: "鴿子比籠子多",
    body: `
      <p class="lede">如果把超過 <i>k</i> 個物件放進 <i>k</i> 個盒子，就會有某個盒子至少放進兩個。這很顯然，卻出奇地有力。</p>
      <p>任何 ${M.PIGEONS} 個人之中，必有兩人同月出生：${M.HOLES} 個月份就是盒子，而 ${M.PIGEONS} &gt; ${M.HOLES}。圖中把人一個個放進去，第 ${M.PIGEONS} 個人已經沒有新的月份可去。這個原理沒有說是<i>哪一個</i>月份，只說必有一個月份重複。</p>
      <p><b>推廣形式：</b>如果把 <i>N</i> 個物件放進 <i>k</i> 個盒子，某個盒子至少放進 ${t("\\lceil N/k \\rceil")} 個。100 個人之中，至少有 ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)} 個人同月出生。</p>
      <p>再看三個例子：</p>
      <ul>
        <li>從 1 到 10 中任取 6 個整數：其中有兩個的和為 11。（盒子就是 5 組配對 {1, 10}、{2, 9}、{3, 8}、{4, 7}、{5, 6}。）</li>
        <li>在任何一群人之中，必有兩人在這群人裡的朋友數相同。（<i>n</i> 個人的朋友數從 0 到 <i>n</i> − 1，但 0 和 <i>n</i> − 1 不可能同時出現。）</li>
        <li>從較大的有限集合到較小的有限集合的函數，不可能是一對一的（第 3 章）。</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "十三個生日，十二個月份",
  },
  {
    kicker: '4.6', title: "排容原理", sub: "加起來，減去重疊，再加回來",
    body: `
      <p class="lede">在 1 到 ${M.N100} 的數中，有多少個是 2 的倍數或 3 的倍數？</p>
      <p>能被 2 整除的有 ${M.BY2} 個，能被 3 整除的有 ${M.BY3} 個。但 ${M.BY2} + ${M.BY3} 把 6 的倍數算了兩次，而 6 的倍數有 ${M.BY6} 個（${t("\\lfloor 100/6 \\rfloor")}）。把它們減去一次：</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>圖中藍色方塊是 2 的倍數，紅色是 3 的倍數，深色是兩者都是的數。有 ${M.N100 - M.BY2OR3} 個數兩者都不是。</p>
      <p>三個集合時，先加各個單獨的集合，減去兩兩的交集，再加回三個的交集（它被加了三次，又被減了三次）：</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>能被 2、3 或 5 整除的數：${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}。對任意多個集合，規律都相同，正負號交替出現。</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "2 或 3 的倍數",
  },
  {
    kicker: '4.7', title: "遞迴關係", sub: "從較小的情形累積出來的計數",
    body: `
      <p class="lede">有時候，<i>n</i> 的計數最容易用較小的 <i>n</i> 的計數來描述。這種描述就是<b>遞迴關係</b>。</p>
      <p><b>河內塔。</b>把一疊圓盤從柱 A 移到柱 C，一次移一個圓盤，且大圓盤不能放在小圓盤上。要移動 <i>n</i> 個圓盤：先把上面的 ${t("n - 1")} 個移到 B，再把最大的移到 C，然後把那 ${t("n - 1")} 個移到它上面。所以移動次數滿足</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>得到 1, 3, 7, 15, …，再用數學歸納法（第 2 章）證明 ${t("T(n) = 2^n - 1")}。圖中用 ${M.hanoiMoves(M.DISCS)} 步解開 ${M.DISCS} 個圓盤。傳說中的 ${M.LEGEND} 個圓盤需要 ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> 步：每秒一步的話，約需 ${Math.round(M.LEGEND_YEARS / 1e9)} 十億年。</p>
      <p><b>費波那契數</b>的定義是 ${t("F_n = F_{n-1} + F_{n-2}")}，其中 ${t("F_1 = F_2 = 1")}：${M.FIB.join(', ')}, …。例如它們可以計算爬 <i>n</i> − 1 階樓梯、每次走 1 階或 2 階的方法數：最後一步是 1 階或 2 階，這就把計數分成兩個較小的情形。</p>
      <p>遞迴關係也描述遞迴演算法的執行時間：合併排序的 ${t("T(n) = 2T(n/2) + n")} 解出來約為 ${t("n \\log_2 n")}。</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "河內塔",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `四個轉輪的密碼鎖：每個轉輪有 ${M.DIGITS} 種選擇，彼此獨立。`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "選擇樹。每一層是一個步驟；從根到葉子的每一條路徑是一套穿搭。", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS} 位跑者，任何一位都可能獲勝。`, facts: () => [["所有可能的名次順序", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "金、銀、銅：順序有差別，而且沒有跑者能拿兩個名次。", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "每一對人握一次手。一對沒有順序。", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE} 個人，每個人和其他 ${M.PEOPLE - 1} 個人握手。`, facts: () => [["有順序的配對", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "巴斯卡三角形：第 n 列是 C(n, 0) … C(n, n)，每一項都是上方兩項之和。", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "十二個月份：盒子。", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS} 個人放進各自的出生月份。第 ${M.PIGEONS} 個人必定與人同月。`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "1 到 100 的數字，每列十個。藍色：2 的倍數。紅色：3 的倍數。深色：兩者都是，也就是 6 的倍數。", facts: () => [["2 的倍數", M.BY2], ["3 的倍數", M.BY3], ["6 的倍數", M.BY6], ["2 或 3 的倍數", M.BY2OR3]] },
  pegs: { text: "三根柱子。每根柱子只有最上面的圓盤能移動，而且不能放到較小的圓盤上。", facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS} 個圓盤，用 ${M.hanoiMoves(M.DISCS)} 步移完：T(n) = 2T(n − 1) + 1 = 2ⁿ − 1。`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};

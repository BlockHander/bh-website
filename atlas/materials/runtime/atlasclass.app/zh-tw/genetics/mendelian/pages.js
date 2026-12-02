// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: "第 1 章", title: "孟德爾遺傳", sub: "分離、獨立分配與機率",
    body: `
      <p class="lede">基因成對存在，親代會隨機傳給子代每一對中的一個。本章幾乎所有內容，都來自這句話與機率的規則。</p>
      <p>Gregor Mendel 用園藝豌豆推導出這個道理。他在 1866 年發表結果，卻一直被忽視，直到 1900 年三位植物學家 Hugo de Vries、Carl Correns 與 Erich von Tschermak 發現了相同的模式。</p>
      <p>本章從一個基因開始，接著是兩個，再到任意多個，說明如何預測雜交結果，以及如何用計數檢驗預測。然後談到對偶基因會混合、致死或相互遮蔽的基因，以及如何從家族譜讀出遺傳方式。</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "分離律", sub: "每位親代各提供一個等位基因",
    body: `
      <p class="lede">Mendel 讓純種的圓形種子豌豆與皺形種子豌豆雜交。所有 F<sub>1</sub> 種子都是圓的。F<sub>1</sub> 植株自交後，F<sub>2</sub> 約為 3 圓 : 1 皺。他研究的全部七個性狀都看到同樣的結果：</p>
      <table class="data">
        <tr><th>性狀</th><th>顯性</th><th>隱性</th><th>比例</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>全部七個</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>他的解釋是：每株植物帶有兩份遺傳因子，現在稱為<b>基因</b>（gene），而這兩份可以不同。不同的版本就是<b>對偶基因</b>（allele）：<i>R</i>（圓）與 <i>r</i>（皺）。一株植物的兩個對偶基因會<b>分離</b>到不同的配子中，所以 <i>Rr</i> 植株產生的 <i>R</i> 與 <i>r</i> 配子數量相等。配子隨機結合。</p>
      <p>圖中的方格是<b>龐內特方格</b>（Punnett square）：卵在左側，精子在上方，每一格代表一次機率相等的受精。基因型為 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>。因為 <i>R</i> 是<b>顯性</b>，<i>RR</i> 與 <i>Rr</i> 看起來相同，表現型為 3 : 1。</p>
      <p>圓形種子可能是 <i>RR</i> 或 <i>Rr</i>。與隱性的 <i>rr</i> 進行<b>測交</b>（testcross）就能分辨：<i>RR</i> × <i>rr</i> 的子代全是圓的，<i>Rr</i> × <i>rr</i> 的子代為 1 圓 : 1 皺。</p>
      <p>其物質基礎是減數分裂：兩個對偶基因位於一對同源染色體的兩條上，在減數分裂 I 時分到不同的配子。</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "單因子雜交",
  },
  {
    kicker: '1.2', title: "獨立分配", sub: "分支法",
    body: `
      <p class="lede">位於不同染色體上的基因會獨立分配：配子得到某個基因的哪個對偶基因，與它得到另一個基因的哪個對偶基因無關。</p>
      <p>所以兩個基因的雜交就是同時進行兩次單基因雜交，機率相乘。在 <i>Aa Bb</i> × <i>Aa Bb</i> 中，P(<i>A</i>_) = 3/4，P(<i>B</i>_) = 3/4，所以</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>四種表現型的比例為 9 : 3 : 3 : 1。圖中以<b>分支圖</b>（branch diagram）畫出：每個基因一個分叉，每個分支依其機率加權，每片葉的機率是沿路徑各機率的乘積。</p>
      <p>這個方法在龐內特方格不適用時仍然可行。三個基因時，<i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>：</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>雙親都是異型合子的基因數</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>配子的種類</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>子代的基因型數</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>表現型數（完全顯性）</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>龐內特方格的格數</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>兩條規則就能完成所有計算。<b>乘法規則</b>：對獨立事件，P(A 且 B) = P(A) P(B)。<b>加法規則</b>：對互斥事件，P(A 或 B) = P(A) + P(B)。<i>Aa</i> × <i>Aa</i> 產生異型合子的機率是 1/4 + 1/4 = 1/2：卵給 <i>A</i> 而精子給 <i>a</i>，或反過來。</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "機率沿分支相乘",
  },
  {
    kicker: '1.3', title: "二項分布", sub: "一個家庭中有幾個",
    body: `
      <p class="lede">兩位隱性疾病的帶因者，每個孩子各自獨立地有 1/4 的機率患病。四個孩子中恰好有兩個患病的機率是多少？</p>
      <p>某一種順序，例如患病、患病、未患病、未患病，機率是 (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256。但是兩個患病的孩子可以是四個中的任意兩個，這樣的順序有 C(4, 2) = 6 種，且彼此互斥：</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>一般而言，若 <i>n</i> 次獨立試驗各自成功的機率為 <i>p</i>，</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>4 個孩子中患病的人數</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>機率（/256）</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>這五個機率加起來為 1。最可能的家庭是有一個孩子患病，而不是「預期」的 4 × 1/4 = 1：比例描述的是大量樣本，而四個孩子的家庭太小了。</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "四個孩子的家庭，依患病人數",
  },
  {
    kicker: '1.4', title: "檢驗比例", sub: "卡方適合度檢定",
    body: `
      <p class="lede">計數絕不會與比例完全吻合。<b>卡方檢定</b>（chi-square test）是問這個差距是否小到可以歸因於機率。</p>
      <p>Mendel 的二因子雜交 F<sub>2</sub> 有 ${M.NTOT} 顆種子。虛無假設是這兩個基因獨立分配，所以各類應為 9 : 3 : 3 : 1，每一類的期望計數是 ${M.NTOT} 乘以它所占的比例：</p>
      <table class="data">
        <tr><th>類別</th><th>觀察值 <i>o</i></th><th>期望值 <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>共有 4 類，所以<b>自由度</b>（degrees of freedom）= 4 − 1 = ${M.DF}。df = 3、<i>p</i> = 0.05 的臨界值是 ${M.CRIT[3]}。這裡的 χ² 遠低於它（<i>p</i> ≈ ${f(M.P_VALUE)}）：我們無法拒絕獨立分配。</p>
      <p>兩點提醒。檢定用的是<b>計數</b>，絕不用百分比，因為相同的百分比若來自更多種子，證據更強。而且它要求每個期望計數至少約為 5。</p>
      <p>χ² 很大表示資料不吻合，但並不說明原因。連鎖的基因（第 2 章）、致死對偶基因，或種子不均勻地死亡，都可能使它變大。</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "觀察值與期望值",
  },
  {
    kicker: '1.5', title: "顯性及其例外", sub: "混合、並存與致死",
    body: `
      <p class="lede">顯性是兩個對偶基因對表現型之效應的關係，而不是對偶基因本身的性質。Mendel 的七個性狀剛好都表現完全顯性。</p>
      <p><b>不完全顯性：</b>異型合子介於兩者之間。紅色金魚草（<i>C</i><sup>R</sup><i>C</i><sup>R</sup>）與白色（<i>C</i><sup>W</sup><i>C</i><sup>W</sup>）雜交得到粉紅色，粉紅 × 粉紅得到 1 紅 : 2 粉紅 : 1 白。表現型比例就是基因型比例，因為每種基因型看起來都不同。一個 <i>C</i><sup>R</sup> 對偶基因產生的色素是兩個的一半。</p>
      <p><b>共顯性：</b>異型合子同時表現兩者。在 ABO 血型中，<i>I</i><sup>A</sup> 與 <i>I</i><sup>B</sup> 各自在紅血球上加上自己的糖，所以 <i>I</i><sup>A</sup><i>I</i><sup>B</sup> 是 AB 型，而且兩者對 <i>i</i> 都是顯性。三個對偶基因有 ${M.genotypeCount(3)} 種基因型，但只有 ${M.ABO.phenotypes} 種表現型（A、B、AB、O）。一個基因有 <i>n</i> 個對偶基因時，基因型有 <i>n</i>(<i>n</i> + 1)/2 種。</p>
      <p><b>致死對偶基因：</b>1905 年 Lucien Cuénot 發現，黃色小鼠互相交配，生出黃色與非黃色的幼鼠比例為 2 : 1，從來不是 3 : 1，也沒有純種的黃色品系。黃色對偶基因 <i>A</i><sup>Y</sup>（圖中寫作 <i>Y</i>）對毛色是顯性，對死亡卻是隱性：<i>YY</i> 胚胎會死亡，使原本應是 <i>YY</i> 的那 1/4 消失。</p>
      <p>這些都會改變比例，但每一種仍屬孟德爾式：對偶基因照常分離，只是表現型不同而已。</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "粉紅金魚草與消失的小鼠",
  },
  {
    kicker: '1.6', title: "上位性", sub: "一個基因遮蔽另一個基因",
    body: `
      <p class="lede">當兩個基因在同一條路徑中作用時，其中一個可以掩蓋另一個的效應。這稱為<b>上位性</b>（epistasis），它把二因子雜交的 16 個方格歸併成較少的類別。</p>
      <p>圖中 <i>Aa Bb</i> × <i>Aa Bb</i> 的 16 個方格保持不變；改變的只是把基因型轉成表現型的規則。</p>
      <table class="data">
        <tr><th>交互作用</th><th>例子</th><th>比例</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>隱性上位：</b>在拉布拉多獵犬中，<i>B</i>（黑色）對 <i>b</i>（巧克力色）為顯性，但基因型為 <i>ee</i> 的狗無法把深色色素沉積到毛髮中，無論它的 <i>B</i> 基因為何，都是黃色。3 份 <i>B</i>_<i>ee</i> 與 1 份 <i>bbee</i> 合併：9 : 3 : 4。</p>
      <p><b>重複隱性上位：</b>兩個基因各製造同一條紫色色素路徑中的一種酶。任一個為同型合子隱性，路徑就被破壞，所以只有 <i>C</i>_<i>P</i>_ 是紫色：9 : 7。Bateson 與 Punnett 讓兩株白色甜豌豆雜交，得到紫色的 F<sub>1</sub> 植株，因為兩個親本是在不同的步驟被破壞。</p>
      <p><b>顯性上位：</b>在夏南瓜中，顯性的 <i>W</i> 使果實為白色，不論另一個基因為何；在 <i>ww</i> 植株中，<i>Y</i>_ 為黃色，<i>yy</i> 為綠色：12 : 3 : 1。</p>
      <p>改變後的比例是路徑的線索：9 : 7 表示同一條線上有兩個步驟，其中任何一個都可能失效。</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "十六個方格，四種比例",
  },
  {
    kicker: '1.7', title: "系譜", sub: "從家族判讀遺傳",
    body: `
      <p class="lede">人類的雜交無法人為設計，所以遺傳學家要判讀家族的<b>系譜</b>（pedigree）：方形代表男性，圓形代表女性，實心符號代表患者，世代以羅馬數字標示。</p>
      <table class="data">
        <tr><th>模式</th><th>特徵</th></tr>
        <tr><td>體染色體隱性</td><td>未患病的雙親生出患病的孩子；會隔代出現；兩性機會相同</td></tr>
        <tr><td>體染色體顯性</td><td>每位患者都有患病的親代；患病親代的孩子約有一半患病</td></tr>
        <tr><td>X 連鎖隱性</td><td>多為男性，經由未患病的母親而有親緣關係；從不由父親傳給兒子</td></tr>
        <tr><td>X 連鎖顯性</td><td>患病的父親會傳給每個女兒，不傳給任何兒子</td></tr>
      </table>
      <p>圖中，II-1 患病但他的雙親沒有：這個性狀是隱性，而且雙親都是 <i>Aa</i>。他的姊妹 II-2 未患病，所以她不是 <i>aa</i>。其餘三種機率相等的結果 <i>AA</i>、<i>Aa</i>、<i>aA</i> 中，有兩種使她成為帶因者：</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>她的伴侶是已知的帶因者。要使他們的孩子患病，她必須是帶因者，而且兩人都要傳下 <i>a</i>：</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>在真實的家族中，有兩個細節很重要。<b>外顯率</b>（penetrance）是具有某基因型的人中，確實表現出該表現型者所占的比例；外顯率為 80% 的顯性對偶基因，看起來可能會隔代。<b>表現度</b>（expressivity）則是在表現出來的人身上，表現的強弱程度。</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "一個體染色體隱性遺傳的譜系圖",
  },
];

export const PLATES = {
  monoGametes: { text: "Rr 植株的配子，卵在左側，精子在上方：一半帶有 R（紅色，顯性），一半帶有 r（白色）。", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "每一格是一次受精，機率相等：一個對偶基因來自卵，一個來自精子。", facts: s => [['filled', `4 個中的 ${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} 個`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "後代：RR 與 Rr 的種子是圓的，rr 是皺的。", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["孟德爾", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "每個基因一個分叉。A 分叉分成 3/4 A_ 與 1/4 aa；它的每個分支接著對 B 以同樣方式獨立分叉。", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "位於不同染色體上的基因"]] },
  leaves: { text: "每片葉的機率是沿路徑的乘積，以十六分之一計。", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "4 個孩子中有 k 個患病的機率，每個孩子患病的機率為 1/4。", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "四個中恰好兩個：每種順序的機率是 (1/4)²(3/4)² = 9/256，六種順序在圖上方輪流顯示。", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "Mendel 的四類種子計數，隨圖的進行逐一計入。", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "9 : 3 : 3 : 1 對相同種子數的預測。", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "χ² 隨計數增加，並按比例對照 df = 3、p = 0.05 的臨界值繪出。", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["目前的 χ²", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["最終 χ²", f(M.CHI2, 3)], ["臨界值", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "紅 × 白金魚草的 F₂。粉紅色異型合子製造一半的色素；每種基因型都有自己的顏色。", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Yy × Yy 的小鼠。YY 的四分之一在胚胎期死亡，所以出生的幼鼠為 2 黃 : 1 非黃。", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["出生的黃色", '2/3'], ["出生的非黃色", '1/3']] },
  epiGrid: { text: "二因子雜交的 16 種基因型。它們從不改變；改變的是把它們歸類成表現型的規則。", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "依目前的規則，16 個方格中各有多少落在每種表現型。", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "兩位未患病的雙親生下患病的兒子：兩人都必須是帶因者，所以這個性狀是隱性。", facts: () => [["I-1、I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA 或 Aa"]] },
  pedRisk: { text: "他們的孩子是 aa 的機率：II-2 必須是帶因者（2/3），而且雙親都必須傳下 a（1/4）。", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};

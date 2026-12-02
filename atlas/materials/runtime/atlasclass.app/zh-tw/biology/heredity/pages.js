// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "遺傳", sub: "減數分裂與孟德爾",
    body: `
      <p class="lede">親代會把一半的染色體傳給下一代。是哪一半,取決於機率,而孟德爾計數的正是這個機率。</p>
      <p>圖中,一個有四條染色體的細胞產生四個各有兩條染色體的細胞。紅色染色體來自細胞的母方,藍色染色體來自父方。每個新細胞從每一對中得到一條,但是哪一條是隨機的。</p>
      <p>本章追蹤染色體在<b>減數分裂</b>中的變化,說明減數分裂如何將染色體重新洗牌,並用機率預測雜交的後代。接著討論孟德爾比例無法描述的遺傳模式、環境在表現型中的作用,以及染色體分配錯誤時會發生什麼事。</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "2n = 4 的細胞進行減數分裂",
  },
  {
    kicker: '5.1', title: "減數分裂", sub: "一個二倍體細胞,四個單倍體細胞",
    body: `
      <p class="lede">減數分裂產生的配子(卵和精子),染色體數目只有親代的一半。</p>
      <p><b>二倍體</b>細胞(2<i>n</i>)有兩套染色體,每個親代各提供一套。成對的兩條染色體是<b>同源染色體</b>:長度相同,基因相同且排列順序相同,但這些基因可能有不同的版本(<b>對偶基因</b>)。人類體細胞的 2<i>n</i> = ${H2};人類配子是<b>單倍體</b>,<i>n</i> = ${HN}。</p>
      <p>減數分裂之前,DNA 先被複製,所以每條染色體都是兩條相同的<b>姊妹染色分體</b>,在著絲點處相連。接著進行兩次分裂:</p>
      <p><b>減數分裂 I</b> 分開同源染色體。成對的染色體一起排列在細胞中央,每一對中的一條移向每一極。此時兩個細胞都是單倍體,不過染色體仍各有兩條染色分體。</p>
      <p><b>減數分裂 II</b> 分開姊妹染色分體,過程與有絲分裂相似。結果:四個單倍體細胞。</p>
      <table class="data">
        <tr><th>圖中階段</th><th>細胞數</th><th>每個細胞的染色體數</th><th>每條染色體的染色分體數</th><th>每個細胞的 DNA 量</th></tr>
        ${stageRow("減數分裂 I 之前", 0)}${stageRow("減數分裂 I 之後", 3)}${stageRow("減數分裂 II 之後", 5)}
      </table>
      <p>每個細胞的 DNA 量以一個配子的量為單位。有絲分裂保持染色體數目並產生相同的細胞;減數分裂使染色體數目減半,並產生彼此不同的細胞。受精使兩個單倍體配子結合,恢復為 2<i>n</i>。</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "兩次分裂使染色體數減半",
  },
  {
    kicker: '5.2', title: "交換", sub: "同源染色體互換片段",
    body: `
      <p class="lede">減數分裂 I 開始時,同源染色體配對,此時非姊妹染色分體會交換相對應的片段。這就是<b>互換</b>。</p>
      <p>配對的同源染色體共有四條染色分體,合稱<b>四分體</b>。紅色同源染色體的一條染色分體與藍色的一條在相同位置斷裂,並彼此接合。它們交叉的點稱為<b>交叉點</b>。</p>
      <p>圖中,基因 <i>A</i> 位於互換處的上方,基因 <i>B</i> 位於下方。紅色同源染色體帶有 <i>A</i> 和 <i>B</i>,藍色的帶有 <i>a</i> 和 <i>b</i>。減數分裂後,四條染色分體帶有:</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p><b>重組型</b>染色分體帶有親代任一條染色體都沒有的對偶基因組合。互換使配子得到的每一條染色體,都是兩條同源染色體拼接而成,而不是其中任何一條的複製品。</p>
      <p>染色體上相距較遠的兩個基因,比相距較近的兩個基因更容易在兩者之間發生互換(5.4)。</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "A 與 B 之間的交換",
  },
  {
    kicker: '5.2', title: "獨立分配與隨機受精", sub: "組合數比人類的人數還多",
    body: `
      <p class="lede">在減數分裂 I 中期,每一對同源染色體都以來自母方的染色體在某一側或另一側的方式排列,且與其他各對互不影響。這就是<b>獨立分配</b>。</p>
      <p>圖中,長的一對帶有基因 <i>A</i>,短的一對帶有基因 <i>B</i>。一種排列方式會使 <i>A B</i> 移向一極,<i>a b</i> 移向另一極。它的鏡像排列則使 <i>A b</i> 和 <i>a B</i> 分開。經過許多次減數分裂後,四種配子出現的機會相等。</p>
      <p>有 <i>n</i> 對染色體時,就有 2<sup><i>n</i></sup> 種組合。對人類而言,<i>n</i> = ${HN}:</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>隨機受精。</b>這些卵中的任何一個都可能與這些精子中的任何一個相遇,所以一對夫妻可能產生 ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} 種不同的受精卵,這還沒有算上互換增加的變化。</p>
      <p>互換、獨立分配和隨機受精合在一起,使有性生殖的每個後代在遺傳上都是獨一無二的(同卵雙胞胎除外),也為天擇提供了可作用的變異。</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "兩對染色體,兩種排列方式",
  },
  {
    kicker: '5.3', title: "孟德爾分離定律", sub: "每位親代各提供一個等位基因",
    body: `      <p class="lede">孟德爾讓豌豆植株雜交,並計算子代的數量。他讓圓形種子與皺縮種子的雜種彼此雜交,下一代(F<sub>2</sub>)的比例約為 3 圓形 : 1 皺縮。</p>
      <table class="data">
        <tr><th>性狀</th><th>顯性</th><th>隱性</th><th>比例</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>一個基因有不同的對偶基因:<i>R</i>(圓形)與 <i>r</i>(皺縮)。生物體的一對對偶基因稱為<b>基因型</b>;它表現出來的性狀稱為<b>表現型</b>。<i>RR</i> 與 <i>rr</i> 是<b>同型合子</b>,<i>Rr</i> 是<b>異型合子</b>。<i>R</i> 是<b>顯性</b>:<i>Rr</i> 的種子是圓形。<i>r</i> 是<b>隱性</b>:只有在 <i>rr</i> 時才表現出來。</p>
      <p><b>分離律。</b>一個基因的兩個對偶基因會分開進入不同的配子,每種配子各佔一半。這發生在減數分裂 I:帶有它們的同源染色體移向相反的兩極。</p>
      <p><b>龐尼特方格</b>把每種卵與每種精子配對:<i>Rr</i> × <i>Rr</i> 得到 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>,也就是 3 圓形 : 1 皺縮。</p>
      <p>圓形種子可能是 <i>RR</i> 或 <i>Rr</i>。與 <i>rr</i> 植株進行<b>測交</b>就能分辨:<i>RR</i> 的子代全是圓形,<i>Rr</i> 的子代有一半是皺縮。</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "兩個基因與機率法則", sub: '9 : 3 : 3 : 1',
    body: `      <p class="lede">位於不同染色體上的基因會彼此獨立遺傳:這就是孟德爾的<b>獨立分配律</b>,源於各對染色體獨立排列(5.2)。</p>
      <p>因此可以一次只處理一個基因,再用兩個規則合併:</p>
      <p><b>乘法規則。</b>對於獨立事件,P(<i>A</i> 且 <i>B</i>) = P(<i>A</i>) × P(<i>B</i>)。<br><b>加法規則。</b>對於互斥事件,P(<i>A</i> 或 <i>B</i>) = P(<i>A</i>) + P(<i>B</i>)。</p>
      <p><b>範例。</b><i>RrYy</i> × <i>RrYy</i>,黃色(<i>Y</i>)對綠色(<i>y</i>)為顯性。每個基因單獨看,3/4 為顯性,1/4 為隱性:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>表現型</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>每 16 個中</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>加法規則可以求出異型合子:在 <i>Rr</i> × <i>Rr</i> 中,<i>Rr</i> 的產生方式是 <i>R</i> 卵配 <i>r</i> 精子,或 <i>r</i> 卵配 <i>R</i> 精子,¼ + ¼ = ½。</p>
      <p>這些規則適用於龐尼特方格不便處理的情況:<i>AaBbCc</i> × <i>AaBbCc</i> 的子代中,P(<i>aabbcc</i>) = (¼)³ = 1/64。</p>
      <p>圖中每顆種子的形狀就是它的形狀;白色代表黃色,灰色代表綠色。</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "檢驗比例:卡方檢定", sub: "差異只是巧合嗎?",
    body: `      <p class="lede">實際計數永遠不會與預測的比例完全相符。<b>卡方檢定</b>用來判斷差異是否小到可以歸因於機率。</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>其中 <i>o</i> 是每一類的觀察數,<i>e</i> 是期望數。這裡的<b>虛無假設</b>是:兩個基因獨立分配,所以 F<sub>2</sub> 為 9 : 3 : 3 : 1。孟德爾計數了 ${M.NTOT} 顆種子:</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>總計</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>自由度 = 類別數 − 1 = ${M.CHI.df}。依公式表,<i>p</i> = 0.05 時的臨界值是 ${M.CRIT[3]}。由於 ${f(M.CHI2)} < ${M.CRIT[3]},我們<b>無法拒絕</b>虛無假設:這種大小的偏差是機率造成的。</p>
      <p>若 χ² 大於臨界值,就要拒絕虛無假設:這些基因可能連鎖(5.4),或是某種基因型的存活率較低。請使用計數,不要用百分比;此外,無法拒絕只是支持假設,並不能證明它。</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "觀察值與期望值",
  },
  {
    kicker: '5.4', title: "連鎖基因與圖距單位", sub: "一起遺傳的基因",
    body: `      <p class="lede">位於同一條染色體上且距離很近的基因是<b>連鎖</b>的:它們傾向一起遺傳,不會獨立分配。</p>
      <p>只有它們之間發生交換,才能把它們分開。在圖中,<i>A</i> 與 <i>B</i> 之間的交換會產生重組染色分體;發生在這一段之外的交換,則不會改變原本的組合。</p>
      <p><b>測交。</b>一隻果蠅從一方親代得到 <i>A B</i>,從另一方得到 <i>a b</i>,把它與 <i>aabb</i> 交配。若基因獨立分配,四種類型的比例會是 1 : 1 : 1 : 1。但結果並非如此:</p>
      <table class="data">
        <tr><th>子代</th><th>數量</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>RF 是<b>重組頻率</b>。一個<b>圖距單位</b>(厘摩)等於 1% 的重組,所以 <i>A</i> 與 <i>B</i> 相距 ${+(M.RF * 100).toFixed(1)} 個圖距單位。距離越遠,落在兩者之間的交換越多:頻率越高。頻率不會超過 50%,這就是不連鎖基因的結果。</p>
      <p><b>作圖。</b>若 <i>A</i>–<i>B</i> 為 ${M.MAP3.AB},<i>B</i>–<i>C</i> 為 ${M.MAP3.BC},<i>A</i>–<i>C</i> 為 ${M.MAP3.AC},則 ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}:順序是 <i>A</i>–<i>B</i>–<i>C</i>。</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "交換發生的位置",
  },
  {
    kicker: '5.4', title: "性聯基因", sub: "兒子的 X 染色體來自母親",
    body: `      <p class="lede">人類與果蠅的雌性是 XX,雄性是 XY。位於 X 染色體上的基因稱為<b>X 連鎖</b>基因;小小的 Y 染色體只帶有少數基因。</p>
      <p>雄性只有一條 X,所以它帶有的對偶基因不論顯性或隱性都會表現出來。雌性要兩條 X 都帶有隱性 X 連鎖性狀才會表現;只有一個拷貝時,她是<b>帶因者</b>。</p>
      <p><b>摩根的果蠅。</b>白眼(<i>r</i>)是隱性的 X 連鎖對偶基因。帶因者雌蠅 X<sup><i>R</i></sup>X<sup><i>r</i></sup> × 紅眼雄蠅 X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>女兒</th><th>兒子</th></tr>
        <tr><td>紅眼</td><td>全部(一半是帶因者)</td><td>一半</td></tr>
        <tr><td>白眼</td><td>無</td><td>一半</td></tr>
      </table>
      <p>父親把他的 X 傳給每個女兒,把他的 Y 傳給每個兒子。所以 X 連鎖隱性性狀在男性中常見得多,通常經由帶因者母親傳給他們,而且絕不會由父親傳給兒子。</p>
      <p>人類的例子:紅綠色盲與血友病。</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "超越單純顯性", sub: "多種遺傳模式",
    body: `      <p class="lede">孟德爾的比例假設一個基因、兩個對偶基因、其中一個為顯性,而且只決定一種性狀。許多性狀並不符合其中某一項。</p>
      <table class="data">
        <tr><th>模式</th><th>發生什麼</th><th>例子</th></tr>
        <tr><td><b>不完全顯性</b></td><td>異型合子介於兩者之間</td><td>紅花 × 白花金魚草得到粉紅花;F<sub>2</sub> 為 1 紅 : 2 粉紅 : 1 白</td></tr>
        <tr><td><b>共顯性</b></td><td>兩個對偶基因都完全表現</td><td><i>I<sup>A</sup>I<sup>B</sup></i>:AB 型血</td></tr>
        <tr><td><b>複對偶基因</b></td><td>族群中有兩個以上的對偶基因</td><td>ABO:<i>I<sup>A</sup></i>、<i>I<sup>B</sup></i>、<i>i</i></td></tr>
        <tr><td><b>多基因遺傳</b></td><td>數個基因的效應累加</td><td>人類的身高、膚色</td></tr>
        <tr><td><b>基因多效性</b></td><td>一個基因影響數種性狀</td><td>鐮形血球對偶基因</td></tr>
      </table>
      <p><b>多基因遺傳。</b>圖中有三個基因,每個大寫對偶基因使性狀增加一個單位。<i>AaBbCc</i> × <i>AaBbCc</i> 會產生 64 種機率相等的組合,而大寫對偶基因的數目呈鐘形分布,${M.POLY_COUNTS.join(' : ')}。基因更多,再加上環境的影響,這些階梯就會變得模糊,形成連續變異。</p>
      <p><b>基因多效性。</b>鐮形血球對偶基因改變了血紅素的一個胺基酸。它的影響包括紅血球變成鐮形、貧血、疼痛、多個器官受損,以及在異型合子中對瘧疾具有抗性。</p>
      <p>這類性狀不會得到孟德爾的比例;用卡方檢定與 3 : 1 或 9 : 3 : 3 : 1 比較,會拒絕它們。</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "三個基因的效應相加",
  },
  {
    kicker: '5.4', title: "細胞核外的基因", sub: "粒線體隨卵細胞傳遞",
    body: `      <p class="lede">粒線體與葉綠體有自己的 DNA。它們的基因不遵循孟德爾定律。</p>
      <p>這些胞器不是由減數分裂分配的。它們隨細胞質一起,被隨機分配給子細胞與配子。</p>
      <p>在人類與其他動物中,合子的粒線體來自卵。精子帶來的是細胞核;它少數位於中段的粒線體,會在卵中被破壞。所以由粒線體 DNA 編碼的性狀是<b>母系遺傳</b>:</p>
      <table class="data">
        <tr><th>具有該性狀的親代</th><th>可能遺傳到的子女</th></tr>
        <tr><td>母親</td><td>兒子與女兒</td></tr>
        <tr><td>父親</td><td>無</td></tr>
      </table>
      <p>例子:雷伯氏遺傳性視神經病變,這是由粒線體基因突變引起的視力喪失。</p>
      <p>在植物中,葉綠體被隨機分配到細胞,可使葉片出現綠色與白色的斑塊(斑葉)。</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "受精,以及粒線體來自誰",
  },
  {
    kicker: '5.5', title: "環境對表現型的影響", sub: "同一基因型,不只一種表現型",
    body: `      <p class="lede">表現型是由基因與環境共同決定的。同一種基因型在不同環境中表現出不同的表現型,稱為<b>表現型可塑性</b>。</p>
      <p><b>溫度與性別。</b>許多龜類沒有性染色體;卵在發育期間的溫度決定性別。在圖中的模型物種裡,卵在低於轉換溫度 ${M.TSD.pivot} °C 時多孵出雄性,高於此溫度則多孵出雌性:在 27 °C 時,雌性占 ${pct(M.female(27))};在 31 °C 時,${pct(M.female(31))}。</p>
      <table class="data">
        <tr><th>環境</th><th>影響</th></tr>
        <tr><td>土壤 pH</td><td>繡球花在酸性土壤中開藍花,在鹼性土壤中開粉紅花</td></tr>
        <tr><td>溫度</td><td>喜馬拉雅兔在皮膚溫度低的部位(耳朵、鼻子、腳掌)長出深色毛</td></tr>
        <tr><td>季節</td><td>北極狐冬天長白色毛,夏天長褐色毛</td></tr>
        <tr><td>飲食</td><td>低苯丙胺酸飲食可預防 PKU 造成的智能障礙</td></tr>
        <tr><td>營養</td><td>人的身高</td></tr>
      </table>
      <p>兔子的色素酵素對溫度敏感:只有在身體較冷的部位才能作用。飲食不會改變 PKU 的基因型,但會改變表現型。</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "孵化溫度決定性別",
  },
  {
    kicker: '5.6', title: "染色體與不分離", sub: "減數分裂分配錯誤時",
    body: `      <p class="lede">基因位於染色體上,染色體在減數分裂中的行為可以解釋孟德爾定律:這就是<b>遺傳的染色體學說</b>。當這些行為出錯時,配子的染色體數目就會不正常。</p>
      <p><b>不分離</b>是指該分開的沒有分開:減數分裂 I 中是同源染色體,減數分裂 II 中是姊妹染色分體。</p>
      <table class="data">
        <tr><th>發生於</th><th>配子</th></tr>
        <tr><td>減數分裂 I</td><td>兩個 <i>n</i> + 1,兩個 <i>n</i> − 1</td></tr>
        <tr><td>減數分裂 II(一個細胞)</td><td>兩個 <i>n</i>,一個 <i>n</i> + 1,一個 <i>n</i> − 1</td></tr>
      </table>
      <p><i>n</i> + 1 的配子與正常配子受精,會形成<b>三體</b>(2<i>n</i> + 1);<i>n</i> − 1 的配子則形成<b>單體</b>(2<i>n</i> − 1)。</p>
      <table class="data">
        <tr><th>病症</th><th>染色體</th></tr>
        <tr><td>唐氏症,21 三體</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>透納氏症,一條 X</td><td>${M.ND.human.turner}, X</td></tr>
        <tr><td>克林菲特氏症</td><td>${M.ND.human.klinefelter}, XXY</td></tr>
      </table>
      <p>其他大多數染色體數目的改變,在出生前就會致死。21 三體的風險會隨母親年齡增加而上升。</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "減數分裂 I 的不分離",
  },
  {
    kicker: '5.6', title: "譜系圖與人類遺傳疾病", sub: "從家族讀出遺傳模式",
    body: `      <p class="lede"><b>譜系圖</b>用來呈現某個性狀在家族中的傳遞:方形代表男性,圓形代表女性,塗黑的符號表示患者;橫線連接雙親,垂直線通往他們的子女。</p>
      <p><b>推導過程。</b>II-2 是患者,但他的父母都不是。所以這個性狀是隱性的,他是 <i>aa</i>。父母各給了他一個 <i>a</i>,卻都表現出 <i>A</i>:兩人都是 <i>Aa</i>。他的子女未受影響,但從他得到一個 <i>a</i>:是 <i>Aa</i>。</p>
      <p>他未受影響的姊妹 II-1 是 <i>AA</i> 或 <i>Aa</i>。在 <i>Aa</i> × <i>Aa</i> 的子女中,未受影響者有 2/3 是 <i>Aa</i>:</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>模式</th><th>特徵</th><th>例子</th></tr>
        <tr><td>體染色體隱性</td><td>會隔代出現;未受影響的父母生出患病子女</td><td>囊性纖維化、鐮刀型貧血症</td></tr>
        <tr><td>體染色體顯性</td><td>每位患者都有一位患病的父母</td><td>亨丁頓舞蹈症</td></tr>
        <tr><td>X 連鎖隱性</td><td>多為男性,經由帶因的母親遺傳</td><td>血友病</td></tr>
        <tr><td>粒線體遺傳</td><td>由母親傳給她所有的子女</td><td>LHON</td></tr>
      </table>
      <p>基因檢測與諮詢會引發倫理、社會與醫學上的問題:誰應該知道檢測結果,又該如何運用。</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "一個體染色體隱性遺傳的譜系圖",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "細胞,以及每次分裂後的子細胞。一個二倍體細胞在減數分裂 I 後得到兩個細胞,在減數分裂 II 後得到四個細胞。", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["每個細胞的染色體數", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "兩對同源染色體,一對長,一對短。每條染色體由兩條姊妹染色分體組成,直到減數分裂 II 才被分開。", facts: s => { const k = stage(s); return [["每條染色體的染色分體數", `${M.COUNTS[k][2]}`], ["每個細胞的 DNA 量", `${M.DNA[k]} × 一個配子的`], ["人類", `2n = ${H2},n = ${HN}`]]; } },
  tetrad: { text: "前期 I 的一對同源染色體:四條染色分體,兩條紅色姊妹染色分體和兩條藍色的。基因 A 和 B 在紅色同源染色體上;a 和 b 在藍色上。", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "交換:一條紅色和一條藍色染色分體在同一處斷裂,並與對方接合,交換斷點以下的所有部分。", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "中期 I 的兩對同源染色體。每一對的紅色染色體面向哪一側是隨機的,且與另一對無關。", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A 與 B 在一起,a 與 b 在一起" : "A 與 b 在一起,a 與 B 在一起"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "四種配子。每種排列方式產生其中兩種;經過許多次減數分裂後,四種出現的機率相同。", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["人類,n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Rr 植株的配子:一半帶 R,一半帶 r,因為攜帶它們的同源染色體在減數分裂 I 中分離。紅色:R;白色:r。", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "每個方格代表一次受精,機率相等:一個對偶基因來自卵,一個來自精子。", facts: s => [['filled', `4 個中的 ${filledOf(s, M.MONO, M.MONO.run, 4)} 個`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "子代的種子。RR 和 Rr 是圓形,rr 是皺縮。", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["孟德爾", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "RrYy 植株的四種配子,各占四分之一,因為這兩個基因位於不同的染色體上。紅球代表顯性對偶基因 R 和 Y。", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "十六種機率相等的受精,每種為 1/4 × 1/4 = 1/16。", facts: s => [['filled', `16 中的 ${filledOf(s, M.DI, M.DI.run, 16)}`]] },
  diSeeds: { text: "子代。形狀:圓形或皺縮。顏色:白色代表黃色,灰色代表綠色。", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "由方格統計出的四種表現型:9 : 3 : 3 : 1。", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "孟德爾雙因子雜交 F₂ 的計數,隨圖的進行逐步累計。", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "9 : 3 : 3 : 1 對相同種子數的預測:總數乘以 9/16、3/16、3/16 和 1/16。", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e,與自由度 3、p = 0.05 的臨界值比較。低於這條線:無法拒絕虛無假設。", facts: () => [['χ²', f(M.CHI2)], ["臨界值", `${M.CRIT[3]}`], ['conclusion', "無法拒絕虛無假設"]] },
  linkChroms: { text: "每條同源染色體各取一條染色分體:紅色上是 A 和 B,藍色上是 a 和 b。交換會把其右側的所有部分互換。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["交換發生於", f(x, 1)], ["A 位於", `${M.LINK.A}`], ["B 位於", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "這次減數分裂中交換發生的位置。只有發生在兩個基因之間的交換才會使它們重組,所以距離越遠的基因重組越頻繁。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["A 與 B 之間", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "AaBb 果蠅與 aabb 的測交。親型數量遠多於重組型:這兩個基因是連鎖的。", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} 圖距單位`]] },
  sexGametes: { text: "母親的卵帶有 Xᴿ 或 Xʳ;父親的精子帶有他的 Xᴿ 或 Y。", facts: () => [['eggs', "Xᴿ、Xʳ"], ['sperm', "Xᴿ、Y"]] },
  sexCells: { text: "每一次受精。帶有父親 X 的卵產生女兒;帶有他的 Y 則產生兒子。", facts: s => [['filled', `4 個中的 ${filledOf(s, M.SEX, M.SEX.run, 4)} 個`]] },
  eyes: { text: "子代的眼睛:紅色或白色。所有女兒都是紅眼;一半的兒子是白眼。", facts: () => [['daughters', "全為紅色"], ['sons', "1/2 紅色,1/2 白色"]] },
  polyDots: { text: "每個點代表 64 個機率相等的子代之一,位於其大寫對偶基因數所對應的欄中。", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "預期的數量:從 6 次抽取中得到 k 個大寫對偶基因的方式數。", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "卵:它的細胞核,以及合子一開始擁有的所有細胞質。", facts: () => [['gives', "細胞核、細胞質、粒線體"]] },
  eggMito: { text: "卵的粒線體,各自有自己的 DNA。它們是子代唯一保留的粒線體。", facts: () => [["見圖中", `${M.MITO.egg}`]] },
  sperm: { text: "精子。頭部把父親的細胞核帶入卵中;尾部留在外面。", facts: () => [['gives', "單倍體細胞核"]] },
  spermMito: { text: "精子的粒線體位於中段,為尾部提供能量。在卵中它們會被分解。", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "對於轉換溫度為 29 °C 的模型龜,孵出雌性的卵所占比例與孵化溫度的關係。", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "在標示溫度下孵化的一窩卵:紅色孵出雌性,藍色孵出雄性。基因相同;由溫度決定。", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "正在分裂的細胞及其子細胞。減數分裂 I 發生不分離後,一個子細胞有兩條同源染色體,另一個則一條也沒有。", facts: () => [['gametes', "n + 1、n + 1、n − 1、n − 1"]] },
  ndChroms: { text: "一對在減數分裂 I 中沒有分離的同源染色體:兩條都移向同一極。減數分裂 II 隨後照常分開姊妹染色分體。", facts: () => [["人類", "第 21 號染色體三體症:47 條染色體"]] },
  pedUnaffected: { text: "未受影響的人:基因型為 AA 或 Aa。其中有些人可由親屬推斷出是帶因者。", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2 是患者:aa,但他的父母都未受影響。這正是隱性性狀的特徵。", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "推導基因型的順序:先是患病的兒子,然後是他的父母,再是他的子女。", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};

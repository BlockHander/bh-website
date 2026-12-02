// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: "第2章", title: "連鎖與定位", sub: "基因在染色體上的位置",
    body: `
      <p class="lede">孟德爾第二定律適用於位於不同染色體上的基因。位於同一條染色體上的基因會一起傳遞,除非互換把它們分開,而互換發生的頻率,可以衡量它們相距多遠。</p>
      <p>這個想法把染色體變成了一張圖。${M.MORGAN.year} 年,湯瑪斯·杭特·摩根第一次把一個基因與一條染色體連結起來,三年後他的學生阿爾弗雷德·斯特蒂文特畫出第一張遺傳圖,內容是果蠅 X 染色體上的基因。</p>
      <p>本章沿著這條路徑前進:性染色體上的基因、連鎖與重組、能排出基因順序的三點雜交、為什麼圖距不等於重組頻率,以及如何從家系為人類基因定位。</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "白眼的母親,紅眼的父親",
  },
  {
    kicker: '2.1', title: "性染色體與 X 連鎖", sub: "摩根的白眼果蠅",
    body: `
      <p class="lede">在許多動物中,性別與一對不同的染色體有關。在人類和果蠅中,雌性是 XX,雄性是 XY。</p>
      <p>性別的決定方式各不相同。在哺乳類中,Y 染色體上的 <i>SRY</i> 基因啟動雄性發育,所以 XXY 的人是男性,X 的人(透納氏症)是女性。在果蠅中,決定性別的不是 Y,而是 X 染色體數與常染色體組數的比值,所以 XXY 的果蠅是雌性,X 的果蠅是雄性。鳥類使用 Z 和 W,雌性是 ZW。</p>
      <p>${M.MORGAN.year} 年,摩根在一群紅眼果蠅中發現一隻白眼雄蠅。把牠與紅眼雌蠅雜交,子代全是紅眼,它們的 F<sub>2</sub> 是 3 紅 : 1 白,但每一隻白眼果蠅都是雄性。他提出眼色基因位於 X 染色體上,而 Y 染色體沒有與之對應的基因。</p>
      <p>正反交能說明問題。白眼雌蠅(X<sup>w</sup>X<sup>w</sup>)× 紅眼雄蠅(X<sup>+</sup>Y),如圖所示:</p>
      <table class="data">
        <tr><th></th><th>精子 X<sup>+</sup></th><th>精子 Y</th></tr>
        <tr><th>卵 X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> 紅眼女兒</td><td>X<sup>w</sup>Y 白眼兒子</td></tr>
      </table>
      <p>女兒得到父親的 X,兒子得到母親的 X,所以性狀以「交叉遺傳」的方式從母親傳給兒子。雄性每個 X 上的基因只有一個複本(他是<b>半合子</b>),所以隱性的 X 對偶基因一定會在他身上表現出來。這就是為什麼 A 型血友病和紅綠色盲等 X 連鎖隱性疾病,在男性中遠比女性常見。</p>
      <p>正反交得到不同結果,是性連鎖的特徵。1916 年,卡爾文·布里吉斯確立了這個論點:帶有出乎意料眼色的罕見例外果蠅,正好具有理論所預測的異常性染色體。</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "連鎖與重組", sub: "一起遺傳的基因",
    body: `
      <p class="lede">位於同一條染色體上的兩個基因是<b>連鎖</b>的。配子得到的組合與親代得到的相同,除非減數分裂 I 中它們之間發生互換,把它們換到另一條同源染色體上。</p>
      <p>假設一隻果蠅從一方親代得到 <i>A B</i>,從另一方得到 <i>a b</i>:這是<b>相引</b>(順式),寫成 <i>A B</i>/<i>a b</i>。(<i>A b</i>/<i>a B</i> 則是<b>相斥</b>,即反式。)與 <i>a b</i>/<i>a b</i> 測交,可以直接顯示牠的每一種配子。在一個假設的雜交中:</p>
      <table class="data">
        <tr><th>配子</th><th>子代</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>若基因沒有連鎖,四種類型的數目會相等。這裡親型占多數,這正是連鎖的標誌。<b>重組頻率</b>為</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>斯特蒂文特的洞見是:互換在任何位置發生的可能性大致相同,所以相距越遠的基因,重組得越頻繁。一個<b>圖距單位</b>,即<b>釐摩</b>(cM),等於 1% 的重組:<i>A</i> 與 <i>B</i> 相距約 ${Math.round(M.RF * 100)} cM。</p>
      <p>圖中進行了 ${M.LINK.events} 次減數分裂,每次在不同的位置發生一次互換。只有落在 <i>A</i> 與 <i>B</i> 之間的,才會產生重組的染色分體。</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "只有 A 與 B 之間的互換才算",
  },
  {
    kicker: '2.3', title: "三點測交", sub: "同時得到順序與距離",
    body: `
      <p class="lede">把三重異型合子與三重隱性個體雜交,會產生八種類型的子代,它們不但顯示基因間的距離,也顯示基因的順序。</p>
      <table class="data">
        <tr><th>配子(基因依 a、b、c 列出)</th><th>子代</th><th>類型</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. 親型:</b>數量最多的兩類,<i>A B C</i> 與 <i>a b c</i>。<b>2. 雙互換型:</b>數量最少的兩類,<i>A B c</i> 與 <i>a b C</i>。雙互換只會交換<b>中間</b>的基因,與親型比較,移動了的是 <i>C</i>:順序是 <i>A</i>–<i>C</i>–<i>B</i>。</p>
      <p><b>3. 距離:</b>每個區間的重組型,是它的單互換型加上雙互換型,因為雙互換使兩個區間都發生重組:</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>所以 <i>A</i> 與 <i>B</i> 相距 ${M.D_AB} cM。直接只數 <i>A</i>–<i>B</i> 的重組型,得到 ${M.RF_AB}%:雙互換使 <i>A</i> 與 <i>B</i> 又回到親代的組合,因此被隱藏起來。</p>
      <p><b>4. 干擾:</b>如果兩個區間的互換是獨立的,雙互換的數目應該是 ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}。實際有 ${M.DCO}。</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>一次互換使附近的另一次互換較不可能發生。像這樣的正干擾是常態。</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "中間的基因在雙互換中移動",
  },
  {
    kicker: '2.4', title: "圖距與 50% 的上限", sub: "定位函數",
    body: `
      <p class="lede">無論兩個基因相距多遠,重組頻率都不會超過 50%。一次互換只涉及四分體四條染色分體中的兩條,互換很多次之後,兩個基因會被隨機洗牌:一半的配子是親型,一半是重組型。</p>
      <p>圖距是兩個基因之間每條染色分體上互換次數的平均值,乘以 100。對於相近的基因,兩者吻合。對於遠距的基因,偶數次的互換會恢復親代的組合,重組頻率便落後於距離。</p>
      <p>如果互換是獨立發生的(沒有干擾),霍爾丹定位函數可以把兩者連結起來,其中 <i>d</i> 以摩根為單位(1 M = 100 cM):</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>測得的重組頻率 ${pct(M.HAL_R, 0)} 會變成</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>這就是為什麼遺傳圖是靠相加短區間建立起來的,而不是從一個長區間得到。同一條染色體上的基因在圖上可以相距超過 50 cM,卻仍像沒有連鎖一樣獨立分配:它們依然是<b>同線性</b>的,位於同一條染色體上,只有遺傳圖才能顯示這一點。</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "重組頻率在 50% 趨於平緩",
  },
  {
    kicker: '2.5', title: "為人類基因定位", sub: "LOD 分數",
    body: `
      <p class="lede">人類的家庭很小,所以疾病基因與標記之間的連鎖,是被當作證據來衡量的:如果兩者在重組率 θ 下連鎖,這個家庭的孩子出現的可能性,比兩者不連鎖(θ = 0.5)時高多少?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>其中 <i>n</i> 為有資訊的減數分裂次數,<i>k</i> 為其中重組的次數。在圖中的家庭裡,${M.LOD.n} 個孩子中有 ${M.LOD.k} 個是重組型。最佳估計值為 θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta},此時</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>這些資料在連鎖的情況下出現的可能性高出 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} 倍。由於獨立家庭的概似值會相乘,它們的 LOD 分數會<b>相加</b>。依慣例,總和達 3 或以上(勝算為 1,000 比 1)視為連鎖的證據,−2 或以下則視為反對連鎖的證據。兩個像這樣的家庭得到 ${f(2 * M.LOD_MAX)},超過了門檻。</p>
      <p>1980 年代,家系連鎖定位找到了杭廷頓氏症與囊狀纖維化的基因。如今,全基因體關聯研究(第 8 章)改以大型族群完成了其中許多工作。</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "連鎖的證據,在各家系間加總",
  },
];

export const PLATES = {
  xlGametes: { text: "母親的卵全都帶有 Xʷ(白眼);父親的精子帶有 X⁺(紅眼)或 Y(墨色,較短)。", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ 或 Y"]] },
  xlKids: { text: "每個女兒得到父親的 X⁺,眼睛是紅色;每個兒子得到母親的 Xʷ,眼睛是白色。", facts: s => [['filled', `4 個中的 ${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} 個`], ['daughters', "全為紅色"], ['sons', "全是白眼"]] },
  linkChroms: { text: "A B / a b 果蠅的每條同源染色體各取一條染色分體。互換會把右側的所有東西交換。", facts: () => [["A 位於", `${M.LINK.A}`], ["B 位於", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "這次減數分裂的互換發生的位置。落在 A 與 B 之間時,染色分體變成重組型(A b、a B);落在外面時,A 與 B 仍在一起。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["交換發生於", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "累計的次數。長期而言,重組型所占的比例,就是基因之間那段染色體所占的比例。", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["預期比例", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "三重異型合子的兩條同源染色體,A、C、B 依真正的順序排列。圖中依序呈現沒有互換、各區間各發生一次,以及兩者皆發生。", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "測交的八種類型。藍色:親型。白色:單互換型。紅色:雙互換型,最稀少。", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "霍爾丹定位函數:互換為獨立事件時,重組頻率對圖距的關係。曲線趨近 50% 而變平。", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d:如果每一次互換都能被看見,重組頻率會是這樣。相近的基因遵循它;遠距的基因則遠低於它。", facts: () => [["30% 重組", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "一個家系的 LOD 分數,10 次減數分裂中有 1 次重組,在每個 θ 值下的結果。", facts: () => [["峰值 θ", `${M.LOD.theta}`], ["峰值 LOD", f(M.LOD_MAX)]] },
  lodTwo: { text: "兩個同類型的獨立家系:它們的 LOD 分數相加,峰值超過 3。", facts: () => [["峰值 LOD", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};

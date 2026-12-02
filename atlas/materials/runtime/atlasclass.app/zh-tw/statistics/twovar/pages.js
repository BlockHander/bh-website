// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>股骨(cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>身高(cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>總計</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>總計</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>全部</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "第2章", title: "探索雙變量資料", sub: "散布圖與最小平方直線",
    body: `
      <p class="lede">對每個個體測量兩件事:其中一個能告訴你關於另一個的資訊嗎?能告訴你多少?</p>
      <p>鑑識科學家能從一根骨頭估計一個人的身高。這張圖畫出 ${F.n} 位成人的股骨(大腿骨)長度對身高。身高較高的人股骨較長,這些點也靠近一條直線。</p>
      <p>該選哪一條直線?通過這些點試畫的直線,與每個點相差一個<b>殘差</b>,以紅色表示。把每個殘差平方(紅色正方形),再把面積加起來。試驗直線轉動時,總面積會改變;<b>最小平方直線</b>就是使總面積最小的那一條:此處為 <i>ŷ</i> = ${A1} + ${B2}<i>x</i>,總面積為 ${M.SSE.toFixed(0)} cm²。</p>
      <p>本章從類別變數開始(雙向表、長條圖、條件百分比),接著描述散布圖,用<b>相關係數</b> <i>r</i> 衡量線性關聯,配適並檢查最小平方直線,最後探討單一個不尋常的點或一條曲線會對它造成什麼影響。</p>`,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "最小平方直線",
  },
  {
    kicker: '2.1', title: "這些變數有關係嗎?", sub: "是規律,還是巧合?",
    body: `
      <p class="lede">當知道其中一個變數的值,就能得知另一個變數值的一些資訊時,這兩個變數就是<b>相關聯</b>的。</p>
      <p>統計學從一個關於變異的問題開始。股骨較長的成人通常也比較高嗎?學生如何上學,取決於住在哪裡嗎?每個問題都是把在同一批個體上測量的兩個變數配成一對。</p>
      <p>資料總是會變動,所以某些型態可能只是由機遇造成。這張圖就是用來檢驗這一點。左邊是真實的資料對,<i>r</i> = ${R2}。右邊則是把同樣的 ${F.n} 個身高,隨機地在同樣的 ${F.n} 個股骨之間重新洗牌,一次又一次。洗牌會打斷任何真實的關聯,所以剩下的任何型態都是機遇造成的。</p>
      <p>下方是 ${M.SHUF.k} 次洗牌各自的相關係數。它們散布在 0 附近,最遠的是 ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])}。真實的 ${R2} 超出了所有洗牌的結果:光靠機遇,不足以合理解釋這麼強的型態。</p>
      <p>這就是整門課推理方式的縮影:問問單靠機遇會產生什麼,再看資料是否像它。後面的單元會把這件事講得更精確。</p>`,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "真實的數對,與打亂後的數對",
  },
  {
    kicker: '2.2', title: "兩個類別變數", sub: "雙向表與長條圖",
    body: `
      <p class="lede"><b>雙向表</b>會計算兩個類別變數每種組合中的個體數。</p>
      <p>有 ${M.TOT} 位學生被問到住在哪裡,以及通常如何上學:</p>
      ${twoWay}
      <p>表邊緣的總計是<b>邊際</b>次數:各個變數單獨的次數。無論住在哪裡,${M.TOT} 位學生中有 ${M.COLT[2]} 位搭汽車上學。</p>
      <p><b>並列長條圖</b>(左)畫出次數。它們容易閱讀,但各組大小不同時很難比較:郊區學生有 ${M.ROWT[1]} 位,鄉村學生卻只有 ${M.ROWT[2]} 位,所以次數會誤導人。</p>
      <p><b>分段長條圖</b>(右)解決了這個問題:每組是一根高度為 100% 的長條,依該組學生的比例分段。鄉村學生搭汽車的比例是 ${pc(M.COND[2][2])},市區學生是 ${pc(M.COND[0][2])}。<b>馬賽克圖</b>(2.3)還會讓每根長條的寬度與該組的大小相符。</p>
      <p>依問題決定用哪個變數來分割長條。若要比較各地的交通方式,就為每個地點畫一根長條。</p>`,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "次數與占比",
  },
  {
    kicker: '2.3', title: "聯合、邊際與條件", sub: "三種相對次數",
    body: `
      <p class="lede">相對次數是把次數除以一個總數。你除以哪個總數,決定了它的意義。</p>
      <ul>
        <li><b>聯合</b>:一個格子除以表的總數。${M.TOT} 位學生中有 ${C.n[2][2]} 位住在鄉村且搭汽車:${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}。</li>
        <li><b>邊際</b>:某一列或某一行的總計除以表的總數。所有學生中,${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])} 搭汽車。</li>
        <li><b>條件</b>:一個格子除以它所在列或行的總計。鄉村學生中,${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])} 搭汽車。搭汽車的學生中,${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)} 住在鄉村。</li>
      </ul>
      <p>後兩者不同:「鄉村學生中搭汽車的比例」與「搭汽車的學生中住在鄉村的比例」除以的總數不同。要看「<i>的</i>」之前或「<i>給定</i>」之後所指的那一組:該組的總數就是分母。</p>
      <p><b>馬賽克圖</b>同時呈現這三者。每一欄的寬度是該地點的邊際比例;每個方塊的高度是該地點內的條件比例;所以每個方塊的面積就是聯合比例。鄉村搭汽車的方塊占整個馬賽克圖的 ${pc(M.JOINT[2][2], 1)}。</p>`,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "面積代表聯合占比",
  },
  {
    kicker: '2.3', title: "類別變數之間的關聯", sub: "比較各條件分布",
    body: `
      <p class="lede">當一個類別變數的條件分布在另一個變數的各類別間不同時,這兩個類別變數就具有關聯。</p>
      <p>各居住地區學生,以及全體學生合計的交通方式條件分布:</p>
      ${condTable}
      <p>如果交通方式與居住地區無關,每一列都會與「全部」那一列相同,分段長條也會在相同的高度被切開。但事實並非如此:搭車的比例從都市的 ${pc(M.COND[0][2])} 上升到郊區的 ${pc(M.COND[1][2])} 和鄉村的 ${pc(M.COND[2][2])},而步行或騎自行車的比例則從 ${pc(M.COND[0][0])} 下降到 ${pc(M.COND[2][0])}。學生住在哪裡與如何上學之間有關聯。</p>
      <p>要比較<b>百分比</b>,而不是次數。郊區有 ${C.n[1][2]} 人搭車,多於鄉村的 ${C.n[2][2]} 人,但郊區學生搭車的比例卻比較小。</p>
      <p>資料中的關聯不能證明因果關係。住在鄉村本身未必造成搭車:到學校的距離是表中沒有的變數,可能解釋了大部分差異。第 8 章會檢定這樣的差異是否可能出於機遇(χ² 檢定)。</p>
    `,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "各長條的切分方式相同嗎?",
  },
  {
    kicker: '2.4', title: "散布圖", sub: "方向、形式、強度與特殊特徵",
    body: `
      <p class="lede"><b>散布圖</b>呈現在同一批個體上測得的兩個量化變數,每個個體對應一個點。</p>
      <p><b>解釋變數</b>放在 <i>x</i> 軸:可能用來解釋或預測的變數。<b>反應變數</b>放在 <i>y</i> 軸:即結果。這裡以股骨長度解釋身高。</p>
      ${femurTable}
      <p>描述散布圖要依四個特徵,並結合情境:</p>
      <ul>
        <li><b>方向</b>:正向(較大的 <i>x</i> 對應較大的 <i>y</i>)、負向,或兩者皆非。</li>
        <li><b>形式</b>:線性、曲線或群集。</li>
        <li><b>強度</b>:點跟隨該形式的緊密程度:強、中等或弱。</li>
        <li><b>特殊特徵</b>:離群值、間隙、群集。</li>
      </ul>
      <p>在這裡:這些成年人的股骨長度與身高之間有強烈的正向線性關聯,且沒有明顯的離群值。小圖則顯示其他型態:較弱的負向關聯、明顯的曲線,以及無關聯。</p>
    `,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "描述的四個特徵",
  },
  {
    kicker: '2.5', title: "相關係數", sub: "以數值表示線性關聯的強度",
    body: `
      <p class="lede"><b>相關係數</b> <i>r</i> 衡量兩個量化變數之間線性關聯的方向與強度。</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>將每個變數標準化:<i>z<sub>x</sub></i> 與 <i>z<sub>y</sub></i> 表示某個值與平均數相差幾個標準差。通過平均數的直線把圖分成四個象限。位於右上或左下的點,乘積 <i>z<sub>x</sub>z<sub>y</sub></i> 為正,對應紅色矩形;位於左上或右下的點,乘積為負,對應藍色矩形。</p>
      <p>把有正負號的面積相加,再除以 <i>n</i> − 1。以股骨資料為例,${F.n} 個乘積的總和為 ${M.PROD_SUM.toFixed(3)},而 ${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3}。幾乎所有面積都是紅色:表示強烈的正向關聯。</p>
      <p><i>r</i> 介於 −1 與 1 之間。正負號代表方向;大小代表強度:接近 ±1 時點會靠近一條直線,接近 0 時則沒有<i>線性</i>型態。要結合情境解讀:<i>r</i> = ${R2} 表示股骨長度與身高之間有強烈的正向線性關聯。</p>
      <p>考試時,用計算機求出 <i>r</i>;並且要了解它的意義。</p>
    `,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "把乘積加總",
  },
  {
    kicker: '2.5', title: "r 沒有告訴我們的事", sub: "只適用於線性、易受離群值影響、不代表因果",
    body: `
      <p class="lede"><i>r</i> 是對直線型態的摘要。一定要先看散布圖。</p>
      <ul>
        <li><b>只適用於線性。</b>紅色散布圖有強烈的曲線關係,但 <i>r</i> = ${f(K.curved.r)}。<i>r</i> 接近 0 表示沒有<i>線性</i>關聯,不代表沒有任何關聯。<i>r</i> 很高,也不能證明直線就是正確的形式。</li>
        <li><b>沒有單位。</b>任一變數改變單位,<i>r</i> 都不變:股骨長度改用英寸,<i>r</i> 仍是 ${M.R_IN.toFixed(3)}。交換 <i>x</i> 與 <i>y</i> 也不會改變它。</li>
        <li><b>不具抗性。</b>與平均數一樣,<i>r</i> 可能因為一個離群點而大幅改變(2.9)。</li>
        <li><b>不代表因果。</b>強相關並不表示改變 <i>x</i> 就會改變 <i>y</i>。可能有<b>潛在變數</b>同時影響兩者(冰淇淋銷量與溺水人數都在夏季高溫時上升),也可能因果方向相反。只有設計良好的實驗(第 3 章)才能顯示因果。</li>
      </ul>
      <p>四張小圖:${K.pos.name},<i>r</i> = ${f(K.pos.r)};${K.neg.name},<i>r</i> = ${f(K.neg.r)};${K.curved.name},<i>r</i> = ${f(K.curved.r)};${K.none.name},<i>r</i> = ${f(K.none.r)}。</p>
    `,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "關聯很強,但 r 接近 0",
  },
  {
    kicker: '2.6', title: "線性迴歸模型", sub: "用 x 預測 y 的直線",
    body: `
      <p class="lede"><b>迴歸直線</b>用來建立反應變數 <i>y</i> 如何隨解釋變數 <i>x</i> 變化的模型,並對給定的 <i>x</i> 預測 <i>y</i>。</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i>(y-hat)是<b>預測</b>值,不是觀察值:要寫上帽子符號。<i>b</i> 是斜率,<i>a</i> 是 <i>y</i> 截距。要結合情境寫出模型:預測身高 = ${A1} + ${B2}(股骨長度)。</p>
      <p><b>預測。</b>股骨長度為 ${M.PRED.x.toFixed(1)} cm 時,<i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm。這是模型對該股骨長度的成年人所給出的平均身高;其中任何一個人都可能比這更高或更矮。</p>
      <p><b>外插</b>是在資料的 <i>x</i> 範圍之外做預測,這裡的範圍是 ${M.XR[0].toFixed(1)} 到 ${M.XR[1].toFixed(1)} cm。直線在該範圍外沒有證據支持:形式可能改變。兒童 ${M.PRED.far.toFixed(0)} cm 的股骨會得到 <i>ŷ</i> = ${FAR.toFixed(1)} cm,但這個模型只用成年人建立。圖中的點只要離開資料範圍就會變成灰色。</p>
    `,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "往上到直線,再橫向到 ŷ",
  },
  {
    kicker: '2.7', title: "殘差", sub: "直線沒有解釋的部分,與殘差圖",
    body: `
      <p class="lede"><b>殘差</b>是觀察值減去預測值:表示點位於直線上方或下方多遠。</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>股骨長度 ${RX.toFixed(1)} cm 的成年人身高為 ${RY.toFixed(1)} cm。直線預測 ${RYH.toFixed(1)} cm,所以殘差為 ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm:比預測高 ${f(RY - RYH, 1)} cm。負的殘差表示直線高估了。對最小平方直線而言,殘差的總和為 0。</p>
      <p><b>殘差圖</b>把每個殘差對 <i>x</i>(或對 <i>ŷ</i>)作圖。圖中每個殘差從散布圖垂直落到下方的圖上:直線被攤平成 0 的水平線。</p>
      <ul>
        <li><b>沒有型態</b>,殘差均勻散布在 0 附近:線性模型是合適的。股骨資料就是如此。</li>
        <li>殘差呈<b>曲線</b>:關係不是線性的;其他形式會更適合(2.9)。</li>
        <li><b>扇形</b>,離散程度隨 <i>x</i> 增大:<i>x</i> 較大時,預測較不精確。</li>
      </ul>
      <p>殘差圖比散布圖更能清楚顯示剩下的型態,因為直線的趨勢已被去除。</p>
    `,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "攤平的直線",
  },
  {
    kicker: '2.8', title: "最小平方迴歸", sub: "使殘差平方和最小的直線",
    body: `
      <p class="lede"><b>最小平方迴歸直線</b>是使殘差平方和盡可能最小的直線。</p>
      <p>右側是每個斜率(每條都通過平均數點)對應的殘差平方和:一條拋物線,在 <i>b</i> = ${B2} 時最低。任何其他斜率都會得到更大的總和。</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>所以這條直線一定通過 (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)}),而且斜率與 <i>r</i> 同號。<i>x</i> 增加一個標準差,預測 <i>y</i> 增加 <i>r</i> 個標準差:小於一個標準差,這就是「迴歸到平均數」。</p>
      <p><b>解讀。</b>斜率:股骨長度每增加 1 cm,預測身高約增加 ${B2} cm。截距:股骨長度為 0 cm 的成年人,預測身高為 ${A1} cm;這是外插,在此沒有意義,截距常常如此。</p>
      <p>把 <i>x</i> 對 <i>y</i> 做迴歸會得到不同的直線。要用解釋變數預測反應變數,而不是反過來。</p>
    `,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "在最小平方斜率時最小",
  },
  {
    kicker: '2.8', title: "r² 與 s", sub: "直線配適得多好,以及一般誤差有多大",
    body: `      <p class="lede">有兩個數值可以說明這條直線的預測有多準:<b>決定係數</b> <i>r</i><sup>2</sup> 與<b>殘差的標準差</b> <i>s</i>。</p>
      <p>統計軟體會這樣印出迴歸直線:</p>
      <table class="data"><tr><th>預測變數</th><th>係數</th><th>係數的標準誤</th></tr><tr><td>常數項</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>股骨</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p>在常數項旁讀出 <i>a</i>,在解釋變數旁讀出 <i>b</i>:<i>ŷ</i> = ${A1} + ${B2}<i>x</i>。(係數的標準誤會在第 9 章說明。)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}:若沒有這條直線,身高與 <i>ȳ</i> 的離差平方和為 ${M.SST.toFixed(0)} cm²;以這條直線來看,則為 ${M.SSE.toFixed(0)}。這條直線消除了其中的 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)}。放在情境中來說:身高的變異中,約有 ${pc(L.r2, 1)} 可由股骨長度的線性模型來解釋。</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm,由殘差計算而得(除以 <i>n</i> − 2):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>放在情境中來說:實際身高與直線預測的身高,通常相差約 ${L.s.toFixed(1)} cm。藍色帶狀區域為 <i>ŷ</i> ± <i>s</i>。</p>`,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "通常與直線相差在 s 以內",
  },
  {
    kicker: '2.9', title: "離群值、槓桿點與影響點", sub: "一個點能對直線造成什麼影響",
    body: `      <p class="lede">一個不尋常的點,可能大幅改變迴歸結果,也可能幾乎沒有影響。這取決於它的位置。</p>
      <ul>
        <li>迴歸中的<b>離群值</b>是殘差很大的點:遠高於或遠低於直線。</li>
        <li><b>高槓桿點</b>的 <i>x</i> 值離 <i>x̄</i> 很遠,有能力讓直線傾斜。</li>
        <li><b>有影響力的點</b>是指移除後會明顯改變斜率、截距或相關係數的點。高槓桿點通常如此。</li>
      </ul>
      <p>紅點被加入這 ${F.n} 位成人的資料中並可移動。灰線是沒有它時的直線:</p>
      <table class="data"><tr><th>第 15 個點</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>無</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>在最右側且落在直線上:高槓桿,但對斜率沒有影響力;甚至會提高 <i>r</i>。在最右側且位於直線下方:它把斜率從 ${L.b.toFixed(2)} 拉到 ${XF[1].b.toFixed(2)},具有影響力。靠近 <i>x̄</i> 且遠高於直線:是離群值,會把 <i>r</i> 降到 ${XF[2].r.toFixed(3)},但幾乎不改變斜率。</p>
      <p>不要只是刪除不尋常的點。先檢查是否有誤;若資料屬實,就同時報告含有與不含該點的配適結果。</p>`,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "移動一個點",
  },
  {
    kicker: '2.9', title: "轉換成直線", sub: "取對數可將指數成長變成直線",
    body: `      <p class="lede">當散布圖呈曲線時,轉換變數可以使它變成線性,之後就能用最小平方直線來建立模型。</p>
      <p>每小時計數一次細菌培養液,共計 ${M.BACT.t.length - 1} 小時。計數呈向上彎曲:每小時是把數量乘上一個倍數,而不是加上一個固定量。即使 <i>r</i> = ${M.FIT_RAW.r.toFixed(3)},直線的配適仍然很差:殘差圖明顯呈曲線。</p>
      <p>對計數取對數,指數成長就變成線性:圖會在兩者之間切換。對 <i>t</i> 作圖時,log<sub>10</sub>(計數) 呈直線,<i>r</i> = ${LG.r.toFixed(3)},殘差也沒有任何規律。</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>預測</b>時需要把轉換還原。在 <i>t</i> = ${M.LOGT.at} 小時:log<sub>10</sub>(計數) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)},所以計數 ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}。斜率表示預測的計數每小時會乘以 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)}。</p>
      <p>其他曲線需要其他轉換:將 log <i>y</i> 對 log <i>x</i> 作圖,可使<b>冪函數</b>模型 <i>y</i> = <i>ax<sup>b</sup></i> 變直;平方根或倒數也可能使其他曲線變直。請選擇殘差圖沒有規律的轉換。</p>`,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "從曲線到直線",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `${F.n} 位成人:股骨長度在 x 軸,為解釋變數;身高在 y 軸,為反應變數。呈強烈、正向的線性模式。`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "一條通過平均點 (x̄, ȳ) 的試驗直線,正在旋轉。每一條通過該點的直線,殘差總和都是 0;最小平方法則依殘差平方和從中選出最佳者。", facts: s => [["目前的斜率", f(slope(s), 3)], ["最小平方斜率", L.b.toFixed(3)]] },
  squares: { text: "每個紅色正方形的邊長是殘差,所以面積是殘差的平方。最小平方法使總面積最小。平方使位於直線上方與下方的點受到相同對待,並對大誤差給予最重的懲罰。", facts: s => [["目前的總面積", `${M.sse(slope(s)).toFixed(1)} cm²`], ["最小可能值", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "通過 (x̄, ȳ) 的直線在各個斜率下的殘差平方和。它是一條拋物線;最低點就是最小平方斜率 b = r·s_y/s_x。", facts: s => [["目前的斜率", f(slope(s), 3)], ["目前的總和", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `b = ${L.b.toFixed(3)} 時為 ${M.SSE.toFixed(1)} cm²`]] },
  real: { text: "真實的資料對:每位成人的股骨與該成人的身高。", facts: () => [['r', R3]] },
  shuffled: { text: "同樣的身高,以隨機順序分配給各股骨。任何真實的關聯都被打破,所以剩下的模式純屬偶然。", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["這次打亂的 r", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "每次洗牌的相關係數,每個點代表一次。單純由偶然產生的值散布在 0 附近;紅色的真實 r 則落在它們全部之外。", facts: () => [['shuffles', `${M.SHUF.k}`], ["巧合下最大的 |r|", M.SHUF_MAX.toFixed(2)], ["真實的 r", R3]] },
  sideby: { text: "各地區的人數,每種通勤方式一根長條。各組人數不同時,不同組的長條很難比較。", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "把每個地區視為 100%,切分成該地區學生步行或騎單車(灰)、搭公車(藍)與搭汽車(紅)的比例;最後一根長條是全體學生。切分位置高低不同:表示有關聯。", facts: () => [...C.rows.map((r, i) => [`${r},搭汽車`, pc(M.COND[i][2])]), ["全部,搭汽車", pc(M.MARG[2])]] },
  mosaic: { text: "每一欄的寬度等於該地區占全體學生的比例;每個方塊的高度等於該地區內的條件比例。所以每個方塊的面積就是占全部 300 人的聯合比例。", facts: () => [["鄉村(寬)", pc(M.ROWT[2] / M.TOT, 1)], ["鄉村中搭汽車(高)", pc(M.COND[2][2], 1)], ["鄉村且搭汽車(面積)", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "股骨長度(解釋變數)對身高(反應變數):強烈、正向的線性關聯,沒有明顯的離群值。", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "強烈、正向且呈線性:各點靠近一條上升的直線。", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "中等、負向且呈線性:各點由左向右下降,散布很大。", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "強烈的曲線關係,但 r 接近 0。r 只衡量線性關聯:一定要看散布圖。", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "沒有關聯:知道 x 無法告訴我們 y 的任何訊息。", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "每位成人以 z 分數表示:橫向為 (x − x̄)/s_x,縱向為 (y − ȳ)/s_y。座標軸現在就是平均數。", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "每個點對應一個從 (0, 0) 到 (z_x, z_y) 的矩形:面積就是乘積 z_x·z_y,為正時呈紅色(右上、左下),為負時呈藍色。", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["已加總的乘積", `${n}`], ["它們的總和", f(M.partSum(n), 3)], ["全部 14 個", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "目前已加總的乘積,除以 n − 1。全部加入後,長條的高度就是 r。", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["至目前為止", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "這 14 位成人,放在較寬的圖板上:有空間看出資料在哪裡結束。", facts: () => [["股骨範圍", `${M.XR[0].toFixed(1)} 到 ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "最小平方直線。在資料的 x 範圍內為實線;超出範圍則為虛線,那裡的預測屬於外插。", facts: lineFacts },
  band: { text: "直線加減 s,s 是殘差的標準差:一般預測的誤差約為 s。", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "從 x 向上到直線再橫向:得到預測身高 ŷ。當 x 在資料範圍之外時呈灰色,此時的預測是外插。", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "資料範圍內" : 'extrapolation']]; } },
  rpoints: { text: "資料與最小平方直線。每個點的殘差是它到直線的垂直距離,y − ŷ。", facts: lineFacts },
  rods: { text: "每個殘差以紅色細桿表示,從 ŷ 向上或向下到 y。直線上方與下方的細桿相互平衡:殘差總和為 0。", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["殘差總和", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "每個殘差對 x 作圖。在 0 附近均勻、沒有規律地散布:線性模型適合這些資料。", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "這 14 位成人,未變動。", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "僅用這 14 位成人求得的最小平方直線,供比較用。", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "全部 15 個點的最小平方直線,隨新點移動而重新配適。它偏離灰線的幅度,衡量這個點的影響力。", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "多出的一個點。在最右側時它有高槓桿;在那裡位於直線下方時有影響力;靠近 x̄ 且位置很高時它是離群值,對斜率的牽引很小。", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["含該點的 b", w.b.toFixed(3)], ["不含該點的 b", L.b.toFixed(3)]]; } },
  bact: { text: "每小時的計數:每小時成長一個倍數,所以曲線向上彎。它們的對數則落在一條直線上。", facts: () => [['hours', `0 到 ${M.BACT.t.length - 1}`], ["第一次計數", `${M.BACT.y[0]}`], ["最後一次計數", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "對目前所畫資料配適的最小平方直線:計數、它們的對數,或圖在兩者之間切換時的混合。", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["目前的 r", w.r.toFixed(3)], ["r,計數", M.FIT_RAW.r.toFixed(3)], ["r,對數計數", LG.r.toFixed(3)]]; } },
  bactres: { text: "該直線的殘差。對計數而言,呈 U 形曲線:直線是錯誤的形式。對對數而言,則沒有規律。", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};

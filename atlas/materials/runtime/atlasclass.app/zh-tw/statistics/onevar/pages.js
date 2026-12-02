// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FIVE, H = M.HEIGHT, S1 = M.STUDENTS[M.ONE];
const nine = M.NINE, nineS = [...nine].sort((a, b) => a - b), nOut = M.NINE_OUT, top = nine[M.NINE_TOP];
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const busF = M.BUS5, carF = M.CAR5;
const below2 = M.MEAN - 2 * M.SD;
const within = k => M.TIMES.filter(v => Math.abs(v - M.MEAN) <= k * M.SD).length / M.N;
const PEAK = M.BINS.reduce((a, b) => b.n > a.n ? b : a);
const zEx = M.zOf(M.Z_EX.x), zB = M.zOf(M.CALC.below), zA = M.zOf(M.CALC.between[0]), zP = M.normInv(M.CALC.pct);

export const PAGES = [
  {
    kicker: "第 1 章", title: "探索單變量資料", sub: "形狀、中心與離散程度",
    body: `
      <p class="lede">統計學是從資料中學習的科學,而資料會變動。</p>
      <p>一個班級中有 ${M.N} 位學生回答了兩個問題:你如何到學校?需要幾分鐘?圖中每顆球代表一位學生,依其通勤時間落在數線上。</p>
      <p>沒有兩個早晨是一模一樣的。時間從 ${F.min} 分鐘到 ${F.max} 分鐘不等,其中約四分之三的人在 ${F.q3} 分鐘以內。這種模式,也就是哪些值會出現、出現多少次,稱為該變數的<b>分布</b>。</p>
      <p>點圖下方的<b>直方圖</b>以 ${M.BIN.w} 分鐘為組距計數同樣的時間,再下方的<b>累積圖</b>則把它們逐步加總。</p>
      <p>本章會說明各種變數的類型,用表格與圖形呈現,並以<b>形狀</b>、<b>中心</b>與<b>離散程度</b>描述分布,再用數值加以度量,最後介紹最有用的模型:<b>常態分布</b>。</p>`,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "四十次通勤",
  },
  {
    kicker: '1.1', title: "統計學簡介", sub: "我們能從資料中學到什麼?",
    body: `
      <p class="lede">資料是關於<b>個體</b>的資訊;<b>變數</b>則是會因個體不同而改變的特徵。</p>
      <p>這裡的個體是 ${M.N} 位學生。紅球是第 ${M.ONE + 1} 位學生:搭乘${S1.mode},${S1.time} 分鐘。一位學生是資料集的一列;每個變數是一欄。</p>
      ${tbl(['student', 'mode', "時間(min)"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p><b>統計問題</b>預期答案會有變異。「第 ${M.ONE + 1} 位學生上學要花多久?」只有一個答案。「這個班級的學生上學要花多久?」則有${M.N},並且問的是它們的分布。</p>
      <p>變異無所不在,所以資料中的模式可能是真實的,也可能只是機率造成的。統計學就是要區分兩者。它問的問題始終相同:測量了誰、測量了什麼、如何測量,以及能對誰下什麼結論。</p>
      <p>這 ${M.N} 個答案描述的是這個班級。若要對全校學生下結論,需要從他們當中取得隨機樣本(第 3 章)。</p>`,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "一位學生,一列資料",
  },
  {
    kicker: '1.2', title: "變異的語言", sub: "類別變數與數值變數",
    body: `
      <p class="lede"><b>類別</b>變數會把每個個體分到某一組。<b>量化</b>變數則給每個個體一個可計數或可測量的數值。</p>
      <p>學生如何上學(步行、腳踏車、公車、汽車)是類別變數。通勤時間(分鐘)是量化變數:可以對它做算術運算,其值落在數值尺度上。</p>
      <p>圖中同樣的 ${M.N} 顆球會在兩種檢視之間移動。在數線上,每顆球位於各自的時間;依交通方式分類時,則分成四組。個體沒有改變,改變的只是我們所看的變數。</p>
      <p>量化變數分為<b>離散</b>(可逐一列出的計數,例如兄弟姊妹人數)與<b>連續</b>(區間上的測量值,例如時間、身高)。</p>
      <p><b>注意。</b>數字不一定是量化的。郵遞區號或球衣號碼只是標示分組,其平均數沒有意義,所以屬於類別變數。量化變數也可以經由分組變成類別變數,例如「超過 20 分鐘,是或否」。</p>`,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "兩個變數,一個班級",
  },
  {
    kicker: '1.3', title: "用表格呈現類別變數", sub: "次數與相對次數",
    body: `
      <p class="lede"><b>次數分配表</b>列出每個類別及其次數。<b>相對次數分配表</b>則把每個次數表示為佔總數的比例。</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "相對次數", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>相對次數的總和為 1(或 100%),除非有四捨五入的誤差。它們讓大小不同的群體可以比較:25 人的班級與 2000 人的學校,都可以有 ${pc(M.REL.bus)} 的公車乘客。</p>
      <p><b>放回情境。</b>${M.N} 位學生中有 ${M.COUNT.bus} 位搭公車,比例為 ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)}:這是這個班級最常見的上學方式。</p>
      <p>類別變數中最常見的類別稱為<b>眾數</b>。同時呈現兩個類別變數的表格,即雙向表,會在第 2 章介紹。</p>`,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "依類別計數",
  },
  {
    kicker: '1.4', title: "用圖形呈現類別變數", sub: "長條圖與圓餅圖",
    body: `
      <p class="lede"><b>長條圖</b>把每個類別畫成一根長條,高度為其次數或相對次數。<b>圓餅圖</b>則按比例給每個類別圓的一個扇形。</p>
      <p>長條圖中的長條彼此分開,因為類別之間沒有尺度,順序也可自行選擇。依高度排序,最大的類別就容易看出來。</p>
      <p>圓餅圖扇形的角度為其相對次數 × 360°:公車的扇形是 ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}°。圓餅圖只有在各類別構成一個整體,且每個個體恰好屬於一類時才適用。</p>
      <p><b>描述類別分布。</b>指出次數最多與最少的類別,並在情境中用比例比較:「${pc(M.REL.bus)} 的學生搭公車,比其他任何方式都多;${pc(M.REL.walk, 1)} 步行。」</p>
      <p><b>誤導的圖形。</b>垂直軸不從零開始的長條圖會誇大差異。同時改變面積與深度而不只是高度的圖片與 3D 圓餅圖也是如此。先看尺度,再看形狀。</p>`,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "長條與扇形",
  },
  {
    kicker: '1.5', title: "用圖形呈現量化變數", sub: "點圖、莖葉圖、直方圖與累積圖",
    body: `
      <p class="lede">量化變數的圖形會在數線上呈現其分布:數值在哪裡,以及如何聚集與分散。</p>
      <p><b>點圖</b>在每個個體的數值上方畫一個點。<b>莖葉圖</b>則把每個數值分成莖(這裡是十位數)與葉(個位數):</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>說明:1 | 4 代表 14 分鐘。兩者都保留每一個數值。</p>
      <p><b>直方圖</b>把數值依相等的區間(即組)計數,這裡每組寬 ${M.BIN.w} 分鐘;長條相連,因為尺度是連續的。剛好 15 的時間歸入 15 到 20 這一組。不同的組距可能改變圖形的樣貌,所以要選擇能顯示形狀又不掩蓋細節的組距。</p>
      <p><b>累積圖</b>在每一組的右端,畫出低於該處的數值所佔的比例。它可以讀出百分位數:班上有 ${pc(M.pctAt(M.PCT.t))} 的人花的時間少於 ${M.PCT.t} 分鐘,而圖形在中位數處通過 0.5,約為 ${M.OGIVE_MED} 分鐘。</p>`,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "四種畫法",
  },
  {
    kicker: '1.6', title: "描述量化變數的分布", sub: "形狀、中心、離散程度與特殊特徵",
    body: `
      <p class="lede">描述一個分布時,要從<b>形狀</b>、<b>中心</b>、<b>離散程度</b>和任何<b>特殊特徵</b>著手,而且一定要結合資料的情境。</p>
      <p><b>形狀。</b><b>對稱</b>:兩側大致互為鏡像。<b>右偏</b>:向較大的值拖出一條長尾。<b>左偏</b>:向較小的值拖出一條長尾。偏態是依尾巴來命名,而不是依峰值。也要數一數峰的個數:<b>單峰</b>、<b>雙峰</b>(兩個群集,通常是兩組資料混在一起),或<b>均勻</b>(沒有明顯的峰)。</p>
      <p><b>特殊特徵。</b><b>間隙</b>(沒有任何值的區段)、<b>群集</b>,以及<b>離群值</b>:遠離其餘資料的值。</p>
      <p><b>這個班級的描述。</b>通勤時間的分布為單峰且右偏,峰值落在 ${PEAK.a} 到 ${PEAK.b} 分鐘。中位數約為 ${F.med} 分鐘,時間範圍從 ${F.min} 到 ${F.max} 分鐘。${M.WHISK.hi} 到 ${F.max} 分鐘之間有一段間隙,而 ${F.max} 分鐘可能是離群值。</p>
      <p>這裡要用「約」和「大致」這類字眼:形狀是用眼睛判斷的。1.7 和 1.8 會用數字表示中心與離散程度,並給出判定離群值的規則。</p>`,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "四種形狀",
  },
  {
    kicker: '1.7', title: "摘要統計量:中心", sub: "平均數、中位數,以及哪一個不易受影響",
    body: `
      <p class="lede"><b>平均數</b>是所有值的總和除以個數。<b>中位數</b>是將資料排序後位於正中間的值。</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>班上九位同學,依序排列:${nineS.join(', ')}。平均數為 ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)} 分鐘。中位數是 9 個值中的第 5 個,即 ${M.NINE_MED} 分鐘。若個數為偶數,中位數是中間兩個值的平均數。</p>
      <p><b>平均數是平衡點。</b>把這些值放在一根橫樑上:它會在 <i>x̄</i>(紅色)處保持平衡,兩側的距離互相抵消。中位數(藍色)只看個數:兩側各有一半的值。</p>
      <p><b>抗拒性。</b>在圖中,${top} 分鐘的通勤時間被移到 ${top + M.SLIDE.by}。平均數隨之移到 ${M.mean(nOut).toFixed(1)} 分鐘;中位數仍停在 ${M.median(nOut)}。中位數對極端值具有<b>抗拒性</b>;平均數則沒有。</p>
      <p>因此在右偏的分布中,平均數被拉向尾端,高於中位數:以全班來看,<i>x̄</i> = ${M.MEAN.toFixed(1)},中位數為 ${F.med}。左偏時,平均數低於中位數。對於偏態分布或有離群值的分布,應報告中位數。</p>`,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "平衡點",
  },
  {
    kicker: '1.7', title: "摘要統計量:離散程度", sub: "全距、IQR 與標準差",
    body: `
      <p class="lede"><b>標準差</b>衡量各個值與平均數之間的典型距離。</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>離差(紅色)的總和為零;它們的平方和為 ${M.SS.toFixed(2)}。除以 <i>n</i> − 1 = ${nine.length - 1} 得到<b>變異數</b> <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)},再開平方根:<i>s</i> = ${M.NINE_SD.toFixed(2)} 分鐘。</p>
      <p><b>要在情境中解釋:</b>這九個通勤時間與平均數 ${M.NINE_MEAN.toFixed(1)} 分鐘的典型差距約為 ${M.NINE_SD.toFixed(1)} 分鐘。只有當每個值都相同時,<i>s</i> 才會是 0,而且和平均數一樣,它不具抗拒性。</p>
      <p><b>全距</b>是最大值減最小值。<b>四分位數</b> Q<sub>1</sub> 和 Q<sub>3</sub> 分別是下半部與上半部資料的中位數(當 <i>n</i> 為奇數時,不含中位數本身);<b>四分位距</b> IQR = Q<sub>3</sub> − Q<sub>1</sub> 是中間一半資料的離散程度,且具抗拒性。第 <i>p</i> <b>百分位數</b>是有 <i>p</i>% 的資料位於其下方的值。</p>
      <p>以全班來看:全距 ${M.RANGE},IQR ${F.q3} − ${F.q1} = ${M.IQR},<i>s</i> = ${M.SD.toFixed(1)} 分鐘。</p>`,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "與平均數的離差",
  },
  {
    kicker: '1.7', title: "單位轉換", sub: "對每個值加上或乘上一個數",
    body: `
      <p class="lede">對每個值加上一個常數,中心會移動,離散程度不變。把每個值乘以一個常數,則兩者都會乘以該常數。</p>
      <p>十天的每日最高溫(單位 °C),依 <i>F</i> = 1.8<i>C</i> + 32 換算成 °F。圖中分兩步進行:每個值 × 1.8(點會彼此拉開),再 + 32(點會一起平移)。</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p>對 <i>y</i> = <i>a</i> + <i>bx</i>(<i>b</i> > 0):中心與位置的量數(平均數、中位數、四分位數、百分位數)會變成 <i>a</i> + <i>b</i> × 原來的值。離散程度的量數(全距、IQR、標準差)會乘以 <i>b</i>,與 <i>a</i> 無關。變異數會乘以 <i>b</i>²。形狀不會改變。</p>
      <p><b>常見的錯誤:</b>把標準差加上 32。對每個值平移,是讓它們一起移動;它們彼此之間以及與平均數之間的距離都維持不變。</p>`,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C 轉 °F",
  },
  {
    kicker: '1.8', title: "摘要統計量的圖形表示", sub: "盒狀圖與 1.5 × IQR 法則",
    body: `
      <p class="lede"><b>箱形圖</b>畫出五數摘要:從 Q<sub>1</sub> 到 Q<sub>3</sub> 的箱子、中位數處的一條線,以及延伸到不是離群值的最小值和最大值的鬚線。</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>1.5 × IQR 規則。</b>如果一個值低於 Q<sub>1</sub> 或高於 Q<sub>3</sub> 超過 1.5 × IQR,它就是<b>離群值</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>沒有任何時間低於 ${f(M.FENCE.lo)};${M.OUTLIERS.join(', ')} 高於 ${f(M.FENCE.hi)},所以它是離群值,單獨畫出。右鬚線停在 ${M.WHISK.hi},那是不屬於離群值的最大時間。另一種有人使用的規則:與平均數相差超過 2 個標準差,這裡是高於 ${(M.MEAN + 2 * M.SD).toFixed(1)}。</p>
      <p>箱形圖能顯示偏態:這裡右鬚線較長,中位數較靠近 Q<sub>1</sub>,所以這些時間呈右偏。它隱藏了其餘的資訊:間隙、峰的數量,以及 <i>n</i>。資料的每一個四分之一(而不是長度的每一個四分之一)大約包含四分之一的數值。</p>`,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "五個數字與一道柵欄",
  },
  {
    kicker: '1.9', title: "比較數值變數的分布", sub: "並排比較形狀、中心、離散程度與離群值",
    body: `
      <p class="lede">要比較分布,就把它們畫在同一個尺度上,並在情境中用比較性的詞語,比較形狀、中心、離散程度和特殊特徵。</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>形狀。</b>搭公車的通勤時間大致對稱。開車的通勤時間為右偏,在 ${M.CAR_OUT.join(', ')} 分鐘有一個離群值(高於 Q<sub>3</sub> + 1.5 × IQR = ${M.CARF.hi})。</p>
      <p><b>中心。</b>搭公車通勤時間的中位數 ${busF.med} 分鐘,比開車通勤時間的中位數 ${carF.med} 分鐘多 ${busF.med - carF.med} 分鐘。</p>
      <p><b>離散程度。</b>開車的通勤時間變動較大:IQR 為 ${carF.q3 - carF.q1} 分鐘,相對於 ${busF.q3 - busF.q1} 分鐘;全距為 ${carF.max - carF.min},相對於 ${busF.max - busF.min}。</p>
      <p>當分布呈偏態或有離群值時,要比較中位數和 IQR。把數字列出來並不算比較:要說出哪一個比較大。用來比較的圖形有:並排點圖、並列箱形圖、背對背莖葉圖,以及在同一尺度上堆疊的直方圖。</p>`,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "公車對汽車",
  },
  {
    kicker: '1.10', title: "常態分布", sub: "經驗法則與 z 分數",
    body: `
      <p class="lede"><b>常態分布</b>是對稱、單峰且呈鐘形的分布。它由平均數 μ 和標準差 σ 決定,記為 N(μ, σ)。</p>
      <p>成年女性的身高(單位 cm)接近 N(${H.mu}, ${H.sigma})。這個直方圖是 ${H.n} 的身高,並畫成面積為 1,上面疊著常態曲線。μ 和 σ 描述的是模型或母體;<i>x̄</i> 和 <i>s</i> 描述的是資料(此處為 ${M.H_MEAN.toFixed(1)} 和 ${M.H_SD.toFixed(1)} cm)。</p>
      <p><b>經驗法則。</b>在任何常態分布中,約 68% 的值落在 μ 的 1σ 範圍內,95% 落在 2σ 內,99.7% 落在 3σ 內。</p>
      ${tbl(['within', "1 個標準差", "2 個標準差", "3 個標準差"], [["常態模型", '68%', '95%', '99.7%'], [`${H.n}的身高`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>z 分數。</b><b>標準化分數</b>說明一個值與平均數相差幾個標準差,以及在哪個方向:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>身高 ${M.Z_EX.x} cm 的女性,比平均身高高出 ${zEx.toFixed(2)} 個標準差。z 分數可以用來比較不同尺度上的值;標準化後會得到平均數為 0、標準差為 1 的分布,稱為<b>標準常態分布</b>。</p>`,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "常態分布的計算", sub: "面積、百分位數,以及某個百分位數對應的值",
    body: `
      <p class="lede">在常態模型中,某個區間內的值所占的比例,就是該區間上方曲線下的面積。</p>
      <p><b>低於某個值。</b>身高低於 ${M.CALC.below} cm 的女性占多少比例?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>約有 ${pc(M.P_BELOW, 1)} 的女性身高低於 ${M.CALC.below} cm:${M.CALC.below} cm 約在第 ${Math.round(100 * M.P_BELOW)} 百分位數。高於它的比例為 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)}。</p>
      <p><b>介於兩個值之間。</b>P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}。</p>
      <p><b>由百分位數求值。</b>第 ${Math.round(M.CALC.pct * 100)} 百分位數的左側面積為 ${M.CALC.pct.toFixed(2)},對應 <i>z</i> = ${zP.toFixed(3)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>依考試的要求寫出過程:指出分布及其參數,標出邊界與所求的面積(畫草圖),給出 z 分數或計算機指令並標明各項輸入(normalcdf:下界 ${M.CALC.between[0]},上界 ${M.CALC.between[1]},μ = ${H.mu},σ = ${H.sigma}),最後在情境中回答。</p>`,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "面積就是比例",
  },
  {
    kicker: '1.10', title: "常態模型合理嗎?", sub: "檢查資料是否呈常態",
    body: `
      <p class="lede">在對資料使用常態模型之前,先檢查資料看起來是否呈常態。許多真實的分布並非如此。</p>
      <p><b>畫出資料圖。</b>常態模型需要點圖或直方圖大致對稱、呈單峰,且沒有離群值。</p>
      <p><b>檢查經驗法則。</b>計算落在平均數 1、2、3 個標準差內的資料個數。身高資料給出 ${M.WITHIN.map(w => pc(w, 1)).join(', ')},接近 68、95、99.7。</p>
      <p><b>觀察常態機率圖。</b>每個值都對應繪出:若資料恰好服從常態,它應有的 z 分數。常態資料會落在接近直線的位置,身高資料就是如此。偏斜的資料會彎曲:通勤時間在右端向上彎,也就是右側的長尾。</p>
      <p>只看經驗法則可能會誤導。有 ${pc(within(1), 1)} 的通勤時間落在平均數的一個標準差內,接近 68%。但 <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)} 分鐘,這是不可能的時間:常態模型會預期約有 ${pc(M.normCdf(-2), 1)} 的通勤時間低於它。當平均數距離下限 0 不到兩個標準差時,就要懷疑資料右偏。</p>`,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "是直線,還是彎曲?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `點圖:每位學生一個點,數值重複時就往上堆疊。每個數值都保留下來,不會遺失資料;最適合用於小型資料集。`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `一個個體:資料集中的一列。這位學生的答案就是每個變數的一個值。`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `直方圖:把時間以每組 ${M.BIN.w} 分鐘分組計數。長條的高度是次數;長條彼此相連,因為時間是連續的。右偏,有一個空缺和一個很長的通勤時間。`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b} 分鐘`, `${b.n}`]) },
  ogive: { text: "累積相對次數:在每一組的右端,顯示低於該值的學生比例。曲線與 0.5 相交處就是中位數;任一高度都對應一個百分位數。",
    facts: () => [["中位數,在 0.5 處讀取", `${M.OGIVE_MED} min`], [`低於 ${M.PCT.t} 分鐘`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "同樣的 40 位學生,依通勤方式著色。在數線上,他們呈現時間(數值型);分到各欄後,他們呈現方式(類別型)。",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "次數分配表:每個類別的個數,以及該個數占全部 40 人的比例。", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "相對次數的長條圖。長條彼此分開:類別之間沒有刻度。", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "圓餅圖:每個扇形的角度是其相對次數 × 360°。只適用於同一整體的各部分。", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "大致對稱:女性的身高。左右兩半幾乎互為鏡像,所以平均數與中位數很接近。", facts: shapeFacts('sym') },
  right: { text: "右偏:全班的通勤時間。大多數很短;長尾向右延伸,有一個空缺和一個離群值。平均數被拉向尾部。", facts: shapeFacts('right') },
  left: { text: "左偏:簡單小考的成績。大多數很高;尾巴朝低分延伸,平均數低於中位數。", facts: shapeFacts('left') },
  bi: { text: "雙峰:噴泉間歇泉兩次噴發的間隔時間。有兩個峰,通常表示混合了兩種個體(短噴發與長噴發)。", facts: shapeFacts('bi') },
  nine: { text: "橫樑上的九個通勤時間。紅色的那個滑出去再滑回來;其餘不動。", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["移動的值", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "平均數就是橫樑的平衡點。一個很遠的值會讓它移動很多:平均數不具抗拒性。", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "中位數:九個值依序排列後的中間值。移動最大的值不會改變它:具抗拒性。", facts: () => [['median', `${M.NINE_MED} min`], ["低於/高於的值", '4 / 4']] },
  values: { text: "九個值,每列一個,以及它們的平均數(黑線)。", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "每個離差 x − x̄。負的與正的恰好抵消,所以離差要先平方再平均(除以 n − 1)。",
    facts: () => [["離差總和", '0'], ["平方和", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "平均數兩側各一個標準差:一個值與平均數之間的典型距離。", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "十天的每日最高溫紀錄,單位為 °C。", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "同樣這十天轉換成 °F 的過程:先把每個值 × 1.8,再 + 32。", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["目前乘以", U.k.toFixed(2)], ["目前加上", U.a.toFixed(1)]]; } },
  meanSd: { text: "平均數(線)與兩側各一個標準差(長條)。乘法會把兩者都拉長;加法會移動平均數,但標準差不變。", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "全班的通勤時間,位於其盒狀圖之下。", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')} 分鐘:比 Q3 高出超過 1.5 × IQR。它被單獨標示,鬚線在它之前就停止。`, facts: () => [["上圍籬", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "畫出五數摘要:每一段約含四分之一的學生。右鬚較長,中位數靠近 Q1:右偏。", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "柵欄,位於四分位數之外 1.5 × IQR 處。只有上柵欄落在刻度內;下柵欄低於零。", facts: () => [["下柵欄", f(M.FENCE.lo)], ["上圍籬", f(M.FENCE.hi)]] },
  bus: { text: "搭公車者的通勤時間:大致對稱,沒有離群值。", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "開車者的通勤時間:右偏,有一個離群值。", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "兩個中位數放在同一刻度上:比較中心位置,單位為分鐘。", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `${H.n} 位女性的身高,經縮放使長條的總面積為 1,以便放在密度曲線之下。`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `常態密度 N(${H.mu}, ${H.sigma}):對稱於 μ,反曲點在 μ ± σ,總面積為 1。`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "平均數 k 個標準差內的面積:在每個常態分布中都相同。", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["範圍內的身高", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `同一個模型,N(${H.mu}, ${H.sigma})。`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "x 左側的面積:比 x 矮的女性所占比例,也就是 x 的百分位數。", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "身高對應其期望 z 分數:接近一條直線,所以常態模型是合理的。", facts: () => [["在 1、2、3 個標準差內", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "通勤時間對應其期望 z 分數:點在右端向上彎。右偏;不是常態。", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["最短時間", `${F.min} min`]] },
};

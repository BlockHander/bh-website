// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), e1 = x => `${+x.toFixed(1)}`, pct = p => `${+(100 * p).toFixed(1)}%`;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(1).replace(/\.0$/, '');
const G = M.GOF, cats = G.cats, T = M.TAB;
const big = cats[M.BIG], bigT = `${T.rows[M.BIG_T[0]]}, ${T.cols[M.BIG_T[1]]}`;
const flatTC = M.TC.flat(), second = flatTC.indexOf([...flatTC].sort((a, b) => b - a)[1]), sec = [Math.floor(second / M.C), second % M.C];
const [w0, w1] = [0, 0];                                       // the worked cell of 8.4: first row, first column
const simP = M.SIM_BEYOND / M.SIM.n;
const CRITS = [1, 2, 3, 4, 5, 10].map(df => [df, M.chiStar(0.05, df), M.chiStar(0.01, df)]);
// a two-way table: observed with expected in brackets, and the margins
const twoWay = (withE = true) => `<table class="data">
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>總計</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>總計</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "第 8 章", title: "卡方檢定", sub: "計數與期望值的比較",
    body: `
      <p class="lede">卡方檢定要問的是:各類別的次數與假設所預測的相差太遠,能不能只歸因於機遇。</p>
      <p>一家糖果廠宣稱它的糖果袋是 ${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')}。現在數了一袋 ${G.n}(黑色長條)。如果這個宣稱為真,這袋大約應該有 ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])} 顆藍色,其餘依此類推(藍色虛影)。</p>
      <p>沒有一袋會剛好吻合。紅色細棒就是差距,即觀察值 − 期望值。每個差距先平方,再除以它的期望次數,這些部分堆疊成一個數,也就是<b>卡方統計量</b>,χ² = ${f2(M.CHI)}。</p>
      <p>χ² 小,表示次數很接近宣稱;χ² 大,表示不接近。本章要問的是多大才算太大:一個變數對照宣稱的分布(<b>適合度檢定</b>),以及雙向表(<b>同質性檢定</b>與<b>獨立性檢定</b>)。</p>`,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "一袋糖果與宣稱的比較",
  },
  {
    kicker: '8.1', title: "我的結果出人意料嗎?", sub: "單靠機遇會產生什麼結果",
    body: `
      <p class="lede">隨機樣本會有變異。要判斷一個結果,就把它與宣稱為真時單靠機遇所產生的結果相比較。</p>
      <p>圖中從恰好符合宣稱的比例,隨機裝滿 ${M.SIM.n} 袋,每袋 ${G.n}。每個模擬的袋子(左側)與期望次數都有一點差距,它的 χ² 在點圖中落成一個點。</p>
      <p>即使宣稱為真,χ² 也不會是 0,通常是幾個單位。這 ${M.SIM.n} 個值的平均為 ${f2(M.SIM_MEAN)}。在這 ${M.SIM.n} 個中,只有 ${M.SIM_BEYOND} 個(紅色)達到真實那袋的 ${f2(M.CHI)}:比例為 ${f3(simP)}。</p>
      <p>這就是每一種檢定的邏輯:<b>如果宣稱為真,我們有多常會看到至少這麼極端的結果?</b>如果很少見,這個結果就是反對該宣稱的<b>統計上顯著</b>的證據。如果常見,資料就沒有理由讓我們懷疑它,但這並不證明它為真。</p>
      <p>灰色曲線是這些點逐漸堆向的 χ² 分布。有了它,我們不必模擬就能求出機率(8.3)。</p>`,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "在宣稱成立下抽出的各袋 χ²",
  },
  {
    kicker: '8.2', title: "建立適合度檢定", sub: "假設、期望次數、條件",
    body: `
      <p class="lede"><b>卡方適合度檢定</b>用來檢定一個類別變數的分布是否與宣稱的分布相符。</p>
      <p><b>假設</b>針對的是母體比例,而不是樣本次數:</p>
      <p>H<sub>0</sub>:<i>p</i><sub>藍</sub> = ${G.claim[0]},<i>p</i><sub>橙</sub> = ${G.claim[1]},… ,<i>p</i><sub>棕</sub> = ${G.claim[5]}(宣稱的分布是正確的)。<br>H<sub>a</sub>:至少有一個比例與宣稱的不同。</p>
      <p>H<sub>a</sub>不是「全部都不同」,也沒有指定方向。</p>
      <p><b>期望次數</b>為 <i>n</i> × <i>p</i><sub><i>i</i></sub>,由 H<sub>0</sub> 算出:</p>
      <table class="data"><tr><th>顏色</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th>宣稱的 <i>p</i></th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>期望次數</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>期望次數的總和為 <i>n</i> = ${G.n},而且不必是整數:不要四捨五入。</p>
      <p><b>條件。</b><b>隨機:</b>隨機樣本(或隨機化實驗)。<b>10%:</b>不放回抽樣時,<i>n</i> ≤ 母體的 10%(${G.n} 顆糖果遠少於該廠所有糖果的 10%)。<b>大次數:</b>每個<i>期望</i>次數至少為 5;此處最小的是 ${e1(Math.min(...M.EXP))}。要檢查期望次數,而不是觀察次數。</p>`,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "宣稱所預測的結果",
  },
  {
    kicker: '8.3', title: "卡方統計量", sub: "差距平方,再依期望次數調整比例",
    body: `
      <p class="lede">χ² 統計量把每個類別的「觀察次數與期望次數之差的平方,除以期望次數」全部加起來。</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>顏色</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>總計</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>差距的總和一定是 0,所以不能直接相加:平方之後每一項才都算數。除以 E 會讓期望次數少時的差距分量更重:在期望 20 之中差 10,比在期望 200 之中差 10 更要緊。</p>
      <p><b>自由度</b>是類別數減一:df = ${M.K} − 1 = ${M.DF}。已知五個次數後,第六個就由總數決定了。</p>
      <p><b>最大的貢獻</b>顯示資料與宣稱最不一致之處:${big},${f2(M.CON[M.BIG])},佔 ${f2(M.CHI)},觀察到 ${M.OBS[M.BIG]},期望為 ${e1(M.EXP[M.BIG])}:${big}的糖果比宣稱的少。</p>`,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "χ² 的各個部分",
  },
  {
    kicker: '8.3', title: "p 值與結論", sub: "落入尾部多深",
    body: `
      <p class="lede">p 值是具有該檢定自由度的 χ² 曲線下,位於觀察到的 χ² 及其右側的面積:χ² 值越大,越是反對 H<sub>0</sub> 的證據,所以這個檢定永遠看右尾。</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>8.1 的模擬得到 ${f3(simP)},與此答案相近。</p>
      <p><b>解讀。</b>假設該廠宣稱的分布是正確的,在 ${G.n} 顆糖果的隨機樣本中,單靠機遇得到 χ² 為 ${f2(M.CHI)} 或更大的機率是 ${f3(M.P)}。</p>
      <p><b>結論。</b>因為 <i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha},拒絕 H<sub>0</sub>。有令人信服的證據顯示,該廠糖果的顏色分布與宣稱的不同。</p>
      <p>若改用查表而非科技工具:df = ${M.DF}、右尾 ${G.alpha} 的臨界值為 χ²* = ${f2(M.CRIT)}(藍)。${f2(M.CHI)} &gt; ${f2(M.CRIT)},所以 <i>p</i> &lt; ${G.alpha}。</p>
      <p>如果 <i>p</i> 大於 α,結論應是「沒有令人信服的證據顯示分布不同」:絕不是「宣稱是正確的」,也絕不是「接受 H<sub>0</sub>」。χ² 檢定也無法指出分布偏向哪一邊;要看的話,請看最大的貢獻項。</p>`,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "χ² 之外的尾部",
  },
  {
    kicker: '8.3', title: "卡方分布", sub: "一個分布族,每個 df 各有一個",
    body: `
      <p class="lede">χ² 分布是一族密度曲線,每個自由度對應一條。</p>
      <p>因為 χ² 是平方和,每條曲線只取 0 或更大的值。每條都<b>右偏</b>。其<b>平均數為 df</b>,而 df ≥ 2 時,峰值在 df − 2。</p>
      <p>隨著 df 增大,曲線向右移動、變得更分散,偏態也減小(紅色曲線由 df = ${M.FAM.lo} 變化到 ${M.FAM.hi})。類別越多,總和中的項就越多,所以即使 H<sub>0</sub> 為真,也預期會有較大的 χ²。</p>
      <p>因此,同一個 χ² 在某個 df 下可能是強力證據,在另一個 df 下卻毫無意義。上側臨界值如下:</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>右尾 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>右尾 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>粗略的檢查:χ² 接近其 df 是很普通的。糖果的 ${f2(M.CHI)} 超過其 df ${M.DF} 的兩倍。</p>
      <p>χ² 分布只是這個統計量真實抽樣分布的近似。當每個期望次數至少為 5 時,近似得很好:這就是這項條件重要的原因。</p>`,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "右偏,中心在 df",
  },
  {
    kicker: '8.4', title: "雙向表中的期望次數", sub: "由邊際總數求得",
    body: `
      <p class="lede">對於雙向表,每個期望次數等於列總和乘以行總和,再除以表的總數。</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>隨機抽取 ${M.NT} 位成人,依年齡層與主要新聞來源分類。觀察次數如下,括號內為期望次數:</p>
      ${twoWay()}
      <p><b>為什麼這樣算。</b>整體而言,${M.NT} 位成人中有 ${M.COLT[w1]} 位(${pct(M.COLT[w1] / M.NT)})從${T.cols[w1]}獲得新聞。如果年齡層沒有影響,${T.rows[w0]}的 ${M.ROWT[w0]} 位成人中也會有相同比例:${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}。</p>
      <p>期望次數的邊際總和與觀察次數相同。圖上一次算一個格子:紅色的蓋子是期望次數,藍色方塊是它所依據的兩個總和。</p>
      <p>保留小數。期望次數是許多樣本的平均,不是實際可能觀察到的次數。</p>`,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "每格由其列與行求得",
  },
  {
    kicker: '8.5', title: "同質性還是獨立性?", sub: "由研究設計決定",
    body: `
      <p class="lede">同一張雙向表可能來自兩種設計,而設計決定是哪一種檢定。</p>
      <p><b>同質性</b>(左):從數個母體(或實驗中的數個組別)各抽取<i>獨立的</i>隨機樣本,只記錄一個類別變數。此處是從每個年齡層各抽一個樣本,詢問每個人的新聞來源。列總和是由設計決定的。</p>
      <p>H<sub>0</sub>:三個年齡層的新聞來源分布相同。H<sub>a</sub>:三個年齡層的新聞來源分布不全相同。</p>
      <p><b>獨立性</b>(右):從一個母體抽取<i>一個</i>隨機樣本,對每個個體記錄兩個類別變數。只有表的總數是固定的;各年齡層有多少人則由機遇決定。</p>
      <p>H<sub>0</sub>:在成人中,年齡層與新聞來源之間沒有關聯(兩者獨立)。H<sub>a</sub>:兩者有關聯(不獨立)。</p>
      <table class="data"><tr><th></th><th>同質性</th><th>獨立性</th></tr>
        <tr><td>樣本</td><td>每個母體或組別一個</td><td>一個</td></tr><tr><td>變數</td><td>一個</td><td>兩個</td></tr>
        <tr><td>問題</td><td>各組分布相同嗎?</td><td>有關聯嗎?</td></tr></table>
      <p>計算方式相同:期望次數、χ²、df 與 p 值。兩者的<b>條件</b>都是:隨機樣本(或隨機分派);每個樣本至多佔其母體的 10%;每個期望次數至少為 5。</p>`,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "三個樣本,或一個樣本",
  },
  {
    kicker: '8.6', title: "進行雙向表的檢定", sub: "χ² 與 df = (r − 1)(c − 1)",
    body: `
      <p class="lede">對於雙向表,χ² 是把每個格子的 (O − E)²/E 全部加起來,而 df = (列數 − 1)(行數 − 1)。</p>
      <p>新聞來源的樣本是一個含兩個變數的樣本:這是獨立性檢定,α = ${T.alpha}。</p>
      <p>H<sub>0</sub>:在成人中,年齡層與主要新聞來源互相獨立。H<sub>a</sub>:兩者有關聯。</p>
      <p><b>條件。</b>隨機樣本;${M.NT} 少於所有成人的 10%;最小的期望次數是 ${M.MIN_TE.toFixed(1)},至少為 5。</p>
      <p>每個格子的貢獻(紅色柱):</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>為什麼是 (<i>r</i> − 1)(<i>c</i> − 1):邊際總和固定時,只要填好表中 2 × 2 的一角,其他每個格子都能由總和推得。</p>
      <p>最大的貢獻:${bigT}(${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}:觀察 ${M.TO[M.BIG_T[0]][M.BIG_T[1]]},期望 ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)})與 ${T.rows[sec[0]]}、${T.cols[sec[1]]}(${f2(M.TC[sec[0]][sec[1]])}:觀察 ${M.TO[sec[0]][sec[1]]},期望 ${M.TE[sec[0]][sec[1]].toFixed(1)})。年輕成人偏向網路,而較少使用印刷媒體。</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "九個貢獻值",
  },
  {
    kicker: '8.6', title: "結合情境的結論", sub: "有關聯的證據,而非因果",
    body: `
      <p class="lede">p 值是 χ² 右側、df = (<i>r</i> − 1)(<i>c</i> − 1) 的曲線下的面積,而結論是關於母體的,並要放在情境中說明。</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>結論。</b>因為 <i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha},拒絕 H<sub>0</sub>。有確切的證據顯示,成年人的年齡層與主要新聞來源之間有關聯。</p>
      <p>以臨界值來看:df = ${M.DF_T} 時 χ²* = ${f2(M.CRIT_T)},且 ${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)}。</p>
      <p><b>不是因果。</b>這是觀察性研究:檢定只發現有關聯,並不能說年齡造成了新聞來源的選擇。只有隨機化實驗,並對各處理組做同質性檢定,才能顯示因果。</p>
      <p>若同樣的次數來自三個獨立樣本,結論應寫成:有確切的證據顯示,三個年齡層的新聞來源分布不同。</p>
      <p><b>常見錯誤。</b>把假設寫成關於樣本;用百分比代替次數;檢查觀察次數而非期望次數;df = <i>rc</i> − 1;在 <i>p</i> 很大時就斷定 H<sub>0</sub> 為真。</p>`,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "df = 4 與尾部",
  },
  {
    kicker: '8.7', title: "選擇求導方法", sub: "比例用 z,或用 χ²",
    body: `
      <p class="lede">對於類別資料,該選哪種方法,取決於有幾個樣本、幾個變數,以及有幾個類別。</p>
      <table class="data"><tr><th>資料</th><th>方法</th></tr>
        <tr><td>一個樣本,一個二類別變數,對 <i>p</i> 提出一項主張</td><td>對 <i>p</i> 的單樣本 <i>z</i> 檢定(或區間)</td></tr>
        <tr><td>兩個樣本或兩組,一個二類別變數</td><td>對 <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub> 的雙樣本 <i>z</i> 檢定</td></tr>
        <tr><td>一個樣本,一個多類別變數,與某項主張比較</td><td>χ² 適合度檢定,df = <i>k</i> − 1</td></tr>
        <tr><td>多個樣本或多組,一個變數</td><td>χ² 同質性檢定,df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>一個樣本,兩個變數</td><td>χ² 獨立性檢定,df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>z 方法可以估計:能給出信賴區間,也允許單尾的 H<sub>a</sub>(「大於」)。χ² 檢定只做檢定,其 H<sub>a</sub> 沒有方向。</p>
      <p>在兩組、兩個類別的情況下,採雙尾 H<sub>a</sub> 的雙樣本 <i>z</i> 檢定與 χ² 同質性檢定會得到相同的 p 值(χ² = <i>z</i><sup>2</sup>)。</p>
      <p>先看設計:樣本是怎麼抽取的?對每個個體記錄了什麼?圖中顯示各種設計在資料中留下的樣貌,並為每個問題挑選一種方法。</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "該用哪種檢定?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `這袋糖果,一顆一顆數過。這些是觀察次數,總和必須是 ${G.n}。`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "這項主張所預測的次數:n 乘以每種顏色宣稱的比例。只由 H₀ 算出,在打開袋子之前就能算好。", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "每種顏色的觀察次數減期望次數。有正有負,加起來等於 0,所以要先平方再相加。", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `各項貢獻 (O − E)²/E,每種顏色一個方塊,疊在一起:堆疊的高度就是 χ²。虛線是 df = ${M.DF}、α = ${G.alpha} 時的臨界值。`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `從恰好符合宣稱比例的組成中隨機抽出一袋 ${G.n} 顆(黑色),與期望次數(藍色)比較。即使 H₀ 為真,次數也會有落差。`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "尚無"]]; } },
  simDots: { text: `每個點代表一袋模擬糖果的 χ²。紅點是大於或等於真實那袋 ${f2(M.CHI)} 的點:它們所占的比例可用來估計 p 值。`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ 觀察值", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `df = ${M.DF} 的 χ² 密度曲線,已按 ${M.SIM.n} 袋縮放。這些點會填滿曲線下方。`, facts: () => [["曲線的平均數", `${M.DF}`], ["點的平均數", f2(M.SIM_MEAN)]] },
  simObs: { text: "真實那袋的 χ²。問題是:單靠機遇,多常會偏離到這個程度?", facts: () => [['χ²', f2(M.CHI)], ["模擬的 p", f3(simP)]] },
  pdf: { text: `df = ${M.DF} 的 χ² 分布:如果這項主張為真,統計量在每袋之間會如何變動。`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "p 值:觀察到的 χ² 及其右側的面積。只有右尾才算:χ² 大是反對 H₀ 的證據,χ² 小則不是。", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "這袋糖果的觀察 χ²。", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `臨界值:有 5% 的面積在它的右側。χ² 超過它時,p < ${G.alpha}。`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "χ² 家族的四個成員。每一個都是右偏,且不會是負值;df 越大,曲線越往右移,也越對稱。", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "一條 χ² 曲線和它的平均數,平均數等於 df。曲線從 0 開始,被右側的尾端往右拉。",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²* (0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `觀察次數,每個格子一個方塊。一個由 ${M.NT} 位成年人組成的隨機樣本。`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "如果兩個變數獨立,期望次數(藍色虛影)為:列總和 × 行總和 / 表格總和。紅色蓋子是正在計算的格子。",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["列總和", `${M.ROWT[i]}`], ["行總和", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "每一列與每一行的總和。期望次數只由它們算出。", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "每個格子的 (O − E)²/E。最高的幾個顯示表格最偏離獨立的地方。", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "九項貢獻疊在一起:這張表的 χ²。", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `df = ${M.DF_T} 的 χ² 分布。`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "這張表的 p 值:其 χ² 右側的面積。", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "此表的 χ²。", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `df = ${M.DF_T}、α = ${T.alpha} 時的臨界值。`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "三個母體,各自抽取一個獨立的隨機樣本,記錄一個變數。每一列有多少個個體,事先就已固定。檢定:這些分布是否相同?", facts: () => [['samples', '3'], ['variables', "1(新聞來源)"], ['test', "χ² 同質性檢定"]] },
  indep: { text: "一個母體,一個隨機樣本,對每個人記錄兩個變數。只有總數是固定的。檢定:這兩個變數是否有關聯?", facts: () => [['samples', '1'], ['variables', "2(年齡、新聞來源)"], ['test', "χ² 獨立性檢定"]] },
  c1p: { text: "一個樣本,一個有兩種結果的變數,與宣稱的 p 比較。", facts: () => [['procedure', "p 的單樣本 z"]] },
  c2p: { text: "兩個獨立樣本(或兩個處理組),一個有兩種結果的變數。", facts: () => [['procedure', "p₁ − p₂ 的雙樣本 z"]] },
  cGof: { text: "一個樣本,一個有多個類別的變數,與宣稱的分布比較。", facts: () => [['procedure', "χ² 適合度檢定"], ['df', "k − 1"]] },
  cHom: { text: "多個樣本或多組,一個類別變數:各分布是否一致?", facts: () => [['procedure', "χ² 同質性檢定"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "一個樣本,兩個類別變數:它們是否有關聯?", facts: () => [['procedure', "χ² 獨立性檢定"], ['df', "(r − 1)(c − 1)"]] },
};

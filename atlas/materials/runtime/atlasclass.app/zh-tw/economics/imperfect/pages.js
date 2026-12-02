// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => `${+x.toFixed(2)}`;                   // a number as short as it can be: 0.5, 2, 7.17
const usd = v => `$${v.toFixed(2)}`;
const k = v => `$${g(v)} 千`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const T = M.TABLE.slice(3, 10);
const mrTable = tbl(["<i>Q</i>（千）", ...T.map(r => r.Q)], [["<i>P</i>（$）", ...T.map(r => r.P)], ["TR（千美元）", ...T.map(r => r.TR)], ['MR', ...T.map(r => r.MR)]]);
const S5 = M.step(5);
const structTable = tbl(['', 'firms', 'product', 'entry', "長期利潤"], [
  ["完全競爭", 'many', 'identical', 'free', 'zero'], ["壟斷性競爭", 'many', 'differentiated', 'easy', 'zero'],
  ['oligopoly', "少數", "相同或有差異", "高障礙", "可以持續"], ['monopoly', 'one', "沒有近似替代品", 'blocked', "可以持續"]]);
const welTable = tbl(["千美元", 'competitive', 'monopoly'], [
  ["<i>Q</i>, <i>P</i>", `${M.QC}, ${usd(M.PC)}`, `${M.QM}, ${usd(M.PM)}`], ["消費者剩餘", g(M.CS_C), g(M.CS_M)], ["生產者剩餘", g(M.PS_C), g(M.PS_M)],
  ["無謂損失", 0, g(M.DWL)], ["總剩餘", g(M.TS), g(M.CS_M + M.PS_M)]]);
const [NU, NF, NO] = M.NSTOPS;
const natTable = tbl(['', "<i>Q</i>", "<i>P</i>", 'ATC', "利潤（千美元）"], M.NSTOPS.map(s => [s.name, g(s.Q), usd(s.P), usd(s.ATC), g(s.profit).replace('-', '−')]));
const pdTable = tbl(["千美元", "單一價格", "完全差別訂價"], [
  ["<i>Q</i>", M.QM, M.QC], ["消費者剩餘", g(M.CS_M), 0], ["無謂損失", g(M.DWL), 0], ['profit', g(M.PROFIT), g(M.PROFIT_PD)]]);
const SR = M.SR, LR = M.LR, L = M.SRL;
const P = M.PAY, OS = M.OSTOPS;
const pay = (a, b) => `${P[a][b][0]}, ${P[a][b][1]}`;
const gameTable = tbl(['', "B 勾結", "B 欺騙"], [["<b>A 勾結</b>", pay(0, 0), pay(0, 1)], ["<b>A 欺騙</b>", pay(1, 0), pay(1, 1)]]);
const [N0, N1] = M.NEED;

export const PAGES = [
  {
    kicker: "第 4 章", title: "不完全競爭", sub: "獨占、寡占與賽局",
    body: `
      <p class="lede">大多數廠商都不是價格接受者。能夠自行訂價的廠商賣得較少、索價較高，並且在買方願意付的價格與最後一單位的成本之間留下一道缺口。</p>
      <p>圖中是一種有專利保護的假想藥物。競爭市場會在價格等於邊際成本處銷售：${M.QC} 千劑，價格 ${usd(M.PC)}。獨家被允許銷售它的廠商選擇 ${M.QM} 千劑，價格 ${usd(M.PM)}。買方損失剩餘，廠商得到其中一部分，而紅色三角形，每月價值 ${k(M.DWL)}，不屬於任何人：這些劑量買方的評價高於成本，卻從未被生產。</p>
      <p>這個三角形是這一章的主題。這裡的每一種市場結構，包括<b>獨占</b>、<b>壟斷性競爭</b>與<b>寡占</b>，都和競爭廠商一樣，在邊際收益等於邊際成本處使利潤極大。但因為每一種都面對向下傾斜的需求曲線，它的價格最後高於邊際成本，市場因而<b>沒有效率</b>。</p>
      <p>這是 AP 個體經濟學的第 4 單元，占選擇題的 15–22%，也是申論題的常客：預期要畫出獨占或壟斷性競爭廠商、塗出利潤與無謂損失，並讀懂報酬矩陣。</p>
    `,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -14, el: 8, dist: 31 }, lit: 'dwl', look: {}, scene: 'welfare',
    fig: "獨占所破壞的剩餘",
  },
  {
    kicker: '4.1', title: "不完全競爭市場", sub: "少數賣方，以及進入障礙",
    body: `
      <p class="lede">當廠商對價格有一定的影響力時，市場就是<b>不完全競爭</b>的。在產品市場中有三種這樣的結構：<b>獨占</b>、<b>寡占</b>與<b>壟斷性競爭</b>。在要素市場中有<b>獨買</b>，即勞動的單一買家（第 5 章）。</p>
      ${structTable}
      <p>維持市場力量的是<b>進入障礙</b>，即使利潤很高，也把新廠商擋在外面：</p>
      <ul>
        <li><b>高昂的固定成本或創業成本</b>：鋼鐵廠、電網或新的噴射客機，在第一筆銷售之前就要花數十億。</li>
        <li><b>法律障礙</b>：專利、著作權、執照與政府特許。美國專利自申請日起算有效 20 年。</li>
        <li><b>獨家擁有關鍵資源</b>：擁有某種礦物唯一礦場的廠商。</li>
      </ul>
      <p>圖中一家新廠商（紅色）依序嘗試每個市場。它走進前兩個；障礙把它擋在後兩個之外。進得去的地方，進入會在長期把利潤競爭掉；被擋在外面的地方，利潤可以持續。</p>
      <p>兩個後果貫穿這一章的其餘部分。這些廠商每一家都必須<b>降價才能賣出更多</b>（4.1，下一頁）。而且它最後索取的是<b>高於邊際成本的價格</b>：對一單位的評價高於其生產成本的買方買不到，所以市場在配置上沒有效率。</p>
    `,
    cam: { target: [ST.spectrum, -0.3, 0], az: -4, el: 6, dist: 43 }, lit: 'barriers', look: {}, scene: 'spectrum',
    fig: "四種市場結構",
  },
  {
    kicker: '4.1', title: "邊際收益", sub: "為什麼它在需求之下",
    body: `
      <p class="lede">面對向下傾斜需求曲線的廠商，必須降價才能多賣一單位，而且（對所有人收取單一價格時）每一單位都要降價。所以多一單位的額外收益，也就是<b>邊際收益</b>，小於它的價格。</p>
      <p>這種藥物的需求是 <i>P</i> = ${M.D.a} − <i>Q</i>（千劑，美元/劑）：</p>
      ${mrTable}
      <p>從 5 千劑到 6 千劑，價格從 ${usd(M.pd(5))} 降到 ${usd(M.pd(6))}。廠商從新增的一千劑得到 ${k(S5.gain)}，但原本已經賣出的 5 千劑每劑損失 $1，共 ${k(S5.loss)}：MR = ${S5.gain} − ${S5.loss} = ${S5.mr} 千美元，這是那一千劑的，即每劑 ${usd(S5.mr)}，而價格是 ${usd(M.pd(6))}。圖中一次加上一個單位：藍色是新單位的收益，紅色是所有其他單位的降價。</p>
      <p>對直線需求曲線 <i>P</i> = <i>a</i> − <i>bQ</i>，MR 曲線從相同的價格出發，並<b>以兩倍的斜率</b>下降：MR = <i>a</i> − 2<i>bQ</i>，這裡是 ${M.D.a} − 2<i>Q</i>。它與數量軸相交的位置，在需求截距的一半處。（在表中，每個 MR 落在兩個數量之間：第 6 單位的 MR ${S5.mr} 是這條線在 5.5 處的值。）</p>
      <p>完全競爭廠商是例外：它可以按市場價格賣出想賣的全部，所以它的需求曲線是水平的，MR = <i>P</i>。</p>
    `,
    cam: { target: [ST.mr + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'loss', look: {}, scene: 'mr',
    fig: "每一單位都降價",
  },
  {
    kicker: '4.2', title: "獨占", sub: "MR = MC 處的產量，價格由需求決定",
    body: `
      <p class="lede"><b>獨占</b>是沒有近似替代品的財貨的唯一賣方，受進入障礙保護。它就是市場，所以它面對整條市場需求曲線。</p>
      <p>和每一家廠商一樣，它在 <b>MR = MC</b> 的數量下使利潤極大。低於這個數量時，多一單位增加的收益比成本多（MR &gt; MC）：生產它。高於這個數量時，最後一單位的成本超過它帶來的收入（MR &lt; MC）：不要生產。圖中試了兩側的數量，並在紅色缺口閉合處停下。</p>
      <p>對這種藥物，MC = ${M.COST.c} + <i>Q</i>。令 ${M.D.a} − 2<i>Q</i> = ${M.COST.c} + <i>Q</i>，得 <i>Q</i> = ${M.QM} 千劑。然後是學生常漏掉的一步：<b>價格要從需求曲線</b>讀出，從該數量直接往上，而不是從 MR = MC 點。買方願意為 ${M.QM} 千劑付 <i>P</i> = ${M.D.a} − ${M.QM} = ${usd(M.PM)}。</p>
      <p>所以對獨占而言，<b><i>P</i> &gt; MR = MC</b>：這裡是 ${usd(M.PM)} 對 ${usd(M.MCM)}。獨占者沒有供給曲線：它不是接受價格再選擇數量，而是在需求上選一個它最喜歡的點。</p>
      <p>在考試的圖上：標出 D、MR、MC 與 ATC；在 MR 與 MC 相交處標出 <i>Q</i><sub>m</sub>；往上到 D，再橫向到價格軸，得到 <i>P</i><sub>m</sub>。</p>
    `,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'tryq', look: {}, scene: 'mono',
    fig: "MR = MC，再往上到需求",
  },
  {
    kicker: '4.2', title: "獨占利潤", sub: "矩形 (P − ATC) × Q",
    body: `
      <p class="lede">利潤是價格減平均總成本，再乘以數量：在圖上是從 ATC 往上到 <i>P</i> 的一個<b>矩形</b>，寬度為 <i>Q</i>。</p>
      <p>在 ${M.QM} 千劑時，ATC = ${M.COST.F}/${M.QM} + ${M.COST.c} + ${M.QM}/2 = 每劑 ${usd(M.ATCM)}。利潤是 (${usd(M.PM)} − ${usd(M.ATCM)}) × ${M.QM} 千 = 每月 ${k(M.PROFIT)}。或用較長的方法：總收益 ${usd(M.PM)} × ${M.QM} = ${k(M.TRM)}，總成本 ${usd(M.ATCM)} × ${M.QM} = ${k(M.TCM)}。</p>
      <p>因為障礙把競爭對手擋在外面，這種<b>經濟利潤可以在長期持續</b>，不像在完全競爭或壟斷性競爭中。</p>
      <p>獨占並不保證有利潤。如果需求弱到 ATC 在每個數量上都在需求之上，它能做到的最好結果仍是虧損；虧損是同樣的矩形，只是 ATC 在 <i>P</i> 之上。在短期，只要價格能涵蓋平均變動成本，它就會繼續生產，和競爭廠商一模一樣，否則就停業。</p>
      <p>要小心兩個陷阱。每單位利潤是 <i>P</i> − ATC，要在所選的數量上讀取，而不是在 ATC 曲線的最低點。而且獨占者並不索取它可能索取的最高價格：它可以以 ${usd(M.pd(1))} 賣出 1 千劑，但它的利潤在 ${usd(M.PM)} 時最高。</p>
    `,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'profit', look: { prof: 1 }, scene: 'mono',
    fig: "利潤：(P − ATC) × Q",
  },
  {
    kicker: '4.2', title: "獨占與效率", sub: "消費者剩餘、生產者剩餘與無謂損失",
    body: `
      <p class="lede">與成本相同的競爭市場相比，獨占生產得較少、索價較高，並製造<b>無謂損失</b>。</p>
      <p>如果這種藥物由許多競爭廠商生產，MC 曲線就是市場供給，市場會落在 <i>P</i> = MC 處：${M.QC} 千劑，價格 ${usd(M.PC)}。圖中從那裡移到獨占者的 ${M.QM}，價格 ${usd(M.PM)}：</p>
      ${welTable}
      <ul>
        <li><b>消費者剩餘</b>（藍色），即需求之下、價格之上的三角形，從 ${g(M.CS_C)} 縮小到 ½ × ${M.QM} × (${M.D.a} − ${M.PM}) = ${g(M.CS_M)}。</li>
        <li><b>生產者剩餘</b>（灰色），在 MC 之上、價格之下，從 ${g(M.PS_C)} 增加到 ${g(M.PS_M)}：其中一部分是較高的價格從買方手中拿走的。</li>
        <li><b>無謂損失</b>（紅色）是從 ${M.QM} 到 ${M.QC} 之間，需求與 MC 之間的三角形：½ × (${M.QC} − ${M.QM}) × (${M.PM} − ${M.MCM}) = ${g(M.DWL)}。這些劑量對買方的價值高於生產成本，但獨占者不生產它們。</li>
      </ul>
      <p>獨占者在<b>配置上沒有效率</b>（<i>P</i> &gt; MC），而且通常在<b>生產上也沒有效率</b>：它不必在 ATC 的最低點生產。這就是為什麼政府用反托拉斯法限制獨占（在美國，始於 1890 年的《休曼法》），也是為什麼專利，也就是為了獎勵發明而刻意創造的獨占，會到期。</p>
    `,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cs', look: {}, scene: 'welfare',
    fig: "剩餘，之前與之後",
  },
  {
    kicker: '4.2', title: "有彈性的範圍", sub: "獨占者在需求曲線上的哪個位置銷售",
    body: `
      <p class="lede">利潤極大的獨占者永遠在需求<b>有彈性</b>處生產，因為只有在那裡邊際收益才是正的。</p>
      <p>沿著這種藥物的需求曲線往下走，並觀察它下方的總收益。在上半部，降價使數量增加的百分比更大：需求有彈性，總收益上升，MR &gt; 0。在中點，<i>Q</i> = ${M.QU}、<i>P</i> = ${usd(M.PU)}，需求為單一彈性，MR = 0，總收益達到最高點 ${k(M.TRMAX)}。中點以下，需求缺乏彈性：降價使總收益減少，MR &lt; 0。</p>
      <p>這又是總收益檢定：沿著直線需求曲線往下，彈性逐漸下降，雖然斜率保持不變。</p>
      <p>邊際成本不會是負的，所以 MR = MC 只可能發生在 MR &gt; 0 之處：也就是有彈性的範圍。這家藥廠獨占者賣出 ${M.QM} 千劑，遠少於 ${M.QU}，那裡 |<i>E</i><sub>d</sub>| = ${g(M.elast(M.QM))}。在缺乏彈性的範圍銷售會是個錯誤：在那裡提高價格會帶來更多收益，而且因為生產的單位變少，還能節省成本。</p>
      <p>只想要最大<i>收益</i>、而非利潤的廠商，會在 MR = 0 處銷售。只有邊際成本為零的廠商，才會選擇同一個點。</p>
    `,
    cam: { target: [ST.elastic + 0.2, 0.1, 0], az: -3, el: 3, dist: 33 }, lit: 'edemand', look: {}, scene: 'elastic',
    fig: "沿著需求的收益",
  },
  {
    kicker: '4.2', title: "自然獨占", sub: "一家廠商成本最低，以及如何管制它",
    body: `
      <p class="lede">在<b>自然獨占</b>中，單一廠商的長期規模經濟涵蓋整個市場需求的範圍：在需求與數量軸相交處，平均總成本仍在下降，所以一家廠商供應市場，比兩家或更多家更便宜。</p>
      <p>自來水、配電與天然氣管線是典型的例子：網路是龐大的固定成本，而每多一位客戶的成本很低。對假想的自來水公司，MC = ${usd(M.NAT.c)}，ATC = ${M.NAT.F}/<i>Q</i> + ${M.NAT.c}。一家廠商生產 ${g(NF.Q)} 時，ATC 為 ${usd(NF.ATC)}；兩家廠商各生產 ${g(NF.Q / 2)} 時，ATC 會是 ${usd(M.NTWO)}。</p>
      ${natTable}
      <p>圖中走訪三種價格：</p>
      <ul>
        <li><b>不管制</b>：MR = MC 在 ${g(NU.Q)}，價格在需求上為 ${usd(NU.P)}：每天利潤 ${k(NU.profit)}，並有無謂損失。</li>
        <li><b>合理報酬價格</b>，<i>P</i> = ATC：${usd(NF.P)}，數量 ${g(NF.Q)}。經濟利潤為零（正常報酬），產出較多，價格較低，但仍是 <i>P</i> &gt; MC。</li>
        <li><b>社會最適價格</b>，<i>P</i> = MC：${usd(NO.P)}，數量 ${g(NO.Q)}。配置有效率，但那裡的 ATC 是 ${usd(NO.ATC)}，高於價格：虧損 ${k(-NO.profit)}。除非政府支付<b>補貼</b>來彌補，否則廠商會退出。</li>
      </ul>
      <p>因為只要 ATC 在下降，MC 就在 ATC 之下，所以對自然獨占而言，以 MC 訂價總是意味著虧損。管制者通常選擇合理報酬。</p>
    `,
    cam: { target: [ST.natural + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'nreg', look: {}, scene: 'natural',
    fig: "三種管制價格",
  },
  {
    kicker: '4.3', title: "差別訂價", sub: "同一種財貨的不同價格",
    body: `
      <p class="lede"><b>差別訂價</b>是對不同的買方，就同一種財貨收取不同的價格，且原因與成本無關。具有市場力量的廠商藉此攫取消費者剩餘來提高利潤。</p>
      <p>只有在三個條件下才行得通：</p>
      <ul>
        <li>廠商有<b>市場力量</b>：向下傾斜的需求曲線。價格接受者無法向任何人收取高於市場價格的價錢。</li>
        <li>它能<b>辨識並區隔</b>支付意願（彈性）不同的買方：依年齡、依預訂時間、依購買量。</li>
        <li>它能<b>防止轉售</b>。如果買得便宜的人可以轉賣給付高價的人，每個人就都會以低價購買。</li>
      </ul>
      <p>例子：學生票與長者票、隨著班機接近而上漲的機票、折價券，以及數量折扣。無法轉售的服務最容易這樣訂價。需求彈性較大的買方群體，得到較低的價格。</p>
      <p>圖中，單一價格的獨占者對所有人收取 ${usd(M.PM)}。紅色的階梯以對每一群買方各自的價格取代它，每個價格都是那一群買方願意付的最高價。每一階都增加了單一價格時留給買方作為消費者剩餘的收益，而 ${M.QM} 千劑之後的階梯，則賣給了被單一價格擋在門外的買方。</p>
    `,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'stairs', look: {}, scene: 'pd',
    fig: "每位買方一個價格",
  },
  {
    kicker: '4.3', title: "完全差別訂價", sub: "每一單位都以買方的最高價格出售",
    body: `
      <p class="lede"><b>完全差別訂價</b>的獨占者，對每位買方都恰好收取他們願意付的最高價。它在價格等於邊際成本處生產，就像競爭市場一樣，但拿走了所有的剩餘。</p>
      <p>多賣一單位不再意味著要降低其他單位的價格，所以每個新單位的價格就是它的邊際收益：<b>MR 曲線就是需求曲線</b>。廠商在需求與 MC 相交處令 MR = MC：${M.QC} 千劑，也就是競爭的數量，最後一劑以 ${usd(M.PC)} 售出。</p>
      ${pdTable}
      <ul>
        <li><b>消費者剩餘為零</b>：每位買方都付出他們全部的支付意願。</li>
        <li><b>無謂損失為零</b>：每一劑價值超過成本的藥都被生產。結果在配置上是有效率的。</li>
        <li>邊際成本之上的所有剩餘，${k(M.TS)}，都歸廠商：它的利潤從 ${k(M.PROFIT)} 上升到 ${k(M.PROFIT_PD)}。</li>
      </ul>
      <p>有效率不等於公平：市場生產了效率的數量，但買方沒有留下任何好處。真實的廠商只能接近完全差別訂價，做法是把買方分成幾個群體。</p>
    `,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'pdend', look: {}, scene: 'pd',
    fig: "MR 就是需求曲線",
  },
  {
    kicker: '4.4', title: "壟斷性競爭", sub: "許多廠商，差異化的產品",
    body: `
      <p class="lede">在<b>壟斷性競爭</b>中，許多廠商銷售<b>差異化的產品</b>，進入與退出都很容易。餐廳、美髮沙龍、服飾品牌與咖啡店都是例子。</p>
      <p>每家廠商的產品在品質、位置、風格或品牌形象上都有一點不同，所以每家對自己那個版本都有小小的獨占，並面對向下傾斜的需求曲線。近似替代品使這個需求相當有彈性。廠商競爭的不只是價格：<b>廣告</b>與品牌試圖讓產品看起來更不同，提高需求並使它更缺乏彈性。</p>
      <p>在短期，廠商可能賺得利潤、虧損，或零利潤。它令 MR = MC，並索取需求曲線上的價格，和獨占者完全一樣。假想的咖啡店，需求為 <i>P</i> = ${SR.A} − <i>Q</i>，每天賣出 ${g(SR.Q)} 百杯，價格 ${usd(SR.P)}；那裡的 ATC 是 ${usd(SR.ATC)}，所以它的利潤是 (${usd(SR.P)} − ${usd(SR.ATC)}) × ${g(SR.Q)} = 每天 $${g(SR.profit)} 百。</p>
      <p>接著是進入。利潤吸引新的店進到鎮上；每家都搶走這家店的一些顧客，它的需求向左移，直到利潤消失。反過來，如果需求降到 <i>P</i> = ${L.A} − <i>Q</i>，它每天會虧損 $${g(-L.profit)} 百；有些店會關門，倖存者的需求會向右移。圖中兩種情況都跑一遍。</p>
    `,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cdemand', look: {}, scene: 'mcomp',
    fig: "進入與退出使需求移動",
  },
  {
    kicker: '4.4', title: "長期", sub: "零利潤與過剩產能",
    body: `
      <p class="lede">自由進入與退出，使壟斷性競爭廠商的經濟利潤在<b>長期降為零</b>，此時它的需求曲線與 ATC 曲線<b>相切</b>。</p>
      <p>咖啡店最後的需求是 <i>P</i> = ${LR.A} − <i>Q</i>。MR = MC 在 ${LR.Q} 百杯（兩者都是 ${usd(LR.MC)}），價格是 ${usd(LR.P)}，而那裡的 ATC 也是 ${usd(LR.ATC)}：需求曲線剛好碰到 ATC，在其他每個數量上 ATC 都在需求之上。<i>P</i> = ATC：經濟利潤為零，正常報酬。</p>
      <p>但切點在 ATC <b>向下傾斜</b>的部分，所以仍有兩種無效率：</p>
      <ul>
        <li><b>過剩產能</b>：這家店生產 ${LR.Q} 百杯，而 ATC 最低點 ${usd(M.ATCMIN)} 是在 ${g(M.QMIN)} 百杯。它可以藉由生產更多來降低平均成本，所以它<b>沒有生產效率</b>。這個缺口，${g(M.QMIN - LR.Q)} 百杯，就是過剩產能（紅色）。</li>
        <li><b>價格高於邊際成本</b>：${usd(LR.P)} 對 ${usd(LR.MC)}，所以它<b>沒有配置效率</b>。</li>
      </ul>
      <p>對照完全競爭的長期：<i>P</i> = MC = 最低 ATC，兩者都有效率。過剩產能是多樣性的代價：許多略有不同的咖啡店，每一家都稍嫌太小。</p>
    `,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'excess', look: { lr: 1 }, scene: 'mcomp',
    fig: "相切與過剩產能",
  },
  {
    kicker: '4.5', title: "寡占", sub: "少數相互依賴的廠商，以及卡特爾",
    body: `
      <p class="lede"><b>寡占</b>是少數廠商處於高進入障礙之後的市場，它們的選擇<b>相互依賴</b>：每家廠商的最佳價格或產量，取決於競爭對手的行動。只有兩家廠商的市場是<b>雙占</b>。</p>
      <p>商用噴射客機製造商、無線電信業者與軟性飲料都是寡占。它們的產品可以相同（鋼鐵、石油），也可以有差異（汽車）。</p>
      <p>這些廠商有<b>勾結</b>的誘因：同意限制產量並提高價格，像單一獨占者那樣一起行動。正式的協議是<b>卡特爾</b>；為會員設定石油產量配額的 OPEC 是最有名的一個。在美國，就價格或產量勾結，依反托拉斯法是非法的。</p>
      <p>在假想的雙占中，兩家廠商銷售石油，MC = ATC = ${usd(M.OL.c)}。作為卡特爾，它們像獨占者那樣行動：MR = MC 在 ${M.CARTEL.Q} 千桶，各 ${M.OL.collude}，價格 ${usd(M.CARTEL.P)}。但每家廠商偷偷多生產都有好處。如果 A 生產 ${M.OL.cheat}，價格降到 ${usd(OS[1].P)}；如果兩家都這樣，則降到 ${usd(OS[2].P)}。</p>
      <p>所以卡特爾容易瓦解，而寡占的結果落在獨占與競爭之間（藍色）：<b>價格比完全競爭高、產量比完全競爭低</b>（這裡是 ${usd(M.COMP.P)} 與 ${M.COMP.Q}），但價格通常比獨占者所索取的低。接下來幾頁用賽局理論解釋這種瓦解。</p>
    `,
    cam: { target: [ST.olig + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'opoint', look: {}, scene: 'olig',
    fig: "介於獨占與競爭之間",
  },
  {
    kicker: '4.5', title: "賽局", sub: "報酬矩陣、優勢策略與納許均衡",
    body: `
      <p class="lede"><b>賽局</b>是每位參與者的報酬同時取決於自己的選擇與其他人的選擇的情況。寡占廠商就是賽局中的參與者。</p>
      <p><b>策略</b>是一套完整的行動計畫。賽局的<b>標準式</b>是<b>報酬矩陣</b>：一位參與者的每個策略各占一列，另一位的每個策略各占一欄，每個格子裡是雙方的報酬，列參與者的在前。雙占的報酬矩陣，以每天千美元的利潤計，來自上一頁的價格：</p>
      ${gameTable}
      <p>要求解，一次考慮一位參與者，並把另一位的選擇固定。如果 B 勾結，A 勾結賺 ${P[0][0][0]}，欺騙賺 ${P[1][0][0]}：選擇欺騙。如果 B 欺騙，A 賺 ${P[0][1][0]} 或 ${P[1][1][0]}：還是欺騙。<i>無論 B 怎麼做</i>，欺騙對 A 都比較好：這就是<b>優勢策略</b>。這個賽局是對稱的，所以欺騙也是 B 的優勢策略。圖中用標記標出每個最適反應：A 為紅色，B 為藍色。</p>
      <p><b>納許均衡</b>是一組選擇，在其中，給定其他人的選擇，沒有任何參與者能只靠改變自己的選擇來提高自己的報酬。找法是標出每個最適反應：兩位參與者的報酬都被標出的格子，就是納許均衡。這裡是（欺騙，欺騙），${pay(1, 1)}。當兩位參與者都有優勢策略時，雙方採用優勢策略就是納許均衡；但即使參與者沒有優勢策略，賽局也可能有納許均衡。</p>
      <p>AP 考試只用兩位參與者、各有兩個策略、同時選擇的賽局。</p>
    `,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: -3, el: 4, dist: 30 }, lit: 'gbest', look: {}, scene: 'game',
    fig: "報酬矩陣",
  },
  {
    kicker: '4.5', title: "囚徒困境", sub: "卡特爾為什麼會瓦解",
    body: `
      <p class="lede">在<b>囚徒困境</b>中，每位參與者的優勢策略導致的結果，對雙方而言都比他們合作時更差。</p>
      <p>這個名稱來自兩名分開受訊問的嫌犯。每人若認罪都可以得到較輕的刑期；無論對方怎麼做，認罪都比較好；所以兩人都認罪，而且兩人服刑的時間都比雙方都保持沉默時更長。</p>
      <p>雙占就是同一個賽局。如果雙方都勾結，各賺 ${P[0][0][0]}。但欺騙是優勢策略，所以雙方都欺騙，各賺 ${P[1][1][0]}。每位參與者在給定對方的情況下都做了它能做的最好選擇，結果兩者都變得更糟：納許均衡（圖中升起的那一格）不是合作的結果。</p>
      <p>他們為什麼不能直接同意？因為在（勾結，勾結）時，每一方都有違約的誘因：單獨欺騙賺 ${P[1][0][0]}，多於 ${P[0][0][0]}。當違約有利可圖時，勾結的承諾是不可信的，而且卡特爾協議無法在法院強制執行。這就是為什麼寡占廠商難以達成獨占的結果，也是為什麼寡占的價格通常低於獨占價格，但高於競爭價格。</p>
      <p>同樣的邏輯也出現在市場之外：兩家公司都打廣告、卻沒有一家增加顧客的廣告戰、軍備競賽，或是過度捕撈共用的湖。</p>
    `,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: 6, el: 6, dist: 29 }, lit: 'gnash', look: { nash: 1 }, scene: 'game',
    fig: "雙方都欺騙，雙方都輸",
  },
  {
    kicker: '4.5', title: "改變誘因", sub: "要多大的報酬才能改變優勢策略",
    body: `
      <p class="lede">當報酬改變得夠多時，優勢策略就會改變。所需的誘因，是它必須在<i>每一</i>欄中填補的缺口大小。</p>
      <p>假設雙占的廠商可以對任何被抓到欺騙的成員處以罰款（或欺騙者預期之後會受到懲罰）。罰款 <i>x</i> 使每家廠商欺騙的報酬都減少 <i>x</i>，而勾結的報酬不受影響。對 A 而言：</p>
      <ul>
        <li>如果 B 勾結，欺騙比勾結多 ${P[1][0][0]} − ${P[0][0][0]} = ${N0}。一旦 <i>x</i> &gt; ${N0}，勾結就是 A 較好的反應。</li>
        <li>如果 B 欺騙，欺騙比勾結多 ${P[1][1][0]} − ${P[0][1][0]} = ${N1}。一旦 <i>x</i> &gt; ${N1}，勾結就比較好。</li>
      </ul>
      <p>要讓勾結成為 A 的<b>優勢</b>策略，它必須在兩欄中都勝出：罰款必須超過較大的缺口，$${g(M.FINE.need)} 千。圖中把罰款提高到 $${M.FINE.max} 千再降回來。在 ${N1} 與 ${N0} 之間，兩家廠商都沒有優勢策略（各自做與對方相反的事最好），並且有兩個納許均衡。高於 ${N0} 時，勾結對雙方都是優勢策略，（勾結，勾結）成為唯一的納許均衡。</p>
      <p>在考試中，「能改變優勢策略的最小罰款（或獎金）是多少」就是這個計算：針對另一位參與者的每個選擇，找出誘因必須填補的缺口，然後取較大者。勾結的獎金以同樣的方式運作，只是加到勾結的報酬上。</p>
    `,
    cam: { target: [ST.change + 0.4, 0, 0], az: -3, el: 4, dist: 32 }, lit: 'fine', look: {}, scene: 'change',
    fig: "對欺騙的罰款",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wel = s => M.welAt(M.clk(s, 'welfare'));
const mono = s => M.monoAt(M.clk(s, 'mono')).q;
const nat = s => M.natAt(M.clk(s, 'natural'));
const comp = s => M.mcAt(M.clk(s, 'mcomp'));
const fine = s => M.fineAt(M.clk(s, 'change'));
const gfacts = () => [[`A 勾結，B 勾結`, pay(0, 0)], ["A 勾結，B 欺騙", pay(0, 1)], ["A 欺騙，B 勾結", pay(1, 0)], ["A 欺騙，B 欺騙", pay(1, 1)]];
export const PLATES = {
  wcurves: { text: `藥品市場。需求 P = ${M.D.a} − Q；邊際收益下降的速度是需求的兩倍；邊際成本 MC = ${M.COST.c} + Q。`, facts: () => [['competitive', `${M.QC} at ${usd(M.PC)}`], ['monopoly', `${M.QM} at ${usd(M.PM)}`]] },
  cs: { text: "消費者剩餘：買方對每一劑願意付的價格，減去實際付出的價格。價格上升時它縮小。", facts: s => { const w = wel(s); return [['price', usd(w.P)], ["消費者剩餘", k(w.Q * (M.D.a - w.P) / 2)]]; } },
  ps: { text: "生產者剩餘：價格減去每一劑的邊際成本。獨占者在這裡拿走一部分消費者剩餘。", facts: s => { const w = wel(s); return [["生產者剩餘", k((w.P - M.COST.c) * w.Q - M.COST.k * w.Q * w.Q / 2)]]; } },
  dwl: { text: "無謂損失：買方評價高於邊際成本、但獨占者不生產的劑量。沒有人得到的剩餘。", facts: () => [["在獨占產量時", k(M.DWL)], ["沒有生產的單位", `${M.QC - M.QM} thousand`]] },
  wpoint: { text: "市場結果：競爭在 P = MC 處（灰色），獨占在 MR = MC 處，價格在需求上（紅色）。", facts: s => { const w = wel(s); return [['Q', g(w.Q)], ['P', usd(w.P)], ['MC', usd(M.mc(w.Q))]]; } },
  markets: { text: "四種市場結構，從許多價格接受者廠商到單一廠商。", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  firms: { text: "每個市場中的廠商：許多相同的小廠商、許多各有自己品種的廠商、少數大廠商、一家。", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  barriers: { text: "進入障礙：高昂的固定成本或創業成本、法律障礙（專利、執照）、獨家控制關鍵資源。它們讓利潤得以持續。", facts: () => M.KINDS.map(K => [K.name, K.barrier]) },
  entrant: { text: "一位被利潤吸引的潛在進入者。進得去的地方，進入會在長期把利潤競爭到零。", facts: s => { const K = M.KINDS[M.specAt(M.clk(s, 'spectrum')).k]; return [['trying', K.name], ["進得去", K.enters ? 'yes' : 'no']]; } },
  mrcurves: { text: `需求 P = ${M.D.a} − Q 與邊際收益 MR = ${M.D.a} − 2Q：截距相同，斜率是兩倍。`, facts: () => [["MR = 0 在", `Q = ${M.QU}`], ["需求與 Q 軸相交於", `${M.D.a / M.D.b}`]] },
  revenue: { text: "已賣出單位的總收益：價格 × 數量。", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['Q', q], ['TR', k(M.tr(q))]]; } },
  gain: { text: "多賣一單位所得：它的價格。", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["新單位的售價", usd(M.step(q).gain)]]; } },
  loss: { text: "多賣一單位所失：對已賣出的每一單位降價。", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["已賣出的單位", q], ['lost', usd(M.step(q).loss)]]; } },
  mrdot: { text: "邊際收益：所得減所失。畫在單位的中間位置時，它落在 MR 線上。", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6), st = M.step(q); return [['MR', `${st.gain} − ${st.loss} = ${st.mr}`]]; } },
  dmr: { text: "獨占者面對的需求，即整個市場的需求，以及其下的邊際收益。", facts: () => [['demand', `P = ${M.D.a} − Q`], ['MR', `${M.D.a} − 2Q`]] },
  costs: { text: `邊際成本 MC = ${M.COST.c} + Q 在平均總成本的最低點與它相交。固定成本每月 $${M.COST.F} 千。`, facts: () => [[`Q = ${M.QM} 時的 ATC`, usd(M.ATCM)], [`Q = ${M.QM} 時的 MC`, usd(M.MCM)]] },
  tryq: { text: "試一個產量。MR 高於 MC：多一單位增加利潤。低於：少一單位增加利潤。紅色缺口在 MR = MC 處閉合。", facts: s => { const q = mono(s); return [['Q', g(q)], ['MR', usd(M.mr(q))], ['MC', usd(M.mc(q))]]; } },
  mpoint: { text: "獨占者的選擇：MR = MC 的數量，以及正上方需求曲線上的價格。", facts: () => [['Q', `${M.QM} thousand`], ['P', usd(M.PM)], ['MC', usd(M.MCM)]] },
  profit: { text: "利潤：(P − ATC) × Q。進入障礙讓它能在長期持續。", facts: () => [["P − ATC", usd(M.PM - M.ATCM)], ["× Q", M.QM], ['profit', k(M.PROFIT)]] },
  edemand: { text: "需求在中點之上有彈性（紅色），在中點為單一彈性，在其下缺乏彈性。MR 只在有彈性的範圍內為正。", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['Q', g(Q)], ['|Ed|', M.elast(Q).toFixed(2)], ['MR', usd(M.mr(Q))]]; } },
  trcurve: { text: "總收益 P × Q。需求有彈性時上升，缺乏彈性後下降。", facts: () => [['highest', `${k(M.TRMAX)}，Q = ${M.QU} 時`]] },
  ewalk: { text: "沿著需求往下走的一點，以及該價格下的總收益。", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['P', usd(M.pd(Q))], ['TR', k(M.tr(Q))]]; } },
  emono: { text: "獨占者的銷售位置：在有彈性的範圍內，因為那裡 MR = MC > 0。", facts: () => [['Q', M.QM], ['|Ed|', g(M.elast(M.QM))]] },
  ncurves: { text: `自來水市場：需求 P = ${M.NAT.a} − Q 與它的邊際收益。`, facts: () => [["MR = MC 在", `Q = ${g(NU.Q)}`]] },
  ncosts: { text: `ATC = ${M.NAT.F}/Q + ${M.NAT.c} 在整條需求上都下降：單一廠商在整個市場上的規模經濟。MC 持平於 ${usd(M.NAT.c)}。`, facts: () => [["一家廠商，Q = " + g(NF.Q), usd(NF.ATC)], ["兩家廠商，" + g(NF.Q / 2) + ' each', usd(M.NTWO)]] },
  nreg: { text: "所索取的價格：不管制（MR = MC）、合理報酬（P = ATC）、社會最適價格（P = MC）。", facts: s => { const n = nat(s); return [['now', M.NSTOPS[n.k].name], ['Q', g(n.Q)], ['P', usd(n.P)]]; } },
  npl: { text: "利潤或虧損，(P − ATC) × Q。在 P = MC 時，公用事業虧損，需要補貼才能維持營運。", facts: () => M.NSTOPS.map(s => [s.name, k(s.profit).replace('$-', '−$')]) },
  pcurves: { text: "藥品市場：需求、邊際成本，以及（灰色）單一價格獨占者面對的 MR。", facts: () => [["單一價格", `${M.QM} at ${usd(M.PM)}`]] },
  oneprice: { text: `對所有人單一價格：買方保有消費者剩餘（藍色）；超過 ${M.QM} 千劑的部分是無謂損失（灰色）。`, facts: () => [["消費者剩餘", k(M.CS_M)], ["無謂損失", k(M.DWL)]] },
  stairs: { text: "對每一群買方各訂他們願意付的最高價格。每一階都是廠商拿走的收益。", facts: s => { const n = M.pdAt(M.clk(s, 'pd')).n; return [["已訂價的單位", `${g(n)} thousand`]]; } },
  pdend: { text: "完全差別訂價在需求與 MC 相交處結束：競爭的數量，沒有消費者剩餘，沒有無謂損失。", facts: () => [['Q', `${M.QC} thousand`], ["最後價格", usd(M.PC)], ['profit', k(M.PROFIT_PD)]] },
  ccosts: { text: `咖啡店的成本：MC = ${M.MC4.c} + ${g(2 * M.MC4.k)}Q，以及在 Q = ${g(M.QMIN)} 時最低的 ATC。`, facts: () => [["最低 ATC", usd(M.ATCMIN)], ["在 Q", g(M.QMIN)]] },
  cdemand: { text: "這家店自己的需求。進入使它向左移；退出使它向右移；它最後停在與 ATC 相切處。", facts: s => [['demand', `P = ${g(comp(s).A)} − Q`]] },
  cpoint: { text: "這家店的產量（MR = MC）與價格（在它的需求上）。", facts: s => { const f = comp(s); return [['Q', g(f.Q)], ['P', usd(f.P)], ['ATC', usd(f.ATC)]]; } },
  cprofit: { text: "利潤（藍色）或虧損（紅色）：(P − ATC) × Q。兩者都會啟動進入或退出。", facts: s => { const f = comp(s); return [['profit', `每天 $${g(f.profit)} 百`]]; } },
  excess: { text: "過剩產能：長期產量，低於 ATC 最低時的產量。", facts: () => [["長期 Q", g(M.LR.Q)], ["最低 ATC 的 Q", g(M.QMIN)], ["過剩產能", g(M.QMIN - M.LR.Q)]] },
  ocurves: { text: `雙占者石油的市場需求，P = ${M.OL.a} − Q，MC = ATC = ${usd(M.OL.c)}。灰色的 MR：卡特爾的，像單一獨占者那樣行動。`, facts: () => [['cartel', `${M.CARTEL.Q} at ${usd(M.CARTEL.P)}`], ['competitive', `${M.COMP.Q} at ${usd(M.COMP.P)}`]] },
  orange: { text: "寡占結果的落點：價格高於競爭水準，通常低於獨占水準。", facts: () => [["獨占（卡特爾）價格", usd(M.CARTEL.P)], ["競爭價格", usd(M.COMP.P)]] },
  opoint: { text: "價格，由兩家廠商的合計產量決定。", facts: s => OS.map(o => [o.name, `${o.Q} at ${usd(o.P)}`]) },
  oshares: { text: `每家廠商的產量：遵守協議為 ${M.OL.collude}，欺騙為 ${M.OL.cheat}（紅色）。`, facts: s => { const o = OS[M.olAt(M.clk(s, 'olig')).k]; return [['A', o.a ? 'cheats' : 'colludes'], ['B', o.b ? 'cheats' : 'colludes']]; } },
  gcells: { text: "報酬矩陣：每一組選擇的利潤，單位為千美元/天，廠商 A 的在前。", facts: gfacts },
  gnash: { text: "納許均衡：雙方都欺騙。任何一方單獨改變都無法獲益，但雙方勾結的話都會更好。", facts: () => [["各自賺", k(P[1][1][0])], ["勾結會得到", k(P[0][0][0])]] },
  gbest: { text: "最適反應：紅色是對 B 的每個選擇 A 的最佳選擇；藍色是對 A 的每個選擇 B 的最佳選擇。每次都是欺騙勝出：優勢策略。", facts: () => [["A 的優勢策略", M.ACTS[M.bestA(0)]], ["B 的優勢策略", M.ACTS[M.bestB(0)]]] },
  gfocus: { text: "另一家廠商的選擇，在一家廠商比較自己的兩種報酬時保持固定。", facts: () => [] },
  ccells: { text: "同一個矩陣，但每家廠商欺騙的報酬都扣掉一筆罰款。", facts: s => { const x = fine(s); return [0, 1].flatMap(a => [0, 1].map(b => [`A ${M.ACTS[a]}，B ${M.ACTS[b]}`, M.payoff(a, b, x).map(v => g(v)).join(', ')])); } },
  cnash: { text: "升起的格子是所示罰款下的納許均衡。", facts: s => [['equilibria', M.nash(fine(s)).map(([a, b]) => `(${M.ACTS[a]}, ${M.ACTS[b]})`).join(', ')]] },
  cbest: { text: "有罰款時，每家廠商對另一方每個選擇的最適反應。", facts: s => { const x = fine(s); return [["B 勾結時的 A", M.ACTS[M.bestA(0, x)]], ["B 欺騙時的 A", M.ACTS[M.bestA(1, x)]]]; } },
  fine: { text: `對欺騙者的罰款。高於 $${N1} 千時，另一方欺騙的話，勾結是較好的反應；高於 $${N0} 千時，無論如何勾結都較好：優勢策略。`, facts: s => [['fine', k(fine(s))], ['needed', `超過 ${k(M.FINE.need)}`]] },
};

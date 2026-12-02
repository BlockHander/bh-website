// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economies, baskets and people are hypothetical (the text says
// so). Real-world facts were checked against BEA, BLS and NBER (sources in the chapter's report).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const d1 = v => v.toFixed(1);
const sgn = (v, n = 0) => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(n);
const E = M.EX, P = M.PEOPLE, B4 = M.BEFORE, A4 = M.AFTER, L = M.LOAN;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const basketTable = tbl(['item', "第 1 年", "第 2 年", "第 3 年"], [...M.BASKET.map(b => [b[0], ...b[1].map(v => `$${$n(v)}`)]), ["<b>成本</b>", ...M.COST.map(v => `<b>$${$n(v)}</b>`)], ['CPI', ...M.CPI.map(v => v.toFixed(0))]]);
const gdpTable = tbl(['year', "名目 GDP", 'deflator', "實質 GDP"], M.YEARS.map((y, i) => [y, d1(M.NOM[i]), M.DEFL[i], M.REAL[i]]));
const G4 = M.growth(M.NOM, 3), R4 = M.growth(M.REAL, 3);
const PCAP = M.REAL.map((r, i) => 1000 * r / M.POPN[i]);    // real GDP per person, dollars ($ billions ÷ millions × 1000)
const gapAtTrough = M.gapPct(M.TROUGH.t), uAtTrough = M.ucyc(M.TROUGH.t), gapAtPeak = M.gapPct(M.PEAK.t), uAtPeak = M.ucyc(M.PEAK.t);

export const PAGES = [
  {
    kicker: "第2章", title: "經濟指標與景氣循環", sub: "衡量一個經濟體",
    body: `
      <p class="lede">要調控一個經濟體,首先要能衡量它:生產了多少、有多少人想工作卻找不到工作,以及物價上漲得多快。</p>
      <p>這張圖是<b>循環流動圖</b>。家計單位擁有生產要素,並把要素的服務賣給廠商;廠商用它們生產財貨與服務,再賣回給家計單位。貨幣(紅色)朝一個方向循環;財貨、服務與生產要素(藍色)朝另一個方向循環。</p>
      <p>花在最終財上的每一塊錢,都是某家廠商的收入;而每一塊收入,又會以薪資、租金、利息或利潤的形式,成為某人的所得。所以總支出、總所得與總產出的價值,是同一個數字的三種看法,也就是<b>國內生產毛額</b>(GDP)。</p>
      <p>本章衡量產出(<b>GDP</b>,包括名目與實質)、勞動市場(<b>失業率</b>)與物價(<b>消費者物價指數</b>與通貨膨脹),接著追蹤這三者如何隨<b>景氣循環</b>變動。在 AP 考試中,這個單元占選擇題的 12–17%。</p>
    `,
    cam: { target: [ST.flow, 0, -1.2], az: -10, el: 48, dist: 46 }, lit: 'money', look: {}, scene: 'flow',
    fig: "循環流量圖",
  },
  {
    kicker: '2.1', title: "循環流量圖", sub: "家計單位、廠商、政府與國外部門",
    body: `
      <p class="lede">循環流動模型說明在一個經濟體中,誰付錢給誰,又是為了換取什麼。</p>
      <p>這裡有兩個市場。在<b>產品市場</b>中,家計單位向廠商購買財貨與服務。在<b>要素市場</b>(資源市場)中,廠商向家計單位購買勞動、土地、資本與企業家精神的服務,並支付薪資、租金、利息與利潤。貨幣的流向與它所支付的財貨和生產要素相反。</p>
      <p><b>政府</b>也加入這個循環:它徵收<b>租稅</b>,在產品市場購買財貨與服務(<i>G</i>),並把社會安全給付、失業給付等<b>移轉性支付</b>付給家計單位。移轉性支付是家計單位的所得,卻沒有購買任何產出,所以不屬於 <i>G</i>,也不計入 GDP。</p>
      <p><b>國外部門</b>購買我們的<b>出口</b>(<i>X</i>),並把<b>進口</b>(<i>M</i>)賣給我們。外國人花在本地生產財貨上的支出,是注入循環的部分;我們花在國外生產財貨上的支出,則是從循環中漏出。儲蓄(透過金融部門)也是一種漏損;投資支出則是一種注入。</p>
      <p>在一個假設的經濟體中,家計單位支出 $${E.C} 十億,廠商投資 $${E.I} 十億,政府購買 $${E.G} 十億,外國人購買 $${E.X} 十億的出口品,而這個經濟體進口 $${E.M} 十億。它的 GDP 是 ${E.C} + ${E.I} + ${E.G} + (${E.X} − ${E.M}) = $${M.GDP} 十億。</p>
    `,
    cam: { target: [ST.flow, 0, -2.4], az: -8, el: 54, dist: 52 }, lit: 'gov', look: { sectors: 1 }, scene: 'flow',
    fig: "政府與國外部門加入",
  },
  {
    kicker: '2.1', title: "GDP 的三種算法", sub: "支出、所得與附加價值",
    body: `
      <p class="lede"><b>國內生產毛額</b>是指在一定期間內,一國境內生產的所有<b>最終</b>財貨與服務的市場價值。</p>
      <p><b>最終</b>是指由最後的使用者購買。農夫以 $${M.CHAIN[0][2]} 賣出小麥,磨坊把它做成麵粉並以 $${M.CHAIN[1][2]} 賣出,麵包師傅再把麵粉做成麵包,以 $${M.CHAIN[2][2]} 賣出。把三筆銷售加起來($${M.ALL_SALES}),就會把小麥重複計算三次。小麥與麵粉是<b>中間財</b>,已在製作麵包時用掉。</p>
      <p>只計算每家廠商的<b>附加價值</b>,也就是銷售額減去向其他廠商購買的部分:${M.VA.join(' + ')} = $${M.CHAIN[2][2]},剛好等於最終財的價格。這就是<b>附加價值法</b>(生產法)。</p>
      <p><b>支出法</b>把花在最終財貨與服務上的支出加總:<b>GDP = <i>C</i> + <i>I</i> + <i>G</i> + <i>X<sub>n</sub></i></b>,也就是消費,加上民間毛投資(新資本、新住宅與存貨增加),加上政府購買,再加上淨出口(出口 − 進口)。</p>
      <p><b>所得法</b>把這些支出付出去的部分加總:薪資、租金、利息與利潤,再加上折舊與生產稅。對這個假設的經濟體而言,兩種算法都得到 $${M.GDP} 十億。在美國,經濟分析局(BEA)每季估算 GDP。</p>
    `,
    cam: { target: [ST.three - 0.6, 0.4, 0], az: -4, el: 6, dist: 55 }, lit: 'vastack', look: {}, scene: 'three',
    fig: "附加價值、支出與所得",
  },
  {
    kicker: '2.2', title: "GDP 遺漏了什麼", sub: "以及它無法告訴你的事",
    body: `
      <p class="lede">GDP 只計算在市場上出售的新的最終財貨與服務。許多交易通不過其中某一項檢驗。</p>
      <ul>
        <li><b>中間財</b>:已包含在最終財的價格中。</li>
        <li><b>二手財</b>:在生產的那一年就已計入。(經銷商轉售的服務是新的,會計入。)</li>
        <li><b>金融交易</b>:買賣股票或債券只是以一種資產換另一種資產,沒有生產任何東西。(經紀人的手續費會計入。)</li>
        <li><b>移轉性支付</b>:社會安全給付、失業給付、福利補助。所得只是換了手,並沒有購買任何東西。</li>
        <li><b>非市場生產</b>:在家無償進行的烹飪、打掃與照顧小孩。</li>
        <li><b>地下經濟</b>:未申報與非法的工作是真實的產出,但 GDP 沒有計入。</li>
        <li><b>進口</b>:購買時它們被算在 <i>C</i>、<i>I</i> 或 <i>G</i> 中,又在 <i>M</i> 中被減掉,所以國外的產出絕不會計入我們的 GDP。</li>
      </ul>
      <p>GDP 衡量的是產出,不是福祉。它忽略休閒、環境品質,以及產出如何分配。人口增加也會使 GDP 變大,所以要比較生活水準,經濟學家使用<b>人均實質 GDP</b>:實質 GDP 除以人口。</p>
    `,
    cam: { target: [ST.limits - 2.4, -1.0, 0], az: -8, el: 10, dist: 44 }, lit: 'bin', look: {}, scene: 'limits',
    fig: "計入,或不計入",
  },
  {
    kicker: '2.3', title: "誰算是失業者", sub: "勞動力與失業率",
    body: `
      <p class="lede">只有同時符合三個條件才算<b>失業</b>:沒有工作、隨時可以工作,而且過去四週內曾積極找工作(或是暫時被解僱,正等待被召回)。</p>
      <p>勞動統計局(BLS)每個月透過約 60,000 戶家庭的現行人口調查來掌握這些資料。調查從 16 歲以上的非機構平民人口出發(不含軍人、受監禁者與安養機構的住民),並把每位成年人分入三組之一:</p>
      <ul><li><b>就業</b>:在調查週內做過任何有酬工作(哪怕只有一小時,所以兼職者也算),或有工作但暫時缺勤;</li>
      <li><b>失業</b>:如上所述;</li><li><b>非勞動力</b>:其他所有人,例如全職學生、退休者與在家照顧家人的人。</li></ul>
      <p><b>勞動力</b>是就業者加失業者。在一個假設的國家裡有 ${P.pop * P.per} 百萬名成年人(每個人像代表 ${P.per} 百萬人),其中 ${P.emp * P.per} 百萬人就業,${P.unemp * P.per} 百萬人失業:</p>
      <p>失業率 = 失業者 ÷ 勞動力 = ${P.unemp} ÷ ${B4.lf} = <b>${pc(B4.rate)}</b>;勞動力參與率 = 勞動力 ÷ 成年人口 = ${pc(B4.lfpr, 0)}。</p>
      <p>接著有 ${P.gaveUp * P.per} 百萬名失業者認為沒有工作機會而不再找工作。這些<b>灰心喪志的工作者</b>離開勞動力,所以失業率<i>下降</i>到 ${P.unemp - P.gaveUp} ÷ ${A4.lf} = ${pc(A4.rate)},雖然沒有任何人找到工作。官方失業率(BLS 的 U-3)也把想做全職工作的<b>不完全就業</b>兼職者算成就業;範圍更廣的 U-6 則把他們,連同灰心喪志者與其他邊緣依附的工作者,一併加回來。</p>
    `,
    cam: { target: [ST.labor, 0, -0.6], az: -4, el: 42, dist: 46 }, lit: 'unemployed', look: {}, scene: 'labor',
    fig: "將成年人分類",
  },
  {
    kicker: '2.3', title: "失業的類型", sub: "摩擦性、結構性、循環性失業,與自然失業率",
    body: `
      <p class="lede">即使經濟狀況良好,也總會有一些失業;其餘的失業則隨景氣循環而起落。</p>
      <p><b>摩擦性失業</b>:人們在換工作之間,或剛進入勞動市場,正在尋找合適的工作。例如找第一份工作的畢業生,或為了找到更好的工作而離職的員工。</p>
      <p><b>結構性失業</b>:勞工的技能或所在地與現有工作不相符,常發生在科技或貿易改變某個產業之後。這種失業持續較久,解決辦法是再培訓或搬遷。</p>
      <p><b>循環性失業</b>:由衰退時總支出下降所造成。產出減少時,廠商需要的員工也變少。</p>
      <p><b>自然失業率</b>是摩擦性失業加上結構性失業:也就是循環性失業為零時的失業率。此時經濟處於<b>充分就業</b>,生產出潛在產出,即使失業率並不是零。在圖中的假設經濟體裡,自然失業率是 ${M.KIND.fric}% + ${M.KIND.struct}% = ${M.NATURAL.toFixed(1)}%。</p>
      <p>在衰退時,實際失業率會高於自然失業率(循環性失業為正)。在繁榮時,實際失業率會低於自然失業率:循環性失業為負,因為人們找到工作的速度比平常更快。自然失業率本身也會隨時間改變,受人口結構、失業保險等政策,以及勞工與工作的配對程度影響。</p>
    `,
    cam: { target: [ST.types - 1.0, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'cyclical', look: {}, scene: 'types',
    fig: "景氣循環中的失業",
  },
  {
    kicker: '2.4', title: "消費者物價指數", sub: "為固定的市場籃子定價",
    body: `
      <p class="lede"><b>物價指數</b>衡量某一年一籃固定的<b>市場籃</b>商品與服務的成本,相對於<b>基期</b>成本的大小。</p>
      <div class="eq">物價指數 = 本年度一籃商品的成本 ÷ 基期成本 × 100</div>
      <p>依定義,基期的指數為 100。以下是一個假設家庭每月的一籃商品,在三個年度的定價:</p>
      ${basketTable}
      <p>第 2 年的指數是 ${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}:這籃商品的成本比基期高出 ${pc(M.INFL[1], 0)}。第 3 年的指數是 ${M.CPI[2].toFixed(0)}。</p>
      <p><b>消費者物價指數</b>(CPI)由美國勞工統計局(BLS)每月發布,衡量都市消費者所購買的商品與服務的價格,這群人占美國人口的 90% 以上。其參考基期為 1982–84 = 100,籃內商品的權重來自家庭支出調查(自 2023 年起每年更新)。</p>
      <p><b>GDP 平減指數</b>(2.6)是另一種指數:它涵蓋 GDP 中的所有項目,包括投資與政府購買,但不含進口。</p>
    `,
    cam: { target: [ST.cpi - 1.4, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'year3', look: {}, scene: 'cpi',
    fig: "一籃商品,三個年度",
  },
  {
    kicker: '2.4', title: "通貨膨脹的衡量", sub: "通貨膨脹率、實質工資,以及 CPI 的偏誤",
    body: `
      <p class="lede"><b>通貨膨脹率</b>是物價指數從一期到下一期的變動百分比。</p>
      <div class="eq">通貨膨脹率 = (本年指數 − 去年指數) ÷ 去年指數 × 100</div>
      <p>從第 2 年到第 3 年:(${M.CPI[2].toFixed(0)} − ${M.CPI[1].toFixed(0)}) ÷ ${M.CPI[1].toFixed(0)} × 100 = ${pc(M.INFL[2], 2)}。不是 4%:變動量要除以前一年的指數,而不是基期的指數。<b>通貨緊縮</b>是物價水準下跌(負的通貨膨脹);<b>通貨膨脹減緩</b>(disinflation)是通貨膨脹放慢,但仍為正。</p>
      <p>物價指數能把<b>名目</b>金額轉換為<b>實質</b>金額(以基期購買力計的金額):實質值 = 名目值 ÷ 物價指數 × 100。一位員工第 1 年賺 $${$n(M.WAGE.y1)},第 3 年賺 $${$n(M.WAGE.y3)},加薪了 ${pc(M.WAGE.y3 / M.WAGE.y1 - 1)},但以第 1 年的幣值計算,第 3 年的薪水是 ${$n(M.WAGE.y3)} ÷ ${M.CPI[2].toFixed(0)} × 100 = $${$n(M.REAL_WAGE)}:這是<b>實質工資</b>下降。</p>
      <p>CPI 往往會<b>高估</b>生活費用的上漲:</p>
      <ul><li><b>替代偏誤</b>:固定的一籃商品忽略了人們會少買變貴的東西;</li>
      <li><b>品質變化</b>:價格上漲的一部分,可能買到的是更好的產品;</li>
      <li><b>新商品</b>:新產品要延後才會納入這一籃商品。</li></ul>
      <p>BLS 針對每一項都在改進,例如自 1999 年起採用的公式,允許在同一品項類別內替代(例如不同種類的蘋果之間)。</p>
    `,
    cam: { target: [ST.cpi + 0.4, 0.2, 0], az: 8, el: 8, dist: 32 }, lit: 'baseline', look: {}, scene: 'cpi',
    fig: "第 2 年到第 3 年",
  },
  {
    kicker: '2.5', title: "通貨膨脹的成本", sub: "誰得利,誰受損",
    body: `
      <p class="lede">人們預期到的通貨膨脹可以寫進合約;<b>未預期</b>的通貨膨脹則會把購買力從一些人轉移給另一些人。</p>
      <p><b>實質利率</b>是貸款在購買力上的收益:<b>實質利率 = 名目利率 − 通貨膨脹率</b>。銀行以 ${L.i}% 的名目利率貸出 $${$n(L.amt)},雙方都預期通貨膨脹率為 ${L.pe}%,因此實質利率為 ${M.EXP_REAL}%。</p>
      <p>如果實際的通貨膨脹率是 ${L.hi}%,實質利率就是 ${sgn(M.realRate(L.hi))}%:償還的 $${$n(L.amt * (1 + L.i / 100))} 只能買到相當於今日 $${$n(M.repaidReal(L.hi))} 的商品。<b>借款人獲利</b>,<b>貸款人受損</b>。如果通貨膨脹率是 ${L.lo}%,則貸款人獲利。圖中讓實際通貨膨脹率從 ${L.lo}% 變動到 ${L.hi}%。</p>
      <p>因此,未預期的通貨膨脹會<b>損害</b>貸款人、儲蓄者,以及領固定收入或固定工資的人,並<b>有利於</b>借款人和收入隨物價上漲的人。未預期的<b>通貨緊縮</b>則相反,會加重債務的實質負擔。社會安全給付和某些債券會與物價指數連動,以防範這種情況。</p>
      <p>即使是預期到的通貨膨脹也有成本:<b>菜單成本</b>(調整價格)、<b>皮鞋成本</b>(為了少持有現金而花費的精力),以及<b>計價單位成本</b>(貨幣成為較不可靠的衡量工具,使合約與稅制產生扭曲)。</p>
    `,
    cam: { target: [ST.costs - 1.4, 0.4, 0], az: -6, el: 6, dist: 46 }, lit: 'seesaw', look: {}, scene: 'costs',
    fig: "一筆貸款與通貨膨脹",
  },
  {
    kicker: '2.6', title: "實質與名目 GDP", sub: "扣除物價上漲的影響",
    body: `
      <p class="lede"><b>名目 GDP</b> 以產出當年的價格來計算產出的價值;<b>實質 GDP</b> 以基期的價格來計算,因此只有在產出改變時才會變動。</p>
      <p><b>GDP 平減指數</b>是連結兩者的物價指數:</p>
      <div class="eq">GDP 平減指數 = 名目 GDP ÷ 實質 GDP × 100 &emsp; 因此 &emsp; 實質 GDP = 名目 GDP ÷ 平減指數 × 100</div>
      <p>一個假設的經濟體,基期為 ${M.BASE + 1}(單位:十億美元):</p>
      ${gdpTable}
      <p>在基期,平減指數為 100,實質 GDP 等於名目 GDP。在基期之前,物價較低,所以實質 GDP <i>高於</i>名目 GDP;在基期之後,則低於名目 GDP。</p>
      <p>從第 3 年到第 4 年,名目 GDP 增加了 ${pc(G4)},但實質 GDP <i>下降</i>了 ${pc(-R4)}:增加的部分全是物價上漲。成長以實質值衡量:實質 GDP 成長率 = (本年 − 去年) ÷ 去年。第 4 年以平減指數計算的通貨膨脹率是 ${pc(M.DEFL[3] / M.DEFL[2] - 1)}。</p>
      <p>除以人口後,實質人均 GDP 在這五年間從每人 $${$n(PCAP[0])} 增加到 $${$n(PCAP[4])}。</p>
    `,
    cam: { target: [ST.real - 0.2, 0.2, 0], az: -5, el: 5, dist: 40 }, lit: 'realgdp', look: {}, scene: 'real',
    fig: "名目與實質 GDP",
  },
  {
    kicker: '2.7', title: "景氣循環", sub: "擴張、高峰、衰退、谷底",
    body: `
      <p class="lede">實質 GDP 不會平穩成長。它圍繞著長期趨勢上下起伏,這個趨勢就是<b>潛在產出</b>:經濟在充分就業時所生產的產出。</p>
      <p><b>景氣循環</b>有四個階段:</p>
      <ul><li><b>擴張</b>:實質 GDP 上升,失業率下降;</li>
      <li><b>高峰</b>:頂點,擴張在此結束;</li>
      <li><b>衰退</b>(收縮):實質 GDP 下降,失業率上升;</li>
      <li><b>谷底</b>:底部,復甦從此開始。</li></ul>
      <p>一個常見的經驗法則,是把實質 GDP 連續兩季下降稱為衰退。美國的官方認定日期則來自美國國家經濟研究局(NBER),它把衰退定義為「擴及整個經濟的經濟活動顯著下滑」,且持續超過幾個月,並且除了 GDP 之外,還會參考就業、所得與支出。它把 2007–09 年的衰退認定為從 2007 年 12 月到 2009 年 6 月(18 個月),把 COVID-19 衰退認定為從 2020 年 2 月到 4 月(兩個月)。</p>
      <p>在圖中的假設經濟體裡,潛在產出每年成長 ${M.CY.trend};實際產出圍繞著它起伏。衰退(陰影部分)比擴張短,就像第二次世界大戰以來的美國一樣。</p>
    `,
    cam: { target: [ST.cycle - 0.3, -0.4, 0], az: -5, el: 5, dist: 46 }, lit: 'actual', look: {}, scene: 'cycle',
    fig: "實質 GDP 與其趨勢",
  },
  {
    kicker: '2.7', title: "產出缺口與失業", sub: "低於潛在產出,高於潛在產出",
    body: `
      <p class="lede"><b>產出缺口</b>是實際實質 GDP 減去潛在產出。它的正負號告訴你經濟處於景氣循環的哪個位置。</p>
      <p><b>負缺口(衰退缺口)</b>:產出低於潛在產出,圖中為紅色。資源閒置:循環性失業為正,失業率高於自然失業率。在這裡的谷底,缺口為潛在產出的 −${pc(-gapAtTrough / 100)},失業率為 ${d1(uAtTrough)}%。</p>
      <p><b>正缺口(膨脹缺口)</b>:產出高於潛在產出,圖中為藍色。勞工與工廠被使用的強度超出能夠持續的程度;失業率低於自然失業率(這裡在高峰時為 ${d1(uAtPeak)}%,缺口為 +${pc(gapAtPeak / 100)}),物價傾向於上漲得更快。</p>
      <p>在充分就業時,缺口為零,失業率等於自然失業率。在圖中,每 1 個百分點的缺口會使失業率朝相反方向變動 ${1 / M.OKUN} 個百分點,這是一條粗略的經驗法則,稱為歐肯定律。</p>
      <p>在生產可能曲線上,存在衰退缺口的經濟體位於曲線<b>內側</b>:用現有的資源,它本可以生產更多的兩種商品。潛在產出的成長(來自更多資源或更好的技術)會使曲線向外移動(第 1 章)。</p>
    `,
    cam: { target: [ST.cycle - 0.3, -1.6, 0], az: 5, el: 5, dist: 42 }, lit: 'unemp', look: {}, scene: 'cycle',
    fig: "缺口與失業",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const flowU = s => M.U(s, 'flow');
const lab = s => { const u = M.U(s, 'labor'); return u > M.LAB.quit[1] && u < M.LAB.back[0] ? A4 : B4; };
const tyNow = s => M.tyT(M.U(s, 'types'));
const piNow = s => M.piAt(M.U(s, 'costs'));
const cyNow = s => M.cyT(M.U(s, 'cycle'));
const item = s => { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1); return M.ITEMS[k]; };
export const PLATES = {
  households: { text: "家計單位擁有生產要素(勞動、土地、資本、企業家精神)。他們在要素市場出售這些服務,並在產品市場花費所得。", facts: () => [["消費(C)", `$${E.C} billion`], ["收到的所得", `$${M.INC_SUM} billion`]] },
  firms: { text: "廠商在要素市場僱用生產要素,並在產品市場出售所生產的商品。他們的收入會以工資、地租、利息和利潤的形式支付出去。", facts: () => [["最終銷售的收入", `$${M.GDP} billion`]] },
  product: { text: "產品市場:將商品與服務賣給家庭、廠商(投資)、政府與外國人。", facts: () => [["C + I + G + Xn", `$${M.GDP} billion`]] },
  factor: { text: "要素(資源)市場:勞動賺取工資,土地賺取地租,資本賺取利息,企業家精神賺取利潤。", facts: () => M.INCOME.slice(0, 4).map(r => [r[1], `$${r[2]} billion`]) },
  money: { text: "貨幣流向,順時針:支出 → 廠商的收入 → 要素報酬 → 家庭的所得 → 再度支出。", facts: s => [["今年至今的支出", `$${$n(flowU(s) * M.GDP)} billion`], ["全年", `$${M.GDP} billion`]] },
  real: { text: "實質流向,方向相反:商品與服務從廠商流向家庭;勞動、土地與資本從家庭流向廠商。", facts: () => [["GDP,最終產出的價值", `$${M.GDP} billion`]] },
  gov: { text: "政府徵收稅收,購買商品與服務(G,屬於 GDP),並支付移轉性支出(不屬於 GDP:沒有買進任何東西)。", facts: () => [['G', `$${E.G} billion`], ['taxes', `$${M.TAX} billion`], ['transfers', `$${M.TRANSFER} billion`]] },
  world: { text: "世界其他地區:出口是外國人對我國產出的支出;進口是我國對他們產出的支出。", facts: () => [["出口 X", `$${E.X} billion`], ["進口 M", `$${E.M} billion`], ["淨出口", `$${M.XN} billion`]] },
  chain: { text: "每家廠商的售價:灰色是向前一階段購入的部分(中間財);紅色是它的附加價值。", facts: () => M.CHAIN.map((c, i) => [`${c[0]} (${c[1]})`, `售出 $${c[2]},增加 $${M.VA[i]}`]) },
  vastack: { text: "紅色板塊疊起來:每個階段的附加價值加總,等於最終財的價格。若把所有銷售額加總,小麥就會被算三次。", facts: () => [["附加價值", `${M.VA.join(' + ')} = $${M.CHAIN[2][2]}`], ["所有銷售額(重複計算)", `$${M.ALL_SALES}`]] },
  spend: { text: "支出法:GDP = C + I + G + (X − M)。", facts: () => [...M.SPEND.map(r => [`${r[0]} ${r[1]}`, `$${r[2]} billion`]), ['GDP', `$${M.GDP} billion`]] },
  income: { text: "所得法:支出所支付出去的部分,加上折舊與生產稅。", facts: () => [...M.INCOME.map(r => [r[1], `$${r[2]} billion`]), ['total', `$${M.INC_SUM} billion`]] },
  belt: { text: "這一年的交易,一筆一筆來看。只有當交易買的是今年在本國生產的新最終財或服務,GDP 才會計入。", facts: s => [['now', item(s)[0]], ['verdict', item(s)[1] ? 'counted' : "不計入"]] },
  bin: { text: "計入 GDP:以市場價格計算的新最終財與服務,不論買家是誰:家庭(C)、廠商(I)、政府(G)、外國人(X)。", facts: () => M.ITEMS.filter(i => i[1]).map(i => [i[0], i[2]]) },
  left: { text: "GDP 不計入的項目,各有原因。", facts: () => M.ITEMS.filter(i => !i[1]).map(i => [i[0], i[2]]) },
  adults: { text: "16 歲以上的非機構平民人口:調查要分類的對象。每個圖示代表 2 million 人(假設情境)。", facts: () => [['adults', `${P.pop * P.per} million`]] },
  nilf: { text: "非勞動力:沒有工作,也沒有在找工作。包括學生、退休者、家庭主婦(夫)與喪志工作者。", facts: s => [['people', `${(P.pop - lab(s).lf) * P.per} million`]] },
  employed: { text: "就業者:調查週內為取得報酬工作至少一小時,或有工作但暫時缺勤。兼職者也算就業。", facts: () => [['people', `${P.emp * P.per} million`]] },
  unemployed: { text: "失業者:沒有工作、可以工作,且過去四週內積極找工作(或處於暫時解僱)。不一定要領取失業給付。", facts: s => { const l = lab(s); return [['unemployed', `${l.lf - P.emp} of ${l.lf}`], ["失業率", pc(l.rate)], ["勞動力參與率", pc(l.lfpr, 0)]]; } },
  kinds: { text: "摩擦性(深色):轉換工作之間,正在求職。結構性(淺色):技能或地點與職缺不相符。兩者合起來就是自然失業率。", facts: () => [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`]] },
  natural: { text: "自然失業率:摩擦性失業 + 結構性失業,也就是充分就業與潛在產出時的失業率。", facts: () => [["自然失業率", `${M.NATURAL.toFixed(1)}%`]] },
  cyclical: { text: "循環性失業:實際失業率減去自然失業率。衰退時為正(紅色),繁榮時為負(藍色)。", facts: s => { const t = tyNow(s); return [['year', t.toFixed(1)], ["失業率", `${M.urate(t).toFixed(1)}%`], ['cyclical', `${sgn(M.cyc(t), 1)} points`]]; } },
  stack: { text: "目前的失業率,以堆疊呈現:摩擦性 + 結構性 + 循環性。循環性為負時,會從頂端扣掉(藍色)。", facts: s => { const t = tyNow(s); return [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`], ['cyclical', `${sgn(M.cyc(t), 1)}%`], ['total', `${M.urate(t).toFixed(1)}%`]]; } },
  base: { text: "以基期價格計算的一籃商品(藍色)。它的成本就是基準:指數為 100。", facts: () => [...M.BASKET.map(b => [b[0], `$${$n(b[1][0])}`]), ['cost', `$${$n(M.COST[0])}`]] },
  year2: { text: "同一籃商品,按第 2 年的價格計算。", facts: () => [['cost', `$${$n(M.COST[1])}`], ['CPI', `${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}`], ["相較第 1 年的通貨膨脹", pc(M.INFL[1])]] },
  year3: { text: "同一籃商品,以第 3 年的價格計算。汽油變便宜了,但整籃商品並沒有。", facts: () => [['cost', `$${$n(M.COST[2])}`], ['CPI', M.CPI[2].toFixed(0)], ["相較第 2 年的通貨膨脹", pc(M.INFL[2], 2)]] },
  baseline: { text: "基期成本橫跨畫出:每一年的指數,就是該年成本除以這個成本,再 × 100。", facts: () => [["基期成本", `$${$n(M.COST[0])}`], ['index', '100']] },
  rline: { text: "這筆貸款的實質利率:名目利率減去實際通貨膨脹率。通膨每多一個百分點,實質利率就少一個百分點。", facts: s => { const p = piNow(s); return [["實際通貨膨脹", `${p.toFixed(1)}%`], ["實質利率", `${sgn(M.realRate(p), 1)}%`], ["還款,以今日的幣值計", `$${$n(M.repaidReal(p))}`]]; } },
  zones: { text: "預期實質利率是橫跨的那條線。通膨高於預期的 2% 時,實質利率低於這條線(借款人受益,紅色);低於 2% 時,實質利率高於這條線(貸款人受益,藍色)。", facts: () => [["預期實質利率", `${M.EXP_REAL}%`]] },
  seesaw: { text: "貸款人(藍色)與借款人(紅色):從通膨意外中受益的一方上升。", facts: s => { const p = piNow(s); return [["實際通膨 − 預期通膨", `${sgn(p - L.pe, 1)} points`], ['gains', Math.abs(p - L.pe) < 0.05 ? 'neither' : p > L.pe ? 'borrower' : 'lender']]; } },
  nominal: { text: "名目 GDP:每一年的產出,以當年價格計算。它會隨產出與物價上升。", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${d1(M.NOM[i])} billion`]) },
  realgdp: { text: "實質 GDP:名目 GDP ÷ 平減指數 × 100,也就是每一年的產出以基期價格計算。", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${M.REAL[i]} 十億(平減指數 ${M.DEFL[i]})`]) },
  baseyear: { text: "基期:平減指數為 100,所以名目 GDP 與實質 GDP 相等。", facts: () => [["基期", `${M.BASE + 1}`], ['GDP', `$${M.REAL[M.BASE]} billion`]] },
  potential: { text: "潛在產出:失業率處於自然失業率時的實質 GDP。它隨資源與技術而成長。", facts: s => [['now', d1(M.potential(cyNow(s)))]] },
  actual: { text: "實際實質 GDP,繞著趨勢波動:擴張到高峰,衰退到谷底,然後再度擴張。", facts: s => { const t = cyNow(s); return [['year', t.toFixed(1)], ["實質 GDP", d1(M.actual(t))], ['phase', M.phaseAt(t)]]; } },
  gaps: { text: "產出缺口 = 實際 − 潛在。紅色、負值:衰退缺口。藍色、正值:膨脹缺口。", facts: s => { const t = cyNow(s); return [['gap', `潛在產出的 ${M.gapPct(t) < 0 ? '−' : '+'}${Math.abs(M.gapPct(t)).toFixed(1)}%`]]; } },
  recessions: { text: "每次衰退都從一個高峰延續到下一個谷底。", facts: () => [['peak', `year ${M.PEAK.t.toFixed(1)}`], ['trough', `year ${M.TROUGH.t.toFixed(1)}`]] },
  unemp: { text: "失業與產出反向變動:產出低於潛在產出時,失業率高於自然失業率(灰線);產出高於潛在產出時,則低於自然失業率。", facts: s => { const t = cyNow(s); return [['unemployment', `${M.ucyc(t).toFixed(1)}%`], ["自然失業率", `${M.NATURAL.toFixed(1)}%`]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "新顧客", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "訂單率"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["咖啡館樣本", ...M.SKEWED.map(String)], ["公平樣本", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "單位利潤"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "銷售數量", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["之後,反應大的顧客", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["之後,反應較小的顧客", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "製造商每個單位所得", 'units', "製造商的利潤"], [["直接(自家網站)", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["間接(批發商、零售商)", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "第2章", title: "行銷", sub: "顧客、研究與 4P",
    body: `
      <p class="lede">每年企業都會把成千上萬的新產品推向市場。有些稱霸市場;有些悄悄消失。兩者的差別,很大一部分在於行銷。</p>
      <p><b>行銷</b>是企業為了找出顧客的問題、需要與想要,並向他們推廣、銷售與交付產品所做的一切。它從顧客出發,而不是從產品出發:誰會買、為什麼買、願意付多少。</p>
      <p>圖中把一位<b>目標顧客</b>放在中央,周圍是行銷人員要做的 4 個決定,常稱為 4P:<b>產品</b>(product)、<b>價格</b>(price)、顧客取得它的<b>通路</b>(place),以及告訴顧客它的<b>推廣</b>(promotion)。每一項都以那位顧客為考量來決定。</p>
      <p>本章依照課程的順序:顧客是誰、哪些資料能描述他們(2.1),他們如何決定買什麼(2.2),企業如何研究市場並測試自己的猜想(2.3),然後依序是 4P(2.4–2.7)。</p>
      <p>這是 AP 企業與個人理財的第 2 單元,佔考試選擇題部分的 20–30%。它的題目附有要解讀的資料:調查結果、銷售表、圖表與廣告。</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "行銷組合",
  },
  {
    kicker: '2.1', title: "顧客與他們的資料", sub: "要服務誰,以及了解他們的風險",
    body: `
      <p class="lede">顧客資料幫助行銷人員決定要服務哪些顧客、要做哪些產品,以及如何有效又有利潤地行銷。</p>
      <p>行銷人員蒐集 2 種特徵:</p>
      <ul>
        <li><b>人口統計</b>(demographic):描述一群人的可測量特質,例如${list(M.DEMO)}。</li>
        <li><b>心理圖像</b>(psychographic):認知與行為的因素,例如人們的${list(M.PSYCHO)}。</li>
      </ul>
      <p>資料來自數位工具(${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))})、傳統研究(${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}),以及販售資料的其他企業。</p>
      <p>圖中,紀錄從顧客經由每個來源流進同一個資料庫:藍色標籤是人口統計,紅色是心理圖像。</p>
      <p><b>風險。</b>蒐集、彙整與儲存${list(M.SENSITIVE)},可能侵犯顧客的隱私,尤其是當他們不知道資料被蒐集、也不知道會如何使用時。沒有妥善保護的資料可能在<b>資料外洩</b>中洩漏(圖中離開資料庫的紅色紀錄),讓顧客暴露在<b>詐騙</b>與<b>身分盜用</b>的風險中。</p>
      <p>所以企業要權衡使用資料的好處,與自身承擔的風險:失去顧客、違反核心價值、損害聲譽。</p>
      <p><b>對你自己的錢來說:</b>購買只提供所需的資料、每個帳戶用不同的強密碼,並檢查銀行與信用卡帳單上有沒有你沒做過的消費。</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "紀錄進,紀錄出",
  },
  {
    kicker: '2.1', title: "區隔與目標顧客", sub: "市場區隔與顧客輪廓",
    body: `
      <p class="lede"><b>市場區隔</b>(market segmentation)依共同的人口統計與心理圖像特徵,把潛在顧客分成<b>市場區隔</b>,讓企業看出每一群需要什麼、想要什麼,以及產品如何滿足他們。</p>
      <p>一間假設的自行車店調查了 ${M.SEG_N} 位購物者,並依年齡(人口統計)與騎車的原因(心理圖像)分類:</p>
      ${segTable}
      <p>這間店挑出它的<b>目標顧客</b>:因為自己的想要、需要與偏好,最有可能購買某項特定產品的買家。對於堅固的通勤車鎖與防刺破輪胎來說,就是年輕的通勤族,${M.SEG_N} 人中有 ${M.SEGS[M.TARGET].n} 人。</p>
      <p><b>顧客輪廓</b>(customer profile)把目標擬人化:用人口統計與心理圖像資料,以及他們的想要、需要與偏好,虛構地描述一位樣本顧客。這間店的是 ${M.PROFILE.name},${M.PROFILE.age} 歲:${list(M.PROFILE.lines)}。</p>
      <p>為 ${M.PROFILE.name} 設計產品、品牌、價格與廣告,通常比試圖一次討好所有人更有效、成本也更低。</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "分成區隔",
  },
  {
    kicker: '2.1', title: "顧客關係", sub: "獲客成本與終身價值",
    body: `
      <p class="lede">企業透過個人化服務、給常客的<b>獎勵方案</b>,以及提供<b>意見回饋</b>的機會(例如滿意度調查),與顧客建立關係。社群媒體與網際網路讓這 3 件事都更容易。</p>
      <p>穩固的關係以兩種方式提高利潤。</p>
      <p><b>顧客獲取成本(CAC)</b>下降,因為滿意的顧客會推薦新顧客。CAC 是獲取顧客的行銷、廣告與銷售總成本,除以獲取的顧客人數。一家假設的咖啡烘焙商的一年:</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = 每位顧客 ${usd(M.CAC)}。如果推薦多帶來 ${M.ACQ.referred} 位、不需額外成本,CAC 就降到 ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}。</p>
      <p><b>終身價值</b>(lifetime value)上升:顧客長期下來預計會在企業產品上花的金額。滿意的顧客更有<b>品牌忠誠度</b>,會再次購買。一位每月買一袋 ${usd(M.LTV.bag)} 咖啡豆的顧客,一年花 ${usd(M.YEAR_SPEND)}。如果他留下 ${M.LTV.loyal} 年,終身價值是 ${usd(M.LTV_LOYAL)};如果 ${M.LTV.once} 年後就離開,則是 ${usd(M.LTV_ONCE)}。</p>
      <p>圖中把兩者都畫出來:成本長條分給各個新顧客,而每位顧客的花費逐年攀升,紅色是忠誠顧客,藍色是一次性買家。</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "贏得顧客的成本,留住顧客的價值",
  },
  {
    kicker: '2.2', title: "消費者如何決定", sub: "理性與習慣性購買,以及影響它們的因素",
    body: `
      <p class="lede">消費者購買商品與服務,以滿足基本需要與想要。當互相競爭的產品滿足同一個需要時,選擇取決於${list(M.RIVAL_BY)}。</p>
      <p>有些決定,尤其是像買房這樣影響重大的決定,遵循<b>理性流程</b>:${list(M.RATIONAL)},有系統地進行。它能找到最符合買家需要與想要的產品,但有成本,最主要的是蒐集資訊所花的時間。許多較小的決定,例如上班途中買杯咖啡,則是<b>習慣性</b>或例行的。圖中,買家為了房子走長路徑,為了咖啡走短路徑。</p>
      <p>4 類因素塑造每一次購買,就是指向買家的箭頭:</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b>(${f.eg})塑造${f.how}。</li>`).join('')}</ul>
      <p>預算緊縮的購物者(個人因素)信任朋友的建議(社會因素),可能仍然買下自己從小用到大的品牌(學習,屬於心理因素),因為那天貨架上只剩這一個(情境因素)。</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "長路,短路",
  },
  {
    kicker: '2.2', title: "購買模式", sub: "法律與科技如何改變它們",
    body: `
      <p class="lede"><b>購買模式</b>(purchasing pattern)是消費者典型的購買習慣:購買的<b>時機</b>、<b>頻率</b>與<b>數量</b>。</p>
      <p>模式取決於一個人住在哪裡、在哪裡工作、收入多少,以及家人和朋友的模式。圖中追蹤一個假設的家庭 ${M.WEEKS} 週:每個點是一次購買,點的大小是包數。</p>
      <p><b>科技</b>與創新讓新產品與新的購買方式變得可及。當${M.EVENTS[0][1]},這個家庭就從每週在店裡買 1 包,轉成每 2 週在線上買 2 包:新的時機、頻率與數量。在更大的尺度上,1990 年代的網際網路與 2010 年代的智慧型手機,改變了人們購物、尋找資訊與尋找娛樂的方式。</p>
      <p><b>法律</b>規範消費者可以買什麼、何時買、在哪裡買。<b>消費者保護法</b>幫助人們避開詐欺或不安全的產品。當${M.EVENTS[1][1]},這個家庭就轉向<b>替代品</b>:法律限制常會催生替代產品,因為消費者會找到新的方式來滿足同樣的需要與想要。</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "12 週的購買",
  },
  {
    kicker: '2.2', title: "影響力原則", sub: "席爾迪尼(Cialdini)的 7 項,以及建立在其上的手法",
    body: `
      <p class="lede">心理學家羅伯特.席爾迪尼(Robert Cialdini)描述了<b>影響力原則</b>:使人順從請求的心理因素。行銷人員把銷售手法建立在這些原則上。</p>
      ${tbl(['principle', "人們傾向於……", "行銷人員的手法"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>考試時,要從手法說出是哪一項原則。「最後機會」的橫幅是稀少性,不是共識;牙醫推薦一款牙膏是權威,不是喜好。圖中一次點亮一項原則。</p>
      <p><b>身為買家</b>,同一份清單也是一種防禦:急迫感、免費贈品與一大堆 5 星評論,目的都是加快決定。放慢速度、比較互相競爭的產品的價格與特色,就是 2.2 的理性流程。</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "7 根槓桿",
  },
  {
    kicker: '2.3', title: "企業為什麼要做市場研究", sub: "可欲、可行與可存續",
    body: `
      <p class="lede"><b>市場研究</b>是蒐集關於市場、產品與顧客行為的詳細資訊,以指引行銷決策。</p>
      <p>研究人員蒐集 2 種資料:</p>
      <ul>
        <li><b>量化</b>(quantitative):可以測量與分析的數字。它回答有多少、多少錢、多常:在一家假設的水壺製造商的調查中,${pct(M.QUANT.share, 0)} 的購物者願意為較輕的水壺多付錢。</li>
        <li><b>質化</b>(qualitative):用文字與影像的描述。它回答為什麼與如何:同一批購物者中,有一位寫道:「${M.QUANT.quote}」</li>
      </ul>
      <p>在投入大量資源到<b>新產品</b>之前,企業用研究來測試 3 件事,就是圖中的 3 個圓:</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>值得推出的產品,落在 3 者重疊之處。一款顧客喜愛、但製造成本高於他們願付價格的小玩意,是可欲且可行,但不可存續。</p>
      <p>擁有<b>現有產品</b>的企業也會做研究:追蹤顧客不斷改變的需要與想要、發現創新的機會,並規劃如何維持或擴大<b>市場佔有率</b>。</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "3 者重疊之處",
  },
  {
    kicker: '2.3', title: "檢驗假說", sub: "次級與初級研究",
    body: `
      <p class="lede">企業透過 2 種研究,來了解顧客、競爭者與市場概況,包括它的 <b>PESTEL</b> 因素。</p>
      <p><b>次級資料研究</b>蒐集別人已經發表的資訊:政府、商業與學術的出版品與資料庫。它涵蓋市場規模(以金額與顧客數計)、趨勢、區隔,以及驅動顧客決定的因素,包括競爭企業的細節。因為它比大規模的初級研究便宜,企業通常從這裡開始,判斷一項產品潛在的存續性。</p>
      <p><b>初級資料研究</b>蒐集新的資料,來檢驗<b>企業假說</b>:對顧客、產品或市場的一個假設,在企業投入某個行動方案之前先檢驗。方法依所需的資料而定:</p>
      <ul>
        <li><b>調查</b>:大量的量化資料,反映一群人的看法。</li>
        <li><b>焦點團體</b>與一對一<b>訪談</b>:從少數投入的顧客取得深入的質化資料,並可追問。</li>
        <li><b>實驗</b>與<b>觀察</b>:在受控或自然的環境中,看顧客做了什麼,而不是他們說了什麼。</li>
        <li><b>A/B 測試</b>是一種實驗:真實顧客對 2 個可行替代方案的反應。</li>
      </ul>
      <p>一家假設的網路商店猜測免費運送比折扣更能促進銷售,並讓一半的訪客各看一種版本的結帳頁面:</p>
      ${abTable}
      <p>版本 B 轉換了 ${pct(M.AB_RATE.B)} 的訪客,版本 A 是 ${pct(M.AB_RATE.A)}:證據支持這個假說。</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "6 種詢問方式",
  },
  {
    kicker: '2.3', title: "偏差的資料", sub: "樣本、中立的問題,以及研究的限制",
    body: `
      <p class="lede">只有當資料反映企業關心的那群人時,研究才有幫助。有 2 件事會讓資料產生偏差。</p>
      <p><b>樣本。</b>它必須夠大,而且組成要和被研究的母體一樣。一間假設的果汁吧所在的小鎮有 ${M.POP_N} 位常客。在校園咖啡館調查 ${M.SAMPLE} 個人(圖中的第一個樣本),幾乎只會找到學生;${M.SAMPLE} 人的公平樣本,則依比例從每一群中抽取:</p>
      ${sampTable}
      <p><b>問題。</b>中立的措辭避免把受訪者推向某個答案。「${M.LEADING.bad}」會引出「是」;「${M.LEADING.good}」就不會。</p>
      <p><b>即使是好的研究也可能漏掉。</b>${M.NEWCOKE.year} 年,可口可樂把配方換成更甜的一款,它在大型盲測中勝出。許多顧客氣炸了:測試測的是一小口,而不是他們對熟悉品牌的情感依附。${M.NEWCOKE.year} 年 7 月,改版不到 3 個月後,原版以 Coca-Cola Classic 之名回來了。</p>
      <p>企業不能總是預測顧客與市場會如何反應。它們常常必須依據有限、不清楚或互相矛盾的資料來創新與行動,並持續測試。</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "與小鎮相仿的樣本",
  },
  {
    kicker: '2.3', title: "資料視覺化", sub: "為重點挑對圖表",
    body: `
      <p class="lede">圖表幫助利害關係人看出研究資料中的模式、趨勢與洞見,並做出以證據為基礎的決定。企業會挑最能呈現其重點的圖表。</p>
      <p>圖中用 4 種方式呈現同一個假設的果汁市場:</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>:${v.shows}。這裡是${v.what}。</li>`).join('')}</ul>
      <p>逐一看它們能呈現什麼。長條圖說明 Citrus Co. 去年營收最高,${usd(M.RIVALS[0][1] * 1000)}。堆疊長條圖說明我們的總銷售額從 ${usd(M.LINE_TOT[0] * 1000)} 升到 ${usd(M.LINE_TOT.at(-1) * 1000)},而且冰沙成長最快,從 ${usd(M.LINES[1][1][0] * 1000)} 到 ${usd(M.LINES[1][1].at(-1) * 1000)}。折線圖顯示顧客數每年攀升,從 ${M.CUSTOMERS[0].toLocaleString('en-US')} 到 ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}。圓餅圖顯示我們的市場佔有率:${usd(M.RIVAL_TOT * 1000)} 中的 ${usd(M.RIVALS[1][1] * 1000)},也就是 ${pct(M.SHARE[1][1])}。</p>
      <p>圓餅圖無法呈現隨時間的變化,而折線圖不適合用來比較同一年中的 4 家企業。</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "1 個市場,4 種圖表",
  },
  {
    kicker: '2.4', title: "產品開發", sub: "從構想到上市的 6 個階段",
    body: `
      <p class="lede"><b>產品開發</b>透過研究與反覆改進來創造或改良產品,通常分成 6 個階段,就是圖中的底座。</p>
      <ol>
        <li><b>構思</b>(ideation):透過市場研究、技術研發(R&amp;D)與腦力激盪,為新產品或改良產品產生構想。</li>
        <li><b>驗證</b>(validation):與潛在顧客一起測試這個構想,常用<b>最小可行產品(MVP)</b>,也就是為了了解產品能否達到<b>產品市場契合</b>(product-market fit)而做的基本版本:顧客需求大到足以獲利。</li>
        <li><b>設計</b>:取得材料、製作<b>原型</b>、估算生產與運送成本,並確定關鍵特色:功能(怎麼運作)、使用者體驗,以及尺寸、顏色與品質。原型的回饋,顯示誰可能會買、他們對特色有什麼反應。</li>
        <li><b>訊息傳達</b>(messaging):整體的行銷策略。<b>價值主張</b>(value proposition)根據研究,說明產品服務誰、解決什麼問題或需要,以及它如何勝過替代方案。<b>產品定位</b>則塑造顧客如何看待它相對於競爭者的位置。</li>
        <li><b>生產</b>:利用設計回饋把它做出來;設定生產流程與供應鏈;讓產出符合需求。</li>
        <li><b>上市</b>(launch):接受訂單、配送最終產品,並向目標區隔行銷。</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "6 個階段",
  },
  {
    kicker: '2.4', title: "品牌與產品生命週期", sub: "識別、通用品,以及每個階段的行銷",
    body: `
      <p class="lede"><b>品牌塑造</b>(branding)為企業或產品發展出一個身分,也就是<b>品牌</b>(brand):它讓企業或產品與競爭者區隔開來、提高知名度並建立忠誠度。</p>
      <p>品牌身分源自企業的願景或產品的價值主張:承諾速度的外送服務,可能選擇暗示移動的名稱與標誌。它由名稱、概念、詞語、符號或設計來承載,常以<b>商標</b>保護。有些顧客比起品牌更在乎省錢,所以企業也賣<b>通用</b>產品:圖中貨架上是 ${usd(M.BRAND.generic)},對照品牌的 ${usd(M.BRAND.brand)}。</p>
      <p><b>產品生命週期</b>(product life cycle)追蹤一項產品,從導入期(開發結束)到衰退期,隨顧客需求改變。在每個階段,行銷都要調整,以應對競爭者並維持或擴大市場佔有率:</p>
      ${tbl(['stage', 'sales', "行銷重點"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>在成長期,銷售以越來越快的速度增加、產量提高、競爭者進場。在成熟期,市場已經飽和,企業要捍衛自己的佔有率。在衰退期,顧客轉向競爭產品或新的替代品。</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "上升、持平、下降",
  },
  {
    kicker: '2.5', title: "定價策略", sub: "成本、價值、競爭者與滲透",
    body: `
      <p class="lede"><b>定價策略</b>(pricing strategy)決定要收多少錢。對企業的存續而言,正確的價格至關重要:它吸引並留住顧客,並產生營收與利潤。</p>
      <p>每種策略都從生產與配送產品的<b>單位成本</b>出發。低價也許能贏得市場佔有率,但如果價格等於或低於單位成本,產品就不賺錢。一個假設的水壺,每個成本 ${usd(M.UNIT)}:</p>
      ${stratTable}
      <ul>
        <li><b>成本導向定價</b>設定價格,以賺取選定的單位利潤(價格減單位成本),不考慮顧客感受到的價值或競爭者的價格。它適合單位成本清楚、能向顧客解釋的企業,例如營建承包商。</li>
        <li><b>競爭導向定價</b>依競爭者的價格(價格比照)來設定價格。認為自己的產品差異化很好的企業,可能收取溢價;產品差異不大的企業,可能定價等於或低於競爭者,以犧牲單位利潤換取佔有率。</li>
        <li><b>價值導向定價</b>依顧客認為產品值多少來設定價格。高度差異化或具有獨特價值的產品最常用它。</li>
        <li><b>滲透定價</b>設定低價,可能低於單位成本,計畫日後再調高(這裡調到 ${usd(M.PEN.later)}),以便從競爭者手中吸引對價格敏感的顧客,並快速擴大市場佔有率。</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "4 種價格,1 個成本",
  },
  {
    kicker: '2.5', title: "定價能力與法律", sub: "有反應的顧客,以及什麼是違法的",
    body: `
      <p class="lede"><b>定價能力</b>(pricing power)是漲價而不冒失去市場佔有率風險的能力。</p>
      <p>在競爭激烈、差異很小的市場中,企業幾乎沒有定價能力,可能必須把價格壓到盡可能低。處於競爭較不激烈的市場,或擁有高度差異化產品的企業,定價能力較強,可以定出更有利潤的價格。</p>
      <p>定價能力也取決於顧客對價格的反應有多強,用<b>需求的價格彈性</b>來衡量。需求有彈性(反應大)時,漲價可能降低營收,因為顧客會少買很多;降價可能賣得更多,但不足以彌補較低的價格。需求缺乏彈性(反應小)時,企業可以更安全地漲價。兩個假設的賣家,把同樣的價格調漲 10%:</p>
      ${powTable}
      <p>營收是價格 × 數量:圖中的長方形。顧客反應大的那位賣家損失 ${usd(M.REV.before - M.REV.elastic)};另一位賺到 ${usd(M.REV.inelastic - M.REV.before)}。(考試不會要你計算彈性。)</p>
      <p><b>法律限制定價能力:</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>,${l.what},${l.when}。</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "同樣的漲幅,2 種答案",
  },
  {
    kicker: '2.6', title: "通路與配銷", sub: "直接與間接,以及如何選擇",
    body: `
      <p class="lede"><b>通路</b>(place)是顧客取得產品的地點與方式:在零售店、公司自有商店、透過會員俱樂部,或在線上。</p>
      <p>通路由企業的<b>行銷通路</b>(或配銷通路)決定,這是供應鏈的最後階段:把成品送到最終顧客手中所需的每一個人與每一家企業。消費性產品走<b>企業對消費者(B2C)</b>通路,例如網站與零售店;企業用產品走<b>企業對企業(B2B)</b>通路,例如工業經銷商。有些產品,例如處方藥與有健康或安全風險的產品,依法必須走特定通路。</p>
      <p><b>直接通路</b>讓企業直接連結顧客,沒有中間商。<b>間接通路</b>則經過<b>批發商</b>與<b>零售商</b>等中間商,每一個都是低買高賣。一家假設的背包製造商,以 ${usd(M.MAKE)} 做出一個 ${usd(M.CHAIN.at(-1)[1])} 的背包:</p>
      ${chanTable}
      <p>企業透過比較每個通路的成本與潛在利潤、它帶給顧客的體驗,以及它是否觸及目標顧客來選擇。直接通路能掌控定價與顧客體驗,但建置成本可能較高、觸及的人較少,而且需要銷售與配送的專業。間接通路借用夥伴的專業與網絡,降低成本並觸及更多顧客,不過經銷商與貨架空間可能已被競爭者佔據。</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "通往顧客的 2 條路",
  },
  {
    kicker: '2.7', title: "推廣", sub: "推廣組合與數位行銷",
    body: `
      <p class="lede"><b>行銷活動</b>(marketing campaign)是用<b>推廣組合</b>的 5 種工具中的部分或全部,來推廣產品的協調行動。每種工具都傳達訊息,以區分產品、建立品牌忠誠度,並提高銷售與營收。</p>
      ${tbl(['tool', "例如", "選用的原因"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>這些工具依顧客如何決定而定。影響重大的購買,可能需要詳細的、個人的互動:<b>銷售簡報</b>(sales pitch)是對產品價值主張的簡短介紹。例行的購買,則可以憑大眾媒體廣告或傳單來決定。</p>
      <p><b>數位行銷</b>使用網際網路與數位工具(${list(M.DIGITAL)}),與顧客連結並服務他們。21 世紀初,企業把行銷經費從報紙、雜誌、廣播與電視廣告,轉向數位工具。它們以更個人化、更低的成本,觸及全球受眾或目標區隔。</p>
      <p>它們也蒐集<b>大數據</b>:顧客如何回應,以及什麼讓他們更可能購買。一封假設寄給 ${M.EMAIL.sent.toLocaleString('en-US')} 位顧客的電子郵件,回報 ${M.EMAIL.opened.toLocaleString('en-US')} 次開信、${M.EMAIL.clicked} 次點擊與 ${M.EMAIL.bought} 筆訂單。人員銷售在小規模上做得到這一點;電視廣告或廣告看板則永遠做不到。</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "觸及顧客的 5 種方式",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "目標顧客:整個行銷組合圍繞設計的買家。", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "4P,每一項都是以目標顧客為考量所做的一組決定。", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "顧客,每一位都是一筆人口統計與心理圖像特徵的紀錄。", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "顧客資料的來源:數位工具、傳統研究,以及販售資料的其他企業。", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "企業儲存顧客資料的資料庫。有保護時,它指引行銷;沒有保護時,可能在外洩中流出。", facts: s => [['state', dat(s).leak > 0.05 ? "已外洩:紀錄流出" : 'collecting']] },
  leak: { text: "資料外洩:紀錄從沒有保護的資料庫被取走,面臨詐騙與身分盜用。", facts: () => [["有風險", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `自行車店調查的 ${M.SEG_N} 位購物者,依年齡(人口統計)與騎車原因(心理圖像)分類。`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "目標區隔:最有可能購買通勤車鎖與輪胎的購物者。", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "顧客輪廓:代表目標區隔的虛構樣本顧客。", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "這一年獲取顧客的成本:廣告、行銷與銷售。", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "顧客獲取成本:獲取總成本 ÷ 獲取的顧客人數。", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["含推薦", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `忠誠顧客逐年的花費:每年 ${usd(M.YEAR_SPEND)},共 ${M.LTV.loyal} 年。`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["至今已花費", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["終身價值", usd(M.LTV_LOYAL)]]; } },
  once: { text: "一次性顧客,第一年後就離開。", facts: () => [["終身價值", usd(M.LTV_ONCE)]] },
  buyer: { text: "一位正在做決定的消費者:大額購買有系統地進行,小額購買憑習慣。", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "一杯咖啡:習慣性" : "一棟房子:理性"]]; } },
  rational: { text: "理性流程:有系統,比較符合需要,但花時間。", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "習慣性購買:一個步驟,不用搜尋。", facts: () => [['e.g.', "上班途中買杯咖啡"]] },
  influences: { text: "塑造消費者購買什麼的 4 類因素。", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["例如", f.eg], ['shape', f.how]]; } },
  buys: { text: "每次購買:它的週別(時機)、頻率(多常)與大小(數量)。", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "2 個外部變化:一項新科技,接著一項新法律。", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "席爾迪尼的 7 項影響力原則。", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "這些手法所針對的消費者。", facts: () => [] },
  circles: { text: "新產品的 3 項測試。", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "值得推出的產品:同時可欲、可行且可存續。", facts: () => [] },
  secondary: { text: "次級資料來源:政府、商業與學術的出版品與資料庫。", facts: () => [['gives', "市場規模、趨勢、區隔、競爭者"], ['cost', "低於初級研究"]] },
  methods: { text: "初級研究方法,依它們提供的資料排列:意見或行為,少數人深入或許多人。", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "假說:免費運送(B)比折扣(A)更能促進銷售。", facts: () => [["檢驗方式", "一次 A/B 測試"]] },
  abbars: { text: "A/B 測試:每個版本展示給一半的訪客。", facts: () => [['A', `${M.AB.visitors} 中的 ${M.AB.A} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.visitors} 中的 ${M.AB.B} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `小鎮的 ${M.POP_N} 位顧客:${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}。`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "10 人的樣本:先從一家咖啡館抽取(有偏差),再依比例抽取(公平)。", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}:${M.LINE_TOT[i]} 千`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "產品開發的 6 個典型階段。", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "逐漸成形的產品:驗證階段是 MVP,設計階段是原型,生產階段是成品。", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "產品生命週期中的銷售(假設,每年千個)。", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "品牌:讓產品與眾不同並建立忠誠度的名稱與符號。", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "通用品:同一類產品但沒有品牌,給把省錢放第一的顧客。", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "生產與配送一瓶的單位成本。價格等於或低於它,就賺不到利潤。", facts: () => [["單位成本", usd(M.UNIT)]] },
  pricebar: { text: "每種策略定出的價格;成本線以上的紅色是單位利潤,以下則是虧損。", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["形成於", t.why], ['price', usd(t.price)], ["單位利潤", usd(t.price - M.UNIT)]]; } },
  revel: { text: "漲價 10% 之前(灰色)與之後的營收,顧客反應大(有彈性)時。", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "同樣的漲幅,顧客反應較小(缺乏彈性)時。", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `製造商:每個背包的製造成本是 ${usd(M.MAKE)}。`, facts: () => [["直接通路利潤", usd(M.DIRECT_PROFIT)], ["間接通路利潤", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "直接通路:製造商自己的網站,直接送到顧客手中。", facts: () => [['price', usd(M.DIRECT.price)], ["通路成本", `每個 ${usd(M.DIRECT.cost)}`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "間接通路:製造商與顧客之間有批發商與零售商。", facts: () => M.CHAIN.map(([k, p]) => [`${k} 賣出的價格`, usd(p)]) },
  buyers: { text: "最終顧客。", facts: () => [] },
  launchbuyers: { text: "目標區隔,是上市產品的第一批顧客。", facts: () => [] },
  biz: { text: "執行這個行銷活動的企業。", facts: () => [] },
  tools: { text: "推廣組合的 5 種工具。", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "潛在顧客。", facts: () => [["寄出的電子郵件", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ["<b>總和</b>", `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', "利潤或盈餘"], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? "悄悄賣掉" : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ["<b>總和</b>", ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', "誰做決定", "所有人要負個人責任嗎?", "取得資金的管道"], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', "每個瓶蓋的價格", "不良率", "交貨前置時間", "主要風險"], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', "每天水瓶數", "每月", "每個水瓶的成本"], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: "第 1 章", title: "企業、競爭與新點子", sub: "從問題到事業",
    body: `
      <p class="lede">每一家企業,從街角的小店到跨國大公司,都始於一個構想,並且只有靠銷售能解決顧客問題、滿足顧客需求或慾望的產品才能存活。</p>
      <p>本章沿著這條路走:企業是什麼、如何創造價值;市場如何運作、企業如何在其中競爭;使市場有吸引力或有風險的外部力量;新構想從哪裡來、如何測試;引導決策的願景、目標與倫理;企業如何組織;以及它如何製造並交付產品。</p>
      <p>課程的<b>商業畫布專案(Business Canvas Project)</b>貫穿第 1–4 單元,要求你針對自己的產品構想,發展六個組成部分:${M.CANVAS.slice(0, -1).join(', ').toLowerCase()}和${M.CANVAS.at(-1).toLowerCase()}。圖中把第 1 單元的七項成果逐一放到畫布上。考試當天,第一道申論題會要求你為那項產品做簡報,並用你自己的證據為它辯護。</p>
      <p>一個範例貫穿整章:<b>${K}</b>,一家假想的新創公司,為學生製作防漏、保溫的水瓶。</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: "商業畫布,第 1 單元",
  },
  {
    kicker: '1.1', title: "什麼是企業?", sub: "顧客、消費者與問題與解決方案契合",
    body: `
      <p class="lede"><b>企業</b>是生產並配送<b>產品</b>的組織:產品可以是商品、服務,或兩者兼具。企業的規模可大可小,可用其地理範圍、員工人數或營收來衡量,而且可以當面或透過虛擬方式服務顧客。</p>
      <p><b>顧客</b>是購買商品或服務的個人或企業。<b>消費者</b>是使用它的個人,不論有沒有親自購買。圖中,${M.BUYER.customer}買了一個 ${K} 水瓶,${M.BUYER.consumer}帶它去上學:家長是顧客,孩子是消費者。</p>
      <p>企業會尋找顧客的問題、需求與慾望,稱為<b>市場機會</b>,並開發商品與服務來因應。能回應這個機會的產品就達成了<b>問題與解決方案契合</b>。</p>
      <p>沒有一家企業能滿足每一位潛在顧客。它必須選擇要聚焦在哪些問題、需求與慾望,以及要服務哪些顧客。${K}衡量三個群體:</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? "(它選擇的群體)" : ''};</li>`).join('')}</ul>
      <p>它選了第一群,他們的問題可以靠它的防漏瓶蓋解決,其餘的則留給對手。</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: "選擇要服務誰",
  },
  {
    kicker: '1.1', title: "價值創造與價值獲取", sub: "價值、價格與成本",
    body: `
      <p class="lede"><b>價值</b>是產品對顧客的價值或效益。創造價值與獲取價值是兩回事。</p>
      <p>當企業提供的產品回應了顧客的問題、需求與慾望時,就產生了<b>價值創造</b>。書本保持乾燥的學生,得到了值得付錢購買的東西。</p>
      <p>當企業能向顧客收取高於生產成本的價格時,就發生了<b>價值獲取</b>。圖中疊出一個 ${K} 水瓶(假設數字):</p>
      <ul>
        <li>生產成本 ${$(M.VAL.cost)}(灰色);</li>
        <li>售價 ${$(M.VAL.price)},所以企業每個水瓶獲取 ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b>(紅色);</li>
        <li>一般顧客認為它值 ${$(M.VAL.worth)},所以顧客保留了高於價格的價值 ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)}(藍色)。</li>
      </ul>
      <p>企業可能創造了價值卻沒有獲取價值:顧客喜愛、但製造成本高於顧客願意付的價格的產品,創造了價值卻一分都沒獲取。提高價格能獲取更多,但只有在顧客仍認為產品的價值高於他們付出的成本時才行。</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: "一個水瓶的價值",
  },
  {
    kicker: '1.2', title: "市場與市場價格", sub: "買方與賣方的自願交換",
    body: `
      <p class="lede">企業在<b>市場</b>中運作,市場可以是地方性、區域性或全球性的。市場是企業(賣方)與顧客(買方)互動的任何實體或虛擬空間。</p>
      <p>市場中的交換是<b>自願的</b>:沒有人非買或非賣不可。每一筆交易為賣方帶來<b>營收</b>,也為買方創造價值,因為買方得到了他們需要或想要的產品。</p>
      <p>賣方追求較高的價格以賺取利潤;買方追求較低的價格以節省開支。在<b>競爭市場</b>中,這兩股壓力相遇,往往會形成一個<b>通行的市場價格</b>。</p>
      <p>圖中是一個假想的農夫市集,賣一品脫一品脫的草莓。賣方一開始開價 ${M.ASKS.map(a => $(a)).join(', ')};買方一開始出價 ${M.OFFERS.map(a => $(a)).join(', ')}。開價遠高於其他人的賣方賣不出任何東西,出價遠低於其他人的買方也買不到任何東西,所以開價下降、出價上升,直到交易在約 <b>${$(M.PRICE)}</b> 成交。</p>
      <p>經濟學把這種相遇畫成供給與需求曲線;畫這些圖超出本考試的範圍,考試要求你用文字說明這種互動。</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: "價格浮現",
  },
  {
    kicker: '1.2', title: "競爭優勢", sub: "市場的競爭程度,以及企業如何在其中取勝",
    body: `
      <p class="lede"><b>競爭優勢</b>是勝過<b>對手</b>(同一市場中的其他企業)的能力。它帶來較大的<b>市場占有率</b>,並可能帶來較高的利潤。</p>
      <p>各個市場的競爭程度不同,取決於競爭企業與產品的數量、企業創造<b>差異化產品</b>(具有明顯特色)的程度,以及對手以較低價格提供相同或類似產品的容易程度。這種競爭程度決定企業採用哪些策略。圖中讓一家新公司走進四個市場:</p>
      <ul>
        <li><b>大宗商品。</b>許多農產品和其他大宗商品的市場往往競爭非常激烈:小麥就是小麥。那裡的企業靠盡可能有效率地生產來尋求優勢,以便收取盡可能低的價格。</li>
        <li><b>有差異的對手。</b>產品有差異的地方,企業要讓顧客看到自己的產品更優越:更高的品質、獨特的特色、更好的顧客服務、更低的價格或更有效的行銷。</li>
        <li><b>進入障礙。</b>企業可以建立或強化讓新公司難以競爭的阻礙:${M.BARRIERS.slice(0, -1).join(', ')}和${M.BARRIERS.at(-1)}。例如,美國發明專利通常自申請日起算有效 ${M.PATENT_YEARS} 年。</li>
        <li><b>壟斷。</b>只有一家企業生產獨特商品或服務的市場沒有競爭。壟斷者不必爭取顧客,還可能維持進入障礙來保護這個地位。</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: "四個市場,一個進入者",
  },
  {
    kicker: '1.3', title: "PESTEL 因素", sub: "作用於每一家企業的六種外部力量",
    body: `
      <p class="lede"><b>PESTEL 因素</b>是政治、經濟、社會、科技、環境和法律這六種力量,它們塑造商業環境,並決定哪些種類的企業在市場中可行。圖中依序用每一種力量去推${K},藍色代表機會,紅色代表威脅。</p>
      <ul>
        <li><b>政治</b>:政策與政治動態,例如貿易政策、稅收與補貼、強制規定、禁令和政治穩定。它們鼓勵某些活動、抑制另一些活動:補貼和強制規定支持某項活動,禁令限制它,稅收則為政府籌措財源,也可能限制被課稅的事物。(${cap(M.PESTEL[0].ex)}。)</li>
        <li><b>經濟</b>:經濟穩定、家庭所得、通貨膨脹、失業和利率。經濟的穩定與表現,決定消費者、企業和政府花多少錢、花在什麼地方。多數企業在強勁、穩定的經濟中表現最好,但有些企業靠著在疲弱的經濟中滿足需求而蓬勃發展,例如折扣商店和修理店。(${cap(M.PESTEL[1].ex)}。)</li>
        <li><b>社會</b>:社會與文化的趨勢,例如人口結構、文化規範、生活型態趨勢和人口成長。消費性企業靠著滿足受這些趨勢影響的需求與慾望而存活。(${cap(M.PESTEL[2].ex)}。)</li>
        <li><b>科技</b>:網路使用、自動化生產和創新的速度。生產、配送和與顧客溝通的系統,都取決於可用的技術。(${cap(M.PESTEL[3].ex)}。)</li>
        <li><b>環境</b>:地理、可再生與不可再生資源的取得、廢棄物管理政策,以及消費者的環境觀點。氣候、資源和天然災害可能限制生產與配送,而顧客的觀點決定他們買什麼。(${cap(M.PESTEL[4].ex)}。)</li>
        <li><b>法律</b>:就業、消費者保護、健康與安全、環境、智慧財產權和反托拉斯法。它們改變營運成本,並決定某些營運是否合法。(${cap(M.PESTEL[5].ex)}。)</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: "作用於一家企業的六種力量",
  },
  {
    kicker: '1.3', title: "用 PESTEL 評估市場", sub: "吸引力、風險與職涯",
    body: `
      <p class="lede">企業用 <b>PESTEL 架構</b>評估市場機會:找出對其產品或構想重要的因素,並評估每個因素如何使市場更有吸引力或更有風險。</p>
      <p>如果一個市場的 PESTEL 因素符合企業的商業模式,包括它的資源、生產流程以及潛在顧客,企業就更可能進入該市場。科技企業尋找便宜的高速網路和電力;產地直送餐廳尋找重視在地種植食物的顧客。圖中為這樣一家餐廳替兩個假想的城鎮評分,範圍從 −2(風險)到 +2(有吸引力):</p>
      ${scoreTable}
      <p>${M.TOWNS[0]}得 ${sgn(M.TOTAL[0])},${M.TOWNS[1]}得 ${sgn(M.TOTAL[1])}:對這家餐廳來說,${M.TOWNS[1]}較富裕的顧客,不如附近的農場和想吃在地食物的顧客重要。換成別種企業,同樣兩個城鎮的權重會不同。</p>
      <p>這些因素也影響<b>職涯</b>。一個地方有哪些工作,取決於那裡有哪些企業可行。而當 PESTEL 因素改變時,商業環境和工作也隨之改變:有些員工在經濟衰退時被資遣。改變也可能讓已經在市場中的企業無法生存,途徑包括改變顧客的需求、慾望或購買能力、它所仰賴的生產與配送系統,或它取得資源的管道。</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: "PESTEL 計分卡",
  },
  {
    kicker: '1.4', title: "商業構想從哪裡來", sub: "企業家、風險與報酬",
    body: `
      <p class="lede"><b>企業家</b>是創立新事業、並承擔其風險與潛在報酬的人。</p>
      <p>企業家和既有企業用幾種方式產生新產品構想:觀察、訪談和調查潛在顧客以找出需求;投資於市場與技術研究以找出市場缺口;以及透過實驗開發新能力。</p>
      <p>把新產品推向市場是<b>有風險的</b>。它需要財務、實體和人力資源,這些都要花錢,而且沒有任何事能保證產品賺得到足夠的營收來彌補這些成本,更別說獲利。${K}的推出(假設)需要:</p>
      <ul>${M.LAUNCH.map(r => `<li><b>${r.k}</b>資源:${r.what},${$(r.v)};</li>`).join('')}</ul>
      <p>在賣出第一個之前就要花 ${$(M.FIXED)}。每個水瓶以 ${$(M.VAL.price)} 賣出,扣掉 ${$(M.VAL.cost)} 的生產成本後剩 ${$(M.MARGIN)},所以必須賣出 ${M.COVER} 個水瓶才能彌補推出成本。圖中跑了兩個第一年:賣出 ${M.CASES[0].units} 個水瓶,獲利 ${$(M.result(M.CASES[0].units))};賣出 ${M.CASES[1].units} 個,企業還差 ${$(-M.result(M.CASES[1].units))}。</p>
      <p>為什麼要冒這個險?為了賺取${M.INCENTIVES[0]}的可能性、${M.INCENTIVES[1]},或${M.INCENTIVES[2]}。</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: "推出成本與銷售的比較",
  },
  {
    kicker: '1.4', title: "設計思考", sub: "先驗證問題,再驗證產品",
    body: `
      <p class="lede"><b>創業的設計思考流程</b>從顧客開始,而不是從產品開始。圖中的記號繞循環一圈。</p>
      <ol>
        <li><b>找出並驗證問題。</b>觀察、訪談或調查潛在顧客。這裡的驗證是指蒐集證據,證明這個問題、需求或慾望存在、可以被清楚定義,而且有多位潛在顧客都經歷過。${K}的創辦人訪談了 ${M.INTERVIEW.n} 位把水瓶放在背包裡的學生;其中 ${M.INTERVIEW.yes} 位(${pc(M.share(M.INTERVIEW))})在過去一個月內遇過一次漏水,高於她的假設所要求的 ${pc(M.INTERVIEW.bar)}。</li>
        <li><b>發展解決方案。</b>腦力激盪、畫草圖並製作產品構想的原型。</li>
        <li><b>驗證構想</b>的方法,是針對<b>最小可行產品</b>(MVP)蒐集早期回饋:最小可行產品是構想最簡單的版本,只有核心功能。它可以是一張草圖、一段描述或一個模型。Kestrel 向 ${M.MVP.n} 位學生展示了${M.MVP.what};其中 ${M.MVP.yes} 位(${pc(M.share(M.MVP))})說他們會以 ${$(M.VAL.price)} 購買,高於它所希望的 ${pc(M.MVP.bar)}。</li>
      </ol>
      <p>每個步驟都是一次<b>假設檢定</b>:一項主張、蒐集到的證據,以及一個決定。如果回報漏水的人少於 ${pc(M.INTERVIEW.bar)},問題就無法獲得驗證,創辦人就得回到循環的起點。商業畫布專案要求提出同樣的證據,而考試要求你加以說明。</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: "設計思考循環",
  },
  {
    kicker: '1.5', title: "價值觀、核心能力、願景與使命", sub: "引導企業選擇的事物",
    body: `
      <p class="lede"><b>核心價值</b>是引導個人或企業行動的根本信念與原則:例如${M.VALUES.join(', ')}。企業傳達這些價值,是為了讓員工對齊共同的目標,並引導決策者採取與這些信念一致的行動方向。</p>
      <p><b>核心能力</b>是讓個人或企業勝過對手並取得競爭優勢的能力、技能與專業知識:例如${M.COMPETENCIES.join(', ')}。企業在決定追求哪些機會、如何分配資源以滿足顧客需求時,會考慮這些能力。圖中,擅長${M.COMPETENCIES[M.OWN[0]]}和${M.COMPETENCIES[M.OWN[1]]}的${K},打開了運用這些能力的門,並放棄${M.OPPS[1].k}。</p>
      <p>人也一樣:你自己的價值觀和能力,會影響你追求什麼樣的教育、職涯和工作。</p>
      <p><b>願景宣言</b>是對企業核心價值與願望的簡潔描述。<b>使命宣言</b>則說明企業做什麼,以及它將如何達成長期目標。Kestrel 的(假設):</p>
      <ul><li>願景:「${M.VISION}」</li><li>使命:「${M.MISSION}」</li></ul>
      <p>兩份宣言都告訴員工和經理人應該引導他們決策的長期目標與價值觀,讓他們有共同的目標感。它們也告訴潛在顧客和投資人這家企業代表什麼。</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: "價值觀、核心能力、機會",
  },
  {
    kicker: '1.5', title: "目標:利潤與宗旨", sub: "企業、社會企業、非營利組織",
    body: `
      <p class="lede">企業追求達成並提高利潤、實現其所宣示的使命與目標,並長期保持競爭力與永續經營。利潤是營收減去成本,所以企業可以靠提高營收、削減成本,或兩者並行來改善利潤。</p>
      <p>圖中比較三個組織一年的情況(假設數字):</p>
      ${orgTable}
      <ul>
        <li><b>企業</b>把利潤留給它的所有人。當${K}削減 ${$(M.LIFT)} 的成本,利潤就從 ${$(M.PROFIT[0])} 升到 ${$(M.PROFIT[0] + M.LIFT)};提高同樣金額的營收也會有同樣的效果。</li>
        <li><b>社會企業</b>在創造利潤的同時,也追求社會目標。它對社會挑戰的影響,可以透過它的產品、營運或財務模式產生:這裡是${M.ORGS[1].who}。</li>
        <li><b>非營利組織</b>是為公共利益服務,而不是替所有人賺取利潤。依法,任何盈餘(超過成本的營收)都必須再投入該組織。非營利組織通常仰賴補助金和捐款:${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')}構成這家食物銀行的 ${$(M.ORGS[2].rev)}。</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: "三種目標",
  },
  {
    kicker: '1.6', title: "商業倫理", sub: "鼓勵道德行為;面對兩難",
    body: `
      <p class="lede">不道德的行為,例如偽造或隱瞞資訊、濫用公司財產,或傷害員工或顧客,可能發生在企業的每個層級。<b>激勵結構</b>可能誘使人不道德地為自己謀取利益:只依銷售額發放的獎金,可能獎勵隱瞞產品瑕疵的行為。</p>
      <p>企業用<b>行為準則</b>、道德準則的訓練、對違反道德行為的內部處分,以及以身作則的領導者,來鼓勵道德行為。道德的做法也能吸引顧客和員工,並建立品牌忠誠度,而企業如何回應不道德行為或兩難處境,會影響它與顧客和員工的關係、公眾形象和利潤。</p>
      <p>當透明、公平或同理心等核心價值,與另一項價值或企業目標互相衝突時,就會出現<b>道德兩難</b>。${K}(假設)發現一批 ${M.LIDS.n.toLocaleString('en-US')} 個瓶蓋中,每 ${1 / M.LIDS.bad} 個就有 1 個有瑕疵:大約有 ${M.BAD} 個水瓶會漏水。更換每一個瓶蓋要花 ${$(M.RECALL)}。</p>
      <p>領導者會衡量每種回應對<b>內部利害關係人</b>(直接參與企業營運、決策與結果的人:所有人、經理、員工)和<b>外部利害關係人</b>(企業之外、與其決策有切身利害的人:顧客、政府機關、社區成員)的影響,以及對聲譽和文化的影響。一種做法是衡量每個群體的利益與成本,並選擇總利益最大或總損害最小的回應:</p>
      ${ethicsTable}
      <p>另一種做法是選擇最符合企業願景與目標的回應。這裡兩種做法都指向召回。</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: "權衡一個兩難處境",
  },
  {
    kicker: '1.7', title: "企業組織的形式", sub: "控制權、責任與資金",
    body: `
      <p class="lede">企業組織的主要類型有<b>獨資</b>、<b>合夥</b>、<b>有限責任公司</b>(LLC)和<b>公司</b>。</p>
      ${formTable}
      <ul>
        <li>以獨資、合夥或 LLC 形式組織時,所有人保有對決策和利潤的控制權。但這些企業取得資金的管道較少,可能限制它們成長的程度。</li>
        <li>獨資業主和合夥人對企業的所有債務和義務負<b>個人責任</b>:債權人可以求償他們自己的儲蓄和財產。以 LLC 形式組織可以避免這種個人責任。圖中,除非有限責任這面盾牌(藍色)擋下,否則債務(紅色)會波及所有人。</li>
        <li>當企業成為公司時,它的所有人會把決策的控制權交給<b>股東</b>和選出的<b>董事會</b>。公司通常有最多的資金管道和最大的成長空間,而且是公司本身,而不是個別所有人,控制利潤並承擔債務。</li>
      </ul>
      <p>獨資、合夥或 LLC 的所有人,從企業的利潤中獲得收入,因此也承擔它的風險。</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: "誰要負責",
  },
  {
    kicker: '1.7', title: "角色與部門", sub: "從身兼多職到組織圖",
    body: `
      <p class="lede"><b>獨資業主</b>對企業的每個部分負主要責任,可能扮演許多角色:${M.HATS.join(', ')}。<b>合夥人</b>分擔這些責任,也扮演許多角色,通常依每位合夥人的專長與興趣來劃分。</p>
      <p>隨著企業成長,它需要更多具備特定技能的員工,許多企業會把角色組織成<b>專業部門</b>(或團隊)。執行長等<b>高階主管</b>負責整體的願景、營運、策略與績效;<b>經理</b>領導各部門,並向高階主管報告;在公司中,高階主管則向董事會和股東報告。各部門在自己的職能領域累積專業,這有助於企業有效率且有成效地滿足顧客的需求:</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>更精確地說,銷售與行銷負責吸引並留住顧客;研究與開發負責創新,以更好地滿足顧客的需求;營運負責執行製造商品或開發服務,並把它們送到顧客手中的技術流程;會計負責監控財務健全度;財務負責建議改善績效的策略;人力資源則確保員工具備製造、行銷、銷售產品和管理資金所需的知識、技能與能力。</p>
      <p>當<b>外包</b>某項職能給另一家企業可能提高效率或降低成本時,企業可以這麼做,例如缺少具備適當技能的員工,或自己的人力成本很高。${K}把${M.OUTSOURCE}。</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: "一個組織逐漸成長",
  },
  {
    kicker: '1.8', title: "生產流程", sub: "手工或大量生產",
    body: `
      <p class="lede">企業為生產並配送其商品與服務建立流程。製造商品的企業在兩大類流程之間做選擇。</p>
      <ul>
        <li><b>手工流程</b>需要熟練的勞力和對細節的注意。</li>
        <li><b>大量生產流程</b>通常使用技術、組裝線和機器,製造較大量的商品。</li>
      </ul>
      <p>圖中把兩者並排,以${K}為例(假設數字,每月以 ${M.DAYS} 個工作天計):</p>
      ${makeTable}
      <p>在選擇流程時,企業會衡量顧客的優先考量(品質、價格、客製化)、自己的核心能力,以及競爭環境。想要刻字、獨一無二禮物的顧客,可能願意為手工水瓶付 ${$(M.MAKE[0].cost)} 或更多;在網路上比價的學生,想要的是大量生產才做得到、每個成本 ${$(M.MAKE[1].cost)} 的 ${$(M.VAL.price)} 水瓶。</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: "手工與大量生產",
  },
  {
    kicker: '1.8', title: "供應鏈", sub: "從原物料到顧客",
    body: `
      <p class="lede"><b>供應鏈</b>把所有參與生產與配送產品的人連在一起,從取得原物料到把產品送到最終顧客手上。它可以是在地、區域或全球性的。</p>
      <p>對<b>商品</b>來說,原物料和零組件(例如電腦晶片,或 Kestrel 的鋼材和瓶蓋)先被取得並運送到製造設施,由工人和設備把它們做成成品。成品可能送到倉庫,再送到配銷中心或零售店,然後到顧客手中。圖中的這筆訂單要花 ${M.TRANSIT} 天(假設)。對<b>服務</b>來說,企業要取得親自或以虛擬方式提供服務所需的員工、資源和交付系統。</p>
      <p>在選擇供應商時,企業會衡量成本、品質、效率、便利性和風險。天然災害、政局不穩、資源短缺、生產失誤和供應商的聲譽,都可能延遲交貨或提高成本,威脅競爭優勢和利潤:圖中,${M.DELAY.what},多耗了 ${M.DELAY.days} 天。</p>
      ${supplierTable}
      <p>企業的競爭優勢策略會塑造它的供應鏈:</p>
      <ul>
        <li><b>低價</b>:大量生產,以及為降低成本而建立的供應鏈,使用較便宜的資源和更有效率的流程。有些企業會進行<b>規模化</b>,建立新的、產能更高或更有效率的供應鏈,使營收的增幅大於成本的增幅。Kestrel 的新生產線使營收從 ${$(SB.rev)} 增加到 ${$(SA.rev)}(增加 ${$(SA.rev - SB.rev)}),而成本增加 ${$(SA.cost - SB.cost)}。</li>
        <li><b>高品質</b>,以手工或大量生產達成:高品質的資源和生產方法,例如供應商 B 較低的不良率。</li>
        <li><b>進入障礙</b>:獨家或限制性的協議,例如不得把零件賣給對手的供應商,或不得上架對手產品的零售商。</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: "商品的供應鏈",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: "商業畫布專案的六個組成部分。課程的第 1–4 單元逐單元把它們填滿。", facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: "第 1 單元的各項成果,各自放到它的組成部分上。", facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: "企業不選擇服務的潛在顧客,各有各的問題。", facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: "企業選擇的顧客:他們的問題正是它的產品所要解決的。", facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `${M.CO}的產品:防漏、保溫水瓶(假設)。`, facts: () => [['price', $(M.VAL.price)], ["生產成本", $(M.VAL.cost)]] },
  buyer: { text: "顧客購買;消費者使用。這裡他們是不同的人。", facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: "企業生產一個水瓶的成本。", facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: "獲取的價值:價格高於生產成本的部分。", facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: "顧客得到的、高於他們所付價格的價值。", facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: "每個水瓶的美元金額,在成本、價格和價值處標上刻度。", facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: "一品脫草莓的價格,每階一美元(假設)。", facts: () => [] },
  sellers: { text: "賣方追求較高的價格,以獲取利潤。", facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: "買方追求較低的價格,以節省開支。", facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: "通行的市場價格,買方與賣方的壓力在此交會。", facts: () => [['price', $(M.PRICE)]] },
  markets: { text: "四個市場,從競爭最激烈到最不激烈。", facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: "進入障礙:讓新公司難以競爭的阻礙。", facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: "一家試圖進入的新公司。", facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ["進入者", m.entry], ["企業如何取勝", m.how]]; } },
  firm: { text: `${M.CO},處在它的商業環境之中(假設)。`, facts: () => [] },
  factors: { text: "六個 PESTEL 因素,每一個都是來自企業外部的力量。", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? "機會" : "威脅"]]; } },
  push: { text: "該因素的推力:藍色是機會,紅色是威脅。", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: "一家產地直送餐廳對兩個城鎮的 PESTEL 評分,從 −2 到 +2(假設)。", facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: "每個城鎮六項評分的總和。", facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: "在賣出第一個之前,推出所需的資源:財務、實體和人力資源。", facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `每賣出一個水瓶,可為推出成本貢獻 ${$(M.MARGIN)}。`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ["帶來", $(c.units * M.MARGIN)]]; } },
  gap: { text: "差額:銷售足以彌補成本時是利潤,不足時是短缺。", facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: "設計思考流程:驗證問題、發展解決方案、用 MVP 驗證,如果證據顯示需要,就再走一輪。", facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: "構想在流程中前進。", facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: "每次測試的結果,對照其假設所要求的比例(假設)。", facts: () => [['problem', `${M.INTERVIEW.n} 中的 ${M.INTERVIEW.yes}(${pc(M.share(M.INTERVIEW))});門檻 ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.n} 中的 ${M.MVP.yes}(${pc(M.share(M.MVP))});門檻 ${pc(M.MVP.bar)}`]] },
  values: { text: "核心價值:引導行動的信念與原則。", facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: "核心能力:讓企業勝過對手的能力。藍色:Kestrel 自己的。", facts: () => M.OWN.map(i => ["Kestrel", M.COMPETENCIES[i]]) },
  opps: { text: "企業衡量的各個機會。", facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ["運用", o.uses >= 0 ? M.COMPETENCIES[o.uses] : "不符合它的任何核心能力"]]; } },
  pointer: { text: "選擇:追求一個能運用企業最擅長之事的機會。", facts: () => [] },
  revenue: { text: "一年的營收(假設)。", facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: "一年的成本(假設)。", facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: "超過成本的營收:所有人的利潤,或非營利組織依法再投入的盈餘。", facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])},到 ${o.to}`]) },
  firm2: { text: `${M.CO},面對一批有瑕疵的產品(假設)。`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ["召回成本", $(M.RECALL)]] },
  internal: { text: "內部利害關係人:直接參與企業營運、決策與結果。", facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: "外部利害關係人:在企業之外,與其決策有切身利害。", facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: "每種回應對每個利害關係人群體的利益或損害:一種判斷,−3 到 +3。", facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: "各利害關係人的總計:依這種做法,總利益最大或總損害最小者勝出。", facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: "企業組織的四種主要類型。", facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: "所有人:一位獨資業主、合夥人、LLC 成員,或許多股東。", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: "有限責任:是企業而不是它的所有人,為其債務負責(LLC 和公司)。", facts: () => M.FORMS.map(f => [f.k, f.shield ? "有限責任" : "負個人責任"]) },
  funding: { text: "取得資金的管道:公司最多(示意高度)。", facts: () => [] },
  debt: { text: "企業欠下的一筆債務,以及債權人的求償範圍能延伸到哪裡。", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ["波及所有人", f.shield ? 'no' : 'yes']]; } },
  founder: { text: "獨資業主身兼每一個角色。", facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: "高階領導層:執行長,向董事會和股東負責。", facts: () => [] },
  depts: { text: "各專業部門,每個由一位經理領導,並向高階主管報告。", facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: "為了效率或降低成本而交給另一家企業的職能。", facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: "手工流程:熟練的勞力和對細節的注意(假設數字)。", facts: () => [["一天", `${M.MAKE[0].per}`], ["每個水瓶的成本", $(M.MAKE[0].cost)]] },
  line: { text: "大量生產:技術、組裝線和機器(假設數字)。", facts: () => [["一天", M.MAKE[1].per.toLocaleString('en-US')], ["每個水瓶的成本", $(M.MAKE[1].cost)]] },
  stations: { text: "商品的供應鏈,從原物料到顧客(假設的天數)。", facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: "一筆訂單沿著供應鏈移動。", facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `受到中斷:${M.TRANSIT + M.DELAY.days} 天` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: "供應鏈風險:延遲與成本。", facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};

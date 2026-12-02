// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const camP = (key, el = 16, y = 0, dist = 28) => ({ target: [ST[key], y, 0], az: -6, el, dist });

const [A, Bp] = M.PLANS, [ana, ben] = M.SAVERS;
const stubTable = tbl(['line', "這張薪水", 'kind'], [["總薪資", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "自願、稅前" : 'mandatory']), ["<b>實領薪資</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["應稅所得", "其中每一美元適用的稅率"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "$ 每月", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>實領薪資</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "每年保費", 'deductible', "沒有帳單", `${usd0(M.DED_CROSS)} 的帳單`, `${usd0(3000)} 的帳單`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "$400 借 14 天的成本", "換算成年利率"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["由誰支付", "$ 每年"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>一年的費用</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "每月還款額", 'payments', "利息總額"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "預期報酬"], M.ASSETS.map(a => [a.name, a.insured ? "無:有承保" : `±${a.risk} 個百分點`, `${a.ret}%`]));
const pathTable = tbl(["第幾年之後", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["60/40 混合", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "第 6 章", title: "個人目標、預算與投資", sub: "從薪水到計畫",
    body: `
      <p class="lede">家庭的長期目標,像是學位、房子、退休、一份禮物,都要從薪水支付:在繳稅之後、花費之後,也在時間對儲蓄發揮作用之後。</p>
      <p>本章跟著一位假設的上班族 Maya,從她的薪資單走到她的計畫。先看她拿到薪水之前就被扣掉的部分:所得稅、薪資稅,以及她選擇的福利。接著看她怎麼處理剩下的錢:預算、為她承受不起的損失投保,以及為數十年後的目標而投資的儲蓄。</p>
      <p>這張圖說明順序為什麼重要。${ana.name} 從 ${ana.from} 歲到 ${ana.to - 1} 歲每年存 ${usd0(M.CMP.per)},然後停手;${ben.name} 從 ${ben.from} 歲到 ${ben.to - 1} 歲每年存同樣的金額。假設年報酬率 ${pc(M.CMP.rate, 0)},${ana.name} 投入 ${usd0(M.PUT_IN[0])},到 ${M.CMP.end} 歲有 ${usd0(M.AT65[0])};${ben.name} 投入 ${usd0(M.PUT_IN[1])},卻只有 ${usd0(M.AT65[1])}。早期的十年勝過晚期的三十年。</p>
      <p>這是 AP 企業與個人理財的第 5 單元。它不在 AP 考試範圍內,可能在考試之後才教。這個單元包含<b>財務顧問專案</b>(Financial Advisor Project):學生扮演一個虛構家庭的顧問,分析它的收入、稅、支出、保險與投資,並針對它的教育、住房、退休與捐贈目標提出計畫建議。</p>
      <p>除非註明出處,本章的每個人、方案、利率與報酬都是假設的。這裡的內容不是關於該買什麼的建議。</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "早期的十年,晚期的三十年",
  },
  {
    kicker: '5.1', title: "個人繳納的稅", sub: "所得稅、資本利得稅、薪資稅、財產稅、銷售稅",
    body: `
      <p class="lede">個人要向聯邦、州與地方政府繳稅。稅的種類與金額,各州不同。</p>
      <ul>
        <li><b>所得稅</b>:把收入的一個百分比繳給政府。對員工來說,每張薪水的一部分會被雇主<b>扣繳</b>(withheld)並代為送出。每年家庭要申報一次<b>所得稅申報表</b>:還欠多少就補繳,如果扣太多,就拿到<b>退稅</b>。自營工作者沒有雇主代扣,所以自己繳稅,通常分季預繳。</li>
        <li><b>資本利得稅</b>:針對<b>資本利得</b>課稅,也就是股票或房子這類資產以高於成本的價格賣出時的獲利。它與所得申報在同一份年度申報表上,稅率通常比所得稅低:持有超過一年的資產,聯邦稅率依收入為 ${M.LTCG.join('%, ')}%。</li>
        <li><b>薪資稅</b>:從薪資中扣繳,用來資助特定的政府保險計畫(下一頁)。</li>
        <li><b>財產稅</b>:針對房子、土地,某些地方還包括車子的價值課徵,由郡或市開單。一棟 ${usd0(M.PROP.value)} 的房子,稅率 ${pc(M.PROP.rate)},每年要繳 ${usd0(M.PROP_TAX)},可以一年繳、一年繳 2 次或每月繳(常包含在房貸月付額裡)。</li>
        <li><b>銷售稅</b>:針對購買商品的價格課徵,由商店代收後送交給州。稅率 ${pc(M.SALES.rate, 0)} 時,一件 ${usd0(M.SALES.price)} 的夾克要 ${usd(M.SALES.price + M.SALES_TAX)}。</li>
      </ul>
      <p>各州不同:有些州,像德州與佛羅里達州,不對薪資課稅;少數州,像奧勒岡州與新罕布夏州,沒有州銷售稅。家庭住在哪裡,會改變它繳多少稅。</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "5 種稅,5 個收稅單位",
  },
  {
    kicker: '5.1', title: "薪資稅", sub: "社會安全與聯邦醫療保險(Medicare)",
    body: `
      <p class="lede">某些<b>薪資稅</b>用來資助特定的政府保險計畫。它們從每張薪水中扣繳,雇主還要付相同的另一半。</p>
      <p>在美國,最大的是 FICA 稅(IRS,2026):</p>
      <ul>
        <li><b>社會安全</b>(Social Security),支付退休、身心障礙與遺屬給付:員工付工資的 ${pc(M.FICA.ss)},雇主也付 ${pc(M.FICA.ss)},計算到每年的工資上限為止(2026 年為 ${usd0(M.FICA.base2026)})。</li>
        <li><b>聯邦醫療保險</b>(Medicare),主要給 65 歲以上者的健康保險:雙方各付 ${pc(M.FICA.med, 2)},對所有工資課徵(另外,員工超過 ${usd0(M.FICA.addAt)} 的工資部分,再多付 ${pc(M.FICA.addMed)})。</li>
      </ul>
      <p>所以員工看到工資被扣 ${pc(M.FICA_EMP, 2)},雇主還要另外再付 ${pc(M.FICA_EMP, 2)}。<b>失業保險</b>(unemployment insurance)支付失去工作的勞工,資金來自雇主繳給聯邦與州政府的薪資稅。</p>
      <p><b>自營工作者</b>與獨立承包人同時是員工也是雇主,所以兩邊都要自己付:${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)},對大部分的淨所得課徵。如果承包人談到的報酬和員工一樣,實際到手的會比較少。</p>
      <p>在 Maya 的 ${usd0(M.GROSS)} 薪水上,社會安全與聯邦醫療保險分別拿走 ${usd(M.SS)} 與 ${usd(M.MED)}(是 ${usd0(M.FICA_W)} 的 ${pc(M.FICA_EMP, 2)},不是 ${usd0(M.GROSS)} 的:她的健康保險保費免稅,薪資單上看得到)。</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "一半來自她,一半來自她的雇主",
  },
  {
    kicker: '5.1', title: "累進所得稅", sub: "邊際稅率與平均稅率",
    body: `
      <p class="lede">美國聯邦所得稅與部分州的所得稅是<b>累進的</b>:收入越高的家庭,稅率越高。</p>
      <p>所得依<b>級距</b>(bracket)課稅。每個稅率只適用於落在該級距內的那些美元。圖中用的是簡化的假設稅率表(真正的聯邦稅率表有 7 個級距,從 10% 到 37%,每年調整):</p>
      ${bracketTable}
      <p>應稅所得 ${usd0(x1)} 要繳 ${egTax(x1)} = ${usd0(M.taxOn(x1))}。${usd0(x2)} 則要繳 ${egTax(x2)} = ${usd0(M.taxOn(x2))}。</p>
      <ul>
        <li><b>邊際稅率</b>是下一塊錢適用的稅率:${usd0(x1)} 時是 ${pc(M.marginal(x1), 0)},${usd0(x2)} 時是 ${pc(M.marginal(x2), 0)}。就是那些紅色階梯。</li>
        <li><b>平均稅率</b>是總稅額除以應稅所得:${pc(M.avgRate(x1))} 與 ${pc(M.avgRate(x2))}。就是那條藍色曲線,它永遠在階梯之下。</li>
      </ul>
      <p>應繳稅額是到該所得為止、階梯下方的紅色面積。加薪跨進更高的級距,只會讓超過那條線的部分多繳稅:賺得更多,繳完所得稅後不會變少。</p>
      <p>一個家庭繳多少稅,取決於它的收入,以及它的<b>扣除額</b>與<b>稅額抵減</b>(下一頁)。</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "每個稅率只管自己那段的錢",
  },
  {
    kicker: '5.1', title: "扣除額與稅額抵減", sub: "為什麼 2 份收入可能要繳不同的稅",
    body: `
      <p class="lede"><b>租稅扣除額</b>(tax deduction)會減少應稅所得,因此減少應繳稅額。<b>稅額抵減</b>(tax credit)則直接減少應繳稅額,一塊錢抵一塊錢。</p>
      <p>家庭可能符合資格的扣除額,包括房貸利息、退休帳戶的提撥、捐給慈善機構的款項、已繳的州與地方稅,以及部分醫療支出。大多數家庭採用固定的<b>標準扣除額</b>,而不逐項列出(itemize)這些項目,除非逐項加總更大。</p>
      <p>稅額抵減包括兒童稅額抵減、兒童與受扶養者照顧抵減、大學費用的教育抵減,以及政府想鼓勵的特定購買的抵減。</p>
      <p>以簡化稅率表上 ${usd0(M.CR.x)} 的應稅所得為例:稅額 ${usd0(M.taxOn(M.CR.x))}。</p>
      <ul>
        <li>${usd0(M.CR.amt)} 的<b>扣除額</b>(藍色)讓她的應稅所得變成 ${usd0(M.CR.x - M.CR.amt)}。這些錢本來要按她的邊際稅率 ${pc(M.marginal(M.CR.x), 0)} 課稅,所以稅額減少 ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}。</li>
        <li>${usd0(M.CR.amt)} 的<b>抵減</b>(紅色)不動應稅所得,直接從稅額中扣掉 ${usd0(M.CR_CRED)}:${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}。</li>
      </ul>
      <p>同樣金額的抵減,價值比扣除額高;而扣除額對級距較高的家庭價值更大。所以 2 個收入相同的家庭,可能要繳差別很大的稅。</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "沿著曲線,或直直落下",
  },
  {
    kicker: '5.1', title: "薪資單", sub: "總薪資、扣除項目、實領薪資",
    body: `
      <p class="lede"><b>薪資單</b>列出<b>總薪資</b>、從中扣掉的<b>扣除項目</b>,以及<b>實領薪資</b>:也就是這張薪水支票的金額。</p>
      <p><b>總薪資</b>是這個發薪期間賺到的全部。它可能來自按發薪期間分攤的年薪、工作時數乘以時薪、約定的金額,或佣金之類的其他方式。Maya 年薪 ${usd0(M.PAY.salary)},每 2 週發一次薪:${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}。</p>
      ${stubTable}
      <ul>
        <li><b>強制扣除項目</b>(紅色)是法律規定、由雇主代扣的:聯邦、州與地方所得稅,以及薪資稅。她的共 ${usd(M.MANDATORY)}。</li>
        <li><b>自願扣除項目</b>(藍色)用來支付她選擇的福利:健康保險、健康或受扶養者照顧的儲蓄計畫、人壽保險、退休儲蓄、工會會費。她的共 ${usd(M.VOLUNTARY)}。</li>
      </ul>
      <p>有些扣除項目是<b>稅前</b>的:那筆收入不計入應稅所得。她的 ${usd0(M.K401)} 401(k) 提撥現在不用當作所得課稅,為她省下約 ${pc(M.marginal(M.YEAR_TAXABLE), 0)} 聯邦稅加 ${pc(M.PAY.state, 0)} 州稅,共 ${usd(M.K401_SAVE)}:存下 ${usd0(M.K401)},實領薪資只少 ${usd(M.K401 - M.K401_SAVE)}。這就是存錢的誘因。(她的健康保險保費也免繳社會安全與聯邦醫療保險稅;401(k) 則不免。)</p>
      <p><b>實領薪資</b> ${usd(M.NET)},是她總薪資的 ${pc(M.NET / M.GROSS, 0)}。年底報稅時結清:代扣了 ${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)},而 ${usd0(M.YEAR_TAXABLE)} 的應稅所得(扣除 ${usd0(M.STD)} 標準扣除額之後)應繳 ${usd(M.YEAR_TAX)},退稅 ${usd(M.REFUND)}。</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "總薪資,降到實領薪資",
  },
  {
    kicker: '5.1', title: "預算", sub: "規劃一個月的實領薪資",
    body: `
      <p class="lede"><b>預算</b>從<b>淨</b>收入來規劃花費與儲蓄,淨收入是家庭實際收到的錢,不是總薪資。</p>
      <p>Maya 的 ${M.PAY.periods} 張 ${usd(M.NET)} 薪水,合計每月 ${usd(M.MONTH_NET)}(${usd(M.NET)} × ${M.PAY.periods} ÷ 12)。她的計畫:</p>
      ${budgetTable}
      <ul>
        <li><b>需要</b>(房租、食物、交通、保險、債務還款)排第一;<b>想要</b>可以刪減。她的需要是 ${usd0(M.NEEDS)},佔實領薪資的 ${pc(M.NEEDS / M.MONTH_NET, 0)};想要是 ${usd0(M.WANTS)}。</li>
        <li><b>固定</b>支出(房租、保險、貸款還款:${usd0(M.FIXED)})每個月都一樣;<b>變動</b>支出會變動,通常是預算刪減的地方。</li>
        <li>剩下的 ${usd(M.SAVE)} 是<b>儲蓄</b>,這還是在每張薪水已經存進 401(k) 的 ${usd0(M.K401)} 之外。先存錢、發薪日自動轉帳,就不會被花掉。</li>
      </ul>
      <p>常見的經驗法則是 <b>50/30/20</b>:實領薪資的 50% 用於需要,30% 用於想要,20% 用於儲蓄。Maya 光房租就佔實領薪資的 ${pc(M.RENT_SHARE, 0)},所以她的需要遠超過 50%:在高生活費的城市,這個法則是拿來比較的基準,不是法律。</p>
      <p>儲蓄分層次:先是<b>緊急預備金</b>,常是 3 到 6 個月的需要支出(她是 ${usd0(M.EMERGENCY[0])} 到 ${usd0(M.EMERGENCY[1])}),然後才是 5.3 的長期目標。</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "實領薪資,分配",
  },
  {
    kicker: '5.2', title: "可保風險", sub: "人身、財產與責任風險",
    body: `
      <p class="lede">個人面臨財務與身體上的風險:造成昂貴損害的車禍、讓人無法工作的疾病。保險用一個價格,把其中一部分風險轉給保險公司。</p>
      <p><b>可保風險</b>是偶然造成的潛在損失,例如意外或風暴,而且是<b>可量化</b>、<b>可用統計預測</b>的:保險公司可以估計損失發生的機率有多高、會花多少錢。(賭博或投資賠錢不可保:那是自己選的,不是偶然。)</p>
      <p>這張圖是假設有 ${M.POOL.n} 位駕駛人。每人一年內有 ${pc(M.POOL.p, 0)} 的機率發生 ${usd0(M.POOL.loss)} 的損失,所以每位駕駛人的預期損失是 ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}。沒人知道哪些駕駛人會出車禍,但在 ${M.POOL.n} 人當中大約有 ${M.POOL.n * M.POOL.p} 人會。每人付保費 ${usd0(M.POOL.premium)}:收進 ${usd0(M.POOL_IN)},理賠付出 ${usd0(M.POOL_OUT)},剩下 ${usd0(M.POOL_LEFT)} 給保險公司的成本與利潤。每位駕駛人用一筆確定的 ${usd0(M.POOL.premium)},換掉不確定的 ${usd0(M.POOL.loss)}。</p>
      <p>可保風險有 3 種:</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}風險</b>:${d}。</li>`).join('')}
      </ul>
      <p>責任風險可能是最大的:魯莽駕駛撞壞停著的車,或撞傷行人,駕駛人就要為別人的損失負責。</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "多數人替少數人付錢",
  },
  {
    kicker: '5.2', title: "保險的種類", sub: "保費、理賠與保障",
    body: `
      <p class="lede">保險保護人們不因可保風險而蒙受財務損失。買方為一份<b>保單</b>支付<b>保費</b>(每年、每半年或每月),保單有選定的<b>保障</b>金額;發生損失後提出<b>理賠申請</b>,就能獲得補償。</p>
      <ul>
        <li><b>健康保險</b>補償醫療上必要的照護,有時也包括預防性照護。它常是員工福利,由雇主付一部分或全部保費。</li>
        <li><b>汽車保險</b>涵蓋保戶自己車子的損害,以及作為責任險時,駕駛人對他人造成的損害與傷害。</li>
        <li><b>屋主保險</b>與<b>租屋者保險</b>涵蓋房屋或裡面的財物,以及對他人受傷的責任,例如訪客跌倒。</li>
        <li><b>人壽保險</b>在被保險人死亡時,把一筆錢付給指定的<b>受益人</b>,用來取代失去的收入、支付後事費用,或供應受扶養者未來的需要。</li>
        <li><b>延長保固</b>與昂貴商品(例如車子和家電)的服務合約,就像是針對那一件商品的保險。</li>
      </ul>
      <p>圖中每份保單顯示它所涵蓋的風險,藍色:人身、財產、責任。汽車險是 3 種都涵蓋的那一種。</p>
      <p>有些保險是<b>強制的</b>,規定因州與國家而異。美國大部分的州要求有汽車責任險,而提供房貸的放款人要求屋主替房產投保。</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "每份保單涵蓋什麼",
  },
  {
    kicker: '5.2', title: "選擇保障", sub: "保費、自負額與風險容忍度",
    body: `
      <p class="lede">一個家庭需要多少保險,取決於法律規定、它的<b>風險容忍度</b>,以及<b>受扶養者</b>的人數。大致上,是決定自己要承擔多少風險。</p>
      <p><b>自負額</b>(deductible)是保戶在保險公司給付之前,自己要先付的損失金額。自負額越高,保費越低。2 個假設的健康保險方案(已簡化:超過自負額之後,方案付全部):</p>
      ${planTable}
      <p>沒有帳單時,高自負額方案便宜 ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))}。帳單很大時,低自負額方案便宜 ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))}。帳單是 ${usd0(M.DED_CROSS)} 時,兩者花費相同。</p>
      <ul>
        <li><b>風險容忍度低</b>的人,可能會以較高的保費買更完整的保障,以避免日後的意外支出。</li>
        <li><b>風險容忍度較高</b>(而且有儲蓄可以應付)的人,可能買較少的保障或較高的自負額,明白緊急狀況可能讓自己多掏錢。</li>
        <li>有受扶養者的家庭需要更多:家庭健康保障、更多要投保的車、更多為他們提供生活的人壽保險。</li>
      </ul>
      <p>行為風險越低,保費越低:良好的駕駛紀錄會降低汽車保費;不吸菸會降低壽險保費。而在申請書上說謊或偽造理賠,就是<b>保險詐欺</b>,是犯罪;保險銷售員誤導保單或其給付內容,也是。</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "現在付,還是發生了才付",
  },
  {
    kicker: '5.2', title: "防範詐騙", sub: "掠奪性放款、網路釣魚、身分盜用",
    body: `
      <p class="lede">家庭面臨個人與財務上的風險,來自<b>掠奪性放款</b>(欺騙與強勢的銷售手法)與<b>詐騙</b>:網路釣魚、身分盜用與線上騙局。</p>
      <p>掠奪性貸款會隱藏它的成本。借 ${usd0(M.LOAN.amt)}、為期 ${M.LOAN.days} 天的 3 種假設做法:</p>
      ${loanTable}
      <p>發薪日貸款的 ${usd0(M.LOANS[2].fee)} 費用看起來不多,但 2 週就是 ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)}:${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = ${pc(M.PAYDAY_APR, 0)} 的年利率。一再展期,費用累積的速度比還款還快。</p>
      <p>要防範掠奪性放款:比較多個來源的<b>貸款條件</b>,看它們的年百分率(APR);<b>抵抗催促</b>你趕快答應的壓力;簽約前先向<b>非營利信用諮詢機構</b>請教。</p>
      <p>要防範詐騙:</p>
      <ul>
        <li>判斷一個優惠是否可信:保證報酬、需要付費才能領的獎品、急迫的期限,都是警訊。</li>
        <li>別回應你沒預期的電話、簡訊或電子郵件而透露個人或財務資訊(<b>網路釣魚</b>);請用你已知的電話號碼聯絡該公司。</li>
        <li>到 3 大徵信機構<b>凍結</b>你的信用(依法免費),這樣就沒人能用你的名義開帳戶:這就是防範<b>身分盜用</b>。</li>
        <li>如果被詐騙了,要通報並尋求法律協助。</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "同樣的 $400,3 種價格",
  },
  {
    kicker: '5.3', title: "目標:教育與住房", sub: "支付大學費用、租屋或買房",
    body: `
      <p class="lede">長期目標常包括支付<b>高中後教育</b>(自己的或受扶養者的)、<b>買房</b>,以及為<b>退休</b>存錢。事先規劃,才負擔得起這些目標。</p>
      <p>要去哪裡讀、讀什麼,取決於職涯目標與可用的錢。大學通常用儲蓄、學生貸款、獎學金、補助金與工讀來混合支付。假設的一年:</p>
      ${collegeTable}
      <p>補助金與獎學金不用償還;貸款則必須連同利息償還。<b>聯邦學生貸款</b>的利率可能比<b>私人</b>貸款低、還款也更有彈性,有些還是<b>補貼型</b>:學生在學期間,由政府支付利息。</p>
      <p>要住哪裡、要租還是買,取決於偏好與金錢。買房要用儲蓄(<b>頭期款</b>)加上買方必須符合資格的<b>房貸</b>。月付額取決於貸款金額、還款期間與利率,而利率在貸款期間可能是<b>固定</b>的,也可能是<b>浮動</b>的。一棟 ${usd0(M.HOME.price)} 的房子付 ${pc(M.HOME.down, 0)} 頭期款,借 ${usd0(M.LOAN_AMT)},利率 ${pc(M.MORT.eg, 0)}:</p>
      ${mortTable}
      <p>15 年期貸款每月多付 ${usd0(M.PAY15 - M.PAY30)},但總共少付 ${usd0(M.INT30 - M.INT15)} 的利息。30 年期貸款的利率每變動 1 個百分點,月付額就變動約 ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)}。</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "月付額與利率",
  },
  {
    kicker: '5.3', title: "目標:退休與捐贈", sub: "退休收入來源、自動儲蓄、慈善",
    body: `
      <p class="lede">何時退休、屆時住在哪裡,取決於偏好、健康與可用的錢。退休收入通常同時來自多個來源。</p>
      <ul>
        <li><b>社會安全</b>(在美國):從 62 歲起每月領取的給付,延後領得越久給付越多,最晚到 70 歲。</li>
        <li><b>雇主提供的計畫</b>,例如 401(k),由薪資扣繳提撥,雇主常會配合提撥一筆。</li>
        <li><b>個人投資</b>,例如個人退休帳戶(IRA)。</li>
        <li>兼職工作的<b>持續收入</b>。</li>
      </ul>
      <p>圖中假設的夫妻領取 ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}:每月 ${usd0(M.RET_TOTAL)},對照 ${usd0(M.RET_NEED)} 的支出。如果沒有這些儲蓄層,光靠社會安全只能涵蓋 ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}。</p>
      <p>靠意志力存錢很難。<b>金融科技</b>把這個決定拿掉:<b>薪資扣繳</b>直接進退休計畫,或每個發薪日<b>自動轉帳</b>,比方說 ${usd0(M.AUTO.per)} 進儲蓄(一年 ${usd0(M.AUTO.per * M.AUTO.periods)},不知不覺就存下)。</p>
      <p>財務合併的夫妻,在把錢投入之前,先討論並同意長期目標,就能避免衝突。</p>
      <p><b>慈善捐贈</b>也是一個目標。要支持哪些組織、用什麼方式(一次性捐款、定期捐款,或寫在遺囑裡的<b>遺產</b>捐贈),取決於非營利組織的使命與影響力,是否符合捐贈者的價值觀。捐給符合資格的慈善機構,也可能可以抵稅。</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "來自四個來源的收入",
  },
  {
    kicker: '5.3', title: "金融資產", sub: "風險與預期報酬",
    body: `
      <p class="lede">為長期目標存下的錢,可以放在許多<b>金融資產</b>裡,它們的虧損風險與預期報酬各不相同。預期報酬越高,就一定伴隨越高的風險。</p>
      <ul>
        <li><b>儲蓄帳戶</b>與<b>定期存單</b>(CD):低風險。存款由聯邦政府承保(銀行是 FDIC,信用合作社是 NCUA),每位存款人在每家機構最高 ${usd0(M.FDIC)},而 CD 在固定期間內支付固定利率。報酬低。</li>
        <li><b>債券</b>:借給政府或公司、並支付利息的貸款。政府公債是最安全的之一。</li>
        <li><b>股票</b>:公司的所有權股份。股票的價值隨企業的成敗而起伏,所以風險較高,預期報酬也較高。</li>
        <li><b>共同基金</b>:匯集許多投資人的錢,投資於許多股票和/或債券。</li>
      </ul>
      ${assetTable}
      <p>這些數字只是示意,不是真實資料:真正的是它們的順序。有承保的儲蓄(藍色)風險為零、報酬最低;單一公司的股票波動最大。一檔含許多股票的基金,預期報酬幾乎和一支股票相同,波動卻不到一半,這是分散投資的第一個跡象(5.3,最後一頁)。</p>
      <p>買股票或債券需要<b>經紀商</b>。<b>折扣券商</b>收費較低、提供的建議也比<b>全方位服務</b>的公司少。</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "風險對報酬",
  },
  {
    kicker: '5.3', title: "複利", sub: "為什麼早開始會贏",
    body: `
      <p class="lede">從年輕開始儲蓄、並長期持有資產的人賺得更多,原因是<b>複利</b>:每一年的報酬,都建立在之前每一年的報酬之上。</p>
      <p>以假設的年報酬率 ${pc(M.CMP.rate, 0)} 來看,餘額每年成長為 1.07 倍:${usd0(1000)} 在 10 年後變成 ${usd0(1000 * 1.07 ** 10)},30 年後變成 ${usd0(1000 * 1.07 ** 30)}。成長一開始很慢,到最後很快。</p>
      ${tbl(['', 'saves', "投入", `${M.CMP.end} 歲時擁有`], M.SAVERS.map((s, i) => [s.name, `每年 ${usd0(M.CMP.per)},${s.from} 到 ${s.to - 1} 歲`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name} 在 ${ana.to} 歲停手,有 ${usd0(M.balance(ana, ana.to))},之後不再加碼。它複利成長 ${M.CMP.end - ana.to} 年:${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}。${ben.name} 投入的錢是她的三倍,最後卻落後 ${usd0(M.AT65[0] - M.AT65[1])}:他的錢成長的時間比較少。</p>
      <p>快速檢查:年報酬率為 <i>r</i>% 時,錢大約每 72 ÷ <i>r</i> 年翻一倍(<b>72 法則</b>):報酬率 7% 時,大約每 ${+(72 / 7).toFixed(1)} 年。</p>
      <p>複利對借款人也是同樣的運作:債務上沒還的利息,也會再生利息。</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "時間做了這些功夫",
  },
  {
    kicker: '5.3', title: "什麼會降低報酬", sub: "費用、稅、通貨膨脹與偏誤",
    body: `
      <p class="lede"><b>名目</b>報酬不是投資人實際留得住的。費用、稅與通貨膨脹各拿走一份,而投資人自己的偏誤可能拿走更多。</p>
      <ul>
        <li><b>費用</b>:買賣的交易手續費、基金的管理費、專業建議的費用。它們每年都會扣,所以也會複利。${usd0(M.DRAG.P)} 以 ${pc(M.DRAG.ret, 0)} 計算 ${M.DRAG.years} 年,每年 ${pc(M.DRAG.fee, 0)} 的費用會讓 ${usd0(M.D30[0])} 變成 ${usd0(M.D30[1])}。</li>
        <li>利息、股利與資本利得的<b>稅</b>。投資人會比較資產的報酬是否要課稅、稅率是多少:利息當作所得課稅;長期資本利得的稅率為 ${M.LTCG.join(', ')}%;有些帳戶(例如 401(k) 或 IRA)會延後或免除稅。</li>
        <li><b>通貨膨脹</b>會降低貨幣的購買力。<b>實質</b>(經通膨調整後)報酬約等於名目報酬減去通貨膨脹率:(1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}。扣掉費用與 ${pc(M.DRAG.infl, 0)} 的通貨膨脹後,${usd0(M.D30[1])} 買到的東西,只相當於今天 ${usd0(M.D30[2])} 買到的(紅色)。</li>
      </ul>
      <p>投資人在選擇資產時,會同時看名目報酬與實質報酬。</p>
      <p>常見的<b>行為偏誤</b>也會傷害報酬。<b>過度自信</b>讓投資人承擔不必要的風險,例如重押一支股票。<b>損失趨避</b>(對損失的感受強過等額的獲利)讓他們在下跌時賣出,把損失鎖定下來。</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "名目、扣費用後、實質",
  },
  {
    kicker: '5.3', title: "儲蓄與投資計畫", sub: "投資期間、風險容忍度、分散投資",
    body: `
      <p class="lede">為了追求長期目標,家庭要決定如何把錢分配到各種金融資產。它要考量每個目標會花多少錢、每個發薪期間能存多少、它的<b>投資期間</b>(time horizon)、它的<b>風險容忍度</b>,以及每種資產的預期報酬。</p>
      <p>圖中追蹤 ${usd0(10000)} 在 10 年間依假設報酬的變化,第 3 年發生一次崩盤:</p>
      ${pathTable}
      <ul>
        <li><b>長投資期間</b>可以持有風險較高、報酬較高的資產,因為有時間等它們在下跌後回升:10 年後,股票基金領先。</li>
        <li><b>短投資期間</b>偏向較安全的資產。第 ${M.MIX.need} 年需要用的錢,就得在股票剛跌 ${pc(PCT_STOCK_FALL, 0)} 之後賣出。</li>
        <li>風險容忍度低,適合有承保的儲蓄與 CD,報酬較低;容忍度較高,則適合股票與共同基金。</li>
      </ul>
      <p><b>分散投資</b>(diversification)是把錢分散到風險與預期報酬各不相同的資產。${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} 的混合配置在崩盤中只跌了 ${pc(PCT_MIX_FALL, 0)},最後仍成長到 ${usd0(M.PATHS[2][10])}:更高的長期報酬,又沒有過度的風險。</p>
      <p>投資人會拿自己的成果與<b>基準</b>(benchmark)比較,例如股票指數(S&amp;P 500,由 500 家美國大型公司組成)或債券指數。想要協助的人,會依執照、認證(例如 Certified Financial Planner)、學歷、經驗與費用,選擇<b>財務顧問</b>。</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "度過一次崩盤",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tx = s => M.TAXES[M.taxesAt(M.clk(s, 'taxes')).k];
const brx = s => M.brX(M.clk(s, 'brackets'));
const dl = s => M.dedL(M.clk(s, 'deduct'));
const mr = s => M.mortRate(M.clk(s, 'house'));
const age = s => M.cmpAge(M.clk(s, 'compound'));
const dt = s => M.dragT(M.clk(s, 'drag'));
const mt = s => M.mixT(M.clk(s, 'mix'));
const asset = s => M.ASSETS[M.assetAt(M.clk(s, 'assets')).k];
const pol = s => M.POLICIES[M.polAt(M.clk(s, 'policies')).k];
const taxFacts = { income: () => [["Maya 一年的扣繳", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["長期聯邦稅率", `${M.LTCG.join(', ')}%`], ["短期獲利", "當作所得課稅"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["評定價值", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["一年", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}:在 ${t.on};${t.who}。`, facts: taxFacts[t.k] }])),
  taxnow: { text: "輪到的那一種稅,從底座上升起。", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `社會安全:員工付工資的 ${pc(M.FICA.ss)},雇主付同樣的金額,計算到工資基數上限為止;自營工作者付 ${pc(2 * M.FICA.ss)}。`, facts: () => [["在 Maya 的薪水上", usd(M.SS)], ["工資基數,2026 年", usd0(M.FICA.base2026)]] },
  med: { text: `聯邦醫療保險:雙方各付所有工資的 ${pc(M.FICA.med, 2)};自營工作者付 ${pc(2 * M.FICA.med)}。`, facts: () => [["在 Maya 的薪水上", usd(M.MED)], ["超出部分,高於 " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "邊際稅率:應稅所得每多一塊錢適用的稅率。每個稅率只適用於它的級距之內。", facts: s => [['income', usd0(brx(s))], ["邊際稅率", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "平均稅率:總稅額除以應稅所得。它隨所得上升,但始終低於所適用的最高邊際稅率。", facts: s => [['income', usd0(brx(s))], ["平均變化率", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "應繳稅額:邊際稅率階梯下方的面積,一個級距一個級距累加。", facts: s => [["應稅所得", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "應稅所得:扣除稅前扣除項目,以及標準扣除額或逐項扣除額之後的所得。", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "簡化稅率表上的應繳稅額。它的斜率就是邊際稅率。", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `${usd0(M.CR.amt)} 的扣除額:應稅所得減少 ${usd0(M.CR.amt)},所以稅額減少的金額是邊際稅率乘以它。`, facts: () => [["邊際稅率", pc(M.marginal(M.CR.x), 0)], ["省下的稅", usd0(M.CR_DED)]] },
  cred: { text: `${usd0(M.CR.amt)} 的抵減:稅額本身減少 ${usd0(M.CR.amt)}。`, facts: () => [["稅前", usd0(M.taxOn(M.CR.x))], ["稅後", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "她的應稅所得與她的稅,在之前與之後。", facts: () => [["應稅所得", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "總薪資:這個發薪期間賺到的全部,尚未扣除任何項目。", facts: () => [['salary', usd0(M.PAY.salary)], ["發薪期間", M.PAY.periods], ["總薪資", usd(M.GROSS)]] },
  pre: { text: "她選擇的自願扣除項目,兩者都是稅前:從要課稅的所得中排除。", facts: () => [['401(k)', usd(M.K401)], ["健康保險", usd(M.HEALTH)], ["省下的所得稅", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "強制扣除項目,依法扣繳:所得稅與薪資稅。", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "實領薪資:扣掉所有扣除項目之後剩下的,也就是薪水支票的金額。", facts: () => [["實領薪資", usd(M.NET)], ["佔稅前薪資的比例", pc(M.NET / M.GROSS, 0)], ["每月", usd(M.MONTH_NET)]] },
  plan: { text: "Maya 一個月實領薪資的計畫,一項一項列出:需要用灰色,想要用藍色。", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "儲蓄:花費之後剩下的,以及經驗法則會預留的金額。", facts: () => [["她的計畫", usd(M.SAVE)], ["實領薪資的 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "把 50/30/20 經驗法則用在她的實領薪資上。", facts: () => [["需要,50%", usd0(M.RULE[0] * M.MONTH_NET)], ["想要,30%", usd0(M.RULE[1] * M.MONTH_NET)], ["儲蓄,20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n} 位駕駛人,每個人面臨同樣小機率的大損失。`, facts: () => [["發生損失的機率", pc(M.POOL.p, 0)], ["損失的大小", usd0(M.POOL.loss)], ["每人的預期損失", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "今年發生損失的駕駛人。保險池要支付他們的理賠。", facts: () => [['claims', M.HIT.length], ["付出", usd0(M.POOL_OUT)]] },
  pool: { text: "保險公司的保險池:收進所有人的保費,理賠給少數人。剩下的用來支付成本與利潤。", facts: () => [["收進的保費", usd0(M.POOL_IN)], ["付出的理賠", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `${p.name}保險:${p.what}。${p.note[0].toUpperCase() + p.note.slice(1)}。`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "輪到的那一份保單。", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `低自負額:每月保費 ${usd0(A.prem)};她要付帳單的前 ${usd0(A.ded)}。`, facts: s => [['bills', usd0(dl(s))], ["她的一年", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `高自負額:每月 ${usd0(Bp.prem)};她要付帳單的前 ${usd0(Bp.ded)}。`, facts: s => [['bills', usd0(dl(s))], ["她的一年", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "兩個方案花費相同的地方。低於這一點,高自負額比較便宜;高於這一點,低自負額比較便宜。", facts: () => [['bills', usd0(M.DED_CROSS)], ["任一方案", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "今年的醫療帳單,從沒有調到很大。", facts: s => [['bills', usd0(dl(s))], ["比較便宜的方案", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `2 週固定收 ${usd0(M.LOANS[i].fee)} 的費用` : `每年 ${pc(M.LOANS[i].apr, 0)}`}.`, facts: () => [["$400 的成本,14 天", usd(M.loanCost(M.LOANS[i]))], ["換算成年利率", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `${M.MORT.terms[0]} 年固定利率房貸,金額 ${usd0(M.LOAN_AMT)}。`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["利息總額", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `${M.MORT.terms[1]} 年固定利率房貸,金額 ${usd0(M.LOAN_AMT)}。`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["利息總額", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "貸款的利率:越高,每次還款越多。", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}:這對夫妻退休收入的一個來源。`, facts: () => [["每月", usd0(M.RETIRE[i][1])], ["佔收入的比例", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "這對夫妻預期退休後每月要花的錢。", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["還有餘裕", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `:承保最高 ${usd0(M.FDIC)}` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk} 個百分點`], ["預期報酬", `${a.ret}%`]] }])),
  asnow: { text: "輪到的那一種資產。", facts: s => [['asset', asset(s).name], ["預期報酬", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name} 從 ${ana.from} 歲到 ${ana.to - 1} 歲每年存 ${usd0(M.CMP.per)},然後讓它成長。`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["投入", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name} 從 ${ben.from} 歲到 ${ben.to - 1} 歲每年存 ${usd0(M.CMP.per)}。`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["投入", usd0(M.PUT_IN[1])]] },
  years: { text: "每個人存入的年份。", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `名目報酬:每年 ${pc(M.DRAG.ret, 0)}。`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `扣掉每年 ${pc(M.DRAG.fee, 0)} 的費用之後:每年 ${pc(M.DRAG.ret - M.DRAG.fee, 0)}。`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `扣掉費用與 ${pc(M.DRAG.infl, 0)} 的通貨膨脹之後,以今天的美元計:每年 ${pc(M.REAL_RATE, 2)}。`, facts: s => [['year', dt(s).toFixed(0)], ["買到的東西,相當於今天這筆錢買到的", usd0(M.growReal(dt(s)))]] },
  stock: { text: "股票基金依假設報酬變化,第 3 年下跌 30%。", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "債券基金依假設報酬變化:較低、較穩定。", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)} 股票與 ${pc(1 - M.MIX_W, 0)} 債券,每年重新平衡:一個分散的組合。`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `短投資期間:這筆錢在第 ${M.MIX.need} 年之後才需要,正好在下跌之後。`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; Juniper Coffee and all its figures are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pc } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const F0 = M.FIN[0], F1 = M.FIN[1];
const finTable = tbl(['', F0.yr, F1.yr], [
  ['revenue', usd(F0.rev), usd(F1.rev)],
  ["銷貨成本(COGS)", usd(F0.cogs), usd(F1.cogs)],
  ["<b>毛利</b>", usd(F0.gp), usd(F1.gp)],
  ["毛利率", pc(F0.gpm), pc(F1.gpm)],
  ["營業費用", usd(F0.opex), usd(F1.opex)],
  ["<b>營業利潤</b>", usd(F0.op), usd(F1.op)],
  ["營業利益率", pc(F0.opm), pc(F1.opm)],
  ["現金流量(現金的變動)", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "今年", "去年", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "薪酬如何決定", `${M.CROSS} 件的薪資`], [
  ["時薪", `每小時 $${M.PAY.wage} × ${M.PAY.hours} 小時`, usd(M.payHourly())],
  ["年薪", `每年 ${usd(M.PAY.salary)} ÷ ${M.PAY.weeks} 週`, usd(M.paySalary())],
  ["計件薪酬", `每做一件 $${M.PAY.piece}`, usd(M.payPiece(M.CROSS))],
  ['commission', `底薪 $${M.PAY.base} + 每賣一件 $${M.PAY.comm}`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "一年"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>總薪酬</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "投資成本", "每年增加的利潤", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A:咖啡館", "B:App"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>加權總分</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "強的情況", "弱的情況"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>內部</b>", `<b>優勢</b>:${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>劣勢</b>:${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>外部</b>", `<b>機會</b>:${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>威脅</b>:${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "第 5 章", title: "管理與策略", sub: "領導、衡量、決策",
    body: `
      <p class="lede">創辦企業只是開始。企業運轉起來之後,領導者必須加以管理:組織做事的人、衡量經營得如何,並決定下一步往哪裡走。</p>
      <p>本章以一家企業貫穿全程:${M.BIZ},一家假想的區域烘豆商,有 ${M.CAFES} 家咖啡館,還有一條送到辦公室的咖啡產品線。圖中顯示每位經理人都在執行的循環,從規劃到評估,再回到規劃。</p>
      <p>本章分為四個部分,依照 AP 課程的順序:經理人如何領導、聘雇、給薪和留住員工(4.1);關鍵績效指標(KPI)和基準如何顯示企業是否走在正軌上(4.2);如何選擇策略,並用 PACED 模型做出決策(4.3);以及兩種用來評判市場和企業在其中位置的架構,波特五力和 SWOT 分析(4.4)。</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "管理的循環",
  },
  {
    kicker: '4.1', title: "管理的功能", sub: "規劃、組織、領導、評估",
    body: `
      <p class="lede"><b>管理</b>是規劃、組織、領導與評估企業如何運用其<b>人力、財務和實體資源</b>以達成目標與宗旨的過程。</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>:${f.what}。在 ${M.BIZ}:${f.eg}。</li>`).join('')}</ul>
      <p>管理不是某一個人的工作。它包含<b>各個層級</b>經理人的決策、行動與領導:為整家企業指引方向的高階主管、經營各部門的經理,以及指導日常工作的主管。</p>
      <p>領導<b>專業部門</b>(營運、行銷、財務、人力資源)的經理人,協調員工的工作,使其與企業的<b>願景與使命</b>保持一致。圖中,一道指示以紅色沿著一個部門向下傳達,一份報告以藍色向上回報,而各部門都在為同一個使命服務。</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "組織圖",
  },
  {
    kicker: '4.1', title: "領導與溝通", sub: "團隊、衝突、激勵、回饋",
    body: `
      <p class="lede">領導者和經理人花很多時間與人交談:${M.STAKE.slice(0, -1).join(', ')}和${M.STAKE.at(-1)}。這就是企業重視領導與溝通技能的原因。</p>
      <p>主要的<b>領導技能</b>包括:</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>激勵很重要,因為<b>受到激勵的員工</b>生產力更高、更可能留下來,也更可能與顧客、同事和團隊建立良好關係。這一切都會反映在企業的表現上。</p>
      <p>主要的<b>溝通技能</b>,不論對領導者、經理人或員工都一樣,包括${M.TALK_SKILLS.slice(0, -1).join(', ')}以及${M.TALK_SKILLS.at(-1)}。圖中經理人依序向每位利害關係人發出訊息(紅色),並收回他們的回饋(藍色):溝通是雙向的。</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "一位經理人與利害關係人",
  },
  {
    kicker: '4.1', title: "依核心能力聘雇", sub: "誰來做事,以及他們怎麼學會",
    body: `
      <p class="lede">領導者和經理人聘雇員工來完成企業的<b>日常工作</b>:生產並提供產品、向顧客行銷、完成銷售,以及管理財務。</p>
      <p>由於任務各不相同,企業需要具備<b>多種核心能力</b>、經驗和背景的員工。${M.BIZ}需要能控制品質的烘豆師、能服務顧客的咖啡師,以及能與辦公室談判的業務代表。有些任務可以<b>外包</b>給其他公司,特別是那些不屬於企業核心能力或營運活動的任務:圖中,薪資處理和外送駕駛都在圍牆之外。</p>
      <p>聘雇或培養技術純熟的員工,對<b>永續經營</b>至關重要。缺乏技能或訓練的員工可能做出有缺陷的產品或提供不佳的服務,企業就可能失去顧客、品牌聲譽和營收。有些技能很稀少,或需要長期訓練,所以很難聘到人。</p>
      <p>訓練可以來自${M.TRAINING.slice(0, -1).join(', ')}或${M.TRAINING.at(-1)}。</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "工作,內部與外部",
  },
  {
    kicker: '4.1', title: "員工的薪酬", sub: "工作安排與薪酬制度",
    body: `
      <p class="lede">企業會聘雇一些<b>全職</b>員工,和另一些<b>兼職</b>、<b>臨時</b>或<b>約聘</b>的員工,並以不同的方式給薪。</p>
      ${payTable}
      <p>圖中畫出一個假想的一週。時薪和月薪不會隨產出而改變;<b>計件工資</b>(每做一件給固定金額)和<b>佣金</b>(員工銷售額的一部分)則隨產出上升,所以能獎勵努力,但在生意清淡的一週就給得很少。在這組數字下,時薪、計件工資和佣金在 ${M.CROSS} 件時都付 ${usd(M.payHourly())}。<b>利潤分享</b>是把企業利潤的一部分付給員工:${M.BIZ} 的 ${usd(F1.op)} 營業利潤中的 ${pc(M.SHARE.pct)},由 ${M.SHARE.staff} 位員工分攤,每人可得 ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)}。</p>
      <p>企業採用哪種制度,取決於產業、職位、法律規定(聯邦最低工資自 2009 年起為每小時 $${M.MIN_WAGE.toFixed(2)};許多州訂得更高),以及它需要在多大程度上<b>出價高過對手</b>來爭取好員工。雇主通常會衡量<b>學歷、技能和生產力</b>來決定薪資。</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "每週薪資與產出的關係",
  },
  {
    kicker: '4.1', title: "福利與留任", sub: "總薪酬,以及留住人才為什麼划算",
    body: `
      <p class="lede">薪酬不只是工資或薪水。薪酬可能包括<b>福利</b>:健康保險、退休儲蓄計畫和健康儲蓄計畫的提撥、失能保險、教育補助和帶薪休假。</p>
      ${compTable}
      <p>對這位假想的店經理來說,福利使 ${usd(M.COMP[0].v)} 的薪水再增加 ${usd(M.BENEFITS)},另外還有 ${M.PTO_DAYS} 天帶薪休假。</p>
      <p>企業用加薪、晉升和獎金等<b>誘因</b>來激勵並留住員工,因為留住一位好員工通常比招募和訓練新人花得少。圖中,替換一位經理要花 ${usd(M.REPLACE_TOTAL)}(${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}),而 ${M.KEEP[0].k.match(/\d+%/)[0]} 的加薪加上一筆獎金則花 ${usd(M.KEEP_TOTAL)}。</p>
      <p>並非每種獎勵都是金錢。企業也用${M.INTANGIBLE.slice(0, -1).join(', ')}以及${M.INTANGIBLE.at(-1)}來激勵並留住員工。</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "總薪酬;替換與留用的比較",
  },
  {
    kicker: '4.2', title: "關鍵績效指標", sub: "衡量朝目標進展的數據",
    body: `
      <p class="lede"><b>關鍵績效指標</b>(KPI)是用來衡量企業績效的數據點:衡量企業朝短期與長期目標的進展,以及策略運作得如何。</p>
      <p>經理人會挑選與其<b>使命與目標</b>、<b>獲利能力</b>,以及長期維持<b>競爭力與永續經營</b>相關的 KPI。所以 KPI 因企業和產業而異:咖啡烘豆商追蹤杯數和配送次數,軟體公司則追蹤訂閱用戶數和停機時間。</p>
      <p>圖中是${M.BIZ}的儀表板:每一類目標各有一項 KPI,並與其目標值對照。藍色儀表達到目標;紅色的未達標。</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>KPI 必須每次以同樣的方式衡量,而且有人據此採取行動才有用:未達標是需要管理階層回答的問題,而不只是一個數字。</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "KPI 儀表板",
  },
  {
    kicker: '4.2', title: "財務 KPI", sub: "營收、利潤率、現金流量",
    body: `
      <p class="lede">企業用 KPI 監測其<b>財務健全度</b>,例如營收、銷貨成本(COGS)、毛利與毛利率、營業費用、營業利益與營業利益率,以及現金流量。</p>
      ${finTable}
      <p><b>毛利</b> = 營收 − COGS;<b>毛利率</b>是把毛利除以營收:${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}。<b>營業利益</b>還要再扣掉營業費用(工資、租金、行銷):${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)},<b>營業利益率</b>為 ${pc(F1.opm)}。</p>
      <p>今年兩種利潤率都上升了,所以每一塊錢的銷售額留下更多利潤。但<b>現金流量</b>轉為負值,因為${M.BIZ}以現金 ${usd(M.ROASTER)} 買了第二台烘豆機。一家獲利的企業仍可能現金不足,這就是經理人兩者都要追蹤的原因。</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "兩年的營收,分項呈現",
  },
  {
    kicker: '4.2', title: "顧客與營運 KPI", sub: "取得成本、終身價值、準時配送",
    body: `
      <p class="lede">企業用 KPI 衡量<b>行銷與銷售</b>目標的進展,例如顧客取得成本、顧客終身價值、滿意度評分、留存率、總銷售額和市占率。</p>
      <ul>
        <li><b>顧客取得成本</b>(CAC):行銷支出 ÷ 新顧客數 = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}。</li>
        <li><b>顧客終身價值</b>(CLV):預期顧客在整段關係中會花的錢,每筆訂單 $${M.CUST.order} × 每年 ${M.CUST.visits} 筆訂單 × ${M.CUST.years} 年 = ${usd(M.CLV)}。CLV 遠高於 CAC,代表每位新顧客都值得爭取。</li>
        <li><b>留存率</b>:${M.CUST.start.toLocaleString('en-US')} 位忠誠會員中有 ${M.CUST.kept} 位一年後仍在購買,${pc(M.RETAIN)};<b>滿意度</b> ${M.CUST.sat.toFixed(1)}(滿分 5)。</li>
        <li><b>市占率</b>:在 ${usd(M.MKT.size)} 的當地市場中占 ${usd(F1.rev)},${pc(M.SHARE_MKT)}。</li>
      </ul>
      <p><b>營運</b>目標有自己的 KPI:<b>單位成本</b>(COGS ÷ 杯數 = 每杯 ${M.usd2(M.UNIT_COST)})、<b>配送成本</b>(每次配送 ${M.usd2(M.DELIV_EACH)})、<b>訂單正確率</b>(${M.OPS.orders.toLocaleString('en-US')} 筆中對了 ${M.OPS.right.toLocaleString('en-US')} 筆,${pc(M.ACCURACY)}),以及<b>準時配送百分比</b>(${pc(M.ON_TIME)}:圖中每 ${M.GRID} 筆有 ${M.LATE} 筆遲到)。</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "一位顧客的成本與價值;五十次配送",
  },
  {
    kicker: '4.2', title: "基準", sub: "對照過去、對照產業",
    body: `
      <p class="lede"><b>基準</b>是用來把數據與標準比較的參考點。它可以是<b>內部</b>的,來自企業自己的歷史;也可以是<b>外部</b>的,來自產業標準。</p>
      ${benchTable}
      <p>企業把 KPI 與基準比較,以對照已知標準判斷績效,而且兩種基準的結論可能不一致。${M.BIZ}的毛利率勝過去年(${pc(F0.gpm)}),但落後產業的 ${pc(M.BENCH[0].ind)};它的準時率比去年下滑,但仍優於產業。圖中墨色刻度是去年,藍色刻度是產業,紅色長條代表低於產業基準。</p>
      <p>方向很重要:多數 KPI 是越高越好,但像顧客取得成本這類成本則是越低越好,所以對照產業的 ${usd(M.BENCH[3].ind)},${usd(M.CAC)} 是不錯的結果,即使它比 ${usd(M.BENCH[3].last)} 上升了。</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "四項 KPI 對照兩種基準",
  },
  {
    kicker: '4.3', title: "策略與戰術", sub: "達成目標的計畫",
    body: `
      <p class="lede"><b>策略</b>是達成目標的計畫或做法。企業策略說明企業將如何達成目標,例如取得<b>競爭優勢</b>、實現使命、增加營收、降低成本或提高利潤。</p>
      <p>企業採取不同的策略,是因為它們的能力、競爭環境和產業各不相同。${M.BIZ}的目標是在 ${M.GOAL.years} 年內把營業利益率從 ${pc(M.GOAL.from)} 提高到 ${pc(M.GOAL.to)};它的策略是${M.STRAT}。</p>
      <p>清楚的策略讓企業能把資源<b>動員並整合</b>到同一個目標或挑戰上,使成功的機率更高。策略接著指引決策,以及<b>戰術</b>的選擇,也就是推進策略的行動:</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>為了定義策略、判斷它是否有效並加以調整,企業會辨識、蒐集並追蹤關於${M.DATA.slice(0, -1).join(', ')}和${M.DATA.at(-1)}的<b>數據</b>。圖中,成果從每項戰術經由數據回流到策略。</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "目標、策略、戰術、數據",
  },
  {
    kicker: '4.3', title: "PACED 模型", sub: "深思熟慮的決策方式",
    body: `
      <p class="lede">經理人和個人在做重大決策時,常使用<b>審慎的決策流程</b>:界定問題、提出方案、訂定準則,再評估各方案以決定最佳選擇。<b>PACED 模型</b>為這個流程的五個步驟命名。</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>順序很重要。在評估<b>之前先訂準則</b>,可避免經理人先做選擇、事後才找理由;而列出至少兩個真正的<b>方案</b>,則能避免決策變成對第一個想法回答「是」或「否」。</p>
      <p>AP 考試的商業決策題也遵循相同的步驟:題目給出一家企業、一個問題或機會以及兩個方案,要求你寫出準則、以證據進行比較,並提出建議。</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "問題、方案、準則、評估、決策",
  },
  {
    kicker: '4.3', title: "決策準則與 ROI", sub: "可量化與無形的成本和效益",
    body: `
      <p class="lede"><b>決策準則</b>是決策時所權衡的主要成本與效益。有些是<b>可量化的</b>,例如對生產成本、總銷售額和利潤的影響;有些是<b>無形的</b>,例如對聲譽、使命和核心價值的影響。</p>
      <p>準則通常包含一項財務準則:哪個選項能帶來最高的<b>投資報酬率</b>(ROI),也就是投資所產生的額外利潤除以其成本。</p>
      ${roiTable}
      <p>A 的 ROI 是 ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)};B 的是 ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}。A 增加的利潤金額較多,但 B 每投入一塊錢賺得更多。</p>
      <p>其他準則有:</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "成本、增加的利潤與 ROI",
  },
  {
    kicker: '4.3', title: "權衡各個方案", sub: "架構、取捨與不完整的資料",
    body: `
      <p class="lede">經理人用<b>策略架構</b>來評估各個方案:這些架構讓企業能有系統地,根據長期目標與策略,權衡每個選項的內部和外部變數。加權決策矩陣是其中最簡單的一種。</p>
      ${matTable}
      <p>每個分數乘上該準則的權重,再把乘積相加:A 得到 ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)},而 B 得到 ${M.TOT0.B.toFixed(1)}。B 小勝。</p>
      <p>但準則之間會<b>互相衝突</b>,而且必須有人決定每項準則的份量。在圖中,品牌與使命的權重升到 ${M.W1[1].toFixed(1)},ROI 的權重降到 ${M.W1[0].toFixed(1)}:A 的總分升到 ${M.TOT1.A.toFixed(1)},B 的降到 ${M.TOT1.B.toFixed(1)}。大約走到三分之一處,答案就翻轉了。</p>
      <p>經理人常得在<b>有限或不完整的資料</b>下,為彼此衝突的準則排出優先順序,這裡的資料就是預估的利潤和猜測的分數,所以即使是審慎的決策,結果也可能出錯。好的流程會讓推理過程清楚可見,以便在資料陸續進來時檢查和修正。</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "加權決策矩陣",
  },
  {
    kicker: '4.4', title: "波特五力", sub: "一個市場有多難獲利",
    body: `
      <p class="lede"><b>波特五力</b>由哈佛商學院的麥可・波特(Michael Porter)於 1979 年發表在《哈佛商業評論》(<i>Harvard Business Review</i>)上,是用來判斷一個市場的競爭強度、吸引力和潛在獲利能力的架構。企業可以用它來決定要進入哪個新市場,或採用哪種定價策略。</p>
      <p>每一種力量都說明某個群體的力量如何可能威脅企業的競爭能力:</p>
      <ul>
        <li><b>同業競爭</b>:現有企業之間競爭得有多激烈,取決於對手的數量、產品的差異化程度,以及它們有多大的定價能力。這通常是最強的一種力量。</li>
        <li><b>新進入者的威脅</b>:新企業進入有多容易,取決於<b>進入障礙</b>。</li>
        <li><b>替代品的威脅</b>:能滿足相同顧客需求、但不是直接競爭對手的產品,例如自己在家煮咖啡之於咖啡館。</li>
        <li><b>顧客議價能力</b>:買方壓低價格的能力,受顧客數量、取得顧客的成本,以及<b>轉換成本</b>(更換產品或品牌所需的金錢與心理成本)影響。</li>
        <li><b>供應商議價能力</b>:資源提供者提高投入成本(原物料和零件價格)的能力。資源市場的競爭程度決定供應商有多大的力量。</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "圍繞市場的五種力量",
  },
  {
    kicker: '4.4', title: "解讀五力", sub: "力量強,市場吸引力就低",
    body: `
      <p class="lede">當競爭力量強時,市場<b>吸引力較低</b>,因為它們會削減潛在利潤;力量弱時,市場<b>吸引力較高</b>。</p>
      ${forceTable}
      <p>要判斷每一種力量,企業會問:有多少直接競爭者,他們的產品有多相似?進入障礙有多高?顧客用別的方式滿足需求有多容易?有多少顧客,每位占多大比例,轉換對他們要花多少成本?企業可以選用多少供應商,更換要花多少成本?</p>
      <p>${M.BIZ}的當地咖啡市場得分為 ${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')},每項滿分 5:25 分中得 ${M.FORCE_SUM}。同業競爭、進入和替代品都很強;顧客數量多而規模小,所以力量弱;供應商介於兩者之間。圖中每一種力量依序從弱掃到強,而中間那塊(剩下可以賺取的部分)隨著各力量加總而縮小。</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "每種力量,從弱到強",
  },
  {
    kicker: '4.4', title: "SWOT 分析", sub: "優勢、劣勢、機會、威脅",
    body: `
      <p class="lede"><b>SWOT 分析</b>是一種架構,用來評估影響企業達成目標並保持競爭力的內部與外部因素。</p>
      <ul>
        <li><b>優勢</b>是內部的有利條件:核心能力、品牌知名度、智慧財產權、產品品質、充足的資金、技術純熟的員工、有效率的供應鏈。</li>
        <li><b>劣勢</b>是內部的不利條件:缺少核心能力、品牌知名度低、產品有缺陷、資金有限、難以聘到技術純熟的員工、客戶服務不佳、技術過時、供應鏈風險。</li>
        <li><b>機會</b>是企業無法控制、但可能對它有利的外部因素:市場成長、競爭減少、新技術、政府法規出現有利的改變。</li>
        <li><b>威脅</b>是企業無法控制、可能對它不利的外部因素:投入成本上漲、天然災害、不利的法規,以及改變顧客滿足需求方式的<b>破壞式創新</b>。</li>
      </ul>
      <p>歸類某個因素的判斷方法是兩個問題:它在企業內部還是外部?它是有利還是有害?圖中把${M.BIZ}的各個因素逐一歸入表格。</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "SWOT 表格",
  },
  {
    kicker: '4.4', title: "應用 SWOT", sub: "從表格到策略",
    body: `
      <p class="lede">SWOT 分析會檢視企業的<b>內部能力</b>(財務、實體與人力資源,以及品牌知名度、聲譽和智慧財產權等無形資產),並藉由與對手、產業基準、過去表現和外在環境比較,判斷每一項是優勢還是劣勢。</p>
      <p>它也會評判<b>外部因素</b>(市場的潛在規模、顧客偏好、<b>PESTEL</b> 因素,即${M.PESTEL.slice(0, -1).join(', ')}和${M.PESTEL.at(-1)},以及波特五力),以判斷大環境是否有利。</p>
      ${swotTable}
      <p>這些結果推動策略決策:<b>善用</b>優勢、<b>改善</b>劣勢、<b>把握</b>機會,並<b>因應</b>威脅。對${M.BIZ}來說:</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "從 SWOT 到行動",
  },
];

export const PLATES = {
  functions: { text: "管理的四大功能,像一個循環上的各個站點:評估又回到規劃。", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "管理所指揮的對象:人力資源(員工)、財務資源(金錢)和實體資源(設備、建築)。", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "金錢、信用" : "烘豆機、咖啡館、廂型車"]) },
  work: { text: "管理運作中,沿著循環一圈圈進行。", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "執行長領導整家企業,並向企業所有人負責。", facts: () => [['level', 'executive']] },
  mission: { text: "每個部門的工作所對齊的願景與使命。", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "部門經理領導專業部門,並協調其員工的工作。", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "主管指導向他們報告的員工的日常工作。", facts: () => [['level', "第一線"]] },
  links: { text: "報告關係:每個人向上一層的一位經理報告。", facts: () => [] },
  flow: { text: "一道指示沿著部門向下傳達(紅色);一份報告向上回報(藍色)。", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "領導者與每位利害關係人溝通:說得清楚而有說服力、傾聽,並根據回饋採取行動。", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "企業領導者需要打交道的人。", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "訊息送出(紅色),回饋回來(藍色)。", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}:自己做的工作就是其核心能力所在。`, facts: () => [["內部任務", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "日常工作,每項任務都需要一種能力。", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["執行者", t.who], ['competency', t.comp]]; } },
  staff: { text: "為每項任務所需的能力而聘雇或訓練的員工。", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "核心能力之外的工作,向其他公司購買。", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "一個假想一週的時薪(墨色)、月薪(灰色)和佣金(藍色)薪資。", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `計件工資:每做一件 $${M.PAY.piece}。忙的一週給得最多,淡的一週給得最少。`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "這一週的產出,從清淡到忙碌。", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "總薪酬:薪水加福利。假設數據。", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "替換一位離職經理的成本。假設數據。", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "留住一位經理的成本:一次加薪和一筆獎金。假設數據。", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `${M.BIZ}的 KPI,每一類目標各一項。`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)}(目標 ${d.fmt(d.target)})`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `一項${d.k}目標,以${d.kpi}衡量。${M.met(d) ? "已達標。" : "未達標。"}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "每年的營收分成 COGS、營業費用和營業利益。", facts: () => M.FIN.map(y => [y.yr, `營收 ${usd(y.rev)},COGS ${usd(y.cogs)},營業費用 ${usd(y.opex)}`]) },
  opprofit: { text: "營業利益:營收 − COGS − 營業費用。", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)},利潤率 ${pc(y.opm)}`]) },
  cash: { text: "現金流量:一年中現金的變化。利潤與現金不是同一回事。", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "顧客取得成本:行銷支出 ÷ 新顧客數。", facts: () => [['spending', usd(M.CUST.spend)], ["新顧客", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "顧客終身價值:平均訂單金額 × 每年訂單數 × 年數,這裡逐年累積而成。", facts: () => [['order', `$${M.CUST.order}`], ["一年", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `準時配送,每次 ${M.GRID} 筆:紅色的是遲到的。`, facts: () => [["準時", pc(M.ON_TIME)], ["訂單正確率", pc(M.ACCURACY)], ["每次配送成本", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "今年的 KPI,各自對照其刻度。", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["今年", b.fmt(b.v)], ["對照去年", M.beats(b, b.last) ? 'better' : 'worse'], ["對照產業", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "內部基準:企業自己的過去。", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "外部基準:產業標準。", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "策略所服務的目標。", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "策略:企業將如何達成目標。", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "戰術:執行策略的行動。", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "用來定義、評估和修正策略的數據。", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "PACED 模型:審慎決策的五個步驟。", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "擺在桌上的兩個方案。", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "決策在各步驟之間推進。", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "每個方案一開始要花的成本。", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "預計每個方案每年增加的額外利潤。", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "投資報酬率:額外利潤 ÷ 投資成本。", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "每個方案在每項準則上以 1–5 分評分;5 分最佳(風險項目則 5 分代表風險最低)。", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}，B ${M.SCORE.B[i]}`]) },
  weights: { text: "每項準則的份量。把權重從 ROI 移到品牌,就會翻轉決策。", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "加權總分:較高的那個(紅色)勝出。", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `${M.BIZ}的當地咖啡市場:Juniper(藍色)與它的對手。`, facts: () => [] },
  potential: { text: "這些力量留下可以賺取的利潤:力量越強,它就越少。", facts: () => [['forces', `${M.FORCE_SUM}(滿分 25)`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `5 個中有 ${f.v} 個`], ["強的情況", f.strong], ["弱的情況", f.weak]] }])),
  swotboard: { text: "SWOT:列是企業內部與外部,欄是有利與有害。", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `${M.BIZ}的各個因素,各自歸入所屬象限。`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "每個象限該怎麼做。", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};

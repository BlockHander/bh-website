// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APR 6% 時的 APY", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["72 法則", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["最低開戶金額", ...M.VEH.map(v => money(v.min))],
  ["月費", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "隨時可提領", "隨時可提領,可開部分支票", `鎖定 ${M.VEH[2].lock} 個月;提前提領有罰金`],
  [`${money(M.VEH_BIG)} 一年的結果`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`${money(M.VEH_SMALL)} 一年的結果`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `${money(M.KIND_PRINC)} 第一年的利息`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["FICO 分數", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["提供的 APR", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "每月還款額", "利息總額"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "第一期還款額", "還清所需月數", "利息總額"], [
  [`最低還款額(${pc(C.minPct, 0)},至少 ${money(C.floor)})`, m2(M.CARD_M1), `${M.CARD_MIN.months}(${Math.floor(M.CARD_MIN.months / 12)} 年 ${M.CARD_MIN.months % 12} 個月)`, m2(M.CARD_MIN.interest)],
  [`每月 ${money(C.fixed)}`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "頭期款", 'borrowed', 'APR', "每月還款額", "利息總額"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "第 3 章", title: "個人儲蓄與借貸", sub: "賺到的利息、付出的利息",
    body: `
      <p class="lede">利息是金錢隨時間產生的價格。儲蓄者領取它,借款者支付它。同樣的算術兩個方向都適用。</p>
      <p>圖中每月把 ${money(M.OPEN.d)} 存進年利率 ${pc(M.OPEN.apr, 0)}、按月複利的帳戶,存 ${M.OPEN.years} 年。存款合計 ${money(M.OPEN_IN)}(藍)。餘額達到 ${money(M.OPEN_END)}:其餘 ${money(M.OPEN_INT)} 是利息(紅),其中大部分是利滾利賺來的利息。</p>
      <p>反過來看,年利率 ${pc(C.apr, 0)} 的信用卡餘額,也是以同樣的方式對借款人不利地成長:${money(C.B)} 只付最低還款額,要花 ${Math.floor(M.CARD_MIN.months / 12)} 年,利息成本 ${money(M.CARD_MIN.interest)}。</p>
      <p>本章帶著一位消費者走過金融體系:先是作為<b>儲蓄者</b>,決定存多少、存在哪裡;再作為<b>借款者</b>,選擇貸款、建立信用並管理債務。</p>
      <p>這是 AP Business with Personal Finance 的第 3 單元第 1 部分。第 3 單元第 1、2 部分合計占選擇題部分的 25–35%,而「個人理財」申論題會要求你讀懂一個家庭的數字,並建議它如何達成目標。</p>
`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "存款,以及存款所生的利息",
  },
  {
    kicker: '3.1', title: "人們為什麼儲蓄", sub: "收入、支出與目標",
    body: `
      <p class="lede">多數消費者靠為組織工作來<b>賺取收入</b>:企業、非營利組織或政府。其他人則來自自僱、出租房產、政府方案、投資或退休帳戶。</p>
      <p>收入用來購買能解決問題、需求與慾望的產品,沒花掉的就能<b>儲蓄</b>。圖中拆解一個假想月份的淨薪資 ${money(P.net)}:花掉 ${money(P.spend)}、存下 ${money(M.SAVE)},占 ${pc(M.SAVE_RATE, 0)}。</p>
      <p>人們儲蓄是為了:</p>
      <ul>
        <li><b>未來的重大購買</b>:汽車、房子、大學學費;</li>
        <li><b>緊急狀況</b>:失業、生病、修車;</li>
        <li><b>退休</b>:停止工作後的收入來源。</li>
      </ul>
      <p>這 ${money(M.SAVE)} 每月分配給三項:${P.goals.map(([n, a]) => `${money(a)} 到 ${n}`).join(', ')}。${P.months} 個月後分別是 ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}。</p>
      <p>有目標的儲蓄,比把剩下的錢存起來更容易:目標訂出金額、日期,以及繼續下去的理由。</p>
`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "一個月的薪水,與三個目標",
  },
  {
    kicker: '3.1', title: "單利與複利", sub: "儲蓄累積出會生息的資產",
    body: `
      <p class="lede">存下的錢是個人<b>資產</b>,而且可能賺取<b>利息</b>:銀行或信用合作社為使用這筆錢而付的款項,也是目前或未來收入的來源。</p>
      <p>儲蓄者賺到的利息取決於<b>利率</b>、<b>儲蓄金額</b>、<b>儲蓄工具的種類</b>(本章稍後介紹),以及會讓利率上下移動的<b>經濟狀況</b>。</p>
      <p><b>單利</b>只對本金計息:${money(S.P)} 以 ${pc(S.r, 0)} 計,每年賺 ${money(S.P * S.r)},${S.years} 年後共 ${money(M.SI_SIMPLE)}。</p>
      <p><b>複利</b>對整個餘額計息,已賺到的利息也包含在內。第一年 ${money(S.P)} 賺 ${money(S.P * S.r)},變成 ${m2(M.SI_Y1)};第二年賺 ${m2(M.SI_Y1 * S.r)},變成 ${m2(M.SI_Y2)}。${S.years} 年後:</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>一般而言,<i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>,其中 <i>P</i> 是本金,<i>r</i> 是年利率,<i>n</i> 是一年中計息的次數,<i>t</i> 是年數。紅色帶是利滾利的利息:到第 ${S.years} 年為 ${m2(M.SI_COMP - M.SI_SIMPLE)}。時間做了大部分的工作,這就是為什麼及早開始很重要。</p>
`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "單利對複利",
  },
  {
    kicker: '3.1', title: "APR、APY 與時間", sub: "利息多久複利一次,以及錢要多久才會翻倍",
    body: `
      <p class="lede">帳戶的利率可以用兩種方式表示。<b>APR</b>(年百分率)是複利之前的年利率。<b>APY</b>(年收益率)是餘額一年實際賺到的,複利包含在內。</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>同樣的 APR,利息複利越頻繁,APY 就越高。儲蓄帳戶與定存單會標示 APY,所以不同方案可以直接比較;貸款與信用卡則以 APR 報價。</p>
      <p><b>72 法則</b>估計錢要多久翻倍:72 除以以百分比表示的年利率。圖中以三種利率讓 ${money(S.P)} 成長:</p>
      ${dblTable}
      <p>利率加倍,翻倍所需的時間大約減半。在整個工作生涯裡,差別很大:${pc(M.DBL[1], 0)} 時,錢在 ${4 * M.DBL72[1]} 年內大約翻倍 4 次,變成起始金額的 16 倍;${pc(M.DBL[0], 0)} 時,只翻倍 2 次。</p>
`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "在 3%、6% 與 9% 下翻倍",
  },
  {
    kicker: '3.1', title: "儲蓄的誘因", sub: "自動儲蓄計畫、退休計畫、健康儲蓄帳戶",
    body: `
      <p class="lede">有些方案能讓儲蓄更容易,或更省錢。</p>
      <ul>
        <li><b>自動儲蓄計畫</b>在每個發薪期間,先把固定金額的收入轉入儲蓄,不讓它被花掉。</li>
        <li><b>退休儲蓄計畫</b>,例如雇主的 401(k) 或 IRA,讓個人在為退休儲蓄時能節稅。許多雇主還會加上<b>配比提撥</b>。</li>
        <li><b>健康儲蓄帳戶</b>(HSA)讓個人對為醫療相關支出預留的錢節稅。</li>
      </ul>
      <p>在一個假想的例子中,一位員工每次薪水把 ${money(I.contrib)} 放進稅前的退休計畫。這 ${money(I.contrib)} 不課 ${pc(I.tax, 0)} 的所得稅,所以實領薪資只減少 ${money(M.INC_TAKE)}:${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}。</p>
      <p>雇主配比提撥額的 ${pc(I.match, 0)},也就是 ${money(M.INC_MATCH)}。於是 ${money(M.INC_TOTAL)} 進入儲蓄,而實領薪資只少了 ${money(M.INC_TAKE)}:每放棄 1 元,就存下將近 ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)} 元。</p>
      <p>沒領的配比就是把錢留在桌上,所以預算還有餘裕的家庭,通常至少會提撥到足以領滿全額配比。</p>
`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "一筆 $200 的提撥",
  },
  {
    kicker: '3.1', title: "儲蓄的障礙", sub: "收入、支出與心理",
    body: `
      <p class="lede">有些儲蓄障礙和金錢有關:<b>收入不穩定</b>(季節性工作、零工、佣金),或<b>經常性支出超過收入</b>,導致沒有錢可存。</p>
      <p>其他則是心理上的:</p>
      <ul>
        <li><b>即時滿足</b>:現在的獎賞感覺比之後更大的獎賞更大。</li>
        <li><b>衝動購買</b>:計畫外的購買排擠了計畫。</li>
        <li><b>生活水準膨脹</b>:支出隨收入增加而增加,所以加薪永遠變不成儲蓄。</li>
      </ul>
      <p>圖中跟著一位假想的員工,年薪 ${money(L.inc0)},每年加薪 ${pc(L.g, 0)}。支出一開始是 ${money(L.spend0)}。如果支出跟上收入(紅),這位員工第一年存 ${money(L.inc0 - L.spend0)},${L.years} 年共存 ${money(M.LIFE_SAVED_A)}。如果支出被控制在每年成長 ${pc(L.held, 0)}(藍),大約與物價同步,每次加薪的大部分都存下來:同樣 ${L.years} 年共存 ${money(M.LIFE_SAVED_B)}。</p>
      <p>自動儲蓄、設定目標,以及在計畫外購買前先等一等,都能對抗這些力量。</p>
`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "生活水準膨脹",
  },
  {
    kicker: '3.1', title: "PESTEL 因素與儲蓄", sub: "經濟、通貨膨脹、稅與法律",
    body: `
      <p class="lede">家庭以外的因素,會同時改變儲蓄的價值與儲蓄的難度。</p>
      <p><b>經濟。</b>經濟的穩定與表現會影響收入與生活成本。經濟疲弱時人們可能失去收入;經濟強勁時生活成本可能上升。兩者都可能使扣除必要支出之後能存的錢變少。</p>
      <p><b>通貨膨脹</b>,也就是商品與服務價格的上漲,會侵蝕儲蓄的<b>購買力</b>:同樣的錢之後買得到的變少。圖中把 ${money(F.P)} 放在年利率 ${pc(F.rate, 0)} 的帳戶,而物價每年上漲 ${pc(F.infl, 0)}。${F.years} 年後餘額是 ${money(M.INF_NOM)}(藍),但它只買得到今天 ${money(M.INF_REAL)} 能買到的東西(紅)。預期的損失可能讓人不想儲蓄,或促使儲蓄者轉向報酬更高的工具。</p>
      <p><b>政治。</b>政府的稅收政策可以鼓勵儲蓄:個人存入為退休、醫療、托育或其他用途而指定的帳戶的錢,可以不計入應稅所得。</p>
      <p><b>法律。</b>政府機構監管商業銀行與信用合作社等金融機構,以保護消費者並維持機構穩定。FDIC 為銀行的存款提供保險,NCUA 為信用合作社提供保險,消費者金融保護局(Consumer Financial Protection Bureau)則執行消費金融法律。</p>
`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "美元,以及它們買得到什麼",
  },
  {
    kicker: '3.1', title: "儲蓄計畫", sub: "存多少、為了什麼、何時達成",
    body: `
      <p class="lede">消費者存多少,取決於個人與財務的<b>目標</b>,以及目前的<b>收入與支出</b>。有明確目標、障礙較少的人,往往存得更多。</p>
      <p>計畫把目標化為每月的金額。一位假想的儲蓄者想在 ${G.months} 個月內為買車存到 ${money(G.amt)} 頭期款,帳戶年利率 ${pc(G.apr, 0)} APR、按月複利。以每月 ${pc(G.apr, 0)} ÷ 12 的利息計算,每月存款為</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>存款合計 ${m2(M.GOAL_IN)}(藍);利息增加 ${m2(M.GOAL_INT)}(紅)。如果沒有利息,每月需要 ${m2(G.amt / G.months)}。時間很短,利息能發揮的空間就很小:短期目標的大部分,都是儲蓄者自己存進去的錢。</p>
      <p><b>緊急預備金</b>通常是第一優先。常見的經驗法則是 ${M.EMERG.lo} 到 ${M.EMERG.hi} 個月的必要支出:每月必要支出 ${money(M.EMERG.essentials)},就是 ${money(M.EMERG.lo * M.EMERG.essentials)} 到 ${money(M.EMERG.hi * M.EMERG.essentials)},放在能快速、安全取用的地方。</p>
      <p>接著計畫要檢查預算:扣掉支出之後,收入能不能拿出每月 ${m2(M.GOAL_DEP)}?如果不能,就得調整目標的金額、日期或支出。</p>
`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "朝目標存款",
  },
  {
    kicker: '3.1', title: "儲蓄工具", sub: "儲蓄帳戶、貨幣市場帳戶與定存單",
    body: `
      <p class="lede">消費者依儲蓄的金額、目標、時間長短、PESTEL 因素,以及銀行與信用合作社所提供的<b>儲蓄工具</b>的好處與成本,來選擇如何、在哪裡存錢。</p>
      <ul>
        <li><b>儲蓄帳戶</b>是通常會付利息的存款帳戶。它可能收取月費。</li>
        <li><b>貨幣市場帳戶</b>類似,但可能要求較高的最低存款額、收取較高的月費、付較高的利率,並讓現金更容易取用。</li>
        <li><b>定期存單</b>(CD)通常付三者中最高的利率,不收月費,但錢會被鎖定一段固定時間,通常是一個月到五年,而且往往要求較高的最低存款額。</li>
      </ul>
      <p>某家銀行的假想條件:</p>
      ${vehTable}
      <p>取捨:利息越高,最低存款額越高,或存取越不方便。有 ${money(M.VEH_BIG)} 時,定存單賺最多。有 ${money(M.VEH_SMALL)} 時,低於貨幣市場帳戶的最低額,它的費用超過利息,除非這筆錢能鎖起來,否則儲蓄帳戶勝出。</p>
      <p>消費者也會考慮風險、地點、便利性與信譽。這三種都有<b>聯邦保險</b>:銀行倒閉時,存款人不會損失存款,上限是每位存款人、每家銀行、每種所有權類別 ${money(M.FDIC.limit)}。在同一家銀行以單一名義存了 ${money(M.FDIC.bal)} 的人,有 ${money(M.FDIC_OVER)} 沒有保險。</p>
`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "一年的利息,扣除費用",
  },
  {
    kicker: '3.1', title: "支票帳戶、支付 App 與加密貨幣", sub: "其餘的錢放在哪裡",
    body: `
      <p class="lede">沒有存起來的錢,可能以<b>現金</b>或存在<b>支票帳戶</b>(同樣有聯邦保險的存款帳戶)的形式持有。</p>
      <p>支票帳戶是為頻繁交易設計的:存款、提款、簽帳金融卡消費與付款。它們通常付很少或不付利息,還可能收費,例如月維護費,以及花超過餘額時的<b>透支費</b>。消費者依費用、存取方式(提款機、網路銀行)以及對日常消費的便利性來選擇。</p>
      <p>有些人把儲蓄放在:</p>
      <ul>
        <li><b>行動支付帳戶</b>,讓錢很容易花掉;</li>
        <li><b>加密貨幣帳戶</b>,使用者希望它作為資產增值,不過價格也可能大幅下跌。</li>
      </ul>
      <p>除非由受保險的金融機構提供,否則這些<b>沒有聯邦保險</b>,而且通常不付利息。</p>
      <p>圖中依存取的難易與利息的多寡畫出錢可以放的地方:藍色有保險,紅色沒有。沒有一種工具兩者兼優:存取越方便,利息越低。家庭通常會把錢分開放:支票帳戶用來花用,儲蓄帳戶放緊急預備金,定存單或貨幣市場帳戶放短期內用不到的錢。</p>
`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "存取對利息",
  },
  {
    kicker: '3.2', title: "人們為什麼借款,誰在放款", sub: "銀行、信用合作社與其他貸款機構",
    body: `
      <p class="lede">消費者通常借款來購買花費超過目前收入與儲蓄的商品或服務:汽車、房子、大學學費。他們也可能為了應付緊急狀況、在購買時保住自己的儲蓄,或是為了方便而借款。</p>
      <p><b>商業銀行</b>與<b>信用合作社</b>用從儲蓄者那裡收到的存款,貸款給消費者、企業、非營利組織與政府。圖中,存款從儲蓄者流入(藍),再以貸款形式流向借款人(紅)。借款人連同利息還款;銀行付給儲蓄者較低的利率,並留下差額。</p>
      <p>以 ${money(M.BANK.amt)} 的存款貸出為例,一家假想的銀行付 ${pc(M.BANK.dep, 0)}、收 ${pc(M.BANK.loan, 0)},每年付給儲蓄者 ${money(M.BANK_PAYS)},收進 ${money(M.BANK_EARNS)}:利差 ${money(M.BANK_SPREAD)},用來支應它的成本、貸款未還的損失,以及它的利潤。</p>
      <p>其他貸款機構:</p>
      <ul>
        <li><b>信用卡公司</b>;</li>
        <li><b>零售商店</b>,提供商店卡與結帳時的分期付款;</li>
        <li><b>房貸機構</b>,提供購屋貸款;</li>
        <li><b>另類金融服務</b>:發薪日貸款、支票兌現服務與即時退稅,以高成本預支資金。</li>
      </ul>
`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "存款變成貸款",
  },
  {
    kicker: '3.2', title: "有擔保與無擔保債務", sub: "負債、利息與抵押品",
    body: `
      <p class="lede">借款產生個人的<b>負債</b>,也就是債務。貸款必須連同利息償還。</p>
      <p>利率與還款條件會隨下列因素而不同:</p>
      <ul>
        <li><b>貸款機構</b>;</li>
        <li><b>貸款類型</b>;</li>
        <li><b>借款金額</b>;</li>
        <li>借款人的<b>信用紀錄</b>。</li>
      </ul>
      <p>用於可作<b>抵押品</b>的東西(例如汽車與房子)的貸款是<b>有擔保貸款</b>:如果借款人不還,貸款機構可以拿走車子或房子。貸款機構的風險較小,所以有擔保貸款的利率通常低於一般消費貸款,後者是<b>無擔保</b>的。</p>
      <p>一位信用良好的借款人的假想 APR:</p>
      ${kindTable}
      <p>同樣的 ${money(M.KIND_PRINC)},作為房貸一年花 ${money(M.kindInt(M.KINDS[0][1]))},作為信用卡餘額則花 ${money(M.kindInt(M.KINDS[3][1]))}。這個差距就是為什麼用信用卡支付大額消費並帶著餘額,是最昂貴的借款方式之一。</p>
`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "各類貸款的 APR",
  },
  {
    kicker: '3.2', title: "消費者保護", sub: "清楚的條款、公平的催收、平等的機會",
    body: `
      <p class="lede">消費者保護法律要求貸款機構清楚、明確地說明信用條款,規範債務如何催收,並禁止歧視性放款。</p>
      <ul>
        <li><b>《貸款真實性法》</b>(Truth in Lending Act,1968 年)要求貸款機構在借款人簽約前,以標準方框揭露信用的成本。以一筆假想的 ${money(LN.P)}、${pc(LN.apr, 0)}、${LN.n} 個月的汽車貸款為例,圖中顯示:<b>APR</b> ${pc(LN.apr, 2)}、<b>融資費用</b> ${m2(M.LOAN_INT)}、<b>融資金額</b> ${m2(LN.P)},以及<b>付款總額</b> ${m2(M.LOAN_TOTAL)}。</li>
        <li><b>《公平債務催收作業法》</b>(Fair Debt Collection Practices Act,1977 年)限制債務催收人員能做的事:不得騷擾、威脅或作不實陳述,也不得在不合理的時段打電話。</li>
        <li><b>《平等信用機會法》</b>(Equal Credit Opportunity Act,1974 年,1976 年擴大適用範圍)禁止貸款機構因種族、膚色、宗教、原國籍、性別、婚姻狀況或年齡,或因收入來自公共救助而歧視。</li>
      </ul>
      <p>揭露讓不同方案能夠比較:兩筆金額相同的貸款,不論費用與條件為何,都可以用 APR 與融資費用並排比較。</p>
`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "《貸款真實性法》方框",
  },
  {
    kicker: '3.2', title: "信用度", sub: "貸款機構如何判斷違約風險",
    body: `
      <p class="lede">貸款機構承擔借款人<b>違約</b>的風險:不還貸款。所以貸款機構偏好借給風險較低的人:現有債務低、收入與儲蓄高,以及按時還款的紀錄。</p>
      <p>為了評斷借款人的<b>信用度</b>,貸款機構會蒐集關於收入、儲蓄與現有債務的資訊,並查看借款人的<b>信用報告</b>,也就是過去使用信用的紀錄。</p>
      <p>一項衡量指標是<b>債務收入比</b>:每月債務還款額除以每月毛收入。每月償還 ${money(M.DTI.debt)} 債務、每月收入 ${money(M.DTI.gross)} 的借款人,比率是 ${pc(M.DTI_R, 0)}。比率越低,借款人承擔新還款的空間越大。</p>
      <p>願意借給風險較高的借款人的貸款機構,會收取較高的利率。圖中顯示依 FICO 分數區間的假想汽車貸款利率:</p>
      ${tierTable}
      <p>另類金融服務把錢借給風險最高的借款人,成本也最高。一筆每借 ${money(M.PAYDAY.per)} 收 ${money(M.PAYDAY.fee)} 手續費、借期 ${M.PAYDAY.days} 天的發薪日貸款,APR 為 ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}。</p>
`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "分數越好,利率越低",
  },
  {
    kicker: '3.2', title: "信用報告與信用分數", sub: "徵信機構記錄什麼,誰看得到",
    body: `
      <p class="lede"><b>徵信機構</b>(信用報告機構)製作信用報告。三大全國性機構是 Equifax、Experian 與 TransUnion。</p>
      <p>每當消費者與金融機構往來,它們就蒐集資訊:開戶、申請銀行貸款、申請信用卡、付款(或漏繳)。報告列出消費者的帳戶、餘額、信用額度、付款紀錄與近期的信用申請。</p>
      <p>報告包含<b>信用分數</b>,或以它為基礎,用來總結消費者過去使用信用的情形。最廣泛使用的 FICO 分數介於 300 到 850。FICO 對五個因素的大致權重:</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>「欠款金額」包含<b>信用使用率</b>:餘額占信用額度的比率。${money(M.UTIL.limit)} 額度上的 ${money(M.UTIL.bal)} 餘額,使用率是 ${pc(M.UTIL_R, 0)};還掉一部分會降低比率,也往往提高分數。</p>
      <p>報告可以分享給潛在的<b>貸款機構</b>、<b>雇主</b>、<b>房東</b>、<b>保險公司</b>與<b>政府機關</b>。消費者可以到 AnnualCreditReport.com 向每家徵信機構免費取得自己的報告(最頻繁可每週一次),並對其中的錯誤提出異議。</p>
`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "FICO 分數由什麼構成",
  },
  {
    kicker: '3.2', title: "貸款還款額", sub: "攤還,以及債務的重量",
    body: `
      <p class="lede"><b>分期攤還</b>的貸款以相等的每月還款額償還。每筆還款先支付該月仍欠餘額的利息;其餘用來減少本金。</p>
      <div class="eq">payment = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p>其中 <i>P</i> 是借款金額,<i>i</i> 是 APR ÷ 12,<i>n</i> 是月數。${money(LN.P)}、${pc(LN.apr, 0)}、${LN.n} 個月的還款額是 ${m2(M.LOAN_PAY)}。第一個月的利息是 ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)},所以只有 ${m2(M.LOAN_FIRST.prin)} 用來減少餘額;到最後一期,利息只有 ${m2(M.LOAN_LAST.int)}。借款人總共付 ${m2(M.LOAN_TOTAL)},其中 ${m2(M.LOAN_INT)} 是利息。</p>
      <p><b>債務越大、利率越高,每月還款額就越高</b>:貸款加倍,每月 ${m2(M.LOAN_X2)};同樣的貸款利率 ${pc(M.LOAN_HI.apr, 0)},則是 ${m2(M.LOAN_HI.pay)}。期限越長,還款額越低,但總利息越高:</p>
      ${termTable}
      <p>高額債務會損害家庭的財務:還款占用了本來可以儲蓄或用在其他支出的收入。當借款人失去收入,或還款超出負擔時,可能難以償還。</p>
`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "每期還款與餘額",
  },
  {
    kicker: '3.2', title: "信用卡", sub: "最低還款額,以及先還高利率債務",
    body: `
      <p class="lede">信用卡是一種循環貸款:持卡人可以借到一個額度,還款後可再借。超過繳款日仍帶著的餘額會被收利息,通常是高利率、無擔保的。</p>
      <p>信用卡只要求<b>最低還款額</b>。以一筆假想的 ${money(C.B)} 餘額、${pc(C.apr, 0)} APR(每月 ${pc(M.CARD_I, 0)})為例,最低還款額為餘額的 ${pc(C.minPct, 0)} 或 ${money(C.floor)},取較高者,且沒有新消費:</p>
      ${cardTable}
      <p>第一個月的利息是 ${money(M.CARD_INT1)},所以 ${m2(M.CARD_M1)} 的最低還款額大部分都拿去付利息,而隨著餘額減少,最低還款額也跟著降低。每月付 ${money(C.fixed)},${M.CARD_FIX.months} 個月就能還清,並省下 ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)} 的利息。</p>
      <p>借款人管理債務影響的方法有:維持高信用分數、爭取更好的條件,以及<b>償還高利率債務</b>,例如信用卡餘額,並<b>盡快</b>還清。有好幾筆債務時,把額外的錢先投入利率最高的那一筆(<b>雪崩法</b>),花的利息最少。</p>
`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "最低還款額對每月 $150",
  },
  {
    kicker: '3.2', title: "更好的條件,以及出路", sub: "信用分數、頭期款、債務紓困",
    body: `
      <p class="lede">消費者可以靠<b>按時繳帳單</b>、<b>還清現有債務</b>與<b>節制使用信用卡</b>來提高信用分數。</p>
      <p>更好的條件(較低的利率與費用)來自更高的分數、向多家貸款機構<b>比較方案</b>,以及為汽車或房子等大額購買付<b>頭期款</b>:拿出收入或儲蓄支付部分價格,借的就少,貸款機構的風險也較小。一輛假想的 ${money(M.CAR.price)} 汽車、${M.CAR.n} 個月:</p>
      ${carTable}
      <p>更好的分數省下 ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)} 的利息;再加上 ${pc(M.CAR.down, 0)} 的頭期款又多省 ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)},並讓每月還款額降低 ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)}。</p>
      <p>無法負荷的債務有後果:滯納金、催收、分數下降,以及財產被扣押,例如汽車被收回。借款人可以尋求<b>債務管理協助</b>,例如向非營利的信用諮詢機構,由它安排單一的每月還款,有時利率還更低。</p>
      <p>作為最後手段,<b>破產</b>是一種法律程序,可免除部分債務並為其他債務訂出還款計畫:第 7 章出售部分資產並免除大部分剩餘債務;第 13 章訂出三到五年的還款計畫。有些債務,例如大多數學生貸款與子女撫養費,通常不會因此消除,而破產紀錄最長可留在信用報告上十年。</p>
`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "一輛車的成本",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `每月存入 ${money(M.OPEN.d)}:一年 ${money(M.OPEN.d * 12)}。每根長條是每 ${M.OPEN.step} 年一段結束時的餘額,藍色是其中的存款。`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["截至目前已存入", money(M.openIn(y))]]; } },
  interest: { text: "利息:對存款以及已賺到的利息計息。大約 25 年後,它超過存款。", facts: s => { const y = yrOf(s, M.OPEN.years); return [["到目前為止的利息", money(M.openBal(y) - M.openIn(y))], [`經過 ${M.OPEN.years} 年`, money(M.OPEN_INT)]]; } },
  balance: { text: `餘額:存款加利息,年利率 ${pc(M.OPEN.apr, 0)} APR、按月複利。`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`經過 ${M.OPEN.years} 年`, money(M.OPEN_END)]]; } },
  pay: { text: "淨薪資:收入扣除稅金與其他扣款後剩下的部分。", facts: () => [["每月", money(P.net)]] },
  spend: { text: "花在需求與慾望上的支出。沒花掉的都能儲蓄。", facts: () => [["每月", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "每月薪水中撥出的部分,分給三個目標。", facts: () => [["每月", money(M.SAVE)], ["占淨薪資的比例", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `朝 ${n} 存的儲蓄,逐月成長。玻璃杯代表一年的儲蓄。`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["每月", money(a)], ["截至目前已存下", money(a * m)], [`${P.months} 個月後`, money(a * P.months)]]; } }])),
  simple: { text: `單利:每年是原始 ${money(S.P)} 的 ${pc(S.r, 0)},永遠不對利息計息。`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `複利:每年是整個餘額(含利息)的 ${pc(S.r, 0)}。`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "利滾利賺到的利息:複利與單利之間的差距。", facts: s => { const y = yrOf(s, S.years); return [["目前的差距", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`到第 ${S.years} 年`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)} 以年利率 ${pc(r, 0)} 成長,按年複利。`, facts: () => [["72 法則", `${M.DBL72[i]} years`], ["精確的翻倍時間", `${M.dblExact(r).toFixed(2)} years`], ["24 年後", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "員工自己的錢:提撥額減去因此省下的所得稅。這就是實領薪資減少的金額。", facts: () => [['contribution', money(I.contrib)], ["實領薪資減少", money(M.INC_TAKE)]] },
  taxsave: { text: `未繳的所得稅:提撥額不計入應稅所得,稅率 ${pc(I.tax, 0)}。`, facts: () => [["省下的稅", money(M.INC_TAXSAVE)]] },
  match: { text: `雇主的配比提撥:員工投入金額的 ${pc(I.match, 0)}。`, facts: () => [['match', money(M.INC_MATCH)], ["儲蓄總額", money(M.INC_TOTAL)], ["每放棄 $1 所存下的", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `收入:每年 ${money(L.inc0)},每年增加 ${pc(L.g, 0)}。`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "隨每次加薪而增加的支出:生活水準膨脹。紅色帶是存下的部分。", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["今年儲蓄", money(M.lifeInc(y) - M.lifeA(y))], [`${L.years} 年共存下`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `支出控制在 ${pc(L.held, 0)} 的成長。藍色帶是加薪對儲蓄的增加。`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["今年儲蓄", money(M.lifeInc(y) - M.lifeB(y))], [`${L.years} 年共存下`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `以美元計的餘額:${money(F.P)},年利率 ${pc(F.rate, 0)}。`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `餘額按今日美元計能買到的東西,物價每年上漲 ${pc(F.infl, 0)}。`, facts: s => { const y = yrOf(s, F.years); return [["購買力", money(M.infReal(y))], [`經過 ${F.years} 年`, money(M.INF_REAL)]]; } },
  lost: { text: "損失的購買力:物價上漲得比賺到的利息更快。", facts: s => { const y = yrOf(s, F.years); return [["截至目前損失", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "儲蓄者自己的存款,每月一筆。", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["截至目前已存入", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `對餘額按 ${pc(G.apr, 0)} APR、按月複利計算的利息。`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["到目前為止的利息", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`${G.months} 個月後`, m2(M.GOAL_INT)]]; } },
  goal: { text: "目標:買車的頭期款。", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["所需存款", `每月 ${m2(M.GOAL_DEP)}`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `一個 ${v.name}:一年的利息扣除費用,以 ${money(M.VEH_BIG)} 與 ${money(M.VEH_SMALL)} 計。`, facts: () => [['APY', pc(v.apy, 2)], ["最低開戶金額", money(v.min)], ["月費", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `有聯邦保險的存款:在有保險的銀行或信用合作社的支票帳戶、儲蓄帳戶、貨幣市場帳戶或定存單,上限為每位存款人、每家機構、每種所有權類別 ${money(M.FDIC.limit)}。`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "沒有聯邦保險,而且通常不付利息:現金、行動支付帳戶的餘額與加密貨幣,除非存放在有保險的機構。", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "沒有保險"]) },
  savers: { text: "儲蓄者存入金錢,並獲得利息。", facts: () => [["支付的利率", pc(M.BANK.dep, 0)], [`${money(M.BANK.amt)} 一年的結果`, money(M.BANK_PAYS)]] },
  borrowers: { text: "借款人取得貸款,並連同利息償還。", facts: () => [["收取的利率", pc(M.BANK.loan, 0)], [`${money(M.BANK.amt)} 一年的結果`, money(M.BANK_EARNS)]] },
  bank: { text: "銀行或信用合作社把收到的存款貸出去。利率之間的利差用來支應它的成本、損失與利潤。", facts: () => [['spread', money(M.BANK_SPREAD)], ["存款為", money(M.BANK.amt)]] },
  others: { text: "其他貸款機構:信用卡公司、零售商店、房貸機構,以及另類金融服務(發薪日貸款、支票兌現、即時退稅),以灰色表示。", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "有擔保貸款,以抵押品為後盾:貸款不還時,貸款機構可以拿走房子或車子。", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "無擔保貸款,只憑借款人的承諾,所以收取較高的利率。", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "年百分率(APR):把信用的成本表示為年利率,費用包含在內。比較方案時所依據的數字。", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "融資費用:這筆信用將花費的金額,包含所有利息與費用。", facts: () => [["融資費用", m2(M.LOAN_INT)]] },
  financed: { text: "融資金額:實際提供的信用。", facts: () => [["融資金額", m2(LN.P)]] },
  totalpay: { text: "付款總額:借款人付完每一期預定還款後所付的總額。", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "聯邦消費信用法律:《貸款真實性法》(1968 年)、《平等信用機會法》(1974 年)與《公平債務催收作業法》(1977 年)。", facts: () => [["揭露條款", "《貸款真實性法》"], ["公平催收", "《公平債務催收作業法》"], ["不得歧視", "《平等信用機會法》"]] },
  tiers: { text: "FICO 五個分數區間的假想汽車貸款 APR:借款人風險越高,利率越高。", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "一位借款人往上爬升到更高的分數區間。", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["提供的 APR", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["過去的帳單是否按時繳清;遲繳、催收與破產都會扣分", "欠多少,以及用掉多少可用信用額度", "帳戶已開了多久", "最近開了或申請了多少帳戶", "信用的多樣性:信用卡、分期貸款、房貸"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "每期還款中用來減少餘額的部分。一開始很小,隨著利息縮小而增加。", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `利息:對仍欠餘額計的 APR ÷ 12,每月 ${pc(M.LOAN_I, 3)}。`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["總共", m2(M.LOAN_INT)]]; } },
  lbal: { text: "所欠的餘額,一開始降得慢,隨著每期還款有更多用於本金而降得更快。", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["第幾個月之後", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `只付最低還款額:餘額的 ${pc(C.minPct, 0)},至少 ${money(C.floor)}。隨著餘額減少,還款額也降低。`, facts: () => [['months', `${M.CARD_MIN.months}`], ["利息總額", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `每月付 ${money(C.fixed)}。`, facts: () => [['months', `${M.CARD_FIX.months}`], ["利息總額", m2(M.CARD_FIX.interest)]] },
  down: { text: "用儲蓄支付的頭期款:要借的更少,利息也更少。", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "借款金額:價格減頭期款。", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `${M.CAR.n} 個月內付的利息。`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', "總產量", 'MP', "總收益", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "這些箱子的 MR", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "工資（供給）", "總成本", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "第 5 章", title: "要素市場", sub: "工資與勞動需求",
    body: `
      <p class="lede">廠商賣出財貨，但也買進：工人、機器、土地。這些購買發生在<b>要素市場</b>，它們的價格是工資、利息與地租。</p>
      <p>圖中是一個假想的草莓採收工人市場，以及在其中僱人的 ${M.FIRMS} 家農場之一。左邊，勞動的需求與供給決定了工資，每天 ${usd(E0.W)}。右邊，農場把這個工資視為給定：對它而言，勞動在 ${usd(E0.W)} 的工資下供給，想要多少工人都有。它會一直僱用，直到下一名工人帶來的收入少於工資為止：${H} 名工人。當更多人想從事農場工作時，市場供給向右移，工資下降，農場僱用更多人。</p>
      <p>這一對圖就是這一章的核心。一名工人的價值是他的<b>邊際收益產值</b>：他多生產的產出，乘上產出的售價。廠商會一直僱用，直到這個值等於工人的成本，也就是<b>邊際資源成本</b>。在競爭的勞動市場中，這個成本就是工資；當一家廠商是唯一的僱主，也就是<b>獨買</b>時，這個成本高於工資，廠商會僱用較少的工人，也付給他們較低的工資。</p>
      <p>這是 AP 個體經濟學的第 5 單元，占選擇題的 10–13%。它運用第 3 單元的成本曲線與邊際思考，只有一個改變：廠商現在是買方。</p>
    `,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "市場決定工資；農場接受工資",
  },
  {
    kicker: '5.1', title: "要素市場", sub: "衍生需求，以及誰付錢給誰",
    body: `
      <p class="lede">在要素市場中，產品市場的角色對調了：<b>家計單位出售</b>生產要素，<b>廠商購買</b>它們。</p>
      <p>每種要素都賺得自己的價格：<b>勞動</b>得到<b>工資</b>，<b>資本</b>得到<b>利息</b>，<b>土地</b>得到<b>地租</b>。這些價格是訊號。護理師的高工資告訴學生去學護理；高地租告訴地主把土地用在那個用途。</p>
      <p>廠商想要一名工人，不是為了他本身，而是為了他生產的東西。它對勞動的需求是<b>衍生需求</b>：由它對產品的需求衍生而來。除非人們想要草莓，否則沒有人需要草莓採收工人。廠商是否僱用，取決於三件事：工人的生產力、他生產的東西的價格，以及他的成本。</p>
      <p>和任何市場一樣，在其他條件不變下：</p>
      <ul>
        <li>勞動的<b>需求量</b>隨工資上升而減少：每名工人現在必須替廠商賺得更多，才值得僱用；</li>
        <li>勞動的<b>供給量</b>隨工資上升而增加：較高的工資會吸引人離開其他工作和閒暇。</li>
      </ul>
      <p>圖中把工資固定在偏離均衡的位置，${usd(E0.W)}。高於均衡時，想工作的人比農場想僱用的人多：勞動出現超額供給，也就是失業。低於均衡時，農場缺工人。無論哪種情況，這個缺口都會把工資推回均衡。</p>
    `,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "勞動的需求量與供給量",
  },
  {
    kicker: '5.1', title: "總產量與邊際產量", sub: "每名工人增加的量",
    body: `
      <p class="lede">勞動的<b>邊際產量</b>（MP）是在其他所有投入都固定下，多僱用一名工人所造成的總產量變動。</p>
      <p>這家農場的田地與設備是固定的。它的僱用表：</p>
      ${hireTable}
      <p>第一名工人每天採 ${M.MP[0]} 箱。第二名增加 ${M.MP[1]}：總產量從 ${M.TP[1]} 增加到 ${M.TP[2]}。之後每名工人增加的更少，${M.MP.join(', ')}。這就是<b>邊際報酬遞減</b>（第 3 單元）：田地固定時，每名新的採收工人可用的空間更小、可採的植株更少。</p>
      <p>圖中一次一名工人地沿著總產量走。藍色：多一名工人。紅色：那名工人增加的箱數，每一步都比前一步短。在右邊，這些步伐化為長條：邊際產量下降，而它的下降正是使勞動需求向下傾斜的原因。</p>
      <p>最後兩欄標上了價格，那是下一頁的主題。</p>
    `,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "每名工人增加的更少",
  },
  {
    kicker: '5.1', title: "邊際收益產值", sub: "MRP = MP × P",
    body: `
      <p class="lede">一名工人的<b>邊際收益產值</b>（MRP）是僱用他所造成的總收益變動：MRP = ΔTR ÷ ΔL。它等於他的邊際產量乘以邊際收益，MRP = MP × MR。</p>
      <p>這家農場在完全競爭市場中銷售，無論賣出多少，每箱都是 ${usd(P)}，所以它的邊際收益就是價格，MRP = MP × P。（這也稱為<b>邊際產出價值</b>，VMP<sub>L</sub> = MP<sub>L</sub> × P。）</p>
      <p>第二名工人增加 ${M.MP[1]} 箱：${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}。從表中看，總收益從 ${usd(M.TR[1])} 上升到 ${usd(M.TR[2])}：同樣是 ${usd(M.MRP[1])}。每名工人的 MRP：${M.MRP.map(v => usd(v)).join(', ')}。</p>
      <p>圖中把邊際產量（箱）的藍色長條，乘上價格，變成 MRP（美元）的紅色長條。形狀相同，單位不同：MRP 下降，是因為 MP 下降。</p>
      <p>MRP 曲線就是廠商的<b>勞動需求曲線</b>：它說明每名工人對廠商值多少，也就是在每個工資下會僱用多少人。草莓價格上升，或工人更有生產力，都會使每一條長條升高。</p>
    `,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MP 乘以價格",
  },
  {
    kicker: '5.1', title: "邊際資源成本", sub: "多僱用一名工人的成本",
    body: `
      <p class="lede"><b>邊際資源成本</b>（MRC，也稱為邊際要素成本，MFC）是多僱用一單位要素所造成的總成本變動：MRC = ΔTC ÷ ΔL。</p>
      <p>這家農場是僱用採收工人的 ${M.FIRMS} 家農場之一。它太小，無法影響工資：每天 ${usd(W)}，它可以僱一名工人，也可以僱七名。所以每名工人恰好使它的成本增加 ${usd(W)}：MRC = <i>W</i>。</p>
      <p>一名工人一名工人地比較。圖中依序指向每名工人：</p>
      <ul>
        <li>第 1 名工人：MRP ${usd(M.MRP[0])}，MRC ${usd(W)}。他為利潤增加 ${usd(M.MRP[0] - W)}：僱用；</li>
        <li>第 ${H} 名工人：MRP ${usd(M.MRP[H - 1])} = MRC。僱用他不改變利潤；依慣例，廠商會僱用他，也就是 MRP ≥ MRC 的最後一名工人；</li>
        <li>第 ${H + 1} 名工人：MRP ${usd(M.MRP[H])} &lt; ${usd(W)}。他會使農場損失 ${usd(W - M.MRP[H])}：停止。</li>
      </ul>
      <p>每條被僱用的長條分成兩部分。藍色，到工資為止：付給工人的部分。紅色，在其上：他在工資之外替利潤增加的部分，總共是 ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = 每天 ${usd(M.GAIN)}。</p>
    `,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "逐名工人比較 MRP 與 MRC",
  },
  {
    kicker: '5.2', title: "勞動需求的移動", sub: "產出價格與生產力",
    body: `
      <p class="lede">工資的變動使廠商<b>沿著</b>它的勞動需求曲線移動。任何使每個工資下的 MRP 改變的因素，則會使曲線<b>移動</b>。</p>
      <p>MRP = MP × P，所以當其中任一部分改變時，勞動需求就會移動：</p>
      <ul>
        <li><b>產出的價格。</b>勞動需求衍生自對產品的需求。如果草莓賣得更貴，每名採收工人的 MRP 都會上升：採收工人的需求向右移。如果賣得更便宜，則向左移。</li>
        <li><b>生產力。</b>更好的工具、更多可搭配的資本、更多訓練：每名工人生產更多，所以 MP 與 MRP 上升，需求向右移。</li>
        <li><b>其他投入的價格。</b>如果取代採收工人的機器變便宜，農場會使用更多機器、更少採收工人（替代品）。如果採收工人搭配使用的機器變便宜，農場會同時多用兩者（互補品）。</li>
        <li>在市場中僱人的<b>廠商數目</b>。</li>
      </ul>
      <p>圖中需求在每個工資下移動 ${M.SH * 100} 名工人。向右：工資上升到 ${usd(SE.dUp.W)}，就業上升到 ${SE.dUp.L * 100}。向左：工資下降到 ${usd(SE.dDown.W)}，就業下降到 ${SE.dDown.L * 100}。當需求移動時，工資與就業朝<b>同一</b>方向變動。</p>
    `,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "勞動需求移動",
  },
  {
    kicker: '5.2', title: "勞動供給的移動", sub: "誰想做這份工作",
    body: `
      <p class="lede">當在每個工資下願意做某份工作的人數改變時，勞動供給會<b>移動</b>。它的決定因素：</p>
      <ul>
        <li><b>移民</b>與工作年齡人口的規模；以及<b>年齡分布</b>（一波退休潮使供給向左移）。</li>
        <li><b>教育與訓練</b>：培訓出更多護理師，使護理師的供給向右移。</li>
        <li><b>工作條件</b>：更安全或更愉快的工作，在相同工資下能吸引更多人。</li>
        <li><b>其他選擇</b>：如果工人能做的其他工作的工資上升，這份工作的供給會向左移。</li>
        <li><b>對閒暇的偏好</b>，以及對誰該工作、做什麼工作的<b>文化期待</b>。</li>
      </ul>
      <p>圖中供給在每個工資下移動 ${M.SH * 100} 名工人。向右，例如更多人想從事農場工作：工資下降到 ${usd(SE.sUp.W)}，就業上升到 ${SE.sUp.L * 100}。向左：工資上升到 ${usd(SE.sDown.W)}，就業下降到 ${SE.sDown.L * 100}。當供給移動時，工資與就業朝<b>相反</b>方向變動。</p>
      <p>工資本身的變動兩者都不是：它是沿著供給曲線的移動，也就是勞動供給量的變動。</p>
    `,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "勞動供給移動",
  },
  {
    kicker: '5.3', title: "完全競爭的勞動市場", sub: "市場決定工資；廠商接受工資",
    body: `
      <p class="lede">在<b>完全競爭的勞動市場</b>中，許多廠商僱用同一種工人，許多工人提供這種勞動。沒有任何一家廠商能影響工資：每一家都是<b>工資接受者</b>。</p>
      <p>AP 考試把它畫成並列的兩張圖。左邊是市場：向下的需求 <i>D</i><sub>L</sub>、向上的供給 <i>S</i><sub>L</sub>，在工資 <i>W</i>* = ${usd(E0.W)}、${E0.L * 100} 名工人處相交。右邊是一家廠商：在這個工資下，它想僱多少就能僱多少，所以對廠商的勞動供給在 <i>W</i>* 處是<b>水平的</b>，同時它也是廠商的 MRC。標示為 <i>S</i> = MRC = <i>W</i>。</p>
      <p>廠商在它的需求 MRP 與這條線相交處僱用：<b>MRP = MRC = <i>W</i></b>。那是 ${H} 名工人；${M.FIRMS} 家農場合計僱用 ${M.FIRMS * H}，即市場的數量。</p>
      <p>圖中市場供給向右移：工資下降到 ${usd(SE.sUp.W)}，農場的紅線隨之下移，農場僱用 ${M.lOf(SE.sUp.W)}。向左移時，工資上升到 ${usd(SE.sDown.W)}，農場僱用 ${M.lOf(SE.sDown.W)}。市場改變工資；廠商改變僱用的人數。</p>
      <p>即使廠商在產出市場中自行訂價，它在勞動市場中仍可以是工資接受者：地方獨占的商店仍可以用現行工資僱用收銀員。</p>
    `,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "市場與廠商並列",
  },
  {
    kicker: '5.3', title: "該僱用多少人", sub: "MRP 是廠商的勞動需求",
    body: `
      <p class="lede">在完全競爭勞動市場中的廠商，只要勞動的邊際收益產值至少等於市場工資，就會僱用工人，並在 MRP = <i>W</i> 處停止。</p>
      <p>圖中改變工資，讓農場自己選擇：</p>
      ${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["僱用的工人數", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
      <p>在每個工資下，農場沿著 MRP 長條往下僱用，直到最後一條不低於工資的長條。所以每個工資下僱用的人數可以從 MRP 曲線讀出：<b>MRP 是廠商的勞動需求曲線</b>，而它向下傾斜是因為邊際產量下降。</p>
      <p>比這少僱一名工人，就放棄了一名 MRP 超過工資的工人：損失利潤。多僱一名，則增加一名 MRP 低於工資的工人：又損失利潤。要素市場中的利潤極大化法則，和產品市場中的 MR = MC 是同一個邊際法則（第 3 單元），只是從投入的角度來看。</p>
      <p>在考試中：找出 MRP 至少等於工資的最後一名工人。工資為 ${usd(W)} 時，那是第 ${H} 名工人，他的 MRP 是 ${usd(M.MRP[H - 1])}；第 ${H + 1} 名工人的是 ${usd(M.MRP[H])}。</p>
    `,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "工資下降；農場僱用更多人",
  },
  {
    kicker: '5.3', title: "當廠商自行訂價時", sub: "MRP = MP × MR",
    body: `
      <p class="lede">如果廠商必須降價才能賣出更多，它的邊際收益就低於價格，而它的 MRP 是 MP × MR：比 MP × P 更低，而且下降得更快。</p>
      <p>假設（純屬假想）這家農場是這種莓果唯一的賣家，必須降價才能賣出更多箱。它的工人採的量不變，但每多一箱帶來的收入更少：</p>
      ${mrTable}
      <p>紅色長條是 MP × MR；灰色的虛影是先前的 MP × P。在市場工資 ${usd(W)} 下，農場現在只僱用 ${M.HIRE_MR} 名工人（MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}），而不是 ${H} 名。隨著僱用增加，它賣出的全部產品的價格下降，在 ${M.HIRE_MR} 名工人時從每箱 ${usd(M.TR_MR[1] / M.TP[1])} 降到 ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])}。</p>
      <p>法則沒有改變：在 MRP = MRC 處僱用。只是 MRP 要用 MR 來計算。這家廠商仍是工資接受者：它在<b>產出</b>市場是不完全競爭，在<b>勞動</b>市場是完全競爭，這是兩個互相獨立的問題。</p>
    `,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MP 乘以 MR",
  },
  {
    kicker: '5.3', title: "最低成本組合", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">要以最低成本生產，廠商使用投入的方式，必須讓花在每一種投入上的最後一塊錢帶來相同的邊際產量：MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>。</p>
      <p>現在農場也可以租用採收機器，租金為 <i>r</i> = 每天 ${usd(M.RENT)}。每種投入的邊際產量，以及每元的邊際產量（如 AP 表格所列，各自分開）：</p>
      ${costTable}
      <p>為什麼要相等？假設 MP<sub>L</sub>/<i>W</i> 是 ${g(M.perL[0])}，而 MP<sub>K</sub>/<i>r</i> 是 ${g(M.perK[2])}。把一塊錢從機器移到工人，得到的箱數會多於損失的箱數：產出相同，成本更低。只有當花在每一種投入上的最後一塊錢買到相同的產出時，轉換才沒有任何好處。</p>
      <p>圖中在兩種投入上同時降低一個水準，並把每種投入用到該水準為止。在每元 ${g(M.COST_STOPS[0])} 箱時：${M.useAt(M.perL, M.COST_STOPS[0])} 名工人與 ${M.useAt(M.perK, M.COST_STOPS[0])} 台機器。在 ${g(M.COST_STOPS[1])} 時：${M.useAt(M.perL, M.COST_STOPS[1])} 與 ${M.useAt(M.perK, M.COST_STOPS[1])}。在 ${g(M.COST_STOPS[2])} 時：${M.useAt(M.perL, M.COST_STOPS[2])} 與 ${M.useAt(M.perK, M.COST_STOPS[2])}。每一組都是生產該產出的最低成本方式。哪一組最好，取決於每箱的價格：見下一頁。</p>
    `,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "花在每種投入上的最後一塊錢",
  },
  {
    kicker: '5.3', title: "利潤極大化的組合", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">要使利潤極大，廠商使用每一種投入，直到它的 MRP 等於它的價格：MRP<sub>L</sub> = <i>W</i> 且 MRP<sub>K</sub> = <i>r</i>。同除之後，MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1。</p>
      <p>把每個邊際產量乘以每箱的價格 ${usd(P)}：</p>
      ${profitTable}
      <p>比值大於 1，表示花在那種投入上的最後一塊錢帶回的超過一塊錢：多用。小於 1，則少用。農場在兩者都為 1 時停止：<b>${B.L} 名工人</b>（MRP ${usd(M.MRP[B.L - 1])} = 工資）與 <b>${B.K} 台機器</b>（MRP ${usd(M.MRPK[B.K - 1])} = 租金）。</p>
      <p>每一個利潤極大的組合都是最低成本的：在 ${B.L} 名工人與 ${B.K} 台機器時，MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])}，MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}。但並非每一個最低成本的組合都使利潤極大。在 ${M.useAt(M.perL, M.COST_STOPS[0])} 名工人與 ${M.useAt(M.perK, M.COST_STOPS[0])} 台機器時，比值相等，都是 ${g(M.PROFIT_STOPS[0])}：每種投入帶回的仍多於它的成本，所以農場應該擴大。</p>
    `,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "每種投入都到比值為 1",
  },
  {
    kicker: '5.4', title: "獨買", sub: "勞動的唯一買家",
    body: `
      <p class="lede"><b>獨買</b>是只有單一買家的市場：這裡是小鎮上唯一的僱主。它面對整條向上傾斜的勞動供給，所以每多僱一名工人，就必須提高工資，而且是對每個人提高。</p>
      <p>小鎮假想的勞動供給：要吸引 <i>L</i> 名工人，僱主必須對他們所有人每天付 ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i>。</p>
      ${monoTable}
      <p>第四名工人需要 ${usd(M.sW(4))}，而已經在那裡的三個人也必須從 ${usd(M.sW(3))} 加到 ${usd(M.sW(4))}。總成本從 ${usd(M.TC[3])} 增加到 ${usd(M.TC[4])}：第四名工人的 MRC 是 ${usd(M.MRC[3])}，即他的工資加上 3 × ${usd(M.SUP.b)} 的加薪。</p>
      <p>圖中每一條長條都是這樣建構的：藍色，是從供給曲線上讀出的新工人的工資；疊在上面的紅色，是其他所有人的加薪。這些頂端描出<b>MRC 曲線</b>，它位在供給曲線<b>之上</b>，並且上升得快兩倍。對獨買者而言，一名工人的邊際資源成本大於他的工資。</p>
      <p>（第一名工人的兩者相等：沒有其他人需要加薪。）</p>
    `,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "工資，加上每個人的加薪",
  },
  {
    kicker: '5.4', title: "較少的工人，較低的工資", sub: "獨買的結果",
    body: `
      <p class="lede">獨買者在 <b>MRP = MRC</b> 處僱用，然後付給能吸引那麼多工人的最低工資，由此往下讀到<b>供給曲線</b>。</p>
      <p>從上一頁的表格來看（MRP 是先前那家農場的）：</p>
      <ul>
        <li>只要 MRP ≥ MRC 就僱用：第 ${MO.L} 名工人的 MRP 是 ${usd(M.MRP[MO.L - 1])}、MRC 是 ${usd(MO.mrc)}；第 ${MO.L + 1} 名工人的 MRP 是 ${usd(M.MRP[MO.L])}，但 MRC 是 ${usd(M.MRC[MO.L])}。所以 <i>Q</i><sub>m</sub> = ${MO.L}；</li>
        <li>工資：${MO.L} 名工人願意來，工資為 ${usd(MO.W)}，所以 <i>W</i><sub>m</sub> = ${usd(MO.W)}，而不是 ${usd(MO.mrc)}。</li>
      </ul>
      <p>面對相同供給的競爭性勞動市場，會落在 MRP 與供給相交處：${CO.L} 名工人，工資 ${usd(CO.W)}。獨買者僱用<b>較少的工人</b>（${MO.L} 對 ${CO.L}），付<b>較低的工資</b>（${usd(MO.W)} 對 ${usd(CO.W)}）。第 ${MO.L} 名工人帶來 ${usd(M.MRP[MO.L - 1])}，卻只領 ${usd(MO.W)}。</p>
      <p>畫圖時：MRP 向下傾斜；供給向上傾斜；MRC 從供給出發，並爬到供給之上。在 MRP = MRC 之下標出 <i>Q</i><sub>m</sub>，然後直接往下到供給曲線，得到 <i>W</i><sub>m</sub>。最常見的錯誤是從 MRC 或 MRP 讀出工資。</p>
    `,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC，工資從供給讀出",
  },
  {
    kicker: '5.4', title: "最低工資", sub: "在獨買市場與競爭市場中",
    body: `
      <p class="lede">高於獨買工資的最低工資會改變獨買者的 MRC：在願意以最低工資工作的人數之內，每名工人的成本就是最低工資。訂得好，它會同時提高工資<b>與</b>就業。</p>
      <p>最低工資為 ${usd(M.FLOORS[1])} 時，僱主可以僱用最多 ${F1.willing} 名工人而不必替任何人加薪：MRC 到那裡之前都平坦地維持在 ${usd(M.FLOORS[1])}。它在 MRP 與這條線相交處僱用：<b>${F1.L} 名工人，工資 ${usd(F1.W)}</b>，比沒有最低工資時的 ${MO.L} 名、工資 ${usd(MO.W)} 更多。這就是競爭的結果。</p>
      <p>訂得太高時，工資下限會減少工作機會。在 ${usd(M.FLOORS[2])} 時，有 ${F2.willing} 人想工作，但 MRP 在第 ${F2.L} 名工人之後降到 ${usd(M.FLOORS[2])} 以下：僱用 ${F2.L} 人，而有 ${F2.willing - F2.L} 人沒有工作。僱用的人數不會比完全沒有下限時更多，不過他們領得更多；更高的最低工資，則會使工作機會比獨買者提供的更少。當最低工資訂在 MRP 與供給相交的工資 ${usd(CO.W)} 時，就業最大。</p>
      <p>在<b>完全競爭</b>的勞動市場中，沒有這樣的範圍。高於均衡（5.1）而有約束力的最低工資，會增加勞動供給量並減少勞動需求量：工作機會減少，勞動出現超額供給，也就是失業。</p>
    `,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "工資的下限",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["移動量", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "草莓採收工人的市場：需求是各農場 MRP 曲線的總和；供給是在每個工資下願意採收的人。兩者相交處決定每家農場所付的工資。", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["供給移動了", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "農場接受的工資：水平的，因為農場可以用市場工資僱用想僱多少就多少。它是對農場的勞動供給，也是農場的邊際資源成本。", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "農場的勞動需求：每名工人的邊際收益產值，MP × P。它向下傾斜，是因為邊際產量下降。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "農場在 MRP = MRC = W 處僱用。", facts: s => [['wage', usd(side(s).W)], ["僱用的工人數", g(side(s).l)]] },
  lmkt: { text: "勞動需求向下傾斜：較高的工資必須由每名工人的 MRP 賺回來。供給向上傾斜：較高的工資吸引更多人來做這份工作。", facts: () => [["均衡工資", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "工資被固定在均衡之上時，想工作的人比被僱用的多：勞動超額供給（失業）。低於均衡時，廠商缺工人。箭頭是對工資的壓力。", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["勞動需求量", `${g(M.qD(w) * 100)}`], ["勞動供給量", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "偏離均衡的工資，以及它與每條曲線相交的位置。", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "總產量：固定田地上，每個工人數量所採收的每日箱數。它上升，但越來越慢。", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "每一對點之間：多一名工人（藍色）和那名工人增加的箱數（紅色），即他的邊際產量。紅色的階梯越來越短：邊際報酬遞減。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} 箱`]) },
  tpwalker: { text: "農場的勞動力與產出，一名工人一名工人地看。", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["每天箱數", g(M.tpOf(x))]]; } },
  mpbars: { text: "每名工人的邊際產量，以每天箱數計：下降。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "邊際產量：每名工人增加的箱數。", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `邊際收益產值：每名工人的邊際產量乘以每箱的價格 $${P}。僱用他所造成的總收益變動。`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P，就像農場以永遠不會下降的價格銷售時。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "農場必須降價才能賣出更多時的 MRP：MP × MR，低於 MP × P。", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "市場工資：只要 MRP 至少等於這個值就僱用。", facts: () => [['wage', usd(W)], ["被僱用，MP × P", `${H}`], ["被僱用，MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "MRP 曲線：農場願意付給每名工人的最高金額，所以它是農場的勞動需求曲線。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "對每名被僱用的工人，他的 MRP 高於工資的部分：他為農場利潤增加的量。", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["工資之外增加的量", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "對每名被僱用的工人，他的 MRP 中以工資形式付給他的部分。", facts: () => [["MRC = W", "市場工資，適用於每名工人"]] },
  hghost: { text: "未被僱用的工人：他們的 MRP 低於工資。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "工資：在競爭的勞動市場中，是每名工人的邊際資源成本。", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "被評估的工人：如果他的 MRP 至少等於他的 MRC，就僱用他。", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "移動之前的需求、供給與均衡。", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "勞動需求：隨產出價格、生產力、其他投入的價格與廠商數目而移動。", facts: shiftFacts('ld', true) },
  ldeq: { text: "新的均衡：需求移動之後，工資與就業朝同一方向變動。", facts: shiftFacts('ld', true) },
  ls0: { text: "移動之前的需求、供給與均衡。", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "勞動供給：隨移民、教育、工作條件、年齡分布、其他選擇、對閒暇的偏好與文化期待而移動。", facts: shiftFacts('ls', false) },
  lseq: { text: "新的均衡：供給移動之後，工資與就業朝相反方向變動。", facts: shiftFacts('ls', false) },
  costL: { text: `每名工人每元工資的邊際產量（$${W}）。紅色：在這個水準下使用的工人。`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `每台機器每元租金的邊際產量（$${M.RENT}）。藍色：在這個水準下使用的機器。`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "最後一塊錢的邊際產量，兩種投入相同：最低成本法則。", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `每名工人每元工資的 MRP（$${W}）。大於 1 時，他賺回的比他的成本多。`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `每台機器每元租金的 MRP（$${M.RENT}）。`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "花在每種投入上的最後一塊錢帶來的收益。利潤在兩者都為 1 時最大。", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `對小鎮唯一僱主的勞動供給：要吸引 L 名工人，它必須對他們所有人每天付 $${M.SUP.a} + $${M.SUP.b}L。`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "邊際資源成本：多僱一名工人所造成的工資總額變動。在供給之上，因為每僱用一人都會提高所有人的工資。", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "新工人的工資，從供給曲線上讀出。", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["他的工資", usd(M.sW(n))]]; } },
  mraise: { text: "多僱一人時，付給所有已在工作者的加薪。工資加上這些就是 MRC。", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "農場的 MRP（它的勞動需求）與小鎮的勞動供給。", facts: () => [["MRP 與供給相交", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC：在供給之上。獨買者在它與 MRP 相交處僱用。", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "獨買者在 MRP = MRC 處僱用，並付供給曲線上的工資。", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["最後一名工人的 MRP", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "相同供給下的競爭結果：MRP 與供給相交處。", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "從競爭的結果到獨買：較少的工人，較低的工資。", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "獨買者的 MRP、勞動供給，以及沒有工資下限時的 MRC。", facts: () => [["沒有下限", `${MO.L} 名工人，工資 ${usd(MO.W)}`]] },
  ffloor: { text: "最低工資。在它與供給相交之前，每名工人的成本就是最低工資：新的 MRC。", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "願意以最低工資工作、但僱主不會僱用的人：對他們而言 MRP 低於最低工資。", facts: () => [[`at ${usd(M.FLOORS[2])}`, `${g(F2.willing - F2.L)} 人沒有工作`]] },
  fpt: { text: "就業量與所付的工資，在 MRP 與新的 MRC 相交處。", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(["工人 <i>L</i>", ...W.map(r => r.L)], [["總產量", ...W.map(r => r.tp)], ["邊際產量", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["平均產量", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i>（箱）", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["總收益", PR.tr, BE.tr, LO.tr], ["顯性成本", PR.explicit, BE.explicit, LO.explicit], ["隱性成本", M.IMP, M.IMP, M.IMP],
  ["會計利潤", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["經濟利潤", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "第 3 章", title: "生產、成本與完全競爭模型", sub: "成本與競爭廠商",
    body: `
      <p class="lede">廠商把投入轉成產出，支付投入的費用，並選擇要生產多少。在完全競爭市場中，它不選擇自己的價格：價格由市場決定。</p>
      <p>圖中左邊是一個假想的草莓市場，右邊是其中 ${farms(n0)} 家相同農場之一。市場的供給與需求決定價格，每箱 ${usd(BE.P)}；藍色虛線把它延伸到農場，農場在這個價格下想賣多少箱都可以，但在更高的價格下一箱也賣不出去。農場每天生產 ${BE.q} 箱，也就是價格與它的邊際成本（紅色）相交處。</p>
      <p>然後需求上升。價格跳升到 ${usd(PR.P)}，農場生產更多，並賺得經濟利潤（紅色矩形）。利潤吸引新的農場進入，供給向右移，價格回落到 ${usd(BE.P)}，也就是農場平均總成本的最低點。當需求下降時，虧損會把農場推出市場，直到價格再度回到那裡。</p>
      <p>這一章從頭建立這幅圖：多一名工人為產出增加多少（3.1）、產出在短期（3.2）與長期（3.3）要花多少成本、經濟學家所說的利潤是什麼（3.4）、廠商如何選擇產量（3.5）、它何時停業或離開（3.6），以及完全競爭市場為什麼最後是有效率的（3.7）。這些頁面上的每個成本都來自同一家農場的成本表，所以各頁的數字彼此一致。這是 AP 個體經濟學的第 3 單元，占選擇題的 22–25%，是考試中最大的單元。</p>
    `,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "市場決定價格；農場接受價格",
  },
  {
    kicker: '3.1', title: "生產函數", sub: "投入進去，產出出來",
    body: `
      <p class="lede"><b>生產函數</b>說明廠商從每一種投入組合中得到多少產出。</p>
      <p>經濟學家依廠商能改變什麼來劃分時間：</p>
      <ul>
        <li>在<b>短期</b>，至少有一種投入是<b>固定的</b>，通常是資本：建築物、機器。廠商藉由改變它的<b>變動</b>投入，例如勞動，來改變產出。</li>
        <li>在<b>長期</b>，每一種投入都是變動的：廠商可以蓋更大的廠房，或關閉一座。沒有固定的投入。</li>
      </ul>
      <p>短期不是指幾個月。餐車可以在一週內讓廚房擴大一倍；煉鋼廠則需要好幾年。</p>
      <p>一家假想的麵包店有一間廚房和烤箱（固定），並僱用烘焙師（變動）。<b>總產量</b>（TP）是每個工人數量下的產出：</p>
      ${workTable}
      <p>圖中沿著 TP 走，一次僱用一名工人（紅色階梯是那名工人增加的量）。產出起初陡峭上升，然後變慢，在 ${M.TPMAX.L} 名工人時達到最高點 ${M.TPMAX.tp} 條麵包，當第 ${M.TPMAX.L + 1} 名工人擠進廚房時就下降。</p>
    `,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "僱用工人時的總產量",
  },
  {
    kicker: '3.1', title: "邊際產量與平均產量", sub: "邊際報酬遞減",
    body: `
      <p class="lede"><b>邊際產量</b>（MP）是多一單位投入帶來的額外產出：MP = ΔTP ÷ ΔL。<b>平均產量</b>（AP）是每單位投入的產出：AP = TP ÷ L。</p>
      <p>麵包店的第 1 名工人增加 ${W[1].mp} 條麵包，第 2 名 ${W[2].mp}，第 3 名 ${W[3].mp}：當工人<b>專業分工</b>時，MP 上升，一人揉麵、一人整形、一人看烤箱。第 ${M.DMR} 名只增加 ${W[M.DMR].mp}，然後是 ${W[M.DMR + 1].mp}、${W[M.DMR + 2].mp} 與 ${f(W[M.DMR + 3].mp, 0)}。</p>
      <p>這個下降就是<b>邊際報酬遞減</b>：當廠商在其他投入固定的情況下增加某一種投入時，每多一單位最終增加的產出會比前一單位少。工人們共用同一個廚房和烤箱。這是短期的概念；在長期，麵包店可以蓋第二間廚房。</p>
      <p>在下圖中，MP（紅色）畫在工人數量的中間位置，因為每名工人的 MP 是兩者之間的變動量。從中可以讀出三件事：</p>
      <ul>
        <li>MP 為正時，TP 上升；TP 在 MP 降到零處最高；負的 MP（第 ${M.PF.n} 名工人，${f(W[M.PF.n].mp, 0)}）使 TP 下降。</li>
        <li>當 MP 高於 AP 時，它把平均值拉高；低於時，則拉低。所以 <b>MP 在 AP 的最大值處與 AP 相交</b>：${M.APMAX.L} 名工人時每名工人 ${g(M.APMAX.ap)} 條麵包。</li>
        <li>邊際報酬遞減開始於 MP 的高峰，而不是它變成負數的地方。</li>
      </ul>
    `,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "MP 上升，然後遞減，並在 AP 的高峰處與它相交",
  },
  {
    kicker: '3.2', title: "固定成本、變動成本與總成本", sub: "短期的產出成本",
    body: `
      <p class="lede">在短期，廠商的<b>總成本</b>是它的<b>固定成本</b>加上<b>變動成本</b>：TC = TFC + TVC。</p>
      <ul>
        <li><b>固定成本</b>不隨產出改變：土地的租金、保險、包裝棚的貸款。它們在每個產出下都一樣，<i>包括零</i>：什麼都不採收的農場仍要支付它們。</li>
        <li><b>變動成本</b>隨產出上升：採收工人的工資、箱子、燃料。產出為零，變動成本為零。</li>
      </ul>
      <p>從這裡開始，用一家假想的草莓農場。它每天的成本：</p>
      ${totTable}
      <p>TFC 是 ${usd(M.C.fc)} 處的一條水平線。TVC 從零開始上升，起初緩慢，然後變快。TC 是 TVC 向上抬高 ${usd(M.C.fc)}：兩條曲線在每個產出下都有相同的形狀與相同的斜率，兩者之間的差距永遠是 TFC。圖中的長條在農場目前生產的產出下，把這兩個部分堆疊起來。</p>
      <p>在長期，沒有固定成本：每一項成本都是變動的（3.3）。</p>
    `,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "TC 是 TVC 抬高 TFC",
  },
  {
    kicker: '3.2', title: "平均成本與邊際成本", sub: "MC 在 AVC 與 ATC 的最低點與它們相交",
    body: `
      <p class="lede"><b>邊際成本</b>是多一單位的額外成本：MC = ΔTC ÷ ΔQ。<b>平均成本</b>是每單位的成本：AFC = TFC ÷ Q，AVC = TVC ÷ Q，ATC = TC ÷ Q = AFC + AVC。</p>
      ${avgTable}
      <p>由於 TFC 從不改變，MC 也等於 ΔTVC ÷ ΔQ：從 ${C[7].q} 箱到 ${C[8].q} 箱，TC 從 ${C[7].tc} 上升到 ${C[8].tc}，TVC 從 ${C[7].vc} 上升到 ${C[8].vc}，兩者都增加 ${C[8].mc}。</p>
      <ul>
        <li><b>AFC</b> 在每個產出下都下降：同樣的 ${usd(M.C.fc)} 分攤到更多箱。</li>
        <li><b>MC</b> 先下降，然後上升：它的最低點在 ${M.MCMIN.q} 箱（曲線上為 ${usd(M.MCMIN.c)}）。紅點是表中的 MC，畫在各產出的中間位置。</li>
        <li><b>AVC</b> 與 <b>ATC</b> 呈 U 形。兩者之間的差距是 AFC，所以隨著產出增加而縮小。</li>
      </ul>
      <p>邊際值拉動平均值。當 MC 低於某個平均值時，它把平均值往下拉；一旦 MC 高於它，就把它往上拉。所以 <b>MC 在 AVC 與 ATC 的最小值處與它們相交</b>：AVC 的在 ${M.SHUT.q} 箱，${usd(M.SHUT.c)}；ATC 的在 ${M.BE.q} 箱，${usd(M.BE.c)}。在考試時就這樣畫：MC 向上穿過每個 U 形的底部，AVC 的底部在 ATC 的左下方。</p>
    `,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "MC 穿過 AVC 與 ATC 的底部",
  },
  {
    kicker: '3.2', title: "邊際成本為什麼上升", sub: "以及什麼會使成本曲線移動",
    body: `
      <p class="lede">邊際成本是邊際產量的鏡像。邊際報酬遞減使 MC 曲線向上傾斜。</p>
      <p>回到麵包店，每名工人每天的成本是 ${usd(M.PF.wage)}。一條麵包的額外成本是工資除以那名工人增加的麵包數，MC = <i>w</i> ÷ MP：</p>
      <ul>
        <li>僱用第 3 名工人（MP ${W[3].mp}）：${M.PF.wage} ÷ ${W[3].mp} = 每條 ${usd(mcw(3))}；</li>
        <li>第 5 名（MP ${W[5].mp}）：${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))}；</li>
        <li>第 6 名（MP ${W[6].mp}）：${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}。</li>
      </ul>
      <p>當 MP 上升時，MC 下降：這就是 MC 下降的部分，來自<b>專業化與分工</b>，也就是工人各自做好一項工作。當 MP 遞減時，MC 上升。</p>
      <p>當投入的成本或生產力改變時，成本曲線會移動。圖中對照農場的曲線（灰色）跑三種情況：</p>
      <ul>
        <li><b>變動投入變貴</b>（工資上漲 ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}%）：MC、AVC 與 ATC 上移。AFC 不動。</li>
        <li><b>固定成本上升</b>（租金每天上漲 ${usd(M.SHIFTS.cases[1].df)}）：只有 AFC 與 ATC 上移。MC 與 AVC 不動，因為它們只計算變動成本。</li>
        <li><b>生產力提高</b>（更好的技術、更熟練的工人）：每箱需要的投入更少，所以 MC、AVC 與 ATC 下移。</li>
      </ul>
      <p>第二種情況是 AP 的最愛：總額稅或執照費是固定成本，所以它不會改變 MC，也就不會改變利潤極大的產量（3.5）。</p>
    `,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "工資、租金、技術",
  },
  {
    kicker: '3.3', title: "長期成本", sub: "規模經濟與最小效率規模",
    body: `
      <p class="lede">在長期，廠商可以改變每一種投入，所以所有成本都是變動的。它選擇廠房的大小。</p>
      <p>每種廠房規模都有自己的短期 ATC 曲線（灰色）。<b>長期平均總成本</b>曲線（LRATC，紅色）是廠商可以選擇任何規模時，每個產出下每單位的最低成本：它從所有短期曲線的下方穿過，並與每一條相切。</p>
      <p>它的形狀來自<b>規模報酬</b>，也就是當所有投入按相同比例增加時產出的變化：</p>
      <ul>
        <li><b>規模報酬遞增</b>：每種投入加倍，產出增加不只一倍。每單位成本下降：<b>規模經濟</b>。較大的廠商可以讓工人與經理專業化、使用更大更有效率的機器，並大量採購投入。</li>
        <li><b>規模報酬固定</b>：產出加倍；LRATC 是平的。</li>
        <li><b>規模報酬遞減</b>：產出增加不到一倍。每單位成本上升：<b>規模不經濟</b>。非常大的廠商很難協調；經理搞不清楚下面發生了什麼事。</li>
      </ul>
      <p>LRATC 達到最低點的最小產出是<b>最小效率規模</b>（MES）：這裡是每天 ${M.LR.mes} 箱，每箱 ${usd(M.LR.min)}。農場自己的廠房（藍色，來自它的成本表）剛好在那裡與 LRATC 相切。</p>
      <p>MES 有助於決定一個市場容納多少家廠商。買方在 ${usd(M.LR.min)} 時每天想要 ${M.E0.Q.toFixed(0)} 千箱，足夠讓 ${farms(n0)} 家農場以最小效率規模運作：許多小廠商，這正是完全競爭所需要的。當 MES 相對於整個市場的需求很大時，例如製造飛機，只有少數幾家廠商能以低成本生產，市場就趨於集中（第 4 章）。</p>
    `,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "每種廠房規模之下的 LRATC",
  },
  {
    kicker: '3.4', title: "利潤的種類", sub: "會計利潤、經濟利潤與正常利潤",
    body: `
      <p class="lede">利潤是收益減成本，但是哪些成本？會計師減去<b>顯性成本</b>，也就是付出去的錢。經濟學家還要減去<b>隱性成本</b>：業主已經擁有的資源的機會成本。</p>
      <ul>
        <li><b>會計利潤</b> = 總收益 − 顯性成本。</li>
        <li><b>經濟利潤</b> = 總收益 − 顯性成本 − 隱性成本 = 會計利潤 − 隱性成本。</li>
      </ul>
      <p>農場的主人親自經營農場，放棄了別處每天 ${usd(M.IMPLICIT.wage)} 的工作，並且把存款放在農場裡，這些存款每天本來可以賺 ${usd(M.IMPLICIT.interest)} 的利息。她的隱性成本，每天 ${usd(M.IMP)}，是農場固定成本的一部分。在三種價格下：</p>
      ${profTable}
      <p>在 ${usd(BE.P)} 時，農場的會計利潤 ${usd(BE.acct)} 恰好支付它的隱性成本：經濟利潤為零。這就是<b>正常利潤</b>，剛好讓業主留在這個事業而不去做她次佳事業的報酬。賺取零經濟利潤的廠商，表現得和它在其他任何地方一樣好。</p>
      <p>廠商回應的是<b>經濟</b>利潤，而不是會計利潤。在 ${usd(LO.P)} 時，農場顯示會計虧損 ${usd(-LO.acct)}，但它的經濟虧損 ${usd(-LO.profit)} 才是告訴業主她到別處會做得更好的訊號。一家事業可能顯示會計利潤，但在經濟意義上仍在賠錢；它的業主在長期會離開它（3.6）。</p>
    `,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "收益、成本與兩種利潤",
  },
  {
    kicker: '3.5', title: "利潤極大化", sub: "在 MR = MC 處生產",
    body: `
      <p class="lede">廠商在<b>邊際收益等於邊際成本</b>的產出下賺得最多利潤：MR = MC。</p>
      <p><b>邊際收益</b>是多一單位的額外收益，ΔTR ÷ ΔQ。競爭市場中的農場以市場價格賣出每一箱，所以它的 MR 就是價格，這裡是 ${usd(M.MAXP)}。</p>
      <p>一次想一箱。如果下一箱增加的收益多於成本（MR &gt; MC），生產它會提高利潤：生產。如果它增加的成本較多（MR &lt; MC），它會降低利潤：不要生產。所以擴大到 MR = MC 為止。</p>
      ${maxTable}
      <p>第 ${C[9].q} 箱的成本是 ${usd(C[9].mc)}，帶來 ${usd(M.MAXP)}：生產它。第 ${C[10].q} 箱的成本是 ${usd(C[10].mc)}：利潤從 ${usd(maxRows[4][3])} 降到 ${usd(maxRows[5][3])}。看表時，生產最後一個 MR ≥ MC 的單位。</p>
      <p>左圖用總量顯示同樣的答案：利潤是 TR 與 TC 之間的差距（紅色），在 ${PR.q} 箱最大，此處兩條曲線平行：TR 的斜率是 MR，TC 的斜率是 MC。</p>
      <p>MR = MC 找出的是<i>最佳</i>產出；它並不保證有利潤。如果價格很低，最佳結果可能是虧損（3.6）。而且 MR = MC 在 MC 上升處成立：在 MC 下降並穿過 MR 之處，多一單位仍然增加利潤。</p>
    `,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "最大的差距在 MR = MC 處",
  },
  {
    kicker: '3.6', title: "生產或停業", sub: "短期的決策",
    body: `
      <p class="lede">在短期，只要價格能涵蓋平均變動成本，廠商就繼續生產。如果價格降到最低 AVC 以下，它就停業。</p>
      <p><b>停業</b>的廠商什麼都不生產，但仍要支付固定成本：它的虧損是 TFC。所以問題是生產是否虧得比這少。只要收益能涵蓋變動成本（TR ≥ TVC，或 P ≥ AVC），答案就是肯定的：高於 AVC 的每一塊錢都用來貢獻固定成本。</p>
      <ul>
        <li><b>P &gt; ATC</b>（${usd(PR.P)}）：有經濟利潤。生產 ${PR.q} 箱。</li>
        <li><b>P = 最低 ATC</b>（${usd(BE.P)}）：<b>損益兩平點</b>，${BE.q} 箱。正常利潤，經濟利潤為零。</li>
        <li><b>最低 AVC ≤ P &lt; ATC</b>（${usd(LO.P)}）：虧損，但繼續生產。在 ${LO.q} 箱時收益是 ${usd(LO.tr)}，變動成本 ${usd(C[LO.q].vc)}，剩下 ${usd(LO.tr - C[LO.q].vc)} 用來貢獻 ${usd(M.C.fc)} 的固定成本。虧損 ${usd(-LO.profit)}，比停業的 ${usd(M.C.fc)} 好。</li>
        <li><b>P &lt; 最低 AVC</b>（${usd(SH.P)}）：<b>停業</b>。沒有任何產出能涵蓋變動成本；每一箱都讓虧損加深。只損失 ${usd(M.C.fc)}，不會更多。</li>
      </ul>
      <p><b>停業點</b>是 AVC 的最小值，（${M.SHUT.q} 箱，${usd(M.SHUT.c)}）。所以廠商的<b>短期供給曲線</b>是它在最低 AVC 之上的 MC 曲線：在每個價格下，它在 P = MC 處供給，低於 ${usd(M.SHUT.c)} 就什麼都不供給。把每家農場的 MC 加總，就得到市場的供給曲線。</p>
    `,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "利潤、損益兩平、虧損、停業",
  },
  {
    kicker: '3.6', title: "進入或退出", sub: "長期的決策",
    body: `
      <p class="lede">在長期，沒有進入或退出的障礙，廠商會進入有經濟利潤的市場，並離開預期有經濟虧損的市場。</p>
      <p>看圖中的迴圈，每家農場都和我們的一樣：</p>
      <ol>
        <li>市場從長期均衡開始：${farms(n0)} 家農場，價格 ${usd(M.E0.P)}，每天 ${M.E0.Q.toFixed(0)} 千箱。每家農場損益兩平。</li>
        <li>需求在每個價格下增加 ${M.MK.s} 千箱。在短期，農場的數量是固定的，所以價格上升到 ${usd(M.ESR.P)}，每家農場生產 ${PR.q} 箱，每天的經濟利潤為 ${usd(PR.profit)}。</li>
        <li>這筆利潤是個訊號：資源在這裡賺得比別處多。新的農場<b>進入</b>，市場供給向右移，價格下降，直到回到 ${usd(M.ELR.P)}，也就是 ATC 的最小值，利潤消失。現在 ${farms(n1)} 家農場生產 ${M.ELR.Q.toFixed(0)} 千箱。</li>
        <li>需求回落。由於產業變大，價格降到 ${usd(M.ELO.P)}：每家農場每天虧損 ${usd(-LO.profit)}，但能涵蓋 AVC，所以暫時繼續生產。</li>
        <li>在長期，虧損迫使農場<b>退出</b>。供給向左移，直到價格再度回到 ${usd(M.E0.P)}。</li>
      </ol>
      <p>進入與退出移動的是<b>市場供給曲線</b>；每家廠商只是沿著自己的 MC 滑動。只有在經濟利潤為零時它們才會停止，所以競爭廠商在長期只賺取正常利潤。</p>
    `,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "利潤吸引進入；虧損驅使退出",
  },
  {
    kicker: '3.7', title: "完全競爭", sub: "價格接受者：P = MR = AR = D",
    body: `
      <p class="lede"><b>完全競爭</b>市場中有許多小廠商銷售相同的產品，沒有進入或退出的障礙。沒有任何一家廠商有任何市場力量。</p>
      <ul>
        <li><b>許多賣方</b>，每一家都小到無法改變市場價格；以及許多買方。</li>
        <li><b>相同（標準化）的產品</b>：一家農場的草莓和另一家的一樣好。</li>
        <li><b>自由進入與退出</b>，而且買賣雙方都知道價格。</li>
      </ul>
      <p>所以每家廠商都是<b>價格接受者</b>。它可以按市場價格賣出想賣的全部，高於市場價格則一箱都賣不出去：買方會去隔壁的農場。它的需求曲線是<b>完全有彈性</b>的，是市場價格處的一條水平線。</p>
      <p>每一箱都以相同的價格賣出，所以每一箱都為收益增加那個價格（MR = P），而且每箱的收益也是那個價格（AR = TR ÷ Q = P）。對競爭廠商而言，<b>P = MR = AR = D</b>：同一條線。</p>
      <p>AP 考試要求把它畫成<b>並列的兩張圖</b>，如圖中所示。市場（左）有向下的需求與向上的供給；兩者相交處決定價格。把該價格延伸到廠商（右），成為水平的 MR = D 線，然後在它與 MC 相交處標出產出。把市場的數量標為 <i>Q</i><sub>M</sub>，廠商的標為 <i>Q</i><sub>F</sub>：農場的 ${BE.q} 箱只占市場 ${M.E0.Q.toFixed(0)} 千箱的一小部分。</p>
      <p>價格傳遞資訊：市場價格告訴每家農場，買方對多一箱的評價是多少，農場就一直生產到它的邊際成本達到那個價格為止。農場不需要知道其他任何事。</p>
    `,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "並列：市場與廠商",
  },
  {
    kicker: '3.7', title: "圖上的利潤與虧損", sub: "矩形：(P − ATC) × Q",
    body: `
      <p class="lede">在廠商圖上，經濟利潤或虧損是一個矩形：它的高是所選產出下價格與 ATC 的差距，寬是產出。</p>
      <p>利潤 = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>。要塗出它：找出 MR = MC 的 Q；往上到該 Q 處的 ATC；矩形位於價格線與該 ATC 之間，從零到 Q。</p>
      <ul>
        <li>在 ${usd(PR.P)}：${PR.q} 箱，ATC ${usd(PR.atc)}。利潤 (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}，與 TR − TC = ${PR.tr} − ${PR.tc} 相同。矩形位於 ATC 之上、價格之下。</li>
        <li>在 ${usd(BE.P)}：${BE.q} 箱，ATC ${usd(BE.atc)}。沒有矩形：經濟利潤為零。</li>
        <li>在 ${usd(LO.P)}：${LO.q} 箱，ATC ${usd(LO.atc)}。虧損 (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}。矩形位於 ATC 之下、價格之上。</li>
      </ul>
      <p>常見的疏失：使用 P = ATC 處或 ATC 最低處的產出（廠商是在 MR = MC 處生產）；把高度量到 AVC 而不是 ATC；或是在錯誤的產出下讀取 ATC。</p>
      <p>有虧損時，只要 P ≥ AVC，農場仍會生產。在 ${usd(LO.P)} 時，${LO.q} 箱的 AVC 是 ${usd(LO.avc)}，低於價格，所以生產虧損 ${usd(-LO.profit)}，而停業會虧損 ${usd(M.C.fc)}。</p>
    `,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "利潤或虧損矩形",
  },
  {
    kicker: '3.7', title: "長期均衡與效率", sub: "P = MC = 最低 ATC",
    body: `
      <p class="lede">在長期均衡中，完全競爭市場同時有<b>配置效率</b>與<b>生產效率</b>，而且每家廠商都賺取零經濟利潤。</p>
      <ul>
        <li><b>配置效率</b>：市場生產社會最重視的數量，此時最後一單位的邊際效益等於它的邊際成本。需求衡量買方的邊際效益；供給衡量廠商的邊際成本。在均衡時價格同時等於兩者：<b>P = MB = MC</b>，這裡是 ${M.E0.Q.toFixed(0)} 千箱時的 ${usd(M.E0.P)}。偏離均衡時，紅色長條是差距：超過均衡，一箱的成本高於買方對它的評價；不到均衡，價值高於成本的一箱卻沒有被生產。</li>
        <li><b>生產效率</b>：以最低可能的成本生產財貨，也就是在 ATC 的最小值處。在長期，進入與退出迫使價格降到最低 ATC，而每家廠商都在那裡生產：<b>P = 最低 ATC</b>，${usd(BE.atc)} 時 ${BE.q} 箱。在任何其他產出下（農場上的紅色長條），每一箱的成本都會更高。</li>
        <li><b>零經濟利潤</b>：P = ATC。只有正常利潤。</li>
      </ul>
      <p>這三者同時成立於一點：<b>P = MR = MC = 最低 ATC</b>。配置效率在短期均衡中也成立，因為每家廠商已經在 P = MC 處生產；生產效率要等到長期，那時進入與退出把價格帶到最低 ATC。</p>
    `,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = 最低 ATC",
  },
  {
    kicker: '3.7', title: "固定、遞增與遞減的成本", sub: "長期供給曲線",
    body: `
      <p class="lede">進入之後價格落在哪裡，取決於產業的成長是否改變其廠商的成本。<b>長期供給曲線</b>（LRS）連接各個長期均衡。</p>
      <p>圖中需求從 D<sub>0</sub> 上升到 D<sub>1</sub>。價格先沿著短期供給跳升到 ${usd(M.ESR.P)}；然後廠商進入。最後落在哪裡取決於產業：</p>
      <ul>
        <li><b>固定成本產業</b>：進入不改變投入價格，所以每家廠商的 ATC 不變，價格回到 ${usd(M.LRS.P[0])}。LRS 是<b>水平的</b>；產出上升到 ${M.LRS_Q[0].toFixed(0)} 千箱。</li>
        <li><b>遞增成本產業</b>：新廠商抬高稀少的投入（農地、採收工人）的價格，使每家廠商的成本曲線上移。新的長期價格較高，${usd(M.LRS.P[1])}。LRS <b>向上傾斜</b>；產出 ${M.LRS_Q[1].toFixed(0)} 千。</li>
        <li><b>遞減成本產業</b>：較大的產業降低其廠商的成本，例如專門投入的供應商成長並變得更便宜。新的價格較低，${usd(M.LRS.P[2])}。LRS <b>向下傾斜</b>；產出 ${M.LRS_Q[2].toFixed(0)} 千。</li>
      </ul>
      <p>在每種情況下，廠商最後都落在（新的）ATC 的最小值處，經濟利潤為零：長期價格取決於產業在其長期成本上的哪個位置運作。這一章大部分假設成本固定；許多使用稀少投入的產業則是成本遞增。</p>
    `,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "水平、上升、下降",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `農場的成本曲線，來自它的成本表。MC（紅色）在最小值（${M.SHUT.q} 箱，${usd(M.SHUT.c)}）與 AVC 相交，並在最小值（${M.BE.q} 箱，${usd(M.BE.c)}）與 ATC 相交。`, facts: () => [["最低 AVC", usd(M.SHUT.c)], ["最低 ATC", usd(M.BE.c)], ["固定成本", usd(M.C.fc)]] },
  [`${K}price`]: { text: "農場從市場接受的價格：它的需求、邊際收益與平均收益，是同一條水平線。它在這條線與 MC 相交處生產。", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "經濟利潤或虧損：在 P = MC 的產出下的 (P − ATC) × Q。在 ATC 之上是利潤；之下是虧損。", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= 利潤", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `草莓的市場需求：Qd = ${M.MK.A} − P，以每天千箱計，當品味、所得或其他決定因素改變時會移動。`, facts: s => [["移動量", `${f(side(s).s, 0)} 千箱`]] },
  msup: { text: "短期市場供給：每家農場在最低 AVC 之上的 MC，乘以農場數量。進入使它向右移；退出使它向左移。", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["各自生產", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "市場均衡：每家農場所接受的價格。", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} 千箱`], ['now', a.phase]]; } },
  edem: { text: "市場需求：買方願意為多一箱付的價格，即他們的邊際效益。", facts: () => [["平衡時", usd(M.E0.P)]] },
  esup: { text: `市場供給：${farms(n0)} 家農場的邊際成本加總。`, facts: () => [["平衡時", usd(M.E0.P)]] },
  eeq: { text: "長期均衡：P = MB = MC，配置效率的數量。", facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} 千箱`]] },
  elost: { text: "偏離均衡的探測。在市場中是邊際效益與邊際成本之間的差距；在農場是 ATC 高於其最小值的程度。", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["市場 Q", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["農場 Q", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "總產量：廚房固定時，麵包店在每個工人數量下的產出。", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "邊際產量：多一名工人增加的麵包。它上升，然後遞減，並變成負的。", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "平均產量：每名工人的麵包數。MP 在它的高峰處與它相交。", facts: () => [["最高 AP", `${M.APMAX.L} 名工人時 ${g(M.APMAX.ap)}`]] },
  workers: { text: "變動投入：烘焙師，一次一名地被僱進大小固定的廚房。", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `每天 ${usd(M.PF.wage)}`]] },
  totals: { text: `總固定成本、總變動成本與總成本。TC 與 TVC 的形狀相同，相距 ${usd(M.C.fc)}。`, facts: () => [['TFC', usd(M.C.fc)], ["TVC 在 8", usd(C[8].vc)], ["TC 在 8", usd(C[8].tc)]] },
  stack: { text: "目前產出下的總成本：變動成本（藍色）在固定成本（灰色）之下。", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "邊際成本：TC（與 TVC）的斜率。紅點：表中的 MC，位於各產出的中間。", facts: () => [["最低 MC", `${M.MCMIN.q} 箱時 ${usd(M.MCMIN.c)}`], ["與 AVC 相交", `${M.SHUT.q} crates`], ["與 ATC 相交", `${M.BE.q} crates`]] },
  avgs: { text: "ATC（墨色）、AVC（藍色）與 AFC（灰色）。ATC 與 AVC 之間的差距就是 AFC。", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "MC 在 AVC 與 ATC 的最低點與它們相交。", facts: () => [["最低 AVC", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["最低 ATC", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "目前產出下的每一種單位成本。", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "任何改變之前的農場成本曲線。", facts: () => [["最低 AVC", usd(M.SHUT.c)], ["最低 ATC", usd(M.BE.c)]] },
  shifted: { text: "改變之後的成本曲線。變動投入的價格使 MC、AVC 與 ATC 移動；固定成本只使 AFC 與 ATC 移動。", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["8 箱時的 MC", usd(M.mc(8, a.k))], ["8 箱時的 ATC", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "長期平均總成本：當每種投入都可以改變時，每個產出下每箱的最低成本。", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} 箱（MES）`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "其他廠房規模的短期 ATC 曲線。LRATC 從下方與每一條相切。", facts: () => [["所畫的廠房", M.LR.plants.join(', ')]] },
  farmplant: { text: "這家農場的短期 ATC，來自它的成本表：它的底部在最小效率規模處與 LRATC 相切。", facts: () => [["最低 ATC", `${M.BE.q} 箱時 ${usd(M.BE.c)}`]] },
  mes: { text: "最小效率規模：長期平均成本最低的最小產出。", facts: () => [['MES', `每天 ${M.LR.mes} 箱`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "廠商規模沿著 LRATC 移動：規模經濟，然後規模報酬固定，然後規模不經濟。", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "總收益：價格 × 數量。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "經濟成本：付出去的顯性成本，加上隱性成本（業主放棄的工資與利息）。", facts: () => [['implicit', usd(M.IMP)], ["$87 時的顯性成本", usd(PR.explicit)]] },
  acct: { text: "會計利潤：收益只減去顯性成本。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "經濟利潤：收益減去顯性與隱性成本。零就是正常利潤。", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `總收益（一條直線，斜率 ${usd(M.MAXP)}）與總成本。`, facts: () => [["9 箱時的 TR", usd(PR.tr)], ["9 箱時的 TC", usd(PR.tc)]] },
  gap: { text: "利潤：TR 與 TC 之間的垂直差距，在它們的斜率 MR 與 MC 相等處最寬。", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "邊際收益（價格）與邊際成本。在它們相交處生產，位於上升的 MC 上。", facts: () => [['MR', usd(M.MAXP)], ["MC = MR 在", `${PR.q} crates`]] },
  mprobe: { text: "再多一箱：只要 MR ≥ MC 就值得生產。", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "損益兩平點（最低 ATC）與停業點（最低 AVC）。", facts: () => [['break-even', `${usd(M.BE.c)}，${M.BE.q} 箱`], ['shutdown', `${usd(M.SHUT.c)}，${M.SHUT.q} 箱`]] },
  ldem: { text: "需求上升前後的市場需求。", facts: () => [['shift', `${M.MK.s} 千箱`]] },
  lsup: { text: "原有農場的短期供給。需求沿著它上升，價格會先上漲。", facts: () => [["短期價格", usd(M.ESR.P)]] },
  lrs: { text: "長期供給：通過進入前後的長期均衡。", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["長期價格", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};

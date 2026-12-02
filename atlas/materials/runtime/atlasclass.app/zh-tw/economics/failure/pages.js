// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.43
const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const N = M.NEG, P = M.POS, NM = M.NEG_M, NO = M.NEG_O, PM = M.POS_M, PO = M.POS_O;
const [q1, q2] = M.EFF_AT;
const PE = M.PIG_END, SE = M.SUB_END, PT = M.PT, P0 = M.PT_0, PTE = M.PT_END, PTS = M.PT_START;
const MO = M.MONO, M0 = M.MONO_0, MU = M.MONO_UNIT, ML = M.MONO_LUMP;
const R = M.REG, RM = M.REG_M, RF = M.REG_FAIR, RE = M.REG_EFF;
const goodsTable = tbl(['', 'rival', 'non-rival'], [["<b>具排他性</b>", "私有財", "俱樂部財"], ["<b>不具排他性</b>", "共有資源", "公共財"]]);
const effTable = tbl(['quantity', "最後一單位的 MSB", "最後一單位的 MSC", "無謂損失"], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', "無稅", `tax ${usd(PT.t, 2)}`], [["數量（千）", P0.Q, PTE.Q], ["買方支付", usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ["賣方保留", usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ["消費者剩餘", `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ["生產者剩餘", `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ["稅收", '–', `${usd(PTE.rev, 1)}k`], ["無謂損失", '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', "無稅", `從量稅 ${usd(MO.t)}`, `總額稅 ${usd(MO.T)}k`], [['MC', 'unchanged', "因稅而上升", 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ["該數量下的 ATC", usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', "住宅（千戶）", 'profit', "無謂損失"], [
  [usd(RM.P), "不管制：MR = MC", RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), "合理報酬：P = ATC", RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), "社會最適：P = MC", RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(["所得占比：", "最貧窮的五分之一", '2nd', '3rd', '4th', "最富有的五分之一"], [["市場所得", ...Q0.map(v => `${v.toFixed(1)}%`)], ["課稅與移轉之後", ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k（${pc(k.rates[i])}）`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: "第 6 章", title: "市場失靈與政府的角色", sub: "外部性、公共財與不平等",
    body: `
      <p class="lede">競爭市場會決定一個數量，在這個數量上，買方從最後一單位得到的效益等於賣方生產它的成本。只有當買方和賣方承擔了每一項效益與每一項成本時，這才是對社會最好的數量。</p>
      <p>圖中是一種假想的化學品。製造商要支付工人與原料的費用，所以供給是它們的<b>邊際私人成本</b>。工廠冒出的煙，讓下風處的小鎮每桶要負擔 ${usd(N.mec)} 的成本，這是沒有任何買方或賣方支付的成本。把它加上去，紅色曲線，也就是<b>邊際社會成本</b>，就位在供給之上。市場每週生產 ${NM.Q} 千桶；對社會而言，最好是 ${NO.Q}。紅色三角形就是多出來的那些桶所浪費的。</p>
      <p>這就是<b>市場失靈</b>：市場自己的結果並不是有效率的結果。這一章要找出市場在哪些情況下失靈（外部性、公共財、共有資源、市場力量）、政府能針對每一種做什麼（租稅、補貼、管制、價格管制、反托拉斯），以及市場如何分配所得，而且分配得有多不平等。</p>
      <p>這是 AP 個體經濟學的第 6 單元，占選擇題的 8–13%。它運用了之前的一切：第 2 單元的剩餘與租稅、第 3 單元的成本、第 4 單元的獨占，以及第 5 單元的要素報酬。</p>
    `,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: "市場遺漏的成本",
  },
  {
    kicker: '6.1', title: "社會有效率的結果", sub: "邊際社會效益等於邊際社會成本之處",
    body: `
      <p class="lede"><b>社會最適</b>（配置效率）的數量，是最後一單位的<b>邊際社會效益</b>等於它的<b>邊際社會成本</b>之處：MSB = MSC。在那裡，總經濟剩餘盡可能地大。</p>
      <p>假設這種化學品不造成任何傷害。那麼需求曲線就是每桶對社會的邊際效益，供給曲線就是每桶對社會的邊際成本。它們在 ${NM.Q} 千桶、${usd(NM.P)} 處相交，總剩餘（消費者剩餘加生產者剩餘，藍色）是 ${usd(M.TS)}k。</p>
      <p>圖中讓數量在它的兩側掃過：</p>
      ${effTable}
      <ul>
        <li>在 ${q1} 時，下一桶對某人價值 ${usd(N.D(q1))}，生產只需 ${usd(N.S(q1))}。直到 ${NM.Q} 之前的每一桶都增加剩餘，不生產它們就損失剩餘。</li>
        <li>在 ${q2} 時，最後幾桶的生產成本超過任何人對它們的評價：${usd(N.S(q2))} 對 ${usd(N.D(q2))}。每一桶都在破壞剩餘。</li>
      </ul>
      <p>在效率數量以外的任何數量上所損失的剩餘，就是<b>無謂損失</b>（紅色）。在沒有外部性的完全競爭市場中，買方支付的價格，是在其邊際效益等於賣方邊際成本之處，所以市場自己就會落在 MSB = MSC：市場均衡就是社會最適數量。這就是經濟學家稱這類市場為<b>社會有效率</b>的原因。</p>
    `,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: "剩餘在 MSB = MSC 時最大",
  },
  {
    kicker: '6.1', title: "市場為什麼會失靈", sub: "私人誘因與無謂損失",
    body: `
      <p class="lede">理性的買方與賣方會使<i>私人</i>邊際效益等於<i>私人</i>邊際成本。當這些與社會的不同，或有人具有市場力量時，市場的選擇就不是有效率的。</p>
      <p>只有當所有社會效益與成本都由市場中的人承擔（<b>內部化</b>）時，市場均衡才等於社會最適數量。以下情況會使它偏離：</p>
      <ul>
        <li><b>市場力量</b>：獨占、寡占或壟斷性競爭的廠商限制產量以抬高價格，所以在它生產的數量上 P &gt; MC（第 4 單元）；</li>
        <li><b>外部性</b>，不論正的或負的，發生在生產或消費中（6.2）；</li>
        <li><b>資訊不對稱</b>：一方比另一方知道得更多（二手車的賣家、保險的買家），所以一些值得進行的交易沒有發生；</li>
        <li><b>公共財</b>，市場生產得太少，甚至完全不生產（6.3）。</li>
      </ul>
      <p>生產效率數量以外的任何數量，都會造成無謂損失。在圖上，它是 MSB 與 MSC 之間的三角形，從所生產的數量到效率數量，所以它的面積是 ½ × 底 × 高。以上面的 ${q2} 千桶為例：½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = 每週 ${usd(M.effDWL(q2))}k。</p>
      <p>決策者用<b>成本效益分析</b>來衡量解決方案：當一項政策所帶來的收益超過它的成本時，就值得實行。設計良好的政策，會讓市場的選擇落在 MSB = MSC，從而消除無效率。</p>
    `,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: "任何其他數量都浪費剩餘",
  },
  {
    kicker: '6.2', title: "負外部性", sub: "邊際社會成本高於邊際私人成本",
    body: `
      <p class="lede"><b>外部性</b>是一項市場交易中落在交易以外的人身上的成本或效益。<b>負外部性</b>是外部成本：污染、噪音、擁擠。</p>
      <p>化學品製造商回應的是自己的成本，不是小鎮的成本。供給是<b>邊際私人成本</b>（MPC）。<b>邊際外部成本</b>（MEC，藍色箭頭）是每桶 ${usd(N.mec)}，所以</p>
      <p style="text-align:center">MSC = MPC + MEC</p>
      <p>紅色的 MSC 曲線比供給高出 ${usd(N.mec)}。除了買方自己的購買之外，沒有任何東西損害買方，所以需求同時是<b>邊際私人效益</b>與邊際社會效益。</p>
      <ul>
        <li>市場：MPB = MPC，在 ${NM.Q} 千桶、${usd(NM.P)}。</li>
        <li>社會最適：MSB = MSC，在 ${NO.Q} 千桶、${usd(NO.P)}。</li>
      </ul>
      <p>負外部性導致<b>生產過多</b>，價格過低。從 ${NO.Q} 到 ${NM.Q} 的每一桶，對社會的成本都超過它的價值。無謂損失是這些桶上 MSC 與需求之間的三角形，指向最適點的方向：½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = 每週 ${usd(M.NEG_DWL)}k。</p>
      <p>按考試的畫法來畫：標出 MPC（= S）、在它之上的 MSC、D = MPB = MSB，需求與 MPC 相交處的市場數量 <i>Q</i><sub>m</sub>、需求與 MSC 相交處的社會最適數量 <i>Q</i>*，並把兩者之間的三角形塗上色。</p>
    `,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: "生產得太多",
  },
  {
    kicker: '6.2', title: "正外部性", sub: "邊際社會效益高於邊際私人效益",
    body: `
      <p class="lede"><b>正外部性</b>是外部效益：流感疫苗也保護了你原本會傳染的人；教育、研究和照顧良好的花園也都幫助了別人。</p>
      <p>在一座假想的城市中，流感疫苗的買方只考慮自己的保護，所以需求是<b>邊際私人效益</b>（MPB）。每一劑疫苗也給其他人 ${usd(P.meb)} 的<b>邊際外部效益</b>（MEB）：</p>
      <p style="text-align:center">MSB = MPB + MEB</p>
      <ul>
        <li>市場：MPB = MPC，在 ${PM.Q} 千劑、${usd(PM.P)}。</li>
        <li>社會最適：MSB = MSC，在 ${PO.Q} 千劑，此處 MSC 是 ${usd(PO.P)}。</li>
      </ul>
      <p>正外部性導致<b>生產不足</b>：從 ${PM.Q} 到 ${PO.Q} 千劑的疫苗，對社會的價值超過成本，但沒有人買。無謂損失是這些疫苗上 MSB 與供給之間的三角形，指向外面的最適點：½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k。</p>
      <p>外部性的出現，是因為<b>財產權</b>沒有被明確界定（沒有人擁有煙排放進去的空氣），或是因為<b>交易成本</b>太高，使受影響的人無法與造成影響的人談判（整個城市不可能付錢給每個人去打疫苗）。理性的行為者回應的是私人成本與效益，而不是外部的。</p>
      <p>同樣的想法也貫穿公共財：當一項財貨不具排他性時，人們就有誘因<b>搭便車</b>，不付錢就享受它（6.3）。</p>
    `,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: "買得太少",
  },
  {
    kicker: '6.2', title: "矯正負外部性", sub: "皮古稅、管制、財產權",
    body: `
      <p class="lede">等於邊際外部成本的從量稅，也就是<b>皮古稅</b>，讓生產者負擔每一單位的完整社會成本，市場於是選擇社會最適數量。</p>
      <p>對每桶課 ${usd(N.mec)} 的稅。供給隨稅額上升，落在 MSC 上。新的均衡：</p>
      <ul>
        <li>數量從 ${NM.Q} 降到 ${PE.Q} 千桶，也就是社會最適數量；</li>
        <li>買方支付 ${usd(PE.Pb)}；賣方在稅後保留 ${usd(PE.Ps)}；</li>
        <li>政府每週收到 ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k（藍色）；</li>
        <li>${usd(M.NEG_DWL)}k 的無謂損失消失了。外部性已經被<b>內部化</b>。</li>
      </ul>
      <p>在這裡，稅<i>消除</i>了無謂損失，而在沒有外部性的市場中，稅會製造無謂損失（6.4）。差別在於稅矯正的是什麼。</p>
      <p>針對負外部性的其他政策：</p>
      <ul>
        <li><b>環境管制</b>：對排放量設限，或要求採用特定技術。</li>
        <li><b>賦予財產權</b>：如果小鎮擁有乾淨的空氣，工廠就必須付錢給小鎮才能污染。</li>
        <li><b>透過私人交易重新分配權利</b>：可交易的污染許可證被買賣，讓能以最低成本減少污染的廠商去減污。當交易成本很低時，各方可以自行談判出有效率的結果（寇斯定理）。</li>
      </ul>
    `,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: "等於外部成本的稅",
  },
  {
    kicker: '6.2', title: "矯正正外部性", sub: "皮古補貼、公共提供",
    body: `
      <p class="lede">等於邊際外部效益的從量補貼，也就是<b>皮古補貼</b>，讓買方把對其他人的效益也算進去，市場於是選擇社會最適數量。</p>
      <p>給每位流感疫苗的買方 ${usd(P.meb)}。買方願意支付的價格隨補貼上升：需求向上移到 MSB。新的均衡：</p>
      <ul>
        <li>數量從 ${PM.Q} 增加到 ${SE.Q} 千劑，也就是社會最適數量；</li>
        <li>賣方每劑收到 ${usd(SE.Ps)}；買方在補貼後支付 ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)}；</li>
        <li>補貼使政府花費 ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k（藍色）；</li>
        <li>${usd(M.POS_DWL)}k 的無謂損失消失了。</li>
      </ul>
      <p>補貼也可以給賣方：供給會下降 ${usd(P.meb)}，市場會以相同的價格達到相同的 ${SE.Q} 千劑。從量稅或補貼是由誰收到，並不會改變最後由誰負擔或受益。</p>
      <p>針對正外部性的其他政策：<b>公共提供</b>（公立診所的免費疫苗、公立學校），以及要求使用該財貨的規定（學校的疫苗接種規定）。</p>
    `,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: "等於外部效益的補貼",
  },
  {
    kicker: '6.3', title: "私有財與公共財", sub: "具不具敵對性、具不具排他性",
    body: `
      <p class="lede">兩個問題可以替每一種財貨分類。它是否<b>具敵對性</b>：一個人的使用是否讓其他人可用的變少？它是否<b>具排他性</b>：沒有付費的人是否能被阻止使用？</p>
      ${goodsTable}
      <ul>
        <li><b>私有財</b>具敵對性且具排他性：${M.GOODS[0].eg}。市場能把它們提供得很好。</li>
        <li><b>公共財</b>不具敵對性且不具排他性：${M.GOODS[3].eg}。多保護一個人不需要額外成本，而且沒有人能被排除在外。</li>
        <li><b>共有資源</b>（開放取用的資源）具敵對性但不具排他性：${M.GOODS[2].eg}。</li>
        <li><b>俱樂部財</b>不具敵對性（除非擁擠）但具排他性：${M.GOODS[1].eg}。</li>
      </ul>
      <p>財貨的種類會改變人們的行為。廠商可以賣出私有財，因為它可以拒絕任何不付錢的人。對公共財它做不到這一點，所以幾乎無法賣出公共財。</p>
      <p>政府有時也會生產<i>私有</i>財並開放免費使用，例如公共教育：教室裡的一個座位具敵對性且具排他性，但政府選擇把它提供給每個人。</p>
    `,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: "具敵對性且具排他性，或不是",
  },
  {
    kicker: '6.3', title: "搭便車問題", sub: "市場為什麼提供的公共財不足",
    body: `
      <p class="lede"><b>搭便車者</b>是不付錢就享受財貨的人。當財貨不具排他性時，每個人都有這種誘因，所以私人通常缺乏生產公共財的誘因。</p>
      <p>一條假想的街上有三戶人家，可以花 ${usd(F.cost)} 設一盞路燈。它的價值是 ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}。</p>
      <ul>
        <li>這盞燈不具敵對性：三戶都能享受它的全部。所以它對這條街的價值是<i>總和</i>：${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}，超過它的成本。它應該被蓋起來。</li>
        <li>沒有人會單獨蓋它：任何人最多只能得到 ${usd(Math.max(...F.vals))}，比 ${usd(F.cost)} 少。</li>
        <li>他們也不容易分攤成本：這盞燈不具排他性，所以每個人都希望別人付錢、自己免費享受。每個人都低報它對自己的價值。</li>
      </ul>
      <p>所以市場提供的公共財太少，甚至沒有：這是市場失靈。這使<b>政府</b>成為通常的生產者，用每個人都必須繳納的稅來支付，這就終結了搭便車。國防、防洪設施和基礎研究都是這樣提供的。</p>
    `,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: "合起來值得，單獨沒有人願意",
  },
  {
    kicker: '6.3', title: "共有資源", sub: "公地悲劇",
    body: `
      <p class="lede"><b>共有資源</b>具敵對性但不具排他性。每個使用者都拿走自己想要的，而忽略這會留給其他人多少，所以私人會過度使用它：這就是<b>公地悲劇</b>。</p>
      <p>在一座假想的湖上，當有 <i>n</i> 艘船在那裡捕魚時，每艘船每週捕獲 ${C.a} − <i>n</i> 噸：船越多，每艘的魚越少。讓一艘船出海一週的成本，相當於 ${C.cost} 噸的價值。</p>
      <ul>
        <li>新的船會比較<i>自己</i>的漁獲與成本。只要每艘船的漁獲高於 ${C.cost} 噸，它就加入，所以船會不斷增加，直到有 ${M.N_OPEN} 艘，每艘捕獲 ${M.avgCatch(M.N_OPEN)} 噸，剛好等於它的成本。湖的產出沒有超過船的成本。</li>
        <li>但每增加一艘新船，也會降低其他每艘船的漁獲：這是外部成本。多一艘船為湖的總量（藍色）增加的，是它自己的漁獲減去它從其他船拿走的。這在 ${M.N_EFF} 艘船時等於成本，這是最佳的數量：${M.N_EFF} 艘船捕獲 ${M.total(M.N_EFF)} 噸，成本為 ${C.cost * M.N_EFF}，每週淨收益 ${M.rent(M.N_EFF)} 噸。</li>
      </ul>
      <p>開放取用帶來兩倍的船、較小的淨收益（沒有），以及被捕撈殆盡的魚群。同樣的邏輯也會導致共有牧場過度放牧、地下水過度抽取，以及空氣中充滿碳。</p>
      <p>解決方法是讓資源表現得像是有人擁有它：捕魚執照或漁獲配額、每艘船收費，或財產權（可交易的漁獲份額）。</p>
    `,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: "船擠進來，直到什麼都不剩",
  },
  {
    kicker: '6.4', title: "從量稅與補貼", sub: "誰付、誰損失、損失什麼",
    body: `
      <p class="lede">從量稅在買方支付的價格與賣方保留的價格之間打入一個楔子。在沒有外部性的競爭市場中，它會縮減數量並製造無謂損失。</p>
      <p>一個假想的競爭市場，在對賣方每單位課徵 ${usd(PT.t, 2)} 的稅之前與之後（供給隨稅額上升）：</p>
      ${ptTable}
      <p>消費者剩餘減少 ${usd(PTS.cs - PTE.cs, 1)}k，生產者剩餘減少 ${usd(PTS.ps - PTE.ps, 1)}k：總共 ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k。政府得到其中的 ${usd(PTE.rev, 1)}k。其餘的 ${usd(PTE.dwl, 1)}k 不屬於任何人：這就是無謂損失，也就是稅阻止了 ${PTE.Q} 到 ${P0.Q} 千單位之間的交易。</p>
      <p>誰承擔稅，取決於<b>價格彈性</b>，而不是誰把錢送出去。這裡買方多付 ${usd(PTE.Pb - P0.P, 2)}，賣方少留 ${usd(P0.P - PTE.Ps, 2)}：買方承擔 ${pc(M.PT_BUY)}，因為需求是較缺乏彈性（較陡）的一邊。把斜率對調，買方就會承擔 ${pc(PT.ss / (PT.ss - PT.ds))}。較缺乏彈性的一邊承擔較多的稅；而需求或供給的彈性越大，數量下降得越多，無謂損失就越大。</p>
      <p>從量<b>補貼</b>則反過來運作：供給隨補貼向下移，數量超過效率數量，買方付得更少、賣方收得更多，而政府的成本超過買方與賣方所得的部分，就是無謂損失。</p>
    `,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: "稅的楔子",
  },
  {
    kicker: '6.4', title: "對獨占課稅", sub: "總額稅或從量稅",
    body: `
      <p class="lede"><b>總額稅</b>（固定金額，不論賣出多少）只改變固定成本。它不影響邊際成本，所以廠商的價格與數量都不變。<b>從量稅</b>提高邊際成本，所以廠商生產較少、索價較高。</p>
      <p>一家擁有專利的假想製藥廠是獨占者。它在 MR = MC 的數量下生產，並訂出其上需求曲線上的價格：</p>
      ${monoTable}
      <ul>
        <li>每劑課 ${usd(MO.t)} 的<b>從量稅</b>：MC 與 ATC 都上升 ${usd(MO.t)}。MR = MC 的數量變小，為 ${MU.Q} 千，價格上升到 ${usd(MU.P)}。消費者負擔 ${usd(MO.t)} 稅額中的 ${usd(MU.P - M0.P)}；獨占的無謂損失變大。</li>
        <li>${usd(MO.T)}k 的<b>總額稅</b>：只有 ATC 上升。MC 不變，所以 MR = MC 仍在相同的 ${ML.Q} 千劑與 ${usd(ML.P)}。利潤恰好減少稅額，從 ${usd(M0.profit)}k 降到 ${usd(ML.profit)}k；其他都不變。總額補貼或執照費也是如此。</li>
      </ul>
      <p>所以總額稅會拿走獨占者的一部分利潤，而不會使它的無效率更嚴重；從量稅則會使它更嚴重。這個規則對每一種市場結構都一樣：只有邊際成本或邊際效益的改變，才會改變數量。</p>
    `,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: "MC 移動，或只有 ATC 移動",
  },
  {
    kicker: '6.4', title: "管制獨占", sub: "價格上限、自然獨占的補貼，以及反托拉斯",
    body: `
      <p class="lede">對獨占者的價格上限可以<i>提高</i>它的產出。低於獨占價格時，上限變成廠商的邊際收益，所以它會以該價格賣出買方想要的每一單位。</p>
      <p>一家假想的自來水公司是<b>自然獨占</b>：無論服務多少戶，它的水管每月都要花 ${usd(R.F)}k，而每多一戶要花 ${usd(R.mc)}，所以整個市場的 ATC 一路下降。圖中把價格上限從獨占價格往下降：</p>
      ${regTable}
      <ul>
        <li><b>不管制</b>時，它索價 ${usd(RM.P)}，服務 ${RM.Q} 千戶，賺 ${usd(M.regProfit(RM.P))}k。</li>
        <li><b>合理報酬價格</b>，P = ATC = ${usd(RF.P)}：它服務 ${RF.Q} 千戶，賺取正常利潤。效率更高，但仍有一些無謂損失。</li>
        <li><b>社會最適價格</b>，P = MC = ${usd(RE.P)}：它服務 ${RE.Q} 千戶，這是配置效率的數量，沒有無謂損失。但那裡的 ATC 是 ${usd(M.rATC(RE.Q))}，所以它每月虧損 ${usd(-M.regProfit(RE.P))}k，即它全部的固定成本。要在效率數量下維持營運，自然獨占需要一筆這麼大的<b>總額補貼</b>。</li>
      </ul>
      <p>價格管制在不同市場結構下的作用不同。在完全競爭中，有約束力的上限會減少數量並造成短缺；對獨占者而言，介於 MC 與獨占價格之間的上限會增加數量。低於 MC 與需求相交處的上限，在兩者都會造成短缺。同樣地，在獨買的勞動市場中訂定的最低工資可以增加就業（第 5 單元），而在競爭市場中則會減少就業。</p>
      <p><b>反托拉斯政策</b>試圖使市場更具競爭性：阻止會造成市場力量的合併、拆分獨占，以及禁止勾結的廠商聯合訂價（在美國，有 1890 年的《休曼法》與 1914 年的《克萊頓法》）。</p>
    `,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: "把上限降到 P = MC",
  },
  {
    kicker: '6.5', title: "衡量不平等", sub: "羅倫茲曲線與吉尼係數",
    body: `
      <p class="lede"><b>羅倫茲曲線</b>顯示全部所得中有多少比例屬於最貧窮的 20%、40%、60% … 的家庭。它在平等線下方下垂得越遠，分配就越不平等。</p>
      <p>如果每戶的所得都相同，最貧窮的 40% 就會得到 40% 的所得：這就是 45° 的<b>完全平等線</b>。實際的羅倫茲曲線會向下彎到它的下方。一個假想國家以家庭五等分計的曲線：</p>
      ${lorTable}
      <p><b>吉尼係數</b>用一個數字總結這條曲線：平等線與羅倫茲曲線之間的面積（<i>A</i>），占線下整個三角形（<i>A</i> + <i>B</i>）的比例。它的範圍從 0（完全平等）到 1（一戶獨得一切）。這裡它從市場所得的 ${g(M.gini(M.LOR.k0))} 降到課稅與移轉之後的 ${g(M.gini(M.LOR.k1))}。吉尼係數越高，表示越不平等。</p>
      <p>羅倫茲曲線與吉尼係數可以用來比較不同國家之間、不同政策之間（如這裡的課稅前後）以及不同時期的分配。一國之內，所得水準與貧窮率也會因年齡、性別與種族的群體而有很大差異。AP 考試要求你讀取並比較這些衡量指標，而不是畫出羅倫茲曲線或計算吉尼係數。</p>
      <p>所得是流量（一年的收入）；<b>財富</b>是存量（一個家庭擁有的，減去所欠的）。財富的分配通常比所得不平等得多。</p>
    `,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: "向平等線下方彎曲",
  },
  {
    kicker: '6.5', title: "不平等的來源", sub: "邊際產量，以及塑造它的因素",
    body: `
      <p class="lede">在要素市場中，每種生產要素都得到它的邊際產量的價值。不同的人帶來的要素數量與種類不同，所以市場產生不同的所得。</p>
      <p>同一家公司的三名假想工人，公司的產出每單位賣 ${usd(W.P)}。他們每多工作一小時各生產 ${W.mp.join(', ')} 單位，所以公司會付給每個人那一小時的價值：${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}。他們的所得相差 ${M.WAGES.at(-1) / M.WAGES[0]} 倍，因為他們的邊際產量不同。</p>
      <p>所得與財富不平等的來源包括：</p>
      <ul>
        <li><b>人力資本</b>：教育、訓練與技能提高邊際產量。</li>
        <li><b>社會資本</b>：打開工作與機會的人脈與關係。</li>
        <li><b>繼承</b>：傳承下來的財富不需工作就能賺得所得（地租、利息、利潤）。</li>
        <li><b>歧視</b>：使某些群體得到的低於他們的邊際產量，或阻止他們從事某些工作。</li>
        <li><b>取得金融市場的機會</b>：能借錢的人可以投資教育或事業。</li>
        <li><b>流動性</b>：人們是否能搬到他們的工作最有價值的地方。</li>
        <li>公司、工會與家庭內部的<b>議價能力</b>。</li>
        <li><b>租稅結構</b>：累進稅與累退稅（見下一頁）。</li>
      </ul>
    `,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: "得到邊際產量的價值",
  },
  {
    kicker: '6.5', title: "稅收與移轉支付", sub: "累進、比例與累退",
    body: `
      <p class="lede">一種稅的好壞，要看它的<b>平均稅率</b>，也就是所繳的稅占所得的比例，在不同所得下如何變化。<b>累進</b>：稅率隨所得上升。<b>比例</b>（單一稅率）：維持不變。<b>累退</b>：下降。</p>
      <p>三種假想的稅，在四種所得（每年千美元）下，所繳的稅與平均稅率：</p>
      ${taxTable}
      <p>在累退稅之下，${usd(T.inc[3])}k 的家庭繳的美元數仍然較多（${usd(T.kinds[2].paid[3], 1)}k 對 ${usd(T.kinds[2].paid[0], 1)}k），但占所得的<i>比例</i>較小：${pc(T.kinds[2].rates[3])} 對 ${pc(T.kinds[2].rates[0])}。要看稅率，不是看金額。</p>
      <ul>
        <li>美國聯邦所得稅是累進的：所得較高的級距，邊際稅率較高。</li>
        <li>銷售稅通常是累退的：較貧窮的家庭把較大比例的所得拿去花費，所以繳的銷售稅占所得的比例較大。</li>
        <li>像美國社會安全稅這樣有所得上限的薪資稅，在上限以上是累退的。</li>
      </ul>
      <p><b>移轉性支付</b>是政府支付、但不以任何財貨或服務作為回報的款項：失業給付、食物補助、社會安全給付。累進稅與移轉支付會使羅倫茲曲線向平等線靠近，並降低吉尼係數，如前一頁所示。累退稅則擴大不平等。</p>
    `,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: "稅率上升、不變或下降",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ne = s => { const e = M.negE(M.clk(s, 'neg')); return { e, o: N.eq(0, e) }; };
const po = s => { const e = M.posE(M.clk(s, 'pos')); return { e, o: P.eq(e, 0) }; };
const eq = s => M.effQ(M.clk(s, 'eff'));
const pg = s => M.pigAt(M.pigT(M.clk(s, 'pigou')));
const sb = s => M.subAt(M.subS(M.clk(s, 'subsidy')));
const pt = s => M.ptAt(M.ptT(M.clk(s, 'pertax')));
const mo = s => { const x = M.monoTax(M.clk(s, 'mono')); return { x, e: M.monoAt(x.t, x.T) }; };
const rp = s => M.regP(M.clk(s, 'reg'));
const goodPlate = G => ({ text: `${G.name}：${G.rival ? 'rival' : 'non-rival'}與${G.excl ? 'excludable' : 'non-excludable'}。${G.key === 'public' ? "由於搭便車者，市場提供的不足；通常由政府提供。" : G.key === 'common' ? "對所有人開放，但會因使用而耗盡，所以被過度使用。" : G.key === 'club' ? "賣給會員；多一個使用者不增加成本，直到變得擁擠。" : "市場能有效率地提供它們。"}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: "化學品市場：需求是買方的邊際效益（私人的與社會的）；供給是廠商的邊際私人成本。", facts: () => [['demand', `P = ${N.d0} − Q`], ["供給（MPC）", `P = ${N.s0} + Q`]] },
  meq: { text: "需求與供給相交處：買方與賣方只考慮自己的成本與效益時，市場所生產的量。", facts: () => [["Qm", `${NM.Q} 千桶`], ['price', usd(NM.P)]] },
  msc: { text: "邊際社會成本：廠商每桶的成本，加上煙對小鎮造成的外部成本。藍色箭頭是每桶的外部成本。", facts: s => [['MEC', usd(ne(s).e)], ['MSC', "MPC + MEC"]] },
  opt: { text: "社會最適點，邊際社會效益等於邊際社會成本之處。", facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)} 千桶`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: "無謂損失：從 Q* 到 Qm 的桶數，每一桶對社會的成本都超過它的價值。生產過多。", facts: s => { const { e, o } = ne(s); return [["多出來的單位", (NM.Q - o.Q).toFixed(1)], ['area', `每週 ${usd((NM.Q - o.Q) * e / 2)}k`], ["在完整的 MEC 下", `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: "沒有外部性的市場：需求是邊際社會效益，供給是邊際社會成本，所以均衡就是效率數量。", facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ["總剩餘最大", `${usd(M.TS)}k`]] },
  surplus: { text: "所生產單位上的總剩餘：它們對買方的價值減去它們對賣方的成本。", facts: s => [['quantity', eq(s).toFixed(1)], ["總剩餘", `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: "無謂損失：在效率數量以外的數量上損失的剩餘，不論是生產太少或太多。", facts: s => [['quantity', eq(s).toFixed(1)], ["無謂損失", `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: "所生產的數量，以及最後一單位的邊際效益與邊際成本：MSB 在需求曲線上，MSC 在供給曲線上。", facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? "MSB > MSC：多生產" : N.S(q) > N.D(q) + 0.5 ? "MSC > MSB：少生產" : "MSB = MSC"]]; } },
  posmkt: { text: "流感疫苗市場：需求是買方的邊際私人效益；供給是邊際成本（私人的與社會的）。", facts: () => [["需求（MPB）", `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${PM.Q} 千，在 ${usd(PM.P)}`]] },
  msb: { text: "邊際社會效益：買方自己的效益，加上疫苗給其他人的保護。藍色箭頭是每劑的外部效益。", facts: s => [['MEB', usd(po(s).e)], ['MSB', "MPB + MEB"]] },
  posopt: { text: "社會最適點，邊際社會效益等於邊際社會成本之處。", facts: s => [['Q*', `${po(s).o.Q.toFixed(1)} 千劑`]] },
  posdwl: { text: "無謂損失：從 Qm 到 Q* 的疫苗，對社會的價值超過成本，卻沒有人買。生產不足。", facts: s => { const { e, o } = po(s); return [["缺少的單位", (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: "化學品市場：需求、課稅前的供給（MPC）與邊際社會成本。", facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: "對賣方課徵從量稅後的供給：他們的邊際成本加上稅。稅額等於外部成本時，它落在 MSC 上。", facts: s => [['tax', usd(pg(s).t)], ["完整的皮古稅", usd(N.mec)]] },
  pigeq: { text: "課稅後的均衡。買方支付 Pb；賣方保留 Ps = Pb − 稅。", facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 1)], ["Ps", usd(a.Ps, 1)]]; } },
  pigrev: { text: "稅收：每桶的稅乘以賣出的桶數。", facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: "剩餘的無謂損失：超出 Q* 仍被生產的桶數。當稅等於外部成本時，它就消失。", facts: s => [["無謂損失", `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: "流感疫苗市場：補貼前的需求（MPB）、邊際社會效益與供給。", facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: "對買方給予從量補貼後的需求：他們自己的效益加上補貼。補貼等於外部效益時，它落在 MSB 上。", facts: s => [['subsidy', usd(sb(s).s)], ["完整的皮古補貼", usd(P.meb)]] },
  subeq: { text: "補貼後的均衡。賣方收到 Ps；買方支付 Pb = Ps − 補貼。", facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ["Ps", usd(a.Ps, 1)], ["Pb", usd(a.Pb, 1)]]; } },
  subcost: { text: "補貼對政府的成本：每劑的補貼乘以購買的劑數。", facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: "剩餘的無謂損失：所購買數量與 Q* 之間的疫苗。", facts: s => [["無謂損失", `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: "路燈對每位鄰居各自的價值。每一個都低於它的成本。", facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: "這盞燈不具敵對性，所以它對這條街的價值是三份效益的總和。", facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: "路燈的成本。高於任何一份效益，低於它們的總和：值得蓋，但沒有人會單獨買。", facts: () => [['cost', usd(F.cost)]] },
  catch: { text: "每艘船的漁獲：每艘船自己每週的漁獲，隨著更多船分享這座湖而下降。", facts: () => [["有 n 艘船時", `${C.a} − n 噸`]] },
  marg: { text: "多一艘船為湖的總漁獲增加的量：它自己的漁獲減去它從所有其他船拿走的。", facts: () => [["有 n 艘船時", `${C.a} − 2n 噸`], ["等於成本，在", `${M.N_EFF} boats`]] },
  boatcost: { text: "讓一艘船出海一週的成本，以魚的噸數計。", facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: "在湖上捕魚的船。只要自己的漁獲勝過成本，每艘船就加入，所以船會一直來，直到每艘船的漁獲等於成本。", facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ["每艘船的漁獲", `${M.avgCatch(n).toFixed(1)} t`], ["淨收益", `${M.rent(n).toFixed(1)} t`], ["開放取用 / 最佳", `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: "沒有外部性的競爭市場，課稅之前。", facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: "對賣方課徵從量稅後的供給：在每個數量上都隨稅額上升。", facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: "課稅後的市場：買方支付 Pb，賣方保留 Ps，數量下降。", facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 2)], ["Ps", usd(a.Ps, 2)]]; } },
  ptrev: { text: "稅收：稅乘以賣出的數量，取自消費者剩餘與生產者剩餘。", facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: "無謂損失：對買方的價值高於對賣方的成本、卻被稅阻止的交易。", facts: s => [["無謂損失", `${usd(pt(s).dwl, 1)}k`], ["買方承擔", pc(M.PT_BUY)]] },
  monomkt: { text: "獨占者的需求與邊際收益。MR 下降的速度是需求的兩倍。", facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: "課稅之前的邊際成本與平均總成本。", facts: () => [['MC', `${MO.c} + Q`], ["固定成本", `${usd(MO.F)}k`]] },
  monotax: { text: "課稅後的成本。從量稅使 MC 與 ATC 上升；總額稅只使 ATC 上升，所以 MR = MC 仍在原處。", facts: s => { const { x } = mo(s); return [['now', x.half ? `總額 ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: "獨占者的利潤：(P − ATC) × Q。", facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: "MR = MC 的數量，以及在需求曲線上往上讀出的價格。", facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: "自來水公司：自然獨占。固定成本大到使 ATC 在整個市場上都下降。", facts: () => [["固定成本", `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: "三種價格：不管制（MR = MC）、合理報酬（P = ATC）與社會最適（P = MC）。", facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ["合理報酬", `${usd(RF.P)}, ${RF.Q}`], ["P = MC", `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: "價格上限。低於獨占價格時，它在到需求曲線之前就是廠商的邊際收益，所以廠商會服務每一戶願意付這個價格的住宅。", facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: "利潤（在 ATC 之上）或虧損（在其之下）：(P − ATC) × Q。在 P = MC 時，虧損就是全部的固定成本。", facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: "無謂損失：對水的評價高於其邊際成本、卻沒有被服務的住宅。", facts: s => [["無謂損失", `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: "完全平等線：每一比例的家庭得到相同比例的所得。", facts: () => [["吉尼", '0']] },
  lorenz0: { text: "市場所得的羅倫茲曲線，課稅與移轉之前。", facts: () => [["吉尼", g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: "現在的羅倫茲曲線：最貧窮的那部分家庭所得到的所得比例。稅與移轉使它向完全平等線靠近。", facts: s => [["吉尼", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: "面積 A，在完全平等線與羅倫茲曲線之間。吉尼係數是 A ÷ (A + B)。", facts: s => [["吉尼", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: "面積 B，在羅倫茲曲線之下。A + B 是完全平等線之下的整個三角形。", facts: () => [["A + B", "正方形的一半"]] },
  output: { text: "每位工人多工作一小時所生產的量：她的邊際產量。", facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: "每個工資：邊際產量的價值，即產出價格乘以邊際產量。", facts: () => W.mp.map((m, i) => [W.who[i], `每小時 ${usd(M.WAGES[i])}`]) },
  rates: { text: "每種所得下的平均稅率：所繳的稅 ÷ 所得。上升：累進；持平：比例；下降：累退。", facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const usd = v => `$${v.toFixed(2)}`;
const T = M.TABLE, TR = M.TR, E0 = M.E0;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the island's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["魚(千噸)", ...T.map(p => p.fish)], ['boats', ...T.map(p => p.boats)], ["放棄的船數", '–', ...M.OC]]);
const outTable = tbl(['', 'wheat', 'cloth'], [["A 國", TR.A.wheat, TR.A.cloth], ["B 國", TR.B.wheat, TR.B.cloth]]);
const inTable = tbl(["生產一單位所需時數", 'wheat', 'cloth'], [["A 國", g(M.HRS.A.wheat), g(M.HRS.A.cloth)], ["B 國", g(M.HRS.B.wheat), g(M.HRS.B.cloth)]]);
const ocTable = tbl(["機會成本", "每 1 單位小麥", "每 1 單位布"], [["A 國", `${g(M.OCW.A)} cloth`, `${g(M.OCC.A)} wheat`], ["B 國", `${g(M.OCW.B)} cloth`, `${g(M.OCC.B)} wheat`]]);
const gainTable = tbl(['', "無貿易時", "有貿易時", 'gain'], [
  ["A 國", `${TR.aut.A[0]} 小麥,${TR.aut.A[1]} 布`, `${M.CONS.A[0]} 小麥,${M.CONS.A[1]} 布`, `+${M.CONS.A[0] - TR.aut.A[0]} 小麥,+${M.CONS.A[1] - TR.aut.A[1]} 布`],
  ["B 國", `${TR.aut.B[0]} 小麥,${TR.aut.B[1]} 布`, `${M.CONS.B[0]} 小麥,${M.CONS.B[1]} 布`, `+${M.CONS.B[0] - TR.aut.B[0]} 小麥,+${M.CONS.B[1] - TR.aut.B[1]} 布`]]);
const mktTable = tbl(["價格(每杯 $)", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => p.toFixed(2))], [["需求量", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qd(p))], ["供給量", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qs(p))]]);
const HI = E0.P + 1, LO = E0.P - 1;
const SE = M.SHIFT_END, DE = M.DBL_END;
const dblTable = tbl(["兩者都移動", 'P', 'Q'], [["需求 ↑,供給 ↑", '?', '↑'], ["需求 ↓,供給 ↓", '?', '↓'], ["需求 ↑,供給 ↓", '↑', '?'], ["需求 ↓,供給 ↑", '↓', '?']]);

export const PAGES = [
  {
    kicker: "第 1 章", title: "基本經濟概念", sub: "稀少性、選擇、貿易與市場",
    body: `
      <p class="lede">東西永遠不夠多。經濟學研究的是人們如何選擇運用手上的資源。</p>
      <p>圖中是一座假想的島,同一批工人、土地和工具,可以捕魚,也可以造船。曲線是這座島能達到的每一種最佳組合。從 A 沿著曲線走到 F:每多捕一千噸魚,就要放棄一些船,而且每次放棄的船都比上一次多。右邊的紅色長條就是這些成本,${M.OC.join(', ')}:它們不斷上升。</p>
      <p>這一幅圖就包含了本章的內容。資源是<b>稀少的</b>,所以選擇一樣東西,就要放棄另一樣:這就是它的<b>機會成本</b>。不同的人與國家有不同的機會成本,因此可以靠<b>專業化與貿易</b>而獲益。而在市場中,買方與賣方的選擇匯集成<b>需求</b>與<b>供給</b>,並決定出一個價格。</p>
      <p>這是 AP Macroeconomics 的第 1 單元,占選擇題部分的 5–10%。它很短,但之後每個單元都以它為基礎:總合需求與總合供給(第 3 單元)、貨幣市場(第 4 單元)和外匯市場(第 6 單元),畫法與移動方式都和本章畫市場的方式一樣。</p>
    `,
    cam: { target: [ST.ppc - 1.4, 0.1, 0], az: -16, el: 9, dist: 38 }, lit: 'ocbars', look: {}, scene: 'ppc',
    fig: "每多一條魚要放棄更多船",
  },
  {
    kicker: '1.1', title: "稀少性", sub: "資源有限,慾望無窮",
    body: `
      <p class="lede"><b>稀少性</b>是指欲望無窮,但能滿足欲望的資源有限。這就是每個選擇都有成本的原因。</p>
      <p>經濟學家把資源分成四種<b>生產要素</b>,各有其報酬:</p>
      <ul>
        <li><b>土地</b>:自然資源,從農地到漁業資源和石油。報酬是<b>地租</b>。</li>
        <li><b>勞動</b>:人的體力與腦力。報酬是<b>工資</b>。技能與教育屬於<b>人力資本</b>。</li>
        <li><b>資本</b>:為了生產其他東西而製造的東西:工具、機器、建築物。報酬是<b>利息</b>。在這個意義上,貨幣不是資本;它是用來購買資本的。</li>
        <li><b>企業家精神</b>:組織其他三種要素,並承擔新事業的風險。報酬是<b>利潤</b>。</li>
      </ul>
      <p>圖中這座島有 ${M.TOK.n} 單位的資源。每一單位不是用來捕魚,就是用來造船,不能兩者兼顧。把一單位移去捕魚(紅色),會多產出魚、少產出船。不論怎麼分配,產出都達不到島民想要的數量(灰色):${M.WANT.fish} 千噸魚和 ${M.WANT.boats} 艘船。這個差距永遠無法消除。這就是稀少性。</p>
      <p>稀少性不等於貧窮:富裕的國家也面臨稀少性,因為欲望會隨能力一起增長。它也不是短缺,短缺是市場在某個價格下暫時出現的缺口(1.6)。</p>
    `,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: -10, el: 10, dist: 37 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "資源的兩種用途分配",
  },
  {
    kicker: '1.1', title: "由誰決定", sub: "經濟體系,以及經濟學家如何論辯",
    body: `
      <p class="lede">由於資源稀少,每個社會都要回答三個問題:<b>生產什麼</b>、<b>如何生產</b>,以及<b>為誰生產</b>。</p>
      <ul>
        <li>在<b>市場經濟</b>中,個人與廠商透過價格來回答這些問題,並有私有財產與自願交換。亞當·斯密的<i>國富論</i>(1776)主張,人們在市場中追求自身利益,會像被一隻<b>看不見的手</b>引導般,去服務他人。</li>
        <li>在<b>計畫經濟</b>中,由政府決定:政府擁有資源並規劃產出。</li>
        <li>每個真實的經濟體都是<b>混合經濟</b>:以市場為主,政府提供部分商品、制定規則並重分配所得。各經濟體的混合程度不同。</li>
      </ul>
      <p><b>個體經濟學</b>研究單一家戶、廠商與市場的選擇;<b>總體經濟學</b>(本課程)則研究整體經濟:總產出、失業、通貨膨脹、成長。</p>
      <p><b>實證</b>敘述說明事實為何,可以檢驗:「提高基本工資會減少青少年就業。」<b>規範</b>敘述說明應該如何:「基本工資應該調高。」像<i>應該</i>、<i>公平</i>或<i>太多</i>這類字眼,就是規範敘述的標誌。</p>
      <p>經濟模型也會讓其他條件都不變,即其他條件不變(<b>ceteris paribus</b>),一次只看一個原因。本章的每條曲線都是這樣畫的。</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: 7, el: 6, dist: 37 }, lit: 'trays', look: {}, scene: 'scarce',
    fig: "生產什麼、如何生產、為誰生產",
  },
  {
    kicker: '1.2', title: "機會成本", sub: "生產可能曲線",
    body: `
      <p class="lede"><b>機會成本</b>是指一項選擇所放棄的次佳替代選項的價值。</p>
      <p><b>生產可能線</b>(PPC)表示在資源與技術固定且充分運用的情況下,一個經濟體最多能生產的兩種財貨組合。這座島的生產可能線:</p>
      ${ppcTable}
      <p>從 C 移到 D,多得到 1 千噸魚,代價是 ${T[2].boats} − ${T[3].boats} = ${M.OC[2]} 艘船。這些魚的機會成本是 ${M.OC[2]} 艘船。反過來,從 D 回到 C,這 ${M.OC[2]} 艘船中每一艘的機會成本是 1/${M.OC[2]} 千噸魚:兩者互為倒數。</p>
      <p>圖中畫出每一步:藍色表示多得到一單位的魚;紅色表示放棄的船。兩點之間,機會成本就是曲線的斜率(不計正負號):橫軸每多得一單位,縱軸減少多少。</p>
      <p>紅色的階梯愈來愈大,${M.OC.join(', ')}:這就是<b>機會成本遞增</b>。最先轉去捕魚的資源,最擅長捕魚、最不擅長造船;最後轉去的是熟練的造船工人,他們捕不到多少魚,卻讓許多船造不出來。由於資源不是同樣適合生產兩種財貨,生產可能線呈<b>向外凸出</b>(對原點為凹)。</p>`,
    cam: { target: [ST.ppc - 1.0, 0.1, 0], az: -3, el: 3, dist: 37 }, lit: 'stairs', look: {}, scene: 'ppc',
    fig: "每多一條魚放棄的船數",
  },
  {
    kicker: '1.2', title: "曲線上、曲線內與曲線外", sub: "效率與固定成本",
    body: `
      <p class="lede">一個點相對於生產可能線的位置,說明經濟體運用資源的效率。</p>
      <ul>
        <li><b>在</b>曲線上:<b>生產效率</b>。多生產一種財貨,就得少生產另一種。</li>
        <li><b>在</b>曲線內:<b>無效率</b>,或資源<b>未被充分就業</b>。在 (${M.STOPS[0].fish}, ${M.STOPS[0].boats}) 這一點,島上可以多造 ${M.STOPS[1].boats - M.STOPS[0].boats} 艘船而不必減少魚。衰退會使經濟體落在這裡,但不會使曲線移動。</li>
        <li><b>在</b>曲線外:以目前的資源與技術<b>無法達成</b>,例如 (${M.STOPS[2].fish}, ${M.STOPS[2].boats})。經濟成長或貿易(1.3)可以達到。</li>
      </ul>
      <p>曲線上的每一點都具生產效率,但並非同樣理想。能生產出社會最重視的組合的那一點,才具有<b>配置效率</b>。</p>
      <p>當資源對兩種財貨同樣適用時,每一步的機會成本都相同,生產可能線是<b>直線</b>:<b>機會成本固定</b>。在小圖中,每單位魚的成本永遠是 ${M.LIN_OC} 艘船,也就是直線的斜率。AP 試題用直線型生產可能線考比較利益(1.3),用曲線型考機會成本遞增。</p>`,
    cam: { target: [ST.eff - 0.9, 0.3, 0], az: -3, el: 3, dist: 38 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "可達成與不可達成",
  },
  {
    kicker: '1.2', title: "移動曲線", sub: "經濟成長",
    body: `
      <p class="lede"><b>經濟成長</b>是生產可能線向外移動:經濟體能生產更多的兩種財貨。</p>
      <p>生產可能線是在給定的資源與技術下畫出的,所以只有資源或技術改變才會使它移動:</p>
      <ul>
        <li><b>向外</b>:資源增加(勞動力增加、資本增加、新的天然資源)、人力資本增加,或技術進步。</li>
        <li><b>轉動</b>:只有一種財貨的技術進步。更好的漁網使魚的那一端向外移;船的那一端不動,因為全部造船的產量沒有改變。即使如此,島上現在也能有更多的船:捕魚用的資源變少了,留給造船的就變多。</li>
        <li><b>向內</b>:資源因戰爭、天然災害或移民而毀損或流失。</li>
      </ul>
      <p>不會使曲線移動的因素:失業與衰退(曲線內的一點),以及人們偏好的改變(沿曲線移動)。</p>
      <p>今天的選擇會改變明天的曲線。船是<b>資本財</b>;魚是<b>消費財</b>。現在多造船的島,現在吃得較少,但有了更多的船,之後它的生產可能線會移得更遠。選擇較多資本財的經濟體成長較快。</p>`,
    cam: { target: [ST.grow - 0.4, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "外移、旋轉、內縮",
  },
  {
    kicker: '1.3', title: "比較利益", sub: "誰該生產什麼",
    body: `
      <p class="lede">當一個生產者生產某種財貨的機會成本比另一個生產者低時,它在該財貨上具有<b>比較利益</b>。貿易依據的是比較利益,而不是絕對利益。</p>
      <p>兩個假設的國家,各自用盡所有資源(<b>產出</b>表):</p>
      ${outTable}
      <p>A 國在兩種財貨上都有<b>絕對利益</b>:用它的資源,兩種都生產得比較多。但這不能決定誰該生產什麼,要看機會成本。A 國放棄 ${TR.A.cloth} 布來換 ${TR.A.wheat} 小麥,所以 1 單位小麥的成本是 ${TR.A.cloth}/${TR.A.wheat} = ${g(M.OCW.A)} 布。有產出數字時,用<i>另一種</i>財貨除以你要計算成本的財貨(「別人除以自己」)。</p>
      ${ocTable}
      <p>A 國生產小麥較便宜(${g(M.OCW.A)},B 國為 ${g(M.OCW.B)} 布):A 國在小麥上具有比較利益。B 國生產布較便宜(${g(M.OCC.B)},A 國為 ${g(M.OCC.A)} 小麥):B 國在布上具有比較利益。機會成本互為倒數,所以每個國家總會在一種財貨上具有比較利益(除非兩國成本相等)。</p>
      <p>同樣的事實改用<b>投入</b>表來表示,即各國生產一單位所需的工時(假設共有 ${TR.hours} 小時的工作):</p>
      ${inTable}
      <p>工時較少就是絕對利益。現在用該財貨自己的工時除以另一種財貨的工時(「投入:自己除以別人」):1 單位小麥對 A 國的成本是 ${g(M.HRS.A.wheat)}/${g(M.HRS.A.cloth)} = ${g(M.OCW.A)} 布。答案相同。</p>
      <p>大衛・李嘉圖在 1817 年用同樣有趣的情形提出這個論點:葡萄牙生產葡萄酒和布所需的人力都比英國少,但當葡萄牙生產酒、英國生產布時,雙方都得利。</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "絕對利益與比較利益",
  },
  {
    kicker: '1.3', title: "貿易利得", sub: "專業化、貿易,並消費到曲線之外",
    body: `
      <p class="lede">當每個國家專業生產自己具有比較利益的財貨並進行貿易時,雙方都能消費到自己生產可能線之外的組合。</p>
      <p>沒有貿易時,各國消費自己的產出,也就是各自生產可能線上的一點:A 國在 (${TR.aut.A.join(', ')}),B 國在 (${TR.aut.B.join(', ')}),小麥在前。合計:${TR.aut.A[0] + TR.aut.B[0]} 小麥和 ${TR.aut.A[1] + TR.aut.B[1]} 布。</p>
      <p>現在 A 國只生產小麥(${TR.A.wheat}),B 國只生產布(${TR.B.cloth})。合計:${TR.A.wheat} 小麥和 ${TR.B.cloth} 布,兩種都比較多。A 國送給 B 國 ${TR.sent} 小麥,換得 ${M.GOT} 布:每單位小麥換 ${TR.terms} 布。</p>
      ${gainTable}
      <p>每個紅點都落在該國生產可能線之外。A 國自己用 ${M.CONS.A[1]} 布的資源只能生產 ${M.onPPC('A', M.CONS.A[1])} 小麥;B 國只能生產 ${M.onPPC('B', M.CONS.B[1])}。</p>
      <p><b>貿易條件</b>,即一種財貨以另一種財貨表示的價格,必須落在兩國機會成本之間,這裡是每單位小麥 ${g(M.OCW.A)} 到 ${g(M.OCW.B)} 布之間。在 ${TR.terms} 時,A 國用小麥換到的布,比自己生產布所放棄的 ${g(M.OCW.A)} 更多;B 國付出的,也比這些小麥在國內的成本 ${g(M.OCW.B)} 布更少。超出這個範圍,就會有一國寧可自己生產該財貨。</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "雙方消費都超出各自的曲線",
  },
  {
    kicker: '1.4', title: "訴求", sub: "需求法則",
    body: `
      <p class="lede"><b>需求</b>是在其他條件不變下,買者在每個價格下願意且有能力購買的數量。<b>需求法則</b>:價格上升,需求量下降。</p>
      <p>一個假設的咖啡市場,數量單位為每日千杯:</p>
      ${mktTable}
      <p>需求曲線向下傾斜,有三個原因:</p>
      <ul>
        <li><b>替代效果</b>:價格上升使其他財貨相對變便宜,買者轉而購買它們。</li>
        <li><b>所得效果</b>:價格上升使同樣的所得買得更少。</li>
        <li><b>邊際效用遞減</b>:每多喝一杯,帶來的滿足比前一杯少,所以買者願意為更多的數量付出較少。</li>
      </ul>
      <p>圖中價格先從 ${usd(LO)} 變到 ${usd(HI)}:點<b>沿著</b>曲線滑動。這是<b>需求量的變動</b>,從 ${M.qd(LO)} 變到 ${M.qd(HI)}。財貨本身價格的變動,絕不會使它的需求曲線移動。</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'demandpt', look: {}, scene: 'demand',
    fig: "沿著曲線移動,然後曲線移動",
  },
  {
    kicker: '1.4', title: "需求的移動", sub: "需求的變動",
    body: `
      <p class="lede"><b>需求的變動</b>會使整條曲線移動:在每個價格下,買者想買得更多(向右)或更少(向左)。只有財貨本身價格以外的因素改變,才會這樣。</p>
      <p><b>需求的決定因素</b>:</p>
      <ul>
        <li><b>品味</b>與偏好:報導說咖啡有益健康,會使需求向右移。</li>
        <li><b>所得</b>:對<b>正常財</b>而言,所得增加使需求上升;對<b>劣等財</b>(公車、自有品牌商品)而言,所得增加使需求下降。</li>
        <li><b>相關財貨的價格</b>:<b>替代品</b>(茶)價格上升,咖啡的需求上升;<b>互補品</b>(糕點、咖啡機)價格上升,咖啡的需求下降。</li>
        <li><b>預期</b>:預期價格或所得會上升的買者,現在會買更多。</li>
        <li><b>買者人數</b>:市場上的人愈多,需求愈大。</li>
      </ul>
      <p>圖中價格維持在 ${usd(E0.P)},曲線本身先向右移動 ${M.ALONG.shift} 千杯,再向左移動:在 ${usd(E0.P)} 時的數量從 ${E0.Q} 變成 ${M.qd(E0.P, M.ALONG.shift)},接著變成 ${M.qd(E0.P, -M.ALONG.shift)}。</p>
      <p>要分清這些詞。「需求」是整條曲線;「需求量」是曲線上的一個點。價格變動造成需求量的變動;決定因素造成需求的變動。</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: 4, el: 5, dist: 29 }, lit: 'demand1', look: {}, scene: 'demand',
    fig: "曲線本身移動",
  },
  {
    kicker: '1.5', title: "供給", sub: "供給法則,以及使供給移動的因素",
    body: `
      <p class="lede"><b>供給</b>是指在其他條件不變下,賣方在每個價格下願意且能夠出售的數量。<b>供給法則</b>:價格上升,供給量增加。</p>
      <p>價格提高,每杯咖啡的利潤就更高,也足以彌補多生產所需的較高成本:多生產一單位產出,通常每單位成本會更高(邊際成本遞增),正如外凸的 PPC 所示。所以供給曲線向右上方傾斜。在圖中,價格從 ${usd(LO)} 上升到 ${usd(HI)},供給量從 ${M.qs(LO)} 增加到 ${M.qs(HI)}:這是沿著曲線的移動。</p>
      <p><b>供給的決定因素</b>會使整條曲線移動:</p>
      <ul>
        <li><b>投入價格</b>:咖啡豆變貴或工資上漲,供給向左移。</li>
        <li><b>技術</b>與生產力:更快的機器使供給向右移。</li>
        <li><b>賣方數量</b>:咖啡館越多,供給越多。</li>
        <li><b>稅與補貼</b>:對每單位課稅使供給向左移;補貼使供給向右移。會提高成本的管制也一樣向左移。</li>
        <li>賣方的<b>預期</b>:若預期之後價格會更高,現在可能會減少供給。</li>
        <li>賣方可生產的<b>其他商品價格</b>:若茶賺得更多,咖啡館就會少供給咖啡。</li>
      </ul>
      <p>向右移動是<b>供給增加</b>:每個價格下提供的數量都更多。在圖上,這也是向<i>下</i>移動:每個數量現在都以較低的價格提供。請說「右」和「左」,不要說「上」,以免混淆。</p>`,
    cam: { target: [ST.supply + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'supply1', look: {}, scene: 'supply',
    fig: "供給:沿著曲線與曲線移動",
  },
  {
    kicker: '1.6', title: "市場均衡", sub: "短缺、過剩,以及使市場出清的價格",
    body: `
      <p class="lede">在需求量等於供給量的價格下,市場處於<b>均衡</b>。此時,市場出清。</p>
      <p>在咖啡市場中,這是 <i>P</i>* = ${usd(E0.P)} 且 <i>Q</i>* = ${E0.Q} 千杯:在表中 ${usd(E0.P)} 處,兩者都是 ${E0.Q}。</p>
      <p>價格固定在其他任何位置,市場就處於<b>失衡</b>:</p>
      <ul>
        <li><b>高於</b>均衡,在 ${usd(HI)}:賣方提供 ${M.qs(HI)},但買方只買 ${M.qd(HI)}。出現 ${M.qs(HI) - M.qd(HI)} 的<b>過剩</b>:賣不掉的咖啡。賣方會降價。</li>
        <li><b>低於</b>均衡,在 ${usd(LO)}:買方想要 ${M.qd(LO)},但賣方只提供 ${M.qs(LO)}。出現 ${M.qd(LO) - M.qs(LO)} 的<b>短缺</b>:排長隊、貨架空空。買方會抬高價格。</li>
      </ul>
      <p>紅色長條是缺口,沿水平方向量出的數量差;箭頭是對價格的壓力。無論哪種情況,價格都被推向 ${usd(E0.P)},缺口隨之消失。低於均衡的法定最高價格(<b>價格上限</b>)會使短缺持續;高於均衡的法定最低價格(<b>價格下限</b>)會使過剩持續。</p>
      <p>實際成交量取兩者中較小的:在 ${usd(HI)} 只買到 ${M.qd(HI)},在 ${usd(LO)} 只賣出 ${M.qs(LO)}。</p>`,
    cam: { target: [ST.eq + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'gap', look: {}, scene: 'eq',
    fig: "價格被固定在均衡之外",
  },
  {
    kicker: '1.6', title: "均衡的變動", sub: "一條曲線移動",
    body: `
      <p class="lede">當需求或供給移動時,均衡會沿著另一條曲線移到新的價格與數量。</p>
      <p>分三步來做,並畫出圖:(1) 哪條曲線移動,為什麼;(2) 往哪個方向;(3) 把新的交點與舊的相比。座標軸標為 <i>P</i> 和 <i>Q</i>,曲線標為 D 和 S,舊均衡標為 <i>P</i><sub>1</sub>、<i>Q</i><sub>1</sub>,新均衡標為 <i>P</i><sub>2</sub>、<i>Q</i><sub>2</sub>,並用箭頭表示移動。</p>
      <ul>
        <li>需求<b>增加</b>(右移):<i>P</i> ↑,<i>Q</i> ↑。此處 ${M.SHIFT.by} 千杯:${usd(E0.P)} → ${usd(SE[0].P)},${E0.Q} → ${SE[0].Q}。</li>
        <li>需求<b>減少</b>(左移):<i>P</i> ↓,<i>Q</i> ↓:${usd(SE[1].P)},${SE[1].Q}。</li>
        <li>供給<b>增加</b>(右移):<i>P</i> ↓,<i>Q</i> ↑:${usd(SE[2].P)},${SE[2].Q}。</li>
        <li>供給<b>減少</b>(左移):<i>P</i> ↑,<i>Q</i> ↓:${usd(SE[3].P)},${SE[3].Q}。</li>
      </ul>
      <p>需求移動使價格與數量朝<i>相同</i>方向變動;供給移動使它們朝<i>相反</i>方向變動。</p>
      <p>小心陷阱:需求上升時,價格上升,賣方供給更多。這是<i>沿著</i>供給曲線的移動,是供給量增加,不是供給增加。供給曲線並沒有移動。</p>`,
    cam: { target: [ST.shift + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'neweq', look: {}, scene: 'shift',
    fig: "均衡點隨之移動",
  },
  {
    kicker: '1.6', title: "兩條曲線都移動時", sub: "一個變動可以確定,另一個無法確定",
    body: `
      <p class="lede">當需求與供給同時移動時,價格與數量之中有一個的方向是確定的;另一個取決於哪個移動幅度較大,若不知道幅度,就<b>無法確定</b>。</p>
      ${dblTable}
      <p>先分別看每個移動。需求增加使 <i>P</i> 和 <i>Q</i> 上升;供給增加使 <i>P</i> 下降、<i>Q</i> 上升。兩者都使 <i>Q</i> 上升,所以 <i>Q</i> 一定上升。它們對 <i>P</i> 的拉力相反,所以 <i>P</i> 可能上升也可能下降。</p>
      <p>圖中每種情況各跑兩次。需求移動 ${M.DBL.big},供給移動 ${M.DBL.small},然後反過來。在第一種情況中,<i>Q</i> 兩次都升到 ${DE[0][0].Q},但 <i>P</i> 先到 ${usd(DE[0][0].P)},再到 ${usd(DE[0][1].P)}:先上升,再下降。</p>
      <p>在考試中,對無法確定的變數寫出明確變動方向的答案是錯的。若題目沒有給出幅度,正確答案應寫「無法確定」。</p>`,
    cam: { target: [ST.double - 0.25, 0, 0], az: -3, el: 3, dist: 38 }, lit: 'dbl0', look: {}, scene: 'double',
    fig: "四種雙重移動",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const px = s => M.ppcX(M.clk(s, 'ppc'));
const tok = s => M.tokN(M.clk(s, 'scarce'));
const alongFacts = (key, isD) => s => { const a = M.alongAt(M.clk(s, key)), q = isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift); return [['price', usd(a.P)], [isD ? "需求量" : "供給量", q.toFixed(0)], ["曲線移動量", `${f(a.shift, 0)} 千杯`]]; };
const held = s => M.heldP(M.clk(s, 'eq'));
const sh = s => M.shiftAt(M.clk(s, 'shift'));
export const PLATES = {
  frontier: { text: "生產可能曲線:在資源與技術固定且充分運用下,島上每捕得一定量的魚,最多能造出的船數。曲線外凸,因為每多捕一條魚,要放棄的船越來越多。", facts: () => M.TABLE.map(p => [p.name, `${p.fish} 魚,${p.boats} 船`]) },
  stairs: { text: "表中每兩點之間:多捕一單位的魚(藍色),以及為此放棄的船(紅色)。紅色的階梯越來越長:機會成本遞增。", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} boat${b > 1 ? 's' : ''}`]) },
  walker: { text: "島民選擇的組合,沿著曲線移動。曲線上每一點都具生產效率:魚越多,船就越少。", facts: s => [['fish', `${f(px(s), 1)} 千噸`], ['boats', f(M.boats(px(s)), 1)]] },
  ocbars: { text: "每多捕一千噸魚的機會成本,以船數表示。每一次都比前一次高:最後才轉移的資源,最不擅長捕魚。", facts: () => M.OC.map((b, k) => [`unit ${k + 1}`, `${b} boats`]) },
  trays: { text: "島上資源的兩種用途。每個單位只能做其中一項:要多做一種,就得從另一種調走資源。", facts: s => [["在捕魚方面", `${Math.floor(tok(s))} of ${M.TOK.n}`], ["在造船方面", `${M.TOK.n - Math.floor(tok(s))} of ${M.TOK.n}`]] },
  factors: { text: "四種生產要素:土地(方磚)、勞動(圓柱)、資本(方塊)與企業家精神(圓錐)。正在移動的是紅色。", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  outputs: { text: "資源生產的成果:捕魚的資源產出魚,其餘的產出船。多一種,就一定少另一種。", facts: s => [['fish', `${f(M.fishOf(tok(s)), 1)} 千噸`], ['boats', f(M.boats(M.fishOf(tok(s))), 1)]] },
  wants: { text: "島民想要的東西。任何資源分配都達不到:慾望超過資源。這就是稀少性。", facts: () => [["想要的魚", `${M.WANT.fish} 千噸(最多可達 ${M.MAXF})`], ["想要的船", `${M.WANT.boats}(最多可達 ${M.MAXB})`]] },
  effcurve: { text: "PPC 以及在曲線上或曲線內可達成的組合(陰影部分)。曲線外以現有資源與技術無法達成。", facts: () => [["全部生產魚", `${M.MAXF} 千噸`], ["全部生產船", `${M.MAXB}`]] },
  mover: { text: "一個生產點。在曲線內:資源閒置或誤用。在曲線上:有效率。在曲線外:目前無法達成。", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['fish', f(a.fish, 1)], ['boats', f(a.boats, 1)], ['', M.STOPS[a.k].kind]]; } },
  constant: { text: "一條直線的 PPC:資源在兩種商品上同樣好用,所以每單位魚的成本都是相同的船數。", facts: () => [["1 條魚的機會成本", `${M.LIN_OC} boats`], ["1 艘船的", `${g(1 / M.LIN_OC)} fish`]] },
  ppc0: { text: "以現有資源與技術畫出的 PPC。", facts: () => [["全部生產魚", `${M.MAXF}`], ["全部生產船", `${M.MAXB}`]] },
  ppc1: { text: "資源或技術改變後的 PPC。向外:成長。轉軸式移動:其中一種商品的技術進步。向內:資源減少。", facts: s => { const g0 = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[g0.k].name], ["全部生產魚", f(M.MAXF * g0.kx, 1)], ["全部生產船", f(M.MAXB * g0.ky, 1)]]; } },
  ppcA: { text: `A 國的直線 PPC:${TR.A.wheat} 小麥或 ${TR.A.cloth} 布。它在兩種商品上都有絕對優勢,並在小麥上有比較優勢。`, facts: () => [["1 單位小麥的成本", `${g(M.OCW.A)} cloth`], ["1 單位布的成本", `${g(M.OCC.A)} wheat`]] },
  ppcB: { text: `B 國的直線 PPC:${TR.B.wheat} 小麥或 ${TR.B.cloth} 布。它的比較優勢是布。`, facts: () => [["1 單位小麥的成本", `${g(M.OCW.B)} cloth`], ["1 單位布的成本", `${g(M.OCC.B)} wheat`]] },
  consume: { text: "各國的消費量。灰色:沒有貿易,在自己的 PPC 上。紅色:專業化生產後再貿易,最終超出自己的 PPC。", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['A', `${t.A[0].toFixed(0)} 小麥,${t.A[1].toFixed(0)} 布`], ['B', `${t.B[0].toFixed(0)} 小麥,${t.B[1].toFixed(0)} 布`]]; } },
  crates: { text: `這筆貿易:A 運出 ${TR.sent} 小麥;B 回運 ${M.GOT} 布。`, facts: () => [['terms', `每單位小麥換 ${TR.terms} 布`], ["A 送出", `${TR.sent} wheat`], ["B 送出", `${M.GOT} cloth`]] },
  terms: { text: "雙方都接受的貿易條件範圍:介於兩國小麥機會成本之間。紅點是雙方同意的價格。", facts: () => [["A 的小麥成本", `${g(M.OCW.A)} cloth`], ["B 的小麥成本", `${g(M.OCW.B)} cloth`], ['agreed', `${TR.terms} cloth`]] },
  demand0: { text: `咖啡的原始需求:Qd = ${M.MK.d0} − ${M.MK.dp}P。`, facts: () => [["價格為 $2 時", `${M.qd(2)}`], ["價格為 $4 時", `${M.qd(4)}`]] },
  demand1: { text: "目前的需求。決定因素(偏好、所得、相關商品價格、預期、買方數量)改變會使它移動;價格改變則不會。", facts: alongFacts('demand', true) },
  demandpt: { text: "價格與需求量:需求曲線上的一個點。", facts: alongFacts('demand', true) },
  supply0: { text: `咖啡的原始供給:Qs = ${M.MK.sp}P − ${-M.MK.s0}。`, facts: () => [["價格為 $2 時", `${M.qs(2)}`], ["價格為 $4 時", `${M.qs(4)}`]] },
  supply1: { text: "目前的供給。投入價格、技術、賣方數量、稅或補貼、預期或其他商品價格改變,都會使它移動。", facts: alongFacts('supply', false) },
  supplypt: { text: "價格與供給量:供給曲線上的一個點。", facts: alongFacts('supply', false) },
  mkt: { text: "咖啡市場的需求與供給。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} 千杯`]] },
  eqpt: { text: "均衡:使需求量等於供給量的唯一價格。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q}`]] },
  gap: { text: "在固定的價格下,需求量與供給量之間的缺口:高於均衡是過剩,低於均衡是短缺。箭頭是對價格的壓力。", facts: s => { const P = held(s), d = M.qs(P) - M.qd(P); return [['price', usd(P)], ["Qd", M.qd(P).toFixed(0)], ["Qs", M.qs(P).toFixed(0)], [d > 0 ? 'surplus' : 'shortage', Math.abs(d).toFixed(0)]]; } },
  pline: { text: "固定的價格,以及它與兩條曲線的交點:需求量與供給量。", facts: s => [['price', usd(held(s))]] },
  ghosts: { text: "移動前的曲線與均衡。", facts: () => [['P₁', usd(E0.P)], ['Q₁', `${E0.Q}`]] },
  dshift: { text: "需求:移動時以紅色顯示。", facts: s => [["移動量", `${f(sh(s).a, 0)} 千杯`]] },
  sshift: { text: "供給:移動時以紅色顯示。", facts: s => [["移動量", `${f(sh(s).b, 0)} 千杯`]] },
  neweq: { text: "均衡沿著沒有移動的那條曲線滑到兩條曲線現在的交點。", facts: s => { const e = sh(s); return [['P₂', usd(e.P)], ['Q₂', e.Q.toFixed(1)], ["P₁, Q₁", `${usd(E0.P)}, ${E0.Q}`]]; } },
  ...Object.fromEntries(M.DBL.cases.map((_, i) => [`dbl${i}`, { text: `${M.dblNames[i]}:${M.dblSure[i]} 需求為紅色,供給為藍色;每種移動各跑兩次,先是需求移動較大,再是供給移動較大。`, facts: s => { const e = M.dblAt(M.clk(s, 'double'), i); return [['P', `${usd(E0.P)} → ${usd(e.P)}`], ['Q', `${E0.Q} → ${e.Q.toFixed(0)}`], ["需求終點", `${usd(DE[i][0].P)}, ${DE[i][0].Q}`], ["供給終點", `${usd(DE[i][1].P)}, ${DE[i][1].Q}`]]; } }])),
};

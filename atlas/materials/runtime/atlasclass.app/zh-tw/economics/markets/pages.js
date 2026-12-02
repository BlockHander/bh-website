// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["供給量", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `所得上升 ${M.INC.dI}% 時的需求量`, "所得彈性", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "正常財，奢侈品" : "正常財，必需品"]));
const crossTable = tbl(['good', `${M.CROSS.of}上升 ${M.CROSS.dP}% 時的需求量`, "交叉價格彈性", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "消費者剩餘", "生產者剩餘", 'government', "無謂損失"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "第2章", title: "供給與需求", sub: "價格、彈性與剩餘",
    body: `
      <p class="lede">市場價格不是任何人訂的，卻回答了誰得到財貨、誰來生產它。</p>
      <p>圖中是大學城裡一個假想的披薩片市場：價格以每片美元計，數量以每週千片計。買方的需求向下傾斜，賣方的供給向上傾斜，兩者在 ${usd(E0.P)} 與 ${E0.Q} 千片處相交。</p>
      <p>沿著披薩片，從第一片走到第 ${E0.Q} 千片。每一片對某位買方的價值都高於所付的 ${usd(E0.P)}（紅色：<b>消費者剩餘</b>），而且生產它的成本也低於賣方所收到的 ${usd(E0.P)}（藍色：<b>生產者剩餘</b>）。這兩塊面積就是市場對其中的人而言的價值。</p>
      <p>這一章先建立這幅圖，然後運用它：買方與賣方對價格反應的程度（<b>彈性</b>）、什麼會使均衡移動，以及租稅、價格管制、補貼、配額與關稅對這兩塊面積做了什麼。大部分答案都歸結為一個形狀：<b>無謂損失</b>的三角形。</p>
      <p>這是 AP 個體經濟學的第 2 單元，占選擇題的 20–25%，也是大多數申論題所使用的圖。</p>
    `,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "市場的價值",
  },
  {
    kicker: '2.1', title: "訴求", sub: "需求法則與市場需求",
    body: `
      <p class="lede"><b>需求</b>是在其他條件不變下，買方在每個價格願意且有能力購買的數量。<b>需求法則</b>：一種財貨自身價格的變動，會使需求量朝相反方向變動。</p>
      <p>買方在<b>限制</b>之內回應價格等<b>誘因</b>：他們的所得、時間，以及法律與規定。而且市場需要<b>財產權</b>：沒有人會為賣方無權出售、或買方無權擁有的一片披薩付錢。</p>
      <p>需求曲線為什麼向下傾斜：</p>
      <ul>
        <li><b>替代效果</b>：披薩片變貴，使漢堡和三明治相對變便宜，所以買方轉換。</li>
        <li><b>所得效果</b>：披薩片變貴，使相同的所得買得更少。</li>
        <li><b>邊際效用遞減</b>：每多一片帶來的滿足比前一片少，所以買方對更多的量願意付得更少。這就是為什麼需求曲線同時也是<b>邊際效益</b>曲線。</li>
      </ul>
      <p>價格的變動使買方<b>沿著</b>曲線移動：這是需求量的變動，絕不是移動。</p>
      <p><b>市場需求</b>是每位買方需求的總和：在每個價格下，把各數量橫向加起來。圖中在每個價格下加總兩群買方（紅色與藍色）：</p>
      ${sumTable}
    `,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "橫向加總的市場需求",
  },
  {
    kicker: '2.1', title: "需求的移動", sub: "需求的決定因素",
    body: `
      <p class="lede">除了財貨自身價格以外的任何改變，都會使整條需求曲線移動：<b>需求增加</b>（向右）或<b>需求減少</b>（向左）。</p>
      <p><b>需求的決定因素</b>：</p>
      <ul>
        <li><b>品味</b>與偏好。</li>
        <li><b>所得</b>：所得增加會提高<b>正常財</b>的需求，並降低<b>劣等財</b>（自有品牌、搭公車）的需求。</li>
        <li><b>相關財貨的價格</b>：<b>替代品</b>變貴會提高需求；<b>互補品</b>變貴會降低需求。</li>
        <li>對未來價格或所得的<b>預期</b>。</li>
        <li><b>買方人數</b>。</li>
      </ul>
      <p>圖中價格維持在 ${usd(E0.P)}，而曲線向一邊或另一邊移動 ${M.DSH.by} 千片：在 ${usd(E0.P)} 時的需求量從 ${E0.Q} 變成 ${M.qd(E0.P, M.DSH.by)} 或 ${M.qd(E0.P, -M.DSH.by)}。圖中每次都標出原因。</p>
      <p>「需求」是整條曲線；「需求量」是曲線上的一點。在每個答案中都要把兩者分開：決定因素改變的是需求；價格改變的是需求量。</p>
    `,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "曲線本身移動",
  },
  {
    kicker: '2.2', title: "供給", sub: "供給法則,以及使供給移動的因素",
    body: `
      <p class="lede"><b>供給</b>是賣方在每個價格願意且有能力出售的數量。<b>供給法則</b>：自身價格的變動，會使供給量朝同一方向變動，也就是沿著供給曲線移動。</p>
      ${supTable}
      <p>較高的價格使生產更多的產出變得值得，即使每多一片的生產成本更高。<b>市場供給</b>是每位賣方在每個價格下供給量的總和，像需求一樣橫向加總，並且向上傾斜。</p>
      <p>賣方回應誘因與技術。<b>供給的決定因素</b>會使曲線移動：</p>
      <ul>
        <li><b>投入價格</b>：起司變貴或工資上漲使供給向左移。</li>
        <li><b>技術</b>與生產力：更快的烤箱使供給向右移。</li>
        <li><b>賣方人數</b>。</li>
        <li>對每單位的<b>租稅與補貼</b>，以及管制（2.8）。</li>
        <li>賣方用同樣資源可以生產的<b>其他財貨的價格</b>。</li>
        <li>對未來價格的<b>預期</b>。</li>
      </ul>
      <p>圖中價格先移動（沿著 S），然後曲線在 ${usd(E0.P)} 時向兩邊各移動 ${M.SUP.shift} 千片。供給增加是向右移動，在圖上看起來也像向下移動：每個數量都以較低的價格提供。</p>
    `,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "沿著移動，然後曲線移動",
  },
  {
    kicker: '2.3', title: "需求的價格彈性", sub: "中點公式",
    body: `
      <p class="lede"><b>需求的價格彈性</b>衡量需求量對價格的反應有多強：需求量變動的百分比除以價格變動的百分比。</p>
      <p>為了不論價格往哪個方向變動都得到相同的答案，AP 使用<b>中點公式</b>：每個變動都以兩個值的平均數的百分比計算。</p>
      <div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
      <p>從 $${b1} 到 $${b2}，需求量從 ${M.qd(b1)} 減少到 ${M.qd(b2)}：−${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}，而價格上漲是 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}。|<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}。同樣上漲 $1，從 $${a1} 到 $${a2}，則得到 ${g(M.PED_E[0])}。</p>
      <p>需求的彈性是負的；要看它的大小。大於 1：<b>有彈性</b>；小於 1：<b>缺乏彈性</b>；恰好是 1：<b>單一彈性</b>，價格與數量等比例變動。0 是<b>完全缺乏彈性</b>（垂直的曲線）；無限大是<b>完全有彈性</b>（水平）。</p>
      <p><b>斜率不等於彈性。</b>這條線整條每下降 $1 就增加 ${MK.b} 千片，但上半部有彈性，下半部缺乏彈性：在線的上方，$1 的變動是價格的一小部分百分比，而 ${MK.b} 千的變動則是很小數量的一大部分百分比。在它的中點 ${usd(M.PUNIT)} 處，是單一彈性。</p>
      <p>當有較多<b>近似替代品</b>、財貨占預算的比例較大、它是奢侈品而非必需品，以及調整的時間較長時，需求較有彈性。</p>
    `,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "上方有彈性，下方缺乏彈性",
  },
  {
    kicker: '2.3', title: "總收益檢定", sub: "價格變動對支出的影響",
    body: `
      <p class="lede"><b>總收益</b>是價格 × 數量：賣方的收入，也是買方的支出（<b>總支出</b>）。價格變動時它往哪個方向變，取決於需求的彈性。</p>
      ${trTable}
      <ul>
        <li><b>缺乏彈性</b>的需求：價格與總收益朝<b>同一</b>方向變動。從 $${a1} 到 $${a2}，數量減少的比例小於價格上漲的比例，TR 從 $${M.TRT[0][0]} 增加到 $${M.TRT[0][1]} 千。</li>
        <li><b>有彈性</b>的需求：它們朝<b>相反</b>方向變動。從 $${b1} 到 $${b2}，TR 從 $${M.TRT[2][0]} 變成 $${M.TRT[2][1]} 千。</li>
        <li><b>單一彈性</b>：小幅度的價格變動使 TR 維持不變，處於最大值：${usd(M.PUNIT)} 時為 $${M.TRMAX} 千。</li>
      </ul>
      <p>圖中的紅色矩形是 TR：它的高是價格，寬是數量。提高價格增加高度、減少寬度；誰勝出取決於彈性。在右邊，當賣出的片數經過有彈性的區段增加時，TR 上升；在需求為單一彈性處達到頂點；經過缺乏彈性的區段時下降。</p>
      <p>所以面對缺乏彈性需求的賣方，提高價格賺得更多；面對有彈性需求的，則降價賺得更多。這也是為什麼大豐收可能使農民的境況變差：食物的需求缺乏彈性。</p>
    `,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "價格 × 數量",
  },
  {
    kicker: '2.4', title: "供給的價格彈性", sub: "賣方的反應程度",
    body: `
      <p class="lede"><b>供給的價格彈性</b>是供給量變動的百分比除以價格變動的百分比。它是正的，因為供給向上傾斜。</p>
      <p>同樣以 1 為基準：高於 1，供給<b>有彈性</b>；低於 1，<b>缺乏彈性</b>；等於 1，<b>單一彈性</b>。在披薩市場中，價格從 ${usd(M.PES_STEP[0])} 上升到 ${usd(M.PES_STEP[1])}，供給量從 ${M.qs(M.PES_STEP[0])} 增加到 ${M.qs(M.PES_STEP[1])}：用中點公式，${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}，有彈性。</p>
      <p>圖中讓一條供給線繞著 (${E0.Q}, ${usd(E0.P)}) 轉動。垂直時，數量完全無法改變：<b>完全缺乏彈性</b>（今晚體育場的座位）。水平時，賣方在該價格下供給任何數量，低於該價格則不供給：<b>完全有彈性</b>。在兩者之間，直線供給線若通過原點，是單一彈性；若與價格軸相交，是有彈性；若與數量軸相交，是缺乏彈性。</p>
      <p>當賣方能輕易轉換投入與產出時，供給比較有彈性：</p>
      <ul>
        <li>當所需的<b>投入</b>容易取得，且可以從其他用途調來而不致推高它們的價格時；</li>
        <li>在<b>較長的時間</b>內：一週內披薩店可以增加班次；一年內可以增加烤箱和全新的披薩店；</li>
        <li>當有閒置產能，或財貨可以儲存時。</li>
      </ul>
    `,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "從垂直到水平",
  },
  {
    kicker: '2.5', title: "其他彈性", sub: "所得與交叉價格",
    body: `
      <p class="lede">彈性可以針對需求或供給的任何決定因素來衡量，不只是財貨自身的價格。其中兩個最重要。</p>
      <p><b>需求的所得彈性</b> = 需求量變動的百分比 ÷ 所得變動的百分比。它的正負號區分正常財與劣等財：正的是<b>正常財</b>；負的是<b>劣等財</b>。大於 1，需求的成長快於所得：奢侈品。一項假想的調查，在所得上升 ${M.INC.dI}% 之後：</p>
      ${incTable}
      <p><b>需求的交叉價格彈性</b> = 一種財貨需求量變動的百分比 ÷ 另一種財貨價格變動的百分比。正的：<b>替代品</b>（變貴的財貨使買方轉向這一種）。負的：<b>互補品</b>（一起使用，所以其中一種變貴會減少兩者的需求）。零：<b>無關</b>。當${M.CROSS.of}上升 ${M.CROSS.dP}% 時：</p>
      ${crossTable}
      <p>和價格彈性一樣，這些都是把<i>數量</i>變動的百分比，除以<i>原因</i>變動的百分比。這裡只保留正負號：它就是答案。</p>
    `,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "正負號為財貨分類",
  },
  {
    kicker: '2.6', title: "消費者剩餘與生產者剩餘", sub: "均衡，以及交易的價值",
    body: `
      <p class="lede">在<b>均衡</b>價格下，需求量等於供給量：買方想買的恰好等於賣方想賣的，市場出清。</p>
      <p>這裡 <i>P</i>* = ${usd(E0.P)}，<i>Q</i>* = ${E0.Q} 千：${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P})。價格帶有資訊：價格上漲告訴賣方多生產、告訴買方節約，把資源導向價值最高的地方。</p>
      <p><b>消費者剩餘</b>是買方原本願意付的減去實際付的：需求之下、價格之上的面積。圖中走過每一片：每條紅線是一位買方的剩餘，即需求的高度（他們最多願意付的）高於 ${usd(E0.P)} 的部分。</p>
      <div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} 千</div>
      <p><b>生產者剩餘</b>是賣方收到的減去他們最少願意接受的：供給之上、價格之下的面積。</p>
      <div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} 千</div>
      <p>數量以每週千片計，所以面積以每週千美元計。從價格軸讀出每個三角形的高：從價格到曲線與該軸相交處。</p>
    `,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "一片一片的剩餘",
  },
  {
    kicker: '2.6', title: "均衡是有效率的", sub: "總剩餘與無謂損失",
    body: `
      <p class="lede"><b>總剩餘</b>，消費者剩餘加生產者剩餘，在競爭均衡時最大。在沒有市場失靈的情況下，完全競爭市場是<b>有效率的</b>。</p>
      <p>把需求看作每一片的<b>邊際效益</b>，把供給看作它的<b>邊際成本</b>。直到 <i>Q</i>* 為止的每一片，對買方的價值都高於生產成本，並且各自為總剩餘增加兩條曲線之間的差距。超過 <i>Q</i>* 之後，每一片的成本都超過它的價值。</p>
      <ul>
        <li>在 <i>Q</i>* = ${E0.Q}：總剩餘 $${M.TS0} 千，是可能的最大值。</li>
        <li>在 ${M.EFF_LO}，太少：$${g(M.tsAt(M.EFF_LO))} 千。從 ${M.EFF_LO} 到 ${E0.Q} 之間本來值得生產的披薩片沒有被生產。</li>
        <li>在 ${M.EFF_HI}，太多：同樣是 $${g(M.tsAt(M.EFF_HI))} 千。多出來的披薩片破壞價值。</li>
      </ul>
      <p>無論哪一邊所損失的剩餘，這裡是 $${g(M.TS0 - M.tsAt(M.EFF_LO))} 千，就是<b>無謂損失</b>：兩條曲線之間的紅色三角形。它不屬於任何人。這一章的其餘部分，就是用這個三角形來衡量一項政策的成本。</p>
      <p>這裡的效率指的是<b>配置效率</b>：邊際效益等於邊際成本的數量。它並沒有說明買方與賣方之間的分配是否公平。</p>
    `,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "太少或太多",
  },
  {
    kicker: '2.7', title: "失衡與均衡的改變", sub: "短缺、過剩與彈性",
    body: `
      <p class="lede">偏離均衡時，市場處於<b>失衡</b>，而市場力量會把價格推回去。決定因素的改變，則使均衡本身移動。</p>
      <ul>
        <li><b>短缺</b>：在低於均衡的價格下，需求量超過供給量。買方把價格往上抬。</li>
        <li><b>過剩</b>：在高於均衡的價格下，供給量超過需求量。賣方降價。</li>
      </ul>
      <p>圖中兩個市場的需求在每個價格下都增加 ${M.CHG.by} 千片。在原本的 ${usd(E0.P)} 時，兩者現在各有 ${M.CHG.by} 的短缺，價格上升直到短缺消失。上升多少，取決於供給：</p>
      <ul>
        <li><b>有彈性</b>的供給（左）：賣方輕易擴大產出。價格只上升到 ${usd(M.CHG_EQ[0].P)}；數量增加到 ${g(M.CHG_EQ[0].Q)}。</li>
        <li><b>缺乏彈性</b>的供給（右）：價格上升到 ${usd(M.CHG_EQ[1].P)}；數量只到 ${g(M.CHG_EQ[1].Q)}。</li>
      </ul>
      <p>移動也會改變消費者剩餘與生產者剩餘。如果披薩本身的需求增加 ${M.CHG.by}，均衡移到 ${usd(UP.P)} 與 ${UP.Q} 千：消費者剩餘從 $${M.CS0} 變成 $${g(M.CS_UP)} 千（以新的需求曲線衡量），生產者剩餘從 $${M.PS0} 變成 $${g(M.PS_UP)} 千。</p>
      <p>在每張圖上：移動曲線，標出舊的與新的價格和數量，並從座標軸讀出變化。變化的大小取決於需求與供給的彈性。</p>
    `,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "相同的移動，兩種供給",
  },
  {
    kicker: '2.8', title: "價格上限與價格下限", sub: "法定價格，以及它的成本",
    body: `
      <p class="lede"><b>價格上限</b>是法定的最高價格；<b>價格下限</b>是法定的最低價格。兩者只有在<b>有約束力</b>時才重要：上限低於均衡價格，下限高於均衡價格。</p>
      <p>上限為 ${usd(M.CTL.ceil)}（租金管制就是一例）：需求量 ${CE.Qd}，供給量 ${CE.Qs}，<b>短缺</b> ${CE.Qd - CE.Qs}。只賣出 ${CE.Q} 千片，因為無法強迫賣方賣更多。</p>
      <p>下限為 ${usd(M.CTL.floor)}（最低工資就是一例，在勞動市場中）：供給量 ${FL.Qs}，需求量 ${FL.Qd}，<b>過剩</b> ${FL.Qs - FL.Qd}。只買進 ${FL.Q} 千片。</p>
      ${surpTable([["沒有管制", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
      <p>上限幫助了仍然買得到披薩片的買方（消費者剩餘從 $${M.CS0} 增加到 $${g(CE.cs)} 千），代價是賣方，而 ${CE.Q} 到 ${E0.Q} 千之間的披薩片就消失了：無謂損失 $${g(CE.dwl)} 千。下限則把剩餘移向另一邊，並損失 $${g(FL.dwl)} 千。（表中假設披薩片由評價最高的買方得到；排隊與運氣會使上限的成本更高。）</p>
      <p>在已經生產效率數量的市場上，價格管制、數量管制、租稅或補貼只會<b>降低</b>配置效率。無謂損失就是這項損失，由買方與賣方共同承擔。</p>
    `,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "先上限，再下限",
  },
  {
    kicker: '2.8', title: "稅收", sub: "從量稅及其無謂損失",
    body: `
      <p class="lede"><b>貨物稅</b>（即<b>從量稅</b>）在買方支付的價格與賣方保留的價格之間打入一個楔子。租稅改變誘因：這裡它們使供給移動。</p>
      <p>對賣方每片課徵 ${usd(M.TAX.t)} 的稅。要供給任何數量，他們現在每片需要多 ${usd(M.TAX.t)}，所以供給<b>向上</b>移動稅額。新的均衡在移動後的曲線與需求相交處：</p>
      <ul>
        <li>數量從 ${E0.Q} 降到 ${g(TX.Q)} 千；</li>
        <li>買方支付 <i>P</i><sub>b</sub> = ${usd(TX.Pb)}，從需求讀出；</li>
        <li>賣方保留 <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}，從原本的供給讀出。</li>
      </ul>
      <p><b>稅收</b> = 稅 × 數量 = ${usd(M.TAX.t)} × ${g(TX.Q)} 千 = $${g(TX.gov)} 千，也就是兩個價格之間的矩形。紅色三角形是無謂損失：½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} 千。</p>
      ${surpTable([["無稅", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
      <p>檢查看看：${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}，也就是原本的總剩餘。買方與賣方損失的比政府收到的更多。</p>
      <p>如果改對買方課稅，則需求向下移動 ${usd(M.TAX.t)}，得到相同的數量、相同的兩個價格與相同的面積。誰開支票並不決定誰付錢。</p>
    `,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "楔子",
  },
  {
    kicker: '2.8', title: "租稅歸宿", sub: "較缺乏彈性的一方付得較多",
    body: `
      <p class="lede">租稅的<b>歸宿</b>，也就是由誰承擔，取決於需求與供給的彈性。對價格反應較小的一方，也就是較缺乏彈性的一方，承擔較多的稅。</p>
      <p>在披薩市場中，${usd(M.TAX.t)} 的稅，買方多付 ${usd(TX.Pb - E0.P)}（${usd(E0.P)} → ${usd(TX.Pb)}），賣方少留 ${usd(E0.P - TX.Ps)}（${usd(E0.P)} → ${usd(TX.Ps)}）。這裡供給是較平緩、較有彈性的曲線，所以買方承擔較大的份額。</p>
      <p>圖中把相同的 ${usd(M.INCID.t)} 稅放在兩個從同一點出發的市場：</p>
      <ul>
        <li><b>缺乏彈性的需求</b>（左）：買方幾乎沒有替代品，仍繼續購買。他們付了其中的 ${usd(M.INC_EQ[0].Pb - E0.P)}；賣方付 ${usd(E0.P - M.INC_EQ[0].Ps)}。</li>
        <li><b>有彈性的需求</b>（右）：買方很容易轉向別處，而無法轉向的賣方則吸收了 ${usd(E0.P - M.INC_EQ[1].Ps)}；買方付 ${usd(M.INC_EQ[1].Pb - E0.P)}。</li>
      </ul>
      <p>在極端情況下，完全缺乏彈性的需求使全部的稅落在買方身上，完全缺乏彈性的供給則使全部的稅落在賣方身上；兩者的數量都不會下降，所以<b>沒有無謂損失</b>。這就是為什麼政府對汽油和香菸這類財貨課稅：缺乏彈性的需求在幾乎不損失交易的情況下增加稅收。</p>
      <p>補貼也以同樣的方式分配：較缺乏彈性的一方得到較多的好處。</p>
    `,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "相同的稅，兩種分擔方式",
  },
  {
    kicker: '2.8', title: "補貼與配額", sub: "太多，與太少",
    body: `
      <p class="lede"><b>從量補貼</b>對每一單位付錢給賣方，使供給向下（向右）移動補貼的金額。<b>配額</b>則限制可以出售的數量。</p>
      <p>每片補貼 ${usd(M.SUBQ.s)}：數量上升到 ${g(SB.Q)} 千，買方支付 ${usd(SB.Pb)}，賣方收到 ${usd(SB.Ps)}。這使政府花費 ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} 千，這是政策的成本，就像稅收是收益一樣。</p>
      <p>消費者剩餘上升到 $${g(SB.cs)}，生產者剩餘上升到 $${g(SB.ps)} 千：合計多了 $${g(SB.cs + SB.ps - M.TS0)} 千，少於花掉的 $${g(-SB.gov)} 千。這個差距，$${g(SB.dwl)} 千，就是無謂損失：超過 ${E0.Q} 的披薩片，生產成本高於買方對它們的評價。</p>
      <p>配額為 ${M.SUBQ.quota} 千片：買方把價格抬高到 ${usd(QT.Pb)}，在這個價格下他們只想要 ${QT.Q}；賣方願意以 ${usd(QT.Ps)} 供給那麼多。差距乘以數量，$${g(QT.rent)} 千，歸擁有銷售權的人，稱為<b>配額租</b>。無謂損失是 $${g(QT.dwl)} 千，與 ${usd(M.TAX.t)} 稅的相同，因為它削減的是同樣的披薩片。</p>
      ${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
      <p>AP 會問配額對數量、價格與剩餘有什麼影響；不會要求你畫出配額的圖。</p>
    `,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "先補貼，再配額",
  },
  {
    kicker: '2.9', title: "國際貿易", sub: "世界價格、進口與出口",
    body: `
      <p class="lede">開放貿易後，小國把<b>世界價格</b>視為給定：它可以以這個價格買進或賣出任何數量。國內需求量與供給量之間的缺口由貿易來填補。</p>
      <p>不貿易時，披薩市場落在 ${usd(E0.P)}。現在世界價格為 ${usd(M.TRD.pw)}，低於它：國內價格降到 ${usd(M.TRD.pw)}。買方想要 ${FR.Qd} 千，國內賣方只生產 ${FR.Qs}，<b>進口</b>為 ${FR.imp} 千。</p>
      <p>如果世界價格是 ${usd(M.TRD.hi)}，高於 ${usd(E0.P)}，價格就上升到那裡：國內賣方生產 ${EX.Qs}，買方買 ${EX.Qd}，這個國家<b>出口</b> ${-EX.imp}。</p>
      ${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`在 ${usd(M.TRD.pw)} 時進口`, FR.cs, FR.ps, '–', '–'], [`在 ${usd(M.TRD.hi)} 時出口`, EX.cs, EX.ps, '–', '–']])}
      <p>進口時，買方的收益大於國內賣方的損失：總剩餘從 $${M.TS0} 上升到 $${g(FR.ts)} 千。出口時，賣方的收益大於買方的損失：$${g(EX.ts)} 千。無論哪一種，整個國家都獲益，儘管市場的一邊受損。這就是貿易政策引發爭論的原因。</p>
    `,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "進口、關稅、出口",
  },
  {
    kicker: '2.9', title: "關稅與配額", sub: "保護國內賣方，但要付出代價",
    body: `
      <p class="lede"><b>關稅</b>是對進口品課的稅；進口<b>配額</b>是對進口數量的限制。兩者都會提高國內價格、幫助國內賣方，而對買方造成的成本超過它們所帶來的幫助。</p>
      <p>在 ${usd(M.TRD.pw)} 的世界價格上課徵 ${usd(M.TRD.tariff)} 的關稅，使國內價格上升到 ${usd(tariffP)}。國內生產從 ${FR.Qs} 增加到 ${TF.Qs}；消費從 ${FR.Qd} 減少到 ${TF.Qd}；進口從 ${FR.imp} 減少到 ${TF.imp}。</p>
      ${surpTable([["自由貿易", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
      <ul>
        <li>消費者剩餘減少 $${g(FR.cs - TF.cs)} 千。</li>
        <li>生產者剩餘增加 $${g(TF.ps - FR.ps)} 千。</li>
        <li>政府收到 ${usd(M.TRD.tariff)} × ${TF.imp} 進口 = $${g(TF.gov)} 千。</li>
        <li>兩個紅色三角形損失了：$${g(dwlMake)} 千來自在國內生產成本高於世界價格的披薩片，$${g(dwlBuy)} 千來自買方不再購買的披薩片。無謂損失 $${g(M.TARIFF_DWL)} 千。</li>
      </ul>
      <p>${TF.imp} 千的進口配額會把價格提高到相同的 ${usd(tariffP)}，數量、消費者剩餘與總剩餘的變化也相同。差別在於：$${g(TF.gov)} 千的矩形不歸政府，而歸持有進口執照的人。</p>
    `,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "關稅的成本",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["P* 處的供給彈性", g(M.CHG_PES[i])], ["現在的價格", usd(e.P)], ["結束於", `${usd(M.CHG_EQ[i].P)}，${g(M.CHG_EQ[i].Q)} 千`]]; };
export const PLATES = {
  groups: { text: `兩群買方，各有自己的需求：${G[0].name}（Qd = ${G[0].a} − ${G[0].b}P）與 ${G[1].name}（Qd = ${G[1].a} − ${G[1].b}P）。`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `市場需求：在每個價格下，各群數量的總和。Qd = ${MK.a} − ${MK.b}P。`, facts: s => [['price', usd(demP(s))], ["需求量", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "水平加總：固定價格，把數量橫向相加。紅色是學生的數量，藍色是上班族的。", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "披薩片的原本需求。", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "決定因素改變後的需求：品味、所得、相關財貨的價格、預期或買方人數。", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["移動量", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `在 ${usd(E0.P)} 時的需求量：價格沒有改變；改變的是需求。`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `原本的供給：Qs = ${MK.d}P − ${-MK.c}。`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "決定因素改變後的供給：投入價格、技術、賣方人數、租稅與補貼、其他財貨的價格或預期。", facts: s => [["移動量", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "價格與供給量:供給曲線上的一個點。", facts: s => [['price', usd(sup(s).P)], ["供給量", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `直線需求線的上半部：在 ${usd(M.PUNIT)} 之上，需求有彈性。`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `下半部：在 ${usd(M.PUNIT)} 之下，需求缺乏彈性，儘管斜率相同。`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "直線需求線的中點，需求為單一彈性，總收益在最大值。", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["總收益", `$${M.TRMAX} 千`]] },
  step: { text: "價格上漲 $1，用中點公式衡量：數量變動除以平均數量，再除以價格變動除以平均價格。", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `披薩片的需求：Qd = ${MK.a} − ${MK.b}P。`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "總收益，價格之下延伸到賣出數量的矩形：價格 × 數量。", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} 千`]] },
  trcurve: { text: "每個數量下的總收益：經過有彈性的區段時上升，在需求為單一彈性處達到頂點，經過缺乏彈性的區段時下降。", facts: s => [["現在的 TR", `$${M.TR(trp(s)).toFixed(0)} 千`], ['maximum', `$${M.TRMAX} 千，在 ${usd(M.PUNIT)} 時`]] },
  unitray: { text: "通過原點的直線：沿著它，供給量與價格成比例變動。處處為單一彈性。", facts: () => [['elasticity', '1']] },
  pivot: { text: "通過一點、可轉動的供給線。越陡，在該點越缺乏彈性；垂直為完全缺乏彈性，水平為完全有彈性。", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["該點的 Es", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "衡量各條供給線彈性的那一點。", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["披薩市場在此的實際供給", g(M.PES_MKT)]] },
  income: { text: `某項假想調查中，所得上升 ${M.INC.dI}% 後的所得彈性。正的：正常財。負的：劣等財。大於 1：奢侈品。`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `${M.CROSS.of}價格上漲 ${M.CROSS.dP}% 後的交叉價格彈性。正的：替代品。負的：互補品。零：無關。`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `披薩片的需求（Qd = ${MK.a} − ${MK.b}P）與供給（Qs = ${MK.d}P − ${-MK.c}）。`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "消費者剩餘：對每一片，買方最多願意付的（需求的高度）減去價格。紅線是其中一片的。", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["對買方的價值", usd(M.pd(sq(s)))], ["目前的 CS", `$${M.csAt(sq(s), E0.P).toFixed(0)} 千`], ["總共", `$${M.CS0} 千`]] },
  ps: { text: "生產者剩餘：對每一片，價格減去賣方最少願意接受的（供給的高度）。藍線是其中一片的。", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["對賣方的成本", usd(M.ps(sq(s)))], ["目前的 PS", `$${M.psAt(sq(s), E0.P).toFixed(0)} 千`], ["總共", `$${M.PS0} 千`]] },
  eqpt: { text: "均衡：需求量等於供給量，市場出清。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "把需求看作邊際效益，把供給看作邊際成本。", facts: () => [["MB = MC 在", `${E0.Q} thousand`]] },
  ts: { text: "總剩餘：消費者剩餘加生產者剩餘，即所有成交的披薩片上兩條曲線之間的差距。", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["總剩餘", `$${M.tsAt(eq(s)).toFixed(0)} 千`], ["可能的最大值", `$${M.TS0} 千`]] },
  dwl: { text: "無謂損失：沒有人得到的剩餘，來自交易的披薩片少於 Q*（在它的左邊）或多於它（在右邊）。", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["無謂損失", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} 千`]] },
  qline: { text: "成交的數量，從均衡移開再移回。", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `需求增加 ${M.CHG.by} 千之後，原本價格下的短缺消失：買方把價格往上抬。`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "缺乏彈性的供給" : "有彈性的供給", `在 ${usd(e.P)} 時短缺 ${Math.max(0, e.Qd - e.Qs).toFixed(0)}`]; }) },
  chg0: { text: "供給有彈性的市場：賣方輕易擴大產出，所以需求增加使數量增加很多、價格增加很少。", facts: chgFacts(0) },
  chg1: { text: "供給缺乏彈性的市場：產出難以擴大，所以需求增加使價格增加很多、數量增加很少。", facts: chgFacts(1) },
  ctlmkt: { text: "披薩片的需求與供給。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "在法定價格下仍成交的披薩片上的消費者剩餘（藍色）與生產者剩餘（灰色）。", facts: s => [['CS', `$${g(ctl(s).cs)} 千`], ['PS', `$${g(ctl(s).ps)} 千`]] },
  ctldwl: { text: "無謂損失：買方評價高於成本、卻因法定價格而無法成交的披薩片。", facts: s => [['DWL', `$${g(ctl(s).dwl)} 千`]] },
  ctl: { text: "法定價格：低於 P* 的上限（有約束力），然後是高於它的下限（有約束力）。", facts: s => [['price', usd(ctl(s).P)], ["需求量", g(ctl(s).Qd)], ["供給量", g(ctl(s).Qs)]] },
  ctlgap: { text: "法定價格使其持續存在的缺口：上限下是短缺，下限上是過剩。價格無法移動來彌補它。", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "課稅之前的需求與供給。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `供給加稅：賣方供給每個數量所需的價格，加上 ${usd(M.TAX.t)}。`, facts: s => { const w = tw(s); return [["現在的稅", usd(w.t)], ["買方支付", usd(w.Pb)], ["賣方保留", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "稅後買方（藍色）與賣方（灰色）所保留的。", facts: s => [['CS', `$${g(tw(s).cs)} 千`], ['PS', `$${g(tw(s).ps)} 千`]] },
  taxrev: { text: "稅收：稅乘以仍然賣出的數量，介於買方支付的價格與賣方保留的價格之間。", facts: s => [['revenue', `$${g(tw(s).gov)} 千`]] },
  taxdwl: { text: "無謂損失：被稅阻止的交易，對買方的價值高於對賣方的成本。", facts: s => [['DWL', `$${g(tw(s).dwl)} 千`]] },
  shares: { text: "稅分為買方所付增加的部分（紅色）與賣方所保留減少的部分（藍色）。較缺乏彈性的一方承擔較多。", facts: () => M.INCID.cases.map((c, i) => [c.name, `買方 ${usd(M.INC_EQ[i].Pb - E0.P)}，賣方 ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "陡峭的需求：價格上升時，買方幾乎不減少購買。", facts: () => [["買方支付", usd(M.INC_EQ[0].Pb)], ["賣方保留", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "平緩的需求：買方大幅減少購買，所以他們付的價格幾乎沒有上升。", facts: () => [["買方支付", usd(M.INC_EQ[1].Pb)], ["賣方保留", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "披薩片的需求與供給。", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `每片 ${usd(M.SUBQ.s)} 的補貼：供給向下移動那麼多。深色矩形是政府所付的。`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["買方支付", usd(SB.Pb)], ["賣方得到", usd(SB.Ps)], ['cost', `$${g(-SB.gov)} 千`]] },
  quota: { text: `${M.SUBQ.quota} 千片的配額。深色矩形是配額租，歸可以銷售的人。`, facts: () => [["買方支付", usd(QT.Pb)], ["賣方願意接受", usd(QT.Ps)], ["配額租", `$${g(QT.rent)} 千`]] },
  sqdwl: { text: "無謂損失：有補貼時，是成本高於買方評價的披薩片；有配額時，是值得生產卻沒有被生產的披薩片。", facts: () => [['subsidy', `$${g(SB.dwl)} 千`], ['quota', `$${g(QT.dwl)} 千`]] },
  trdmkt: { text: "貿易之前的國內需求與供給。", facts: () => [["封閉時的 P*", usd(E0.P)], ["封閉時的 Q*", `${E0.Q} thousand`]] },
  world: { text: "世界價格：小國將其視為給定。有關稅時，國內價格是世界價格加上關稅。", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["世界價格", usd(t.pw)], ["國內價格", usd(t.P)]]; } },
  tsurp: { text: "現在價格下的國內消費者剩餘（藍色）與生產者剩餘（灰色）。", facts: s => [['CS', `$${g(trd(s).cs)} 千`], ['PS', `$${g(trd(s).ps)} 千`]] },
  imports: { text: "在世界價格下，國內需求量與供給量之間的缺口：低於封閉市場價格時為進口，高於時為出口。", facts: s => { const o = trd(s); return [["需求量", g(o.Qd)], ["供給量", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "關稅收入的矩形，以及兩個無謂損失三角形。", facts: () => [['revenue', `$${g(TF.gov)} 千`], ["DWL，生產", `$${g(dwlMake)} 千`], ["DWL，消費", `$${g(dwlBuy)} 千`]] },
};

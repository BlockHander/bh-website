// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["自行車（百輛）", ...T.map(p => p.bikes)], ["麵包（千條）", ...T.map(p => p.bread)], ["放棄的麵包", '–', ...M.OC]]);
const shapeTable = tbl(["每 100 輛自行車放棄的麵包", '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(["噸，全部資源投入單一產品", 'corn', 'steel'], [["Alta", TR.Alta.corn, TR.Alta.steel], ["Bora", TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(["機會成本", "1 噸玉米的", "1 噸鋼鐵的"], [["Alta", `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ["Bora", `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', "無貿易時", "有貿易時", 'gain'], [["Alta", TR.aut.Alta, M.CONS.Alta], ["Bora", TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `${a[0]} 玉米、${a[1]} 鋼鐵`, `${c[0]} 玉米、${c[1]} 鋼鐵`, `+${c[0] - a[0]} 玉米、+${c[1] - a[1]} 鋼鐵`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [["總效益", ...M.TB], ["總成本", ...M.TC], ["淨效益", ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [["邊際效益", ...M.MB], ["邊際成本", ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [["總效用", ...M.TUX], ["邊際效用", '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [["玉米捲餅的 MU", ...M.MUX.slice(0, M.NX)], [`每元 MU（÷ ${M.PX}）`, ...M.MUPX], ["冰沙的 MU", ...M.MUY], [`每元 MU（÷ ${M.PY}）`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: "第 1 章", title: "基本經濟概念", sub: "稀少性、選擇與邊際",
    body: `
      <p class="lede">任何東西都不可能多到足夠，所以每個選擇都要放棄某些東西。個體經濟學研究的就是這些選擇：個人、廠商與市場如何決定要怎麼運用手上擁有的資源。</p>
      <p>圖中呈現的是整門課都會用到的工具。一個假想的小鎮正在決定要僱用多少個清潔隊。每多一隊，帶給小鎮的效益比前一隊少（藍色：每月 ${M.MB.join(', ')} 千美元），成本卻比前一隊多（紅色：${M.MC.join(', ')}）。一次一隊地考慮：只要多出來的效益足以支付多出來的成本，就繼續僱用。這表示要僱用 ${M.QSTAR} 隊。第 ${M.QSTAR + 1} 隊只會增加 $${M.MB[M.QSTAR]} 千的效益，卻要花 $${M.MC[M.QSTAR]} 千的成本。</p>
      <p>這一章會一步步建立這個觀念。資源是<b>稀少</b>的，所以選擇一件事就有<b>機會成本</b>，可以畫成<b>生產可能曲線</b>。不同的生產者有不同的機會成本，因此<b>專業化與貿易</b>能讓雙方獲利。而理性的決策會<b>在邊際上</b>權衡成本與效益：多一個清潔隊、多一個玉米捲餅、多一塊錢。</p>
      <p>這是 AP 個體經濟學的第 1 單元，占選擇題的 12–15%。之後每個單元都會用到它的邊際法則：廠商在邊際收益等於邊際成本處生產（第 3、4 單元），在工人的邊際收益產值等於邊際資源成本處僱用（第 5 單元），而當邊際社會效益等於邊際社會成本時，社會的狀況最好（第 6 單元）。</p>
    `,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: "多一個清潔隊，還是不要",
  },
  {
    kicker: '1.1', title: "稀少性", sub: "資源有限,慾望無窮",
    body: `
      <p class="lede"><b>稀少性</b>：社會的需要與欲望大於可用來滿足它們的資源。因為資源稀少，把它們用在一處，就不能用在另一處。每個選擇都是一種<b>取捨</b>。</p>
      <p>資源就是<b>生產要素</b>，每一種都有各自的所得：</p>
      <ul>
        <li><b>土地</b>：自然資源，從農地到水與礦產。所得是<b>地租</b>。</li>
        <li><b>勞動</b>：人的體力與腦力。所得是<b>工資</b>。工人的技能與訓練是<b>人力資本</b>。</li>
        <li><b>資本</b>：為了生產其他財貨而製造的財貨：烤箱、機器、建築物。所得是<b>利息</b>。這裡的資本不是指錢；錢是用來購買資本的。</li>
        <li><b>企業家精神</b>：結合其他要素並承擔經營事業的風險。所得是<b>利潤</b>。</li>
      </ul>
      <p>圖中給這個假想的小鎮 ${M.RES.n} 單位的資源。每個單位不是在麵包店工作，就是在自行車工廠工作，不能兩邊同時：把一個單位移到自行車（紅色），麵包就會減少。無論怎麼分配，產出都達不到人們想要的（灰色）：${M.WANT.bread} 千條麵包與 ${M.WANT.bikes} 百輛自行車，而小鎮最多只能生產 ${M.MAXY} 與 ${M.MAXX}。</p>
      <p>大多數要素都稀少，但並非每種資源都是。麵包的食譜是<b>既有的知識</b>：麵包店使用它，並不會減少留給自行車工廠與其他人的部分。知識是<b>非敵對性</b>的，所以不必然稀少。藍色的那張紙同時放在兩家店裡。</p>
    `,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "資源的兩種用途分配",
  },
  {
    kicker: '1.2', title: "資源配置與經濟體制", sub: "生產什麼、如何生產、為誰生產",
    body: `
      <p class="lede">稀少的資源必須被配置。每個社會都要回答三個問題：生產<b>什麼</b>財貨與服務、<b>如何</b>生產，以及<b>誰</b>來消費。</p>
      <p>答案取決於它的<b>經濟體制</b>。每種體制都有自己的制度，以及協調誰用資源做什麼、誰得到產出的方式：</p>
      <ul>
        <li><b>計畫經濟</b>：政府擁有大部分資源，並透過中央計畫來決定。在蘇聯，由計畫機構 Gosplan 為工廠訂定產量目標。由計畫來協調。</li>
        <li><b>市場經濟</b>：由個人與廠商決定，有私有財產與自願交換。由價格來協調：價格上漲，告訴生產者多生產、告訴買家少使用。不需要任何人來規劃。</li>
        <li><b>混合經濟</b>：大部分事情由市場決定，政府提供一些財貨、制定規則並重分配所得。現實中的經濟都是混合的；差別在於混合的比例。</li>
      </ul>
      <p>圖中的每一條長條代表三個問題之一：由計畫回答時為灰色，由價格回答時為藍色。紅色標記從計畫經濟移向市場經濟。在混合經濟中，各長條不同：重分配所得的政府，替自己保留的「為誰生產」比「如何生產」更多。</p>
      <p>本課程接下來要研究市場如何回答這三個問題，以及市場回答得很糟的時候（第 6 單元）。</p>
    `,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: "計畫或價格",
  },
  {
    kicker: '1.3', title: "生產可能曲線", sub: "畫出機會成本",
    body: `
      <p class="lede">一個選擇的<b>機會成本</b>，是被放棄的次佳選項的價值。<b>生產可能曲線</b>（PPC）顯示兩種財貨之間的取捨。</p>
      <p>PPC 顯示在資源與技術固定、所有資源都被使用時，經濟體最多能生產的兩種財貨組合。小鎮每週的數字，以百輛自行車和千條麵包計：</p>
      ${ppcTable}
      <p>從 C 移到 D，多了 1 百輛自行車，並且損失 ${T[2].bread} − ${T[3].bread} = ${M.OC[2]} 千條麵包。這些麵包就是自行車的機會成本。從 D 回到 C，每千條麵包的成本是 1/${M.OC[2]} 百輛自行車，也就是 ${g(100 / M.OC[2])} 輛自行車。兩個機會成本互為倒數。</p>
      <p>圖中畫出每一步：藍色是多一百輛自行車；紅色是放棄的麵包。兩點之間的機會成本就是曲線的斜率（去掉負號）：縱軸的變動量除以橫軸每單位的變動量。</p>
      <p>機會成本不一定是金錢。選擇多一點某種財貨，就意味著另一種財貨變少，所以即使是免費的選擇也有成本。曲線上的點顯示<b>稀少性</b>：小鎮無法兩者都多要。</p>
    `,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: "每百輛自行車放棄的麵包",
  },
  {
    kicker: '1.3', title: "有效率與無效率", sub: "在曲線上、曲線內與曲線外",
    body: `
      <p class="lede">一個點相對於 PPC 的位置，說明經濟體運用資源的好壞。</p>
      <ul>
        <li><b>曲線上</b>：<b>生產效率</b>。所有資源都在使用，所以多生產一種財貨就必須少生產另一種。</li>
        <li><b>曲線內</b>：<b>無效率</b>。資源<b>未充分利用</b>：失業，或被用在表現最差的地方。在（${M.STOPS[0].bikes}, ${M.STOPS[0].bread}）處，小鎮可以多烤 ${M.STOPS[1].bread - M.STOPS[0].bread} 千條麵包，而不必放棄任何一輛自行車。在曲線內，多生產一種財貨沒有機會成本。</li>
        <li><b>曲線外</b>：以小鎮的資源與技術<b>無法達到</b>，例如（${M.STOPS[2].bikes}, ${M.STOPS[2].bread}）。有 ${M.STOPS[2].bikes} 百輛自行車時，它只能生產 ${M.bread(M.STOPS[2].bikes)} 千條麵包。成長（1.3）或貿易（1.4）可以把它帶到那裡。</li>
      </ul>
      <p>曲線上的點都具有生產效率，但並非同樣受到歡迎。能產生社會最重視的組合的那一點，是<b>配置效率</b>。光靠 PPC 無法說出是哪一點：那需要知道人們想要什麼，而這要由市場來揭露（第 2 單元）。</p>
      <p>失業率上升會使經濟體移到 PPC 之內；它不會使曲線移動。資源還在，只是閒置。</p>
    `,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "可達成與不可達成",
  },
  {
    kicker: '1.3', title: "曲線的形狀", sub: "固定、遞增或遞減的成本",
    body: `
      <p class="lede">PPC 的形狀顯示它的機會成本如何變化：固定、遞增或遞減。</p>
      <p>圖中畫出三個經濟體，每一個都能生產 ${M.MAXY} 千條麵包或 ${M.MAXX} 百輛自行車，並且一步一步走過每個點：</p>
      ${shapeTable}
      <ul>
        <li><b>固定的機會成本</b>：一條直線。每一百輛自行車的成本永遠是 ${M.SHAPES[0].oc[0]} 千條麵包，也就是直線的斜率。資源在兩種財貨上同樣擅長。比較利益的題目（1.4）使用直線的 PPC。</li>
        <li><b>遞增的機會成本</b>：向外凸，對原點而言是<i>凹</i>的，這是常見的情況。最先移去生產自行車的資源，是最擅長做自行車、最不擅長烤麵包的；最後移去的是烘焙大師，他們做不出幾輛自行車，卻讓很多麵包沒烤成。資源對兩種財貨<b>並不是同樣適合</b>。</li>
        <li><b>遞減的機會成本</b>：向內凹，對原點而言是<i>凸</i>的。每多生產一單位，成本比前一單位更低，例如多生產某種財貨會讓生產者更擅長它的時候。實務上很少見，但考試可能會畫出來。</li>
      </ul>
      <p>要判讀形狀，就從表格算出每一步的機會成本。如果每一步相等，PPC 是直線；如果逐步增加，就向外凸；如果逐步減少，就向內凹。</p>
    `,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: "直線、外凸、內凹",
  },
  {
    kicker: '1.3', title: "成長與收縮", sub: "移動曲線",
    body: `
      <p class="lede"><b>經濟成長</b>是 PPC 向外移動：經濟體能生產更多的兩種財貨。向內移動則是<b>收縮</b>。</p>
      <p>PPC 是在給定的生產要素與技術下畫出的，所以只有它們改變時才會使它移動：</p>
      <ul>
        <li><b>向外</b>：更多資源（更大的勞動力、更多資本、新的土地或礦產）、更多人力資本，或兩種財貨的生產力與技術提升。</li>
        <li><b>向外轉動</b>：只有一種財貨的技術進步。更快的車架焊接工讓自行車這一端向外移；麵包這一端不動，因為全部生產麵包的小鎮並不會多生產麵包。不過，小鎮現在可以兩者都多要：自行車需要的資源減少，留下更多資源給烘焙。</li>
        <li><b>向內轉動</b>：只打擊一種財貨的損失，例如洪水毀了農地，只有麵包這一端向內移。</li>
        <li><b>向內</b>：資源全面損失，原因是戰爭、災害或移民外流。</li>
      </ul>
      <p>不會使曲線移動的：失業（曲線內的一點），以及人們想要的東西改變（沿著曲線移動）。</p>
      <p>今天的選擇會移動明天的曲線。一個現在多生產<b>資本財</b>（機器、工具、建築物）、少生產<b>消費財</b>的經濟體，今天放棄了一些消費，但它的 PPC 以後會移得更遠。</p>
    `,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "外移、旋轉、內縮",
  },
  {
    kicker: '1.4', title: "絕對利益與比較利益", sub: "誰該生產什麼",
    body: `
      <p class="lede">當一個生產者用相同的資源能生產比另一個生產者更多的某種財貨時，它在該財貨上具有<b>絕對利益</b>。當它能以較低的機會成本生產該財貨時，它具有<b>比較利益</b>。</p>
      <p>兩個假想的國家，各有等量的資源，把全部資源投入單一種財貨（一張<b>產出</b>表）：</p>
      ${outTable}
      <p>Alta 在兩者都有絕對利益：玉米 ${TR.Alta.corn} 噸對 Bora 的 ${TR.Bora.corn} 噸，鋼鐵 ${TR.Alta.steel} 對 ${TR.Bora.steel}。這並不能決定誰該生產什麼。機會成本才能。Alta 為了 ${TR.Alta.corn} 玉米放棄 ${TR.Alta.steel} 鋼鐵，所以 1 噸玉米的成本是 ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)} 噸鋼鐵。給的是產出數字時，要用<i>另一種</i>財貨除以你要定價的那種財貨。</p>
      ${ocTable}
      <p>玉米在 Alta 比較便宜（${g(M.OCC.Alta)} 鋼鐵對 ${g(M.OCC.Bora)}）：Alta 在玉米上有比較利益。鋼鐵在 Bora 比較便宜（${g(M.OCS.Bora)} 玉米對 ${g(M.OCS.Alta)}）：Bora 在鋼鐵上有比較利益，儘管 Alta 生產的鋼鐵比較多。一個國家的兩個機會成本互為倒數，所以除非兩國的成本相等，否則每個國家都在其中一種財貨上有比較利益。</p>
      <p>如果表格給的是<b>投入</b>（生產一單位所需的小時或工人數），所需小時較少的就有絕對利益，而一種財貨的機會成本，是它自己的小時數除以另一種財貨的小時數。</p>
    `,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "絕對利益與比較利益",
  },
  {
    kicker: '1.4', title: "貿易利得", sub: "專業化、貿易,並消費到曲線之外",
    body: `
      <p class="lede">當每個生產者都專業化生產自己具有比較利益的財貨，並以介於兩者機會成本之間的條件進行貿易時，雙方都能消費超出自己 PPC 的量。</p>
      <p>沒有貿易時，每個國家消費自己生產的東西，也就是自己 PPC 上的一點：Alta（${TR.aut.Alta.join(', ')}）與 Bora（${TR.aut.Bora.join(', ')}），先寫玉米。合計：${TR.aut.Alta[0] + TR.aut.Bora[0]} 噸玉米與 ${TR.aut.Alta[1] + TR.aut.Bora[1]} 噸鋼鐵。</p>
      <p>現在 Alta 只生產玉米（${TR.Alta.corn}），Bora 只生產鋼鐵（${TR.Bora.steel}）：兩者的總量都變多了。Alta 運出 ${TR.sent} 噸玉米，換回 ${M.GOT} 噸鋼鐵，每噸玉米換 ${TR.terms} 鋼鐵。</p>
      ${gainTable}
      <p>雙方最後都落在自己的 PPC 之外。擁有 ${M.CONS.Alta[1]} 噸鋼鐵時，Alta 靠自己只能有 ${M.onPPC(TR.Alta, M.CONS.Alta[1])} 噸玉米，而不是 ${M.CONS.Alta[0]}。擁有 ${M.CONS.Bora[1]} 鋼鐵時，Bora 只能有 ${M.onPPC(TR.Bora, M.CONS.Bora[1])} 玉米，而不是 ${M.CONS.Bora[0]}。</p>
      <p><b>貿易條件</b>必須落在兩個機會成本之間，這裡是每噸玉米 ${g(M.OCC.Alta)} 與 ${g(M.OCC.Bora)} 噸鋼鐵之間。在 ${TR.terms} 時，Alta 用玉米換到的鋼鐵，比它自己為了生產那些鋼鐵所要放棄的 ${g(M.OCC.Alta)} 還多，而 Bora 付出的，比它為了種出那些玉米所要放棄的 ${g(M.OCC.Bora)} 還少。超出這個範圍，就會有一方寧可自己生產，交易便談不成。</p>
    `,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "雙方消費都超出各自的曲線",
  },
  {
    kicker: '1.5', title: "顯性成本與隱性成本", sub: "一個選擇的完整機會成本",
    body: `
      <p class="lede">一個選擇的經濟成本是它完整的機會成本：以金錢支付的<b>顯性</b>成本，加上放棄的東西所構成的<b>隱性</b>成本，即使沒有任何金錢易手。</p>
      <p>Sam 是一位假想的學生，正在決定要不要去演唱會。票價 $${G.ticket}，來回車資 $${G.travel}：顯性成本共 $${M.EXPLICIT}。要去的話，他還得請假不去上一個班，那個班的薪水是 $${G.shift}。這份薪水是隱性成本：他從未把它交出去，但還是放棄了。</p>
      <p>這場演唱會對他的價值是 $${G.worth}：這是他願意付出去看的最高金額。</p>
      <ul>
        <li>只算金錢：效益 $${G.worth} 對成本 $${M.EXPLICIT}，所以去。</li>
        <li>計算完整的機會成本：$${G.worth} 對 $${M.EXPLICIT} + $${G.shift} = $${M.ECON}，所以留下來工作。這才是理性的選擇。</li>
      </ul>
      <p>理性的決策者兩種成本都會計入。廠商的隱性成本包括業主為了經營它而放棄的薪水，以及業主自己的錢投到別處本來可以賺到的利息。</p>
      <p>在效益這一端，消費者的總效益以<b>效用</b>衡量，也就是消費所得到的滿足（1.6）。廠商的則是它的<b>總收益</b>。</p>
    `,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: "沒有人用現金支付的成本",
  },
  {
    kicker: '1.5', title: "總效益與總成本", sub: "最適選擇使淨效益最大",
    body: `
      <p class="lede">最好的選擇會使<b>總淨效益</b>，也就是總效益減總成本，盡可能地大。</p>
      <p>再看一次小鎮的清潔隊，以每月千美元計：</p>
      ${crewTable}
      <p>淨效益上升到 $${M.NB[M.QSTAR]} 千，在 ${M.QSTAR} 隊時達到，然後下降：在 ${M.QSTAR + 1} 隊時效益更大（${M.TB[M.QSTAR + 1]}），但成本增加得更多。${M.QSTAR} 隊是最適選擇。它不是總效益最大的選擇（那是 ${M.NC} 隊），也不是成本最低的選擇（那是不僱用）。</p>
      <p>圖中，藍色是總效益，紅色是總成本；黑色的桿是兩者之間的差距，右邊的長條是每個隊數下的這個差距。</p>
      <p>僱用可以一次一隊地進行，所以逐隊比較也會得到同樣的答案（1.6）。有些決策無法切成小增量：橋要嘛蓋，要嘛不蓋。這時就比較總量。一座對小鎮價值 $${M.BRIDGE.tb} 千、成本 $${M.BRIDGE.tc} 千的橋應該蓋：淨效益 $${M.BRIDGE.tb - M.BRIDGE.tc} 千。</p>
    `,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: "最大的差距",
  },
  {
    kicker: '1.6', title: "總效用與邊際效用", sub: "邊際效用遞減",
    body: `
      <p class="lede"><b>效用</b>是消費者從消費中得到的滿足。<b>總效用</b>（TU）來自所有單位；<b>邊際效用</b>（MU）是多消費一單位所增加的部分：MU = ΔTU ÷ ΔQ。</p>
      <p>Jo 是一位假想的消費者，正在吃玉米捲餅。效用以虛構的單位「效用單位」（utils）來計算：</p>
      ${tacoTable}
      <p>每個玉米捲餅帶來的都比前一個少：這就是<b>邊際效用遞減</b>。第一個是在飢餓時吃的，增加 ${M.MUX[0]} 個效用單位；第四個則是 ${M.MUX[3]}。幾乎所有人們消費的東西都是如此，這也是需求曲線向下傾斜的原因之一：買家對更多的量願意付得更少。</p>
      <p>只要 MU 是正的，總效用就會持續上升，只是每次上升得更慢，如圖中的階梯所示。它在 ${M.SATED} 個玉米捲餅時達到最高點 ${M.TUMAX}；第 ${M.SATED + 1} 個增加 ${M.MUX[M.SATED]}，而第 ${M.SATED + 2} 個則減少 ${-M.MUX[M.SATED + 1]}（紅色）。總效用在邊際效用降到零時最大。</p>
      <p>所以如果玉米捲餅是免費的，Jo 會吃到 ${M.SATED} 個才停。但它們不是免費的：每一個都要花錢，而這些錢本來可以買別的東西。接下來兩頁會替它們標上價格。</p>
    `,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: "每個玉米捲餅帶來的都比較少",
  },
  {
    kicker: '1.6', title: "花預算", sub: "每元的邊際效用",
    body: `
      <p class="lede">所得有限的消費者，把每一塊錢花在增加最多效用的地方，就能得到最大的效用：也就是花在<b>每元邊際效用</b>（MU ÷ P）最高的財貨上。</p>
      <p>消費者選擇理論假設消費者是理性的：在無法改變的限制，也就是所得與所面對的價格之下，他們的目標是使總效用盡可能地大。而且他們的邊際效用會遞減。</p>
      <p>Jo 有 $${M.INCOME}。玉米捲餅每個 $${M.PX}，冰沙每杯 $${M.PY}：</p>
      ${muTable}
      <p>只比較邊際效用會犯錯：第一杯冰沙給 ${M.MUY[0]} 個效用單位，但它的價格是玉米捲餅的兩倍。以每元計算，它給 ${M.MUPY[0]}。</p>
      <p>所以 Jo 一個單位一個單位地花，總是花在每元 MU 較高的那個：${buyList}。圖中畫出每一步；紅色長條是已花掉的預算。第 ${M.BUYS.length} 次購買之後，$${M.INCOME} 花完了，買了 ${B.x} 個玉米捲餅與 ${B.y} 杯冰沙。</p>
      <p>第一個玉米捲餅排在第二個買，雖然它的 ${M.MUX[0]} 個效用單位比第二杯冰沙的 ${M.MUY[1]} 少：以每元計，${M.MUPX[0]} 勝過 ${M.MUPY[1]}。</p>
    `,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: "每一塊錢花在增加最多的地方",
  },
  {
    kicker: '1.6', title: "效用最大化法則", sub: "各財貨的每元邊際效用相等",
    body: `
      <p class="lede">當所有所得都花完，而且最後一單位的每元邊際效用在每種財貨上都相同時，總效用最大：</p>
      <p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>，且 P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = 所得。</p>
      <p>Jo 最後買了 ${B.x} 個玉米捲餅與 ${B.y} 杯冰沙。最後一個玉米捲餅：${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}。最後一杯冰沙：${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}。兩者相等（圖中的黑線）。支出：${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}，全部花完。總效用：${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}。</p>
      <p>其他每一種剛好花 $${M.INCOME} 的方式，得到的都比較少。${M.ALT[0][0]} 個玉米捲餅與 ${M.ALT[0][1]} 杯冰沙得到 ${M.TU(...M.ALT[0])}；${M.ALT[1][0]} 個玉米捲餅與 ${M.ALT[1][1]} 杯冰沙得到 ${M.TU(...M.ALT[1])}。</p>
      <p>當比值不相等時，就把支出移向每元 MU 較高的財貨。在 ${M.ALT[1][0]} 個玉米捲餅與 ${M.ALT[1][1]} 杯冰沙時，最後一個玉米捲餅每元給 ${M.MUPX[M.ALT[1][0] - 1]}，最後一杯冰沙則是 ${M.MUPY[M.ALT[1][1] - 1]}。放棄那杯冰沙會損失 ${M.MUY[M.ALT[1][1] - 1]} 個效用單位，並釋出 $${M.PY}，足以多買兩個玉米捲餅，價值 ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}。多買玉米捲餅會降低它們的 MU；少買冰沙會提高冰沙的 MU，直到兩者相等。</p>
      <p>如果 MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>：多買 x、少買 y。這個法則也能導出需求法則：玉米捲餅的價格降低，會提高它們的每元 MU，所以 Jo 會買更多。</p>
    `,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: "最後幾塊錢，相等",
  },
  {
    kicker: '1.6', title: "邊際分析", sub: "邊際效益與邊際成本",
    body: `
      <p class="lede"><b>邊際分析</b>比較多做一點某件事所增加的效益與所增加的成本。當<b>邊際效益</b>（MB）大於<b>邊際成本</b>（MC）時就多做；MB 小於 MC 時就少做；兩者相等時就停止。</p>
      ${margTable}
      <p>第 1 隊增加 $${M.MB[0]} 千的效益，成本 $${M.MC[0]} 千：僱用。第 2、3 隊也能支付它們的成本。第 ${M.QSTAR + 1} 隊會增加 $${M.MB[M.QSTAR]} 千的效益，卻要 $${M.MC[M.QSTAR]} 千的成本：它使淨效益減少 $${M.MC[M.QSTAR] - M.MB[M.QSTAR]} 千。所以停在 ${M.QSTAR} 隊，與用總量得到的答案相同（1.5），那裡淨效益最大。</p>
      <p>對平滑的曲線而言，最適點剛好在 MB = MC 處。在表格中，就取每一個 MB 至少等於其 MC 的單位，並在第一個不符合的單位之前停止。</p>
      <p>每一步的 MB 是總效益的變動量，每一步的 MC 是總成本的變動量：${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}，${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}。當某樣東西在邊際上不花任何成本時，MC = 0，所以法則說要一直做到 MB = 0，也就是總效益最大處，就像 Jo 的免費玉米捲餅。</p>
      <p>理性的個人、廠商或政府，就是這樣決定要增加、減少或維持某項活動的。</p>
    `,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: "只要 MB 能支付 MC，就繼續僱用",
  },
  {
    kicker: '1.6', title: "沉沒成本", sub: "已經花掉的錢不會改變邊際",
    body: `
      <p class="lede">最適數量並不取決於<b>沉沒成本</b>，也就是已經支付、現在任何選擇都無法改變的固定成本，也不取決於過去的選擇已經決定的固定效益。</p>
      <p>假設小鎮已經為清潔隊買了一輛卡車，花了 $${M.FIXED} 千，而且拿不回這筆錢。表中每一個總成本都增加 $${M.FIXED} 千，每一個淨效益都減少同樣的金額：</p>
      ${tbl(['crews', ...M.NB.map((_, i) => i)], [["先前的淨效益", ...M.NB.map(sg)], ["買卡車之後", ...NBF.map(sg)]])}
      <p>最佳的清潔隊數量仍然是 ${M.QSTAR}。卡車不會替多一隊增加任何成本，所以沒有任何邊際成本改變，也沒有任何邊際效益改變。圖中的總成本線向上平移 $${M.FIXED} 千，與原本平行；長條全都下沉，而最高的那一條仍在 ${M.QSTAR}。</p>
      <p><b>沉沒成本謬誤</b>是讓已經花掉的錢左右決策：因為已經付了票錢，就把一部爛電影看完；或是廠商因為已經投入太多，就繼續把更多錢投入一個失敗的專案。無論如何票錢都已經沒了；只有接下來的事情才能改變。</p>
    `,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: "整條成本線上移",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: "固定的機會成本：每一百輛自行車的麵包成本都相同。一條直線。", increasing: "遞增的機會成本：每一百輛自行車的麵包成本比前一百輛更高。向外凸（對原點而言為凹）。", decreasing: "遞減的機會成本：每一百輛自行車的麵包成本比前一百輛更低。向內凹（對原點而言為凸）。" }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `${h} 千條麵包`]) }]);
export const PLATES = {
  mb: { text: "每個清潔隊的邊際效益：它為小鎮的總效益增加的部分。每增加一隊，增加的比前一隊少，因為最髒的街道最先被清掃。", facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v} 千`]) },
  mc: { text: "每個清潔隊的邊際成本：它為總成本增加的部分。每增加一隊，成本比前一隊更高。淡色的長條是不值得僱用的清潔隊。", facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v} 千`]) },
  stop: { text: "最適的清潔隊數量：僱用每一個邊際效益足以支付邊際成本的清潔隊，並在第一個不符合的之前停止。", facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}，MC ${M.MC[k - 1]}`], ["最適點的淨效益", `$${M.NB[M.QSTAR]} 千`]]; } },
  shops: { text: "小鎮資源的兩種用途。每個單位只能在其中一處工作：要多生產自行車，就得從麵包店拿走資源。", facts: s => [["在自行車工廠", `${Math.floor(rn(s))} of ${M.RES.n}`], ["在麵包店", `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: "生產要素：土地（方塊）、勞動（圓柱）、資本（立方體）與企業家精神（圓錐）。正在移動的那個是紅色。", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: "既有的知識，例如食譜或方法。在一個地方使用它，並不會在別處把它用完：它是非敵對性的，所以不必然稀少。", facts: () => [["使用者", "兩家店同時使用"], ["用完", 'never']] },
  outputs: { text: "資源生產出的東西：麵包店的資源生產麵包，自行車工廠的資源生產自行車。其中一種變多，另一種就變少。", facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `${x ? (M.bread(x)).toFixed(1) : M.MAXY} 千條麵包`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: "鎮民想要的東西。沒有任何一種資源分配方式能達到它：欲望超過資源。這就是稀少性。", facts: () => [["想要的麵包", `${M.WANT.bread}(最多可達 ${M.MAXY})`], ["想要的自行車", `${M.WANT.bikes}(最多可達 ${M.MAXX})`]] },
  plan: { text: "灰色：每個問題中由政府計畫回答的比例。", facts: () => [["協調者", "中央計畫"], ["資源的擁有者", "主要是政府"]] },
  prices: { text: "藍色：每個問題中由市場透過價格回答的比例。", facts: () => [["協調者", 'prices'], ["基礎是", "私有財產、自願交換"]] },
  spectrum: { text: "經濟體制，從計畫經濟（一切都有計畫）到市場經濟（一切交給價格）。現實中的經濟全都是混合的。", facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: "所顯示的經濟體：計畫、混合或市場。在混合經濟中，每個問題一部分由計畫回答，一部分由價格回答。", facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: "生產可能曲線：在所有資源都被使用、技術固定的情況下，小鎮在每個自行車數量下最多能烤出的麵包。", facts: () => M.TABLE.map(p => [p.name, `${p.bikes} 百輛自行車，${p.bread} 千條麵包`]) },
  steps: { text: "每一對點之間：多一百輛自行車（藍色），以及為此放棄的麵包（紅色），即機會成本。", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} 千條麵包`]) },
  walker: { text: "小鎮選擇的組合，沿著曲線移動。曲線上的每一點都具有生產效率。", facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `${M.bread(px(s)).toFixed(1)} 千條麵包`]] },
  effcurve: { text: "PPC，以及在曲線上或曲線內可達到的組合（陰影部分）。以現今的資源與技術，曲線外是無法達到的。", facts: () => [["全部是麵包", `${M.MAXY} 千條麵包`], ["全部是自行車", `${M.MAXX} hundred`]] },
  mover: { text: "一個生產點。曲線內：資源閒置或誤用。曲線上：具有生產效率。曲線外：目前無法達到。", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: "從曲線內的一點出發，閒置資源在不放棄任何自行車的情況下可以多生產的麵包。", facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ["可增加", `${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread} 千條麵包`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: "以現有資源與技術畫出的 PPC。", facts: () => [["全部是麵包", `${M.MAXY}`], ["全部是自行車", `${M.MAXX}`]] },
  ppc1: { text: "資源或技術改變後的 PPC。向外：成長。轉動：只有一種財貨改變。向內：收縮。", facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ["全部是自行車", (M.MAXX * c.kx).toFixed(1)], ["全部是麵包", (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `Alta 的直線 PPC：${TR.Alta.corn} 噸玉米或 ${TR.Alta.steel} 鋼鐵。它在兩者都有絕對利益，在玉米上有比較利益。`, facts: () => [["1 玉米的成本", `${g(M.OCC.Alta)} steel`], ["1 鋼鐵的成本", `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `Bora 的直線 PPC：${TR.Bora.corn} 噸玉米或 ${TR.Bora.steel} 鋼鐵。它的比較利益在鋼鐵。`, facts: () => [["1 玉米的成本", `${g(M.OCC.Bora)} steel`], ["1 鋼鐵的成本", `${g(M.OCS.Bora)} corn`]] },
  consume: { text: "各國的消費量。灰色：沒有貿易，在自己的 PPC 上。黑色：專業化並貿易之後，在 PPC 之外。", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ["Alta", `${t.Alta[0].toFixed(0)} 玉米、${t.Alta[1].toFixed(0)} 鋼鐵`], ["Bora", `${t.Bora[0].toFixed(0)} 玉米、${t.Bora[1].toFixed(0)} 鋼鐵`]]; } },
  crates: { text: `貿易：Alta 運出 ${TR.sent} 噸玉米；Bora 運回 ${M.GOT} 噸鋼鐵。`, facts: () => [['terms', `每玉米 ${TR.terms} 鋼鐵`], ["Alta 送出", `${TR.sent} corn`], ["Bora 送出", `${M.GOT} steel`]] },
  terms: { text: "兩國都接受的貿易條件：介於兩國玉米的機會成本之間。圓點是雙方同意的價格。", facts: () => [["Alta 的玉米成本", `${g(M.OCC.Alta)} steel`], ["Bora 的玉米成本", `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: "顯性成本：Sam 為了去而實際付出的錢。", facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ["顯性成本合計", `$${M.EXPLICIT}`]] },
  implicit: { text: "隱性成本：Sam 放棄的那個班次的薪水。沒有金錢易手，但它是機會成本的一部分。", facts: () => [["放棄的班次", `$${G.shift}`], ["經濟成本", `$${M.ECON}`]] },
  benefit: { text: "這場演唱會對 Sam 的價值：他願意付出去看的最高金額。", facts: () => [['benefit', `$${G.worth}`], ["對照顯性成本", `+$${G.worth - M.EXPLICIT}`], ["對照經濟成本", `−$${M.ECON - G.worth}`]] },
  tb: { text: "清潔隊對小鎮的總效益：持續上升，但越來越慢。", facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} 千`]) },
  tc: { text: "清潔隊的總成本：上升得越來越快。沉沒成本使整條線上移相同的量。", facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} 千`]) },
  tc0: { text: "買沉沒卡車之前的總成本。每一點都低了相同的量，所以每一步、每一個邊際成本都相同。", facts: () => [["沉沒成本", `$${M.FIXED} 千`]] },
  nb: { text: "每個清潔隊數量下的淨效益，即總效益減總成本。最高的長條就是最適選擇。", facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)} 千`]) },
  cursor: { text: "一個清潔隊數量，以及該處總效益與總成本之間的差距。", facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ["總效益", lin(M.TB, q).toFixed(0)], ["總成本", lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: "Jo 的總效用，一個玉米捲餅一個玉米捲餅地看：每個新方塊是該玉米捲餅的邊際效用，堆疊在之前所有方塊之上。", facts: s => { const k = eat(s); return [['tacos', `${k}`], ["總效用", `${M.TUX[k]}`]]; } },
  mu: { text: "每個玉米捲餅的邊際效用：下降，即邊際效用遞減。低於零時，多吃一個玉米捲餅會讓 Jo 的境況變差。", facts: s => { const k = eat(s); return [['taco', `${k}`], ["邊際效用", sg(M.MUX[k - 1])]]; } },
  tacos: { text: `每個 $${M.PX} 的玉米捲餅：各自的每元邊際效用。買下後變藍。`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `每杯 $${M.PY} 的冰沙：各自的每元邊際效用。買下後變藍。`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `Jo 的 $${M.INCOME}，花掉時逐漸變紅。`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `${b.x} 個玉米捲餅、${b.y} 杯冰沙` : "目前還沒有"]]; } },
  level: { text: "最近一次購買的每元邊際效用，橫跨兩種財貨繪出。最後它與最後一個玉米捲餅和最後一杯冰沙在同一高度相會。", facts: () => [["最後一個玉米捲餅", `每 $ ${M.MUPX[B.x - 1]}`], ["最後一杯冰沙", `每 $ ${M.MUPY[B.y - 1]}`], ["總效用", `${M.TU(B.x, B.y)}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 4 章", title: "囊泡運輸", sub: "外被、SNARE、高基氏體與胞吞作用",
    body: `
      <p class="lede">進入內質網的蛋白質不必再穿過任何一層膜。它們在小小的膜泡，也就是囊泡中移動；囊泡從一個區室出芽，再與下一個區室融合，同時帶著它們的內容物和它們的膜。</p>
      <p>細胞中有兩條路線。<b>分泌</b>（生物合成）路線向外：內質網、高基氏體，然後到溶酶體、分泌顆粒或細胞表面。<b>胞吞</b>路線向內：從細胞表面到內體和溶酶體。兩者依賴相同的步驟：出芽、停靠、融合。</p>
      <p>詹姆斯·羅斯曼（James Rothman）、蘭迪·謝克曼（Randy Schekman）和托馬斯·聚德霍夫（Thomas Südhof）因闡明這套機制，共同獲得 2013 年諾貝爾生理學或醫學獎。</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "出芽中的包被囊泡",
  },
  {
    kicker: '4.1', title: "包被囊泡", sub: "從膜上出芽",
    body: `
      <p class="lede">平坦的膜不會自己出芽。一層蛋白質<b>外被</b>在膜的細胞質基質面組裝，聚集正確的貨物，並把膜彎成一個芽。</p>
      <table class="data">
        <tr><th>外被</th><th>路線</th><th>由什麼招募</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>網格蛋白</b>是由三條重鏈和三條輕鏈組成的三腳狀三腳複合體（triskelion）；許多三腳複合體互相扣合成由六邊形和五邊形組成的籃狀結構。它並不接觸貨物：<b>銜接蛋白</b>同時與網格蛋白和貨物受體的尾部結合，所以是外被在選擇什麼可以進入。隨著芽加深，GTP 酶<b>發動蛋白</b>纏繞它的頸部並把它捏斷。不久之後，外被脫落，囊泡才能進行融合。</p>
      <p>囊泡很小。一個直徑 ${M.BUD.d} nm 的囊泡，其膜面積為</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>而在兩層小葉中，每個脂質約占 ${M.BUD.lipidArea} nm²，它大約含有 ${big(M.LIPIDS80 / 1000)},000 個脂質。</p>
      <p>外被的時機由小型 GTP 酶控制。Sar1（用於 COPII）和 Arf1（用於高基氏體上的 COPI 和網格蛋白）只在 GTP 形式時才與膜結合；它們一水解 GTP 就放開，外被隨之解體。</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "網格蛋白包被小窩被捏斷",
  },
  {
    kicker: '4.2', title: "停靠與融合", sub: "Rab、拴繫蛋白與 SNARE",
    body: `
      <p class="lede">囊泡必須與正確的膜融合，而不能與其他膜融合。這由兩個蛋白質家族來配對。</p>
      <p><b>Rab 蛋白</b>在人類中有 60 多種，是標記各區室的 GTP 酶：Rab5 標記早期內體，Rab7 標記晚期內體，Rab1 標記內質網到高基氏體的路線。囊泡上的 Rab-GTP 被正確目標上一個長長的<b>拴繫蛋白</b>捕獲，把囊泡拉過去。</p>
      <p><b>SNARE</b> 負責融合。囊泡上的 <b>v-SNARE</b>（突觸中為突觸小泡蛋白）與目標上的 <b>t-SNARE</b>（突觸融合蛋白和 SNAP-25）配對。它們的 ${M.SNARE.helices} 條螺旋，${M.SNARE.v} 條來自囊泡、${M.SNARE.t} 條來自目標，從尖端一直向膜的方向像拉鍊一樣扣合，釋放出的能量迫使兩層脂雙層合而為一。貨物傾入目標，囊泡的膜成為目標的一部分。</p>
      <p>之後，SNARE 以緊密的一束留在同一層膜中。<b>NSF</b> 是一種 ATP 酶，把它們拉開以便再次使用。</p>
      <table class="data">
        <tr><th>毒素</th><th>作用</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>這兩種毒素都是針對神經元 SNARE 的蛋白酶：它們使突觸囊泡無法融合，傳遞物質就永遠不會被釋放。肉毒桿菌毒素在極小劑量下，可用於醫療和美容上放鬆肌肉。</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: "囊泡停靠並融合",
  },
  {
    kicker: '4.3', title: "高基氏體", sub: "加工與分類",
    body: `
      <p class="lede">高基氏體是一疊扁平的扁囊，通常有四到六個。物質從內質網進入<b>順</b>面，並在<b>反</b>面離開，依其目的地分好類。</p>
      <p>貨物移動通過的方式，主要是<b>扁囊成熟</b>：由從內質網到達的囊泡形成新的順面扁囊，然後每個扁囊沿著堆疊向上移動並改變性質，同時 COPI 囊泡把它先前的酵素帶回後方較年輕的扁囊。貨物乘在扁囊中前進；酵素則因為被帶回去而留在原處。圖中顯示的就是這個過程。</p>
      <p>一路上，每個蛋白質在內質網中獲得的 N-連接寡糖會被改造：</p>
      <table class="data">
        <tr><th>位置</th><th>發生什麼事</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>有兩種標籤負責分類。可溶性內質網蛋白帶有 C 端的 <b>KDEL</b>；如果它們漏到高基氏體，KDEL 受體會與它們結合，COPI 囊泡再把它們帶回去。溶酶體酵素在順面高基氏體獲得<b>甘露糖 6-磷酸</b>；在反面高基氏體網絡中，M6P 受體與它們結合，並以網格蛋白包被囊泡送到內體，再從那裡送到溶酶體。在 <b>I 細胞病</b>中，加上磷酸的酵素缺乏：溶酶體酵素反而被分泌出去，未被消化的物質充滿溶酶體。</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: "成熟中的高基氏體堆疊",
  },
  {
    kicker: '4.4', title: "分泌", sub: "持續性與調節性胞吐",
    body: `
      <p class="lede">蛋白質沿兩條路徑，從反面高基氏體網絡前往細胞表面。</p>
      <p>在<b>持續性分泌</b>中，每個細胞都隨時進行，囊泡從反面高基氏體出芽，一到達就與細胞膜融合。它們送來新的膜脂質和蛋白質，並分泌膠原蛋白等細胞外基質的蛋白質。沒有其他分類訊號的蛋白質，預設就走這條路。</p>
      <p>在<b>調節性分泌</b>中，特化的細胞（內分泌細胞、外分泌細胞、神經元）把蛋白質包裝進<b>分泌顆粒</b>，貨物在其中濃縮成緻密的核心。顆粒在膜附近等待，直到一個訊號，通常是細胞質基質中 Ca²⁺ 從約 ${M.SEC.ca[0]} µM 升到約 ${M.SEC.ca[1]} µM，使它們融合。一個胰臟 β 細胞儲存約 ${big(M.SEC.granules)} 個胰島素顆粒；血糖上升會觸發 Ca²⁺ 訊號，使它們釋放。</p>
      <p>蛋白質在途中可以被切割。前胰島素原是一條多肽鏈，在顆粒中被切成胰島素的兩條鏈和 C 肽，C 肽會與胰島素一起被釋放；這就是為什麼 C 肽檢測可以測出病人自己的胰臟製造了多少胰島素。</p>
      <p>每一次融合都會把囊泡的膜加到細胞表面。大量分泌的細胞若不加限制就會無限膨脹，所以胞吞作用以相同的速率把膜取回。</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: "離開細胞的兩條路",
  },
  {
    kicker: '4.5', title: "胞吞作用與溶酶體", sub: "LDL 受體",
    body: `
      <p class="lede">細胞以<b>受體介導的胞吞作用</b>攝取特定的大分子：受體聚集在網格蛋白包被小窩中，小窩向內出芽，貨物被送到內體，而且常常再送到溶酶體。</p>
      <p>典型的例子是膽固醇。它在血液中由<b>低密度脂蛋白</b>（LDL）運送，這種顆粒直徑約 ${M.LDL.d} nm，每個攜帶約 ${big(M.LDL.esters)} 個膽固醇酯分子。在圖中：</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        <tr><td>1</td><td>LDL 與聚集在包被小窩中的 LDL 受體結合</td></tr>
        <tr><td>2</td><td>小窩向內出芽成為包被囊泡，並失去外被</td></tr>
        <tr><td>3</td><td>囊泡與<b>早期內體</b>融合，pH 約 ${M.PH.earlyEndo}</td></tr>
        <tr><td>4</td><td>酸使 LDL 脫離；受體出芽並回到細胞表面</td></tr>
        <tr><td>5</td><td>LDL 繼續前往溶酶體，其膽固醇酯在那裡被分解，釋放出游離膽固醇</td></tr>
      </table>
      <p>一個受體約每 ${M.LDL.recycleMin} 分鐘完成一次往返。邁克爾·布朗（Michael Brown）和約瑟夫·戈德斯坦（Joseph Goldstein）是透過研究<b>家族性高膽固醇血症</b>發現這條路徑的：受體缺失或無法聚集到包被小窩的病人，血液中會留存 LDL，並且很早就出現動脈粥狀硬化。他們因此獲得 1985 年諾貝爾生理學或醫學獎。</p>
      <p><b>溶酶體</b>含有約 ${M.HYDROLASES} 種酸性水解酶，在 pH ${M.PH.lyso} 附近作用最佳。V 型 ATP 酶把 H⁺ 泵入，使 [H⁺] 約為細胞質基質的 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)} 倍。如果溶酶體滲漏，其酵素在細胞質基質的中性 pH 下造成的傷害很小。</p>
      <p>胞吞作用十分活躍。巨噬細胞每分鐘約攝入其細胞膜的 ${M.MACRO.perMin}%，整個表面約在 ${f(M.WHOLE_MIN, 0)} 分鐘內全被攝入一遍，並且以同樣快的速度歸還。</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: "LDL 進入細胞",
  },
];

export const PLATES = {
  pm: { text: "細胞膜，網格蛋白包被小窩形成之處。", facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: "芽在逐漸變窄的頸部上加深，並以囊泡之姿被捏斷，帶著貨物受體（紅色）。", facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: "網格蛋白三腳複合體（藍色）在細胞質基質面組裝成籠狀，囊泡一旦自由便脫落。", facts: () => [['triskelion', "3 條重鏈 + 3 條輕鏈"], ['cage', "六邊形和五邊形"]] },
  dynamin: { text: "發動蛋白環繞頸部並利用 GTP 使它收縮，直到膜斷開。", facts: () => [['energy', 'GTP']] },
  target: { text: "目標膜，上有只與正確囊泡相配的 t-SNARE。", facts: () => [['t-SNAREs', "突觸融合蛋白、SNAP-25"]] },
  dockVesicle: { text: "運輸囊泡攜帶貨物（紅色），停靠並接著融合。", facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: "一條 v-SNARE 螺旋（紅色）和三條 t-SNARE 螺旋（藍色）扣合成一束，把兩層膜拉在一起。", facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ["被拆開者為", "NSF，使用 ATP"]] },
  rab: { text: "囊泡上的 Rab-GTP 被目標膜上的拴繫蛋白捕獲。", facts: () => [["人類的 Rab", "60 多種"]] },
  stack: { text: "每個扁囊在順面形成、向上移動、成熟，並以囊泡和顆粒的形式在反面離開。", facts: () => [['cisternae', "通常 4–6 個"]] },
  golgiCargo: { text: "分泌蛋白（紅色）在各自的扁囊中向上通過堆疊。", facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: "COPI 囊泡把高基氏體酵素帶回較年輕的扁囊，並把逃逸的內質網蛋白 (KDEL) 帶回內質網。", facts: () => [['coat', 'COPI'], ["內質網回收訊號", 'KDEL']] },
  erExit: { text: "COPII 囊泡離開內質網出口位點，並融合形成每一個新的順面扁囊。", facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: "細胞膜，每次融合就變大，每次胞吞就縮小。", facts: () => [['balance', "胞吐 = 胞吞"]] },
  constitutive: { text: "囊泡一到達就融合，不需要訊號。", facts: () => [['in', "每個細胞"]] },
  granules: { text: "緻密核心顆粒在膜下等待，Ca²⁺ 上升時一起融合。", facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ["β 細胞顆粒", `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: "觸發因素：Ca²⁺ 經由通道進入，使細胞質基質中的濃度瞬間升高約十倍。", facts: s => [["目前的 Ca²⁺", `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: "細胞膜，LDL 受體在此聚集於包被小窩中。", facts: () => [["小窩外被", "網格蛋白 + AP2 銜接蛋白"]] },
  ldl: { text: "LDL 顆粒（紅色）：由磷脂質、膽固醇和一個 apoB 蛋白構成的外殼，包著膽固醇酯組成的核心。", facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ["膽固醇酯", `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: "LDL 受體（藍色）隨囊泡進入，在內體的酸性環境中放開 LDL，並回到細胞表面。", facts: () => [["往返一趟", `≈ ${M.LDL.recycleMin} 分鐘`]] },
  endosome: { text: "早期內體是分類站：從受體上脫離的物質繼續前往溶酶體；受體則返回。", facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: "溶酶體由質子泵維持酸性，大分子在此被消化。", facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES} 種`], ["[H⁺] 與細胞質基質相比", `${big(M.H_RATIO)} ×`]] },
};

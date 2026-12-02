// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const H2O = "H<sub>2</sub>O";
const capRows = M.CAP.radii.map(r => [r, M.capHeight(r)]);
const tEnd = M.HEAT.tEnd, TwEnd = M.temp(M.HEAT.cWater, tEnd), TeEnd = M.temp(M.HEAT.cEthanol, tEnd);
const qHeat = M.HEAT.P * tEnd;                                   // J delivered to each liquid
const maltose = M.polymerMass(2), hexa = M.polymerMass(M.POLY.n);
const fatG = M.STORE / M.ENERGY.fat, carbG = M.STORE / M.ENERGY.carb;
const CH = M.CHARGAFF;
const HB = M.HELIX.seq;
const elRow = el => M.CLASSES.map(C => `<td>${C.els.includes(el) ? (el === 'P' && C.key === 'lipid' ? '✓*' : '✓') : ''}</td>`).join('');

export const PAGES = [
  {
    kicker: "第 1 章", title: "生命的化學", sub: "讓生命運作的分子",
    body: `
      <p class="lede">生物由少數幾種原子構成,排列成少數幾類大分子,而這一切都浸在水中。</p>
      <p>圖中是液態水。每個分子由一個氧(紅色)和兩個氫(白色)組成。藍色連線是<b>氫鍵</b>:一個分子的氫與另一個分子的氧之間的微弱吸引力。分子翻滾時,氫鍵不斷形成又斷裂。</p>
      <p>這些氫鍵解釋了為什麼水會彼此黏附、也會黏附在表面上,以及為什麼水不易隨溫度改變。</p>
      <p>本章先從水談起,接著是生命的元素,再來是把小分子接成大分子的反應。最後介紹生物大分子的四大類:<b>醣類</b>、<b>脂質</b>、<b>核酸</b>與<b>蛋白質</b>。在每一類中,各部分的排列順序與形狀,決定了分子的功能。</p>`,
    cam: { target: [ST.water, 0, 0], az: 14, el: 10, dist: 24 }, lit: null, look: {}, scene: 'water',
    fig: "液態水",
  },
  {
    kicker: '1.1', title: "水是極性分子", sub: "並以氫鍵相互連結",
    body: `
      <p class="lede">氧對共用電子的吸引力比氫強。這種不均等的共用使水成為極性分子,而極性造就了氫鍵。</p>
      <p>水中每個 O–H 鍵都是<b>共價鍵</b>:兩個原子共用一對電子。氧的<b>電負度</b>較大(鮑林標度為 ${M.EN.O},氫為 ${M.EN.H}),所以共用電子多半靠近氧。這個鍵是<b>極性共價鍵</b>。</p>
      <p>結果是氧帶<b>部分負電荷</b>(δ−),每個氫帶<b>部分正電荷</b>(δ+)。分子呈彎曲形,夾角為 ${M.WATER.HOH}°,電荷無法互相抵消,因此水是<b>極性分子</b>。</p>
      <p><b>氫鍵</b>是 δ+ 的氫與另一個分子(或同一個大分子的另一部分)中 δ− 的原子(氧或氮)之間的吸引力。它比共價鍵弱得多。每個水分子最多可與四個鄰近分子形成氫鍵;在液態中,氫鍵只維持不到一奈秒,隨即重新形成。</p>
      <table class="data">
        <tr><th></th>${M.HYDRIDES.map(h => `<td>${h.f}</td>`).join('')}</tr>
        <tr><th>莫耳質量 (g/mol)</th>${M.HYDRIDES.map(h => `<td>${h.M}</td>`).join('')}</tr>
        <tr><th>沸點 (°C)</th>${M.HYDRIDES.map(h => `<td>${f1(h.bp)}</td>`).join('')}</tr>
      </table>
      <p>分子大小相近,沸點卻相差很大。水的沸點比甲烷高 ${f1(M.HYDRIDES[0].bp - M.HYDRIDES[3].bp)} °C,因為沸騰時必須破壞水的氫鍵。氫鍵也把 DNA 的兩條股鏈連在一起,並幫助蛋白質摺疊。</p>`,
    cam: { target: [ST.water, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'hbonds', look: {}, scene: 'water',
    fig: "氫鍵的形成與斷裂",
  },
  {
    kicker: '1.1', title: "內聚力與附著力", sub: "水拉著水,也拉著表面",
    body: `
      <p class="lede">相鄰水分子之間的氫鍵,使水具有內聚力、附著力和表面張力。</p>
      <p><b>內聚力</b>是水黏附水:氫鍵把分子結合在一起。<b>附著力</b>是水黏附在其他極性或帶電的表面上,例如玻璃或植物細胞壁。<b>表面張力</b>是表面上的內聚力:最上層的分子被向內、向側面拉,使表面像一層拉緊的薄膜,能撐住水黽。</p>
      <p>圖中有三支玻璃管立在水中。附著力把水沿玻璃往上拉,使水面彎曲(<b>彎月面</b>);內聚力則把其餘的水柱拉著跟上。管子越細,每克水接觸的管壁就越多,水爬得越高:</p>
      <table class="data">
        <tr><th>管半徑 (mm)</th>${capRows.map(([r]) => `<td>${r}</td>`).join('')}</tr>
        <tr><th>上升高度 (mm)</th>${capRows.map(([, h]) => `<td>${f1(h)}</td>`).join('')}</tr>
      </table>
      <p>半徑減半,高度加倍。這種上升現象稱為<b>毛細作用</b>。</p>
      <p><b>在植物中。</b>水從葉片蒸發,木質部中的水柱隨之被往上拉。水柱靠內聚力連在一起,又靠附著力黏在木質部管壁上,所以樹不需要幫浦,就能把水送到數十公尺高。</p>`,
    cam: { target: [ST.cap, 0.5, 0], az: 10, el: 8, dist: 27 }, lit: 'columns', look: {}, scene: 'cap',
    fig: "三支管中的毛細上升",
  },
  {
    kicker: '1.1', title: "水能儲存熱", sub: "高比熱、高汽化熱",
    body: `
      <p class="lede">熱必須先打斷氫鍵,才能讓水分子加速運動。所以水升溫緩慢,而且蒸發時會帶走大量的熱。</p>
      <p><b>比熱</b>是使 1 g 物質升高 1 °C 所需的能量。水的比熱為 ${M.HEAT.cWater} J/(g·°C),在液體中算很高。圖中,功率相同的 ${M.HEAT.P} W 加熱器分別對 ${M.HEAT.m} g 的水和 ${M.HEAT.m} g 的乙醇加熱 ${tEnd} s,起始溫度皆為 ${M.HEAT.T0} °C:</p>
      <table class="data">
        <tr><th></th><th>比熱 (J/(g·°C))</th><th>${tEnd} s 後 (°C)</th></tr>
        <tr><td>水</td><td>${M.HEAT.cWater}</td><td>${f1(TwEnd)}</td></tr>
        <tr><td>乙醇</td><td>${M.HEAT.cEthanol}</td><td>${f1(TeEnd)}</td></tr>
      </table>
      <p><b>例題詳解。</b>每種液體獲得 ${M.HEAT.P} W × ${tEnd} s = ${qHeat} J 的熱。對水而言,Δ<i>T</i> = <i>q</i>/(<i>mc</i>) = ${qHeat}/(${M.HEAT.m} × ${M.HEAT.cWater}) = ${f1(TwEnd - M.HEAT.T0)} °C。同樣的熱使乙醇升溫 ${f1(TeEnd - M.HEAT.T0)} °C。</p>
      <p>高比熱讓生物體、湖泊或海岸在周圍空氣溫度起伏時,仍能維持穩定的溫度,這是維持<b>恆定性</b>的一部分。</p>
      <p><b>汽化熱</b>是使 1 g 液體蒸發所需的能量。水在體溫下的汽化熱為 ${M.VAP.water37} kJ/g(乙醇為 ${M.VAP.ethanol} kJ/g)。逸出的分子會把這些熱帶走,這就是<b>蒸發冷卻</b>。若一位 ${M.BODY.mass} kg 的人蒸發 ${M.BODY.sweat} g 的汗水,會帶走 ${M.BODY.sweat} × ${M.VAP.water37} = ${Math.round(M.sweatHeat)} kJ,足以讓身體降溫約 ${f1(M.sweatCool)} °C。</p>`,
    cam: { target: [ST.heat - 0.2, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'heatWater', look: {}, scene: 'heat',
    fig: "相同的熱,兩種液體",
  },
  {
    kicker: '1.2', title: "生命的元素", sub: "從環境取得的原子,組成新的分子",
    body: `
      <p class="lede">生物體以攝取的原子合成自己的分子。碳、氫、氧構成大多數生物分子的絕大部分;氮、磷、硫則只出現在某些類別中。</p>
      <table class="data">
        <tr><th></th>${M.CLASSES.map(C => `<th>${C.name.toLowerCase()}</th>`).join('')}</tr>
        ${M.ELEMS.map(el => `<tr><td>${el}</td>${elRow(el)}</tr>`).join('')}
      </table>
      <p>* 磷存在於<b>磷脂質</b>,也就是細胞膜的脂質(其頭部通常也含氮);脂肪和類固醇只含 C、H、O。</p>
      <ul>
        <li><b>氮</b>存在於蛋白質(每個胺基酸都有胺基)和核酸(每個鹼基都有)。</li>
        <li><b>磷</b>存在於核酸(每個核苷酸的磷酸基)和磷脂質。蛋白質和醣類不含磷。</li>
        <li><b>硫</b>存在於蛋白質(兩種胺基酸的 R 基),核酸則不含硫。</li>
      </ul>
      <p>這個差異可以當作工具。放射性硫示蹤劑會標記細胞的蛋白質,不會標記 DNA;放射性磷則會標記 DNA 和 RNA,不會標記蛋白質。</p>
      <p>這些原子來自環境:植物從 CO<sub>2</sub> 取得碳,從水取得氫和氧,從土壤中的離子取得氮、磷和硫。動物則從食物中攝取。以質量計,人體是 ${M.BODY_PCT.slice(0, 4).map(([e, p]) => `${p}% ${e}`).join(', ')}。</p>`,
    cam: { target: [ST.elem, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'build', look: {}, scene: 'elem',
    fig: "各類生物分子的元素",
  },
  {
    kicker: '1.3', title: "聚合物的合成與分解", sub: "脫水合成與水解",
    body: `
      <p class="lede">大型生物分子是<b>聚合物</b>:由小型次單元,即<b>單體</b>,以共價鍵連成的長鏈。每個鍵的形成都要移除一個水分子,而鍵的斷裂則要加入一個水分子。</p>
      <p><b>脫水合成。</b>從一個單體移除羥基(–OH),從另一個單體移除氫。兩個單體以共價鍵相連,OH 與 H 一起離開,形成一個${H2O}。以這種方式連接許多單體,稱為<b>聚合反應</b>。</p>
      <p><b>水解</b>(「水分解」)則是相反的過程。水加到兩個單體之間的鍵上:H 接到一個單體,OH 接到另一個,共價鍵因而斷裂。消化就是水解。</p>
      <p>圖中把同一段影片正向播放(脫去水)與倒著播放(加入水)。由 <i>n</i> 個單體組成的鏈有 <i>n</i> − 1 個鍵,所以形成時釋出 <i>n</i> − 1 個水分子,分解時要吸收 <i>n</i> − 1 個。</p>
      <p><b>例題詳解。</b>葡萄糖的莫耳質量為 ${M.MASS.glucose} g/mol;水為 ${M.MASS.water}。兩個葡萄糖相連:2 × ${M.MASS.glucose} − ${M.MASS.water} = ${f2(maltose)} g/mol。圖中由 ${M.POLY.n} 個組成的鏈:${M.POLY.n} × ${M.MASS.glucose} − ${M.POLY.n - 1} × ${M.MASS.water} = ${f2(hexa)} g/mol。</p>
      <p>細胞利用酵素加速這兩種反應。合成聚合物需要能量;水解則釋出能量。</p>`,
    cam: { target: [ST.poly, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'released', look: {}, scene: 'poly',
    fig: "脫去水,加入水",
  },
  {
    kicker: '1.4', title: "醣類", sub: "單醣與多醣長鏈",
    body: `
      <p class="lede"><b>單醣</b>是葡萄糖、果糖等簡單的糖,為醣類的單體。共價鍵把它們連成<b>多醣</b>,也就是可能呈直鏈或分支的複雜醣類。</p>
      <p>兩個單醣組成<b>雙醣</b>(蔗糖、乳糖、麥芽糖);數百到數千個單醣則組成多醣。醣類只由 C、H、O 組成。</p>
      <p>形狀決定功能:</p>
      <table class="data">
        <tr><th>多醣</th><th>形狀</th><th>功用</th></tr>
        <tr><td>纖維素</td><td>直鏈</td><td>植物細胞壁:長鏈並排,以氫鍵相連成堅韌的纖維</td></tr>
        <tr><td>澱粉</td><td>直鏈與分支</td><td>植物的能量儲存</td></tr>
        <tr><td>肝醣</td><td>高度分支</td><td>動物的能量儲存(肝臟、肌肉)</td></tr>
        <tr><td>幾丁質</td><td>直鏈</td><td>真菌細胞壁、昆蟲外骨骼</td></tr>
      </table>
      <p>圖中兩條鏈在每一步,每個延長的末端都加上一個糖。直鏈只有一個末端。分支鏈的每個分支都有一個末端,所以在相同時間內增加的糖多得多,酵素移除糖的速度也一樣快。這就是高度分支的肝醣成為動物急需能量時所動用的儲存形式的原因。</p>
      <p>單體連接方式的細微改變,就會使分子不同:人類能消化澱粉,但沒有任何人體酵素能水解纖維素。</p>`,
    cam: { target: [ST.carb - 0.1, -0.3, 0], az: 0, el: 5, dist: 29 }, lit: 'branched', look: {}, scene: 'carb',
    fig: "一個末端,或許多末端",
  },
  {
    kicker: '1.5', title: "飽和脂肪與不飽和脂肪", sub: "尾部的彎折如何使脂肪熔化",
    body: `
      <p class="lede"><b>脂質</b>大多是非極性的<b>疏水性</b>分子:不與水互溶。脂質的功能取決於各部分如何組合。</p>
      <p>許多脂質由<b>脂肪酸</b>構成:一端帶有羧基的長烴鏈。脂肪(<b>三酸甘油酯</b>)是三個脂肪酸經脫水合成與甘油相連而成。</p>
      <p><b>飽和</b>脂肪酸的碳與碳之間只有單鍵:它盡可能結合最多的氫,鏈是直的。<b>不飽和</b>脂肪酸至少有一個碳–碳雙鍵,使鏈出現彎折。雙鍵越多,不飽和程度越高。</p>
      <p>直鏈能緊密堆疊,並沿整條鏈互相吸引,所以飽和脂肪在室溫下是固態(奶油、豬油)。彎折的鏈無法緊密堆疊,所以不飽和脂肪是液態(橄欖油)。四種含 18 個碳的脂肪酸:</p>
      <table class="data">
        <tr><th>脂肪酸</th><th>C=C 鍵</th><th>熔點 (°C)</th></tr>
        ${M.FATTY.map(F => `<tr><td>${F.name}</td><td>${F.db}</td><td>${f1(F.mp)}</td></tr>`).join('')}
      </table>
      <p>脂質越不飽和,在同一溫度下就越呈液態。富含不飽和尾部的細胞膜在低溫下仍能保持流動。</p>`,
    cam: { target: [ST.fat + 1.2, 0.5, 0], az: 0, el: 5, dist: 34 }, lit: 'double', look: {}, scene: 'fat',
    fig: "直的尾部能緊密堆疊;彎折的尾部不能",
  },
  {
    kicker: '1.5', title: "脂質的功能", sub: "儲存能量、傳遞訊號、構成細胞膜",
    body: `
      <p class="lede">脂肪、類固醇和磷脂質都是脂質,各自有不同的功用。</p>
      <p><b>脂肪</b>儲存能量並支持細胞功能;在哺乳動物的皮下,脂肪也有隔熱作用。每克脂肪約產生 ${M.ENERGY.fat} kJ,是每克醣類 ${M.ENERGY.carb} kJ 的兩倍以上。要儲存 ${M.STORE} kJ,需要 ${Math.round(fatG)} g 的脂肪,但需要 ${Math.round(carbG)} g 的醣類。</p>
      <p><b>類固醇</b>是由四個稠合碳環構成的脂質。許多類固醇是荷爾蒙(睪固酮、雌激素、皮質醇),調節生長發育、能量代謝和恆定性。</p>
      <p><b>膽固醇</b>是一種類固醇,位於動物細胞膜的尾部之間(圖中藍色部分),使細胞膜結構穩定。</p>
      <p><b>磷脂質</b>有兩條脂肪酸尾部和一個帶磷酸基的頭部。頭部是極性的<b>親水性</b>;尾部是非極性的疏水性。兩端性質兼具的分子稱為<b>兩性分子</b>。</p>
      <p>在水中,磷脂質會聚集成<b>脂雙層</b>:兩層膜,頭部朝向兩側的水,尾部藏在中間。每個細胞的細胞膜及其胞器的膜,都是這樣的雙層結構。小型非極性分子可以穿過其內部;離子和大型極性分子則不能。</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 8, el: 6, dist: 31 }, lit: 'heads', look: {}, scene: 'bilayer',
    fig: "磷脂雙層",
  },
  {
    kicker: '1.6', title: "核酸", sub: "由核苷酸組成的一條股鏈,兩端不相同",
    body: `
      <p class="lede">DNA 和 RNA 以一串稱為<b>核苷酸</b>的單體序列來儲存生物資訊。</p>
      <p>每個核苷酸都有三個部分:</p>
      <ul>
        <li>一個五碳<b>糖</b>:DNA 中是<b>去氧核糖</b>,RNA 中是<b>核糖</b>;</li>
        <li>一個<b>磷酸</b>基;</li>
        <li>一個<b>含氮鹼基</b>:DNA 中有腺嘌呤 (A)、鳥糞嘌呤 (G)、胞嘧啶 (C) 和胸腺嘧啶 (T),RNA 中則是尿嘧啶 (U) 取代胸腺嘧啶。</li>
      </ul>
      <p>共價鍵把一個核苷酸的磷酸與下一個核苷酸的糖連起來,形成<b>糖–磷酸骨架</b>,鹼基則向外伸出。鹼基沿著骨架的排列順序,就是遺傳資訊。</p>
      <p>股鏈是有方向的。糖上的碳原子有編號,兩端並不相同:<b>5′ 端</b>(讀作「五撇」)在糖的 5′ 碳上有一個游離的磷酸;<b>3′ 端</b>在糖的 3′ 碳上有一個游離的羥基。</p>
      <p>合成核酸時,每個新的核苷酸都接在延長中股鏈的 <b>3′ 端</b>,如圖所示。因此股鏈總是朝 5′ → 3′ 方向延長,序列也依此方向書寫:5′-${M.STRAND.seq}-3′。</p>`,
    cam: { target: [ST.strand - 0.4, 0, 0], az: 10, el: 5, dist: 26 }, lit: 'incoming', look: {}, scene: 'strand',
    fig: "股鏈從 3′ 端延長",
  },
  {
    kicker: '1.6', title: "雙螺旋", sub: "反向平行的股鏈,配對的鹼基",
    body: `
      <p class="lede">DNA 是兩條纏繞成<b>雙螺旋</b>的股鏈,方向相反,並以鹼基之間的氫鍵相連。</p>
      <p>這兩條股鏈是<b>反向平行</b>的:一條沿螺旋向上為 5′ → 3′,另一條向下為 5′ → 3′。糖–磷酸骨架在外側,鹼基在中間配對。</p>
      <p>配對有專一性。<b>腺嘌呤與胸腺嘧啶配對</b>(A–T),以兩個氫鍵相連;<b>鳥糞嘌呤與胞嘧啶配對</b>(G–C),以三個氫鍵相連。因此每條股鏈都決定了另一條的序列:它們互為<b>互補</b>。在 RNA 中,腺嘌呤與尿嘧啶配對(A–U)。</p>
      <p>因為 A 總是與 T 配對、G 總是與 C 配對,雙股 DNA 中 A 與 T 的量相等,G 與 C 的量也相等。Chargaff 測量了人類 DNA:</p>
      <table class="data">
        <tr><th>鹼基</th><td>A</td><td>T</td><td>G</td><td>C</td></tr>
        <tr><th>莫耳百分比</th><td>${CH.A}</td><td>${CH.T}</td><td>${CH.G}</td><td>${CH.C}</td></tr>
      </table>
      <p><b>範例。</b>若一份 DNA 樣本中 A 佔 30%,則 T 也佔 30%;其餘 40% 是 G 和 C,各佔一半,即各 20%。</p>
      <p>圖中的 ${HB.length} 個鹼基對,${HB},其中 G–C 佔 ${f1(M.gcPercent(HB))}%,由 ${M.hbTotal(HB)} 個氫鍵相連。G–C 對越多,氫鍵就越多,分開兩條股鏈所需的溫度也越高。</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>糖</td><td>去氧核糖</td><td>核糖</td></tr>
        <tr><td>鹼基</td><td>A、T、G、C</td><td>A、U、G、C</td></tr>
        <tr><td>股鏈</td><td>通常為兩條</td><td>通常為一條</td></tr>
      </table>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 23 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "雙螺旋",
  },
  {
    kicker: '1.7', title: "蛋白質:胺基酸長鏈", sub: "肽鍵與 R 基",
    body: `
      <p class="lede">蛋白質是由一條或多條<b>胺基酸</b>長鏈組成,胺基酸之間以共價的<b>肽鍵</b>相連。一條鏈稱為<b>多肽</b>。</p>
      <p>每個胺基酸都有一個中心碳,連接四個基團:一個氫、一個<b>胺基</b>(–NH<sub>2</sub>)、一個<b>羧基</b>(–COOH),以及一個可變的 <b>R 基</b>(側鏈)。二十種胺基酸的差別只在 R 基。</p>
      <p>肽鍵是由一個胺基酸的羧基與下一個胺基酸的胺基經脫水合成而形成,同時釋出一個${H2O}。這條鏈有一個 <b>N 端</b>(游離的胺基)和一個 <b>C 端</b>(游離的羧基),並在 C 端延長,如圖所示。</p>
      <p>依化學性質,R 基可分為三類:</p>
      <table class="data">
        <tr><th>R 基</th><th>在水中的表現</th></tr>
        <tr><td>非極性(灰色)</td><td>疏水性:聚集而遠離水</td></tr>
        <tr><td>極性(藍色)</td><td>親水性:與水形成氫鍵</td></tr>
        <tr><td>帶電、離子性(紅色)</td><td>親水性:吸引相反電荷</td></tr>
      </table>
      <p>R 基之間如何交互作用,決定了蛋白質各區域的形狀,也就決定了它的功能。</p>
      <p><b>範例。</b>一條有 300 個胺基酸的多肽有 299 個肽鍵;若殘基平均約 ${M.RESIDUE.avg} 道爾頓,則其質量約為 300 × ${M.RESIDUE.avg} = ${300 * M.RESIDUE.avg / 1000} kDa。</p>`,
    cam: { target: [ST.peptide + 0.4, -0.2, 0], az: 0, el: 5, dist: 31 }, lit: 'rgroups', look: {}, scene: 'peptide',
    fig: "多肽鏈的延長",
  },
  {
    kicker: '1.7', title: "蛋白質結構的四個層級", sub: "一級、二級、三級、四級",
    body: `
      <p class="lede">胺基酸的序列決定鏈如何摺疊,而摺疊後的形狀決定蛋白質的功能。</p>
      <p><b>一級結構</b>是胺基酸的序列,由肽鍵維繫。它決定了上面所有的層級。</p>
      <p><b>二級結構</b>是局部的摺疊,由<b>骨架</b>原子(而非 R 基)之間的氫鍵維繫:有稱為 <b>α 螺旋</b>的螺旋圈,以及摺疊的 <b>β 摺板</b>。</p>
      <p><b>三級結構</b>是整條鏈的三維形狀,由 R 基之間的交互作用維繫:氫鍵、<b>疏水作用</b>(非極性 R 基聚集在內部,遠離水)、帶電 R 基之間的離子鍵,以及兩個半胱胺酸之間的共價<b>雙硫鍵</b>(圖中的紅色)。</p>
      <p><b>四級結構</b>是一個蛋白質中兩條或多條多肽的排列方式。血紅素有四條:兩條各有 ${M.HEMOGLOBIN.alpha} 個胺基酸的 α 鏈,以及兩條各有 ${M.HEMOGLOBIN.beta} 個的 β 鏈。</p>
      <p>四個層級共同賦予蛋白質功能。高溫、極端 pH 或某些化學物質會破壞較高層級的弱鍵,使蛋白質展開而失去功能:這稱為<b>變性</b>。一級結構的肽鍵則會保留。</p>
      <p>改變一個胺基酸,摺疊方式就可能改變。在鐮刀型細胞的血紅素中,一個帶電的 R 基被非極性的 R 基取代,蛋白質因此會黏在相鄰的分子上。</p>`,
    cam: { target: [ST.fold, 0.2, 0], az: 12, el: 8, dist: 30 }, lit: 'chainA', look: {}, scene: 'fold',
    fig: "蛋白質摺疊,然後變性",
  },
];

const W = M.WATER;
export const PLATES = {
  waters: { text: "液態水:分子不斷擠動翻滾,每一刻都與部分鄰近分子以氫鍵相連。", facts: () => [["O–O 間距", `約 ${W.OO} Å`], ["每個分子的氫鍵數", "最多 4"]] },
  water: { text: "一個水分子。兩個極性共價 O–H 鍵,夾角為 104.5°。氧把共用電子拉向自己,因此帶部分負電荷,每個氫則帶部分正電荷。", facts: () => [["O–H 鍵", `${W.OH} Å`], ["H–O–H 夾角", `${W.HOH}°`], ["O、H 的電負度", `${M.EN.O}, ${M.EN.H}`]] },
  hbonds: { text: "氫鍵:每個氫鍵把一個分子的 δ+ 氫與另一個分子的 δ− 氧連起來。氫鍵微弱而短暫,但數量極多,合起來就把液態水維繫在一起。", facts: () => [["目前顯示中", `${LIVE.hb}`], ["當 H···O 小於此值時繪出", `${W.hbMax} Å`]] },
  dish: { text: "水槽。每支管中的水都與它相連。", facts: () => [] },
  tubes: { text: "玻璃是極性的,所以水會附著在上面。管子越細,管內每克水接觸的玻璃就越多。", facts: () => M.CAP.radii.map(r => [`半徑 ${r} mm`, `上升 ${f1(M.capHeight(r))} mm`]) },
  columns: { text: "附著力把邊緣的水沿玻璃往上拉;內聚力再把水柱其餘部分跟著拉上去,直到水柱的重量與拉力平衡。", facts: s => M.CAP.radii.map(r => [`r = ${r} mm`, `${f1(M.capHeight(r) * M.capRise(s.c))} mm`]) },
  heatWater: { text: "水:4.18 焦耳的熱能使一公克升高 1 °C。大部分的熱用來破壞氫鍵,而不是加快分子運動,所以溫度上升得很慢。", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ["輸入的熱", `${Math.round(M.HEAT.P * t)} J`], ['temperature', `${f1(M.temp(M.HEAT.cWater, t))} °C`]]; } },
  heatEthanol: { text: "乙醇:每個分子的氫鍵較少,比熱較低。同樣的熱能使它升溫約 1.7 倍。", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['temperature', `${f1(M.temp(M.HEAT.cEthanol, t))} °C`]]; } },
  tiles: { text: "構成生物大部分質量的六種元素。每種都來自環境:碳來自 CO₂,氮、磷和硫來自土壤或水中的離子,或來自食物。", facts: () => M.BODY_PCT.map(([e, p]) => [`${e},佔體重的 %`, `${p}`]) },
  build: { text: "每一類大分子使用各自的一組元素。注意哪些方塊送出原子:只有核酸和磷脂質含 P,只有蛋白質含 S。", facts: s => { const C = M.CLASSES[M.elemClass(s.c)]; return [["目前正在合成", C.name.toLowerCase()], ['elements', C.els.join(', ') + (C.note ? ` (${C.note})` : '')]]; } },
  monomers: { text: "單體:組成聚合物的次單元。這裡每個單體一端有 –OH,另一端的氧上有 –H。", facts: s => [["鏈中", `${M.polyJoined(s.c) + 1}`]] },
  released: { text: "水。脫水合成從一個單體取走 OH,從下一個單體取走 H:每形成一個鍵就產生一個水。水解則是每斷開一個鍵就消耗一個水。", facts: s => [['reaction', M.polyBuilding(s.c) ? "脫水合成" : 'hydrolysis'], ['bonds', `${M.polyJoined(s.c)}`], ["目前已釋出的水", `${M.polyJoined(s.c)}`]] },
  links: { text: "單體之間的共價鍵,每個都經由一個氧連接。脫去水而形成,加入水而斷開。", facts: s => [['bonds', `${M.polyJoined(s.c)}`]] },
  linear: { text: "線狀多醣,例如纖維素。只有一個延長的末端:每一步加入一個糖。", facts: () => [['sugars', `${LIVE.lin}`], ['ends', '1']] },
  branched: { text: "分支多醣,例如肝醣。每個分支都有末端,而每個末端都能立即增加或減少一個糖。", facts: () => [['sugars', `${LIVE.br}`], ['ends', `${LIVE.ends}`]] },
  saturated: { text: "飽和脂肪酸:只有單鍵,鏈是直的。它們能緊密堆疊,所以由它們組成的脂肪在室溫下是固態。", facts: () => [["C=C 鍵", '0'], ["硬脂酸的熔點", `${M.FATTY[0].mp} °C`]] },
  unsaturated: { text: "不飽和脂肪酸:每個都有一個使鏈彎折的雙鍵。它們無法緊密堆疊,所以脂肪保持液態。", facts: () => [["C=C 鍵", "各 1"], ["油酸的熔點", `${M.FATTY[1].mp} °C`]] },
  double: { text: "順式碳–碳雙鍵。它不能旋轉,所以鏈在此處保持彎折。", facts: () => [["彎折(示意)", `${M.KINK}°`]] },
  heads: { text: "頭部帶有磷酸基,是極性的,所以朝向膜兩側的水。", facts: () => [["每個磷脂質", "一個頭部,兩條尾部"]] },
  tails: { text: "每個磷脂質有兩條脂肪酸尾部,是非極性的。它們藏在雙層的中間,不接觸水。彎折的不飽和尾部使膜保持流動性。", facts: () => [] },
  chol: { text: "膽固醇,一種類固醇。它小小的羥基位於頭部之間,堅硬的環位於尾部之間,使動物細胞的膜更穩定。", facts: () => [] },
  bwater: { text: "兩側都是水:細胞內的細胞質和細胞外的液體。", facts: () => [] },
  phosphates: { text: "磷酸把糖與糖連起來:前一個的 3′ 碳連到下一個的 5′ 碳。它們與糖一起形成骨架。", facts: s => [["已加入的核苷酸", `${M.strandCycle(s.c)}`]] },
  sugars: { text: "去氧核糖,一種五碳糖。它的 5′ 碳連著磷酸;它的 3′ 碳連著供下一個核苷酸接上的羥基。", facts: () => [["在 RNA 中", 'ribose']] },
  bases: { text: "鹼基攜帶資訊:即沿著股鏈的序列。", facts: () => [["序列(重複)", `5′-${M.STRAND.seq}-3′`]] },
  incoming: { text: "下一個核苷酸。它接在股鏈頂端游離的 3′ 羥基上,所以股鏈朝 5′ → 3′ 方向延長。", facts: s => [["下一個鹼基", M.STRAND.seq[(M.strandCycle(s.c) + 1) % 8]]] },
  strand1: { text: "其中一條股鏈:糖–磷酸骨架,鹼基朝向內側,沿螺旋向上以 5′ → 3′ 方向延伸。", facts: () => [['sequence', `5′-${HB}-3′`]] },
  strand2: { text: "另一條股鏈,與前者互補且反向平行:沿螺旋向下以 5′ → 3′ 方向延伸。", facts: () => [['sequence', `5′-${[...HB].reverse().map(b => M.PAIR[b]).join('')}-3′`]] },
  pairs: { text: "鹼基對:A 與 T 以兩個氫鍵配對(白色珠子),G 與 C 以三個氫鍵配對。", facts: () => [["鹼基對", `${HB.length}`], ['G–C', `${f1(M.gcPercent(HB))}%`], ["氫鍵", `${M.hbTotal(HB)}`], ["每一圈", `${M.HELIX.perTurn} bp`]] },
  backbone: { text: "骨架依序重複胺基氮、中心碳、羧基碳。肽鍵(紅色)把一個胺基酸的羧基碳與下一個胺基酸的氮連起來。", facts: s => [["已加入的胺基酸", `${M.peptideCycle(s.c)}`]] },
  rgroups: { text: "R 基,每個胺基酸各有一個:這正是二十種胺基酸彼此不同之處。灰色為非極性,藍色為極性,紅色為帶電。", facts: () => Object.entries(M.RCLASS).map(([k, v]) => [{ N: 'grey', P: 'blue', C: 'red' }[k], v]) },
  pwater: { text: "每個肽鍵都由脫水合成形成:每形成一個鍵就產生一個水分子。", facts: () => [] },
  incomingAA: { text: "下一個胺基酸。它的胺基與鏈的 C 端羧基相連。", facts: () => [] },
  chainA: { text: "一條多肽鏈。它的序列是一級結構;它會盤繞與摺疊(二級結構),再折成一個形狀(三級結構),在這裡還與第二條鏈配對(四級結構)。", facts: s => [['now', M.FOLD.names[M.foldStage(s.c)]], ["胺基酸", `${M.FOLD.n}`]] },
  chainB: { text: "第二條多肽鏈。一個蛋白質中有兩條或以上的鏈,就是它的四級結構。", facts: () => [] },
  hbonds2: { text: "骨架原子之間的氫鍵:在螺旋中是每隔四個胺基酸一個,在摺板中則橫跨兩條股鏈。它們形成二級結構。", facts: () => [] },
  disulfide: { text: "雙硫鍵:兩個半胱胺酸 R 基的硫原子之間的共價鍵,是維持三級結構的一種鍵。", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/biochem.mjs

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 10,000
const pct = x => `${Math.round(x * 100)}%`;
const C = M.CBUDGET, WF = M.WFLUX, H = M.HOPPER;

export const PAGES = [
  {
    kicker: "第 1 章", title: "生物世界:生態系", sub: "能量如何流動,物質如何循環",
    body: `
      <p class="lede">生態系是一個地區內的所有生物,連同它們所依賴的非生物世界。本章追蹤兩樣東西在其中的行進:能量,只朝一個方向流動;以及物質,它會循環往復。</p>
      <p>圖是一座能量金字塔。生產者捕捉到達它們的陽光的約 ${M.SUN_CAPTURED}%,這裡每年每平方公尺為 ${k(M.pEnergy(0))} kcal。上面每一層只保留下一層的約 ${pct(M.RULE)};其餘的以熱的形式離開(紅色)。這就是頂端這麼小的原因。</p>
      <p>本章從物種如何互動以及牠們住在哪裡開始:陸地與水域中的生物群系,由氣候、光與養分決定。接著追蹤碳、氮、磷與水的原子,在生物、空氣、水與岩石之間的循環。最後追蹤能量:生產者捕捉多少、它如何向上傳遞到各營養階層,以及食物鏈如何交織成網。</p>`,
    cam: { target: [ST.pyr - 0.2, -0.8, 0], az: 24, el: 20, dist: 32 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "能量在生態系中的流動",
  },
  {
    kicker: '1.1', title: "生態系導論", sub: "物種如何互動,以及競爭如何減少",
    body: `
      <p class="lede"><b>生態系</b>是一個地區內的所有生物,連同它們所依賴的非生物(非生物性)部分:水、土壤、空氣、陽光與溫度。生物(生物性)部分彼此之間以誰吃誰、誰與誰競爭相連結。</p>
      <p>在<b>捕食</b>中,捕食者吃另一種生物,也就是牠的獵物。<b>共生</b>是兩個物種之間緊密、長期的交互作用;它的三種類型是互利共生、片利共生與寄生。</p>
      <table class="data">
        <tr><th>交互作用</th><th>物種 1</th><th>物種 2</th><th>例子</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ 表示受益,− 表示受害,0 表示不受影響。)寄生者通常以宿主為食,而不會很快殺死牠;捕食者則殺死牠的獵物。</p>
      <p>只要資源有限,就會發生<b>競爭</b>:食物、水、光、築巢地點。它可以發生在同一物種的成員之間,也可以發生在不同物種之間,而且對雙方都有害,因為各自得到的都比單獨存在時少。</p>
      <p><b>資源分割</b>可減少競爭:物種以不同的方式、地點或時間使用資源,從而分割資源。</p>
      <ul>
        <li><b>時間上的:</b>在不同的時間,如鷹在白天狩獵,貓頭鷹在夜間。</li>
        <li><b>空間上的:</b>在不同的地方,如圖中的林鶯。</li>
        <li><b>形態上的:</b>以不同的身體特徵,如喙適合不同大小種子的雀鳥。</li>
      </ul>
      <p><b>圖解。</b>數種林鶯在同樣的雲杉林中吃昆蟲。1950 年代,羅伯特·麥克阿瑟觀察了每一種取食的位置。開普梅林鶯(紅色)主要在樹頂和外側末梢取食。栗胸林鶯(藍色)在中層,靠近樹幹取食。黃腰林鶯(黑色)在樹的低處取食。它們共用這些樹,但各自有各自的部位。</p>`,
    cam: { target: [ST.part + 1.4, -0.1, 0], az: 18, el: 10, dist: 27 }, lit: 'capemay', look: {}, scene: 'part',
    fig: "林鶯分割同一棵雲杉",
  },
  {
    kicker: '1.2', title: "陸域生物群系", sub: "溫度與降水決定什麼能生長",
    body: `
      <p class="lede"><b>生物群系</b>是一個大型區域,其中的動植物都適應該區的氣候。在陸地上,最重要的兩個數字是平均溫度與年降水量。</p>
      <p><b>圖</b>是一張氣候圖。每個圓盤是一個生物群系中的典型地點,依年平均溫度(橫向)與降水量(縱向)擺放。紅點依序造訪每一個。實際的範圍很寬並且重疊:生物群系是一種型態,而不是圍籬。</p>
      <table class="data">
        <tr><th>生物群系</th><th>°C</th><th>cm/yr</th><th>特徵</th></tr>
        ${M.BIOMES.map(b => `<tr><td>${b.name}</td><td>${F(b.temp, 0)}</td><td>${b.precip}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>可從兩個方向解讀這張圖。在固定溫度下往上,雨越多意味著植物越多、越高:在約 10 °C 時,草原讓位給季節性森林,再讓位給雨林。橫向來看,溫暖決定生長季的長度:凍原與沙漠的雨量都少,但一個是冰凍的,另一個是炎熱的。</p>
      <p><b>土壤養分</b>隨分解作用而定。在熱帶雨林中,溫暖和雨水使死亡物質快速分解,植物立即把養分取回,所以土壤本身又薄又貧瘠。在凍原與針葉林中,低溫減慢分解,養分被鎖在死亡物質中。</p>
      <p>木材用的樹木、淡水與其他土地資源出現在哪裡,取決於氣候、地理、緯度、海拔、養分與土壤。生物群系不是固定的:它們的邊界過去移動過,隨著氣候變暖又在移動。爬山就像朝極地旅行:生物群系隨海拔而變,正如隨緯度而變。</p>`,
    cam: { target: [ST.biome + 0.2, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'place', look: {}, scene: 'biome',
    fig: "氣候圖上的生物群系",
  },
  {
    kicker: '1.3', title: "水域生物群系", sub: "鹽度、深度、光與養分",
    body: `
      <p class="lede">在水中,決定性的因素是<b>鹽度</b>、<b>深度</b>、<b>濁度</b>(水有多混濁)、<b>養分</b>與<b>溫度</b>。它們共同決定魚類和其他水生資源在哪裡。</p>
      <p><b>淡水</b>生物群系有溪流、河流、池塘與湖泊;它們是飲用水的重要來源。<b>海洋</b>生物群系有海洋、珊瑚礁、鹽沼與河口。</p>
      <p><b>湖泊</b>有四個區,如圖所示。</p>
      <ul>
        <li><b>沿岸帶:</b>淺水的邊緣,光線可到達底部,有扎根的植物生長。</li>
        <li><b>湖沼帶:</b>靠近表面的開闊水域,光照足以讓浮游植物行光合作用。</li>
        <li><b>深水帶:</b>光線以下的深層開闊水域,幾乎沒有光合作用。</li>
        <li><b>底棲帶:</b>底部的沉積物,是蠕蟲、昆蟲幼蟲與分解者的家。</li>
      </ul>
      <p><b>光隨深度減弱。</b>每一公尺的水吸收到達它的光的同樣比例。在這座湖中(假設,水清澈),光每隔 ${F(M.HALF_DEPTH)} m 減半:</p>
      <div class="eq">${tex(String.raw`I = I_0\,e^{-kz}, \quad k = ${M.KLIGHT.toFixed(2)}\ \text{m}^{-1}`)}</div>
      <p>在 ${M.LAKE.photic} m 處,只剩下表面光的 ${F(M.light(M.LAKE.photic), 0)}%。這個深度通常被視為<b>透光帶</b>的底部,在這一層中光合作用可以超過呼吸作用。混濁的水有較大的 <i>k</i>,透光帶也較淺。</p>
      <p><b>濕地</b>的土壤在一年中大部分時間都被水浸透。它們過濾污染物、吸收洪水並補注地下水。<b>河口</b>是河流與海洋交會處,淡水與鹹水在此混合;鹽沼與紅樹林在那裡生長,河流帶來的養分使它們的生產力很高。<b>珊瑚礁</b>生長在溫暖、淺而清澈的水中,由與組織內藻類互利共生的珊瑚建造。<b>開闊海洋</b>每平方公尺的養分貧乏,但範圍如此廣大,以致其藻類進行了約一半的地球光合作用,提供空氣中的大部分氧氣並吸收二氧化碳。</p>`,
    cam: { target: [ST.lake + 0.4, -0.6, 0], az: 10, el: 6, dist: 37 }, lit: 'light', look: {}, scene: 'lake',
    fig: "湖泊的各個區",
  },
  {
    kicker: '1.4', title: "碳循環", sub: "碳源、碳匯,以及留在空氣中的碳",
    body: `
      <p class="lede">碳循環是碳原子在<b>碳源</b>(釋放碳)與<b>碳匯</b>(吸收的碳多於釋放的)之間的移動。</p>
      <p><b>快速交換。</b>光合作用把 CO<sub>2</sub> 從空氣中取出,並將它做成糖:這是碳匯。植物、動物與分解者的細胞呼吸把它還回去:這是碳源。CO<sub>2</sub> 也會溶入海洋表層水,再回到空氣中。這些交換使碳在數年到數個世紀內移動。</p>
      <p><b>緩慢儲存。</b>有些儲庫把碳留存數百萬年。海洋生物建造碳酸鈣的殼,沉降後變成石灰岩。死亡的植物與浮游生物在分解之前被埋藏,變成了煤、石油和天然氣。燃燒這些<b>化石燃料</b>,在數十年內釋放出被鎖了數百萬年的碳。</p>
      <table class="data">
        <tr><th>儲庫</th><th>碳(GtC)</th></tr>
        ${M.RESERVOIRS.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>大氣的收支</b>,2010–2019 年的平均值(Global Carbon Budget 2020),單位為每年十億噸碳:</p>
      <table class="data">
        <tr><th>碳源</th><th>GtC/yr</th><th>碳匯</th><th>GtC/yr</th></tr>
        <tr><td>化石燃料與水泥</td><td>${C.fossil}</td><td>陸地植物與土壤</td><td>${C.land}</td></tr>
        <tr><td>土地利用改變</td><td>${C.landUse}</td><td>海洋</td><td>${C.ocean}</td></tr>
        <tr><th>總計</th><th>${F(M.C_SOURCES)}</th><th>總計</th><th>${F(M.C_SINKS)}</th></tr>
      </table>
      <p>碳匯沒有吸收的部分留在空氣中:${F(M.C_SOURCES)} − ${F(M.C_SINKS)} = 每年 ${F(M.C_GROWTH)} GtC,約占釋放量的 ${pct(M.C_GROWTH / M.C_SOURCES)}。大氣中百萬分之一的 CO<sub>2</sub> 是 ${M.GTC_PER_PPM} GtC,所以:</p>
      <div class="eq">${tex(String.raw`\frac{${F(M.C_GROWTH)}\ \text{GtC/yr}}{${M.GTC_PER_PPM}\ \text{GtC/ppm}} = ${F(M.PPM_PER_YR)}\ \text{ppm per year}`)}</div>
      <p><b>圖解。</b>每個球是 ${M.C_TOKEN} GtC。一年中有 ${Math.round(M.C_SOURCES / M.C_TOKEN)} 湧入空氣(紅色),${Math.round(M.C_SINKS / M.C_TOKEN)} 離開空氣,流向植物(黑色)與海洋(藍色)。紅色的那一層是剩下的部分:大氣 CO<sub>2</sub> 在這一年的增加量。</p>`,
    cam: { target: [ST.carbon - 0.4, 0.8, 0], az: 8, el: 8, dist: 37 }, lit: 'added', look: {}, scene: 'carbon',
    fig: "大氣的碳收支",
  },
  {
    kicker: '1.5', title: "氮循環", sub: "固氮、同化、氨化、硝化、脫氮",
    body: `
      <p class="lede">氮循環是含氮原子與分子在源與匯之間的移動。土壤中的微生物完成了其中大部分步驟。</p>
      <p>氮存在於每一種蛋白質與核酸中。<b>大氣</b>含 ${M.AIR_N2}% 的 N<sub>2</sub>,是迄今最大的儲庫,但 N<sub>2</sub> 的三鍵非常強,植物和動物無法使用它。其他儲庫在土壤、水與生物中,保存氮化合物的時間相對較短。</p>
      <p><b>圖</b>追蹤一個氮原子(紅色)經歷全部五個步驟。</p>
      <ol>
        <li><b>固氮作用。</b>某些土壤細菌把大氣中的 N<sub>2</sub> 轉變成氨(NH<sub>3</sub>)。有些自由生活在土壤中;其他的則生活在豆類(如豆子和三葉草)的根瘤中,形成互利共生。在土壤中,氨很快變成銨(NH<sub>4</sub><sup>+</sup>),可供生物利用。</li>
        <li><b>同化作用。</b>植物透過根吸收銨或硝酸鹽,並把氮製成蛋白質和 DNA。動物則藉由吃植物或其他動物來同化它。</li>
        <li><b>氨化作用。</b>生物死亡或排泄廢物時,分解者分解氮化合物,並把銨釋放到土壤中。</li>
        <li><b>硝化作用。</b>其他土壤細菌把銨轉變為亞硝酸鹽(NO<sub>2</sub><sup>−</sup>),再轉變為硝酸鹽(NO<sub>3</sub><sup>−</sup>),植物也很容易吸收它們。</li>
        <li><b>脫氮作用。</b>在浸水、缺氧的土壤中,細菌把硝酸鹽轉變回 N<sub>2</sub>(以及一些 N<sub>2</sub>O),回到大氣中。</li>
      </ol>
      <p><b>為什麼氮會限制生長。</b>一種土壤含有多少可用的氮,取決於固定的速度。在許多生態系中,這使氮成為限制初級生產的因子:加入氮,植物就長得更多。</p>
      <p><b>人為的改變。</b>工業現在大規模固定 N<sub>2</sub> 來製造肥料(哈柏-博施法),燃燒燃料也釋放氮氧化物。從田地流出的肥料把硝酸鹽帶入河流與湖泊,餵養藻華(優養化);在大量施肥的土壤中,脫氮作用釋放出更多溫室氣體 N<sub>2</sub>O。</p>`,
    cam: { target: [ST.nitro, 0.9, 0], az: 6, el: 6, dist: 33 }, lit: 'atomN', look: {}, scene: 'nitro',
    fig: "一個氮原子在循環中的旅程",
  },
  {
    kicker: '1.6', title: "磷循環", sub: "穿過岩石的緩慢循環,沒有氣態",
    body: `
      <p class="lede">磷循環是含磷原子與分子在源與匯之間的移動。與碳和氮不同,它沒有明顯的大氣部分:磷只在岩石、土壤、水與生物之間移動。</p>
      <p>生物需要磷來構成 DNA 與 RNA、ATP,以及每個細胞膜的磷脂質;脊椎動物還需要它來構成骨骼與牙齒。</p>
      <p><b>圖</b>追蹤一個磷原子(紅色):</p>
      <table class="data">
        <tr><th>所在位置</th><th>典型停留時間</th><th>如何離開</th></tr>
        ${M.PSTOPS.map(s => `<tr><td>${s.name}</td><td>${s.time}</td><td>${s.step}</td></tr>`).join('')}
      </table>
      <p>主要的儲庫是含有含磷礦物的<b>岩石</b>與<b>海洋沉積物</b>。雨水與根使岩石風化,釋放出生產者吸收的磷酸鹽(PO<sub>4</sub><sup>3−</sup>)。消費者靠進食獲得它;廢物與分解作用把它歸還土壤。逕流把磷酸鹽帶到湖泊與海洋,在那裡沉降成沉積物。經過數百萬年,沉積物變成岩石,而板塊的抬升再次把它升起。</p>
      <p><b>為什麼磷會限制生長。</b>岩石風化緩慢,所以磷在生態系中相對稀少。它常是生產者的限制性養分,尤其是在淡水與某些陸地生態系中。</p>
      <p><b>人為的改變。</b>磷礦石被開採來製造肥料,而磷酸鹽長期以來被加在洗衣粉中。來自農田與污水的逕流把磷帶入湖泊,在那裡它原本是限制性養分:藻類大量繁殖,然後死亡,它們的分解作用耗盡溶氧(優養化)。</p>`,
    cam: { target: [ST.phos, 0.4, 0], az: 6, el: 6, dist: 35 }, lit: 'atomP', look: {}, scene: 'phos',
    fig: "一個磷原子在循環中的旅程",
  },
  {
    kicker: '1.7', title: "水文(水)循環", sub: "由太陽驅動",
    body: `
      <p class="lede">水文循環是水以固態、液態與氣態在源與匯之間的移動。太陽的能量驅動著它。</p>
      <p>太陽加熱海洋,水<b>蒸發</b>。植物從土壤中吸水,並由葉片釋放(<b>蒸散作用</b>;加上陸地的蒸發,稱為<b>蒸發散</b>)。水蒸氣上升、冷卻並<b>凝結</b>成雲,再以<b>降水</b>落下。在陸地上,水要不是滲入地下(<b>入滲</b>),補注含水層中的地下水,就是以<b>逕流</b>的形式流過地表,進入河流、湖泊與海洋。</p>
      <p><b>水在哪裡</b>(Shiklomanov, 1993):</p>
      <table class="data">
        <tr><th>儲庫</th><th>占地球水的 %</th></tr>
        ${M.WSTORE.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>海洋是主要的儲庫。所有水中只有 ${M.FRESH}% 是淡水,其中 ${M.ICE_OF_FRESH}% 凍結在冰帽與冰川中,其餘大部分在地下。冰帽與地下水是次大的儲庫,遠比海洋小。</p>
      <p><b>每年的流量</b>(Trenberth 等人,2007),單位為千 km³:</p>
      <table class="data">
        <tr><th></th><th>海洋</th><th>陸地</th></tr>
        <tr><td>蒸發、蒸發散</td><td>${WF.oceanEvap}</td><td>${WF.et}</td></tr>
        <tr><td>降水</td><td>${WF.oceanPrecip}</td><td>${WF.landPrecip}</td></tr>
      </table>
      <p>海洋失去的水比降回它身上的多 ${WF.oceanEvap} − ${WF.oceanPrecip} = ${M.W_TRANSPORT};那些水蒸氣被吹向陸地。陸地得到的比它送回空中的多 ${WF.landPrecip} − ${WF.et} = ${M.W_RUNOFF},並以逕流和地下水的形式還給海洋。循環是平衡的。</p>
      <p><b>圖解。</b>每個水滴是 ${M.W_TOKEN} 千 km³。太陽從海洋舉起的水,大部分直接降回海洋;一小部分被帶到內陸,降在陸地上。</p>`,
    cam: { target: [ST.water + 1.0, 1.2, 0], az: 8, el: 6, dist: 37 }, lit: 'sunW', look: {}, scene: 'water',
    fig: "水循環",
  },
  {
    kicker: '1.8', title: "初級生產力", sub: "總生產力、淨生產力,以及限制它的因素",
    body: `
      <p class="lede"><b>初級生產力</b>是生產者透過光合作用把太陽能轉換成有機化合物的速率。它以單位面積、單位時間的能量(或質量)來衡量,如 kcal/m²/yr。</p>
      <p><b>總初級生產力</b>(GPP)是一個地區內光合作用的總速率。生產者在自己的細胞呼吸(R)中燃燒掉一部分所製造的東西。剩下的,以新的植物組織形式儲存、可供消費者利用的,就是<b>淨初級生產力</b>:</p>
      <div class="eq">${tex(String.raw`\text{NPP} = \text{GPP} - R`)}</div>
      <p><b>例子</b>(假設)。一片森林在一年中每 m² 固定 ${k(M.FOREST.gpp)} g 的植物物質,並呼吸掉其中的 ${k(M.FOREST.r)} g。NPP = ${k(M.FOREST.gpp)} − ${k(M.FOREST.r)} = ${k(M.FOREST_NPP)} g/m²/yr,是 GPP 的 ${pct(M.FOREST_NPP / M.FOREST.gpp)}。這就是圖表下方的堆疊長條。</p>
      <p><b>圖</b>依生態系排列平均 NPP(Whittaker, 1975):</p>
      <table class="data">
        <tr><th>生態系</th><th>NPP(g/m²/yr)</th></tr>
        ${M.NPP.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)}</td></tr>`).join('')}
      </table>
      <p>生產力在光、水、溫暖與養分都充足的地方最高:珊瑚礁、熱帶雨林、濕地與河口(河流帶來養分)。沙漠受水限制,凍原受寒冷限制,開闊海洋則受稀少的養分限制。即使如此,開闊海洋涵蓋了地球如此大的面積,其總生產量仍十分巨大。</p>
      <p><b>水中的光。</b>水對各種顏色的陽光吸收不均。紅光在最上方幾公尺內就被吸收,而藍光穿透得最深,在清澈的海水中超過 100 m,所以大多數水生生產者生活在近表層處。</p>
      <p><b>效率。</b>生產者只捕捉到達它們的陽光的約 ${M.SUN_CAPTURED}%;其餘被反射、穿透,或使葉片變暖。</p>`,
    cam: { target: [ST.npp + 0.4, 0.2, 0], az: 0, el: 2, dist: 30 }, lit: 'nppNow', look: {}, scene: 'npp',
    fig: "各生態系的淨初級生產力",
  },
  {
    kicker: '1.9', title: "營養階層", sub: "食物鏈中的熱力學定律",
    body: `
      <p class="lede">所有生態系都依賴持續供應的能量,幾乎都來自太陽。能量以光的形式進入,以食物的形式在生物之間傳遞,最後以熱的形式離開。</p>
      <p>每一個取食步驟是一個<b>營養階層</b>:</p>
      <table class="data">
        <tr><th>階層</th><th>吃什麼</th><th>例子</th></tr>
        <tr><td>生產者(自營生物)</td><td>藉由光合作用製造食物</td><td>草、樹、藻類</td></tr>
        <tr><td>初級消費者</td><td>生產者</td><td>草食動物:蚱蜢、鹿</td></tr>
        <tr><td>次級消費者</td><td>初級消費者</td><td>肉食動物與雜食動物:青蛙、老鼠</td></tr>
        <tr><td>三級消費者</td><td>次級消費者</td><td>肉食動物:蛇、鷹</td></tr>
      </table>
      <p><b>分解者</b>(細菌與真菌)和<b>食碎屑者</b>(蚯蚓、馬陸、糞金龜)以來自每個階層的死亡物質與廢物為食。</p>
      <p><b>熱力學第一定律:</b>能量既不能被創造也不能被消滅,只能改變形式。動物的能量收支必須平衡。<b>第二定律:</b>每一次能量轉換都會把一部分能量變成熱,而沒有任何生物能將熱用來做功。所以能量在生態系中是單向流動的;它不會循環。</p>
      <p><b>圖</b>追蹤一隻蚱蜢一天的情形(假設):</p>
      <table class="data">
        <tr><th>能量</th><th>J</th></tr>
        <tr><td>攝取</td><td>${H.eaten}</td></tr>
        <tr><td>以廢物排出(流向分解者)</td><td>${H.waste}</td></tr>
        <tr><td>用於呼吸,以熱的形式散失</td><td>${H.resp}</td></tr>
        <tr><td>以生長形式儲存</td><td>${M.HOPPER_GROWTH}</td></tr>
      </table>
      <p>第一定律得到驗證:${H.waste} + ${H.resp} + ${M.HOPPER_GROWTH} = ${H.eaten} J。只有 ${M.HOPPER_GROWTH} J 的生長量,即攝取量的 ${pct(M.HOPPER_GROWTH / H.eaten)},留給吃蚱蜢的鳥。熱永遠消失了,而廢物則改為餵養分解者。</p>`,
    cam: { target: [ST.budget - 0.5, 0.6, 0], az: 10, el: 10, dist: 26 }, lit: 'heatB', look: {}, scene: 'budget',
    fig: "一隻蚱蜢的能量收支",
  },
  {
    kicker: '1.10', title: "能量流動與 10% 定律", sub: "為什麼頂級掠食者這麼少",
    body: `
      <p class="lede"><b>10% 定律</b>近似地認為,一個營養階層的能量中只有約 10% 傳遞到下一階層。其餘 90% 在呼吸作用中被使用並以熱散失,或是從未被吃掉,或是作為廢物排出。</p>
      <p><b>圖中。</b>某地區每年每 m² 接收 ${k(M.SUN)} kcal 的陽光(假設值)。生產者捕獲約 ${M.SUN_CAPTURED}%,上面每一階層保留下面一階層的 ${pct(M.RULE)}。每一階層帶有它的一些生物:許多草,較少的蚱蜢,更少的鼩鼱,一隻貓頭鷹。到達某一階層的每十份能量中,有九份離開,大部分以熱的形式(紅色),有一份升到上一階層(藍色):</p>
      <table class="data">
        <tr><th>階層</th><th>能量(kcal/m²/yr)</th></tr>
        ${M.PLEVELS.map((L, i) => `<tr><td>${L.name} (${L.eg})</td><td>${k(M.pEnergy(i))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`E_{\text{tertiary}} = ${k(M.pEnergy(0)).replace(',', '{,}')} \times 0.1^3 = ${k(M.pEnergy(3))}\ \text{kcal/m}^2\text{/yr}`)}</div>
      <p>最高階層只得到生產者所儲存能量的 ${+(M.pEnergy(3) / M.pEnergy(0) * 100).toPrecision(2)}%,以及陽光的 ${+(M.pEnergy(3) / M.SUN * 100).toPrecision(2)}%。這就是食物鏈很少超過四或五個階層的原因,也是頂級掠食者數量少、活動範圍大的原因,更是下層數量減少時牠們最先受害的原因。</p>
      <p><b>金字塔。</b>能量金字塔總是向上變窄。數量金字塔或生物量金字塔通常也是如此,但並非總是:在開闊的海洋中,浮游植物的現存生物量可能比捕食牠們的浮游動物還小,因為浮游植物繁殖得非常快。</p>
      <p><b>吃食物鏈較低處的東西。</b>餵給牛的穀物在變成牛肉到達人手中之前,大約損失 90% 的能量。同樣的農地,如果人直接吃穀物,可以養活大約十倍的人。</p>
      <p>10% 只是經驗法則:實際的傳遞率從百分之幾到約 20% 不等。</p>`,
    cam: { target: [ST.pyr - 0.2, -0.3, 0], az: 18, el: 18, dist: 33 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "能量金字塔",
  },
  {
    kicker: '1.11', title: "食物鏈與食物網", sub: "交織的能量與物質路徑",
    body: `
      <p class="lede"><b>食物鏈</b>顯示能量與物質從生產者(自營生物)流向初級消費者(草食動物),再流向次級與三級消費者(雜食動物與肉食動物)。</p>
      <p><b>食物網</b>是交織的食物鏈的模型:它顯示能量與物質流經兩條或更多條食物鏈。每個箭頭從被吃者指向吃者,即能量流動的方向。</p>
      <p><b>圖</b>是一個林地食物網。紅色路徑是一條食物鏈;圖依序追蹤其中的 ${M.CHAINS.length} 條,但這個小小的食物網總共有 ${M.allChains().length} 條,從草或橡樹到這裡沒有任何生物吃的消費者。許多生物處在不只一個階層:老鼠吃種子和橡實時是初級消費者,吃蚱蜢時是次級消費者。</p>
      <p><b>分解者與食碎屑者</b>扮演不可或缺的角色。真菌與細菌(分解者)以及蚯蚓、馬陸和其他食碎屑者,分解來自每個階層的死亡生物與廢物,並把氮和磷等養分歸還土壤(藍色),生產者再從中吸收。能量只流經食物網一次;物質則循環往復。</p>
      <p><b>食物網比食物鏈更穩固。</b>有數種食物來源的消費者,在其中一種減少時可以轉換。但移除一個物種仍然會產生連鎖影響:如果這個網中的蛇消失了,老鼠可能增加,吃掉更多的草和蚱蜢,而鷹則會更依賴老鼠。這種沿階層向下傳遞的影響,稱為<b>營養串級</b>。</p>`,
    cam: { target: [ST.web + 0.4, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'chain', look: {}, scene: 'web',
    fig: "林地食物網",
  },
];

const Bi = s => M.BIOMES[M.biomeTour(s.c).at];
const nowN = s => M.NSTOPS[M.nAt(s.c).i], nowP = s => M.PSTOPS[M.pAt(s.c).i];
const chain = s => M.CHAINS[M.chainAt(s.c)];
const nm = key => M.FOOD.find(n => n.key === key).name.toLowerCase();
export const PLATES = {
  // 1.1
  spruce: { text: "一棵白雲杉:昆蟲遍布整棵樹,從上層樹枝的末梢到下方陰暗的內側細枝。一棵樹提供了幾個不同的取食處。", facts: () => [["高度(模型)", `${M.SPRUCE.h} m`]] },
  ...Object.fromEntries(M.WARBLERS.map(sp => [sp.key, { text: `${sp.name}. It searches for insects mostly ${{ capemay: "在樹頂,在外側末梢", baybreast: "在樹的中層,靠近樹幹", yellowrump: "在樹的低處和地面上" }[sp.key]}. Feeding in its own zone, it competes less with the other warblers.`, facts: () => [["取食區", `高度的 ${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}%`]] }])),
  // 1.2
  ...Object.fromEntries(M.BIOMES.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [["平均溫度", `${F(b.temp, 0)} °C`], ['precipitation', `${b.precip} cm/yr`]] }])),
  place: { text: "氣候圖上的一個地點。它的年平均溫度與降水量預測了哪種生物群系在那裡生長。", facts: s => { const p = M.biomeTour(s.c); return [['temperature', `${F(p.temp, 0)} °C`], ['precipitation', `${Math.round(p.precip)} cm/yr`], ['biome', Bi(s).name]]; } },
  // 1.3
  littoral: { text: "沿岸帶:靠近岸邊的淺水,光線可到達底部。香蒲等扎根的植物在此生長,庇護昆蟲、青蛙與幼魚。", facts: () => [] },
  limnetic: { text: "湖沼帶:光照足以進行光合作用的開闊水域。這裡的浮游植物是湖泊食物網的基礎。", facts: () => [['depth', `0–${M.LAKE.photic} m`]] },
  profundal: { text: "深水帶:太暗而無法行光合作用的深層開闊水域。它的氧氣來自上方,而分解作用可能把它耗盡。", facts: () => [['depth', `${M.LAKE.photic}–${M.LAKE.depth} m`]] },
  benthic: { text: "底棲帶:湖底。死亡物質像雨一樣落到這裡,餵養蠕蟲、昆蟲幼蟲與分解者。", facts: () => [] },
  light: { text: `進入湖中的陽光。每一公尺吸收相同的比例,所以光以指數方式下降:每 ${F(M.HALF_DEPTH)} m 減半,在 ${M.LAKE.photic} m 處剩下 1%。`, facts: s => { const d = M.probeZ(s.c); return [["公尺深度", `${F(d)} m`], ["剩餘的光", `${F(M.light(d), d > 6 ? 1 : 0)}%`]]; } },
  // 1.4
  air: { text: "大氣以 CO₂ 的形式含有碳。它是較小的儲庫之一,所以每年加入其中的碳會使其濃度明顯上升。", facts: () => [['about', `${M.RESERVOIRS.find(r => r[0] === 'atmosphere')[1]} GtC`]] },
  added: { text: "碳匯沒有吸收的碳:它留在空氣中並提高 CO₂ 濃度。", facts: s => { const u = M.cYear(s.c); return [["今年到目前為止", `${F(M.C_GROWTH * u)} GtC`], ["每年", `${F(M.C_GROWTH)} GtC = ${F(M.PPM_PER_YR)} ppm`]]; } },
  fossil: { text: "煤、石油與天然氣:數百萬年前被埋藏的生物遺骸。燃燒它們(以及製造水泥)是空氣中新增碳的最大來源。", facts: () => [['source', `${C.fossil} GtC/yr`]] },
  landuse: { text: "為農田與城鎮清除森林,會經由燃燒或腐爛釋放儲存在樹木與土壤中的碳。", facts: () => [['source', `${C.landUse} GtC/yr`]] },
  plants: { text: "陸地植物透過光合作用吸收的 CO₂,多於植物、動物與分解者透過呼吸歸還的:整體而言是碳匯。", facts: () => [['sink', `${C.land} GtC/yr`]] },
  ocean: { text: "CO₂ 溶入海水,而且隨著空氣中 CO₂ 的增加,溶入的更多。海洋是最大的活躍碳儲庫;多出來的 CO₂ 也使它更酸。", facts: () => [['sink', `${C.ocean} GtC/yr`]] },
  sediment: { text: "碳酸鈣的殼沉降到海底,經過數百萬年變成石灰岩,這是最大的碳儲庫,也是交換最慢的。", facts: () => [] },
  // 1.5
  atmN: { text: `大氣有 ${M.AIR_N2}% 是 N₂,是最大的氮儲庫。它的三鍵使大多數生命無法利用它,直到它被固定。`, facts: () => [] },
  soilN: { text: "土壤:這裡的微生物進行固氮、氨化、硝化和脫氮作用。化合物只在其中停留很短的時間。", facts: () => [] },
  legume: { text: "一株豆科植物。固氮細菌棲息在它的根瘤中:植物供給它們糖,它們供給植物銨。這是互利共生。", facts: () => [] },
  compounds: { text: "氮存在的各種形式:N₂ 氣體、氨 NH₃、銨 NH₄⁺、蛋白質的胺基、亞硝酸鹽 NO₂⁻ 和硝酸鹽 NO₃⁻。植物只能利用銨和硝酸鹽。", facts: s => [["原子位於", nowN(s).name]] },
  fixation: { text: "固氮作用:某些土壤細菌將 N₂ 轉變為氨 NH₃,氨在土壤中很快變成銨 NH₄⁺。它的速率限制了土壤含有多少可用的氮。", facts: () => [] },
  assimilation: { text: "同化作用:植物吸收銨或硝酸鹽,將氮合成蛋白質和核酸;動物則透過進食來同化。", facts: () => [] },
  ammonification: { text: "氨化作用:分解者分解死亡的生物和廢物,並將其中的氮以銨的形式釋出。", facts: () => [] },
  nitrification: { text: "硝化作用:細菌將銨轉變為亞硝酸鹽 NO₂⁻,再轉變為硝酸鹽 NO₃⁻。", facts: () => [] },
  denitrification: { text: "脫氮作用:在積水、缺氧的土壤中,細菌將硝酸鹽轉回 N₂(以及一些 N₂O),使氮回到空氣中。", facts: () => [] },
  atomN: { text: "一個氮原子,追蹤它走完整個循環並回到空氣中。", facts: s => [['now', nowN(s).name], ["下一步", nowN(s).step]] },
  // 1.6
  atmP: { text: "大氣在磷循環中沒有重要的角色:磷不形成常見的氣體。", facts: () => [] },
  rock: { text: "磷酸鹽岩:例如磷灰石等礦物。它與海洋沉積物是主要的儲存庫。它風化得很慢,所以磷酸鹽也釋出得很慢。", facts: () => [] },
  soilP: { text: "土壤含有風化和分解所釋出的磷酸鹽,其中許多緊緊地結合在土壤顆粒上。", facts: () => [] },
  plantP: { text: "生產者透過根吸收磷酸鹽,並用於 DNA、ATP 和磷脂質。", facts: () => [] },
  animalP: { text: "消費者藉由吃生產者或其他消費者取得磷,並透過排泄物,以及死亡後經由分解者,將磷歸還。", facts: () => [] },
  waterP: { text: "逕流將磷酸鹽帶入湖泊和海洋。在淡水中,它往往是限制養分,所以多一點點就會造成藻華。", facts: () => [] },
  sedP: { text: "磷酸鹽沉降到底部成為沉積物,經過數百萬年變成沉積岩。", facts: () => [] },
  phosphate: { text: "磷酸根離子 PO₄³⁻:一個磷原子與四個氧鍵結,是磷溶解並被吸收的形式。", facts: () => [] },
  ...Object.fromEntries(['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'].map((key, i) => [key, { text: { weathering: "風化作用:雨水、冰凍和植物的根慢慢分解磷酸鹽岩,把磷酸鹽釋入土壤。", uptake: "吸收:生產者透過根吸收溶解的磷酸鹽。", feeding: "攝食:消費者從食物中攝入磷。", decay: "排泄物與分解:分解者把排泄物和死亡物質中的磷酸鹽釋回土壤。", washoff: "逕流:雨水把磷酸鹽從土壤沖入溪流、湖泊和海洋。", sedimentation: "沉積作用:磷酸鹽從水中沉降到底部。", burial: "掩埋:沉積物層層在地質時間中被壓成沉積岩。", uplift: "抬升:板塊構造力把沉積岩抬回地表,在那裡又可以風化。" }[key], facts: () => [['from', M.PSTOPS[i].name], ["該處的時間尺度", M.PSTOPS[i].time]] }])),
  atomP: { text: "一個磷原子,追蹤它從岩石經過土壤、生物和水,再回到岩石。它從不進入空氣。", facts: s => [['now', nowP(s).name], ["一般停留時間", nowP(s).time], ["下一步", nowP(s).step]] },
  // 1.7
  oceanW: { text: `海洋含有地球 ${M.WSTORE[0][1]}% 的水:是主要的儲存庫,也是蒸發的主要來源。`, facts: () => [['evaporation', `${WF.oceanEvap} 千 km³/年`]] },
  landW: { text: "落在陸地上的雨會滲入土壤(入滲)或在地表流動(逕流)。鋪面和壓實的土壤意味著入滲減少、逕流增加。", facts: () => [["陸地上的降水", `${WF.landPrecip} 千 km³/年`]] },
  ice: { text: `冰帽、冰川和永久積雪:佔所有水的 ${M.WSTORE[1][1]}%,但佔淡水的 ${M.ICE_OF_FRESH}%。`, facts: () => [] },
  aquifer: { text: "地下水充滿含水層中岩石和沉積物的孔隙。入滲補充它;它緩慢地滲向河流和海洋。", facts: () => [["佔所有水的比例", `${M.WSTORE[2][1]}%`]] },
  treesW: { text: "植物從土壤中抽水,並透過葉片以水氣的形式釋出:蒸散作用(蒸騰)。", facts: () => [] },
  clouds: { text: "水氣上升時冷卻,凝結成雲,然後以雨或雪的形式落下。", facts: () => [] },
  sunW: { text: "陽光加熱海洋表面並使水蒸發:這是驅動整個循環的能量。", facts: () => [] },
  evap: { text: "海洋的蒸發,由太陽驅動。", facts: () => [["每年", `${WF.oceanEvap} 千 km³`]] },
  precip: { text: "降水:海洋蒸發的水,大部分直接落回海洋。", facts: () => [["落在海洋", `${WF.oceanPrecip} 千 km³/年`], ["在陸地上", `${WF.landPrecip} 千 km³/年`]] },
  transport: { text: "海洋損失的水氣中,超過落回海洋的部分,被風吹向陸地。", facts: () => [["每年", `${M.W_TRANSPORT} 千 km³`]] },
  et: { text: "蒸發散:土壤和湖泊的蒸發,加上植物的蒸散作用。", facts: () => [["每年", `${WF.et} 千 km³`]] },
  runoffW: { text: "地表逕流和地下水流,把陸地所接收的水中、超過送回空中的部分歸還給海洋。", facts: () => [["每年", `${M.W_RUNOFF} 千 km³`]] },
  // 1.8
  bars: { text: "各生態系的平均淨初級生產力:生產者自身呼吸作用之後,每年每平方公尺增加的植物物質。", facts: () => [] },
  nppNow: { text: "現在標示出的生態系。", facts: s => { const [n, v] = M.NPP[M.nppAt(s.c)]; return [['ecosystem', n], ['NPP', `${k(v)} g/m²/yr`]]; } },
  gppSplit: { text: "一片假想森林的一年:光合作用固定的一切(GPP)中,扣除呼吸作用後剩下的就是 NPP。", facts: () => [['GPP', `${k(M.FOREST.gpp)} g/m²/yr`], ['NPP', `${k(M.FOREST_NPP)} g/m²/yr`]] },
  respiration: { text: "生產者自身的細胞呼吸:花在維持生存的能量,絕不會提供給消費者。", facts: () => [['R', `${k(M.FOREST.r)} g/m²/yr`]] },
  // 1.9
  grassB: { text: "草,一種生產者:它捕獲了陽光的能量。", facts: () => [] },
  hopperB: { text: "一隻蚱蜢,初級消費者。牠的能量收支是平衡的:吃進的等於以排泄物和熱損失的加上儲存的。", facts: () => [['eaten', `${H.eaten} J`], ['absorbed', `${M.ASSIMILATED} J`]] },
  eaten: { text: "蚱蜢所吃的草中的能量。", facts: () => [["每日", `${H.eaten} J`]] },
  heatB: { text: "用於細胞呼吸以移動、消化並維持身體運作的能量,最後變成熱。依據熱力學第二定律,它無法再被使用。", facts: () => [["每日", `${H.resp} J`], ["佔食物的比例", pct(H.resp / H.eaten)]] },
  waste: { text: "吃進但未被吸收的能量,以糞便排出。它餵養分解者和碎屑食性動物,而不是下一個營養階層。", facts: () => [["每日", `${H.waste} J`]] },
  growth: { text: "儲存為新身體組織的能量:這是吃蚱蜢的捕食者唯一能得到的部分。", facts: () => [["每日", `${M.HOPPER_GROWTH} J`], ["佔食物的比例", pct(M.HOPPER_GROWTH / H.eaten)]] },
  // 1.10
  ...Object.fromEntries(M.PLEVELS.map((L, i) => [L.key, { text: `${L.name} (${L.eg}). ${i ? `牠們獲得下一層能量的約 ${pct(M.RULE)}。` : `牠們固定到達的陽光中約 ${M.SUN_CAPTURED}%。`}`, facts: () => [['energy', `${k(M.pEnergy(i))} kcal/m²/yr`]] }])),
  heatP: { text: "每個營養階層約 90% 的能量不會到達下一層:它被呼吸作用消耗並以熱散失,或是根本沒被吃掉,或是以排泄物形式交給分解者。", facts: () => [["每一階損失", pct(1 - M.RULE)]] },
  passedP: { text: "每個層級約 10% 的能量會轉變成上一層的生物量。", facts: () => [["每一階傳遞", pct(M.RULE)]] },
  sunP: { text: "到達此區域的陽光。生產者只捕獲其中的一小部分。", facts: () => [['sunlight', `${k(M.SUN)} kcal/m²/yr`], ['fixed', `${k(M.pEnergy(0))} kcal/m²/yr`]] },
  // 1.11
  ...Object.fromEntries(M.FOOD.map(n => [n.key, { text: {
    grass: "草:一種生產者,被蚱蜢、老鼠和鹿所吃。", oak: "橡樹:一種生產者;它的橡實和葉子餵養老鼠和鹿。",
    hopper: "蚱蜢:初級消費者(草食動物)。", mouse: "老鼠:雜食動物。吃種子時是初級消費者;吃蚱蜢時是次級消費者。",
    deer: "鹿:初級消費者。這張食物網中沒有任何生物吃牠,所以經過牠的食物鏈到此為止。", snake: "蛇:吃老鼠和蚱蜢;是次級或三級消費者。",
    fox: "狐狸:吃老鼠和昆蟲的雜食動物。", hawk: "鷹:頂級肉食動物,位於最長食物鏈的末端。",
    decomp: "真菌、細菌(分解者)、蚯蚓和馬陸(碎屑食性動物):牠們分解來自各營養階層的死亡生物和廢物。",
    soil: "土壤中的養分,例如氮和磷,由分解者歸還,再被生產者吸收。",
  }[n.key], facts: () => n.kind === 'consumer' ? [['eats', M.EATS.filter(([, b]) => b === n.key).map(([a]) => nm(a)).join(', ')]] : [] }])),
  links: { text: "每個箭頭從被吃者指向吃的一方:這是能量和物質流動的方向。", facts: () => [["捕食關係", `${M.EATS.length}`]] },
  chain: { text: "一條食物鏈:在食物網中從生產者到頂級消費者的單一路徑。", facts: s => [['chain', chain(s).map(nm).join(' → ')], ["營養階層", `${chain(s).length}`]] },
  nutrients: { text: "分解者和碎屑食性動物把死亡物質和廢物中的養分歸還給土壤,生產者再把它們吸收:物質循環。", facts: () => [] },
};

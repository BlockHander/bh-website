// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 10,200
const pct = x => `${Math.round(x * 100)}%`;
const BU = M.BUDGET, G = M.GASES, Fr = M.FRAG;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

export const PAGES = [
  {
    kicker: "第 9 章", title: "全球變遷", sub: "臭氧、溫室效應與生物多樣性喪失",
    body: `
      <p class="lede">人類現在改變了整個地球:空氣中的氣體、海洋的溫度、哪些物種生活在哪裡,以及哪些物種能夠存活。</p>
      <p>圖中顯示的是本單元核心的變化。陽光(藍色)穿過空氣,使地面變暖。溫暖的地面輻射出紅外線(紅色)。氮和氧讓它通過,但少數氣體,如二氧化碳、水蒸氣、甲烷、氧化亞氮,會吸收它,並把其中一部分送回地面。增加更多這類氣體,就會有更多熱量留在地表附近。</p>
      <p>本單元分為三部分。首先是臭氧層:CFC 中的氯如何使它變薄,以及一項條約如何讓它癒合。接著是溫室效應,以及更多溫室氣體所帶來的氣候變遷,還有它對海洋的影響:暖化與酸化。最後是生物多樣性的喪失:入侵種、瀕危物種,以及造成這兩者的人類壓力。</p>
      <p>全球變遷是 AP 考試中分量最重的單元,占選擇題 15–20% 的比重,也常為申論題提供數據。</p>`,
    cam: { target: [ST.green, 1.4, 0], az: 14, el: 10, dist: 40 }, lit: 'back', look: {}, scene: 'green',
    fig: "溫室效應",
  },
  {
    kicker: '9.1', title: "平流層臭氧耗損", sub: "一個氯原子如何破壞數千個臭氧分子",
    body: `
      <p class="lede">平流層中約 ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km 高處的臭氧(O<sub>3</sub>),在紫外線到達地面之前吸收了太陽大部分的紫外線輻射。</p>
      <p><b>為什麼重要。</b>UV-B 會損傷 DNA。更多的 UV-B 到達地表,意味著人類有更多皮膚癌與白內障,也會傷害作物與浮游植物(海洋食物網的基礎)。(近地面的臭氧則不同:在那裡它是光化學煙霧中的污染物。)</p>
      <p><b>成因。</b>氟氯碳化物(CFC)曾被用作冷媒、氣霧劑推進劑和製造泡沫。它們非常穩定,可在低層空氣中存留數十年,並飄升到平流層。在那裡,強烈的紫外線打斷 C–Cl 鍵,釋出一個氯原子。</p>
      <p><b>圖解。</b>釋出的氯(紅色)從臭氧分子上奪走一個氧原子,留下 O<sub>2</sub>。接著這個一氧化氯遇到一個自由的氧原子;兩個氧原子一起以 O<sub>2</sub> 的形式離開,氯又自由了:</p>
      <div class="eq">${tex(String.raw`\text{Cl} + \text{O}_3 \rightarrow \text{ClO} + \text{O}_2`)}</div>
      <div class="eq">${tex(String.raw`\text{ClO} + \text{O} \rightarrow \text{Cl} + \text{O}_2`)}</div>
      <p>把這兩步相加,氯就抵消了:淨反應為 O<sub>3</sub> + O → 2O<sub>2</sub>。氯是<b>催化劑</b>,被使用後又恢復原狀,所以一個原子在被固定住之前,可以破壞超過 ${k(M.OZONE.perCl)} 個臭氧分子。溴(來自哈龍與溴甲烷)也有同樣的作用。</p>
      <p><b>臭氧洞。</b>臭氧變薄在每年春季(9 月到 10 月)的南極上空最嚴重。在極地的冬季,會形成極地平流層雲,冰晶上的反應會釋出氯;春季陽光回來時,循環就快速進行。</p>`,
    cam: { target: [ST.ozone - 1.2, 0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'cl', look: {}, scene: 'ozone',
    fig: "氯的催化循環",
  },
  {
    kicker: '9.2', title: "減少臭氧耗損", sub: "《蒙特婁議定書》與 CFC 的替代品",
    body: `
      <p class="lede">臭氧耗損正在逆轉,方法是把造成它的化學物質,換成不含氯或溴的物質。</p>
      <p><b>《蒙特婁議定書》</b>(${M.MONTREAL})逐步停止生產 CFC、哈龍、四氯化碳與其他消耗臭氧的物質。聯合國的每一個國家都已批准。由於 CFC 在空氣中可存留數十年,臭氧層的癒合很緩慢:2022 年 WMO/UNEP 的評估預測,世界大部分地區將在約 ${M.RECOVER.rest} 回到 1980 年的水準,北極上空在 ${M.RECOVER.arctic},南極上空在 ${M.RECOVER.antarctic}。</p>
      <p><b>圖解。</b>同樣的紫外線照射兩種冷媒。CFC-12(CCl<sub>2</sub>F<sub>2</sub>)釋出一個氯原子,可以啟動 9.1 的循環。它的替代品 HFC-134a(CH<sub>2</sub>FCF<sub>3</sub>)完全不含氯,所以不會破壞臭氧。</p>
      <p><b>問題所在。</b>氫氟碳化物(HFC)是強效的溫室氣體。在 100 年間,一公斤 HFC-134a 所留住的熱量是一公斤 CO<sub>2</sub> 的 ${k(M.gwp('hfc'))} 倍(CFC-12 為 ${k(M.gwp('cfc12'))} 倍)。《蒙特婁議定書》的《吉佳利修正案》(${M.KIGALI})轉而逐步減少 HFC,改用暖化潛勢低的冷媒。</p>
      <p>其他補救措施:從舊冰箱與冷氣機中回收冷媒,而不是排放到空氣中;以及使用不需要鹵碳化合物的推進劑與泡沫。</p>`,
    cam: { target: [ST.swap, 0.8, 0], az: 0, el: 8, dist: 30 }, lit: 'freecl', look: {}, scene: 'swap',
    fig: "CFC 與它的替代品",
  },
  {
    kicker: '9.3', title: "溫室效應", sub: "地球為什麼溫暖到足以維持生命",
    body: `
      <p class="lede">溫室氣體吸收地球表面放出的紅外線輻射,並向各個方向重新輻射,其中一部分回到地面,因此地表比原本的狀態更暖。</p>
      <p><b>能量流動。</b>陽光大部分是可見光,可以穿過空氣。平均有 ${BU.incoming} W/m² 到達大氣頂部;其中 ${BU.reflected} 被雲、冰與地面反射,${BU.absAtm} 被空氣吸收,${BU.absSurface} 被地表吸收。溫暖的地表輻射出 ${BU.surfaceIR} W/m² 的紅外線。其中大部分被溫室氣體與雲吸收,它們把 ${BU.backIR} W/m² 送回地面(Trenberth, Fasullo and Kiehl, 2009)。</p>
      <p><b>沒有溫室效應時</b>,一顆吸收了 ${pct(1 - M.ALBEDO)} 陽光的行星,會在它輻射出的能量等於吸收的能量時達到平衡:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{S_0 (1 - \alpha)}{4\sigma}\right)^{1/4}`)}</div>
      <div class="eq">${tex(String.raw`T = \left(\frac{${M.S0} \times ${F(1 - M.ALBEDO, 1)}}{4 \times 5.67 \times 10^{-8}}\right)^{1/4} \approx ${Math.round(M.T_BARE)}\ \text{K}`)}</div>
      <p>也就是 ${F(M.T_BARE_C, 0)} °C,其中 <i>S</i><sub>0</sub> = ${M.S0} W/m² 是到達地球所在距離的陽光,<i>α</i> = ${F(M.ALBEDO, 1)} 是反射的比例,<i>σ</i> 是史特凡-波茲曼常數。</p>
      <p>地球實際的平均地表溫度約為 ${M.T_MEAN_C} °C。自然的溫室效應使它大約暖了 ${Math.round(M.T_MEAN_C - M.T_BARE_C)} °C:暖到足以有液態水和生命。</p>
      <p><b>這些氣體。</b>主要的溫室氣體有二氧化碳、甲烷、水蒸氣、氧化亞氮與 CFC。水蒸氣最豐富,但它只在空氣中停留約九天,而且它的量隨溫度而變,所以它放大暖化,而不是引發暖化。</p>
      <p><b>全球暖化潛勢</b>(GWP)比較一公斤某種氣體在 100 年間所留住的熱量與一公斤 CO<sub>2</sub> 的熱量。它取決於這種氣體吸收紅外線的強度,以及它存留的時間。</p>
      <table class="data">
        <tr><th>氣體</th><th>GWP(100 年)</th><th>壽命</th></tr>
        ${M.GWP.map(g => `<tr><td>${g.name}, ${g.f}</td><td>${k(g.gwp)}</td><td>${g.life}</td></tr>`).join('')}
      </table>
      <p>(IPCC,2013。較舊的資料給甲烷 25、氧化亞氮 298。)CO<sub>2</sub> 的 GWP 最低,但人類釋放的量非常大,所以它造成了大部分新增的暖化。</p>`,
    cam: { target: [ST.green, 1.2, 0], az: 6, el: 6, dist: 34 }, lit: 'ghg', look: {}, scene: 'green',
    fig: "溫室氣體與紅外線",
  },
  {
    kicker: '9.4', title: "溫室氣體的增加", sub: "基林曲線與這些氣體的來源",
    body: `
      <p class="lede">自工業革命以來,燃燒化石燃料、砍伐森林與農業,使每一種主要溫室氣體的濃度都升高了。</p>
      <p><b>基林曲線。</b>查爾斯·大衛·基林於 1958 年在夏威夷的冒納羅亞開始測量 CO<sub>2</sub>。年平均值從 ${M.CO2_Y0}年的 ${M.co2Year(M.CO2_Y0)} ppm 上升到 ${M.CO2_Y1}年的 ${M.co2Year(M.CO2_Y1)} ppm(NOAA),變化百分比為</p>
      <div class="eq">${tex(String.raw`\frac{${M.co2Year(M.CO2_Y1)} - ${M.co2Year(M.CO2_Y0)}}{${M.co2Year(M.CO2_Y0)}} \times 100 = ${F(M.RISE_PCT, 1)}\%`)}</div>
      <p>上升的速度正在加快:1960 年代每年 ${F(M.RATE_FIRST)} ppm,從 ${M.CO2_Y1 - 10} 到 ${M.CO2_Y1} 每年 ${F(M.RATE_LAST)} ppm。</p>
      <p><b>每年的鋸齒。</b>曲線每年在 5 月達到高峰,在 9 月降到最低,擺幅約 ${F(M.SEASON_SWING, 0)} ppm(2015–2024 年平均)。大部分陸地及其森林位於北半球:在北半球的夏季,光合作用從空氣中取走 CO<sub>2</sub> 的速度快於呼吸與分解作用歸還的速度;冬季則相反。</p>
      <table class="data">
        <tr><th>氣體</th><th>1750</th><th>${M.CO2_Y1}</th><th>主要人為來源</th></tr>
        ${G.map(g => `<tr><td>${g.f}</td><td>${g.pre} ${g.unit}</td><td>${g.now} ${g.unit}</td><td>${g.from}</td></tr>`).join('')}
      </table>
      <p>(1750:IPCC,2021。${M.CO2_Y1}:NOAA,全球平均值,但 CO<sub>2</sub> 為冒納羅亞的數據。)自 1750 年以來,CO<sub>2</sub> 增加了 ${pct(G[0].now / G[0].pre - 1)},甲烷增加了 ${pct(G[1].now / G[1].pre - 1)},氧化亞氮增加了 ${pct(G[2].now / G[2].pre - 1)}。</p>
      <p><b>自然來源</b>也存在:火山與呼吸作用(CO<sub>2</sub>)、濕地與白蟻(甲烷),以及土壤細菌(N<sub>2</sub>O)。冰芯顯示,在工業化之前的 800,000 年間,CO<sub>2</sub> 一直維持在約 180 到 300 ppm 之間。</p>`,
    cam: { target: [ST.keel - 0.8, 0.3, 0], az: -4, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keel',
    fig: "基林曲線",
  },
  {
    kicker: '9.5', title: "全球氣候變遷", sub: "一個暖化的行星,以及隨之而來的後果",
    body: `
      <p class="lede">地球的氣候在整個歷史中不斷變化,但 1800 年代後期以來的暖化,發生的速度遠比過去的自然變化快得多,而且與溫室氣體的增加相吻合。</p>
      <p><b>紀錄。</b>長條是 NASA 的全球平均溫度,每年都與 1951–1980 年的平均值相比。有紀錄以來最暖的一年是 ${M.WARMEST} 年,為 ${sgn(M.tempYear(M.WARMEST))} °C;與 1880–1900 年相比,約暖了 ${F(M.WARM_VS_EARLY, 1)} °C。單一年份會有波動(聖嬰年偏暖),但自 1970 年代以來,每一個十年都比前一個十年更暖。</p>
      <p><b>影響。</b></p>
      <p>• <b>海平面上升</b>,因為海水變暖時會膨脹,冰川與冰蓋也會融化,淹沒沿海濕地並使沿海人口遷離。</p>
      <p>• <b>天氣變得更極端:</b>更多熱浪、更劇烈的乾旱和更強的豪雨;更強的風暴。</p>
      <p>• <b>物種遷移</b>到更靠近極地和更高的山上,季節性的時間點(開花、遷徙)也改變。蚊子等疾病病媒擴散到新的地方。</p>
      <p>• <b>兩極暖化得最快。</b>海冰融化露出深色的海洋,吸收更多陽光並進一步變暖:這是一個<b>正回饋循環</b>。融化的永凍土釋放 CO<sub>2</sub> 與甲烷,是另一個。</p>
      <p>• <b>海洋環流</b>可能減慢,因為融化的淡水稀釋了下沉並驅動溫鹽環流的冷鹹水。</p>
      <p><b>過去氣候的證據</b>來自冰芯(氣泡中保存著古代的大氣;氧同位素記錄溫度)、樹木年輪與沉積物。</p>`,
    cam: { target: [ST.temp - 0.6, -0.5, 0], az: -4, el: 4, dist: 33 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "全球溫度紀錄",
  },
  {
    kicker: '9.6', title: "海洋暖化", sub: "大部分多餘的熱量去了哪裡",
    body: `
      <p class="lede">自 1971 年以來,海洋吸收了溫室氣體所留住的多餘熱量中的約 ${pct(M.OCEAN_HEAT)}(IPCC,2021)。</p>
      <p><b>珊瑚白化。</b>造礁珊瑚是動物,與牠們組織中的藻類<b>蟲黃藻</b>共生。藻類行光合作用並給珊瑚糖;珊瑚則給牠們庇護與養分(互利共生)。當水溫比平常最暖的月份高約 1 °C 並持續時,受壓力的珊瑚會排出牠的藻類而變白。如果高溫很快過去,藻類可以在數週到數月內回來;如果持續下去,珊瑚就會餓死,礁上的許多物種也失去棲地。</p>
      <p><b>圖解。</b>一隻位於假設礁岩上的珊瑚蟲,該礁岩最暖月份的平均溫度為 ${M.REEF.mmm} °C。當水溫超過 ${M.BLEACH_AT} °C 時,藻類(藍色)離開,珊瑚蟲變得蒼白;當水溫降低時,它們又回來。</p>
      <p><b>較暖的水的其他影響。</b></p>
      <p>• 暖水所含的溶氧較少,因此魚類與其他動物可呼吸的氧氣變少。</p>
      <p>• 物種移向極地或較深的水域;無法移動的物種,或獵物移動了的物種,數量會下降。</p>
      <p>• 水變暖時會膨脹,使海平面上升。</p>
      <p>• 海冰縮小,奪走了在海冰上狩獵或繁殖的物種的棲地,如北極熊與海豹。</p>`,
    cam: { target: [ST.reef - 0.6, -0.5, 0], az: 10, el: 12, dist: 28 }, lit: 'algae', look: {}, scene: 'reef',
    fig: "一次珊瑚白化",
  },
  {
    kicker: '9.7', title: "海洋酸化", sub: "CO₂ 溶入海水",
    body: `
      <p class="lede">海洋吸收了人類排放的 CO<sub>2</sub> 的約四分之一。這減緩了暖化,但使海水變得更酸。</p>
      <p><b>化學反應。</b>CO<sub>2</sub> 溶解並與水反應形成碳酸,碳酸再釋放出一個氫離子:</p>
      <div class="eq">${tex(String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`)}</div>
      <div class="eq">${tex(String.raw`\text{H}_2\text{CO}_3 \rightarrow \text{H}^+ + \text{HCO}_3^-`)}</div>
      <p>更多的 H<sup>+</sup> 意味著 pH 降低。表層海水的 pH 已從工業化之前的約 ${M.PH.pre} 降到今天的約 ${M.PH.now}(IPCC,2021)。pH 尺度是對數的,所以</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{\text{now}}}{[\text{H}^+]_{\text{before}}} = 10^{${M.PH.pre} - ${M.PH.now}} \approx ${F(M.H_FACTOR)}`)}</div>
      <p>氫離子約多了 ${pct(M.H_FACTOR - 1)}(通常四捨五入為 30%)。</p>
      <p><b>為什麼貝殼受害。</b>圖中,氫離子(紅色)與一個碳酸根離子結合,把它變成碳酸氫根:</p>
      <div class="eq">${tex(String.raw`\text{H}^+ + \text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`)}</div>
      <p>珊瑚、蛤、牡蠣、海膽與一些浮游生物,利用 Ca<sup>2+</sup> 與 CO<sub>3</sub><sup>2−</sup> 以碳酸鈣 CaCO<sub>3</sub> 建造牠們的殼與骨骼。水中的碳酸根變少時,建造貝殼需要更多能量,而在酸度夠高的水中,現有的貝殼還會溶解。由於這些動物支撐著許多海洋食物網,而且珊瑚礁庇護著約四分之一的海洋物種,損失會向外擴散。</p>
      <p>酸化是由空氣中增加的 CO<sub>2</sub> 造成的,主要來自燃燒化石燃料;唯一持久的解決辦法是減少排放。</p>`,
    cam: { target: [ST.acid, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'hion', look: {}, scene: 'acid',
    fig: "碳酸與碳酸根",
  },
  {
    kicker: '9.8', title: "入侵種", sub: "被引入後擴散並占據環境的物種",
    body: `
      <p class="lede">入侵種是指被人類有意或無意地帶到某個地方後,迅速擴散並危害原生物種、生態系或經濟的物種。</p>
      <p><b>牠們為什麼成功。</b>入侵者常常是<b>廣食性種</b>和 <b>r 選擇</b>的物種:牠們什麼都吃、能耐受許多條件,而且繁殖早又頻繁。在新的地方,牠們擺脫了在原產地制約牠們的掠食者、寄生蟲與競爭者。牠們在競爭中勝過或吃掉原生物種,並可能改變棲地本身。</p>
      <p><b>圖</b>(假設):一個入侵者抵達港口,一個斑塊一個斑塊地向外擴散。牠的擴散遵循 S 形曲線:先是只有少數個體建立族群的遲滯期,然後快速擴散,接著隨著牠占滿可用的棲地而趨緩。這就是為什麼<b>早期偵測與快速反應</b>最重要:族群還小時,防治成本最低。</p>
      <table class="data">
        <tr><th>入侵種</th><th>如何抵達</th><th>危害</th></tr>
        <tr><td>斑馬貽貝</td><td>船舶壓艙水,五大湖,1980 年代</td><td>濾食浮游生物、堵塞取水管、悶死原生貽貝</td></tr>
        <tr><td>葛藤</td><td>種植於美國南部以控制侵蝕</td><td>爬滿並遮蔽原生樹木</td></tr>
        <tr><td>亞洲鯉魚</td><td>引進以清理水產養殖池</td><td>與原生魚類競爭浮游生物並勝出</td></tr>
        <tr><td>光臘瘦吉丁蟲</td><td>藏在木質包裝材料中</td><td>已殺死數億棵白蠟樹</td></tr>
        <tr><td>蔗蟾蜍</td><td>在澳洲被放出以防治甲蟲</td><td>毒死吃牠的原生掠食者</td></tr>
      </table>
      <p><b>防治。</b>檢查並清潔壓艙水、船隻與貨物;以人工移除、誘捕或除草劑清除入侵者;並在謹慎的前提下引入天敵(生物防治),但天敵本身也可能成為入侵種,蔗蟾蜍就是如此。</p>`,
    cam: { target: [ST.inv - 1.0, -1.0, 0], az: -4, el: 18, dist: 40 }, lit: 'invader', look: {}, scene: 'inv',
    fig: "一個正在擴散的入侵者",
  },
  {
    kicker: '9.9', title: "瀕危物種", sub: "哪些物種面臨風險,以及牠們如何受到保護",
    body: `
      <p class="lede">一個物種在其全部或大部分分布範圍內有滅絕的風險時,稱為瀕危;很可能成為瀕危時,稱為受威脅。</p>
      <p><b>誰面臨風險。</b>飲食或棲地特化、分布範圍小、繁殖率低(K 選擇的物種,如大型哺乳動物與鳥類),或需要大片領域的物種受害最重。人類視為食物、戰利品或藥材的物種也是如此。</p>
      <p><b>原因</b>主要是棲地喪失,其次是入侵種、過度捕獵(包括盜獵)、污染與氣候變遷。</p>
      <p><b>保護。</b></p>
      <p>• 《<b>瀕危物種法</b>》(美國,1973)列出瀕危與受威脅物種,禁止傷害牠們,並保護牠們的關鍵棲地。</p>
      <p>• <b>CITES</b>(1973,國際性)管制瀕危物種及其部分(如象牙)的貿易。</p>
      <p>• 保護區、人工圈養繁殖與野放,以及棲地復育。</p>
      <p><b>圖:白頭海雕。</b>噴灑在作物上的 DDT 沿食物鏈被生物放大,體內含量高的白頭海雕會產下蛋殼很薄而易碎的蛋。到 ${M.EAGLE[0][0]}年,在美國本土 48 州只知道有 ${k(M.EAGLE[0][1])} 對築巢的白頭海雕。美國在 1972 年禁用 DDT,白頭海雕也受《瀕危物種法》保護後,數量恢復了:到 ${M.EAGLE[1][0]}年有 ${k(M.EAGLE[1][1])} 對,是當時的 ${Math.round(M.EAGLE_X)} 倍,那時牠被自名單中移除(美國魚類及野生動物管理局)。${M.EAGLE[2][0]}年的空中調查估計有 ${k(M.EAGLE[2][1])} 對。長條使用對數尺度:每條格線是下一條的十倍。</p>`,
    cam: { target: [ST.eagle - 0.8, 0, 0], az: -4, el: 4, dist: 32 }, lit: 'pairs', look: {}, scene: 'eagle',
    fig: "白頭海雕的復育",
  },
  {
    kicker: '9.10', title: "人類對生物多樣性的衝擊", sub: "棲地喪失、碎裂化,以及如何減緩它們",
    body: `
      <p class="lede">生物多樣性的主要威脅可歸納為 <b>HIPPCO</b>:棲地破壞(Habitat destruction)、入侵種(Invasive species)、人口成長(Population growth)、污染(Pollution)、氣候變遷(Climate change)與過度利用(Overexploitation)。</p>
      <p><b>棲地碎裂化。</b>道路、農場、伐木與城市把大片棲地切成小而孤立的斑塊。每切一刀都增加邊緣。靠近邊緣處有更多光、風與乾燥,也有更多掠食者、寄生蟲與入侵種;需要森林深處內部環境的物種無法在那裡生活。</p>
      <p><b>圖</b>(假設):一片 ${Fr.L} km × ${Fr.L} km 的森林,${M.AREA} km²,邊緣效應深入 ${Fr.d} km。完整時,它的內部面積是 (${Fr.L} − 2 × ${Fr.d})² = ${M.INT_WHOLE} km²。兩條道路把它切成四個 ${Fr.L / 2} km 見方的區塊,每個的內部面積為 (${Fr.L / 2} − 2 × ${Fr.d})² = ${(Fr.L / 2 - 2 * Fr.d) ** 2} km²:</p>
      <div class="eq">${tex(String.raw`4 \times ${(Fr.L / 2 - 2 * Fr.d) ** 2} = ${M.INT_CUT}\ \text{km}^2`)}</div>
      <div class="eq">${tex(String.raw`\frac{${M.INT_WHOLE} - ${M.INT_CUT}}{${M.INT_WHOLE}} \times 100 = ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}\%\ \text{lost}`)}</div>
      <p>道路幾乎不占面積,但內部棲地卻消失了 ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}%。小而孤立的斑塊也只能容納小族群,它們會喪失遺傳多樣性,也容易被消滅(島嶼生物地理學,2.3)。</p>
      <p><b>其他壓力。</b>過度利用(過度捕撈、盜獵、寵物貿易);污染;氣候變遷使棲地移動得比物種跟得上的速度還快;以及馴化與單一栽培農業,縮減了作物與家畜的遺傳多樣性。</p>
      <p><b>減緩損失的方法。</b>保護大型保留區;以<b>棲地廊道</b>連結各斑塊,使動物能夠移動、族群能夠混合;在道路上方與下方設置野生動物通道;復育已失去的棲地;以及永續的土地利用,例如選擇性伐木而不是皆伐。</p>`,
    cam: { target: [ST.frag, -2.2, 0], az: 18, el: 40, dist: 31 }, lit: 'interior', look: {}, scene: 'frag',
    fig: "邊緣與內部棲地",
  },
];

const T = s => M.water(s.c);
export const PLATES = {
  ground: { text: "地表吸收陽光,而且因為溫暖,會輻射出紅外線。它越暖,輻射得越多。", facts: () => [["吸收的陽光", `${BU.absSurface} W/m²`], ["放出的紅外線", `${BU.surfaceIR} W/m²`]] },
  atmos: { text: "氮和氧占乾燥空氣的 99%,幾乎不吸收紅外線。溫室效應來自少數會吸收紅外線的氣體。", facts: () => [["它吸收的陽光", `${BU.absAtm} W/m²`]] },
  ghg: { text: "由三個或更多原子組成的分子(CO₂、H₂O、CH₄、N₂O)吸收紅外線時會振動,然後向隨機的方向重新輻射:向上進入太空,或向下回到地面。", facts: () => [["甲烷的 GWP", `${M.gwp('ch4')}`], ["氧化亞氮的 GWP", `${M.gwp('n2o')}`]] },
  sun: { text: "陽光大部分是可見光,空氣讓它通過。約 30% 被反射;其餘的使空氣和地面變暖。", facts: () => [["入射,平均", `${BU.incoming} W/m²`], ['reflected', `${BU.reflected} W/m²`]] },
  ir: { text: "地表輻射出紅外線。有一些通過沒有氣體吸收的空隙逃入太空;大部分在大氣中被攔截。(圖中的通道是示意性的。)", facts: () => [["來自地表", `${BU.surfaceIR} W/m²`], ["離開進入太空", `${BU.outIR} W/m²`]] },
  back: { text: "被溫室氣體與雲向下重新輻射的紅外線:這就是溫室效應。溫室氣體越多,這部分就越多。", facts: () => [["回到地表", `${BU.backIR} W/m²`], ["地表,沒有溫室效應時", `${F(M.T_BARE_C, 0)} °C`], ["地表，隨之", `約 ${M.T_MEAN_C} °C`]] },
  cfc: { text: "CFC-11（CFCl₃），曾用於氣霧罐和泡棉。它在低層大氣中不起反應，所以能存活到足以到達平流層。", facts: () => [["氯原子", '3']] },
  uv: { text: "強紫外線（UV-C）只存在於平流層高處，能量足以打斷碳—氯鍵。", facts: () => [] },
  cl: { text: "游離氯。它從 O₃ 奪走一個氧，再把氧交給一個游離的 O 原子形成 O₂，然後又準備好重新開始：是一種催化劑。", facts: s => [['step', M.ozStep(s.c)], ["每個 Cl 破壞的 O₃", `over ${k(M.OZONE.perCl)}`]] },
  o3: { text: "臭氧吸收 UV-B 和 UV-C，保護地面上的生命免受 DNA 損傷。", facts: () => [['layer', `${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km 高`]] },
  oatom: { text: "當紫外線分解 O₂ 和 O₃ 時，平流層中會產生游離氧原子。ClO 遇到其中一個，就把自己的氧交給它。", facts: () => [] },
  cfc12: { text: "CFC-12（CCl₂F₂），曾是冰箱和汽車冷氣最常用的冷媒。", facts: () => [["GWP（100 年）", k(M.gwp('cfc12'))], ["已被禁用，依據", `蒙特婁議定書，${M.MONTREAL} 年`]] },
  hfc: { text: "HFC-134a 只含碳、氫和氟。沒有氯，所以不會破壞臭氧；但它的溫室效應很強。", facts: () => [["GWP（100 年）", k(M.gwp('hfc'))], ["逐步減量，依據", `基加利修正案，${M.KIGALI} 年`]] },
  freecl: { text: "從 CFC 釋出的每個氯，都可以破壞數千個臭氧分子。", facts: () => [] },
  uv2: { text: "同樣的紫外線會照到兩種分子；只有含氯的那一種會釋出臭氧破壞者。", facts: () => [] },
  keel: { text: "夏威夷冒納羅亞每月的 CO₂：年平均值（NOAA，1959–2025）疊加上 2015–2024 年的平均季節循環。", facts: s => { const t = M.keelT(s.c); return [['year', F(t, 1)], ['CO₂', `${F(M.co2(t), 1)} ppm`]]; } },
  trend: { text: "年平均值。每十年上升得更快。", facts: () => [['1960s', `${F(M.RATE_FIRST)} ppm/yr`], [`${M.CO2_Y1 - 10}–${M.CO2_Y1}`, `${F(M.RATE_LAST)} ppm/yr`]] },
  warm: { text: "比 1951–1980 年平均值更暖的年份（NASA GISTEMP v4）。自 1980 年以來，幾乎每一年都是。", facts: s => { const y = Math.min(Math.floor(M.tempT(s.c)), M.T_Y1); return [['year', `${y}`], ['anomaly', `${sgn(M.tempYear(y))} °C`]]; } },
  cool: { text: "比 1951–1980 年平均值更冷的年份。它們幾乎全都在 1980 年之前。", facts: () => [] },
  zero: { text: "1951–1980 年的全球平均溫度，是 NASA 每年量測的基準線。", facts: () => [] },
  skeleton: { text: "珊瑚蟲以碳酸鈣建造骨骼。一層又一層，歷經數百年，形成珊瑚礁。", facts: () => [] },
  polyp: { text: "一隻珊瑚蟲，一種與水母有親緣關係的動物。它的顏色主要來自組織內的藻類；沒有藻類時是白色的。", facts: s => [["剩下的藻類", pct(1 - M.expelled(T(s)))]] },
  algae: { text: "蟲黃藻：行光合作用的藻類，提供珊瑚大部分的食物。珊瑚受到熱壓力時，會把它們排出。", facts: s => [['water', `${F(T(s), 1)} °C`], ['expelled', pct(M.expelled(T(s)))]] },
  thermo: { text: `一個假設的珊瑚礁，最暖月份平均為 ${M.REEF.mmm} °C。比這高出約 1 °C 就開始白化。`, facts: s => [['water', `${F(T(s), 1)} °C`], ['threshold', `${M.BLEACH_AT} °C`]] },
  sea: { text: "海水會吸收空氣中的 CO₂。空氣中的 CO₂ 越多，溶解的就越多。", facts: () => [["工業化前的 pH", `about ${M.PH.pre}`], ["目前 pH", `about ${M.PH.now}`]] },
  shell: { text: "碳酸鈣的外殼和骨骼是由 Ca²⁺ 和 CO₃²⁻ 建造的。碳酸根離子減少，使建造更困難。", facts: () => [] },
  co2in: { text: "一個來自空氣的 CO₂ 分子。它與水結合形成碳酸 H₂CO₃。", facts: s => [['step', M.acStep(s.c)]] },
  water: { text: "水與 CO₂ 結合形成碳酸；水的氧成為酸的第三個氧。", facts: () => [] },
  hion: { text: "碳酸釋出的氫離子。它降低 pH，並且會捕捉碳酸根離子。", facts: s => [['step', M.acStep(s.c)], ["工業化以來的 H⁺", `增加約 ${pct(M.H_FACTOR - 1)}`]] },
  carb: { text: "一個碳酸根離子，正要前往形成外殼，直到氫離子把它變成碳酸氫根，外殼無法利用它。", facts: () => [] },
  land: { text: "一片原生棲地景觀（假設的），分割成多個區塊，以追蹤擴散情形。", facts: s => [["被入侵的區塊", `${M.invCells(M.invT(s.c))} of ${M.INV_N}`]] },
  port: { text: "大多數入侵始於貨物和人員抵達的地方：港口、道路、花園和寵物店。", facts: () => [] },
  natives: { text: "在入侵者占據原生物種的空間、光線、食物或水的地方，原生物種的數量縮減。", facts: () => [] },
  invader: { text: "入侵者：繁殖迅速又沒有天敵，從抵達的地方向外擴散。", facts: s => { const t = M.invT(s.c); return [["抵達後的年數", F(t, 1)], ["被入侵的比例", pct(M.invaded(t))]]; } },
  spread: { text: "景觀被入侵的比例：先是遲滯期，接著快速擴散，當剩下可占據的空間很少時進入平穩期。", facts: s => { const t = M.invT(s.c); return [['years', F(t, 1)], ['share', pct(M.invaded(t))]]; } },
  pairs: { text: `美國本土 48 州的白頭海鵰築巢對數（USFWS）。${M.EAGLE[2][0]} 年的數字是空中調查的估計值，與早期的巢數計數方法不同。`, facts: () => M.EAGLE.map(([y, n]) => [`${y}`, k(n)]) },
  laws: { text: "DDT 於 1972 年在美國被禁用；1973 年的《瀕危物種法》保護了這種鵰及其巢。牠於 2007 年被除名。", facts: () => [] },
  forest: { text: `一片假設的正方形森林，邊長 ${Fr.L} km。`, facts: () => [['area', `${M.AREA} km²`]] },
  edge: { text: `邊緣棲地：距邊緣 ${Fr.d} km 以內，光、風、捕食者和入侵者都能到達。`, facts: s => [["邊緣面積", `${F(M.AREA - M.interiorNow(M.cut(s.c)), 0)} km²`]] },
  interior: { text: "內部棲地，遠離任何邊緣：深林物種所需要的。它縮小的速度比森林面積快得多。", facts: s => [['interior', `${F(M.interiorNow(M.cut(s.c)), 0)} km²`], ["整片森林", `${M.INT_WHOLE} km²`], ["切成四塊", `${M.INT_CUT} km²`]] },
  roads: { text: "橫越森林的兩條道路。它們占的面積很小，但在每條路的兩側都增加了邊緣。", facts: () => [] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 21,000
const pct = x => `${Math.round(x * 100)}%`;
const hr = h => `${h % 12 === 0 ? 12 : Math.floor(h % 12)}${h % 1 ? ':30' : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const I = M.INV, R = M.RADON, A = M.ACID, N = M.NOISE;

export const PAGES = [
  {
    kicker: "第 7 章", title: "大氣污染", sub: "煙霧、逆溫與酸雨",
    body: `
      <p class="lede">空氣污染是指空氣中任何濃度高到足以危害人類、其他生物或物質的物質。大部分來自燃燒燃料:發電廠的煤,以及車輛的汽油與柴油。</p>
      <p>圖中的燃煤發電廠與汽車排放出氣體與微粒。有些在離開煙囪或排氣管時就已有害,其他的則在空氣中發生變化:在下風處,於陽光和潮濕的空氣中,二氧化硫變成硫酸液滴,二氧化氮則促成臭氧(紅色)的形成。</p>
      <p>本章追蹤這些污染物。它把污染物分成一次與二次,說明陽光如何造成光化學煙霧,一層暖空氣如何將它困住,以及微粒與氡等室內污染物如何危害健康。接著談到減少排放的裝置與法律、酸雨,以及噪音。</p>`,
    cam: { target: [ST.stack + 1.2, 4.4, 0], az: 12, el: 10, dist: 54 }, lit: 'plant', look: {}, scene: 'stack',
    fig: "來自發電廠與汽車的污染物",
  },
  {
    kicker: '7.1', title: "空氣污染導論", sub: "一次與二次污染物,以及《清潔空氣法》",
    body: `
      <p class="lede"><b>一次污染物</b>是從自然或人為來源直接釋放到空氣中的。<b>二次污染物</b>則是一次污染物彼此之間,或與空氣中的其他物質(如水、氧氣或陽光)反應而形成的。</p>
      <p><b>燃燒化石燃料。</b>燃煤會釋放二氧化碳、二氧化硫、汞等有毒金屬以及微粒。燃燒任何化石燃料都會釋放氮氧化物(NO<sub>x</sub>)、一氧化碳、碳氫化合物與懸浮微粒。二氧化硫來自燃料中的硫:尤其是煤,以及柴油。</p>
      <p>氮氧化物導致臭氧與光化學煙霧,並在大氣中變成硝酸,造成酸雨。圖中,NO<sub>2</sub> 在下風處變成臭氧(O<sub>3</sub>),SO<sub>2</sub> 變成硫酸(H<sub>2</sub>SO<sub>4</sub>):兩者都是二次污染物。</p>
      <table class="data">
        <tr><th>污染物</th><th>種類</th><th>主要來源</th></tr>
        <tr><td>CO<sub>2</sub>、CO</td><td>一次</td><td>化石燃料與木材的燃燒</td></tr>
        <tr><td>SO<sub>2</sub></td><td>一次</td><td>煤、柴油;火山</td></tr>
        <tr><td>NO<sub>x</sub></td><td>一次</td><td>車輛、發電廠;閃電</td></tr>
        <tr><td>懸浮微粒</td><td>一次</td><td>燃燒、沙塵;野火</td></tr>
        <tr><td>近地面的 O<sub>3</sub></td><td>二次</td><td>陽光下的 NO<sub>x</sub> 與 VOC</td></tr>
        <tr><td>H<sub>2</sub>SO<sub>4</sub>、HNO<sub>3</sub></td><td>二次</td><td>SO<sub>2</sub> 與 NO<sub>x</sub> 和水及氧氣反應</td></tr>
      </table>
      <p><b>《清潔空氣法》</b>(${M.CAA_YEAR})讓美國環境保護署(EPA)為六種<b>準則污染物</b>訂定空氣品質標準:${M.CRITERIA.join(', ')}。根據該法,EPA 逐步淘汰了汽油中的鉛,美國空氣中的鉛在 1980 到 2023 年間減少了約 ${pct(M.LEAD_DROP)}。</p>`,
    cam: { target: [ST.stack + 1.4, 4.6, 0], az: -6, el: 8, dist: 50 }, lit: 'sulf', look: {}, scene: 'stack',
    fig: "一次與二次污染物",
  },
  {
    kicker: '7.2', title: "光化學煙霧", sub: "氮氧化物、VOC 與陽光生成臭氧",
    body: `
      <p class="lede"><b>光化學煙霧</b>是氮氧化物與揮發性有機化合物在高溫與陽光下反應而形成的。它的主要產物是近地面的臭氧,還有過氧乙醯硝酸酯(PAN)等其他刺激物。</p>
      <p><b>揮發性有機化合物</b>(VOC)是在室溫下就會蒸發的含碳化合物:汽油、甲醛、油漆溶劑。樹木是自然來源。</p>
      <p><b>反應。</b>陽光(波長低於約 ${M.WAVE.NO2} nm)使二氧化氮分裂,自由的氧原子再與一個 O<sub>2</sub> 分子結合:</p>
      <div class="eq">${tex(String.raw`\mathrm{NO_2} \xrightarrow{\text{sunlight}} \mathrm{NO + O} \qquad \mathrm{O + O_2 \rightarrow O_3}`)}</div>
      <p>單憑這個反應,幾乎產生不了臭氧,因為 NO 破壞臭氧的速度和它形成的速度一樣快(上方的通道):</p>
      <div class="eq">${tex(String.raw`\mathrm{NO + O_3 \rightarrow NO_2 + O_2}`)}</div>
      <p>有 VOC 時,陽光使 VOC 產生自由基(RO<sub>2</sub>),在不消耗臭氧的情況下把 NO 變回 NO<sub>2</sub>(下方的通道)。循環每轉一圈,就留下一個臭氧分子,臭氧於是累積起來。</p>
      <div class="eq">${tex(String.raw`\mathrm{RO_2 + NO \rightarrow RO + NO_2}`)}</div>
      <p><b>地點與時間。</b>煙霧在車輛眾多的城市、炎熱晴朗而無風的日子最嚴重。它會造成呼吸問題、使氣喘惡化、刺激眼睛,並損害植物葉片,降低作物產量。減少氮氧化物與 VOC 的排放可以減輕煙霧。</p>
      <p>平流層高處的臭氧保護生命免受紫外線傷害(第 9 單元)。在近地面,同樣的分子卻是污染物。</p>`,
    cam: { target: [ST.smog - 0.6, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'laneB', look: {}, scene: 'smog',
    fig: "臭氧的生成與破壞",
  },
  {
    kicker: '7.2', title: "煙霧瀰漫的一天", sub: "早上是 NO,下午是臭氧",
    body: `
      <p class="lede">在城市中的晴天,光化學煙霧的各種污染物會先後達到高峰。</p>
      <p>圖是一個具有典型形狀的假設夏日。來自排氣管的<b>一氧化氮</b>(NO)在早晨的尖峰時段達到高峰,約在 ${hr(M.PEAK.NO)}。隨著它與空氣中的氧氣反應,<b>二氧化氮</b>在幾個小時後達到高峰,約在 ${hr(M.PEAK.NO2)}。<b>臭氧</b>隨著陽光增強和 NO<sub>2</sub> 累積而增加,在午後達到高峰,約在 ${hr(M.PEAK.O3)},這裡是 ${M.O3_PEAK} ppb,高於 EPA 的標準 ${M.O3_STD} ppb。</p>
      <p>日落後不再產生臭氧,晚間的 NO 還會破壞剩下的臭氧(NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub>),所以臭氧在夜間下降。</p>
      <p>夏季的臭氧濃度比冬季高,因為有更多陽光和熱量推動這些反應。</p>`,
    cam: { target: [ST.day, 0.2, 0], az: 0, el: 4, dist: 36 }, lit: 'dO3', look: {}, scene: 'day',
    fig: "一天中的煙霧",
  },
  {
    kicker: '7.3', title: "熱逆溫", sub: "暖空氣覆蓋冷空氣,困住污染",
    body: `
      <p class="lede">正常情況下,空氣隨高度降溫,平均每公里約降 ${I.lapse} °C。在地面被加熱的空氣上升,帶著污染物向上並將它們散開。</p>
      <p>在<b>熱逆溫</b>中,近地面的這種梯度反了過來:地表的空氣比上方的空氣更冷。冷空氣比暖空氣密度大,因此無法穿過暖空氣層上升,這層暖空氣就像一個蓋子。煙霧與懸浮微粒被困在近地面,人們正是在那裡呼吸它們。</p>
      <p>在圖中假設的剖面裡,逆溫最強時地面是 ${F(M.T_SURF, 0)} °C,而 ${I.top} m 處的空氣是 ${F(M.T_TOP)} °C:上方較暖。煙不會升得比逆溫層頂部更高。當逆溫減弱時,剖面又傾斜回來,煙就能自由上升。</p>
      <p><b>成因。</b>在晴朗無風的夜晚,地面迅速散失熱量,並使接觸它的空氣變冷。冷空氣也會流入山谷。位於山谷或被群山環繞的盆地中的城市,如洛杉磯、墨西哥城和鹽湖城,經常出現逆溫。陽光加熱地面或風可以將逆溫破壞。</p>
      <p><b>影響。</b>被困住的污染造成呼吸問題。${M.LONDON.year}年 12 月,在倫敦,逆溫把煤煙困在城市上空 ${M.LONDON.days} 天,約有 ${k(M.LONDON.deaths)} 人死亡。</p>`,
    cam: { target: [ST.inv - 1.0, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'warm', look: {}, scene: 'inv',
    fig: "熱逆溫",
  },
  {
    kicker: '7.4', title: "大氣中的 CO₂ 與懸浮微粒", sub: "自然來源、PM₁₀ 與 PM₂.₅,以及霾",
    body: `
      <p class="lede">二氧化碳和微粒既來自自然界,也來自人類活動。</p>
      <p><b>二氧化碳</b>自然來自細胞呼吸、分解作用與火山爆發;人類則透過燃燒化石燃料與森林增加它。在冒納羅亞,${M.CO2PPM.year}年的平均值為 ${M.CO2PPM.now} ppm,而工業革命之前約為 ${M.CO2PPM.pre} ppm。</p>
      <p><b>懸浮微粒</b>(PM)是懸浮在空氣中的固體或液體顆粒。自然來源包括沙塵、海鹽、花粉、火山灰與野火煙霧;人為來源包括燃燒煤、柴油與木材、營建與農業。</p>
      <p>微粒依直徑分類。<b>PM<sub>10</sub></b> 的直徑為 ${M.PM.pm10} µm 或更小,會停留在鼻、喉與上呼吸道。<b>PM<sub>2.5</sub></b> 的直徑為 ${M.PM.pm25} µm 或更小,能深入肺部,甚至進入血液,造成呼吸道與心臟疾病。</p>
      <p>圖中把它們與一根約 ${M.PM.hair} µm 寬的人類頭髮按比例並排畫出。頭髮截面的面積是 PM<sub>2.5</sub> 顆粒的 ${M.HAIR_PM25} 倍,而 PM<sub>10</sub> 顆粒的體積是 PM<sub>2.5</sub> 顆粒的 ${M.PM10_PM25_VOL} 倍。</p>
      <p><b>霾。</b>微粒吸收並散射陽光,所以充滿微粒的空氣看起來朦朧,能見度下降。到達地面及地面植物的光線也會減少。</p>`,
    cam: { target: [ST.pm + 0.6, 0.5, 0], az: 0, el: 6, dist: 40 }, lit: 'pm25', look: {}, scene: 'pm',
    fig: "按比例繪製的微粒,以及霾",
  },
  {
    kicker: '7.5', title: "室內空氣污染物", sub: "氡、一氧化碳、VOC、鉛與石綿",
    body: `
      <p class="lede">室內空氣可能比室外空氣污染更嚴重:人們大部分時間都待在室內,而污染物會在空氣不流通的地方累積。</p>
      <p><b>自然來源</b>包括氡、黴菌與灰塵。<b>人為來源</b>包括隔熱材料(舊建築中的石綿)、來自家具、嵌板、地毯與膠水的甲醛等 VOC,以及來自舊油漆(在美國住宅中於 ${M.LEAD_PAINT}年禁用)與舊水管的鉛。</p>
      <p>來自爐灶、暖爐與室內燃燒的<b>一氧化碳</b>是一種<b>窒息劑</b>:它與血紅素的結合比氧氣更緊密,使血液攜帶的氧氣減少。它沒有顏色也沒有氣味;偵測器可以發出警報。</p>
      <p>在開發中國家,許多家庭在通風不良的室內以木材、木炭、糞便或煤炭烹飪與取暖,使空氣中充滿一氧化碳與微粒。WHO 估計,這種家戶空氣污染在 ${M.WHO_HH.year}年造成約 ${M.WHO_HH.deaths} 百萬人死亡。</p>
      <p><b>氡-222</b>是一種放射性氣體,由某些岩石與土壤中的鈾衰變而產生。它從土壤向上移動,透過地基與牆壁的裂縫、管線周圍的縫隙進入住宅,或溶在井水中。吸入它會導致肺癌:氡是美國僅次於吸菸的第二大肺癌成因,每年約造成 ${k(R.deaths)} 人死亡。EPA 建議在氡濃度達到 ${R.action} pCi/L 或以上時修補住宅;室內平均濃度為 ${R.indoor} pCi/L。</p>
      <p>圖中,氡在地下室累積到假設的 ${R.high} pCi/L,是行動值的 ${R.high / R.action} 倍。然後一台風扇把地板下的土壤氣體抽出,並排放到屋頂上方,濃度降到 ${R.low} pCi/L。封住裂縫與通風也有幫助。</p>`,
    cam: { target: [ST.radon + 0.3, -0.4, 0], az: 14, el: 6, dist: 40 }, lit: 'radon', look: {}, scene: 'radon',
    fig: "地下室中的氡",
  },
  {
    kicker: '7.6', title: "空氣污染物的減量", sub: "法律、節約、較潔淨的燃料與觸媒轉化器",
    body: `
      <p class="lede">空氣污染可以透過管制(排放限值與標準)、節約(減少燃料使用)、替代燃料,以及在廢氣離開排氣管或煙囪之前將其淨化的裝置來減少。</p>
      <p><b>管制。</b>《清潔空氣法》為準則污染物訂定標準。其 ${M.CAA_1990}年修正案限制了發電廠的二氧化硫排放量,並允許它們交易額度(總量管制與交易)。<b>節約</b>:大眾運輸、共乘、高效率的車輛與建築。<b>替代燃料</b>:天然氣、低硫燃料、再生電力。</p>
      <p>加油機上的<b>油氣回收噴嘴</b>會捕集汽車油箱在加油時逸出的油氣,也就是 VOC。</p>
      <p><b>觸媒轉化器</b>裝在車輛的排氣管中。鉑、鈀和銠塗在表面積極大的陶瓷蜂巢上。在它上面,一氧化碳、氮氧化物與未燃燒的碳氫化合物變成二氧化碳、氮、氧和水:</p>
      <table class="data">
        <tr><th>進入的污染物</th><th>觸媒上的反應</th></tr>
        <tr><td>一氧化碳</td><td>${M.CAT_EQ[0]}</td></tr>
        <tr><td>一氧化氮</td><td>${M.CAT_EQ[1]}</td></tr>
        <tr><td>碳氫化合物(此處為甲烷)</td><td>${M.CAT_EQ[2]}</td></tr>
      </table>
      <p>觸媒加速反應,但自己不會被消耗。鉛會塗覆並毀壞它,因此從 ${M.UNLEADED}年起,美國製造的裝有觸媒轉化器的汽車需要使用無鉛汽油。</p>`,
    cam: { target: [ST.cat, 0.4, 0], az: 14, el: 12, dist: 42 }, lit: 'honey', look: {}, scene: 'cat',
    fig: "觸媒轉化器",
  },
  {
    kicker: '7.6', title: "淨化煙囪排氣", sub: "靜電集塵器與洗滌器",
    body: `
      <p class="lede">燃煤發電廠在煙道氣離開煙囪之前,分階段對它進行淨化。</p>
      <p><b>靜電集塵器</b>利用電荷去除懸浮微粒。導線使氣體中的微粒帶電;帶相反電荷的板子則吸引它們。板子每隔一段時間被敲打,灰燼就落入集塵斗。集塵器可以去除 ${pct(M.ESP.eff)} 或以上的微粒,但無法去除氣體。</p>
      <p><b>洗滌器</b>從排放氣流中去除微粒或氣體。在<b>濕式洗滌器</b>中,噴出的石灰石漿液吸收二氧化硫:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + SO_2 \rightarrow CaSO_3 + CO_2}`)}</div>
      <p>亞硫酸鈣被氧化成石膏,可以賣來做石膏板。濕式石灰石洗滌器能捕集 ${pct(M.ESP.scrub)} 或以上的 SO<sub>2</sub>;圖中每 ${M.ESP.gas} 個分子中就有 ${M.ESP.gas - 1} 個被捕集。<b>乾式洗滌器</b>則改為噴灑乾燥的石灰或石灰石粉末。</p>
      <p>也可以在燃燒前減少硫,方法是選擇低硫煤或對煤進行洗選。氮氧化物則是靠以較低的溫度燃燒燃料來減少。</p>
      <p>這些裝置都不能去除二氧化碳:CO<sub>2</sub> 是燃燒碳的主要產物,而不是雜質。</p>`,
    cam: { target: [ST.esp - 0.6, 0.4, 0], az: 14, el: 8, dist: 36 }, lit: 'plates', look: {}, scene: 'esp',
    fig: "集塵器與洗滌器",
  },
  {
    kicker: '7.7', title: "酸雨", sub: "硫氧化物與氮氧化物以酸的形式落回地面",
    body: `
      <p class="lede">酸雨與酸沉降來自大氣中的氮氧化物與硫氧化物,有人為來源,也有自然來源。</p>
      <p>氮氧化物來自機動車輛與燃煤發電廠;二氧化硫主要來自燃煤發電廠。火山與閃電也增加一些。在空氣中,它們與水和氧氣反應,形成硫酸(H<sub>2</sub>SO<sub>4</sub>)與硝酸(HNO<sub>3</sub>),以雨、雪與霧的形式落下,或以乾燥顆粒的形式沉降。高煙囪和風會把它們帶到很遠的地方,所以酸沉降主要影響燃煤發電廠的下風處。</p>
      <p><b>有多酸。</b>潔淨的雨水略帶酸性,約為 pH ${A.clean},因為 CO<sub>2</sub> 溶解後形成碳酸。pH 低於 ${A.clean} 的雨水就是酸雨。pH 是對數尺度:pH ${A.rain} 的雨水,其氫離子濃度是潔淨雨水的 10<sup>${F(A.clean - A.rain)}</sup> 倍,約 ${Math.round(M.H_RATIO)} 倍。</p>
      <p><b>影響。</b>酸沉降使土壤與湖泊酸化。它使土壤中的鈣和鎂溶出,並釋放出會傷害魚鰓和植物根的鋁。許多物種無法在酸化的湖中生存:在 pH ${A.eggs} 時,大多數魚卵無法孵化。酸也腐蝕建築物、雕像(尤其是石灰岩和大理石)與金屬。</p>
      <p><b>基岩很重要。</b>石灰岩(碳酸鈣)中和酸,所以位於其上的湖泊保持接近中性:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + 2H^+ \rightarrow Ca^{2+} + CO_2 + H_2O}`)}</div>
      <p>花崗岩上的湖泊沒有這種緩衝。在圖中假設的暴風雨裡,石灰岩湖的 pH 從 ${F(A.limeA)} 變為 ${F(A.limeA - A.dropA)},而花崗岩湖則從 ${F(A.graniteB)} 降到 ${F(A.graniteB - A.dropB)},並失去了魚。洗滌器、低硫燃料以及 ${M.CAA_1990}的 SO<sub>2</sub> 上限可減少酸雨;向湖中加石灰只是治標。</p>`,
    cam: { target: [ST.acid, 3.2, 0], az: 6, el: 10, dist: 56 }, lit: 'rain', look: {}, scene: 'acid',
    fig: "兩座湖上的酸雨",
  },
  {
    kicker: '7.8', title: "噪音污染", sub: "分貝、聽力與野生動物",
    body: `
      <p class="lede"><b>噪音污染</b>是音量高到足以造成生理壓力與聽力損失的聲音。</p>
      <p><b>來源。</b>在城市:交通運輸(車流、飛機、火車)、營建,以及居家與工業活動。</p>
      <p><b>分貝。</b>聲音強度級以分貝(dB)在對數尺度上測量:每增加 10 dB,聲音強度為 10 倍,每增加約 3 dB,則為 2 倍。NIOSH 建議以 ${N.hours} 小時平均計,不超過 ${N.limit} dBA,且每高出 ${N.ex} dB,允許時間減半。</p>
      <div class="eq">${tex(String.raw`t_{\text{safe}} = \frac{${N.hours}\ \text{h}}{2^{(L - ${N.limit})/${N.ex}}}`)}</div>
      <p><b>距離。</b>小型聲源發出的聲音擴散到不斷增大的球面上,所以距離每加倍,音量下降約 ${F(M.PER_DOUBLE, 0)} dB。圖中的氣動破碎機在 ${N.r0} m 處為 ${N.L0} dB(假設):每天只能安全使用 ${Math.round(M.safeHours(N.L0) * 60)} 分鐘。它在 ${F(M.R_LIMIT)} m 處降到 ${N.limit} dB,在 ${N.rMax} m 處降到 ${F(M.level(N.rMax), 0)} dB。</p>
      <p><b>對野生動物的影響。</b>噪音使動物承受壓力,掩蓋牠們用來溝通或狩獵的聲音(鳥鳴、蝙蝠的回聲定位、鯨魚的叫聲),損害聽力,並可能改變遷徙路線。公路旁的隔音屏障、較安靜的引擎與分區規劃可減少噪音。</p>`,
    cam: { target: [ST.noise, 3.0, 0], az: 8, el: 12, dist: 44 }, lit: 'rings', look: {}, scene: 'noise',
    fig: "音量與距離",
  },
];

const Rlvl = s => M.radonLevel(s.c), ph = x => x.toFixed(1);
export const PLATES = {
  plant: { text: "燃煤會釋放 CO₂、二氧化硫、氮氧化物、微粒,以及汞等有毒金屬。", facts: () => [['from', "燃煤"]] },
  car: { text: "燃燒汽油或柴油會釋放氮氧化物、一氧化碳、碳氫化合物與微粒。", facts: () => [['from', "燃料燃燒"]] },
  sun1: { text: "陽光驅動了在下風處把 NO₂ 變成臭氧的反應：臭氧是二次污染物。", facts: () => [] },
  co2: { text: "二氧化碳：燃燒任何含碳燃料的主要產物。是一次污染物，也是溫室氣體。", facts: () => [['kind', 'primary']] },
  so2: { text: "二氧化硫，來自煤和柴油中的硫。在下風處會被氧化成硫酸。", facts: () => [['kind', 'primary'], ['becomes', 'H₂SO₄']] },
  no2: { text: "氮氧化物，由空氣中的氮在燃燒溫度下與氧結合而成。在陽光下會導致臭氧生成。", facts: () => [['kind', 'primary'], ['becomes', "O₃、HNO₃"]] },
  co: { text: "一氧化碳，來自不完全燃燒。它仍是一氧化碳：一次污染物。", facts: () => [['kind', 'primary']] },
  pm: { text: "懸浮微粒：直接排放的煤煙、灰和液滴。", facts: () => [['kind', 'primary']] },
  sulf: { text: "硫酸液滴：SO₂ 在潮濕空氣中氧化而成。從不直接排放，所以是二次污染物。", facts: () => [['kind', 'secondary'], ['from', "SO₂ + O₂ + H₂O"]] },
  o3: { text: "近地面的臭氧：由 NO₂、氧和陽光生成。是二次污染物。", facts: () => [['kind', 'secondary'], ['from', "NOₓ、VOC、陽光"]] },
  light: { text: `波長低於約 ${M.WAVE.NO2} nm 的陽光具有足夠的能量，可將 NO₂ 分解成 NO 和一個氧原子。`, facts: () => [] },
  voc: { text: "由揮發性有機化合物產生的自由基。它把一個氧原子交給 NO，生成 NO₂，而不消耗臭氧。", facts: () => [['reaction', "RO₂ + NO → RO + NO₂"]] },
  laneA: { text: "沒有 VOC 時：NO₂ 分解，O 原子生成臭氧，而 NO 又把臭氧破壞掉。循環回到起點，沒有得到臭氧。", facts: () => [["淨臭氧", '0']] },
  laneB: { text: "有 VOC 時：把 NO 轉回 NO₂ 的是自由基，而不是臭氧，所以循環每轉一圈就留下一個臭氧分子。", facts: () => [["淨臭氧", "每個循環 +1"]] },
  dNO: { text: "來自汽車排氣的一氧化氮：在早上尖峰時段最高。", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO', `${Math.round(M.NO(h))} ppb`]]; } },
  dNO2: { text: "二氧化氮，由 NO 與氧反應生成：在 NO 之後幾小時達到高峰。", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO₂', `${Math.round(M.NO2c(h))} ppb`]]; } },
  dO3: { text: "臭氧：在陽光下由 NO₂ 生成，在午後達到高峰，天黑後下降。", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['O₃', `${Math.round(M.O3(h))} ppb`], ['peak', `${M.O3_PEAK} ppb`]]; } },
  dStd: { text: `美國環保署（EPA）的臭氧標準：8 小時平均 ${M.O3_STD} ppb。`, facts: () => [['standard', `${M.O3_STD} ppb`]] },
  dSun: { text: "陽光驅動臭氧的生成，所以臭氧在白天上升，日落後下降。", facts: () => [] },
  normal: { text: `正常的剖面：高度每上升一公里，空氣約冷卻 ${I.lapse} °C。`, facts: () => [['ground', `${I.T0} °C`], [`${I.zMax} m`, `${F(M.temp(I.zMax, 0))} °C`]] },
  profile: { text: "現在的溫度。曲線隨高度向右傾斜之處，空氣向上變暖：這就是逆溫。", facts: s => { const q = M.invK(s.c); return [['ground', `${F(M.temp(0, q))} °C`], [`${I.top} m`, `${F(M.temp(I.top, q))} °C`]]; } },
  valley: { text: "山谷中的城鎮：山丘使冷空氣無法流走，所以逆溫很常見。", facts: () => [] },
  warm: { text: "在較冷空氣之上的暖層：像一個蓋子，下方較冷、較密的空氣無法穿過它上升。", facts: () => [['top', `${I.top} m`]] },
  cool: { text: "地面上冷而密的空氣，在晴朗無風的夜晚被地面冷卻。", facts: () => [] },
  smoke: { text: "煙只有在比周圍空氣暖時才會上升；在蓋子底下，它向側面擴散並滯留。", facts: s => [['ceiling', `${Math.round(M.ceiling(M.invK(s.c)))} m`]] },
  hair: { text: "一根人類頭髮，與顆粒按相同比例繪製。", facts: () => [['diameter', `${M.PM.hair} µm`]] },
  pm10: { text: "PM₁₀：可吸入的顆粒，直徑最大 10 µm，例如灰塵和花粉。它們停留在鼻子、喉嚨和上呼吸道。", facts: () => [['diameter', `≤ ${M.PM.pm10} µm`]] },
  pm25: { text: "PM₂.₅：直徑最大 2.5 µm 的細懸浮微粒，大多來自燃燒。它們可到達肺的最深處。", facts: () => [['diameter', `≤ ${M.PM.pm25} µm`], ["頭髮的面積除以這個值", `${M.HAIR_PM25}`]] },
  haze: { text: "懸浮在空氣中的顆粒（未按比例）。它們吸收並散射光線，我們看到的就是霾。", facts: () => [] },
  beam: { text: "陽光。遇到顆粒的光線會被散射到新的方向。", facts: () => [] },
  rock: { text: "花崗岩和某些頁岩含有微量的鈾，鈾衰變生成鐳，再生成氡。", facts: () => [["氡的半衰期", `${R.half} days`]] },
  soil: { text: "氡是氣體，所以會順著土壤的孔隙向上移動。", facts: () => [] },
  house: { text: "住宅內的氣壓常比土壤中略低，所以土壤氣體被吸入。", facts: () => [] },
  crack: { text: "地板和牆壁的裂縫，以及管線周圍的縫隙，讓氡進入地下室。", facts: () => [] },
  stove: { text: "爐灶、暖爐和加熱器不完全燃燒產生的一氧化碳：一種窒息性氣體。", facts: () => [] },
  sofa: { text: "甲醛和其他 VOC 從膠水、合成板材、家具布料和地毯中揮發出來。", facts: () => [] },
  paint: { text: "舊油漆和舊水管中的鉛會損害神經系統，對兒童尤其如此。", facts: () => [["美國住宅已禁用", `${M.LEAD_PAINT}`]] },
  insul: { text: "舊隔熱材料和地磚中的石綿纖維，吸入後會造成石綿肺和肺癌。", facts: () => [] },
  fan: { text: "地板下減壓：用一根管子和風扇把地板下的土壤氣體抽出，從屋頂上方排出。", facts: s => [['fan', M.fanOn(s.c) ? 'on' : 'off']] },
  radon: { text: "氡-222：無色、無味且具放射性。吸入後，它的衰變會損傷肺組織。", facts: s => [['basement', `${F(Rlvl(s))} pCi/L`], ["行動基準值", `${R.action} pCi/L`]] },
  conv: { text: "觸媒轉化器：包住觸媒的鋼殼，位於引擎和排氣管之間。", facts: () => [] },
  honey: { text: "塗有鉑、鈀和銠的陶瓷蜂巢結構。它眾多的孔道給排出的廢氣提供了巨大的反應表面積。", facts: () => [['catalysts', "Pt、Pd、Rh"]] },
  catIn: { text: "從引擎排出：一氧化碳、一氧化氮和未燃燒的碳氫化合物。", facts: () => [] },
  catOut: { text: "送往排氣管：二氧化碳、氮、氧和水蒸氣。", facts: () => [] },
  esp: { text: "靜電集塵器：導線使顆粒帶電，帶相反電荷的極板把它們收集起來。", facts: () => [["移除的懸浮微粒", `≥ ${pct(M.ESP.eff)}`]] },
  plates: { text: "集塵板吸引帶電的顆粒。敲擊會把灰層震落到灰斗中。", facts: () => [] },
  dust: { text: "飛灰：燃煤產生的煙道氣中的顆粒。", facts: () => [] },
  scrubber: { text: "濕式洗滌塔：氣體向上穿過石灰石漿液噴霧，漿液吸收 SO₂。", facts: () => [['reaction', "CaCO₃ + SO₂ → CaSO₃ + CO₂"]] },
  spray: { text: "含有石灰石粉末（碳酸鈣）的水滴。", facts: () => [] },
  so2s: { text: "來自煤中硫的二氧化硫。大部分被捕獲；少量通過。", facts: () => [['captured', `≥ ${pct(M.ESP.scrub)}`]] },
  stackE: { text: "煙囪排出剩下的東西：主要是 CO₂、水蒸氣和氮。", facts: () => [] },
  plantA: { text: "燃煤電廠：SO₂ 的主要來源，也是 NOₓ 的大來源。", facts: () => [] },
  cloud: { text: "在雲中，SO₂ 和 NO₂ 與水和氧反應，生成硫酸和硝酸。", facts: () => [] },
  rain: { text: "酸雨：pH 低於 5.6，這是雨水與 CO₂ 達成平衡時的 pH。", facts: () => [['rain', `pH ${A.rain}`], ["[H⁺] 相對於乾淨雨水", `約 ${Math.round(M.H_RATIO)}×`]] },
  lakeA: { text: "位於石灰岩上的湖：溶解的碳酸鈣中和了酸。", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  lakeB: { text: "位於花崗岩上的湖：緩衝能力很小，所以酸使其 pH 下降。", facts: s => [['pH', ph(M.lakeB(s.c))]] },
  lime: { text: "石灰岩基岩：含碳酸鈣，會與酸反應並中和酸。", facts: () => [] },
  granite: { text: "花崗岩基岩：風化緩慢，幾乎不釋放碳酸鹽來緩衝酸。", facts: () => [] },
  fishA: { text: "石灰岩湖中的魚：水質保持接近中性。", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  fishB: { text: "花崗岩湖中的魚：隨著 pH 下降，物種消失，pH 低於約 5 時，大多數魚卵無法孵化。", facts: s => [['pH', ph(M.lakeB(s.c))], ["剩下的魚", `${M.FISH.filter(l => M.lakeB(s.c) > l).length} of ${M.FISH.length}`]] },
  source: { text: `很大聲的來源：本例中在 ${N.r0} m 處為 ${N.L0} dB。`, facts: () => [["安全暴露時間", `${Math.round(M.safeHours(N.L0) * 60)} min`]] },
  rings: { text: "從聲源向外擴散的波前。相同的聲能隨著傳播而覆蓋更大的面積，所以離得越遠聲音越小。", facts: () => [["每加倍一次", `−${F(M.PER_DOUBLE)} dB`]] },
  nline: { text: "聲音強度與距離的關係，距離每一步加倍：一條直線，每一步下降約 6 dB。", facts: s => { const r = 2 ** M.noiseLog2(s.c); return [['distance', `${F(r)} m`], ['level', `${F(M.level(r))} dB`]]; } },
  limit: { text: `NIOSH 的建議限值：${N.limit} dBA，${N.hours} 小時。紅色區域內的音量超過限值。`, facts: () => [["達到限值的距離", `${F(M.R_LIMIT)} m`]] },
  ear: { text: "一位走離聲源的聽者。", facts: s => { const L = M.level(2 ** M.noiseLog2(s.c)); return [['level', `${F(L)} dB`], ["安全時間", L > N.limit ? `${F(M.safeHours(L))} h` : `${N.hours} h 以上`]]; } },
  bird: { text: "一隻鳴禽：交通和機器的噪音蓋住牠的歌聲，使配偶和對手更難聽到。", facts: () => [['distance', `${N.bird} m`], ["那裡的噪音", `${F(M.level(N.bird), 0)} dB`]] },
};

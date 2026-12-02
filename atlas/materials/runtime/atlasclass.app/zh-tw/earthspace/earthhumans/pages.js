// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LIFE.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "第 8 章", title: "地球與人類活動", sub: "資源、災害與永續生活",
    body: `
      <p class="lede">人類依賴地球提供水、土壤、燃料與金屬，與它的地震、洪水與風暴共處，同時也反過來改變它。${M.POP[2][0]} 年，世界人口突破 ${M.POP[2][1]} 十億。</p>
      <p>圖把一片地景剖開，顯示吸引人們到某處的因素：能提供水與運輸的河流、氾濫平原上肥沃的土壤、地下的地下水，以及岩石中的煤與金屬礦。</p>
      <p>本章探討資源與災害如何決定人們居住的地方，如何衡量不同的能源，如何建立模型來判斷某種資源的使用能否持續，以及人們如何減少對地球系統的影響。</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'town', look: {}, scene: 'land',
    fig: "人們定居在什麼附近",
  },
  {
    kicker: '8.1', title: "資源塑造我們居住的地方", sub: "水、土壤、能源與礦物",
    body: `
      <p class="lede"><b>自然資源</b>是人類從地球取得的物質。有些在人類的時間尺度上是<b>可再生的</b>（淡水、土壤、木材、魚、陽光、風）；另一些是<b>不可再生的</b>，需要數百萬年形成（煤、石油、天然氣、金屬礦）。</p>
      <p><b>首先是水與土壤。</b>最早的城市沿著河流發展：尼羅河、底格里斯河與幼發拉底河、印度河、黃河。河流提供淡水與運輸，它們的洪水沉積出肥沃的土壤（圖中的深色層）。火山土壤也很肥沃，這就是農場擠在活火山山坡上的原因。</p>
      <p><b>資源分布不均</b>，因為形成它們的地質本來就不均勻。煤由埋在特定地點與時代的沼澤植物形成；石油與天然氣由埋在沉積盆地中的海洋浮游生物形成。許多金屬礦，如銅與金，是由板塊邊界岩漿周圍的熱流體濃縮而成，所以礦業城鎮聚集在山脈帶。地下水聚集在稱為<b>含水層</b>的多孔岩層中。</p>
      <p><b>使用它們會改變土地。</b>抽取含水層的速度快過雨水的補充，會使地下水位下降，並可能使地面下陷。採礦留下礦坑與廢石；築水壩會困住原本能更新氾濫平原的沉積物。</p>
      <p><b>與災害共存。</b>吸引人們的同樣地點也可能很危險：肥沃的氾濫平原會淹水，海岸面臨風暴與海平面上升，火山山坡會噴發。人們選擇定居的地方，是在資源與風險之間取捨（第 8.2 頁）。</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'ore', look: {}, scene: 'land',
    fig: "人們定居在什麼附近",
  },
  {
    kicker: '8.2', title: "自然災害", sub: "地震、火山噴發、洪水與風暴",
    body: `
      <p class="lede">當<b>自然災害</b>襲擊人們居住的地方，就成為災難。災害無法阻止，但可以藉由人們建造的地點與方式來降低風險。</p>
      <p><b>測量地震。</b>地震的<b>規模</b>是對數尺度。每升一整級，地震圖上的地面運動約為 ${M.AMP_STEP}×，釋放的能量約為 ${k(M.ENERGY_STEP)}×（方塊，每個的體積約為前一個的 ${k(M.ENERGY_STEP)} 倍）：</p>
      <div class="eq">${tex(String.raw`10^{1.5} \approx ${F(M.ENERGY_STEP)}, \qquad \text{M}8 \text{ vs M}6: \; 10^{1.5 \times 2} = ${k(M.energyRatio(6, 8))}`)}</div>
      <p>圖中的地震圖顯示了這一點：在規模 8 會劇烈擺盪到超出圖表的尺度上，規模 6 幾乎只是微微晃動。全世界每年約有 ${M.PER_YEAR.m7} 次規模 7 以上的地震，約有 ${M.PER_YEAR.m8} 次規模 8 以上的地震。有紀錄以來最大的是 ${M.QUAKES[0].name}（規模 ${M.QUAKES[0].m}）；${M.QUAKES[1].name} 的地震（規模 ${M.QUAKES[1].m}）引發海嘯，造成約 18,000 人死亡。</p>
      <p><b>災害發生的地點</b>與地球的各系統有關。大多數地震與火山位於板塊邊界（第 5 章）。颶風形成於溫暖的熱帶海洋上。洪水則出現在河谷的豪雨與融雪之後。</p>
      <p><b>降低風險。</b>建築法規與基底隔震裝置能使建築在地震中屹立不倒。災害地圖讓住宅遠離氾濫平原與斷層線。預警系統（地震儀、海嘯浮標、衛星風暴追蹤）為疏散爭取時間。</p>`,
    cam: { target: [ST.hazards - 1.4, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'm8', look: {}, scene: 'hazards',
    fig: "規模 6、7 與 8 的地震",
  },
  {
    kicker: '8.3', title: "權衡能源的選擇", sub: "成本、效益與風險",
    body: `
      <p class="lede">每一種發電方式都有成本、效益與風險。要公平地比較它們，就得計算每種來源的整個生命歷程：開採或種植燃料、建造電廠、運轉，以及事後的清理。</p>
      <p><b>整個生命週期的溫室氣體</b>（IPCC AR5，每度電的 CO₂ 當量中位數克數；見圖）：</p>
      <table class="data">
        <tr><th>來源</th><th>每 kWh 的 g CO₂e</th></tr>
        ${M.LIFE.map(l => `<tr><td>${l.name}</td><td>${l.g}</td></tr>`).join('')}
      </table>
      <p>以一個假設每年用電 ${k(M.HOME_KWH)} kWh 的家庭來說，燃煤發電會把約 ${F(M.homeTonnes(L.coal.g))} 噸 CO₂ 當量排入空氣，風力約 ${F(M.homeTonnes(L.wind.g), 2)} 噸：</p>
      <div class="eq">${tex(String.raw`${k(M.HOME_KWH)}\ \text{kWh} \times ${L.coal.g}\ \tfrac{\text{g}}{\text{kWh}} = ${k(M.HOME_KWH * L.coal.g)}\ \text{g} \approx ${F(M.homeTonnes(L.coal.g))}\ \text{t}`)}</div>
      <p><b>其他需要權衡的事。</b>燃煤還會釋放危害健康的硫、煤煙與汞。天然氣燃燒較乾淨，但會洩漏甲烷。太陽與風是乾淨的，但會隨天氣變化，所以需要儲能或備用電源。水力發電會淹沒山谷並阻擋魚類。核能發電穩定運轉、碳排放很少，但留下必須儲存數千年的放射性廢料。為取得金屬與燃料而採礦，對每一種能源來說都會擾動土地。</p>
      <p><b>好的設計方案</b>會說明它的準則（成本、可靠性、安全、環境影響）與限制，並把各種選項拿來與所有準則比較，而不只是其中一項。</p>`,
    cam: { target: [ST.energy, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'coal', look: {}, scene: 'energy',
    fig: "發電的生命週期排放",
  },
  {
    kicker: '8.4', title: "為永續性建立模型", sub: "這種資源使用方式能持續嗎？",
    body: `
      <p class="lede">如果一種資源的使用方式能無限持續而不耗盡這項資源，它就是<b>永續的</b>。電腦模型能在資源消失之前測試這一點。</p>
      <p><b>圖是一個模擬</b>，描述一個漁場，數字是虛構的。海洋最多能容納 ${M.FISH.K} 千噸的魚。每年魚群量增加</p>
      <div class="eq">${tex(String.raw`\text{growth} = ${M.FISH.r}\,N\left(1 - \frac{N}{${M.FISH.K}}\right)`)}</div>
      <p>魚少時繁殖得少，海洋幾乎滿了時也很少。在半滿時最多，此時魚能補充</p>
      <div class="eq">${tex(String.raw`${M.FISH.r} \times 50 \times \left(1 - \tfrac{50}{${M.FISH.K}}\right) = ${M.MSY}\ \text{thousand tonnes a year}`)}</div>
      <p>這是年復一年所能捕撈的最大量。模型減去每年的捕撈量，並一年一年向前推進：</p>
      <ul>
        <li><b>每年捕撈 ${M.FISH.low}</b>（藍色）：魚群量下降，直到它的增長與捕撈量相等，然後在約 ${k(M.settle(M.FISH.low))} 千噸附近趨於穩定。永續。</li>
        <li><b>每年捕撈 ${M.FISH.high}</b>（紅色）：捕撈量總是超過魚能補充的量，所以魚群量越縮越快，在第 ${M.collapseYear} 年消失。</li>
      </ul>
      <p>這確實發生過：紐芬蘭外海的大淺灘鱈魚漁場崩潰，並在 1992 年關閉。同樣的推理也適用於地下水、土壤與森林。人口成長會提高需求：約 ${M.POP[0][0]} 年有 ${M.POP[0][1]} 十億人，${M.POP[1][0]} 年有 ${M.POP[1][1]} 十億人，${M.POP[2][0]} 年有 ${M.POP[2][1]} 十億人（聯合國）。</p>`,
    cam: { target: [ST.sustain, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'hard', look: {}, scene: 'sustain',
    fig: "模擬的漁場",
  },
  {
    kicker: '8.5', title: "減少我們的影響", sub: "臭氧層如何復原",
    body: `
      <p class="lede">人類活動改變地球的各個系統，但人們也能改變方向。臭氧層是最明顯的成功案例。</p>
      <p><b>問題。</b>平流層高處的臭氧吸收太陽大部分有害的紫外線。稱為<b>氟氯碳化物（CFC）</b>的化學物質用於冰箱與噴霧罐，會飄到那裡，被陽光分解並釋出氯。每個氯原子能破壞數千個臭氧分子。1985 年，科學家回報南極上空出現一個深而隨季節出現的臭氧「破洞」。</p>
      <p><b>解決方法。</b>${M.MONTREAL} 年，<b>蒙特婁議定書</b>開始逐步淘汰 CFC，此後世界上每個國家都已簽署。平流層中的氯在 1990 年代後期達到高峰，並正緩慢下降，因為 CFC 在空氣中能存在數十年（見圖；示意）。預計臭氧層在世界大部分地區約於 ${M.RECOVER.rest} 回到 1980 年的狀態，北極上空為 ${M.RECOVER.arctic}，南極上空為 ${M.RECOVER.antarctic}（WMO/UNEP，2022）。</p>
      <p><b>其他成功案例。</b>發電廠的洗滌器與對硫排放的限制，減少了北美與歐洲的酸雨。汽油中去除鉛，降低了兒童血液中的鉛含量。造林、更清潔的引擎與回收也減少了影響。</p>
      <p><b>各系統是相連的</b>。一個系統的變化會波及其他系統：CFC（人類製造）使大氣中的臭氧變薄，讓更多紫外線到達生物圈中的生物。燃燒化石燃料產生的二氧化碳使大氣變暖，使水圈酸化，並改變動植物能生存的地方。對這些連結所做的模型與測量，顯示哪些解決方案會有效。</p>`,
    cam: { target: [ST.ozone - 0.6, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hole', look: {}, scene: 'ozone',
    fig: "臭氧層破洞的張開與閉合",
  },
];

export const PLATES = {
  // 8.1
  ground: { text: "剖開的地景：山、河谷與海岸。", facts: () => [] },
  soil: { text: "氾濫平原的土壤，每次洪水都會更新：農場的肥沃土地。", facts: () => [] },
  aquifer: { text: "含水層：孔隙中含有地下水的多孔岩石。", facts: () => [] },
  seam: { text: "煤：沼澤植物的遺體，經數百萬年的掩埋與壓實。不可再生。", facts: () => [] },
  ore: { text: "金屬礦，由舊岩漿周圍的熱流體濃縮而成。不可再生。", facts: () => [] },
  ocean: { text: "海岸：漁業、港口與貿易，以及風暴與海平面上升。", facts: () => [] },
  town: { text: "資源交會的城鎮：淡水、肥沃的土壤、通往大海的路線。", facts: () => [] },
  river: { text: "一條河流：水、運輸、動力與肥沃的洪水，以及洪水的危險。", facts: () => [] },
  well: { text: "一口抽取地下水的井。抽水速度快過雨水補充含水層，會使地下水位下降。", facts: () => [] },
  // 8.2
  seismo: { text: "同一部地震儀記錄規模 6、7 與 8 的地震：每升一級，擺幅寬 10 倍。", facts: s => [['magnitude', `${M.magAt(s.c)}`]] },
  ...Object.fromEntries([6, 7, 8].map(m => [`m${m}`, { text: `規模 ${m} 地震釋放的能量，以體積表示。`, facts: () => [["與規模 6 相比", `${k(M.energyRatio(6, m))}×`]] }])),
  // 8.3
  ...Object.fromEntries(M.LIFE.map(l => [l.key, { text: `${l.name}：生命週期溫室氣體排放，從建造電廠與取得燃料，到運轉與拆除。`, facts: () => [["每 kWh 的 g CO₂e", `${l.g}`], ["假設的家庭", `${F(M.homeTonnes(l.g), 2)} t/yr`]] }])),
  axis3: { text: "生命週期排放中位數（IPCC AR5 WG3，Annex III）。", facts: () => [] },
  // 8.4
  capacity: { text: "海洋所能支持的最大魚量（虛構的數字）。", facts: () => [['capacity', `${M.FISH.K} 千噸`]] },
  gentle: { text: "捕撈量少於魚群所能補充的量：趨於穩定。", facts: s => [['catch', `每年 ${M.FISH.low}`], ['stock', `${k(M.at(M.LOW, M.fishY(s.c)))}`]] },
  hard: { text: "捕撈量超過魚群所能補充的量：崩潰。", facts: s => [['catch', `每年 ${M.FISH.high}`], ['stock', `${k(M.at(M.HIGH, M.fishY(s.c)))}`], ["消失於第", `${M.collapseYear}`]] },
  // 8.5
  chlorine: { text: "平流層中來自 CFC 的氯（示意形狀）：它上升到 1990 年代後期，並正緩慢下降。", facts: () => [['peak', "1990 年代後期"]] },
  protocol: { text: "1987 年簽署的蒙特婁議定書，在全球逐步淘汰 CFC。", facts: () => [['signed', `${M.MONTREAL}`]] },
  ozone: { text: "南極上空平流層中的臭氧，它吸收有害的紫外線。", facts: () => [] },
  hole: { text: "每年南極春季出現的臭氧層破洞（大小為示意）。", facts: () => [["回到 1980 年的水準", `about ${M.RECOVER.antarctic}`]] },
};

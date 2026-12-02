// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "第 6 章", title: "水、岩石與回饋", sub: "水如何塑造地球，以及地球的各系統如何反饋",
    body: `
      <p class="lede">地球的表面是由 4 個相互作用的系統塑造的：<b>岩石圈</b>的岩石、<b>水圈</b>的水、<b>大氣圈</b>的空氣，以及<b>生物圈</b>的生命。水把它們連在一起。</p>
      <p>圖中顯示其中一種小小的方式。水滲入岩石的裂縫。結冰時它膨脹，把裂縫撐得更寬；解凍後，它滲得更深，再次結冰。經過許多個冬天，這種<b>冰楔作用</b>把巨石劈開，並在懸崖下堆出由碎石構成的坡面。</p>
      <p>本章從使水如此特別的性質開始，追蹤它如何破碎岩石、搬運沉積物，並在海洋、空氣、冰與地面之間循環，最後談<b>回饋</b>：一個系統的變化如何引發其他系統的變化，進而放大或減弱最初的變化。</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "冰楔作用",
  },
  {
    kicker: '6.1', title: "水的特殊性質", sub: "為什麼冰會浮起來，以及海洋如何穩定氣候",
    body: `
      <p class="lede">水分子是彎曲的，氧端帶些微負電，氫端帶些微正電，所以水分子之間靠<b>氫鍵</b>相互吸附。水幾乎所有的特殊行為都來自於此。</p>
      <p><b>冰會浮起來。</b>大多數物質在固態時密度最大。水則是在 4 °C 的液態時密度最大（見曲線）。結冰時，氫鍵把分子鎖進開放的晶格，同樣的質量會多占約 ${pc(M.EXPAND)} 的空間。冰（${M.ICE} g/cm³）浮在淡水中時，約有 ${pc(M.SUNK_FRESH)} 在水面下（在海水中約 ${pc(M.SUNK_SEA)}）。湖泊從上往下結冰，冰層替下方的水保溫，所以生命能熬過冬天。</p>
      <p><b>水能儲存熱。</b>它的比熱是 ${M.CP.water} J/(g·°C)，約為花崗岩（${M.CP.granite}）的 ${F(M.CP_RATIO)} 倍。同樣的陽光使岩石升溫的幅度是水的 5 倍，所以海洋升溫與降溫都很緩慢，沿海的氣候比內陸溫和。融化冰需要 ${M.LATENT.melt} J/g，蒸發水需要 ${k(M.LATENT.boil)} J/g；水氣在雲中凝結時，這些熱會再次釋放，推動風暴，並把熱從熱帶帶往兩極。</p>
      <p><b>水能溶解物質。</b>它帶電的兩端能把離子從礦物中拉出來，這就是河流把溶解的鹽帶向海洋的原因，也是水能如此有效地風化岩石的原因（第 6.2 頁）。</p>
      <p><b>水會流動，也有表面張力。</b>它藉由毛細作用滲入土壤與裂縫，搬運沉積物，而凍結在冰河中時，會把山谷磨成 U 形。</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "水的密度與浮冰",
  },
  {
    kicker: '6.2', title: "水使岩石破碎", sub: "風化，包括物理與化學的",
    body: `
      <p class="lede"><b>風化</b>使岩石在原地破碎。大部分風化由水推動。</p>
      <p><b>物理風化</b>把岩石破碎成較小的碎塊，而不改變它的組成。在<b>冰楔作用</b>（見圖）中，水在裂縫中結冰並膨脹約 ${pc(M.EXPAND)}；冰把裂縫的兩壁推開，每一次凍融循環都使裂縫再張開一點。在溫度經常越過 0 °C 的地方，例如高山與寒溫帶氣候，它進行得最快。水也會藉由搬運與岩石摩擦的顆粒來磨損岩石（磨蝕），植物的根同樣會把裂縫撐開。</p>
      <p><b>化學風化</b>改變礦物本身。雨水吸收二氧化碳，成為弱酸，也就是碳酸，它會溶解石灰岩：</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>經過數千年，這會挖空出洞穴與落水洞。水也會把長石（花崗岩中最常見的礦物）變成黏土，而溶在水中的氧會使含鐵的礦物生出紅色的鏽（氧化作用）。</p>
      <p>這兩種作用互相配合。物理風化把岩石破碎成表面積更大的小塊，讓水能在化學上侵蝕它。化學風化在溫暖潮濕的地方進行得最快，這就是熱帶土壤如此深厚的原因。</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "冰楔作用",
  },
  {
    kicker: '6.3', title: "水搬運並分選沉積物", sub: "侵蝕、沉積與岩石循環",
    body: `
      <p class="lede"><b>侵蝕</b>藉由水、風、冰與重力把風化的物質搬走。流動的水完成其中大部分，而它能搬運多少，取決於流速。</p>
      <table class="data">
        <tr><th>沉積物</th><th>顆粒大小（mm）</th><th>觸感</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>圖。</b>快速而陡峭的溪流能搬運各種大小的顆粒。它進入湖泊時流速變慢，並依序放下所載的物質：先是礫石，靠近河口；接著是沙；粉砂更遠；最細的黏土只在水幾乎靜止的地方沉積。這種<b>分選</b>作用形成三角洲，並把沉積物依大小分層。洪水流得更快，能搬動一年中其他時間一動不動的巨石。</p>
      <p><b>岩石循環。</b>沉積物被更多的層掩埋後，被壓實並膠結成<b>沉積岩</b>：礫石成為礫岩，沙成為砂岩，泥成為頁岩。地下深處的熱與壓力能把任何岩石變成<b>變質岩</b>（頁岩變板岩，石灰岩變大理岩），而熔化後再冷卻的岩石成為<b>火成岩</b>，例如花崗岩或玄武岩。抬升作用把這一切帶回地表，再次風化。板塊構造推動這個循環的深部，水則推動地表的部分。</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "一條溪流分選它所載的物質",
  },
  {
    kicker: '6.4', title: "水循環", sub: "地球的水在哪裡，以及它如何移動",
    body: `
      <p class="lede">地球約有 ${k(M.TOTAL / 1e6)} 百萬 km³ 的水。幾乎全部都在海洋裡；只有約 ${pc(M.FRESH, 1)} 是淡水，而其中大部分是凍結的或在地下。</p>
      <table class="data">
        <tr><th>儲庫</th><th>km³</th><th>占比</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>圖</b>把每個儲庫畫成方塊，體積與它的水量相符，所以海洋讓其他一切相形見絀。陽光使水蒸發，主要來自海洋；水氣上升、冷卻並凝結成雲，以雨雪降下，再經由河流與地下水回去。</p>
      <p><b>有多快？</b>每年約有 ${k(M.FLOWS.oceanEvap * 1000)} km³ 從海洋蒸發，${k(M.FLOWS.landEvap * 1000)} km³ 從陸地與植物蒸發，而空氣在任一時刻只含有 ${k(S.air.km3)} km³。所以一個水分子停留在空氣中的時間約為</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>同樣的推理得出，一個分子在海洋中的平均停留時間約為 ${k(Math.round(M.OCEAN_YEARS / 100) * 100)} 年。河流每年把約 ${k(M.FLOWS.runoff * 1000)} km³ 從陸地帶回海裡，抵消降在陸地上多出來的雨。</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "水循環，依體積按比例",
  },
  {
    kicker: '6.5', title: "地球系統中的回饋", sub: "會放大或減弱自身的變化",
    body: `
      <p class="lede"><b>回饋</b>是一個迴路：地球系統某一部分的變化會引起其他地方的變化，這些變化又回過頭來影響最初的變化。<b>正回饋</b>會放大它；<b>負回饋</b>會抑制它。</p>
      <p>圖中的<b>冰–反照率回饋</b>（正回饋）。<b>反照率</b>是表面反射陽光的比例：新雪約 ${pc(M.ALBEDO.snow)}，海冰 ${pc(M.ALBEDO.ice)}，開放海洋只有 ${pc(M.ALBEDO.ocean)}。在 ${M.SUN_EX} W/m² 的陽光下（假設），</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>所以開放水域吸收的量是 ${F(M.FEED_RATIO)} 倍。如果北極變暖，一些冰融化，顏色較深的水會吸收更多陽光，使它更暖，融化更多的冰。自 1979 年開始有衛星紀錄以來，北極 9 月的海冰大約每十年縮減 ${M.SEAICE_TREND}%，而北極的暖化速度比全球平均快好幾倍。</p>
      <p><b>其他回饋。</b>較暖的空氣能容納更多水氣，而水氣本身就是溫室氣體（正回饋）。融化的永凍土會釋放二氧化碳與甲烷（正回饋）。在數十萬年的尺度上，化學風化像恆溫器一樣作用（負回饋）：更溫暖、更潮濕的氣候使岩石風化得更快，把二氧化碳從空氣中抽走，使地球冷卻。</p>
      <p><b>系統之間的互動。</b>回饋會跨越系統：乾旱使植物消失（生物圈），讓土壤暴露於侵蝕（岩石圈），這又減少了滲入地下的雨水量（水圈）。建水壩、砍伐森林或鋪設路面，也會引發這樣的連鎖反應。</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "冰–反照率回饋",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "液態水從 0 到 20 °C 的密度（CRC Handbook）。它升到 4 °C 的峰值，然後下降。", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "水在 4 °C 時密度最大。冬天，4 °C 的水沉到湖底，而更冷的水與冰留在上面。", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "接近 0 °C 的液態水。", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "冰會浮起來，因為它開放的晶格使它的密度比液態水小。", facts: () => [['density', `${M.ICE} g/cm³`], ["水面下", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "岩石沿裂縫裂開：每次結冰都使它張得更開。", facts: () => [] },
  wedge: { text: "液態水滲入裂縫。", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "冰：同樣的水多占約 9% 的空間，並推擠裂縫的壁。", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "陡峭的溪流。快速的水能抬起並滾動較大的顆粒。", facts: () => [] },
  lake: { text: "溪流進入靜止的水時流速變慢，並放下所載的物質。", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}：${d} mm。${n === 'gravel' ? "最重的顆粒最先沉下，靠近河口。" : n === 'clay' ? "最細的顆粒最後沉降，在遠處的靜水中。" : "沉降在較粗與較細的顆粒之間。"}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "水蒸發、凝結，以雨雪降下，再流回海裡。", facts: () => [["海洋蒸發", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["在空氣中的時間", `約 ${Math.round(M.AIR_DAYS)} 天`]] },
  // 6.5
  ocean5: { text: "開放海洋顏色深：它吸收照到它的大部分陽光。", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "海冰很亮：它把大部分陽光反射回太空。", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "入射的陽光，以及每種表面反射的比例（返回的箭頭）。", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "吸收的平均能量。隨著冰退縮，它上升，使水變暖並融化更多的冰：這是正回饋。", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LAYERS.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "第 5 章", title: "地球內部與板塊構造", sub: "一顆炙熱、分層的行星，表面永遠在移動",
    body: `
      <p class="lede">在你腳下，地面似乎靜止不動，但地球是一台熱機。來自內部的熱使地函緩緩翻攪，這種運動帶著外殼的板塊在地表上移動，打開海洋、抬升山脈，並引發地震與火山噴發。</p>
      <p>圖把地球剖開。薄薄的岩石<b>地殼</b>坐落在厚厚的<b>地函</b>上；中心是由鐵與鎳構成的<b>核</b>，外部是液態（紅色），內部是固態。沒有人鑽得比約 12 km 更深；我們對深部內部的幾乎所有認識，都來自穿過其中的地震波。</p>
      <p>本章從這個結構出發，談到推動板塊的對流、板塊相遇處發生的事，以及地球內部與表面的作用如何一起在極不相同的時間與距離尺度上塑造陸地。</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "地球內部",
  },
  {
    kicker: '5.1', title: "地球內部", sub: "地殼、地函、外核與內核",
    body: `
      <p class="lede">地球依密度分層：行星年輕而炙熱時，最重的物質沉到中心，最輕的浮到頂部。</p>
      <table class="data">
        <tr><th>層</th><th>深度（km）</th><th>狀態</th><th>密度（g/cm³）</th></tr>
        ${M.LAYERS.map(l => `<tr><td>${l.name}</td><td>${k(l.top)}–${k(l.bot)}</td><td>${l.state}</td><td>${l.rho}</td></tr>`).join('')}
      </table>
      <p>地殼很薄：在大陸下平均約 ${L.crust.bot} km（高山下最厚約 70 km），在海洋下約 ${M.OCEAN_CRUST} km。圖中把它畫得比實際厚 4 倍，否則看不出來。地殼與地函堅硬的頂部合起來構成<b>岩石圈</b>，厚約 ${M.LITHO} km，被分裂成多個板塊。</p>
      <p><b>緻密的內部。</b>地球的質量 ${(M.M_E / 1e24).toFixed(3)} × 10<sup>24</sup> kg，除以它的體積（半徑 <i>R</i> = ${k(M.R_E)} km），就得到它的平均密度：</p>
      <div class="eq">${tex(String.raw`\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx ${F(M.RHO_AVG, 2)}\ \text{g/cm}^3`)}</div>
      <p>這大約是地殼岩石密度（${M.RHO_CRUST} g/cm³）的 2 倍，所以深部內部必定密度大得多：那是一個鐵核，就像太陽系誕生時留下的鐵隕石。</p>
      <p><b>熱。</b>溫度隨深度上升，到中心約 ${L.inner.T.replace('about ', '')}，接近太陽表面的溫度。外核是液態，其中熔融鐵的流動產生了地球的<b>磁場</b>（移動的紅色斑點），保護地表免受太陽風影響。內核因為那裡的壓力極高，所以保持固態。</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "地球的分層",
  },
  {
    kicker: '5.2', title: "地震波揭示內部", sub: "地震如何讓我們看見行星內部",
    body: `
      <p class="lede">地震會把波送過整個地球。<b>P 波</b>（初達波）沿傳播方向推拉岩石，像聲音一樣；它們最快，能穿過固體、液體與氣體。<b>S 波</b>（次達波）使岩石左右晃動；它們較慢，只能穿過固體。</p>
      <p><b>圖。</b>波從頂部的地震出發。距震源繞地球最遠 ${M.SHADOW.s}° 內的地震儀，P 波與 S 波都記錄得到。超過 ${M.SHADOW.s}° 之後，完全沒有 S 波到達：它們途中有某樣東西是液態的。這就是 <b>S 波陰影區</b>，它的大小給出液態外核的半徑，約 ${k(M.CMB_R)} km。P 波確實能穿過核，但進入時會減速並彎折，留下從 ${M.SHADOW.p0}° 到 ${M.SHADOW.p1}° 的一個環，幾乎沒有直接的 P 波到達：這就是 <b>P 波陰影區</b>。該區域中微弱的 P 波，是被某個固態物體反射的，使內核在 1936 年被發現（英格·萊曼）。</p>
      <p>隨著岩石越深越緻密，波也會加速並彎折，這就是它們的路徑呈曲線的原因。對數千次地震在數千個測站的到時進行計時，使地震學家能繪出內部的 3D 地圖。</p>
      <p><b>定位地震。</b>S 波比 P 波晚到，兩者的時間差隨距離增加。在上部地殼中，P 波約 ${M.WAVE.vp} km/s，S 波約 ${M.WAVE.vs} km/s，</p>
      <div class="eq">${tex(String.raw`d = \frac{\Delta t}{1/v_S - 1/v_P}`)}</div>
      <p>S−P 時間差為 ${M.EX_LAG} s，就表示地震距離為 ${M.EX_LAG} ÷ (1/${M.WAVE.vs} − 1/${M.WAVE.vp}) ≈ ${k(M.EX_KM)} km。3 個測站的距離，在地圖上畫成圓，會相交於震央。</p>`,
    cam: { target: [ST.seismic, -0.3, 0], az: 0, el: 4, dist: 45 }, lit: 'shadow', look: {}, scene: 'seismic',
    fig: "地震射線與陰影區",
  },
  {
    kicker: '5.3', title: "地函對流", sub: "板塊之下的熱機",
    body: `
      <p class="lede">熱以約 ${M.HEAT_TW} 兆瓦（太瓦）的速率從地球內部流出。大約一半來自岩石中放射性的鈾、釷與鉀的衰變；其餘是地球形成時留下的熱與來自核的熱。</p>
      <p>這些熱主要藉由<b>對流</b>在地函中移動。地函是固態岩石，但在數百萬年的時間裡，它像非常濃稠的油灰一樣流動。底部受熱的岩石膨脹，密度變小，緩緩上升；到近頂部時散開、冷卻、密度變大，再次下沉。<b>圖</b>顯示兩個這樣的環流：熱岩石在洋脊下方上升（紅色），冷岩石在兩側下沉（藍色）。</p>
      <p><b>是什麼推動板塊。</b>板塊是這個系統冷卻的頂部。當板塊古老、冰冷而緻密時，它會在隱沒帶沉入地函，並把板塊其餘部分拉著跟上（<b>板塊拉力</b>，最大的力）。在洋脊，上升的熱岩石抬高海底，板塊順著斜坡向下滑開（<b>洋脊推力</b>）。板塊每年移動約 ${M.CONV_RATE[0]} 到 ${M.CONV_RATE[1]} cm，大約和指甲生長的速度一樣。</p>
      <p>對流也是外核運作的方式：隨著熱逸出，它的液態鐵翻攪，使磁場得以持續。沒有內部的熱，地球在地質上就會像月球一樣死寂。</p>`,
    cam: { target: [ST.convect, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'flow', look: {}, scene: 'convect',
    fig: "地函中的對流",
  },
  {
    kicker: '5.4', title: "板塊邊界", sub: "板塊分離、碰撞與錯動之處",
    body: `
      <p class="lede">大多數地震、火山與山脈都在板塊的邊緣。那裡形成什麼，取決於兩個板塊如何移動。</p>
      <table class="data">
        <tr><th>邊界</th><th>運動</th><th>形成什麼</th><th>例子</th></tr>
        <tr><td>張裂</td><td>分離</td><td>洋中脊與新的海底；陸地上的裂谷</td><td>${M.EXAMPLES.divergent.join('; ')}</td></tr>
        <tr><td>聚合</td><td>碰撞</td><td>板塊隱沒處形成海溝與火山；大陸碰撞處形成山脈</td><td>${M.EXAMPLES.convergent.join('; ')}</td></tr>
        <tr><td>錯動</td><td>互相滑過</td><td>斷層與地震；地殼既不生成也不消滅</td><td>${M.EXAMPLES.transform.join('; ')}</td></tr>
      </table>
      <p><b>圖。</b>左：兩個板塊分開，岩漿填滿縫隙。中：緻密的海洋板塊在海溝潛入大陸之下；隨它帶下去的水使上方的地函熔化，供給火山。右：從上方看，兩個板塊沿斷層摩擦滑過，橫跨斷層建造的道路被撕裂，就像橫跨聖安德列斯斷層的道路那樣。</p>
      <p>板塊不是平滑地滑動。摩擦力把它們鎖住，直到累積的應變克服了摩擦，岩石猛然斷裂：這就是<b>地震</b>。最大的地震發生在隱沒帶，例如 1960 年的智利與 2011 年的日本。</p>`,
    cam: { target: [ST.bounds, 0.3, 0], az: 0, el: 24, dist: 45 }, lit: 'convergent', look: {}, scene: 'bounds',
    fig: "三種板塊邊界",
  },
  {
    kicker: '5.5', title: "塑造與磨低陸地", sub: "內力把它抬高，外力把它拆毀",
    body: `
      <p class="lede">陸地的形狀是一場較量。由地球內部熱驅動的過程（火山、抬升、板塊碰撞）把它堆高；由太陽與重力驅動的過程（風化、水、冰與風的侵蝕、山崩）把它磨低。它們作用的尺度大不相同，從幾秒內的單次山崩，到數千萬年間的一條山脈。</p>
      <p><b>圖</b>是一個<b>熱點</b>：一股熾熱的地函柱停在原地，而板塊從它上方移動。每座火山在地函柱上方成長，然後被帶走、熄滅，被雨水與海浪磨蝕，並隨著下方板塊冷卻而下沉。夏威夷就是這樣形成的；夏威夷–帝王海山鏈中的彎折，記錄了太平洋板塊在約 ${M.HAWAII_BEND} 百萬年前改變了方向。</p>
      <p><b>例題</b>（假設的島鏈）。每座島上最古老的熔岩：</p>
      <table class="data">
        <tr><th>離熱點的距離（km）</th>${M.CHAIN.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>年齡（百萬年）</th>${M.CHAIN.map(([, a]) => `<td>${a}</td>`).join('')}</tr>
      </table>
      <p>板塊在 ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} 百萬年中移動了 ${M.CHAIN.at(-1)[0]} km：${M.CHAIN.at(-1)[0]} × 10<sup>5</sup> cm ÷ ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} × 10<sup>6</sup> yr ≈ 每年 ${F(M.RATE)} cm。</p>
      <p><b>山脈</b>的原理相同。一條山脈每年上升 ${M.UPLIFT.up} mm，而侵蝕每年剝除 ${M.UPLIFT.down} mm（假設的速率），就每年淨增 ${M.UPLIFT.up - M.UPLIFT.down} mm，一百萬年增加 ${M.NET_KM_PER_MYR} km。當抬升停止，侵蝕就占上風：阿帕拉契山脈曾經可能和喜馬拉雅山脈一樣高，如今已是被磨低的殘餘。</p>`,
    cam: { target: [ST.hotspot, 0, 0], az: 10, el: 14, dist: 45 }, lit: 'islands', look: {}, scene: 'hotspot',
    fig: "移動板塊下的熱點",
  },
];

export const PLATES = {
  // 5.1
  ...Object.fromEntries(M.LAYERS.map(l => [l.key, { text: `${l.name}: ${l.state}.`, facts: () => [['depth', `${k(l.top)}–${k(l.bot)} km`], ['density', `${l.rho} g/cm³`], ['temperature', l.T]] }])),
  dynamo: { text: "外核中的液態鐵，由逸出的熱與地球自轉使它持續流動。運動的金屬像發電機一樣，產生地球的磁場。", facts: () => [] },
  // 5.2
  globe: { text: "地球的剖面：液態外核周圍的岩石地函與地殼。", facts: () => [["核半徑", `${k(M.CMB_R)} km`]] },
  quake: { text: "地震的震源，岩石最初破裂之處。它正上方的地表那一點是震央。", facts: () => [] },
  swave: { text: "S 波：只有固體能傳遞的左右晃動。它們在外核處停止。", facts: () => [["速率（上部地殼）", `約 ${M.WAVE.vs} km/s`]] },
  pwave: { text: "P 波：推拉波，最先到達。它們穿過核，但進出時會彎折。", facts: () => [["速率（上部地殼）", `約 ${M.WAVE.vp} km/s`]] },
  shadow: { text: "波不會到達的地方。104° 之外沒有 S 波（核是液態）；從 104° 到 140° 沒有直接的 P 波（核使它們彎折）。", facts: () => [["S 波陰影", `超過 ${M.SHADOW.s}°`], ["P 波陰影", `${M.SHADOW.p0}°–${M.SHADOW.p1}°`]] },
  // 5.3
  mantle2: { text: "地函的一個切片，深近 2,900 km，畫得比實際扁平許多。", facts: () => [] },
  cells: { text: "對流環：同一批岩石循環不息，熱時上升、冷時下沉，歷時數千萬年。", facts: () => [["離開地球的熱流", `約 ${M.HEAT_TW} TW`]] },
  flow: { text: "熱岩石密度較小，所以上升；冷岩石密度較大，所以下沉。", facts: () => [] },
  plates2: { text: "板塊：在岩石上升處被帶開，在冷板塊下沉處被拉下去。", facts: () => [['speed', `${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm/yr`]] },
  // 5.4
  divergent: { text: "張裂邊界：板塊分開，上升的岩漿形成新的地殼。", facts: () => [['examples', M.EXAMPLES.divergent.join(', ')]] },
  convergent: { text: "聚合邊界：這裡是海洋板塊隱沒到大陸之下，形成海溝與一列火山。", facts: () => [['examples', M.EXAMPLES.convergent.join(', ')]] },
  transform: { text: "從上方看的錯動邊界：板塊互相滑過，橫跨斷層建造的任何東西都會錯開。", facts: () => [['example', M.EXAMPLES.transform[0]]] },
  // 5.5
  plate5: { text: "一塊海洋板塊在固定的熱點上方移動。", facts: () => [['speed', `約 ${F(M.RATE)} cm/yr`]] },
  sea5: { text: "海平面。古老的島嶼被侵蝕並沉到它之下，成為海山。", facts: () => [] },
  plume: { text: "地函柱：從地函深處上升的熱岩石，接近表面時熔化。", facts: () => [] },
  islands: { text: "每座島都在地函柱上方形成，然後被帶走，被侵蝕磨低，並隨著板塊冷卻而下沉。", facts: () => M.CHAIN.map(([d, a]) => [`${d} km`, `${a} 百萬年`]) },
  motion5: { text: "板塊的運動：島嶼沿著它移動的方向越來越老。", facts: () => [] },
};

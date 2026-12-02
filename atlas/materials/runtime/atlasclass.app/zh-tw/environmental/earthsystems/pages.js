// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 1,300
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SEASON_EX, R = M.RAIN, H = M.HORIZONS;
const lat = d => `${F(Math.abs(d), 1)}° ${d >= 0 ? 'N' : 'S'}`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "地球系統與資源", sub: "塑造生命能在何處生存的岩石、土壤、空氣和水",
    body: `
      <p class="lede">地球表面是由搬運物質與能量的系統所塑造的：載著大陸移動的板塊、堆積又被沖走的土壤、形成巨大環流的空氣、流經集水區的水，以及以變化的角度抵達的陽光。</p>
      <p>圖中的地球儀顯示其中一個系統。陽光最強烈地加熱赤道，所以那裡的暖空氣上升，在高空流向兩極，並在 30° 附近下沉；自轉的地球使沿地表返回的空氣轉成信風（藍色）。每個半球有三個這樣的環流，決定了何處降雨、何處有沙漠。</p>
      <p>本章從固體地球開始，講板塊構造和在其上形成的土壤，接著上升到大氣層的各層及其風，再順著水流經集水區，最後以這些系統產生的氣候型態作結：季節、雨影，以及聖嬰與反聖嬰現象的擺盪。</p>`,
    cam: { target: [ST.winds + 0.4, 0, 0], az: -14, el: 12, dist: 27 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "地球的環流",
  },
  {
    kicker: '4.1', title: "板塊構造", sub: "板塊交會之處：洋脊、海溝、斷層",
    body: `
      <p class="lede">地球堅硬的外殼，即<b>岩石圈</b>，破裂成數個板塊，在下方炎熱、緩慢流動的<b>軟流圈</b>上每年移動幾公分，驅動力來自地函的對流，以及下沉板塊的拉力。</p>
      <p>板塊邊界上發生什麼，取決於兩個板塊如何移動。</p>
      <table class="data">
        <tr><th>邊界</th><th>運動</th><th>形成的地形</th></tr>
        <tr><td>張裂型</td><td>分開</td><td>洋中脊與海底擴張、裂谷；火山、地震</td></tr>
        <tr><td>聚合型</td><td>靠攏</td><td>有海溝和火山的隱沒帶、島弧，或山脈</td></tr>
        <tr><td>錯動型</td><td>錯開滑動</td><td>斷層與地震，例如聖安德烈亞斯斷層</td></tr>
      </table>
      <p><b>圖中所示。</b>在<b>洋中脊</b>（左側），板塊向兩側拉開，岩漿（紅色）上升填補空隙，形成新的海底。岩石冷卻時會記錄地球的磁場，而磁場已倒轉許多次，所以海底在洋脊兩側帶有相對應的<b>磁條帶</b>。右側，緻密的海洋板塊遇到厚而輕的大陸，並在其下沉：這是<b>隱沒</b>。深海<b>海溝</b>標示出它下沉之處，地震沿著下沉板片的位置越來越深，從板片中被擠出的水使上方的地函熔融，供給一串火山，例如安地斯山脈。</p>
      <p>兩個海洋板塊聚合之處，隱沒形成火山<b>島弧</b>（日本、阿留申群島）。兩個大陸碰撞之處，哪一個都不下沉，地殼皺縮成山脈（喜馬拉雅山脈）。<b>熱點</b>是位於板塊中部下方的熱地函柱，形成像夏威夷這樣的火山島鏈。世界上大多數火山和大地震沿著太平洋的隱沒帶環繞太平洋分布：<b>環太平洋火環</b>。</p>
      <p><b>速度多快？</b>大西洋在大西洋中洋脊處每年擴張約 ${M.SPREAD.rate} cm。距洋脊 ${k(M.AGE_EX.km)} km 的海底，以每年 ${M.SPREAD.rate} cm 的速度被帶離，其年齡為</p>
      <div class="eq">${tex(String.raw`t = \frac{${k(M.AGE_EX.km)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.SPREAD.rate}\ \text{cm/yr}} = ${M.ageMyr(M.AGE_EX.km)} \times 10^6\ \text{years old}`)}</div>
      <p>圖中海溝離洋脊 ${k(M.RIDGE_KM)} km，所以在那裡下沉的海底大約有 ${M.TRENCH_AGE} 百萬年的歷史。</p>`,
    cam: { target: [ST.plates - 0.2, -2.2, 0], az: 16, el: 12, dist: 42 }, lit: 'ocean', look: {}, scene: 'plates',
    fig: "洋脊與隱沒帶",
  },
  {
    kicker: '4.2', title: "土壤的形成與侵蝕", sub: "土層緩慢形成，卻很快流失",
    body: `
      <p class="lede">土壤是風化岩石、有機物、水和空氣的混合物。它形成於<b>母質</b>（下方的基岩或沉積物）受到風化，並由生物添加有機物之處。</p>
      <p><b>風化</b>使岩石分解。風化可以是物理的（冰在裂縫中膨脹、根的撬動）、化學的（酸雨、碳酸溶解石灰岩、氧化）或生物的（地衣、掘洞的動物）。五個因素決定形成何種土壤：母質、氣候、生物、<b>地形</b>（坡度）和時間。</p>
      <p><b>圖中所示</b>是一個典型的土壤剖面。它的各層，即<b>土層</b>，是隨著水把物質帶往下方而形成的：</p>
      <table class="data">
        <tr><th>土層</th><th>深度（cm）</th><th>是什麼</th></tr>
        ${H.map(h => `<tr><td>${h.name.replace(' horizon', '')}</td><td>${h.top}–${h.bot}</td><td>${h.what}</td></tr>`).join('')}
      </table>
      <p>土壤形成得很慢：形成 ${M.FORM.cm} cm 的表土可能需要長達 ${k(M.FORM.years)} 年。它流失的速度可以快得多。</p>
      <p><b>侵蝕</b>是水和風把土壤移走，並沉積在別處，通常是溪流中的沉積物。在圖中長草的那一半，雨水滲入（藍色），根固定住土壤；在裸露的那一半，雨水形成逕流，並把表土（紅色）帶到溪流。翻耕、過度放牧、森林砍伐和建設都會使土壤裸露。防風林、等高耕作、梯田、免耕農法和保持覆蓋作物都能減緩侵蝕。</p>
      <p><b>範例</b>（假設的速率）。一公頃深 1 cm 的表土，容積密度為 ${M.EROSION.density} g/cm³，其質量為</p>
      <div class="eq">${tex(String.raw`10^8\ \text{cm}^2 \times 1\ \text{cm} \times ${M.EROSION.density}\ \text{g/cm}^3 = ${M.EROSION.density} \times 10^8\ \text{g} = ${M.T_PER_CM}\ \text{t}`)}</div>
      <p>裸露的地面每年損失 ${M.EROSION.bare} t/ha，那 1 cm 在 ${M.YEARS_PER_CM.bare} 年內就會流失；有草覆蓋時，每年損失 ${M.EROSION.grass} t/ha，則需要 ${M.YEARS_PER_CM.grass} 年。</p>`,
    cam: { target: [ST.soil + 0.6, -1.4, 0], az: 24, el: 18, dist: 30 }, lit: 'erosion', look: {}, scene: 'soil',
    fig: "土壤剖面",
  },
  {
    kicker: '4.3', title: "土壤的組成與性質", sub: "質地三角形、水分與肥力",
    body: `
      <p class="lede">土壤的礦物部分是三種顆粒大小的混合。它們的比例，即土壤的<b>質地</b>，決定了它能保持多少水、水通過它排出的速度，以及它能多好地滋養植物。</p>
      <table class="data">
        <tr><th>顆粒</th><th>直徑（mm）</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p><b>土壤質地三角形</b>讓你根據黏土、坋和砂的百分比來辨識並比較土壤類型。一種土壤是一個點：黏土沿水平線向左讀到左邊，坋沿平行於左邊的線向上讀到右邊，砂沿平行於右邊的線向下讀到底邊。三者之和永遠是 100%。圖中的點在三角形中巡行；旁邊的玻璃瓶顯示同一樣本在水中沉澱後的情形，砂在最底下（最先沉），然後是坋，再來是黏土。</p>
      <p>含 ${M.TOUR[0][0]}% 砂、${M.TOUR[0][1]}% 坋和 ${M.TOUR[0][2]}% 黏土的土壤屬於<b>${M.texture(...M.TOUR[0])}</b>。<b>壤土</b>是黏土、坋和砂的混合，可以支持多種作物。</p>
      <p><b>水。</b><b>孔隙度</b>是土壤體積中孔隙空間所占的比例；<b>滲透性</b>是水穿過這些孔隙的容易程度。砂質土壤的孔隙大：水很快滲入並排出，所以留給植物的很少，養分也因淋溶而流失。黏土的孔隙很小：排水慢，緊緊抓住水，並可能積水。壤土則平衡兩者。有機物較多的土壤能保持更多的水。</p>
      <p><b>肥力</b>是土壤支持植物生長的能力。黏土顆粒和腐植質帶有負電荷，能抓住 K<sup>+</sup>、Ca<sup>2+</sup> 和 Mg<sup>2+</sup> 等養分陽離子（<b>陽離子交換</b>），所以富含黏土和有機物的土壤往往肥沃。侵蝕、淋溶和收穫作物會耗竭養分。土壤檢測會測量 pH、硝酸鹽、磷酸鹽和鉀，水滲透的速度，以及土壤能保持多少水。</p>`,
    cam: { target: [ST.texture + 0.5, -0.5, 0], az: 0, el: 4, dist: 36 }, lit: 'sample', look: {}, scene: 'texture',
    fig: "土壤質地三角形",
  },
  {
    kicker: '4.4', title: "地球的大氣", sub: "它的氣體與分層",
    body: `
      <p class="lede">大氣是由重力維持的一層薄薄的氣體。乾空氣按體積計含 ${M.AIR[0][2]}% 的氮、${M.AIR[1][2]}% 的氧和 ${M.AIR[2][2]}% 的氬，二氧化碳約為百萬分之 ${M.CO2_PPM}（0.04%）。水蒸氣從幾乎沒有到約 4% 不等。</p>
      <p>各層是依溫度隨高度的變化來命名的（黑色曲線）：</p>
      <table class="data">
        <tr><th>層</th><th>高度（km）</th><th>溫度</th><th>那裡發生什麼</th></tr>
        <tr><td>對流層</td><td>0–${M.LAYERS[0].hi}</td><td>隨高度下降</td><td>天氣；空氣的大部分質量和幾乎所有的水蒸氣</td></tr>
        <tr><td>平流層</td><td>${M.LAYERS[1].lo}–${M.LAYERS[1].hi}</td><td>隨高度上升</td><td>臭氧層吸收紫外線</td></tr>
        <tr><td>中氣層</td><td>${M.LAYERS[2].lo}–${M.LAYERS[2].hi}</td><td>隨高度下降</td><td>最冷的一層；流星在此燒盡</td></tr>
        <tr><td>熱氣層</td><td>${M.LAYERS[3].lo} 以上</td><td>隨高度上升</td><td>吸收 X 射線和遠紫外線；極光</td></tr>
      </table>
      <p>熱氣層之上，稀薄的<b>外氣層</b>逐漸消失於太空。各層邊界會變動：對流層在赤道上空比在兩極上空厚。</p>
      <p><b>為什麼是鋸齒狀？</b>對流層是從下方由地面加熱的，所以向上變冷，在標準大氣中每 km 約降低 ${M.LAPSE} °C。在平流層，臭氧（O<sub>3</sub>，${M.OZONE.lo}–${M.OZONE.hi} km，藍色）吸收紫外線並使空氣變暖，所以溫度再度上升。中氣層幾乎沒有東西吸收陽光，因此向上變冷。在熱氣層，那裡稀少的分子吸收太陽能量最高的輻射，達到非常高的溫度。</p>
      <p>臭氧層保護生命免受會損傷 DNA 的紫外線輻射。對流層中的溫室氣體，水蒸氣、CO<sub>2</sub>、甲烷等，使地球表面保持在足以維持生命的溫暖程度。</p>`,
    cam: { target: [ST.atmos - 0.4, -0.1, 0], az: 0, el: 4, dist: 46 }, lit: 'tcurve', look: {}, scene: 'atmos',
    fig: "大氣各層的溫度",
  },
  {
    kicker: '4.5', title: "全球風型", sub: "不均勻的加熱與自轉的地球",
    body: `
      <p class="lede">全球風從陽光開始。陽光在赤道最強，所以那裡的空氣受熱最多，密度變小而上升；兩極的空氣又冷又密而下沉。空氣從高壓流向低壓，以平衡這個差異。</p>
      <p><b>每個半球有三個環流。</b>在赤道，溫暖潮濕的空氣上升、冷卻，並以大雨的形式放出水分：熱帶雨林。在高空它流向兩極，在北緯和南緯 30° 附近以乾空氣的形式下沉，所以世界上許多大沙漠位於 30° 附近（撒哈拉、阿拉伯、澳洲）。這個循環是<b>哈德里環流</b>（紅色）。在 60° 附近空氣再度上升，帶來降雨，而在兩極則下沉：<b>極地環流</b>。兩者之間的<b>費雷爾環流</b>朝相反方向轉動。</p>
      <p><b>科氏效應。</b>地球向東自轉，所以橫越地表移動的空氣在北半球向右偏轉，在南半球向左偏轉。沿地表返回赤道的空氣被轉成<b>信風</b>，從東北方吹來（赤道以南則是東南方）。在 30° 到 60° 之間流向極地的空氣成為<b>西風帶</b>；離開兩極的空氣成為<b>極地東風</b>。</p>
      <table class="data">
        <tr><th>緯度</th><th>地面風</th><th>空氣</th><th>氣候</th></tr>
        <tr><td>0°</td><td>無風（赤道無風帶）</td><td>上升</td><td>潮濕</td></tr>
        <tr><td>0–30°</td><td>信風</td><td></td><td></td></tr>
        <tr><td>30°</td><td>無風</td><td>下沉</td><td>乾燥</td></tr>
        <tr><td>30–60°</td><td>西風帶</td><td></td><td></td></tr>
        <tr><td>60°</td><td></td><td>上升</td><td>潮濕</td></tr>
        <tr><td>60–90°</td><td>極地東風</td><td></td><td></td></tr>
      </table>
      <p>這些風把熱從熱帶帶往兩極，驅動表層洋流，並決定何處降雨，因此塑造了生物群系的分布型態。</p>`,
    cam: { target: [ST.winds + 0.9, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "大氣環流",
  },
  {
    kicker: '4.6', title: "集水區", sub: "所有流向同一處的土地",
    body: `
      <p class="lede"><b>集水區</b>（流域）是所有排入同一個水體的土地：溪流、河川、湖泊或海灣。它的邊緣是<b>分水嶺</b>，即山脊頂部，落在一側的雨水流向一個出口，落在另一側的雨水則流向另一個出口。</p>
      <p><b>圖中所示。</b>雨滴沿著最陡的下坡路線流動。紅色分水嶺內的每一滴雨最後都進入溪流，並經由出口處的湖離開；剛好落在分水嶺外的雨滴則流向下一個集水區。</p>
      <p>集水區是層層相套的：小的排入大的。切薩皮克灣的集水區涵蓋六個州和華盛頓特區，面積約 ${k(M.CHESAPEAKE.mi2)} 平方英里。</p>
      <p><b>是什麼塑造集水區。</b>它的面積、長度和坡度、土壤與植被，決定了水多快到達溪流。陡峭、裸露或鋪面的地面使水快速以逕流的形式流走，並帶著沉積物和污染物；森林和濕地則使水變慢、過濾水，並讓水滲入以補充地下水。</p>
      <p><b>集水區內任何地方的人類活動，都會到達它的出口。</b>農場的肥料和糞肥把氮和磷帶往下游（餵養海灣中的藻華）；砍伐森林和為城市鋪設路面增加了沉積物，並使洪水的高峰更高、更快到來；採礦和工業則增加有毒金屬。</p>
      <p><b>範例</b>（假設的）。${F(M.STORM.cm)} cm 的雨落在一個 ${M.STORM.km2} km² 的集水區上：</p>
      <div class="eq">${tex(String.raw`${M.STORM.km2}\ \text{km}^2 \times 10^6\ \tfrac{\text{m}^2}{\text{km}^2} \times ${M.STORM.cm / 100}\ \text{m} = ${k(M.STORM_M3)}\ \text{m}^3`)}</div>
      <p>如果其中 ${pct(M.STORM.runoff)} 成為逕流而不是滲入地下，就有 ${k(M.STORM_RUNOFF)} m³ 到達溪流。</p>`,
    cam: { target: [ST.shed, 0.3, 0.4], az: 12, el: 36, dist: 34 }, lit: 'divide', look: {}, scene: 'shed',
    fig: "集水區及其分水嶺",
  },
  {
    kicker: '4.7', title: "太陽輻射與地球的季節", sub: "光的角度與地軸的傾斜",
    body: `
      <p class="lede"><b>日射量</b>是到達地球表面的太陽輻射。太陽在頭頂正上方之處最強，向兩極則減弱。</p>
      <p><b>角度。</b>一束陽光正對地面照射時，照亮的面積最小。太陽較低時，同樣的光束會散布在較大的面積上（插圖），而且在途中穿過更多的大氣。每平方公尺的能量按太陽高度的正弦成比例下降。在大氣層頂端，正對時，陽光提供約 ${k(M.SOLAR)} W/m²。</p>
      <p><b>季節。</b>地球的自轉軸傾斜 ${M.TILT}°，並且在地球繞太陽公轉時，在太空中一直指向同一個方向（紅色的軸）。在 6 月至點前後，北半球向太陽傾斜：正午太陽很高、白天很長，那裡是夏天，南方則是冬天。六個月後，南半球向太陽傾斜。在春分和秋分，兩個半球都不傾向太陽，太陽在赤道正上方。</p>
      <p>當太陽位於緯度 <i>δ</i> 的正上方時，緯度 <i>φ</i> 的正午太陽高度為 90° − |<i>φ</i> − <i>δ</i>|。在北緯 ${M.SUN.lat}°：</p>
      <table class="data">
        <tr><th>日期</th><th>太陽直射緯度</th><th>正午太陽高度</th><th>每 m² 地面的能量</th></tr>
        ${S.map(x => `<tr><td>${x.n}</td><td>${x.d ? lat(x.d) : "0°（赤道）"}</td><td>${F(x.e)}°</td><td>正對時的 ${pct(x.i)}</td></tr>`).join('')}
      </table>
      <p>距離並不是造成季節的原因：地球在 1 月初離太陽最近（約 ${M.ORBIT.peri} 百萬 km），在 7 月初離太陽最遠（約 ${M.ORBIT.aph} 百萬 km），分別正值北半球的冬季和夏季。</p>`,
    cam: { target: [ST.sun + 4.6, -0.2, 0], az: 0, el: 30, dist: 54 }, lit: 'axis', look: {}, scene: 'sun',
    fig: "季節",
  },
  {
    kicker: '4.8', title: "地球的地理與氣候", sub: "山脈、海洋與雨影",
    body: `
      <p class="lede"><b>天氣</b>是大氣在數小時和數天內的狀態；<b>氣候</b>是其溫度與降水的長期型態。氣候取決於緯度、全球風、洋流、離海的距離、海拔和地形。</p>
      <p><b>雨影。</b>來自海洋的潮濕空氣被推向山脈，被迫沿<b>迎風</b>面上升。上升的空氣膨脹並冷卻；冷卻到露點時，其中的水蒸氣凝結成雲，並以雨或雪的形式落下。失去水氣之後，空氣沿<b>背風</b>面下沉，被壓縮而變暖，山脈另一側的土地就很乾燥：在山脈雨影中的沙漠，像是內華達山脈以東的大盆地，或是安地斯山脈以東的巴塔哥尼亞草原。</p>
      <p><b>圖中</b>使用典型的速率：未飽和的空氣上升時每 km 約冷卻 ${R.dry} °C；一旦形成雲，凝結會釋放熱，每 km 只冷卻約 ${R.wet} °C。海平面上 ${R.T0} °C 的空氣在 ${R.base} km 處到達雲底：</p>
      <div class="eq">${tex(String.raw`${R.T0} - ${R.dry}(${R.base}) - ${R.wet}(${R.peak - R.base}) = ${F(M.SUMMIT_T, 0)}\ ^\circ\text{C at the ${R.peak} km summit}`)}</div>
      <p>乾燥下沉時，一路每 km 增溫 ${R.dry} °C：回到海平面時為 ${F(M.SUMMIT_T, 0)} + ${R.dry * R.peak} = ${M.LEE_T} °C，比開始時更暖也乾燥得多。</p>
      <p><b>海洋。</b>水的比熱很高，約為 ${M.HEAT.water} J/(g·°C)，而乾燥土壤約為 ${M.HEAT.soil}，所以水升溫和降溫都很慢：沿海的夏季和冬季比同緯度的內陸溫和。洋流也會搬運熱：墨西哥灣流把暖水帶往北方，使西歐以其緯度而言氣候溫和。</p>
      <p><b>海拔。</b>空氣隨高度變冷，所以山區的氣候比周圍低地涼爽。</p>`,
    cam: { target: [ST.shadow, 1.0, 0], az: 8, el: 10, dist: 42 }, lit: 'parcel', look: {}, scene: 'shadow',
    fig: "雨影",
  },
  {
    kicker: '4.9', title: "聖嬰與反聖嬰現象", sub: "太平洋的擺盪與全球天氣",
    body: `
      <p class="lede"><b>聖嬰—南方振盪</b>（ENSO）是熱帶太平洋的一種自然週期：每 2 到 7 年，其風和表層海水就從一種型態擺盪到另一種型態，全世界的天氣也隨之改變。</p>
      <p><b>正常（中性）年。</b>信風沿赤道由東向西吹，把溫暖的表層水堆積在太平洋西部，靠近印尼和澳洲。在那裡，溫暖表層水與冷深層水之間的界線，即<b>斜溫層</b>，位於約 ${M.WEST_M} m 深處；在南美洲外海則只有約 ${M.EAST_M} m 深。在祕魯外海，當風把表層水吹離時，冷而富含養分的水從下方<b>湧升</b>，支撐起地球上最豐富的一些漁場。西部的暖水供給上升的空氣和大雨。</p>
      <p><b>聖嬰現象。</b>信風減弱，甚至逆轉。暖水向東擴散越過太平洋，斜溫層變平，所以南美洲外海的湧升只帶上來暖水。漁場崩潰；祕魯和厄瓜多發生水災；印尼和澳洲遭受乾旱和野火；美國南部的冬天往往更潮濕。全球平均溫度會暫時上升。</p>
      <p><b>反聖嬰現象</b>則相反：信風更強，東部的水更冷、湧升更多，西部的雨更大，而美國南部常發生乾旱。</p>
      <p>當赤道中太平洋（Niño 3.4 區）的海面溫度比平均高出至少 ${M.ENSO.thr} °C 時，NOAA 宣告聖嬰狀態；低於平均至少 ${M.ENSO.thr} °C 時，則宣告反聖嬰。圖依序循環經過中性、聖嬰、中性和反聖嬰。</p>`,
    cam: { target: [ST.enso + 0.5, -0.4, 0], az: 12, el: 12, dist: 42 }, lit: 'warm', look: {}, scene: 'enso',
    fig: "赤道太平洋",
  },
];

const samp = s => M.pctRound(M.sample(s.c));
const day = s => M.dayOf(s.c);
export const PLATES = {
  // 4.1
  ocean: { text: "海洋岩石圈：在洋脊形成的玄武岩，走得越遠就越老、越冷（也越深）。到了海溝處，它的密度大到足以沉入地函。", facts: () => [["洋脊到海溝", `${k(M.RIDGE_KM)} km`], ["海溝處的年齡", `${M.TRENCH_AGE} 百萬年`]] },
  west: { text: "洋脊另一側的板塊，以相同的速率移離。它的磁條帶與近側的互為鏡像。", facts: () => [['spreading', `${M.SPREAD.rate} cm/yr`]] },
  cont: { text: "大陸地殼比海洋地殼更厚、密度更小，所以兩者聚合之處，海洋板塊會沉到大陸地殼之下。從板片上升的熔融物質在大陸邊緣形成火山。", facts: () => [] },
  mantle: { text: "軟流圈：熱到可以極緩慢流動的固態岩石。這裡的對流把熱帶出地球，並移動上方的板塊。", facts: () => [] },
  sea: { text: "板塊之上的海洋。在年輕而溫暖的洋脊上方最淺，在海溝處最深。", facts: () => [] },
  ridge: { text: "張裂型邊界。板塊分開時，岩漿上升到空隙中，冷卻成新的海底，並記錄當時的磁場。", facts: () => [['type', 'divergent']] },
  melt: { text: "從下沉板塊擠出的水降低了上方地函的熔點。岩漿上升，供給火山。", facts: () => [['type', 'convergent']] },
  quakes: { text: "地震發生在板塊相互摩擦錯動之處，沿著下沉的板片越來越深。", facts: () => [] },
  motion: { text: "板塊每年移動幾公分：很慢，但歷經數百萬年，足以使海洋張開和閉合。", facts: () => [['example', `${M.ageMyr(M.AGE_EX.km)} 百萬年內 ${k(M.AGE_EX.km)} km`]] },
  // 4.2
  ...Object.fromEntries(H.map(h => [h.key, { text: `${h.name}: ${h.what}.`, facts: () => [['depth', `${h.top}–${h.bot} cm`]] }])),
  grass: { text: "植物覆蓋保護土壤：葉子減緩雨滴的衝擊，根固定土壤，枯死的植物物質增加腐植質。", facts: () => [["侵蝕，長草", `${M.EROSION.grass} t/ha/yr`]] },
  rain: { text: "雨水不是滲入土壤，就是在其表面形成逕流。裸露、壓實或鋪面的地面使更多雨水以逕流流走。", facts: () => [] },
  infil: { text: "向下滲入的水把溶解的礦物質和細黏土帶出上層土層（淋溶），並沉積在 B 層。", facts: () => [] },
  erosion: { text: "被來自裸露地面的逕流帶走的表土。A 層是最肥沃的一層，最先流失。", facts: () => [["裸露地面", `${M.EROSION.bare} t/ha/yr`], ["損失 1 cm 表土需時", `${M.YEARS_PER_CM.bare} years`]] },
  stream: { text: "被侵蝕的土壤成為沉積物：它使水變混濁，掩埋魚類產卵的礫石，並帶著養分和農藥。", facts: () => [] },
  // 4.3
  triangle: { text: "USDA 土壤質地三角形。每一邊是一種顆粒大小，從 0 到 100%；三角形內部的每個點是三者的一種混合。", facts: () => [] },
  classes: { text: "從砂到黏土的十二個質地類別。壤土位於中間：砂、坋和黏土的混合。", facts: () => [] },
  sample: { text: "樣本的點。黏土沿水平線向左讀到左邊，坋沿平行於左邊的線讀，砂沿平行於右邊的線讀。", facts: s => { const [a, b, c] = samp(s); return [['sand', `${a}%`], ['silt', `${b}%`], ['clay', `${c}%`], ['class', M.texture(a, b, c)]]; } },
  jar: { text: "瓶罐測試：把土壤在水中搖勻，讓它沉澱。砂約一分鐘沉下去，坋要幾小時，黏土可能需要一天或更久。", facts: () => [] },
  sandL: { text: "砂：顆粒最大，0.05 到 2 mm。孔隙大：水排得快，保住的養分很少。", facts: s => [['share', `${samp(s)[0]}%`]] },
  siltL: { text: "坋：0.002 到 0.05 mm，各方面的性質都介於砂和黏土之間。", facts: s => [['share', `${samp(s)[1]}%`]] },
  clayL: { text: "黏土：小於 0.002 mm。極小的孔隙緊緊抓住水，排水慢；帶電的表面抓住養分陽離子。", facts: s => [['share', `${samp(s)[2]}%`]] },
  // 4.4
  ...Object.fromEntries(M.LAYERS.map(L => [L.key, { text: `${L.name}：約從 ${L.lo} 到 ${L.hi} km${L.key === 'thermo' ? " 以上" : ''}；溫度 ${L.trend}。`, facts: () => [['altitude', `${L.lo}–${L.hi} km`], ["該層頂端", `${F(M.tempAt(L.hi), 0)} °C`]] }])),
  ozone: { text: "臭氧層，O₃ 集中之處。它吸收太陽大部分的紫外線輻射，使平流層變暖，並保護下方的生命。", facts: () => [['altitude', `${M.OZONE.lo}–${M.OZONE.hi} km`]] },
  tcurve: { text: "美國標準大氣（1976 年）中溫度與高度的關係。方向每改變一次，標示出一層的邊緣。", facts: () => [["海平面", `${M.PROFILE[0][1]} °C`], ['tropopause', `${M.PROFILE[1][0]} km 處 ${M.PROFILE[1][1]} °C`], ['mesopause', `${M.PROFILE[7][0]} km 處 ${M.PROFILE[7][1]} °C`]] },
  probe: { text: "某一個高度的讀數，就像氣球或火箭在上升途中所測得的。", facts: s => { const z = M.altitude(s.c); return [['altitude', `${F(z, 0)} km`], ['temperature', `${F(M.tempAt(z), 0)} °C`], ['layer', M.layerAt(z).name.toLowerCase()]]; } },
  n2: { text: "氮，N₂：空氣的大部分，化學性質不活潑。細菌把它固定成生物可以利用的形式。", facts: () => [["占乾空氣的比例", `${M.AIR[0][2]}%`]] },
  o2: { text: "氧，O₂，由光合作用產生，用於呼吸作用和燃燒。", facts: () => [["占乾空氣的比例", `${M.AIR[1][2]}%`]] },
  ar: { text: "氬是一種惰性氣體，占了最後 1% 的幾乎全部。二氧化碳只占極小的比例，卻是強力的溫室氣體。", facts: () => [['argon', `${M.AIR[2][2]}%`], ['CO₂', `約 ${M.CO2_PPM} ppm`]] },
  // 4.5
  globe: { text: "地球，在赤道受熱最強（那裡陽光幾乎正對照射），並向東自轉。", facts: () => [] },
  hadley: { text: "哈德里環流：空氣在赤道上升，在高空流向極地，在 30° 附近下沉，並沿地表以信風的形式返回。", facts: s => { const p = M.hadleyPhase(M.frac(s.c / M.WIND.run)); return [['parcel', `北緯 ${F(p.lat, 0)}°`], ['now', p.stage]]; } },
  ferrel: { text: "費雷爾環流，位於 30° 與 60° 之間：由兩側的環流驅動，在 30° 下沉，在 60° 上升。", facts: () => [] },
  polar: { text: "極地環流：冷而密的空氣在兩極上空下沉，向 60° 擴散，在那裡遇到較溫和的空氣而上升。", facts: () => [] },
  trades: { text: "信風：沿地面流回赤道的空氣，被科氏效應轉向西。在北半球來自東北，在南半球來自東南。", facts: () => [['latitudes', '0–30°']] },
  westerlies: { text: "西風帶：在 30° 到 60° 之間流向極地的地面空氣，被轉向東。它們把天氣由西向東帶過北美洲和歐洲。", facts: () => [['latitudes', '30–60°']] },
  easterlies: { text: "極地東風：從兩極流出的冷空氣，被轉向西。", facts: () => [['latitudes', '60–90°']] },
  // 4.6
  land: { text: "陸地表面。水總是往低處流，所以土地的形狀決定了每一滴水的去向。", facts: () => [] },
  streamS: { text: "溪流和出口處的湖：落在分水嶺內的每一滴水都從這裡經過。", facts: () => [["暴雨逕流（假設的）", `${k(M.STORM_RUNOFF)} m³`]] },
  divide: { text: "分水嶺：圍出集水區的山脊線。落在兩側的雨水排向不同的出口。", facts: () => [] },
  inside: { text: "分水嶺內的雨。無論它一路帶走什麼，土壤、肥料、道路上的油，最後都到達出口。", facts: () => [] },
  outside: { text: "剛好落在分水嶺外的雨水往另一個方向流，流入鄰近的集水區。", facts: () => [] },
  // 4.7
  sunS: { text: "太陽。它的光以近乎平行的光線到達地球。", facts: () => [["在大氣層頂端", `${k(M.SOLAR)} W/m²`]] },
  orbit: { text: "地球的軌道近乎圓形。地球在 1 月初最接近太陽,所以距離不能解釋四季。", facts: () => [['closest', `${M.ORBIT.peri} 百萬 km`], ['farthest', `${M.ORBIT.aph} 百萬 km`]] },
  earth: { text: "地球及其赤道、回歸線和極圈。回歸線標示太陽能直射到的最北和最南界線。", facts: s => [['date', M.dateOf(day(s))]] },
  axis: { text: `地軸傾斜 ${M.TILT}°,並且始終指向同一方向。紅點標示太陽直射之處。`, facts: s => { const d = M.decl(day(s)); return [['date', M.dateOf(day(s))], ["太陽直射於", lat(d)]]; } },
  rays: { text: "從太陽射來的陽光。", facts: () => [] },
  ground: { text: `北緯 ${M.SUN.lat}° 的平地。`, facts: s => [["正午太陽高度", `${F(M.noonElev(M.SUN.lat, M.decl(day(s))))}°`]] },
  beam: { text: "一束寬度固定的陽光:無論日期為何,能量都相同。", facts: () => [] },
  patch: { text: "這束光照亮的地面。它的面積是光束面積的 1/sin(太陽高度) 倍,所以每平方公尺的能量是正對時的數值乘以 sin(太陽高度)。", facts: s => { const e = M.noonElev(M.SUN.lat, M.decl(day(s))); return [["地面光斑/光束", F(1 / M.intensity(e), 2)], ["每 m² 的能量", `正對時的 ${pct(M.intensity(e))}`]]; } },
  // 4.8
  sea2: { text: "海洋,空氣在這裡吸收水氣。", facts: () => [] },
  range: { text: "橫越盛行風的山脈,迫使空氣爬升越過。", facts: () => [['height', `${R.peak} km`]] },
  forest: { text: "迎風坡獲得降雨,並能支持森林。", facts: () => [] },
  cloud: { text: "上升的空氣冷卻到足以使水氣凝結的地方,就形成雲。", facts: () => [["雲底", `${R.base} km`]] },
  rainR: { text: "迎風側的雨:空氣從海洋帶來的水。", facts: () => [] },
  parcel: { text: "一團空氣。上升時,它膨脹並冷卻;達到飽和後降溫變慢,因為凝結會釋放熱。下沉時,它被壓縮並升溫。", facts: s => { const x = M.parcelX(M.frac(s.c / R.run)); return [["地面高度", `${F(M.ground(x), 1)} km`], ['temperature', `${F(M.parcelT(x), 0)} °C`]]; } },
  // 4.9
  cold: { text: "斜溫層以下的冷水:密度大,並富含由下沉有機物分解而來的養分。", facts: () => [] },
  warm: { text: "溫暖的表層水。信風把它堆積在西邊;信風減弱時,它向東擴散。", facts: s => { const e = M.enso(s.c); return [["Niño 3.4 距平(模型)", `${M.anomaly(e) >= 0 ? '+' : '−'}${F(Math.abs(M.anomaly(e)))} °C`], ['state', M.phase(M.anomaly(e))]]; } },
  thermocline: { text: "斜溫層,溫度在此隨深度快速下降。正常年份它向東傾斜上升,聖嬰年則變平。", facts: s => { const e = M.enso(s.c); return [['west', `${k(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`], ['east', `${k(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`]]; } },
  asia: { text: "印尼和澳洲北部:暖水在附近時多雨,聖嬰年則乾旱。", facts: () => [] },
  samerica: { text: "秘魯和厄瓜多:通常乾燥,外海有冷水湧升;聖嬰年則發生水災。", facts: () => [] },
  tradesE: { text: "信風,沿赤道由東向西吹。聖嬰時減弱,反聖嬰時增強。", facts: s => [['strength', `正常的 ${pct(Math.max(0, M.trades(M.enso(s.c))))}`]] },
  upwell: { text: "南美洲外海的湧升流:表層水被向西推開時,冷而富含養分的水上升補充,供給浮游生物和鯷魚漁業。", facts: () => [] },
  storms: { text: "上升的空氣和豪雨位於最暖的水域上方。聖嬰時它們東移到太平洋中部。", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/earthsystems.mjs

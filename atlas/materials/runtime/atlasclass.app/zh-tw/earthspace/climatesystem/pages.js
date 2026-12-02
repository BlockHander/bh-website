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
    kicker: "第 7 章", title: "氣候與碳循環", sub: "決定地球溫度的因素，以及改變它的因素",
    body: `
      <p class="lede">地球的氣候取決於一種平衡：以陽光形式到來的能量，與以熱形式離開的能量。任何改變這個平衡的因素，從地球軌道的形狀到大氣中的氣體，都會改變氣候。</p>
      <p>這張圖顯示了這個平衡。陽光射入；約 ${pc(M.ALBEDO)} 直接被反射回去；其餘的使地面變暖，地面再以紅外線形式輻射熱。空氣中的氣體吸收大部分紅外線，並把一部分送回地面，使地表比原本溫暖許多。</p>
      <p>本章會算出這份能量收支，追蹤碳在空氣、海洋、植物與岩石之間的移動，探討過去是什麼改變了氣候，解讀 1959 年以來的二氧化碳紀錄，最後說明科學家如何預測到 2100 年的氣候。</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "地球的能量收支",
  },
  {
    kicker: '7.1', title: "地球的能量收支", sub: "陽光進、熱量出，以及溫室效應",
    body: `
      <p class="lede">在地球的距離上，陽光對正對太陽的表面帶來 ${k(M.SOLAR)} W/m²。地球以面積 πR² 的圓盤接收這些能量，卻把它分散到面積 4πR² 的自轉球體上，因此整個表面的平均值是四分之一：</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>反射。</b>雲、冰、雪與明亮的地面約反射其中的 ${pc(M.ALBEDO)}（地球的<b>反照率</b>）。其餘被吸收：</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>輻射。</b>溫暖的物體以 σT⁴ 輻射能量（斯特凡–波茲曼定律）。如果地球沒有大氣，它會一直升溫到輻射出的能量恰好等於吸收的能量：</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>溫室效應。</b>地球的平均表面溫度約 ${M.T_REAL} K（${k(M.toC(M.T_REAL))} °C），比上述高出約 ${k(M.GREENHOUSE)} °C。陽光能穿過空氣，但地面放出的紅外線會被<b>溫室氣體</b>（水氣、二氧化碳、甲烷、一氧化二氮）吸收，這些氣體再把其中一部分向下重新輻射（藍色箭頭）。地表持續升溫，直到逸向太空的熱再次等於吸收的陽光。</p>
      <p><b>失去平衡。</b>增加溫室氣體會多困住一點熱，因此地球現在吸收的能量略多於輻射的能量，平均接近 1 W/m²。這些多出來的能量約 90% 進入海洋。</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "地球的能量收支",
  },
  {
    kicker: '7.2', title: "碳循環", sub: "碳儲存在哪裡，又如何移動",
    body: `
      <p class="lede">碳在<b>大氣圈</b>、<b>生物圈</b>、<b>水圈</b>與<b>岩石圈</b>之間移動。圖中把每個儲庫畫成一個方塊，其體積與所含的碳成正比（單位為十億噸碳，GtC；IPCC AR6，已四捨五入）。</p>
      <table class="data">
        <tr><th>儲庫</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>自然的流量很大，但是平衡的。</b>植物每年經由光合作用吸收約 ${M.NATURAL.photosynthesis} GtC，呼吸作用與分解作用歸還的量差不多。海洋每年吸收與釋放約 ${M.NATURAL.oceanSwap} GtC。在數百萬年的時間尺度上，岩石風化與碳酸鹽殼的掩埋把碳移入岩石圈，火山再把它送回來。</p>
      <p><b>人類加入了單向的流量。</b>2023 年，燃燒化石燃料釋放了 ${M.HUMAN.fossil} GtC（約 ${k(M.HUMAN.fossil * M.CO2_GTC)} 十億噸 CO₂），土地開墾又釋放了 ${M.HUMAN.landUse} GtC（Global Carbon Budget 2024）。這 ${F(M.EMITTED)} GtC 去了哪裡？</p>
      <table class="data">
        <tr><th>去向</th><th>GtC</th><th>占比</th></tr>
        <tr><td>留在空氣中</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>進入海洋</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>進入陸生植物與土壤</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>空氣中每 1 百萬分之一（ppm）的 CO₂ 約為 ${M.PPM_GTC} GtC，因此留下來的 ${M.SINKS.air} GtC 使它上升了</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>海洋吸收的碳會形成碳酸：自工業化之前以來，表層海水的酸性已增加約 0.1 個 pH 單位，使珊瑚與貝類更難建造它們的殼。</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "碳儲庫（按比例）",
  },
  {
    kicker: '7.3', title: "氣候為何會改變", sub: "軌道、太陽、火山與溫室氣體",
    body: `
      <p class="lede">任何改變地球吸收陽光量或改變熱量逸出量的因素，都會改變氣候。這些原因作用的時間長短差異很大。</p>
      <p><b>地球的軌道</b>（數萬到數十萬年）。三種緩慢的週期，即<b>米蘭科維奇週期</b>，改變陽光在各季節與各緯度的分布（圖中畫得誇大）：</p>
      <table class="data">
        <tr><th>週期</th><th>改變的是什麼</th><th>範圍</th><th>大約每隔</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')} 年</td></tr>`).join('')}
      </table>
      <p>它們掌控了冰河時期的節奏。在末次冰盛期，約 ${k(M.LGM.kyr * 1000)} 年前，地球平均約冷了 ${M.LGM.colder} °C，海平面約低了 ${M.LGM.sea} m。南極冰中封存的空氣顯示，在 ${k(M.ICE_CORE.kyr * 1000)} 年間，CO₂ 在冰期的約 ${M.ICE_CORE.lo} ppm 與暖期的 ${M.ICE_CORE.hi} ppm 之間擺盪。軌道啟動了每一次變化，CO₂ 再把它放大：這就是一種回饋。</p>
      <p><b>太陽</b>（數年到數十億年）。在 11 年的太陽黑子週期中，它的輸出約有 0.1% 的變化。在數十億年間，它已增亮約 30%。</p>
      <p><b>火山</b>（一兩年）。大規模噴發會把硫的液滴送入平流層，反射陽光：1991 年皮納圖博火山噴發後，地球降溫了約 0.5 °C，持續一年左右。</p>
      <p><b>板塊與生命</b>（數百萬年或更久）。大陸的移動改變洋流與冰能堆積的位置；造山作用加速風化，從而降低 CO₂。</p>
      <p><b>溫室氣體</b>（數十年到數千年）。自 1800 年代以來，人類活動使 CO₂ 與其他氣體增加，已成為變化的主因。</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "地球的軌道與自轉軸，緩慢變化",
  },
  {
    kicker: '7.4', title: "二氧化碳的紀錄", sub: "基林曲線，1959 年至今",
    body: `
      <p class="lede">1958 年，查爾斯·大衛·基林開始在夏威夷的火山冒納羅亞測量二氧化碳，那裡遠離城市與森林。測量持續到今天（NOAA）。圖中畫出了這些資料。</p>
      <table class="data">
        <tr><th>年份</th><th>CO₂（ppm，年平均）</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>上升，而且越來越快。</b>從 ${M.MLO[0][0]} 到 ${M.MLO[2][0]}，CO₂ 上升了 ${F(M.RISE)} ppm：</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>工業化之前約為 ${M.PRE} ppm（來自冰芯），因此現在空氣中的 CO₂ 多了約 ${pc(M.MLO[2][1] / M.PRE - 1)}，比 ${k(M.ICE_CORE.kyr * 1000)} 年冰芯紀錄中的任何時候都高。</p>
      <p><b>每年的鋸齒。</b>每年春夏，北半球的森林生長並吸走 CO₂；每年秋冬，分解作用再把它釋放出來。濃度在 5 月前後達到高峰，在 9 月前後降到低點，擺盪約 ${2 * M.SEASON} ppm：這是地球在呼吸。</p>
      <p><b>我們怎麼知道它來自化石燃料。</b>化石碳已有數百萬年之久，所以早已失去全部的放射性碳-14，而且植物在形成它時偏好較輕的碳-12。隨著 CO₂ 上升，空氣中碳-14 與碳-13 所占的比例都下降了，這正是燃燒化石碳所預測的。空氣中的氧也略微減少，因為燃燒會消耗氧。</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "基林曲線",
  },
  {
    kicker: '7.5', title: "預測氣候", sub: "模型、情境與它們的推估",
    body: `
      <p class="lede"><b>氣候模型</b>把大氣、海洋、冰與陸地分成 3D 網格，並依時間逐步推進物理定律：能量、運動、水與碳。科學家讓模型回頭運算過去，再與實際測量比對，以此檢驗模型。</p>
      <p><b>已經發生的事。</b>在 ${M.OBS.span}，地球表面比 1850–1900 年暖了約 ${M.OBS.warm} °C；從 1901 到 2018 年，海平面上升約 ${M.OBS.sea} m，原因是海水膨脹，以及冰河與冰蓋融化（IPCC AR6）。</p>
      <p><b>可能發生的事。</b>未來主要取決於還會排放多少 CO₂，所以模型會在不同的<b>情境</b>下運行。到 2081–2100 年的最佳暖化估計（見圖；曲線為示意）：</p>
      <table class="data">
        <tr><th>情境</th><th>排放</th><th>暖化（°C）</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>每個估計都有一個範圍，主要是因為雲與其他回饋的反應強度並不確定。無論哪種情境，海平面都會持續上升數百年，因為深海慢慢變暖，冰蓋也會逐漸反應。</p>
      <p><b>運用預測。</b>預測幫助社區做規劃：更高的海堤、適合更炎熱夏天的作物、應付更長乾旱的儲水設施。2015 年的巴黎協定設定了把升溫控制在遠低於 2 °C，並力求 1.5 °C 的目標（虛線）。</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "三種未來下，到 2100 年的暖化",
  },
];

const B = () => [["入射，平均後", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "地球吸收陽光，並把相同的能量以紅外線輻射出去。", facts: () => [...B(), ['surface', `${M.T_REAL} K（${k(M.toC(M.T_REAL))} °C）`]] },
  atmos: { text: "大氣：幾乎讓陽光穿透，但其中的溫室氣體會吸收紅外線。", facts: () => [["它造成的暖化", `約 ${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "陽光落在地球的截面上，也就是面積 πR² 的圓盤，卻分散到整個球面 4πR² 上。", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "抵達地球的陽光。", facts: () => [["在地球處", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "直接被反射回太空的陽光所占的比例：地球的反照率。", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "溫暖的地表輻射出的紅外線。平衡時，它帶走的能量與地球吸收的一樣多。", facts: () => [["沒有大氣時", `${k(M.T_BARE)} K`]] },
  backrad: { text: "被溫室氣體吸收並向下重新輻射的紅外線。它使地表保持較暖。", facts: () => [["溫室暖化", `約 ${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}：一個碳的儲庫。`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "自然的交換：光合作用與呼吸作用，以及海洋吸收與釋放 CO₂。每一項大致平衡。", facts: () => [['photosynthesis', `每年約 ${M.NATURAL.photosynthesis} GtC`], ["海洋 ⇄ 空氣", `每年約 ${M.NATURAL.oceanSwap} GtC`]] },
  human: { text: "來自化石燃料與土地開墾的碳。約一半留在空氣中；海洋與陸地吸收其餘的部分。", facts: () => [["釋放量（2023）", `${F(M.EMITTED)} GtC`], ["留在空氣中", pc(M.AIRBORNE)], ["CO₂ 的上升", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "太陽，位於地球橢圓軌道的一個焦點上。", facts: () => [] },
  ecc: { text: "離心率：軌道被拉長的程度。這裡畫得比實際拉長許多。", facts: () => [['range', M.MILANK[0].range], ['cycle', `約 ${M.MILANK[0].period.toLocaleString('en-US')} 年`]] },
  earth3: { text: "地球。它的季節來自傾斜，而不是它與太陽的距離。", facts: () => [] },
  tilt: { text: "傾角：地球自轉軸的傾斜。傾角越大，夏天越熱、冬天越冷。這裡畫得比實際變化陡 5 倍。", facts: s => [["目前的傾角（圖中）", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "歲差：自轉軸緩慢繞著圓擺動，改變地球最接近太陽時是哪個季節。", facts: () => [['cycle', `約 ${M.MILANK[2].period.toLocaleString('en-US')} 年`]] },
  // 7.4
  trend: { text: "冒納羅亞（NOAA）的年平均，以一條穿過三個年平均值的平滑曲線表示。", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "各季節的 CO₂：冬天上升、夏天下降，年復一年地升高（季節擺盪為示意）。", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "自 1850–1900 年以來觀測到的暖化（已平滑，形狀為示意）。", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["到 2081–2100 年的暖化", `${s.warm} °C`]] }])),
  paris: { text: "巴黎協定的目標：遠低於 2 °C，力求 1.5 °C。", facts: () => [] },
};

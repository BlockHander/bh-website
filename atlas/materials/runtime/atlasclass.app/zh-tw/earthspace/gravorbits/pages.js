// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: "第 3 章", title: "軌道與重力", sub: "行星、衛星與人造衛星如何運動，以及為什麼",
    body: `
      <p class="lede">行星並不是以穩定的速度繞圓運動。1600 年代初，約翰尼斯·克卜勒根據第谷·布拉赫對火星的仔細觀測，找出每顆行星都遵循的三條規則。幾十年後，艾薩克·牛頓證明這三條都來自同一個原因：重力。</p>
      <p>圖中顯示一顆在拉長軌道上的行星。它飛快地掠過太陽，在遠端則慢慢爬行，但太陽到行星的連線在每段相等的時間裡掃過的面積都相同：靠近太陽的紅色扇形與遠處的藍色扇形，各是在軌道的十分之一週期內掃過的。</p>
      <p>同樣的定律使月球保持在軌道上，並讓人造衛星留在我們頭頂，而且藉由它們，我們還能秤出太陽的質量。</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "相等時間掃過相等面積",
  },
  {
    kicker: '3.1', title: "克卜勒第一定律", sub: "每條軌道都是橢圓，太陽位於一個焦點",
    body: `
      <p class="lede"><b>橢圓</b>是用一圈繩子套在兩根釘子上所畫出的形狀：到兩根釘子（<b>焦點</b>）的距離和保持不變，等於 ${tex.inline(String.raw`r_1 + r_2 = 2a`)}，其中 <i>a</i> 是<b>半長軸</b>，即最長寬度的一半。</p>
      <p><b>克卜勒第一定律：</b>每顆行星在橢圓上運動，太陽位於一個焦點。另一個焦點是空的。最近的點是<b>近日點</b>，距離為 ${tex.inline(String.raw`a(1-e)`)}；最遠的是<b>遠日點</b>，距離為 ${tex.inline(String.raw`a(1+e)`)}。</p>
      <p><b>離心率</b> <i>e</i> 表示橢圓被拉長的程度，從 0（圓）趨向 1。圖中軌道的 <i>e</i> = ${M.ELL.e}。真實行星的軌道幾乎是圓：</p>
      <table class="data">
        <tr><th>軌道</th><th>離心率</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>哈雷彗星</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>例題。</b>地球軌道的 <i>a</i> = 1 AU（${sci(M.AU, 3)} m），<i>e</i> = ${EARTH[3]}。在 1 月初的近日點，它距離是 ${F(M.EARTH_PERI, 3)} AU，離太陽約 ${F(M.PERI_KM)} 百萬 km；在 7 月初的遠日點，是 ${F(M.EARTH_APH, 3)} AU，約 ${F(M.APH_KM)} 百萬 km。這約 3% 的差異並不是造成季節的原因：地球在北半球的冬季最接近太陽。季節來自地球自轉軸的傾斜。</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "橢圓與它的焦點",
  },
  {
    kicker: '3.2', title: "克卜勒第二定律", sub: "相同時間掃過相同面積",
    body: `
      <p class="lede"><b>克卜勒第二定律：</b>從太陽到行星的連線，在相等的時間間隔內掃過相等的面積。</p>
      <p><b>圖。</b>兩個扇形都是連線在軌道十分之一週期內掃過的面積。在靠近太陽處，連線很短，所以行星必須走過很長的一段軌道才能掃過那麼大的面積；在遠處，連線很長，只需一小段就夠了。所以行星在近日點移動最快，在遠日點最慢（箭頭表示它的速率）。</p>
      <p>它最快與最慢速率的比是</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>對圖中的軌道（<i>e</i> = ${M.AREA.e}）來說，這是 ${F(M.SPEED_RATIO(M.AREA.e))}：靠近太陽時快 4 倍。對地球來說只有 ${F(M.EARTH_V_RATIO, 3)}，差異約 ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%。沿長橢圓運行的彗星幾週就繞過太陽，卻要花數十年待在遠方。</p>
      <p><b>為什麼。</b>太陽的拉力永遠直指太陽，所以它能使行星加速或減速，卻不能使它繞著太陽扭轉。因此行星的角動量保持不變，這就是相等時間掃過相等面積。行星向近日點落下時會加速，就像球滾下山坡一樣。</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "相等時間掃過相等面積",
  },
  {
    kicker: '3.3', title: "克卜勒第三定律", sub: "軌道越大，所需時間越長，且有規則可循",
    body: `
      <p class="lede"><b>克卜勒第三定律：</b>行星公轉週期的平方與它半長軸的立方成正比。若 <i>T</i> 以年、<i>a</i> 以 AU 為單位，對任何繞太陽運行的物體，</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>行星</th><th><i>a</i>（AU）</th><th><i>T</i>（年）</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>圖</b>把這些畫在雙對數紙上，定律就變成斜率為 3/2 的直線（因為 log <i>T</i> = 1.5 log <i>a</i>）。每顆行星都落在這條線上。</p>
      <p><b>例題。</b>火星的軌道寬 ${MARS[1]} AU（它的半長軸），所以它的一年是 ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)} 個地球年，與測得的 ${MARS[2]} 非常接近。一顆在 ${M.EX3.a} AU 處運行的小行星需要 ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)} 年。</p>
      <p>這條規則適用於繞同一個中心天體運行的任何東西：木星的衛星遵循它們自己的 <i>T</i>² ∝ <i>a</i>³，只是常數不同，因為常數取決於中心天體的質量（第 3.4 頁）。</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "克卜勒第三定律",
  },
  {
    kicker: '3.4', title: "牛頓的萬有引力定律", sub: "三條定律背後的同一個力",
    body: `
      <p class="lede">牛頓提出，每個質量都以一個力吸引其他每個質量，這個力與兩個質量成正比，與兩者中心距離的平方成反比：</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>圖。</b>兩個質量以大小相等、方向相反的力互相拉扯（牛頓第三定律）。隨著它們分開，力迅速減小：距離為兩倍時，力是四分之一，三倍時是九分之一，如下方曲線所示。</p>
      <p><b>例題。</b>太陽（${sci(M.M_SUN, 3)} kg）與地球（${sci(M.M_EARTH, 3)} kg）相距 ${sci(M.AU, 3)} m，彼此以約 ${sci(M.F_SUN_EARTH)} N 的力相拉。地球表面上一位 ${M.W_EX.kg} kg 的學生，距地心 ${k(M.R_E)} km，受到 ${k(M.WEIGHT)} N 的拉力：那就是他的重量。</p>
      <p><b>從牛頓到克卜勒。</b>對圓軌道來說，重力提供向心力 ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}，而速率是圓周長除以週期 ${tex.inline(String.raw`v = 2\pi r/T`)}。兩式合起來得到</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>這就是克卜勒第三定律，常數由中心質量 <i>M</i> 決定。反過來說，任何軌道都能秤出它所繞的天體的質量。地球的軌道（<i>r</i> = 1 AU，<i>T</i> = 1 年 = ${sci(M.YEAR, 3)} s）得出太陽的質量：</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "兩個質量之間的重力",
  },
  {
    kicker: '3.5', title: "人造衛星與衛星", sub: "繞著地球下落",
    body: `
      <p class="lede">人造衛星總是朝地球落下，但它橫向移動得如此之快，使地球表面在它下方彎曲遠離的速度，和它下落的速度一樣快。對半徑為 <i>r</i> 的圓軌道（從地心量起），重力決定了速率與週期：</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>對地球而言，<i>GM</i> = ${sci(M.GM_E, 3)} m³/s²。</p>
      <p><b>低軌道。</b>國際太空站飛在約 ${M.ISS.alt} km 高處，所以 <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km。它以 ${F(M.ISS_V / 1000, 2)} km/s 運動，${F(M.ISS_T / 60)} 分鐘繞一圈，一天約繞 ${F(M.SIDEREAL_DAY / M.ISS_T)} 圈。</p>
      <p><b>同步軌道。</b>一顆每個恆星日（${k(M.SIDEREAL_DAY)} s）繞一圈、位於赤道上方並朝地球自轉方向運行的衛星，會停在同一個地點上空。克卜勒第三定律決定了它的半徑：</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>在地表上方約 ${k(M.GEO_ALT)} km。氣象與電視衛星就在那裡，速率只有 ${F(M.GEO_V / 1000, 2)} km/s。<b>圖</b>是按比例畫的：太空站貼著地球上方飛過，而同步衛星隨著赤道上的藍點一起轉動。</p>
      <p>月球遵循同樣的定律，距離 ${k(M.MOON.a)} km，每 ${M.MOON.T} 天繞一圈。更高的軌道總是更慢，也需要更久。</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "繞地球的兩條軌道，按比例",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "一個橢圓，畫得比行星的軌道拉長許多，以便顯示它的形狀。", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "太陽位於橢圓的一個焦點。另一個焦點只是太空中的一點。", facts: () => [] },
  planet: { text: "行星。它到兩個焦點的距離之和永遠是同樣的長度，2a。", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "一圈繩子套在兩根釘子上，畫出的正是這個形狀：繩子的長度不會改變。", facts: () => [] },
  // 3.2
  orbit2: { text: "離心率為 0.6 的軌道，大約是某些彗星軌道的形狀。", facts: () => [] },
  near: { text: "靠近近日點時，在軌道十分之一週期內掃過的面積：半徑短，弧長長。", facts: () => [['time', "週期的 1/10"]] },
  far: { text: "靠近遠日點時，在軌道十分之一週期內掃過的面積：半徑長，弧長短。面積相同。", facts: () => [['time', "週期的 1/10"]] },
  planet2: { text: "行星朝太陽落下時加速，離開時減速。", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `平均的 ${F(M.speed(r), 2)} ×`]]; } },
  // 3.3
  law: { text: "T² = a³（年、AU）。在雙對數紙上是斜率為 3/2 的直線。", facts: () => [] },
  planets: { text: "八大行星，每一顆都恰好落在這條線上。", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} AU，${T} 年`]) },
  probe3: { text: "任何繞太陽運行的天體，從近地小行星到遙遠的彗星。", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "任意兩個質量。各自感受到同樣大小的拉力，朝向對方。", facts: s => [['separation', `${F(M.rNow(s.c), 2)} × 起始值`]] },
  forces: { text: "重力：大小相等、方向相反，以 1/r² 減小。", facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × 起始值`]] },
  curve: { text: "F 對 r：平方反比曲線。", facts: () => [["在 2r 處", '1/4'], ["在 3r 處", '1/9']] },
  // 3.5
  earth: { text: "地球，與兩條軌道按比例畫出。", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "國際太空站，位於近地軌道。", facts: () => [['altitude', `約${M.ISS.alt}公里`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "同步衛星：每個恆星日繞一圈，所以它懸在赤道上的一點上空。（圖中顯示太空站每天繞 " + M.ISS_LAPS + " 圈；實際約為 " + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};

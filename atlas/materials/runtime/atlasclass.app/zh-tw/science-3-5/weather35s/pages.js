// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];

export const PAGES = [
  {
    kicker: "第 3 章", title: "天氣與氣候", sub: "測量天空,找出它的規律",
    body: `
      <p class="lede"><b>天氣</b>是某個地方、某個時間的空氣狀態:熱或冷、潮濕或乾燥、平靜或有風。</p>
      <p>科學家每天測量天氣,並尋找規律。這些規律幫助他們預測天氣通常會是什麼樣子。</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "一座氣象站",
  },
  {
    kicker: '3.1 · Grade 3', title: "測量天氣", sub: "讀出空氣狀態的工具",
    body: `
      <p class="lede"><b>氣象站</b>有測量天氣的工具。</p>
      <ul class="rules">
        <li><b>溫度計:</b>測量溫度,也就是空氣有多暖,單位是度(°F)。</li>
        <li><b>雨量筒:</b>收集雨和雪,讓你測量下了多少,單位是英寸。</li>
        <li><b>風向標:</b>指出風從哪個方向吹來。</li>
        <li><b>風速計:</b>風越強,它的杯子轉得越快。</li>
      </ul>
      <p>圖中,過了一天(虛構的讀數)。空氣從 ${M.DAY.low} °F 暖到 ${M.DAY.high} °F。下午有一朵雲飄過,降下 ${M.DAY.rain} 英寸的雨。風從${M.DAY.from}吹來。</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "氣象站的一天",
  },
  {
    kicker: '3.2 · Grade 3', title: "用圖表呈現天氣資料", sub: "幫助我們預測的規律",
    body: `
      <p class="lede">天氣每天都在變。但如果你連續記錄很多年,就會出現規律。</p>
      <p>這張長條圖顯示芝加哥在一般的月份裡,下了多少雨和雪(融化後的水量)。這是 ${M.NORMAL_YEARS} 年的平均值。</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>這個規律讓你能預測:在芝加哥的 ${MONTH[M.WARMEST]} 計畫野餐,天氣很可能是溫暖的。一整年大約有 ${M.YEAR_PRECIP} 英寸。</p>
      <p class="small">1991–2020 年平年值,來自美國國家氣象局芝加哥辦公室。</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "芝加哥每個月的雨量",
  },
  {
    kicker: "3.3 · 3 年級", title: "世界各地的氣候", sub: "一個地方平常的天氣",
    body: `
      <p class="lede"><b>氣候</b>是一個地方多年來平常的天氣。天氣是某一天;氣候是規律。</p>
      <p>靠近赤道的地方得到最直接的陽光,所以很溫暖。靠近兩極的地方得到斜斜的陽光,所以很冷。</p>
      ${rows(['climate', 'where', "是什麼樣子"], M.CLIMATES)}
      <p>生物適應它們的氣候。北極熊有厚厚的毛,可以抵禦寒冷。仙人掌儲存水分,適應乾燥的沙漠。</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "地球的氣候帶",
  },
  {
    kicker: "3.4 · 3 年級", title: "遠離天氣災害,保持安全", sub: "減少損害的設計",
    body: `
      <p class="lede">人們無法阻止風暴,但可以設計方法,減少風暴造成的傷害。</p>
      ${rows(['hazard', "有幫助的設計"], M.HAZARDS)}
      <p>圖中,大雨讓河水上漲。<b>堤防</b>是一道長長的土牆,把水擋在小鎮外面。閃電打在高高的<b>避雷針</b>上,一條導線把電安全地導入地下,而不是穿過房子。</p>
      <p>天氣預報和警報也有幫助:它們讓人們有時間做好準備,或前往安全的地方。</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "堤防和避雷針",
  },
];

export const PLATES = {
  ground1: { text: "一塊空曠的地方,讓建築物和樹不會擋住風或雨。", facts: () => [] },
  thermo1: { text: "一支溫度計。空氣變暖時,紅色的液體會上升。", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "一個雨量筒。裡面的水顯示下了多少雨。", facts: s => [["目前雨量", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "一根高高的桿子,把測風的工具舉在開闊的風裡。", facts: () => [] },
  vane1: { text: "風向標。它的箭頭指向風吹來的方向。", facts: () => [["風來自", `the ${M.DAY.from}`]] },
  cups1: { text: "風速計。風越強,它的杯子轉得越快。", facts: () => [] },
  cloud1: { text: "下午飄過的一朵雨雲。", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `風從${M.DAY.from}吹來。`, facts: () => [] },
  axis2: { text: "圖表:月份在底部,英寸在側邊。", facts: () => [] },
  bars2: { text: "芝加哥每個月的平年雨量和降雪量,1991–2020(美國國家氣象局)。", facts: () => [["整年", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "正在畫的那個月。", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["雨與雪", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "熱帶,靠近赤道:一整年都很熱。", facts: () => [["離赤道", `最多 ${M.TILT}°`]] },
  northT3: { text: "北溫帶:夏天溫暖,冬天寒冷。美國大部分地區在這裡。", facts: () => [] },
  southT3: { text: "南溫帶。", facts: () => [] },
  northP3: { text: "北極區,在北極四周:一整年都很冷。", facts: () => [] },
  southP3: { text: "南極區:南極洲,最冷、風最大、最乾燥的大陸。", facts: () => [] },
  sun3: { text: "陽光在赤道附近直直照下來,在兩極附近斜斜地照。", facts: () => [] },
  land4: { text: "河邊的低地,小鎮就蓋在這裡。", facts: () => [] },
  river4: { text: "河。下大雨後,水會上漲。", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "堤防:一道長長的土牆,把洪水擋在小鎮外面。", facts: () => [] },
  house4: { text: "一間房子,堤防讓它保持乾燥,避雷針讓它保持安全。", facts: () => [] },
  rod4: { text: "一支避雷針,有一條導線往下通到地裡。", facts: () => [] },
  bolt4: { text: "閃電打在高高的避雷針上,沿著導線流進地下。", facts: () => [] },
  storm4: { text: "一朵帶來大雨和閃電的暴風雲。", facts: () => [] },
};

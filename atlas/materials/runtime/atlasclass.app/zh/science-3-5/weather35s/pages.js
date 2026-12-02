// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];

export const PAGES = [
  {
    kicker: "第 3 章", title: "天气与气候", sub: "测量天空,找出它的规律",
    body: `
      <p class="lede"><b>天气</b>是某个地方在某个时刻空气的样子:热还是冷,湿还是干,平静还是有风。</p>
      <p>科学家每天测量天气,寻找规律。这些规律帮助他们预测天气通常会是什么样。</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "一个气象站",
  },
  {
    kicker: '3.1 · Grade 3', title: "测量天气", sub: "测量空气的工具",
    body: `
      <p class="lede"><b>气象站</b>有测量天气的工具。</p>
      <ul class="rules">
        <li><b>温度计:</b>测量温度,也就是空气有多暖,单位是度(°F)。</li>
        <li><b>雨量器:</b>收集雨和雪,这样你就能测出下了多少,单位是英寸。</li>
        <li><b>风向标:</b>指向风吹来的方向。</li>
        <li><b>风速计:</b>风越强,它的杯子转得越快。</li>
      </ul>
      <p>图中过了一天(编造的读数)。空气从 ${M.DAY.low} °F 升到 ${M.DAY.high} °F。下午有一朵云飘过,下了 ${M.DAY.rain} 英寸的雨。风从${M.DAY.from}吹来。</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "气象站的一天",
  },
  {
    kicker: '3.2 · Grade 3', title: "图表中的天气数据", sub: "帮助我们预测的规律",
    body: `
      <p class="lede">天气每天都在变。但如果你记录很多年,规律就会出现。</p>
      <p>柱状图显示芝加哥一个正常的月份里下多少雨和雪(融化后)。它是 ${M.NORMAL_YEARS} 年的平均值。</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>这个规律能让你做预测:在芝加哥的 ${MONTH[M.WARMEST]} 安排野餐,天气很可能是暖和的。一整年大约有 ${M.YEAR_PRECIP} 英寸的降水。</p>
      <p class="small">1991–2020 年平均值,来自美国国家气象局芝加哥办事处。</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "芝加哥逐月的降水",
  },
  {
    kicker: "3.3 · 3年级", title: "世界各地的气候", sub: "一个地方通常的天气",
    body: `
      <p class="lede"><b>气候</b>是一个地方多年来通常的天气。天气是某一天的情况;气候是那种规律。</p>
      <p>靠近赤道的地方得到的阳光最直射,所以温暖。靠近两极的地方得到的阳光是斜射的,所以寒冷。</p>
      ${rows(['climate', 'where', "它是什么样的"], M.CLIMATES)}
      <p>生物适应它们的气候。北极熊有厚厚的毛,可以御寒。仙人掌储存水分,适应干旱的沙漠。</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "地球的气候带",
  },
  {
    kicker: "3.4 · 3年级", title: "远离恶劣天气,保持安全", sub: "减少损失的设计",
    body: `
      <p class="lede">人们无法阻止风暴,但可以设计办法,减少它们造成的伤害。</p>
      ${rows(['hazard', "有帮助的设计"], M.HAZARDS)}
      <p>图中,大雨让河水上涨。<b>堤坝</b>,也就是一道长长的土墙,把水挡在小镇之外。闪电击中高高的<b>避雷针</b>,一根导线把它安全地导入地下,而不是穿过房子。</p>
      <p>天气预报和警报也有帮助:它们给人们时间做好准备或赶到安全的地方。</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "一道堤坝和一根避雷针",
  },
];

export const PLATES = {
  ground1: { text: "一块空旷的地方,这样建筑物和树木不会挡住风或雨。", facts: () => [] },
  thermo1: { text: "一支温度计。空气变暖时,红色的液体上升。", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "一个雨量器。里面的水显示下了多少雨。", facts: s => [["到目前为止的降雨", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "一根高杆把测风的工具举起来,让它们处在开阔的风里。", facts: () => [] },
  vane1: { text: "一个风向标。它的箭头指向风吹来的方向。", facts: () => [["风从哪里来", `the ${M.DAY.from}`]] },
  cups1: { text: "一个风速计。风越强,它的杯子转得越快。", facts: () => [] },
  cloud1: { text: "下午飘过的一朵雨云。", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `风,从${M.DAY.from}吹来。`, facts: () => [] },
  axis2: { text: "图表:下面是月份,侧面是英寸。", facts: () => [] },
  bars2: { text: "芝加哥每个月正常的降雨和降雪,1991–2020 年(美国国家气象局)。", facts: () => [["全年", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "正在画的月份。", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["雨和雪", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "热带:靠近赤道,全年炎热。", facts: () => [["离赤道", `最高到 ${M.TILT}°`]] },
  northT3: { text: "北温带:夏天温暖,冬天寒冷。美国大部分地方在这里。", facts: () => [] },
  southT3: { text: "南温带。", facts: () => [] },
  northP3: { text: "北极带,在北极周围:全年寒冷。", facts: () => [] },
  southP3: { text: "南极带:南极洲,最冷、风最大、最干燥的大陆。", facts: () => [] },
  sun3: { text: "阳光在赤道附近直射,在两极附近斜射。", facts: () => [] },
  land4: { text: "河边的低地,小镇就建在这里。", facts: () => [] },
  river4: { text: "这条河。下大雨后,它会上涨。", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "堤坝:一道长长的土墙,把洪水挡在小镇之外。", facts: () => [] },
  house4: { text: "一座房子,堤坝让它保持干燥,避雷针让它保持安全。", facts: () => [] },
  rod4: { text: "一根避雷针,有一根导线通到地下。", facts: () => [] },
  bolt4: { text: "闪电击中高高的避雷针,顺着导线流进地下。", facts: () => [] },
  storm4: { text: "一朵带来大雨和闪电的风暴云。", facts: () => [] },
};

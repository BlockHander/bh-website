// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "第 6 章", title: "天空中的規律", sub: "太陽、月亮和星星",
    body: `
      <p class="lede">每天早上,太陽升起來。每天傍晚,它落下去。</p>
      <p>它從<b>東邊</b>升起來。中午,它在天空很高的地方。它在<b>西邊</b>落下去。</p>
      <p>天空有規律。事情一再發生,所以我們能知道接下來是什麼。</p>
      <p class="note">千萬不要直接看太陽。它會傷到你的眼睛。</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "太陽一天的路線",
  },
  {
    kicker: "6.1 · 1 年級", title: "一天中的影子", sub: "長、短、長",
    body: `
      <p class="lede">一根柱子站在太陽下。它的影子指向離開太陽的方向。</p>
      <p>早上,太陽很低。影子很長。</p>
      <p>中午,太陽很高。影子很短。</p>
      <p>傍晚,太陽又變低了。影子又變長,不過這時它指向另一邊。</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "一根柱子的影子,在一天中的變化",
  },
  {
    kicker: '6.2 · Grade 1', title: "晝與夜", sub: "地球在轉",
    body: `
      <p class="lede">太陽照亮地球的一半。那一半是白天。另一半是黑夜。</p>
      <p>地球每 ${M.HOURS} 小時完整地轉一圈。轉的時候,你的家會轉進光裡,再轉出光外。</p>
      <p>所以太陽看起來會升起和落下。其實是地球在轉。</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "地球從白天轉到黑夜",
  },
  {
    kicker: "6.3 · 1 年級", title: "月亮的形狀", sub: "每個月的規律",
    body: `
      <p class="lede">月亮看起來會改變形狀。它其實沒有改變。</p>
      <p>太陽總是照亮月亮的一半。月亮繞著地球轉的時候,我們看到被照亮那一半的多一點或少一點。</p>
      <p>它從細細的<b>眉月</b>,變成<b>半月</b>,再變成圓圓的<b>滿月</b>,然後再變回去。大約要 ${M.MONTH} 天。然後又重新開始。</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "一個月裡月亮的形狀",
  },
  {
    kicker: "6.4 · 1 年級", title: "Stars", sub: "一直都在",
    body: `
      <p class="lede">晚上你看得到很多星星。白天就看不到。</p>
      <p>白天星星還是在那裡。太陽的光太亮,把它們藏起來了。</p>
      <p>太陽也是一顆星星。它是離我們最近的星星。</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "星星在晚上出現",
  },
  {
    kicker: "6.5 · 1 年級", title: "長的日子,短的日子", sub: "一整年的日照",
    body: `
      <p class="lede">有些日子的日照比別的日子多。</p>
      <p>長條畫出芝加哥每個月其中一天的日照時數。</p>
      <p>十二月只有大約 ${winter} 小時的日照。六月有大約 ${summer} 小時。</p>
      <p>冬天的白天短。夏天的白天長。這個規律每年都會再來。</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "芝加哥的日照時數",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "我們面向南方。東邊在左邊。西邊在右邊。", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "在東邊升起,在西邊落下。", facts: s => [['time', M.clockText(s.c)], ["一天中的一段時間", M.part(s.c)]] },
  post1: { text: "它擋住陽光,形成影子。", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "早上和傍晚低,中午高。", facts: s => [["在天空中的高度", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "太陽低的時候影子長。太陽高的時候影子短。", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "它照亮面向它的那一半地球。", facts: () => [['lights', "地球的一半"]] },
  earth2: { text: "它一天轉一圈。", facts: () => [["轉一圈", `${M.HOURS} hours`]] },
  you2: { text: "你的家轉進白天,再轉進黑夜。", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "形狀照順序出現,然後重新開始。", facts: () => [["所有的形狀", `約 ${M.MONTH} 天`]] },
  moon3: { text: "我們看到它被照亮那一半的多一點或少一點。", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["新月之後的天數", `${M.day3(s.c)}`]] },
  sky4: { text: "白天很亮。晚上很暗。", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "一直都在。白天被陽光藏起來了。", facts: () => [["畫出的星星", `${M.STARS}`]] },
  sun4: { text: "最近的星星。它的光把別的星星藏起來了。", facts: () => [] },
  chart5: { text: "夏天日照多,冬天日照少。", facts: s => [[M.MONTHS[M.month5(s.c)], `約 ${M.HOURS5[M.month5(s.c)]} 小時`], ["十二月", `約 ${winter} 小時`], ["六月", `約 ${summer} 小時`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "第 7 章", title: "媒材", sub: "東西是用什麼做的",
    body: `
      <p class="lede">每樣東西都是用某種東西做成的。它是用什麼做的,那就是它的<b>材料</b>。</p>
      <p>這裡有 ${M.MATS.length} 種材料:${M.MATS.map(m => m.name.toLowerCase()).join(', ')}。</p>
      <p>每一種都有自己的<b>性質</b>。它是硬的還是軟的?會彎嗎?你看得穿它嗎?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "五種材料",
  },
  {
    kicker: "7.1 · 2 年級", title: "依性質分類", sub: "一次一個測試",
    body: `
      <p class="lede">科學家依東西的性質來分類。</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q}是:${yesOf(t.key).join(', ')}。</li>`).join('')}</ul>
      <p>每一個測試,都用新的方式把同樣的積木分開。</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "把五塊積木分類",
  },
  {
    kicker: "7.2 · 2 年級", title: "固體和液體", sub: "保持自己的形狀,或是變成容器的形狀",
    body: `
      <p class="lede">積木是<b>固體</b>。不管你把它放在哪裡,它都保持自己的形狀。</p>
      <p>水是<b>液體</b>。它會變成容器的形狀。</p>
      <p>把 ${M.WATER_ML} mL 的水從高玻璃杯倒進寬碗。它現在看起來又低又寬。但它還是同樣的水,量也一樣。</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "同樣的水,兩種形狀",
  },
  {
    kicker: "7.3 · 2 年級", title: "最適合這項工作的材料", sub: "測試看看",
    body: `
      <p class="lede">哪一種材料最適合做彈力球?全班測試三顆球。</p>
      <p>他們讓每一顆球從 ${M.DROP_CM} cm 的高度掉下來,看它彈回多高。</p>
      <table class="data"><tr><th>球</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>彈起的高度 (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>橡膠彈得最高。它是做彈力球最好的材料。</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "掉下來的三顆球",
  },
  {
    kicker: "7.4 · 2 年級", title: "小零件,新東西", sub: "拆開來,再重新組起來",
    body: `
      <p class="lede">這裡有 ${M.BLOCKS4} 塊積木疊成一座高塔。</p>
      <p>把高塔拆開。用同樣的 ${M.BLOCKS4} 塊積木來搭一座橋。</p>
      <p>很多大東西是由小零件組成的。同樣的零件可以組成新的東西。</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "高塔變成橋",
  },
  {
    kicker: "7.5 · 2 年級", title: "加熱和冷卻", sub: "有些變化回得去,有些回不去",
    body: `
      <p class="lede">加熱可以改變一種材料。冷卻也可以。</p>
      <p>把冰塊加熱,它就融化成水。把水冷卻,它又結成冰。這種變化可以<b>回去</b>。</p>
      <p>把蛋煮熟,它會變白、變硬。再把它冷卻,它還是熟的。這種變化回不去了。</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "被加熱和冷卻的冰和蛋",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "每一種材料都有自己的性質。", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "左邊是「是」,右邊是「否」。", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "同樣的積木,每次都用新的方式分類。", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "固體保持自己的形狀。", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "液體會變成容器的形狀。", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "碗" : "玻璃杯"]] },
  stick3: { text: "每顆球都從同樣的高度掉下來。", facts: () => [["掉下來的高度", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `一顆${b.name.toLowerCase()}球。`, facts: () => [["掉下來的高度", `${M.DROP_CM} cm`], ["彈回來", `${b.cm} cm`]] }])),
  blocks4: { text: "同樣的零件,新的形狀。", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "一座橋" : "一座高塔"]] },
  ice5: { text: "暖了就融化。冷了就結凍。可以回去。", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["冰融化了", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "煮熟就回不去了。", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "生的或正在煮"]] },
};

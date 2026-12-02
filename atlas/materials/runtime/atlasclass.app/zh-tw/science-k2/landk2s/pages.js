// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "第 9 章", title: "陸地與水域", sub: "地球一直在改變",
    body: `
      <p class="lede">雨落在山丘上。水往下流。</p>
      <p>它帶著小小的沙粒和泥土一起走。它們最後來到山下的湖裡。</p>
      <p>風和水一點一點地移動土地。有些土地的改變很快。有些非常慢。</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "雨把沙子帶進湖裡",
  },
  {
    kicker: "9.1 · 2 年級", title: "快與慢", sub: "幾分鐘,或幾百萬年",
    body: `
      <p class="lede">有些改變很快。山崩可以在幾分鐘內發生。火山可以在幾小時內爆發。</p>
      <p>有些改變非常非常慢。河流一點一點地把岩石磨掉。</p>
      <p>科羅拉多河就是這樣造出大峽谷的。它花了大約 ${lo} 到 ${hi} 百萬年。</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "山崩和峽谷",
  },
  {
    kicker: "9.2 · 2 年級", title: "水會移動土地", sub: "托盤裡的沙丘",
    body: `
      <p class="lede">在托盤裡堆一座沙丘。在上面倒 ${M.POUR2} 杯水。</p>
      <p>水往下流。它帶著沙子一起走,並把沙子散開在底部。</p>
      <p>流動的水、風和冰會把土地帶走。這叫做<b>侵蝕</b>。</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "水沖刷沙丘",
  },
  {
    kicker: "9.3 · 2 年級", title: "讓它慢下來", sub: "植物、牆和圍籬",
    body: `
      <p class="lede">一個班級做了兩座山丘。一座是光禿的。一座種了植物。兩座都淋到一樣的雨。</p>
      <p>光禿的山丘掉了 ${M.BARE3} 杯沙子。種了植物的山丘只掉了 ${M.PLANTED3}。</p>
      <p>根把土壤固定在原地。人們也會蓋牆、圍籬和水壩,讓風和水慢下來。</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "一座光禿的山丘和一座種了植物的山丘",
  },
  {
    kicker: "9.4 · 2 年級", title: "陸地與水的地圖", sub: "從上面往下看",
    body: `
      <p class="lede"><b>地圖</b>是從上面看一個地方的圖畫。</p>
      <p>它顯示陸地和水的形狀:${M.FEATURES4.join(', ')}。</p>
      <p>陸地有高的,也有平的。河又長又細。湖的四周都是陸地。海洋非常大。</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "從上面看陸地與水",
  },
  {
    kicker: "9.5 · 2 年級", title: "水在哪裡", sub: "鹹的、淡的、固體、液體",
    body: `
      <p class="lede">把地球上所有的水想成 ${M.DROPS5} 滴水。</p>
      <p>大約有 ${M.OCEAN_PCT} 滴在<b>海洋</b>裡。海水是鹹的。</p>
      <p>剩下的大部分是冰,還有地下的水。只有一點點在河流和湖泊裡。它們是淡水。</p>
      <p>水可以是固體,像冰和雪。也可以是液體,像雨。暖和的冰會融化成水。</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "地球的水在哪裡",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "雨水沿著它流下來。", facts: () => [] },
  lake0: { text: "沙子沉在底部。", facts: () => [] },
  sand0: { text: "流動的水把它帶下來。", facts: () => [["已畫出的沙粒", `${M.GRAINS0}`]] },
  slide1: { text: "快:幾分鐘就完成。", facts: () => [["有多快", 'minutes']] },
  canyon1: { text: "慢:河流把岩石磨掉。", facts: s => [["大峽谷", `大約 ${lo} 到 ${hi} 百萬年`], ['shown', `${M.years1(s.c).toFixed(1)} 百萬年`]] },
  tray2: { text: "一端有一座沙丘。", facts: () => [] },
  water2: { text: "倒在山丘頂上。", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "被帶下來並散開:侵蝕。", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "沒有根來抓住土壤。", facts: () => [["沙被沖了下來", `${M.BARE3} cups`]] },
  planted3: { text: "根把土壤抓在原地。", facts: () => [["沙被沖了下來", `${M.PLANTED3} cups`]] },
  washed3: { text: "每一顆沙代表一杯。", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "高地和平地。", facts: () => [['shapes', "山、丘陵、平地"]] },
  water4: { text: "一條河、一座湖和海洋。", facts: s => [["已經說出名稱", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "地球上大部分的水在鹹鹹的海洋裡。", facts: () => [['ocean', `約 ${M.OCEAN_PCT},共 ${M.DROPS5}`], ["其他所有流量", `約 ${M.DROPS5 - M.OCEAN_PCT},共 ${M.DROPS5}`]] },
  ice5: { text: "固態的水。天氣暖和就會融化。", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};

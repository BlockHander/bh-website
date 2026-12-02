// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "第 9 章", title: "陆地与水域", sub: "地球总是在变化",
    body: `
      <p class="lede">雨落在山丘上。水往下流。</p>
      <p>它带着细小的沙子和泥土一起走。它们最后到了山脚下的湖里。</p>
      <p>风和水一点一点地搬动陆地。陆地上有些变化很快。有些非常慢。</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "雨把沙子带进湖里",
  },
  {
    kicker: "9.1 · 2年级", title: "快和慢", sub: "几分钟,或几百万年",
    body: `
      <p class="lede">有些变化发生得很快。山体滑坡几分钟就能发生。火山几小时就能喷发。</p>
      <p>有些变化非常非常慢。一条河一点一点地磨损岩石。</p>
      <p>科罗拉多河就是这样造出大峡谷的。它用了大约 ${lo} 到 ${hi} 百万年。</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "一次山体滑坡和一道峡谷",
  },
  {
    kicker: "9.2 · 2年级", title: "水能搬动陆地", sub: "托盘里的一个沙丘",
    body: `
      <p class="lede">在托盘里堆一个沙丘。在顶上倒 ${M.POUR2} 杯水。</p>
      <p>水往下流。它带着沙子一起走,把沙子铺在底部。</p>
      <p>流水、风和冰把陆地带走。这叫作<b>侵蚀</b>。</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "水冲刷着一个沙丘",
  },
  {
    kicker: "9.3 · 2年级", title: "让它慢下来", sub: "植物、墙和围栏",
    body: `
      <p class="lede">一个班级做了两座小山丘。一座是光秃的。一座种了植物。两座得到同样的雨。</p>
      <p>光秃的山丘流失了 ${M.BARE3} 杯沙子。种了植物的山丘只流失了 ${M.PLANTED3}。</p>
      <p>根把土固定在原处。人们还会修墙、围栏和水坝,让风和水慢下来。</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "一座光秃的山丘和一座种了植物的山丘",
  },
  {
    kicker: "9.4 · 2年级", title: "陆地和水的地图", sub: "从上面往下看",
    body: `
      <p class="lede"><b>地图</b>是从上面看一个地方的图画。</p>
      <p>它显示陆地和水的形状:${M.FEATURES4.join(', ')}。</p>
      <p>陆地有高有平。河又长又细。湖的四周都是陆地。海洋非常大。</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "从上面看陆地和水",
  },
  {
    kicker: "9.5 · 2年级", title: "水在哪里", sub: "咸的、淡的、固态的、液态的",
    body: `
      <p class="lede">把地球上所有的水想象成 ${M.DROPS5} 滴水。</p>
      <p>大约有 ${M.OCEAN_PCT} 滴在<b>海洋</b>里。海水是咸的。</p>
      <p>其余的大部分是冰和地下的水。只有很小的一点在河流和湖泊里。它们是淡水。</p>
      <p>水可以是固态的,像冰和雪。也可以是液态的,像雨。暖和了,冰就会融化成水。</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "地球的水在哪里",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "雨水顺着它流下来。", facts: () => [] },
  lake0: { text: "沙子沉在底部。", facts: () => [] },
  sand0: { text: "流水把它带下去。", facts: () => [["已画出的沙粒", `${M.GRAINS0}`]] },
  slide1: { text: "快:几分钟就完成了。", facts: () => [["有多快", 'minutes']] },
  canyon1: { text: "慢:一条河把岩石磨损掉。", facts: s => [["大峡谷", `大约 ${lo} 到 ${hi} 百万年`], ['shown', `${M.years1(s.c).toFixed(1)} 百万年`]] },
  tray2: { text: "一端有一个沙丘。", facts: () => [] },
  water2: { text: "倒在山丘的顶上。", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "被带下去并铺开:侵蚀。", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "没有根来抓住土壤。", facts: () => [["沙子被冲下来", `${M.BARE3} cups`]] },
  planted3: { text: "根把土壤牢牢抓住。", facts: () => [["沙子被冲下来", `${M.PLANTED3} cups`]] },
  washed3: { text: "每杯一粒沙。", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "高地和平地。", facts: () => [['shapes', "山、小山、平地"]] },
  water4: { text: "一条河、一个湖和大海。", facts: s => [["现在说出了名称", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "地球上的水大多在咸咸的海洋里。", facts: () => [['ocean', `${M.DROPS5}中约有${M.OCEAN_PCT}`], ["其他所有流量", `${M.DROPS5}中约有${M.DROPS5 - M.OCEAN_PCT}`]] },
  ice5: { text: "固态的水。天气暖和时会融化。", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};

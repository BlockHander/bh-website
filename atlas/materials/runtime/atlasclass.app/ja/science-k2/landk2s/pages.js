// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "第9章", title: "陸と水", sub: "地球は、いつも変わっている",
    body: `
      <p class="lede">雨が丘にふります。水は流れ下ります。</p>
      <p>水は、小さな砂や土もいっしょに運びます。それらは、ふもとの湖にたどりつきます。</p>
      <p>風や水は、土地を少しずつ動かします。土地の変化には、速いものもあれば、とてもゆっくりなものもあります。</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "雨が砂を湖に運ぶ",
  },
  {
    kicker: "9.1 · 2年生", title: "速い、おそい", sub: "数分で、または何百万年も",
    body: `
      <p class="lede">速くおこる変化もあります。がけくずれは数分でおこります。火山は数時間でふんかすることがあります。</p>
      <p>とてもとてもゆっくりな変化もあります。川は、岩を少しずつけずっていきます。</p>
      <p>コロラド川は、こうして、グランドキャニオンをつくりました。約${lo}〜${hi}百万年かかりました。</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "がけくずれと峡谷",
  },
  {
    kicker: "9.2 · 2年生", title: "水は土地を動かす", sub: "トレーの中の砂の丘",
    body: `
      <p class="lede">トレーの中に、砂の丘を作ります。上から水を${M.POUR2}カップかけます。</p>
      <p>水は流れ下ります。砂もいっしょに運んで、ふもとに広げます。</p>
      <p>流れる水、風、氷は、土地を運び去ります。これを<b>しんしょく</b>といいます。</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "水で洗われる砂の丘",
  },
  {
    kicker: "9.3 · 2年生", title: "ゆっくりにする", sub: "植物、かべ、さく",
    body: `
      <p class="lede">あるクラスが、丘を2つ作ります。1つは、はだかの丘です。もう1つは、植物のある丘です。どちらにも、同じ雨がふります。</p>
      <p>はだかの丘は、砂を${M.BARE3}カップ失いました。植物のある丘は、${M.PLANTED3}だけでした。</p>
      <p>根は、土をその場にとどめます。人は、かべやさく、ダムも作って、風や水を弱めます。</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "はだかの丘と植物のある丘",
  },
  {
    kicker: "9.4 · 2年生", title: "陸と水の地図", sub: "上から見おろす",
    body: `
      <p class="lede"><b>地図</b>は、ある場所を上から見た絵です。</p>
      <p>陸と水のかたちを示します：${M.FEATURES4.join(', ')}。</p>
      <p>陸は高かったり、平らだったりします。川は長くて細いです。湖は、まわりが陸です。海は、とても大きいです。</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "上から見た陸と水",
  },
  {
    kicker: "9.5 · 2年生", title: "水がある場所", sub: "塩水、淡水、固体、液体",
    body: `
      <p class="lede">地球の水ぜんぶを、${M.DROPS5}てきと考えてみましょう。</p>
      <p>約${M.OCEAN_PCT}てきは、<b>海</b>にあります。海の水は、塩からいです。</p>
      <p>のこりは、ほとんどが氷と、地面の下の水です。川や湖にあるのは、ほんの少しです。それは淡水です。</p>
      <p>水は、氷や雪のように固体にも、雨のように液体にもなります。あたたかい氷は、とけて水になります。</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "地球の水はどこにあるか",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "雨が、ここを流れ下る。", facts: () => [] },
  lake0: { text: "砂が、ふもとにたまる。", facts: () => [] },
  sand0: { text: "流れる水が、それを下に運ぶ。", facts: () => [["かいた砂つぶ", `${M.GRAINS0}`]] },
  slide1: { text: "速い：数分でおわる。", facts: () => [["どれくらいの速さか", 'minutes']] },
  canyon1: { text: "ゆっくり：川が岩をけずっていく。", facts: s => [["グランドキャニオン", `約${lo}〜${hi}百万年`], ['shown', `${M.years1(s.c).toFixed(1)} 百万年`]] },
  tray2: { text: "はしにある砂の丘。", facts: () => [] },
  water2: { text: "丘の上からかける。", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "下に運ばれて広がる：しんしょく。", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "土をおさえる根がない。", facts: () => [["流されてきた砂", `${M.BARE3} cups`]] },
  planted3: { text: "根が土をその場におさえている。", facts: () => [["流されてきた砂", `${M.PLANTED3} cups`]] },
  washed3: { text: "1つぶが、カップ1ぱい分。", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "高い土地と平らな土地。", facts: () => [['shapes', "山、丘、平らな土地"]] },
  water4: { text: "川、みずうみ、そして海。", facts: s => [["名前がついた", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "地球の水のほとんどは、しょっぱい海にある。", facts: () => [['ocean', `${M.DROPS5}のうちの約${M.OCEAN_PCT}`], ["それ以外すべて", `${M.DROPS5}のうちの約${M.DROPS5 - M.OCEAN_PCT}`]] },
  ice5: { text: "こおった水。あたたかいととける。", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};

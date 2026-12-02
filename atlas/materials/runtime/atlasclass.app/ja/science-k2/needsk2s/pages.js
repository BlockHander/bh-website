// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "第3章", title: "生き物に必要なもの", sub: "生きて、育つために",
    body: `
      <p class="lede">植物と動物は<b>生きもの</b>。生きるために、必要なものがある。</p>
      <p>植物には、${list(M.PLANT_NEEDS)}が必要。</p>
      <p>動物には、${list(M.ANIMAL_NEEDS)}が必要。</p>
      <p>ここでは、ウサギが池へ水をのみに行く。</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "植物とウサギ",
  },
  {
    kicker: "3.1 · 幼稚園", title: "植物に必要なもの", sub: "水と光",
    body: `
      <p class="lede">クラスで、2つの植物を${M.DAYS1}日間ためす。</p>
      <p>どちらにも光をあてる。どちらも、はじめの高さは${M.START1} cm。水をあげるのは、1つだけ。</p>
      <table class="data"><tr><th>植物</th><td>水あり</td><td>水なし</td></tr><tr><th>${M.DAYS1}日後</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm、しおれている</td></tr></table>
      <p>植物が育つには、<b>水</b>と<b>光</b>が必要。人のように食べものを食べるわけではない。光をつかって、自分で養分を作る。</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "水をあげた植物と、あげない植物",
  },
  {
    kicker: "3.2 · 幼稚園", title: "動物に必要なもの", sub: "食べもの、水、空気、すみか",
    body: `
      <p class="lede">動物には<b>食べもの</b>が必要。植物を食べるものもいれば、ほかの動物を食べるものもいる。</p>
      <p>のむための<b>水</b>と、息をするための<b>空気</b>も必要。</p>
      <p>多くの動物は、安全にやすめる場所、<b>すみか</b>も必要。このウサギは、巣あなでやすむ。</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "食べもの、水、すみか",
  },
  {
    kicker: "3.3 · 幼稚園", title: "生きものは、場所をかえる", sub: "根はおし上げ、動物はほる",
    body: `
      <p class="lede">植物や動物は、まわりの土地をかえることがある。</p>
      <p>木の根は、歩道の下で太くなる。根は歩道をおし上げて、ひびを入れる。</p>
      <p>リスは、木の実をかくすために、あなをほる。ビーバーは木をたおして、小川にダムを作る。</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "木の根と、地面をほるリス",
  },
  {
    kicker: "3.4 · 幼稚園", title: "すむ場所", sub: "必要なものがそろう場所",
    body: `
      <p class="lede">動物は、必要なものが見つかる場所にすむ。</p>
      <p>ここでは、太陽が草に光をあたえる。池は水をあたえる。草は、ウサギの食べものになる。</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a}は${b}に${w}をあたえる</li>`).join('')}</ul>
      <p>植物も、動物も、その場所も、みんなつながっている。</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "太陽、草、池、ウサギ",
  },
  {
    kicker: "3.5 · 幼稚園", title: "人にもできること", sub: "土地、水、空気を大切にする",
    body: `
      <p class="lede">人も、土地をかえる。役に立つ変え方をすることもできる。</p>
      <p>かん、びん、はこを<b>リサイクル</b>する。新しいものに作りかえられる。</p>
      <p>木を植える。あるクラスは${M.TREES5}植える。木は、動物にすみかと食べものをあたえる。</p>
      <p>つかう量をへらす。歯をみがくあいだは、水を止めよう。</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "リサイクルと、木を植えること",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "植物のための光。", facts: () => [['gives', 'light']] },
  plant0: { text: "植物には、水、光、空気、育つ場所が必要。", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "生きもののための水。", facts: () => [['gives', 'water']] },
  rabbit0: { text: "ウサギには、食べもの、水、空気、すみかが必要。", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "どちらの植物にも、同じ光があたる。", facts: () => [['light', 'both']] },
  wet1: { text: "この植物には、水と光がある。", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "この植物には、光はあるが水がない。", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "草は、ウサギの食べもの。", facts: () => [['need', 'food']] },
  pond2: { text: "ウサギは、ここで水をのむ。", facts: () => [['need', 'water']] },
  burrow2: { text: "安全にやすめる場所。", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "ウサギは、必要なものがある場所へ行く。", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "木は、歩道のとなりに育つ。", facts: () => [['changes', "歩道"]] },
  roots3: { text: "のびる根が、歩道をおし上げる。", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "少し"]] },
  squirrel3: { text: "リスは、木の実をかくすために、あなをほる。", facts: () => [['changes', "地面"]] },
  sun4: { text: "太陽が、草に光をあたえる。", facts: () => [['gives', 'light']] },
  grass4: { text: "草には、光と水が必要。草は食べものになる。", facts: () => [['gets', "光、水"], ['gives', 'food']] },
  pond4: { text: "草とウサギのための水。", facts: () => [['gives', 'water']] },
  rabbit4: { text: "ウサギは、必要なものが見つかる場所にすむ。", facts: () => [['gets', "食べもの、水"]] },
  links4: { text: "それぞれの矢じるしは、何がどこへ行くかを表している。", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}：${a}から${b}へ`]]; } },
  bin5: { text: "かん、びん、はこは、新しいものに作りかえられる。", facts: s => [["ごみ箱の中", `${M.inBin5(s.c)}`]] },
  trees5: { text: "新しい木：動物のすみかと食べもの。", facts: () => [['planted', `${M.TREES5}`]] },
};

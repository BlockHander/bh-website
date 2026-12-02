// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第4章", title: "わたしの地域", sub: "場所、手伝ってくれる人、移動",
    body: `
      <p class="lede"><b>地域</b>とは、人が住み、はたらき、あそぶ場所です。</p>
      <p>家、学校、お店でできています。なにより大切なのは、そこにいる<b>人</b>です。</p>
      <p>近所の人は、たがいに助けあいます。</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "わたしたちの通り",
  },
  {
    kicker: '4.1', title: "地域の場所", sub: "人が住み、学び、はたらき、あそぶところ",
    body: `
      <p class="lede">地域のどの場所にも、役目があります。</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b>は、${what}。</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "町の場所",
  },
  {
    kicker: '4.2', title: "地域で手伝ってくれる人", sub: "みんなを助けてくれる仕事をしている人たち",
    body: `
      <p class="lede">地域のみんなのために、たくさんの人がはたらいています。</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b>は、${what}。</li>`).join('')}</ul>
      <p>あなたも助けられます。親切にして、ルールを守りましょう。</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "消防車が出動する",
  },
  {
    kicker: '4.3', title: "都市、郊外、いなか", sub: "3つの種類の地域",
    body: `
      <p class="lede">地域は、どれも同じではありません。</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>いなかの農場は、都市の人たちが食べる食べ物の多くを育てています。</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "都市からいなかへ",
  },
  {
    kicker: '4.4', title: "移動すること", sub: "人や物が場所から場所へ動く",
    body: `
      <p class="lede">人は、場所から場所へ行く必要があります。</p>
      <p>歩いたり、自転車に乗ったり、車を運転したり、バスや電車に乗ったりします。</p>
      <p>バスは、一度にたくさんの人を運びます。バス停で止まります。ここでは${M.WAITING4.join(', then ')}人が乗りこみ、乗客は全部で${M.RIDERS4}人です。</p>
      <p>トラック、電車、船、飛行機は、食べ物やおもちゃのような<b>品物</b>も運びます。</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "バスの路線",
  },
  {
    kicker: '4.5', title: "もっとよくする", sub: "地域のためにいっしょにはたらく",
    body: `
      <p class="lede">人は、自分たちの地域をもっとよい場所にできます。</p>
      <p>ここでは、近所の人が公園をそうじします。ごみを${M.TRASH5}個ひろいます。それから、新しい木を${M.TREES5}本植えます。</p>
      <p>みんなでいっしょにはたらくと、大きな仕事もできあがります。</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "公園のそうじ",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "通りにある、いくつかの家、学校、お店。", facts: () => [['places', '5']] },
  people0: { text: "ここに住んで、はたらいている人たち。", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "どの場所にも、役目があります。", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "いま名前が出ている場所。", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "消防車は、ここで待っています。", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "ここで、だれかが助けをもとめています。", facts: () => [['called', "消防署"]] },
  truck2: { text: "消防士が、助けに車で行きます。", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "消防士は、人々を安全に守ります。", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "地域のほかの手伝ってくれる人たち。", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `都市：${M.KINDS3[0][1]}。`, facts: () => [['kind', 'city']] },
  suburb3: { text: `郊外：${M.KINDS3[1][1]}。`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `いなか：${M.KINDS3[2][1]}。`, facts: () => [['kind', 'rural']] },
  car3: { text: "車が、都市からいなかへ走ります。", facts: s => [["いまは", M.kind3(s.c)]] },
  route4: { text: "バスは、同じ道を何回もぐるぐる走ります。", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "人々が、バス停で待っています。", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "1台のバスが、たくさんの人を運びます。", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "公園は、みんなのためのものです。", facts: () => [["みんなで使う", "地域"]] },
  bin5: { text: "ごみは、ごみ箱へ。", facts: s => [["つけた数", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "草の上のごみ。", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "近所の人が、いっしょにはたらいています。", facts: () => [['neighbors', '3']] },
  trees5: { text: "公園の新しい木。", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第7章", title: "変化する地球の表面", sub: "地層、風化、しんしょく、災害",
    body: `
      <p class="lede">地球の表面は、いつも変わっています。川が岩をけずるように、とてもゆっくりな変化が多いのですが、地震のように速い変化もあります。</p>
      <p>図では、とても長い時間をかけて、岩の層が1つずつ重なっていきます。層は、土地がどんなようすだったかを記録しています。</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "重なっていく岩の層",
  },
  {
    kicker: "7.1 · 4年生", title: "岩の層と化石", sub: "がけに書かれた物語を読む",
    body: `
      <p class="lede">砂やどろは、平らな層になって積もり、ゆっくりと岩になります。新しい層は古い層の上にできるので、<b>いちばん古い層は下</b>にあります。</p>
      ${rows(['layer', 'rock', "できた場所"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">図の層は、考え方を示すために作ったものです。</p>
      <p><b>化石</b>とは、生き物が岩の中にのこったものです。層に貝がらがあれば、今はかわいた土地や山でも、その層ができたときは水の中だったことがわかります。</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "石灰岩の中の貝の化石",
  },
  {
    kicker: "7.2 · 4年生", title: "風化", sub: "岩が小さなかけらにくだけること",
    body: `
      <p class="lede"><b>風化</b>は、岩を小さなかけらにくだきます。水、氷、風、植物が、みなそれをします。</p>
      <p>図では、岩のわれ目に水が入っています。こおると、体積が約${M.SWELL}％ふえます。氷がわれ目をおし広げます。とけて、また水が入り、またこおります。少しずつ、岩は割れていきます。</p>
      <ul class="rules">
        <li><b>植物：</b>根がわれ目にのびて、こじあけます。</li>
        <li><b>風：</b>ふきとばされる砂が、岩をけずります。</li>
        <li><b>水：</b>流れる水が石どうしをぶつけて、丸くします。</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "氷が岩を割る",
  },
  {
    kicker: "7.3 · 4年生", title: "しんしょくと堆積", sub: "かけらを運び、落とす",
    body: `
      <p class="lede"><b>しんしょく</b>は、くだけた岩を運び去ります。ほとんどは、流れる水、風、氷のはたらきです。</p>
      <p>図では、川が砂や石を運び去り、川すじをどんどん深くけずっています。海に着くと水がおそくなり、砂を落とします。落とすことを<b>堆積</b>といいます。時間がたつと、<b>三角州</b>という新しい土地ができます。</p>
      <p>しんしょくは、ふつうゆっくりです。コロラド川は、およそ${M.CANYON.myLo}〜${M.CANYON.myHi}百万年かけて、グランドキャニオンをけずりました。今、この峡谷は、川に沿って約${M.CANYON.miles}マイルの長さがあり、深さは約${M.CANYON.deepMi}マイル（${M.CANYON.deepKm} km）です。</p>
      <p class="small">グランドキャニオンの数字は、米国国立公園局による。</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "峡谷をけずる川",
  },
  {
    kicker: "7.4 · 4年生", title: "地図の上の決まり", sub: "山、火山、地震がある場所",
    body: `
      <p class="lede">地図は、地球の地形がどこにあるかを示します。それらを1枚の地図に重ねると、決まりが見えてきます。</p>
      <p>地球のいちばん外のかたい部分は、<b>プレート</b>とよばれる大きなかけらに割れています。プレートがぶつかるところでは、地震で地面がゆれ、火山ができ、山がおし上げられます。</p>
      <p>プレートのさかいめの多くは、太平洋をとりかこんでいます。火山も地震もとても多いので、<b>環太平洋火山帯</b>とよばれます。世界の最も大きい地震の約${M.RING_PCT}％が、ここで起こります。</p>
      <p class="small">地震の割合は、米国地質調査所による。</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "環太平洋火山帯",
  },
  {
    kicker: "7.5 · 4年生", title: "災害から身を守る", sub: "被害をへらす設計",
    body: `
      <p class="lede">地震も、洪水も、噴火も、止めることはできません。でも、その被害をへらす方法を設計することはできます。</p>
      ${rows(['hazard', "解が1つ"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>あるクラスが塔を作り、台の上で${M.TEST_SHAKES}回ゆらしました（作った結果です）：</p>
      ${rows(['design', "もったゆれの回数", "費用（ブロックの数）"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>いちばん長くもったのは${M.BEST}でした。技術者は、このようにいろいろな設計をくらべ、費用に対していちばんよくはたらくものを選びます。</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "ゆれる台の上の2つの塔",
  },
];

export const PLATES = {
  layers1: { text: "1つずつ重なった岩の層。いちばん下がいちばん古い。", facts: s => [["ここまでの層", String(M.layersDown(s.c))]] },
  fossil1: { text: `${M.LAYERS[M.FOSSIL][0]}にある貝の化石。この場所はかつて浅い海だった。`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "頁岩と石灰岩ができる間、この場所をおおっていた海。", facts: () => [] },
  ground2: { text: "岩の下の地面。", facts: () => [] },
  rock2: { text: "われ目のある大きな石。こおるたびに、少しずつ広く割れる。", facts: () => [] },
  ice2: { text: `われ目の中の水。こおると、約${M.SWELL}％広い場所をとり、岩をおし広げる。`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`水${M.ICE_L} mL`, `氷、約${M.ICE_AFTER} mL`]] },
  plateau3: { text: "土地：川がけずり下げていく岩の層。", facts: () => [] },
  river3: { text: "川：砂や石を運び去る、流れる水。", facts: () => [] },
  sea3: { text: "海。ここで川はおそくなり、運んできたものを落とす。", facts: () => [] },
  sand3: { text: "砂とどろ：川に運ばれ（しんしょく）、海で落とされて（堆積）、三角州をつくる。", facts: () => [["グランドキャニオンの深さ", `約${M.CANYON.deepKm}km`], ["けずるのにかかった時間", `約${M.CANYON.myLo}〜${M.CANYON.myHi}百万年`]] },
  pacific4: { text: "太平洋。最も大きい海で、まわりの多くにプレートのさかいめがある。", facts: () => [] },
  land4: { text: "太平洋をとりまく陸地：西にアジアとオーストラリア、東に南北アメリカ。", facts: () => [] },
  volcanoes4: { text: "太平洋をとりまくように並ぶ火山：環太平洋火山帯。", facts: () => [] },
  quakes4: { text: "地震も、この帯にある。プレートがおし合ったり、すれちがったりするところだ。", facts: () => [["ここで起こる最も大きい地震", `約 ${M.RING_PCT}%`]] },
  table5: { text: "地震のときの地面のようにゆれる台。", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "ふつうの塔。大きくゆれる。", facts: () => [['lasted', `${M.TEST_SHAKES}回のゆれのうち${M.DESIGNS[0][1]}回`]] },
  braced5: { text: "赤いすじかいのある塔。各階をかたくするので、ゆれが小さい。", facts: () => [['lasted', `${M.TEST_SHAKES}回のゆれのうち${M.DESIGNS[1][1]}回`]] },
};

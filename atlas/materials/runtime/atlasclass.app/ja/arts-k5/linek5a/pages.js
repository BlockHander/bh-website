// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第1章", title: "線と形", sub: "画家が最初にかく線",
    body: `
      <p class="lede"><b>線</b>は、動く点がのこす道すじです。</p>
      <p>えんぴつを紙にのせて、動かしてみましょう。えんぴつの先が、さんぽに出かけます。通ったところが、線になります。</p>
      <p>画家は、線を使って、ふちをかいたり、形をつくったり、気持ちをあらわしたりします。どんな絵も、ここから始まります。</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "点がさんぽに出かける",
  },
  {
    kicker: "1.1 · K〜2年生", title: "線の種類", sub: "直線、曲線、ギザギザ、波線、うずまき、とぎれた線",
    body: `
      <p class="lede">線には、いろいろな種類があります。ここでは${M.KINDS.length}種類を見ます。</p>
      <ul class="rules">
        <li><b>直線</b>は、まがりません。</li>
        <li><b>曲線</b>は、なめらかにまがります。</li>
        <li><b>ギザギザの線</b>には、とがった角があります。</li>
        <li><b>波線</b>は、上がったり下がったりをくり返します。</li>
        <li><b>うずまき</b>は、中心のまわりをぐるぐるまわります。</li>
        <li><b>とぎれた線</b>は、止まったり、また始まったりします。</li>
      </ul>
      <p>線は、太くも細くも、長くも短くもできます。それぞれの線をかいてみましょう。</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "6種類の線",
  },
  {
    kicker: "1.2 · 1〜3年生", title: "気持ちをあらわす線", sub: "線の向きで、感じがかわる",
    body: `
      <p class="lede">線の向きで、絵の感じがかわります。</p>
      <p><b>水平</b>の線は、地面や静かな湖のように、ねています。落ち着いて、休んでいる感じがします。</p>
      <p><b>垂直</b>の線は、木や高い建物のように、立っています。高くて、力強い感じがします。</p>
      <p><b>斜め</b>の線は、かたむいています。たおれそうにも、走りだしそうにも見えるので、動いていて、いそがしい感じがします。</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "水平、垂直、斜め",
  },
  {
    kicker: "1.3 · K〜2年生", title: "線が形をつくる", sub: "とじた線は、形になる",
    body: `
      <p class="lede">線が、はじまりの場所にもどってくると、<b>形</b>ができます。</p>
      <p>形は、平らです。高さと幅があります。内がわと外がわがあります。</p>
      <p>ここでは、線が${M.SHAPES.length}回とじて、${list(M.SHAPES.map(s => s[0]))}になります。</p>
      <p>円には、まっすぐな辺がありません。三角形には${M.SHAPES[2][1]}あります。正方形と長方形には、それぞれ${M.SHAPES[1][1]}あります。</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "とじる4本の線",
  },
  {
    kicker: "1.4 · 2〜4年生", title: "幾何学的な形と有機的な形", sub: "測ってつくる形と、自由な形",
    body: `
      <p class="lede">形は、大きく2つのなかまにわかれます。</p>
      <p><b>幾何学的</b>な形は、正確で、そろっています。${list(M.GEOMETRIC)}のようなものです。定規やコンパスでつくれます。</p>
      <p><b>有機的</b>な形は、自由で、でこぼこしています。${list(M.ORGANIC)}のようなものです。自然の中で見つかる形です。</p>
      <p>多くの作品が、どちらも使っています。町の絵には幾何学的な形がたくさんあり、庭の絵には有機的な形がたくさんあるかもしれません。</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "形の2つのなかま",
  },
  {
    kicker: "1.5 · 3〜5年生", title: "輪郭線", sub: "ものの、ふちをかく",
    body: `
      <p class="lede"><b>輪郭線</b>は、ものの、ふちにそった線です。</p>
      <p>輪郭をかくには、ものの、ふちを見ます。目を、ふちにそって、ゆっくり動かします。えんぴつも、同じように、同じ速さで動かします。</p>
      <p>紙より、ものを多く見ましょう。線がゆれてもだいじょうぶです。輪郭の絵は、どれだけていねいに見たかをあらわします。</p>
      <p>そでのおり目のような、中の線も、輪郭線にできます。</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "花びんのふちをたどる",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `${k}の線。`, facts: () => [['kind', k], ["のうちの1つ", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "紙：絵をかく場所。", facts: () => [['shape', 'rectangle']] },
  walk: { text: "点がここまでに通った道すじ。", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "動く点。通ったところが線になる。", facts: () => [['makes', "1本の線"]] },
  page1: { text: "6本の線を、上から下へ。", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "地面のように、ねている。", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "木のように、立っている。", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "たおれそう、または走りだしそうに、かたむいている。", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "とじる4本の線。", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `${k}：とじた線。`, facts: () => [["まっすぐな辺", `${n}`]] }])),
  geometric: { text: "測ってつくった、正確な形。", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "自然の中にあるような、自由な形。", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "有機的な形のふちは、曲がったり、折れたりしている。", facts: () => [["まっすぐな辺", '0']] },
  vase: { text: "かかれるもの。", facts: () => [['form', "立体"]] },
  eye: { text: "ふちを、ゆっくり見る。", facts: () => [["見る", "目的語"]] },
  drawing: { text: "ふちにそった1本の線。", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};

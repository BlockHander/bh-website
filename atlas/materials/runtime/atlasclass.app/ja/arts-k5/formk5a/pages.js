// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第3章", title: "かたち・空間・手ざわり", sub: "場所をとる形と、ものの感じ方",
    body: `
      <p class="lede">形（かたち）は平らです。<b>立体</b>は、場所をとります。</p>
      <p>円を見てください。厚みが出て丸くなり、ボールのような<b>球</b>になります。正方形は、ブロックのような<b>立方体</b>になります。</p>
      <p>この章では、立体、彫刻、ものの回りの空間、平らな紙の上で近い、遠いを見せる方法、そして、表面の感じ方である質感を学びます。</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "形から立体へ",
  },
  {
    kicker: "3.1 · K〜2年生", title: "形と立体", sub: "平らか、場所をとるか",
    body: `
      <p class="lede"><b>形</b>は${M.SHAPE_DIMS}次元で、高さと幅があります。<b>立体</b>は${M.FORM_DIMS}次元で、高さ、幅、そして<b>奥行き</b>があります。</p>
      <p>形は、紙にかけます。立体は、手に持って、回すことができます。</p>
      <p>上の平らな形は、それぞれ下の立体と対応しています：${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}。</p>
      <p>円すいを横から見ると、三角形に見えます。かんを横から見ると、長方形に見えます。</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "形と、その立体",
  },
  {
    kicker: "3.2 · 1〜3年生", title: "彫刻", sub: "立体でつくる芸術",
    body: `
      <p class="lede"><b>彫刻</b>は、立体でつくる芸術です。ほったり、組み立てたり、粘土でかたちづくったりします。</p>
      <p><b>丸彫り</b>の彫刻は、何にもくっつかずに立っています。ぐるりと一周でき、どの側から見ても見え方がちがいます。これは、${list(M.ROUND)}を重ねています。</p>
      <p><b>浮き彫り</b>は、平らな背景から出っぱっています。コインの絵のようなものです。おもに正面から見ます。</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "丸彫りとレリーフ",
  },
  {
    kicker: "3.3 · 2〜4年生", title: "ポジティブスペースとネガティブスペース", sub: "形と、そのまわりの空間",
    body: `
      <p class="lede"><b>ポジティブスペース</b>は、形やものそのものです。<b>ネガティブスペース</b>は、そのまわりや、部分と部分のあいだの空間です。</p>
      <p>ここでは、カードから星を切りぬいています。星がポジティブスペースです。星をぬいた穴と、そのまわりのカードが、ネガティブスペースです。</p>
      <p>画家は、どちらも見ます。ものとものとのあいだの空間が、1つの形になることもあります。カップと取っ手のあいだのすきまのようにです。</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "星と、星をぬいた穴",
  },
  {
    kicker: "3.4 · 3〜5年生", title: "平らな紙に空間を見せる", sub: "重なり、大きさ、位置",
    body: `
      <p class="lede">紙は平らですが、絵は奥行きがあるように見えます。画家は${M.CUES.length}つのくふうを使います。</p>
      <ul class="rules">
        <li><b>重なり：</b>手前のものが、うしろのものの一部をかくします。</li>
        <li><b>大きさ：</b>遠くのものは、小さくかきます。</li>
        <li><b>位置：</b>遠くのものは、紙の上のほうの、地平線に近いところにかきます。</li>
      </ul>
      <p>赤い木が遠ざかるのを見てください。小さく、高くなり、遠くの木と重なります。</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "遠ざかる木",
  },
  {
    kicker: "3.5 · K〜5年生", title: "質感", sub: "表面の感じ、または感じるように見えること",
    body: `
      <p class="lede"><b>質感</b>は、表面の感じ方です。でこぼこ、つるつる、ざらざら、ふわふわなどです。</p>
      <p><b>実際の質感</b>は、本物です。木の皮、スポンジ、彫刻のでこぼこのように、指でさわって感じられます。</p>
      <p><b>見せかけの質感</b>は、かいたりぬったりしたものです。ざらざらや毛のように、見えるだけです。さわると、紙はつるつるです。</p>
      <p>ここでは、2枚のタイルに実際の質感があります。3枚めには線がかいてあります。見せかけの質感です。</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "実際の質感と見せかけの質感",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "円に奥行きを足すと、球になります。", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "正方形に奥行きを足すと、立方体になります。", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `${s}：平ら。`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `${f}：場所をとる。`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "何にもくっつかない：まわりを歩ける。", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "平らな板から浮き上がった形。", facts: () => [["見る方向", "正面"]] },
  positive: { text: "星そのもの。", facts: () => [['space', 'positive']] },
  negative: { text: "穴と、そのまわりのカード。", facts: () => [['space', 'negative']] },
  picture: { text: "近い、遠いを見せる平らな紙。", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "近いものは大きく低く、遠いものは小さく高く。", facts: () => [["遠くの大きさ", `近くの${Math.round(M.FAR_SCALE * 100)}%`]] },
  moving: { text: "同じ木が、遠ざかっていく。", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "さわってわかるでこぼこ。", facts: () => [['texture', 'actual'], ["横にならぶでこぼこ", `${M.BUMPS}`]] },
  ridged: { text: "さわってわかるうね。", facts: () => [['texture', 'actual']] },
  drawn: { text: "ざらざらして見えるだけの線。", facts: () => [['texture', 'implied']] },
  touch: { text: "でこぼこの上を動く指先。", facts: () => [['feels', 'bumpy']] },
};

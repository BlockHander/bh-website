// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "第4章", title: "模様・バランス・作品を見ること", sub: "画家が絵をならべるしかたと、それについての話し方",
    body: `
      <p class="lede">画家は、ものを置く場所を選びます。くり返したり、つり合わせたり、1つを目立たせたりします。</p>
      <p>ここでは<b>パターン</b>が増えていきます：円、正方形、円、正方形。いちばん新しい1つは赤です。</p>
      <p>この章では、パターン、バランス、強調について学び、そのあと、芸術作品の見方と話し方を学びます。</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "パターンを、1つずつ",
  },
  {
    kicker: "4.1 · K〜2年生", title: "パターン", sub: "くり返されるもの",
    body: `
      <p class="lede"><b>パターン</b>は、形、色、線などが、何度もくり返されるものです。</p>
      <p>くり返される部分を<b>ユニット</b>といいます。青いかっこが、それを示しています。</p>
      <ul class="rules">
        <li><b>AB：</b>${shapes('AB')}、そして、またくり返します。</li>
        <li><b>ABB：</b>${shapes('ABB')}、そして、またくり返します。</li>
        <li><b>ABC：</b>${shapes('ABC')}、そして、またくり返します。</li>
      </ul>
      <p>次に来るものを見つけるには、ユニットを見つけます。ユニットが終わると、また始まります。だから、どの行も、${M.SHAPE_OF.A}で続きます。</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "3つのパターンと、次に来るもの",
  },
  {
    kicker: "4.2 · 1〜3年生", title: "対称性", sub: "ぴったり重なる2つの半分",
    body: `
      <p class="lede">片方の半分が、もう片方の鏡にうつったようになっているとき、そのものは<b>対称</b>です。</p>
      <p><b>対称の線</b>でおりたたむと、2つの半分がぴったり重なります。チョウ、顔、葉は、ほぼ対称です。</p>
      <p>赤い羽根が開くのを見てください。青い羽根と同じ形で、同じ斑点があり、ひっくり返っています。</p>
      <p>2つの半分が同じ絵は、<b>左右対称のバランス</b>です。落ち着いて、安定した感じがします。</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "羽根が開いて、重なる",
  },
  {
    kicker: "4.3 · 3〜5年生", title: "非対称のバランスと放射状のバランス", sub: "半分ずつが同じでなくても、つり合う",
    body: `
      <p class="lede">絵は、2つの半分がちがっていても、つり合って感じられます。</p>
      <p><b>非対称のバランス</b>は、シーソーのように働きます。中心の近くにある大きなものは、遠くにある小さなものとつり合います。ここでは、大きなブロックの重さが${M.BIG.w}で、中心から${M.BIG.d}目もりのところにあります。小さなブロックの重さは${M.SMALL.w}です。${M.BALANCE_D}目もりはなれたところにすべると、つり合います。</p>
      <p><b>放射状のバランス</b>は、車輪のスポークや花びらのように、中心から広がります。ここでは、同じ花びらが${M.PETALS}枚、1つの中心のまわりにあります。</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "シーソーと花",
  },
  {
    kicker: "4.4 · 3〜5年生", title: "強調", sub: "目が最初に行く場所",
    body: `
      <p class="lede"><b>強調</b>は、作品の中の1つの部分を目立たせます。その部分が<b>焦点</b>です。</p>
      <p>ここでは、${M.GRID[0] * M.GRID[1]}この円ばんは、どれも同じです。そのあと、1つが色をかえて、大きくなります。目は、まっすぐそこへ行きます。</p>
      <p>画家は、1つのものを<b>ちがう</b>ものにして、焦点をつくります：明るい色、大きいサイズ、ちがう形、線が向かう場所などです。</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "ちがう1つ",
  },
  {
    kicker: "4.5 · K〜5年生", title: "芸術作品を見る", sub: "説明する、分析する、解釈する、判断する",
    body: `
      <p class="lede">芸術について話すには、${M.STEPS.length}つのステップを、1つずつ進めます。</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>説明する</b>のは、だれにでも見えることだけです：赤い円、青い丘が2つ、小さな家。<b>分析する</b>のは、部分のならび方です：太陽は右上にあり、丘は重なっている。<b>解釈する</b>のは、どんな意味や感じがあるかです：田舎の静かな朝。</p>
      <p>最後に<b>判断</b>します。作品そのものから理由をあげます：「形が単純で、線がほとんど水平だから、落ち着いて感じられる」。</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "見るための4つのステップ",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "パターン：同じユニットが、何度もくり返される。", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "円、正方形"]] },
  units: { text: "それぞれの行の、くり返しのユニット。", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "ユニットが終わると、また始まる。", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `${u}のパターンを、${M.REPEATS}回くり返したところ。`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "対称な形の、片方の半分。", facts: () => [['spots', '2']] },
  mirror: { text: "同じ半分を、線をはさんでひっくり返したもの。", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "対称の線：ここでおりたたむ。", facts: () => [['halves', '2']] },
  seesaw: { text: "両側がつり合うと、水平になる。", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "左にかたむく"]] },
  big: { text: "重い：中心の近く。", facts: () => [['weight', `${M.BIG.w}`], ["出る手順", `${M.BIG.d}`]] },
  small: { text: "軽い：中心から遠い。", facts: s => [['weight', `${M.SMALL.w}`], ["出る手順", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "中心のまわりにならんだ部分。", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "同じものがたくさん：目立つものはない。", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "色と大きさがちがう：焦点。", facts: () => [["違い", "色、大きさ"]] },
  artwork: { text: "見るための風景画。", facts: () => [['parts', "丘、家、太陽"]] },
  steps: { text: "説明する、分析する、解釈する、判断する。", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};

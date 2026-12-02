// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "あなたと世界のあいだのガラスの板。見えるものをその上になぞると、遠近法の絵ができます。", facts: () => [["目からガラスまで", `${M.D} ft`], ["目の高さ", `${M.EYE} ft`]] };
const eye = { text: "1つの目を、動かさずに。遠近法の絵は、1つの固定した点から見ることを前提にしています。", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "第3章", title: "空間を描く", sub: "平らな紙を、奥行きがあるように見せる",
    body: `
      <p class="lede">絵は平らですが、世界には奥行きがあります。芸術家は、目に空間を信じさせるために、いくつかの技を使います。</p>
      <p>しくみを知る最も古い方法は、じっと立って、窓から箱を見ることです。箱をガラスの上になぞります。各角は、そこから目へ引いた線がガラスと交わるところに落ちます。このガラスを<b>画面（ピクチャープレーン）</b>といいます。</p>
      <p>この図では、箱がガラスの ${M.NEAR} から ${M.FAR} フィート後ろまですべります。なぞった絵は、幅が ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} から ${f(M.BOX * M.scaleAt(-M.FAR), 2)} フィートへと小さくなりますが、箱の大きさは変わっていません。</p>
      <p>1400年代のイタリアの芸術家たちが、<b>線遠近法</b>とよばれるこれらの規則を見つけました。この章では、まず、もっと単純な手がかり、次に1点透視と2点透視、そして空気の効果を扱います。</p>
    `,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "画面の上に箱をなぞる",
  },
  {
    kicker: '3.1', title: "重なり、大きさ、位置", sub: "定規のいらない3つの手がかり",
    body: `
      <p class="lede">高さが ${M.POST} フィートの3本の棒が、ガラスの ${M.POSTS.join(', ')} フィート後ろに立っています。ガラスの上では、まったくちがって見えます。</p>
      ${tbl(['distance', "描かれた高さ"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>大きさ：</b>遠くのものほど小さく描かれる。</li><li><b>位置：</b>遠くのもの（目の高さより下にあるもの）ほど、紙の上の高いところ、水平線に近いところに描かれる。</li><li><b>重なり：</b>近くのものが、遠くのものの一部をかくす。すべての中でいちばん強い手がかり。</li></ul>
      <p>3つをいっしょに使えば、群衆や森のすばやいスケッチでも、奥行きがあるように見えます。<b>スケール</b>もここから決まります。小さな家のとなりに描かれた人は、その家をずっと後ろにおかないかぎり、巨人のように見えます。</p>
    `,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "ガラスの上になぞられた3本の棒",
  },
  {
    kicker: '3.2', title: "1点透視図法", sub: "水平線上の1つの消失点",
    body: `
      <p class="lede"><b>水平線</b>は、あなたの目の高さで、絵をよこぎって引かれます。その上の<b>消失点</b>は、線路のように、まっすぐ遠ざかる平行線が出会うように見える点です。</p>
      <p><b>1点透視</b>では、箱の正面がまっすぐこちらを向くので、本当の正方形として描かれます。<b>奥行きの線</b>とよばれる奥行きの辺は、すべて1つの消失点へ走ります。</p>
      <ul class="rules"><li>水平線より下では、箱の上面が見えます。</li><li>水平線より上では、箱の底が見えます。</li><li>水平線をよこぎると、どちらも見えません。</li></ul>
      <p>廊下、道、部屋のように、正面から見た場面に使います。</p>
    `,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "1点透視の箱",
  },
  {
    kicker: '3.3', title: "2点透視図法", sub: "角をこちらへ向けた、2つの消失点",
    body: `
      <p class="lede">箱を回して、1つの角がこちらを向くようにすると、2組の側面の辺が、どちらも遠ざかっていきます。こうして、水平線の上に、<b>2つの消失点</b>ができます。</p>
      <p>いちばん手前の垂直な辺から始めます。その上端と下端から、それぞれの消失点へ補助線を引きます。2つの側面がどこで終わるかを決めて、その垂直な辺を引き、奥の角を反対側の消失点につなぎます。</p>
      <p>垂直な辺は垂直のままです。この図で箱が上がっていくと、目の高さより下にあるあいだは上面が見え、上にくると底面が見えます。</p>
      <p>街角の建物に使います。消失点は遠くはなしておきましょう。そうしないと、箱がのびて見えます。</p>
    `,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "2点透視の箱",
  },
  {
    kicker: '3.4', title: "空気遠近法", sub: "空気が、遠くのものを青白くする",
    body: `
      <p class="lede">空気は完全に透明ではありません。あなたとものとのあいだにある空気が多いほど、そのものの見え方が変わります。</p>
      <ul class="rules"><li>遠いものは、明度が<b>高く</b>、<b>コントラストが低く</b>なります。</li><li>遠いものは、<b>より青く</b>見えます。</li><li>遠いものは、<b>細部が少なく</b>、輪郭がやわらかく見えます。</li></ul>
      <p>この図は ${M.RIDGES} つの尾根を、いちばん近いものから遠いものへ、濃さ ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')} で描きます。同じ木が、遠ざかるにつれてうすくなります。</p>
      <p>画家は、これを<b>空気遠近法</b>ともよびます。山の写真ならどれでも見てください。遠い山なみは、空の色に向かってうすれていきます。</p>
    `,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "遠くなるほどうすくなる尾根",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `1辺 ${M.BOX} フィートの箱。大きさは変わらない。`, facts: s => [["ガラスの向こう", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "箱の各角から目へ引いた線。", facts: () => [['rays', "8本、角ごとに1本"]] },
  drawing: { text: "なぞった箱：各光線がガラスと交わるところ。", facts: s => [["描かれた幅", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `高さがそれぞれ ${M.POST} フィートの2本の棒。`, facts: () => M.POSTS.slice(0, 2).map(d => [`${d} ft 後ろ`, `描かれた長さ ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "同じ棒が、ガラスから遠ざかり、もどってくる。", facts: s => [['distance', `${f(M.walker(s))} ft`], ["描かれた高さ", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "動く棒の先端と根もとから目へ引いた光線。遠ざかるにつれて、せまくなる。", facts: () => [['to', "目"]] },
  drawn: { text: "ガラスの上に描かれた棒：遠いものほど小さく、高く、近いものに重ねられる。", facts: () => M.POSTS.map(d => [`${d} ft 後ろ`, `高さ ${f(M.drawnHeight(d), 2)} ft`]) },
  horizon1: { text: "水平線：目の高さ。", facts: () => [['always', "見る人の目の高さに"]] },
  vp1: { text: "ただ1つの消失点。", facts: () => [['on', "地平線"]] },
  box1: { text: "正面が見る人に向いた箱。", facts: s => { const y = M.box1(s).y; return [["見えるのは", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "正面だけ"]]; } },
  orth1: { text: "奥行きの線：手前の角から消失点へ引いた補助線。", facts: () => [["交わる点", "消失点"]] },
  horizon2: { text: "水平線と、その上の2つの消失点。", facts: () => [["消失点", '2']] },
  vp2: { text: "2つの消失点。水平線の両はしにそれぞれ1つ。", facts: () => [["左の辺が向かう先", "左の点"], ["右の辺が向かう先", "右の点"]] },
  box2: { text: "いちばん近い角が見る人に向いた箱。", facts: s => [["見えるのは", M.seen(M.box2y(s))]] },
  guides2: { text: "いちばん近い辺から消失点へ引いた補助線。", facts: () => [['lines', '4']] },
  ridges: { text: "4つの尾根。1つずつ前のものより遠い。", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "1本の木。後ろへ行くほどうすくなる。", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};

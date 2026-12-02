// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第2章", title: "色彩理論", sub: "色相環、明度、配色、色の温度",
    body: `
      <p class="lede"><b>色相環</b>は、色相を虹の順に円にならべたもので、たがいの関係が見てわかります。</p>
      <p>これは ${M.N} の色相をもつ画家の色相環です。3つの<b>原色</b>は ${names(M.PRIMARY)} で、ほかの絵の具から混ぜてつくることはできませんが、ほとんどのほかの色相は原色から混ぜてつくれます。</p>
      <p>色彩理論は、色を目的をもって選ぶための道具の集まりです。どの色が混ざるのか、どの色がぶつかるのか、どの色が落ち着いて感じられるのか、どの色が前にとび出して見えるのかを考えます。</p>
    `,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "12色相の色相環",
  },
  {
    kicker: '2.1', title: "原色、二次色、三次色", sub: "何と何を混ぜると何になるか",
    body: `
      <p class="lede">2つの原色を混ぜると、色相環の上でそのちょうど中間にある<b>二次色</b>ができます。</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>原色と、そのとなりの二次色を混ぜると、<b>三次色</b>ができます。名前では原色が先にきます：${names(M.TERTIARY)}。</p>
      <p>つまり、原色が ${M.PRIMARY.length}、二次色が ${M.SECONDARY.length}、三次色が ${M.TERTIARY.length} で、合わせて ${M.N} の色相です。</p>
      <p>絵の具は、光とはちがう混ざり方をします。画面は赤・緑・青の光を混ぜ、印刷はシアン・マゼンタ・イエローのインクを使います。画家の赤・黄・青の色相環は、美術室で絵の具を混ぜるときに使うものです。</p>
    `,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "2つの原色で二次色ができる",
  },
  {
    kicker: '2.2', title: "明度：ティント、シェード、トーン", sub: "より明るく、より暗く、よりにぶく",
    body: `
      <p class="lede">どの色にも<b>明度</b>があります。明るさ、暗さの度合いです。</p>
      <ul class="rules"><li><b>ティント：</b>色相に白を加えたもの。ピンクは赤のティントです。</li><li><b>シェード：</b>色相に黒を加えたもの。えんじ色は赤のシェードです。</li><li><b>トーン：</b>色相に灰色を加えたもの。にぶく、おだやかになります。</li></ul>
      <p>この図では、赤に白、黒、灰色を ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} ずつ加えます。</p>
      <p>純粋な色相どうしでも、明度はちがいます。色相環では、${M.HUES[M.LIGHTEST]} がいちばん明るく、${M.HUES[M.DARKEST]} がいちばん暗い色です。絵の写真を白黒でとると、明度だけが見えます。</p>
    `,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "赤のティント、シェード、トーン",
  },
  {
    kicker: '2.3', title: "配色", sub: "どの色を組み合わせるかの計画",
    body: `
      <p class="lede"><b>配色</b>は、色相環から色を選ぶ計画です。この図は、毎回 ${M.HUES[M.BASE]} から始まります。</p>
      ${tbl(['scheme', "選ぶ色", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p><b>補色</b>は、たがいに反対側にある色です。となり合わせにすると、おたがいを鮮やかに見せるので、スポーツチームや標識に使われます。混ぜ合わせると、打ち消し合って、にぶい茶色や灰色になります。</p>
      <p><b>類似色</b>は、夕焼けや森のように、落ち着いた自然な感じがします。<b>単色</b>配色は、すべての中でいちばんまとまりがあります。</p>
    `,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "赤からの5つの配色",
  },
  {
    kicker: '2.4', title: "暖色と寒色", sub: "色の温度、雰囲気、奥行き",
    body: `
      <p class="lede">色相環の半分は、火や太陽のように<b>暖かく</b>感じられます：${names(M.WARM)}。もう半分は、水や日かげのように<b>冷たく</b>感じられます：${names(M.COOL)}。</p>
      <p>暖色は<b>前に</b>出てくるように見え、寒色は<b>後ろに</b>しずむように見えます。風景画家はこれを使います。遠くの丘はより青く描かれ、暖かい赤い納屋は、緑の野原からとび出して見えます。</p>
      <p>温度は雰囲気も決めます。暖色は元気に、またはいかりのように感じられ、寒色は穏やかに、またはさびしく感じられます。${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)} と ${M.HUES[11]} はそのあいだにあって、どちらにもかたむきます。</p>
    `,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "暖色は前へ、寒色は後ろへ",
  },
];

export const PLATES = {
  primaries: { text: "絵の具の3つの原色。色相環のまわりに均等にならんでいる。", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `${M.N / 3} 色相ごと`]] },
  secondaries: { text: "それぞれの二次色は、2つの原色のちょうど中間にあり、それらを混ぜてつくられる。", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "6つの三次色：原色と、そのとなりの二次色。名前では原色が先にくる。", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "混ぜられる直前の2つの原色の絵の具。", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "その混色：色相環で2つのあいだにある二次色。", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "チューブから出したままの赤。", facts: () => [['added', 'nothing']] },
  tints: { text: "ティント：赤に白を加えたもの。明度は高くなる。", facts: () => M.LEVELS.map(o => [`白 ${o * 100}%`, 'tint']) },
  shades: { text: "シェード：赤に黒を加えたもの。明度は低くなる。", facts: () => M.LEVELS.map(o => [`黒 ${o * 100}%`, 'shade']) },
  tones: { text: "トーン：赤に灰色を加えたもの。にぶくなるが、明度の変化は小さい。", facts: () => M.LEVELS.map(o => [`灰色 ${o * 100}%`, 'tone']) },
  wheel2: { text: "配色を選ぶための12色相の色相環。", facts: () => [['hues', `${M.N}`], ["出発点", M.HUES[M.BASE]]] },
  picked: { text: "その配色が選ぶ色相。", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "色相環の暖かい半分：こちらへ近づいてくるように見える。", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "冷たい半分：遠ざかってしずむように見える。", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "暖色と寒色の境目にある2つの色相。", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};

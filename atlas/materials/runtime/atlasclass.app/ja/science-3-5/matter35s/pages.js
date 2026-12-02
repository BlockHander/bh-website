// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "第8章", title: "物質とその変化", sub: "粒、性質、新しい物質",
    body: `
      <p class="lede"><b>物質</b>とは、重さがあり、場所をしめるものすべてです。水も、砂糖も、空気も、あなたも物質です。</p>
      <p>すべての物質は、小さすぎて見えない<b>粒</b>でできています。図では、水に砂糖をまぜます。砂糖は消えたように見えますが、はかりを見ると、まだそこにあるとわかります。水${M.WATER_G} gと砂糖${M.SUGAR_G} gを合わせた重さは${M.SOLUTION_G} gです。</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "はかりの上の、砂糖をとかした水",
  },
  {
    kicker: "8.1 · 5年生", title: "小さすぎて見えない粒", sub: "空気も物質",
    body: `
      <p class="lede">空気は見えませんが、粒でできています。風船に空気を送りこむと、粒が中からゴムのまくをおします。風船はふくらみます。</p>
      <p>空気には重さもあります。1リットルの空気は約${M.AIR_G_PER_L} gです。だから、${M.BALLOON_L}リットルの風船（作った大きさ）には、約${M.BALLOON_AIR_G} gの空気が入っています。</p>
      <p>図の赤いボールは、本物の粒がとてもたくさん集まったものを表しています。本物の粒は、ルーペを使っても見えないほど小さいのです。</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "空気でふくらむ風船",
  },
  {
    kicker: "8.2 · 5年生", title: "とける", sub: "砂糖はまだそこにある",
    body: `
      <p class="lede">砂糖が<b>とける</b>と、小さすぎて見えない粒にばらばらになります。その粒は、水の粒の間に広がります。</p>
      <p>砂糖はもう見えませんが、味はします。それに、はかりを見ると、まだそこにあるとわかります（作った量です）：</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["砂糖水", `${M.SOLUTION_G} g`]])}
      <p>水をかわかすと、砂糖がコップにのこります。</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "水の中に広がる砂糖",
  },
  {
    kicker: "8.3 · 5年生", title: "すがたが変わっても重さは同じ", sub: "とける、こおる、ふっとうする",
    body: `
      <p class="lede">物質はすがたを変えます。氷は<b>とけて</b>水になり、水は<b>こおって</b>氷になり、水はふっとうして気体になります。</p>
      <p>物質のすがたが変わっても、重さは変わりません。${M.ICE_G} g（作った数）の氷がとけると、${M.ICE_G} gの水になります。粒が増えたり減ったりしたのではなく、動き方が変わっただけです。</p>
      <p>これはどんな変化でも同じです。物質の全体の重さは<b>保存される</b>（変わらない）のです。</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "はかりの上でとける氷",
  },
  {
    kicker: "8.4 · 5年生", title: "物質の性質", sub: "ある物質とほかの物質を見分ける方法",
    body: `
      <p class="lede"><b>性質</b>とは、物質について観察したり調べたりできることです。性質は、その物質を見分けるのに役立ちます。</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>図では、磁石がすべてのものの上を通ります。引きよせられるのは、鉄のくぎだけです。銅やアルミニウムも金属ですが、磁石は引きよせません。</p>
      <p>ほかの性質には、色、かたさ、そして固体・液体・気体のどれかということがあります。</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "6つの材料の上の磁石",
  },
  {
    kicker: "8.5 · 5年生", title: "まぜて、新しいものを作る", sub: "新しい物質、そして同じ重さ",
    body: `
      <p class="lede">2つの物質をまぜると、新しい性質をもつ<b>新しい物質</b>ができることがあります。</p>
      <p>重曹（粉）と酢（液体）をまぜると、あわが出ます。それまでなかった気体、二酸化炭素ができるのです。密閉したふくろの中では、この気体でふくろがふくらみます。</p>
      <p>ふくろの中や外に出入りしたものはないので、重さは変わりません（作った量です）：</p>
      ${rows(['', 'weight'], [["重曹", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["前と後", `${M.BAG_G} g`]])}
      <p>まぜても、新しいものができるとはかぎりません。砂と鉄粉は<b>混合物</b>になります。それぞれが自分の性質をもっているので、磁石で鉄粉をもとどおり取り出せます。</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "密閉ふくろの中の重曹と酢",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "風船に空気をおしこむポンプ。", facts: () => [] },
  balloon1: { text: "中の空気が場所をしめるので、風船はふくらむ。", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "空気の粒：小さすぎて見えないが、風船をおし、重さもある。", facts: () => [["空気1リットル", `約${M.AIR_G_PER_L} g`], [`${M.BALLOON_L} liters`, `約${M.BALLOON_AIR_G} g`]] },
  scale2: { text: "砂糖がとける前も後も、はかりは同じ重さを示す。", facts: () => [["水＋砂糖", `${M.WATER_G} g ＋ ${M.SUGAR_G} g`], ["砂糖水", `${M.SOLUTION_G} g`]] },
  glass2: { text: "コップの水。その粒（青）は、いつも動いている。", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "砂糖の粒（赤）が、水の粒の間に広がる。小さすぎて見えないが、まだそこにある。", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "かたまり"]] },
  scale3: { text: "氷がとけている間も、はかりは同じ重さを示す。", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "氷：固体の水。あたためると、とけて液体になる。", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "とけた水：粒は同じで、今は液体。", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "6つの材料でできた、6つのもの。", facts: () => [] },
  magnet4: { text: "磁石。鉄と鋼を引きよせるので、この6つの中ではくぎだけを選び出す。", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "あわが出る前も後も、はかりは同じ重さを示す。", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "密閉したふくろ：何も出入りできない。", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "ふくらんだ" : 'flat']] },
  vinegar5: { text: "酢、液体。", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "重曹、白い粉。あわが出るとき、新しい物質に変わる。", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "二酸化炭素の気体：まぜてできた新しい物質。", facts: () => [["全体の重さ", `${M.BAG_G} g、変わらない`]] },
};

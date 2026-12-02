// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "第8章", title: "生息地・種子・花粉を運ぶ生き物", sub: "植物と動物は、たすけ合う",
    body: `
      <p class="lede">ミツバチは、あまいみつをのみに、花にやってきます。</p>
      <p><b>花粉</b>というこまかい粉が、ミツバチにつきます。ミツバチは、それを次の花に運びます。</p>
      <p>ミツバチは食べ物をもらいます。花は花粉をもらって、種をつくれます。植物と動物は、たすけ合っています。</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "ミツバチが3つの花に行く",
  },
  {
    kicker: "8.1 · 2年生", title: "植物が育つのに必要なもの", sub: "公平なくらべ方",
    body: `
      <p class="lede">植物には、水と光が必要でしょうか。あるクラスが、${M.TEST1.length}つの植物を${M.DAYS1}日間しらべます。</p>
      <p>3つとも、はじめは高さ${M.START_CM} cmです。ちがうのは、それぞれ1つだけです。</p>
      <table class="data"><tr><th>植物</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>${M.DAYS1}日め（cm）</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>水と光があった植物は、${ok.cm} cmまで育ちました。${dry.name.toLowerCase()}の植物は、しおれました。${dark.name.toLowerCase()}の植物は、細くて弱く育ちました。</p>
      <p>植物がよく育つには、<b>水</b>と<b>光</b>が必要です。</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "3つの植物、2週間",
  },
  {
    kicker: "8.2 · 2年生", title: "種はどうやって旅をするか", sub: "風、毛、水",
    body: `
      <p class="lede">植物は歩けません。でも、種は旅をすることができます。</p>
      <ul class="rules">${M.WAYS2.map(w => `<li><b>${w.seed}</b>のような種は、${w.how}。</li>`).join('')}</ul>
      <p>動物もたすけます。くだものを食べて、遠くに種を落とす動物もいます。</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "種が旅をする3つの方法",
  },
  {
    kicker: "8.3 · 2年生", title: "花粉が種をつくる", sub: "花粉を運ぶ生き物のはたらき",
    body: `
      <p class="lede">多くの花は、種をつくるのに、ほかの花の花粉が必要です。</p>
      <p>ミツバチは、1つめの花で花粉をつけます。その花粉を、2つめの花に運びます。すると、2つめの花は種をつくれます。</p>
      <p>花粉を運ぶ動物は、<b>花粉を運ぶ生き物</b>とよばれます。ミツバチ、チョウ、ガ、そして鳥やコウモリの一部がそうです。</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "花から花へ運ばれる花粉",
  },
  {
    kicker: "8.4 · 2年生", title: "すみか", sub: "1つの場所にいる、たくさんの種類の生き物",
    body: `
      <p class="lede"><b>すみか</b>とは、植物や動物が生きている場所のことです。</p>
      <p>あるクラスが、見つけた生き物の種類を数えます。池では：${M.POND4.join(', ')}。${M.POND4.length}種類です。</p>
      <p>野原では：${M.FIELD4.join(', ')}。${M.FIELD4.length}種類です。</p>
      <p>どのすみかにも、たくさんの種類の生き物がいます。どの生き物も、そこで必要なものを手に入れています。</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "池と野原",
  },
  {
    kicker: "8.5 · 幼稚園〜2年生", title: "ミツバチのモデルを作る", sub: "どうはたらくかをためす",
    body: `
      <p class="lede">花粉を運ぶ生き物の<b>モデル</b>を作れます。</p>
      <p>紙の花に、粉を${M.DOTS5}つぶ、のせます。ふわふわしたぼうでさわります。それから、2つめの花にさわります。</p>
      <p>1回めでは、ぼうは${M.STUCK5}つぶの粉をつけました。2つめの花には${M.LEFT5}つぶのこしました。ミツバチと同じはたらきです！</p>
      <p>つるつるしたぼうでもためしてみましょう。どちらのほうが、粉をたくさん運ぶでしょう。</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "ミツバチのモデルのふわふわしたぼう",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "花は、あまいみつを出す。ミツバチは、それをのみにくる。", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "花粉を、花から花へ運ぶ。", facts: s => [["現在地", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "どの植物も、ちがうのは1つだけ。", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "1つの植物から、光をさえぎる。", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "2つの植物には水をやる。", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "軽くてふわふわした種は、風で飛んでいく。", facts: () => [["運ぶもの", "風"]] },
  fur2: { text: "かぎが毛にひっかかる。種はのって運ばれる。", facts: () => [["運ぶもの", "動物"]] },
  water2: { text: "ココナッツは、海をうかんで遠くまで行く。", facts: () => [["運ぶもの", "水"]] },
  flower3: { text: "2つめの花は、1つめの花の花粉が必要。", facts: () => [] },
  seeds3: { text: "花粉がとどいたあとに、種ができる。", facts: () => [['seeds', '6']] },
  bee3: { text: "花粉を運ぶ生き物。", facts: s => [["花粉を運ぶ", M.U(s.c) < 0.5 ? 'yes' : "のこりもある"]] },
  pond4: { text: "水のすみか。", facts: () => [['kinds', `${M.POND4.length}`], ["生き物", M.POND4.join(', ')]] },
  field4: { text: "陸のすみか。", facts: () => [['kinds', `${M.FIELD4.length}`], ["生き物", M.FIELD4.join(', ')]] },
  flowers5: { text: "紙の花。粉は花粉の代わり。", facts: () => [["はじめの点の数", `${M.DOTS5}`]] },
  stick5: { text: "ミツバチのようにふわふわ。粉がくっつく。", facts: () => [["つけた数", `${M.STUCK5}`], ["花2にのこした数", `${M.LEFT5}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "第7章", title: "素材", sub: "ものは何でできているか",
    body: `
      <p class="lede">すべてのものは、何かでできている。それが何でできているかを、<b>ざいりょう</b>という。</p>
      <p>ここに${M.MATS.length}つのざいりょうがある：${M.MATS.map(m => m.name.toLowerCase()).join(', ')}。</p>
      <p>それぞれに、自分だけの<b>せいしつ</b>がある。かたいかな、やわらかいかな。まがるかな。むこうが見えるかな。</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "5つのざいりょう",
  },
  {
    kicker: "7.1 · 2年生", title: "せいしつで分ける", sub: "1回に1つのテスト",
    body: `
      <p class="lede">科学者は、せいしつでものを分ける。</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} はい：${yesOf(t.key).join(', ')}。</li>`).join('')}</ul>
      <p>テストをかえると、同じブロックが新しい分け方になる。</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "5つのブロックを分ける",
  },
  {
    kicker: "7.2 · 2年生", title: "固体と液体", sub: "かたちを保つか、入れものにあわせるか",
    body: `
      <p class="lede">ブロックは<b>固体</b>。どこにおいても、自分のかたちを保つ。</p>
      <p>水は<b>液体</b>。入れものの形にあわせて、かたちがかわる。</p>
      <p>せの高いコップから、広いボウルに水を${M.WATER_ML} mLそそぐ。ひくくて広く見える。でも、同じ水で、同じ量だ。</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "同じ水、2つのかたち",
  },
  {
    kicker: "7.3 · 2年生", title: "しごとにいちばん合うざいりょう", sub: "ためしてみよう",
    body: `
      <p class="lede">どのざいりょうが、いちばんよくはずむボールになるかな。クラスで3つのボールをためす。</p>
      <p>それぞれを${M.DROP_CM} cmの高さから落とす。どのくらい高くはねかえるかを見る。</p>
      <table class="data"><tr><th>ボール</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>はねた高さ (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>ゴムがいちばん高くはずむ。はずむボールには、ゴムがいちばん合うざいりょうだ。</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "落とした3つのボール",
  },
  {
    kicker: "7.4 · 2年生", title: "小さなパーツから、新しいものへ", sub: "ばらして、また組み立てる",
    body: `
      <p class="lede">ここに、塔になった${M.BLOCKS4}このブロックがある。</p>
      <p>塔をばらす。同じ${M.BLOCKS4}このブロックで、はしを作る。</p>
      <p>大きなものの多くは、小さなパーツでできている。同じパーツで、新しいものを作ることもできる。</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "塔がはしになる",
  },
  {
    kicker: "7.5 · 2年生", title: "あたためる、ひやす", sub: "もどる変化と、もどらない変化",
    body: `
      <p class="lede">熱は、ざいりょうをかえることがある。ひやしても、かわる。</p>
      <p>氷をあたためると、とけて水になる。水をひやすと、また氷になる。この変化は<b>もどる</b>ことができる。</p>
      <p>卵をやくと、白くてかたくなる。ひやしても、やけたままだ。この変化は、もどらない。</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "氷と卵を、あたためる・ひやす",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "それぞれのざいりょうには、自分だけのせいしつがある。", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "左が「はい」、右が「いいえ」。", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "同じブロックが、そのたびに新しい分け方になる。", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "固体は、自分のかたちを保つ。", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "液体は、入れものの形にあわせる。", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "ボウル" : "コップ"]] },
  stick3: { text: "どのボールも、同じ高さから落とす。", facts: () => [["落とした高さ", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `${b.name.toLowerCase()}のボール。`, facts: () => [["落とした高さ", `${M.DROP_CM} cm`], ["はねかえった高さ", `${b.cm} cm`]] }])),
  blocks4: { text: "同じパーツ、新しいかたち。", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "はし" : "塔"]] },
  ice5: { text: "あたたかいととける。つめたいとこおる。もどることができる。", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["氷がとけた", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "やけたら、そのまま。もどらない。", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "なまか、やいているか"]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "第4章", title: "物語を読む", sub: "だれが、どこで、何が起こって、なぜ大切か",
    body: `
      <p class="lede">お話には、人や動物が出てきます。その人たちに、出来事が起こります。</p>
      ${story}
      <p>この章では、ひとつのお話を5つの見方で読みます。</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "お話の地図",
  },
  {
    kicker: "4.1 · 幼稚園", title: "だれと どこ", sub: "登場人物と場面",
    body: `
      <p class="lede"><b>登場人物</b>は、お話に出てくる人や動物です。</p>
      <p>${M.TITLE} の登場人物は、${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')} です。</p>
      <p><b>場面</b>は、お話がいつ、どこで起こるかです。ここでは ${M.SETTING.where}、${M.SETTING.when} です。</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "お話を演じてみる",
  },
  {
    kicker: "4.2 · 幼稚園と1年生", title: "はじめ、なか、おわり", sub: "お話をもういちど話す",
    body: `
      <p class="lede">お話を<b>もういちど話す</b>ときは、起こったことをじゅんばんに話します。</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>大きな出来事を使います。小さな出来事は、ぬきます。</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "3まいのお話カード",
  },
  {
    kicker: "4.3 · 1年生と2年生", title: "登場人物の気もち", sub: "出来事が起こると、気もちがかわる",
    body: `
      <p class="lede">登場人物にも、あなたと同じように気もちがあります。</p>
      <p>Pip は、たこがあがると、うれしくなります。たこがひっかかると、かなしくなります。お話には、“She felt sad.” と書いてあります。</p>
      <p>Bo がたすけると、よくなります。おわりには、Pip はまたうれしくなります。</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Pip の気もち",
  },
  {
    kicker: "4.4 · 2年生", title: "問題と解決", sub: "お話の山",
    body: `
      <p class="lede">多くのお話には、<b>問題</b>があります。お話は、問題に向かってのぼっていきます。</p>
      <p><b>問題:</b> ${M.PROBLEM}</p>
      <p><b>解決:</b> ${M.SOLUTION}</p>
      <p>はじめでお話がはじまり、おわりでお話がまとまります。</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "お話の山",
  },
  {
    kicker: "4.5 · 2年生", title: "教え", sub: "お話が教えてくれること",
    body: `
      <p class="lede">多くのお話は、<b>教え</b>を伝えます。</p>
      <p>登場人物が何をするか見てみよう。Pip はたすけが必要です。Bo がたすけます。Pip は「ありがとう」と言います。</p>
      <p>だから、教えは: <b>${M.LESSON}</b></p>
      <p><b>寓話</b>は、教えを伝える短いお話です。登場人物は、話す動物であることが多いです。</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "出来事と教え",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "どのお話にも、はじめ、なか、おわりがある。", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "Pip、主人公。", facts: () => [['character', "ねずみの Pip"]] },
  setting1: { text: "お話がいつ、どこで起こるか。", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip が主人公。", facts: () => [['who', "ねずみ"]] },
  bo1: { text: "Bo は Pip のともだち。", facts: () => [['who', "鳥"]] },
  kite1: { text: "たこが、お話の中心。", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "ぶぶんを、じゅんばんに。", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "いま話しているぶぶん。", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "上はうれしい。下はかなしい。", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "はじめからおわりまでの Pip の気もち。", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "いまの Pip の気もち。", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "問題は、いちばん上。", facts: () => [['top', "問題"]] },
  stops4: { text: "山の4つのとまりどころ。", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "お話を進んでいく Pip。", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "お話の中で起こること。", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "お話が教えてくれること。", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "出来事が、教えを見せてくれる。", facts: () => [['events', `${M.EVENTS5.length}`]] },
};

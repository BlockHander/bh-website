// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 6 章", title: "写入", sub: "观点、事实和故事",
    body: `
      <p class="lede">作者把自己的想法写成句子。</p>
      <p>每个句子都以<b>大写字母</b>开头,以<b>句号</b>、问号或感叹号结尾。</p>
      <p>我们写作,可以说出自己的想法,可以讲解事实,也可以讲故事。</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "一页写作",
  },
  {
    kicker: "6.1 · 幼儿园和1年级", title: "我的想法", sub: "观点写作",
    body: `
      <p class="lede"><b>观点</b>就是你的想法,或你喜欢什么。</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>先说出你的观点,再给出理由,最后收尾。</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "一个观点和它的理由",
  },
  {
    kicker: "6.2 · 2年级", title: "连接词", sub: "because, and, also",
    body: `
      <p class="lede"><b>连接词</b>能把你的想法连起来。</p>
      <p><b>Because</b> 把观点和理由连起来:${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> 再加一个理由:${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "连接想法",
  },
  {
    kicker: "6.3 · 幼儿园到2年级", title: "写文章来讲解", sub: "一个主题和一些事实",
    body: `
      <p class="lede">有些文章是用来讲解的,它讲一个<b>主题</b>的<b>事实</b>。</p>
      <p>先点出主题,再给出和它有关的事实,最后用一个结尾句收尾。</p>
      <p>这里的主题是 ${M.TOPIC3.toLowerCase()},一共有 ${M.INFO3.filter(([r]) => r === 'fact').length} 个事实。</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "一个主题和它的事实",
  },
  {
    kicker: "6.4 · 幼儿园到2年级", title: "讲一个故事", sub: "first, next, then, last",
    body: `
      <p class="lede">故事<b>按顺序</b>讲出发生了什么。</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>像 first、next、then 和 last 这样表示时间的词,能显示先后顺序。</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "分四步讲的故事",
  },
  {
    kicker: "6.5 · 1年级和2年级", title: "把它改得更好", sub: "加上细节",
    body: `
      <p class="lede">好作者会把自己的文章再读一遍,把它改得更好。</p>
      <p>第一次写的:<b>${M.BEFORE5.join(' ')}</b></p>
      <p>是什么样的狗?在哪里?加上细节:<b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} 个词变成了 ${M.AFTER5.length} 个。现在读的人能在脑海里看到画面了。</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "加上细节",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "一页句子。", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "这一页的第一个句子。", facts: () => [["开头用", "大写字母"], ["结尾用", "句号"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["连接词", w]] }], [`link2${r}`, { text: `“${w}”把两个部分连起来。`, facts: () => [['word', w]] }]]),
  topic3: { text: `主题是 ${M.TOPIC3.toLowerCase()}。`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "先是主题句,再是事实。", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "结尾把这篇文章收好。", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "步骤按顺序排列。", facts: () => [["表示时间的词", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "我们正在讲的这一步。", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "第一次写的词。", facts: () => [["第一次写的", M.BEFORE5.join(' ')]] },
  added5: { text: "细节告诉我们是什么样的、在哪里。", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};

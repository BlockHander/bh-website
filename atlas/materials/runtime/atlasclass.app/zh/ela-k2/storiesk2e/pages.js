// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "阅读故事", sub: "谁、在哪里、发生了什么、为什么重要",
    body: `
      <p class="lede">故事里有人物或动物,他们会遇到一些事情。</p>
      ${story}
      <p>这一章用五种方法来读同一个故事。</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "故事地图",
  },
  {
    kicker: "4.1 · 幼儿园", title: "谁和在哪里", sub: "人物和环境",
    body: `
      <p class="lede"><b>人物</b>就是故事讲的是谁。</p>
      <p>在 ${M.TITLE} 里,人物是 ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}。</p>
      <p><b>环境</b>就是故事发生的地点和时间。这里是 ${M.SETTING.where},在 ${M.SETTING.when}。</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "把故事演出来",
  },
  {
    kicker: "4.2 · 幼儿园和1年级", title: "开头、中间、结尾", sub: "把故事再讲一遍",
    body: `
      <p class="lede">要<b>复述</b>一个故事,就按顺序讲出发生了什么。</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>讲大事件,小事情可以不讲。</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "三张故事卡",
  },
  {
    kicker: "4.3 · 1年级和2年级", title: "人物的心情", sub: "事情一发生,心情就会变",
    body: `
      <p class="lede">人物和你一样,也有心情。</p>
      <p>风筝飞起来时,Pip 很开心;风筝被卡住时,她很难过。故事里写道:“She felt sad.”</p>
      <p>Bo 来帮忙,事情就变好了。到了结尾,Pip 又开心了。</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Pip 的心情",
  },
  {
    kicker: "4.4 · 2年级", title: "问题和解决办法", sub: "故事山",
    body: `
      <p class="lede">许多故事里都有一个<b>问题</b>。故事一步步爬向这个问题。</p>
      <p><b>问题:</b>${M.PROBLEM}</p>
      <p><b>解决办法:</b>${M.SOLUTION}</p>
      <p>开头引出故事,结尾把故事收好。</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "故事山",
  },
  {
    kicker: "4.5 · 2年级", title: "道理", sub: "故事告诉我们什么",
    body: `
      <p class="lede">许多故事都会讲一个<b>道理</b>。</p>
      <p>看看人物做了什么。Pip 需要帮助,Bo 帮了她,Pip 说了谢谢。</p>
      <p>所以这个道理是:<b>${M.LESSON}</b></p>
      <p><b>寓言</b>是讲道理的短故事,里面的人物常常是会说话的动物。</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "事件和道理",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "每个故事都有开头、中间和结尾。", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "主角 Pip。", facts: () => [['character', "老鼠 Pip"]] },
  setting1: { text: "故事发生的地点和时间。", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip 是主角。", facts: () => [['who', "一只老鼠"]] },
  bo1: { text: "Bo 是 Pip 的朋友。", facts: () => [['who', "一只鸟"]] },
  kite1: { text: "这个故事讲的就是风筝。", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "各个部分,按顺序排列。", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "我们正在复述的这一部分。", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "向上是开心,向下是难过。", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "Pip 从头到尾的心情。", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "Pip 现在的心情。", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "问题在最高处。", facts: () => [['top', "问题"]] },
  stops4: { text: "山上的四个站点。", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "Pip 正走过整个故事。", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "故事里发生的事。", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "故事告诉我们的道理。", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "这些事件让我们看到道理。", facts: () => [['events', `${M.EVENTS5.length}`]] },
};

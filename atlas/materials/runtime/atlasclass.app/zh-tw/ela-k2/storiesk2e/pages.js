// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "閱讀故事", sub: "誰、在哪裡、發生什麼事,以及為什麼重要",
    body: `
      <p class="lede">故事裡有人物或動物,他們會遇到一些事。</p>
      ${story}
      <p>這一章用五種方式來讀同一個故事。</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "故事地圖",
  },
  {
    kicker: "4.1 · 幼兒園", title: "是誰、在哪裡", sub: "角色和背景",
    body: `
      <p class="lede"><b>角色</b>就是故事裡說的是誰。</p>
      <p>在 ${M.TITLE} 裡,角色是 ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}。</p>
      <p><b>背景</b>就是故事發生的地點和時間。這裡是 ${M.SETTING.where},在 ${M.SETTING.when}。</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "把故事演出來",
  },
  {
    kicker: "4.2 · 幼兒園和 1 年級", title: "開頭、中間、結尾", sub: "再把故事說一遍",
    body: `
      <p class="lede">要<b>複述</b>一個故事,就照順序說出發生了什麼事。</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>說大事件,小事情可以不說。</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "三張故事卡",
  },
  {
    kicker: "4.3 · 1 年級和 2 年級", title: "角色的感覺", sub: "事情發生時,心情會改變",
    body: `
      <p class="lede">角色和你一樣,也有心情。</p>
      <p>Pip 的風箏飛起來時,她很開心。風箏被卡住時,她很難過。故事裡說:“She felt sad.”</p>
      <p>Bo 來幫忙後,事情變好了。最後,Pip 又開心了。</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Pip 的心情",
  },
  {
    kicker: "4.4 · 2 年級", title: "問題與解決辦法", sub: "故事山",
    body: `
      <p class="lede">很多故事裡都有一個<b>問題</b>。故事一路往上爬到這個問題。</p>
      <p><b>問題:</b>${M.PROBLEM}</p>
      <p><b>解決辦法:</b>${M.SOLUTION}</p>
      <p>開頭讓故事開始,結尾讓故事收尾。</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "故事山",
  },
  {
    kicker: "4.5 · 2 年級", title: "教訓", sub: "故事想教我們什麼",
    body: `
      <p class="lede">很多故事都想教我們一個<b>教訓</b>。</p>
      <p>看看角色做了什麼。Pip 需要幫忙。Bo 幫了她。Pip 說謝謝。</p>
      <p>所以教訓是:<b>${M.LESSON}</b></p>
      <p><b>寓言</b>是一種很短的故事,用來教一個教訓。裡面的角色常常是會說話的動物。</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "事件與教訓",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "每個故事都有開頭、中間和結尾。", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "Pip,主角。", facts: () => [['character', "小鼠 Pip"]] },
  setting1: { text: "故事發生的地點和時間。", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip 是主角。", facts: () => [['who', "一隻小鼠"]] },
  bo1: { text: "Bo 是 Pip 的朋友。", facts: () => [['who', "一隻鳥"]] },
  kite1: { text: "故事說的就是這只風箏。", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "各個部分,依照順序。", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "我們正在複述的部分。", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "往上是開心,往下是難過。", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "Pip 從頭到尾的心情。", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "Pip 現在的心情。", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "問題在最高處。", facts: () => [['top', "問題"]] },
  stops4: { text: "山上的四個停靠點。", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "Pip,走過整個故事。", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "故事裡發生的事。", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "故事想教我們的事。", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "事件顯示出教訓。", facts: () => [['events', `${M.EVENTS5.length}`]] },
};

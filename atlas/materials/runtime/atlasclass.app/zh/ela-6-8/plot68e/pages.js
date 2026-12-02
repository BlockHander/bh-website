// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "第1章", title: "情节、冲突和人物", sub: "故事是怎样构建的，又是什么在推动它",
    body: `
      <p class="lede">故事是一连串事件。有东西向一个人物施压，压力不断加大，总有什么要被逼得让步。</p>
      <p>这一章跟着一篇短篇小说“The Kite”往下读。12 岁的 Nadia 照着已故外公留下的图纸做了一只风筝，在镇上的节日活动中放飞它。图把她故事里的每个事件立在方格纸上，高度就是它带来的紧张程度。</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "“The Kite”的情节曲线",
  },
  {
    kicker: "1.1 · 6年级", title: "情节曲线", sub: "开端、发展、高潮、回落、结局",
    body: `
      <p class="lede">大多数故事都会经过 5 个阶段。合起来，就是<b>情节曲线</b>。</p>
      <p><b>开端</b>介绍人物和背景：${ev[0].what}。在<b>发展</b>中，一个个波折使紧张程度上升：${ev[1].what}，接着${ev[2].what}，再接着${ev[3].what}。</p>
      <p><b>高潮</b>是转折点，是紧张程度最高的时刻，主要冲突在这一刻见分晓：${ev[M.CLIMAX].what}。在<b>回落</b>中，故事处理高潮带来的后果：${ev[5].what}。<b>结局</b>把事情收住：${ev[6].what}。</p>
      <p>图中的高度是一种解读，不是测量。读者对某个时刻到底有多紧张可以有不同看法，但高潮就是结果被决定的地方。</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "5 个阶段，7 个事件",
  },
  {
    kicker: "1.2 · 6年级", title: "冲突", sub: "推动情节的较量",
    body: `
      <p class="lede"><b>冲突</b>是对立力量之间的较量。没有冲突，就什么也不会发生。</p>
      <p><b>外部</b>冲突让人物与外界的某样东西对立：另一个人（<b>人物对人物</b>）、自然的力量（<b>人物对自然</b>），或者一条法律、一种习俗、一个群体（<b>人物对社会</b>）。<b>内部</b>冲突是人物自己内心的较量（<b>人物对自我</b>）。</p>
      <p>Nadia 面对全部 4 种。${M.CONFLICTS.map(c => `在${c.kind}中，${c.what}。`).join(' ')}大多数故事有一个主要冲突，就是高潮所解决的那一个。在“The Kite”里，它是 Nadia 对风，也是 Nadia 对自己的怀疑。</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "4 种冲突",
  },
  {
    kicker: "1.3 · 7年级", title: "故事要素怎样相互作用", sub: "背景、人物和情节相互塑造",
    body: `
      <p class="lede">故事的各个部分不是各自独立的。背景可以引起事件，事件可以改变人物，人物的选择又会推动情节。</p>
      <p>在“The Kite”里，背景是${M.ELEMENTS.setting}。${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>要解释一种相互作用，就要点出两个要素和其中的变化：不要只说“故事发生在山坡上”，而要说“山坡上的风<i>引起</i>了那次俯冲，考验了 Nadia”。像<i>引起</i>、<i>迫使</i>、<i>导致</i>、<i>改变</i>这样的词，能表现出两者之间的联系。</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "背景、人物、情节",
  },
  {
    kicker: "1.4 · 6年级", title: "人物怎样变化", sub: "动态人物与静态人物，以及他们的动机",
    body: `
      <p class="lede"><b>动态</b>人物在故事中会发生重要的变化。<b>静态</b>人物则始终不变。</p>
      <p>一开始，Nadia 怀疑自己，也怀疑那只老式风筝。到了结尾，她相信自己的判断。这个变化出现在高潮：她照着外公的建议去做。她是动态人物。</p>
      <p>严格的节日评委 Ortiz 老师，结尾和开头一样严格。她是静态人物。静态人物并不是更弱的人物：她不变的标准，正是 Nadia 的胜利有分量的原因。</p>
      <p>要追踪一个变化，就把人物开头时说的、做的、想的，和结尾时的同样几方面比一比，再找出造成差别的那个事件。还要问问这个人物想要什么。Nadia 的<b>动机</b>是纪念外公，所以她才敢冒险照他的建议去做。</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "自信与严格，从开头到结尾",
  },
  {
    kicker: "1.5 · 8年级", title: "对话与事件", sub: "推动故事、揭示人物、或逼人做出选择的台词",
    body: `
      <p class="lede">好的对话是有作用的。一句台词可以<b>推动情节</b>、<b>揭示人物</b>，或者<b>引发决定</b>。</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `一句台词${r.role}：${r.why}。`).join(' ')}</p>
      <p>解释一句对话起了什么作用时，先引用它，再说它让什么发生了变化：风险、我们对某个人物的了解，或者这个人物接下来做什么。</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "一句台词的 3 种作用",
  },
];

export const PLATES = {
  board: { text: "故事的方格纸：每个事件落在哪里，有多紧张（一种解读）。", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "“The Kite”的各个事件，每个的高度就是它的紧张程度。", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "高潮：转折点，主要冲突在这里见分晓。", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "读者读到了故事的哪里。", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "开头" : ev[k].part]]; } },
  nadia: { text: "主人公 Nadia：每一个冲突都在向她施压。", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "她的对手 Theo：与另一个人的冲突。", facts: () => [['type', 'external']] },
  cs: { text: "她的怀疑：发生在她自己心里的冲突。", facts: () => [['type', 'internal']] },
  cn: { text: "风：与自然的冲突。", facts: () => [['type', 'external']] },
  cy: { text: "节日的规定和它背后的人群：与社会的冲突。", facts: () => [['type', 'external']] },
  elements: { text: "背景和情节，故事要素中的两个。", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "人物，被背景和情节塑造，又反过来塑造情节。", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "一个要素改变另一个要素。", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "从头到尾的故事，每个事件一站。", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "Nadia 的自信（一种解读）：高潮之前很低，之后很高。", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["开头 → 结尾", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "Ortiz 老师的严格：每一站都一样。", facts: () => [["开头 → 结尾", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "“The Kite”里的那次俯冲，几乎全用对话讲出来。", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "一句台词可以起的 3 种作用。", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["这一句", r.role]]; } },
};

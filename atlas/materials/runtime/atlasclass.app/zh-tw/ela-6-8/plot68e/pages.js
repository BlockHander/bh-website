// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "第 1 章", title: "情節、衝突與角色", sub: "故事如何建構,又是什麼在推動它",
    body: `
      <p class="lede">故事是一連串的事件。有東西對角色施加壓力,壓力越來越大,最後總有東西撐不住。</p>
      <p>這一章跟著一篇短篇故事 “The Kite” 走。十二歲的 Nadia 照著已故祖父留下的設計圖做了一支風箏,並在鎮上的慶典放飛。圖中把她故事裡的每個事件都立在方格紙上,高度就是它帶來的緊張程度。</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "“The Kite” 的情節弧線",
  },
  {
    kicker: "1.1 · 6 年級", title: "情節弧線", sub: "開端、上升動作、高潮、下降動作、結局",
    body: `
      <p class="lede">大多數故事會經過五個階段。它們合起來就是<b>情節弧線</b>。</p>
      <p><b>開端</b>介紹角色和場景:${ev[0].what}。在<b>上升動作</b>中,各種波折讓緊張感增加:${ev[1].what},接著${ev[2].what},再接著${ev[3].what}。</p>
      <p><b>高潮</b>是轉折點,也是緊張程度最高的時刻,主要衝突在此有了結果:${ev[M.CLIMAX].what}。在<b>下降動作</b>中,故事處理高潮所造成的後果:${ev[5].what}。<b>結局</b>把事情收尾:${ev[6].what}。</p>
      <p>圖中的高度是一種解讀,不是測量值。讀者對某個時刻究竟有多緊張,可能有不同看法,但高潮就是結果底定的地方。</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "五個階段,七個事件",
  },
  {
    kicker: "1.2 · 6 年級", title: "衝突", sub: "推動情節的角力",
    body: `
      <p class="lede"><b>衝突</b>是對立力量之間的角力。沒有衝突,什麼事都不會發生。</p>
      <p><b>外在</b>衝突讓角色對上外部的某樣東西:另一個人(<b>角色對角色</b>)、一種自然的力量(<b>角色對自然</b>),或是一條法律、習俗或一群人(<b>角色對社會</b>)。<b>內在</b>衝突則是角色自己心裡的掙扎(<b>角色對自我</b>)。</p>
      <p>Nadia 四種都遇到了。${M.CONFLICTS.map(c => `在${c.kind}中,${c.what}。`).join(' ')}大多數故事有一個主要衝突,也就是由高潮來解決的那一個。在 “The Kite” 裡,就是 Nadia 對抗風,也對抗她自己的懷疑。</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "四種衝突",
  },
  {
    kicker: "1.3 · 7 年級", title: "故事元素如何互相作用", sub: "場景、角色和情節互相塑造",
    body: `
      <p class="lede">故事的各個部分不是各自獨立的。場景可以引發事件,事件可以改變角色,角色的選擇又會帶動情節。</p>
      <p>在 “The Kite” 裡,場景是${M.ELEMENTS.setting}。${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>要解釋一種相互作用,要說出兩個元素和其中的改變:不只說「故事發生在山丘上」,而是說「山丘上的風<i>造成了</i>考驗 Nadia 的俯衝」。像<i>造成</i>、<i>迫使</i>、<i>導致</i>和<i>改變</i>這樣的詞,能顯示兩者的關聯。</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "場景、角色、情節",
  },
  {
    kicker: "1.4 · 6 年級", title: "角色如何改變", sub: "動態與靜態角色,以及他們的動機",
    body: `
      <p class="lede"><b>動態</b>角色在故事中會有重要的改變。<b>靜態</b>角色則始終不變。</p>
      <p>一開始,Nadia 懷疑自己,也懷疑那支老式風箏。到了結尾,她相信自己的判斷。這個改變發生在高潮,也就是她照著祖父的建議去做的時候。她是動態角色。</p>
      <p>嚴格的慶典評審 Mrs. Ortiz,到結尾和一開始一樣嚴格。她是靜態角色。靜態角色並不比較弱:她固定不變的標準,正是讓 Nadia 的勝利有意義的原因。</p>
      <p>要追蹤一個改變,就把角色一開始所說、所做、所想的,和結尾時的同樣這些事比一比,再找出造成差異的事件。也要問問這個角色想要什麼。Nadia 的<b>動機</b>是榮耀她的祖父,所以她才敢冒險照他的建議做。</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "信心與嚴格程度,從開始到結束",
  },
  {
    kicker: "1.5 · 8 年級", title: "對話與事件", sub: "推動故事、揭露角色或迫使做出選擇的句子",
    body: `
      <p class="lede">好的對話是有任務的。一句話可以<b>推動情節</b>、<b>揭露角色</b>,或<b>引發決定</b>。</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `一句話${r.role}:${r.why}。`).join(' ')}</p>
      <p>要說明一句對話的作用時,先引用那句話,再說明因為它而改變了什麼:賭注、我們對角色的了解,或是角色接下來做的事。</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "一句對話的三種任務",
  },
];

export const PLATES = {
  board: { text: "故事的方格紙:每個事件落在哪裡,有多緊張(一種解讀)。", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "“The Kite” 的各個事件,每個的高度就是它的緊張程度。", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "高潮:轉折點,主要衝突在此有了結果。", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "讀者讀到故事的哪裡。", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "開端" : ev[k].part]]; } },
  nadia: { text: "主角 Nadia:每一種衝突都壓在她身上。", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "她的對手 Theo:與另一個人的衝突。", facts: () => [['type', 'external']] },
  cs: { text: "她的懷疑:發生在她自己心裡的衝突。", facts: () => [['type', 'internal']] },
  cn: { text: "風:與自然的衝突。", facts: () => [['type', 'external']] },
  cy: { text: "慶典規則和規則背後的人群:與社會的衝突。", facts: () => [['type', 'external']] },
  elements: { text: "場景與情節,故事的其中兩個元素。", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "角色,被場景和情節塑造,又反過來塑造情節。", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "一個元素改變另一個元素。", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "故事從頭到尾,每個事件一站。", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "Nadia 的信心(一種解讀):高潮之前很低,之後很高。", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["開始 → 結束", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "Mrs. Ortiz 的嚴格程度:每一站都一樣。", facts: () => [["開始 → 結束", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "“The Kite” 裡的俯衝,幾乎完全用對話來講述。", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "一句對話可以做的三種任務。", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["這一句", r.role]]; } },
};

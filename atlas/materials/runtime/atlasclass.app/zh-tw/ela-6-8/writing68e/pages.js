// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "第 7 章", title: "說明文與敘事寫作", sub: "把事情解釋清楚,把故事說得精彩",
    body: `
      <p class="lede">說明文寫作解釋一個主題,讓讀者理解它。敘事文寫作講一個故事,讓讀者身歷其境。</p>
      <p>兩者都靠順序。說明文把事實分到各個段落;故事把事件排成先後順序,並決定哪些時刻值得多花筆墨。這張圖一開始,是把關於 ${M.TOPIC.toLowerCase()} 的事實分到一篇文章的各個段落。</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "把事實分到各個段落",
  },
  {
    kicker: "7.1 · 6 年級", title: "組織一篇說明文", sub: "引言、段落、結論",
    body: `
      <p class="lede">說明文介紹它的主題,把相關資訊分組成各個段落,最後以結論收尾。</p>
      <p>這個主題 ${M.TOPIC.toLowerCase()} 分成三個段落:${M.SECTIONS.join(', ')}。${M.SECTIONS.map((sct, i) => `在 ${sct} 之下:${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}。`).join(' ')}</p>
      <p>每個段落成為一個自然段,並有一個主題句告訴讀者它涵蓋什麼。較長的報告可以加標題幫忙。結論把各個段落收攏在一起:這些事實為什麼重要?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "三個段落",
  },
  {
    kicker: "7.2 · 7 年級", title: "發展主題", sub: "事實、定義、細節、例子、引述",
    body: `
      <p class="lede">要發展一個主題,需要各種不同種類的<b>相關</b>支持。</p>
      <table class="data"><tr><th>種類</th><th>關於海龜</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p>使用<b>精確的語言</b>:用 <i>hatchling</i>,而不是 “baby turtle thing”。把讀者可能不知道的字下定義。並保持正式文體:說明文是在解釋,不是在聊天。</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "五種支持",
  },
  {
    kicker: "7.3 · 6 年級", title: "依序講述一個故事", sub: "敘述者、角色、順序",
    body: `
      <p class="lede">敘事文一開始先鋪陳情境和敘述者,接著按清楚的順序進行各個事件。</p>
      <p>這個故事:${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}。</p>
      <p>敘述者是${M.NARRATOR}。每個事件都引向下一個:名牌把 Maya 帶到 Alder Lane;不存在的門牌號碼把她帶到一位鄰居那裡;鄰居又把她帶到 Birch Street。起因清楚的故事,讀起來就像有個方向。</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "五個事件,依序排列",
  },
  {
    kicker: "7.4 · 7 年級", title: "步調、對話與描寫", sub: "在重要的地方放慢",
    body: `
      <p class="lede"><b>步調</b>是故事進行的快慢。好作者會概述平常的事,並在重要的時刻放慢。</p>
      <p>尋找的過程幾句話就能講完。門口那一刻值得寫一整頁:${M.SLOW.join(', ')}。具體的<b>描寫</b>(看到的、聽到的、感受到的)和<b>對話</b>讓時間慢下來,讀者就能像 Maya 一樣感受那一刻。</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>對每一幕都問問:這是要快快帶過的時刻,還是要停下來細細體會的時刻?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "關鍵時刻,被拉長",
  },
  {
    kicker: "7.5 · 8 年級", title: "時間的轉換與結尾", sub: "帶著讀者移動的轉折語",
    body: `
      <p class="lede">當故事在時間或地點上跳轉時,<b>轉折語</b>會告訴讀者。往回跳就是<b>倒敘</b>。</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” 把讀者丟進過去;“Now” 又把他們帶回來。倒敘解釋了為什麼走失的狗對 Maya 這麼重要:她自己也曾失去一隻寵物。</p>
      <p>敘事文的<b>結論</b>會回顧發生的事。不只是 “and then I went home”,而是 Maya 明白了什麼:“I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "進入過去,再回來",
  },
];

export const PLATES = {
  topic: { text: "文章的主題。", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "段落:主題的每個部分各一個。", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "事實,每個都放進它的段落。", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "主題,位在它的支持中央。", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "五種支持。", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "現在正在加入的支持。", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "故事的事件,依序排列。", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "每個事件都引向下一個。", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "敘述者 Maya。", facts: () => [["觀點", M.NARRATOR]] },
  summarized: { text: "快速、用概述講完的事件。", facts: () => [] },
  moment: { text: "關鍵時刻,被放慢。", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "故事的現在。", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "過去:倒敘。", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "帶著讀者在不同時間之間移動的轉折語。", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "故事此刻在哪裡,一個時刻接一個時刻。", facts: s => [["目前在", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};

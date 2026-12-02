// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "說明文與敘事寫作", sub: "事實分組,故事依序排列",
    body: `
      <p class="lede">說明性寫作(Informative writing)讓讀者認識一個主題。敘事性寫作(Narrative writing)則是說一個故事。兩種都需要計畫。</p>
      <p>在寫一份關於 ${M.TOPIC.toLowerCase()} 的報告之前,先把你的事實分類。在圖裡,每個事實都掉進它的子主題的盒子裡:${M.GROUPS.join(', ')}。</p>
      <p>每個盒子會變成一個段落。光是這一步,就能把一堆筆記變成一份報告。</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "事實分到各個子主題",
  },
  {
    kicker: "6.1 · 3–5 年級", title: "引入主題並分組", sub: "一份報告的樣子",
    body: `
      <p class="lede">說明性的文章,一開始先<b>引入主題(introducing the topic)</b>,再把<b>相關的資訊分在一起(groups related information)</b>。</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>每一組有自己的段落,也常常有自己的<b>標題(heading)</b>。圖片、圖解和圖表也能幫忙說明。</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>這段開頭說出了主題,並預告了三個分組。</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "三個子主題,三個段落",
  },
  {
    kicker: "6.2 · 4–5 年級", title: "發展主題", sub: "事實、定義、例子和引用",
    body: `
      <p class="lede">一個段落,當你用不同種類的資訊來<b>發展(develop)</b>它的想法時,就會變得更有力。</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>把不同的種類混合使用。定義能幫讀者了解新單字;例子讓事實容易想像;專家的引用則增加分量。</p>
      <p>最後用一個<b>結語(concluding statement)</b>總結這個主題:“Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "一個逐步建立起來的主題",
  },
  {
    kicker: "6.3 · 4–5 年級", title: "精確的字詞", sub: "要用剛剛好的字,而不是差不多的字",
    body: `
      <p class="lede"><b>Precise</b>(精確)的字詞能準確說出你的意思。它們幫助讀者看見、聽見和理解。</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>說明性寫作也會用到<b>領域專用詞彙(domain-specific vocabulary)</b>,也就是這個主題的專門用語:${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}。每一個詞第一次用到時,都要解釋。</p>
      <p>在故事裡,有力的動詞和感官的詞也做同樣的事:不寫 “the dog went,” 而是寫 “the dog bolted.”</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "模糊的字,被換掉了",
  },
  {
    kicker: "6.4 · 3–5 年級", title: "寫一個故事", sub: "一個敘事者、角色和依序發生的事件",
    body: `
      <p class="lede"><b>Narrative</b>(敘事文)講述真實或想像的事件。一開始先交代<b>情境(situation)</b>:是誰、在哪裡、發生了什麼事。</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>早一點介紹敘事者和角色。接著讓事件依照合理的順序展開,讓每一個事件都帶出下一個。</p>
      <p>最好的故事,都圍繞著一個<b>問題(problem)</b>。這裡的問題,就是 Maya 對高台跳水的害怕。</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "一個故事,一個事件一個事件地走",
  },
  {
    kicker: "6.5 · 3–5 年級", title: "要展現,不要直接說", sub: "對話和描寫",
    body: `
      <p class="lede">不要直接告訴讀者角色的感受,而是用動作、對話和細節來<b>展現(show)</b>。</p>
      ${sample(M.TELL)}
      <p>那是直接說出來。下面這個是展現出來:</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>讀者會自己推想出 Maya 很緊張,並和她一起感受。<b>Dialogue</b>(對話,角色說的話)和 <b>description</b>(描寫,他們做了什麼,以及你可能看到、聽到或感覺到的事)負責展現。</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "在一個角色周圍展現細節",
  },
  {
    kicker: "6.6 · 3–5 年級", title: "轉折詞和結尾", sub: "在時間中前進,並好好收尾",
    body: `
      <p class="lede"><b>Transitions</b>(轉折詞)告訴讀者事情什麼時候發生,也幫助故事在地點和人物之間移動。</p>
      ${rows(["要展現的", 'transitions'], M.TRANSITIONS)}
      <p>在圖裡,Maya 的故事在一條線上,她爸爸的故事在另一條線上。<i>Meanwhile</i> 和 <i>at the same moment</i> 讓故事在兩條線之間跳轉。</p>
      <p>最後用一個<b>結尾(conclusion)</b>收束,它要從事件自然得出,並給人一種結束的感覺:</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "兩條事件線,由轉折詞連在一起",
  },
];

export const PLATES = {
  gbBoxes: { text: "每個子主題一個盒子:每個盒子都會變成一個段落。", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "事實,每一個都分到它的子主題裡。", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "這個段落要發展的主題。", facts: () => [['topic', "how octopuses hide"]] },
  dvPieces: { text: "每一種資訊,都為主題增添內容。", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "模糊的字:差不多對。", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "精確的字:剛剛好。", facts: () => M.PRECISE.map(p => [p[1], "而不是 " + p[0]]) },
  tlEvents: { text: "依序發生的事件。", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya 走過這個故事。", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "一個直接說出來的句子。", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "Maya,在梯子的頂端。", facts: () => [['feeling', "nervous(是展現出來的,不是直接說出來的)"]] },
  swShow: { text: "顯示她感覺的細節。", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "兩條同時發生的事件線。", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "馬雅", t.join(' → ')]) },
  trToken: { text: "故事現在進行到哪裡,以及把它帶到那裡的轉折詞。", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};

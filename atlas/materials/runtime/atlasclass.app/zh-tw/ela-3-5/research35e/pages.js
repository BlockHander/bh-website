// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第 8 章", title: "研究與報告", sub: "問題、筆記、資料來源和說話",
    body: `
      <p class="lede">研究(Research)就是找出一個真實問題的答案,再把你學到的分享出來。</p>
      ${ex(M.QUESTION)}
      <p>這張圖是研究循環。紅色的代幣是這個專題,一圈一圈地走:提問、尋找、做筆記、分享。答案常常會帶出新的問題,於是循環又重新開始。</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "研究循環",
  },
  {
    kicker: "8.1 · 3–5 年級", title: "一個簡短的研究專題", sub: "從問題到答案",
    body: `
      <p class="lede">一個簡短的研究專題,從一個你真心想知道答案的問題開始,等你能回答這個問題時就結束。</p>
      ${rows(['step', "你要做什麼"], M.CYCLE)}
      <p>好的研究問題不會太大(“What are birds?”),也不會太小(“What color is a hummingbird?”)。它需要好幾個事實才能回答。</p>
      <p>使用好幾個資料來源,這樣你就能檢查它們說的是否一致。</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "提問、尋找、做筆記、分享",
  },
  {
    kicker: "8.2 · 3–5 年級", title: "做筆記", sub: "蒐集事實,並把它們分類",
    body: `
      <p class="lede">筆記要簡短:只寫你需要的事實,用幾個字就好。邊做邊把它們分成幾組。</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>寫下每個事實是從哪裡來的。最後,把你的<b>資料來源(sources)</b>列出來:</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>檢查一個資料來源能不能相信。是誰做的?他們懂這個主題嗎?內容是不是最新的?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "從資料來源整理出的筆記,已分類",
  },
  {
    kicker: "8.3 · 4–5 年級", title: "改寫或引用", sub: "誠實地使用資料來源裡的想法",
    body: `
      <p class="lede">當你用到資料來源說的內容時,可以用自己的話寫出來,或是一字不差地引用。不管用哪一種,都要說出資料來源。</p>
      ${ex(M.SOURCE3.join(' '))}
      <p><b>Paraphrase</b>(改寫)保留事實,但換掉用字:<i>${M.PARA3.join(' ')}</i></p>
      <p><b>Quotation</b>(引用)使用一模一樣的字,放在引號裡:</p>
      ${ex(M.QUOTE3)}
      <p>把別人的字句抄下來,當成是自己寫的,叫做 <b>plagiarism</b>(抄襲)。這是一種作弊。</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "同一個事實,換成新的說法",
  },
  {
    kicker: "8.4 · 3–5 年級", title: "討論", sub: "在小組裡說話和傾聽",
    body: `
      <p class="lede">在一場好的討論裡,每個人都有機會發言,而且每個人都會接著別人說的話往下說。</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>句子開頭可以幫上忙:</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>最後,總結小組做了什麼決定,還有大家仍然好奇的事。</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "輪流說話",
  },
  {
    kicker: "8.5 · 3–5 年級", title: "報告", sub: "對一群人說話,並搭配視覺輔助",
    body: `
      <p class="lede">報告是分享你學到的東西。依照順序說,帶上事實和細節,並幫助聽眾看懂。</p>
      ${rows(["要做的事", 'how'], M.TIPS)}
      <p><b>Visual display</b>(視覺輔助),像是海報、圖表或短片,應該讓主要的想法更清楚,而不只是裝飾。在圖裡,講者講到哪一格,那一格就會亮起來。</p>
      <p>先大聲練習。幫自己計時。</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "一位講者、一張海報、一群聽眾",
  },
  {
    kicker: "8.6 · 3–5 年級", title: "聽力", sub: "聽出講者的理由和證據",
    body: `
      <p class="lede">好的聽者不只是聽見。他們會把講者說的話,分成<b>理由(reasons)</b>和支持理由的<b>證據(evidence)</b>。</p>
      ${rows(['heard', "它就是"], M.TALK.map(([k, t]) => [t, k]))}
      <p>然後針對你聽到的內容提出問題:“Where did you find that?” 或 “Can you give an example?”</p>
      <p>注意哪個理由後面沒有證據。那就是該發問的地方。</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "理由和證據,已分類",
  },
];

export const PLATES = {
  cyStations: { text: "一個研究專題的四個步驟。", facts: () => M.CYCLE },
  cyProject: { text: "這個專題,沿著循環走一圈。", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "事實是從哪裡來的。", facts: () => M.SOURCES },
  ntCards: { text: "每張卡片一個事實,已分成幾組。", facts: () => M.NOTES },
  paSource: { text: "資料來源的原話。", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "同一個事實,換成新的說法。只保留藍色的字。", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "討論小組。", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "發言代幣:誰拿著,誰就說話。", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "講者。", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "視覺輔助,一格一格看。", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "聽眾。", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "講者正在做一個簡短的報告。", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "聽者,正在整理聽到的內容。", facts: () => [["分成", "理由、證據"]] },
  lsPoints: { text: "講者說的話,已分類。", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};

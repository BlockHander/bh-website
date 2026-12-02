// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "寫作論證", sub: "一個主張、它的支持,以及另一方",
    body: `
      <p class="lede">在第 5 章,你檢驗了別人的論證。現在輪到你自己建立一個。</p>
      <p>論證文章提出一個<b>主張</b>,用<b>理由</b>和<b>證據</b>支持它,回應另一方,最後提醒讀者這個主張為什麼重要。這一章寫的是每個學生都有意見的問題:學校應該幾點開始上課?</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "一個主題,縮小成一個主張",
  },
  {
    kicker: "6.1 · 6 年級", title: "一個你能論證的主張", sub: "從主題到論點",
    body: `
      <p class="lede">一個有力的主張是<b>可論證的</b>(有人可能不同意)、<b>具體的</b>,而且附有<b>理由</b>。</p>
      <p>從一個主題開始,把它縮小:${M.FUNNEL.slice(0, 3).join(' → ')} → 一個主張:</p>
      ${q(M.CLAIM)}
      <p>有些句子看起來像主張,其實不是。${M.TESTS.map(t => `“${t.not}” ${t.why}。`).join(' ')}</p>
      <p>你的主張通常放在引言的結尾,前面先用一兩句話讓讀者看到這個問題為什麼重要。</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "縮小成一個主張",
  },
  {
    kicker: "6.2 · 6 年級", title: "主體段落", sub: "一個論點、證據和一段解釋",
    body: `
      <p class="lede">每個主體段落證明一個理由。一個可靠的模式是:提出一個<b>論點</b>,給出<b>證據</b>,再<b>解釋</b>證據如何證明這個論點。</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>解釋是作者最常跳過的部分,卻也最重要:證據不會自己說話。要說出它顯示了什麼,以及它如何連到你的主張。要註明資料來源(“The American Academy of Pediatrics recommended…”),讀者才能信任它們。</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "論點、證據、解釋",
  },
  {
    kicker: "6.3 · 7 年級", title: "反方主張與反駁", sub: "回應另一方",
    body: `
      <p class="lede"><b>反方主張</b>是另一方最有力的論點。<b>反駁</b>則是回應它。</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>點出另一方並不會削弱你的論證,反而會強化它。這表示你把問題想透了,也在讀者的疑慮變硬之前就回答了它。要公平地陳述反方主張,再說明你的主張為什麼依然成立。</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "一推,和一推回去",
  },
  {
    kicker: "6.4 · 6 年級", title: "轉折語（transitions）", sub: "連接各部分的詞語",
    body: `
      <p class="lede"><b>轉折詞</b>顯示一篇文章的每個部分如何連到下一個部分。</p>
      <table class="data"><tr><th>轉折詞</th><th>它表示</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>沒有它們,文章讀起來就像一串互不相干的想法。有了它們,讀者就總是知道論證要往哪裡走。要選出能說出真正關係的轉折詞:表示對比用 <i>however</i>,表示結果用 <i>as a result</i>,表示舉例用 <i>for example</i>。</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "六個部分,五個接點",
  },
  {
    kicker: "6.5 · 7 年級", title: "正式文體與結論", sub: "聽起來像值得認真看待的人",
    body: `
      <p class="lede">論證使用<b>正式文體</b>:沒有俚語、用字精確、語氣平穩,也不說 “you know what I mean”。</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p><b>結論</b>是從論證自然得出的。用新的話重述主張,總結各個理由,並讓讀者記住它為什麼重要:“A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "從隨意到正式",
  },
];

export const PLATES = {
  topics: { text: "主題,一步一步縮小。", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "主張:可論證、具體,附有理由。", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "作者的想法,一邊落下一邊縮小。", facts: s => [['step', `4 個中的 ${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} 個`]] },
  paragraph: { text: "分成三部分的主體段落。", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "現在正在寫的部分。", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "解釋把證據連回論點。", facts: () => [] },
  own: { text: "你的主張,堅守陣地。", facts: () => [] },
  counterclaim: { text: "反方主張:另一方最有力的論點。", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "反駁:你對反方主張的回應。", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "論證文章的各個部分,依序排列。", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "把每個部分連到下一個部分的轉折詞。", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "同一個想法,從隨意到正式。", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "你的句子,往正式文體攀升。", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};

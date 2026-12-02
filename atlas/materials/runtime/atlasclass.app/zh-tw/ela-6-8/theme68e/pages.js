// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "第2章", title: "主題與敘事觀點", sub: "一個故事的意義,以及是誰在講述",
    body: `
      <p class="lede">故事談的不只是發生了什麼事。事件底下有一個<b>主題</b>,而每個故事都從某個<b>觀點</b>來講述。</p>
      <p>這一章讀一篇很短的故事 “The Seed Jars”:</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "細節升起,聚成主題",
  },
  {
    kicker: "2.1 · 6 年級", title: "主題與題材", sub: "一個詞,或一則訊息",
    body: `
      <p class="lede"><b>題材</b>是故事在談什麼,用一兩個詞說出來。<b>主題</b>則是故事對這個題材說了什麼,要用一個完整的句子表達。</p>
      <p>“The Seed Jars” 的題材是${M.TOPIC}。它的主題是關於慷慨的一句陳述:「${M.THEME}」</p>
      <p>故事很少直接說出主題。你要從細節推論,特別是從什麼改變了、衝突如何結束來推論。在這裡,${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}。像 “${M.DETAILS.find(d => !d.theme).text}” 這樣的細節留在主題之下,正是重點:不是每個細節都承載主題。</p>
      <p>主題不是單一的一個詞(“generosity”),也不是情節的摘要(“a man lends seeds”)。測試一下:它能套用到這個故事以外的生活嗎?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "四個細節承載主題",
  },
  {
    kicker: "2.2 · 7 年級", title: "主題如何發展", sub: "開頭、中間和結尾各自增添一些",
    body: `
      <p class="lede">主題是在一篇文本的整個過程中逐步建立的。每個部分各有它的任務。</p>
      <p>${M.DEVELOP.map(d => `<b>${d.part}</b> ${d.adds}。`).join(' ')}</p>
      <p>要分析主題如何發展,就看故事從哪裡開始、什麼考驗了角色,以及衝突如何解決。結尾常常會證實或推翻開頭:那些嘲笑他的鄰居,正是帶來種子的人。</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "主題,一部分一部分來看",
  },
  {
    kicker: "2.3 · 6 年級", title: "客觀的摘要", sub: "關鍵事件,依序排列,不帶意見",
    body: `
      <p class="lede"><b>摘要</b>是用你自己的話,依序簡短重述主要事件。<b>客觀</b>的摘要不放入你的意見。</p>
      <p>圖中每個陳述都被分類。關鍵事件放進去:${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}。意見(“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”)和次要細節(“${M.SORT.find(d => d.why === 'a minor detail').text}”)則被刪掉。</p>
      <p>判斷意見的測試:有人能合理地不同意它嗎?判斷次要細節的測試:沒有它,故事還說得通嗎?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "整理一份摘要",
  },
  {
    kicker: "2.4 · 6 年級", title: "觀點", sub: "是誰在講故事,他知道多少",
    body: `
      <p class="lede"><b>觀點</b>是故事被講述時所站的位置。</p>
      <p>在<b>第一人稱</b>中,由一個角色用「我」來講故事:${M.SAMPLES.first}我們只知道那個角色知道和想到的事。</p>
      <p>在<b>第三人稱限知</b>中,故事外的敘述者用「他」、「她」和「他們」,但只跟著一個角色的想法:${M.SAMPLES.limited}</p>
      <p>在<b>第三人稱全知</b>中,敘述者知道每個角色的想法,甚至知道未來:${M.SAMPLES.omni}</p>
      <p>觀點決定讀者能知道什麼。第一人稱的敘述者可能誤會別人,因為我們只能從外面看他們。</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "三種觀點",
  },
  {
    kicker: "2.5 · 8 年級", title: "戲劇反諷", sub: "讀者比角色知道得更多的時候",
    body: `
      <p class="lede"><b>戲劇反諷</b>是角色所知道的和讀者所知道的之間的落差。</p>
      <p>想像把 “The Seed Jars” 換一種方式來講:到了秋天,讀者被告知${M.IRONY.secret},而${M.IRONY.thinks}。他擔憂的每一幕現在讀起來都不一樣了,因為我們知道他不知道的事。</p>
      <p>這種落差可以製造<b>懸疑</b>(他來得及發現嗎?)或<b>幽默</b>(一個角色很有把握地弄錯了)。看到它時,問問:作者讓讀者知道這個秘密,得到了什麼?</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "隔著牆看",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars”,一行一行來看。細節就是從這裡來的。", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "主題:故事對它的題材說了什麼,以一個句子表示。", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "來自故事的細節。四個承載主題;一個沒有。", facts: () => [["承載它", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "故事的開頭、中間和結尾。", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "每個部分之後,主題被建立到多完整(一種解讀)。", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "摘要:只有關鍵事件,依序排列。", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "客觀的摘要會省略的東西。", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "關於故事的陳述,一句一句分類。", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["這一個", d.text], ['is', d.why]]; } },
  cast: { text: "故事裡的角色。", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "敘述者:講述故事的聲音。", facts: s => [["觀點", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "敘述者能看到的:講述時能進入的心思。", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["進入過的心思", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "擋在角色和真相之間的東西。", facts: () => [] },
  secret: { text: "讀者知道而角色不知道的事。", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "Mr. Abara,在牆的這一邊。", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "讀者,能看到牆的另一邊。", facts: () => [] },
};

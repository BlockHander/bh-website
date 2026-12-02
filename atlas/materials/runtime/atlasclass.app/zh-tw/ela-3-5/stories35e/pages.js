// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper,” a fable by Aesop, retold for Atlas");

export const PAGES = [
  {
    kicker: "第2章", title: "閱讀故事", sub: "角色、情節、主旨和觀點",
    body: `
      <p class="lede">一個故事有角色、一個問題,和一連串累積到轉折點的事件。在這一切底下,有一個關於人生的訊息:主旨(theme)。</p>
      ${FABLE}
      <p>這張圖是這個故事的<b>情節(plot)</b>,畫成一座山。每個方塊是一個部分,方塊越高,代表故事在那裡越緊張。</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "一座故事山",
  },
  {
    kicker: "2.1 · 3–5 年級", title: "角色", sub: "他們做的事和說的話,顯示他們是什麼樣的人",
    body: `
      <p class="lede">角色的<b>特質(traits)</b>是他們內在的樣子:勇敢、自私、好奇。作者很少直接告訴你,而是讓你自己看出來。</p>
      <p>看三種證據:角色<b>做</b>了什麼,<b>說</b>了什麼,還有<b>想到或感覺到</b>什麼。</p>
      ${rows(['evidence', "來自故事"], M.TRAIT.evidence)}
      <p>這三種都指向同一個方向:Ant 是 <b>${M.TRAIT.trait}</b>。Grasshopper ${M.OTHER.evidence[0]},還問:${M.OTHER.evidence[1]} 他是 <b>${M.OTHER.trait}</b>。</p>
      <p>接著問問<b>為什麼</b>角色會這樣做(他們的動機),以及他們的行動怎麼推動故事往前走。Grasshopper 選擇整個夏天都在唱歌,才讓他到了冬天挨餓。</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "用證據建立一個角色",
  },
  {
    kicker: "2.2 · 3–5 年級", title: "情節", sub: "事件如何一步步堆起來",
    body: `
      <p class="lede"><b>Plot</b>(情節)是故事裡一連串的事件。每個事件都會帶出下一個。</p>
      ${rows(['part', "在這則寓言裡"], M.PLOT.map(([a, b]) => [a, b]))}
      <p><b>Climax</b>(高潮)是轉折點,也是最緊張的時刻。這裡就是冬天,Grasshopper 沒有東西可吃的時候。高潮之後,故事慢慢緩下來,來到 <b>resolution</b>(結局),問題在這裡得到解決。</p>
      <p>比較長的故事會分成<b>章節(chapters)</b>。每一章都接在前面幾章之後,就像每個方塊都疊在上一個方塊上。</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "情節,一個部分一個部分來看",
  },
  {
    kicker: "2.3 · 3–5 年級", title: "主旨和摘要", sub: "事件底下的道理",
    body: `
      <p class="lede"><b>Theme</b>(主旨)是一個故事所傳達的、關於人生的訊息。<b>Topic</b>(主題內容)只是故事在講什麼。</p>
      <p>這裡的主題內容是 ${M.TOPIC}。主旨則是一個完整的句子:<b>${M.THEME}</b></p>
      <p>要找出主旨,先看重要的細節,再問問它們加起來是什麼道理。在圖裡,三個細節像柱子一樣撐起主旨:</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p><b>Summary</b>(摘要)用幾個句子,依照順序,用你自己的話,說出最重要的事件,而且不加入你的意見:</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "由細節撐起的主旨",
  },
  {
    kicker: "2.4 · 3–5 年級", title: "觀點", sub: "是誰在說這個故事",
    body: `
      <p class="lede"><b>Narrator</b>(敘事者)是講述故事的聲音。敘事者的<b>觀點(point of view)</b>會影響你學到什麼。</p>
      <ul class="rules">
        <li><b>First person</b>(第一人稱):敘事者是故事裡的一個角色,會說 <i>I</i> 和 <i>me</i>。你只知道那個角色知道和感覺到的事。</li>
        <li><b>Third person</b>(第三人稱):敘事者在故事外面,會說 <i>he</i>、<i>she</i> 和 <i>they</i>。敘事者可以呈現很多角色。</li>
      </ul>
      ${story([M.THIRD], "第三人稱")}
      ${story([M.FIRST], "同一個時刻,改用第一人稱,由 Grasshopper 來說(為 Atlas 而寫)")}
      <p>由 Grasshopper 來說,會讓他的選擇聽起來很合理。所以讀者必須問:這是誰的看法?你自己的觀點,可能和敘事者或角色的觀點不一樣。</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "敘事者先在外面,再到裡面",
  },
  {
    kicker: "2.5 · 3–5 年級", title: "推論和證據", sub: "讀出字裡行間的意思",
    body: `
      <p class="lede"><b>Inference</b>(推論)是一個聰明的猜測。你用文章裡的線索,加上你已經知道的事,來做出推論。</p>
      ${story([M.INFER.text], "為 Atlas 編寫")}
      <p>文章從來沒有說狗走丟了。但是線索(${M.INFER.clues.join(', ')})加上你知道的事(${M.INFER.know})合起來就能看出:<b>${M.INFER.then}</b></p>
      <p>回答關於故事的問題時,要有根據。用引號<b>引用(quote)</b>原文一模一樣的字,或是指出那個細節,並解釋它怎麼支持你的答案。</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "線索加上你知道的事",
  },
  {
    kicker: "2.6 · 3–5 年級", title: "比較故事", sub: "相同和不同",
    body: `
      <p class="lede">兩個很不一樣的故事,可以有相同的主旨。把它們拿來比較,就能看出每個故事用自己的方式做了什麼。</p>
      ${story(M.SNOW, "“The Snow Day Plan,” written for Atlas")}
      <p>這張圖用文氏圖把兩個故事分開來。重疊的部分放的是兩個故事共有的東西。</p>
      ${rows(['', "這則寓言", "The Snow Day Plan"], [['characters', "Ant and Grasshopper", "Ava and Max"], ['setting', "a field, summer to winter", "a house, one stormy night"], ["故事的種類", "fable(會說話的動物)", "realistic fiction(寫實小說)"], ['theme', M.THEME, M.THEME]])}
      <p>比較故事時,可以比較它們的角色、場景、情節和主旨。來自許多文化的寓言、神話和民間故事,常常教我們相同的道理。</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "兩個故事,同一個主旨",
  },
];

export const PLATES = {
  mtEvents: { text: "每個方塊是情節的一個部分;方塊的高度代表故事在那裡有多緊張。", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "轉折點:最高的那個方塊。", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "讀者依照順序走過這些事件。", facts: s => [["目前在", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "故事裡顯示出 Ant 特質的那幾行。", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["顯示於", "行動和話語"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["顯示於", M.OTHER.evidence[0]]] },
  chEvidence: { text: "每一項證據,都把這個特質的一部分帶給這個角色。", facts: () => [['kinds', "做了、說了、想了或感覺到了"]] },
  thDetails: { text: "這個故事的重要細節。", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "這些細節加起來的道理。", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "故事的世界和它的角色。", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "講述故事的聲音。", facts: s => [["觀點", M.pov4(s.c) > 0.5 ? "第一人稱(I)" : "第三人稱(he, she)"]] },
  inClues: { text: "文章告訴你的事。", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "你從生活中已經知道的事。", facts: () => [["我知道", M.INFER.know]] },
  inInference: { text: "線索加上你知道的事。", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "這則寓言。", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "這個寫實的故事。", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "兩個故事共有的東西。", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};

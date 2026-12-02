// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "第 4 章", title: "閱讀說明性文章", sub: "中心思想、證據與結構",
    body: `
      <p class="lede">說明文會解釋世界如何運作。要讀得好,就要找出主要觀點、支持它的事實,以及作者安排這些內容的方式。</p>
      <p>這一章讀一篇短文「${M.TITLE}」:</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · 6 年級", title: "中心思想與支持細節", sub: "文章主要在談什麼",
    body: `
      <p class="lede"><b>中心思想</b>(或主旨)是一篇文章最重要的一點。<b>支持細節</b>是發展這個想法的事實、例子和說明。</p>
      <p>這篇文章的中心思想:「${M.CENTRAL}」後面每一段都支持它:${M.DETAILS.map(d => d.text).join('; ')}。</p>
      <p>要找中心思想,就問每一段有什麼共同點。第一段常常會指向它(“She has told them where to go with a dance”)。接著檢查:每個細節都有助於說明它嗎?如果某個細節沒有幫助,它就不屬於中心思想。</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "四個支柱撐起一個中心思想",
  },
  {
    kicker: "4.2 · 7 年級", title: "引用文本證據", sub: "最有力的支持,附上引文",
    body: `
      <p class="lede">對一篇文章提出主張,需要<b>證據</b>:文章中能證明主張為真的文字。有些證據比其他證據更有力。</p>
      <p>主張:「${M.CLAIM}」圖中依序試了三個句子。</p>
      <p>「${S(M.EVIDENCE[0].s)}」是<b>最有力</b>的:${M.EVIDENCE[0].why}。「${S(M.EVIDENCE[1].s)}」提供<b>一些</b>支持:${M.EVIDENCE[1].why}。「${S(M.EVIDENCE[2].s)}」<b>離題</b>了:${M.EVIDENCE[2].why}。</p>
      <p>引用證據時,要用引號標出原文的確切文字,並說明它如何支持你的主張。一條證據不夠時,就多用幾條。</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "三個句子,一項主張",
  },
  {
    kicker: "4.3 · 6 年級", title: "文章結構", sub: "作者如何組織資訊",
    body: `
      <p class="lede"><b>文本結構</b>是作者用來組織想法的模式。常見的有五種。</p>
      <table class="data"><tr><th>結構</th><th>信號詞</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>「${M.TITLE}」主要是<b>描述</b>結構:它描述這支舞和每個部分的意思。其中第二段用了<b>順序</b>結構(“Then she circles back”)。作者常常混用結構;請指出組織最多內容的那一種。</p>
      <p>認識結構能幫你做筆記:順序可以寫成編號清單,比較可以畫成兩欄表格。</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "五種結構",
  },
  {
    kicker: "4.4 · 8 年級", title: "一個段落如何建立一個想法", sub: "每個句子都有任務",
    body: `
      <p class="lede">在結構良好的段落裡,每個句子都在發展同一個關鍵想法。</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role}:「${t}」,${M.ROLES[i].does}。`).join(' ')}</p>
      <p>分析段落時,要說出每個句子增添了什麼:它是在提出想法、定義詞語、舉例,還是解釋原因?拿掉一句,看看段落少了什麼。</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "三個句子,層層堆疊",
  },
  {
    kicker: "4.5 · 6 年級", title: "文字與圖像合在一起讀", sub: "圖表能說出文字說不出的事",
    body: `
      <p class="lede">說明文常加入<b>文本特徵</b>:標題、照片、圖說、地圖和圖表。每一種都提供單靠文字沒有的資訊。</p>
      <p>這張圖是這篇文章的圖表。左邊是蜂巢:蜜蜂搖擺跑的方向,偏離正上方向右 ${M.ANGLE}°。右邊是從上往下看的地面:花叢位在太陽右邊 ${M.ANGLE}°。文字說這兩個角度相同;圖表讓你親眼看見。</p>
      <p>要運用圖像,就要和文字一起讀:每個部分代表什麼?它在解釋哪一句話?這裡的圖表說明的是這一句:「${S(8)}」</p>
      <p>文章最後介紹了解出這個謎的科學家卡爾·馮·弗里施,他在 ${M.NOBEL.prize} 年與 ${M.NOBEL.with.join(' and ')} 共同獲得 ${M.NOBEL.year} 年諾貝爾獎。</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "舞蹈圖解",
  },
];

export const PLATES = {
  comb: { text: "蜂巢:黑暗蜂箱裡直立的一面牆。在牆上,正上方代表太陽。", facts: () => [] },
  waggle: { text: "搖擺跑:它偏離正上方的角度,就是飛行方向偏離太陽的角度。", facts: () => [['angle', `正上方右偏 ${M.ANGLE}°`]] },
  bee: { text: "跳舞的蜜蜂在直線段上抖動身體,再繞回來。", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "搖擺跑" : `回程圈,${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "外面,從上往下看:蜂巢、太陽的方向和花叢。", facts: () => [['flowers', `太陽右邊 ${M.ANGLE}°`]] },
  flight: { text: "這支舞所描述的飛行路線。", facts: () => [['direction', `太陽右邊 ${M.ANGLE}°`], ['distance', "由搖擺跑的長度表示"]] },
  pillars: { text: "支持細節,後面每一段各取一個。", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "整篇文章的中心思想。", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "這篇文章,每個句子一根長條。", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "一項需要證據的文章主張。", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "作為證據的句子,從最有力排到離題。", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["這一個", e.strength]]; } },
  shapes: { text: "五種文本結構,各畫成它各部分的形狀。", facts: () => [] },
  pointer: { text: "正在顯示的結構。", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["信號詞", st.signal]]; } },
  paragraph: { text: "第三段,它的句子依序堆疊起來。", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "主題句:這一段所發展的想法。", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};

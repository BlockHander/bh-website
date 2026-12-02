// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "閱讀說明性文章", sub: "主旨、結構、證據與敘述",
    body: `
      <p class="lede">資訊性文章教我們關於真實世界的事實:文章、課本、網站、操作指南。</p>
      ${text(M.BEES.join(' '), "「The Busy Hive」,為 Atlas 寫的")}
      <p>每篇好文章都圍繞著一個<b>主旨</b>,由<b>重點細節</b>撐起來,就像桌面靠桌腿撐著。這就是這張圖。</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "一個主旨,和撐著它的重點細節",
  },
  {
    kicker: "4.1 · 3–5 年級", title: "主旨與重點細節", sub: "它主要在講什麼",
    body: `
      <p class="lede"><b>主旨</b>是一篇文章對它的主題所提出的最重要的一點。<b>重點細節</b>支持它。</p>
      <p>「The Busy Hive」的主題是蜜蜂。主旨是:<b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>不是每個細節都是重點。“${M.BEES[4]}”很有趣,但把它拿掉,主旨仍然成立。在圖裡,它會飄走。</p>
      <p>要找出主旨,可以問:大部分的句子告訴我這個主題的什麼?看看標題、第一句和最後一句。</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "重點細節撐起主旨",
  },
  {
    kicker: "4.2 · 3–4 年級", title: "文章特徵", sub: "文字之外的幫助",
    body: `
      <p class="lede"><b>文章特徵</b>是頁面上幫助你找到並理解資訊的部分。</p>
      ${rows(['feature', "作用"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>閱讀之前,先看過這些特徵,了解文章會談到什麼。閱讀之後,用它們快速找出一項事實。</p>
      <p>圖片、圖解、地圖和圖表提供的資訊是文字沒有的。要像讀句子一樣仔細地讀它們。</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "一個頁面的各項特徵",
  },
  {
    kicker: "4.3 · 4–5 年級", title: "文章結構", sub: "一篇文章怎麼組織",
    body: `
      <p class="lede">作者用一些樣式來組織資訊,這些樣式叫做<b>文章結構</b>。<b>信號詞</b>會洩漏每一種結構。</p>
      ${rows(['structure', "它顯示", "信號詞"], M.STRUCT)}
      <p>「The Busy Hive」是描述結構:它說明關於一個主題的事實。食譜是順序結構。一篇談河流為什麼氾濫的文章,是因果結構。</p>
      <p>知道結構,能幫你做筆記。順序適合用編號清單;比較適合用文氏圖。</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "五種組織的方式",
  },
  {
    kicker: "4.4 · 3–5 年級", title: "因與果", sub: "說明怎麼發生與為什麼發生",
    body: `
      <p class="lede"><b>原因</b>是某件事為什麼發生。<b>結果</b>是發生了什麼。常常每個結果又成為下一個結果的原因。</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "「Where Rain Comes From」,為 Atlas 寫的")}
      <p>這張圖像推骨牌一樣把每個步驟推倒:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>當你解釋一個科學過程或歷史上的一段時期時,用 <i>because</i>、<i>so</i> 和 <i>as a result</i> 這些字,來表示是什麼造成了什麼。</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "每個結果造成下一個",
  },
  {
    kicker: "4.5 · 3–5 年級", title: "理由與證據", sub: "作者怎麼支持一個論點",
    body: `
      <p class="lede">作者提出<b>論點</b>,並用<b>理由</b>來支持。好的理由建立在<b>證據</b>上:事實、數字、例子。</p>
      <p>論點:<b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>沒有提供</i>"]))}
      <p>第三個理由沒有證據,所以很弱。在圖裡,它的柱子搖晃著。</p>
      <p>閱讀時要問:作者給了哪些理由?每個理由背後有什麼證據?沒有事實撐著的理由,只是意見。</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "一個論點,以及理由和證據",
  },
  {
    kicker: "4.6 · 4–5 年級", title: "第一手與第二手的敘述", sub: "誰當時在場",
    body: `
      <p class="lede"><b>第一手敘述</b>是由當時在場的人寫的。<b>第二手敘述</b>是由事後才得知這件事的人寫的。</p>
      ${text(M.FIRST, "第一手:一篇日記,為 Atlas 寫的")}
      ${text(M.SECOND, "第二手:一篇新聞報導,為 Atlas 寫的")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "感受和感官", "事實、數字、日期"], ['from', "身歷其境的記憶", "紀錄、訪談、研究"]])}
      <p>兩篇都讀,才能看到全貌。只有那個女孩能告訴你當時的感受;只有記者能告訴你花了多少錢。把兩篇文章放在一起,能讓你以更多的知識來寫或談論一個主題。</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "一個當時在場,一個不在場",
  },
];

export const PLATES = {
  mnIdea: { text: "主旨:整篇文章主要在講什麼。", facts: () => [["主旨", M.MAIN]] },
  mnDetails: { text: "撐起主旨的重點細節。", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "很有趣,但沒有它,主旨仍然成立。", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "一篇文章的一頁:每一行就是它的文字。", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "這一頁的各項特色,一次亮起一個。", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "五種結構,各有一個形狀:描述、順序、比較與對照、因果、問題與解決。", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["信號詞", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "每塊骨牌是一個步驟;每一塊倒下,都會推倒下一塊。", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "作者的重點。", facts: () => [['point', M.POINT]] },
  spReasons: { text: "支持這個重點的理由。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "理由底下的事實。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "沒有證據"]) },
  acEvent: { text: "發生了什麼事:橋開通了。", facts: () => [['event', "Riverside Bridge 開通了"]] },
  acFirst: { text: "目擊者:她當時在場。", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "記者:事後才知道這件事。", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "第 5 章", title: "評估論證", sub: "這個主張有好好支持嗎?",
    body: `
      <p class="lede"><b>Argument</b>(論證)想說服你相信一個主張是真的。在你接受它之前,先檢驗它建得好不好。</p>
      <p>這一章要衡量一個論證,它來自一位學生寫給學校董事會的信:“${M.CLAIM}” 圖把它像蓋房子一樣建起來:主張在最上面,理由撐著它,證據在最下面。</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "一個建構起來的論證",
  },
  {
    kicker: "5.1 · 6 年級", title: "主張、理由和證據", sub: "論證的三個部分",
    body: `
      <p class="lede"><b>Claim</b>(主張)是作者想要你相信的事。<b>Reasons</b>(理由)說明它為什麼是真的。<b>Evidence</b>(證據,包括事實、數字、例子和專家的說法)顯示每個理由是真的。</p>
      <p>這封信給了三個理由。“${r1.reason}”:它的證據是 ${r1.evidence}。“${r2.reason}”:${r2.evidence}。</p>
      <p>第三個理由 “${r3.reason},” 完全沒有證據,而且也不是對每個人都成立。在圖裡,它底下什麼都沒有,所以歪向一邊。分析一個論證時,要檢查每個理由有沒有證據;沒有證據的理由,撐不住主張。</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "一個底下什麼都沒有的理由",
  },
  {
    kicker: "5.2 · 8 年級", title: "相關且充分的證據", sub: "它切題嗎?夠多嗎?",
    body: `
      <p class="lede">好的證據是<b>相關的(relevant)</b>:它談的就是它所支持的理由。它也是<b>充分的(sufficient)</b>:數量足夠,能說服人。</p>
      <p>對於理由 “${r1.reason},” 這裡提供了三項證據。${M.OFFERED.map(o => `“${o.text}” ${o.relevant ? 'relevant' : 'irrelevant'}。`).join(' ')}</p>
      <p>一個相關的事實有幫助;如果有兩個、而且來自不同種類的來源(專家的研究結果和當地的調查),論證就強得多。不相關的證據,不管有多真實,都幫不上忙:在圖裡,它會掉下去。閱讀論證時要留意這一點,因為它會讓論證看起來比實際上更長、更強。</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "切題的證據留下,不切題的證據掉落",
  },
  {
    kicker: "5.3 · 6 年級", title: "事實和意見", sub: "能查證的,和可以爭論的",
    body: `
      <p class="lede"><b>Fact</b>(事實)可以查證,也可以證明是真或假。<b>Opinion</b>(意見)是一種信念或判斷,人們可以不同意。</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "是事實" : "是意見"}.`).join(' ')}</p>
      <p>意見用的字會洩露它:<i>best, worst, should, amazing</i>。論證兩者都需要:主張通常是意見,而證據應該是事實。如果一個論證的「證據」只是更多的意見,那它就很薄弱。</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "把事實和意見分開",
  },
  {
    kicker: "5.4 · 7 年級", title: "觀點和偏見", sub: "作者漏掉了什麼",
    body: `
      <p class="lede">每個論證都有一個<b>觀點(point of view)</b>。如果它不公平地只呈現一方,就是有<b>偏見(biased)</b>:漏掉另一方,或是使用帶有強烈情緒的字。</p>
      <p>支持晚一點上課的理由:${M.FOR.join('; ')}。反對的理由:${M.AGAINST.join('; ')}。公平的作者會兩邊都衡量,仍然為其中一方辯護。有偏見的作者則把另一方漏掉,天平就傾斜了。</p>
      <p><b>Loaded language</b>(帶有情緒的語言)是因為字帶有強烈感受而被挑選出來的字:${M.LOADED.map(w => `用“${w.loaded}”代替“${w.plain}”`).join(', ')}。問問自己,作者的目的是什麼,漏掉了什麼,用的字公不公平。</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "一個傾斜的天平",
  },
  {
    kicker: "5.5 · 8 年級", title: "謬誤", sub: "看起來像支持、其實不是的推理",
    body: `
      <p class="lede"><b>Fallacy</b>(謬誤)是推理上的錯誤。它聽起來可能很有說服力,但並不能證明主張。</p>
      <table class="data"><tr><th>謬誤</th><th>例子</th><th>缺陷</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>每一個看起來都像主張底下的一根柱子,但沒有一根撐得住重量。發現一個謬誤時,說出它的名稱,並解釋它的缺陷。</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "五根撐不住的柱子",
  },
];

export const PLATES = {
  evidence: { text: "證據:每個理由底下的事實。", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "理由:主張為什麼是真的。其中一個底下沒有證據。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "沒有證據"]) },
  claim: { text: "主張:這封信想要董事會相信的事。", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "一個等待支持的理由。", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "為這個理由提出的證據,一次一項。", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["這一項", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "事實:可以查證的陳述。", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "意見:人們可以不同意的判斷。", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "來自關於上課時間的信的陳述。", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["這一個", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "天平的支點。", facts: () => [] },
  beam: { text: "橫樑:兩邊都衡量時,是水平的。", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "作者保留的那一邊。", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "有偏見的作者漏掉的那一邊。", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "主張,靠在看起來像支持的東西上。", facts: () => [] },
  fallacies: { text: "五種常見的謬誤。", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "正在檢驗的謬誤:它撐不住了。", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};

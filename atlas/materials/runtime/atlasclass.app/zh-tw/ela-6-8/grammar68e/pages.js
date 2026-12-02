// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "第 8 章", title: "文法與句子", sub: "句子是怎麼建成的",
    body: `
      <p class="lede">文法是一套把字詞變成句子的規律。知道這些規律,你就能有意識地建出句子,而不是碰運氣。</p>
      <p>這一章把句子拆開來看:拆成子句、拆成句型、拆成句中字詞所做的工作。圖從一個句子開始:</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "一個句子,兩個子句",
  },
  {
    kicker: "8.1 · 7 年級", title: "片語和子句", sub: "有主詞和動詞的字群,與沒有的字群",
    body: `
      <p class="lede"><b>Clause</b>(子句)是有主詞和動詞的一組字。<b>Phrase</b>(片語)是沒有這一對主詞和動詞的一組字。</p>
      <p>“${M.SENTENCE}” 有兩個子句。“${ind.text}” 是<b>獨立子句(independent clause)</b>:${ind.why}。“${dep.text}” 是<b>從屬子句(dependent clause)</b>:${dep.why}。像 <i>when, because, although, if</i> 和 <i>since</i> 這些字,會帶出從屬子句。</p>
      <p>片語能增加細節,但不能組成句子:${M.PHRASES.map(p => `“${p}”`).join(', ')}。單獨一個從屬子句叫做<b>片段(fragment)</b>:“When the bell rang.” 要把它接到一個獨立子句上。</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "主詞接上動詞",
  },
  {
    kicker: "8.2 · 7 年級", title: "四種句子", sub: "簡單句(simple)、並列句(compound)、複雜句(complex)、複合複雜句(compound-complex)",
    body: `
      <p class="lede">句子是依照它包含的子句來命名的。</p>
      <table class="data"><tr><th>句型</th><th>子句</th><th>例子</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>要連接兩個獨立子句,可以用逗號加上對等連接詞(<i>${M.FANBOYS.join(', ')}</i>),或是用分號。只用逗號連接,就會變成<b>逗號連接錯誤(comma splice)</b>。把這四種句型混合使用,文章會更容易讀,也能讓你表現想法之間的關係。</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "依子句來分的句子",
  },
  {
    kicker: "8.3 · 8 年級", title: "準動詞", sub: "動名詞、分詞和不定詞",
    body: `
      <p class="lede"><b>Verbal</b>(準動詞)是被當作另一種詞性來用的動詞形式。</p>
      ${M.VERBALS.map(v => `<p><b>${v.name}</b>(“${v.form}”)的作用是 ${v.job}:${v.ex}</p>`).join('')}
      <p>動名詞和現在分詞看起來一樣(都以 <i>-ing</i> 結尾)。要用它們的功能來區分:動名詞是一個東西的名稱(“Swimming is…”);分詞則是描述一個名詞(“the swimming dog”)。</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "一個動詞,三種工作",
  },
  {
    kicker: "8.4 · 8 年級", title: "主動語態和被動語態", sub: "誰做了這個動作,又是誰排在前面",
    body: `
      <p class="lede">在<b>主動語態(active voice)</b>裡,主詞做出動作。在<b>被動語態(passive voice)</b>裡,主詞承受動作。</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>被動語態用 <i>be</i> 的某個形式加上過去分詞(<i>was chased</i>),做動作的人會移到 “by” 片語裡,或是消失不見:“The window was broken.” 是誰打破的?</p>
      <p>主動語態通常更清楚、更有力。當做動作的人不知道或不重要時(“The museum was built in 1902”),或是你想讓讀者把注意力放在被動作的對象上時,就用被動語態。</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "做動作的人移動了",
  },
  {
    kicker: "8.5 · 7 年級", title: "放錯位置的修飾語", sub: "描述的字放在錯的地方",
    body: `
      <p class="lede"><b>Modifier</b>(修飾語)描述另一個字。要把它放在它所描述的字旁邊,否則句子就會說出你不是這個意思的話。</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>在這裡,“driving to school” 緊接在 “a deer” 旁邊,所以看起來像是那隻鹿在開車。把它移到真正在開車的人旁邊:</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p><b>Dangling modifier</b>(懸垂修飾語)則是句子裡根本沒有任何字可以讓它描述:“Walking home, the rain started.”(雨並沒有在走路。)改正的方法,是把做這件事的人說出來:“Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "移動修飾語",
  },
];

export const PLATES = {
  dependent: { text: "從屬子句:有主詞和動詞,但不是一個完整的想法。", facts: () => [['clause', dep.text]] },
  independent: { text: "獨立子句:一個完整的想法。", facts: () => [['clause', ind.text]] },
  pairs: { text: "每個子句的主詞,接上它的動詞。", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "子句方塊:高的是獨立子句,矮的是從屬子句。", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "正在顯示的句型。", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `動詞 “${M.VERB}”。`, facts: () => [] },
  jobs: { text: "準動詞能做的三種工作。", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "動詞,變成能做這份工作的形式。", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "做動作的人:the dog。", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "承受動作的對象:the ball。", facts: () => [] },
  verbpart: { text: "動詞:主動語態是 “chased”,被動語態是 “was chased”。", facts: () => [] },
  words: { text: "句子的其餘部分。", facts: () => [] },
  modifier: { text: "修飾語 “driving to school”。", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I(正確)" : "a deer(錯誤)"]] },
  target: { text: "修飾語所接的那個字。", facts: () => [] },
};

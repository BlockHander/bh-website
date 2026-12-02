// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "第 7 章", title: "语法和书写规范", sub: "词性、时态、逗号和引号",
    body: `
      <p class="lede">语法是词怎样组合成句子。书写规范是大家约定好的规则：大写、标点和拼写。</p>
      ${ex(SENT)}
      <p>在图里，这个句子里的每个词都有自己的工作。看名词一起升起来，然后是动词，然后是描述的词。</p>
      <p>知道了这些工作，你就能写出清楚、正确的句子。</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "一个句子，一个词一个词地看",
  },
  {
    kicker: "7.1 · 3–5年级", title: "词性", sub: "每个词做的工作",
    body: `
      <p class="lede">句子里的每个词都是一种<b>词性</b>：一种有自己工作的词。</p>
      ${rows(["词性", 'job', 'examples'], M.POS)}
      <p>在“${SENT}”里，名词是 <i>dog</i>、<i>ball</i> 和 <i>yard</i>；动词是 <i>chased</i>；<i>quickly</i> 是副词；<i>across the yard</i> 是<b>介词短语</b>。</p>
      <p><i>A</i>、<i>an</i> 和 <i>the</i> 是<b>冠词</b>，是形容词里很小的一类。</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "按工作升起来的词",
  },
  {
    kicker: "7.2 · 3–5年级", title: "动词时态", sub: "动作什么时候发生",
    body: `
      <p class="lede">动词的<b>时态</b>告诉我们动作什么时候发生：在过去、现在或将来。</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li><b>进行</b>时态表示一个动作正在进行：“I was walking when it started to rain.”</li>
        <li><b>完成</b>时态表示一个动作在另一个时间之前已经结束：“By noon, I had walked two miles.”</li>
      </ul>
      <p>许多常用动词是<b>不规则</b>的：它们的过去式不以 <i>-ed</i> 结尾。${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}。</p>
      <p>时态要保持一致。除非时间真的变了，不要在故事中间从过去时换成现在时。</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "walk，从过去到将来",
  },
  {
    kicker: "7.3 · 3年级", title: "一致关系", sub: "主语和动词，代词和它们代替的名词",
    body: `
      <p class="lede">动词必须和它的主语<b>一致</b>。一个主语用单数动词；多于一个，用复数动词。</p>
      ${rows(['subject', 'verb', "多少人"], M.AGREE)}
      <p>小窍门：在现在时里，单数主语的动词通常以 <i>-s</i> 结尾。“The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>代词</b>也必须一致。代词要和它代替的名词相配：</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> 代替 Maya（一个女孩）；<i>their</i> 代替 the kids（不止一个）。</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "一个主语和它的动词，保持一致",
  },
  {
    kicker: "7.4 · 3–4年级", title: "并列句和复合句", sub: "连接想法，避免连写句",
    body: `
      <p class="lede"><b>简单句</b>有一个主语和一个动词。<b>并列句</b>用逗号和连词把两个简单句连起来。</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>起连接作用的词是<b>并列连词</b>：${M.FANBOYS.join(', ')}。</p>
      <p><b>复合句</b>连接一个不能独立成句的想法，用的词像 <i>because</i>、<i>when</i> 和 <i>although</i>：</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li><b>连写句</b>把两个句子挤在一起，中间没有任何连接：<i>${M.RUNON}</i></li>
        <li><b>残缺句</b>是句子的一部分，却被写成好像是完整的：<i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "两个句子连在一起",
  },
  {
    kicker: "7.5 · 3–5年级", title: "逗号", sub: "读者停顿的地方",
    body: `
      <p class="lede"><b>逗号</b>告诉读者在哪里停顿，也让各个想法不会混在一起。</p>
      ${rows(["用逗号", 'example'], M.COMMAS)}
      <p>列表结尾 <i>and</i> 前面的逗号，常叫作系列逗号。许多作者用它把最后两项分开。</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "列表里的逗号",
  },
  {
    kicker: "7.6 · 3–4年级", title: "引号", sub: "准确地显示某人说了什么",
    body: `
      <p class="lede"><b>引号</b>围住说话人原原本本的话。它们成对出现：一个开始，一个结束。</p>
      ${rows(["说话标记出现的位置", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>逗号和句号放在后引号<b>里面</b>。属于说话人那句话的问号和感叹号也一样。</li>
        <li>引文以大写字母开头。</li>
        <li>每次换另一个人说话，就另起一段。</li>
      </ul>
      <p>短作品的标题（歌曲、诗、故事）也放在引号里。</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "围住说出口的话的引号",
  },
  {
    kicker: "7.7 · 3–4年级", title: "容易混淆的词、大写和所有格", sub: "读者会注意到的小地方",
    body: `
      <p class="lede">有些词听起来一样，拼写却不同，意思也不同。要根据意思来选。</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>大写</b>用在句子的开头、名字，以及标题里重要的词上：<i>The Cat in the Hat</i>。</li>
        <li><b>所有格</b>表示某样东西属于谁：一个女孩的自行车（<i>girl’s</i>），两个女孩的自行车（<i>girls’</i>）。</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "一个句子：升起来的词有相同的词性。", facts: s => { const p = M.pos1(s.c); return [["正在显示", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "时间，从过去到将来。", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "动词 walk，在每种时态里。", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "主语：句子说的是谁或什么。", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["多少人", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "动词变化，和主语保持一致。", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "一个简单句。", facts: () => [['sentence', M.A4]] },
  cpB: { text: "另一个简单句。", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "一个逗号和一个连词把它们连起来。", facts: () => [["连接词", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "三样东西的列表。", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "列表里各项之间的逗号。", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "说话人原原本本的话。", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "引号在它们的前后开始和结束。", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "三个句子，每个都缺一个词。", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "三个听起来一样的词。", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};

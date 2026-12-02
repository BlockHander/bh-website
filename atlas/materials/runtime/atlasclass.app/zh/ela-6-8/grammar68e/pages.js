// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "第8章", title: "语法和句子", sub: "句子是怎样构成的",
    body: `
      <p class="lede">语法是一套把词变成句子的规律。懂得这些规律，你就能有意识地造句，而不是碰运气。</p>
      <p>这一章把句子拆开来看：拆成分句，拆成句型，拆成词所起的作用。图从一个句子开始：</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "一个句子，两个分句",
  },
  {
    kicker: "8.1 · 7年级", title: "短语和分句", sub: "成组的词，有主语和动词的，和没有的",
    body: `
      <p class="lede"><b>分句</b>（clause）是有主语和动词的一组词。<b>短语</b>（phrase）是没有这一对主语和动词的一组词。</p>
      <p>“${M.SENTENCE}”有两个分句。“${ind.text}”是<b>独立分句</b>（independent clause）：${ind.why}。“${dep.text}”是<b>从属分句</b>（dependent clause）：${dep.why}。像 <i>when, because, although, if</i> 和 <i>since</i> 这样的词，引出从属分句。</p>
      <p>短语能增添细节，但不能构成句子：${M.PHRASES.map(p => `“${p}”`).join(', ')}。单独的从属分句是<b>残句</b>（fragment）：“When the bell rang.” 要把它和一个独立分句连起来。</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "主语和动词相连",
  },
  {
    kicker: "8.2 · 7年级", title: "四种句子", sub: "简单句、并列句、复杂句、并列复杂句",
    body: `
      <p class="lede">句子按它所含的分句来命名。</p>
      <table class="data"><tr><th>类型</th><th>分句</th><th>例子</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>把两个独立分句连起来，可以用逗号加一个并列连词（<i>${M.FANBOYS.join(', ')}</i>），也可以用分号。只用逗号连接，就成了<b>逗号拼接</b>（comma splice）。混用这四种句型，会让文章更容易读，也能表现想法之间的关系。</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "按分句划分的句子",
  },
  {
    kicker: "8.3 · 8年级", title: "非谓语动词", sub: "动名词、分词和不定式",
    body: `
      <p class="lede"><b>非谓语动词</b>（verbal）是被当作另一种词类来用的动词形式。</p>
      ${M.VERBALS.map(v => `<p><b>${v.name}</b>（“${v.form}”）用作${v.job}：${v.ex}</p>`).join('')}
      <p>动名词和现在分词看起来一样（都以 <i>-ing</i> 结尾）。要靠它们的作用来区分：动名词是给事物命名（“Swimming is…”）；分词是描述名词（“the swimming dog”）。</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "一个动词，三种作用",
  },
  {
    kicker: "8.4 · 8年级", title: "主动语态和被动语态", sub: "谁做动作，谁排在前面",
    body: `
      <p class="lede">在<b>主动语态</b>（active voice）中，主语做动作。在<b>被动语态</b>（passive voice）中，主语承受动作。</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>被动语态用 <i>be</i> 的某个形式加过去分词（<i>was chased</i>），动作的执行者移到“by”短语里，或者消失：“The window was broken.” 是谁弄的？</p>
      <p>主动语态通常更清楚、更有力。当执行者不知道或不重要时（“The museum was built in 1902”），或者当你想让读者把注意力放在承受动作的对象上时，就用被动语态。</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "执行者移动了位置",
  },
  {
    kicker: "8.5 · 7年级", title: "错置的修饰语", sub: "描述的词放错了地方",
    body: `
      <p class="lede"><b>修饰语</b>（modifier）描述另一个词。要把它放在它所描述的词旁边，否则句子说的就不是你想表达的意思。</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>这里，“driving to school”紧挨着“a deer”，所以看起来像是鹿在开车。把它移到开车的那个人旁边：</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p><b>悬垂修饰语</b>（dangling modifier）在句子里根本没有可描述的对象：“Walking home, the rain started.”（雨并没有在走路。）改正的办法是点明是谁在做：“Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "移动修饰语",
  },
];

export const PLATES = {
  dependent: { text: "从属分句：有主语和动词，但不是一个完整的意思。", facts: () => [['clause', dep.text]] },
  independent: { text: "独立分句：一个完整的意思。", facts: () => [['clause', ind.text]] },
  pairs: { text: "每个分句的主语与它的动词相连。", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "分句方块：高的是独立分句，矮的是从属分句。", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "正在展示的句型。", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `动词“${M.VERB}”。`, facts: () => [] },
  jobs: { text: "非谓语动词的三种作用。", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "动词，变成能起这种作用的形式。", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "动作的执行者：the dog。", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "动作的承受者：the ball。", facts: () => [] },
  verbpart: { text: "动词：主动语态是“chased”，被动语态是“was chased”。", facts: () => [] },
  words: { text: "句子的其余部分。", facts: () => [] },
  modifier: { text: "修饰语“driving to school”。", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I（正确）" : "a deer（错误）"]] },
  target: { text: "修饰语所依附的词。", facts: () => [] },
};

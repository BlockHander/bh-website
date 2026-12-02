// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "第 9 章", title: "词汇", sub: "弄清词的意思",
    body: `
      <p class="lede">读得好的人并不认识每一个词。他们知道怎样推想出不认识的词。</p>
      <p>3 种工具承担了大部分工作：词周围的<b>上下文</b>、词由哪些<b>部分</b>构成，以及它与你已经认识的词之间的<b>关系</b>。图先从上下文开始：</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "线索飞向一个生词",
  },
  {
    kicker: "9.1 · 6年级", title: "上下文线索", sub: "一个词周围的词",
    body: `
      <p class="lede"><b>上下文线索</b>是附近的词或句子里的提示，帮助你弄清一个词的意思。</p>
      <p>在图中，“no rain had fallen for a year”告诉你 <i>arid</i> 的意思是${C.meaning}。线索有好几种：</p>
      <table class="data"><tr><th>线索</th><th>例子</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>标志词会有帮助：<i>or, that is, such as, for example, unlike, but</i>。猜出之后，要检验一下：把你猜的意思放到这个词的位置上，看句子是否仍然说得通。</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "3 条线索，同一个意思",
  },
  {
    kicker: "9.2 · 6年级", title: "词根与词缀", sub: "构成词的各个部分",
    body: `
      <p class="lede">很多英语单词由希腊语和拉丁语的部分构成。<b>词根</b>承载核心意思；它前面的<b>前缀</b>和后面的<b>后缀</b>会改变这个意思。</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>一旦你认识了某个部分，就能解开每一个用到它的词：<i>vis</i> 出现在 <i>vision</i>、<i>visible</i> 和 <i>visitor</i> 里；<i>tele</i> 出现在 <i>television</i> 和 <i>telescope</i> 里。</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "一个词拼合起来",
  },
  {
    kicker: "9.3 · 7年级", title: "词族", sub: "一个词根，许多单词",
    body: `
      <p class="lede">共用同一个词根的词组成一个<b>词族</b>。认识词根，就等于在学所有这些词时领先了一步。</p>
      <p>拉丁语词根 <i>${M.ROOT.root}</i> 的意思是“${M.ROOT.means}”。${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}。</p>
      <p>词典可以印证你的猜测：它给出准确的意思、词性，往往还有这个词的来源（它的<b>词源</b>）。先用词根来猜，再用词典来核对。</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "port 词族",
  },
  {
    kicker: "9.4 · 7年级", title: "意思的细微差别", sub: "相近的词，不同的强度",
    body: `
      <p class="lede"><b>字面义</b>（词典里的意思）相近的词，在强度和感情色彩上可能不同。</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}：它们都表示一种好的感觉，从轻微到强烈。说你对一个三明治“ecstatic”，听起来很可笑；说你赢得冠军后感到“content”，又显得太平静了。</p>
      <p>要选强度与你想表达的相符的词。感情色彩也是一样：<i>thrifty</i> 是夸一个人会省钱；<i>stingy</i> 则是为此批评他。</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "由弱到强",
  },
  {
    kicker: "9.5 · 8年级", title: "类比", sub: "词与词之间的关系",
    body: `
      <p class="lede"><b>类比</b>是把两组关系相同的词放在一起作比较。把“A : B :: C : D”读作“A 之于 B，就像 C 之于 D”。</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>解题时，先把第一组的关系说成一句话（“a nest is where a bird lives”），再找出适合同一句话的那一组（“a hive is where a bee lives”）。常见的关系有：部分与整体、反义、同义、因果、工具与用途。</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "1 种关系，2 组词",
  },
];

export const PLATES = {
  sentence: { text: "生词所在的句子。", facts: () => [] },
  clues: { text: "上下文线索：“no rain had fallen.”", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "那个生词。", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "这个词的其他部分：前缀、后缀、第二个词根。", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "词根：词义的核心。", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `词根“${M.ROOT.root}”：${M.ROOT.means}。`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "以这个词根为基础构成的词。", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "正在读的这个词。", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "4 个表示好感觉的词，从最弱到最强。", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "为这个句子选定的词。", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "第一组词：它确定了关系。", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "第二组词：它必须具有同样的关系。", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "两组词共有的关系。", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};

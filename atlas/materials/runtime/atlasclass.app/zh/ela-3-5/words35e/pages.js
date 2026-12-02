// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "第1章", title: "词汇学习", sub: "前缀、后缀、词根和长单词",
    body: `
      <p class="lede">许多长单词是由较小的部分搭起来的。如果你认识这些部分，常常就能推出这个词的意思。</p>
      <p>图中，前缀 <b>${B.pre}</b> 和后缀 <b>${B.suf}</b> 滑到词根词 <b>${B.root}</b> 上。合起来就成了 <b>${B.word}</b>：${B.means}。</p>
      <p>这一章讲单词的各个部分、怎样把长单词拆成音节，以及新单词周围的词怎样帮助你理解它。</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "由三个部分搭成的单词",
  },
  {
    kicker: "1.1 · 3年级", title: "前缀", sub: "加在单词前面的一部分",
    body: `
      <p class="lede"><b>前缀</b>（prefix）是加在词根词开头的词的一部分。它会改变词的意思。</p>
      <p>词根词是自己能单独成词的词，比如 <b>heat</b>。加上 <b>pre</b>（意思是“之前”），就得到 <b>preheat</b>：先加热。</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>要读一个带前缀的新单词，先盖住前缀，读词根词，再把前缀的意思放到它前面。</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "前缀与词根词相连",
  },
  {
    kicker: "1.2 · 3年级", title: "后缀", sub: "加在单词末尾的一部分",
    body: `
      <p class="lede"><b>后缀</b>（suffix）是加在词根词末尾的词的一部分。它会改变意思，常常还会改变词的种类。</p>
      ${rows(['suffix', 'meaning', 'example', "词的种类"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> 和 <b>careless</b> 有同一个词根词，意思却相反。区别就在后缀。</p>
      <p>前缀和后缀可以加在同一个词上：<b>agree</b>、<b>agreeable</b>、<b>disagreeable</b>。</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "后缀与词根词相连",
  },
  {
    kicker: "1.3 · 4–5年级", title: "希腊语和拉丁语的词根", sub: "一个词根，许多单词",
    body: `
      <p class="lede"><b>词根</b>（root）是单词的主要部分，但它通常不能单独使用。许多英语词根来自希腊语和拉丁语。</p>
      <p>${R.from}词根 <b>${R.root}</b> 的意思是“${R.means}”。它出现在中心周围的每一个单词里：</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part}（${w.partMeans}）+ graph`, w.means]))}
      <p>还有一些值得知道的词根：</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>遇到新单词时，找找有没有你认识的词根。<b>Company</b> 和 <b>companion</b> 有同一个词根，所以知道一个，就有助于理解另一个。</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "词根 graph 和它的单词",
  },
  {
    kicker: "1.4 · 3–4年级", title: "长单词里的音节", sub: "把它拆成你能读出来的部分",
    body: `
      <p class="lede"><b>音节</b>（syllable）是单词中含有一个元音音素的部分。把长单词拆成音节，一次读一个部分。</p>
      <p>图中每个单词都被拆开，每个音节上方升起一个红点，表示它的元音音素：${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}。</p>
      <ul class="rules">
        <li>拍手数这个词，或者把一只手放在下巴下面：每一拍就是一个音节。</li>
        <li>两个元音之间的两个辅音，通常要拆开：<b>rab·bit</b>、<b>fan·tas·tic</b>。</li>
        <li><b>闭音节</b>（closed）以辅音结尾，元音是短音：<b>${M.TYPES4.closed[0]}</b>。<b>开音节</b>（open）以元音结尾，元音是长音：<b>${M.TYPES4.open[0]}</b>，比如 <b>ro·bot</b>。</li>
        <li>前缀和后缀常常自己就是一个音节：<b>re·fill</b>、<b>care·ful</b>。</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "单词被拆成音节",
  },
  {
    kicker: "1.5 · 4–5年级", title: "上下文线索", sub: "生词周围的词",
    body: `
      <p class="lede"><b>上下文</b>（context）是一个词周围的词和句子。它们常常给出这个新词意思的线索。</p>
      <p>“${M.CTX.words.join(' ')}” <b>treacherous</b> 是什么意思？线索词指向了它：松动的石头和湿滑的冰。所以 <b>treacherous</b> 的意思是<b>${M.CTX.means}</b>。</p>
      <p>线索有不同的种类：</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>检查你的猜测：把你猜的意思放到这个词的位置，再读一遍句子。如果说得通，你多半猜对了。</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "指向一个新词的线索词",
  },
  {
    kicker: "1.6 · 3–5年级", title: "意思的细微差别", sub: "意思接近但不完全一样的词",
    body: `
      <p class="lede">有些词的意思几乎一样。在它们之间做选择，会改变一个句子所说的内容。</p>
      <p>这四个词表示一个人有多确定。它们从最不确定升到最确定：<b>${M.SURE.join('</b>, <b>')}</b>。</p>
      <p>“Sam <b>wondered</b> if the dog took the sock”表示他一点也不确定。“Sam <b>knew</b> the dog took the sock”表示他很确定。</p>
      <ul class="rules">
        <li><b>近义词</b>（synonyms）是意思相近的词：<i>${M.SIZE6[0]}</i> 和 <i>${M.SIZE6[1]}</i>。它们很少完全一样：tiny 比 small 还小。</li>
        <li><b>反义词</b>（antonyms）是意思相反的词：<i>careful</i> 和 <i>careless</i>。</li>
        <li><b>同形异义词</b>（homographs）拼写相同，意思不同：会飞的 <i>bat</i>（蝙蝠）和棒球用的 <i>bat</i>（球棒）。</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "从 wondered 到 knew",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["词根词", B.root], ['suffix', B.suf]] },
  pfRows: { text: "每个前缀滑到它的词根词上，改变它的意思。", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "每个后缀滑到它的词根词的末尾。", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}：${R.from}，意思是“${R.means}”。`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "辐条上的每个单词都有同一个词根。", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "每个音节有一个元音音素：一个红点。", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "红色的词是新词；蓝色的词是线索。", facts: () => [["新词", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "松动的石头和湿滑的冰：这条小路很危险。", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "每上一级台阶，说话的人就更确定一些。", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "所选的词告诉读者 Sam 有多确定。", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};

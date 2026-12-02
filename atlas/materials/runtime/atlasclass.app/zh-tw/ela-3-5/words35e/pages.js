// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "第 1 章", title: "字詞學習", sub: "字首、字尾、詞根和長單字",
    body: `
      <p class="lede">很多長單字是由比較小的部分組成的。只要知道這些部分,常常就能推測出整個字的意思。</p>
      <p>在圖裡,字首 <b>${B.pre}</b> 和字尾 <b>${B.suf}</b> 滑到字根 <b>${B.root}</b> 上。合起來就成了 <b>${B.word}</b>:${B.means}。</p>
      <p>這一章會讓你看到單字的各個部分、怎麼把一個長單字分成音節,還有新單字周圍的字詞怎麼幫你理解它。</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "一個由三個部分組成的字",
  },
  {
    kicker: "1.1 · 3 年級", title: "詞頭", sub: "加在單字前面的一個部分",
    body: `
      <p class="lede"><b>Prefix</b>(字首)是加在字根開頭的字的部分。它會改變這個字的意思。</p>
      <p>字根本身就是一個字,像是 <b>heat</b>。加上 <b>pre</b>(意思是「之前」),就得到 <b>preheat</b>:先加熱。</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>要讀一個帶有字首的新單字,先遮住字首,讀出字根,再把字首的意思放到字根前面。</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "字首接上字根",
  },
  {
    kicker: "1.2 · 3 年級", title: "字尾", sub: "加在單字後面的一個部分",
    body: `
      <p class="lede"><b>Suffix</b>(字尾)是加在字根結尾的字的部分。它會改變意思,也常常改變字的詞性。</p>
      ${rows(['suffix', 'meaning', 'example', "詞性"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> 和 <b>careless</b> 有相同的字根,意思卻相反。差別就在字尾。</p>
      <p>字首和字尾可以加在同一個字上:<b>agree</b>、<b>agreeable</b>、<b>disagreeable</b>。</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "字尾接上字根",
  },
  {
    kicker: "1.3 · 4–5 年級", title: "希臘文和拉丁文詞根", sub: "一個詞根,很多個字",
    body: `
      <p class="lede"><b>Root</b>(詞根)是一個字的主要部分,但它通常不能單獨使用。很多英文詞根來自希臘文和拉丁文。</p>
      <p>${R.from}詞根 <b>${R.root}</b> 的意思是「${R.means}」。它出現在圍繞中心的每一個字裡:</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>還有更多值得認識的詞根:</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>遇到新單字時,找找看有沒有你認識的詞根。<b>Company</b> 和 <b>companion</b> 有相同的詞根,所以知道其中一個,就能幫你理解另一個。</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "詞根 graph 和它的字",
  },
  {
    kicker: "1.4 · 3–4 年級", title: "長單字裡的音節", sub: "把它拆成你能唸出來的部分",
    body: `
      <p class="lede"><b>Syllable</b>(音節)是一個字裡有一個母音發音的部分。把長單字拆成音節,一次讀一個部分。</p>
      <p>在圖裡,每個字都會分開,每個音節上方升起一個紅點,代表它的母音發音:${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}。</p>
      <ul class="rules">
        <li>把字拍手唸出來,或是把一隻手放在下巴下面:每一下就是一個音節。</li>
        <li>兩個母音之間的兩個子音,通常要分開:<b>rab·bit</b>、<b>fan·tas·tic</b>。</li>
        <li><b>Closed</b>(閉音節)以子音結尾,母音是短音:<b>${M.TYPES4.closed[0]}</b>。<b>Open</b>(開音節)以母音結尾,母音是長音:<b>${M.TYPES4.open[0]}</b>,像 <b>ro·bot</b> 裡的那樣。</li>
        <li>字首和字尾常常自己就是一個音節:<b>re·fill</b>、<b>care·ful</b>。</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "單字拆成音節",
  },
  {
    kicker: "1.5 · 4–5 年級", title: "上下文線索", sub: "你不認識的那個字周圍的字詞",
    body: `
      <p class="lede"><b>Context</b>(上下文)就是一個字周圍的字詞和句子。它們常常提供線索,告訴你新單字是什麼意思。</p>
      <p>“${M.CTX.words.join(' ')}” <b>treacherous</b> 是什麼意思?線索字指向答案:loose rocks(鬆動的石頭)和 slippery ice(滑溜溜的冰)。所以 <b>treacherous</b> 的意思是 <b>${M.CTX.means}</b>。</p>
      <p>線索有不同的種類:</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>檢查你的猜測:把你猜的意思放進原來那個字的位置,再讀一次句子。如果說得通,你大概就猜對了。</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "線索字指向一個新單字",
  },
  {
    kicker: "1.6 · 3–5 年級", title: "意思的細微差別", sub: "意思很接近、但不完全一樣的字",
    body: `
      <p class="lede">有些字的意思幾乎一樣。選哪一個,句子要說的話就不同了。</p>
      <p>這四個字說的是一個人有多確定。它們從最不確定,一路升到最確定:<b>${M.SURE.join('</b>, <b>')}</b>。</p>
      <p>“Sam <b>wondered</b> if the dog took the sock” 的意思是,他一點也不確定。“Sam <b>knew</b> the dog took the sock” 的意思是,他很確定。</p>
      <ul class="rules">
        <li><b>Synonyms</b>(同義詞)是意思相近的字:<i>${M.SIZE6[0]}</i> 和 <i>${M.SIZE6[1]}</i>。它們很少完全一樣:tiny 比 small 還要小。</li>
        <li><b>Antonyms</b>(反義詞)是意思相反的字:<i>careful</i> 和 <i>careless</i>。</li>
        <li><b>Homographs</b>(同形異義字)拼法一樣,意思卻不同:會飛的 <i>bat</i>(蝙蝠),和棒球用的 <i>bat</i>(球棒)。</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "從 wondered 到 knew",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["字根", B.root], ['suffix', B.suf]] },
  pfRows: { text: "每個字首滑到它的字根上,並改變它的意思。", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "每個字尾滑到它的字根的結尾。", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}:${R.from},意思是「${R.means}」。`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "輻條上的每個字都有相同的詞根。", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "每個音節有一個母音發音:一個紅點。", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "紅色的字是新單字;藍色的字是線索。", facts: () => [["新單字", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "Loose rocks 和 slippery ice:這條小徑很危險。", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "每往上一階,說話的人就更確定一點。", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "選用的字,告訴讀者 Sam 有多確定。", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};

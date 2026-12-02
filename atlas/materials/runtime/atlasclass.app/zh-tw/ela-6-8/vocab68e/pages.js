// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "第 9 章", title: "詞彙", sub: "推斷字詞的意思",
    body: `
      <p class="lede">厲害的讀者並不認識每一個字。他們懂得怎麼推斷自己不認識的字。</p>
      <p>三種工具幫上最多忙:字詞周圍的<b>上下文</b>、組成它的<b>各部分</b>,以及它和你已經認識的字之間的<b>關係</b>。圖從上下文開始:</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "線索飛向一個不認識的字",
  },
  {
    kicker: "9.1 · 6 年級", title: "上下文線索", sub: "一個字周圍的字詞",
    body: `
      <p class="lede"><b>上下文線索</b>是附近的字詞或句子裡的提示,幫你弄懂一個字的意思。</p>
      <p>圖中,“no rain had fallen for a year” 告訴你 <i>arid</i> 的意思是${C.meaning}。線索有好幾種:</p>
      <table class="data"><tr><th>線索</th><th>例子</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>信號詞會有幫助:<i>or, that is, such as, for example, unlike, but</i>。猜完之後,要驗證:把你猜的意思放在這個字的位置,看看句子還通不通。</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "三條線索,一個意思",
  },
  {
    kicker: "9.2 · 6 年級", title: "字根與詞綴", sub: "組成字詞的各部分",
    body: `
      <p class="lede">許多英文單字是由希臘文和拉丁文的部分組成的。<b>字根</b>帶有核心意思;它前面的<b>字首</b>和後面的<b>字尾</b>會改變這個意思。</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>一旦你認識了一個部分,就能解開每一個用到它的字:<i>vis</i> 出現在 <i>vision</i>、<i>visible</i> 和 <i>visitor</i> 裡;<i>tele</i> 出現在 <i>television</i> 和 <i>telescope</i> 裡。</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "一個字被拼合起來",
  },
  {
    kicker: "9.3 · 7 年級", title: "字族", sub: "一個詞根,很多個字",
    body: `
      <p class="lede">共用同一個字根的字組成一個<b>字族</b>。知道字根,就讓你在認識這些字時搶先一步。</p>
      <p>拉丁字根 <i>${M.ROOT.root}</i> 的意思是「${M.ROOT.means}」。${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}。</p>
      <p>字典能確認你的猜測:它會給出確切的意思、詞性,還常常有這個字的來源(也就是<b>詞源</b>)。先用字根猜,再用字典確認。</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "port 字族",
  },
  {
    kicker: "9.4 · 7 年級", title: "意思的細微差別", sub: "意思相近,強度不同",
    body: `
      <p class="lede"><b>字面意義</b>(字典上的意思)相近的字,在強度和感覺上可以不同。</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}:全都表示一種好的感覺,從輕微到強烈得壓倒一切。說你對一個三明治 “ecstatic” 聽起來很可笑;說你贏得冠軍後只是 “content” 又聽起來太平靜。</p>
      <p>選強度與你想表達的相符的字。感覺也是一樣:<i>thrifty</i> 是稱讚一個人會省錢;<i>stingy</i> 則是為此批評他。</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "由弱到強",
  },
  {
    kicker: "9.5 · 8 年級", title: "類比", sub: "字詞之間的關係",
    body: `
      <p class="lede"><b>類比</b>是比較兩組關係相同的字詞。把 “A : B :: C : D” 讀成「A 之於 B,就像 C 之於 D」。</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>要解題,先把第一組的關係用一句話說出來(“a nest is where a bird lives”),再找出符合同一句話的那一組(“a hive is where a bee lives”)。常見的關係有:部分與整體、反義詞、同義詞、因果,以及工具與用途。</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "一種關係,兩組字詞",
  },
];

export const PLATES = {
  sentence: { text: "不認識的字所在的句子。", facts: () => [] },
  clues: { text: "上下文線索:“no rain had fallen.”", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "不認識的字。", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "這個字的其他部分:字首、字尾、第二個字根。", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "字根:這個字意思的核心。", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `字根 “${M.ROOT.root}”:${M.ROOT.means}。`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "建立在這個字根上的字。", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "正在讀的字。", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "四個表示好心情的字,從最弱到最強。", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "為這個句子選出的字。", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "第一組:它設定了這個關係。", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "第二組:它必須有同樣的關係。", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "兩組共同的關係。", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "第9章", title: "語彙", sub: "ことばの意味を考え出す",
    body: `
      <p class="lede">読むのが得意な人も、すべてのことばを知っているわけではありません。知らないことばの意味を、考え出す方法を知っているのです。</p>
      <p>おもな道具は3つです。ことばのまわりの<b>文脈</b>、ことばを組み立てている<b>部分</b>、そして、すでに知っていることばとの<b>関係</b>。図は、文脈から始めます。</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "手がかりが、知らないことばへ飛ぶ",
  },
  {
    kicker: "9.1 · 6年生", title: "前後の手がかり", sub: "ことばのまわりのことば",
    body: `
      <p class="lede"><b>文脈の手がかり</b>（context clues）は、近くのことばや文にあるヒントで、ことばの意味を考え出すのに役立ちます。</p>
      <p>図では、“no rain had fallen for a year” が、<i>arid</i> は${C.meaning}という意味だと教えてくれます。手がかりには、いくつかの種類があります。</p>
      <table class="data"><tr><th>手がかり</th><th>例</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>目印になることばが助けになります。<i>or, that is, such as, for example, unlike, but</i>。見当をつけたら、確かめましょう。自分の考えた意味をそのことばの代わりに入れて、文の意味が通るか見てみます。</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "3つの手がかり、1つの意味",
  },
  {
    kicker: "9.2 · 6年生", title: "語根と接辞", sub: "ことばを組み立てている部分",
    body: `
      <p class="lede">英語のことばの多くは、ギリシャ語とラテン語の部分からできています。<b>語根</b>（root）は中心の意味をもち、前につく<b>接頭辞</b>（prefix）と、あとにつく<b>接尾辞</b>（suffix）が、その意味を変えます。</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>1つの部分がわかれば、それを使うすべてのことばがわかります。<i>vis</i> は <i>vision</i>、<i>visible</i>、<i>visitor</i> に入っています。<i>tele</i> は <i>television</i> と <i>telescope</i> に入っています。</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "ことばがぴたっと組み合わさる",
  },
  {
    kicker: "9.3 · 7年生", title: "語族", sub: "1つの語根から、たくさんの言葉",
    body: `
      <p class="lede">同じ語根をもつことばは、<b>語族</b>（word family）をつくります。語根を知っていれば、そのすべてのことばを理解しやすくなります。</p>
      <p>ラテン語の語根 <i>${M.ROOT.root}</i> は「${M.ROOT.means}」という意味です。${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}。</p>
      <p>辞書は、見当を確かめてくれます。正確な意味、品詞、そしてことばの由来（<b>語源</b>、etymology）がのっていることも多いです。語根で見当をつけ、辞書で確かめましょう。</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "port の語族",
  },
  {
    kicker: "9.4 · 7年生", title: "意味のこまかなちがい", sub: "似たことば、ちがう強さ",
    body: `
      <p class="lede">似た<b>表す意味</b>（辞書の意味）をもつことばでも、強さや感じがちがうことがあります。</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}：どれも、よい気持ちを表しますが、弱いものから圧倒されるほどのものまであります。サンドイッチに “ecstatic” だったと言うとおかしく聞こえ、優勝したあとで “content” だったと言うと、おだやかすぎます。</p>
      <p>言いたいことに合う強さのことばを選びましょう。感じ方についても同じです。<i>thrifty</i> は、お金をためる人をほめ、<i>stingy</i> は、同じことで批判します。</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "弱いほうから強いほうへ",
  },
  {
    kicker: "9.5 · 8年生", title: "類推", sub: "ことばどうしの関係",
    body: `
      <p class="lede"><b>類推</b>（analogy）は、同じように関係している2組のことばをくらべます。“A : B :: C : D” は、「A と B の関係は、C と D の関係と同じ」と読みます。</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>解くには、最初の組の関係を1つの文で言い（“a nest is where a bird lives”）、同じ文に合う組を探します（“a hive is where a bee lives”）。よくある関係：部分と全体、反対、同義、原因と結果、道具とその使いみち。</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "1つの関係、2つの組",
  },
];

export const PLATES = {
  sentence: { text: "知らないことばをふくむ文。", facts: () => [] },
  clues: { text: "文脈の手がかり：“no rain had fallen.”", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "知らないことば。", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "ことばのほかの部分：接頭辞、接尾辞、2つ目の語根。", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "語根：ことばの意味の中心。", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `語根 “${M.ROOT.root}”：${M.ROOT.means}。`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "その語根からできたことば。", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "いま読んでいることば。", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "よい気持ちを表す4つのことば。弱いものから強いものへ。", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "その文のために選んだことば。", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "最初の組：関係を決める。", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "2つ目の組：同じ関係でなければならない。", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "2組が共有する関係。", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};

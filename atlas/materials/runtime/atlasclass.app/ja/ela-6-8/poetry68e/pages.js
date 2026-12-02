// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every poem and line quoted comes from model.js.
//   Burns, "A Red, Red Rose" (1794): https://www.gutenberg.org/ebooks/1279
//   Dickinson, "Hope is the thing with feathers" (Poems, Second Series, 1891): https://www.gutenberg.org/ebooks/12242
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
import * as M from './model.js';
import { ST } from './world.js';

const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => l ? `<li${i && !lines[i - 1] ? ' style="margin-top: .9em"' : ''}>${l}</li>` : '').join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const [simile, metaphor] = M.COMPARE;

export const PAGES = [
  {
    kicker: "第3章", title: "詩と比喩表現", sub: "あるものを、別のものを使って言い表すこと",
    body: `
      <p class="lede">詩人は、少ないことばに意味をつめこみます。くらべたり、音をくり返したり、意味だけでなく感じ方からもことばを選んだりします。</p>
      <p>ことばどおりの意味より多くを伝えることばを、<b>比喩表現</b>（figurative language）といいます。ロバート・バーンズが、恋人は “like a red, red rose” だと書くとき、彼女に花びらがあるという意味ではありません。バラのように、美しくみずみずしいという意味です。図では、そうした特性がバラから恋人へ渡っていくようすを示します。</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "比べることで特性が渡る",
  },
  {
    kicker: "3.1 · 6年生", title: "直喩と隠喩", sub: "“like” を使う比べ方と、使わない比べ方",
    body: `
      <p class="lede"><b>直喩</b>（simile）は、似ていない2つのものを、<i>like</i> や <i>as</i> を使って比べます。<b>隠喩</b>（metaphor）は、直接比べて、一方がもう一方<i>である</i>と言います。</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), lines 1–4")}
      <p>バーンズは2つの直喩を使っています。彼の恋人は、バラのよう（美しい、“newly sprung”）で、メロディのよう（甘い、調子がそろっている）です。</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, line 1")}
      <p>ディキンソンの比べ方には <i>like</i> がありません。希望は、そのまま “the thing with feathers” です。これは隠喩です。比べ方を説明するには、<b>主題となるもの</b>（${simile.main}；${metaphor.main}）、<b>比べる相手</b>（${simile.comp}；${metaphor.comp}）、そして渡っていく特性をあげます。</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "上が直喩、下が隠喩",
  },
  {
    kicker: "3.2 · 7年生", title: "拡張された隠喩と擬人法", sub: "続いていく比べ方と、人のような特性を与えられたもの",
    body: `
      <p class="lede"><b>拡張された隠喩</b>（extended metaphor）は、1つの比べ方を、たくさんの行にわたって続けます。</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers,” first published 1891, stanzas 1–2")}
      <p>鳥は、詩の中からいなくなりません。鳥は${M.BIRD_WORDS.slice(0, 1)}、${M.BIRD_WORDS.slice(1, 3).join(' and ')}、${M.BIRD_WORDS[3]}、“sweetest in the gale” で、“kept so many warm” です。どの細部も、希望について何かを語っています。希望は私たちの中に生きていて、つらいときも続き、ほかの人をなぐさめるのです。</p>
      <p><b>擬人法</b>（personification）は、人ではないものに、人の性質を与えます。ロバート・フロストの “Nothing Gold Can Stay” では、自然に女性の代名詞が使われています。「${M.FROST[1]}」</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "行から行へ続く鳥",
  },
  {
    kicker: "3.3 · 7年生", title: "詩の音", sub: "韻、韻の型、頭韻",
    body: `
      <p class="lede">詩は、耳で聞くために作られています。くり返される音は、行をつなぎ、ことばを目立たせます。</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p><b>脚韻</b>（end rhyme）は、行の終わりの音をくり返します。${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}。<b>韻の型</b>（rhyme scheme）は、新しい行末の音が出るたびに、次の文字をつけて表します。この詩は <i>${M.SCHEME}</i> で、韻をふむ2行の組が4つ、つまり<b>対句</b>（couplet）です。</p>
      <p><b>頭韻</b>（alliteration）は、近くにあることばの最初の子音をくり返します。“${M.FROST[M.ALLIT[0].line]}”（${M.ALLIT[0].sound}）と “${M.FROST[M.ALLIT[1].line]}”（${M.ALLIT[1].sound}）。くり返される音は、行をゆっくりにし、覚えやすくします。</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "対句と頭韻",
  },
  {
    kicker: "3.4 · 6年生", title: "含みと調子", sub: "ことばがもつ感じ",
    body: `
      <p class="lede">ことばの<b>表す意味</b>（denotation）は、辞書にのっている意味です。<b>含み</b>（connotation）は、そのことばにともなう感じや考えです。</p>
      <p>1つの文を3通りで試しましょう。「${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}」${M.TONE.words.map(t => `<i>${t.w}</i> だと、${t.feel}感じがします。`).join(' ')}</p>
      <p>3つの動詞は、どれも空気が動いたという意味です。変わるのは含みだけで、それとともに<b>調子</b>（tone）、つまり読み手が感じる書き手の態度が変わります。詩人は、これを考えてことばを選びます。ディキンソンの嵐は “sore” で、鳥を “abash” させるでしょう。どちらのことばも、嵐を、ただ強いだけでなく、むごいものに感じさせます。</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "1つの文、3つの調子",
  },
  {
    kicker: "3.5 · 8年生", title: "形が意味をつくるしくみ", sub: "行、連、構造",
    body: `
      <p class="lede">詩の<b>形</b>、つまり行、連、型は、その詩が語ることの一部です。</p>
      <p>“Nothing Gold Can Stay” は、短い8行が4つの対句になっています。それぞれの対句が、金色のものから1段ずつ下がります。${M.STEPS.map(s => s.fall).join('; ')}。最後の行 “${M.FROST[7]}” は、その段が示してきた型を述べています。</p>
      <p>形は、意味に合っています。金色の瞬間が短いように、行も短く、詩は始まるとほとんどすぐ終わります。ディキンソンの詩は、はたらき方がちがいます。4行の連（<b>四行連</b>、quatrain）が3つです。1つ目は希望とは何かを言い、2つ目は嵐の中でそれを試し、3つ目は、お返しに “a crumb” さえ求めなかったと言います。</p>
      <p>形を分析するには、こう問います。詩はどう分けられているか。1つの部分から次へ、何が変わるか。詩人は、なぜこう組み立てたのだろうか。</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "4段の下り",
  },
];

export const PLATES = {
  comp: { text: "比べる相手：詩人が比べるもの。", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "主題となるもの：比べ方が何についてか。", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "それぞれの比べ方が渡す特性。", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "ディキンソンの詩：3つある4行の連のうち、はじめの2つ。", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "鳥を飛ばし続ける行：拡張された隠喩。", facts: s => [["ここまでに印をつけた数", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "フロストの詩：8行、4つの対句。", facts: () => [["韻の型", M.SCHEME]] },
  rhymes: { text: "2つずつつながった脚韻。", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "頭韻：くり返される最初の音。", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "動詞のところが空いた、1つの文。", facts: () => [] },
  word: { text: "動詞：表す意味は毎回同じで、含みがちがう。", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "その文が出す調子。おだやかなものからおびやかすものまで。", facts: () => [] },
  steps: { text: "4つの対句を、4段の階段として。", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "金色のもの。1段ごとに金色を失っていく。", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};

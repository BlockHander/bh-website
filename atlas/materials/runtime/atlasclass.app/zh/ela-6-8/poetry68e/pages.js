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
    kicker: "第 3 章", title: "诗歌和比喻语言", sub: "用一种事物来说另一种事物",
    body: `
      <p class="lede">诗人用很少的词装进很多意思。他们做比较，重复声音，选词时既看意思，也看它带来的感觉。</p>
      <p>意思超出字面的语言，叫<b>比喻性语言</b>。Robert Burns 写他的爱人“like a red, red rose”时，并不是说她有花瓣。他是说她像玫瑰一样美丽、鲜嫩。图中显示这些特点从玫瑰传到所爱的人身上。</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "特点跨过比较传了过去",
  },
  {
    kicker: "3.1 · 6年级", title: "明喻与暗喻", sub: "比较，有“like”和没有“like”",
    body: `
      <p class="lede"><b>明喻</b>用 <i>like</i> 或 <i>as</i> 把两种不同的事物作比较。<b>暗喻</b>则直接作比较，说一样东西<i>就是</i>另一样东西。</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose”（1794），第 1–4 行")}
      <p>Burns 用了 2 个明喻。他的爱人像玫瑰（美丽，“newly sprung”），又像一支旋律（甜美，音准）。</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson，1891，第 1 行")}
      <p>Dickinson 的比较里没有 <i>like</i>：希望直接就是“the thing with feathers”。这是暗喻。要解释一个比较，就要说出<b>本体</b>（${simile.main}；${metaphor.main}）、<b>喻体</b>（${simile.comp}；${metaphor.comp}），以及传过去的特点。</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "上面是明喻，下面是暗喻",
  },
  {
    kicker: "3.2 · 7年级", title: "扩展暗喻与拟人", sub: "一个一直延续的比较，以及被赋予人的特点的事物",
    body: `
      <p class="lede"><b>扩展暗喻</b>让同一个比较贯穿许多行诗。</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers,” 首次发表于 1891，第 1–2 节")}
      <p>这只鸟始终没有离开这首诗。它有${M.BIRD_WORDS.slice(0, 1)}，它${M.BIRD_WORDS.slice(1, 3).join(' and ')}，它${M.BIRD_WORDS[3]}，它“sweetest in the gale”，还“kept so many warm”。每个细节都在说希望：它住在我们心里，在艰难的时候坚持不停，还给别人带来安慰。</p>
      <p><b>拟人</b>是把人的特点赋予不是人的事物。在 Robert Frost 的“Nothing Gold Can Stay”里，自然得到了一个女性代词：“${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "这只鸟，一行接一行",
  },
  {
    kicker: "3.3 · 7年级", title: "诗的声音", sub: "押韵、韵式与头韵",
    body: `
      <p class="lede">诗是要用来听的。重复的声音把诗行连在一起，也让某些词突出出来。</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p><b>尾韵</b>重复各行结尾的声音：${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}。<b>韵式</b>用下一个字母标出每一个新的结尾音：这首诗是 <i>${M.SCHEME}</i>，4 对押韵的诗行，也就是 <b>对句</b>。</p>
      <p><b>头韵</b>是在靠得很近的词里重复开头的辅音：“${M.FROST[M.ALLIT[0].line]}”（${M.ALLIT[0].sound}）和“${M.FROST[M.ALLIT[1].line]}”（${M.ALLIT[1].sound}）。重复的声音让诗行变慢，也让它容易记住。</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "对句与头韵",
  },
  {
    kicker: "3.4 · 6年级", title: "隐含义与语气", sub: "一个词带来的感觉",
    body: `
      <p class="lede">一个词的<b>字面义</b>是它在词典里的意思。它的<b>隐含义</b>是随之而来的感觉或联想。</p>
      <p>把同一个句子用 3 种方式试一试：“${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}”${M.TONE.words.map(t => `用 <i>${t.w}</i>，读起来${t.feel}。`).join(' ')}</p>
      <p>这 3 个动词都表示空气动了。只有隐含义变了，<b>语气</b>也随之变了，语气就是读者感受到的作者态度。诗人选词时会想到这一点：Dickinson 笔下的风暴是“sore”，而且会“abash”那只鸟；这两个词让风暴显得残酷，而不只是强大。</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "一个句子，3 种语气",
  },
  {
    kicker: "3.5 · 8年级", title: "形式怎样产生意义", sub: "诗行、诗节与结构",
    body: `
      <p class="lede">一首诗的<b>形式</b>，也就是它的诗行、诗节和模式，是它所说内容的一部分。</p>
      <p>“Nothing Gold Can Stay”有 8 个短诗行，分成 4 个对句。每个对句都从某样金色的东西往下走一步：${M.STEPS.map(s => s.fall).join('; ')}。最后一行“${M.FROST[7]}”，说出了这些台阶所显示的规律。</p>
      <p>形式与意义相配。诗行很短，金色的时刻也很短；这首诗几乎刚开始就结束了。Dickinson 的诗则不同：3 个诗节，每节 4 行（<b>四行诗节</b>）。第一节说希望是什么，第二节在风暴中考验它，第三节说它从不曾为此要过“a crumb”作回报。</p>
      <p>分析形式时，要问：这首诗是怎样分开的，从一部分到下一部分有什么变化，诗人为什么要这样构建它？</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "往下 4 步",
  },
];

export const PLATES = {
  comp: { text: "喻体：诗人拿来作比的东西。", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "本体：这些比较所讲的对象。", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "每个比较传过去的特点。", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "Dickinson 的诗：3 个 4 行诗节中的前 2 个。", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "让这只鸟一直唱下去的诗行：扩展暗喻。", facts: s => [["目前已标出", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "Frost 的诗：8 行，4 个对句。", facts: () => [["韵式", M.SCHEME]] },
  rhymes: { text: "尾韵，两两相连。", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "头韵：重复的开头音。", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "一个句子，动词的位置留空。", facts: () => [] },
  word: { text: "动词：每次字面义相同，隐含义不同。", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "这个句子发出的语气，从平静到威胁。", facts: () => [] },
  steps: { text: "4 个对句就像 4 级台阶向下。", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "某样金色的东西，每下一步就失去一点金色。", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};

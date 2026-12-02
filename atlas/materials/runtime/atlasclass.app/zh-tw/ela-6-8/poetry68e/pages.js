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
    kicker: "第 3 章", title: "詩與修辭語言", sub: "用一件事物來說另一件事物",
    body: `
      <p class="lede">詩人用很少的字詞裝進很多意義。他們做比較、重複聲音,選字時既看意思,也看它帶來的感覺。</p>
      <p>意思超出字面的語言,叫做<b>比喻語言</b>。當 Robert Burns 寫他的愛人 “like a red, red rose” 時,他不是說她有花瓣,而是說她像玫瑰一樣美麗、清新。圖中顯示這些特質從玫瑰移到所愛的人身上。</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "特質跨過比較",
  },
  {
    kicker: "3.1 · 6 年級", title: "明喻與隱喻", sub: "比較,用 “like” 或不用",
    body: `
      <p class="lede"><b>明喻</b>用 <i>like</i> 或 <i>as</i> 來比較兩個不同的事物。<b>隱喻</b>則直接做比較,說一個事物<i>就是</i>另一個事物。</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), 第 1–4 行")}
      <p>Burns 用了兩個明喻。他的愛人像一朵玫瑰(美麗、“newly sprung”),也像一段旋律(甜美、合調)。</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, 第 1 行")}
      <p>Dickinson 的比較沒有 <i>like</i>:希望就是 “the thing with feathers”。這就是隱喻。要解釋一個比較,就要說出<b>主要主體</b>(${simile.main};${metaphor.main})、<b>比較主體</b>(${simile.comp};${metaphor.comp}),以及移轉過去的特質。</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "上面是明喻,下面是隱喻",
  },
  {
    kicker: "3.2 · 7 年級", title: "延伸隱喻與擬人", sub: "一直延續下去的比較,以及被賦予人的特質的事物",
    body: `
      <p class="lede"><b>延伸隱喻</b>把同一個比較貫穿許多行。</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers,” 初次發表於 1891 年, 第 1–2 節")}
      <p>這隻鳥從沒離開過這首詩。牠有${M.BIRD_WORDS.slice(0, 1)},牠${M.BIRD_WORDS.slice(1, 3).join(' and ')},牠${M.BIRD_WORDS[3]},牠 “sweetest in the gale”,而且 “kept so many warm”。每個細節都在說明希望:它住在我們心裡、在艱難時刻不停歇,也安慰別人。</p>
      <p><b>擬人</b>是把人的特質賦予不是人的事物。在 Robert Frost 的 “Nothing Gold Can Stay” 裡,大自然用的是女性代名詞:“${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "這隻鳥,一行接著一行",
  },
  {
    kicker: "3.3 · 7 年級", title: "一首詩的聲音", sub: "押韻、韻式與頭韻",
    body: `
      <p class="lede">詩是寫來聽的。重複的聲音把詩行連在一起,也讓某些字詞突顯出來。</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p><b>行尾韻</b>重複各行結尾的聲音:${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}。<b>韻式</b>用下一個字母標出每一個新的結尾聲音:這首詩是 <i>${M.SCHEME}</i>,四對押韻的詩行,也就是<b>對句</b>。</p>
      <p><b>頭韻</b>是在相鄰的字詞中重複開頭的子音:“${M.FROST[M.ALLIT[0].line]}”(${M.ALLIT[0].sound})和 “${M.FROST[M.ALLIT[1].line]}”(${M.ALLIT[1].sound})。重複的聲音讓詩行變慢,也讓它容易記住。</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "對句與頭韻",
  },
  {
    kicker: "3.4 · 6 年級", title: "隱含意義與語氣", sub: "一個字詞帶來的感覺",
    body: `
      <p class="lede">一個字詞的<b>字面意義</b>是它在字典裡的意思。它的<b>隱含意義</b>則是隨之而來的感覺或想法。</p>
      <p>把一個句子用三種方式試試看:“${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `用 <i>${t.w}</i> 時,感覺${t.feel}。`).join(' ')}</p>
      <p>這三個動詞都是說空氣動了。只有隱含意義不同,<b>語氣</b>也跟著不同,也就是讀者感受到的作者態度。詩人選字時會考慮這一點:Dickinson 的暴風雨是 “sore”,而且會讓鳥 “abash”;這兩個字都讓暴風雨感覺殘酷,而不只是強大。</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "一個句子,三種語氣",
  },
  {
    kicker: "3.5 · 8 年級", title: "形式如何產生意義", sub: "詩行、詩節與結構",
    body: `
      <p class="lede">一首詩的<b>形式</b>,也就是它的詩行、詩節和樣式,是它所說內容的一部分。</p>
      <p>“Nothing Gold Can Stay” 有八個短句,分成四個對句。每個對句都從某樣金色的東西往下走一步:${M.STEPS.map(s => s.fall).join('; ')}。最後一行 “${M.FROST[7]}” 說出這些步驟所顯示的規律。</p>
      <p>形式與意義相配。詩行很短,就像那些金色的時刻;詩幾乎一開始就結束了。Dickinson 的詩運作方式不同:三個各四行的詩節(<b>四行詩節</b>)。第一節說希望是什麼,第二節在暴風雨中測試它,第三節說它從不曾要求 “a crumb” 作為回報。</p>
      <p>要分析形式,可以問:這首詩是怎麼分段的、從一個部分到下一個部分有什麼改變,以及詩人為什麼可能這樣安排?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "往下四步",
  },
];

export const PLATES = {
  comp: { text: "比較主體:詩人拿來比的東西。", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "主要主體:這些比較所談的對象。", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "每個比較所移轉過去的特質。", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "Dickinson 的詩:三個四行詩節中的前兩節。", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "讓這隻鳥一直唱下去的詩行:延伸隱喻。", facts: s => [["目前已標出", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "Frost 的詩:八行,四個對句。", facts: () => [["韻式", M.SCHEME]] },
  rhymes: { text: "行尾韻,兩兩相連。", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "頭韻:重複的開頭聲音。", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "一個句子,動詞的位置留空。", facts: () => [] },
  word: { text: "動詞:每次字面意義相同,隱含意義不同。", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "這個句子散發的語氣,從平靜到威脅。", facts: () => [] },
  steps: { text: "四個對句,化成四級往下的階梯。", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "某樣金色的東西,每一步都失去一些金色。", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: "第 3 章", title: "诗歌、戏剧和比喻语言", sub: "诗节、明喻、暗喻和剧本",
    body: `
      <p class="lede">诗和戏剧的写法与故事不同。而各种体裁的作者，都会用出人意料的方式使用词语，帮助你“看见”。</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>图中把这首诗显示成一页诗行。注意看红色的连线：它们把押韵的诗行连在一起。</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "一首诗，押韵处被连起来",
  },
  {
    kicker: "3.1 · 3–4年级", title: "诗的组成部分", sub: "诗行、诗节、韵和节奏",
    body: `
      <p class="lede">诗是写成<b>诗行</b>（line）的，而不是一直写到页面边缘的句子。诗行分成一组一组的<b>诗节</b>（stanza），就像故事里的段落。</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>这首诗有 ${M.LINES} 行，分成 ${M.STANZAS} 个诗节（这首诗的其余部分还有两行）。</li>
        <li><b>韵</b>（rhyme）：结尾声音相同的词。这里的诗行两两押韵：${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}。</li>
        <li><b>节奏</b>（rhythm）：大声朗读时听到的节拍。拍一拍它：“I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” 稳定的节拍叫作<b>格律</b>（meter）。</li>
      </ul>
      <p>写到一首诗时，要说<b>诗节</b>和<b>诗行</b>，而不是段落和句子：“In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "两个诗节，四组韵",
  },
  {
    kicker: "3.2 · 4–5年级", title: "明喻和暗喻", sub: "说一件事物像另一件",
    body: `
      <p class="lede"><b>明喻</b>（simile）用 <b>like</b> 或 <b>as</b> 把两件不同的事物作比较。<b>暗喻</b>（metaphor）不用这些词来比较：它直接说一件事物<i>是</i>另一件。</p>
      ${quote(S.line, "Stevenson, “My Shadow,” stanza 2, line 3")}
      <p>影子被比作${S.comp}。并不是球的每个特点都适合影子。只有说得通的特点才会被带过去：</p>
      ${rows(["球的特点", "适合影子吗？"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "一个暗喻，为 Atlas 而写")}
      <p>走廊并不真的是一条河。它只是${M.METAPHOR.carries}。</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "明喻中被带过去的是什么",
  },
  {
    kicker: "3.3 · 4–5年级", title: "拟人和夸张", sub: "让事物有生命，把事实说得夸大",
    body: `
      <p class="lede"><b>拟人</b>（personification）把人的动作或感受赋予不是人的东西。</p>
      ${quote(M.PERS.line, "为 Atlas 编写")}
      <p>汽车其实不会咳嗽、呻吟或拒绝。这些人的动作，让你听见一辆旧车在吃力地响，也让你想象它艰难地爬上山坡。</p>
      <p><b>夸张</b>（hyperbole）是没人会当真的极大夸大。“${M.HYPER.line}”的意思是${M.HYPER.means}。</p>
      <p>两者都是<b>修辞语言</b>（figurative language）：词语所表达的，比字面意思更多，或者与字面意思不同。</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "一辆像人一样行动的汽车",
  },
  {
    kicker: "3.4 · 4–5年级", title: "习语、格言和谚语", sub: "字面意思和实际意思不一样的说法",
    body: `
      <p class="lede"><b>习语</b>（idiom）是一种说法，它的意思与字面不同。格言（adage）和谚语（proverb）是给人建议的老话。</p>
      ${rows(['saying', 'kind', "这些词说的是", "含义"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>在图中，指针从这些词描绘的画面摆动到这句话的真正意思。当一个短语一个词一个词地读不通时，就问问自己它是不是习语。</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "从字面到含义",
  },
  {
    kicker: "3.5 · 4年级", title: "戏剧", sub: "为表演而写的故事",
    body: `
      <p class="lede"><b>戏剧</b>（drama），也叫剧本，是演员在舞台上讲述的故事。它被写成<b>剧本</b>（script）。</p>
      ${quote(script, "“The Lost Mitten”，为 Atlas 而写")}
      <ul class="rules">
        <li><b>角色表</b>（cast）列出剧中有哪些人物。</li>
        <li><b>场景设定</b>（setting）说明故事发生在哪里、什么时候。</li>
        <li><b>对白</b>（dialogue）是人物说的话。每一行都以说话人的名字开头。</li>
        <li><b>舞台提示</b>（stage directions）写在括号里，用斜体，告诉演员怎么动作、怎么说话。它们不用读出来。</li>
      </ul>
      <p>戏剧分成<b>幕</b>（act）和<b>场</b>（scene），而不是分成章。</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "一个剧本和它的舞台",
  },
  {
    kicker: "3.6 · 3–5年级", title: "声音和意象", sub: "你能听到、看到、感觉到的词",
    body: `
      <p class="lede">作者选词，既看它们的声音，也看它们在你脑海里画出的画面。</p>
      <ul class="rules">
        <li><b>拟声词</b>（onomatopoeia）：听起来就像它所指的东西的词：${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}。</li>
        <li><b>头韵</b>（alliteration）：挨得很近、开头声音相同的词：“${M.ALLIT}”</li>
        <li><b>意象</b>（imagery）：能触动感官的词。</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>问问每个选择带来了什么。“Thunder grumbled”既是声音，也是情绪：一场听起来很恼火的风暴。</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "一个向外扩散的拟声词",
  },
];

export const PLATES = {
  stPoem: { text: "每个条形是这首诗的一行，长短和这一行一样。空隙把诗节分开。", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "每条连线连起两行押韵的诗行。", facts: () => M.RHYMES.map(r => [`第 ${r[0] + 1} 行和第 ${r[1] + 1} 行`, r[2]]) },
  smComp: { text: `${S.comp}：影子被比作的东西。`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}：这个明喻谈论的对象。`, facts: () => [["主要对象", S.main]] },
  smTraits: { text: "合适的特点被带过去；其他的留在原处。", facts: () => S.traits.map(([t, f]) => [t, f ? "被带过去" : 'stays']) },
  psCar: { text: "汽车：不是人。", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "作者赋予它的人的动作。", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "这句话，一个词一个词地看。", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "这些词的字面意思。", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "这句话的含义。", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "剧本，一行一行地看。红线标出的是正在读的那一行。", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "演员表演剧本的地方。", facts: () => [['setting', "一个下雪的操场"]] },
  snWord: { text: "听起来就像它所指的东西的词。", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "声音，向外扩散。", facts: () => [['kind', 'onomatopoeia']] },
};

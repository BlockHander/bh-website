// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第8章", title: "音乐风格与曲式", sub: "一首乐曲是怎样构成的，它的风格从哪里来",
    body: `
      <p class="lede"><b>曲式</b>是一首乐曲的结构计划：它有哪些段落，以及这些段落出现的顺序。</p>
      <p>音乐家用字母来标记段落。相同的音乐用相同的字母；新的音乐用下一个字母。《Twinkle, Twinkle》有三个段落：</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>所以它的曲式是 <b>${M.TW_FORM.join(' ')}</b>。结尾处 A 的回归让它听起来完整。</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>听曲式就是听<b>重复</b>（有东西回来了）和<b>对比</b>（有新东西）。本章从短小的曲式讲到整首歌曲，再讲到历史上各时代的音乐风格。</p>
    `,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "“Twinkle”的 A B A",
  },
  {
    kicker: '8.1', title: "二部曲式和三部曲式", sub: "A B 和 A B A",
    body: `
      <p class="lede">最简单的两种曲式有两个或三个段落。</p>
      ${tbl(['form', 'letters', "发生了什么"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>二部</b>曲式听起来像一问一答。每个段落常常重复：A A B B。</p>
      <p><b>三部</b>曲式像三明治：形成对比的 B 夹在两片 A 之间。许多摇篮曲、小步舞曲和流行抒情歌曲都是三部曲式。</p>
      <p>要区分它们，就听结尾：开头的音乐有没有回来？</p>
    `,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "二部和三部",
  },
  {
    kicker: '8.2', title: "回旋曲式，以及主题与变奏", sub: "回来的主题，变化的主题",
    body: `
      <p class="lede">两种较长的曲式围绕一个主要主题构建。</p>
      ${tbl(['form', 'letters', "发生了什么"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>在<b>回旋曲</b>里，A 是像副歌一样的主题，你总会回到它；B 和 C 是顺道出去的旅程。</p>
      <p>在<b>主题与变奏</b>里，主题先被陈述，然后带着变化重复：新的节奏、装饰音、小调、新的乐器。你仍然能认出下面的旋律。莫扎特为《Twinkle, Twinkle》的旋律写了十二首变奏（K. 265，约 1781–82 年）。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "主题，第一句" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "八分音符的变奏（为本书而写）" })}
    `,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "一首回旋曲和一组变奏曲",
  },
  {
    kicker: '8.3', title: "主歌和副歌", sub: "大多数流行歌曲的曲式",
    body: `
      <p class="lede">大多数流行、摇滚、乡村和嘻哈歌曲都使用<b>主歌-副歌曲式</b>。</p>
      ${tbl(['section', "它是什么"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>一种典型的顺序：${M.SONG.map(s => s[0]).join(', ')}。副歌出现 ${M.choruses} 次，所以它是人人都记得、跟着唱的部分。</p>
      <p>各段主歌音乐相同，但用新的歌词讲故事。桥段带来对比，让最后一次副歌听起来新鲜。用字母表示，这首歌是 ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}，不算前奏和尾声。</p>
    `,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "一首主歌-副歌歌曲",
  },
  {
    kicker: '8.4', title: "12 小节布鲁斯", sub: "数千首歌曲背后的一种和弦模式",
    body: `
      <p class="lede"><b>布鲁斯</b>于 1800 年代末和 1900 年代初在美国南部，由非裔美国人的劳动歌曲和灵歌发展而来。它最有名的曲式是<b>12 小节布鲁斯</b>：十二个小节，只用三个和弦。</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>在 ${M.BLUES.length} 个小节中，I 占 ${M.bars('I')} 个，IV 占 ${M.bars('IV')} 个，V 占 ${M.bars('V')} 个。歌词也常常照着这个结构：唱一句，重复一遍，再唱一句作答。</p>
      <p>爵士乐、摇滚乐和节奏布鲁斯都由它发展而来；早期摇滚歌曲一遍又一遍地使用这个12 小节的模式。</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "C 调 12 小节布鲁斯" })}
    `,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "十二个小节，三个和弦",
  },
  {
    kicker: '8.5', title: "跨越时间的风格", sub: "时代和流派",
    body: `
      <p class="lede"><b>风格</b>或<b>流派</b>是一类具有共同特征的音乐：共同的乐器、节奏、曲式，以及它为之创作的人群。</p>
      ${tbl(["西方古典音乐的时代", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["流行风格", "形成于", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "1800 年代末–1900 年代初" : n === 'jazz' ? "1900 年代初" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>每种文化也有自己的传统：印度尼西亚由锣组成的甘美兰乐队，墨西哥的马里亚奇，西非的说话鼓。遇到陌生的音乐时，问问：谁创作了它，为了什么场合，它用了哪些乐器、节奏和曲式？</p>
    `,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "时代和流派",
  },
];

export const PLATES = {
  twinkleForm: { text: "分段的《Twinkle, Twinkle》。", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}曲式：${d}。`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "回旋曲式：A 主题在新的段落之间回来。", facts: () => [['letters', M.RONDO.join(' ')], ["A 出现的次数", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "主题与变奏：先是主题，然后是它的变化版本。", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "一首主歌-副歌歌曲，各段落按持续的长短画出。", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "12 小节布鲁斯：三行，每行四小节。", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "西方古典音乐的各个时代，日期取整。", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "四种流行风格，大约在各自形成的时间。", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 8 章", title: "音樂風格與曲式", sub: "一首樂曲是怎麼建構的，以及它的風格從哪裡來",
    body: `
      <p class="lede"><b>曲式</b>是一首音樂的計畫：它的各個段落，以及它們出現的順序。</p>
      <p>音樂家用字母標示段落。同樣的音樂用同樣的字母；新的音樂用下一個字母。〈Twinkle, Twinkle〉有三個段落：</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>所以它的曲式是 <b>${M.TW_FORM.join(' ')}</b>。結尾 A 的回歸讓它聽起來很完整。</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>聽曲式，就是聽<b>重複</b>（有東西回來了）和<b>對比</b>（有新的東西）。這一章從短的曲式講到整首歌，再講到歷史上各種音樂風格。</p>`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "〈Twinkle〉是 A B A",
  },
  {
    kicker: '8.1', title: "二段式與三段式", sub: "A B，與 A B A",
    body: `
      <p class="lede">最簡單的兩種曲式有兩個或三個段落。</p>
      ${tbl(['form', 'letters', "發生了什麼"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>二段式</b>聽起來像一問一答。每個段落常常會重複：A A B B。</p>
      <p><b>三段式</b>像三明治：對比的 B 夾在兩片 A 之間。許多搖籃曲、小步舞曲和流行抒情歌都是三段式。</p>
      <p>要分辨它們，聽結尾：開頭的音樂有回來嗎？</p>`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "二段式與三段式",
  },
  {
    kicker: '8.2', title: "輪旋曲式，以及主題與變奏", sub: "一個回來的主題，一個改變的主題",
    body: `
      <p class="lede">有兩種比較長的曲式是圍繞著一個主要主題建構的。</p>
      ${tbl(['form', 'letters', "發生了什麼"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>在<b>輪旋曲式</b>中，A 是像副歌一樣讓你一直回到的主題；B 和 C 是旁邊的小旅程。</p>
      <p>在<b>主題與變奏</b>中，先呈現主題，然後帶著改變重複：新的節奏、裝飾、小調、新的樂器。你仍然能認出底下的旋律。莫札特寫過十二首以〈Twinkle, Twinkle〉旋律為主題的變奏曲（K. 265，約 1781–82 年）。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "主題，第一句" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "一段八分音符的變奏（為這本書而寫）" })}`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "一首輪旋曲和一組變奏",
  },
  {
    kicker: '8.3', title: "主歌與副歌", sub: "大多數流行歌曲的曲式",
    body: `
      <p class="lede">大多數流行、搖滾、鄉村和嘻哈歌曲都使用<b>主歌–副歌曲式</b>。</p>
      ${tbl(['section', "它是什麼"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>一種典型的順序：${M.SONG.map(s => s[0]).join(', ')}。副歌出現 ${M.choruses} 次，所以它是大家記得、跟著唱的部分。</p>
      <p>主歌共用同樣的音樂，但用新的歌詞來說故事。橋段帶來對比，讓最後一次副歌聽起來很新鮮。用字母來寫，不算前奏和尾奏，這首歌是 ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}。</p>`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "一首主歌–副歌歌曲",
  },
  {
    kicker: '8.4', title: "12 小節藍調", sub: "一個和弦模式，支撐著成千上萬首歌",
    body: `
      <p class="lede"><b>藍調</b>於 1800 年代後期和 1900 年代初期，從美國南方非裔美國人的勞動歌曲和靈歌中發展出來。它最有名的曲式是 <b>12 小節藍調</b>：十二個小節，只用三個和弦。</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>在 ${M.BLUES.length} 個小節中，I 佔 ${M.bars('I')} 個，IV 佔 ${M.bars('IV')} 個，V 佔 ${M.bars('V')} 個。歌詞也常常照著這些句子走：唱一句，重複一次，再用另一句回應。</p>
      <p>爵士、搖滾樂和節奏藍調都是從它發展出來的；早期的搖滾樂歌曲一再使用這個 12 小節的模式。</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "C 調的 12 小節藍調" })}`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "十二個小節，三個和弦",
  },
  {
    kicker: '8.5', title: "跨越時間的風格", sub: "音樂時期與類型",
    body: `
      <p class="lede"><b>風格</b>或<b>類型</b>是一個共享某些特徵的音樂家族：它的樂器、節奏、曲式，以及它是為哪些人創作的。</p>
      ${tbl(["西方古典音樂的時期", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["流行風格", "成形於", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "1800 年代後期–1900 年代初期" : n === 'jazz' ? "1900 年代初期" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>每一種文化也都有自己的傳統：印尼由銅鑼組成的甘美朗樂團、墨西哥的馬利亞契樂團、西非的會說話的鼓。當你遇到不熟悉的音樂時，要問：是誰創作的？為了什麼場合？它用了哪些樂器、節奏和曲式？</p>`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "時期與類型",
  },
];

export const PLATES = {
  twinkleForm: { text: "分成段落的〈Twinkle, Twinkle〉。", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}曲式：${d}。`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "輪旋曲式：A 主題在新的段落之間回來。", facts: () => [['letters', M.RONDO.join(' ')], ["聽到 A 的次數", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "主題與變奏：先是主題，然後是它改變後的版本。", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "一首主歌–副歌歌曲，每個段落畫得跟它持續的時間一樣長。", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "12 小節藍調：三句，每句四小節。", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "西方古典音樂的各個時期，年代取概數。", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "四種流行風格，以及各自大約成形的時間。", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};

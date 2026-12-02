// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["熱", 'cross', 'buns,', 'hot', 'cross', 'buns,', "一個", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "第 5 章", title: "節拍與節奏", sub: "穩定的脈動,以及疊在它上面的長短聲音",
    body: `
      <p class="lede">音樂會隨著時間流動。幾乎每首歌的底下,都有一個穩定的<b>拍子</b>。</p>
      <p>聽聽看。鼓每一拍敲一下:一分鐘敲 ${M.BPM} 下。跟著它輕拍你的膝蓋。</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "播放拍子" })}
      <p>這一章會學:拍子、節奏、怎麼讀音符和休止符、拍子的分組,以及快和慢。</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "穩定的拍子",
  },
  {
    kicker: "5.1 · K–2 年級", title: "拍子", sub: "穩定,像心跳一樣",
    body: `
      <p class="lede"><b>拍子</b>是你在音樂裡感覺到的穩定脈動。</p>
      <p>它一直走下去,每一下的距離都一樣,就像你的心跳或時鐘的滴答聲。你可以拍手、輕敲,或跟著它踏步。</p>
      <p><b>節拍器</b>能保持穩定的拍子。每一拍,它就擺動一次。這裡設定為每分鐘 ${M.BPM} 拍。</p>
      <p>我們常常四拍四拍地數:1、2、3、4,1、2、3、4。</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "節拍器與拍子",
  },
  {
    kicker: "5.2 · K–2 年級", title: "節奏", sub: "疊在拍子上的長短聲音",
    body: `
      <p class="lede"><b>節奏</b>是音樂裡長短聲音組成的樣式。</p>
      <p>配合拍子,說「Hot cross buns」。「Hot」和「cross」各佔一拍。「Buns」比較長:它持續 ${beats(M.VAL.h)}。</p>
      <p>拍子保持穩定(藍色)。節奏會變化(紅色)。這幾個字合起來共 ${M.total(M.BUNS)} 拍。</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns:E D C,E D C,接著八個快速的音,最後 E D C" })}
      <p>歌詞通常跟著歌的節奏走。拍出歌詞,就是在拍出節奏。</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "Hot Cross Buns,疊在拍子上",
  },
  {
    kicker: "5.3 · 1–3 年級", title: "音符與休止符", sub: "每個聲音持續多久",
    body: `
      <p class="lede">音符的形狀告訴我們它持續多久。</p>
      <ul class="rules">
        <li><b>四分音符</b>持續 ${beats(M.VAL.q)}。唸「ta」。</li>
        <li>兩個<b>八分音符</b>共佔一拍:每個持續半拍。唸「ti-ti」。</li>
        <li><b>二分音符</b>持續 ${beats(M.VAL.h)}。</li>
        <li><b>全音符</b>持續 ${beats(M.VAL.w)}。</li>
        <li><b>四分休止符</b>是 ${beats(1)}的安靜。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "四分音符、兩個八分音符、二分音符;四分音符、四分休止符、二分音符;全音符" })}
      <p>休止符也是節奏的一部分:即使沒有人演奏,拍子仍然繼續走。</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "五種時值,各自排在它們的拍子上",
  },
  {
    kicker: "5.4 · 2–4 年級", title: "拍子的分組", sub: "小節、小節線與拍號",
    body: `
      <p class="lede">拍子會分成一組一組。每組的第一拍是<b>強拍</b>。</p>
      <p>在樂譜上,<b>小節線</b>把音樂分成一個個<b>小節</b>。每個小節裡有一組拍子。</p>
      <p><b>4/4</b> 拍的一個小節有 ${M.METERS[0][0]} 拍:強、弱、弱、弱。進行曲常常是 4 拍一組。</p>
      <p><b>3/4</b> 拍有 ${M.METERS[1][0]}:強、弱、弱。華爾滋是 3 拍一組。</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "播放 4/4" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "播放 3/4" })}
      <p>拍號上面的數字,告訴我們每個小節有幾拍。</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "4 拍一組和 3 拍一組",
  },
  {
    kicker: "5.5 · K–3 年級", title: "快與慢", sub: 'tempo',
    body: `
      <p class="lede"><b>速度</b>是拍子走得多快或多慢。</p>
      <p>音樂家用每分鐘幾拍來數速度。數字越大,拍子越快。</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>:${m},每分鐘約 ${b} 拍</li>`).join('')}</ul>
      <p>在 ${M.RUN} 秒裡,慢的節拍器擺動 ${M.beatsIn(M.TEMPI[0][2], M.RUN)} 次,快的擺動 ${M.beatsIn(M.TEMPI[2][2], M.RUN)} 次。</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot Cross Buns,慢速" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot Cross Buns,快速" })}
      <p>同一首歌可以快,也可以慢。快的速度可能讓人覺得開心或忙碌;慢的速度,則讓人覺得平靜或悲傷。</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo、andante、allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "每個半拍" : v === 'r' ? "1 拍的安靜" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "每一拍敲一下。", facts: () => [["每分鐘幾拍", `${M.BPM}`]] },
  beats: { text: "每個方塊是一拍。紅色的是現在這一拍。", facts: s => [['beat', `第 ${M.beatAt(s.c).b % 8 + 1} 個,共 8 個`]] },
  metronome: { text: "每一拍,它就擺動一次。", facts: () => [["每分鐘幾拍", `${M.BPM}`], ["一拍", `${M.BEAT} s`]] },
  steady: { text: "穩定:每一拍相隔的距離都一樣。", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "拍子在歌詞下面穩定地走著。", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "長短不同的聲音:歌詞的節奏。", facts: () => [["短(1 拍)", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["長(2 拍)", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "歌現在唱到的地方。", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "四分音符:「ta」。"),
  eighths: val('e', "一拍裡有兩個八分音符:「ti-ti」。"),
  half: val('h', "二分音符:持續兩拍。"),
  rest: val('r', "四分休止符:一拍的安靜。"),
  whole: val('w', "全音符:持續四拍。"),
  playhead2: { text: "一拍一拍地跟著數。", facts: () => [["共幾拍", `${M.READ_BEATS}`]] },
  four: { text: "4/4:一個小節有四拍。", facts: () => [['strong', "第 1 拍"], ['weak', "第 2、3、4 拍"]] },
  three: { text: "3/4:一個小節有三拍。", facts: () => [['strong', "第 1 拍"], ['weak', "第 2、3 拍"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["每分鐘幾拍", `${b}`], [`${M.RUN} 秒內的拍數`, `${M.beatsIn(b, M.RUN)}`]] }])),
};

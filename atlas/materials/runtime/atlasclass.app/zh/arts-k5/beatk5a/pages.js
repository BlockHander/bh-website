// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["热", 'cross', 'buns,', 'hot', 'cross', 'buns,', "一个", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "第 5 章", title: "节拍和节奏", sub: "稳定的拍子，以及拍子上方长短不一的声音",
    body: `
      <p class="lede">音乐在时间里前进。几乎每首歌下面，都有一个稳定的<b>拍子</b>。</p>
      <p>听。鼓每一拍敲一下：每分钟敲 ${M.BPM} 下。跟着它拍拍你的膝盖。</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "播放拍子" })}
      <p>这一章会学：拍子、节奏、怎样读音符和休止符、成组的拍子，以及快和慢。</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "稳定的拍子",
  },
  {
    kicker: "5.1 · K–2年级", title: "节拍", sub: "稳定，像心跳一样",
    body: `
      <p class="lede"><b>拍子</b>是你在音乐里感受到的稳定的脉动。</p>
      <p>它一下接一下，间隔相同，像你的心跳或钟的滴答声。你可以拍手、敲桌子，或者踏步跟着它走。</p>
      <p><b>节拍器</b>能保持稳定的拍子。每一拍，它摆动一次。这里设定为每分钟 ${M.BPM} 拍。</p>
      <p>我们常常四拍四拍地数：1，2，3，4，1，2，3，4。</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "节拍器和拍子",
  },
  {
    kicker: "5.2 · K–2年级", title: "节奏", sub: "拍子上方的长短声音",
    body: `
      <p class="lede"><b>节奏</b>是音乐里长短声音组成的模式。</p>
      <p>跟着拍子念“Hot cross buns”。“Hot”和“cross”各占一拍。“Buns”更长：它持续 ${beats(M.VAL.h)}。</p>
      <p>拍子保持稳定（蓝色）。节奏在变化（红色）。这些词合起来共 ${M.total(M.BUNS)} 拍。</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns：E D C，E D C，然后八个快音，再 E D C" })}
      <p>歌词通常跟着歌曲的节奏走。把歌词拍出来，你就是在拍节奏。</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "Hot cross buns，在拍子上方",
  },
  {
    kicker: "5.3 · 1–3年级", title: "音符和休止符", sub: "每个声音持续多久",
    body: `
      <p class="lede">音符的形状告诉我们它持续多久。</p>
      <ul class="rules">
        <li><b>四分音符</b>持续 ${beats(M.VAL.q)}。读作“ta”。</li>
        <li>两个<b>八分音符</b>共占一拍：每个持续半拍。读作“ti-ti”。</li>
        <li><b>二分音符</b>持续 ${beats(M.VAL.h)}。</li>
        <li><b>全音符</b>持续 ${beats(M.VAL.w)}。</li>
        <li><b>四分休止符</b>是 ${beats(1)}的安静。</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "四分音符、两个八分音符、二分音符；四分音符、四分休止符、二分音符；全音符" })}
      <p>休止符也是节奏的一部分：即使没有人演奏，拍子也在继续。</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "五种时值，各自排在它的拍子上方",
  },
  {
    kicker: "5.4 · 2–4年级", title: "成组的拍子", sub: "小节、小节线和拍号",
    body: `
      <p class="lede">拍子是成组出现的。每一组的第一拍是<b>强</b>拍。</p>
      <p>在乐谱上，<b>小节线</b>把音乐分成一个个<b>小节</b>。每个小节装一组拍子。</p>
      <p>在 <b>4/4</b> 拍里，每小节有 ${M.METERS[0][0]} 拍：强、弱、弱、弱。进行曲常用 4 拍。</p>
      <p>在 <b>3/4</b> 拍里，有 ${M.METERS[1][0]}：强、弱、弱。华尔兹是 3 拍的。</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "播放 4/4" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "播放 3/4" })}
      <p>拍号上面的数字告诉我们每小节有几拍。</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "4 拍一组和 3 拍一组",
  },
  {
    kicker: "5.5 · K–3年级", title: "快和慢", sub: 'tempo',
    body: `
      <p class="lede"><b>速度</b>是拍子走得快还是慢。</p>
      <p>音乐家用每分钟多少拍来数速度。数字越大，拍子越快。</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>：${m}，大约每分钟 ${b} 拍</li>`).join('')}</ul>
      <p>在 ${M.RUN} 秒里，慢的节拍器摆动 ${M.beatsIn(M.TEMPI[0][2], M.RUN)} 次，快的摆动 ${M.beatsIn(M.TEMPI[2][2], M.RUN)} 次。</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot cross buns，慢速" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot cross buns，快速" })}
      <p>同一首歌可以快，也可以慢。快的速度可能让人觉得开心或忙碌；慢的速度，则让人觉得平静或伤感。</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo、andante、allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "每个半拍" : v === 'r' ? "1 拍的安静" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "每一拍敲一下。", facts: () => [["每分钟的拍数", `${M.BPM}`]] },
  beats: { text: "每个方块是一拍。红色的是现在这一拍。", facts: s => [['beat', `${M.beatAt(s.c).b % 8 + 1} / 8`]] },
  metronome: { text: "每一拍，它摆动一次。", facts: () => [["每分钟的拍数", `${M.BPM}`], ["一拍", `${M.BEAT} s`]] },
  steady: { text: "稳定：每一拍间隔相同。", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "拍子一直继续，稳稳地在歌词下面。", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "长短不一的声音：歌词的节奏。", facts: () => [["短（1 拍）", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["长（2 拍）", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "歌现在唱到哪里。", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "四分音符：“ta”。"),
  eighths: val('e', "一拍里的两个八分音符：“ti-ti”。"),
  half: val('h', "二分音符：持续两拍。"),
  rest: val('r', "四分休止符：一拍的安静。"),
  whole: val('w', "全音符：持续四拍。"),
  playhead2: { text: "一拍一拍地跟着数。", facts: () => [["拍，一共", `${M.READ_BEATS}`]] },
  four: { text: "4/4：每小节四拍。", facts: () => [['strong', "第 1 拍"], ['weak', "第 2、3、4 拍"]] },
  three: { text: "3/4：每小节三拍。", facts: () => [['strong', "第 1 拍"], ['weak', "第 2、3 拍"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["每分钟的拍数", `${b}`], [`${M.RUN} 秒内的拍数`, `${M.beatsIn(b, M.RUN)}`]] }])),
};

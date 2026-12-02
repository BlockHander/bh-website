// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every song and section comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
// a melody written as measures of four beats: barlines put back between the model's notes
const bars = src => { const out = []; let t = 0; for (const tok of src.split(' ')) { if (t && t % 4 === 0) out.push('|'); out.push(tok); t += { w: 4, h: 2, q: 1, e: 0.5 }[tok.at(-1)]; } return out.join(' '); };
const TW = M.PHRASES.map(p => p.play).join(' ');

export const PAGES = [
  {
    kicker: "第8章", title: "音乐曲式", sub: "相同和不同：反复、AB、ABA、轮唱",
    body: `
      <p class="lede"><b>曲式</b>是一首音乐的计划：哪些部分相同，哪些部分不同。</p>
      <p>我们用字母给各部分起名。第一部分是 <b>A</b>。新的东西是 <b>B</b>。第一部分回来时，又是 <b>A</b>。</p>
      <p>听一听什么回来了。听到熟悉的部分，就像又见到了朋友。</p>
      <p>${listen(TW, { bpm: 140, text: "《Twinkle, Twinkle, Little Star》：A、B、A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A、B、A",
  },
  {
    kicker: "8.1 · K–2年级", title: "相同和不同", sub: "乐句：音乐的句子",
    body: `
      <p class="lede"><b>乐句</b>是音乐的句子。它在你会换气的地方结束。</p>
      <p>《Twinkle, Twinkle, Little Star》有 ${M.PHRASES.length} 个乐句。有些<b>相同</b>。有些<b>不同</b>。</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `第 ${i + 1} 句和第 ${i + 2} 句，标为 ${M.PHRASES[i].kind} 和 ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>第 ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} 句和第 ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} 句彼此相同。最后两句和前两句相同。</p>
      <p>在图里，相同的乐句，珠子的颜色也相同。珠子越高，音越高。</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "《Twinkle, Twinkle》的六个乐句",
  },
  {
    kicker: "8.2 · 2–3年级", title: "反复记号", sub: "再演奏一遍",
    body: `
      <p class="lede"><b>反复记号</b>告诉你把某一部分再演奏一遍。</p>
      <p>它是一条粗小节线和一条细小节线，加上两个点。点朝着要反复的音乐。奏到结束反复记号，回到开始反复记号，把那一部分再奏一遍。</p>
      <p>在图里，《Hot Cross Buns》的第一小节夹在反复记号之间。谱上写了三个小节，却演奏了四个。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "完整写出的《Hot Cross Buns》：第一小节两遍，再加两小节" })}
      <p>用反复记号，同样的音乐就不用写两遍了。</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "第 1 小节，两遍",
  },
  {
    kicker: "8.3 · 2–4年级", title: "AB 曲式", sub: "两个不同的部分",
    body: `
      <p class="lede"><b>AB 曲式</b>的乐曲有两个部分，它们不同。它也叫<b>二部</b>曲式，“二”就是两个的意思。</p>
      <p>这是为这一页写的一支短曲。</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "先 A 后 B" })}</p>
      <p>A 部分平稳地用均匀的拍子进行，在同样的三个音上上上下下。B 部分不同：音更快，爬得更高。</p>
      <p>听一听变化。新的部分可以有新的音、新的节奏，或新的感觉。</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A，然后 B",
  },
  {
    kicker: "8.4 · 2–4年级", title: "ABA 曲式", sub: "出去，又回到家",
    body: `
      <p class="lede">在 <b>ABA 曲式</b>里，第一部分在结尾回来。它也叫<b>三部</b>曲式，“三”就是三个的意思。</p>
      <p>《Twinkle, Twinkle, Little Star》是 ABA 曲式。</p>
      <ul class="rules">
        <li><b>A</b>：“Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>：“Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>：“Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA 像一次旅行：离开家，去一个新地方，再回到家。</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle：A、B、A",
  },
  {
    kicker: "8.5 · 3–5年级", title: "轮唱", sub: "同一段旋律，在不同的时间开始",
    body: `
      <p class="lede">在<b>轮唱</b>里，大家唱同一段旋律，但在不同的时间开始。</p>
      <p>在《Frère Jacques》（《Are You Sleeping?》）里，每隔 ${M.ENTRY} 个小节，就有一个新的声部开始。一组唱“Brother John,”的时候，下一组正开始唱“Are you sleeping?”</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "《Frère Jacques》前四个小节，作为轮唱：第二声部休息两个小节，然后开始" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "一个声部" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "两个声部，作为轮唱" })}</p>
      <p>这段旋律写得很巧，各部分重叠时刚好配合。有 ${M.VOICES} 个声部时，这首歌持续 ${M.MEASURES} 个小节，而不是 ${M.FRERE.length} 个。</p>
      <p>《Row, Row, Row Your Boat》也是一首轮唱。</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "三个声部的《Frère Jacques》",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "第一部分。", facts: () => [['letter', 'A']] },
  openB: { text: "新的东西。", facts: () => [['letter', 'B']] },
  openA2: { text: "第一部分回来了。", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["和……相同", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "《Hot Cross Buns》，第一小节在反复记号里面。", facts: () => [['written', "3 个小节"], ['played', "4 个小节"]] },
  notes: { text: "每个音响起时变红。", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "开始和结束反复记号：点朝着要反复的音乐。", facts: () => [['repeat', "第 1 小节"]] },
  playhead: { text: "演奏者现在在哪里。", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["第几遍", `${w.pass}`]]; } },
  sectionA: { text: "第一个想法。", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "另一个想法。", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "音乐现在在哪里。", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A：第一部分。", facts: () => [['phrases', "1 和 2"]] },
  abaB: { text: "B：中间部分，不同。", facts: () => [['phrases', "3 和 4"]] },
  abaA2: { text: "A 又来了：和第一部分相同。", facts: () => [['phrases', "5 和 6"]] },
  home: { text: "第一部分在结尾回来。", facts: () => [['form', 'ABA'], ["又称", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `第 ${v + 1} 声部。`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["从这个小节开始", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "尚未" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "同时唱不同的词，而且配合得上。", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};

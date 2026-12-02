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
    kicker: "第 8 章", title: "音樂曲式", sub: "相同與不同:反覆、AB、ABA、輪唱",
    body: `
      <p class="lede"><b>曲式</b>是一首樂曲的規劃:哪些部分相同,哪些部分不同。</p>
      <p>我們用字母來替各個部分命名。第一部分是 <b>A</b>。新出現的東西是 <b>B</b>。第一部分回來時,又是 <b>A</b>。</p>
      <p>仔細聽什麼回來了。聽到熟悉的部分,就像再次見到朋友。</p>
      <p>${listen(TW, { bpm: 140, text: "「Twinkle, Twinkle, Little Star」:A、B、A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A、B、A",
  },
  {
    kicker: "8.1 · K–2 年級", title: "相同與不同", sub: "樂句:音樂的句子",
    body: `
      <p class="lede"><b>樂句</b>是音樂的句子。它在你換氣的地方結束。</p>
      <p>「Twinkle, Twinkle, Little Star」有 ${M.PHRASES.length} 個樂句。有些<b>相同</b>。有些<b>不同</b>。</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `第 ${i + 1} 句和第 ${i + 2} 句,標為 ${M.PHRASES[i].kind} 和 ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>第 ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} 句和第 ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} 句彼此相同。最後兩句和前兩句相同。</p>
      <p>在圖裡,相同的樂句,串珠的顏色也相同。越高的串珠,是越高的音。</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "「Twinkle, Twinkle」的六個樂句",
  },
  {
    kicker: "8.2 · 2–3 年級", title: "反覆記號", sub: "再演奏一次",
    body: `
      <p class="lede"><b>反覆記號</b>告訴你,某一部分要再演奏一次。</p>
      <p>它是一條粗線和一條細線的小節線,加上兩個點。這兩個點朝向要反覆的音樂。演奏到結尾反覆記號,就回到開頭反覆記號,把那一部分再演奏一次。</p>
      <p>在圖裡,「Hot Cross Buns」的第一個小節放在反覆記號之間。譜上寫了三個小節,但演奏了四個。</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "Hot Cross Buns 完整寫出來:第一個小節兩次,然後再兩個小節" })}
      <p>反覆記號讓我們不必把同樣的音樂寫兩次。</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "第 1 小節,兩次",
  },
  {
    kicker: "8.3 · 2–4 年級", title: "AB 曲式", sub: "兩個不同的部分",
    body: `
      <p class="lede"><b>AB 曲式</b>的樂曲有兩個部分,而且它們不一樣。它也叫做<b>二段式</b>,意思是兩段。</p>
      <p>這裡有一首為這一頁寫的短曲。</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "先 A 再 B" })}</p>
      <p>A 段以平穩的拍子進行,在同樣的三個音上上下下。B 段不同:音更快,而且爬得更高。</p>
      <p>仔細聽變化。新的一段,可以有新的音、新的節奏,或新的感覺。</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A,然後 B",
  },
  {
    kicker: "8.4 · 2–4 年級", title: "ABA 曲式", sub: "離開,再回到家",
    body: `
      <p class="lede">在 <b>ABA 曲式</b>裡,第一部分在結尾時又回來。它也叫做<b>三段式</b>,意思是三段。</p>
      <p>「Twinkle, Twinkle, Little Star」就是 ABA 曲式。</p>
      <ul class="rules">
        <li><b>A</b>:“Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>:“Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>:“Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA 就像一趟旅行:離開家,去一個新的地方,然後再回到家。</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle:A、B、A",
  },
  {
    kicker: "8.5 · 3–5 年級", title: "輪唱", sub: "同一段旋律,在不同的時間開始",
    body: `
      <p class="lede">在<b>輪唱</b>裡,每個人唱同一段旋律,但在不同的時間開始。</p>
      <p>在「Frère Jacques」(「Are You Sleeping?」)裡,每隔 ${M.ENTRY} 個小節就有一個新的聲部開始。當一組唱著“Brother John”時,下一組正開始唱“Are you sleeping?”</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "Frère Jacques 前四個小節的輪唱:第二聲部休息兩個小節,然後開始" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "一個聲部" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "兩個聲部,輪唱" })}</p>
      <p>這段旋律是這樣寫的:各個部分重疊時,會剛好合在一起。有 ${M.VOICES} 個聲部時,這首歌持續 ${M.MEASURES} 個小節,而不是 ${M.FRERE.length} 個。</p>
      <p>「Row, Row, Row Your Boat」也是一首輪唱。</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "「Frère Jacques」的三個聲部",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "第一部分。", facts: () => [['letter', 'A']] },
  openB: { text: "新的東西。", facts: () => [['letter', 'B']] },
  openA2: { text: "第一部分回來了。", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["和它相同:", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "「Hot Cross Buns」,第一個小節在反覆記號之間。", facts: () => [['written', "3 個小節"], ['played', "4 個小節"]] },
  notes: { text: "每個音符響起時會變紅。", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "開頭和結尾的反覆記號:兩個點朝向要反覆的音樂。", facts: () => [['repeat', "第 1 小節"]] },
  playhead: { text: "演奏者現在的位置。", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["第幾次演奏", `${w.pass}`]]; } },
  sectionA: { text: "第一個想法。", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "不一樣的想法。", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "音樂現在的位置。", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A:第一部分。", facts: () => [['phrases', "1 和 2"]] },
  abaB: { text: "B:中間的部分,不一樣。", facts: () => [['phrases', "3 和 4"]] },
  abaA2: { text: "又是 A:和第一部分一樣。", facts: () => [['phrases', "5 和 6"]] },
  home: { text: "第一部分在結尾時回來。", facts: () => [['form', 'ABA'], ["又稱為", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `聲部 ${v + 1}。`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["從這個小節開始:", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "尚未" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "同一時間唱不同的歌詞,而且合得起來。", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};

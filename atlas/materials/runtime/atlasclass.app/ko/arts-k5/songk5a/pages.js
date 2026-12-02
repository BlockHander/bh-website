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
    kicker: "8장", title: "음악의 형식", sub: "같음과 다름: 되풀이, AB, ABA, 돌림노래",
    body: `
      <p class="lede"><b>형식</b>은 음악 작품의 설계도입니다. 어느 부분이 같고 어느 부분이 다른지를 보여 줍니다.</p>
      <p>부분은 글자로 이름을 붙입니다. 첫 번째 부분은 <b>A</b>입니다. 새로운 것은 <b>B</b>입니다. 첫 번째 부분이 다시 돌아오면 다시 <b>A</b>입니다.</p>
      <p>다시 돌아오는 것을 귀 기울여 들어 보세요. 아는 부분이 다시 들리면 친구를 다시 만난 것 같습니다.</p>
      <p>${listen(TW, { bpm: 140, text: "“Twinkle, Twinkle, Little Star”: A, B, A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A, B, A",
  },
  {
    kicker: "8.1 · K–2학년", title: "같음과 다름", sub: "악구: 음악의 문장",
    body: `
      <p class="lede"><b>악구</b>는 음악의 문장입니다. 숨을 쉬는 곳에서 끝납니다.</p>
      <p>“Twinkle, Twinkle, Little Star”에는 악구가 ${M.PHRASES.length}개 있습니다. 어떤 것은 <b>같고</b> 어떤 것은 <b>다릅니다</b>.</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `악구 ${i + 1}번, ${i + 2}번: 글자 ${M.PHRASES[i].kind}, ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>서로 같은 악구: ${M.PHRASES.findIndex(p => p.kind === 'c') + 1}번과 ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1}번. 마지막 두 악구는 처음 두 악구와 같습니다.</p>
      <p>그림에서는 서로 같은 악구가 같은 색의 구슬로 나타납니다. 구슬이 높이 있을수록 높은 음입니다.</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "“Twinkle, Twinkle”의 악구 6개",
  },
  {
    kicker: "8.2 · 2–3학년", title: "도돌이표", sub: "다시 연주하기",
    body: `
      <p class="lede"><b>도돌이표</b>는 한 부분을 다시 연주하라는 뜻입니다.</p>
      <p>굵은 세로줄과 가는 세로줄에 점 2개가 붙은 모양입니다. 점은 되풀이할 음악 쪽을 향합니다. 끝 도돌이표까지 연주한 뒤 시작 도돌이표로 돌아가서 그 부분을 한 번 더 연주합니다.</p>
      <p>그림에서는 “Hot Cross Buns”의 첫 마디가 도돌이표 사이에 있습니다. 3마디가 적혀 있지만 4마디가 연주됩니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "Hot Cross Buns를 모두 적은 것: 첫 마디를 2번, 그다음 2마디 더" })}
      <p>도돌이표는 같은 음악을 두 번 적는 수고를 덜어 줍니다.</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "1마디, 2번",
  },
  {
    kicker: "8.3 · 2–4학년", title: "AB 형식", sub: "서로 다른 두 부분",
    body: `
      <p class="lede"><b>AB 형식</b>의 곡은 두 부분으로 되어 있고, 두 부분이 서로 다릅니다. 둘을 뜻하는 말에서 온 이름으로 <b>이부 형식</b>(binary)이라고도 합니다.</p>
      <p>여기 이 페이지를 위해 만든 짧은 곡이 있습니다.</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "A, 그다음 B" })}</p>
      <p>A 부분은 같은 세 음을 오르내리며 고른 박으로 부드럽게 움직입니다. B 부분은 다릅니다. 더 빠른 음들이 더 높이 올라갑니다.</p>
      <p>바뀌는 순간을 귀 기울여 들어 보세요. 새 부분에는 새로운 음, 새로운 리듬, 새로운 느낌이 있을 수 있습니다.</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A, 그다음 B",
  },
  {
    kicker: "8.4 · 2–4학년", title: "ABA 형식", sub: "멀리 갔다가 집으로 돌아옴",
    body: `
      <p class="lede"><b>ABA 형식</b>에서는 첫 번째 부분이 끝에 다시 돌아옵니다. 셋을 뜻하는 말에서 온 이름으로 <b>삼부 형식</b>(ternary)이라고도 합니다.</p>
      <p>“Twinkle, Twinkle, Little Star”는 ABA 형식입니다.</p>
      <ul class="rules">
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>: “Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA는 여행과 같습니다. 집을 떠나 새로운 곳에 갔다가 다시 집으로 돌아옵니다.</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle: A, B, A",
  },
  {
    kicker: "8.5 · 3–5학년", title: "돌림노래", sub: "하나의 선율, 서로 다른 때에 시작",
    body: `
      <p class="lede"><b>돌림노래</b>에서는 모두가 같은 선율을 부르지만 시작하는 때가 다릅니다.</p>
      <p>“Frère Jacques”(“Are You Sleeping?”)에서는 ${M.ENTRY}마디마다 새 성부가 시작됩니다. 한 모둠이 “Brother John,”을 부르는 동안 다음 모둠은 “Are you sleeping?”을 시작합니다.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "돌림노래로 부르는 Frère Jacques의 처음 4마디: 두 번째 성부는 2마디를 쉰 뒤 시작합니다" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "한 성부" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "돌림노래로 부르는 2성부" })}</p>
      <p>선율은 부분들이 겹칠 때 서로 어울리도록 쓰여 있습니다. 성부가 ${M.VOICES}개이면 노래는 ${M.FRERE.length}마디가 아니라 ${M.MEASURES}마디 동안 이어집니다.</p>
      <p>“Row, Row, Row Your Boat”도 돌림노래입니다.</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "3성부로 부르는 “Frère Jacques”",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "첫 번째 부분.", facts: () => [['letter', 'A']] },
  openB: { text: "새로운 부분.", facts: () => [['letter', 'B']] },
  openA2: { text: "첫 번째 부분이 다시 돌아옴.", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["같은 것", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "첫 마디가 도돌이표 안에 있는 “Hot Cross Buns”.", facts: () => [['written', "3마디"], ['played', "4마디"]] },
  notes: { text: "음마다 소리가 날 때 빨갛게 바뀝니다.", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "시작 도돌이표와 끝 도돌이표: 점은 되풀이할 음악 쪽을 향합니다.", facts: () => [['repeat', "1마디"]] },
  playhead: { text: "연주자의 현재 위치.", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["반복 회차", `${w.pass}`]]; } },
  sectionA: { text: "첫 번째 생각.", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "다른 생각.", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "음악의 현재 위치.", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A: 첫 번째 부분.", facts: () => [['phrases', "1과 2"]] },
  abaB: { text: "B: 가운데 부분, 다름.", facts: () => [['phrases', "3과 4"]] },
  abaA2: { text: "다시 A: 첫 번째 부분과 같음.", facts: () => [['phrases', "5와 6"]] },
  home: { text: "첫 번째 부분이 끝에 다시 돌아옵니다.", facts: () => [['form', 'ABA'], ["다른 이름", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `성부 ${v + 1}.`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["시작하는 마디", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "아직" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "같은 때에 서로 다른 가사를 부르는데도 어울립니다.", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};

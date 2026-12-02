// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["뜨거운 것", 'cross', 'buns,', 'hot', 'cross', 'buns,', "하나", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "5장", title: "박과 리듬", sub: "일정한 맥박과 그 위의 긴 소리, 짧은 소리",
    body: `
      <p class="lede">음악은 시간 속에서 움직입니다. 거의 모든 노래 밑에는 일정한 <b>박</b>이 있습니다.</p>
      <p>잘 들어 보세요. 북은 박마다 한 번씩 칩니다. 1분에 ${M.BPM}번 칩니다. 북소리에 맞춰 무릎을 두드려 보세요.</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "박 연주하기" })}
      <p>이 단원에서는 박, 리듬, 음표와 쉼표 읽는 법, 박의 묶음, 빠르기와 느리기를 배웁니다.</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "일정한 박",
  },
  {
    kicker: "5.1 · K–2학년", title: "박자", sub: "심장 박동처럼 일정하게",
    body: `
      <p class="lede"><b>박</b>은 음악에서 느끼는 일정한 맥박입니다.</p>
      <p>박은 같은 간격으로 계속 이어집니다. 심장 박동이나 시계 초침 소리와 같습니다. 박에 맞춰 손뼉을 치거나, 두드리거나, 행진할 수 있습니다.</p>
      <p><b>메트로놈</b>은 일정한 박을 알려 줍니다. 박마다 한 번씩 흔들립니다. 여기서는 1분에 ${M.BPM}박으로 맞춰 두었습니다.</p>
      <p>박은 보통 4개씩 묶어 셉니다: 1, 2, 3, 4, 1, 2, 3, 4.</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "메트로놈과 박",
  },
  {
    kicker: "5.2 · K–2학년", title: "리듬", sub: "박 위의 긴 소리와 짧은 소리",
    body: `
      <p class="lede"><b>리듬</b>은 음악에서 긴 소리와 짧은 소리가 이루는 무늬입니다.</p>
      <p>박에 맞춰 “Hot cross buns”를 말해 보세요. “Hot”과 “cross”는 각각 한 박입니다. “Buns”는 더 길어서 ${beats(M.VAL.h)} 동안 이어집니다.</p>
      <p>박은 일정하게 유지됩니다(파란색). 리듬은 달라집니다(빨간색). 이 말들은 모두 합해서 ${M.total(M.BUNS)}박입니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns: E D C, E D C, 이어서 빠른 음 8개, 그다음 E D C" })}
      <p>노랫말은 보통 노래의 리듬을 따릅니다. 노랫말에 맞춰 손뼉을 치면 리듬을 치고 있는 것입니다.</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "박 위의 Hot cross buns",
  },
  {
    kicker: "5.3 · 1–3학년", title: "음표와 쉼표", sub: "각 소리가 이어지는 길이",
    body: `
      <p class="lede">음표의 모양은 그 음이 얼마나 길게 이어지는지 알려 줍니다.</p>
      <ul class="rules">
        <li><b>4분음표</b>는 ${beats(M.VAL.q)} 이어집니다. “ta”라고 말합니다.</li>
        <li><b>8분음표</b> 2개가 한 박을 나눠 가집니다. 각각 반 박씩 이어집니다. “ti-ti”라고 말합니다.</li>
        <li><b>2분음표</b>는 ${beats(M.VAL.h)} 이어집니다.</li>
        <li><b>온음표</b>는 ${beats(M.VAL.w)} 이어집니다.</li>
        <li><b>4분쉼표</b>는 ${beats(1)} 동안의 쉼입니다.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "4분음표, 8분음표 2개, 2분음표; 4분음표, 4분쉼표, 2분음표; 온음표" })}
      <p>쉼표도 리듬의 일부입니다. 아무도 연주하지 않아도 박은 계속 이어집니다.</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "5가지 길이, 각각 자기 박 위에",
  },
  {
    kicker: "5.4 · 2–4학년", title: "박의 묶음", sub: "마디, 마디선, 박자",
    body: `
      <p class="lede">박은 묶음으로 나뉩니다. 각 묶음의 첫 박이 <b>센</b> 박입니다.</p>
      <p>악보에서는 <b>마디선</b>이 음악을 <b>마디</b>로 나눕니다. 마디마다 한 묶음이 들어 있습니다.</p>
      <p><b>4/4</b>박자에서는 한 마디에 박이 ${M.METERS[0][0]}개 있습니다: 센 박, 약한 박, 약한 박, 약한 박. 행진곡은 흔히 4박자입니다.</p>
      <p><b>3/4</b>박자에서는 ${M.METERS[1][0]}: 센 박, 약한 박, 약한 박. 왈츠는 3박자입니다.</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "4/4 연주하기" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "3/4 연주하기" })}
      <p>박자표의 위쪽 숫자는 한 마디에 박이 몇 개 있는지 알려 줍니다.</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "4박 묶음과 3박 묶음",
  },
  {
    kicker: "5.5 · K–3학년", title: "빠르게와 느리게", sub: 'tempo',
    body: `
      <p class="lede"><b>빠르기</b>는 박이 얼마나 빠르거나 느리게 이어지는지를 말합니다.</p>
      <p>음악가들은 빠르기를 1분에 몇 박인지로 셉니다. 숫자가 클수록 박이 빠릅니다.</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>: ${m}, 1분에 약 ${b}박</li>`).join('')}</ul>
      <p>${M.RUN}초 동안 느린 메트로놈은 ${M.beatsIn(M.TEMPI[0][2], M.RUN)}번, 빠른 메트로놈은 ${M.beatsIn(M.TEMPI[2][2], M.RUN)}번 흔들립니다.</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot cross buns, 느리게" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot cross buns, 빠르게" })}
      <p>같은 노래도 빠르게 또는 느리게 연주할 수 있습니다. 빠른 빠르기는 즐겁거나 바쁘게 느껴지고, 느린 빠르기는 차분하거나 슬프게 느껴질 수 있습니다.</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo, andante, allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "각각 반 박" : v === 'r' ? "1박 동안의 쉼" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "박마다 한 번씩 칩니다.", facts: () => [["1분에 몇 박", `${M.BPM}`]] },
  beats: { text: "블록 하나가 한 박입니다. 빨간 블록이 지금 박입니다.", facts: s => [['beat', `8 중 ${M.beatAt(s.c).b % 8 + 1}`]] },
  metronome: { text: "박마다 한 번씩 흔들립니다.", facts: () => [["1분에 몇 박", `${M.BPM}`], ["한 박", `${M.BEAT} s`]] },
  steady: { text: "일정함: 모든 박이 같은 간격입니다.", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "박은 말 밑에서 일정하게 이어집니다.", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "긴 소리와 짧은 소리: 말의 리듬.", facts: () => [["짧게 (1박)", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["길게 (2박)", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "노래의 현재 위치.", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "4분음표: “ta.”"),
  eighths: val('e', "한 박 안의 8분음표 2개: “ti-ti.”"),
  half: val('h', "2분음표: 2박 동안 이어집니다."),
  rest: val('r', "4분쉼표: 한 박 동안 조용히 쉽니다."),
  whole: val('w', "온음표: 4박 동안 이어집니다."),
  playhead2: { text: "한 박씩 따라 세기.", facts: () => [["모두 합해서 몇 박", `${M.READ_BEATS}`]] },
  four: { text: "4/4: 한 마디에 4박.", facts: () => [['strong', "1박"], ['weak', "2, 3, 4박"]] },
  three: { text: "3/4: 한 마디에 3박.", facts: () => [['strong', "1박"], ['weak', "2, 3박"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["1분에 몇 박", `${b}`], [`${M.RUN}초 동안의 박 수`, `${M.beatsIn(b, M.RUN)}`]] }])),
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: "6단원", title: "음높이와 선율", sub: "높은 음과 낮은 음, 올라감과 내려감, 걸음과 도약",
    body: `
      <p class="lede">모든 음악 소리에는 <b>음높이</b>가 있습니다. 얼마나 높거나 낮은지를 말합니다.</p>
      <p><b>선율</b>은 음높이가 하나씩 이어진 줄기입니다. 노래에서 부르거나 흥얼거리는 부분입니다.</p>
      <p>그림은 “Twinkle, Twinkle, Little Star”를 점으로 그려 보여 줍니다. 높이 있는 점일수록 높은 음입니다. 빨간 선이 점들을 잇습니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star: C C G G A A G, F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "점으로 나타낸 선율",
  },
  {
    kicker: "6.1 · K–1학년", title: "높음과 낮음", sub: 'pitch',
    body: `
      <p class="lede"><b>음높이</b>는 소리가 얼마나 높거나 낮은지를 말합니다.</p>
      <p>새의 지저귐은 높습니다. 큰 북의 울림은 낮습니다.</p>
      <p>실로폰에서는 <b>짧은</b> 음판이 <b>높은</b> 소리를 내고 <b>긴</b> 음판이 <b>낮은</b> 소리를 냅니다. 여기에는 음판이 ${M.BARS.length}개 있습니다. ${sh(M.BARS[0])}에서 시작해 다음 ${sh(M.BARS.at(-1))}까지 올라갑니다.</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "음판을 따라 올라갔다가 내려오기" })}
      <p>큰 악기는 보통 작은 악기보다 낮은 소리가 납니다. 튜바는 트럼펫보다 낮고, 첼로는 바이올린보다 낮습니다.</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "더 짧은 음판, 더 높은 소리",
  },
  {
    kicker: "6.2 · 1–2학년", title: "선율의 움직임", sub: "올라가거나, 내려가거나, 같거나",
    body: `
      <p class="lede">한 음에서 다음 음으로 갈 때 선율은 <b>올라가거나</b>, <b>내려가거나</b>, <b>같은 음</b>에 머뭅니다.</p>
      <p>“Mary Had a Little Lamb”를 불러 보세요. 처음에는 내려가며 시작합니다: ${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}. 그다음 다시 올라갑니다. 그다음 한 음을 되풀이합니다: ${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb: E D C D E E E, D D D, E G G" })}
      <p>음들이 오르내리며 만드는 모양이 선율의 <b>윤곽</b>입니다. 빨간 선이 그것을 그립니다.</p>
      <p>손으로도 윤곽을 나타낼 수 있습니다. 높은 음은 높이, 낮은 음은 낮게 손을 움직이세요.</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "곡의 윤곽",
  },
  {
    kicker: "6.3 · 2–3학년", title: "오선보", sub: "줄 5개, 칸 4개",
    body: `
      <p class="lede">음악은 <b>오선</b>에 적습니다: 줄 ${M.LINES.length}개와 칸 ${M.SPACES.length}개.</p>
      <p>음표는 <b>줄 위</b>(줄이 음표를 지나감)에 놓이거나 <b>칸 안</b>(두 줄 사이)에 놓일 수 있습니다. 오선에서 높이 있을수록 음높이가 높습니다.</p>
      <p>맨 앞의 <b>높은음자리표</b>가 음 이름을 알려 줍니다. 아래에서부터:</p>
      <ul class="rules">
        <li>줄: <b>${M.LINES.map(sh).join(' ')}</b>, “Every Good Boy Does Fine”으로 외웁니다.</li>
        <li>칸: <b>${M.SPACES.map(sh).join(' ')}</b>, 이어 읽으면 FACE가 됩니다.</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "줄 위의 음 E G B D F, 그다음 칸 안의 음 F A C E" })}
      <p>음악은 A부터 G까지 7개의 글자를 쓰고, 그다음 다시 처음부터 시작합니다.</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "줄과 칸",
  },
  {
    kicker: "6.4 · 2–4학년", title: "걸음, 건너뜀, 도약", sub: "선율이 얼마나 멀리 움직이는가",
    body: `
      <p class="lede">선율은 조금 움직일 수도 있고 많이 움직일 수도 있습니다.</p>
      <ul class="rules">
        <li><b>걸음</b>은 바로 다음 음으로 갑니다: 줄에서 칸으로, 또는 칸에서 줄로. ${sh(M.MOVES[0][1])}에서 ${sh(M.MOVES[0][2])}은 걸음입니다.</li>
        <li><b>건너뜀</b>은 음 하나를 건너뜁니다: 줄에서 줄로, 또는 칸에서 칸으로. ${sh(M.MOVES[1][1])}에서 ${sh(M.MOVES[1][2])}은 건너뜀입니다.</li>
        <li><b>도약</b>은 더 멀리 뜁니다. ${sh(M.MOVES[2][1])}에서 ${sh(M.MOVES[2][2])}까지 올라가는 것은 도약입니다.</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "걸음 E에서 F, 건너뜀 E에서 G, 도약 E에서 C" })}
      <p>많은 곡이 대부분 걸음으로 움직이고, 놀라움을 주려고 건너뜀과 도약이 조금 들어 있습니다.</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "걸음, 건너뜀, 도약",
  },
  {
    kicker: "6.5 · 3–5학년", title: "척도", sub: "도, 레, 미",
    body: `
      <p class="lede"><b>음계</b>는 계단처럼 차례로 놓인 음들의 모임입니다.</p>
      <p>여기 다장조 음계가 있습니다: ${M.SCALE.map(sh).join(' ')}. 노래할 때는 각 단계를 <b>${M.SOLFA.join(' ')}</b>라고 부릅니다.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "도 레 미 파 솔 라 시 도로 부르는 다장조 음계" })}
      <p>첫 음인 <b>도</b>는 집처럼 편안하게 느껴집니다. 많은 선율이 그곳에서 끝납니다. 끝까지 부르면 “Twinkle”과 “Mary Had a Little Lamb”는 모두 ${sh(M.SCALE[0])}에서 끝나는데, 그것이 도입니다.</p>
      <p>음계의 마지막 음은 다시 도이며, ${M.SOLFA.length - 1}걸음 위에 있습니다: 같은 글자, 한 <b>옥타브</b> 위.</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "도에서 도까지",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "선율: 음이 하나씩 이어짐.", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "선이 음들을 이음: 올라가고, 내려가고, 올라감.", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "짧은 음판은 높은 소리, 긴 음판은 낮은 소리가 납니다.", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "박마다 한 번씩 칩니다.", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "오선에서 더 높이 있을수록 음높이가 더 높습니다.", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "“Mary Had a Little Lamb”: 내려가고, 올라가고, 그다음 같은 음.", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "윤곽: 선율이 만드는 모양.", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "줄 5개와 칸 4개.", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "음표 하나가 줄을 따라, 그다음 칸을 따라 올라감.", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "선" : "칸"]]; } },
  staff64: { text: "모든 움직임은 맨 아래 줄인 E에서 시작합니다.", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `${k}: ${sh(a)}에서 ${sh(b)}까지.`, facts: () => [["움직인 글자 수", `${M.move(a, b)}`]] }])),
  keys: { text: "C에서 C까지의 흰 건반.", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "음계: 음들의 계단.", facts: () => [["올라간 걸음 수", `${M.SCALE.length - 1}`]] },
  climber: { text: "도에서 도까지 올라갔다가 다시 집으로.", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};

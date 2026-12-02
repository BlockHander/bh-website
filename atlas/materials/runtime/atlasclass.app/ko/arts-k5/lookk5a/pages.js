// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "4장", title: "무늬, 균형, 미술 작품 감상", sub: "화가가 그림을 배치하는 방법과 그것을 이야기하는 방법",
    body: `
      <p class="lede">화가들은 사물이 놓일 자리를 고릅니다. 어떤 것은 되풀이하고, 어떤 것은 균형을 맞추고, 한 가지는 눈에 띄게 만듭니다.</p>
      <p>여기서는 <b>패턴</b>이 자랍니다: 원, 정사각형, 원, 정사각형. 가장 새로운 조각은 빨간색입니다.</p>
      <p>이 단원에서는 패턴, 균형, 강조를 배우고, 그다음 미술 작품을 살펴보고 이야기하는 방법을 배웁니다.</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "조각 하나씩 늘어나는 패턴",
  },
  {
    kicker: "4.1 · K–2학년", title: "패턴", sub: "되풀이되는 것",
    body: `
      <p class="lede"><b>패턴</b>은 되풀이되는 것입니다. 모양, 색, 선이 계속 되풀이됩니다.</p>
      <p>되풀이되는 부분을 <b>단위</b>라고 합니다. 파란 괄호가 단위를 보여 줍니다.</p>
      <ul class="rules">
        <li><b>AB:</b> ${shapes('AB')}, 그리고 다시 되풀이.</li>
        <li><b>ABB:</b> ${shapes('ABB')}, 그리고 다시 되풀이.</li>
        <li><b>ABC:</b> ${shapes('ABC')}, 그리고 다시 되풀이.</li>
      </ul>
      <p>다음에 올 것을 알려면 단위를 찾으세요. 단위가 끝나면 다시 처음부터 시작합니다. 그래서 각 줄은 이렇게 이어집니다. 다음에 오는 것: ${M.SHAPE_OF.A}.</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "패턴 3개와 다음에 오는 것",
  },
  {
    kicker: "4.2 · 1–3학년", title: "대칭", sub: "서로 꼭 맞는 두 반쪽",
    body: `
      <p class="lede">한쪽 반이 다른 쪽 반의 거울에 비친 모습이면 <b>대칭</b>이라고 합니다.</p>
      <p><b>대칭축</b>을 따라 접으면 두 반쪽이 꼭 맞습니다. 나비, 얼굴, 나뭇잎은 대칭에 가깝습니다.</p>
      <p>빨간 날개가 펼쳐지는 모습을 보세요. 파란 날개와 모양도 같고 점도 같지만, 뒤집혀 있습니다.</p>
      <p>두 반쪽이 서로 꼭 맞는 그림은 <b>대칭 균형</b>을 이룹니다. 고요하고 안정된 느낌이 납니다.</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "날개가 펼쳐져 짝을 이룸",
  },
  {
    kicker: "4.3 · 3–5학년", title: "비대칭 균형과 방사 균형", sub: "두 반쪽이 같지 않아도 이루는 균형",
    body: `
      <p class="lede">두 반쪽이 달라도 그림은 균형 있게 느껴질 수 있습니다.</p>
      <p><b>비대칭 균형</b>은 시소처럼 작동합니다. 가운데에 가까운 큰 것이 멀리 있는 작은 것과 균형을 맞출 수 있습니다. 여기서 큰 블록의 무게는 ${M.BIG.w}이고 가운데에서 ${M.BIG.d}칸 떨어져 있습니다. 작은 블록의 무게는 ${M.SMALL.w}입니다. 작은 블록이 ${M.BALANCE_D}칸 바깥으로 미끄러져 가면 균형이 맞습니다.</p>
      <p><b>방사 균형</b>은 바퀴의 살이나 꽃잎처럼 중심에서 바깥으로 퍼집니다. 여기서는 똑같은 꽃잎 ${M.PETALS}장이 한 중심을 둘러싸고 있습니다.</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "시소와 꽃",
  },
  {
    kicker: "4.4 · 3–5학년", title: "강조", sub: "눈이 가장 먼저 가는 곳",
    body: `
      <p class="lede"><b>강조</b>는 작품의 한 부분을 눈에 띄게 만듭니다. 그 부분이 <b>초점</b>입니다.</p>
      <p>여기서는 원판 ${M.GRID[0] * M.GRID[1]}개가 모두 똑같습니다. 그런데 하나가 색이 변하고 커집니다. 눈이 곧바로 그곳으로 갑니다.</p>
      <p>화가들은 한 가지를 <b>다르게</b> 만들어서 초점을 만듭니다: 더 밝은 색, 더 큰 크기, 다른 모양, 또는 선들이 이끄는 곳.</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "다른 하나",
  },
  {
    kicker: "4.5 · K–5학년", title: "미술 작품 감상하기", sub: "설명하기, 분석하기, 해석하기, 판단하기",
    body: `
      <p class="lede">미술 작품에 대해 이야기하려면 ${M.STEPS.length}단계가 필요합니다. 한 번에 한 단계씩 합니다.</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>설명하기</b>는 누구나 볼 수 있는 것만 말하는 것입니다: 빨간 원, 파란 언덕 두 개, 작은 집. <b>분석하기</b>는 부분들이 어떻게 놓여 있는지 말하는 것입니다: 해는 오른쪽 위에 있고 언덕들은 서로 겹쳐 있다. <b>해석하기</b>는 그것이 어떤 뜻이거나 어떤 느낌일지 말하는 것입니다: 시골의 고요한 아침.</p>
      <p>마지막으로 <b>판단하기</b>를 하고, 작품 자체에서 찾은 까닭을 말합니다: “모양이 단순하고 선이 대부분 가로선이라서 고요한 느낌이 난다.”</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "감상의 4단계",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "패턴: 같은 단위가 계속 되풀이됩니다.", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "원, 정사각형"]] },
  units: { text: "각 줄에서 되풀이되는 단위.", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "단위가 끝나면 다시 시작합니다.", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `${u} 패턴, ${M.REPEATS}번 나타남.`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "대칭인 모양의 한쪽 반.", facts: () => [['spots', '2']] },
  mirror: { text: "선을 따라 뒤집은 같은 반쪽.", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "대칭축: 여기서 접습니다.", facts: () => [['halves', '2']] },
  seesaw: { text: "양쪽이 균형을 이루면 수평이 됩니다.", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "왼쪽으로 기울어짐"]] },
  big: { text: "무겁고, 가운데에 가까움.", facts: () => [['weight', `${M.BIG.w}`], ["나서기", `${M.BIG.d}`]] },
  small: { text: "가볍고, 더 멀리 있음.", facts: s => [['weight', `${M.SMALL.w}`], ["나서기", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "중심 둘레에 놓인 부분들.", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "똑같은 것이 많음: 눈에 띄는 것이 없음.", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "색과 크기가 다름: 초점.", facts: () => [["차이:", "색, 크기"]] },
  artwork: { text: "감상할 풍경화.", facts: () => [['parts', "언덕, 집, 해"]] },
  steps: { text: "설명하기, 분석하기, 해석하기, 판단하기.", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};

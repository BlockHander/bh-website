// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "3장", title: "형, 공간, 질감", sub: "공간을 차지하는 모양과 사물의 느낌",
    body: `
      <p class="lede">도형은 납작합니다. <b>입체</b>는 공간을 차지합니다.</p>
      <p>원을 보세요. 원이 두껍고 둥글게 자라 공처럼 <b>구</b>가 됩니다. 정사각형은 블록처럼 <b>정육면체</b>로 자랍니다.</p>
      <p>이 단원에서는 입체, 조각, 사물 둘레의 공간, 납작한 종이 위에 가까움과 멂을 나타내는 법, 그리고 표면이 주는 느낌인 질감을 배웁니다.</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "도형에서 입체로",
  },
  {
    kicker: "3.1 · K–2학년", title: "도형과 입체", sub: "납작한 것, 또는 공간을 차지하는 것",
    body: `
      <p class="lede"><b>도형</b>은 ${M.SHAPE_DIMS}차원입니다: 높이와 너비. <b>입체</b>는 ${M.FORM_DIMS}차원입니다: 높이, 너비, 그리고 <b>깊이</b>.</p>
      <p>도형은 종이에 그릴 수 있습니다. 입체는 손에 들고 돌려 볼 수 있습니다.</p>
      <p>위에 있는 납작한 도형은 각각 아래의 입체와 짝이 됩니다: ${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}.</p>
      <p>원뿔을 옆에서 보면 삼각형이 보입니다. 원통을 옆에서 보면 직사각형이 보입니다.</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "도형과 그 입체",
  },
  {
    kicker: "3.2 · 1–3학년", title: "조각", sub: "입체로 만든 미술",
    body: `
      <p class="lede"><b>조각</b>은 입체로 만든 미술입니다. 깎거나, 쌓아 올리거나, 점토로 빚어서 만듭니다.</p>
      <p><b>환조</b>는 홀로 서 있는 조각입니다. 둘레를 한 바퀴 돌 수 있고, 어느 쪽에서 보아도 다르게 보입니다. 이 작품에는 이런 것들이 쌓여 있습니다: ${list(M.ROUND)}.</p>
      <p><b>부조</b>는 납작한 바탕에서 튀어나와 있습니다. 동전 속 그림처럼요. 주로 앞에서 봅니다.</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "환조와 부조",
  },
  {
    kicker: "3.3 · 2–4학년", title: "양의 공간과 음의 공간", sub: "모양, 그리고 그 둘레의 공간",
    body: `
      <p class="lede"><b>채워진 공간</b>은 도형이나 물체 그 자체입니다. <b>빈 공간</b>은 그 둘레와 부분들 사이에 있는 공간입니다.</p>
      <p>여기서는 카드에서 별 모양을 오려 냈습니다. 별은 채워진 공간입니다. 별을 오려 내고 남은 구멍과 그 둘레의 카드는 빈 공간입니다.</p>
      <p>화가들은 둘 다 살펴봅니다. 때로는 컵과 손잡이 사이의 틈처럼, 사물 사이의 공간이 그 자체로 하나의 모양을 이루기도 합니다.</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "별과 별이 남긴 구멍",
  },
  {
    kicker: "3.4 · 3–5학년", title: "납작한 종이에 공간 나타내기", sub: "겹치기, 크기, 위치",
    body: `
      <p class="lede">종이는 납작하지만 그림은 깊어 보일 수 있습니다. 화가들은 ${M.CUES.length}가지 방법을 씁니다.</p>
      <ul class="rules">
        <li><b>겹치기:</b> 앞에 있는 것이 뒤에 있는 것의 일부를 가립니다.</li>
        <li><b>크기:</b> 먼 것은 더 작게 그립니다.</li>
        <li><b>위치:</b> 먼 것은 종이의 더 높은 곳, 곧 지평선에 가까운 곳에 그립니다.</li>
      </ul>
      <p>빨간 나무가 뒤로 물러나는 모습을 보세요. 나무는 더 작아지고 더 높아지며, 먼 곳의 나무가 그 위에 겹칩니다.</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "뒤로 물러나는 나무",
  },
  {
    kicker: "3.5 · K–5학년", title: "질감", sub: "표면이 주는 느낌, 또는 그렇게 보이는 느낌",
    body: `
      <p class="lede"><b>질감</b>은 표면이 주는 느낌입니다: 울퉁불퉁함, 매끄러움, 거칢, 부드러움.</p>
      <p><b>실제 질감</b>은 진짜입니다. 나무껍질, 스펀지, 조각의 울퉁불퉁한 곳처럼 손가락으로 느낄 수 있습니다.</p>
      <p><b>시각적 질감</b>은 그리거나 칠한 것입니다. 거칠거나 털이 난 것처럼 보일 뿐입니다. 만져 보면 종이는 매끄럽습니다.</p>
      <p>여기서 타일 2개는 실제 질감이 있습니다. 세 번째에는 선이 그려져 있습니다: 시각적 질감입니다.</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "실제 질감과 시각적 질감",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "원에 깊이를 더하면: 구.", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "정사각형에 깊이를 더하면: 정육면체.", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `${s}: 납작함.`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `${f}: 공간을 차지함.`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "홀로 서 있음: 둘레를 돌아볼 수 있음.", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "납작한 판에서 솟아오른 입체.", facts: () => [["보는 방향", "정면"]] },
  positive: { text: "별 그 자체.", facts: () => [['space', 'positive']] },
  negative: { text: "구멍과 그 둘레의 카드.", facts: () => [['space', 'negative']] },
  picture: { text: "가까움과 멂을 보여 주는 납작한 종이.", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "가까운 것은 크고 낮게, 먼 것은 작고 높게.", facts: () => [["먼 곳의 크기", `가까운 나무의 ${Math.round(M.FAR_SCALE * 100)}%`]] },
  moving: { text: "같은 나무가 뒤로 물러남.", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "손으로 느낄 수 있는 울퉁불퉁함.", facts: () => [['texture', 'actual'], ["가로로 늘어선 돌기", `${M.BUMPS}`]] },
  ridged: { text: "손으로 느낄 수 있는 이랑.", facts: () => [['texture', 'actual']] },
  drawn: { text: "거칠게 보일 뿐인 선.", facts: () => [['texture', 'implied']] },
  touch: { text: "손끝이 울퉁불퉁한 곳 위를 지나감.", facts: () => [['feels', 'bumpy']] },
};

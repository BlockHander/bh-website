// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "1장", title: "선과 도형", sub: "화가가 처음 그리는 자국",
    body: `
      <p class="lede"><b>선</b>은 움직이는 점이 남긴 길입니다.</p>
      <p>연필을 종이에 대고 움직여 보세요. 연필 끝의 점이 산책을 나갑니다. 점이 지나간 자리가 선입니다.</p>
      <p>화가들은 선으로 가장자리를 그리고, 모양을 만들고, 느낌을 나타냅니다. 모든 그림은 여기서 시작합니다.</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "점이 산책을 나가요",
  },
  {
    kicker: "1.1 · K–2학년", title: "선의 종류", sub: "곧은 선, 굽은 선, 지그재그 선, 물결 선, 나선, 끊어진 선",
    body: `
      <p class="lede">선에는 여러 종류가 있습니다. 여기 ${M.KINDS.length}가 있습니다.</p>
      <ul class="rules">
        <li><b>곧은</b> 선은 절대 휘지 않습니다.</li>
        <li><b>굽은</b> 선은 부드럽게 휩니다.</li>
        <li><b>지그재그</b> 선에는 뾰족한 모서리가 있습니다.</li>
        <li><b>물결</b> 선은 위아래로 굽이치는 모양이 되풀이됩니다.</li>
        <li><b>나선</b>은 가운데를 중심으로 빙빙 감깁니다.</li>
        <li><b>끊어진</b> 선은 멈췄다가 다시 시작합니다.</li>
      </ul>
      <p>선은 굵거나 가늘 수도 있고, 길거나 짧을 수도 있습니다. 각 종류를 그려 보세요.</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "6가지 선",
  },
  {
    kicker: "1.2 · 1–3학년", title: "느낌이 담긴 선", sub: "선이 가는 방향에 따라 느낌이 달라집니다",
    body: `
      <p class="lede">선이 향하는 방향은 그림에 어떤 느낌을 줄 수 있습니다.</p>
      <p><b>가로선</b>은 땅이나 고요한 호수처럼 누워 있습니다. 고요하고 편안한 느낌이 납니다.</p>
      <p><b>세로선</b>은 나무와 높은 건물처럼 서 있습니다. 높고 힘찬 느낌이 납니다.</p>
      <p><b>사선</b>은 기울어져 있습니다. 넘어질 것 같기도 하고 달려갈 것 같기도 해서 움직이고 분주한 느낌이 납니다.</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "가로선, 세로선, 사선",
  },
  {
    kicker: "1.3 · K–2학년", title: "선이 모양을 만들어요", sub: "닫힌 선은 모양이 됩니다",
    body: `
      <p class="lede">선이 출발한 곳으로 돌아오면 <b>모양</b>이 만들어집니다.</p>
      <p>모양은 납작합니다. 높이와 너비가 있습니다. 안쪽과 바깥쪽이 있습니다.</p>
      <p>여기서는 선이 ${M.SHAPES.length}번 닫힙니다: ${list(M.SHAPES.map(s => s[0]))}.</p>
      <p>원에는 곧은 변이 없습니다. 삼각형에는 ${M.SHAPES[2][1]} 있습니다. 정사각형과 직사각형에는 각각 ${M.SHAPES[1][1]} 있습니다.</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "닫히는 선 4개",
  },
  {
    kicker: "1.4 · 2–4학년", title: "기하학적 모양과 유기적 모양", sub: "잴 수 있는 모양과 자유로운 모양",
    body: `
      <p class="lede">모양은 크게 두 무리로 나뉩니다.</p>
      <p><b>기하학적</b> 모양은 ${list(M.GEOMETRIC)}처럼 정확하고 고릅니다. 자나 컴퍼스로 만들 수 있습니다.</p>
      <p><b>유기적</b> 모양은 ${list(M.ORGANIC)}처럼 자유롭고 고르지 않습니다. 자연에서 볼 수 있는 모양입니다.</p>
      <p>많은 작품이 둘 다 씁니다. 도시 그림에는 기하학적 모양이 가득할 수 있고, 정원 그림에는 유기적 모양이 가득할 수 있습니다.</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "모양의 두 무리",
  },
  {
    kicker: "1.5 · 3–5학년", title: "윤곽선", sub: "사물의 가장자리 그리기",
    body: `
      <p class="lede"><b>윤곽선</b>은 사물의 가장자리를 따라가는 선입니다.</p>
      <p>윤곽선을 그리려면 물체의 가장자리를 보세요. 눈을 가장자리를 따라 천천히 움직이세요. 연필도 같은 방향으로 같은 속도로 움직이세요.</p>
      <p>종이보다 물체를 더 많이 보세요. 선이 흔들릴 수 있습니다. 괜찮습니다. 윤곽선 그림은 얼마나 꼼꼼히 보았는지를 보여 줍니다.</p>
      <p>소매의 주름 같은 안쪽 선도 윤곽선이 될 수 있습니다.</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "꽃병의 가장자리를 따라가기",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `${k} 선.`, facts: () => [['kind', k], ["다음 중 하나", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "종이: 그림이 그려지는 공간.", facts: () => [['shape', 'rectangle']] },
  walk: { text: "점이 지금까지 지나온 길.", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "움직이는 점. 점이 지나간 자리가 선입니다.", facts: () => [['makes', "선"]] },
  page1: { text: "위아래로 놓인 6개의 선.", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "땅처럼 누워 있음.", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "나무처럼 서 있음.", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "넘어지거나 달려갈 것처럼 기울어져 있음.", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "닫히는 선 4개.", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `${k}: 닫힌 선.`, facts: () => [["곧은 변", `${n}`]] }])),
  geometric: { text: "재어서 만든 정확한 모양.", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "자연에서 볼 수 있는 것 같은 자유로운 모양.", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "유기적 모양의 가장자리는 휘고 굽어 있습니다.", facts: () => [["곧은 변", '0']] },
  vase: { text: "그리는 대상.", facts: () => [['form', "입체"]] },
  eye: { text: "가장자리를 천천히 바라보세요.", facts: () => [["바라보기", "목적어"]] },
  drawing: { text: "가장자리를 따라가는 선 하나.", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};

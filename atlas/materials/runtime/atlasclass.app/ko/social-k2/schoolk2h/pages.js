// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "1장", title: "나와 우리 학교", sub: "모둠, 규칙, 차례 지키기",
    body: `
      <p class="lede">나는 한 사람이에요. 그리고 우리 반의 한 명이기도 해요.</p>
      <p>이 반에는 어린이 ${M.KIDS0}명과 선생님 한 분이 있어요. 빨간 어린이가 <b>나</b>예요.</p>
      <p>말하고 싶을 때는 손을 들어요.</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "우리 교실",
  },
  {
    kicker: '1.1', title: "나는 여러 모둠에 속해요", sub: "나에서 우리 동네까지",
    body: `
      <p class="lede"><b>모둠</b>은 함께 있는 사람들이에요.</p>
      <p>나는 여러 모둠에 속해 있어요. 모둠은 점점 더 커져요.</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>모둠은 이끄는 사람만이 아니라 모두가 함께 도와요.</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "나와 내 둘레의 모둠들",
  },
  {
    kicker: '1.2', title: "규칙이 있는 까닭", sub: "규칙은 우리를 안전하고 공평하게 해 줘요",
    body: `
      <p class="lede"><b>규칙</b>은 무엇을 해야 하는지 알려 줘요.</p>
      <p>규칙은 우리를 <b>안전</b>하게 지켜 줘요. 규칙은 일이 <b>공평</b>하게 되도록 도와줘요.</p>
      <p>여기서 규칙은 한 줄로, 한 명씩 걷기예요. 그러면 문에서 아무도 밀리지 않아요.</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "한 명씩",
  },
  {
    kicker: '1.3', title: "여러 곳의 규칙", sub: "학교에서, 집에서, 길에서",
    body: `
      <p class="lede">규칙은 학교에만 있는 게 아니라 여러 곳에 있어요.</p>
      <ul class="rules">
        <li><b>집에서:</b> 장난감을 정리해요.</li>
        <li><b>공원에서:</b> 미끄럼틀은 차례대로 타요.</li>
        <li><b>길에서:</b> 자동차는 정지 표지판 앞에서 멈춰요. 사람들은 횡단보도로 건너요.</li>
      </ul>
      <p>한 마을이나 나라 전체의 규칙은 <b>법</b>이라고 해요.</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "멈추고, 건너요",
  },
  {
    kicker: '1.4', title: "책임지는 사람들", sub: "이끄는 사람들이 규칙을 지키도록 도와줘요",
    body: `
      <p class="lede">어떤 사람들은 <b>책임을 맡고</b> 있어요. 그 사람들에게는 해야 할 일이 있어요.</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li><b>${who}</b>은(는) ${where}을(를) 맡고 있어요. ${who} ${job}.</li>`).join('')}</ul>
      <p>우리는 그분들의 말을 잘 들어요. 그분들은 우리를 안전하게 지켜 줘요.</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "누가, 어디를 맡고 있을까요",
  },
  {
    kicker: '1.5', title: "차례대로 말하기", sub: "먼저 듣고, 그다음 나눠요",
    body: `
      <p class="lede">모둠에서는 <b>차례</b>대로 말해요.</p>
      <p>한 어린이가 말하기 막대를 들고 말해요. 다른 어린이들은 들어요. 그다음 막대는 다음 어린이에게 가요.</p>
      <p>친구들은 서로 다르게 생각할 수 있어요. 괜찮아요. 우리는 듣고, 친절하게 대해요.</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "둥글게 돌아가며",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "교실은 함께 배우는 곳이에요.", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "반 모두예요.", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "한 어린이, 바로 나예요. 나는 말하려고 손을 들어요.", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "선생님은 반 친구들이 배우도록 도와줘요.", facts: () => [["맡은 곳", "반"]] },
  me1: { text: "가장 작은 모둠은 나 혼자예요.", facts: () => [['people', '1']] },
  family1: { text: "우리 가족: 나와 함께 사는 사람들이에요.", facts: () => [['group', 'family']] },
  class1: { text: "우리 반: 같은 반 친구들과 선생님이에요.", facts: () => [['group', 'class']] },
  school1: { text: "우리 학교: 모든 반이 모인 곳이에요.", facts: () => [['group', 'school']] },
  town1: { text: "우리 동네: 내 가까이에서 살고 일하는 사람들이에요.", facts: () => [['group', 'community']] },
  door2: { text: "한 번에 한 명만 지나갈 수 있어요.", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "규칙: 한 줄로, 한 명씩 걸어요.", facts: s => [["줄지어", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "횡단보도는 어디서 건너는지 알려 줘요.", facts: () => [["건너는 곳", "횡단보도"]] },
  stop3: { text: "정지 표지판은 운전하는 사람을 위한 규칙이에요.", facts: () => [['drivers', 'stop']] },
  car3: { text: "자동차가 멈추고 기다려요.", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "양쪽을 살펴요. 자동차가 멈추면 건너요.", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["맡은 곳", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["맡은 곳", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "위: 멈춤" : 'down']] },
  circle5: { text: "한 명이 말해요. 다른 친구들은 들어요.", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "말하기 막대가 둥글게 돌아가요.", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "1장", title: "밀기와 당기기", sub: "물건을 움직이게 하는 것",
    body: `
      <p class="lede">수레가 가만히 있어요. 저절로는 움직이지 않아요.</p>
      <p>수레를 <b>밀어</b> 보세요. 수레가 나에게서 멀어져요.</p>
      <p>수레를 <b>당겨</b> 보세요. 수레가 나 쪽으로 와요.</p>
      <p>밀기와 당기기는 물건을 움직이게 해요. 물건을 멈추게 하거나 방향을 돌릴 수도 있어요.</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "밀기와 당기기",
  },
  {
    kicker: "1.1 · 유치원", title: "start와 stop", sub: "밀기는 둘 다 할 수 있어요",
    body: `
      <p class="lede">공이 가만히 있어요. 아무것도 공을 움직이지 않아요.</p>
      <p>밀면 공이 굴러가기 시작해요. 민 쪽으로 굴러가요.</p>
      <p>그다음에 반대쪽으로 밀면 공이 멈춰요.</p>
      <p>가만히 있는 물건은 밀거나 당겨 주기 전까지 계속 가만히 있어요.</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "공을 움직이게 하고 멈추게 하기",
  },
  {
    kicker: "1.2 · 유치원", title: "약하게와 세게", sub: "미는 힘이 얼마나 센가요?",
    body: `
      <p class="lede">공 두 개를 두 번 밀어요.</p>
      <p>위쪽 공은 약하게 밀어요. ${M.SOFT2}걸음 굴러가요.</p>
      <p>아래쪽 공은 세게 밀어요. ${M.HARD2}걸음 굴러가요.</p>
      <p>더 세게 밀면 물건이 더 <b>빠르게</b>, 더 <b>멀리</b> 가요.</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "약하게 밀기와 세게 밀기",
  },
  {
    kicker: "1.3 · 유치원", title: "방향 바꾸기", sub: "밀면 가는 방향이 바뀔 수 있어요",
    body: `
      <p class="lede">공이 벽을 향해 굴러가요.</p>
      <p>공이 벽에 부딪혀요. 벽이 공을 되밀어요. 이제 공이 반대쪽으로 굴러가요.</p>
      <p>미는 힘은 물건이 움직이는 <b>방향</b>을 바꿀 수 있어요.</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "벽에 부딪혀 방향이 바뀐 공",
  },
  {
    kicker: "1.4 · 유치원", title: "쿵!", sub: "두 물건이 닿을 때",
    body: `
      <p class="lede">굴러가는 공이 가만히 있는 블록에 부딪혀요.</p>
      <p>공이 블록을 밀어요. 블록이 ${M.SLIDE4}걸음 움직여요.</p>
      <p>블록도 공을 밀어요. 공이 멈춰요.</p>
      <p>물건이 부딪히면 서로를 밀어요.</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "공이 블록에 부딪혀요",
  },
  {
    kicker: "1.5 · 유치원~2학년", title: "내 생각을 시험해 봐요", sub: "어느 경사면이 골라인에 닿을까요?",
    body: `
      <p class="lede">공이 골라인을 지나서 굴러가야 해요. 골라인은 ${M.GOAL5}걸음 떨어져 있어요.</p>
      <p>한 학급이 경사면을 ${H.length}번 시험해요. 높이는 블록 ${H.join(', ')}개예요. 매번 몇 걸음 굴러가는지 세어요.</p>
      <table class="data"><tr><th>블록 높이(개)</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>굴러간 걸음 수</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>경사면이 높을수록 공이 더 빠르고 더 멀리 가요. 블록 ${H.find(M.reaches5)}개 높이의 경사면만 골라인을 지나요.</p>
      <p>해 보세요. 세어 보세요. 그런 다음 <b>되는</b> 생각을 골라 보세요.</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "세 가지 높이에서 시험한 경사면",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "밀고 당기는 것은 내가 해요.", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "수레는 밀거나 당길 때만 움직여요.", facts: s => [["출발점에서 걸음 수", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "밀면 멀어지고, 당기면 나 쪽으로 와요.", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "밀기 전까지는 가만히 있어요. 다시 밀기 전까지는 계속 굴러가요.", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "이렇게 밀면 공이 굴러가기 시작해요.", facts: () => [['push', "굴러가는 방향"]] },
  stop1: { text: "이렇게 굴러가는 방향과 반대로 밀면 공이 멈춰요.", facts: () => [['push', "반대 방향"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "약하게 밀면: 느리고 멀리 가지 않아요.", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "세게 밀면: 빠르고 멀리 가요.", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "같은 공이 갔다가 돌아와요.", facts: s => [['going', M.goingOut3(s.c) ? "벽 쪽으로" : 'back']] },
  wall3: { text: "벽이 되밀어서 공의 방향을 바꿔요.", facts: () => [["벽까지 걸음 수", `${M.WALL3}`]] },
  ball4: { text: "굴러가던 공이 블록을 밀고 멈춰요.", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "부딪히면서 가만히 있던 블록을 밀어요. 블록이 움직여요.", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "경사면이 높을수록 공이 빨라요.", facts: s => [["블록 높이(개)", `${H[M.trial5(s.c)]}`], ["굴러간 걸음 수", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "매번 꼭대기에서 놓아요. 밀지 않아요.", facts: s => [["굴러간 걸음 수", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `공은 ${M.GOAL5}걸음을 지나서 굴러가야 해요.`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "정각 이후" : 'short']) },
};

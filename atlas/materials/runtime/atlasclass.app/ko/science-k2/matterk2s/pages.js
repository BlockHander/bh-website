// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "7장", title: "재료", sub: "물건은 무엇으로 만들어졌을까요",
    body: `
      <p class="lede">모든 것은 무언가로 만들어졌어요. 그 무언가가 바로 <b>물질</b>(재료)이에요.</p>
      <p>여기에 ${M.MATS.length}가지 물질이 있어요: ${M.MATS.map(m => m.name.toLowerCase()).join(', ')}.</p>
      <p>물질마다 저마다의 <b>성질</b>이 있어요. 단단한가요, 부드러운가요? 휘어지나요? 안이 들여다보이나요?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "다섯 가지 물질",
  },
  {
    kicker: "7.1 · 2학년", title: "성질에 따라 나누기", sub: "한 번에 한 가지씩 시험해요",
    body: `
      <p class="lede">과학자들은 성질에 따라 물건을 나눠요.</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} 예: ${yesOf(t.key).join(', ')}.</li>`).join('')}</ul>
      <p>시험을 바꿀 때마다 같은 블록이 새로운 방법으로 나뉘어요.</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "블록 다섯 개 나누기",
  },
  {
    kicker: "7.2 · 2학년", title: "고체와 액체", sub: "모양을 지키거나, 모양이 바뀌거나",
    body: `
      <p class="lede">블록은 <b>고체</b>예요. 어디에 놓아도 자기 모양을 그대로 지켜요.</p>
      <p>물은 <b>액체</b>예요. 담은 그릇의 모양이 돼요.</p>
      <p>키 큰 유리컵의 물 ${M.WATER_ML} mL를 넓은 그릇에 부어 보세요. 이제 낮고 넓어 보여요. 하지만 같은 물이고, 양도 그대로예요.</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "같은 물, 두 가지 모양",
  },
  {
    kicker: "7.3 · 2학년", title: "일에 가장 알맞은 물질", sub: "시험해 봐요",
    body: `
      <p class="lede">어떤 물질이 가장 잘 튀는 공을 만들까요? 한 학급이 공 세 개를 시험해요.</p>
      <p>공을 하나씩 ${M.DROP_CM} cm 높이에서 떨어뜨려요. 얼마나 높이 튀어 오르는지 봐요.</p>
      <table class="data"><tr><th>공</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>튀어 오른 높이(cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>고무가 가장 높이 튀어요. 고무는 잘 튀는 공을 만들기에 가장 알맞은 물질이에요.</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "떨어뜨린 공 세 개",
  },
  {
    kicker: "7.4 · 2학년", title: "작은 조각으로 새로운 것을", sub: "분해했다가 다시 만들어요",
    body: `
      <p class="lede">여기 탑을 이룬 블록 ${M.BLOCKS4}개가 있어요.</p>
      <p>탑을 허물어 보세요. 같은 블록 ${M.BLOCKS4}개로 다리를 만들어요.</p>
      <p>큰 것들은 대부분 작은 조각으로 만들어져 있어요. 같은 조각으로 새로운 것을 만들 수 있어요.</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "탑이 다리가 돼요",
  },
  {
    kicker: "7.5 · 2학년", title: "데우기와 식히기", sub: "되돌아가는 변화도 있고, 아닌 변화도 있어요",
    body: `
      <p class="lede">열은 물질을 변하게 할 수 있어요. 식히는 것도 마찬가지예요.</p>
      <p>얼음 조각을 따뜻하게 하면 녹아서 물이 돼요. 그 물을 식히면 다시 얼음으로 얼어요. 이런 변화는 <b>되돌아갈</b> 수 있어요.</p>
      <p>달걀을 익히면 하얗고 단단해져요. 식혀도 익은 채로 있어요. 이런 변화는 되돌아갈 수 없어요.</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "데우고 식힌 얼음과 달걀",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "물질마다 저마다의 성질이 있어요.", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "왼쪽은 예. 오른쪽은 아니요.", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "같은 블록을 매번 새로운 방법으로 나눠요.", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "고체는 자기 모양을 지켜요.", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "액체는 담은 그릇의 모양이 돼요.", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "그릇" : "유리컵"]] },
  stick3: { text: "모든 공을 같은 높이에서 떨어뜨려요.", facts: () => [["떨어뜨린 높이", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `${b.name.toLowerCase()} 공이에요.`, facts: () => [["떨어뜨린 높이", `${M.DROP_CM} cm`], ["튀어 오른 높이", `${b.cm} cm`]] }])),
  blocks4: { text: "같은 조각, 새로운 모양이에요.", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "다리" : "탑"]] },
  ice5: { text: "따뜻하면 녹아요. 차가우면 얼어요. 되돌아갈 수 있어요.", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["녹은 얼음", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "완전히 익었어요. 되돌아갈 수 없어요.", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "날것 또는 익는 중"]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "3장", title: "생물에게 필요한 것", sub: "살아 있고 자라려면",
    body: `
      <p class="lede">식물과 동물은 <b>생물</b>이에요. 살아가려면 필요한 것이 있어요.</p>
      <p>식물에게는 ${list(M.PLANT_NEEDS)}이(가) 필요해요.</p>
      <p>동물에게는 ${list(M.ANIMAL_NEEDS)}이(가) 필요해요.</p>
      <p>여기서 토끼가 연못으로 물을 마시러 가요.</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "식물과 토끼",
  },
  {
    kicker: "3.1 · 유치원", title: "식물에게 필요한 것", sub: "물과 빛",
    body: `
      <p class="lede">한 학급이 식물 두 개를 ${M.DAYS1}일 동안 시험해요.</p>
      <p>둘 다 빛을 받아요. 둘 다 처음 키가 ${M.START1} cm예요. 하나만 물을 받아요.</p>
      <table class="data"><tr><th>식물</th><td>물 줌</td><td>물 안 줌</td></tr><tr><th>${M.DAYS1}일 뒤</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm, 축 처짐</td></tr></table>
      <p>식물이 자라려면 <b>물</b>과 <b>빛</b>이 필요해요. 식물은 우리처럼 음식을 먹지 않아요. 빛을 써서 스스로 양분을 만들어요.</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "물을 준 것과 안 준 것",
  },
  {
    kicker: "3.2 · 유치원", title: "동물에게 필요한 것", sub: "먹이, 물, 공기, 쉴 곳",
    body: `
      <p class="lede">동물에게는 <b>먹이</b>가 필요해요. 어떤 동물은 식물을 먹고, 어떤 동물은 다른 동물을 먹어요.</p>
      <p>마실 <b>물</b>과 숨 쉴 <b>공기</b>도 필요해요.</p>
      <p>많은 동물에게는 <b>쉴 곳</b>, 곧 편히 쉴 안전한 장소가 필요해요. 이 토끼는 굴에서 쉬어요.</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "먹이, 물, 쉴 곳",
  },
  {
    kicker: "3.3 · 유치원", title: "생물이 땅을 바꿔요", sub: "뿌리는 밀고, 동물은 땅을 파요",
    body: `
      <p class="lede">식물과 동물은 주변의 땅을 바꿀 수 있어요.</p>
      <p>나무의 뿌리가 인도 아래에서 굵게 자라요. 뿌리가 인도를 밀어 올려 갈라지게 해요.</p>
      <p>다람쥐는 땅콩을 숨기려고 구멍을 파요. 비버는 나무를 갉아 쓰러뜨리고 시냇물을 가로질러 댐을 지어요.</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "뿌리와 땅을 파는 다람쥐",
  },
  {
    kicker: "3.4 · 유치원", title: "살 곳", sub: "필요한 것을 얻을 수 있는 곳",
    body: `
      <p class="lede">동물은 필요한 것을 찾을 수 있는 곳에서 살아요.</p>
      <p>여기서는 해가 풀에게 빛을 줘요. 연못은 물을 줘요. 풀은 토끼의 먹이예요.</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a}은(는) ${b}에 ${w}을(를) 줘요</li>`).join('')}</ul>
      <p>식물, 동물, 그리고 사는 곳은 모두 서로 이어져 있어요.</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "해, 풀, 연못, 토끼",
  },
  {
    kicker: "3.5 · 유치원", title: "사람이 도울 수 있어요", sub: "땅, 물, 공기를 돌봐요",
    body: `
      <p class="lede">사람도 땅을 바꿔요. 도움이 되는 변화를 만들 수 있어요.</p>
      <p>캔, 병, 상자를 <b>재활용</b>해요. 새로운 물건으로 다시 만들어져요.</p>
      <p>나무를 심어요. 한 학급이 ${M.TREES5}을(를) 심어요. 나무는 동물에게 집과 먹이를 줘요.</p>
      <p>적게 써요. 양치질하는 동안에는 물을 잠가요.</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "재활용과 나무 심기",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "식물에게 필요한 빛이에요.", facts: () => [['gives', 'light']] },
  plant0: { text: "식물에게는 물, 빛, 공기, 자랄 공간이 필요해요.", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "살아 있는 것에게 필요한 물이에요.", facts: () => [['gives', 'water']] },
  rabbit0: { text: "토끼에게는 먹이, 물, 공기, 쉴 곳이 필요해요.", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "두 식물이 같은 빛을 받아요.", facts: () => [['light', 'both']] },
  wet1: { text: "이 식물은 물과 빛을 받아요.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "이 식물은 빛은 받지만 물은 받지 못해요.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "풀은 토끼의 먹이예요.", facts: () => [['need', 'food']] },
  pond2: { text: "토끼가 여기서 물을 마셔요.", facts: () => [['need', 'water']] },
  burrow2: { text: "편히 쉴 안전한 곳이에요.", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "토끼는 필요한 것이 있는 곳으로 가요.", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "나무가 인도 옆에서 자라요.", facts: () => [['changes', "인도"]] },
  roots3: { text: "자라는 뿌리가 인도를 밀어 올려요.", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "조금"]] },
  squirrel3: { text: "다람쥐가 땅콩을 숨기려고 땅을 파요.", facts: () => [['changes', "땅"]] },
  sun4: { text: "해가 풀에게 빛을 줘요.", facts: () => [['gives', 'light']] },
  grass4: { text: "풀에게는 빛과 물이 필요해요. 풀은 먹이예요.", facts: () => [['gets', "빛, 물"], ['gives', 'food']] },
  pond4: { text: "풀과 토끼에게 필요한 물이에요.", facts: () => [['gives', 'water']] },
  rabbit4: { text: "토끼는 필요한 것을 찾을 수 있는 곳에서 살아요.", facts: () => [['gets', "먹이, 물"]] },
  links4: { text: "화살표마다 무엇이 어디로 가는지 보여 줘요.", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}: ${a} → ${b}`]]; } },
  bin5: { text: "캔, 병, 상자는 새로운 물건으로 다시 만들어져요.", facts: s => [["통에", `${M.inBin5(s.c)}`]] },
  trees5: { text: "새로 심은 나무: 동물의 집과 먹이가 돼요.", facts: () => [['planted', `${M.TREES5}`]] },
};

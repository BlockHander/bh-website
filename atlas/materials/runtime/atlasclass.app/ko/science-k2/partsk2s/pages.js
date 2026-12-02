// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "5장", title: "식물과 동물의 각 부분", sub: "살아가는 데 도움이 되는 몸의 부분",
    body: `
      <p class="lede">식물에게는 몸의 부분이 있어요. 동물에게도 있어요.</p>
      <p>부분마다 하는 일이 있어요. 부분들은 필요한 것을 얻고 안전하게 지내도록 도와요.</p>
      <p>식물이 자라는 모습을 보세요. ${M.PARTS.length}가지 부분을 찾아보세요: ${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "식물과 식물의 몸",
  },
  {
    kicker: '5.1 · Grade 1', title: "식물의 몸", sub: "부분마다 하는 일",
    body: `
      <p class="lede">식물의 부분마다 하는 일이 있어요.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>물을 보세요. 물은 뿌리로 들어가 줄기를 타고 올라가 잎까지 가요.</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "물이 식물 속을 올라가요",
  },
  {
    kicker: '5.2 · Grade 1', title: "동물의 몸", sub: "움직이고, 느끼고, 안전하게 지내려고",
    body: `
      <p class="lede">동물에게는 살아가는 데 도움이 되는 부분이 있어요.</p>
      <p>토끼는 튼튼한 <b>다리</b>로 깡충깡충 뛰고 달려요. 보려고 <b>눈</b>이 있고, 들으려고 긴 <b>귀</b>가 있어요.</p>
      <p>거북에게는 단단한 <b>등딱지</b>가 있어요. 위험이 다가오면 머리를 안으로 집어넣어요.</p>
      <p>날개, 지느러미, 발톱, 털은 다른 동물들에게 도움이 돼요.</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "토끼와 거북",
  },
  {
    kicker: "5.3 · 1학년", title: "자연을 따라 하기", sub: "식물과 동물에게서 얻은 아이디어",
    body: `
      <p class="lede">도깨비바늘 열매는 작은 갈고리가 잔뜩 달린 씨앗 껍질이에요.</p>
      <p>갈고리가 동물의 털에 걸려요. 그렇게 씨앗이 멀리 옮겨져요.</p>
      <p>${M.IDEA_YEAR3}년에 조르주 드 메스트랄이라는 사람이 개와 산책을 하고 집에 돌아왔어요. 개의 털에 도깨비바늘 열매가 잔뜩 붙어 있었어요.</p>
      <p>그는 한쪽에는 작은 갈고리, 다른 쪽에는 고리가 달린 테이프를 만들었어요. 이것을 <b>찍찍이</b>(벨크로)라고 불러요. 여러분의 신발에도 붙어 있을지 몰라요!</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "도깨비바늘 열매와 찍찍이",
  },
  {
    kicker: "5.4 · 1학년", title: "부모는 새끼를 도와요", sub: "울음소리와 먹이 주기",
    body: `
      <p class="lede">아기 새는 아직 먹이를 찾을 수 없어요.</p>
      <p>병아리 ${M.CHICKS4}마리가 부리를 벌리고 울어요. 어미가 그 소리를 들어요. 어미는 먹이를 가지고 둥지로 날아와요.</p>
      <p>많은 부모가 새끼에게 먹이를 주고, 따뜻하게 해 주고, 안전하게 지켜 줘요. 어린 동물은 도움이 필요할 때 울거나 소리를 내요.</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "병아리에게 먹이를 주는 어미 새",
  },
  {
    kicker: "5.5 · 1학년", title: "부모를 닮았어요", sub: "닮았지만 똑같지는 않아요",
    body: `
      <p class="lede">어린 동물은 부모와 많이 닮았어요.</p>
      <p>이 새끼 ${M.PUPS5}마리는 부모와 모양이 같아요. 다리가 네 개, 꼬리가 하나, 귀가 두 개예요.</p>
      <p>하지만 똑같지는 않아요. 한 마리는 털이 짙은 색이에요. 한 마리는 귀가 축 늘어졌어요. 크기도 더 작아요.</p>
      <p>어린 식물도 같은 방식으로 부모 식물을 닮아요.</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "어미와 새끼",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "뿌리는 흙 속으로 아래로 자라요.", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "모든 부분이 하는 일이 있어요.", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "뿌리는 흙에서 물을 빨아들여요.", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "줄기, 잎, 꽃이에요.", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "물은 뿌리에서 잎까지 올라가요.", facts: () => [['path', "뿌리, 줄기, 잎"]] },
  animal2: { text: "다리로 움직여요. 눈으로 봐요. 귀로 들어요.", facts: () => [['legs', '4'], ['ears', "2개, 긴 모양"]] },
  turtle2: { text: "단단한 등딱지가 거북을 안전하게 지켜 줘요.", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "부드러운 털이에요. 갈고리가 걸려요.", facts: () => [] },
  burr3: { text: "작은 갈고리가 달린 씨앗 껍질이에요.", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "한쪽에는 갈고리, 다른 쪽에는 고리가 있어요.", facts: () => [['idea', `${M.IDEA_YEAR3}, 도깨비바늘 열매에서 얻었어요`]] },
  nest4: { text: "병아리는 둥지에 있어요.", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "부리를 벌리고 울어요.", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "어미가 먹이를 가져와요.", facts: () => [['food', "벌레"]] },
  parent5: { text: "다 자란 동물이에요.", facts: () => [['size', 'big']] },
  young5: { text: "부모를 닮았지만 똑같지는 않아요.", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `${p.coat === 'dark' ? 'dark' : 'light'} 털, 귀 ${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};

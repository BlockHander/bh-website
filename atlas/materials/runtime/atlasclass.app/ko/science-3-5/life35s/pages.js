// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "2장", title: "생활사와 형질", sub: "생물이 자라고, 닮고, 살아남는 방법",
    body: `
      <p class="lede">모든 생물은 태어나서 자라고, 자기 새끼를 낳고, 죽어요. 이 순환을 <b>한살이</b>라고 해요.</p>
      <p>생물은 부모에게서 <b>특징</b>도 물려받아요. 어떤 특징은 사는 곳에서 살아남는 데 도움이 돼요. 이 단원은 한살이를 따라 도는 나비로 시작해요.</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "나비의 한살이",
  },
  {
    kicker: "2.1 · 3학년", title: "한살이", sub: "태어나고, 자라고, 번식하고, 죽어요",
    body: `
      <p class="lede">나비의 한살이에는 ${M.BUTTERFLY.length}단계가 있어요. ${arrowList(M.BUTTERFLY)}.</p>
      <ul class="rules">
        <li><b>알:</b> 어른 나비가 잎에 알을 낳아요.</li>
        <li><b>애벌레</b>(유충): 알에서 깨어 잎을 먹고 빨리 자라요.</li>
        <li><b>번데기</b>(용): 번데기 속에서 몸이 나비로 바뀌어요.</li>
        <li><b>어른벌레:</b> 나비가 날아다니며 짝짓기를 하고 알을 낳아요. 한살이가 다시 시작돼요.</li>
      </ul>
      <p>다른 생물은 단계가 다를 수 있지만, 모든 한살이에는 태어남, 자람, 번식, 죽음이 있어요.</p>
      ${rows(['frog', "콩 식물"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "네 단계가 계속 돌고 돌아요",
  },
  {
    kicker: "2.2 · 3학년", title: "부모에게서 받은 특징", sub: "닮았지만 똑같지는 않아요",
    body: `
      <p class="lede"><b>특징</b>은 털 색깔, 눈 색깔, 잎의 모양처럼 생물이 가진 것을 말해요.</p>
      <p>많은 특징은 <b>유전</b>돼요. 부모에게서 새끼에게 전해진다는 뜻이에요. 그림에서는 회색 엄마 고양이와 흰색 아빠 고양이가 새끼 고양이 ${M.KITTENS}마리를 낳았어요. 어떤 새끼는 엄마처럼 회색이고, 어떤 새끼는 아빠처럼 흰색이에요.</p>
      <p>새끼는 부모를 닮지만 똑같지는 않아요. 형제자매끼리도 서로 달라요. 이런 차이를 <b>변이</b>라고 해요.</p>
      <p>어떤 것은 유전이 아니라 배워서 알게 돼요. 고양이는 밥그릇이 어디 있는지 배우고, 사람은 자전거 타는 법을 배워요.</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "고양이 가족",
  },
  {
    kicker: "2.3 · 3학년", title: "특징과 환경", sub: "사는 곳에 따라 달라지기도 해요",
    body: `
      <p class="lede"><b>환경</b>은 생물의 특징을 바꿀 수 있어요.</p>
      <p>같은 봉지에서 나온 콩 씨앗 두 개가 있어요. 둘 다 햇빛이 드는 같은 창가에서 같은 흙에 심었어요. 하나는 매일 물을 주고, 다른 하나는 거의 주지 않아요. ${M.WEEKS}주 뒤의 결과예요(지어낸 결과).</p>
      ${rows(['plant', 'height'], [["매일 물을 줬어요", `${M.WET_CM} cm`], ["물을 거의 안 줬어요", `${M.DRY_CM} cm`]])}
      <p>물을 준 식물이 ${M.GAP_CM} cm 더 커요. 다른 것은 물뿐이었으니, 물 때문에 차이가 생긴 거예요.</p>
      <p>동물도 달라져요. 너무 많이 먹고 달리지 않는 개는 살이 쪄요. 빛이 너무 적은 식물은 가늘고 창백하게 자라요.</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "콩 식물 두 개, 하나는 물을 줬어요",
  },
  {
    kicker: "2.4 · 3학년", title: "무리 지어 살기", sub: "함께하면 더 안전하고 더 강해요",
    body: `
      <p class="lede">어떤 동물은 <b>무리</b>를 지어 살아요. 무리에 있으면 살아남는 데 도움이 돼요.</p>
      <ul class="rules">
        <li><b>안전하게 지내기:</b> 물고기 떼는 함께 헤엄쳐요. 사냥꾼은 한 마리만 골라내기 어렵고, 많은 눈이 위험을 살펴요.</li>
        <li><b>먹이 찾기:</b> 늑대는 무리를 지어 사냥해서, 늑대 한 마리보다 큰 동물도 잡을 수 있어요.</li>
        <li><b>일 나누기:</b> 개미 집단이나 벌집에서는 곤충마다 맡은 일이 있어요.</li>
        <li><b>따뜻하게 지내기:</b> 펭귄은 추울 때 서로 바싹 붙어 있어요.</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "물고기 떼와 사냥꾼",
  },
  {
    kicker: "2.5 · 3학년", title: "살아남는 데 도움이 되는 차이", sub: "변이가 이로울 수 있어요",
    body: `
      <p class="lede">같은 종류의 생물도 모두 똑같지는 않아요. 어떤 차이는 살아남는 데 도움이 돼요.</p>
      <p>나방이 짙은 색 나무껍질 위에서 쉬고 있어요. 새는 눈에 보이는 나방을 잡아먹어요. 여름이 시작될 때 짙은색 나방은 ${M.MOTHS.dark}마리, 옅은색 나방은 ${M.MOTHS.light}마리예요(지어낸 수). 여름이 끝날 때는 이래요.</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>짙은색 나방은 나무껍질과 섞여 보이지 않아요. 이것을 <b>보호색</b>이라고 해요. 그래서 더 많이 살아남아 알을 낳아요.</p>
      <p>도움이 되는 다른 차이도 있어요. 가시가 더 긴 식물은 덜 먹히고, 더 빨리 달리는 토끼는 더 자주 도망쳐요.</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "어두운 나무껍질 위의 나방",
  },
  {
    kicker: "2.6 · 3학년", title: "화석과 변하는 서식지", sub: "과거의 단서, 그리고 장소가 변하면 생기는 일",
    body: `
      <p class="lede"><b>화석</b>은 아주 오래전 생물이 바위 속에 남은 것이에요.</p>
      <p>화석은 그곳이 어떤 곳이었는지 알려 줘요. 마른 언덕의 바위에 조개껍데기가 있으면 옛날에 바다가 그곳을 덮고 있었다는 것을 알 수 있어요. 남극에서 발견된 나무 화석은 그곳이 한때 숲이 자랄 만큼 따뜻했다는 것을 보여 줘요.</p>
      <p>어떤 서식지에서든 어떤 생물은 잘 살아남고, 어떤 생물은 살아남기 어렵고, 어떤 생물은 전혀 살아남지 못해요. 덥고 건조한 사막에서는 이래요.</p>
      ${rows(["생물", "사막에서"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>연못이 마르는 것처럼 서식지가 변하면, 어떤 생물은 떠나고, 어떤 생물은 죽고, 새로운 종류가 들어와요.</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "마른 언덕의 조개껍데기",
  },
];

export const PLATES = {
  ring1: { text: "한살이: 네 단계가 있고, 그다음 다시 시작해요.", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "알은 어린 애벌레가 먹을 수 있는 잎에 낳아요.", facts: () => [['stage', "4개 중 1"]] },
  larva1: { text: "애벌레(유충): 먹고 자라요.", facts: () => [['stage', "4개 중 2"]] },
  pupa1: { text: "번데기(용): 안에서 몸이 나비로 다시 만들어져요.", facts: () => [['stage', "4개 중 3"]] },
  adult1: { text: "어른 나비: 짝짓기를 하고 알을 낳아요.", facts: () => [['stage', "4점 중 4점"]] },
  now1: { text: "빨간 표시가 한 단계씩 한살이를 따라 돌아요.", facts: s => [["지금 단계", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "고양이 가족이 앉아 있는 바닥이에요.", facts: () => [] },
  parents2: { text: "부모: 회색 엄마와 흰색 아빠예요.", facts: () => [] },
  kittens2: { text: `새끼 고양이 ${M.KITTENS}마리. 털 색깔은 저마다 한쪽 부모를 닮았고, 크기는 조금씩 달라요.`, facts: s => [["지금까지 태어난 새끼", String(M.kitShown(s.c))]] },
  lines2: { text: "빨간 선은 각 새끼가 어느 부모에게서 털 색깔을 받았는지 보여 줘요.", facts: () => [["회색 새끼", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["흰색 새끼", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "햇빛이 드는 창가: 두 식물이 같은 빛을 받아요.", facts: () => [] },
  wet3: { text: "매일 물을 준 식물(지어낸 결과)이에요.", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "물을 거의 안 준 식물(지어낸 결과)이에요.", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "물: 달랐던 단 한 가지예요.", facts: () => [] },
  sea4: { text: "숨을 곳이 없는 탁 트인 물이에요.", facts: () => [] },
  school4: { text: "한 몸처럼 헤엄치는 물고기 떼예요. 사냥꾼은 한 마리만 골라낼 수 없어요.", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "사냥하는 큰 물고기예요. 가까이 오다가 포기해요.", facts: () => [] },
  tree5: { text: "나방이 쉬는 짙은 색 나무껍질의 나무예요.", facts: () => [] },
  dark5: { text: "짙은색 나방: 짙은 나무껍질 위에서는 새가 보기 어려워요.", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "옅은색 나방: 새가 쉽게 찾아내요.", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "여름이 지나면서 남은 나방의 수(지어낸 수)예요.", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "바위 층이에요. 가장 아래층이 가장 오래됐어요.", facts: () => [] },
  shells6: { text: "조개껍데기 화석이에요. 이곳이 한때 바닷속이었다는 것을 보여 줘요.", facts: () => [] },
  sea6: { text: "아주 오래전 이곳을 덮고 있던 바다예요.", facts: () => [] },
  land6: { text: "오늘날 이곳은 풀이 덮인 마른 땅이에요.", facts: () => [] },
};

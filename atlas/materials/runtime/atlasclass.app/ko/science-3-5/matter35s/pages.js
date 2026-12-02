// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "8장", title: "물질과 그 변화", sub: "입자, 성질, 새로운 물질",
    body: `
      <p class="lede"><b>물질</b>은 무게가 있고 공간을 차지하는 모든 것이에요. 물, 설탕, 공기, 그리고 여러분도 모두 물질이에요.</p>
      <p>모든 물질은 눈에 보이지 않을 만큼 작은 <b>입자</b>로 이루어져 있어요. 그림에서는 설탕을 물에 저어요. 설탕이 사라진 것처럼 보이지만, 저울을 보면 아직 있다는 것을 알 수 있어요. 물 ${M.WATER_G} g과 설탕 ${M.SUGAR_G} g을 합치면 ${M.SOLUTION_G} g이에요.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "저울 위의 설탕물",
  },
  {
    kicker: "8.1 · 5학년", title: "눈에 보이지 않을 만큼 작은 입자", sub: "공기도 물질이에요",
    body: `
      <p class="lede">공기는 눈에 보이지 않지만 입자로 이루어져 있어요. 풍선에 공기를 넣으면 입자가 안쪽에서 풍선 껍질을 밀어요. 그래서 풍선이 커져요.</p>
      <p>공기에도 무게가 있어요. 공기 1리터는 약 ${M.AIR_G_PER_L} g이에요. 그래서 ${M.BALLOON_L}리터짜리 풍선(지어낸 크기)에는 공기가 약 ${M.BALLOON_AIR_G} g 들어 있어요.</p>
      <p>그림의 빨간 공 하나는 아주 많은 진짜 입자를 나타내요. 진짜 입자는 돋보기로 봐도 보이지 않을 만큼 작아요.</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "공기로 부풀어 오르는 풍선",
  },
  {
    kicker: "8.2 · 5학년", title: "녹기", sub: "설탕은 아직 있어요",
    body: `
      <p class="lede">설탕이 <b>녹으면</b> 눈에 보이지 않을 만큼 작은 입자로 나뉘어요. 입자들은 물 입자 사이로 퍼져요.</p>
      <p>설탕은 더 이상 보이지 않지만 맛을 보면 알 수 있어요. 저울도 설탕이 아직 있다고 알려 줘요(지어낸 양).</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["설탕물", `${M.SOLUTION_G} g`]])}
      <p>물이 다 말라 버리면 설탕이 컵에 남아요.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "물속으로 퍼지는 설탕",
  },
  {
    kicker: "8.3 · 5학년", title: "모양이 바뀌어도 무게는 그대로예요", sub: "녹기, 얼기, 끓기",
    body: `
      <p class="lede">물질은 모양을 바꿀 수 있어요. 얼음은 물로 <b>녹고</b>, 물은 얼음으로 <b>얼고</b>, 물은 끓어서 기체가 돼요.</p>
      <p>물질이 모양을 바꿔도 무게는 그대로예요. ${M.ICE_G} g(지어낸 값)짜리 얼음 조각이 녹으면 물 ${M.ICE_G} g이 돼요. 입자가 더해지거나 빠져나간 것이 아니에요. 움직이는 방식만 달라진 거예요.</p>
      <p>모든 변화가 그래요. 물질의 전체 무게는 <b>보존</b>돼요(그대로 유지돼요).</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "저울 위에서 녹는 얼음 조각",
  },
  {
    kicker: "8.4 · 5학년", title: "물질의 성질", sub: "물질을 서로 구별하는 방법",
    body: `
      <p class="lede"><b>성질</b>은 물질에 대해 관찰하거나 실험해서 알 수 있는 것이에요. 성질을 알면 그 물질이 무엇인지 알아낼 수 있어요.</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>그림에서 자석이 모든 물체 위를 지나가요. 자석은 강철 못만 끌어올려요. 구리와 알루미늄도 금속이지만 자석은 끌어당기지 않아요.</p>
      <p>다른 성질로는 색깔, 단단한 정도, 고체인지 액체인지 기체인지가 있어요.</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "여섯 가지 물질 위의 자석",
  },
  {
    kicker: "8.5 · 5학년", title: "섞어서 새로운 것 만들기", sub: "새로운 물질, 그리고 같은 무게",
    body: `
      <p class="lede">두 물질을 섞으면 새로운 성질을 가진 <b>새로운 물질</b>이 생길 때가 있어요.</p>
      <p>베이킹 소다(가루)와 식초(액체)를 섞으면 보글보글 끓어올라요. 전에는 없던 기체인 이산화 탄소가 생겨요. 밀폐 봉지 안에서는 이 기체 때문에 봉지가 부풀어 올라요.</p>
      <p>봉지에서 아무것도 나가거나 들어오지 않았으니 무게는 그대로예요(지어낸 양).</p>
      ${rows(['', 'weight'], [["베이킹 소다", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["전과 후", `${M.BAG_G} g`]])}
      <p>섞는다고 항상 새로운 것이 생기지는 않아요. 모래와 쇳가루는 <b>혼합물</b>이 돼요. 각각 자기 성질을 그대로 가지고 있어서, 자석으로 쇠를 다시 골라낼 수 있어요.</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "밀폐 봉지 속 베이킹 소다와 식초",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "펌프가 풍선에 공기를 밀어 넣어요.", facts: () => [] },
  balloon1: { text: "안에 있는 공기가 공간을 차지하기 때문에 풍선이 커져요.", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "공기 입자: 눈에 보이지 않을 만큼 작지만 풍선을 밀고 무게도 있어요.", facts: () => [["공기 1리터", `약 ${M.AIR_G_PER_L} g`], [`${M.BALLOON_L} liters`, `약 ${M.BALLOON_AIR_G} g`]] },
  scale2: { text: "설탕이 녹기 전과 후에 저울의 눈금이 같아요.", facts: () => [["물 + 설탕", `${M.WATER_G} g + ${M.SUGAR_G} g`], ["설탕물", `${M.SOLUTION_G} g`]] },
  glass2: { text: "물이 담긴 컵. 입자(파란색)는 늘 움직이고 있어요.", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "설탕 입자(빨간색)가 물 입자 사이로 퍼져요. 눈에 보이지 않을 만큼 작지만 아직 있어요.", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "덩어리"]] },
  scale3: { text: "얼음이 녹는 동안에도 저울의 눈금은 같아요.", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "얼음: 고체인 물. 따뜻해지면 녹아서 액체가 돼요.", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "녹은 물: 같은 입자가 이제 액체가 되었어요.", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "여섯 가지 물질로 만든 여섯 개의 물체.", facts: () => [] },
  magnet4: { text: "자석. 철과 강철을 끌어당기기 때문에 이 여섯 가지 중에서는 못만 골라내요.", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "보글보글 끓어오르기 전과 후에 저울의 눈금이 같아요.", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "밀폐 봉지: 아무것도 들어오거나 나갈 수 없어요.", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "부풀어 올랐어요" : 'flat']] },
  vinegar5: { text: "식초, 액체예요.", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "베이킹 소다, 하얀 가루예요. 보글보글 끓어오르면서 새로운 물질로 바뀌어요.", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "이산화 탄소 기체: 섞어서 만들어진 새로운 물질이에요.", facts: () => [["전체 무게", `${M.BAG_G} g, 변하지 않았어요`]] },
};

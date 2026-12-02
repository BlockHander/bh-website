// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "8장", title: "서식지, 씨앗, 꽃가루 매개자", sub: "식물과 동물은 서로 도와요",
    body: `
      <p class="lede">벌이 달콤한 꿀을 마시러 꽃에 와요.</p>
      <p><b>꽃가루</b>라는 고운 가루가 벌에 묻어요. 벌은 그것을 다음 꽃으로 날라요.</p>
      <p>벌은 먹이를 얻어요. 꽃은 꽃가루를 받아서 씨앗을 만들 수 있어요. 식물과 동물은 서로 도와요.</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "꽃 세 송이를 찾아가는 벌",
  },
  {
    kicker: "8.1 · 2학년", title: "식물이 자라는 데 필요한 것", sub: "공정한 실험",
    body: `
      <p class="lede">식물은 물과 빛이 필요할까요? 한 반이 식물 ${M.TEST1.length}개로 ${M.DAYS1}일 동안 실험해요.</p>
      <p>세 식물 모두 키가 ${M.START_CM} cm에서 시작해요. 각각 한 가지만 달라요.</p>
      <table class="data"><tr><th>식물</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>${M.DAYS1}일째(cm)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>물과 빛이 모두 있는 식물은 ${ok.cm} cm까지 자랐어요. ${dry.name.toLowerCase()} 식물은 시들었어요. ${dark.name.toLowerCase()} 식물은 가늘고 약하게 자랐어요.</p>
      <p>식물이 잘 자라려면 <b>물</b>과 <b>빛</b>이 필요해요.</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "식물 세 개, 두 주",
  },
  {
    kicker: "8.2 · 2학년", title: "씨앗이 여행하는 방법", sub: "바람, 털, 물",
    body: `
      <p class="lede">식물은 걸어 다닐 수 없어요. 하지만 씨앗은 여행할 수 있어요.</p>
      <ul class="rules">${M.WAYS2.map(w => `<li><b>${w.seed}</b> 같은 어떤 씨앗은 ${w.how}.</li>`).join('')}</ul>
      <p>동물도 도와요. 어떤 동물은 열매를 먹고 씨앗을 멀리 떨어뜨려요.</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "씨앗이 여행하는 세 가지 방법",
  },
  {
    kicker: "8.3 · 2학년", title: "꽃가루가 씨앗을 만들어요", sub: "꽃가루를 나르는 동물이 하는 일",
    body: `
      <p class="lede">많은 꽃은 다른 꽃의 꽃가루가 있어야 씨앗을 만들 수 있어요.</p>
      <p>벌은 첫 번째 꽃에서 꽃가루를 묻혀요. 그 꽃가루를 두 번째 꽃으로 가져가요. 그러면 두 번째 꽃이 씨앗을 만들 수 있어요.</p>
      <p>꽃가루를 나르는 동물을 <b>꽃가루 매개자</b>라고 해요. 벌, 나비, 나방, 그리고 어떤 새와 박쥐가 꽃가루 매개자예요.</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "한 꽃에서 다른 꽃으로 가는 꽃가루",
  },
  {
    kicker: "8.4 · 2학년", title: "서식지", sub: "한곳에 사는 여러 종류의 생물",
    body: `
      <p class="lede"><b>서식지</b>는 식물이나 동물이 사는 곳이에요.</p>
      <p>한 반이 눈에 보이는 생물의 종류를 세어요. 연못에는 ${M.POND4.join(', ')}이 있어요. 모두 ${M.POND4.length}종류예요.</p>
      <p>들판에는 ${M.FIELD4.join(', ')}이 있어요. 모두 ${M.FIELD4.length}종류예요.</p>
      <p>서식지마다 여러 종류의 생물이 있어요. 모두 그곳에서 필요한 것을 얻어요.</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "연못과 들판",
  },
  {
    kicker: "8.5 · 유치원~2학년", title: "모형 벌 만들기", sub: "어떻게 되는지 실험해 봐요",
    body: `
      <p class="lede">꽃가루를 나르는 동물의 <b>모형</b>을 만들 수 있어요.</p>
      <p>종이 꽃에 가루를 ${M.DOTS5}점 올려요. 솜털 막대로 살짝 대 봐요. 그다음 두 번째 꽃에 대요.</p>
      <p>한 번 해 보니 막대에 ${M.STUCK5}점이 묻었어요. 두 번째 꽃에는 ${M.LEFT5}점이 남았어요. 벌처럼 되었어요!</p>
      <p>매끈한 막대로도 해 봐요. 어느 쪽이 가루를 더 많이 옮길까요?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "모형 벌인 솜털 막대",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "꽃은 달콤한 꿀을 만들어요. 벌이 마시러 와요.", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "벌은 꽃가루를 꽃에서 꽃으로 날라요.", facts: s => [["현재 위치", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "식물마다 달라진 것은 한 가지뿐이에요.", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "한 식물에는 빛이 닿지 않게 해요.", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "식물 두 개는 물을 받아요.", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "가볍고 보송보송한 씨앗이 날아가요.", facts: () => [["운반 수단", "바람"]] },
  fur2: { text: "갈고리가 털에 걸려요. 씨앗이 함께 따라가요.", facts: () => [["운반 수단", "동물"]] },
  water2: { text: "코코넛은 바다 위를 멀리 떠 가요.", facts: () => [["운반 수단", "물"]] },
  flower3: { text: "두 번째 꽃은 첫 번째 꽃의 꽃가루가 필요해요.", facts: () => [] },
  seeds3: { text: "꽃가루가 오면 씨앗이 생겨요.", facts: () => [['seeds', '6']] },
  bee3: { text: "꽃가루를 나르는 동물이에요.", facts: s => [["꽃가루를 나름", M.U(s.c) < 0.5 ? 'yes' : "조금 남았어요"]] },
  pond4: { text: "물에 있는 서식지예요.", facts: () => [['kinds', `${M.POND4.length}`], ["생물", M.POND4.join(', ')]] },
  field4: { text: "땅에 있는 서식지예요.", facts: () => [['kinds', `${M.FIELD4.length}`], ["생물", M.FIELD4.join(', ')]] },
  flowers5: { text: "종이 꽃이에요. 가루가 꽃가루를 대신해요.", facts: () => [["처음의 점", `${M.DOTS5}`]] },
  stick5: { text: "벌처럼 솜털이 있어요. 가루가 달라붙어요.", facts: () => [["묻은 것", `${M.STUCK5}`], ["꽃 2에 남은 것", `${M.LEFT5}`]] },
};

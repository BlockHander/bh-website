// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "11장", title: "태양, 별, 중력, 그림자", sub: "지구의 자전과 공전이 보여 주는 것",
    body: `
      <p class="lede">날마다 태양이 하늘을 가로지르는 것처럼 보이고, 그림자는 돌아가며 길이가 바뀌어요. 밤이 되면 별이 나타나요.</p>
      <p>태양이 정말로 하늘을 가로질러 움직이는 것은 아니에요. 지구가 돌고 있어요. 이 단원에서는 지구의 자전, 태양 둘레를 도는 움직임, 중력으로 우리가 보는 것을 설명해요.</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "하루 동안 막대의 그림자",
  },
  {
    kicker: "11.1 · 5학년", title: "중력은 아래로 당겨요", sub: "그리고 아래는 지구 중심 쪽이에요",
    body: `
      <p class="lede"><b>중력</b>은 물체 사이에 작용하는 끌어당기는 힘이에요. 지구의 중력은 모든 것을 지구의 <b>중심</b> 쪽으로 당겨요.</p>
      <p>지구는 공 모양이라서 “아래”는 장소마다 달라요. 그림에서는 지구의 네 면에 사람들이 서 있어요. 각자 공을 떨어뜨리면 모든 공이 중심 쪽으로, 그 사람 발밑의 땅으로 떨어져요.</p>
      <p>그래서 지구 반대편에 있는 사람들도 떨어지지 않아요. 그들에게도 아래는 지구의 중심 쪽이에요.</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "아래는 지구의 중심 쪽이에요",
  },
  {
    kicker: "11.2 · 5학년", title: "태양은 별이에요", sub: "더 가까워서 더 밝아 보여요",
    body: `
      <p class="lede">태양은 우리가 밤에 보는 별과 같은 <b>별</b>이에요. 태양이 훨씬 더 크고 밝아 보이는 것은 우리에게 훨씬 더 가깝기 때문이에요.</p>
      <p>태양은 약 ${M.SUN_MKM}백만 km 떨어져 있어요. 태양의 빛이 우리에게 오는 데 약 ${M.SUN_LIGHT[0]}분 ${M.SUN_LIGHT[1]}초가 걸려요. 태양 다음으로 가까운 별인 프록시마 센타우리는 약 ${M.PROXIMA_SHOW}광년 떨어져 있어요. 그 빛이 여기까지 오는 데 ${Math.floor(M.PROXIMA_SHOW)}년이 넘게 걸려요. 태양보다 약 ${k(M.TIMES_FARTHER)}배 멀어요.</p>
      <p>똑같은 전등 두 개로도 같은 생각을 볼 수 있어요(지어낸 예). 하나는 여러분에게서 ${M.LAMPS.near} m, 다른 하나는 ${M.LAMPS.far} m 떨어져 있어요. 가까운 전등이 훨씬 더 밝아 보여요.</p>
      <p class="small">거리: 천문단위(IAU)와 가이아 위성의 프록시마 센타우리 측정값.</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "가까운 별과 먼 별",
  },
  {
    kicker: "11.3 · 5학년", title: "하루 동안의 그림자", sub: "길이와 방향이 바뀌어요",
    body: `
      <p class="lede"><b>그림자</b>는 물체가 햇빛을 막는 곳에 생겨요. 그림자는 언제나 태양의 반대쪽을 가리켜요.</p>
      <p>아침에는 태양이 동쪽 낮은 곳에 있어서 막대의 그림자가 길고 서쪽을 가리켜요. 정오에는 태양이 가장 높아서 그림자가 가장 짧아요. 저녁에는 태양이 서쪽 낮은 곳에 있어서 그림자가 다시 길어지고 동쪽을 가리켜요.</p>
      <p>지어낸 어느 날의 ${M.POST} m 막대예요.</p>
      ${rows(['time', "태양의 높이", 'shadow', "그림자가 가리키는 쪽"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "그림자가 돌아가며 짧아져요",
  },
  {
    kicker: "11.4 · 5학년", title: "낮과 밤", sub: "지구는 하루에 한 번 자전해요",
    body: `
      <p class="lede">지구는 <b>자전축</b>을 중심으로 ${M.DAY_H}시간에 한 번 돌아요. 그것이 하루예요.</p>
      <p>태양은 지구에서 태양을 향한 반쪽만 비춰요. 그 반쪽은 <b>낮</b>이에요. 다른 반쪽은 <b>밤</b>이에요. 지구가 돌면서 각 장소는 낮에서 밤으로, 다시 낮으로 옮겨 가요.</p>
      <p>지구는 한 시간에 ${M.DEG_PER_H}°씩 돌아요. 지구가 동쪽으로 돌기 때문에 태양은 동쪽에서 뜨고 서쪽으로 지는 것처럼 보여요.</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "햇빛 속에서 도는 지구",
  },
  {
    kicker: "11.5 · 5학년", title: "일 년 동안의 별", sub: "지구의 공전이 밤하늘을 바꿔요",
    body: `
      <p class="lede">지구는 태양 둘레도 돌아요. 한 바퀴, 즉 <b>공전</b> 한 번에 한 해, 약 ${M.YEAR_D}일이 걸려요.</p>
      <p>밤에는 태양의 반대쪽, 지구의 어두운 면에서 바깥을 봐요. 지구가 공전 궤도를 따라 움직이면 밤인 쪽이 서로 다른 별을 향해요. 그래서 <b>별자리</b>라고 부르는 어떤 별의 모양은 일 년 중 어떤 때에만 볼 수 있어요.</p>
      <p>북반구에서 ${M.SKY[0][0]}는 ${M.SKY[0][1]}에 저녁 하늘에서 빛나요. ${M.SKY[1][0]}는 ${M.SKY[1][1]}에 저녁 하늘에서 빛나요.</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "지구의 공전 궤도와 두 별자리",
  },
];

export const PLATES = {
  ground3: { text: "동서남북이 표시된 평평한 땅이에요.", facts: () => [] },
  post3: { text: `높이가 ${M.POST} m인 막대예요. 뒤쪽으로 가는 햇빛을 막아요.`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "막대의 그림자예요. 태양의 반대쪽을 가리키고, 태양이 가장 높을 때 가장 짧아요.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "지어낸 어느 날의 태양: 동쪽에서 떠올라 정오에 남쪽에서 가장 높고 서쪽으로 져요.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "태양이 하늘을 가로지르는 길이에요. 지구의 자전 때문에 생겨요.", facts: () => [['highest', `정오에 ${M.NOON_ALT}°`]] },
  earth1: { text: "공 모양의 지구예요. 지구의 중력은 중심 쪽으로 당겨요.", facts: () => [] },
  people1: { text: "지구의 네 면에 서 있는 사람들이에요. 각자에게 아래는 중심 쪽이에요.", facts: () => [] },
  balls1: { text: "각 사람이 떨어뜨린 공은 지구의 중심 쪽으로 떨어져요.", facts: () => [] },
  pull1: { text: "중력이 당기는 힘: 모든 화살표가 지구의 중심을 가리켜요.", facts: () => [["떨어지는 공은 점점 빨라져요", `1초마다 ${M.G} m/s`]] },
  earth2: { text: "우리가 별을 보는 곳인 지구예요.", facts: () => [] },
  sun2: { text: "태양: 별이고, 우리에게 가장 가까운 별이에요.", facts: () => [['distance', `약 ${M.SUN_MKM}백만 km`], ["빛이 걸리는 시간", `${M.SUN_LIGHT[0]}분 ${M.SUN_LIGHT[1]}초`]] },
  view2: { text: "지구에서 본 각 별의 크기: 별의 크기를 거리로 나눈 값이에요.", facts: () => [] },
  star2: { text: "태양만큼 큰 별이지만 훨씬 더 멀어서 희미한 점으로 보여요.", facts: () => [["프록시마 센타우리", `${M.PROXIMA_SHOW} light-years`], ["태양보다 몇 배 멀어요", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "지구로 오는 빛이에요. 먼 별에서 온 빛은 도착하는 데 몇 년이 걸려요.", facts: () => [] },
  earth4: { text: "한쪽이 태양빛을 받는 지구예요.", facts: () => [] },
  axis4: { text: "지구의 자전축, 지구가 도는 중심선이에요.", facts: () => [["한 바퀴", `${M.DAY_H} hours`]] },
  equator4: { text: "지구와 함께 도는 적도예요.", facts: () => [['turns', `시간당 ${M.DEG_PER_H}°`]] },
  person4: { text: "지구의 자전에 실려 낮에서 밤으로 옮겨 가는 사람이에요.", facts: s => [["현지 시간", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "지구 공전 궤도의 가운데에 있는 태양이에요.", facts: () => [] },
  orbit5: { text: "지구가 태양 둘레를 도는 길이에요. 한 바퀴가 한 해예요.", facts: () => [["한 바퀴", `${M.YEAR_D} days`]] },
  earth5: { text: "지구예요. 화살표는 밤인 쪽이 바라보는 방향을 보여 줘요.", facts: s => [["밤하늘에 보이는 것", M.facing(s.c) < 0 ? "다른 별들" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]}는 북반구에서 겨울 저녁 하늘에 보이는 별자리예요.`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]}는 북반구에서 여름 저녁 하늘에 보이는 별자리예요.`, facts: () => [] },
};

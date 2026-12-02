// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

export const PAGES = [
  {
    kicker: "3장", title: "날씨와 기후", sub: "하늘을 재고 그 규칙을 찾기",
    body: `
      <p class="lede"><b>날씨</b>는 한 장소, 한 시간의 공기 상태예요. 덥거나 춥고, 습하거나 건조하고, 고요하거나 바람이 부는 것이에요.</p>
      <p>과학자들은 날마다 날씨를 재고 규칙을 찾아요. 규칙을 알면 날씨가 보통 어떨지 예측할 수 있어요.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "기상 관측소",
  },
  {
    kicker: '3.1 · Grade 3', title: "날씨 재기", sub: "공기를 읽는 도구",
    body: `
      <p class="lede"><b>기상 관측소</b>에는 날씨를 재는 도구가 있어요.</p>
      <ul class="rules">
        <li><b>온도계:</b> 공기가 얼마나 따뜻한지 나타내는 온도를 도(°F)로 재요.</li>
        <li><b>우량계:</b> 비와 눈을 모아서 얼마나 내렸는지 인치로 재요.</li>
        <li><b>풍향계:</b> 바람이 불어오는 방향을 가리켜요.</li>
        <li><b>풍속계:</b> 바람이 셀수록 컵이 더 빨리 돌아요.</li>
      </ul>
      <p>그림에서는 하루가 지나가요(지어낸 측정값). 공기가 ${M.DAY.low} °F에서 ${M.DAY.high} °F로 따뜻해져요. 오후에 구름이 지나가며 비 ${M.DAY.rain}인치를 내려요. 바람은 ${M.DAY.from}쪽에서 불어요.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "관측소의 하루",
  },
  {
    kicker: '3.2 · Grade 3', title: "그래프로 보는 날씨 자료", sub: "예측에 도움이 되는 규칙",
    body: `
      <p class="lede">날씨는 날마다 변해요. 하지만 여러 해 동안 기록하면 규칙이 나타나요.</p>
      <p>막대그래프는 시카고에서 평범한 달에 비와 눈(녹인 물)이 얼마나 내리는지 보여 줘요. ${M.NORMAL_YEARS}년 동안의 평균이에요.</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>이 규칙으로 예측할 수 있어요. 시카고에서 ${MONTH[M.WARMEST]}에 소풍을 계획하면 아마 따뜻할 거예요. 일 년 전체로는 약 ${M.YEAR_PRECIP}인치가 내려요.</p>
      <p class="small">1991–2020 평년값, 미국 국립기상청 시카고 사무소.</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "시카고의 달별 강수량",
  },
  {
    kicker: "3.3 · 3학년", title: "세계의 기후", sub: "한 장소의 평소 날씨",
    body: `
      <p class="lede"><b>기후</b>는 한 장소의 여러 해 동안의 평소 날씨예요. 날씨는 하루의 모습이고, 기후는 그 규칙이에요.</p>
      <p>적도 근처는 햇빛을 가장 곧게 받아서 따뜻해요. 극 근처는 햇빛을 비스듬히 받아서 추워요.</p>
      ${rows(['climate', 'where', "어떤 곳일까요"], M.CLIMATES)}
      <p>생물은 자기 기후에 알맞게 살아요. 북극곰은 추위를 견디도록 두꺼운 털이 있어요. 선인장은 건조한 사막에서 쓰려고 물을 저장해요.</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "지구의 기후대",
  },
  {
    kicker: "3.4 · 3학년", title: "날씨로부터 안전하게 지내기", sub: "피해를 줄이는 설계",
    body: `
      <p class="lede">사람들은 폭풍을 막을 수 없지만, 폭풍이 주는 피해를 줄이는 방법을 설계할 수는 있어요.</p>
      ${rows(['hazard', "도움이 되는 설계"], M.HAZARDS)}
      <p>그림에서는 큰비가 와서 강물이 불어나요. 긴 흙벽인 <b>제방</b>이 물이 마을로 들어가지 못하게 막아요. 번개는 높은 <b>피뢰침</b>에 떨어지고, 전선이 번개를 집 안이 아닌 땅으로 안전하게 보내요.</p>
      <p>일기 예보와 경보도 도움이 돼요. 사람들이 준비하거나 안전한 곳으로 갈 시간을 줘요.</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "제방과 피뢰침",
  },
];

export const PLATES = {
  ground1: { text: "탁 트인 곳이라서 건물과 나무가 바람이나 비를 막지 않아요.", facts: () => [] },
  thermo1: { text: "온도계예요. 공기가 따뜻해지면 빨간 액체가 올라가요.", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "우량계예요. 안에 든 물이 비가 얼마나 왔는지 보여 줘요.", facts: s => [["지금까지 내린 비", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "높은 기둥이 탁 트인 곳의 바람 속에 바람 도구를 높이 들어 올려요.", facts: () => [] },
  vane1: { text: "풍향계예요. 화살표가 바람이 불어오는 쪽을 가리켜요.", facts: () => [["바람이 불어오는 쪽", `the ${M.DAY.from}`]] },
  cups1: { text: "풍속계예요. 바람이 셀수록 컵이 더 빨리 돌아요.", facts: () => [] },
  cloud1: { text: "오후에 지나가는 비구름이에요.", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `바람이 ${M.DAY.from}쪽에서 불어요.`, facts: () => [] },
  axis2: { text: "그래프: 아래쪽은 달, 옆쪽은 인치예요.", facts: () => [] },
  bars2: { text: "시카고의 달별 평년 비와 눈, 1991–2020(미국 국립기상청).", facts: () => [["일 년 전체", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "지금 그리고 있는 달이에요.", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["비와 눈", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "열대 지역은 적도 근처이고, 일 년 내내 더워요.", facts: () => [["적도에서", `${M.TILT}°까지`]] },
  northT3: { text: "북쪽 온대 지역: 여름은 따뜻하고 겨울은 추워요. 미국 대부분이 여기에 있어요.", facts: () => [] },
  southT3: { text: "남쪽 온대 지역이에요.", facts: () => [] },
  northP3: { text: "북쪽 극지방은 북극 둘레이고, 일 년 내내 추워요.", facts: () => [] },
  southP3: { text: "남쪽 극지방은 남극 대륙으로, 가장 춥고 바람이 세고 건조한 대륙이에요.", facts: () => [] },
  sun3: { text: "햇빛은 적도 근처에서는 곧게 닿고 극 근처에서는 비스듬히 닿아요.", facts: () => [] },
  land4: { text: "마을이 세워진 강가의 낮은 땅이에요.", facts: () => [] },
  river4: { text: "강이에요. 큰비가 오면 물이 불어나요.", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "제방: 홍수 물이 마을로 들어가지 못하게 막는 긴 흙벽이에요.", facts: () => [] },
  house4: { text: "제방 덕분에 마르고 피뢰침 덕분에 안전한 집이에요.", facts: () => [] },
  rod4: { text: "땅속까지 전선이 이어진 피뢰침이에요.", facts: () => [] },
  bolt4: { text: "번개가 높은 피뢰침에 떨어져 전선을 타고 땅으로 흘러가요.", facts: () => [] },
  storm4: { text: "큰비와 번개를 가져오는 폭풍 구름이에요.", facts: () => [] },
};

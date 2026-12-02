// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "7장", title: "변화하는 지구 표면", sub: "층, 풍화, 침식, 재해",
    body: `
      <p class="lede">지구의 표면은 늘 변하고 있어요. 대부분의 변화는 강이 바위를 깎는 것처럼 아주 느려요. 지진처럼 빠른 변화도 있어요.</p>
      <p>그림에서는 바위 층이 아주 오랜 시간에 걸쳐 차곡차곡 쌓여요. 층에는 땅이 어떠했는지가 기록으로 남아 있어요.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "쌓이는 바위 층",
  },
  {
    kicker: "7.1 · 4학년", title: "바위 층과 화석", sub: "절벽에서 이야기 읽기",
    body: `
      <p class="lede">모래와 진흙은 평평한 층으로 가라앉아 천천히 단단한 바위가 돼요. 새로운 층은 오래된 층 위에 생기기 때문에 <b>가장 오래된 층은 맨 아래</b>에 있어요.</p>
      ${rows(['layer', 'rock', "만들어진 곳"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">그림의 층은 원리를 보여 주려고 지어낸 거예요.</p>
      <p><b>화석</b>은 생물이 바위 속에 남은 흔적이에요. 층에 조개껍데기가 있으면, 오늘날은 마른 땅이나 산이라 하더라도 그 층이 만들어질 때 그곳이 물속에 있었다는 뜻이에요.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "석회암 속의 조개 화석",
  },
  {
    kicker: "7.2 · 4학년", title: "풍화", sub: "바위를 더 작은 조각으로 부수기",
    body: `
      <p class="lede"><b>풍화</b>는 바위를 더 작은 조각으로 부수는 일이에요. 물, 얼음, 바람, 식물이 모두 풍화를 일으켜요.</p>
      <p>그림에서는 물이 바위의 틈을 채워요. 물이 얼면 부피가 약 ${M.SWELL}% 늘어나요. 얼음이 틈을 더 넓게 밀어요. 얼음이 녹으면 물이 다시 차고 또 얼어요. 조금씩 바위가 쪼개져요.</p>
      <ul class="rules">
        <li><b>식물:</b> 뿌리가 틈으로 자라 들어가 틈을 벌려요.</li>
        <li><b>바람:</b> 불어 온 모래가 바위를 긁어내요.</li>
        <li><b>물:</b> 흐르는 물이 돌을 서로 부딪혀 둥글게 만들어요.</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "바위를 쪼개는 얼음",
  },
  {
    kicker: "7.3 · 4학년", title: "침식과 퇴적", sub: "조각을 옮기고, 내려놓아요",
    body: `
      <p class="lede"><b>침식</b>은 부서진 바위를 실어 가는 일이에요. 움직이는 물, 바람, 얼음이 대부분을 해요.</p>
      <p>그림에서는 강이 모래와 돌을 실어 가면서 물길을 점점 더 깊게 깎아요. 강이 바다에 닿는 곳에서는 물이 느려지고 모래를 내려놓아요. 내려놓는 것을 <b>퇴적</b>이라고 해요. 시간이 지나면 퇴적으로 <b>삼각주</b>라고 부르는 새로운 땅이 만들어져요.</p>
      <p>침식은 보통 느려요. 콜로라도강은 대략 지난 ${M.CANYON.myLo}백만 년에서 ${M.CANYON.myHi}백만 년 동안 그랜드 캐니언을 깎았어요. 오늘날 협곡은 강을 따라 길이가 약 ${M.CANYON.miles}마일이고 깊이는 약 ${M.CANYON.deepMi}마일(${M.CANYON.deepKm} km)이에요.</p>
      <p class="small">그랜드 캐니언의 수치는 미국 국립공원관리청 자료예요.</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "협곡을 깎는 강",
  },
  {
    kicker: "7.4 · 4학년", title: "지도 위의 규칙", sub: "산, 화산, 지진이 있는 곳",
    body: `
      <p class="lede">지도는 지구의 여러 특징이 어디에 있는지 보여 줘요. 한 지도에 모두 표시하면 규칙이 나타나요.</p>
      <p>지구의 바깥 껍데기는 <b>판</b>이라고 부르는 거대한 조각으로 나뉘어 있어요. 판이 만나는 곳에서는 땅이 흔들리는 지진이 일어나고, 화산이 생기고, 산이 솟아올라요.</p>
      <p>많은 판의 경계가 태평양을 둘러싸고 있어요. 그곳에는 화산과 지진이 아주 많아서 <b>불의 고리</b>라고 불러요. 세계에서 가장 큰 지진의 약 ${M.RING_PCT}%가 이 고리를 따라 일어나요.</p>
      <p class="small">지진의 비율은 미국 지질조사국 자료예요.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "불의 고리",
  },
  {
    kicker: "7.5 · 4학년", title: "재해에서 안전하게 지내기", sub: "피해를 줄이는 설계",
    body: `
      <p class="lede">우리는 지진, 홍수, 화산 폭발을 막을 수 없어요. 하지만 피해를 줄이는 방법을 설계할 수는 있어요.</p>
      ${rows(['hazard', "해가 하나"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>한 학급이 탑을 만들어 탁자 위에서 ${M.TEST_SHAKES}번 흔들었어요(지어낸 결과).</p>
      ${rows(['design', "버틴 흔들림 횟수", "비용(블록 수)"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>가장 오래 버틴 것: ${M.BEST}. 엔지니어는 이렇게 설계를 비교한 뒤 비용 대비 가장 잘 작동하는 것을 골라요.</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "흔들리는 탁자 위의 두 탑",
  },
];

export const PLATES = {
  layers1: { text: "차곡차곡 쌓인 바위 층이에요. 맨 아래가 가장 오래됐어요.", facts: s => [["지금까지의 층", String(M.layersDown(s.c))]] },
  fossil1: { text: `${M.LAYERS[M.FOSSIL][0]} 속의 조개 화석이에요. 이곳은 한때 얕은 바다였어요.`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "셰일과 석회암이 만들어지는 동안 이곳을 덮고 있던 바다예요.", facts: () => [] },
  ground2: { text: "바위 아래의 땅이에요.", facts: () => [] },
  rock2: { text: "금이 간 큰 바위예요. 얼 때마다 조금씩 더 벌어져요.", facts: () => [] },
  ice2: { text: `틈 속의 물이에요. 얼면 약 ${M.SWELL}% 더 많은 공간을 차지해서 바위를 밀어 벌려요.`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`물 ${M.ICE_L} mL`, `얼음 약 ${M.ICE_AFTER} mL`]] },
  plateau3: { text: "땅: 강이 깎아 내려가는 바위 층이에요.", facts: () => [] },
  river3: { text: "강: 모래와 돌을 실어 가는 흐르는 물이에요.", facts: () => [] },
  sea3: { text: "바다예요. 여기서 강이 느려지고 실어 온 것을 내려놓아요.", facts: () => [] },
  sand3: { text: "모래와 진흙: 강이 실어 가고(침식), 바다에서 내려놓아(퇴적) 삼각주를 만들어요.", facts: () => [["그랜드 캐니언의 깊이", `약 ${M.CANYON.deepKm} km`], ["깎는 데 걸린 시간", `약 ${M.CANYON.myLo}–${M.CANYON.myHi}백만 년`]] },
  pacific4: { text: "가장 큰 바다인 태평양이에요. 둘레의 많은 곳에 판의 경계가 있어요.", facts: () => [] },
  land4: { text: "태평양 둘레의 땅이에요. 서쪽에 아시아와 오스트레일리아, 동쪽에 아메리카가 있어요.", facts: () => [] },
  volcanoes4: { text: "태평양을 둥글게 둘러싼 화산: 불의 고리예요.", facts: () => [] },
  quakes4: { text: "지진도 고리를 따라 일어나요. 판이 서로 밀고 미끄러지는 곳이에요.", facts: () => [["이곳의 가장 큰 지진", `약 ${M.RING_PCT}%`]] },
  table5: { text: "지진 때의 땅처럼 흔들리는 탁자예요.", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "아무것도 없는 탑이에요. 많이 흔들려요.", facts: () => [['lasted', `흔들림 ${M.TEST_SHAKES}번 중 ${M.DESIGNS[0][1]}번`]] },
  braced5: { text: "빨간 가새가 있는 탑이에요. 가새가 각 층을 단단하게 해서 덜 흔들려요.", facts: () => [['lasted', `흔들림 ${M.TEST_SHAKES}번 중 ${M.DESIGNS[1][1]}번`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "2장", title: "햇빛, 따뜻함, 날씨", sub: "해가 땅을 따뜻하게 해요",
    body: `
      <p class="lede">햇빛은 물건을 따뜻하게 해요.</p>
      <p>한 학급이 온도계 두 개를 밖에 놓아요. 하나는 햇빛 속에, 하나는 그늘 속에 있어요.</p>
      <p>아침에는 둘 다 ${M.START0}°를 가리켜요. 정오에는 햇빛 속의 온도계가 ${M.SUN0}°, 그늘 속의 온도계가 ${M.SHADE0}°를 가리켜요.</p>
      <p>더 <b>따뜻해지면</b> 빨간 선이 올라가요.</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "햇빛 속과 그늘 속",
  },
  {
    kicker: "2.1 · 유치원", title: "해는 물건을 따뜻하게 해요", sub: "모래, 바위, 물",
    body: `
      <p class="lede">해가 모래, 바위, 물을 비춰요.</p>
      <p>한 학급이 아침에 세 가지를 확인해요. 셋 다 ${M.START1}°예요.</p>
      <p>정오에 다시 확인해요.</p>
      <table class="data"><tr><th>물질</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>정오</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>셋 다 햇빛을 받아 더 따뜻해졌어요. 어떤 것은 다른 것보다 더 따뜻해졌어요.</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "해 아래의 모래, 바위, 물",
  },
  {
    kicker: '2.2 · Kindergarten', title: "그늘을 만들어요", sub: "햇빛을 막아 시원하게 지내요",
    body: `
      <p class="lede">운동장의 한 자리가 뜨거워져요.</p>
      <p>학급이 <b>그늘</b>을 만들어요. 그늘이 햇빛을 막아 줘요.</p>
      <p>햇빛 속에서 그 자리는 ${M.OPEN2}°예요. 그늘 아래에서는 ${M.UNDER2}°예요.</p>
      <p>나무, 우산, 지붕도 모두 그늘을 만들 수 있어요.</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "뜨거운 자리 위의 그늘막",
  },
  {
    kicker: "2.3 · 유치원", title: "날씨는 어떨까요?", sub: "하늘을 올려다보고 온도계를 봐요",
    body: `
      <p class="lede"><b>날씨</b>는 오늘 하늘과 공기가 어떤지를 말해요.</p>
      <p>${M.KINDS3.slice(0, -1).join(", ")} 또는 ${M.KINDS3.at(-1)}일 수 있어요. 바람이 불 수도 있어요.</p>
      <p>하늘을 봐요. 온도계를 읽으면 얼마나 따뜻한지 알 수 있어요.</p>
      <p>날씨는 날마다 바뀔 수 있어요.</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "네 가지 날씨",
  },
  {
    kicker: "2.4 · 유치원", title: "날씨에는 규칙이 있어요", sub: "날수를 세어 봐요",
    body: `
      <p class="lede">한 학급이 ${M.MONTH4} 동안 날마다 날씨를 표시해요.</p>
      <table class="data"><tr><th>날씨</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>날수</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>${cap(M.most4)}인 날이 가장 많았어요. ${cap(M.least4)}인 날이 가장 적었어요.</p>
      <p>어떤 규칙은 해마다 되풀이돼요. 여름은 따뜻하고 겨울은 추워요.</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `${M.MONTH4}의 우리 날씨`,
  },
  {
    kicker: "2.5 · 유치원", title: "폭풍에 대비해요", sub: "일기 예보는 무엇이 오는지 알려 줘요",
    body: `
      <p class="lede"><b>일기 예보</b>는 날씨가 어떨지 알려 줘요.</p>
      <p>이 예보는 폭풍이 오고 있다고 해요. 가족은 폭풍이 오기 전에 안으로 들어가요.</p>
      <p>폭풍은 강한 바람, 많은 비, 번개를 가져올 수 있어요. 천둥소리가 들리면 안으로 들어가요.</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "폭풍이 몰려와요",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "해의 빛이 땅을 따뜻하게 해요.", facts: () => [["비춰요", "탁 트인 땅"]] },
  inSun0: { text: "이것은 햇빛 속에 있어요.", facts: s => [['now', `${M.sun0(s.c)}°`], ["정오", `${M.SUN0}°`]] },
  inShade0: { text: "이것은 그늘 아래에 있어요.", facts: s => [['now', `${M.shade0(s.c)}°`], ["정오", `${M.SHADE0}°`]] },
  sun1: { text: "해가 세 가지를 모두 비춰요.", facts: () => [['morning', `각각 ${M.START1}°`]] },
  sand1: { text: "해 아래의 모래예요.", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["정오", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "해 아래의 바위예요.", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["정오", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "해 아래의 물이에요.", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["정오", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "정오의 해가 내리쬐어요.", facts: () => [["탁 트인 땅 위", `${M.OPEN2}°`]] },
  shade2: { text: "그늘이 햇빛을 막아요.", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "햇빛 속"]] },
  spot2: { text: "그늘 아래의 자리는 더 시원해요.", facts: s => [['now', `${M.ground2(s.c)}°`], ["햇빛 속", `${M.OPEN2}°`], ["그늘 속", `${M.UNDER2}°`]] },
  sky3: { text: "하늘은 날마다 달라져요.", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "온도계는 얼마나 따뜻한지 알려 줘요.", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `${M.MONTH4}의 하루마다 표시 하나예요.`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `${cap(M.most4)}인 날이 가장 많았어요.`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "폭풍이 올 때는 안이 안전한 곳이에요.", facts: () => [["안으로 들어가요", "폭풍이 오기 전에"]] },
  family5: { text: "일기 예보를 듣고 준비했어요.", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "안으로 들어가요"]] },
  storm5: { text: "먹구름, 비, 번개예요.", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "일기 예보는 앞으로 올 날씨를 알려 줘요.", facts: s => [['says', M.stage5(s.c)]] },
};

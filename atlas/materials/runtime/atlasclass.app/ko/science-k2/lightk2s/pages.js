// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "4장", title: "빛과 소리", sub: "소리는 흔들어서 듣고, 빛은 비춰서 봐요",
    body: `
      <p class="lede">북을 쳐 보세요. 북의 가죽이 떨려요. 소리가 들려요.</p>
      <p>위에 쌀을 올려 보세요. 북을 칠 때마다 쌀이 튀어 올라요.</p>
      <p>떨림이 소리를 만들어요. 그리고 소리도 물체를 떨리게 할 수 있어요.</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "북과 튀어 오르는 쌀",
  },
  {
    kicker: "4.1 · 1학년", title: "떨리면 소리가 나요", sub: "튕긴 줄",
    body: `
      <p class="lede">팽팽한 줄을 튕겨 보세요. 줄이 앞뒤로 아주 빠르게 떨려요.</p>
      <p>떨리는 동안에는 소리가 들려요. 떨림이 멈추면 소리도 멈춰요.</p>
      <p>앞뒤로 빠르게 떨리는 것을 <b>진동</b>이라고 해요. 소리는 진동하는 물체에서 나와요.</p>
      <p>목에 손을 대고 흥얼거려 보세요. 부르르 떨리는 게 느껴지나요?</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "튕긴 줄",
  },
  {
    kicker: '4.2 · Grade 1', title: "빛이 있어야 볼 수 있어요", sub: "어두운 상자 속의 공",
    body: `
      <p class="lede">닫힌 상자 안에 공이 있어요. 안은 어두워요. 공이 보이지 않아요.</p>
      <p>손전등을 켜 보세요. 빛이 공을 비춰요. 빛이 공에 부딪혀 튕겨서 눈으로 들어와요.</p>
      <p>이제 공이 보여요. 우리는 <b>빛</b>이 있을 때만 물체를 볼 수 있어요.</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "어둠 다음에 빛",
  },
  {
    kicker: "4.3 · 1학년", title: "통과하거나 막히거나", sub: "투명한 것, 흐린 것, 빛이 통과하지 못하는 것",
    body: `
      <p class="lede">벽을 향해 빛을 비춰 보세요. 중간에 판을 놓아 보세요.</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b>은(는) ${s.kind}: ${s.pass === 1 ? "빛이 거의 다 통과해요" : s.pass > 0 ? "빛이 조금 통과해요" : "빛이 전혀 통과하지 못해요"}.</li>`).join('')}</ul>
      <p>빛이 막히면 그 뒤에 어두운 자리가 생겨요. 그 어두운 자리가 <b>그림자</b>예요.</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "빛줄기 속의 판 세 장",
  },
  {
    kicker: "4.4 · 1학년", title: "거울", sub: "빛이 튕겨 나가요",
    body: `
      <p class="lede">빛이 거울에 부딪혀 튕겨 나가요.</p>
      <p>거울이 빛을 마주 보면 빛은 곧장 되돌아와요. 거울을 조금 돌려 보세요. 빛이 새로운 방향으로 가요.</p>
      <p>알맞게 돌리면 빛이 과녁에 닿아요.</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "거울로 빛의 방향을 맞춰요",
  },
  {
    kicker: "4.5 · 1학년", title: "멀리 있는 사람과 이야기하기", sub: "소리나 빛으로 메시지 보내기",
    body: `
      <p class="lede">컵에 대고 말해 보세요. 목소리가 줄을 떨리게 해요. 그 떨림이 줄을 따라 다른 컵으로 가요.</p>
      <p>멀리 있는 친구가 목소리를 들어요.</p>
      <p>빛으로도 메시지를 보낼 수 있어요. 손전등을 ${M.BLINKS5}번 깜박여 보세요. 그건 “나 여기 있어.”라는 뜻일 수 있어요.</p>
      <p>사람들은 멀리 있는 사람과 이야기하려고 전화기, 배의 신호등 같은 여러 도구를 만들었어요.</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "종이컵 전화기와 손전등 신호",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "치면 북의 가죽이 떨려요.", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "막대가 북을 쳐요.", facts: () => [["한 번 돌 때 친 횟수", `${M.HITS0}`]] },
  grains0: { text: "가죽 위의 쌀은 가죽이 떨릴 때 튀어 올라요.", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "기둥이 줄을 팽팽하게 잡아 줘요.", facts: () => [] },
  string1: { text: "튕기면 진동하면서 소리가 나요.", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "닫으면 안이 어두워요.", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "빛이 공에 부딪혀 눈으로 오면 공이 보여요.", facts: s => [["보이나요?", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "손전등은 빛을 만들어요.", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "빛이 벽을 비춰요.", facts: () => [] },
  wall3: { text: "빛이 닿은 곳은 밝고, 그림자 속은 어두워요.", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "어떤 판은 빛을 통과시켜요. 어떤 판은 빛을 막아요.", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["그것은", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "빛이 거울을 비춰요.", facts: () => [] },
  mirror4: { text: "빛이 튕겨 나가요. 돌려서 방향을 맞춰요.", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "거울을 알맞게 돌리면 빛이 과녁에 닿아요.", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "목소리가 줄을 떨리게 해요. 친구가 그 소리를 들어요.", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "깜박이는 빛이 메시지를 전해요.", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "9장", title: "땅과 물", sub: "지구는 늘 변하고 있어요",
    body: `
      <p class="lede">언덕에 비가 내려요. 물이 아래로 흘러요.</p>
      <p>물은 작은 모래와 흙 알갱이를 함께 데려가요. 알갱이들은 맨 아래 호수에 닿아요.</p>
      <p>바람과 물은 땅을 조금씩 움직여요. 땅의 어떤 변화는 빨라요. 어떤 변화는 아주 느려요.</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "비가 모래를 호수로 날라요",
  },
  {
    kicker: "9.1 · 2학년", title: "빠르게와 느리게", sub: "몇 분 만에, 아니면 몇백만 년 동안",
    body: `
      <p class="lede">어떤 변화는 빨리 일어나요. 산사태는 몇 분 만에 일어날 수 있어요. 화산은 몇 시간 만에 터질 수 있어요.</p>
      <p>어떤 변화는 아주아주 느려요. 강은 바위를 조금씩 깎아요.</p>
      <p>콜로라도강은 이렇게 그랜드 캐니언을 만들었어요. 약 ${lo}백만 년에서 ${hi}백만 년이 걸렸어요.</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "산사태와 협곡",
  },
  {
    kicker: "9.2 · 2학년", title: "물은 땅을 움직여요", sub: "쟁반 위의 모래 언덕",
    body: `
      <p class="lede">쟁반에 모래 언덕을 쌓아요. 꼭대기에 물 ${M.POUR2}컵을 부어요.</p>
      <p>물이 아래로 흘러요. 모래를 함께 데려가서 아래에 펼쳐 놓아요.</p>
      <p>움직이는 물, 바람, 얼음은 땅을 실어 가요. 이것을 <b>침식</b>이라고 해요.</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "모래 언덕을 씻어 내리는 물",
  },
  {
    kicker: "9.3 · 2학년", title: "느리게 만들기", sub: "식물, 벽, 울타리",
    body: `
      <p class="lede">한 반이 언덕 두 개를 만들어요. 하나는 맨땅이에요. 하나는 식물이 있어요. 둘 다 같은 비를 맞아요.</p>
      <p>맨 언덕은 모래를 ${M.BARE3}컵 잃었어요. 식물을 심은 언덕은 ${M.PLANTED3}만 잃었어요.</p>
      <p>뿌리는 흙을 붙잡아 줘요. 사람들은 바람과 물을 느리게 하려고 벽, 울타리, 댐도 지어요.</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "맨 언덕과 식물을 심은 언덕",
  },
  {
    kicker: "9.4 · 2학년", title: "땅과 물의 지도", sub: "위에서 내려다보기",
    body: `
      <p class="lede"><b>지도</b>는 한 장소를 위에서 내려다본 그림이에요.</p>
      <p>땅과 물의 모양을 보여 줘요: ${M.FEATURES4.join(', ')}.</p>
      <p>땅은 높거나 평평해요. 강은 길고 가늘어요. 호수는 둘레가 모두 땅이에요. 바다는 아주 커요.</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "위에서 본 땅과 물",
  },
  {
    kicker: "9.5 · 2학년", title: "물이 있는 곳", sub: "짠물, 민물, 고체, 액체",
    body: `
      <p class="lede">지구의 모든 물을 ${M.DROPS5}방울이라고 생각해 봐요.</p>
      <p>약 ${M.OCEAN_PCT}방울은 <b>바다</b>에 있어요. 바닷물은 짜요.</p>
      <p>나머지는 대부분 얼음과 땅속 물이에요. 강과 호수에는 아주 조금만 있어요. 그것은 민물이에요.</p>
      <p>물은 얼음이나 눈처럼 고체일 수 있어요. 비처럼 액체일 수도 있어요. 따뜻해진 얼음은 녹아서 물이 돼요.</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "지구의 물이 있는 곳",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "비가 흘러내려요.", facts: () => [] },
  lake0: { text: "모래가 아래에 가라앉아요.", facts: () => [] },
  sand0: { text: "움직이는 물이 모래를 아래로 날라요.", facts: () => [["그린 알갱이", `${M.GRAINS0}`]] },
  slide1: { text: "빠름: 몇 분 만에 끝나요.", facts: () => [["얼마나 빠른지", 'minutes']] },
  canyon1: { text: "느림: 강이 바위를 깎아요.", facts: s => [["그랜드 캐니언", `약 ${lo}백만 년에서 ${hi}백만 년`], ['shown', `${M.years1(s.c).toFixed(1)}백만 년`]] },
  tray2: { text: "한쪽 끝에 있는 모래 언덕이에요.", facts: () => [] },
  water2: { text: "언덕 꼭대기에 부어요.", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "아래로 날라서 펼쳐 놓아요: 침식.", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "뿌리가 없어 흙을 잡아 주지 못해요.", facts: () => [["모래가 씻겨 내려갔어요", `${M.BARE3} cups`]] },
  planted3: { text: "뿌리는 흙을 제자리에 붙잡아 줘요.", facts: () => [["모래가 씻겨 내려갔어요", `${M.PLANTED3} cups`]] },
  washed3: { text: "모래알 한 알이 컵 한 개예요.", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "높은 땅과 평평한 땅이에요.", facts: () => [['shapes', "산, 언덕, 평지"]] },
  water4: { text: "강, 호수, 바다예요.", facts: s => [["이름을 붙였어요", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "지구의 물 대부분은 짠 바다에 있어요.", facts: () => [['ocean', `${M.DROPS5} 중 약 ${M.OCEAN_PCT}`], ["그 밖의 모든 것", `${M.DROPS5} 중 약 ${M.DROPS5 - M.OCEAN_PCT}`]] },
  ice5: { text: "고체인 물이에요. 따뜻해지면 녹아요.", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};

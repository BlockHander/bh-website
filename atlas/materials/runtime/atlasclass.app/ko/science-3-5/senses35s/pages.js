// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "6단원", title: "신체 구조와 감각", sub: "생물이 살아남도록 돕는 부분",
    body: `
      <p class="lede">모든 생물은 여러 부분으로 이루어져 있어요. 각 부분은 생물이 살고, 자라고, 같은 종류를 더 많이 만들도록 돕는 일을 해요.</p>
      <p>그림에서는 식물의 뿌리에서 줄기를 거쳐 잎까지 물이 올라가요. 뒤쪽 페이지에서는 동물의 몸속을 들여다보고, 눈으로 들어오는 빛을 따라가 보고, 공을 받는 아이를 지켜봐요.</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "꽃 핀 식물",
  },
  {
    kicker: "6.1 · 4학년", title: "식물의 부분과 하는 일", sub: "뿌리, 줄기, 잎, 꽃, 가시",
    body: `
      <p class="lede">식물의 여러 부분은 함께 일하며 식물을 살려요. 각 부분은 저마다 하는 일이 있어요.</p>
      ${rows(['part', "하는 일"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>파란 물을 보세요. 물은 뿌리로 들어가 줄기를 타고 올라 잎으로 가요. 어떤 부분은 가시나 꽃처럼 <b>바깥</b> 구조예요. 어떤 부분은 줄기 속에서 물을 나르는 작은 관처럼 <b>안쪽</b>에 있어요.</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "식물을 타고 오르는 물",
  },
  {
    kicker: "6.2 · 4학년", title: "동물의 몸속과 겉", sub: "몸이 움직이게 하는 기관",
    body: `
      <p class="lede">동물은 몸속과 겉에 여러 부분이 있어요. 각 부분은 동물이 살아남도록 도와요.</p>
      ${rows(['inside', "하는 일"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>그림에서 빨간 심장이 뛰고 파란 폐에 공기가 차요. 쉬고 있는 어른의 심장은 1분에 약 ${M.HEART.lo}번에서 ${M.HEART.hi}번 뛰어요.</p>
      <p>겉에 있는 부분도 도와요: ${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}.</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "몸속의 기관",
  },
  {
    kicker: "6.3 · 4학년", title: "우리가 보는 방법", sub: "빛이 물체에 부딪혀 우리 눈으로 들어와요",
    body: `
      <p class="lede">빛이 물체에 부딪혀 눈으로 들어오면 그 물체를 볼 수 있어요.</p>
      <p>전등은 스스로 빛을 내요. 사과는 그렇지 않아요. 전등에서 나온 빛이 사과에 부딪혀 튕겨 나와요. 그 빛 가운데 일부가 눈으로 들어와서 눈이 사과를 봐요.</p>
      <p>그다음 전등이 꺼져요. 사과에 부딪혀 튕겨 나오는 빛이 없으니 눈에 아무것도 보이지 않아요. 그래서 어두운 방에서는 볼 수 없어요.</p>
      <p>빛은 아주 빨라요. 1초에 약 ${k(M.LIGHT_KM_S)} km를 가요.</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "전등, 사과, 눈",
  },
  {
    kicker: "6.4 · 4학년", title: "감각, 뇌, 반응", sub: "느끼고, 생각하고, 행동해요",
    body: `
      <p class="lede">감각은 정보를 모아요. 뇌는 그 정보를 이해하고 무엇을 할지 정해요.</p>
      <p>오감은 ${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}이에요.</p>
      <p>그림에서 눈이 공을 봐요. 신호가 뇌로 가요. 뇌가 팔에 신호를 보내면 손이 공을 받아요. 이 모든 일은 1초도 걸리지 않아요.</p>
      <p>뇌는 <b>기억</b>도 해요. 연습하면 더 빨리 받을 수 있어요. 지어낸 학급 실험에서는 떨어뜨린 자가 시도할 때마다 덜 떨어진 뒤에 잡혔어요.</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["자가 떨어진 거리(cm)", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "공을 보고 받기",
  },
];

export const PLATES = {
  soil1: { text: "흙은 물과 뿌리를 품고 있어요.", facts: () => [] },
  roots1: { text: `뿌리: ${M.PLANT[0][1]}.`, facts: () => [] },
  stem1: { text: `줄기는 ${M.PLANT[1][1]}.`, facts: () => [] },
  thorns1: { text: `가시는 ${M.PLANT[4][1]}.`, facts: () => [] },
  leaves1: { text: `잎은 ${M.PLANT[2][1]}.`, facts: () => [] },
  flower1: { text: `꽃은 ${M.PLANT[3][1]}.`, facts: () => [] },
  water1: { text: "흙에서 온 물이 뿌리로 들어가 줄기를 타고 잎까지 올라가요.", facts: () => [] },
  skin2: { text: `피부: ${M.OUTSIDE[0][1]}.`, facts: () => [] },
  brain2: { text: `뇌는 ${M.ORGANS[0][1]}.`, facts: () => [] },
  lungs2: { text: `폐는 ${M.ORGANS[2][1]}.`, facts: () => [["그림에서 숨 쉬는 횟수", `분당 ${M.perMinute(M.BREATH)}회`]] },
  heart2: { text: `심장은 ${M.ORGANS[1][1]}.`, facts: () => [["쉬고 있는 어른", `1분에 ${M.HEART.lo}–${M.HEART.hi}번 뛰어요`], ["그림에서", `분당 ${M.perMinute(M.BEAT)}회`]] },
  stomach2: { text: `위는 ${M.ORGANS[3][1]}.`, facts: () => [] },
  table3: { text: "사과가 올려져 있는 탁자예요.", facts: () => [] },
  lamp3: { text: "전등은 스스로 빛을 내요.", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "사과는 스스로 빛을 내지 않아요. 사과에 부딪혀 튕겨 나온 빛으로 사과를 봐요.", facts: () => [] },
  eye3: { text: "사과에서 온 빛이 눈으로 들어올 때만 눈이 사과를 봐요.", facts: s => [["사과를 봐요", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "전등에서 나온 빛이 사과에 부딪혀 눈으로 들어와요.", facts: () => [['speed', `1초에 약 ${k(M.LIGHT_KM_S)} km`]] },
  dark3: { text: "전등이 꺼지면 사과에 부딪혀 튕겨 나오는 빛이 없어서 아무것도 보이지 않아요.", facts: () => [] },
  kid4: { text: "공을 받으려는 아이예요.", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "눈이 공이 날아오는 것을 느껴요.", facts: () => [] },
  arms4: { text: "뇌가 신호를 보내면 팔과 손이 움직여요.", facts: () => [] },
  ball4: { text: "아이에게 던진 공이에요.", facts: () => [] },
  nerves4: { text: "신호: 눈에서 뇌로 가고, 뇌에서 팔로 가요.", facts: s => [['now', M.STEP(s.c)]] },
};

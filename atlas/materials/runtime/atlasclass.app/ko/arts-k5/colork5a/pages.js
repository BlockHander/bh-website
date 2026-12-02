// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "2장", title: "색", sub: "원색, 이차색, 따뜻한 색과 차가운 색",
    body: `
      <p class="lede"><b>색상환</b>은 색을 무지개 순서대로 둥글게 늘어놓은 것입니다.</p>
      <p>이 색상환에는 색이 ${M.WHEEL.length}개 있습니다: ${list(M.WHEEL)}. 그리고 다시 빨강으로 돌아옵니다.</p>
      <p>색상환은 화가들이 물감을 섞고 서로 어울리는 색을 고르는 데 도움이 됩니다. 여기서는 색 조각이 차례로 앞으로 나옵니다.</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "색상환",
  },
  {
    kicker: "2.1 · K–2학년", title: "원색", sub: "빨강, 노랑, 파랑",
    body: `
      <p class="lede">물감의 <b>원색</b>은 ${list(M.PRIMARY)}입니다.</p>
      <p>원색은 다른 물감을 섞어서 만들 수 없습니다. 원색에서 시작합니다.</p>
      <p>이 ${M.PRIMARY.length}으로 다른 많은 색을 섞을 수 있습니다. 그래서 화가들은 이 색을 첫째가는 색, 곧 원색이라고 부릅니다.</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "물감 병 3개",
  },
  {
    kicker: "2.2 · K–2학년", title: "이차색 섞기", sub: "원색 2개로 새로운 색 만들기",
    body: `
      <p class="lede">원색 두 가지를 섞으면 <b>이차색</b>이 됩니다.</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>색상환에서 이차색은 그 색을 만드는 두 원색 사이에 놓입니다.</p>
      <p>물감으로 해 보세요. 한 색을 조금 더 넣으면 섞인 색이 달라집니다. 노랑을 더 넣으면 노랑에 가까운 주황이 됩니다.</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "두 원색이 2차색을 만듭니다",
  },
  {
    kicker: "2.3 · 1–3학년", title: "따뜻한 색과 차가운 색", sub: "색상환의 두 반쪽",
    body: `
      <p class="lede">색상환은 두 반쪽으로 나뉩니다.</p>
      <p><b>따뜻한 색</b>은 ${list(M.WARM)}입니다. 불과 해를 떠올리게 합니다.</p>
      <p><b>차가운 색</b>은 ${list(M.COOL)}입니다. 물, 하늘, 나뭇잎을 떠올리게 합니다.</p>
      <p>따뜻한 색은 그림을 뜨겁거나 들뜬 느낌으로 만들 수 있습니다. 차가운 색은 그림을 고요하거나 차가운 느낌으로 만들 수 있습니다. 또 따뜻한 색은 앞으로 나와 보이고, 차가운 색은 뒤로 물러나 보입니다.</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "따뜻한 색과 차가운 색",
  },
  {
    kicker: "2.4 · 3–5학년", title: "밝은 색과 어두운 색", sub: "더 밝게, 더 어둡게",
    body: `
      <p class="lede">색을 더 밝게 또는 더 어둡게 만들 수 있습니다.</p>
      <p>색에 <b>하양</b>을 더하면 <b>밝은 색(틴트)</b>이 됩니다. 분홍은 빨강의 밝은 색입니다.</p>
      <p>색에 <b>검정</b>을 더하면 <b>어두운 색(셰이드)</b>이 됩니다. 짙은 빨강은 빨강의 어두운 색입니다.</p>
      <p>색이 밝고 어두운 정도를 <b>명도</b>라고 합니다. 여기에는 빨강의 밝은 색 ${M.STEPS}개와 어두운 색 ${M.STEPS}개가 있습니다. 한 단계마다 하양이나 검정을 조금씩 더 넣습니다.</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "빨강의 밝은 색과 어두운 색",
  },
  {
    kicker: "2.5 · 3–5학년", title: "보색", sub: "색상환에서 정반대에 있는 색",
    body: `
      <p class="lede"><b>보색</b>은 색상환에서 서로 정반대편에 놓인 색입니다.</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a}과(와) ${b}</li>`).join('\n        ')}
      </ul>
      <p>보색을 나란히 놓으면 서로를 더 선명해 보이게 합니다. 화가들은 초록 잎 속의 빨간 새처럼 무언가를 눈에 띄게 하려고 보색을 씁니다.</p>
      <p>각 쌍은 원색 하나와, 나머지 두 원색을 섞어 만든 이차색입니다.</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "색상환의 정반대편",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}: 원색.`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}: 이차색.`, facts: () => [["섞은 색", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "물감의 삼원색.", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "원색은 다른 물감을 섞어서 만들 수 없습니다.", facts: () => [["규모", `${M.PRIMARY.length}`]] },
  mixpage: { text: "각 줄은 원색 두 가지를 섞은 것입니다.", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "색상환의 따뜻한 쪽.", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "색상환의 차가운 쪽.", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "빨강에 하양을 더한 색.", facts: () => [['tints', `${M.STEPS}`], ["만들어지는 색", 'lighter']] },
  shades: { text: "빨강에 검정을 더한 색.", facts: () => [['shades', `${M.STEPS}`], ["만들어지는 색", 'darker']] },
  pure: { text: "아무것도 더하지 않은 빨강.", facts: () => [['hue', 'red']] },
  ring: { text: "한 단계씩.", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "보색은 색상환에서 정반대편에 있습니다.", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};

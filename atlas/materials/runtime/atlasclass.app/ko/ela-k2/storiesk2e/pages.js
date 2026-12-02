// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "4장", title: "이야기 읽기", sub: "누가, 어디서, 무슨 일이, 왜 중요한지",
    body: `
      <p class="lede">이야기에는 사람이나 동물이 나와요. 그들에게 여러 일이 일어나요.</p>
      ${story}
      <p>이 단원에서는 이 이야기 하나를 다섯 가지 방법으로 읽어요.</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "이야기 지도",
  },
  {
    kicker: "4.1 · 유치원", title: "누가, 어디서", sub: "등장인물과 배경",
    body: `
      <p class="lede"><b>등장인물</b>은 이야기에 나오는 주인공들이에요.</p>
      <p>${M.TITLE}의 등장인물은 ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}이에요.</p>
      <p><b>배경</b>은 이야기가 일어나는 곳과 때예요. 여기서는 ${M.SETTING.where}, ${M.SETTING.when}이에요.</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "연기로 보는 이야기",
  },
  {
    kicker: "4.2 · 유치원과 1학년", title: "처음, 가운데, 끝", sub: "이야기 다시 말하기",
    body: `
      <p class="lede">이야기를 <b>다시 말하려면</b> 일어난 일을 차례대로 말해요.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>큰 사건을 쓰세요. 작은 사건은 빼세요.</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "이야기 카드 세 장",
  },
  {
    kicker: "4.3 · 1학년과 2학년", title: "등장인물의 기분", sub: "일이 일어나면 기분이 바뀌어요",
    body: `
      <p class="lede">등장인물도 여러분처럼 기분이 있어요.</p>
      <p>Pip은 연이 날면 기뻐요. 연이 걸리면 슬퍼요. 이야기에서는 “She felt sad.”라고 해요.</p>
      <p>Bo가 도와주면 상황이 나아져요. 끝에서 Pip은 다시 기뻐요.</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Pip의 기분",
  },
  {
    kicker: "4.4 · 2학년", title: "문제와 해결", sub: "이야기 산",
    body: `
      <p class="lede">많은 이야기에는 <b>문제</b>가 있어요. 이야기는 문제를 향해 올라가요.</p>
      <p><b>문제:</b> ${M.PROBLEM}</p>
      <p><b>해결:</b> ${M.SOLUTION}</p>
      <p>처음은 이야기를 시작해요. 끝은 이야기를 마무리해요.</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "이야기 산",
  },
  {
    kicker: "4.5 · 2학년", title: "교훈", sub: "이야기가 가르쳐 주는 것",
    body: `
      <p class="lede">많은 이야기는 <b>교훈</b>을 가르쳐 줘요.</p>
      <p>등장인물이 하는 일을 보세요. Pip은 도움이 필요해요. Bo가 도와줘요. Pip은 고맙다고 말해요.</p>
      <p>그래서 교훈은 이거예요: <b>${M.LESSON}</b></p>
      <p><b>우화</b>는 교훈을 가르쳐 주는 짧은 이야기예요. 등장인물은 말하는 동물일 때가 많아요.</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "사건과 교훈",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "모든 이야기에는 처음, 가운데, 끝이 있어요.", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "주인공 Pip.", facts: () => [['character', "생쥐 Pip"]] },
  setting1: { text: "이야기가 일어나는 곳과 때.", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip은 주인공이에요.", facts: () => [['who', "a mouse"]] },
  bo1: { text: "Bo는 Pip의 친구예요.", facts: () => [['who', "새"]] },
  kite1: { text: "연은 이야기가 다루는 것이에요.", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "차례대로 놓은 부분들.", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "지금 다시 말하는 부분.", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "위는 기쁨, 아래는 슬픔이에요.", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "처음부터 끝까지 Pip의 기분.", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "지금 Pip의 기분.", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "문제는 꼭대기에 있어요.", facts: () => [['top', "문제"]] },
  stops4: { text: "산 위의 네 곳.", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "이야기를 따라가는 Pip.", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "이야기에서 일어나는 일.", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "이야기가 가르쳐 주는 것.", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "사건들이 교훈을 보여 줘요.", facts: () => [['events', `${M.EVENTS5.length}`]] },
};

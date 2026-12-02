// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper,” 이솝의 우화, Atlas를 위해 다시 씀");

export const PAGES = [
  {
    kicker: "2장", title: "이야기 읽기", sub: "인물, 줄거리, 주제, 관점",
    body: `
      <p class="lede">이야기에는 인물, 문제, 그리고 전환점까지 쌓여 가는 사건이 있습니다. 그 모든 것 밑에는 삶에 대한 메시지, 곧 주제가 있습니다.</p>
      ${FABLE}
      <p>그림은 이 이야기의 <b>줄거리</b>를 산으로 그린 것입니다. 블록 하나가 한 부분이고, 블록이 높을수록 그 부분에서 이야기가 더 긴장됩니다.</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "이야기 산",
  },
  {
    kicker: "2.1 · 3–5학년", title: "인물", sub: "하는 일과 하는 말에서 어떤 인물인지 드러납니다",
    body: `
      <p class="lede">인물의 <b>성격 특성</b>은 속마음이 어떤지를 말합니다. 용감한, 이기적인, 호기심 많은 같은 것입니다. 글쓴이는 좀처럼 말해 주지 않고 보여 줍니다.</p>
      <p>세 가지 증거를 보세요. 인물이 <b>하는 일</b>, <b>하는 말</b>, <b>생각하거나 느끼는 것</b>입니다.</p>
      ${rows(['evidence', "이야기에서"], M.TRAIT.evidence)}
      <p>세 가지가 모두 같은 쪽을 가리킵니다. 개미는 <b>${M.TRAIT.trait}</b>. 베짱이는 ${M.OTHER.evidence[0]} 이렇게 묻습니다. ${M.OTHER.evidence[1]} 베짱이는 <b>${M.OTHER.trait}</b>.</p>
      <p>그다음 인물이 <b>왜</b> 그렇게 행동하는지(동기), 그 행동이 이야기를 어떻게 이끄는지 물어보세요. 여름 내내 노래하기로 한 베짱이의 선택이 겨울에 굶주리게 만듭니다.</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "증거가 인물을 만든다",
  },
  {
    kicker: "2.2 · 3–5학년", title: "줄거리", sub: "사건이 쌓여 가는 방식",
    body: `
      <p class="lede"><b>줄거리</b>는 이야기 속 사건이 이어진 사슬입니다. 사건 하나가 다음 사건으로 이어집니다.</p>
      ${rows(['part', "이 우화에서"], M.PLOT.map(([a, b]) => [a, b]))}
      <p><b>절정</b>은 전환점이며, 긴장이 가장 큰 순간입니다. 여기서는 베짱이가 먹을 것이 없는 겨울입니다. 절정이 지나면 이야기는 잦아들며 문제가 풀리는 <b>해결</b>로 갑니다.</p>
      <p>더 긴 이야기는 <b>장</b>으로 나뉩니다. 블록이 앞의 블록 위에 쌓이듯이, 각 장도 앞의 장들 위에 쌓입니다.</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "줄거리를 부분별로",
  },
  {
    kicker: "2.3 · 3–5학년", title: "주제와 요약", sub: "사건 밑에 깔린 교훈",
    body: `
      <p class="lede"><b>주제</b>는 이야기가 가르치는 삶에 대한 메시지입니다. <b>소재</b>는 이야기가 무엇에 관한 것인지일 뿐입니다.</p>
      <p>여기서 소재는 ${M.TOPIC}입니다. 주제는 문장 하나입니다. <b>${M.THEME}</b></p>
      <p>주제를 찾으려면 핵심 세부 내용을 보고 그것들이 합쳐져 어떤 교훈이 되는지 물어보세요. 그림에서는 세부 내용 세 가지가 기둥처럼 주제를 받치고 있습니다.</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p><b>요약</b>은 가장 중요한 사건을 몇 문장으로, 차례대로, 내 말로, 내 의견은 넣지 않고 말하는 것입니다.</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "세부 내용이 받치는 주제",
  },
  {
    kicker: "2.4 · 3–5학년", title: "시점", sub: "누가 이야기를 들려주는가",
    body: `
      <p class="lede"><b>화자</b>는 이야기를 들려주는 목소리입니다. 화자의 <b>관점</b>이 우리가 알게 되는 내용을 정합니다.</p>
      <ul class="rules">
        <li><b>1인칭</b>: 화자가 이야기 속 인물이며 <i>I</i>와 <i>me</i>라고 말합니다. 그 인물이 아는 것과 느끼는 것만 알 수 있습니다.</li>
        <li><b>3인칭</b>: 화자가 이야기 밖에 있으며 <i>he</i>, <i>she</i>, <i>they</i>라고 말합니다. 화자는 여러 인물을 보여 줄 수 있습니다.</li>
      </ul>
      ${story([M.THIRD], "3인칭")}
      ${story([M.FIRST], "같은 순간을 1인칭으로, 베짱이가 들려줌 (Atlas를 위해 씀)")}
      <p>베짱이가 이야기하면 그의 선택이 그럴듯하게 들립니다. 그래서 읽는 사람은 이렇게 물어야 합니다. 이것은 누구의 시선일까? 내 관점은 화자나 인물의 관점과 다를 수 있습니다.</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "이야기 밖의 화자, 그다음 안의 화자",
  },
  {
    kicker: "2.5 · 3–5학년", title: "추론과 증거", sub: "행간 읽기",
    body: `
      <p class="lede"><b>추론</b>은 똑똑하게 짐작하는 것입니다. 글 속의 단서와 내가 이미 아는 것으로 짐작합니다.</p>
      ${story([M.INFER.text], "Atlas를 위해 씀")}
      <p>글에는 개가 없어졌다고 쓰여 있지 않습니다. 하지만 단서(${M.INFER.clues.join(', ')})와 내가 아는 것(${M.INFER.know})을 합치면 알 수 있습니다. <b>${M.INFER.then}</b></p>
      <p>이야기에 대한 질문에 답할 때는 뒷받침하세요. 정확한 낱말을 큰따옴표 안에 <b>인용</b>하거나 세부 내용을 가리키고, 그것이 답을 어떻게 뒷받침하는지 설명하세요.</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "단서와 내가 아는 것",
  },
  {
    kicker: "2.6 · 3–5학년", title: "이야기 비교하기", sub: "닮은 점과 다른 점",
    body: `
      <p class="lede">아주 다른 두 이야기가 같은 주제를 가질 수 있습니다. 이야기를 비교하면 각 이야기가 저마다의 방식으로 하는 일을 알 수 있습니다.</p>
      ${story(M.SNOW, "“The Snow Day Plan,” Atlas를 위해 씀")}
      <p>그림은 두 이야기를 벤 다이어그램으로 나눕니다. 겹친 부분에는 둘이 함께 가진 것이 있습니다.</p>
      ${rows(['', "우화", "The Snow Day Plan"], [['characters', "Ant and Grasshopper", "Ava and Max"], ['setting', "들판, 여름에서 겨울까지", "집, 폭풍우 치는 어느 밤"], ["이야기의 종류", "우화(말하는 동물)", "사실적인 소설"], ['theme', M.THEME, M.THEME]])}
      <p>이야기는 인물, 배경, 줄거리, 주제로 비교합니다. 여러 문화의 우화, 신화, 민담은 같은 교훈을 가르치는 일이 많습니다.</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "두 이야기, 하나의 주제",
  },
];

export const PLATES = {
  mtEvents: { text: "블록 하나가 줄거리의 한 부분이며, 높이는 그곳에서 이야기가 얼마나 긴장되는지를 나타냅니다.", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "전환점: 가장 높은 블록.", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "독자가 사건을 차례대로 따라갑니다.", facts: s => [["현재 위치", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "개미의 성격 특성을 보여 주는 이야기의 줄들.", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["보여 주는 것", "행동과 말"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["보여 주는 것", M.OTHER.evidence[0]]] },
  chEvidence: { text: "증거 하나하나가 성격 특성의 일부를 인물에게 가져다줍니다.", facts: () => [['kinds', "하는 일, 하는 말, 생각하거나 느끼는 것"]] },
  thDetails: { text: "이야기의 핵심 세부 내용.", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "세부 내용이 합쳐져 이루는 교훈.", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "이야기의 세계와 그 인물들.", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "이야기를 들려주는 목소리.", facts: s => [["시점", M.pov4(s.c) > 0.5 ? "1인칭(I)" : "3인칭(he, she)"]] },
  inClues: { text: "글이 알려 주는 것.", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "살면서 이미 아는 것.", facts: () => [["내가 아는 것", M.INFER.know]] },
  inInference: { text: "단서와 내가 아는 것.", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "우화.", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "사실적인 이야기.", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "두 이야기가 함께 가진 것.", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};

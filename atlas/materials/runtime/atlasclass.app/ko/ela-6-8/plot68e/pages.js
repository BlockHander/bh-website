// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "1장", title: "사건 전개, 갈등, 인물", sub: "이야기가 어떻게 짜이는지, 무엇이 이야기를 움직이는지",
    body: `
      <p class="lede">이야기는 사건이 이어진 사슬입니다. 무언가가 인물을 밀어붙이고, 압박이 커지다가, 결국 무언가는 터져야 합니다.</p>
      <p>이 단원은 짧은 이야기 “The Kite” 한 편을 따라갑니다. 열두 살 Nadia는 돌아가신 할아버지의 설계도로 연을 만들어 마을 축제에서 날립니다. 그림은 Nadia 이야기의 사건을 하나씩 모눈종이 위에 세우고, 사건이 지닌 긴장만큼 높이를 줍니다.</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "“The Kite”의 구성 곡선",
  },
  {
    kicker: "1.1 · 6학년", title: "구성 곡선", sub: "발단, 전개, 절정, 하강, 결말",
    body: `
      <p class="lede">대부분의 이야기는 다섯 단계를 거칩니다. 이 다섯 단계가 모여 <b>구성 곡선</b>을 이룹니다.</p>
      <p><b>발단</b>은 인물과 배경을 소개합니다. ${ev[0].what}. <b>전개</b>에서는 사건이 꼬이며 긴장이 커집니다. ${ev[1].what}, 그다음 ${ev[2].what}, 그다음 ${ev[3].what}.</p>
      <p><b>절정</b>은 이야기의 전환점이며 긴장이 가장 높은 순간입니다. 이때 중심 갈등이 판가름 납니다. ${ev[M.CLIMAX].what}. <b>하강</b>에서는 절정이 일으킨 일을 다룹니다. ${ev[5].what}. <b>결말</b>은 이야기를 매듭짓습니다. ${ev[6].what}.</p>
      <p>그림 속 높이는 읽은 느낌일 뿐 측정값이 아닙니다. 한 장면이 정확히 얼마나 긴장되는지는 독자마다 다르게 볼 수 있지만, 절정은 결과가 정해지는 곳입니다.</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "다섯 단계, 일곱 사건",
  },
  {
    kicker: "1.2 · 6학년", title: "갈등", sub: "줄거리를 끌고 가는 다툼",
    body: `
      <p class="lede"><b>갈등</b>은 서로 맞서는 힘 사이의 다툼입니다. 갈등이 없으면 아무 일도 일어나지 않습니다.</p>
      <p><b>외적</b> 갈등은 인물을 바깥의 무언가와 맞서게 합니다. 다른 사람(<b>인물 대 인물</b>), 자연의 힘(<b>인물 대 자연</b>), 법이나 관습이나 집단(<b>인물 대 사회</b>)이 그 상대입니다. <b>내적</b> 갈등은 인물 자신의 마음 안에서 벌어지는 다툼입니다(<b>인물 대 자기 자신</b>).</p>
      <p>Nadia는 네 가지를 모두 겪습니다. ${M.CONFLICTS.map(c => `${c.kind}에서, ${c.what}.`).join(' ')} 대부분의 이야기에는 절정이 해결하는 중심 갈등이 하나 있습니다. “The Kite”에서는 바람과 맞서는 일, 그리고 자기 자신의 의심과 맞서는 일이 그것입니다.</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "네 가지 갈등",
  },
  {
    kicker: "1.3 · 7학년", title: "이야기 요소는 어떻게 서로 영향을 주는가", sub: "배경, 인물, 줄거리는 서로를 만든다",
    body: `
      <p class="lede">이야기의 각 부분은 따로 떨어져 있지 않습니다. 배경이 사건을 일으키고, 사건이 인물을 바꾸며, 인물의 선택이 줄거리를 이끌기도 합니다.</p>
      <p>“The Kite”의 배경은 ${M.ELEMENTS.setting}입니다. ${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>요소 사이의 영향을 설명할 때는 두 요소와 그 변화를 함께 말하세요. “이야기는 언덕이 배경이다”에서 그치지 말고, “언덕의 바람이 Nadia를 시험하는 곤두박질을 <i>일으킨다</i>”처럼 말합니다. <i>일으킨다</i>, <i>강요한다</i>, <i>이어진다</i>, <i>바꾼다</i> 같은 말이 둘의 연결을 보여 줍니다.</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "배경, 인물, 줄거리",
  },
  {
    kicker: "1.4 · 6학년", title: "인물은 어떻게 변하는가", sub: "변하는 인물과 변하지 않는 인물, 그리고 그들의 동기",
    body: `
      <p class="lede"><b>변하는</b> 인물은 이야기 동안 중요한 방식으로 달라집니다. <b>변하지 않는</b> 인물은 그대로입니다.</p>
      <p>처음에 Nadia는 자신과 구식 연을 의심합니다. 끝에 가서는 자기 판단을 믿습니다. 변화는 절정에서, 할아버지의 조언대로 행동할 때 일어납니다. Nadia는 변하는 인물입니다.</p>
      <p>엄격한 축제 심사위원 Mrs. Ortiz는 끝에서도 처음만큼 엄격합니다. Mrs. Ortiz는 변하지 않는 인물입니다. 변하지 않는 인물이 더 약한 인물인 것은 아닙니다. Mrs. Ortiz의 변함없는 기준이 있기에 Nadia의 승리가 의미를 갖습니다.</p>
      <p>변화를 따라가려면 인물이 처음에 하는 말, 행동, 생각을 끝에서의 같은 것들과 견주고, 그 차이를 일으킨 사건을 찾아보세요. 인물이 무엇을 바라는지도 물어보세요. Nadia의 <b>동기</b>는 할아버지를 기리는 것이고, 그래서 할아버지의 조언을 믿고 위험을 감수합니다.</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "처음부터 끝까지, 자신감과 엄격함",
  },
  {
    kicker: "1.5 · 8학년", title: "대화와 사건", sub: "이야기를 움직이고, 인물을 드러내고, 선택을 강요하는 대사",
    body: `
      <p class="lede">좋은 대화는 제 몫을 합니다. 대사 한 줄이 <b>사건을 이끌</b> 수도, <b>인물을 드러낼</b> 수도, <b>결정을 불러올</b> 수도 있습니다.</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `대사 한 줄이 ${r.role}: ${r.why}.`).join(' ')}</p>
      <p>대사가 하는 일을 설명할 때는 그 대사를 인용하고, 그 때문에 무엇이 달라지는지 말하세요. 달라지는 것은 걸린 것의 크기, 인물에 대해 우리가 아는 것, 또는 인물이 다음에 하는 행동입니다.</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "대사 한 줄이 하는 세 가지 일",
  },
];

export const PLATES = {
  board: { text: "이야기를 위한 모눈종이: 각 사건이 놓인 자리와 긴장의 정도(읽은 느낌).", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "“The Kite”의 사건들입니다. 각각 긴장만큼 높이 서 있습니다.", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "절정: 중심 갈등이 판가름 나는 전환점입니다.", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "독자가 이야기에서 읽어 온 지점입니다.", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "시작 부분" : ev[k].part]]; } },
  nadia: { text: "주인공 Nadia: 모든 갈등이 Nadia를 누릅니다.", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "경쟁자 Theo: 다른 사람과의 갈등입니다.", facts: () => [['type', 'external']] },
  cs: { text: "Nadia의 의심: 자기 마음 안의 갈등입니다.", facts: () => [['type', 'internal']] },
  cn: { text: "바람: 자연과의 갈등입니다.", facts: () => [['type', 'external']] },
  cy: { text: "축제의 규칙과 그 뒤의 군중: 사회와의 갈등입니다.", facts: () => [['type', 'external']] },
  elements: { text: "배경과 줄거리, 이야기의 두 요소입니다.", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "배경과 줄거리에 영향을 받고, 다시 줄거리를 이끄는 인물입니다.", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "한 요소가 다른 요소를 바꿉니다.", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "처음부터 끝까지의 이야기입니다. 사건마다 정거장이 하나씩 있습니다.", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "Nadia의 자신감(읽은 느낌): 절정까지는 낮고, 그 뒤에는 높습니다.", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["처음 → 끝", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "Mrs. Ortiz의 엄격함: 어느 정거장에서나 같습니다.", facts: () => [["처음 → 끝", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "“The Kite”의 곤두박질 장면입니다. 거의 모두 대화로 전해집니다.", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "대사 한 줄이 할 수 있는 세 가지 일입니다.", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["이 대사", r.role]]; } },
};

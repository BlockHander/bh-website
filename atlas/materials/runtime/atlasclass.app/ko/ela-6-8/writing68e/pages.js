// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "7장", title: "정보 글과 이야기 글 쓰기", sub: "분명하게 설명하기, 이야기를 잘 들려주기",
    body: `
      <p class="lede">정보를 전달하는 글은 독자가 이해하도록 소재를 설명합니다. 이야기는 독자가 그 속을 살아 보도록 이야기를 들려줍니다.</p>
      <p>둘 다 순서에 달려 있습니다. 정보를 전달하는 글은 사실을 부분별로 나누고, 이야기는 사건을 차례로 놓은 뒤 어느 순간에 가장 많은 말을 쓸지 정합니다. 그림은 ${M.TOPIC.toLowerCase()}에 관한 사실을 글의 각 부분으로 나누는 데서 시작합니다.</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "사실을 부분으로",
  },
  {
    kicker: "7.1 · 6학년", title: "정보를 전달하는 글 짜기", sub: "서론, 본론의 부분들, 결론",
    body: `
      <p class="lede">정보를 전달하는 글은 소재를 소개하고, 관련 있는 정보를 부분별로 묶고, 결론으로 끝맺습니다.</p>
      <p>소재 ${M.TOPIC.toLowerCase()}은(는) 세 부분으로 나뉩니다. ${M.SECTIONS.join(', ')}. ${M.SECTIONS.map((sct, i) => `${sct} 아래: ${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}.`).join(' ')}</p>
      <p>각 부분은 한 문단이 되며, 그 문단이 다루는 내용을 독자에게 알려 주는 중심 문장이 있습니다. 더 긴 보고서에서는 소제목이 도움이 됩니다. 결론은 부분들을 한데 모읍니다. 이 사실들은 왜 중요한가?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "세 부분",
  },
  {
    kicker: "7.2 · 7학년", title: "소재 펼치기", sub: "사실, 정의, 세부 내용, 예, 인용",
    body: `
      <p class="lede">소재는 <b>관련 있는</b> 여러 종류의 뒷받침으로 펼쳐집니다.</p>
      <table class="data"><tr><th>종류</th><th>바다거북에 대해</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p><b>정확한 말</b>을 쓰세요. “baby turtle thing”이 아니라 <i>hatchling</i>이라고 합니다. 독자가 모를 수 있는 낱말은 뜻을 풀어 주세요. 그리고 격식 있는 문체를 지키세요. 정보를 전달하는 글은 설명하는 글이지 수다를 떠는 글이 아닙니다.</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "다섯 가지 뒷받침",
  },
  {
    kicker: "7.3 · 6학년", title: "이야기를 순서대로 들려주기", sub: "서술자, 인물, 사건의 순서",
    body: `
      <p class="lede">이야기는 상황과 서술자를 소개하며 시작한 뒤, 분명한 순서로 사건을 이어 갑니다.</p>
      <p>이야기: ${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}.</p>
      <p>서술자는 ${M.NARRATOR}입니다. 사건은 하나하나 다음 사건으로 이어집니다. 인식표가 Maya를 Alder Lane으로 보내고, 없는 번지수가 Maya를 이웃에게 보내고, 이웃이 Maya를 Birch Street로 보냅니다. 원인이 분명한 이야기는 어딘가로 나아가는 느낌을 줍니다.</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "다섯 사건, 순서대로",
  },
  {
    kicker: "7.4 · 7학년", title: "속도 조절, 대화, 묘사", sub: "중요한 곳에서 느리게",
    body: `
      <p class="lede"><b>속도 조절</b>은 이야기가 얼마나 빨리 움직이는지를 말합니다. 잘 쓰는 사람은 평범한 부분은 요약하고, 중요한 순간에서는 속도를 늦춥니다.</p>
      <p>찾아다니는 부분은 몇 문장이면 들려줄 수 있습니다. 문 앞의 순간에는 한 쪽을 쓸 만합니다. ${M.SLOW.join(', ')}. 구체적인 <b>묘사</b>(보이는 것, 들리는 것, 느낌)와 <b>대화</b>는 시간을 느리게 만들어, 독자가 Maya처럼 그 순간을 느끼게 합니다.</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>모든 장면에 이렇게 물어보세요. 서둘러 지나갈 순간인가, 머물러 살아 볼 순간인가?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "핵심 순간을 늘려 쓰기",
  },
  {
    kicker: "7.5 · 8학년", title: "시간 이동과 결말", sub: "독자를 옮겨 주는 연결 말",
    body: `
      <p class="lede">이야기가 시간이나 장소를 건너뛸 때는 <b>연결 말</b>이 독자에게 알려 줍니다. 과거로 거슬러 가는 것이 <b>회상</b>입니다.</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier”는 독자를 과거로 데려가고, “Now”는 다시 데려옵니다. 회상은 잃어버린 개가 Maya에게 왜 그토록 중요한지 설명해 줍니다. Maya도 반려동물을 잃어 본 적이 있기 때문입니다.</p>
      <p>이야기의 <b>결말</b>은 일어난 일을 돌아봅니다. “and then I went home”에서 그치지 않고, Maya가 무엇을 깨달았는지를 담습니다. “I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "과거로, 그리고 다시 돌아와서",
  },
];

export const PLATES = {
  topic: { text: "글의 소재입니다.", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "부분들: 소재의 각 부분마다 하나씩입니다.", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "사실이 각자의 부분에 놓입니다.", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "뒷받침의 한가운데에 있는 소재입니다.", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "다섯 가지 뒷받침입니다.", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "지금 더하는 뒷받침입니다.", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "이야기의 사건들을 순서대로 나타냈습니다.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "사건 하나하나가 다음 사건으로 이어집니다.", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "서술자 Maya입니다.", facts: () => [["시점", M.NARRATOR]] },
  summarized: { text: "요약해서 빠르게 들려주는 사건입니다.", facts: () => [] },
  moment: { text: "느리게 늘려 쓴 핵심 순간입니다.", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "이야기의 현재입니다.", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "과거: 회상입니다.", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "독자를 두 시간 사이로 옮겨 주는 연결 말입니다.", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "이야기가 순간마다 어디에 있는지 나타냅니다.", facts: s => [["지금 있는 곳", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};

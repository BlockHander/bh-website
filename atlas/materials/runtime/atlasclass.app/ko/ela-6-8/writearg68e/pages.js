// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "6단원", title: "논증하는 글 쓰기", sub: "주장, 그것을 받치는 근거, 그리고 반대편",
    body: `
      <p class="lede">5단원에서는 다른 사람의 주장을 따져 보았습니다. 이제 직접 주장을 세워 봅니다.</p>
      <p>주장하는 글은 <b>주장</b>을 밝히고, <b>이유</b>와 <b>근거</b>로 뒷받침하고, 반대편에 답하고, 주장이 왜 중요한지 독자에게 다시 일깨우며 끝납니다. 이 단원에서는 모든 학생이 의견을 갖고 있는 질문, 곧 학교는 언제 시작해야 할까?에 대해 한 편을 씁니다.</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "소재에서 주장으로 좁히기",
  },
  {
    kicker: "6.1 · 6학년", title: "따져 볼 수 있는 주장", sub: "소재에서 중심 주장으로",
    body: `
      <p class="lede">좋은 주장은 <b>따져 볼 수 있고</b>(누군가는 반대할 수 있고), <b>구체적이며</b>, <b>이유</b>가 함께 있습니다.</p>
      <p>소재에서 시작해 좁혀 가세요. ${M.FUNNEL.slice(0, 3).join(' → ')} → 주장:</p>
      ${q(M.CLAIM)}
      <p>어떤 문장은 주장처럼 보이지만 주장이 아닙니다. ${M.TESTS.map(t => `“${t.not}”은(는) ${t.why}입니다.`).join(' ')}</p>
      <p>주장은 보통 서론의 끝에 놓입니다. 그 앞에는 이 질문이 왜 중요한지 독자에게 보여 주는 한두 문장이 옵니다.</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "주장으로 좁히기",
  },
  {
    kicker: "6.2 · 6학년", title: "본문 문단", sub: "요점, 근거, 설명",
    body: `
      <p class="lede">본문 문단은 하나의 이유를 증명합니다. 믿을 만한 틀은 이렇습니다. <b>요점</b>을 말하고, <b>근거</b>를 대고, 그 근거가 요점을 어떻게 증명하는지 <b>설명</b>합니다.</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>설명은 글쓴이가 가장 자주 빠뜨리는 부분이지만 가장 중요합니다. 근거는 스스로 말하지 못합니다. 그 근거가 무엇을 보여 주는지, 내 주장과 어떻게 이어지는지 말하세요. 독자가 믿을 수 있도록 출처를 밝히세요(“The American Academy of Pediatrics recommended…”).</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "요점, 근거, 설명",
  },
  {
    kicker: "6.3 · 7학년", title: "반론과 재반박", sub: "상대편에게 답하기",
    body: `
      <p class="lede"><b>반론</b>은 반대편의 가장 강한 요점입니다. <b>재반박</b>은 그것에 답하는 것입니다.</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>반대편을 언급한다고 내 주장이 약해지지 않고 오히려 강해집니다. 질문을 끝까지 생각해 보았음을 보여 주고, 독자의 의심이 굳어지기 전에 답해 주기 때문입니다. 반론을 공정하게 밝힌 다음, 그래도 내 주장이 왜 옳은지 보여 주세요.</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "미는 힘, 그리고 되미는 힘",
  },
  {
    kicker: "6.4 · 6학년", title: "연결 표현", sub: "부분을 이어 주는 말",
    body: `
      <p class="lede"><b>연결 말</b>은 글의 각 부분이 다음 부분과 어떻게 이어지는지 보여 줍니다.</p>
      <table class="data"><tr><th>연결 말</th><th>나타내는 것</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>연결 말이 없으면 글이 따로따로인 생각의 목록처럼 읽힙니다. 연결 말이 있으면 독자는 주장이 어디로 가는지 늘 압니다. 실제 관계를 나타내는 연결 말을 고르세요. 대조에는 <i>however</i>, 결과에는 <i>as a result</i>, 예에는 <i>for example</i>을 씁니다.</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "여섯 부분, 다섯 연결",
  },
  {
    kicker: "6.5 · 7학년", title: "격식 있는 문체와 결론", sub: "진지하게 받아들일 만한 사람처럼 들리기",
    body: `
      <p class="lede">주장하는 글은 <b>격식 있는 문체</b>를 씁니다. 속어를 쓰지 않고, 정확한 낱말을 고르고, 차분한 어조를 지키며, “you know what I mean” 같은 말은 쓰지 않습니다.</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p><b>결론</b>은 글의 흐름에서 자연스럽게 나옵니다. 주장을 새로운 말로 다시 밝히고, 이유를 정리하고, 이것이 왜 중요한지 독자에게 남기세요. “A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "가벼운 말에서 격식 있는 말로",
  },
];

export const PLATES = {
  topics: { text: "한 단계씩 좁혀 가는 소재입니다.", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "주장: 따져 볼 수 있고, 구체적이며, 이유가 있습니다.", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "글쓴이의 생각이 떨어지며 좁아집니다.", facts: s => [['step', `4개 중 ${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)}개`]] },
  paragraph: { text: "세 부분으로 된 본문 문단입니다.", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "지금 쓰고 있는 부분입니다.", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "설명은 근거를 요점에 다시 이어 줍니다.", facts: () => [] },
  own: { text: "자기 자리를 지키는 내 주장입니다.", facts: () => [] },
  counterclaim: { text: "반론: 반대편의 가장 강한 요점입니다.", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "재반박: 반론에 대한 나의 답입니다.", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "주장하는 글의 부분들을 차례대로 나타냈습니다.", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "각 부분을 다음 부분에 이어 주는 연결 말입니다.", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "같은 생각을 가벼운 말에서 격식 있는 말로 바꿉니다.", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "내 문장이 격식 있는 문체로 올라갑니다.", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "5장", title: "논증 평가하기", sub: "주장이 잘 뒷받침되어 있는가?",
    body: `
      <p class="lede"><b>논증</b>은 어떤 주장이 참이라고 설득하려는 글입니다. 받아들이기 전에 얼마나 잘 짜였는지 시험해 보세요.</p>
      <p>이 단원에서는 학생이 학교 운영 위원회에 보낸 편지 속의 논증 하나를 저울질합니다. “${M.CLAIM}” 그림은 이 논증을 건물처럼 쌓아 올립니다. 맨 위에 주장, 그것을 받치는 까닭, 맨 아래에 근거가 있습니다.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "논증을 세우다",
  },
  {
    kicker: "5.1 · 6학년", title: "주장, 까닭, 근거", sub: "논증의 세 부분",
    body: `
      <p class="lede"><b>주장</b>은 글쓴이가 믿게 하고 싶은 것입니다. <b>까닭</b>은 그것이 왜 참인지 말해 줍니다. <b>근거</b>(사실, 수, 예, 전문가의 말)는 까닭마다 그것이 참임을 보여 줍니다.</p>
      <p>편지에는 까닭이 세 가지 있습니다. “${r1.reason}”: 그 근거는 ${r1.evidence}라는 것입니다. “${r2.reason}”: ${r2.evidence}.</p>
      <p>세 번째 까닭 “${r3.reason},”에는 근거가 전혀 없고, 모든 사람에게 해당하는 말도 아닙니다. 그림에서는 그 밑에 아무것도 없어서 기울어집니다. 논증을 따라갈 때는 까닭마다 근거가 있는지 확인하세요. 근거가 없는 까닭은 주장을 받치지 못합니다.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "밑에 아무것도 없는 까닭",
  },
  {
    kicker: "5.2 · 8학년", title: "관련 있고 충분한 근거", sub: "알맞은가, 그리고 충분한가?",
    body: `
      <p class="lede">좋은 근거는 <b>관련이 있습니다</b>. 뒷받침하려는 까닭에 대한 것이라는 뜻입니다. 그리고 <b>충분합니다</b>. 설득력이 있을 만큼 양이 넉넉하다는 뜻입니다.</p>
      <p>까닭 “${r1.reason},”를 뒷받침하려고 근거 세 가지가 나옵니다. ${M.OFFERED.map(o => `“${o.text}”은(는) ${o.relevant ? 'relevant' : 'irrelevant'}입니다.`).join(' ')}</p>
      <p>관련 있는 사실 하나도 도움이 되지만, 서로 다른 종류의 자료에서 나온 사실 둘(전문가의 연구 결과와 지역 설문 조사)이면 훨씬 강한 주장이 됩니다. 관련 없는 근거는 아무리 참이어도 아무것도 더해 주지 못합니다. 그림에서는 그런 근거가 떨어져 나갑니다. 읽는 논증에서 이런 근거를 찾아보세요. 논증이 실제보다 더 길고 강해 보이게 만들 수 있기 때문입니다.</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "알맞은 근거와 떨어져 나가는 근거",
  },
  {
    kicker: "5.3 · 6학년", title: "사실과 의견", sub: "확인할 수 있는 것과 따져 볼 수 있는 것",
    body: `
      <p class="lede"><b>사실</b>은 확인해서 참인지 거짓인지 증명할 수 있습니다. <b>의견</b>은 사람들이 다르게 생각할 수 있는 믿음이나 판단입니다.</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "사실입니다" : "의견입니다"}.`).join(' ')}</p>
      <p>의견 낱말이 단서가 됩니다. <i>best, worst, should, amazing</i> 같은 낱말입니다. 논증에는 둘 다 필요합니다. 주장은 보통 의견이고, 근거는 사실이어야 합니다. “근거”라는 것이 또 다른 의견이면 약한 논증입니다.</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "사실과 의견 가르기",
  },
  {
    kicker: "5.4 · 7학년", title: "관점과 편견", sub: "글쓴이가 빼놓은 것",
    body: `
      <p class="lede">논증에는 모두 <b>관점</b>이 있습니다. 한쪽만 불공평하게 보여 주면 <b>편향</b>되어 있다고 합니다. 반대쪽을 빼놓거나 감정을 실은 낱말을 쓰는 것입니다.</p>
      <p>더 늦게 시작하자는 쪽의 주장은 ${M.FOR.join('; ')}입니다. 반대쪽의 주장은 ${M.AGAINST.join('; ')}입니다. 공정한 글쓴이는 양쪽을 저울질하고도 한쪽 편을 들 수 있습니다. 편향된 글쓴이는 반대쪽을 빼놓아서 저울이 기웁니다.</p>
      <p><b>감정을 실은 낱말</b>은 강한 느낌 때문에 고른 낱말입니다: ${M.LOADED.map(w => `“${w.plain}” 대신 “${w.loaded}”`).join(', ')}. 글쓴이의 목적이 무엇인지, 무엇이 빠졌는지, 낱말이 공정한지 물어보세요.</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "기울어진 저울",
  },
  {
    kicker: "5.5 · 8학년", title: "오류", sub: "뒷받침처럼 보일 뿐인 추론",
    body: `
      <p class="lede"><b>오류</b>는 추론의 잘못입니다. 그럴듯하게 들릴 수 있지만 주장을 증명하지는 못합니다.</p>
      <table class="data"><tr><th>오류</th><th>예</th><th>잘못된 점</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>하나하나가 주장 밑의 기둥처럼 보이지만, 어느 것도 무게를 견디지 못합니다. 오류를 찾아내면 이름을 말하고 어디가 잘못인지 설명하세요.</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "무너지는 기둥 다섯 개",
  },
];

export const PLATES = {
  evidence: { text: "근거: 까닭마다 그 밑에 놓인 사실.", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "까닭: 주장이 왜 참인지. 하나는 밑에 근거가 없습니다.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "근거 없음"]) },
  claim: { text: "주장: 편지가 위원회에 믿게 하고 싶은 것.", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "뒷받침을 기다리는 까닭 하나.", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "그 까닭을 위해 내놓은 근거, 하나씩.", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["이 조각", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "사실: 확인할 수 있는 문장.", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "의견: 사람마다 다르게 생각할 수 있는 판단.", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "시작 시각에 대한 편지에서 가져온 문장.", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["이것", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "저울의 받침점.", facts: () => [] },
  beam: { text: "저울대: 양쪽을 저울질하면 수평이 됩니다.", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "글쓴이가 남겨 둔 쪽.", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "편향된 글쓴이가 빼놓은 쪽.", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "뒷받침처럼 보이는 것 위에 놓인 주장.", facts: () => [] },
  fallacies: { text: "흔한 오류 다섯 가지.", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "시험 중인 오류: 무너집니다.", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};

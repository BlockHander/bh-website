// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "6단원", title: "헌법과 우리 정부", sub: "세 개의 부, 세 단계, 그리고 우리의 권리",
    body: `
      <p class="lede"><b>헌법</b>은 미국 정부의 계획이에요. 이 나라에서 가장 높은 법이에요.</p>
      <p>헌법은 국가 정부를 세 개의 <b>부</b>로 나누어서 어느 한 사람이나 한 집단이 모든 권력을 갖지 못하게 해요.</p>
      ${rows(['branch', 'who', "하는 일"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>그림은 부를 하나씩 차례로 밝혀 줘요.</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "정부의 세 부",
  },
  {
    kicker: "6.1 · 5학년", title: "헌법 쓰기", sub: "새로운 나라를 위한 더 튼튼한 계획",
    body: `
      <p class="lede">미국의 첫 번째 계획인 <b>연합 규약</b>은 국가 정부를 약하게 만들었어요. 세금을 걷을 수 없었고, 대통령도 국가 법원도 없었어요.</p>
      <p>${M.CONVENTION.year}년에 대표 ${M.CONVENTION.delegates}명이 ${M.CONVENTION.place}에 모여 새로운 계획을 썼어요. 그중 ${M.CONVENTION.signers}명이 ${M.CONVENTION.signed}에 헌법에 서명했어요. 헌법은 <b>서문</b>으로 시작해요.</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>13개 주 중 ${M.NEEDED}개 주가 헌법을 <b>비준</b>, 즉 승인해야 했어요. 뉴햄프셔는 1788년 6월에 비준한 ${M.ord(M.NEEDED)} 주였어요. 조지 워싱턴은 1789년에 첫 대통령이 되었어요.</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "주들이 하나씩 비준해요",
  },
  {
    kicker: "6.2 · 5학년", title: "세 부", sub: "법을 만들고, 실행하고, 풀이해요",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>${b.name}부</b>: ${b.who}. 역할: ${b.job}. 구성: ${b.parts}.</li>`).join('\n        ')}
      </ul>
      <p>법안은 의회의 양원이 모두 통과시키고 대통령이 서명하면 법이 돼요.</p>
      <p>모든 주에는 상원의원이 ${M.SENATE / 50}명씩 있어서 모두 ${M.SENATE}명이에요. 하원은 의원이 ${M.HOUSE}명이고, 주마다 사는 사람 수에 따라 나뉘어요.</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "의회, 대통령, 법원",
  },
  {
    kicker: "6.3 · 5학년", title: "견제와 균형", sub: "각 부가 다른 부를 막을 수 있음",
    body: `
      <p class="lede">헌법은 부마다 다른 두 부를 <b>견제</b>, 즉 제한할 수 있는 방법을 줘요. 그래서 권력이 <b>균형</b>을 이뤄요.</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>그림의 파란 화살표는 견제를 하는 부에서 견제를 받는 부로 향하며 각 견제를 보여 줘요.</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "견제가 부와 부 사이를 오가요",
  },
  {
    kicker: "6.4 · 3–4학년", title: "연방, 주, 지방", sub: "정부의 세 단계",
    body: `
      <p class="lede">우리는 세 단계의 정부 아래에서 동시에 살아요. 단계마다 지도자와 법을 만드는 집단이 있어요.</p>
      ${rows(['level', 'leader', "하는 일 몇 가지"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>법을 만드는 사람들은 ${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}이에요.</p>
      <p>모든 주에는 국가 정부와 아주 비슷한 주 헌법과 세 개의 부가 있어요. 지방 정부는 우리 집에서 가장 가까운 일들을 맡아요.</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "연방, 주, 지방",
  },
  {
    kicker: "6.5 · 5학년", title: "권리와 책임", sub: "권리장전, 그리고 시민이 하는 일",
    body: `
      <p class="lede"><b>권리장전</b>은 헌법의 처음 ${M.BILL.amendments}개 <b>수정 조항</b>, 곧 고친 내용입니다. 사람들의 권리를 지키려고 ${M.BILL.ratified}년에 더해졌습니다.</p>
      <p>첫 번째 수정 헌법 조항은 다섯 가지 자유를 지킵니다: ${M.FREEDOMS.slice(0, -1).join(', ')}와(과) ${M.FREEDOMS.at(-1)}. 오늘날 헌법에는 수정 조항이 ${M.BILL.total}개 있습니다.</p>
      <p>시민에게는 <b>책임</b>도 있습니다.</p>
      <ul class="rules">
        <li>${M.BILL.votingAge}세부터 선거에서 투표하기.</li>
        <li>법을 지키고 세금 내기.</li>
        <li>부름을 받으면 배심원으로 일하기.</li>
        <li>계속 소식을 알아 두고 다른 사람의 권리를 존중하기.</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "권리장전의 열 개 수정 조항",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "연방 정부는 워싱턴 D.C.에서 일합니다.", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "의회가 모이는 국회의사당: 한쪽 건물에는 상원, 다른 쪽에는 하원이 있습니다.", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "대통령이 살며 일하는 백악관.", facts: () => [['job', branch('exe').job], ['term', `${M.TERM}년, 최대 두 번`]] },
  jud: { text: "나라에서 가장 높은 법원인 연방 대법원.", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "견제: 한 부가 다른 부를 제한하는 것.", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "헌법을 비준할지 각자 정하는 열세 개의 주.", facts: () => [['needed', `13개 중 ${M.NEEDED}개`]] },
  ratified: { text: "비준한 주를 순서대로 나타냈습니다. 파란색: 아홉 번째로 비준해 헌법을 발효시킨 뉴햄프셔.", facts: s => { const n = M.ratified(c(s)); return [['ratified', `13개 중 ${n}개`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "연방 정부는 온 나라를 위해 일합니다.", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "주 정부는 한 주의 사람들을 위해 일합니다.", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "지방 정부는 한 도시, 마을 또는 카운티를 위해 일합니다.", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "모든 시민은 세 단계의 정부 아래에서 동시에 삽니다.", facts: () => [['levels', '3']] },
  bill: { text: `권리장전: ${M.BILL.ratified}년에 더해진 처음 ${M.BILL.amendments}개의 수정 조항.`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "투표: 시민의 권리이자 책임.", facts: () => [["투표할 수 있는 나이", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};

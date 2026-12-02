// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "8장", title: "문법과 문장", sub: "문장이 만들어지는 방식",
    body: `
      <p class="lede">문법은 낱말을 문장으로 만드는 규칙의 모음입니다. 규칙을 알면 우연이 아니라 의도해서 문장을 만들 수 있습니다.</p>
      <p>이 단원은 문장을 분해합니다. 절로, 유형으로, 낱말이 하는 일로 나눕니다. 그림은 문장 하나로 시작합니다.</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "한 문장, 두 절",
  },
  {
    kicker: "8.1 · 7학년", title: "구와 절", sub: "주어와 동사가 있거나 없는 낱말 묶음",
    body: `
      <p class="lede"><b>절</b>은 주어와 동사가 있는 낱말 묶음입니다. <b>구</b>는 그 짝이 없는 낱말 묶음입니다.</p>
      <p>“${M.SENTENCE}”에는 절이 두 개 있습니다. “${ind.text}”는 <b>독립절</b>입니다: ${ind.why}. “${dep.text}”는 <b>종속절</b>입니다: ${dep.why}. <i>when, because, although, if</i>, <i>since</i> 같은 낱말이 종속절을 시작합니다.</p>
      <p>구는 세부 내용을 더하지만 문장이 될 수는 없습니다: ${M.PHRASES.map(p => `“${p}”`).join(', ')}. 종속절만 따로 있으면 <b>문장 조각</b>입니다: “When the bell rang.” 독립절에 이어 붙이세요.</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "동사에 이어진 주어",
  },
  {
    kicker: "8.2 · 7학년", title: "문장의 네 가지 종류", sub: "단문, 중문, 복문, 중복문",
    body: `
      <p class="lede">문장은 그 안에 든 절에 따라 이름이 붙습니다.</p>
      <table class="data"><tr><th>유형</th><th>절</th><th>예</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>독립절 두 개는 쉼표와 등위접속사(<i>${M.FANBOYS.join(', ')}</i>)로 잇거나 세미콜론으로 잇습니다. 쉼표만으로 이으면 <b>쉼표 연결 오류</b>가 됩니다. 네 가지 유형을 섞어 쓰면 글이 읽기 쉬워지고 생각들이 어떻게 관련되는지 보여 줄 수 있습니다.</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "절로 본 문장",
  },
  {
    kicker: "8.3 · 8학년", title: "준동사", sub: "동명사, 분사, 부정사",
    body: `
      <p class="lede"><b>준동사</b>는 다른 품사의 일을 하는 동사 형태입니다.</p>
      ${M.VERBALS.map(v => `<p><b>${v.name}</b>(“${v.form}”)은(는) ${v.job} 역할을 합니다. ${v.ex}</p>`).join('')}
      <p>동명사와 현재분사는 모양이 같습니다(둘 다 <i>-ing</i>로 끝납니다). 하는 일로 구별하세요. 동명사는 무언가의 이름을 말하고(“Swimming is…”), 분사는 명사를 꾸밉니다(“the swimming dog”).</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "동사 하나, 하는 일 셋",
  },
  {
    kicker: "8.4 · 8학년", title: "능동태와 수동태", sub: "누가 행동을 하는지, 누가 먼저 오는지",
    body: `
      <p class="lede"><b>능동태</b>에서는 주어가 행동을 합니다. <b>수동태</b>에서는 주어가 행동을 받습니다.</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>수동태는 <i>be</i>의 한 형태와 과거분사(<i>was chased</i>)를 쓰며, 행동을 한 쪽은 “by”가 붙은 구로 가거나 사라집니다. “The window was broken.” By whom?</p>
      <p>능동태가 보통 더 분명하고 힘이 있습니다. 행동을 한 쪽을 모르거나 중요하지 않을 때(“The museum was built in 1902”), 또는 읽는 사람이 행동을 받은 대상에 집중하기를 바랄 때 수동태를 쓰세요.</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "행동을 한 쪽이 옮겨 감",
  },
  {
    kicker: "8.5 · 7학년", title: "잘못 놓인 수식어", sub: "엉뚱한 곳에 놓인 꾸밈말",
    body: `
      <p class="lede"><b>수식어</b>는 다른 낱말을 설명합니다. 설명하는 낱말 바로 곁에 두세요. 그러지 않으면 문장이 뜻하지 않은 말을 하게 됩니다.</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>여기서는 “driving to school”이 “a deer” 곁에 있어서 사슴이 운전하는 것처럼 보입니다. 운전하고 있던 사람 곁으로 옮기세요.</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p><b>현수 수식어</b>는 문장 안에 설명할 대상이 아예 없습니다. “Walking home, the rain started.” (비는 걷고 있지 않았습니다.) 누가 했는지 밝혀서 고치세요. “Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "수식어 옮기기",
  },
];

export const PLATES = {
  dependent: { text: "종속절: 주어와 동사가 있지만 완전한 생각은 아닙니다.", facts: () => [['clause', dep.text]] },
  independent: { text: "독립절: 완전한 생각입니다.", facts: () => [['clause', ind.text]] },
  pairs: { text: "절마다 주어가 동사에 이어져 있습니다.", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "절 블록: 높은 것은 독립절, 낮은 것은 종속절.", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "지금 보여 주는 문장 유형.", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `동사 “${M.VERB}”.`, facts: () => [] },
  jobs: { text: "준동사가 할 수 있는 세 가지 일.", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "그 일을 하는 형태의 동사.", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "행동을 하는 쪽: the dog.", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "행동을 받는 쪽: the ball.", facts: () => [] },
  verbpart: { text: "동사: 능동태에서는 “chased”, 수동태에서는 “was chased”.", facts: () => [] },
  words: { text: "문장의 나머지 부분.", facts: () => [] },
  modifier: { text: "수식어 “driving to school”.", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I (맞음)" : "a deer (틀림)"]] },
  target: { text: "수식어가 붙는 낱말.", facts: () => [] },
};

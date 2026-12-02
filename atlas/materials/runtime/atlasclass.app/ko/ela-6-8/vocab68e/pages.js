// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "9장", title: "어휘", sub: "낱말의 뜻 알아내기",
    body: `
      <p class="lede">잘 읽는 사람도 모든 낱말을 아는 것은 아닙니다. 모르는 낱말의 뜻을 알아내는 방법을 알 뿐입니다.</p>
      <p>세 가지 도구가 대부분의 일을 합니다. 낱말 둘레의 <b>문맥</b>, 낱말을 이루는 <b>부분</b>, 그리고 이미 아는 낱말과의 <b>관계</b>입니다. 그림은 문맥에서 시작합니다.</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "모르는 낱말로 날아가는 단서",
  },
  {
    kicker: "9.1 · 6학년", title: "문맥 단서", sub: "낱말 둘레의 말",
    body: `
      <p class="lede"><b>문맥 단서</b>는 가까이 있는 낱말이나 문장에 담긴 힌트로, 낱말의 뜻을 알아내는 데 도움이 됩니다.</p>
      <p>그림에서 “no rain had fallen for a year”는 <i>arid</i>가 ${C.meaning}라는 뜻임을 알려 줍니다. 단서에는 여러 종류가 있습니다.</p>
      <table class="data"><tr><th>단서</th><th>예</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>신호 단어가 도움이 됩니다. <i>or, that is, such as, for example, unlike, but</i>이 그런 말입니다. 짐작한 뒤에는 시험해 보세요. 낱말 자리에 내가 짐작한 뜻을 넣어도 문장이 말이 되는지 보는 것입니다.</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "세 가지 단서, 하나의 뜻",
  },
  {
    kicker: "9.2 · 6학년", title: "어근과 접사", sub: "낱말을 이루는 부분",
    body: `
      <p class="lede">영어 낱말의 상당수는 그리스어와 라틴어 부분으로 만들어집니다. <b>어근</b>은 핵심 뜻을 담고, 그 앞의 <b>접두사</b>와 뒤의 <b>접미사</b>는 그 뜻을 바꿉니다.</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>한 부분을 알면 그 부분을 쓰는 모든 낱말의 뜻이 풀립니다. <i>vis</i>는 <i>vision</i>, <i>visible</i>, <i>visitor</i>에 들어 있고, <i>tele</i>는 <i>television</i>과 <i>telescope</i>에 들어 있습니다.</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "낱말이 딱 맞게 끼워진다",
  },
  {
    kicker: "9.3 · 7학년", title: "낱말 가족", sub: "어근 하나, 낱말 여러 개",
    body: `
      <p class="lede">어근이 같은 낱말들은 <b>낱말 가족</b>을 이룹니다. 어근을 알면 그 모든 낱말을 이해하는 데 앞서 나갈 수 있습니다.</p>
      <p>라틴어 어근 <i>${M.ROOT.root}</i>은(는) “${M.ROOT.means}”(이)라는 뜻입니다. ${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}.</p>
      <p>사전은 짐작을 확인해 줍니다. 정확한 뜻, 품사, 그리고 흔히 낱말의 기원(<b>어원</b>)을 알려 줍니다. 어근으로 짐작하고, 사전으로 확인하세요.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "port 가족",
  },
  {
    kicker: "9.4 · 7학년", title: "뜻의 미묘한 차이", sub: "비슷한 낱말, 다른 세기",
    body: `
      <p class="lede">비슷한 <b>사전적 의미</b>를 지닌 낱말도 세기와 느낌이 다를 수 있습니다.</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}: 모두 좋은 느낌을 가리키지만 은은한 것에서 벅찬 것까지 있습니다. 샌드위치 때문에 “ecstatic”했다고 하면 우스꽝스럽게 들리고, 우승을 하고도 “content”했다고 하면 너무 차분하게 들립니다.</p>
      <p>내가 뜻하는 바와 세기가 맞는 낱말을 고르세요. 느낌도 마찬가지입니다. <i>thrifty</i>는 돈을 아끼는 사람을 칭찬하고, <i>stingy</i>는 그 점을 나무랍니다.</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "약한 것에서 강한 것으로",
  },
  {
    kicker: "9.5 · 8학년", title: "유추", sub: "낱말 사이의 관계",
    body: `
      <p class="lede"><b>유추</b>는 같은 방식으로 관계 맺은 두 낱말 쌍을 비교합니다. “A : B :: C : D”는 “A와 B의 관계는 C와 D의 관계와 같다”라고 읽습니다.</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>유추 문제를 풀려면 첫째 쌍의 관계를 한 문장으로 말하고(“a nest is where a bird lives”), 같은 문장에 들어맞는 쌍을 찾으세요(“a hive is where a bee lives”). 흔한 관계는 부분과 전체, 반대말, 비슷한말, 원인과 결과, 도구와 그 쓰임입니다.</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "하나의 관계, 두 쌍",
  },
];

export const PLATES = {
  sentence: { text: "모르는 낱말을 둘러싼 문장입니다.", facts: () => [] },
  clues: { text: "문맥 단서: “no rain had fallen.”", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "모르는 낱말입니다.", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "낱말의 다른 부분: 접두사, 접미사, 두 번째 어근입니다.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "어근: 낱말 뜻의 핵심입니다.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `어근 “${M.ROOT.root}”: ${M.ROOT.means}.`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "어근 위에 만들어진 낱말들입니다.", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "지금 읽고 있는 낱말입니다.", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "좋은 느낌을 나타내는 네 낱말입니다. 약한 것에서 강한 것 순서입니다.", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "문장에 고른 낱말입니다.", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "첫째 쌍: 관계를 정합니다.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "둘째 쌍: 같은 관계를 지녀야 합니다.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "두 쌍이 함께 지닌 관계입니다.", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};

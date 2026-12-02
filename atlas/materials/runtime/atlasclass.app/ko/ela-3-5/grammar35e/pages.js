// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "7장", title: "문법과 쓰기 규칙", sub: "품사, 시제, 쉼표, 큰따옴표",
    body: `
      <p class="lede">문법은 낱말이 어떻게 모여 문장이 되는지를 말합니다. 표기 규칙은 대문자, 문장 부호, 철자에 대해 모두가 약속한 규칙입니다.</p>
      ${ex(SENT)}
      <p>그림에서 이 문장의 낱말은 저마다 하는 일이 있습니다. 명사가 함께 올라오고, 그다음 동사, 그다음 꾸며 주는 낱말이 올라오는 모습을 보세요.</p>
      <p>낱말이 하는 일을 알면 분명하고 올바른 문장을 쓰는 데 도움이 됩니다.</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "낱말 하나하나로 본 문장",
  },
  {
    kicker: "7.1 · 3–5학년", title: "품사", sub: "낱말마다 하는 일",
    body: `
      <p class="lede">문장 속의 모든 낱말은 하나의 <b>품사</b>입니다. 품사는 저마다 자기 일이 있는 낱말의 종류입니다.</p>
      ${rows(["품사", 'job', 'examples'], M.POS)}
      <p>“${SENT}”에서 명사는 <i>dog</i>, <i>ball</i>, <i>yard</i>이고, 동사는 <i>chased</i>이며, <i>quickly</i>는 부사이고, <i>across the yard</i>는 <b>전치사구</b>입니다.</p>
      <p><i>A</i>, <i>an</i>, <i>the</i>는 <b>관사</b>이며, 작은 종류의 형용사입니다.</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "하는 일에 따라 올라온 낱말",
  },
  {
    kicker: "7.2 · 3–5학년", title: "동사의 시제", sub: "행동이 일어나는 때",
    body: `
      <p class="lede">동사의 <b>시제</b>는 행동이 언제 일어나는지, 곧 과거인지 현재인지 미래인지를 알려 줍니다.</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li><b>진행</b> 시제는 행동이 진행 중임을 보여 줍니다: “I was walking when it started to rain.”</li>
        <li><b>완료</b> 시제는 행동이 다른 때보다 먼저 끝났음을 보여 줍니다: “By noon, I had walked two miles.”</li>
      </ul>
      <p>흔히 쓰는 동사 중에는 <b>불규칙</b>인 것이 많습니다. 과거형이 <i>-ed</i>로 끝나지 않습니다. ${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}.</p>
      <p>시제를 일정하게 유지하세요. 시간이 정말로 바뀌지 않는 한, 이야기 중간에 과거에서 현재로 바꾸지 마세요.</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "Walk, 과거에서 미래까지",
  },
  {
    kicker: "7.3 · 3학년", title: "일치", sub: "주어와 동사, 대명사와 그것이 대신하는 명사",
    body: `
      <p class="lede">동사는 주어와 <b>일치</b>해야 합니다. 주어가 하나이면 단수 동사를, 둘 이상이면 복수 동사를 씁니다.</p>
      ${rows(['subject', 'verb', "규모"], M.AGREE)}
      <p>요령: 현재 시제에서 단수 주어의 동사는 보통 <i>-s</i>로 끝납니다. “The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>대명사</b>도 일치해야 합니다. 대명사는 자기가 대신하는 명사와 맞아야 합니다:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i>는 Maya(여자아이 한 명)를, <i>their</i>는 the kids(여러 명)를 가리킵니다.</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "서로 일치하는 주어와 동사",
  },
  {
    kicker: "7.4 · 3–4학년", title: "중문과 복문", sub: "생각을 잇는 법과 런온 문장 피하기",
    body: `
      <p class="lede"><b>단문</b>은 주어 하나와 동사 하나로 이루어집니다. <b>중문</b>은 단문 2개를 쉼표와 접속사로 잇습니다.</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>이어 주는 낱말을 <b>등위 접속사</b>라고 합니다: ${M.FANBOYS.join(', ')}.</p>
      <p><b>복문</b>은 <i>because</i>, <i>when</i>, <i>although</i> 같은 낱말로, 혼자서는 문장이 될 수 없는 생각을 이어 줍니다:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li><b>런온 문장</b>은 두 문장을 아무것도 잇지 않고 그냥 붙여 놓은 것입니다: <i>${M.RUNON}</i></li>
        <li><b>문장 조각</b>은 문장의 일부인데 온전한 문장인 것처럼 쓴 것입니다: <i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "이어진 두 문장",
  },
  {
    kicker: "7.5 · 3–5학년", title: "쉼표", sub: "독자가 쉬어 가는 곳",
    body: `
      <p class="lede"><b>쉼표</b>는 독자에게 어디서 쉬어 갈지 알려 주고, 생각들이 뒤엉키지 않게 해 줍니다.</p>
      ${rows(["쉼표를 씀", 'example'], M.COMMAS)}
      <p>목록 끝의 <i>and</i> 앞에 찍는 쉼표를 흔히 연속 쉼표(serial comma)라고 합니다. 많은 글쓴이가 마지막 두 항목을 떼어 놓으려고 이 쉼표를 씁니다.</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "목록 속의 쉼표",
  },
  {
    kicker: "7.6 · 3–4학년", title: "따옴표", sub: "누군가가 한 말을 그대로 나타내기",
    body: `
      <p class="lede"><b>큰따옴표</b>는 말한 사람의 말을 그대로 감쌉니다. 한 쌍으로 쓰며, 하나는 열고 하나는 닫습니다.</p>
      ${rows(["말한 사람을 알리는 말이 오는 위치", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>쉼표와 마침표는 닫는 큰따옴표 <b>안쪽</b>에 찍습니다. 말한 사람의 말에 속하는 물음표와 느낌표도 마찬가지입니다.</li>
        <li>인용문은 대문자로 시작합니다.</li>
        <li>다른 사람이 말할 때마다 새 문단을 시작합니다.</li>
      </ul>
      <p>짧은 작품(노래, 시, 이야기)의 제목도 큰따옴표 안에 씁니다.</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "말한 내용을 감싸는 큰따옴표",
  },
  {
    kicker: "7.7 · 3–4학년", title: "헷갈리는 낱말, 대문자, 소유격", sub: "독자가 알아차리는 작은 것들",
    body: `
      <p class="lede">어떤 낱말은 소리는 같지만 철자가 다르고 뜻도 다릅니다. 뜻에 맞게 고르세요.</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>대문자</b>는 문장과 이름의 첫 글자, 그리고 제목의 중요한 낱말에 씁니다: <i>The Cat in the Hat</i>.</li>
        <li><b>소유격</b>은 누구의 것인지 나타냅니다: one girl’s bike (<i>girl’s</i>), two girls’ bikes (<i>girls’</i>).</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "한 문장: 올라온 낱말들은 같은 품사입니다.", facts: s => { const p = M.pos1(s.c); return [["지금 보이는 것", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "과거에서 미래로 흐르는 시간.", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "각 시제의 동사 walk.", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "주어: 문장이 누구에 대한 것인지, 무엇에 대한 것인지.", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["규모", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "동사는 주어와 일치하도록 바뀝니다.", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "단문 하나.", facts: () => [['sentence', M.A4]] },
  cpB: { text: "또 다른 단문 하나.", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "쉼표와 접속사가 두 문장을 잇습니다.", facts: () => [["이어 주는 말", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "세 가지 목록.", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "목록의 항목 사이에 찍는 쉼표.", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "말한 사람이 한 말 그대로.", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "큰따옴표가 그 말을 열고 닫습니다.", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "낱말이 하나씩 빠진 문장 3개.", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "소리가 같은 낱말 3개.", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};

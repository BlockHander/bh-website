// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "5장", title: "의견 쓰기", sub: "의견, 까닭, 사실",
    body: `
      <p class="lede">여러분이 <b>의견</b> 글을 쓸 때는 자기 생각을 말하고, 읽는 사람이 동의하도록 설득합니다. 좋은 의견 글은 건물처럼 지어집니다.</p>
      ${essay(M.OPINION)}
      <p>그림에서 사실이 맨 먼저 깔리고, 까닭이 사실 위에 서고, 의견이 맨 위에 놓입니다. 사실을 빼면 전체가 흔들립니다.</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "까닭 위에 세운 의견",
  },
  {
    kicker: "5.1 · 3–4학년", title: "사실인가 의견인가", sub: "확인할 수 있는 것과 누군가 생각하는 것",
    body: `
      <p class="lede"><b>사실</b>은 참인지 거짓인지 증명할 수 있습니다. <b>의견</b>은 누군가가 생각하거나 느끼는 것입니다. 사람들은 의견에 대해 서로 다르게 생각할 수 있습니다.</p>
      ${rows(['statement', "사실 또는 의견"], M.SORT)}
      <p><i>${M.OPINION_WORDS.join('</i>, <i>')}</i> 같은 낱말은 흔히 의견이라는 신호입니다.</p>
      <p>의견 글은 <b>의견 문장</b>으로 시작합니다. 내 생각을 알려 주는 분명한 한 문장입니다. “${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "사실과 의견 가르기",
  },
  {
    kicker: "5.2 · 3–5학년", title: "까닭과 사실", sub: "왜 그렇게 생각하는지, 어떻게 아는지",
    body: `
      <p class="lede"><b>까닭</b>은 내 의견을 <i>왜</i> 가지고 있는지 알려 줍니다. 까닭마다 그것을 뒷받침하는 <b>사실과 세부 내용</b>이 필요합니다.</p>
      ${rows(['reason', "사실과 세부 내용"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>약한 까닭이 많은 것보다 강한 까닭 두세 개가 더 좋습니다. 까닭은 알맞은 차례로 놓으세요. 예를 들어 가장 강한 까닭을 맨 끝에 둘 수 있습니다.</p>
      <p>사실은 책, 기사, 인터뷰, 또는 내가 직접 잰 것에서 얻을 수 있습니다. (여기 나오는 수는 지어낸 학교의 것입니다.)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "까닭 아래의 사실",
  },
  {
    kicker: "5.3 · 3–4학년", title: "서론, 본론, 결론", sub: "의견 글의 모양",
    body: `
      <p class="lede">의견 글에는 처음, 가운데, 끝이 있습니다.</p>
      ${rows(['part', "하는 일"], M.PARTS)}
      <p><b>서론</b>은 독자의 관심을 끄는 말로 시작해서 의견을 밝힙니다.</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p><b>본론</b>의 문단마다 까닭 하나와 그 사실을 씁니다. <b>결론</b>은 의견을 새로운 말로 다시 밝힙니다.</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "순서대로 본 각 부분",
  },
  {
    kicker: "5.4 · 3–5학년", title: "이어 주는 말", sub: "의견과 까닭을 잇기",
    body: `
      <p class="lede"><b>이어 주는 말</b>은 의견, 까닭, 예를 이어 주어서 읽는 사람이 내 생각을 따라올 수 있게 합니다.</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["이어 주는 말", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>3학년 학생은 <i>because</i>, <i>therefore</i>, <i>since</i>, <i>for example</i>을 씁니다. 4학년은 <i>for instance</i>, <i>in order to</i>, <i>in addition</i>을 더하고, 5학년은 <i>consequently</i>, <i>specifically</i>를 더합니다.</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "낱말을 이어 생각 잇기",
  },
  {
    kicker: "5.5 · 3–5학년", title: "고쳐 쓰기와 다듬기", sub: "초고를 더 좋게 만들기",
    body: `
      <p class="lede">첫 번째 초고는 시작일 뿐입니다. <b>고쳐 쓰기</b>는 생각을 더 분명하고 강하게 만듭니다. <b>다듬기</b>는 잘못을 바로잡습니다.</p>
      <p>이렇게 물으며 고쳐 쓰세요. 내 의견이 분명한가? 까닭마다 사실이 있는가? <i>good</i>, <i>stuff</i>, <i>fun</i> 같은 막연한 낱말을 쓰지 않았는가?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>그다음 <b>CUPS</b>로 다듬으세요.</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>쓴 글을 소리 내어 읽거나 짝과 바꿔 읽어 보세요. 잘못은 눈으로 보는 것보다 귀로 듣는 것이 더 쉽습니다.</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "약한 문장을 강한 문장으로 바꾸기",
  },
];

export const PLATES = {
  plFacts: { text: "사실과 세부 내용: 밑바탕입니다.", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "까닭들, 저마다 자기 사실 위에 있습니다.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "의견이 까닭들 위에 놓여 있습니다.", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "사실은 확인할 수 있고, 의견은 누군가가 생각하는 것입니다.", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "문장마다 알맞은 통에 들어갑니다.", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "의견 글을 부분별로 살펴봅니다.", facts: () => M.PARTS },
  lkIdeas: { text: "이어 주는 말이 잇는 생각들.", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "이어 주는 말.", facts: () => [['because', "까닭을 말함"], ["예를 들면", "예를 듦"]] },
  rvPage: { text: "첫 번째 초고.", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "고쳐 쓴 문장: 구체적이고 사실이 들어 있습니다.", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};

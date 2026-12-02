// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "4장", title: "정보 글 읽기", sub: "중심 생각, 근거, 글의 구조",
    body: `
      <p class="lede">정보를 전달하는 글은 세상이 어떻게 돌아가는지 설명합니다. 이런 글을 잘 읽으려면 글쓴이가 말하려는 중심 내용, 그것을 뒷받침하는 사실, 그리고 글쓴이가 내용을 짜 놓은 방식을 찾아야 합니다.</p>
      <p>이 단원에서는 짧은 기사 한 편 “${M.TITLE}”을(를) 읽습니다.</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · 6학년", title: "중심 생각과 뒷받침 내용", sub: "글이 주로 말하려는 것",
    body: `
      <p class="lede"><b>중심 생각</b>(또는 주제문의 생각)은 글에서 가장 중요한 내용입니다. <b>뒷받침 내용</b>은 중심 생각을 펼쳐 주는 사실, 예, 설명입니다.</p>
      <p>이 기사의 중심 생각은 “${M.CENTRAL}”입니다. 뒤따르는 문단은 모두 이를 뒷받침합니다. ${M.DETAILS.map(d => d.text).join('; ')}.</p>
      <p>중심 생각을 찾으려면 모든 문단에 공통으로 들어 있는 내용이 무엇인지 물어보세요. 첫 문단이 중심 생각을 알려 주는 경우가 많습니다(“She has told them where to go with a dance”). 그런 다음 각 내용이 중심 생각을 설명하는 데 도움이 되는지 확인합니다. 도움이 되지 않는 내용은 중심 생각에 속하지 않습니다.</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "네 가지 뒷받침이 받치는 중심 생각",
  },
  {
    kicker: "4.2 · 7학년", title: "글에서 근거 찾아 쓰기", sub: "가장 강한 뒷받침을 인용하기",
    body: `
      <p class="lede">글에 대한 주장에는 <b>근거</b>가 필요합니다. 근거는 그 주장이 사실임을 보여 주는 글 속의 말입니다. 어떤 근거는 다른 근거보다 더 강합니다.</p>
      <p>주장: “${M.CLAIM}” 그림에서 세 문장을 차례로 살펴봅니다.</p>
      <p>“${S(M.EVIDENCE[0].s)}”이(가) <b>가장 강한</b> 근거입니다. ${M.EVIDENCE[0].why}. “${S(M.EVIDENCE[1].s)}”은(는) <b>어느 정도</b> 뒷받침합니다. ${M.EVIDENCE[1].why}. “${S(M.EVIDENCE[2].s)}”은(는) <b>요점에서 벗어납니다</b>. ${M.EVIDENCE[2].why}.</p>
      <p>근거를 인용할 때는 글 속의 말을 그대로 따옴표 안에 넣고, 그 말이 내 주장을 어떻게 뒷받침하는지 설명하세요. 하나로 부족하면 여러 개를 쓰세요.</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "세 문장, 하나의 주장",
  },
  {
    kicker: "4.3 · 6학년", title: "글의 구조(text structure)", sub: "글쓴이가 정보를 짜는 방법",
    body: `
      <p class="lede"><b>글의 구조</b>는 글쓴이가 생각을 짜 놓는 틀입니다. 흔히 쓰이는 구조는 다섯 가지입니다.</p>
      <table class="data"><tr><th>구조</th><th>신호 단어</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>“${M.TITLE}”은(는) 주로 <b>설명</b> 구조입니다. 춤과 그 각 부분의 뜻을 설명합니다. 그 안에서 둘째 문단은 <b>순서</b> 구조를 씁니다(“Then she circles back”). 글쓴이는 여러 구조를 섞어 쓰기도 합니다. 가장 많은 부분을 짜는 구조를 골라 이름을 붙이세요.</p>
      <p>구조를 알면 메모하기가 쉽습니다. 순서는 번호 목록으로, 비교는 두 칸짜리 표로 정리할 수 있습니다.</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "다섯 가지 구조",
  },
  {
    kicker: "4.4 · 8학년", title: "문단이 하나의 생각을 쌓아 가는 방법", sub: "문장마다 맡은 일이 있다",
    body: `
      <p class="lede">잘 짜인 문단에서는 모든 문장이 하나의 핵심 생각을 펼치는 데 각자 역할을 합니다.</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role} “${t}”, ${M.ROLES[i].does}.`).join(' ')}</p>
      <p>문단을 분석할 때는 각 문장이 무엇을 더하는지 말해 보세요. 생각을 밝히는지, 용어를 풀이하는지, 예를 드는지, 원인을 설명하는지 살펴봅니다. 문장 하나를 빼 보고 문단이 무엇을 잃는지 확인하세요.</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "쌓아 올린 세 문장",
  },
  {
    kicker: "4.5 · 6학년", title: "글과 시각 자료를 함께 읽기", sub: "그림은 글로 못 하는 말을 한다",
    body: `
      <p class="lede">정보를 전달하는 글에는 <b>글의 보조 요소</b>가 덧붙는 경우가 많습니다. 제목, 사진, 사진 설명, 지도, 도표 등입니다. 각각은 글만으로는 알 수 없는 정보를 더해 줍니다.</p>
      <p>이 그림은 기사에 딸린 도표입니다. 왼쪽은 벌집판입니다. 벌의 꼬리춤 구간은 똑바로 위쪽에서 오른쪽으로 ${M.ANGLE}° 기울어져 있습니다. 오른쪽은 위에서 내려다본 땅입니다. 꽃은 해에서 오른쪽으로 ${M.ANGLE}° 떨어진 곳에 있습니다. 글은 두 각이 같다고 말하고, 도표는 그것을 눈으로 보게 해 줍니다.</p>
      <p>시각 자료를 활용하려면 글과 함께 읽으세요. 각 부분이 무엇을 나타내는지, 어느 문장을 설명하는지 생각해 보세요. 여기서 도표는 한 문장을 설명합니다. “${S(8)}”</p>
      <p>기사는 이것을 밝혀낸 과학자 Karl von Frisch로 끝납니다. 그는 ${M.NOBEL.year} 노벨상(${M.NOBEL.prize})을 ${M.NOBEL.with.join(' and ')}와(과) 함께 공동 수상했습니다.</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "춤을 나타낸 도표",
  },
];

export const PLATES = {
  comb: { text: "벌집판: 어두운 벌통 안에 세워진 벽입니다. 이 벽에서 똑바로 위쪽은 해를 뜻합니다.", facts: () => [] },
  waggle: { text: "꼬리춤 구간: 똑바로 위쪽에서 잰 이 구간의 각이 해에서 잰 날아가는 방향의 각입니다.", facts: () => [['angle', `위쪽에서 오른쪽으로 ${M.ANGLE}°`]] },
  bee: { text: "춤추는 벌이 직진 구간에서 몸을 흔들고 다시 고리를 그리며 돌아옵니다.", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "꼬리춤 구간" : `돌아오는 고리, ${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "바깥을 위에서 본 모습: 벌통, 해가 있는 방향, 꽃.", facts: () => [['flowers', `해에서 오른쪽으로 ${M.ANGLE}°`]] },
  flight: { text: "춤이 알려 주는 비행 경로입니다.", facts: () => [['direction', `해에서 오른쪽으로 ${M.ANGLE}°`], ['distance', "구간의 길이로 나타남"]] },
  pillars: { text: "뒷받침 내용: 뒤따르는 문단마다 하나씩입니다.", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "기사 전체의 중심 생각입니다.", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "기사를 문장마다 막대 하나로 나타냈습니다.", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "근거가 필요한, 기사에 대한 주장입니다.", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "근거로 내놓은 문장들을 가장 강한 것부터 요점에서 벗어난 것까지 늘어놓았습니다.", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["이것", e.strength]]; } },
  shapes: { text: "다섯 가지 글의 구조를 각각 부분들의 모양으로 그렸습니다.", facts: () => [] },
  pointer: { text: "지금 보여 주는 구조입니다.", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["신호어(signal words)", st.signal]]; } },
  paragraph: { text: "셋째 문단입니다. 문장들이 차례로 쌓입니다.", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "주제문: 문단이 펼치는 생각입니다.", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>순위</th><th>질문</th><th>평가</th><th>합계</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>작품</th><th>열린 정도</th><th>작품이 던진 질문</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>전통</th><th>만드는 방법</th><th>학생의 작품</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "4장", title: "탐구와 조사", sub: "질문, 기록, 맥락, 전통",
    body: `
      <p class="lede">AP 3-D 포트폴리오는 모두 학생이 궁금해하는 것에서 시작합니다. College Board는 그 궁금증을 <b>탐구(inquiry)</b>라 부르고, 탐구가 이끄는 작업을 <b>sustained investigation</b>이라 부릅니다.</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED, AP Art and Design 채점 용어(Rubric Terminology)")}
      <p>그림은 가상의 학생이 이어 간 탐구 하나를 보여 줍니다. 첫 작품은 속이 꽉 찬 덩어리와 하나의 질문입니다. 이것을 열면 어떻게 될까? 답이 나올 때마다 새 질문이 생기고, 새 작품마다 덩어리의 면이 ${pc(M.removed(P[0].v))}에서 ${pc(M.removed(P[P.length - 1].v))}까지 더 넓게 열립니다. 붉은 실이 탐구입니다. 모든 작품을 꿰어 하나의 investigation으로 묶습니다.</p>
      <p>이 장은 Big Idea 1, <b>Investigate materials, processes, and ideas</b>이며 Big Idea 2의 시작을 함께 다룹니다. 경험이 어떻게 기록된 질문이 되는지, 왜 주제는 탐구가 아닌지, 질문을 어떻게 만들고 순위를 매기는지, 탐구가 연습·실험·수정을 어떻게 이끄는지, 맥락이 해석을 어떻게 바꾸는지, 작품을 미술·디자인의 전통과 어떻게 연결하는지, 재료·과정·아이디어를 어떻게 고르는지, 피드백으로 작품을 어떻게 평가하는지를 다룹니다.</p>
      <p>이 중 어느 것도 필기시험이 아닙니다. Sustained Investigation(이미지 ${M.SI.images}장)을 만드는 방법이고, 그 채점표의 A행 Inquiry가 이를 채점합니다.</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "여섯 작품을 관통하는 하나의 탐구",
  },
  {
    kicker: '4.1', title: "경험이 질문에 불을 붙인다", sub: "작가가 무엇을, 왜, 어떻게 만드는지를 알려 주는 것",
    body: `
      <p class="lede">탐구는 만들기 전에 시작됩니다. 자신에게 일어난 일을 물어볼 만큼 가까이 들여다보는 데서 시작합니다.</p>
      ${q("경험은 사건이나 일어난 일이다. 경험에는 실제 주변 환경과 상호작용하기, 추상적이고 허구적인 개념을 상상하기, 소통, 조사가 있다. 경험을 돌아보면 흔히 질문이 떠오르고 탐구가 시작된다.", 'CED')}
      <p>그림에서 붉은 형태가 경험입니다. ${M.EXPERIENCE}. 이것을 붙들고 있으면 조각가가 작업해 볼 만한 질문이 떠오릅니다. 왜 구멍이 뚫리면 무거운 돌이 더 가벼워 보일까? 덩어리를 일부러 닳아 열리게 하면 어떨까? 이런 질문에서 첫머리에 나온 탐구가 시작되었습니다.</p>
      <ul>
        <li><b>실제 주변 환경</b>: 산책, 매일 지나는 건물, 부엌 도구, 할머니가 천을 접는 방식.</li>
        <li><b>상상</b>: 생명체, 존재할 수 없는 장소, 무게나 부재 같은 추상적 생각.</li>
        <li><b>소통</b>: 대화, 이야기, 메시지, 비평.</li>
        <li><b>조사</b>: 독서, 미술관 방문, 다른 분야 전문가와의 대화.</li>
      </ul>
      <p>CED는 출처를 분명히 합니다. 학생은 ‘should formulate their inquiry based on their own experiences and ideas.’ 질문 목록에서 빌려 온 탐구에는 뒷받침하는 경험이 없고, 그 티가 나기 마련입니다.</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "하나의 경험",
  },
  {
    kicker: '4.2', title: "문서화", sub: "정보를 기록하여 자원으로 삼기",
    body: `
      <p class="lede">기록하지 않은 경험은 흐려집니다. 기록하면 다시 돌아가 비교하고 쌓아 갈 수 있는 재료가 됩니다.</p>
      ${q("기록은 정보를 담아 두는 것이다. 기록에는 이미지(드로잉, 사진, 도표, 영상 등), 재료 표본, 모형, 말로 하는 설명, 소리 등 여러 형식이 있다.", 'CED')}
      <p>그림에서 돌은 ${M.FORMATS.length}가지 방식으로 차례로 기록됩니다(파란색). ${M.FORMATS.join(', ')}. 이어서 기록이 하나의 더미로 모입니다. CED는 모든 종류의 기록에 같은 문장을 되풀이합니다. 기록은 ‘becomes a resource for the artist/designer’이고, ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>3-D를 하는 학생에게는 실용적인 이야기입니다. 점토로 빠르게 만든 모형은 스케치보다 형태를 더 잘 기록하고, 돌을 세 면에서 찍은 사진은 깊이를 기록하며, 닳은 표면의 표본은 질감을 기록합니다. 과정을 기록한 것이 Sustained Investigation 이미지 ${M.SI.images}장 가운데 들어갈 수 있습니다.</p>
      <p>같은 학습 목표에서 나온 용어가 세 가지 더 있습니다.</p>
      ${q("관람자는 미술·디자인 작품을 보는 사람들이다(작품을 만든 작가나 디자이너도 관람자이다).", 'CED')}
      ${q("해석은 개인의 경험과 관점에 바탕을 둔 이해이다.", 'CED')}
      ${q("피드백은 누군가가 미술·디자인 작품에 어떻게 반응하는지에 대한 정보이다.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "기록하는 여섯 가지 방법",
  },
  {
    kicker: "SI", title: "주제가 아니라 탐구", sub: "A행의 첫 번째 판정 규칙",
    body: `
      <p class="lede">A행에서 점수를 잃는 가장 흔한 경우는 발견을 이끄는 질문을 던지는 대신 소재의 이름만 대는 것입니다.</p>
      ${q(`서술 근거가 발견과 탐색을 서술하여 탐구를 밝히는가? (${M.NOT_INQUIRY})`, "Sustained Investigation 채점표, A행, 판정 규칙")}
      <p>답이 아니오라면, 작품이 어떻게 생겼든 A행은 1점입니다. 채점 용어를 보면 경계가 분명합니다. <b>주제(theme)</b>는 ‘${M.TERMS.theme}’이고, <b>탐색(exploration)</b>은 ‘${M.TERMS.exploration}’입니다.</p>
      <p>그림에서(두 줄 모두 가상) 파란 줄은 주제 ‘${M.THEME.name}’입니다. ${M.THEME.works.join(', ')}. 모두 균형에 관한 것이지만 앞의 작품에서 이어진 것이 하나도 없어서 순서를 섞어도 됩니다. 붉은 줄은 탐구입니다. ‘${M.INQ.q}’ 작품마다 더 적은 면으로 서는 것으로 답하며, 받침의 ${pc(M.INQ.contact[0])}에서 ${pc(M.INQ.contact[M.INQ.contact.length - 1])}까지 줄어들고 작품마다 앞의 것보다 더 기웁니다. 각 작품이 앞 작품에서 학생이 배운 것이므로 순서가 중요합니다.</p>
      <ul>
        <li>주제: ‘My investigation is about nature.’ 탐구: ‘How can a form built from leaves keep its shape as they dry?’</li>
        <li>주제: ‘Identity.’ 탐구: ‘What if a portrait were made only of objects a person carries every day?’</li>
      </ul>
      <p>A행의 첫 번째 프롬프트를 글자 그대로 옮깁니다(공백 포함 최대 ${M.SI.prompt}자).</p>
      ${q(M.PROMPT1, "Sustained Investigation, 서술 프롬프트 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "주제와 탐구",
  },
  {
    kicker: '4.4', title: "질문 만들기와 순위 매기기", sub: "만약, 어떻게, 왜. 그리고 어느 것에 발견할 것이 가장 많은가",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "질문 묶기와 순위 매기기",
  },
  {
    kicker: '4.5', title: "탐구가 investigation을 이끄는 방식", sub: "질문, 연습, 실험, 수정, 배움",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("미술·디자인을 통한 sustained investigation은 시간에 걸쳐 재료, 과정, 아이디어를 깊이 있게 연구하는, 탐구에 바탕을 둔 학습이다. … 질문은 정보를 찾는 데 쓰는 말이다. 질문은 누가, 무엇을, 언제, 어디서, 왜, 어떻게, 만약, 왜 안 되는가를 묻는 것처럼 간단할 수 있다.", 'CED')}
      ${q("Sustained investigation은 질문 또는 탐구가 이끈다. 조사, 즉 정보를 발견하거나 확인하는 일이 포함된다.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "탐구가 한 바퀴 한 바퀴 이끈다",
  },
  {
    kicker: '4.6', title: "질문은 다듬어진다", sub: "작품마다 질문 하나에 답하고 다음 질문을 던진다",
    body: `
      <p class="lede">탐구는 처음에 세우지만 고정되어 있지 않습니다. investigation이 탐구를 바꿉니다.</p>
      ${q("질문은 sustained investigation 내내 계속 세우고, (그림과 글로) 기록하고, 발전시키고, 평가한다. 조사와 제작은 흔히 더 많은 질문을 낳는다. 조사 중의 배움과 발견은 질문을 다듬는 일로 이어질 수 있다.", 'CED')}
      <p>CED의 포트폴리오 쪽도 같은 이야기를 합니다. 탐구는 ‘is typically formulated at the beginning of portfolio development’이고 ‘further developed by students throughout the sustained investigation’ 되어야 합니다.</p>
      <p>첫머리의 작품 여섯 점(가상)에 대해, 덩어리 면이 열린 비율과 각 작품이 남긴 질문은 다음과 같습니다.</p>
      ${pathTable}
      <p>마지막 열을 위에서 아래로 읽어 보세요. 첫 질문은 대상(덩어리)에 관한 것이고, 마지막은 관계(틀과 빈 공간)에 관한 것입니다. 이 변화가 investigation의 발견이며, 프롬프트 1이 서술하라고 요구하는 것, 곧 탐구를 어떻게 발전시키고 다듬었는지입니다. 그림에서는 작품이 하나씩 올라올 때마다 작품들 위의 질문이 바뀝니다.</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "작품마다 다듬어지는 질문",
  },
  {
    kicker: '4.7', title: "맥락", sub: "언제, 어디서, 어떻게, 왜, 누가",
    body: `
      <p class="lede">조각은 혼자 보이지 않습니다. 어디에 서 있는지, 얼마나 큰지, 누가 누구를 위해 만들었는지가 모두 의미를 바꿉니다.</p>
      ${q("Context is information about when, where, how, why, and by who a work was made and viewed. Context affects how a work is interpreted by its maker and by viewers.", 'CED')}
      <p>그림(가상)에서 같은 아치(붉은색)를 두 번 봅니다. 갤러리 좌대 위에서는 작게 보여 ‘${M.CTX[0].reads[0]}’ 또는 ‘${M.CTX[0].reads[1]}’로 읽힙니다. 야외에서 ${M.CTX[1].scale}배 크기로, ${M.CTX[1].where.replace(/^outdoors in a park, /, '')}, ‘${M.CTX[1].reads[0]}’이(가) 되어 관람자가 그 사이를 걸어 지나갑니다. 형태는 하나도 달라지지 않았고, 맥락(파란색)이 달라졌습니다.</p>
      <ul>
        <li><b>언제</b>와 <b>어디서</b>: 연도, 만든 곳, 전시한 곳.</li>
        <li><b>어떻게</b>: 재료와 과정, 그리고 그것이 만들어 내는 크기와 환경.</li>
        <li><b>왜</b>와 <b>누가</b>: 만든 이의 목적과 누구를 위해 만들었는가.</li>
      </ul>
      <p>3-D 작품에서 맥락은 작품을 둘러싼 공간을 포함합니다. 좌대는 작품을 따로 떼어 바라보게 하고, 바닥이나 땅은 작품을 관람자 사이에 놓습니다.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "하나의 작품, 두 가지 맥락",
  },
  {
    kicker: '4.8', title: "관람자와 해석", sub: "사람들이 작품에 가져오는 것과 그것을 알아내는 방법",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("작품을 만드는 데 쓰인 재료, 과정, 아이디어는 작품을 만드는 작가나 디자이너에게 영향을 주고, 이 요소들은 관람자의 해석에도 영향을 준다. 사람들은 작품에서 지각한 것을 자신의 경험과 연결 짓고, 이것이 해석에 영향을 준다.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("관람자가 재료, 과정, 아이디어에 바탕을 두고 미술·디자인을 어떻게 해석하는지 탐구함으로써, 작가와 디자이너는 자신이 만든 작품을 포함하여 사람들이 작품에 어떻게 반응하는지를 이해할 수 있다.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "관람자가 가져오는 것",
  },
  {
    kicker: '4.9', title: "미술·디자인의 전통", sub: "비교한 다음 따르거나 맞서기",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("미술·디자인의 전통은 전 세계의 다양한 문화가 역사 전반에 걸쳐 확립해 온 것이며, 작가와 디자이너는 그 전통의 맥락 안에서 작품을 만든다.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("작가와 디자이너는 작품을 미술·디자인의 전통과 연관 지을 때 그 전통을 따를지 맞설지 결정할 수 있다. 미술·디자인 전통이 작품에 미친 영향을 기록하면 참고한 것과 영향을 인정함으로써 성실성을 보여 줄 수 있다.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "따르거나 맞서기",
  },
  {
    kicker: '4.10', title: "재료, 과정, 아이디어 고르기", sub: "본래의 속성과 해석된 속성. 하나의 선택이 다음 선택으로 이어진다",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("선택은 즉흥적일 수 있으며 실험과 발견에 열려 있고, 전략적일 수도 있으며 질문, 가설, 목표에 초점을 둔다. 작가와 디자이너는 본래의 속성(관찰할 수 있는 물리적 속성)과 해석된 속성(작가·디자이너와 관람자의 개인적·문화적 관점을 포함한 맥락에 따라 정해지는 속성)을 함께 고려한다.", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("미술과 디자인을 만드는 데 전통적으로 쓰이지 않던 재료, 과정, 아이디어를 탐구하면 생각하고 만드는 가능성을 넓힐 수 있다.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "하나의 선택과 그것이 던지는 질문",
  },
  {
    kicker: '4.11', title: "평가, 비평, 피드백", sub: "구성 요소, 연결, 시각적 근거",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("미술·디자인 작품은 평가 과정을 통해 해석할 수 있다. 평가란 근거를 사용하여 작품을 특정한 기준(예: 작가나 디자이너가 작품을 만든 목표)에 견주어 보는 것이다.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("작품의 재료, 과정, 아이디어 사이의 관계에 대한 평가적 결정은 작가나 디자이너가 내리든 관람자가 내리든 작품 안의 시각적 근거로 뒷받침되어야 한다.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "연결 평가하기",
  },
  {
    kicker: '4.12', title: "탐구와 조사 정리", sub: "시간에 걸친 탐구 중심의 깊이 있는 학습",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "investigation 전체",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "좌대 여섯 개가 한 줄로 서 있다. 작품의 순서가 곧 investigation의 순서다.", facts: () => [['works', `${P.length}`]] },
  works: { text: "가상의 작품 여섯 점. 각각 네모난 열린 부분이 있는 덩어리이며, 열린 부분은 앞의 것보다 넓다.", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["작품의 질문", P[k].q]]; } },
  thread: { text: "탐구: 시간에 걸쳐 탐색과 발견을 이끄는, 의도를 가진 질문의 과정. 모든 작품을 관통한다.", facts: s => [["지금 묻는 중", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "작업대: 경험의 기록을 두고 다시 찾아오는 곳.", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "주변 환경, 상상, 소통, 조사"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "좌대 네 개씩 두 줄. 뒤는 주제, 앞은 탐구.", facts: () => [["줄마다 작품 수", '4']] },
  themerow: { text: `주제: ‘${M.THEME.name}’. 하나의 소재에 대한 작품 네 점으로, 꼭 지켜야 할 순서는 없다. 주제만으로는 탐구가 아니다.`, facts: () => [['works', M.THEME.works.join(', ')], ["A행", "탐구가 밝혀지지 않으면 1점"]] },
  inquiryrow: { text: `탐구: ‘${M.INQ.q}’ 작품마다 받침이 닿는 면을 줄여 답하고 더 기울어진다.`, facts: () => [["닿아 있는 받침", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "질문을 분류하는 곳.", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "발견 가능성이 가장 높다고 평가된 질문. 이것이 investigation을 이끈다.", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "각 기둥은 동료 세 명의 평가를 더한 것으로, 질문의 발견 가능성을 뜻한다.", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["바퀴", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "바퀴를 돌 때마다 변하는 작품. 눈에 보이는 변화는 채점표가 탐구가 이끈다고 보는 방식이다.", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "탐구가 지점에서 지점으로 investigation을 이끈다.", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "지점마다 남는 기록. 기록은 작가의 자원이 된다.", facts: () => [["바퀴마다", `${M.STATIONS.length}`]] },
  context: { text: "맥락: 작품이 언제, 어디서, 어떻게, 왜, 누구에 의해 만들어지고 감상되었는가.", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "변하지 않는 가상의 아치 하나. 놓인 환경과 크기만 다르다.", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "형태를 만드는 일반적인 전통 네 가지. 각각 여러 문화와 시대가 실천해 왔다.", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "가상 학생의 작품. 세 개의 막대 위에 떨어뜨려 놓은 열린 코일이며, 안쪽 공간이 형태의 일부이다.", facts: () => [['built', "고리 하나씩, 덜어 내는 것은 없다"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "스튜디오 탁자에 세 줄로 펼쳐 놓은 재료, 과정, 아이디어.", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "재료 표본. 각각 본래의 속성(관찰할 수 있는 물리적 속성)과 해석된 속성(맥락이 정하는 속성)이 있다.", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "과정: 작품을 만드는 데 쓰는 행동과 결정.", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "아이디어: 작품을 만드는 데 쓰는 개념으로, 시각적으로나 글로 드러난다.", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "재료가 던지는 질문: 어떻게 쓸 수 있는가(과정)? 무엇을 함축하는가(아이디어)?", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "가상의 작품: 판 하나, 수직 부재 하나, 그리고 처음에는 이들에서 떨어져 떠 있는 고리.", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "수직 부재 위에 놓임" : "떨어져 떠 있음"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "구성 요소 사이의 관계. 약한 것을 강하게 하면 작품이 synthesis에 가까워진다.", facts: s => [['pairs', `${M.LINKS}`], ["약한 연결", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "아이디어와 재료"]] },
};

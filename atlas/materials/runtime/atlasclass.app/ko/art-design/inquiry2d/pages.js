// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "판단 기준(2026-27)", "아니라면"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "모든 답이 예", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "기준표의 설명"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "6단원", title: "Sustained Investigation", sub: "탐구, 연습, 실험, 수정",
    body: `
      <p class="lede">AP 2-D Art and Design 포트폴리오에는 필기시험이 없습니다. 점수의 ${M.SI.share}%가 한 부분에서 나옵니다. 스스로 정한 질문을 길잡이로 한 해 동안 만든 작품 ${M.SI.images}장으로 이루어진 <b>Sustained Investigation</b>입니다.</p>
      <p>기준표는 이렇게 정의합니다. sustained investigation은 ${q(`시간에 걸쳐 재료, 과정, 아이디어를 탐구 중심으로 깊이 있게 연구하는 것`)}입니다. CED는 이를 ${q("하나의 길잡이가 되는 탐구로 묶인 작품")}이라고 부릅니다. 연습, 실험, 수정을 거치며, 재료, 과정, 아이디어를 능숙하게 통합하는 모습이 나타나야 합니다.</p>
      <p>그림은 가상의 학생 한 명의 이미지 ${M.SI.images}장을 그녀가 고른 순서대로 벽에 채워 보여 줍니다. 붉은 실은 그녀의 탐구, 즉 모든 이미지를 관통하는 하나의 질문입니다. 각 판화는 붉은 원 위에 반투명한 파란 시트를 겹친 것으로, 그녀가 그 작품을 만든 시각을 나타냅니다. 이미지가 이어지는 동안 층의 수와 순서가 바뀌는데, 그것이 그녀가 탐구한 내용이기 때문입니다.</p>
      <p>이 장은 이 부분을 처음부터 끝까지 따라갑니다. 무엇을 요구하는지, 탐구가 주제와 어떻게 다른지, 가능성을 어떻게 만들고 조사하는지, 기준표가 말하는 연습, 실험, 수정이 무엇인지, 재료, 과정, 아이디어가 어떻게 관련되는지, 기준표의 네 행이 각각 어떻게 채점되는지, 글쓰기와 이미지별 입력란, 출처 표기와 AI 규정, 그리고 한 해의 계획입니다. 나머지 ${M.SW.share}%인 Selected Works는 7장에서 다룹니다.</p>`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "열다섯 장의 이미지, 하나의 탐구",
  },
  {
    kicker: '6.1', title: "이 부분이 요구하는 것", sub: "이미지 15장: 작품, 과정, 세부",
    body: `
      <p class="lede">디지털 이미지 ${M.SI.images}장을 제출합니다. 이미지는 한 장씩이 아니라 하나의 증거 묶음으로 함께 평가됩니다.</p>
      <p>CED는 ${M.SI.images}장의 이미지가 다음을 보여 주도록 요구합니다.</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>이미지는 <b>완성 작품</b>, <b>과정 기록</b>(습작, 실험, 제작 중인 작품), <b>세부</b>일 수 있습니다. 세부 이미지는 연습, 실험, 수정이나 통합의 증거로서 작품의 확대 모습을 보는 것이 중요할 때만 제출해야 합니다. 과정 이미지는 탐구, 생각, 제작에 관한 통찰을 줄 수 있어야 합니다. 채점 지침은 완성 작품과 과정 기록을 같은 기준으로 평가하라고 합니다.</p>
      <p><b>정해진 순서는 없습니다.</b> 탐구가 발전하는 모습이 가장 잘 드러나도록 이미지의 순서를 정하고, 글과 어떻게 이어질지 생각하세요. 그림에서 가상의 학생의 ${M.SI.images}장은 작품 ${M.KIND_N('work')}장, 과정 이미지 ${M.KIND_N('process')}장, 세부 ${M.KIND_N('detail')}장입니다. 표시가 붙은 것은 크기를 해당 없음으로 적은 이미지입니다.</p>
      <p>모든 2차원 형식이 인정됩니다. 그래픽 디자인, 디지털 이미징, 사진, 콜라주, 직물 디자인, 직조, 패션 디자인, 패션 일러스트, 회화, 판화가 가능한 예이며, 영상이나 영화의 정지 이미지와 합성 이미지도 가능합니다. 작품은 수업 시간이나 개인 시간에 만든 것이어도 되고, 한 학년을 넘겨도 됩니다. 이 부분의 작품을 Selected Works에 제출해도 되지만, 꼭 그럴 필요는 없습니다.</p>`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "작품, 과정, 세부 이미지",
  },
  {
    kicker: '6.2', title: "주제가 아니라 탐구", sub: "기준표의 첫 번째 판단 기준",
    body: `
      <p class="lede">기준표의 A행은 하나의 질문으로 시작하고, 많은 포트폴리오가 거기서 멈춥니다. 글로 쓴 증거가 <i>발견과 탐색을 설명하여</i> 탐구를 밝히고 있는가?</p>
      <p>기준표는 덧붙입니다. ${q("A question or a statement that merely identifies a theme or a topic is not an inquiry.")} 용어 정의가 그 차이를 정확하게 보여 줍니다.</p>
      <ul>
        <li><b>탐구</b>: ${q(M.TERMS.inquiry)}.</li>
        <li><b>주제</b>: ${q(M.TERMS.theme)}.</li>
      </ul>
      <p>주제는 작품이 <i>무엇에 관한 것인지</i> 말합니다. 탐구는 만들면서 무엇을 <i>알아낼지</i>, 즉 어떤 재료, 과정, 아이디어를 시험할지, 무엇이 바뀔 수 있는지를 말합니다. 물음표가 있다고 탐구가 되는 것은 아니고(${q(M.STATEMENTS[2].text)}는 주제를 말할 뿐입니다), 탐구가 꼭 질문일 필요도 없습니다. 무엇을 탐색할지 밝히는 서술도 탐구가 될 수 있습니다.</p>
      <p>그림은 가상의 서술 여섯 개를 관문에 통과시킵니다.</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>탐구</b>" : "주제 또는 소재"]))}
      <p>기준은 포부나 길이가 아닙니다. 짧은 탐구도 발견과 탐색을 설명하면 통과합니다. 한 소재에 대한 길고 진심 어린 글은 그래도 통과하지 못합니다.</p>`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "탐구인가, 주제인가?",
  },
  {
    kicker: '6.2', title: "자라나는 질문", sub: "탐구를 세우고 다듬기(기능 1.B, 2.A)",
    body: `
      <p class="lede">탐구는 대개 포트폴리오를 시작할 때 자신의 경험과 생각에서 세우고, 그 뒤 계속 발전시킵니다. 질문은 끊임없이 세우고, 기록하고, 발전시키고, 평가합니다.</p>
      <p>CED가 제시하는 탐구를 찾는 방법은 다음과 같습니다. 경험의 기록을 되돌아보기, 지난 작업과 현재 작업, 지식, 기능, 의도, 목표 생각하기, 재료, 과정, 아이디어에 관해 묻기, <i>만약에</i>, <i>어떻게</i>, <i>왜</i>로 시작하는 열린 질문 쓰기, 비슷한 질문끼리 묶기, 그리고 <b>발견의 가능성</b>에 따라 평가하고 순위 매기기입니다. 서로의 질문이 한 해 동안 작업을 이끌 수 있는지 친구들과 의견을 주고받으세요.</p>
      <p>그다음 만드는 일이 질문에 답하고 질문을 바꿉니다. 그림에서 가상의 학생은 ${M.QUESTS[0].when}에 ${q(M.QUESTS[0].q)}로 시작합니다. 시험해 보니 ${M.QUESTS[0].found}여서, ${M.QUESTS[1].when}에는 ${q(M.QUESTS[1].q)}라고 묻습니다. 합평에서 ${M.QUESTS[1].found}라는 것이 드러나, ${M.QUESTS[2].when}에는 그녀의 질문이 ${q(M.QUESTS[2].q)}가 됩니다.</p>
      <p>버전이 바뀔 때마다 질문은 더 좁아지고 더 시험하기 쉬워지며, 바뀐 이유는 모두 작업이 드러낸 것에서 나왔습니다. 이미지와 글로 기록된 이 흔적이 바로 기준표가 말하는 탐구가 조사를 <b>이끈다</b>는 것입니다: ${q(M.TERMS.guides)}.</p>`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "만들면서 고쳐지는 질문",
  },
  {
    kicker: '6.3', title: "가능성 만들기", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "아홉 가지 가능성, 하나를 추구",
  },
  {
    kicker: '6.3', title: "조사, 전통, 맥락", sub: "재료, 과정, 아이디어 탐구(기능 1.C–1.E)",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "재료 하나, 출처 셋, 질문 둘",
  },
  {
    kicker: '6.4', title: "연습, 실험, 수정", sub: "기준표의 세 단어와 그 정의",
    body: `
      <p class="lede">B행은 연습, 실험, 수정으로 채점되며, 기준표가 각각을 정의합니다. 글을 쓸 때는 기준표의 말을 그대로 쓰세요.</p>
      ${tbl(['term', "기준표 용어", "그림에서"], [["<b>연습</b>", q(M.TERMS.practice), `선 습작을 ${M.PRACTICE_N}번 시도: 선이 안정됨`], ["<b>실험</b>", q(M.TERMS.experimentation), "모티프 하나, 타일마다 변수 하나 변경"], ["<b>수정</b>", q(M.TERMS.revision), "멈추고 평가한 뒤 바꾼 판화"]])}
      <p>CED는 더 자세히 설명합니다. 연습은 배움과 발전을 뒷받침해야 합니다. 실험은 <i>만약에…?</i>처럼 단순한 질문으로 시작할 수 있습니다. 다른 것을 시도하는 일이고, 결과가 뜻밖일 수 있습니다. 수정은 즉흥적일 수도(작업하면서 하는 빠른 변경) 체계적일 수도(멈추고 평가한 뒤 하는 큰 변경) 있으며, 작품의 <b>실제 상태와 바라는 상태</b>를 맞추려는 데서 나오는 경우가 많습니다.</p>
      <p>그림의 실험은 한 번에 변수 하나씩만 바꿉니다: ${M.TRIALS.slice(1).map(t => t.v).join(', ')}. 한 번에 하나씩 바꿔야 결과를 읽을 수 있습니다. 차이가 무엇 때문에 생겼는지 말할 수 있기 때문입니다.</p>
      <p>세 가지 모두 탐구와 관련이 있을 때만 B행에 반영됩니다. 서로 관계없는 실험 열다섯 개는 호기심은 보여 주지만 Sustained Investigation은 아닙니다.</p>`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "연습, 실험, 수정",
  },
  {
    kicker: '6.4', title: "과정 기록", sub: "발전과 작가 자신의 작업임을 보여 주는 증거",
    body: `
      <p class="lede">탐구하는 내내 이미지와 글로 연습, 실험, 수정을 기록합니다. 그 기록에서 이를 가장 잘 보여 주는 이미지를 고릅니다.</p>
      <p>기준표의 용어에 따르면 <b>과정 기록</b>은 ${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>사용한 습작이나 탐색용 재료를 포함할 수 있습니다. 단, 본인이 만들었다는 것과 아이디어, 재료, 과정이 발전한 모습이 분명히 드러나야 합니다.</li>
        <li>과정 이미지는 연습, 실험, 수정이나 통합의 증거, 즉 자신의 탐구, 생각, 제작에 대한 통찰을 보여 주어야 합니다.</li>
        <li>과정을 기록하거나 세부를 보여 주는 이미지는 크기를 N/A로 적습니다. 완성 작품은 높이 × 너비 × 깊이를 인치로 적고, 디지털 또는 가상 작품은 의도한 전시 크기를 적습니다.</li>
        <li>채점 지침은 경고합니다. 과정 기록만으로는 작가 자신의 작업임이 증명되지 않습니다. 채점자는 과정 이미지와 작품 사이의 시각적 관계와 통합을 찾습니다.</li>
      </ul>
      <p>그림은 가상의 작품 하나를 따라갑니다. ${M.STAGES.slice(0, -1).join(', a ')}, 그다음 ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]}인치의 완성 판화, 그리고 층 세 개가 겹치는 곳의 세부입니다. 이미지 전체로는 너무 작아서 보이지 않는 증거입니다.</p>
      <p>만들면서 사진을 찍으세요. CED는 경고합니다. 불분명하거나, 초점이 나가거나, 대비가 부족하거나, 왜곡되었거나, 너무 밝거나 어둡거나, 배경이 산만한 이미지는 성공에 도움이 되지 않습니다.</p>`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "단계, 작품, 세부",
  },
  {
    kicker: '6.5', title: "재료, 과정, 아이디어", sub: "관계없음, 관계있음, 통합됨",
    body: `
      <p class="lede">모든 작품은 세 종류의 구성 요소로 만들어지고, C행은 이들이 어떻게 관련되는지를 묻습니다.</p>
      ${tbl(['component', "기준표 용어"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>용어 정의가 덧붙입니다. ${q(M.AI_NOT_MATERIAL)}</p>
      <p>CED는 세 가지 가능성을 설명합니다. 재료, 과정, 아이디어가 한 작품 안에서 시각적으로 관계가 없거나 끊어져 있을 수 있고, 관련되거나 이어져 있을 수 있고, 혹은 <b>통합</b>될 수 있습니다. 통합이란 ${q(M.TERMS.synthesis)}입니다. 그림은 세 면을 이 상태들 사이로 움직이며, 이 상태들이 C행의 세 점수입니다.</p>
      <p>덜 뻔한 구성 요소에 대해 쓰세요. CED의 예는 바닥에서 주운 종이에 탄 나뭇가지로 그린 나무 그림입니다. ${q("종이에 목탄")}와 ${q('drawing')} 대신, 재료는 ${q("주운 종이 위의 탄 나뭇가지")}, 과정은 ${q("채집, 태우기, 재활용, 관찰 드로잉")}이라고 쓰세요. 두 번째 서술은 재료와 과정이 어떻게 아이디어를 담는지 보여 줍니다.</p>
      <p>통합으로 나아가는 CED의 예는 이렇습니다. 디지털 사진으로 환경에 미치는 인간의 부정적 영향을 탐구하던 학생이 식물 기반 감광 재료로 덧없는 이미지를 만드는 <b>안토타입</b> 과정으로 바꾸면, 재료와 과정 자체가 아이디어가 말하는 바를 말하게 됩니다.</p>`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "하나로 모이는 세 가지 구성 요소",
  },
  {
    kicker: '6.6', title: "A행: 탐구", sub: "탐구에 대한 글로 쓴 증거와 시각적 증거",
    body: `
      <p class="lede">A행은 글쓰기 질문 1에 대한 답을 읽고, 그다음 이미지를 봅니다. 판단 기준은 1점부터 순서대로 적용되고, 첫 번째 "아니요"가 점수를 정합니다.</p>
      ${rule('A')}
      <p>기준 1에는 6.2쪽의 설명이 붙습니다. 주제나 소재를 말할 뿐인 질문이나 서술은 탐구가 아니며, 이미지가 아무리 좋아도 1점입니다. 기준 2는 이미지가 탐구를 탐색하는 모습을 보여 주는지 묻습니다. <b>탐색</b>은 ${q("탐구가 이끄는 실험과 발견의 여정")}입니다. 기준 3은 탐구가 발전을 <b>이끄는지</b>, 즉 목적 있는 실험, 구도 선택, 재료 결정, 개념의 심화로 이어져 눈에 보이는 변화를 낳는지 묻습니다.</p>
      ${desc('A')}
      <p>그림은 가상의 포트폴리오 세 개를 사다리 아래로 내려보냅니다. 탐구가 분명하고 이미지가 이를 탐색하지만 작품이 일찍 변하지 않게 된 포트폴리오는 기준 3에서 멈춥니다. 점수는 2입니다.</p>`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "A행, 판단 하나씩",
  },
  {
    kicker: '6.6', title: "B행: 연습, 실험, 수정", sub: "시각적 증거와 이를 설명하는 글",
    body: `
      <p class="lede">B행은 글쓰기 질문 2에 대한 답을 이미지와 함께 읽습니다. 두 종류의 증거가 모두 필요하며, 최고 점수를 받으려면 각각이 구체적인 역할을 해야 합니다.</p>
      ${rule('B')}
      ${desc('B')}
      <p>단계가 올라가는 점을 보세요. 2점은 연습, 실험, 수정의 시각적 증거와 글로 쓴 증거가 탐구와 <i>관련</i>되어야 합니다. 3점은 이미지가 <i>발전을 보여 주고</i>(${q(M.TERMS.development)}) 글이 탐구가 발전한 <i>방식을 설명</i>해야 합니다. 단계를 나열하는 글("판화를 만들고 또 하나를 만들었다")은 관련됩니다. 각 시험이 보여 준 것과 그 때문에 다음 작품이 어떻게 달라졌는지를 말하는 글은 발전을 설명합니다.</p>
      <p>발전을 눈에 보이게 하는 것은 좋은 과정 이미지입니다. 작품과 그것을 바꾼 시험을 나란히 놓거나, 전과 후를 보여 주세요.</p>`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "B행, 판단 하나씩",
  },
  {
    kicker: '6.6', title: "C행과 D행: 통합과 2차원 기능", sub: "이미지만으로 채점",
    body: `
      <p class="lede">C행과 D행은 시각적 증거로 판단합니다. C행에서 글로 쓴 증거는 채점하지 않지만, 답을 읽는 것이 시각적 관계의 증거를 이해하는 데 도움이 될 수 있습니다.</p>
      <p><b>C행: 재료, 과정, 아이디어.</b></p>
      ${rule('C')}
      <p><b>D행: 2차원 기능.</b> 수준은 이렇게 정의됩니다. 초보적(rudimentary)은 ${M.LEVELS.rudimentary}, 보통(moderate)은 ${M.LEVELS.moderate}, 좋음(good)은 ${M.LEVELS.good}, 뛰어남(advanced)은 ${M.LEVELS.advanced}입니다.</p>
      ${rule('D')}
      <p>D행의 세 번째 기준에 대비해야 합니다. 3점은 한 작품만 돋보이는 것이 아니라 <b>모든 작품에 걸쳐 좋은 수준에서 뛰어난 수준까지의 폭넓은 기능</b>이 필요합니다. 약한 작품들 사이에 뛰어난 작품 하나만 있으면 2점에서 멈춥니다.</p>
      <p>2차원 기능은 요소(${M.ELEMENTS.join(', ')})와 원리(${M.PRINCIPLES.join(', ')})입니다. 채점 지침이 덧붙입니다. ${q("자동으로 만들어진 이미지는 기능의 증거가 아닙니다.")} 평가 기준은 모든 매체에 똑같이 적용됩니다.</p>`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "C행과 D행",
  },
  {
    kicker: '6.6', title: "행들이 합쳐지는 방식", sub: "서로 독립된 행, 가중치, 증거의 우세",
    body: `
      <p class="lede">이미지 ${M.SI.images}장은 네 가지 기준에 따라 함께 평가되며, 각 기준은 1에서 3까지 따로 채점됩니다.</p>
      <p>일반 채점 안내는 이렇습니다. 기준표의 기준, 판단 기준, 그리고 <b>증거의 우세</b>를 사용하여 각 행을 독립적으로 채점합니다. 1점부터 시작하며, 행마다 점수가 다를 수 있습니다. 용어 정의는 우세를 ${q(M.TERMS.preponderance)}라고 설명합니다. 그림의 가상의 행에서는 이미지 ${M.PREP.of}장 중 ${M.PREP.k}장이 그 기준을 보여 줍니다. 절반을 넘습니다. 뛰어난 이미지 하나가 한 행을 이끌지 못하고, 약한 이미지 하나가 한 행을 무너뜨리지도 않습니다.</p>
      <p>이 부분의 점수는 네 행의 상대적 가중치로 계산됩니다.</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', "탐구", `${W.A}%`], ['B', "Practice, experimentation, and revision", `${W.B}%`], ['C', "Materials, processes, and ideas (synthesis)", `${W.C}%`], ['D', "2-D skills", `${W.D}%`]])}
      <p>B행과 C행을 합치면 이 부분의 ${W.B + W.C}%입니다. 그림은 서로 다른 패턴의 가상의 포트폴리오 세 개를 번갈아 보여 줍니다. 행은 정말로 독립적이어서, 한 포트폴리오가 탐구에서 1점, 통합에서 3점을 받을 수도 있습니다.</p>
      <p>각 부분은 최소 ${M.READERS}명의 채점자가 읽습니다. 부분 점수가 1에서 5까지의 AP 점수로 합쳐지는 방식은 7장에 있습니다.</p>`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "가중치가 다른 네 행",
  },
  {
    kicker: '6.7', title: "글쓰기와 입력란", sub: "850자 질문 두 개, 이미지마다 입력란 다섯 개",
    body: `
      <p class="lede">질문 두 개에 답합니다. 각각 공백을 포함해 최대 ${M.SI.prompt}자입니다. 맞춤법, 문법, 문장 부호는 평가하지 않고, 관련성을 평가합니다.</p>
      <p><b>질문 1</b>(A행에서 채점): ${q(M.PROMPTS[0])}</p>
      <p><b>질문 2</b>(B행에서 채점): ${q(M.PROMPTS[1])}</p>
      <p>가장 성공적인 답은 이미지와 분명히 관련되고, 질문에 직접적이고 완전하게 답하며, 연습, 실험, 수정을 거친 탐구 중심의 Sustained Investigation의 증거를 제시합니다.</p>
      <p>이미지마다 다음도 적습니다.</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `공백 포함 ${f.max}자` : "과정 이미지나 세부 이미지는 N/A"]))}
      <p>과정에는 여기서 ${F('proc').max}자가 주어지고, Selected Works에서는 ${M.SW_PROC}자입니다. 각 이미지 뒤에 있는 시험과 변화를 밝힐 여유가 있습니다.</p>
      <p>질문 1에 대한 가상의 답(${M.SAMPLE1_LEN}자)입니다. ${q(M.SAMPLE1)} 이 답은 아이디어에 시험한 과정을 밝히고, 무엇을 발견했는지, 그리고 조사와 AI 채팅이 이미지가 아니라 질문을 어떻게 형성했는지를 말합니다.</p>`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "질문 두 개와 입력란 다섯 개",
  },
  {
    kicker: '6.8', title: "정직성, 출처, AI", sub: "예술적 정직성 서약(Artistic Integrity Agreement)과 2026-27 AI 규정",
    body: `
      <p class="lede">제출하는 모든 작품은 자신이 직접 만든 것이어야 합니다. 제출할 때 다음을 확인합니다. ${q(M.AFFIRM)}</p>
      <p><b>기존 작품.</b> 기존의 사진, 이미지, 어떤 종류의 작품이든 사용하는 제출물은 반드시 다음 둘 다를 해야 합니다.</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>출처는 이미지 출처 표기란에 밝힙니다. <b>자동으로 만들어진 이미지</b>는 ${q(M.TERMS.automated)} 이는 기존 출처 자료로 취급되어 출처를 밝히고 변형해야 하며, 최종 작품의 주된 시각적 구성 요소가 될 수 없습니다.</p>
      <p><b>AI</b>에 관한 2026-27 채점 지침의 내용은 이렇습니다.</p>
      ${tbl(['allowed', "허용되지 않음"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>최종 제출 작품에 생성형 AI 이미지가 있으면 채점자는 이를 증거로 인정하지 않고 학생이 직접 만든 부분만 채점합니다. 기존 작품의 출처를 밝히지 않거나, 최종 작품에 생성형 AI를 쓰거나, 다른 사람의 작품을 자기 것처럼 내놓으면 College Board가 점수를 취소할 수 있습니다. 같은 작품을 AP Art and Design 포트폴리오 둘 이상에 제출할 수 없습니다.</p>`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "AI가 허용되는 곳",
  },
  {
    kicker: '6.9', title: "한 해 계획하기", sub: "처음의 가능성에서 5월 마감까지",
    body: `
      <p class="lede">AP Digital Portfolio는 ${M.OPENS}에 열립니다. 마감은 ${M.DEADLINE}입니다. 그 사이에 한 해의 제작이 있고, 시험과 수정까지 세어 보면 이미지 ${M.SI.images}장은 들리는 것보다 적습니다.</p>
      <p>그림은 가상의 계획 하나를 달마다 펼쳐 보여 줍니다.</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>모든 행에 도움이 되는 습관입니다.</p>
      <ul>
        <li><b>탐구를 일찍 쓰고 계속 고치세요.</b> 버전마다 날짜를 적고 무엇 때문에 바뀌었는지 적어 두세요. 이 기록이 질문 1의 대부분입니다.</li>
        <li><b>모든 단계를 사진으로 찍으세요.</b> 조명을 잘 맞추고 초점을 맞추면 나중에 과정 이미지를 고를 수 있어서, 없어서 아쉬워하는 일이 없습니다.</li>
        <li>실험할 때는 <b>한 번에 하나씩만 바꾸고</b> 각 시험이 보여 준 것을 적어 두세요. 이 기록이 질문 2의 대부분입니다.</li>
        <li><b>하는 동안 기준표를 활용하세요.</b> CED는 한 해 내내 친구들, 선생님과 합평하며 형성 평가로 쓰라고 제안합니다.</li>
        <li><b>마지막 한 달은 선택과 순서 정하기에 남겨 두세요.</b> 발전을 가장 잘 보여 주는 이미지 ${M.SI.images}장을 고르고, 그것을 말해 주는 순서로 놓고, 제한 안에서 글을 쓰세요.</li>
      </ul>`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "한 해, 달마다",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `${row}행, ${M.RULES[row].name}: ${M.RULES[row].steps.length}개의 판단, 1점부터 읽습니다.`;
export const PLATES = {
  thread: { text: "탐구: 이미지마다 이어지며 한 부분 전체를 관통하는 길잡이 질문 하나.", facts: s => [["표시된 이미지", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `점수의 ${M.SI.share}%`]] },
  works: { text: "완성 작품: 각 판화는 그 시각을 나타내는 붉은 원 위에 반투명 시트를 겹친 것입니다(가상의 예).", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "높이 × 너비 × 깊이, 인치"]] },
  process: { text: "과정 이미지: 습작과 시험. 완성 작품과 같은 기준으로 평가합니다.", facts: () => [["과정 이미지", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "세부: 확대한 모습. 이미지 전체로는 보이지 않는 증거가 있을 때만 제출합니다.", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "학생이 질문 1에 쓸 수 있는 가상의 서술을 하나씩 봅니다.", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "A행의 첫 번째 판단: 글로 쓴 증거가 발견과 탐색을 설명하여 탐구를 밝히고 있는가?", facts: () => [["탐구가 아님", "주제나 소재를 말할 뿐인 질문이나 서술"]] },
  inquiryTray: { text: "무엇을 탐색하고 발견할지 설명하는 서술.", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "대상만 말하는 서술: 주제나 소재. A행은 1점을 줍니다.", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "판단을 받는 서술.", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "주제 또는 소재"], ['why', st.why]]; } },
  questions: { text: "하나의 가상의 탐구가 세 가지 버전으로, 각각 만들면서 알게 된 것으로 다듬어졌습니다.", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "버전 사이의 제작: 질문에 답하고 질문을 바꾸는 연습과 실험.", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "스케치북: 경험의 기록이 작가의 자료가 됩니다.", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "썸네일: 같은 부분을 다르게 배열한 빠른 가능성들.", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "추구하기로 한 하나: 크게 그려 습작으로 만듭니다.", facts: () => [['pursued', '1']] },
  material: { text: `고른 재료 하나, ${M.MATERIAL.name}.`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "조사: 정보를 발견하거나 확인하는 일. 간접(작품 연구) 또는 직접(사람과 대화).", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `연습: "${M.TERMS.practice}".`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "선이 안정됨"]] },
  experiment: { text: `실험: "${M.TERMS.experimentation}".`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `수정: "${M.TERMS.revision}".`, facts: () => [["기반", "작품의 실제 상태와 바라는 상태"]] },
  stages: { text: "과정 기록: 작가 자신의 작업임을 보여 주는 데 쓰는 발전의 증거.", facts: () => M.STAGES.slice(0, -1).map(x => [x, "크기 N/A"]) },
  final: { text: "단계들이 이어진 완성 작품(가상의 예).", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "세부 이미지: 층 세 개가 겹치는 곳을 확대한 모습.", facts: () => [['size', 'N/A']] },
  materials: { text: `재료: ${M.MPI[0].def}.`, facts: () => [["재료가 아님", "AI 도구(채점 목적상)"]] },
  processes: { text: `과정: ${M.MPI[1].def}.`, facts: () => [["입력란 제한", `이미지당 ${F('proc').max}자`]] },
  ideas: { text: `아이디어: ${M.MPI[2].def}.`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "통합: 세 가지가 하나의 일관된 결과로 합쳐짐.", facts: () => [["C행", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["모두 예", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "1점에서 3점까지. 첫 번째 \"아니요\"가 그 옆의 점수를 줍니다.", facts: ruleFacts(r) }],
    [`token${r}`, { text: "규칙을 따라 내려가는 가상의 포트폴리오.", facts: ruleFacts(r) }],
  ])),
  weights: { text: "네 행의 부분별 가중치.", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "각 행은 자기 기준으로 1에서 3까지 채점됩니다. 행마다 점수가 다를 수 있습니다.", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "우세: 증거의 절반 넘게.", facts: () => [["보여 줌", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `질문 두 개, 각각 공백 포함 최대 ${M.SI.prompt}자.`, facts: () => [["질문 1", "A행"], ["질문 2", "B행"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "15장의 이미지마다 적는 것.", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "과정이나 세부는 N/A"]) },
  phases: { text: "예술 제작 과정, 조사에서 최종 제출 작품까지.", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "생성형 AI: 초기 단계에는 허용되고, 최종 제출 작품에는 금지됩니다.", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "비생성형 AI는 모든 단계에서 학생이 직접 만든 이미지를 편집하는 데 쓸 수 있습니다.", facts: () => [['allowed', "모든 단계"]] },
  source: { text: "기존 이미지: 출처를 충분히 밝히고, 학생 자신의 연습, 실험, 수정으로 눈에 보이게 변형함.", facts: () => [['field', `이미지 출처 표기, ${F('cite').max}자`]] },
  months: { text: "학년, 8월부터 5월까지.", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "달마다 만든 이미지(가상의 계획).", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "2027년 제출 마감.", facts: () => [['deadline', M.DEADLINE]] },
};

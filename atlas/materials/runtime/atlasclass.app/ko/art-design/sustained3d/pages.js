// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} 아니라면 <b>${g.no}</b>.${i === row.gates.length - 1 ? " 그렇다면 <b>3</b>." : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>칸, 이미지마다</th><th>제한</th><th>이미지 ${M.EX_I + 1}(가상)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max}자</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>크기(높이 × 너비 × 깊이)</td><td>인치</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>이미지(가상)</th><th>종류</th><th>크기</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>행</th><th>기준</th><th>기술</th><th>비중</th><th>점수</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "5장", title: "The Sustained Investigation", sub: "연습, 실험, 수정, 그리고 채점",
    body: `
      <p class="lede">AP 3-D Art and Design 점수의 더 큰 절반은 재료로 해내는 하나의 긴 연구입니다. 스스로 고른 하나의 질문이 이끄는 이미지 ${M.N_IMAGES}장입니다.</p>
      ${q("Sustained investigation은 하나의 안내하는 탐구로 묶인 작업이다. 재료, 과정, 아이디어를 쓴 연습, 실험, 수정이 포함된다.", "CED, Sustained Investigation 섹션")}
      <p>필기시험은 없습니다. 포트폴리오는 두 섹션으로 이루어집니다. <b>Sustained Investigation</b>은 전체 점수의 ${pc(M.SHARE.si)}이고 <b>Selected Works</b>는 ${pc(M.SHARE.sw)}입니다(6장). Sustained Investigation은 ‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’ 을 요구합니다.</p>
      <p>그림에서 가상의 investigation 하나의 이미지 ${M.N_IMAGES}장이 한 장씩 올라가고, 탐구인 붉은 실이 모든 이미지를 꿰고 있습니다. 일부는 완성작이고, 일부는 과정 기록(파란 카드: 시험, 스케치)이며, 둘은 클로즈업 세부입니다.</p>
      <p>이 장은 이미지마다 무엇을 제출하고 무엇을 쓰는지, <b>연습</b>, <b>실험</b>, <b>수정</b>이 무엇을 뜻하는지, 이미지를 어떻게 배열하는지, 두 개의 서술 프롬프트, 채점표의 네 행과 판정 규칙, 저작과 AI에 관한 규칙을 다룹니다.</p>
      <p>작업은 학교 한 학년보다 오래 걸릴 수 있습니다. CED는 포트폴리오 작품이 ‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’ 라고 말합니다.</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "열다섯 장의 이미지, 하나의 탐구",
  },
  {
    kicker: "SI", title: "이미지마다 무엇을 제출하고 무엇을 쓰는가", sub: "이미지 15장. 재료, 과정, 디지털 도구, 크기, 출처 표기",
    body: `
      <p class="lede">AP 3-D Art and Design Sustained Investigation에서 학생은 다음을 보여 주는 디지털 이미지 ${M.N_IMAGES}장을 제출해야 합니다.</p>
      <ul>
        <li>연습, 실험, 수정을 통한 sustained investigation</li>
        <li>재료, 과정, 아이디어에 대한 sustained investigation</li>
        <li>재료, 과정, 아이디어의 synthesis</li>
        <li>3-D 기술</li>
      </ul>
      <p><b>이미지마다</b> 칸 다섯 개를 채웁니다. 글자 수 제한에는 공백이 포함됩니다. 그림은 가상 investigation의 이미지 ${M.EX_I + 1}에 대해 칸을 채우고, 붉은 막대 세 개로 작품을 잽니다.</p>
      ${fieldTable}
      <p>Processes에 가장 넉넉한 공간을 줍니다. 여기서는 ${M.FIELDS[1][1]}자이고, Selected Works에서는 ${M.SW_PROCESSES}자입니다. 무엇을 어떤 순서로 했는지, 도움이 될 때는 숫자(단위 몇 개, 몇 도)를 넣어 쓰세요.</p>
      ${q("과정을 기록하거나 세부를 보여 주는 이미지에서는 크기에 “N/A”를 입력해야 한다 … 디지털 및 가상 작품에서는 의도한 시각적 전시의 크기를 입력해야 한다.", "CED, AP 3-D Art and Design Portfolio Exam")}
      <p>기존 자료를 사용했다면 해당하는 서술 칸에서 출처를 밝히고 인용해야 합니다. CED는 또한 ‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’ 이라고 요구합니다.</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "이미지마다 칸 다섯 개",
  },
  {
    kicker: '5.2', title: "연습", sub: "같은 재료, 과정, 아이디어를 되풀이해서",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("연습은 일정 기간에 걸쳐 재료, 과정, 아이디어를 반복해서 쓰는 것이다. 연습은 배움과 발전을 뒷받침해야 한다.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "같은 그릇, 다섯 번",
  },
  {
    kicker: '5.3', title: "실험", sub: "만약 …?",
    body: `
      <p class="lede">연습은 반복하고, 실험은 무슨 일이 일어나는지 알아내려고 무언가를 바꿉니다.</p>
      ${q("실험은 재료, 과정, 아이디어를 시험하는 것이다. 실험은 <i>만약 …?</i>처럼 단순한 질문으로 시작할 수 있다. 실험은 다른 것을 시도하는 일이다. 결과는 놀라울 수 있고, 구성 요소를 생각하고 쓰는 새로운 방식에 불을 붙일 수 있다.", 'CED')}
      <p>그림에서 단순한 쌓은 형태를 세 가지 방법으로 시험하고, 파란 복사본인 대조군은 그대로 둡니다.</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? " 층이 벌어져 형태가 떠 있는 면들의 모음이 된다." : t.key === 'void' ? " 마개가 미끄러져 빠지며 덩어리를 관통해 비점유 공간이 열린다." : ` 층이 조금씩 더 돌아가 맨 위에서는 ${t.deg}°에 이르고, 덩어리는 비틀림이 된다.`}</li>`).join('')}</ul>
      <p>가능하면 한 번에 하나만 바꾸어 무엇이 결과를 낳았는지 알 수 있게 하고, 시험이 실패해도 보관하세요. 새로운 방향으로 이어진 실패한 시험은 강력한 시각적 근거입니다. 3-D 작업에서 실험은 재료(같은 형태를 점토, 철사, 카드로), 과정(쌓는 대신 깎기), 아이디어(같은 형태를 인체 스케일로)를 시험합니다.</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "만약 …?",
  },
  {
    kicker: '5.4', title: "수정", sub: "실제 상태와 원하는 상태를 하나로 모으기",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("연습과 실험에는 작품과 아이디어를 고치거나, 분명히 하거나, 다시 상상하는 수정이 자주 포함된다. 수정은 즉흥적일 수 있으니, 작업 과정에서 하는 빠른 변화이다. 수정은 계획적일 수 있으니, 작품을 멈추고 평가한 뒤 하는 복잡하고 상당한 변화이다. 수정은 흔히 작품의 실제 상태와 원하는 상태를 하나로 모으는 일에 바탕을 둔다. 재료, 과정, 아이디어의 관계를 고려하는 것도 포함할 수 있다.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "실제 상태, 그다음 원하는 상태",
  },
  {
    kicker: '5.5', title: "15장의 이미지에 걸쳐 investigation이 발전하는 방식", sub: "순서, 과정 기록, 세부",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("정해진 순서는 없다. 이미지는 재료, 과정, 아이디어를 쓴 연습, 실험, 수정을 통한 sustained investigation을 가장 잘 보여 주도록 배열해야 한다.", "CED, Sustained Investigation 섹션에 관한 추가 정보")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "순서대로 본 investigation",
  },
  {
    kicker: '5.6', title: "서술 프롬프트 1: 탐구", sub: `공백 포함 ${M.PROMPT_MAX}자`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED, 서술 프롬프트 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "예시 investigation(가상)")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "프롬프트 1, 제한에 맞게 줄임",
  },
  {
    kicker: '5.7', title: "서술 프롬프트 2: 어떻게 발전했는가", sub: `공백 포함 ${M.PROMPT_MAX}자`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED, 서술 프롬프트 2")}
      <p>The CED gives a plan for it:</p>
      ${q("무엇을 했는지, 어떻게 했는지(질문과 관련된 연습, 실험, 수정), 왜 했는지(미술·디자인을 통해 sustained investigation을 수행하기 위해)를 쓰는 것을 생각해 보세요", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "프롬프트 2, 제한에 맞게 줄임",
  },
  {
    kicker: "SI", title: "A행: 탐구", sub: `섹션의 ${pc(A.weight)}. 서술 근거와 시각적 근거`,
    body: `
      <p class="lede">A행은 진짜 탐구가 있는지, 그리고 그것이 작품에 드러나는지를 묻습니다.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>서술 근거가 탐구를 밝히지 않는다.</td><td>서술 근거가 탐구를 밝히고 AND 시각적 근거가 탐구의 탐색을 보여 준다.</td><td>서술 근거가 탐구를 밝히고, AND 시각적 근거가 탐구를 보여 주고, AND 탐구가 sustained investigation의 발전을 이끈다.</td></tr></table>
      <p>판정 규칙은 프롬프트 1 뒤에 순서대로 읽습니다.</p>
      ${rules(A)}
      ${q("A question or a statement that merely identifies a theme or a topic is not an inquiry.", "CED, A행 판정 규칙")}
      <p>그림에서 채점표의 각 행은 판정 규칙마다 관문 하나씩 있는 길입니다. 가상 포트폴리오(붉은색)가 길을 걷다가 첫 번째 ‘아니오’에서 관문에 막대가 내려와 그 규칙의 점수를 받습니다. 포트폴리오 세 개가 차례로 달려 1점, 2점, 3점에서 끝납니다.</p>
      <p>‘Guides’에는 고유한 정의가 있습니다. ‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’. 이미지 전체에 걸친 눈에 보이는 변화가 2점을 3점으로 옮깁니다.</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "A행: 관문",
  },
  {
    kicker: "SI", title: "B행: Practice, Experimentation, and Revision", sub: `섹션의 ${pc(B.weight)}. 서술 근거와 시각적 근거`,
    body: `
      <p class="lede">B행은 발전 자체를 채점합니다. 이미지, 그다음 프롬프트 2입니다.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>연습, 실험, 수정의 시각적 근거가 sustained investigation과 관련되지 않는다.</td><td>연습, 실험, 수정의 시각적 및 서술 근거가 sustained investigation과 관련된다.</td><td>연습, 실험, 수정의 시각적 근거가 sustained investigation의 발전을 보여 준다. AND 서술 근거가 sustained investigation이 연습, 실험, 수정을 통해 어떻게 발전했는지 서술한다.</td></tr></table>
      <p>판정 규칙은 다음과 같습니다.</p>
      ${rules(B)}
      <p>시각적 근거와 서술 근거 모두 두 번씩 확인된다는 점에 주목하세요. investigation과 관련 없는 글은 이미지가 강해도 행을 1점에 묶어 두고, 3점은 발전을 보여 주는 이미지와 그것을 서술하는 글이 모두 필요합니다.</p>
      <p>발전은 ‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’입니다. 변하지 않는 좋은 작품 열다섯 점은 그것을 보여 주지 못합니다.</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "B행: 관문",
  },
  {
    kicker: "SI", title: "C행과 D행: synthesis와 3-D 기술", sub: `섹션의 ${pc(C.weight)}와 ${pc(D.weight)}. 시각적 근거`,
    body: `
      <p class="lede">마지막 두 행은 이미지에서 읽습니다.</p>
      <p><b>C행: Materials, Processes, and Ideas.</b> 1점: ‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2점: ‘Visual relationships among materials, processes, and ideas are evident.’ 3점: ‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q("이 행에서는 서술 근거를 채점하지 않지만, 학생의 응답을 읽으면 시각적 관계의 근거를 파악하는 데 도움이 될 수 있다.", "CED, C행 판정 규칙")}
      <p><b>Synthesis</b>는 ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ 예에서 접는 과정, 종이, 무게 없음이라는 아이디어가 모두 같은 방향을 가리킵니다.</p>
      <p><b>D행: 3-D Skills.</b> 1점: ‘Visual evidence of rudimentary and moderate’ 기술, 2점: ‘moderate and good’, 3점: ‘good and advanced’. 채점표의 용어로는 rudimentary가 ‘emerging or undeveloped’, moderate가 ‘adequate’, good이 ‘proficient’, advanced가 ‘highly developed’입니다.</p>
      ${rules(D)}
      <p>3-D 기술은 ‘the application of three-dimensional elements and principles’, 곧 1장과 2장의 목록입니다. 그림에서 C행과 D행은 각자의 포트폴리오를 각자의 관문으로 달리게 합니다.</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "C행과 D행",
  },
  {
    kicker: "SI", title: "네 행을 함께", sub: "각각 1~3점으로 따로 채점한 다음 가중치를 적용",
    body: `
      <p class="lede">채점자는 각 행을 따로 채점합니다. 네 점수가 같을 필요는 없습니다.</p>
      ${q("채점표를 적용할 때는 채점 기준, 판정 규칙, 근거의 우세함을 바탕으로 각 행을 독립적으로 채점한다.", "CED, Sustained Investigation 채점표, 일반 채점 지침")}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>행마다 비중이 같지 않습니다. ‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’.</p>
      ${rowTable}
      <p>B행과 C행이 합쳐서 ${pc(B.weight + C.weight)}를 차지합니다. 발전과 synthesis가 탐구 진술이나 기술 하나보다 더 중요합니다. 그림에서는 네 길이 한꺼번에 달리며, 같은 포트폴리오가 행마다 다른 점수에 이를 수 있습니다.</p>
      <p>College Board는 행 점수와 Selected Works 점수가 1~5의 최종 AP 점수로 어떻게 바뀌는지 공개하지 않으므로, 여기서는 환산하지 않습니다.</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "네 행, 네 점수",
  },
  {
    kicker: "SI", title: "저작과 AI 정책", sub: "허용되는 것, 허용되지 않는 것, 출처를 밝혀야 하는 것",
    body: `
      <p class="lede">2026년 가을부터 채점표는 AI가 나올 수 있는 곳과 나올 수 없는 곳을 분명히 정합니다.</p>
      <p><b>허용</b></p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>허용되지 않음</b></p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>편집 소프트웨어에 내장된 생성형 AI 기능도 최종 제출 작품에서는 금지됩니다. 새 내용을 생성하거나 삽입하는 기능은 모두 생성형으로 봅니다.</li>
      </ul>
      <p>그림에서 생성형 도구(파란색)는 초기 단계마다 들르지만 학생만의 것인 최종 작품(붉은색) 앞에서 멈춥니다.</p>
      <p><b>출처를 밝히고 서술하세요.</b> ‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ 두 프롬프트 모두 AI를 어떻게 썼는지 묻습니다. ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ 최종 작품에 생성형 AI 이미지가 있으면 채점자는 ‘do not credit it as evidence and score only the student-authored portions of the images’이며, ‘Process documentation alone does not establish authorship of the images’.</p>
      <p>제출할 때 이렇게 확인합니다.</p>
      ${q("I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.", "CED, AP Art and Design Student Artistic Integrity Agreement")}
      <p>같은 작품을 AP Art and Design Portfolio Exam 두 개 이상에 제출할 수 없으며, 최종 제출 작품에 생성형 AI 도구를 쓰는 것은 College Board가 점수를 취소할 수 있는 위반 사항 중 하나입니다.</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "과정에는 AI, 작품에는 안 됨",
  },
  {
    kicker: "SI", title: "한 쪽으로 보는 Sustained Investigation", sub: "만들고, 쓰고, 확인할 것",
    body: `
      <p class="lede">이미지 ${M.N_IMAGES}장, ${M.PROMPT_MAX}자짜리 프롬프트 두 개, 행 네 개. 포트폴리오의 ${pc(M.SHARE.si)}.</p>
      <ul>
        <li><b>탐구</b>: 재료, 과정, 아이디어에 관한 질문으로, 만들어 봐야만 답할 수 있는 것이며 주제가 아닙니다. 보통 처음에 세우고 내내 다듬습니다.</li>
        <li><b>연습</b>(반복), <b>실험</b>(만약 …?), <b>수정</b>(즉흥적 또는 계획적, 실제에서 원하는 상태로): 셋 모두 눈에 보이게 하세요.</li>
        <li><b>이미지</b>: 작품과 과정 기록을 발전이 가장 잘 드러나는 순서로. 세부는 클로즈업이 근거가 될 때만.</li>
        <li><b>이미지마다</b>: materials ${M.FIELDS[0][1]}자, processes ${M.FIELDS[1][1]}자, digital tools ${M.FIELDS[2][1]}자, citation ${M.FIELDS[3][1]}자. 크기는 인치로 높이 × 너비 × 깊이이고, 과정·세부 이미지는 N/A.</li>
        <li><b>프롬프트 1</b>은 탐구를 밝히고(A행), <b>프롬프트 2</b>는 발전을 서술합니다(B행).</li>
        <li><b>채점표</b>: A ${pc(A.weight)}, B ${pc(B.weight)}, C ${pc(C.weight)}, D ${pc(D.weight)}. 각 행 1~3점이며 1점부터 독립적으로 채점합니다.</li>
        <li><b>저작</b>: 최종 작품에 생성형 AI는 쓰지 않고, 기존 자료는 AI 이미지까지 모두 출처를 밝히고 눈에 보이게 변형합니다.</li>
      </ul>
      <p>작품은 매년 8월에 열리는 AP Digital Portfolio로 업로드합니다. 작품마다 좋은 조명, 초점, 민무늬 배경에서 촬영하세요. CED는 ‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’ 라고 경고합니다. 2027년 마감은 ${M.DEADLINE}입니다.</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "investigation 전체",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `${row.key}행, ${row.name}: 판정 규칙마다 관문 하나. 첫 번째 ‘아니오’에서 포트폴리오는 그 규칙의 점수를 받고, 모든 관문을 지나면 3점.`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["이 포트폴리오", t.drop > 0.9 ? `${t.sc}` : "규칙을 따라 걷는 중"]]; } });
export const PLATES = {
  wall: { text: "Sustained Investigation 섹션: 디지털 이미지 15장, 함께 읽힌다.", facts: () => [['images', `${M.N_IMAGES}`], ["포트폴리오에서의 비중", pc(M.SHARE.si)], ['prompts', `2개, 각각 ${M.PROMPT_MAX}자`]] },
  images: { text: "가상 investigation의 이미지: 작품, 과정 기록(파란 카드), 세부(먹색 확대).", facts: s => [["지금까지 올라간 것", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "탐구: investigation을 하나로 묶는 안내하는 질문 하나로, 여기서는 모든 이미지를 꿰는 실로 그렸다.", facts: () => [["탐구(가상)", M.INQUIRY]] },
  work: { text: `예시의 이미지 ${M.EX_I + 1}: ${EX.what}.`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "크기: 인치로 높이 × 너비 × 깊이. 과정·세부 이미지는 “N/A”, 디지털·가상 작품은 의도한 전시의 크기.", facts: () => [["높이 × 너비 × 깊이", M.sizeStr(EX)]] },
  card: { text: "이미지마다 서술 칸과 그 제한(공백 포함 글자 수).", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "같은 코일 그릇의 앞선 시도들: 연습의 기록.", facts: () => [["흔들림, 처음부터 마지막까지", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "대조군: 형태가 그대로라서 각 시험을 출발점과 견줄 수 있다.", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "원하는 상태: 작품이 되고자 하는 모습. 수정은 실제 상태와 원하는 상태를 하나로 모은다.", facts: () => [["빠른 변화", `매번 차이의 ${pc(M.QUICK)}를 메움`]] },
  floor: { text: "제출하는 이미지 순서대로 펼친 예시 investigation. 정해진 순서는 없다.", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "작품: 기둥이 자라고, 비틀리고, 기울고, 균형을 되찾고, 마침내 철사 한 줄에 매달린다.", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "과정 기록: 작품이 어떻게 발전했고 누가 만들었는지 보여 주는 시험, 스케치, 습작.", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "세부: 클로즈업으로, 가까이 본 모습 자체가 근거일 때만 쓴다.", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "순서를 따라 걷는 중에 지금 보이는 이미지.", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "서술 프롬프트 1: 탐구와 그것을 어떻게 발전시키고 다듬었는지 밝힌다. 블록 하나 = 50자.", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["초안 → 최종", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "서술 프롬프트 2: investigation이 연습, 실험, 수정을 통해 어떻게 발전했는지.", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["초안 → 최종", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "프롬프트마다의 제한(공백 포함). 이를 넘는 먹색 블록은 들어가지 못한다.", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "Sustained Investigation 채점표: 행 네 개를 각각 1~3점으로 독립 채점하고, 가중치를 적용해 섹션 점수를 낸다.", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "초기 단계: 생성형 AI를 쓸 수 있는 곳(출처를 밝히고 서술해야 한다).", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "최종 제출 작품: 학생이 만든 것. 편집 도구 안의 기능으로도 생성형 AI가 만들 수 없다.", facts: () => [['attestation', "모든 작품을 내가 만들었음"]] },
  barrier: { text: "규칙: 최종 제출 작품을 만드는 데 생성형 AI 도구를 쓰는 것은 금지된다.", facts: () => [["발견되면", "인정되지 않음. 학생이 만든 부분만 채점"]] },
  genai: { text: "초기 단계를 차례로 들르는 생성형 AI 도구.", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}: 허용` : "최종 작품: 허용되지 않음"]]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>작품마다</th><th>제한</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>다섯 칸 전체</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>칸</th><th>가상의 기록</th><th>사용한 글자 수</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. 기술</th><th>C. 재료, 과정, 아이디어</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "6단원", title: "Selected Works와 작품 제시", sub: "두 가지 시점, 종합, 글로 쓴 근거",
    body: `
      <p class="lede">Selected Works 섹션은 AP 3-D Art and Design 포트폴리오 점수의 ${M.pc(M.SW.weight)}를 차지합니다. 완성작 ${M.SW.works}점을 각각 시점 ${M.SW.views}개에서 찍어 이미지는 모두 ${M.IMAGES}장입니다.</p>
      ${q("AP Art and Design Portfolio Exams의 이 섹션은 학생이 최소한의 제약 속에서 최종 미술·디자인 작품을 만들어 제시할 기회를 준다. 각 작품은 재료, 과정, 아이디어의 능숙한 synthesis를 보여 줄 것으로 기대된다.", `${CED}, Selected Works 섹션`)}
      <p>Sustained Investigation(${M.pc(M.SI.weight)}, 이미지 ${M.SI.images}장, 5장)은 하나의 탐구에서 자라난 작품군을 보여 주는 반면, Selected Works는 가장 잘 만든 완성작을 보여 줍니다. 그림에서 카메라가 가상의 작품 다섯 점을 차례로 두 시점에서 찍고, 보드가 이미지 ${M.IMAGES}장으로 채워집니다. 시점 1(붉은색)은 위, 시점 2(파란색)는 아래입니다.</p>
      <p>작품마다 짧은 칸 다섯 개도 씁니다. 시각적으로 드러난 아이디어, 재료, 과정, 디지털 도구, 이미지 출처입니다. 다섯 작품은 하나의 채점표로 1점에서 5점까지 종합적으로 함께 채점됩니다.</p>
      <p>이 장은 작업하는 순서대로 진행합니다. 다섯 점 고르기, 작품마다 두 시점 찍기, 잘 촬영하기, 칸 쓰기, synthesis의 뜻, 채점표와 판정 규칙의 작동 방식, 예술적 성실성, 제출입니다.</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "작품 다섯 점, 점마다 두 시점",
  },
  {
    kicker: "SW", title: "다섯 점 고르기", sub: "관련됨, 관계없음, 또는 둘 다",
    body: `
      <p class="lede">synthesis와 3-D 기술을 가장 잘 보여 주는 작품 다섯 점을 고르세요. 서로 어울릴 필요는 없습니다.</p>
      ${q("학생은 재료, 과정, 아이디어의 능숙한 synthesis를 가장 잘 보여 주는 작품을 신중하게 골라야 한다. 제출물은 서로 관련된 작품 묶음일 수도, 관련 없는 작품들일 수도, 관련된 작품과 관련 없는 작품이 섞인 것일 수도 있다. 이 작품들은 Sustained Investigation 섹션에도 제출할 수 있지만 반드시 그래야 하는 것은 아니다.", `${CED}, Selected Works 섹션`)}
      <p>그림은 세 경우를 모두 순환합니다. 하나의 비틀린 형태를 변주한 다섯 점(붉은색), 공통점이 없는 다섯 점, 그리고 같은 가족 세 점과 다른 두 점입니다. 파란 표시는 Sustained Investigation에도 쓴 작품으로, 허용되지만 필수는 아닙니다.</p>
      <ul>
        <li><b>어떤 매체든 됩니다.</b> ‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ CED는 구상 또는 비구상 조각, 건축 모형, 금속 작업, 도예, 유리 작업, 설치, 퍼포먼스, 아상블라주, 3-D 섬유 미술을 가능한 예로 듭니다. 영상이나 영화의 정지 이미지도 인정됩니다.</li>
        <li><b>3-D 기술이 먼저입니다.</b> 3-D 포트폴리오에는 관련된 드로잉(조각의 구상 드로잉, 평면도)이 들어갈 수 있지만, 이 섹션에 대해 CED는 포트폴리오가 ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’ 라고 말합니다.</li>
        <li><b>채점표를 보고 고르세요.</b> 약한 작품 하나가 종합 점수를 끌어내립니다. 가장 좋아하는 다섯 점이나 가장 오래 작업한 다섯 점이 아니라, 재료, 과정, 아이디어가 가장 분명하게 어우러지고 제작이 가장 능숙한 다섯 점을 고르세요.</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "관련됨, 관계없음, 또는 둘 다",
  },
  {
    kicker: "SW", title: "작품마다 두 시점", sub: "사진 한 장으로는 환조 형태를 다 보여 줄 수 없는 이유",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "시점 2가 작품 둘레를 돈다",
  },
  {
    kicker: '6.3', title: "3-D 작품 촬영하기", sub: "조명, 초점, 선명도, 민무늬 배경",
    body: `
      <p class="lede">평가자는 사진만 봅니다. 그러니 점수에 관한 한 사진이 곧 작품입니다.</p>
      ${q("When digitally photographing works of art and design and process documentation for the portfolio, it is important to check lighting, focus, and overall clarity of each image to ensure legibility.", CED)}
      ${q("불분명하거나, 초점이 맞지 않거나, 대비와 세부가 부족하거나, 왜곡되었거나, 너무 밝거나 어둡거나, 불완전하거나, 모호하거나, 시선을 어지럽히는 배경이 들어 있는 이미지는 AP Art and Design Portfolio Exams에서의 성공을 뒷받침하지 못한다.", `${CED}, Photographing Artwork`)}
      <p>그림은 단계를 순서대로 보여 줍니다. 작품 뒤의 어수선한 것(회색)이 사라지고 하나의 민무늬 표면이 됩니다. 프레임(붉은색)이 좁혀져 작품이 너비의 ${M.pc(M.PHOTO.work / M.PHOTO.wide)}가 아니라 ${M.pc(M.PHOTO.work / M.PHOTO.tight)}를 채우는데, 작품 전체는 여전히 그 안에 있습니다. 그다음 조명, 초점, 선명도를 확인합니다.</p>
      <ul>
        <li><b>빛</b>은 한쪽에서 부드럽게 비추어 형태가 빛과 그림자로 드러나게 합니다. 정면에서 비추는 납작한 빛은 3-D 작품을 납작해 보이게 합니다.</li>
        <li><b>초점</b>은 작품에 맞추고 형태 전체가 선명해야 합니다. 삼각대와 타이머로 흔들림을 피합니다.</li>
        <li><b>민무늬 배경</b>: 중립적인 한 가지 색의 벽이나 휘어 세운 종이를 쓰고, 사진에는 다른 것이 없게 합니다.</li>
        <li><b>전체가 왜곡 없이</b>: 카메라는 작품과 같은 높이에서, 렌즈가 작품을 늘이지 않을 만큼 멀리 떨어뜨립니다.</li>
      </ul>
      <p>CED는 고해상도 파일로 편집한 다음 제출 규격에 맞는 사본을 저장하고, 이미지를 한 곳 이상에 보관하라고도 권합니다.</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "비우고, 채우고, 확인하기",
  },
  {
    kicker: "SW", title: "글쓰기 입력란", sub: "작품마다 짧은 답 다섯 개, 엄격한 제한",
    body: `
      <p class="lede">다섯 작품마다 시각적으로 드러난 아이디어, 재료와 과정, 그리고 디지털 도구와 이미지 출처를 글로 씁니다. 각 제한은 공백을 포함한 글자 수로 셉니다.</p>
      ${fieldTable}
      <p>작품당 최대 ${M.PER_WORK}자이고, ${M.SW.works}점 전체로는 ${M.ALL_WORKS}자입니다. 여기서 processes는 ${F('processes').max}자이고, Sustained Investigation에서 이미지마다 ${M.SI_PROCESSES}자인 것과 다르다는 점에 주의하세요.</p>
      <p>그림에서 막대는 각각 제한만큼 길고, 붉은 채움은 가상의 접은 판지 조각에 대한 가상의 학생의 기록입니다.</p>
      ${exTable}
      <ul>
        <li><b>점수가 되는 것.</b> ‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>아이디어는 보여야 합니다.</b> 칸 이름이 ‘Idea(s) visually evident’입니다. 작품에서 관람자가 볼 수 있는 아이디어를 쓰고, 작품이 보여 주지 않는 배경 이야기는 쓰지 마세요.</li>
        <li><b>AI는 재료가 아닙니다.</b> 채점표 용어집은 이렇게 말합니다. ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "칸 다섯 개, 제한 다섯 개",
  },
  {
    kicker: '6.5', title: "재료와 과정 쓰기", sub: "관람자가 볼 수 없는 것을 구체적인 낱말로",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("사용한 재료, 과정, 아이디어에 대해 쓸 때는 작품에서 보이는 시각적 근거와 글에 쓰는 낱말 사이에 강한 연결을 만드는 것이 중요하다. 시각적으로 뻔하고 덜 중요한 정보는 피하고, 사용한 구성 요소 중 더 중요하지만 눈에 덜 보이는 면에 초점을 두는 것이 도움이 될 수 있다. 예를 들어 땅에서 주운 종이와 탄 잔가지 조각으로 그린 나무 그림에서 재료와 과정을 밝힐 때, 재료를 “charcoal on paper”, 과정을 “drawing”이라고 쓰는 대신, 작가는 재료를 “burned twig on found paper”, 과정을 “foraging, burning, recycling, and observational drawing”이라고 쓸 수 있다.", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "발견된 종이 위의 탄 잔가지",
  },
  {
    kicker: '6.6', title: "통합", sub: "관계없음, 관계있음, 통합됨",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("작품을 만드는 데 쓴 재료, 과정, 아이디어는 작품 안에서 시각적으로 관련이 없거나 끊어져 있을 수 있다. 관련되거나 연결되어 있을 수도 있고, 종합되어 있을 수도 있다. 미술·디자인 작품의 재료, 과정, 아이디어의 synthesis는 이 구성 요소들이 통합되거나 융합되었다는 시각적 근거로 드러난다.", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "따로, 관련되어, 하나로",
  },
  {
    kicker: "SW", title: "1~5점 채점표", sub: "서술 근거, 3-D 기술, 재료·과정·아이디어",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "계단 다섯 개",
  },
  {
    kicker: "SW", title: "판단 기준", sub: "서술이 점수를 2점으로 막을 때",
    body: `
      <p class="lede">두 가지 규칙은 뛰어난 작품도 글이 붙잡게 할 수 있습니다.</p>
      ${q("서술 근거가 재료, 과정, 아이디어를 밝히지 않으면 포트폴리오는 1점과 2점만 받을 수 있다.", `${CED}, Selected Works 채점표, 판정 규칙 A`)}
      ${q("서술 근거가 작품과 전혀 무관하면 받을 수 있는 최고 점수는 2점이다.", `${CED}, Selected Works 채점표, General Scoring Notes`)}
      <p>그림은 가상 포트폴리오 세 개를 보여 줍니다. 회색 공은 시각적 근거가 맞는 열을 나타내고, 붉은 표시는 포트폴리오가 닿을 수 있는 가장 높은 점수입니다. 규칙이 적용되면 파란 벽이 2와 3 사이에 섭니다.</p>
      <table class="data"><tr><th>가상 포트폴리오</th><th>시각적 근거</th><th>닿을 수 있는 점수</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>규칙은 반대 방향으로도 작용합니다. ‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ 작품마다 이미지와 분명히 관련된 세 가지를 모두 밝히는 것이 포트폴리오에서 가장 값싼 점수 보호입니다.</p>
      <p><b>AI와 저작.</b> ‘Automated imagery is not evidence of skill.’ 채점표는 생성형 AI를 초기에만 허용합니다. ‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’, 그리고 ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ 허용되지 않는 것은 ‘Use of generative AI tools to create final submitted artwork is prohibited’이며, ‘generative AI features embedded in digital editing tools’도 포함됩니다. 최종 작품에 생성형 이미지가 있으면 평가자는 ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "2점 상한",
  },
  {
    kicker: "SW", title: "예술적 성실성", sub: "출처를 밝히고, 변형하고, 한 번만 제출하기",
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’ 출처를 쓰는 것은 허용되지만 베끼는 것은 허용되지 않습니다.</p>
      ${q("기존 자료를 쓸 때는(도구나 시스템이 생성한 이미지 포함) 반드시 출처를 밝히고 학생 자신의 연습, 실험, 수정을 통해 눈에 보이게 변형해야 한다. 최종 제출 작품은 학생의 저작을 반영해야 한다.", `${CED}, Selected Works 섹션`)}
      <p>그림은 이 규칙을 보여 줍니다. 기존 이미지(파란색)의 출처를 밝히고, 새 형태(붉은색)를 그것에서 층층이 쌓아 분명히 다른 3차원 작품이 될 때까지 만듭니다. 기존 자료를 쓰는 작품은 다음을 해야 합니다.</p>
      <ul>
        <li>‘Give full credit to any preexisting work’ (Image Citation 칸, ${F('citation').max}자).</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>작품은 포트폴리오 하나에만.</b> ‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ 작품은 3-D 포트폴리오의 두 섹션에는 모두 나올 수 있지만 2-D나 Drawing 포트폴리오에는 함께 낼 수 없으며, 이듬해에 다시 제출하는 작품은 완전히 다른 작품이어야 합니다.</p>
      <p><b>확인서.</b> 제출할 때 이렇게 확인합니다.</p>
      ${q(M.ATTEST, `${CED}, Artistic Integrity Agreement`)}
      <p>기존 작품의 출처를 밝히지 않거나, 최종 제출 작품에 생성형 AI 도구를 쓰거나, 남의 작품을 자기 것으로 내놓으면 College Board가 점수를 취소할 수 있습니다.</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "출처를 밝히고, 그다음 변형",
  },
  {
    kicker: "SW", title: "제출하기", sub: "AP Digital Portfolio와 마감일",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "이미지 열 장, 업로드",
  },
  {
    kicker: "SW", title: "정리: Selected Works", sub: "한 쪽으로 본 섹션",
    body: `
      <p class="lede">작품 ${M.SW.works}점 × 시점 ${M.SW.views}개 = 이미지 ${M.IMAGES}장, 포트폴리오의 ${M.pc(M.SW.weight)}이며 1점에서 5점까지 함께 채점됩니다.</p>
      <ul>
        <li><b>고르기</b>: synthesis와 3-D 기술을 가장 잘 보여 주는 작품 다섯 점. 관련 있게, 관련 없게, 또는 둘 다. Sustained Investigation에도 들어갈 수 있습니다.</li>
        <li><b>두 시점</b>: 작품마다 전체가 나오게, 서로 다른 정보(깊이, 뒷면, 빈 공간)를 보여 주도록 고릅니다. 대개 사분의 일 바퀴쯤 떨어지게 하며, 세부 컷은 시점이 아닙니다.</li>
        <li><b>촬영</b>: 알아보기 쉽게. 조명, 초점, 전체 선명도, 민무늬 배경, 프레임을 채우는 작품.</li>
        <li><b>쓰기</b>: 작품마다 칸 다섯 개. idea(s) visually evident ${F('ideas').max}자, materials ${F('materials').max}자, processes ${F('processes').max}자, digital tools ${F('tools').max}자, image citation ${F('citation').max}자. 구체적으로 쓰세요. ‘${TP.materials}’가 아니라 ‘${TS.materials}’.</li>
        <li><b>Synthesis</b>: 관련 없음, 관련 있음, 종합됨. 기준 C는 ‘little to none’에서 ‘evident and demonstrate synthesis’까지.</li>
        <li><b>채점표</b>: A 서술 근거, B 3-D 기술, C 재료·과정·아이디어를 근거의 우세함을 기준으로 판단합니다. 재료, 과정, 아이디어를 밝히지 않거나 전혀 무관한 글은 점수를 ${M.CAP}점으로 막습니다.</li>
        <li><b>성실성</b>: 모든 출처를 밝히고 눈에 보이게 변형하며, 최종 작품에 생성형 AI는 쓰지 않고, 작품은 포트폴리오 하나에만 내며, 확인서를 작성합니다.</li>
        <li><b>제출</b>: ${M.SUBMIT.due}, ${M.SUBMIT.time}까지 AP Digital Portfolio로.</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "Selected Works",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "가상의 작품 다섯 점. 쌓은 것, 아치형, 비틀린 것, 뚫린 것, 돌린 것으로 모두 다른 형태이다. Selected Works에서는 서로 관련 있어도, 없어도, 둘 다여도 된다.", facts: () => [['works', `${M.SW.works}`], ["작품마다 시점", `${M.SW.views}`], ["점수에서의 비중", M.pc(M.SW.weight)]] },
  images: { text: "이미지 열 장: 작품마다 카메라가 본 두 시점으로, 시점 1은 위, 시점 2는 아래.", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "카메라는 시점 1을 비스듬한 각도에서 찍은 다음, 작품 둘레로 사분의 일 바퀴 옮겨 시점 2를 찍는다.", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["시점 간 간격", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["전체 이미지", `${M.IMAGES}`]]; } },
  plinths: { text: "자리 다섯 개: Selected Works는 정확히 작품 다섯 점이다.", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "서로 관련된 작품 묶음: 높이와 돌림을 달리한 하나의 비틀린 형태. 관련 있는 작품은 허용되지만 필수는 아니다.", facts: s => [['now', set(s).name], ["같은 가족에서", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "관련 없는 작품들: 각각 자기 형태와 아이디어를 지닌다. 관련 없는 작품만 내는 것도 관련 있는 묶음만큼 유효하다.", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "Sustained Investigation 섹션에도 제출한 작품: 그럴 수도 있지만 반드시 그래야 하는 것은 아니다.", facts: s => [["SI에도 있음", `${set(s).si.length}`]] },
  subject: { text: "자신을 숨기는 가상의 작품: 정면에서는 면만 보이고, 구와 팔은 그 뒤에 있다.", facts: () => [['parts', "앞쪽 면, 구, 팔"]] },
  view1: { text: "시점 1, 정면에 마주 섬: 면만 보이고 그 뒤는 보이지 않는다.", facts: () => [['angle', '0°']] },
  view2: { text: "시점 2, 작품 둘레로 돌아감. 카메라에서 d만큼 돌아선 면은 실제 깊이의 sin d만 보여 준다.", facts: s => [["시점 1에서", deg(v2(s))], ["보이는 옆면", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "세부 컷: 작품 일부의 클로즈업. 작품 전체의 두 번째 시점이 아니다.", facts: () => [['use', "두 시점 중 하나가 아님"]] },
  sweep: { text: "작품 뒤와 아래에 놓인 하나의 고른 민무늬 표면이라 아무것도 작품과 다투지 않는다.", facts: () => [['tone', "중립적인 한 가지 색"]] },
  clutter: { text: "시선을 어지럽히는 배경: CED는 성공을 뒷받침하지 못하는 결점으로 ‘distracting backgrounds’를 꼽는다.", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "사진 안에"]] },
  frame: { text: "사진의 프레임: 작품 전체가 그 안에서 프레임을 채우고, 잘려 나간 곳이 없다.", facts: s => [["작품이 채우는 부분", `너비의 ${M.pc(M.fill(M.U(s, 'photo')))}`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "촬영 중인 작품: 전체가 낮은 좌대 위에 있다.", facts: () => [['check', "조명, 초점, 전체 선명도"]] },
  photocam: { text: "카메라: 작품과 같은 높이에서 정면으로 마주 보아 작품이 왜곡되지 않는다.", facts: () => [['height', "작품의 가운데"]] },
  limits: { text: "작품마다 다섯 칸, 각각 공백을 포함한 글자 수 제한만큼 길다.", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["작품당", `${M.PER_WORK}`]] },
  typed: { text: "가상의 작품 하나에 대한 가상의 학생 한 명의 기록을 칸마다 입력한다.", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "탄 끝을 목탄처럼 쓰는 잔가지. ‘Burned twig’는 ‘charcoal’이 감추는 것을 말해 준다.", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "세 구성 요소가 서 있는 받침.", facts: () => [['components', "재료, 과정, 아이디어"]] },
  components: { text: "재료, 과정, 아이디어: 따로 있으면 관련이 없고, 나란히 서서 닿으면 관련이 있다.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["채점 기준 C", t.c]]; } },
  unified: { text: "종합된 작품: 세 가지가 하나의 결과로 통합되어, 전체가 부분보다 크다.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["점수", t.pts]]; } },
  steps: { text: "Selected Works 채점표의 다섯 점수와 각 기술 수준.", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "이 가상 포트폴리오가 채점표와 판정 규칙에 따라 닿을 수 있는 가장 높은 점수.", facts: s => { const c = kase(s); return [['portfolio', c.name], ["닿을 수 있음", `${M.best(c)}`]]; } },
  evidence: { text: "시각적 근거만으로 포트폴리오가 놓일 자리: 설명이 가장 잘 맞는 열.", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "판정 규칙: 재료, 과정, 아이디어를 밝히지 않거나 작품과 전혀 무관한 글은 점수를 2점으로 막는다.", facts: s => [["지금 적용됨", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "기존 이미지: Image Citation 칸에 출처를 충분히 밝혀야 한다.", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "학생의 작품: 출처를 연습, 실험, 수정을 통해 눈에 보이게 변형하여 만든 새로운 3차원 형태.", facts: s => [["쌓은 층", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "AP Digital Portfolio: 작품을 올리고 제출하는 곳으로, 디지털로만 제출한다.", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "이미지 열 장: 작품 다섯 점의 시점 두 개씩.", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};

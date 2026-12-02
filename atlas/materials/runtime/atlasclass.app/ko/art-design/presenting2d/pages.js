// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "7장", title: "Selected Works와 발표", sub: "통합, 합평, 글쓰기, 점수",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("Artists and designers make choices about how they present their work. Their choices affect viewer interpretation.", "CED, 큰 아이디어 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "작품 다섯 점과 그 글",
  },
  {
    kicker: '7.1', title: "Selected Works가 요구하는 것", sub: "작품 다섯 점: 관련됨, 관계없음, 또는 둘 다",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["채점 기준"], [["Make works that demonstrate 2-D skills"], ["Make works that demonstrate synthesis of materials, processes, and ideas"], ["Identify, in writing, materials, processes, and ideas used"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "관련됨, 관계없음, 또는 둘 다",
  },
  {
    kicker: '7.2', title: "통합", sub: "관계없음, 관계있음, 통합됨",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "구성 요소 셋, 작품 하나",
  },
  {
    kicker: '7.2', title: "재료, 과정, 아이디어", sub: "각 단어의 뜻과 통합을 설명하는 법",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "기준표의 정의", "예를 들면"], [["재료", `“${M.MPI[0].def}”`, "구아슈, 주운 골판지, 청사진 종이, 실, 휴대폰 카메라 센서"], ["과정", `“${M.MPI[1].def}”`, "자르기, 겹치기, 마스킹, 인쇄, 바느질, 스캔, 그리고 개념적인 것: 수집하기, 순서 정하기, 옮기기, 지우기"], ["아이디어", `“${M.MPI[2].def}”`, "함께 나누는 의식으로서의 기다림, 닳아 없어지는 것으로서의 기억, 일종의 초상으로서의 지도"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "재료, 과정, 아이디어",
  },
  {
    kicker: '7.3', title: "Selected Works 기준표", sub: "기준 세 개에 걸친 1에서 5까지의 점수 하나",
    body: `
      <p class="lede">Selected Works는 1에서 5까지의 총체적 점수 하나를 받습니다. 기준 세 개를 함께 읽습니다. A는 글로 쓴 증거, B는 2차원 기능, C는 재료, 과정, 아이디어입니다.</p>
      ${tbl(['', "A. 글로 쓴 증거", "B. 2차원 기능의 시각적 증거", "C. 재료, 과정, 아이디어 사이의 시각적 관계"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>열을 읽어 보세요. <b>A</b>는 2와 3 사이에서 한 번 바뀌어 "may identify"가 "identifies"가 됩니다. <b>B</b>는 단계마다 한 수준씩 올라갑니다: little to no, rudimentary, moderate, good, advanced. <b>C</b>는 1과 2에서 모두 "little to no evidence"이고, 그다음 evident but unclear, evident, 그리고 5에서만 "evident and demonstrate synthesis"입니다.</p>
      <p>일반 채점 안내입니다.</p>
      ${q("When applying the rubric, award scores based on the preponderance of evidence. The response may not meet all criteria. If written evidence is completely unrelated to the works, the maximum possible score is 2.", "2026 Scoring Guidelines, Selected Works")}
      <p><b>우세</b>(preponderance)는 기준표 용어에서 "more than half"로 정의됩니다. 작품 ${n}점은 한 묶음으로 채점되므로, 점수는 가장 좋은 작품이나 가장 나쁜 작품이 아니라 증거 대부분이 있는 곳입니다. 그림에서는 가상의 포트폴리오의 증거가 놓인 타일이 연한 붉은색이고, 아래 표시가 그것이 받는 점수를 보여 줍니다.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "기준 세 개, 수준 다섯 개",
  },
  {
    kicker: '7.3', title: "판단 기준", sub: "글로 쓴 증거의 관문, 기능 수준, 통합",
    body: `
      <p class="lede">기준표의 판단 기준은 기준표를 읽는 방법을 세 단계로 알려 줍니다.</p>
      <p><b>A. 글로 쓴 증거를 검토한다.</b></p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2. If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.", "판단 기준 A")}
      <p>이것은 관문이며, 그림의 파란 벽입니다. 작품이 아무리 훌륭해도 셋 모두를 밝히지 않은 글은 점수를 2로 제한합니다. "completely unrelated to the works"인 글도 2로 제한됩니다.</p>
      <p><b>B. 2차원 기능을 검토하여</b> 성취 수준을 찾는다.</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. 글로 쓴 증거를 읽고, 재료, 과정, 아이디어 사이의 시각적 관계를 평가한다.</b></p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>그림은 가상의 포트폴리오 ${M.CASES.length}개를 보여 줍니다. 같은 좋은 작품(수준 4)을 가진 두 포트폴리오가 ${M.swScore('identifies', 4)}점과 ${M.swScore('missing', 4)}점을 받습니다. 두 번째는 아이디어란을 제목으로만 채웠기 때문입니다. 채점은 학생이 만든 것만 봅니다. "Automated imagery is not evidence of skill," 그리고 최종 작품의 생성형 AI 이미지는 인정되지 않으며 채점자는 학생이 직접 만든 부분만 채점합니다.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "글로 쓴 증거의 관문",
  },
  {
    kicker: '7.4', title: "글쓰기 입력란", sub: "작품마다 입력란 다섯 개와 그 제한",
    body: `
      <p class="lede">작품 ${n}점마다 짧은 입력란 다섯 개를 채웁니다. 각각 "including spaces" 글자 수 제한이 있습니다.</p>
      ${tbl(['field', "Selected Works", "Sustained Investigation"], [["Idea(s) visually evident", `${lim('ideas')}`, '—'], ["사용한 재료", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["사용한 과정", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["디지털 도구", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["이미지 출처 표기", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>Sustained Investigation과 다른 점이 둘 있습니다. Selected Works는 작품마다 <b>idea(s) visually evident</b>를 묻고, 과정 입력란이 더 짧습니다(${M.limit('processes', 'SI')}자가 아니라 ${lim('processes')}자). Sustained Investigation은 작품마다 크기와 각 ${M.SI.prompt}자의 질문 두 개도 묻습니다(6장).</p>
      <p>CED가 채점자가 높이 평가하는 것을 알려 줍니다.</p>
      ${q("The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.", "CED, Selected Works Section")}
      <p>그림에서 각 막대는 입력란이 허용하는 길이만큼 깁니다. 맞춤법은 보지 않지만 관련성은 봅니다. 입력란은 옆의 작품에 관한 자기 질문에 답해야 합니다.</p>`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "입력란 다섯 개와 그 제한",
  },
  {
    kicker: '7.4', title: "강한 증거 쓰기", sub: "구체적이고, 덜 눈에 띄며, 작품에서 보임",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "약한 답과 강한 답",
  },
  {
    kicker: '7.4', title: "출처, 출처 표기, AI", sub: "예술적 정직성: 출처를 밝히고 변형하기",
    body: `
      <p class="lede">제출하는 모든 작품은 학생이 직접 만든 것이어야 합니다. 이미 있던 것을 사용했다면 반드시 출처를 밝히고 자신이 바꿔야 합니다.</p>
      <p>제출할 때 다음을 확인합니다. "I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work." "preexisting photographs, images, or works of any kind"를 사용한 작품은 반드시 다음 둘 다를 해야 합니다.</p>
      <ul>
        <li>"Give full credit to any preexisting work"(<b>이미지 출처 표기</b>란, 최대 ${lim('citation')}자)</li>
        <li>"Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision."</li>
      </ul>
      <p>그림에서는 출처를 밝힌 사진(파란색)이 띠로 잘려 이동하고, 펼쳐지고, 덧그려집니다(붉은색). 변형은 글로 주장하는 데 그치지 않고 작품 자체에서 보입니다.</p>
      <p>2026 채점 지침에 따른 <b>AI</b> 규정입니다.</p>
      ${tbl(['allowed', "허용되지 않음"], [["초기 단계의 생성형 AI: 조사, 아이디어 구상, 연습, 실험, 수정", "최종 제출 작품을 만드는 생성형 AI"], ["자신의 이미지를 편집하는 비생성형 AI, 모든 단계에서", "편집 소프트웨어 안의 생성형 기능, 최종 작품에서: \"Any AI feature that generates or inserts new content … is treated as generative.\""]])}
      <p>기존 이미지에는 "imagery generated by tools or systems"도 포함됩니다. 이것도 출처를 밝히고 눈에 보이게 변형해야 합니다. 출처를 밝히지 않거나 최종 작품에 생성형 AI를 쓰면 점수가 취소될 수 있습니다. 또한 같은 작품을 AP Art and Design 포트폴리오 둘 이상에 제출할 수 없습니다.</p>`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "출처를 밝히고 변형한 자료",
  },
  {
    kicker: '7.5', title: "합평", sub: "묘사, 분석, 해석, 평가",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "보는 네 가지 방법",
  },
  {
    kicker: '7.5', title: "맥락과 작품 보여 주기", sub: "언제, 어디서, 어떻게, 왜, 누구에 의해, 그리고 보는 사람에게 작품 보여 주기",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("Context is information about when, where, how, why, and by who a work was made and viewed. Context affects how a work is interpreted by its maker and by viewers.", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "만들어지고, 감상됨",
  },
  {
    kicker: '7.6', title: "2차원 작품 사진 찍기", sub: "고른 빛, 렌즈와 평행하게, 가장자리에 맞춰 자르기",
    body: `
      <p class="lede">채점자는 여러분의 이미지만 봅니다. 어둡고, 기울고, 어수선한 사진 속 좋은 작품은 사진에 보이는 만큼만 채점됩니다.</p>
      ${q("When digitally photographing works of art and design and process documentation for the portfolio, it is important to check lighting, focus, and overall clarity of each image to ensure legibility.", 'CED')}
      <p>CED는 도움이 되지 않는 경우를 열거합니다. ${M.BAD_IMAGES.slice(0, -1).join(', ')}, 또는 ${M.BAD_IMAGES.at(-1)}인 이미지입니다. 그림은 가상의 ${M.PHOTO.W} × ${M.PHOTO.H}인치 작품으로 흔한 해결책을 차례로 살펴봅니다.</p>
      <ul>
        <li><b>고른 빛.</b> 왼쪽에서 ${M.PHOTO.ANG}°, 중앙에서 ${M.PHOTO.L}인치 떨어진 조명 하나는 먼 가장자리에 가까운 가장자리가 받는 빛의 ${pc(M.ONE_LAMP)}만 남깁니다(역제곱 법칙에 각도를 곱한 값). 오른쪽에 같은 조명을 하나 더 두면 모든 점이 중앙의 약 ${pc(M.TWO_LAMP - 1)} 이내가 됩니다. 직사광선을 피한 창가의 확산된 낮빛도 좋습니다.</li>
        <li><b>렌즈와 평행하게.</b> 작품을 ${M.PHOTO.tilt}° 기울이고 ${M.PHOTO.cam}인치 떨어진 카메라로 찍으면 먼 가장자리가 가까운 가장자리보다 ${pc(1 - M.KEY)} 좁게 나옵니다. 키스톤 왜곡입니다. 카메라를 작품의 중심선 위에 두고 렌즈를 표면과 평행하게 하세요.</li>
        <li><b>가장자리에 맞춰 자르기.</b> 화면을 가득 채운 뒤 벽, 이젤, 손을 잘라 내세요. 산만한 배경이 없어야 합니다.</li>
        <li><b>색이 정확하고 초점이 맞음.</b> 사진을 눈으로 본 작품과 맞추고(화이트 밸런스, 필터 없음) 선명하게 유지하세요. 이미지가 "accurately represent my actual work"임을 확인한다고 서약합니다.</li>
      </ul>
      <p>CED의 파일 조언입니다. 고해상도 파일로 편집한 뒤, AP Digital Portfolio의 규격(apstudents.org/digitalportfolio에 게시)에 맞는 사본을 저장하고, 이미지를 "in more than one location" 보관하세요.</p>`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "빛, 각도, 자르기",
  },
  {
    kicker: '7.7', title: "포트폴리오가 점수가 되는 방식", sub: "가중치가 다른 두 부분, 채점자, 2025년 점수",
    body: `
      <p class="lede">각 부분이 자기 점수를 받고, 둘은 가중치를 두어 합쳐져 1에서 5까지의 AP 점수 하나가 됩니다.</p>
      ${tbl(['part', "해당 부분 안에서의 가중치", "AP 점수에서 차지하는 비율"], [...M.SI_ROWS.map(r => [`Sustained Investigation, ${r.key}행: ${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works(총체적 점수 하나, 1–5)", '—', `${M.SW.weight}%`]])}
      <p>그래서 Selected Works는 Sustained Investigation의 어느 한 행보다 비중이 큽니다. B행이나 C행의 ${M.ofTotal(SIR('B').w)}%에 비해 ${M.SW.weight}%입니다.</p>
      <p><b>채점자.</b> 포트폴리오는 대학 교수와 전문 AP 교사가 채점합니다. 두 부분 모두 "multiple readers independently score student work"하며(각 부분을 최소 ${M.READERS}명이 읽습니다), 점수가 갈리면 "an experienced reading leader adjudicates and assigns a final score." 점수는 "are weighted and converted into a composite AP score on a 1–5 scale." AP 점수는 절대 평가이며 상대 평가가 아닙니다.</p>
      <p><b>2025년 점수</b>, AP 2-D Art and Design(학생 ${M.N2025.toLocaleString('en-US')}명)입니다.</p>
      ${tbl(["AP 점수", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}%가 3점 이상을 받았습니다. 가장 흔한 점수는 3이었습니다.</p>`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "가중치와 2025년 점수",
  },
  {
    kicker: '7.8', title: "다섯 점 고르기", sub: "가장 강한 통합, 가장 강한 기능, 보이는 아이디어",
    body: `
      <p class="lede">완성 작품이 자리보다 많을 가능성이 큽니다. 기준표가 높이 평가하는 것을 가장 잘 보여 주는 ${n}점을 고르세요. 묶음이 함께 채점되기 때문입니다.</p>
      <ul>
        <li><b>통합이 먼저입니다.</b> 수준 5는 "evident and demonstrate synthesis"한 관계를 요구합니다. 재료와 아이디어가 서로 관계없는 아름다운 작품은 더 낮은 수준의 증거입니다.</li>
        <li><b>기능.</b> 좋은 수준에서 뛰어난 수준까지의 2차원 기능, 즉 요소와 원리를 분명하게 다루는 작품을 고르세요.</li>
        <li><b>보이는 아이디어.</b> CED는 "visual evidence of the written idea in all five works"를 원합니다. 아이디어가 어디에 드러나는지 가리킬 수 없다면 다른 작품을 고르거나 글을 다시 쓰세요.</li>
        <li><b>일관성.</b> 점수는 증거의 우세, 즉 절반 넘는 증거를 따릅니다. 강한 작품 넷과 약한 작품 하나라면 증거 대부분이 강하고, 셋과 둘이라면 다수가 작품 하나에 달려 있습니다. 다양성을 위해 작품을 더하기보다 가장 약한 작품을 바꾸세요.</li>
        <li><b>관련되든 아니든</b> 선택은 여러분의 몫이고, 둘 다 허용됩니다. 관련된 묶음은 폭을 보여 줄 수 있고, 관계없는 묶음은 작품 하나하나로 설 수 있어야 합니다.</li>
        <li><b>그다음 글쓰기</b>: 모든 입력란, 작품 ${n}점 모두에서 재료, 과정, 아이디어를 밝히세요. 이것이 없으면 묶음은 2점으로 제한됩니다.</li>
      </ul>
      <p>그림은 가상의 후보 ${M.POOL.length}점을 가려냅니다. 각 후보에는 기능 수준과 통합 수준이 붙어 있고, 둘 다 가장 강하며 아이디어가 보이는 ${n}점이 벽으로 올라갑니다. Selected Works에는 Sustained Investigation의 작품도 포함할 수 있습니다. ${M.DEADLINE} 전에 사진 찍고 글 쓸 시간을 남겨 두세요.</p>`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "후보 열 점, 선택 다섯 점",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `${n}점의 Selected Works: 각각 완성 작품이며 다른 작품들과 함께 한 묶음으로 채점됩니다.`, facts: s => [['now', `작품 ${n}점 중 ${M.cycle(s, 'wall', n).k + 1}번째`], ["부분 가중치", `${M.SW.weight}%`]] },
  motif: { text: "공통된 모티프: 붉은 원이 작품 셋을 관련시킵니다. 나머지 둘은 관계가 없어서, 묶음은 CED가 허용하는 조합이 됩니다.", facts: () => [['allowed', "관련됨, 관계없음, 또는 둘 다"]] },
  cards: { text: "작품 옆의 글로 쓴 증거: 눈에 보이는 아이디어, 재료, 과정, 디지털 도구, 이미지 출처 표기.", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `재료: ${M.MPI[0].def}.`, facts: () => [["글쓰기 입력란", `${lim('materials')} characters`]] },
  proc: { text: `과정: ${M.MPI[1].def}.`, facts: () => [["글쓰기 입력란", `${lim('processes')} characters`]] },
  idea: { text: `아이디어: ${M.MPI[2].def}.`, facts: () => [["글쓰기 입력란", `${lim('ideas')} characters`]] },
  links: { text: "구성 요소 사이의 눈에 보이는 연결: 작품은 관련되어 있지만 각 부분을 떼어 낼 수 있습니다.", facts: () => [["기준표 수준", "3에서 4: 드러남"]] },
  whole: { text: "통합: \"coalescence/integration of materials, processes, and ideas.\" 합쳐진 효과가 부분들보다 큽니다.", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["기준표 수준", '5']] },
  rubric: { text: "기준표: A행(글로 쓴 증거), B행(2차원 기능), C행(재료, 과정, 아이디어), 열은 점수 다섯 개. 붉은색: 증거가 놓인 곳.", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "판단 기준 A: 재료, 과정, 아이디어를 밝히지 않은 글은 1점과 2점만 남기고, 전혀 관계없는 글은 점수를 2로 제한합니다.", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "점수: 글로 쓴 증거의 규칙이 제한하지 않는 한 시각적 증거가 놓인 곳.", facts: s => [["시각적 증거", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "각 입력란의 제한, 공백 포함 글자 수.", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `가상의 작품 하나, ${M.WORK}에 대한 답: 약한 답 묶음, 그다음 강한 답 묶음.`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "기존 사진. 출처를 밝히고 눈에 보이게 변형하면 사용할 수 있습니다.", facts: () => [['must', "출처를 충분히 밝힘"]] },
  transform: { text: "학생의 작업: 출처가 띠로 잘려 이동하고, 펼쳐지고, 덧그려졌습니다. 변화가 작품에서 보입니다.", facts: () => [['must', "단순한 복제를 넘어섬"]] },
  cite: { text: "이미지 출처 표기: 출처가 어디에서 왔는지, 작품 자신의 입력란에서.", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "가상의 학생 작품: 밝은 보드 위의 붉은 원, 회색 막대 셋, 파란 정사각형.", facts: () => [['components', "도형 3개"]] },
  describe: { text: "묘사: 아직 판단하지 말고 거기에 있는 것을 짚어서 나열합니다.", facts: () => [['found', "붉은 원, 회색 막대, 파란 정사각형"]] },
  analyze: { text: "분석: 구성 요소가 어떻게 작용하는가. 대비(붉은색 대 회색)와 균형(정사각형 대 원).", facts: () => [['principles', "대비, 균형, 반복"]] },
  viewers: { text: "해석: 보는 사람은 자기 경험을 통해 작품을 읽습니다. 만든 사람도 보는 사람입니다.", facts: () => [['readings', "3명, 모두 다름"]] },
  criteria: { text: "평가: 시각적 증거를 사용해 작품을 기준과 견줍니다. 포트폴리오에서는 기준표의 것입니다.", facts: () => [['criteria', "통합, 2차원 기능, 아이디어가 드러남"]] },
  context: { text: "맥락: 작품이 언제, 어디서, 어떻게, 왜, 누구에 의해 만들어지고 감상되었는가.", facts: () => M.CONTEXT.map(c => [c, "만들어짐 · 감상됨"]) },
  workP: { text: `벽에 걸린 가상의 ${M.PHOTO.W} × ${M.PHOTO.H}인치 작품. 회색의 정도가 각 부분이 받는 빛의 양을 보여 줍니다.`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["조명 켬", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `${M.PHOTO.ANG}°에 같은 조명 두 개, 양쪽에 하나씩, 중앙에서 ${M.PHOTO.L}인치.`, facts: () => [["조명 하나: 먼 가장자리", `가까운 가장자리의 ${pc(M.ONE_LAMP)}`], ["조명 둘: 가장자리", `중앙의 ${pc(M.TWO_LAMP)}`]] },
  camera: { text: `카메라는 작품의 중심선 위, ${M.PHOTO.cam}인치 떨어져 있고 렌즈는 표면과 평행합니다.`, facts: () => [[`${M.PHOTO.tilt}° 기울어짐`, `먼 가장자리의 너비가 ${pc(M.KEY)}`]] },
  photo: { text: "카메라가 기록하는 것. 마지막에 작품의 가장자리에 맞춰 잘라 둘레의 벽이 없습니다.", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `AP 점수의 가중치: Selected Works ${M.SW.weight}%, Sustained Investigation의 네 행은 ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}.`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `채점자: 각 부분을 최소 ${M.READERS}명이 독립적으로 읽고, 점수가 갈리면 리딩 리더가 조정합니다.`, facts: () => [["부분당 채점자", `최소 ${M.READERS}명`]] },
  dist: { text: `AP 2-D Art and Design, 2025년: 학생 ${M.N2025.toLocaleString('en-US')}명. 붉은색: 3점 이상.`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "탁자에 남은 후보들: 기능이나 통합이 약하거나, 아이디어가 작품에 드러나지 않습니다.", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `고른 ${n}점: 가장 강한 기능과 통합을 함께 갖추고, 각각 아이디어가 보입니다.`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `기능 ${M.POOL[i].skill} · 통합 ${M.POOL[i].mpi}`]) },
};

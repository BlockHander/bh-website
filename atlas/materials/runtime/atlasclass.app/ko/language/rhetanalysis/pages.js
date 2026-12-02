// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "Atlas를 위해 씀") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "Atlas를 위해 쓴 2번 문항 프롬프트")}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "6단원", title: "수사 분석 에세이", sub: "2번 문항: 글쓴이가 하는 일과 그 이유",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "하나의 선택, 그리고 그 쓰임",
  },
  {
    kicker: "Q2 · 프롬프트", title: "과제문", sub: "고정된 문구, 그리고 그 앞의 줄",
    body: `
      <p class="lede">2번 문항의 모든 프롬프트는 같은 말을 씁니다. 해마다 대괄호 안의 부분만 바뀝니다.</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "고정된 프롬프트 문구, AP English Language CED")}
      <p>그 아래에는 해마다 같은 다섯 가지 과제가 나옵니다.</p>
      ${tasks}
      <p>“Read the passage carefully” 앞의 줄은 <b>배경</b>입니다. 지문을 누가, 언제, 누구를 위해, 어떤 계기로 썼는지 한두 문장으로 알려 줍니다. 이를 근거로 다루세요. 지문을 한 낱말도 읽기 전에 수사적 상황을 건네주며, 이를 활용하는 것이 기대됩니다. 이 장의 지문을 위한 프롬프트는 다음과 같습니다.</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "Atlas를 위해 쓴 2번 문항 프롬프트")}
      ${tbl(["배경에서", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>과제 문장의 끝도 꼼꼼히 읽으세요. “To convey his message about the crisis”는 모든 선택을 무엇에 연결해야 하는지 알려 줍니다. CED의 예시처럼 메시지를 직접 밝히는 프롬프트도 있습니다. “to convey her message that perseverance can make a difference.” 그 구절을 되풀이하기만 하는 논지는 프롬프트를 다시 말한 것에 불과합니다. 여러분의 논지는 글쓴이가 거기에 어떻게 이르는지 말해야 합니다.</p>
      <p>${pace}분을 쓰는 한 가지 방법은 다음과 같습니다.</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>그림은 배경 줄을 빨간색으로 밝힙니다. 그 줄의 사실 네 가지가 카드에서 하나씩 떠올라 수사적 상황 판에 자리 잡습니다.</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "근거로 읽는 배경 줄",
  },
  {
    kicker: "Q2 · 수사적 상황", title: "상황을 읽기", sub: "exigence(계기), 청중, 목적, 맥락",
    body: `
      <p class="lede">선택을 찾기 전에, 먼저 지문을 한 번 읽으며 그 상황을 파악하세요. 선택은 상황에 비추어야만 설명할 수 있습니다.</p>
      <p>텍스트의 <b>수사적 상황</b>은 exigence(계기), 목적, 청중, 글쓴이, 맥락, 메시지를 모두 합한 것입니다.</p>
      <ul>
        <li><b>exigence(계기)</b>는 글쓴이가 글을, 그것도 지금 쓰도록 이끈 것입니다.</li>
        <li><b>목적</b>은 글쓴이가 이루고자 하는 바입니다. 텍스트에는 목적이 둘 이상일 수도 있습니다.</li>
        <li><b>청중</b>은 공유하는 믿음과 개인적인 믿음, 가치, 필요, 배경을 지닙니다.</li>
        <li><b>맥락</b>은 시간, 장소, 때와 상황입니다.</li>
      </ul>
      ${tbl(['', "루스벨트, 1933년"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>목적은 프롬프트에서만이 아니라 지문 자체에서 찾으세요. 루스벨트는 자신의 목적을 두 번 밝힙니다. 그는 “convinced that you will again give that support to leadership”(7번째 문장)라고 말하고, “This Nation asks for action, and action now”(문장 ${SENT.length})로 끝맺습니다. 그 사이의 모든 것은 이 요청을 준비하는 것으로 읽을 수 있습니다.</p>
      <p>그다음 이 청중이 무엇을 믿고, 두려워하고, 필요로 하는지 물어보세요. 글쓴이는 그 그림을 염두에 두고 선택합니다. 루스벨트의 청취자들은 저축과 일자리를 잃었고, 은행을 믿지 못했으며, 지도자들이 회복을 약속하는 것을 전에도 들었습니다. 희망을 받아들이기 전에 먼저 정직함이 필요했습니다. 청중에 관한 이 한 문장이 지문의 거의 모든 선택을 설명해 줄 것입니다.</p>
      <p>그림에서는 exigence가 맥락의 땅에서 빨간색으로 솟아오릅니다. 글쓴이가 메시지로 응답하고, 그것이 청중에게 닿으면 그들 위에 목적이 파란색으로 나타납니다.</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "누가, 누구에게, 왜 지금",
  },
  {
    kicker: "Q2 · 선택", title: "기법이 아니라 선택", sub: "글쓴이가 무엇을 하는지, 그리고 왜 하는지 밝히기",
    body: `
      <p class="lede"><b>수사적 선택</b>은 글쓴이가 청중에게 다가가려고 내리는 모든 결정입니다. 무엇을 넣을지, 어떤 순서로, 어떤 낱말로, 어떤 종류의 문장으로 쓸지입니다. 여러분의 에세이는 글쓴이가 무엇을 하는지, 그리고 왜 그렇게 하는지 말합니다.</p>
      <ul>
        <li><b>근거와 예</b>: 사실, 일화, 세부 내용의 열거, 청중이 아는 텍스트에 대한 인유.</li>
        <li><b>비교</b>: 직유, 은유, 유비, 일화. 청중이 공유하고 이해할 때만 효과가 있습니다.</li>
        <li><b>어휘 선택과 문장 구조</b>: 낱말 선택과 문장 구조는 청중이 글쓴이를 어떻게 보는지에 영향을 줍니다.</li>
        <li><b>전개 방법</b>: 서사, 원인과 결과, 비교와 대조, 정의, 묘사.</li>
        <li><b>배열</b>: 무엇이 먼저 나오고, 무엇을 아껴 두며, 지문이 어디서 방향을 바꾸는지.</li>
      </ul>
      <p>흔한 실수는 기법 찾기입니다. “Roosevelt uses anaphora, metaphor and pathos.” 이름표만으로는 아무것도 설명되지 않습니다. 루브릭은 1점짜리 에세이를 “rhetorical choices with little or no explanation”을 언급하는 글로 설명합니다. 기법의 이름을 안다면 쓰되, 문장은 글쓴이가 하는 일을 말해 주는 동사 위에 세우세요.</p>
      ${tbl(['sentence', 'Roosevelt…', "원한다면 붙일 이름표", "효과가 있는 이유"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>선택을 설명하는 동사는 다음과 같습니다. concedes, catalogs, contrasts, redefines, blames, alludes, delays, repeats, praises, mocks, warns, invites. 각각이 곧바로 “왜”로 이어집니다.</p>
      <p>그림은 다섯 가지 선택을 차례로 보여 줍니다. 형광펜이 켜질 때마다 루스벨트가 하는 일을 이름 붙인 빨간 태그가 떠오르고, 파란 실이 그것을 그의 목적과 청취자들에 묶어 줍니다.</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "다섯 가지 선택, 하나씩",
  },
  {
    kicker: "Q2 · 루브릭 A행", title: "선택을 분석하는 논지", sub: "A행: 1점, 그리고 그것을 얻는 방법",
    body: `
      <p class="lede">A행은 1점짜리로, “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices”인 답안에 줍니다.</p>
      <p>루브릭의 판정 규칙에 따르면 다음에 해당하는 논지는 점수를 받지 못합니다.</p>
      <ul>
        <li>프롬프트를 되풀이하기만 하는 경우</li>
        <li>글쓴이가 하는 수사적 선택을 다루지 않는 경우</li>
        <li>옹호가 필요한 주장을 하지 않고 지문을 묘사하거나 되풀이하는 경우</li>
      </ul>
      <p>그 밖의 것에는 관대합니다. 논지는 문장들이 서로 가깝다면 한 문장 이상이어도 됩니다. 에세이 어디에 나와도 됩니다. 옹호할 수 있어야 합니다. 즉 지문에 그것을 뒷받침할 근거가 적어도 일부는 있어야 합니다. 에세이의 구조를 미리 보여 주거나 요점을 나열할 필요는 없으며, 나머지 에세이가 그것을 잘 뒷받침하지 못해도 점수를 받습니다.</p>
      ${tbl(["논지(Atlas를 위해 씀)", "A항목"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0점: 범주만 말하고 루스벨트가 무엇을 하는지, 왜 하는지는 말하지 않음"]])}
      <p>점수를 받는 논지는 세 가지를 합니다. 글쓴이가 무엇을 하는지(손실을 인정한 뒤 책임을 옮김), 그 선택이 어떤 목적에 쓰이는지(신뢰, 그다음 지지), 그리고 청중이 누구인지(겁에 질린 국민)를 밝힙니다. 실용적인 틀은 다음과 같습니다. <i>By [doing what], [the writer] [achieves what] with [whom].</i></p>
      <p>그림에서 논지는 선택과 목적이라는 두 기둥 위에 서야 합니다. 되풀이한 논지는 어느 쪽에도 서지 못해 떨어집니다. 요약은 목적에만 닿아 기울어집니다. 분석적 논지는 둘 다에 걸쳐 서 있습니다.</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "논지는 선택과 목적 위에 선다",
  },
  {
    kicker: "Q2 · 구성", title: "에세이 구성하기", sub: "지문의 흐름별로, 또는 선택별로",
    body: `
      <p class="lede">효과적인 계획은 두 가지입니다. 첫 번째 본문 문단을 쓰기 전에 하나를 고르세요.</p>
      <p><b>지문의 흐름별로.</b> 지문을 순서대로 따라가며 단계마다 본문 문단 하나씩 쓰고, 각 단계가 다음 단계를 어떻게 준비하는지 설명하세요. 루스벨트 지문은 다섯 단계로 움직입니다.</p>
      ${tbl(['sentences', "루스벨트"], MOVES.map(m => [range(m), m.name]))}
      <p>이 계획은 추론의 흐름을 눈에 보이게 합니다. 에세이의 순서가 지문 자체의 순서를 그대로 따르기 때문입니다. 전환 표현은 거의 저절로 써집니다. “Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>선택별로.</b> 문단마다 선택 하나를 맡기고, 지문 곳곳에서 그 사례를 모으세요. ${BODIES.choice.map(b => `${b.name}(${b.s.join(', ')}번 문장)`).join('; ')}. 루브릭은 이를 허용합니다. 답안은 “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message”를 짚어도 됩니다. 위험은 기법들의 나열이 되어 그 사이에 추론의 흐름이 없는 것입니다. 각 문단은 그 선택을 다음 선택과 연결하며 끝내세요.</p>
      <p>어느 쪽이든 각 본문 문단은 선택에 대한 주장을 하고, 근거로 뒷받침하며, 해설로 설명합니다. 전환 표현은 단지 다음에 온다는 것이 아니라 한 주장이 다음 주장으로 어떻게 이어지는지 보여 주는 데 쓰세요. “Secondly”보다 “Having shown…”, “Only then…”, “That trust lets him…”처럼요.</p>
      <p>그림은 본문 문단 세 개를 그것이 인용하는 문장에 이어 줍니다. 흐름별로 구성하면 실이 순서대로 뻗고, 선택별로 구성하면 지문 곳곳으로 퍼져 나갑니다.</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "세 문단을 위한 두 가지 계획",
  },
  {
    kicker: "Q2 · 근거", title: "근거: 짧고 삽입된 인용", sub: "주장, 그리고 그것을 증명하는 낱말",
    body: `
      <p class="lede">2번 문항에서 여러분의 근거는 지문 자체의 낱말입니다. 짧게 인용하고, 각 인용을 자기 문장에 녹여 넣으세요.</p>
      <ul>
        <li><b>선택을 담고 있는 낱말을 인용하세요</b>. 몇 단어, 구, 길어야 절 하나입니다. 긴 인용은 해설을 밀어내는데, 점수는 해설에서 나옵니다.</li>
        <li><b>삽입하세요</b>. 글쓴이들이 자료를 자기 생각에 엮어 넣을 때처럼, 인용이 여러분 문장의 문법에 속하게 하세요.</li>
        <li><b>정확히 인용하세요.</b> 생략한 낱말은 줄임표( … )로, 바꾼 낱말은 대괄호 [ ]로 표시하세요.</li>
        <li>독자에게 도움이 되면 <b>위치를 말하세요</b>. “in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "떨어뜨린 인용(Atlas를 위해 씀)")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "삽입된 인용(Atlas를 위해 씀)")}
      <p>첫 번째 문장은 인용에서 멈추고 이름표만 붙입니다. 두 번째 문장은 ${M.EMBED_WORDS}단어를 골라 문장을 자기 것으로 유지하며, 이미 해설에 반쯤 와 있습니다.</p>
      <p>구체적인 근거란 표현 그 자체가 중요한 근거입니다. 루브릭의 3점과 4점 에세이는 “focus on the importance of specific words and details from the passage”합니다. 문단 전체가 아니라 “withered leaves”나 “money changers”를 인용하고, 그 낱말이 왜 중요한지 말하세요.</p>
      <p>그림에서는 짧은 빨간 인용이 여러분 문장의 틈에 떨어져 낱말들이 그 둘레로 모입니다. 긴 인용은 문장 옆에 떨어져 문장을 가로막습니다.</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "문장 안의 인용",
  },
  {
    kicker: "Q2 · 해설", title: "해설", sub: "선택, 효과, 목적, 청중",
    body: `
      <p class="lede"><b>해설</b>(commentary)은 여러분의 추론입니다. 한 근거가 여러분의 주장을 어떻게 뒷받침하는지, 그리고 그것이 추론의 흐름에서 왜 중요한지 설명합니다. 수사 분석에서 그 추론은 네 개의 고리를 따라 이어집니다.</p>
      ${tbl(['link', 'ask', "루스벨트"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>합치면 고리들이 분석 한 문장을 이룹니다(Atlas를 위해 씀).</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>약한 해설은 첫 번째 고리에서 멈춥니다.</p>
      <ul>
        <li>“This shows that things were bad.” 인용을 다른 말로 되풀이할 뿐입니다.</li>
        <li>“This appeals to pathos.” 효과에 이름표만 붙이고, 어떤 감정을, 누구에게, 무엇을 위해 일으키는지는 말하지 않습니다.</li>
        <li>“This makes the reader want to keep reading.” 이제껏 쓰인 어떤 글에도 들어맞습니다.</li>
      </ul>
      <p>추론을 담는 표현: <i>so that, because, which lets him, by …ing, in order to, only after</i>. 여러분의 문장이 다른 지문에 대한 에세이로 옮겨 가도 그대로 통한다면, 아직 이 지문에 대한 해설이 아닙니다.</p>
      <p>그림에서는 파란 실이 선택에서 효과로, 목적으로, 청취자들에게로 그어집니다. 실이 도착할 때마다 각 역이 자기 질문을 던집니다.</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "해설의 네 고리",
  },
  {
    kicker: "Q2 · 루브릭 B행", title: "B행: 근거와 해설", sub: "4점, 구간별로 고쳐 가는 한 문단",
    body: `
      <p class="lede">B행은 최대 ${ROWS[1].max}점으로 루브릭에서 가장 큽니다. 에세이 전체를 채점하는 행이며, 여기서는 한 문단이 그것을 대신해 구간별로 고쳐 쓰입니다(모두 Atlas를 위해 씀).</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "thesis를 되풀이하거나, 주어진 정보를 반복하거나, 관련이 없음", ''], ['1', "대체로 일반적임", "근거를 요약한다. 그것이 논증을 어떻게 뒷받침하는지는 설명하지 않는다"], ['2', "구체적이고 관련 있는 근거가 일부 있음", "일부를 설명하지만, 추론의 흐름이 없거나 결함이 있다"], ['3', "line of reasoning 속 모든 주장에 대한 구체적 근거", "일부를 설명한다. 적어도 하나의 선택이 목적에 어떻게 기여하는지 설명한다"], ['4', "line of reasoning 속 모든 주장에 대한 구체적 근거", "일관되게 설명한다. 여러 선택이 목적에 어떻게 기여하는지 설명한다"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}: 근거도, 선택도 없음`)}
      ${draft(B(1).text, `${pts(B(1).pts)}: 요약과 이름표, 근거가 일반적임`)}
      ${draft(B(2).text, `${pts(B(2).pts)}: 구체적인 인용이 있지만 “pathos”와 “emotional”로는 거의 설명되지 않음`)}
      ${draft(B(3).text, `${pts(B(3).pts)}: 추론의 흐름 속에서 선택 하나가 목적과 연결됨`)}
      ${draft(B(4).text, `${pts(B(4).pts)}: 세부와 순서를 통해 선택을 설명하고 다음 주장으로 연결함`)}
      <p>루브릭에서 두 가지를 짚습니다. 의사소통을 방해하는 문법적 또는 형식상의 오류가 있는 글은 네 번째 점수를 받을 수 없습니다. 그리고 네 번째 점수에는 여러 선택이 필요하지만, 각각이 목적에 보탬이 된다면 같은 선택의 여러 사례여도 됩니다.</p>
      <p>그림은 문단을 블록 하나씩 쌓아 올립니다. 회색 되풀이, 요약, 빨간 인용, 설명, 목적으로 이어지는 파란 연결, 다음으로 이어지는 파란 연결입니다. 빨간 기둥이 점수를 셉니다.</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "한 문단, 다섯 구간",
  },
  {
    kicker: "Q2 · 루브릭 C행", title: "C행: 정교함", sub: "복합성, 맥락, 생생한 문체",
    body: `
      <p class="lede">C행은 1점으로, “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation”인 답안에 줍니다.</p>
      <p>루브릭은 그 점수를 얻는 세 가지 방법을 듭니다.</p>
      <ol>
        <li>수사적 상황에 비추어 글쓴이의 수사적 선택이 지니는 의의나 관련성을 설명하기</li>
        <li>지문이 지닌 복잡성이나 긴장의 목적이나 기능을 설명하기</li>
        <li>일관되게 생생하고 설득력 있는 문체를 사용하기</li>
      </ol>
      <p>시늉만 내는 에세이에는 주어지지 않습니다. 거창한 시작(“Since the beginning of time…”)은 인정되지 않습니다. 다른 견해를 슬쩍 비치는 것(“While some may argue…”), 선택들 사이의 관계 없이 하나씩만 살피는 것, 지나치게 단순화한 복잡성, 분석에 도움이 되지 않는 복잡한 언어도 마찬가지입니다. 정교함은 구절이나 언급이 아니라 논증의 일부여야 합니다.</p>
      <p>루스벨트 지문에는 진짜 <b>긴장</b>이 있습니다. 그는 국민의 진짜 적이라고 부른 두려움을 키우지 않으면서 “${M.TENSION.candor}”을 인정해야 합니다. 그는 고통이 “${M.TENSION.hinge}”에서 온다는 하나의 주장으로 이를 풀어 냅니다. 나쁜 소식이 곧 좋은 소식이기도 한데, 사람의 실패는 사람이 고칠 수 있기 때문입니다. 선택들이 어떻게 함께 이 균형을 유지하는지 설명하는 에세이는 목록의 처음 두 가지를 해낸 것입니다.</p>
      <p>더 넓은 맥락은 선택을 설명해 줄 때 도움이 됩니다. 이 발췌문은 루스벨트가 연설 끝부분에서 하는 요청, “${M.LATER.power}”을 준비합니다. 위기가 사람이 일으킨 비상사태임을 받아들인 청취자는 그 권한을 줄 준비가 되어 있습니다.</p>
      <p>문체는 계획하기 가장 어려운 길입니다. 분석을 실어 나르는 정확한 동사와 명확한 문장이 빌려 온 어휘보다 더 값집니다.</p>
      <p>그림에서는 솔직함과 확신이 한 들보에 매달려 있습니다. 들보가 흔들리다가 경첩 위에서 수평으로 멈추고 빨갛게 켜집니다. “${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "긴장을 붙들다",
  },
  {
    kicker: "Q2 · 서론과 결론", title: "서론과 결론", sub: "분석의 틀을 짜고, 그다음 넓히기",
    body: `
      <p class="lede">서론은 지문을 그 상황 안에 놓고 논지를 밝힙니다. 결론은 그 선택이 왜 중요했는지 말합니다.</p>
      <p><b>서론</b>은 청중에게 주제와 글쓴이를 소개하고, 논지를 제시할 수 있으며, 맥락으로 독자의 방향을 잡아 줄 수 있습니다. 2번 문항에서는 역사를 늘어놓는 한 문단이 아니라 두세 문장을 뜻합니다.</p>
      <ol>
        <li>배경과 지문에서 얻은 상황: 누가, 언제, 누구에게, 어떤 압박 속에서</li>
        <li>과제를 어렵게 만든 것(여기서는 청중이 전에도 약속을 들어 봤다는 점)</li>
        <li>논지</li>
      </ol>
      <p>어떤 에세이에든 시작이 될 수 있는 도입은 피하세요. 사전적 정의, “Throughout history…”, “In this essay I will…” 같은 것들입니다.</p>
      <p><b>결론</b>은 논증을 하나로 통일된 끝으로 이끕니다. 더 넓은 맥락에서 논증의 의의를 설명하거나, 연결을 짓거나, 함의를 설명할 수 있습니다. 본문 문단의 요약은 독자가 방금 읽은 것에 아무것도 더하지 않습니다. 결론은 한 걸음 물러서는 데 쓰세요. 그 선택들은 함께 무엇을 이루며, 이 상황은 왜 그 선택을 요구했는가? C행의 생각은 흔히 여기서 완성됩니다.</p>
      ${draft(ESSAY[0].text, "예시 에세이의 서론(Atlas를 위해 씀)")}
      <p>예시문의 서론은 날짜, 청중의 상태, 어려움을 두 문장에 담은 다음 논지를 밝힙니다. 결론은 다음 페이지에서 선택들이 해소하는 긴장을 설명합니다.</p>
      <p>그림은 예시 에세이의 문단을 한 번에 하나씩 들어 올립니다. 서론과 결론이 본문을 감싸며, 그 실들도 지문으로 되돌아갑니다.</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "본문을 둘러싼 틀",
  },
  {
    kicker: "Q2 · 지문", title: "지문", sub: "루스벨트, 1933년: 프롬프트와 본문",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "지문을 줄별로",
  },
  {
    kicker: "Q2 · 예시 에세이", title: "예시 에세이", sub: "분석한 루스벨트 지문",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "모든 인용에는 실이 있다",
  },
  {
    kicker: "Q2 · 채점한 예시", title: "채점한 예시", sub: `행별로: ${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">이 예시는 ${EXAM.points}점 중 ${M.TOTAL}점을 받습니다. 그 이유를 루브릭의 용어로 행별로 살펴봅시다.</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>A행.</b> 서론의 마지막 문장은 두 가지 선택(손실을 인정하기, 그 원인을 자연에서 은행가들로 옮기기), 그 목적(청중이 “can correct”할 수 있는 위기), 그리고 구하는 반응(“action, and action now”에 대한 지지)을 밝힙니다. 지문으로 옹호할 수 있고 프롬프트를 되풀이하지 않습니다.</p>
      <p><b>B행.</b> 모든 주장에 구체적인 근거가 있습니다. ${M.LOSSES}개 절로 된 손실의 열거, “plague of locusts”, “money changers”입니다. 해설은 일관됩니다. 각 인용 뒤에는 그것이 무엇을 하는지(자연재해를 “rules out”, “separates himself from the optimists”)와 그것이 이 청중에게 왜 중요한지가 이어집니다. 본문 문단들은 추론의 흐름을 이루는데, 각 문단이 앞 문단에서 이어지며 시작하기 때문입니다(“Having admitted the damage…”, “Roosevelt then widens the blame…”). 여러 선택이 설명되므로 네 번째 점수를 받습니다.</p>
      <p><b>C행.</b> 결론은 지문 속의 긴장, 곧 정직함과 안심시킴 사이의 긴장과 선택들이 그것을 어떻게 풀어 내는지 설명합니다. 이 생각은 마무리용 장식이 아닙니다. 본문 문단들이 솔직함에서 책임 추궁, 복원으로 그것을 쌓아 올립니다.</p>
      <p>무엇이 점수를 낮출까요? 해설을 이름표(“This is a metaphor”)로 바꾸면 B행은 1점이나 2점으로 떨어집니다. 결론의 긴장을 없애면 C행은 아마 잃겠지만, A행과 B행은 여전히 점수를 받을 것입니다.</p>
      <p>그림은 여섯 점수를 각자의 행에 떨어뜨립니다.</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "여섯 점수, 행별로",
  },
  {
    kicker: "Q2 · 함정", title: "흔한 함정", sub: "그리고 각각의 해결책",
    body: `
      <p class="lede">2번 문항에서 낮은 점수가 나오는 이유의 대부분은 몇 가지 습관입니다. 하나같이 분석처럼 보이지만 분석이 아닙니다.</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>요약으로 빠지기</b>: 지문을 순서대로 다시 이야기하면서(“Then he says…”) 그 부분이 무엇을 하는지는 말하지 않는 문단. 모든 본문 문단을 글쓴이의 선택을 나타내는 동사로 시작하세요.</li>
        <li><b>기법 찾기</b>: 세 가지 용어에 세 문단. 독자는 선택의 이름이 아니라 그 기능에 점수를 줍니다.</li>
        <li><b>뻔한 효과</b>: “makes the reader think,” “grabs attention,” “creates an emotional appeal.” 청중이 누구인지, 그 선택이 그들에게 무엇을 믿게 하거나 하게 하는지 밝히세요.</li>
        <li><b>떨어뜨린 인용문</b>: 여러분의 말은 하나도 없이 지문의 한 문장만 덩그러니 놓은 것. 몇 단어를 삽입하세요.</li>
        <li><b>호소 에세이</b>: ethos, pathos, logos에 문단 하나씩. 호소는 선택의 효과이지 에세이의 계획이 아닙니다.</li>
        <li>그 밖에: 글쓴이가 옳은지 따지기(2번 문항은 지문이 어떻게 작동하는지 묻지, 여러분이 동의하는지 묻지 않습니다), 배경 줄 무시하기, 마지막 문단 전에 시간이 바닥나기. 짧은 본문 문단 세 개로 끝낸 에세이가 긴 첫 문단만 있는 미완성 에세이보다 낫습니다.</li>
      </ul>
      <p>그림은 추론의 흐름을 지문에서 논지로 이어지는 디딤돌로 펼칩니다. 함정 돌이 하나씩 빨갛게 변하며 가라앉습니다.</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "디딤돌처럼 보이는 돌",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `루스벨트의 첫 취임 연설 도입부: ${SENT.length}개 문장, ${M.PARAS}개 문단에 ${M.WORDS}단어이며, 줄별로 펼쳐져 있습니다. 회색 막대 하나는 한 줄의 한 구간입니다.`, facts: () => [['delivered', "1933년 3월 4일"], ['length', `${M.WORDS} words`], ["2번 문항의 지문", `${EXAM.words[0]}–${EXAM.words[1]}단어`]] },
  choice: { text: "지금 밝혀진 선택: 루스벨트가 하는 일과 그것을 하는 낱말.", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["루스벨트", c.name], ["단어들", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "목적: 글쓴이가 이루고자 하는 바. 에세이의 모든 선택은 여기에 연결됩니다.", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "청중: 글쓴이가 염두에 둔, 믿음과 두려움과 필요를 지닌 청취자들.", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "프롬프트 카드. 과제 문장과 다섯 개의 항목은 해마다 같고, 대괄호 칸인 글쓴이와 메시지는 바뀝니다.", facts: () => [['task', "analyze the rhetorical choices"], ['changes', "배경, 글쓴이, 메시지"]] },
  background: { text: "배경 줄: 누가, 언제, 누구에게, 어떤 때에 쓴 글인지. 지문보다 먼저 건네받는 수사적 상황입니다.", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "지문을 읽기 전에 배경에서 채운 수사적 상황.", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "맥락: 텍스트가 쓰이거나 전달된 시간, 장소, 때와 상황.", facts: () => [["루스벨트", M.SITUATION.context]] },
  writer: { text: "글쓴이: 누가, 어떤 입장에서 말하는가. 루스벨트는 취임하는 날의 새 대통령으로서 말합니다.", facts: () => [["루스벨트", M.SITUATION.writer]] },
  exigence: { text: "exigence(계기): 글쓴이가 글을, 그것도 지금 쓰게 만드는 것.", facts: () => [["루스벨트", M.SITUATION.exigence]] },
  crowd: { text: "청중: 공유하는 믿음과 개인적인 믿음, 가치, 필요, 배경으로, 글쓴이의 선택이 여기에 응답합니다.", facts: () => [["루스벨트", M.SITUATION.audience]] },
  message: { text: "메시지: 텍스트가 청중에게 말하는 것.", facts: () => [["루스벨트", "위기는 실재하고, 사람이 만들었으며, 행동으로 되돌릴 수 있다"]] },
  aim: { text: "목적: 글쓴이가 텍스트로 이루고자 하는 바. 텍스트에는 목적이 둘 이상일 수도 있습니다.", facts: () => [["루스벨트", M.SITUATION.purpose]] },
  posts: { text: "A행 논지가 딛고 서는 것: 글쓴이가 하는 수사적 선택 하나 이상과 그것이 쓰이는 목적이나 효과.", facts: () => [["점수를 받는다", "글쓴이의 수사적 선택을 분석하는, 옹호할 수 있는 논지"]] },
  thesisplank: { text: "지금 루브릭에 비추어 시험 중인 논지.", facts: s => { const t = th(s); return [['thesis', t.text], ["A항목", t.ok ? "1점" : "0점"], ["왜냐하면 그것이", t.why]]; } },
  movements: { text: "지문의 흐름: 다섯 단계, 순서대로. 에세이는 단계마다 문단 하나씩으로 이를 따를 수 있습니다.", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "본문 문단 세 개와 각각이 인용하는 문장들.", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "흐름별로" : "선택별로"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}: ${b.s.join(', ')}번 문장`])]; } },
  sentence: { text: "여러분의 문장. 여러분의 낱말이 주장과 해설을 이루고, 인용은 그 안에 들어 있습니다.", facts: () => [["여러분의 낱말", "주장과 해설"], ["글쓴이의", "몇 단어, 정확히 인용"]] },
  embed: { text: "여러분의 문장에 삽입된 짧은 인용: 선택을 설명하려는 낱말만 담습니다.", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "떨어뜨린 인용: 여러분의 말은 없이 지문의 긴 구간만 놓은 것. 해설이 필요한 자리를 차지합니다.", facts: () => [['instead', "몇 단어를 인용하고, 그것을 설명하세요"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["루스벨트", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["루스벨트", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["루스벨트", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["루스벨트", CHAIN[3].ex]] },
  gauge: { text: "B행: 근거와 해설, 에세이 전체에 대해 0점에서 4점까지 채점합니다.", facts: s => [["이 문단", pts(band(s).pts)]] },
  para: { text: "지금 보이는 구간의 문단. 담고 있는 요소로 구성됩니다.", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `지문의 경첩: 고통은 “${M.TENSION.hinge}”에서 옵니다. 사람이 만든 위기는 사람이 되돌릴 수 있습니다.`, facts: () => [['sentence', '13'], ['resolves', "솔직함 대 확신"]] },
  beam: { text: "루스벨트가 붙들어야 하는 긴장: 두려움을 키우지 않으면서 위기에 대해 솔직하게 말하기.", facts: () => [["C항목", "지문이 지닌 복잡성이나 긴장의 목적이나 기능을 설명하기"]] },
  candor: { text: `솔직함: “Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "손실의 열거, 10번째 문장"]] },
  confidence: { text: `확신: “${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” 4번째 문장"]] },
  essaystrip: { text: "작게 보인 지문: 에세이에서 나온 각 실은 그것이 인용하는 문장에서 끝납니다.", facts: s => [["지금 인용됨", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "서론과 결론: 한쪽 끝에는 상황과 논지, 다른 쪽 끝에는 의의.", facts: () => [['introduction', "상황, 어려움, 논지"], ['conclusion', "선택들이 해소하는 긴장"]] },
  body: { text: "본문 문단: 각각 지문의 한 단계에 대한 주장 하나와 그 근거, 해설을 담습니다.", facts: s => { const p = ep(s); return [['paragraph', p.key], ["인용한 문장", p.s.join(', ')]]; } },
  rowA: { text: "A행, 논지: 0점 또는 1점.", facts: () => [["예시", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "B행, 근거와 해설: 0점에서 4점.", facts: () => [["예시", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "C행, 정교함: 0점 또는 1점.", facts: () => [["예시", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "추론의 흐름: 지문에서 논지로 하나씩 이어 가는 주장들.", facts: () => [["각 단계", "주장, 그 근거, 그 해설"]] },
  trap: { text: "함정: 분석처럼 보이지만 분석이 아닌 단계.", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};

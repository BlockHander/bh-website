// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>하루 평균 방문객</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>폐쇄 전</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>폐쇄 중</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>변화</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>점수</th><th>증거</th><th>해설</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>시기</th><th>할 일</th><th>분</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "5장", title: "종합 에세이", sub: "1번 문항: 출처 여섯 개, 여러분의 입장",
    body: `
      <p class="lede">1번 문항은 하나의 논쟁에 관한 출처 여섯 개를 주고 그에 대한 여러분의 입장을 요구합니다. 출처는 여러분의 증거이고, 논증은 여러분의 것이어야 합니다.</p>
      <p>그림은 축소판 에세이입니다. 종이 카드 여섯 장이 탁자 위에 놓여 있습니다. 글 넷, 도표 하나, 그림 하나입니다. 여러분의 <b>입장</b>은 붉은 핀입니다. 출처를 써서 입장을 뒷받침할 때마다 그 카드에서 핀까지 실이 하나 이어집니다. 채점 기준은 실이 최소 ${E.minSources}개 필요하고, 그 실이 각각 여러분 자신의 설명으로 묶여 있어야 합니다.</p>
      <p>시험의 설명은 이렇습니다. 출처는 여섯 개이고, 그중 ${E.visual}개는 시각 자료이며, 그 가운데 적어도 하나는 양적 자료(도표, 그래프, 표)이고, 글 출처는 각각 약 ${E.words}단어입니다. 그중 최소 ${E.minSources}개의 자료를 종합하고 자신의 입장을 전개해야 합니다. CED의 말로 <b>종합하다</b>는 “combine different perspectives from sources to form a support of a coherent position”입니다.</p>
      <p>이 문항은 ${E.points}점이며 세 행으로 채점됩니다. A행 논지(0–1), B행 증거와 해설(0–4), C행 세련됨(0–1)입니다. 세 에세이를 합치면 시험 점수의 ${Math.round(100 * E.weight)}%입니다.</p>
      <p>이 장은 Atlas가 쓴 문항 하나를 첫 읽기부터 완성된 에세이까지 행별로 채점하며 따라갑니다. 문항, 시계, 출처 읽기와 분류, 논지, 증거와 해설, 인용, 추론 흐름, 도표, 서로 다른 말을 하는 출처, 그리고 채점 기준의 세 행입니다.</p>
`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "출처 여섯 개, 입장 하나",
  },
  {
    kicker: "Q1 · 문항", title: "과제문과 고정된 문구", sub: "칸 두 개만 바뀌고 나머지는 해마다 같음",
    body: `
      <p class="lede">모든 종합 문항은 같은 틀로 만들어집니다. 바뀌는 부분은 둘뿐입니다. 주제 소개와, 입장을 취하는 구체적인 주제입니다.</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED, 1번 문항의 고정된 문구")}
      <p>CED의 예시는 칸을 수용권(eminent domain)(“develops your position on ${M.TOPICS[0].subject}”)과 공립 도서관(“${M.TOPICS[1].subject}”)으로 채웁니다. 틀 아래에서 문항은 해마다 같은 네 가지 과제를 나열합니다. 방어할 수 있는 입장을 담은 논지, Source A, Source B 같은 표기나 괄호 안의 설명으로 인용한 최소 세 개 출처의 증거, 그 증거가 여러분의 추론 흐름을 어떻게 뒷받침하는지 설명하는 해설, 알맞은 문법과 부호입니다.</p>
      <p>틀은 변하지 않으므로 지금 한 번 읽어 두고 시간은 칸에 쓰세요. 둘째 칸이 여러분의 일입니다. “develops your position on” 뒤에 오는 것이 논지가 답해야 할 것입니다. 다음은 이 장의 나머지에서 쓰는 Atlas의 예시 문항입니다(이 문항과 출처 여섯 개는 가상입니다).</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Atlas 예시 문항")}
      <p>“develops your position on whether towns should close their main streets to cars”가 요구하는 것에 주목하세요. 예, 아니요, 또는 조건부 예나 아니요를 논증하라는 것입니다. 논쟁을 설명하라는 것이 아닙니다.</p>
`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "같은 틀, 새 칸",
  },
  {
    kicker: "Q1 · 시계", title: "읽는 데 십오 분, 쓰는 데 사십 분", sub: "읽기 시간과 에세이 계획",
    body: `
      <p class="lede">2부는 에세이 세 편에 ${E.sectionMin / 60 | 0}시간 ${E.sectionMin % 60}분이며, 여기에 ${E.readingMin}분의 <b>읽기 시간</b>이 포함됩니다. CED는 에세이마다 약 ${E.perEssay}분을 권합니다.</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay}분. 이 영역은 정확히 읽기 시간과 에세이 세 편입니다. 종합은 시험에서 읽을 분량이 가장 많아서(약 ${E.words}단어의 글 넷, 도표 하나, 이미지 하나) 읽기 시간이 출처를 읽기에 알맞은 때입니다. 그림은 이 영역을 시계가 달린 하나의 띠로 보여 주고, 그 아래에 1번 문항 계획을 놓습니다.</p>
      ${timeTable}
      <p>이것은 Atlas가 제안하는 계획이지 규칙이 아닙니다. 세 에세이에 걸친 시간은 여러분이 관리합니다. 이 계획이 지키는 것은 다음과 같습니다.</p>
      <ul>
        <li><b>연필을 들고 읽으세요.</b> 출처마다 그 주장을 몇 단어로, 문항에 대한 입장을, 쓸 만한 줄이나 숫자 하나를 적어 두세요.</li>
        <li><b>쓰기 전에 정하세요.</b> 입장과 이유 세 가지를 고르는 오 분은, 도중에 생각이 바뀌는 에세이를 쓰는 이십 분을 아껴 줍니다.</li>
        <li><b>채점 기준에 맞춰 다시 읽으세요.</b> 모든 본문 문단이 출처를 인용하고 설명했는가? 적어도 출처 세 개를 알파벳이나 설명으로 인용했는가?</li>
      </ul>
      <p>시간이 부족하면 해설이 있는 완성된 문단 하나가 요약 두 개를 더 쓰는 것보다 값집니다.</p>
`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "하나의 시계 위에 놓인 영역",
  },
  {
    kicker: "Q1 · 출처 읽기", title: "맨 위부터 읽는 출처 여섯 개", sub: "소개 문장: 누가, 어디에, 왜",
    body: `
      <p class="lede">문항은 “the introductory information for each source”를 읽으라고 합니다. 이것은 모든 출처에서 가장 먼저 읽을 것이면서 가장 덜 활용되는 부분입니다.</p>
      <p>출처마다 맨 앞에 누가 썼거나 만들었는지, 어디에 실렸는지, 언제인지를 알려 주는 줄이 있습니다. 그 줄이 증거에 대한 증거입니다. 그림에서 카드는 차례로 들어 올려지고 소개 문장이 먼저 읽힙니다. Atlas의 여섯 개(가상)는 다음과 같습니다.</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>하나하나를 수사적으로 읽으세요. 누가, 누구에게, 결과에 어떤 이해관계를 가지고 말하는가? CED는 이에 대해 직접 말합니다.</p>
      <ul>
        <li>어떤 출처는 다른 출처보다 믿을 만하거나 신뢰성이 높습니다. 여러 도시를 연구한 계획가(Source C)는 가게 주인 한 명의 한 철(Source A)보다 많이 압니다. 한편 가게 주인은 자기 가게를 누구보다 잘 압니다.</li>
        <li>가장 강력한 논증은 출처의 <b>편향과 한계</b>를 인식하고 인정하며 이를 감안합니다. 관광 사무소(Source E)는 도시가 좋아 보이기를 바라서 여름 토요일을 골랐고, 계획 사무소(Source B)는 자신이 진행한 시범 운영을 보고합니다.</li>
        <li>출처가 다른 입장을 얼마나 고려하는가는 그 출처의 <b>편향</b>을 반영합니다. Okafor(Source A)는 방문객의 소비를 전혀 언급하지 않고, Lin(Source C)은 승자와 패자를 모두 따져 봅니다.</li>
      </ul>
      <p>편향은 출처를 버릴 이유가 아닙니다. 그 출처가 무엇을 보여 줄 수 있고 무엇을 보여 줄 수 없는지 말해야 하는 이유이며, 이는 채점 기준이 보상하는 해설의 한 종류입니다.</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>Source B는 도표입니다. 그 수치는 양적 출처 읽기에 관한 페이지에 있습니다.</p>
`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "맨 위 줄을 먼저 읽기",
  },
  {
    kicker: "Q1 · 출처 분류", title: "뒷받침함, 복잡하게 함, 반박함", sub: "각 출처가 서 있는 곳과 그 자리의 이유",
    body: `
      <p class="lede">입장을 정하기 전에, 잠정적인 입장을 기준으로 출처를 분류하세요. 증거와 출처는 논지를 뒷받침하거나, 보완하거나, 반박합니다.</p>
      <p>“close Main Street”라는 입장을 시험해 보세요. 그림에서 카드 여섯 장이 세 무더기로 미끄러져 들어갑니다.</p>
      <table class="data"><tr><th>무더기</th><th>출처</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>가운데 무더기가 가장 풍부합니다. Lin(Source C)과 Hale(Source D)은 예나 아니요로 말하지 않고 <i>예, 다만 ~라면</i>이라고 말합니다. 그 조건에서 에세이는 “좋다”나 “나쁘다”를 넘어서 할 말을 찾습니다.</p>
      <p><b>입장</b>과 <b>관점</b>은 다릅니다. Okafor(Source A)와 Abernathy(Source F)는 둘 다 폐쇄에 반대하지만 관점이 다릅니다. 매출을 걱정하는 가게 주인과, 도로에 아예 갈 수 없었던 주민입니다. 입장이 같은 출처도 서로 다른 이유 두 가지와 서로 다른 답 두 가지를 줄 수 있습니다.</p>
      <p>분류는 여러분의 잠정적인 입장도 시험합니다. 여러분에게 반대하는 무더기가 예상보다 무거우면 입장을 바꾸세요. CED는 새로운 증거가 논지나 추론 흐름의 수정을 요구할 수 있다고 말합니다. 대화에 참여하는 에세이는 이미 논증된 입장들과 맞붙고, 동의하지 않는 무더기를 무시하지 않습니다.</p>
      <p>어느 무더기에서 논증해야 한다는 정답은 없습니다. 방어할 수 있는 에세이는 폐쇄에 찬성하든, 반대하든, 조건부로 찬성하든 출처가 증거를 주는 한 모두 가능합니다.</p>
`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "세 무더기",
  },
  {
    kicker: "Q1 · 채점 기준 A행", title: "입장 정하기", sub: "A행, 논지: 1점",
    body: `
      <p class="lede">A행은 “responds to the prompt with a thesis that presents a defensible position”인 논지에 1점을 줍니다. 여기서 잃는 점수는 대부분 같은 세 가지 방식으로 잃습니다.</p>
      <p>그림은 같은 문항에 의도된 논지 세 가지를 시험해 봅니다. 핀을 서 있게 하는 것은 하나뿐입니다.</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>채점 기준의 판정 규칙은 다음 경우 응답이 점수를 받지 못한다고 말합니다.</p>
      <ul>
        <li>문항을 되풀이하기만 한 경우</li>
        <li>입장을 취하지 않았거나, 입장이 모호하거나 짐작해야 하는 경우</li>
        <li>얼버무리거나 학생 자신이 아닌 남들의 논증을 요약한 경우(“some people say it’s good, some people say it’s bad”)</li>
        <li>옹호가 필요한 주장이 아니라 명백한 사실을 말한 경우(“Millbrook closed Main Street for one summer.”)</li>
      </ul>
      <p><b>방어할 수 있는</b> 논지는 합리적인 독자가 반대할 수 있고, 출처가 최소한의 증거라도 주는 논지입니다. 그 증거를 논지 자체에서 인용할 필요는 없습니다.</p>
      <p>정확히 알아 둘 만한 채점 기준의 다른 설명은 이렇습니다.</p>
      <ul>
        <li>논지는 문장이 서로 가까이 있다면 두 문장 이상일 수 있고, 응답의 어디에 있어도 됩니다. 그래도 독자가 찾는 첫 문단의 끝에 두세요.</li>
        <li>추론 흐름을 미리 보여 줄 수도 있지만 반드시 그럴 필요는 없습니다. 논지가 앞으로 나올 요점을 나열할 필요는 없습니다.</li>
        <li>점수는 에세이의 나머지가 논지를 뒷받침하는지와 상관없이 논지에 대해 주어집니다.</li>
      </ul>
      <p>한정한 입장(“close it, but only once …”)도 여전히 입장이며, 흔히 더 강한 입장입니다. 어느 쪽도 아닌 입장은 입장이 아닙니다.</p>
`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "서 있는 핀",
  },
  {
    kicker: "Q1 · 증거와 해설", title: "요약이 아니라 증거", sub: "출처는 주장에 묶을 때에만 버팀",
    body: `
      <p class="lede">출처는 논증이 아닙니다. 출처가 무엇을 보여 주는지, 그것이 왜 여러분의 주장을 뒷받침하는지 설명할 때 증거가 됩니다. 그 설명이 <b>해설</b>입니다.</p>
      <p>그림에서 Source B의 실은 쓰러진 주장 아래 느슨하게 매달려 있습니다. 이것이 요약입니다. 그 뒤에 해설(붉은 매듭)이 묶어 주면 주장이 섭니다. CED에 따르면 효과적인 증거 사용은 해설로 증거와 그것이 뒷받침하는 주장 사이에 논리적 관계를 세웁니다. 필자는 해설로 출처 자료를 자신의 추론 흐름에 통합하면서 도입합니다.</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "학생 초고, 요약 (Atlas에서 작성)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "해설이 붙은 같은 증거 (Atlas에서 작성)")}
      <p>두 번째 버전은 첫 번째가 하지 못하는 세 가지를 합니다.</p>
      <ul>
        <li>출처가 아니라 <b>자신의 주장</b>으로 시작합니다. 독자는 그 수치가 왜 있는지 압니다.</li>
        <li>도표를 묘사하는 대신 중요한 <b>구체적 세부</b>(평일, 백분율)를 고릅니다.</li>
        <li>그 <b>증거가 논증에 무슨 뜻인지</b> 말하며 끝납니다.</li>
      </ul>
      <p>쓸모 있는 시험은 출처 문장을 가려 보는 것입니다. 남은 것이 아무 말도 하지 않는다면 그 문단은 전부 요약입니다. CED의 말로 종합은 남의 논증을 자신의 논증 안에서 고려하고, 설명하고, 통합하도록 요구합니다.</p>
`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "해설이 실을 묶는다",
  },
  {
    kicker: "Q1 · 인용", title: "출처 인용하기", sub: "Source C, 또는 괄호 안의 설명",
    body: `
      <p class="lede">출처를 쓸 때마다 인용하든, 바꿔 쓰든, 요약하든 인용 표시가 필요합니다. 필자는 다른 사람의 말, 생각, 이미지, 그 밖의 작업물을 밝혀야 합니다.</p>
      <p>문항은 두 가지 형식을 허용합니다. “Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” 설명은 출처 목록에서 괄호 안에 있는 이름표로, (Lin article) 같은 것입니다. 어느 쪽이든 좋으니 하나를 골라 끝까지 지키세요.</p>
      <p>출처를 가져오는 세 가지 방법이며, 모두 인용 표시를 합니다(그림은 이를 차례로 보여 줍니다).</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li>정확한 말이 중요할 때 <b>인용</b>하세요. 눈에 띄는 구절이거나, 출처가 정말 그 주장을 했음을 보이고 싶을 때입니다. 인용은 짧게 하고 자신의 문장에 맞춰 넣으세요.</li>
        <li>표현보다 생각이 중요할 때 <b>바꿔 쓰기</b>를 하세요. 그래도 출처의 생각이니 인용 표시를 하세요.</li>
        <li>출처를 한 절로 소개하고 나서 문장을 그것이 무슨 뜻인지에 쓰려면 <b>요약</b>하세요.</li>
      </ul>
      <p>논증에 도움이 될 때는 말한 사람의 이름을 쓰세요. “Okafor, who has sold hardware on Main Street for twenty-two years, …”는 소개 문장을 신뢰성의 증거로 바꿉니다. 그림을 인용하는 것도 같습니다. “the tourism office’s photograph (Source E) shows …”.</p>
      <p>채점 기준은 B행에서 출처의 수를 셉니다. 쓰는 출처는 모두 눈에 보이게 하세요. 인용 표시 없는 바꿔 쓰기는 독자가 셀 수 없는 출처입니다.</p>
`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "인용하고, 바꿔 쓰고, 요약하기: 인용 표시를 하세요",
  },
  {
    kicker: "Q1 · 추론 흐름", title: "출처 최소 세 개, 추론 흐름 하나", sub: "한 단계씩 논지로 이끄는 주장들",
    body: `
      <p class="lede">B행은 <b>추론 흐름</b>에 점수를 줍니다. 각각 증거가 뒷받침하는 주장들의 연속이 모여 논지로 이어지는 것입니다. 출처 세 개는 최소이고, 목표는 흐름입니다.</p>
      <p>그림에서 각 주장은 논지로 가는 디딤돌이고, 각각 출처 두 개에서 나온 실이 떠받칩니다. 출처의 수는 중간에 ${E.minSources}에 이르지만, 흐름은 모든 주장이 떠받쳐질 때까지 끝나지 않습니다. 예시 에세이의 계획은 이렇습니다.</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: Sources ${c.src.join(' and ')}.</li>`).join('')}</ol>
      <p>종합할 때 필자는 여러 출처의 논증을 끌어오고, 가장 관련 있는 정보를 전략적으로 고르고, 알맞고 구체적인 출처 자료를 자신의 논증의 일부로 결합합니다. 즉 다음과 같습니다.</p>
      <ul>
        <li><b>출처가 아니라 주장별로 구성하세요.</b> 출처마다 문단 하나(“Source A says … Source B says …”)는 출처 순례입니다. 주장마다 문단 하나에 출처 둘이 대화하게 하는 것이 종합입니다.</li>
        <li><b>출처를 함께 쓰세요.</b> 그림의 두 번째 디딤돌은 입장에 반박하는 출처(A)와 그에 답하는 출처(C)를 짝지어 줍니다. 같은 문단에서 서로 동의하거나, 반대하거나, 한정하는 출처들이 가장 분명한 종합입니다.</li>
        <li><b>주장의 순서를 정하세요.</b> 계획은 폐쇄 찬성 논거에서 그 비용으로, 다시 비용에 답하는 조건으로 나아갑니다. 각 주장은 앞의 주장을 필요로 합니다.</li>
        <li><b>필요한 것만 쓰세요.</b> 여섯 출처를 모두 쓸 필요는 없습니다. 잘 쓴 셋이 언급만 한 여섯보다 낫습니다.</li>
      </ul>
      <p>전환이 흐름을 이어 줍니다. “More visitors do not mean every shop gains.” “The same is true of access.” 하나하나가 다음 주장이 앞의 주장과 어떤 관계인지 말해 줍니다.</p>
`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "모든 디딤돌이 떠받쳐짐",
  },
  {
    kicker: "Q1 · 양적 출처", title: "도표 읽기", sub: "무엇을 재는지, 무엇을 보여 주는지, 무엇을 보여 주지 않는지",
    body: `
      <p class="lede">출처 중 적어도 하나는 도표, 그래프, 표 같은 양적 자료입니다. 글을 읽듯 읽으세요. 누가 만들었는지, 무엇을 주장하는지, 그 수치가 무엇을 뒷받침할 수 있고 없는지입니다.</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>순서대로 읽으세요.</p>
      <ul>
        <li><b>제목과 축.</b> 이 도표는 도로에 있는 사람, 곧 <i>방문객</i>을 셉니다. 매출이나 누가 소비했는지는 재지 않습니다.</li>
        <li><b>비교.</b> 평일과 주말을 따로, 폐쇄 전과 폐쇄 중을 비교합니다.</li>
        <li><b>계산을 해 보세요.</b> 평일: ${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}이고, 이는 ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}입니다. 주말: ${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}, 곧 ${M.pct(M.CH_PCT[1])}입니다. 주말의 증가는 사람 수로도 백분율로도 더 크지만 “double”은 아닙니다.</li>
        <li><b>한계.</b> 시범 운영을 진행한 사무소의 보고서이고, 여름 한 철입니다. 여름은 원래 붐빌 수 있고, 도표에는 비교 대상 거리가 없습니다.</li>
      </ul>
      <p>그런 다음 해설과 함께 증거로 쓰고, 주장은 도표가 보여 주는 범위 안에 두세요.</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>도표를 과장하는 것(“the closure doubled business”)은 도표를 잘못 쓰는 가장 흔한 방법입니다. 옳고 작은 주장이 틀리고 큰 주장보다 나은 증거입니다.</p>
`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "폐쇄 전과 폐쇄 중",
  },
  {
    kicker: "Q1 · 서로 다른 말을 하는 출처", title: "양보와 반박", sub: "옳은 부분은 인정하고, 나머지는 출처로 답하기",
    body: `
      <p class="lede">출처는 서로 다른 말을 할 것이고, 가장 강한 에세이는 그것을 활용합니다. 필자는 맞서는 논증과 모순되는 증거를 논박하거나, 반박하거나, 양보할 때 신뢰성을 높입니다.</p>
      <p>CED는 두 동작을 모두 정의합니다.</p>
      <ul>
        <li><b>양보</b>한다는 것은 경쟁하는 주장의 전부나 일부를 옳다고 받아들이거나, 다른 상황에서는 옳다고 인정하거나, 자신의 논증의 한계를 인정하는 것입니다.</li>
        <li><b>반박</b>한다는 것은 논증과 그 증거에 대해 대비되는 관점을 내놓거나, 경쟁하는 주장의 전부나 일부가 타당하지 않음을 보여 주는 다른 증거를 제시하는 것입니다.</li>
      </ul>
      <p>그림에서 Source A가 여러분의 주장을 밀어서 주장이 기웁니다. 여러분은 일부를 양보하고(쐐기: <i>for most shops</i>), Source C가 되받아칩니다. 주장은 더 좁고 더 안정된 모습으로 다시 섭니다.</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "Atlas에서 작성: 양보한 다음 출처로 반박")}
      <p>눈여겨볼 세 가지가 있습니다.</p>
      <ul>
        <li>양보는 “some may disagree” 같은 모호한 말이 아니라 <b>구체적</b>이고 인용 표시가 되어 있습니다.</li>
        <li>반박은 <b>다른 출처</b>를 써서 둘이 대화합니다. 이것이 종합입니다.</li>
        <li>주장은 <b>한정된</b> 채로 나옵니다. 논증은 계속되는 담론의 일부이므로 효과적인 논증은 절대적인 표현을 피하는 경우가 많습니다. <i>most</i>, <i>often</i>, <i>only if</i> 같은 수식어는 주장을 증거가 뒷받침하는 범위로 한정합니다.</li>
      </ul>
`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "양보하고 반박하기",
  },
  {
    kicker: "Q1 · 채점 기준 B행", title: "B행, 단계별로", sub: "근거와 해설: 0점에서 4점",
    body: `
      <p class="lede">B행은 여섯 점 중 네 점입니다. 한 단계 오를 때마다 출처가 더 필요하고, 무엇보다 더 나은 해설이 필요합니다.</p>
      ${rowB}
      <p>B행은 에세이 전체를 채점합니다. 여기서는 Atlas가 쓴 문단 하나가 계단을 올라가며 단계마다 보여 줍니다. (의사소통을 방해하는 오류가 있는 글은 네 번째 점수를 받을 수 없습니다.)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0: 논지를 되풀이함, 출처 없음")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1: 출처 두 개, 요약함")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2: 출처 세 개, 단순한 설명, 추론 흐름 없음")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3: 주장을 뒷받침하는 세 출처의 구체적 증거, 일부를 설명함")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4: 모든 증거를 설명하고, 문단이 다음 주장으로 이어짐")}
      <p>3에서 4로 갈 때 증거는 거의 바뀌지 않고 해설이 바뀝니다. 3은 자신의 Source C가 반박하는 일반화(“more customers for the town’s businesses”)로 끝납니다. 4는 세부를 하나하나 설명하고 문단을 다음 주장 쪽으로 돌립니다.</p>
`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "B행, 0에서 4까지",
  },
  {
    kicker: "Q1 · 채점 기준 C행", title: "Sophistication", sub: "C행: 논증의 일부인 복합성에 대한 1점",
    body: `
      <p class="lede">C행은 “sophistication of thought and/or a complex understanding of the rhetorical situation”에 1점을 줍니다. 구절 하나가 아니라 논증 전체로 얻습니다.</p>
      <p>종합 에세이에 대한 채점 기준의 판정 규칙은 그것을 얻는 네 가지 방법을 나열합니다.</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>앞의 둘이 종합 에세이에서 가장 확실합니다. 그림에서 입장은 서로 당기는 두 출처(방문객 증가, Source B, 들어갈 길 없음, Source F) 사이에 놓이고, 더 넓은 맥락의 고리가 그 둘레로 넓어집니다. 공공 도로는 누구를 위한 것인가라는 물음입니다.</p>
      <p>응답이 다음과 같으면 점수를 받지 <i>못합니다</i>.</p>
      <ul>
        <li>맥락화를 시도하지만 대체로 포괄적인 일반화(“Throughout history, people have always loved walking”)에 그치는 경우</li>
        <li>다른 논증을 슬쩍 암시만 하는 경우</li>
        <li>논증을 높이지 못하는 복잡한 문장이나 어휘를 쓰는 경우</li>
      </ul>
      <p>그리고 채점 기준의 설명이 있습니다. 세련됨이 학생의 논증의 일부일 때만 점수가 주어지고, 구절이나 언급에 그치면 안 됩니다. 결론의 “however” 하나는 섬세한 논증이 아닙니다. 그 긴장으로 세워지고 문단마다 그 긴장으로 한정되는 입장이 섬세한 논증입니다.</p>
      <p>쟁점의 복합성을 이해하지 못하면 지나친 단순화로 이어집니다. 세련됨은 그 반대입니다. Source B의 방문객과 Source F의 주민이 모두 실재함을 보고, 둘 모두에 답하는 거리를 논증하는 것입니다. <b>한계</b>도 마찬가지입니다. 가장 좋은 출처가 증명하지 못하는 것을 말하는 것입니다.</p>
`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "맥락 속의 긴장",
  },
  {
    kicker: "Q1 · 완성된 에세이", title: "채점한 예시 에세이", sub: "Atlas의 문항, 에세이 한 편, 행별로",
    body: `
      <p class="lede">Main Street 문항에 대해 Atlas가 쓴 에세이로, 약 450단어이며 40분 안에 잘 쓴 응답이 닿을 수 있는 길이입니다. 이어서 행별 점수가 나옵니다.</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "1번째 문단")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "문단 2")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "문단 3")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "문단 4")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "문단 5")}
      <table class="data"><tr><th>행</th><th>점수</th><th>이유</th></tr>
        <tr><td>A 논지</td><td>1점 중 1점</td><td>밑줄 친 문장은 출처가 뒷받침하고 독자가 반론할 수 있는 방어 가능한 한정된 입장(폐쇄하되 접근성을 갖출 때만)을 취합니다. 되풀이도 아니고 “some say”도 아닙니다.</td></tr>
        <tr><td>B 증거와 해설</td><td>4점 중 4점</td><td>여섯 출처를 모두 인용했고, 필요한 것은 최소 세 개입니다. 본문 문단마다 주장 하나를 세우고, 구체적인 증거(수치, 인용한 구절)를 주고, 그것을 설명합니다. 주장들은 하나의 흐름을 이룹니다. 사람들이 온다, 이득은 고르지 않지만 고칠 수 있다, 접근성을 갖춰야 한다.</td></tr>
        <tr><td>C 세련됨</td><td>1점 중 1점</td><td>출처 사이의 긴장(방문객 대 접근성, Okafor 대 Lin)을 글 전체에서 탐구하고, 자신의 가장 좋은 증거의 한계(Source B와 E를 누가, 언제 만들었는지)를 밝히며, 논쟁을 더 넓은 물음, 곧 공공 도로는 누구를 위한 것인가 안에 놓습니다.</td></tr></table>
      <p>${M.EXAM.points}점 중 ${M.EXAM.points}점. 이 에세이가 하지 않는 일에 주목하세요. 출처를 순서대로 요약하지 않고, 도표가 보여 주는 것 이상을 주장하지 않으며, 인용을 그것이 무슨 뜻인지 말하는 문장 없이 두지 않습니다.</p>
`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "6점 중 6점",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Atlas 예시 문항의 출처 여섯 개는 모두 가상입니다. 글 넷, 도표(Source B), 그림(Source E)입니다.", facts: () => [['texts', "A, C, D, F"], ['visual', "B (양적), E"], ["최소한 인용할 것", `${E.minSources}`]] },
  pin: { text: "여러분의 입장: 에세이가 옹호하는 주장. 모든 증거가 여기에 묶입니다.", facts: () => [["A항목", "방어할 수 있는 입장, 1점"]] },
  threads6: { text: "증거로 쓴 출처마다 실이 하나씩 있습니다. 채점 기준의 높은 단계는 최소 세 출처의 구체적 증거를 요구합니다.", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "예시 에세이의 점수, 한 점에 큐브 하나.", facts: () => [["A항목", "1점 중 1점"], ["B항목", "4점 중 4점"], ["C항목", "1점 중 1점"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "고정된 문구: 모든 종합 문항의 틀로, 해마다 같습니다.", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "바뀌는 두 칸: 주제 소개(파랑)와 여러분의 입장이 답해야 하는 구체적 주제(빨강).", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `2부: 에세이 세 편에 ${E.sectionMin}분, ${E.readingMin}분의 읽기 시간 포함.`, facts: () => [["에세이당", `약 ${E.perEssay}분 (CED)`], ['weight', `시험의 ${Math.round(100 * E.weight)}%`]] },
  plan: { text: "Atlas가 제안하는 1번 문항 계획: 읽기 시간에 읽고, 이어서 짧은 계획, 본문, 다시 읽기.", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "영역 전체를 훑는 시계.", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key}, 소개 문장부터 읽음 (가상).`, facts: () => srcFacts(s) }])),
  reading: { text: "소개 문장: 누가 출처를 만들었는지, 어디에 실렸는지, 그래서 어떤 이해관계가 있을 수 있는지.", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "잠정적인 입장에 대한 세 무더기: 뒷받침함, 복잡하게 함, 반박함.", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "출처를 분류할 기준이 되는 잠정적인 입장. 분류하고 나면 바뀔 수 있습니다.", facts: () => [['position', "close Main Street to cars"]] },
  sorted: { text: "입장에 따라 놓인 여섯 출처. Source A와 F는 서로 다른 관점에서 같은 입장을 공유합니다.", facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "문항이 묻는 질문: 도시가 중심 거리를 자동차에 닫아야 하는가.", facts: () => [["이에 답하기", "예, 아니요, 또는 조건부 예/아니요"]] },
  thesis: { text: "의도된 논지. 되풀이는 납작하게 누워 있고, “some say, others say”는 두 곳 사이에서 흔들리며, 방어할 수 있는 입장은 섭니다.", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["A항목", `${t.pts}`]]; } },
  srcB2: { text: "증거로 막 쓰이려는 Source B, 계획 사무소의 도표.", facts: () => srcFacts(S('B')) },
  claim: { text: "여러분의 주장: 입장의 근거. 증거가 묶여야만 섭니다.", facts: () => [['claim', "the closure brings people downtown"]] },
  evthread: { text: "증거. 해설 없이 요약하면 느슨하게 매달립니다. 주장 가까이에 있지만 떠받치지 못합니다.", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "해설로 묶임"]] },
  commentary: { text: "해설: 증거가 무엇을 보여 주는지, 왜 주장을 뒷받침하는지에 대한 여러분의 설명.", facts: () => [['CED', "증거와 주장 사이에 논리적 관계를 세움"]] },
  sentence: { text: "여러분의 문장: 여러분 자신의 말이 출처의 말을 실어 나릅니다.", facts: () => [['rule', "출처를 쓸 때마다 인용 표시를 함"]] },
  borrowed: { text: "출처에서 가져온 부분: 인용(정확한 말), 바꿔 쓰기(여러분의 말로 옮긴 그 생각), 요약(그 핵심을 압축한 것).", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "인용 표시: Source C, 또는 괄호 안의 설명 (Lin article).", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "여섯 출처. 추론 흐름은 필요한 것을 씁니다. 최소 세 개입니다.", facts: s => [["지금까지 인용함", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "추론 흐름: 주장 셋이 각각 다음 주장으로 이어지고, 각각 출처 둘이 떠받칩니다.", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "주장들이 이끄는 논지.", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "출처 하나씩 이어지는 증거의 실.", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B (가상): ${C.title.toLowerCase()}, 폐쇄 전(파랑)과 폐쇄 중(빨강).`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "차이, 곧 폐쇄 중에서 폐쇄 전을 뺀 값과 폐쇄 전에 대한 백분율. 방문객을 재는 것이지 매출이 아닙니다.", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "반대하는 출처로 시험한 여러분의 주장.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "Source A가 반박함: 시범 운영 동안 매출이 줄어든 철물점 주인.", facts: () => srcFacts(S('A')) },
  concede: { text: "양보: 옳은 부분을 인정합니다. 주장은 모든 가게가 아니라 대부분의 가게로 좁혀집니다.", facts: () => [['CED', "경쟁하는 주장의 전부나 일부를 받아들임"]] },
  rebut: { text: "반박: 다른 출처(Lin, Source C)가 반론의 나머지에 답합니다.", facts: () => [['CED', "주장의 일부가 타당하지 않음을 보여 주는 다른 증거"]] },
  stair: { text: "계단으로 나타낸 B행: 한 단계가 채점 기준의 한 구간입니다.", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "증거와 해설이 나아질수록 올라가는 응답.", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "출처 사이의 긴장: 방문객 증가(Source B) 대 도로에 갈 수 없는 주민(Source F).", facts: () => [["C행 경로", M.ROWC[0]]] },
  pin3: { text: "두 출처 사이에 붙들리고 둘 모두에 의해 한정되는 여러분의 입장.", facts: () => [['position', "close it, with access built in"]] },
  ctx: { text: "더 넓은 맥락: 더 큰 물음의 일부로서의 논쟁.", facts: () => [["C행 경로", M.ROWC[1]]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "6단원", title: "글로벌 맥락", sub: "자연 세계, 변화, 그리고 논증 에세이",
    body: `
      <p class="lede">마지막 단원은 세계의 큰 문제(기후, 교통, 역사, 정책)가 이탈리아어권 공동체에 어떻게 닿는지, 그리고 사람들이 그에 대해 무엇을 하는지를 묻습니다.</p>
      <p>핵심 질문: ${it("In che modo i fenomeni globali incidono sulle comunità italofone?")}와 ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")}(세계적 현상은 이탈리아어권 공동체에 어떤 영향을 주며, 이를 이해하고 대응하는 데 개인은 어떤 역할을 합니까?)</p>
      <p>그림은 장소 6곳에 핀을 꽂고, 각 장소를 그곳이 속한 나라와 함께 밝힙니다. 3곳은 이탈리아의 자연이고, 1곳은 스위스와 공유하며, 2곳은 대양 건너에 있습니다. 이탈리아의 역사는 떠남의 역사이기도 하기 때문입니다. 1870년대부터 제1차 세계 대전까지의 대이민 동안 약 천사백만 명의 이탈리아인이 떠났고, 많은 이들이 아르헨티나, 브라질, 미국으로 갔습니다.</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>이 단원이 권하는 맥락은 세계적 소통, 자연 세계, 역사, 정책과 계획, 교통입니다. 이 단원은 과정의 마무리이기도 합니다. 해석에 관한 모든 학습 목표와 <b>논증 에세이</b>가 채점하는 모든 기술을 연습합니다. 이 장의 후반부는 자료에서 최종 원고까지 에세이 한 편을 만듭니다.</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "국내외의 장소 6곳",
  },
  {
    kicker: '6.1 · audio report', title: "두 번 들려주는 음성 보도", sub: "먼저 요지, 그다음 세부 내용과 태도",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>(${p.name === 'first play' ? 'blue' : 'red'}, 그림에서): ${p.listen}. 메모 예: ${p.notes.map(it).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "두 번 듣기, 두 가지 메모",
  },
  {
    kicker: '6.2 · article and chart', title: "기사와 도표", sub: "케이블카, 말과 숫자로",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "케이블카가 비껴간 구역",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "두 자료 연결하기", sub: "기사 속 주장, 차트 속 숫자",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "각 주장과 이어진 숫자",
  },
  {
    kicker: '6.4 · words in context', title: "모르는 단어", sub: "문장이 정의하게 하기",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "단어 주변의 단서",
  },
  {
    kicker: '6.5 · real conditions', title: "일어난다면: se + 현재", sub: "실현될 수 있는 조건",
    body: `
      <p class="lede">논증은 조건 위에서 움직입니다. 이것을 하면 저것이 따라옵니다. 이탈리아어는 ${it('se')}(${it("il periodo ipotetico")}) 뒤의 시제로 조건이 얼마나 가능한지를 나타냅니다.</p>
      <p>일어날 수 있는 <b>현실</b> 조건은 ${it('se')} 뒤에 현재(또는 미래)를 취하고, 결과에는 미래, 명령, 또는 현재를 씁니다: ${it(M.REAL.words.join(' '))}(${M.REAL.en}) 그림에서는 조건(파랑)이 올라가고, 결과(빨강)가 뒤따릅니다.</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")}(미래)</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")}(명령)</li>
        <li>${it("Se piove, il fiume cresce.")}(현재: 늘 일어나는 일)</li>
      </ul>
      <p>이탈리아어는 양쪽에 미래를 쓰기도 합니다. ${it("Se pioverà, annulleremo la gita.")} 절대 하지 않는 것은 ${it('se')} 뒤에 조건법을 놓는 것입니다. ${it("se pioverebbe")}는 전형적인 오류입니다. 에세이에서 현실 조건은 옹호할 수 있는 예측을 만듭니다: ${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "조건, 그다음 결과",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "그렇다면: se + 접속법 반과거", sub: "상상하기, 제안하기, 후회하기",
    body: `
      <p class="lede">지금 사실이 아니거나 가능성이 낮은 <b>가정</b> 조건은 ${it('se')} 뒤에 접속법 반과거(${it("congiuntivo imperfetto")})를 취하고, 결과에는 조건법을 씁니다.</p>
      <p>그림의 레버는 한 문장을 현실에서 가정으로 뒤집습니다. 조건이 먼저 바뀌고, 결과가 뒤따릅니다.</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>사실은 바뀌지 않았고, 사실에 대한 화자의 견해가 바뀌었습니다. 첫 문장은 버스가 더 많아지는 것을 현실의 가능성으로 보고, 둘째 문장은 도시에 없는 것으로 봅니다.</p>
      <p>일어나지 않은 과거에 대한 조건은 접속법 대과거를 취하고, 결과에는 조건법(현재 또는 과거)을 씁니다: ${it(M.PAST.it)}(${M.PAST.en})</p>
      <p>에세이에서 가정은 제안하는 자연스러운 방법입니다. ${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} 언어 통제 항목이 눈여겨보는 구조이기도 합니다.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "레버 하나: 현실 또는 가정",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "접속법 반과거", sub: "거의 모든 동사에 하나의 규칙",
    body: `
      <p class="lede">접속법 반과거는 imperfetto를 바탕으로 만들어지므로 고유한 불규칙 동사가 아주 적습니다.</p>
      <p>${it('imperfetto')}의 어간(${it("parla-vo, ave-vo, dormi-vo")})을 취하고 ${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")}를 붙입니다. 표는 한 번에 한 사람씩 밝힙니다.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>imperfetto 어간이 긴 동사는 그것을 유지합니다: ${it("fare → facevo → facessi")}, ${it("dire → dicevo → dicessi")}, ${it("bere → bevevo → bevessi")}. 진짜 불규칙 동사는 적습니다: ${it("essere → fossi")}, ${it("dare → dessi")}, ${it("stare → stessi")}.</p>
      <p>${it('se')} 말고 나타나는 곳:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "동사 셋, 인칭별로",
  },
  {
    kicker: '6.8 · cohesive devices', title: "접속사", sub: "두 생각 사이의 말",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "같은 절, 다른 관계",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "문제와 세 자료", sub: "음성, 기사, 차트",
    body: `
      <p class="lede">논증 에세이(시험의 15%, 10점, 55분)는 질문 하나와 서로 다른 견해를 가진 자료 3개를 주며, 그중 하나는 두 번 듣는 오디오입니다. 입장을 정하고 세 자료를 모두 써서 옹호합니다.</p>
      <p>시험의 고정된 문구(CED 100쪽)로 된 전체 연습 문제로, Atlas를 위해 쓴 글입니다(도시와 그 수치는 가상입니다). 역사 중심지를 닫는 것은 이탈리아다운 문제입니다. 대부분의 이탈리아 도시에는 개인 차량이 허가를 받아야 하는 ${it('ZTL')}, ${it("zona a traffico limitato")}가 있습니다.</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Fonte 1 듣기", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>어느 편을 고르기 전에 세 자료를 모두 읽고, 각각이 무엇을 위한 것인지 적어 두세요. 오디오는 목소리(상점 주인, 의사, 나이 든 주민)를, 기사는 반론을, 도표는 둘을 시험하는 숫자를 줍니다.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "펼쳐 놓은 세 자료",
  },
  {
    kicker: '6.10 · claims and evidence', title: "주장을 자료에 연결하기", sub: "모든 자료를 쓰고, 모든 주장을 뒷받침하기",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "각 주장과 이어진 근거",
  },
  {
    kicker: '6.11 · organizing the essay', title: "문단별로 본 에세이", sub: "완성된 최종 원고의 예",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "펼쳐 놓은 다섯 문단",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "에세이는 어떻게 채점되는가", sub: `다섯 항목, ${M.TOTAL}점`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "다섯 항목, 10점",
  },
  {
    kicker: "시험 · 논증 에세이", title: "55분", sub: "카운트다운, 두 번 듣기, 계획, 쓰기, 고쳐 쓰기",
    body: `
      <p class="lede">시험에서 에세이는 ${M.MINUTES}분입니다. 오디오가 나오기 전에 ${M.COUNTDOWN}분 카운트다운이 나타나며, 기다리는 동안 문제와 글로 된 두 자료를 읽습니다.</p>
      <p>그림은 시계를 제안된 계획을 따라 걷게 합니다(Atlas의 배분이며, 카운트다운만 College Board의 것입니다).</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min}분</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>카운트다운 동안 글로 된 자료마다 쓸 수 있는 사실 하나와 반박해야 할 사실 하나에 밑줄을 그으세요.</li>
        <li>두 번 듣는 시간을 보도 페이지에서처럼 쓰세요. 먼저 요지, 그다음 세부 사항과 화자의 태도입니다.</li>
        <li>쓰기 전에 종이에 계획하세요. 한 문장의 입장, 주장 3개, 각각의 자료, 양보 하나.</li>
        <li>처음부터 이탈리아어로 쓰세요. 영어에서 번역하면 시간이 들고 언어 통제 항목에서 드러납니다.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "계획을 따라 움직이는 시계",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 유럽과 아메리카: 이탈리아와 이탈리아 이민자들이 정착한 나라들.", facts: () => [["표시한 장소", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "시간 띠를 따라 두 번 재생되는 녹음: 첫 번째 듣기(파란색)는 요지, 두 번째 듣기(빨간색)는 세부 내용과 태도.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "두 번째 듣기" : 'first play']]; } },
  radio: { text: "오디오 보도: 베네치아, 만조, MOSE 방벽(Atlas를 위해 쓴 글).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "각 구역에서 중심까지 걸리는 시간(분), 케이블카 전(종이)과 후(파랑)(가상).", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "역이 없는 구역: 변화가 거의 없음. 기사의 불평을 숫자로 나타낸 것.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after}분`]]; } },
  cable: { text: "케이블카: 비탈 구역들을 지하철에 잇는 4개의 역.", facts: () => [['stations', '4']] },
  ties: { text: "기사의 각 주장이 그것을 뒷받침하는 차트의 행과 이어짐.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "모르는 단어(빨간색)와 그 단서(파란색): 얼마나 오래 가는지, 무엇을 일으키는지.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "현실 조건: se + 현재, 그다음 미래. 일어날 수 있습니다.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "같은 문장, 현실 또는 가정: se + 접속법 반과거, 그다음 조건법.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "화자의 선택: 조건을 가능한 것으로 볼 것인가, 그렇지 않은 것으로 볼 것인가.", facts: () => [['real', "se + 현재"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "접속법 반과거: imperfetto의 어간 더하기 -ssi, -ssi, -sse, -ssimo, -ste, -ssero.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "두 절 사이의 연결어: 바꾸면 관계가 바뀝니다.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "에세이 문제: 이에 대해 입장을 정하세요.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "세 자료: 음성 보도(두 번 들려줌), 의견 기사, 차트.", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "세 주장, 각각 그것을 뒷받침하는 자료와 이어짐. 모든 자료를 적어도 한 번 사용.", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "에세이의 다섯 문단, 순서대로.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `채점 지침의 다섯 항목, 모두 ${M.TOTAL}점.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES}분: ${M.COUNTDOWN}분 카운트다운, 그다음 제안된 계획.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "시계의 현재 위치.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};

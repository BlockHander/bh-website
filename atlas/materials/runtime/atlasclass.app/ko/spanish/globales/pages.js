// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "6단원", title: "글로벌 맥락", sub: "자연 세계, 변화, 그리고 논증 에세이",
    body: `
      <p class="lede">마지막 단원은 세계의 큰 문제들(기후, 교통, 역사, 정책)이 스페인어권 공동체에 어떻게 닿는지, 그리고 사람들이 그에 대해 무엇을 하는지 묻습니다.</p>
      <p>핵심 질문: ${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")}와 ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")} (세계적 현상은 스페인어권 공동체에 어떤 영향을 미치며, 개인은 그것을 이해하고 대응하는 데 어떤 역할을 하는가?)</p>
      <p>그림은 자연 세계의 여섯 곳을 꽂고, 각각을 그곳이 속한 나라와 함께 밝힙니다:</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>이 단원이 권하는 맥락은 세계적 소통, 자연 세계, 역사, 정책과 계획, 교통입니다. 또한 이 과목의 마무리이기도 합니다: 모든 해석 학습 목표와 <b>논증 에세이</b>가 채점하는 모든 기능을 연습합니다. 이 장의 후반부는 자료에서 최종 원고까지 에세이 하나를 쌓아 갑니다.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "여섯 곳, 여섯 나라",
  },
  {
    kicker: '6.1 · audio report', title: "두 번 들려주는 음성 보도", sub: "먼저 요지, 그다음 세부 내용과 태도",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>(${p.name === 'first play' ? 'blue' : 'red'}, 그림에서): ${p.listen}. 메모 예: ${p.notes.map(es).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "두 번 듣기, 두 가지 메모",
  },
  {
    kicker: '6.2 · article and chart', title: "기사와 도표", sub: "케이블카, 말과 숫자로",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "케이블카가 놓친 동네",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "두 자료 연결하기", sub: "기사 속 주장, 차트 속 숫자",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "각 주장과 이어진 숫자",
  },
  {
    kicker: '6.4 · words in context', title: "모르는 단어", sub: "문장이 정의하게 하기",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "단어 주변의 단서",
  },
  {
    kicker: '6.5 · real conditions', title: "일어난다면: si + 현재형", sub: "실현될 수 있는 조건",
    body: `
      <p class="lede">논증은 조건 위에서 움직입니다: 이것을 하면 저것이 따른다. 스페인어는 ${es('si')} 뒤의 시제로 조건이 얼마나 가능성 있는지 표시합니다.</p>
      <p>일어날 수 있는 <b>현실적</b> 조건은 ${es('si')} 뒤에 현재형을 쓰고, 결과에는 미래형(또는 명령문이나 현재형)을 씁니다: ${es(M.REAL.words.join(' '))} (${M.REAL.en}) 그림에서 조건(파랑)이 올라오고 결과(빨강)가 뒤따릅니다.</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")} (미래형)</li>
        <li>${es("Si ves basura en la playa, recógela.")} (명령문)</li>
        <li>${es("Si llueve, el río crece.")} (현재형: 늘 일어나는 일)</li>
      </ul>
      <p>${es('si')} 바로 뒤에는 미래형이나 현재 접속법을 쓰지 않습니다: ${es("si lloverá")}와 ${es("si llueva")}는 둘 다 틀립니다. 에세이에서 현실적 조건은 옹호할 수 있는 예측을 만듭니다: ${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "조건, 그다음 결과",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "그렇다면: si + 불완료 접속법", sub: "상상하기, 제안하기, 후회하기",
    body: `
      <p class="lede">지금 사실이 아니거나 가능성이 낮은 <b>가정적</b> 조건은 ${es('si')} 뒤에 불완료 접속법을 쓰고, 결과에는 조건법을 씁니다.</p>
      <p>그림의 레버는 문장 하나를 현실에서 가정으로 바꿉니다. 먼저 조건이 바뀌고, 그다음 결과가 바뀝니다:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>사실은 바뀌지 않았고, 그것을 보는 화자의 시각이 바뀌었습니다. 첫 문장은 더 많은 버스를 현실의 가능성으로, 두 번째 문장은 도시에 없는 것으로 다룹니다.</p>
      <p>일어나지 않은 과거에 대한 조건은 과거완료 접속법을 쓰고, 보통 결과에는 조건 완료를 씁니다: ${es(M.PAST.es)} (${M.PAST.en})</p>
      <p>에세이에서 가정은 제안하는 자연스러운 방식입니다: ${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} 또한 언어 통제 항목이 눈여겨보는 구조입니다.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "레버 하나: 현실 또는 가정",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "접속법 반과거", sub: "모든 동사에 하나의 규칙",
    body: `
      <p class="lede">불완료 접속법에는 자체적인 불규칙 동사가 없습니다: 부정과거의 불규칙을 빌려 옵니다.</p>
      <p>부정과거의 ${es('ellos')} 형태를 가져와 ${es('-ron')}를 떼고 ${es("-ra, -ras, -ra, -ramos, -rais, -ran")}를 붙입니다. ${es('nosotros')} 형태에는 악센트 부호를 씁니다. 칠판은 한 번에 한 사람씩 밝힙니다:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>두 번째 어미 세트(${es("-se, -ses, -se, -semos, -seis, -sen")}: ${es("hablase, tuviese")})는 뜻이 같고 스페인과 글에서 흔합니다.</p>
      <p>${es('si')} 외에 나타나는 곳:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "동사 셋, 인칭별로",
  },
  {
    kicker: '6.8 · cohesive devices', title: "접속사", sub: "두 생각 사이의 말",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "같은 절, 다른 관계",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "문제와 세 자료", sub: "음성, 기사, 차트",
    body: `
      <p class="lede">논증 에세이(시험의 15%, 10점, 55분)는 질문 하나와 서로 다른 견해를 가진 세 자료를 줍니다. 그중 하나는 두 번 듣는 오디오입니다. 입장을 정하고 세 자료를 모두 써서 옹호합니다.</p>
      <p>Atlas를 위해 쓴 전체 연습 문제입니다(도시와 수치는 가상입니다):</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Fuente 1 듣기", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>편을 정하기 전에 세 자료를 모두 읽고, 각각의 쓸모를 적어 두세요: 오디오는 목소리(가게 주인, 의사들, 나이 든 주민)를, 기사는 반론을, 도표는 둘을 시험하는 수치를 줍니다.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "펼쳐 놓은 세 자료",
  },
  {
    kicker: '6.10 · claims and evidence', title: "주장을 자료에 연결하기", sub: "모든 자료를 쓰고, 모든 주장을 뒷받침하기",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "각 주장과 이어진 근거",
  },
  {
    kicker: '6.11 · organizing the essay', title: "문단별로 본 에세이", sub: "완성된 최종 원고의 예",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "펼쳐 놓은 다섯 문단",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "에세이는 어떻게 채점되는가", sub: `다섯 항목, ${M.TOTAL}점`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "다섯 항목, 10점",
  },
  {
    kicker: "시험 · 논증 에세이", title: "55분", sub: "카운트다운, 두 번 듣기, 계획, 쓰기, 고쳐 쓰기",
    body: `
      <p class="lede">시험에서 에세이는 ${M.MINUTES}분입니다. 오디오가 재생되기 전에 ${M.COUNTDOWN}분 카운트다운이 나타납니다: 기다리는 동안 문제와 두 글 자료를 읽으세요.</p>
      <p>그림은 시계가 권장 계획을 따라 걷는 모습을 보여 줍니다(Atlas의 배분이며, 카운트다운만 College Board의 것입니다):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min}분</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>카운트다운 동안 각 글 자료에서 쓸 수 있는 사실 하나와 반박해야 할 사실 하나에 밑줄을 그으세요.</li>
        <li>두 번의 듣기는 보도 쪽에서 했듯이 쓰세요: 먼저 요지, 그다음 세부 사항과 화자들의 태도.</li>
        <li>쓰기 전에 종이에 계획하세요: 한 문장의 입장, 세 가지 주장, 각각의 자료, 양보 하나.</li>
        <li>처음부터 스페인어로 쓰세요. 영어에서 번역하면 시간이 들고 언어 통제 항목에서 티가 납니다.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "계획을 따라 움직이는 시계",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 대서양 세계: 유럽, 아프리카, 아메리카.", facts: () => [["표시한 장소", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "시간 띠를 따라 두 번 재생되는 녹음: 첫 번째 듣기(파란색)는 요지, 두 번째 듣기(빨간색)는 세부 내용과 태도.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "두 번째 듣기" : 'first play']]; } },
  radio: { text: "오디오 보도: 물을 빙하에서 얻던 마을(Atlas를 위해 씀, 볼리비아 사람들의 목소리).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "각 동네에서 중심까지의 시간(분), 케이블카 전(종이)과 후(파랑)(가상).", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "La Quebrada: 역이 없어서 거의 변화가 없음. 기사의 불만을 수치로 나타낸 것.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after}분`]]; } },
  cable: { text: "케이블카: 산비탈 동네들을 지하철과 잇는 네 개의 역.", facts: () => [['stations', '4']] },
  ties: { text: "기사의 각 주장이 그것을 뒷받침하는 차트의 행과 이어짐.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "모르는 단어(빨간색)와 그 단서(파란색): 얼마나 오래 가는지, 무엇을 일으키는지.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "현실적 조건: si + 현재형, 그다음 미래형. 일어날 수 있음.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "같은 문장, 현실 또는 가정: si + 불완료 접속법, 그다음 조건법.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "화자의 선택: 조건을 가능한 것으로 볼 것인가, 그렇지 않은 것으로 볼 것인가.", facts: () => [['real', "si + 현재형"], ['hypothetical', "si + 불완료 접속법"]] },
  conj: { text: "불완료 접속법: 부정과거의 ellos 형태에서 -ron을 떼고 -ra를 붙임.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "두 절 사이의 연결어: 바꾸면 관계가 바뀝니다.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "에세이 문제: 이에 대해 입장을 정하세요.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "세 자료: 음성 보도(두 번 들려줌), 의견 기사, 차트.", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "세 주장, 각각 그것을 뒷받침하는 자료와 이어짐. 모든 자료를 적어도 한 번 사용.", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "에세이의 다섯 문단, 순서대로.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `채점 지침의 다섯 항목, 모두 ${M.TOTAL}점.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES}분: ${M.COUNTDOWN}분 카운트다운, 그다음 제안된 계획.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "시계의 현재 위치.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="es"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="es">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fuente 1), in Spain's Spanish: written for Atlas, the teacher hypothetical
const FUENTE1 = [
  ['A', "En muchas escuelas se debate si los teléfonos móviles deben quedarse fuera del aula."],
  ['B', "Desde que guardamos los móviles al empezar la clase, los alumnos se concentran más. Pero cuando necesitamos buscar algo, los sacamos con permiso."],
  ['A', "Algunos padres, sin embargo, quieren que sus hijos puedan llamarlos en caso de emergencia."],
];

export const PAGES = [
  {
    kicker: "4장", title: "과학과 기술", sub: "문맥 속 단어, 연결된 자료, 그리고 에세이",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Spanish-speaking communities, and it asks more of your Spanish: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${es("¿Qué factores impulsan la innovación y los descubrimientos?")} (What drives innovation and discovery?), ${es("¿Cómo mejora la tecnología las comunicaciones globales?")}, and ${es("¿Qué impacto social tienen los avances científicos y tecnológicos?")}</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${es(s.es)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${es(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "하나의 입장 아래 세 개의 자료",
  },
  {
    kicker: '4.1 · words in context', title: "문맥으로 단어 알아내기", sub: "이웃 단어로 모르는 단어 읽어내기",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${es(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => es(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${es("Regar")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${es('riegan')} sits after a plural subject and ends in <i>-an</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${es('porque')}, ${es('pero')}, ${es("en cambio")}, ${es("es decir")} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${es("el riego")}, irrigation).</li>
      </ul>
      <p>Word-in-context questions look like ${es("¿Qué significa la palabra «riegan» en el contexto del artículo?")} or ${es("¿Qué quiere decir la expresión «…»?")} The right choice fits <i>this</i> sentence; a choice that is a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "이웃 단어가 그 단어를 알려 준다",
  },
  {
    kicker: '4.2 · word formation', title: "단어 분해하기", sub: "접두사, 어근, 어미",
    body: `
      <p class="lede">전문 스페인어는 한 번 배우면 어디서나 읽을 수 있는 부분들로 만들어집니다.</p>
      <p>그림은 세 단어를 나누며, 접두사는 빨강, 어근은 파랑으로 나타냅니다:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>이 단원의 읽기 자료에서 가장 많은 일을 하는 부분들:</p>
      ${table(M.AFFIX, ['part', 'means', "예를 들면"])}
      <p>본 적 없는 단어, 예를 들어 ${es('reutilizable')}는 ${es('re-')} (다시) + ${es('utiliz-')} (사용) + ${es('-able')}로 갈라집니다: 재사용할 수 있는. 이를 지난 쪽의 문맥 단서와 결합하면 대부분의 새 단어가 뜻을 내놓습니다.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "접두사, 어근, 어미",
  },
  {
    kicker: '4.3 · cognates', title: "동족어와 가짜 친구", sub: "영어와 닮은 단어가 도움이 될 때와 속일 때",
    body: `
      <p class="lede">과학과 기술에는 동계어가 가득합니다. 둘 다 라틴어나 그리스어에서 왔기 때문에 영어와 닮은 스페인어 단어입니다. 대부분은 도움이 되지만 몇몇은 오해를 부릅니다.</p>
      <p>그림에서 각 스페인어 단어는 영어와 닮은 단어와 이어집니다. 진짜 동계어는 파랑으로, 거짓 동계어는 빨강으로 바뀌며 실제 뜻이 나타납니다:</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ["에스파냐어", "닮은 영어 단어", 'means'])}
      <p>계속해서 나오는 거짓 동계어:</p>
      ${table(M.FALSE)}
      <p>시험에서 오답 선택지는 흔히 거짓 친구입니다: 글이 “current”(현재의)를 뜻하는데 ${es('actual')}를 “actual”로 읽게 하는 선택지입니다. 동계어 때문에 문장이 이상해지면 다른 뜻을 시험해 보세요.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "진짜와 가짜 닮은꼴",
  },
  {
    kicker: '4.4 · article and chart', title: "기사와 도표 연결하기", sub: "같은 사실을 말과 숫자로",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${es("casi ocho de cada diez alumnos")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${es("Según el gráfico, …")} reads one number; ${es("Según el artículo y el gráfico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${es("casi ocho de cada diez")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${es(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "문장과 연결된 막대",
  },
  {
    kicker: '4.5 · the interview', title: "인터뷰 듣기", sub: "질문과 답, 서로 이어서",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "인터뷰 듣기", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es("regaba a ojo")}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es("unos sensores miden la humedad del suelo")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es("las cooperativas")} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es("¿Por qué decidió la ingeniera crear la aplicación?")} (cause), ${es("¿Cómo resuelve el problema del costo?")} (connection), and one that goes beyond: ${es("¿Qué pregunta sería apropiada para continuar la entrevista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "질문, 답, 질문, 답",
  },
  {
    kicker: '4.6 · instructional guidance', title: "지시와 조언", sub: "단계를 듣고, 단계를 말하기",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: "지시 듣기", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es("¿Qué se debe hacer primero?")} or ${es("¿Qué recomienda la grabación que NO hagas?")} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es("por último")}, ${es("antes de")}, ${es("en cuanto")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es("Te recomiendo que…")}, ${es("Es mejor que…")}, ${es('Deberías…')} (you should), ${es("Si yo fuera tú, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "다섯 단계, 순서대로",
  },
  {
    kicker: '4.7 · commands', title: "명령형", sub: "tú와 usted, 긍정과 부정",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tú, affirmative</b>: the él/ella form of the present: ${es('apaga')}, ${es('guarda')}. Eight short irregulars: ${M.IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</li>
        <li><b>Tú, negative</b>, and <b>both usted forms</b>: the present subjunctive (two pages on): ${es("no apagues")}, ${es('apague')}, ${es("no apague")}. Spelling keeps the sound: ${es('apagar')} → ${es('apague')}, ${es('buscar')} → ${es('busque')}.</li>
        <li><b>Pronouns</b> attach to the end of an affirmative command and go before a negative one: ${es("Apágalo")}, ${es("No lo apagues")}. The attached form needs a written accent to keep its stress.</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${es('tú')}; a teacher, an official or the reader of a formal text gets ${es('usted')}. Printed instructions often use ${es('usted')} or the infinitive (${es("No fumar")}).</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "명령 네 행",
  },
  {
    kicker: '4.8 · the subjunctive', title: "권고 뒤의 접속법", sub: "트리거가 절을 뒤집는다",
    body: `
      <p class="lede">어떤 동사와 표현은 스위치를 켭니다: 그 뒤 절의 동사가 접속법이 됩니다.</p>
      <p>그림에는 레버가 넷 있습니다. 셋은 당겨져 절의 동사가 ${es(M.CLAUSE.ind)}에서 ${es(M.CLAUSE.subj)}(빨강)로 바뀌고, 넷째는 꺼진 채로 있어 동사는 직설법(파랑)으로 남습니다:</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>이 단원의 유발어</b>: 권고와 요청(${es("recomendar, aconsejar, pedir, sugerir que")}), 소망(${es("querer, esperar, preferir que")}), 비인칭 판단(${es("es importante, es necesario, es mejor, es posible que")}).</li>
        <li><b>두 주어.</b> 스위치는 절에 새 주어가 있을 때만 작동합니다: ${es("Quiero que apagues el celular")}이지만 ${es("Quiero apagar el celular")}.</li>
        <li><b>사실은 직설법을 유지합니다</b>: ${es("es verdad que")}, ${es("es cierto que")}, ${es("sé que")}.</li>
      </ul>
      <p>만드는 법: 현재형의 yo 형을 가져와 <i>-o</i>를 떼고 모음을 바꿉니다(-ar 동사는 <i>e</i>, -er와 -ir 동사는 <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "yo, 현재형", 'subjunctive'])}
      <p>여섯 개의 불규칙: ${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "스위치를 누르면 법이 바뀐다",
  },
  {
    kicker: '4.9 · se', title: "Se: 특정한 사람이 아닌 누군가", sub: "비인칭과 수동의 se",
    body: `
      <p class="lede">과학과 기술 분야의 스페인어는 행위를 누가 하는지 흔히 생략합니다. ${es("Se")}가 그 방법입니다.</p>
      <p>명사가 있으면 동사는 gustar처럼 명사에 일치합니다. 그림에서 명사(파랑)가 복수가 되면 동사(빨강)가 따라갑니다: ${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>수동의 se</b>: ${es("se + verb + noun")}, 동사는 단수나 복수로 일치합니다: ${es("se necesitan voluntarios")}.</li>
        <li><b>비인칭의 se</b>: 명사가 없고 동사는 항상 단수입니다: ${es("se trabaja mucho")}, ${es("se dice que…")} (사람들은 ~라고 말한다).</li>
      </ul>
      <p>읽기 요령: 기사에서 ${es("se descubrió")}, ${es("se desarrolló")}, ${es("se espera")}는 누가 했는지 밝히지 않고 발견되었거나 개발되었거나 기대되는 것을 전합니다. 누가 했는지 묻는 문제는 글에 답이 없을 수 있고, 그럴 때 정답은 그렇게 말합니다.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "동사가 명사를 따른다",
  },
  {
    kicker: '4.10 · integrating sources', title: "세 자료 모두 쓰기", sub: "자신의 입장을 위한 근거, 출처와 함께",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: "Fuente 1 듣기", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es("La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).")}</li>
        <li><b>Paraphrase</b>: ${es("Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).")}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es("según, afirma, explica, señala, sostiene, muestra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "모든 자료가 주장에 연결됨",
  },
  {
    kicker: '4.11 · organization', title: "에세이 구성하기", sub: "다섯 문단, 하나의 입장",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.es}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="es">Hoy casi todos los estudiantes llevan un celular en el bolsillo. Aunque el teléfono puede distraer, creo que las escuelas deben limitar su uso, no prohibirlo, porque también sirve para aprender.</blockquote>
      <blockquote lang="es">Es cierto que el celular distrae: según la encuesta de Valparaíso (Fuente 3), el ${M.SURVEY.rows[0][1]} % de los estudiantes lo usa para enviar mensajes durante las clases. Sin embargo, el mismo gráfico muestra que el ${M.SURVEY.rows[2][1]} % lo usa para buscar información, y en el artículo (Fuente 2) algunos alumnos explican que lo necesitan para buscar palabras. Por lo tanto, una regla clara, como guardar el móvil y sacarlo con permiso (Fuente 1), es mejor que una prohibición total.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${es("por lo tanto")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "문단별로 본 에세이",
  },
  {
    kicker: '4.12 · cohesive devices', title: "생각 연결하기", sub: "다음에 올 내용을 독자에게 알려 주는 전환 표현",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es("Aunque")} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es("aunque el celular distrae")} (it does), ${es("aunque el celular distraiga")} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "하나의 연결어, 네 가지 방향",
  },
  {
    kicker: "시험 · 논증 에세이", title: "에세이는 어떻게 채점되는가", sub: "다섯 행, 열 점",
    body: `
      <p class="lede">1부의 3번 문제: ${M.ESSAY.minutes}분, 시험의 ${M.ESSAY.weight}, 다섯 항목으로 ${M.ESSAY.points}점 채점.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "최고 점수의 조건"])}
      <p>그림은 표본 에세이 하나의 채점표를 채웁니다: ${M.ESSAY.points}점 만점에 ${M.SCORED.reduce((a, b) => a + b, 0)}점. 입장이 분명했고, 세 자료를 모두 썼고, 주장을 설명했지만, 구성과 언어 통제에서 점수를 놓쳤습니다.</p>
      <p>시험 날 이 과제가 진행되는 방식:</p>
      <ul>
        <li>오디오가 재생되기 전 ${M.ESSAY.countdown}분 카운트다운 동안 문제와 인쇄된 두 자료를 읽습니다.</li>
        <li>오디오 자료는 ${M.ESSAY.plays}번 재생됩니다. 처음에는 요지를, 두 번째에는 세부 사항과 수치를 메모하세요.</li>
        <li>A 항목에 대한 CED의 지침: 단서를 단 입장(‘경우에 따라 …’)도 문제에 답하면 점수를 받고, 영어로 쓴 에세이는 아무것도 받지 못합니다.</li>
        <li>B 항목은 입장을 뒷받침하는 데 쓴 자료를 세므로, 요약만 한 자료는 논의한 자료보다 도움이 덜 됩니다.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "행별로 채워지는 채점 기준표",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "논증 에세이의 세 자료: 두 번 들려주는 음성 보도, 기사, 차트. B행: 자료 둘이면 1점, 셋이면 2점.", facts: s => [["주장에 연결됨", `3개 중 ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}개`]] },
  position: { text: "입장: 문제에 대한 하나의 분명한 답, 주장들이 떠받침(A행, 1점).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "모르는 단어가 하나 있는 문장. 이웃 단어들이 단서입니다. 주제, 문법, 원인을 나타내는 단어.", facts: () => [["영어로", M.CONTEXT.en]] },
  unknown: { text: `모르는 단어: riegan, regar에서 온 것으로 물을 주다 또는 관개하다.`, facts: () => [["읽는 단서", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "영어와 닮은 단어와 이어진 스페인어 단어. 진짜 동계어(파랑)는 뜻이 같고, 거짓 동계어(빨강)는 그렇지 않습니다.", facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: "Atlas를 위해 쓴 기사이며 학교는 가상이다. 2번 문장이 차트가 측정하는 문장이다.", facts: () => [["연결된 문장", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `설문(가상): ${M.SURVEY.place}. 복수 응답이 허용되었습니다.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "연결: 기사의 “casi ocho de cada diez”는 도표의 첫 막대입니다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "라디오 진행자와 엔지니어, Atlas를 위해 썼고 아르헨티나 사람들의 목소리.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "인터뷰의 발언 순서. 질문은 파랑, 답은 종이색.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "명령문으로 된 지시를 순서대로. 부정 명령문(빨강)은 접속법을 씁니다.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "명령문: tú 긍정은 현재형의 él 형태이고, tú 부정과 usted의 두 형태는 현재 접속법입니다.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "유발어: 권고, 소망, 판단은 다음 절을 접속법으로 만들고, 사실의 진술은 그렇지 않습니다.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "트리거 뒤의 절. 동사만 법이 바뀌고 나머지는 그대로입니다.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "수동의 se: 동사는 뒤따르는 명사에 일치합니다.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "다섯 문단으로 된 에세이: 입장이 담긴 서론, 자료를 쓰는 세 본론 문단, 결론.", facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: "연결어는 다음 문장이 무엇을 할지 독자에게 알려 줍니다. 덧붙이기, 대조, 결론, 예시.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Argumentative Essay의 채점 기준표: A행부터 E행까지, ${M.ESSAY.points}점.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};

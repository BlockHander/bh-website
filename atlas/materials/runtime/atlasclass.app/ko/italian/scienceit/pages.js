// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="it"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="it">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fonte 1): written for Atlas, the teacher hypothetical
const FONTE1 = [
  ['A', "In molte scuole si discute se i cellulari debbano restare fuori dall’aula."],
  ['B', "Da quando mettiamo via i telefoni all’inizio della lezione, i ragazzi si concentrano di più. Ma quando dobbiamo cercare qualcosa, li tiriamo fuori con il permesso."],
  ['A', "Alcuni genitori, però, vogliono che i figli possano chiamarli in caso di emergenza."],
];

export const PAGES = [
  {
    kicker: "4장", title: "과학과 기술", sub: "문맥 속 단어, 연결된 자료, 그리고 에세이",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Italian-speaking communities, and it asks more of your Italian: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Science is part of Italian culture’s products: Alessandro Volta’s electric pile, announced in 1800 (the <i>volt</i> is named for him); Guglielmo Marconi’s radio, which won him a share of the 1909 Nobel Prize in Physics; Olivetti’s Programma 101, a desktop computer shown in New York in 1965.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${it(s.it)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${it(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "하나의 입장 아래 세 개의 자료",
  },
  {
    kicker: '4.1 · words in context', title: "문맥으로 단어 알아내기", sub: "이웃 단어로 모르는 단어 읽어내기",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${it(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => it(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${it("Irrigare")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${it('irrigano')} follows a plural subject and ends in <i>-ano</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${it('perché')}, ${it('ma')}, ${it('invece')}, ${it('cioè')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${it('l’irrigazione')}).</li>
      </ul>
      <p>Word-in-context questions look like ${it("Che cosa significa la parola «irrigano» nel contesto dell’articolo?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "이웃 단어가 그 단어를 알려 준다",
  },
  {
    kicker: '4.2 · word formation', title: "단어 분해하기", sub: "접두사, 어근, 어미",
    body: `
      <p class="lede">기술 이탈리아어는 한 번 배워 두면 어디서나 읽을 수 있는 부품으로 만들어집니다.</p>
      <p>그림은 세 단어를 쪼갭니다. 접두사는 빨강, 어근은 파랑입니다.</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>이 단원의 읽기 자료에서 가장 많이 쓰이는 부품:</p>
      ${table(M.AFFIX, ['part', 'means', "예를 들면"])}
      <p>${it('riutilizzabile')}처럼 한 번도 본 적 없는 단어도 ${it('ri-')}(다시) + ${it('utilizz-')}(사용) + ${it('-abile')}로 나뉩니다. 재사용 가능한. 이탈리아어는 크기와 느낌을 바꾸는 어미도 좋아합니다. ${it("il telefonino")}(휴대폰, 문자 그대로는 작은 전화), ${it("il portone")}(커다란 현관문), ${it("una casetta")}. 이것을 지난 쪽의 문맥 단서와 합치면 대부분의 새 단어는 스스로 뜻을 드러냅니다.</p>
`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "접두사, 어근, 어미",
  },
  {
    kicker: '4.3 · cognates', title: "동족어와 가짜 친구", sub: "영어와 닮은 단어가 도움이 될 때와 속일 때",
    body: `
      <p class="lede">과학과 기술에는 동족어가 가득합니다. 둘 다 라틴어나 그리스어에서 왔기 때문에 영어 단어와 닮아 보이는 이탈리아어 단어입니다. 대부분 도움이 되지만 몇몇은 오해하게 만듭니다(${it("i falsi amici")}).</p>
      <p>그림에서는 각 이탈리아어 단어가 영어에서 닮은 단어와 연결됩니다. 진짜 동족어는 파랗게, 가짜는 실제 뜻과 함께 빨갛게 변합니다.</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["이탈리아어", "닮은 영어 단어", 'means'])}
      <p>자꾸 나오는 가짜 친구:</p>
      ${table(M.FALSE)}
      <p>시험의 오답 선택지는 흔히 가짜 친구입니다. 본문이 “현재의”라는 뜻인데 ${it('attuale')}를 “actual(실제의)”로 읽는 선택지가 그 예입니다. 동족어 때문에 문장이 이상해지면 다른 뜻을 시험해 보세요.</p>
`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "진짜와 가짜 닮은꼴",
  },
  {
    kicker: '4.4 · article and chart', title: "기사와 도표 연결하기", sub: "같은 사실을 말과 숫자로",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${it("quasi otto studenti su dieci")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${it("Secondo il grafico, …")} reads one number; ${it("Secondo l’articolo e il grafico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${it("quasi otto su dieci")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${it(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "문장과 연결된 막대",
  },
  {
    kicker: '4.5 · the interview', title: "인터뷰 듣기", sub: "질문과 답, 서로 이어서",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "인터뷰 듣기", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "질문, 답, 질문, 답",
  },
  {
    kicker: '4.6 · instructional guidance', title: "지시와 조언", sub: "단계를 듣고, 단계를 말하기",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "지시 듣기", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "다섯 단계, 순서대로",
  },
  {
    kicker: '4.7 · the imperative', title: "명령형", sub: "tu와 Lei, 긍정과 부정",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tu, affirmative</b>: like the present tense (${it("spegni, dormi")}), except that -are verbs end in <i>-a</i>: ${it("salva, guarda")}. Short irregulars: ${M.IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</li>
        <li><b>Tu, negative</b>: ${it('non')} + the infinitive: ${it("non spegnere, non salvare, non fare")}. This is the form students most often get wrong.</li>
        <li><b>Lei</b>, affirmative and negative: the present subjunctive (two pages on): ${it("spenga, non spenga")}.</li>
        <li><b>Pronouns</b> attach to the end of a tu command (${it('Spegnilo!')}, and with the short forms the consonant doubles: ${it('Dimmi!')}, ${it("Fammi vedere")}) but go before a Lei command: ${it("Lo spenga, per favore.")}</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${it('tu')}; a teacher, an official or the reader of a formal text gets ${it("Lei")}. Printed instructions and signs often use the infinitive: ${it("Non fumare")}, ${it("Spegnere il cellulare")}.</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "명령 네 행",
  },
  {
    kicker: '4.8 · the subjunctive', title: "권고 뒤의 접속법", sub: "트리거가 절을 뒤집는다",
    body: `
      <p class="lede">어떤 동사와 표현은 스위치를 켭니다. 그 뒤 절의 동사가 접속법이 됩니다(${it("il congiuntivo")}).</p>
      <p>그림에는 레버가 네 개 있습니다. 세 개는 당겨져 있고 절의 동사가 ${it(M.CLAUSE.ind)}에서 ${it(M.CLAUSE.subj)}(빨강)로 바뀝니다. 네 번째는 꺼진 채여서 동사는 직설법(파랑)으로 남습니다.</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>이 단원의 <b>트리거</b>: 조언과 요청(${it("consigliare, chiedere, suggerire che")}), 바람(${it("volere, sperare, preferire che")}), 비인칭 판단(${it("è importante, è necessario, è meglio, bisogna che")}).</li>
        <li><b>주어가 둘</b>. 스위치는 절에 새로운 주어가 있을 때만 작동합니다: ${it("Voglio che tu spenga il cellulare")}, 그러나 ${it("Voglio spegnere il cellulare")}.</li>
        <li><b>사실은 직설법</b>으로 씁니다: ${it("so che")}, ${it("è vero che")}, ${it("è chiaro che")}.</li>
        <li>단수 세 형태가 같기(${it("che io parli, che tu parli, che lui parli")}) 때문에 이탈리아어는 흔히 주어 대명사를 그대로 둡니다: ${it("che tu")}.</li>
      </ul>
      <p>만드는 법: 현재형의 io 형태에서 <i>-o</i>를 떼고 모음을 바꿉니다(-are 동사는 <i>i</i>, -ere와 -ire 동사는 <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io, 현재형", 'congiuntivo'])}
      <p>불규칙형: ${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</p>
`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "스위치를 누르면 법이 바뀐다",
  },
  {
    kicker: '4.9 · si', title: "Si: 특정한 누구도 아닌", sub: "비인칭 si와 수동 si",
    body: `
      <p class="lede">과학과 기술 분야의 이탈리아어는 행위자를 말하지 않는 일이 많습니다. 그 방법이 ${it("Si")}입니다.</p>
      <p>명사가 있으면 동사는 ${it('piacere')}처럼 그 명사에 일치합니다. 그림에서 명사(파랑)가 복수가 되면 동사(빨강)가 따라갑니다: ${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>수동 si</b>(${it("si passivante")}): ${it("si + 동사 + 명사")}, 동사는 명사에 맞춰 단수 또는 복수입니다: ${it("si cercano volontari")}. 광고는 이를 한 단어로 줄입니다: ${it("Vendesi")}, ${it("Affittasi")}, ${it("Cercasi")}.</li>
        <li><b>비인칭 si</b>: 명사 없이 동사는 단수입니다: ${it("si lavora molto")}, ${it("si dice che…")}(사람들은 ~라고 말한다…).</li>
      </ul>
      <p>읽기 요령: 기사에서 ${it("si è scoperto")}, ${it("si prevede")}, ${it("si stima")}는 누가 했는지 밝히지 않고 발견되었거나 예상되었거나 추정된 것을 전합니다. 누가 했느냐고 묻는 문제의 답은 본문에 없을 수 있으며, 그럴 땐 그렇다고 말하는 선택지가 정답입니다.</p>
`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "동사가 명사를 따른다",
  },
  {
    kicker: '4.10 · integrating sources', title: "세 자료 모두 쓰기", sub: "자신의 입장을 위한 근거, 출처와 함께",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "Fonte 1 듣기", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "모든 자료가 주장에 연결됨",
  },
  {
    kicker: '4.11 · organization', title: "에세이 구성하기", sub: "다섯 문단, 하나의 입장",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.it}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="it">Oggi quasi tutti gli studenti hanno un cellulare in tasca. Anche se il telefono può distrarre, credo che le scuole debbano limitarne l’uso, non vietarlo, perché serve anche per imparare.</blockquote>
      <blockquote lang="it">È vero che il cellulare distrae: secondo il sondaggio di Bari (Fonte 3), il ${M.SURVEY.rows[0][1]}% degli studenti lo usa per mandare messaggi durante le lezioni. Tuttavia, lo stesso grafico mostra che il ${M.SURVEY.rows[2][1]}% lo usa per cercare informazioni, e nell’articolo (Fonte 2) alcuni ragazzi spiegano che ne hanno bisogno per il dizionario. Quindi una regola chiara, come mettere via il telefono e tirarlo fuori con il permesso (Fonte 1), è meglio di un divieto totale.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${it('quindi')} draws the conclusion from the evidence). And ${it("credo che le scuole debbano")}: in Italian an opinion with ${it("credo che")} takes the subjunctive.</p>
      <p>Build the paragraphs around your claims, not around the sources: an essay organized as source-by-source summaries loses the organization point.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "문단별로 본 에세이",
  },
  {
    kicker: '4.12 · cohesive devices', title: "생각 연결하기", sub: "다음에 올 내용을 독자에게 알려 주는 전환 표현",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "하나의 연결어, 네 가지 방향",
  },
  {
    kicker: "시험 · 논증 에세이", title: "에세이는 어떻게 채점되는가", sub: "다섯 행, 열 점",
    body: `
      <p class="lede">1부 3번 문항: ${M.ESSAY.minutes}분, 시험의 ${M.ESSAY.weight}, 다섯 개 행에서 채점해 ${M.ESSAY.points}점.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "최고 점수의 조건"])}
      <p>그림은 표본 에세이 하나로 판을 채웁니다: ${M.ESSAY.points}점 중 ${M.SCORED.reduce((a, b) => a + b, 0)}점. 입장을 분명히 하고 세 자료를 모두 쓰고 주장을 설명했지만, 구성과 언어 통제에서 점수를 놓쳤습니다.</p>
      <p>시험 당일 과제가 진행되는 방식:</p>
      <ul>
        <li>오디오가 나오기 전 ${M.ESSAY.countdown}분 카운트다운 동안 과제 지시문과 인쇄된 두 자료를 읽습니다(CED 100쪽).</li>
        <li>오디오 자료는 ${M.ESSAY.plays}번 재생됩니다. 처음에는 요점을, 두 번째에는 세부 내용과 숫자를 메모하세요.</li>
        <li>조건부 입장(${it('dipende…')})도 과제에 답한다면 입장 점수를 받습니다. 영어로 쓴 에세이는 점수가 없습니다.</li>
        <li>B행은 입장을 뒷받침하는 데 쓴 자료를 셉니다. 요약만 한 자료는 논증에 쓴 자료보다 도움이 적습니다.</li>
      </ul>
`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "행별로 채워지는 채점 기준표",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "논증 에세이의 세 자료: 두 번 들려주는 음성 보도, 기사, 차트. B행: 자료 둘이면 1점, 셋이면 2점.", facts: s => [["주장에 연결됨", `3개 중 ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}개`]] },
  position: { text: "입장: 문제에 대한 하나의 분명한 답, 주장들이 떠받침(A행, 1점).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "모르는 단어가 하나 있는 문장. 이웃 단어들이 단서입니다. 주제, 문법, 원인을 나타내는 단어.", facts: () => [["영어로", M.CONTEXT.en]] },
  unknown: { text: "모르는 단어: irrigano, irrigare(물을 주다, 관개하다)에서 왔다.", facts: () => [["읽는 단서", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "이탈리아어 단어와 영어에서 닮은 단어의 연결. 진짜 동족어(파랑)는 뜻이 같고, 가짜 친구(빨강)는 다르다.", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "Atlas를 위해 쓴 기사이며 학교는 가상이다. 2번 문장이 차트가 측정하는 문장이다.", facts: () => [["연결된 문장", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `설문(가상): ${M.SURVEY.place}. 복수 응답이 허용되었습니다.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "연결: 기사의 “quasi otto su dieci”는 차트의 첫 번째 막대다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "Atlas를 위해 쓴 라디오 진행자와 엔지니어의 대화, 스위스 이탈리아어 목소리.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "인터뷰의 발언 순서. 질문은 파랑, 답은 종이색.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "순서대로 놓인 명령형 지시문. 부정 tu 명령(빨강)은 non + 부정사다.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "명령형: tu 긍정은 현재형과 비슷하고, tu 부정은 non + 부정사이며, Lei는 접속법 현재를 쓴다.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "트리거: 조언, 바람, 판단은 다음 절을 접속법으로 만들고, 사실 진술은 그렇지 않다.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "트리거 뒤의 절. 동사만 법이 바뀌고 나머지는 그대로입니다.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "수동 si: 동사는 뒤따르는 명사에 일치한다.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "다섯 문단으로 된 에세이: 입장이 담긴 서론, 자료를 쓰는 세 본론 문단, 결론.", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "연결어는 다음 문장이 무엇을 할지 독자에게 알려 줍니다. 덧붙이기, 대조, 결론, 예시.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Argumentative Essay의 채점 기준표: A행부터 E행까지, ${M.ESSAY.points}점.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};

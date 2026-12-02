// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "5장", title: "현대 생활", sub: "일상생활, 그리고 공동체 사이에서 비교하기",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "하루, 두 공동체",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "행간 읽기", sub: "문학 텍스트: 보여 주되 말하지 않는 것",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "이야기 듣기", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>${r.line + 1}번 문장: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "이야기가 암시하는 것",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "두 자료로 결론 도출하기", sub: "차트, 보도, 그리고 둘에서 따라 나오는 것",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "막대를 가로지르는 추세",
  },
  {
    kicker: '5.3 · instructional guidance', title: "지시 안내", sub: "들려주는 일련의 지시: 무엇을 하고, 왜 하는가",
    body: `
      <p class="lede">지시 안내는 듣기 문항 유형으로, 무언가를 어떻게 하는지 알려 주는 녹음입니다. 문항은 무엇을 할지, 어떤 순서로, 그리고 한 단계 뒤의 이유를 묻습니다.</p>
      <p>경주 주최자의 메시지(Atlas를 위해 쓴 글):</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "안내 듣기", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>단계들은 <b>명령</b>(${it("iscriviti, ritira, bevi, fermati, avvisa")})이며, tu의 부정 명령은 ${it('non')} + 부정사(${it("non mettere")})입니다. 순서를 매기는 단어를 들어 보세요: ${it("prima, entro, poi, infine, se…")}.</p>
      <p>빨간 단계는 추론이 필요합니다. ${it(M.STEPS[M.STEP_INFER].it)}는 이유를 주지 않으므로 이유를 스스로 채워야 합니다. 새 신발은 물집을 만들 수 있으니 이미 길들인 신발을 신으라는 것입니다. ${it("Perché si consiglia di non mettere scarpe nuove?")} 같은 문항은 바로 이 지시에서 목적으로 가는 단계를 기대합니다.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "다섯 단계, 그중 하나는 행간을 읽어야 함",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "의견, 의심, 확신", sub: "유발어가 서법을 정함",
    body: `
      <p class="lede">같은 절이 앞에 오는 동사에 따라 서법이 바뀝니다. 이탈리아어에서 확신은 직설법을 유지하고, 의견과 의심은 둘 다 접속법을 취합니다(${it("il congiuntivo")}).</p>
      <p>그림의 각 레버는 계기입니다. 레버를 당기면 절의 동사가 뒤집힙니다.</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} 그 식단이 건강에 좋다</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>: ${M.MORE_DOUBT.subj.map(it).join(', ')}.</li>
        <li><b>직설법</b>: ${M.MORE_DOUBT.ind.map(it).join(', ')}.</li>
      </ul>
      <p>영어와 스페인어 화자에게 놀라운 것은 ${it("credo che")}와 ${it("penso che")}입니다. 의견은 사실로 제시되지 않으므로 표준 이탈리아어는 이를 접속법에 놓습니다: ${it("Credo che sia vero")}. 구어에서는 직설법도 듣게 되지만 시험에서는 congiuntivo가 통제력을 보여 줍니다. ${it("Secondo me")}는 문제를 아예 피합니다: ${it("Secondo me la dieta è sana")}.</p>
      <p>의견 과제에는 이것이 끊임없이 필요합니다: ${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "레버가 절을 뒤집음",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "다른 사람에 대한 감정", sub: "che + 접속법, 또는 di + 부정사",
    body: `
      <p class="lede">다른 사람이 하는 일에 반응할 때 절은 접속법을 취합니다. 자기 자신이 하는 일에 반응할 때는 ${it('di')} + 부정사를 씁니다.</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')}(${M.EMOTION.two.en}) 주어가 둘, 즉 ${it('io')}가 느끼고 ${it('tu')}가 옵니다. ${it('che')} + congiuntivo(빨강).</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')}(${M.EMOTION.one.en}) 주어가 하나: ${it('di')} + 부정사(파랑).</li>
      </ul>
      <p>감정과 판단의 계기:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>현재 접속법 형태는 모음을 맞바꿉니다. <i>-are</i> 동사는 <i>i</i>를 취하고(${it("parlare → parli")}), <i>-ere/-ire</i> 동사는 <i>a</i>를 취하며(${it("prendere → prenda; dormire → dorma")}), io 형태(${it("venire → vengo → venga; fare → faccio → faccia")})를 바탕으로 만들어집니다. 단수 3형태는 같아서 ${it("che tu venga")}가 ${it('tu')}를 유지합니다.</p>
      <p>프로젝트 질의응답에서 ${it("Mi ha sorpreso che…")}나 ${it("È un peccato che…")}로 반응하면 언어 통제 항목이 보상하는 다양한 구조를 보여 줍니다.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "주어 둘 또는 하나",
  },
  {
    kicker: '5.6 · future and conditional', title: "계획과 가설", sub: "일어날 일, 그리고 일어날 법한 일",
    body: `
      <p class="lede">미래는 계획을 시간선 위에 놓고, 조건법은 가능성을 그 위에 띄웁니다.</p>
      <p>그림에서는 계획 둘이 띠 위에 내려앉고(파랑) 가설이 그 위를 떠돕니다(빨강).</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>둘 다 부정사를 바탕으로 만들어지며(-are 동사는 <i>a</i>가 <i>e</i>로 바뀝니다: ${it("parlare → parler-")}), 각각 어미 한 벌이 있습니다.</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>몇몇 동사는 둘 다에서 어간이 줄어듭니다: ${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')}(${it("avrò, avrei")}). 철자는 소리를 유지합니다: ${it("cercare → cercherò")}, ${it("mangiare → mangerò")}.</p>
      <p>이탈리아어의 두 가지 습관: 일상 대화에서는 가까운 미래에 현재를 쓰는 경우가 많고(${it("Domani parto")}), 조건법은 부탁을 부드럽게 합니다(${it("Vorrei un caffè")}, ${it("Potrebbe ripetere?")}). 가설에는 ${it('se')} + congiuntivo imperfetto, 그다음 조건법을 씁니다: ${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "시간선 위의 계획, 그 위의 바람",
  },
  {
    kicker: '5.7 · prepositions', title: "장소 전치사", sub: "a, in, da, per, 그리고 그것들과 합쳐지는 관사",
    body: `
      <p class="lede">이탈리아어의 작은 장소 단어는 뜻만이 아니라 뒤에 오는 것에 따라 정해집니다: ${it("a Roma")}이지만 ${it("in Italia")}.</p>
      <p>그림에서 여행자는 ${it("da Milano")}를 떠나 ${it("per Firenze")}(파랑, 경로)를 지나 ${it("a Napoli")}(빨강, 목적지)에 도착합니다.</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>정관사 앞에서 전치사 5개가 그것과 합쳐져 한 단어가 됩니다(${it("le preposizioni articolate")}).</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>그러므로 ${it("vado al cinema")}, ${it("torno dall’ufficio")}, ${it("il libro della professoressa")}, ${it("nel 2027")}. 형용사나 수식어가 붙은 지방이나 나라도 관사를 취합니다: ${it("in Italia")}이지만 ${it("nell’Italia del Sud")}.</p>
      <p>통째로 익혀 둘 만한 고정 표현: ${it("a casa")}, ${it("in centro")}, ${it("da solo")}, ${it("per esempio")}, ${it("di solito")}.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "에서, 을 지나, 로",
  },
  {
    kicker: '5.8 · register', title: "레지스터", sub: "말을 거는 상대와 얼마나 가까이 서 있는가",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "친구에게는 가깝게, 면접관에게는 멀리",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "실수를 소리 내어 고치기", sub: "점검, 수정, 자연스러운 군말",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "듣기: 실수와 그 고침")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "알아채고 고친 실수",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "말할 때 자료 인용하기", sub: "각 생각이 어디서 왔는지 밝히기",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${it("Come hai trovato le informazioni?")} or ${it("Quale fonte ti è stata più utile?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for: details drawn from what you found.</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${it("un’intervista a un musicista della comunità, quindi un’opinione di prima mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "화자와 이어진 각 자료",
  },
  {
    kicker: '5.11 · cultural comparison', title: "문화 비교하기", sub: "두 공동체를 행마다 비교",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "이탈리아", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "행마다 이어진 두 열",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "프로젝트 질의응답, 자세히", sub: "질문 네 개, 각 40초, 9점",
    body: `
      <p class="lede">발표가 끝나면 녹음된 대화 상대가 본 적 없는 질문 ${M.QA.qs.length}개를 합니다. 각 질문을 ${M.QA.plays}번 듣고 ${M.QA.seconds}초 동안 답합니다. 시험의 15%이며 ${M.QA.points}점입니다.</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>채점 지침의 4개 항목:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>모든 답에 쓸 틀, ${M.QA.seconds}초 동안 약 4문장: ${M.QA.shape.join(' → ')}. 첫 문장에서 질문에 답하고, 이유 하나, 조사에서 나온 예 하나(출처를 밝히세요)를 대고, 마지막으로 되돌려 연결하되 이상적으로는 관점이나 자신의 공동체에 잇습니다.</p>
      <p>위의 3번째 질문은 아예 비교를 요구합니다. 채점 기준은 적어도 한 답에 비교를 요구하므로, 묻는 질문이 없으면 스스로 끌어오세요. 4번째 질문(${it("sarà ancora…?")})은 미래를, '만약'은 조건법을, ${it("Penso che…")}는 congiuntivo를 부릅니다.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "질문 하나, 그다음 40초",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "이탈리아의 전형적인 하루: 아침 식사, 1시쯤의 점심, 오후 간식, 8시 반쯤의 저녁. 시간은 가족과 지역마다 다릅니다.", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "비교를 위한 미국 소도시의 전형적인 하루.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas를 위해 쓴 이야기. 줄리아가 이민을 간다거나 누가 슬퍼한다고 한 번도 말하지 않고, 둘 다 보여 줍니다.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "추론과 그 단서" : p.clue > 0.5 && p.back < 0.5 ? "그것을 암시하는 줄" : "아직 없음"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "차트가 뒷받침하는 결론: 나이가 들수록 비율이 떨어짐. 원인은 보도가 제공합니다.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "오디오 보도: 기자와 볼로냐의 학생(Atlas를 위해 쓴 글).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "다섯 단계로 된 경주 안내문, 각각 명령. 빨간 단계는 이유를 추론하도록 남겨 둡니다.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["나서기", `${n} of ${M.STEPS.length}`], ['inferred', "새 신발은 먼저 길들이기"]]; } },
  levers: { text: "계기. 확신에는 절이 직설법으로 남고, 의견이나 의심에는 congiuntivo를 취합니다.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "절: 매번 같은 말, 동사의 서법만 바뀝니다.", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "주어가 둘: 한 사람이 느끼고 다른 사람이 행동합니다. Che + congiuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "주어가 하나: 같은 사람이 느끼고 행동합니다. Di + 부정사.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "시간, 지금보다 조금 전부터 나중까지.", facts: () => [['futuro', "계획: 할 것이다"], ['condizionale', "가설: 할 텐데"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "미래로 쓴 계획" : "조건법으로 쓴 가설, 일어나지 않을 수도 있어서 선 위에 있음"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "가는 길: 여행이 시작되는 곳에서(da), 지나가는 도시를 거쳐(per).", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "목적지: 도시 앞에는 a, 나라나 지방 앞에는 in.", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "나와 내가 말을 거는 사람. 그 간격이 어체입니다. tu는 가깝고 Lei는 더 멉니다.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "입으로 한 문장: 실수는 (말해 버렸으므로) 남고, 그 뒤에 고침이 따릅니다.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "내 자료: 기사, 인터뷰, 차트.", facts: () => [['sources', '3']] },
  speaker: { text: "발표하는 나: 각 생각이 그 자료의 이름과 함께 나타납니다.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "소리 내어 한 인용.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `문화 비교: ${M.COMPARE.left}와(과) ${M.COMPARE.right}, 행마다 이어짐.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "녹음된 대화 상대와 나.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "네 질문, 각각 두 번 들려주며 미리 보지 못함.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "답마다 사십 초: 네 문장쯤.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};

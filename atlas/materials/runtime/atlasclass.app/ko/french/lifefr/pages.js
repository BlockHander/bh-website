// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "5장", title: "현대 생활", sub: "일상생활, 그리고 공동체 사이에서 비교하기",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "하루, 두 공동체",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "행간 읽기", sub: "문학 텍스트: 보여 주되 말하지 않는 것",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "이야기 듣기", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>${r.line + 1}번 문장: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "이야기가 암시하는 것",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "두 자료로 결론 도출하기", sub: "차트, 보도, 그리고 둘에서 따라 나오는 것",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "막대를 가로지르는 추세",
  },
  {
    kicker: '5.3 · instructional guidance', title: "지시 안내", sub: "들려주는 일련의 지시: 무엇을 하고, 왜 하는가",
    body: `
      <p class="lede">안내 지침은 듣기 과제 유형입니다. 무언가를 하는 방법을 알려 주는 녹음입니다. 문제는 무엇을 하는지, 어떤 순서로 하는지, 한 단계의 이유가 무엇인지 묻습니다.</p>
      <p>다카르 단축 마라톤 대회 주최자의 메시지(Atlas를 위해 쓴 글, 세네갈 사람의 목소리):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "안내 듣기", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>이 단계들은 ${fr('vous')} 형태의 <b>명령</b>이며, 이는 주어를 뺀 현재 시제일 뿐입니다. ${fr("vous buvez → buvez")}, ${fr("vous récupérez → récupérez")}. 재귀동사는 대명사를 동사 뒤에 하이픈으로 붙여 둡니다(${fr("inscrivez-vous, arrêtez-vous")}). 부정문에서는 다시 앞으로 옵니다(${fr("ne vous arrêtez pas")}). 단계의 순서를 나타내는 말에 귀를 기울이세요. ${fr("d’abord, avant de, ensuite, enfin, si…")}.</p>
      <p>빨간 단계는 추론이 필요합니다. ${fr(M.STEPS[M.STEP_INFER].fr)}은(는) 이유를 말하지 않으므로 내가 채웁니다. 새 신발은 물집을 만들 수 있으므로 이미 길든 신발을 신고 뛰라는 것입니다. ${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")} 같은 문제는 바로 이 지시에서 목적으로 이어지는 단계를 기대합니다.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "다섯 단계, 그중 하나는 행간을 읽어야 함",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "의심과 확신", sub: "유발어가 서법을 정함",
    body: `
      <p class="lede">같은 절도 앞에 오는 동사에 따라 서법이 바뀝니다. 확신은 직설법을 유지하고, 의심과 부정은 접속법을 취합니다.</p>
      <p>그림의 각 레버는 유발어입니다. 레버를 당기면 절의 동사가 뒤집힙니다.</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en}: 이 일정은 합리적이다</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>접속법</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}.</li>
        <li><b>직설법</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}.</li>
      </ul>
      <p>함정은 부정문입니다. ${fr("je crois qu’il est")}이지만 ${fr("je ne crois pas qu’il soit")}입니다. 화자가 그 절을 참으로 제시하는지 물어보세요. 그렇다면 직설법이고, 의심되거나 부정되거나 가능할 뿐이라면 접속법입니다.</p>
      <p>뛰어난 학생도 걸리는 쌍이 둘 있습니다. ${fr("il est possible que")}은(는) 접속법을 취하지만 ${fr("il est probable que")}은(는) 직설법을 취합니다. 그리고 ${fr("espérer que")}은(는) 바람처럼 들리지만 직설법을 취합니다(${fr("j’espère qu’il viendra")}).</p>
      <p>의견 과제에서는 이것이 끊임없이 필요합니다. ${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "레버가 절을 뒤집음",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "다른 사람에 대한 감정", sub: "que + 접속법, 또는 de + 부정사",
    body: `
      <p class="lede">다른 사람이 하는 일에 반응할 때는 절이 접속법을 취합니다. 내가 직접 하는 일에 반응할 때는 ${fr('de')} + 부정사를 씁니다.</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')}(${M.EMOTION.two.en}) 주어가 둘입니다. ${fr('je')}이(가) 느끼고 ${fr('tu')}이(가) 옵니다. ${fr('que')} + 접속법(빨간색).</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')}(${M.EMOTION.one.en}) 주어가 하나입니다. ${fr('de')} + 부정사(파란색).</li>
      </ul>
      <p>감정과 판단의 유발어:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>접속법 현재는 현재형의 ${fr('ils')} 형태에서 만듭니다. ${fr('-ent')}을(를) 떼고 ${M.SUBJ_END.map(fr).join(', ')}을(를) 붙입니다. ${fr("Ils finissent → que je finisse")}, ${fr("ils viennent → que tu viennes")}(${fr('nous')} 형태에서 온 ${fr("que nous venions")}은(는) 예외). 몇몇 동사는 불규칙입니다. ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>
      <p>${fr("avoir peur que")} 뒤에서 격식 있는 프랑스어는 부정하지 않는 ${fr('ne')}을(를) 덧붙이곤 하는데, 이를 <i>ne explétif</i>라고 합니다. ${fr("J’ai peur qu’il ne pleuve")}은(는) “비가 올까 봐 걱정이다”라는 뜻입니다. 읽을 수는 있어야 하지만 직접 쓸 필요는 없습니다.</p>
      <p>프로젝트 질의응답에서 ${fr("J’ai été surpris que…")}이나 ${fr("C’est dommage que…")}으로 반응하면 언어 사용 항목이 높이 평가하는 다양한 구조를 보여 줍니다.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "주어 둘 또는 하나",
  },
  {
    kicker: '5.6 · future and conditional', title: "계획과 가설", sub: "일어날 일, 그리고 일어날 법한 일",
    body: `
      <p class="lede">미래는 계획을 시간선 위에 놓고, 조건법은 가능성을 그 위에 띄웁니다.</p>
      <p>그림에서 계획 두 개가 띠(파란색) 위에 내려앉고 가설 하나가 그 위에 떠 있습니다(빨간색).</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>둘 다 부정사를 바탕으로 만듭니다(<i>-re</i> 동사는 <i>e</i>를 뗍니다. ${fr("prendre → je prendrai")}). 미래는 ${fr('avoir')}의 어미를 취하고, 조건법은 반과거의 어미를 취합니다.</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>불규칙 어간은 둘이 공유합니다. ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')}(${fr("j’aurai, j’aurais")}).</p>
      <p>영어에는 없는 규칙 둘. ${fr('si')} 뒤에는 절대 미래나 조건법을 쓰지 않습니다. ${fr(M.PLANS[2].fr)}(${fr('si')} + 반과거, 그다음 조건법). 미래를 나타내는 ${fr('quand')} 뒤에서는 영어가 현재를 쓰는 자리에 프랑스어가 미래를 씁니다. ${fr("Quand j’arriverai, je t’appellerai")}(도착하면 전화할게).</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "시간선 위의 계획, 그 위의 바람",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "얼마 동안, 그리고 얼마 전에", sub: "시간을 재는 세 가지 방법",
    body: `
      <p class="lede">영어는 두 가지 다른 상황에 <i>for</i>를 쓰지만, 프랑스어는 둘을 나누고 <i>ago</i>에 세 번째 단어를 더합니다.</p>
      <p>그림은 한 사람의 삶을 해의 띠 위에 놓고, 지금을 오른쪽에 둡니다.</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")}(파란색)은(는) 끝난 구간을 복합과거로 잽니다. 다카르의 세월은 끝났습니다.</li>
        <li>${fr("Il y a")}(파란 말뚝)은(는) 과거의 한 시점을 가리킵니다. <i>ago</i>.</li>
        <li>${fr("Depuis")}(빨간색)은(는) 아직 이어지는 구간을 재므로 <b>현재</b>를 취합니다. 영어가 “I have lived”라고 하는 자리에 ${fr("J’habite à Lyon depuis trois ans")}. ${fr("j’ai habité… depuis")}라고 말하는 것은 대표적인 오류입니다.</li>
      </ul>
      <p>같은 생각에는 들을 수 있는 다른 형태가 둘 있습니다. ${fr("Ça fait trois ans que j’habite à Lyon")}와(과) ${fr("Il y a trois ans que j’habite à Lyon")}(둘 다 현재와 함께). ${fr("Depuis")}도 시작점과 함께 ${fr("depuis quand ?")}에 답합니다. ${fr("depuis 2023, depuis septembre")}.</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "듣기: 시간을 재는 세 가지 방법")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "끝난 일, 전에, 계속 이어짐",
  },
  {
    kicker: '5.8 · register', title: "레지스터", sub: "말을 거는 상대와 얼마나 가까이 서 있는가",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "친구에게는 가깝게, 면접관에게는 멀리",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "실수를 소리 내어 고치기", sub: "점검, 수정, 자연스러운 군말",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "듣기: 실수와 그 고침")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "알아채고 고친 실수",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "말할 때 자료 인용하기", sub: "각 생각이 어디서 왔는지 밝히기",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`)}
      <p>(In Quebec an interview is ${fr("une entrevue")}; in France ${fr("une interview")} or ${fr("un entretien")}.)</p>
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${fr("Comment avez-vous trouvé les informations ?")} or ${fr("Quelle source vous a le plus aidé ?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (details “drawn from” your research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${fr("une interview avec un musicien de la communauté, donc un témoignage de première main")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "화자와 이어진 각 자료",
  },
  {
    kicker: '5.11 · cultural comparison', title: "문화 비교하기", sub: "두 공동체를 행마다 비교",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "프랑스", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "행마다 이어진 두 열",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "프로젝트 질의응답, 자세히", sub: "질문 네 개, 각 40초, 9점",
    body: `
      <p class="lede">발표 뒤에 녹음된 대화 상대가 처음 보는 질문을 ${M.QA.qs.length}개 합니다. 각 질문을 ${M.QA.plays}번 듣고 ${M.QA.seconds}초 동안 답합니다. 시험의 15%, ${M.QA.points}점입니다.</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>채점 지침의 네 항목:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>${M.QA.seconds}초에 네 문장쯤 되는 모든 답의 틀: ${M.QA.shape.join(' → ')}. 첫 문장에서 질문에 답하고, 이유 하나, 조사에서 얻은 예 하나(출처를 밝히며), 그리고 가급적 관점이나 내가 속한 공동체로 연결하며 마무리합니다.</p>
      <p>위의 3번 질문은 비교를 직접 요구합니다. 채점 기준표는 적어도 한 답에서 비교를 요구하므로, 질문이 요구하지 않으면 직접 끌어들이세요. 4번 질문(${fr("sera-t-elle toujours… ?")})은 미래를 불러내고, “만약에” 질문은 ${fr('si')} + 반과거와 조건법을 불러냅니다.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "질문 하나, 그다음 40초",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "파리의 전형적인 하루: 아침 식사, 열두 시 반쯤의 점심, 아이들의 오후 간식, 여덟 시쯤의 저녁. 시각은 가족마다 다릅니다.", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "비교를 위한 미국 소도시의 전형적인 하루.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas를 위해 쓴, 다카르가 배경인 이야기. 아와가 영영 떠난다거나 누가 슬퍼한다고 말하지 않고, 둘 다 보여 줍니다.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "추론과 그 단서" : p.clue > 0.5 && p.back < 0.5 ? "그것을 암시하는 줄" : "아직 없음"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "차트가 뒷받침하는 결론: 나이가 들수록 비율이 떨어짐. 원인은 보도가 제공합니다.", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "음성 보도: 퀘벡시티의 기자와 학생(Atlas를 위해 쓴 글).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "다섯 단계로 된 경주 안내문, 각각 명령. 빨간 단계는 이유를 추론하도록 남겨 둡니다.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["나서기", `${n} of ${M.STEPS.length}`], ['inferred', "새 신발은 먼저 길들이기"]]; } },
  levers: { text: "유발어. 확신 쪽으로 당기면 절은 직설법을 유지하고, 의심이나 부정 쪽으로 당기면 접속법을 취합니다.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "절: 매번 같은 말, 동사의 서법만 바뀝니다.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "주어 둘: 한 사람이 느끼고 다른 사람이 행동합니다. Que + 접속법.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "주어 하나: 같은 사람이 느끼고 행동합니다. De + 부정사.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "시간, 지금보다 조금 전부터 나중까지.", facts: () => [['future', "계획: 할 것이다"], ['conditional', "가설: 할 텐데"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "미래로 쓴 계획" : "조건법으로 쓴 가설, 일어나지 않을 수도 있어서 선 위에 있음"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "해의 띠 위의 한 사람의 삶, 지금은 오른쪽.", facts: () => [['from', `${-M.SPAN.from}년 전`], ['to', 'now']] },
  pendant: { text: "Pendant: 끝난 구간, 복합과거와 함께.", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a: 과거의 한 시점, ~ 전에.", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis: 지금까지 이어지는 구간이므로 동사는 현재.", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "나와 말을 거는 상대. 그 간격이 어투입니다. tu는 가깝고 vous는 더 멉니다.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "입으로 한 문장: 실수는 (말해 버렸으므로) 남고, 그 뒤에 고침이 따릅니다.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "내 자료: 기사, 인터뷰, 차트.", facts: () => [['sources', '3']] },
  speaker: { text: "발표하는 나: 각 생각이 그 자료의 이름과 함께 나타납니다.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "소리 내어 한 인용.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `문화 비교: ${M.COMPARE.left}와(과) ${M.COMPARE.right}, 행마다 이어짐.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "녹음된 대화 상대와 나.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "네 질문, 각각 두 번 들려주며 미리 보지 못함.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "답마다 사십 초: 네 문장쯤.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};

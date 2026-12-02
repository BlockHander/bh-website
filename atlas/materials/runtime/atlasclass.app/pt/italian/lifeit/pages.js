// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporânea", sub: "a vida cotidiana e a comparação entre comunidades",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "Um dia, duas comunidades",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Ler nas entrelinhas", sub: "um texto literário: o que ele mostra, mas nunca diz",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Ouça a história", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>frase ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "O que o conto sugere",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Tirar conclusões de duas fontes", sub: "um gráfico, um relato e o que decorre dos dois",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "A tendência através das barras",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Orientações", sub: "um conjunto de instruções, ouvido: o que fazer e por quê",
    body: `
      <p class="lede">Orientação Instrucional é um tipo de tarefa de compreensão oral: uma gravação que diz como fazer algo. As questões perguntam o que fazer, em que ordem e a razão de um passo.</p>
      <p>Uma mensagem de um organizador de corrida (escrita para o Atlas):</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "Ouça o guia", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>Os passos são <b>comandos</b> (${it("iscriviti, ritira, bevi, fermati, avvisa")}); o comando negativo com tu é ${it('non')} + o infinitivo (${it("non mettere")}). Preste atenção às palavras que os ordenam: ${it("prima, entro, poi, infine, se…")}.</p>
      <p>O passo em vermelho exige uma inferência. ${it(M.STEPS[M.STEP_INFER].it)} não dá razão alguma; você a fornece: tênis novos podem causar bolhas, então use tênis que você já amaciou. Uma questão como ${it("Perché si consiglia di non mettere scarpe nuove?")} espera exatamente esse passo, da instrução até a sua finalidade.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "5 passos, um para ler nas entrelinhas",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "Opinião, dúvida e certeza", sub: "o gatilho escolhe o modo",
    body: `
      <p class="lede">A mesma oração muda de modo com o verbo que vem antes. Em italiano, a certeza mantém o indicativo, e a opinião e a dúvida pedem o subjuntivo (${it("il congiuntivo")}).</p>
      <p>Cada alavanca da figura é um gatilho; ao ser acionada, o verbo da oração se inverte:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} a dieta é saudável</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>: ${M.MORE_DOUBT.subj.map(it).join(', ')}.</li>
        <li><b>Indicativo</b>: ${M.MORE_DOUBT.ind.map(it).join(', ')}.</li>
      </ul>
      <p>A surpresa para falantes de inglês e de espanhol é ${it("credo che")} e ${it("penso che")}: uma opinião não é apresentada como fato, então o italiano padrão a põe no subjuntivo: ${it("Credo che sia vero")}. Você ouvirá o indicativo na fala informal, mas no exame o congiuntivo mostra domínio. ${it("Secondo me")} evita a questão por completo: ${it("Secondo me la dieta è sana")}.</p>
      <p>As tarefas de opinião precisam disso o tempo todo: ${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Uma alavanca vira a oração",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Sentimentos sobre os outros", sub: "che + subjuntivo, ou di + infinitivo",
    body: `
      <p class="lede">Quando você reage ao que outra pessoa faz, a oração leva o subjuntivo. Quando reage ao que você mesmo faz, use ${it('di')} + o infinitivo.</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dois sujeitos, ${it('io')} sente e ${it('tu')} vem: ${it('che')} + congiuntivo (vermelho).</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Um só sujeito: ${it('di')} + infinitivo (azul).</li>
      </ul>
      <p>Gatilhos de emoção e de julgamento:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>As formas do presente do subjuntivo trocam a vogal: os verbos em <i>-are</i> levam <i>i</i> (${it("parlare → parli")}), os verbos em <i>-ere/-ire</i> levam <i>a</i> (${it("prendere → prenda; dormire → dorma")}), a partir da forma io (${it("venire → vengo → venga; fare → faccio → faccia")}). As três formas do singular são iguais, e é por isso que ${it("che tu venga")} mantém o seu ${it('tu')}.</p>
      <p>Nas Perguntas e Respostas do Projeto, reagir com ${it("Mi ha sorpreso che…")} ou ${it("È un peccato che…")} mostra a variedade de estruturas que a linha de controle da língua recompensa.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dois sujeitos ou um",
  },
  {
    kicker: '5.6 · future and conditional', title: "Planos e hipóteses", sub: "o que vai acontecer e o que aconteceria",
    body: `
      <p class="lede">O futuro põe um plano na linha do tempo; o condicional faz flutuar uma possibilidade acima dela.</p>
      <p>Na figura, dois planos pousam na faixa (azul) e uma hipótese paira sobre ela (vermelho):</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Ambos se constroem sobre o infinitivo (os verbos em -are trocam o <i>a</i> por <i>e</i>: ${it("parlare → parler-")}), cada um com um só conjunto de terminações:</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>Alguns verbos encurtam o radical nos dois: ${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')} (${it("avrò, avrei")}). A ortografia preserva o som: ${it("cercare → cercherò")}, ${it("mangiare → mangerò")}.</p>
      <p>Dois hábitos italianos: a fala cotidiana muitas vezes usa o presente para o futuro próximo (${it("Domani parto")}), e o condicional suaviza um pedido (${it("Vorrei un caffè")}, ${it("Potrebbe ripetere?")}). Para uma hipótese, ${it('se')} + congiuntivo imperfetto, depois o condicional: ${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Planos na linha, um desejo acima dela",
  },
  {
    kicker: '5.7 · prepositions', title: "Preposições de lugar", sub: "a, in, da, per, e o artigo que as une",
    body: `
      <p class="lede">As palavrinhas de lugar do italiano dependem do que vem depois delas, não só do sentido: ${it("a Roma")} mas ${it("in Italia")}.</p>
      <p>Na figura, um viajante parte de ${it("da Milano")}, passa por ${it("per Firenze")} (azul, o caminho) e chega a ${it("a Napoli")} (vermelho, o destino):</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Antes de um artigo definido, cinco preposições se fundem com ele numa só palavra (${it("le preposizioni articolate")}):</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>Assim, ${it("vado al cinema")}, ${it("torno dall’ufficio")}, ${it("il libro della professoressa")}, ${it("nel 2027")}. Uma região ou país com um adjetivo ou um qualificador também leva o artigo: ${it("in Italia")} mas ${it("nell’Italia del Sud")}.</p>
      <p>Expressões fixas que vale a pena aprender inteiras: ${it("a casa")}, ${it("in centro")}, ${it("da solo")}, ${it("per esempio")}, ${it("di solito")}.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "De, por, para",
  },
  {
    kicker: '5.8 · register', title: "Registrador", sub: "quão perto você fica da pessoa a quem se dirige",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Perto para um amigo, longe para um entrevistador",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Corrigir um deslize em voz alta", sub: "monitoramento, correção e preenchedores naturais",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Ouça: um deslize e sua correção")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Um deslize, notado e corrigido",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Citar fontes quando você fala", sub: "dizer de onde vem cada ideia",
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
    fig: "Cada fonte ligada a quem fala",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Fazer uma comparação cultural", sub: "duas comunidades, linha por linha",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Itália", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Duas colunas, ligadas linha por linha",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "As Perguntas e Respostas do Projeto, em detalhe", sub: "4 perguntas, 40 segundos cada, 9 pontos",
    body: `
      <p class="lede">Depois da sua apresentação, um interlocutor gravado faz ${M.QA.qs.length} perguntas que você não viu. Você ouve cada uma ${M.QA.plays} vezes e depois responde por ${M.QA.seconds} segundos. Vale 15% do exame e ${M.QA.points} pontos.</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>As quatro linhas das diretrizes de pontuação:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Uma forma para toda resposta, cerca de quatro frases em ${M.QA.seconds} segundos: ${M.QA.shape.join(' → ')}. Responda à pergunta na primeira frase; dê uma razão; um exemplo da sua pesquisa (cite-o); volte à pergunta, de preferência a uma perspectiva ou à sua própria comunidade.</p>
      <p>A pergunta 3 acima pede a comparação de forma explícita; a rubrica a exige em pelo menos uma resposta, então, se nenhuma pergunta pedir, traga-a você mesmo. A pergunta 4 (${it("sarà ancora…?")}) convida ao futuro; um “e se” convida ao condicional; ${it("Penso che…")} convida ao congiuntivo.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Uma pergunta, depois 40 segundos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "Um dia típico na Itália: café da manhã, almoço por volta da uma, um lanche da tarde, jantar por volta das oito e meia. Os horários variam conforme a família e a região.", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Um dia típico numa cidade dos EUA, para comparar.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Um conto escrito para o Atlas. Ele nunca diz que Giulia está emigrando nem que alguém está triste: mostra as duas coisas.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "a inferência e suas pistas" : p.clue > 0.5 && p.back < 0.5 ? "a linha que a sugere" : "ainda nada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "A conclusão que o gráfico sustenta: a participação cai com a idade. O relato fornece a causa.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "O relato em áudio: uma repórter e um estudante de Bolonha (escrito para o Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Um guia de corrida em 5 passos, cada um uma ordem. O vermelho deixa o motivo para você inferir.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["passos fora", `${n} of ${M.STEPS.length}`], ['inferred', "amacie os tênis novos antes"]]; } },
  levers: { text: "Gatilhos. Acionados para certeza, a oração fica no indicativo; para uma opinião ou uma dúvida, leva o congiuntivo.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "A oração: as mesmas palavras todas as vezes, só o verbo muda de modo.", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "Dois sujeitos: uma pessoa sente, outra age. Che + congiuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Um só sujeito: a mesma pessoa sente e age. Di + infinitivo.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "O tempo, de um pouco antes de agora até depois.", facts: () => [['futuro', "planos: vai"], ['condizionale', "hipóteses: aconteceria"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Um plano, no futuro" : "Uma hipótese, no condicional, acima da linha porque pode não acontecer"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "O caminho de ida: da (de) onde a viagem começa, per (por) a cidade por onde passa.", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "O destino: a antes de uma cidade, in antes de um país ou região.", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "Você e a pessoa a quem se dirige. A distância é o registro: perto para tu, mais longe para Lei.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Uma frase falada: o deslize fica (foi dito) e a correção vem depois.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Suas fontes: um artigo, uma entrevista, um gráfico.", facts: () => [['sources', '3']] },
  speaker: { text: "Você, apresentando: cada ideia chega com o nome da sua fonte.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Uma citação dita em voz alta.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Uma comparação cultural: ${M.COMPARE.left} contra ${M.COMPARE.right}, ligadas linha por linha.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "O interlocutor (gravado) e você.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "As 4 perguntas, cada uma ouvida 2 vezes, nunca vistas antes.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Quarenta segundos para cada resposta: cerca de quatro frases.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};

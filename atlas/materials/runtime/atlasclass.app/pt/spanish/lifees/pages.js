// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporânea", sub: "a vida cotidiana e a comparação entre comunidades",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "Um dia, duas comunidades",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Ler nas entrelinhas", sub: "um texto literário: o que ele mostra, mas nunca diz",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Ouça a história", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>frase ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "O que o conto sugere",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Tirar conclusões de duas fontes", sub: "um gráfico, um relato e o que decorre dos dois",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "A tendência através das barras",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Orientações", sub: "um conjunto de instruções, ouvido: o que fazer e por quê",
    body: `
      <p class="lede">Orientações de Instrução é um tipo de tarefa de compreensão oral: uma gravação que diz como fazer algo. As questões perguntam o que fazer, em que ordem e a razão por trás de um passo.</p>
      <p>Uma mensagem do organizador de uma corrida (escrita para o Atlas; voz da Espanha):</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "Ouça o guia", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>Os passos são <b>imperativos</b> (${es("inscríbete, recoge, bebe, para, avisa")}); um imperativo negativo usa a forma do subjuntivo (${es("no estrenes")}). Escute as palavras de sequência que os ordenam: ${es("primero, antes de, después, por último, si…")}.</p>
      <p>O passo vermelho exige uma inferência. ${es(M.STEPS[M.STEP_INFER].es)} não dá motivo; você o fornece: tênis novos podem causar bolhas, então use tênis que você já amaciou. Uma questão como ${es("¿Por qué se recomienda no estrenar zapatillas?")} espera exatamente esse passo, da instrução até a sua finalidade.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "5 passos, um para ler nas entrelinhas",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Dúvida e certeza", sub: "o gatilho escolhe o modo",
    body: `
      <p class="lede">A mesma oração muda de modo conforme o verbo que vem antes. A certeza mantém o indicativo; a dúvida e a negação pedem o subjuntivo.</p>
      <p>Cada alavanca da figura é um gatilho; quando é acionada, o verbo da oração vira:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} o horário é saudável</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjuntivo</b>: ${M.MORE_DOUBT.subj.map(es).join(', ')}.</li>
        <li><b>Indicativo</b>: ${M.MORE_DOUBT.ind.map(es).join(', ')}.</li>
      </ul>
      <p>A armadilha é a negativa: ${es("creo que es")} mas ${es("no creo que sea")}; ${es("dudo que sea")} mas ${es("no dudo que es")}. Pergunte-se se o falante apresenta a oração como verdadeira. Se sim, indicativo; se é posta em dúvida, negada ou só possível, subjuntivo.</p>
      <p>As tarefas de opinião exigem isso o tempo todo: ${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Uma alavanca vira a oração",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Sentimentos sobre os outros", sub: "que + subjuntivo, ou o infinitivo",
    body: `
      <p class="lede">Quando você reage ao que outra pessoa faz, a oração leva o subjuntivo. Quando reage ao que você mesmo faz, use o infinitivo.</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dois sujeitos, ${es('yo')} sente e ${es('tú')} vem: ${es('que')} + subjuntivo (vermelho).</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Um só sujeito: o infinitivo (azul).</li>
      </ul>
      <p>Gatilhos de emoção e de julgamento:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>As formas do presente do subjuntivo trocam a vogal: os verbos em <i>-ar</i> recebem <i>e</i> (${es("hablar → hable, hables")}), os verbos em <i>-er/-ir</i> recebem <i>a</i> (${es("comer → coma; vivir → viva")}), formadas a partir da forma de yo (${es("tener → tengo → tenga; venir → vengo → venga")}).</p>
      <p>Nas Perguntas e Respostas do Projeto, reagir com ${es("Me sorprendió que…")} ou ${es("Es una pena que…")} mostra a variedade de estruturas que a linha de controle da língua premia.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dois sujeitos ou um",
  },
  {
    kicker: '5.6 · future and conditional', title: "Planos e hipóteses", sub: "o que vai acontecer e o que aconteceria",
    body: `
      <p class="lede">O futuro coloca um plano na linha do tempo; o condicional faz flutuar uma possibilidade acima dela.</p>
      <p>Na figura, dois planos pousam na faixa (azul) e uma hipótese paira sobre ela (vermelho):</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Os dois são formados sobre o infinitivo inteiro, cada um com um conjunto de terminações:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>Alguns verbos encurtam o radical nos dois: ${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')} (${es("tendré, tendría")}).</p>
      <p>Para uma hipótese sobre o presente ou o futuro, o padrão é ${es('si')} + imperfeito do subjuntivo, depois o condicional: ${es(M.PLANS[2].es)} Use o futuro para o que você tem certeza (${es("En veinte años, la música seguirá…")}), o condicional para o que você imagina, e assim responde às perguntas “e se” das Perguntas e Respostas no modo certo.</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Planos na linha, um desejo acima dela",
  },
  {
    kicker: '5.7 · por and para', title: "Por e para", sub: "o caminho e o objetivo",
    body: `
      <p class="lede">Os dois traduzem <i>por/para</i>, mas olham em direções diferentes: ${es('para')} aponta para a frente, para um objetivo; ${es('por')} olha para o caminho, a causa ou a troca.</p>
      <p>Na figura, um viajante anda ${es("por el centro")} (azul, o caminho percorrido) a caminho ${es("para Lima")} (vermelho, o destino):</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Um teste rápido: se você pode dizer <i>a fim de</i>, <i>em direção a</i> ou <i>até (um prazo)</i>, é ${es('para')}; se pode dizer <i>através de</i>, <i>por causa de</i>, <i>em troca de</i> ou <i>por meio de</i>, é ${es('por')}.</p>
      <p>As expressões fixas com ${es('por')} valem ser aprendidas inteiras: ${es("por eso")} (por isso), ${es("por ejemplo")}, ${es("por fin")}, ${es("por lo tanto")} (portanto), ${es("por un lado… por otro…")}. As três últimas são os recursos coesivos que o critério de avaliação procura.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "Pela cidade, rumo ao objetivo",
  },
  {
    kicker: '5.8 · register', title: "Registrador", sub: "quão perto você fica da pessoa a quem se dirige",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Perto para um amigo, longe para um entrevistador",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Corrigir um deslize em voz alta", sub: "monitoramento, correção e preenchedores naturais",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Ouça: um deslize e sua correção")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Um deslize, notado e corrigido",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Citar fontes quando você fala", sub: "dizer de onde vem cada ideia",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${es("¿Cómo encontraste la información?")} or ${es("¿Qué fuente te ayudó más?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (“relevant details that are drawn from” research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${es("una entrevista con un músico de la comunidad, así que es una opinión de primera mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Cada fonte ligada a quem fala",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Fazer uma comparação cultural", sub: "duas comunidades, linha por linha",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Espanha", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es("mientras que, en cambio, a diferencia de, al igual que, tanto… como…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es("En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${es("Su costumbre es mejor")} is an opinion; ${es("su costumbre refleja otra forma de valorar el tiempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Duas colunas, ligadas linha por linha",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "As Perguntas e Respostas do Projeto, em detalhe", sub: "4 perguntas, 40 segundos cada, 9 pontos",
    body: `
      <p class="lede">Depois da sua apresentação, um interlocutor gravado faz ${M.QA.qs.length} perguntas que você não viu. Você ouve cada uma ${M.QA.plays} vezes, depois responde por ${M.QA.seconds} segundos. Vale 15% da prova e ${M.QA.points} pontos.</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>As quatro linhas dos critérios de correção:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Um formato para toda resposta, cerca de quatro frases em ${M.QA.seconds} segundos: ${M.QA.shape.join(' → ')}. Responda à pergunta na primeira frase; dê uma razão; um exemplo da sua pesquisa (cite-o); volte ao ponto, de preferência a uma perspectiva ou à sua própria comunidade.</p>
      <p>A pergunta 3 acima pede a comparação de forma explícita; o critério de avaliação a exige em pelo menos uma resposta, então se nenhuma pergunta pedir, traga você mesmo. A pergunta 4 (${es('¿seguirá…?')}) convida ao futuro; um “e se” convida ao condicional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Uma pergunta, depois 40 segundos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "Um dia típico em Madri: café da manhã, a refeição principal no meio da tarde, um lanche da tarde, um jantar tardio. Os horários variam conforme a família.", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Um dia típico numa cidade dos EUA, para comparar.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Um conto escrito para o Atlas. Ele nunca diz que Lucía está emigrando, nem que alguém está triste: mostra as duas coisas.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "a inferência e suas pistas" : p.clue > 0.5 && p.back < 0.5 ? "a linha que a sugere" : "ainda nada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "A conclusão que o gráfico sustenta: a participação cai com a idade. O relato fornece a causa.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "A reportagem em áudio: um repórter e uma estudante de Córdoba, na Argentina (escrita para o Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Um guia de corrida em 5 passos, cada um uma ordem. O vermelho deixa o motivo para você inferir.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["passos fora", `${n} of ${M.STEPS.length}`], ['inferred', "amacie os tênis novos antes"]]; } },
  levers: { text: "Gatilhos. Acionados para a certeza, a oração fica no indicativo; para a dúvida ou a negação, leva o subjuntivo.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "A oração: as mesmas palavras todas as vezes, só o verbo muda de modo.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Dois sujeitos: uma pessoa sente, outra age. Que + subjuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Um só sujeito: a mesma pessoa sente e age. O infinitivo.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "O tempo, de um pouco antes de agora até depois.", facts: () => [['future', "planos: vai"], ['conditional', "hipóteses: aconteceria"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Um plano, no futuro" : "Uma hipótese, no condicional, acima da linha porque pode não acontecer"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por: o caminho percorrido, a causa, a troca, o meio.", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para: o destino, a finalidade, o prazo, o destinatário.", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "Você e a pessoa a quem se dirige. A diferença é o registro: próximo com tú, mais distante com usted.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Uma frase falada: o deslize fica (foi dito) e a correção vem depois.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Suas fontes: um artigo, uma entrevista, um gráfico.", facts: () => [['sources', '3']] },
  speaker: { text: "Você, apresentando: cada ideia chega com o nome da sua fonte.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Uma citação dita em voz alta.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Uma comparação cultural: ${M.COMPARE.left} contra ${M.COMPARE.right}, ligadas linha por linha.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "O interlocutor (gravado) e você.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "As 4 perguntas, cada uma ouvida 2 vezes, nunca vistas antes.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Quarenta segundos para cada resposta: cerca de quatro frases.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
